// Kiểm tra hai ngân hàng lớp 8 cuối năm của Phiên N8-ck2-tin-congnghe: Tin học (data/banks/8-tin.js, Bài 12–16, trọng tâm Bài 15 Gỡ lỗi và
// Bài 16 Tin học với nghề nghiệp) và Công nghệ (data/banks/8-congnghe.js, Bài 12–19, trọng tâm Bài 15–17 của Chương IV và Chương V Thiết kế kĩ
// thuật), theo mẫu tests/tin-congnghe8-gk2.js (bộ đọc chương trình Scratch, sơ đồ mạch điện, sơ đồ các bước) và tests/tin-congnghe7-ck2.js
// (chủ đề ôn đúng chữ chủ đề của kho giữa kì II, câu ôn không trùng câu cùng chủ đề của kho đó, dò lộ với kho đó). Mỗi ngân hàng = hai đề cố
// định trong from của đề ngẫu nhiên (cùng chia đúng ma trận) + câu riêng của đề ngẫu nhiên (chỉ kho Công nghệ: chủ đề trọng tâm thiếu câu); mã
// đề, số câu, số đề lấy từ danh mục, số câu mỗi phần trong lời dặn tính từ ma trận (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu nối và một số câu đúng/sai 4 ý được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong hai
// kho, đúng đề ghi ở id); đáp án tính bằng code (so với ans, o[0], a, o của câu sắp xếp, r theo l của câu nối). Tin học: đọc lại chương trình
// Scratch trong hình (tên khối như sách Tin học 8; màu theo nhóm lệnh; khối lặp, khối nếu có thân chữ C và thanh đóng) rồi chạy thử với các số
// gõ vào: giá trị biến sau các lệnh, điều nhân vật nói, chương trình chạy mãi; câu gỡ lỗi: chạy lại chương trình sau từng cách sửa ở các lựa chọn
// (đổi chỗ, đổi khối, thêm khối, thêm phần nếu không thì) và chỉ một cách cho kết quả đúng kịch bản; bộ số thử đủ các nhánh; các việc gỡ lỗi
// theo thứ tự, lợi ích của ứng dụng tin học theo bảng ghi trong script. Công nghệ: đọc lại sơ đồ mạch điện (như tests/tin-congnghe8-gk2.js) rồi
// tính đèn nào sáng khi đóng công tắc, khi một bóng bị cháy; sơ đồ khối của mạch điều khiển (nguồn điện, mô đun cảm biến, đối tượng điều khiển)
// và loại mô đun theo việc của mạch; các bước lắp ráp mạch điều khiển (Bảng 16.1), tiêu chí đánh giá, các bước thiết kế kĩ thuật (Hình 19.2)
// theo bảng ghi trong script; nhiệt độ giới hạn của mô đun cảm biến nhiệt độ; chọn giải pháp theo tiêu chí và điều kiện (số liệu đọc từ đề).
// Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào cũng phải có kiểm tra ở đây.
// Rồi: chữ (dấu thanh kiểu sách; số từ 1 000 ngăn hàng nghìn bằng khoảng trắng; dấu phẩy thập phân, trừ “Scratch 3.0” và số bảng, số hình của sách; không đơn vị hành chính
// cũ; không tên nhân vật của sách Tin học 8; Công nghệ không có số đo khoảng cách theo mét), lời dặn (các bài theo mục lục, số câu mỗi phần theo
// ma trận, nhắc phần trường có thể dạy khác: Tin học Chủ đề 4 phần lựa chọn, trường không kiểm tra Bài 16; Công nghệ Bài 20 dự án, trường chỉ
// kiểm tra Bài 15–19; không nói đề chung của Sở), dạng câu và ma trận (chủ đề theo thứ tự bài, 10 – 8 – 7, hai đề chia đúng, chủ đề ôn có ở kho
// giữa kì II đúng chữ, chủ đề mới thì không, phần trọng tâm từ gấp đôi phần ôn, câu riêng ở chủ đề trọng tâm và ô có rút, chủ đề nào cũng từ 10
// câu chấm tự động trong các đề của khối), lựa chọn (đáp án đúng không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và
// cả hai không dưới một phần sáu số câu nhiều lựa chọn của mỗi đề, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng
// mở đầu một chữ mà đáp án không có); rút thử nhiều lần và với lịch sử đã làm hết từng đề; đề bài không trùng câu nào trong file, không gần trùng
// câu của các kho cùng môn (cả 6-, 7-, 9-tin.js, 6-, 7-, 9-congnghe.js, kho lớp 8 cuối kì I, giữa kì II); câu ôn không trùng đề bài, đáp án câu
// cùng chủ đề của kho giữa kì II; dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho giữa kì II và với lời dặn
// (số ở vị trí kết quả, cả hai vế một cặp nối, hai ô sắp xếp liền nhau, chữ trong hình; đáp án bằng chữ in ra với DO_LO=1, đã xem ghi ở DA_XEM).
// Có ../OnUp-Book thì so mọi trường chữ, cả chữ trong hình, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với
// câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). Bộ đọc hình, bộ chạy chương trình, bộ sửa chương trình, bộ tính biểu thức và bộ dò lộ tự thử
// với hình, biểu thức, câu cố ý viết sai.
// Chạy: node tests/tin-congnghe8-ck2.js → in MATH OK.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;

/* ---------- hai kho: mã đề, số câu lấy từ danh mục; rieng: đề ngẫu nhiên có câu riêng hay không ---------- */
const T = { m: "tin", ten: "Tin học", pool: "tin8-ck2-ngau-nhien", file: "8-tin.js", cu: ["6-tin.js", "7-tin.js", "9-tin.js"], gk2: "tin8-gk2-ngau-nhien", rieng: false };
const C = { m: "congnghe", ten: "Công nghệ", pool: "congnghe8-ck2-ngau-nhien", file: "8-congnghe.js", cu: ["6-congnghe.js", "7-congnghe.js", "9-congnghe.js"], gk2: "congnghe8-gk2-ngau-nhien", rieng: true };
const MON = [T, C];
MON.forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1];
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === s.file) && p.file === s.file, s.pool + ": from là hai đề cố định cùng file " + s.file);
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(s.m + "8-ck2-")).map((b) => b.id).sort(), [s.de1, s.de2, s.pool].sort(), s.m + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  [s.de1, s.de2, s.pool].forEach((id) => { const b = bank(id); assert.ok(b.grade === 8 && b.subject === s.ten && b.minutes === 35, id + ": khối 8, môn " + s.ten + ", 35 phút"); });
  s.from.forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
  const rieng = p.questions.filter((q) => q.src === s.pool);
  assert.equal(rieng.length > 0, s.rieng, s.pool + (s.rieng ? ": có câu riêng" : ": không có câu riêng"));
  assert.equal(p.questions.length, bank(s.de1).n + bank(s.de2).n + rieng.length, s.pool + ": kho là câu của hai đề cố định và câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src) || q.src === s.pool), s.pool + ": câu nào cũng thuộc một đề cố định hay là câu riêng");
  assert.ok(p.n === bank(s.de1).n && p.n === bank(s.de2).n, s.pool + ": mỗi lần rút bằng số câu một đề cố định");
  s.kho = p.questions;
});
const kho = MON.flatMap((s) => s.kho);
{ // kì thi cuối năm học lớp 8 gắn đủ sáu mã; phạm vi ghi Tin học, Công nghệ như lời giao việc
  const ctxL = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctxL);
  const ev = ctxL.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l8");
  MON.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => assert.ok(ev.banks.includes(id), "ck2-l8 chưa gắn " + id)));
  assert.ok(/Tin học: Bài 12–16, trọng tâm Bài 15–16 \(/.test(ev.scope) && /Công nghệ: Bài 11–19, trọng tâm Bài 15–19 \(/.test(ev.scope), "phạm vi của ck2-l8 ghi Tin học: Bài 12–16, Công nghệ: Bài 11–19");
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
   Dây, công tắc đóng, cầu chì còn tốt nối thẳng hai đầu; đèn còn bóng coi như các điện trở bằng nhau. Tính điện thế các nút (A = 1, O = 0; nút chỉ
   nối tới A hay O qua đèn) bằng định luật nút; đèn sáng khi hai đầu khác điện thế (bóng bị nối tắt, nhánh treo, nhánh nối O với O thì không sáng,
   như tests/tin-congnghe8-gk2.js nhưng không coi đường vòng qua dây O là có điện). Báo lỗi nếu A nối thẳng với O (chập mạch). */
const sang = (sd, { dong = [], dut = [], thao = [] } = {}) => {
  const thang = sd.tb.filter((t) => (t.loai === "congTac" && dong.includes(t.ten)) || (t.loai === "cauChi" && !dut.includes(t.ten)));
  const den = sd.tb.filter((t) => t.loai === "den" && !thao.includes(t.ten));
  const cha = new Map(), f = (k) => { while (cha.has(k) && cha.get(k) !== k) k = cha.get(k); return k; };
  thang.forEach((t) => { const a = f(t.nut[0]), b = f(t.nut[1]); if (a !== b) cha.set(a, b); });
  const A = f(sd.A), O = f(sd.O), dau = (d) => d.nut.map(f);
  assert.notEqual(A, O, "chập mạch giữa A và O");
  const ke = new Map();
  [A, O].concat(den.flatMap(dau)).forEach((k) => { if (!ke.has(k)) ke.set(k, []); });
  den.forEach((d) => { const [a, b] = dau(d); if (a !== b) { ke.get(a).push(b); ke.get(b).push(a); } });
  const toi = new Set(), di = (k) => { if (toi.has(k)) return; toi.add(k); ke.get(k).forEach(di); };
  di(A); di(O);
  const an = [...toi].filter((k) => k !== A && k !== O), so = new Map(an.map((k, i) => [k, i])), n = an.length;
  const M = an.map((k) => { const h = Array(n + 1).fill(0), i = so.get(k); ke.get(k).forEach((j) => { h[i] += 1; if (j === A) h[n] += 1; else if (j !== O) h[so.get(j)] -= 1; }); return h; });
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]]; assert.ok(Math.abs(M[c][c]) > 1e-12, "tính được điện thế các nút");
    for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c] / M[c][c]; for (let x = c; x <= n; x++) M[r][x] -= k * M[c][x]; }
  }
  const V = new Map([[A, 1], [O, 0]]); an.forEach((k, i) => V.set(k, M[i][n] / M[i][i]));
  return new Set(den.filter((d) => { const [a, b] = dau(d); return V.has(a) && V.has(b) && Math.abs(V.get(a) - V.get(b)) > 1e-9; }).map((d) => d.ten));
};
const moiCach = (ds) => ds.reduce((a, x) => a.concat(a.map((s) => s.concat([x]))), [[]]); // mọi tập con
const cungTap = (a, b) => a.size === b.length && b.every((x) => a.has(x));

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

/* ---------- bảng ghi trong script (theo sách Tin học 8, Công nghệ 8, viết bằng lời khác) ---------- */
// Tin học 8, Bài 15: các việc gỡ lỗi theo thứ tự hợp lí (chạy thử và ghi kết quả, so với kết quả đúng, tìm lệnh sai, sửa rồi chạy thử lại)
const GO_LOI = [/^Gõ .+ghi lại/, /^So /, /^Xem các lệnh/, /^Sửa .+thử/];
// Tin học 8, Bài 16: việc → lợi ích của ứng dụng tin học (câu nối)
const LOI_ICH = { "Cô y tá gửi ngay kết quả xét nghiệm cho bác sĩ ở bệnh viện khác qua mạng": "Liên lạc, trao đổi thông tin dễ dàng",
  "Ba bạn ở ba thành phố cùng sửa chung bản kế hoạch lưu trên đám mây": "Làm việc nhóm được dù mỗi người ở một nơi",
  "Cửa hàng dùng phần mềm tính tiền cho khách chỉ trong vài giây": "Làm việc nhanh hơn, đỡ tốn thời gian" };
// Công nghệ 8, tr. 75–77: mô đun cảm biến theo đại lượng mà mạch cần nhận biết
const MO_DUN = [[/trời (?:sáng|tối)|ánh sáng/, "ánh sáng"], [/nóng|lạnh|nhiệt độ/, "nhiệt độ"], [/đất khô|đất ẩm|tưới/, "độ ẩm"]];
const moDunCho = (s) => { const m = MO_DUN.filter(([re]) => re.test(s)); assert.equal(m.length, 1, "nhận ra đúng một loại mô đun: " + s); return m[0][1]; };
// tr. 79: sơ đồ khối của mạch điện điều khiển dùng mô đun cảm biến (Hình 16.3); Bảng 16.1: các bước lắp ráp; tiêu chí đánh giá
const SO_DO_KHOI = ["Nguồn điện", "Mô đun cảm biến", "Đối tượng điều khiển"];
const LAP_RAP = ["Tìm hiểu mô đun cảm biến", "Tìm hiểu sơ đồ mạch điện", "Chuẩn bị", "Lắp ráp mạch điện", "Vận hành mạch điện"];
const VIEC_LAP = { "Xem trên mô đun đâu là cổng nối nguồn, đâu là cổng ra điều khiển": 0, "Đọc sơ đồ để biết các thành phần và cách nối": 1,
  "Lấy đủ dụng cụ, vật liệu, thiết bị theo sơ đồ": 2, "Nối dây các thành phần theo đúng sơ đồ": 3, "Cấp điện, thử xem quạt chạy đúng như cài đặt chưa rồi chỉnh": 4 };
const TIEU_CHI = ["Tiến hành đúng trình tự", "Đấu nối đúng, chắc chắn, an toàn", "Mạch hoạt động đúng chức năng"];
// tr. 79: mô đun nhận tín hiệu từ môi trường qua cảm biến, đổi thành tín hiệu điều khiển để đóng hay cắt nguồn cấp cho đối tượng điều khiển
const Y_MACH = { "Đối tượng điều khiển vẫn chạy khi mô đun đã cắt điện cấp cho nó.": false,
  "Tín hiệu đầu ra của mô đun dùng để đóng hoặc cắt điện cấp cho đối tượng điều khiển.": true,
  "Mạch vẫn hoạt động được khi chưa cấp nguồn điện.": false, "Mô đun nhận biết sự thay đổi của môi trường nhờ cảm biến gắn trên nó.": true };
// Bài 19, Hình 19.2: các bước cơ bản trong thiết kế kĩ thuật; việc của nhóm thiết kế → bước
const BUOC_TK = ["Xác định vấn đề, xây dựng tiêu chí", "Tìm hiểu tổng quan, đề xuất giải pháp", "Xây dựng nguyên mẫu", "Thử nghiệm, đánh giá", "Lập hồ sơ kĩ thuật"];
const VIEC_TK = [[/làm ra chiếc .+ đầu tiên/, 2], [/biết sản phẩm đã đạt để làm tiếp, hay phải quay lại điều chỉnh/, 3]];

/* ---------- sửa chương trình theo lời của một lựa chọn (câu gỡ lỗi): đổi chỗ hai lệnh trong khối lặp, đổi một khối, đổi lượng thay đổi, đổi giá trị
   đầu, đổi điều kiện, thêm phần nếu không thì, thêm khối nói ở cuối chương trình ---------- */
const doiKhoi = (P, khop, moi) => {
  let co = 0;
  const f = (L) => L.map((b) => { const nb = Object.assign({}, b); if (khop(b.t)) { co++; nb.t = moi(b.t); } if (b.body) nb.body = f(b.body); if (b.els) nb.els = f(b.els); return nb; });
  const R = f(P); assert.equal(co, 1, "chương trình có đúng một khối cần đổi"); return R;
};
const doiDung = (P, cu, moi) => doiKhoi(P, (t) => t === cu, () => moi);
const suaTheo = (P, o) => {
  let m;
  if (/^Đổi chỗ hai lệnh trong khối lặp cho nhau$/.test(o)) {
    const L = P.filter((b) => /^lặp lại/.test(b.t)); assert.ok(L.length === 1 && L[0].body.length === 2, "một khối lặp có hai lệnh");
    return P.map((b) => (b === L[0] ? Object.assign({}, b, { body: [b.body[1], b.body[0]] }) : b));
  }
  if ((m = /^Đổi (?:khối|lệnh) «([^»]+)» thành «([^»]+)»$/.exec(o))) { const [, cu, moi] = m; return doiKhoi(P, (t) => t === cu || t.startsWith(cu + " trong "), (t) => moi + t.slice(cu.length)); }
  if ((m = /^Đổi lượng thay đổi của biến (\S+) từ (\S+) thành (\S+)$/.exec(o))) return doiDung(P, `thay đổi ${m[1]} một lượng ${m[2]}`, `thay đổi ${m[1]} một lượng ${m[3]}`);
  if ((m = /^Cho (\S+) mỗi lượt tăng thêm (\S+) chứ không phải (\S+)$/.exec(o))) return doiDung(P, `thay đổi ${m[1]} một lượng ${m[3]}`, `thay đổi ${m[1]} một lượng ${m[2]}`);
  if ((m = /^Cho (\S+) bắt đầu từ (\S+) chứ không phải từ (\S+)$/.exec(o))) return doiDung(P, `đặt ${m[1]} thành ${m[3]}`, `đặt ${m[1]} thành ${m[2]}`);
  if ((m = /^Đổi điều kiện (.+) thành (.+)$/.exec(o))) return doiKhoi(P, (t) => t === `nếu ${m[1]} thì` || t === `lặp lại cho đến khi ${m[1]}`, (t) => t.replace(m[1], m[2]));
  if ((m = /^Thêm phần nếu không thì, trong đó nói «([^»]+)»$/.exec(o))) {
    const N = P.filter((b) => /^nếu /.test(b.t) && !b.els); assert.equal(N.length, 1, "một khối nếu chưa có phần nếu không thì");
    return P.map((b) => (b === N[0] ? Object.assign({}, b, { els: [{ t: `nói “${m[1]}” trong 2 giây` }] }) : b));
  }
  if ((m = /^Thêm khối nói «([^»]+)» ở cuối chương trình$/.exec(o))) return P.concat([{ t: `nói “${m[1]}” trong 2 giây` }]);
  if ((m = /^Đổi lệnh nói «([^»]+)» thành nói «([^»]+)»$/.exec(o))) return doiKhoi(P, (t) => t.startsWith(`nói “${m[1]}” trong `), (t) => t.replace(`“${m[1]}”`, `“${m[2]}”`));
  return assert.fail("cách sửa lạ: " + o);
};
const giong = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a của câu đúng/sai 4 ý, o của câu sắp xếp, r theo l). */
const lc = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "đúng một lựa chọn khớp: " + q.q.slice(0, 50)); return m[0]; };
const soCua = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const CHECKS = [
  /* Tin học, Đề 1 */
  { id: T.de1, has: "Bạn Phong và bạn Vy cùng viết chương trình", right: (q) => {
    const [c] = soCua(/hình vuông cạnh (\d+) bước/, q.q), di = `di chuyển ${c} bước`, xoay = "xoay ↺ 90 độ";
    const phong = chay(khoiTu([CO, ["lặp lại 4", [di, xoay]]])), vy = chay(khoiTu([CO].concat(...Array(4).fill([di, xoay]))));
    assert.deepEqual(vy.duong, phong.duong, "hai cách ghép cho cùng một đường đi");
    const g = daGiac(phong.duong); assert.ok(g.kin && g.canh.length === 4 && g.canh.every((x) => x === c), "đường đi là hình vuông, về chỗ cũ");
    return lc(q, (o) => /cùng một đường đi/.test(o)); } },
  { id: T.de1, has: "Bạn ghép ba lệnh nối tiếp", right: (q) => { const ds = [...q.q.matchAll(/«([^»]+)»/g)].map((m) => m[1]);
    assert.equal(ds.length, 3, "đọc được ba lệnh"); return chay(khoiTu([CO].concat(ds))).env["điểm"]; } },
  { id: T.de1, has: "Giá đi taxi", right: (q) => {
    const [dau, sau] = soCua(/km đầu tiên (\d+) nghìn đồng, mỗi km tiếp theo (\d+) nghìn đồng/, q.q), [g] = soCua(/bạn gõ (\d+)\./, q.q), r = chay(docScratch(q.svg), [g]);
    assert.equal(r.noi.length, 1); assert.equal(+r.noi[0], dau + (g - 1) * sau, "chương trình tính đúng như giá đã kể"); return +r.noi[0]; } },
  { id: T.de1, has: "Chạy chương trình ở hình (x là một biến)", right: (q) => { const r = chay(docScratch(q.svg));
    return lc(q, (o) => o === (r.noi.length === 1 ? `Chỉ có «${r.noi[0]}»` : r.noi.join(", "))); } },
  { id: T.de1, has: "hỏi lần lượt 4 số (chẵn là một biến)", right: (q) => { const P = docScratch(q.svg); return q.o.map((s) => { let m;
    if ((m = /^Gõ ([\d, ]+) thì cuối cùng nhân vật nói (\d+)\.$/.exec(s))) { const r = chay(P, m[1].split(", ")); return r.noi[r.noi.length - 1] === m[2]; }
    if ((m = /^Gõ ([\d, ]+) thì có lúc nhân vật nói (\d+)\.$/.exec(s))) return chay(P, m[1].split(", ")).noi.includes(m[2]);
    if ((m = /^Gõ ([\d, ]+) thì nhân vật nói tất cả (\d+) lần\.$/.exec(s))) return chay(P, m[1].split(", ")).noi.length === +m[2];
    return assert.fail("ý lạ: " + s); }); } },
  { id: T.de1, has: "Nhân vật đứng cách cái cây 100 bước", right: (q) => {
    const P = docScratch(q.svg), r = chayScratch(P), lap = P.find((b) => /^lặp lại cho đến khi/.test(b.t)), [xa] = soCua(/cách cái cây (\d+) bước/, q.q);
    const [b] = soCua(/di chuyển (\d+) bước/, lap.body.map((k) => k.t).join(" | "));
    assert.ok(r.lapMai && !r.noi.length, "chương trình ở hình chạy mãi, không nói «Đến nơi!»"); assert.ok(xa % b !== 0, "khoảng cách không chia hết cho mỗi bước đi");
    return lc(q, (o) => o.startsWith(`Biến xa giảm mỗi lần ${b} `)); } },
  { id: T.de1, has: "tính chu vi hình chữ nhật (d, r, cv là các biến)", right: (q) => {
    const [d, rr, sai, dung] = soCua(/Gõ chiều dài (\d+) rồi chiều rộng (\d+), nhân vật nói (\d+), trong khi chu vi đúng phải bằng (\d+)/, q.q), r = chay(docScratch(q.svg), [d, rr]);
    assert.ok(+r.noi[0] === sai && dung === 2 * (d + rr), "chương trình nói như đề kể"); assert.equal(tinh("d + r * 2", { d, r: rr }), d + 2 * rr, "phép nhân làm trước phép cộng");
    return lc(q, (o) => /^Phép nhân được làm trước/.test(o)); } },
  { id: T.de1, has: "có mấy bài từ 5 điểm trở lên", right: (q) => { const v = q.q.match(/gõ lần lượt ([\d, ]+)\./)[1].split(", "), r = chay(docScratch(q.svg), v);
    assert.notEqual(+r.noi[0], v.filter((x) => +x >= 5).length, "chương trình có lỗi: kết quả khác số bài đạt"); return +r.noi[0]; } },
  { id: T.de1, has: "đổi số giây gõ vào ra số phút", right: (q) => { const P = docScratch(q.svg); return lc(q, (o) => +chay(P, [o]).noi[0] !== Math.floor(+o / 60)); } },
  { id: T.de1, has: "Bạn Tú cần nhân vật nói lần lượt", right: (q) => {
    const P = docScratch(q.svg), [muon, cu] = [/nói lần lượt ([\d, ]+) \(/, /lại làm nhân vật nói ([\d, ]+)\./].map((re) => re.exec(q.q)[1].split(", "));
    assert.ok(giong(chay(P).noi, cu), "chương trình ở hình nói như đề kể");
    return lc(q, (o) => { const r = chayScratch(suaTheo(P, o)); return !r.lapMai && giong(r.noi, muon); }); } },
  { id: T.de1, has: "nhận xét điểm kiểm tra", right: (q) => {
    const P = docScratch(q.svg), [gioi, dat1, dat2, chua] = soCua(/từ (\d+) điểm trở lên nói «Giỏi», từ (\d+) đến (\d+) điểm nói «Đạt», dưới (\d+) điểm nói «Chưa đạt»/, q.q);
    assert.ok(dat2 + 1 === gioi && dat1 === chua, "ba mức nối liền nhau");
    const dung = (g) => (g >= gioi ? "Giỏi" : g >= dat1 ? "Đạt" : "Chưa đạt");
    return Array.from({ length: 11 }, (_, g) => g).filter((g) => giong(chay(P, [g]).noi, [dung(g)])).length; } },
  /* Tin học, Đề 2 */
  { id: T.de2, has: "theo thứ tự xoay trước, đi sau", right: (q) => { const g = daGiac(chay(docScratch(q.svg)).duong);
    assert.ok(g.kin && g.canh.length === 4 && g.goc.every((x) => x === 90) && g.canh.every((c) => c === g.canh[0]), "đường đi là hình vuông");
    return `Vẫn là hình vuông, mỗi cạnh ${g.canh[0]} bước`; } },
  { id: T.de2, has: "Hà gõ 4 rồi gõ 9", right: (q) => { const r = chay(docScratch(q.svg), q.q.match(/gõ (\d+) rồi gõ (\d+)/).slice(1)); assert.equal(r.noi.length, 1); return +r.noi[0]; } },
  { id: T.de2, has: "Bạn gõ quãng đường 3 (km)", right: (q) => { const [s, v] = soCua(/quãng đường (\d+) \(km\) rồi vận tốc (\d+)/, q.q), r = chay(docScratch(q.svg), [s, v]);
    assert.equal(+r.noi[0], (s / v) * 60, "số phút đúng"); return +r.noi[0]; } },
  { id: T.de2, has: "Nhân vật nói các chữ theo thứ tự nào", right: (q) => chay(docScratch(q.svg)).noi.join(", ") },
  { id: T.de2, has: "đã nói «Bíp» bao nhiêu lần", right: (q) => chay(docScratch(q.svg)).noi.filter((v) => v === "Bíp").length },
  { id: T.de2, has: "Bạn Linh viết chương trình tính tiền mua vở", right: (q) => {
    const thu = (s) => { const k = GO_LOI.findIndex((re) => re.test(s)); assert.ok(k >= 0, "việc chưa có trong bảng: " + s); return k; };
    assert.equal(new Set(q.o.map(thu)).size, GO_LOI.length, "đủ các việc gỡ lỗi"); return q.o.slice().sort((a, b) => thu(a) - thu(b)); } },
  { id: T.de2, has: "Kịch bản yêu cầu nhân vật đếm to 1, 2, 3, 4, 5", right: (q) => { const P = docScratch(q.svg), lap = P.find((b) => /^lặp lại cho đến khi/.test(b.t));
    return q.o.map((s) => { let m;
      if ((m = /^Đổi điều kiện thành (.+) thì nhân vật nói đủ ([\d, ]+)\.$/.exec(s))) { const r = chayScratch(P.map((b) => (b === lap ? Object.assign({}, b, { t: "lặp lại cho đến khi " + m[1] }) : b))); return !r.lapMai && giong(r.noi, m[2].split(", ")); }
      if (/^Chương trình không chạy được vì có lỗi\.$/.test(s)) { try { chay(P); return false; } catch (e) { return true; } }
      if ((m = /^Đổi lệnh «([^»]+)» thành «([^»]+)» thì nhân vật nói đủ ([\d, ]+)\.$/.exec(s))) { const r = chayScratch(doiDung(P, m[1], m[2])); return !r.lapMai && giong(r.noi, m[3].split(", ")); }
      if ((m = /^Chạy chương trình ở hình, nhân vật chỉ nói ([\d, ]+)\.$/.exec(s))) return giong(chay(P).noi, m[1].split(", "));
      return assert.fail("ý lạ: " + s); }); } },
  { id: T.de2, has: "Bạn Đức cần nhân vật đếm cách 5", right: (q) => {
    const P = docScratch(q.svg), lap = P.find((b) => /^lặp lại/.test(b.t)), [b0, b, cuoi] = soCua(/nói (\d+), (\d+), \d+, …, (\d+)/, q.q);
    const muon = Array.from({ length: (cuoi - b0) / (b - b0) + 1 }, (_, i) => String(b0 + i * (b - b0)));
    assert.ok(chayScratch(P).lapMai, "chương trình ở hình nói mãi");
    return lc(q, (o) => { const r = chayScratch(P.map((k) => (k === lap ? Object.assign({}, k, { body: k.body.concat([{ t: o }]) }) : k))); return !r.lapMai && giong(r.noi, muon); }); } },
  { id: T.de2, has: "Bảo tàng bán vé 30 nghìn đồng một người", right: (q) => {
    const [gia, tu, giam, g] = soCua(/vé (\d+) nghìn đồng một người; nhóm từ (\d+) người trở lên thì mỗi vé giảm còn (\d+) nghìn đồng.*gõ (\d+) để thử/, q.q), r = chay(docScratch(q.svg), [g]);
    assert.notEqual(+r.noi[0], g * (g >= tu ? giam : gia), "chương trình có lỗi ở số người gõ thử"); return +r.noi[0]; } },
  { id: T.de2, has: "cần tính tổng 1 + 2 + 3 + … + 10", right: (q) => {
    const P = docScratch(q.svg), [cuoi] = soCua(/tổng 1 \+ 2 \+ 3 \+ … \+ (\d+)/, q.q), [sai, dung] = soCua(/nhân vật lại nói (\d+) chứ không phải (\d+)/, q.q);
    assert.ok(giong(chay(P).noi, [String(sai)]) && dung === (cuoi * (cuoi + 1)) / 2, "chương trình nói như đề kể, tổng đúng như đề ghi");
    return lc(q, (o) => { const r = chayScratch(suaTheo(P, o)); return !r.lapMai && giong(r.noi, [String(dung)]); }); } },
  { id: T.de2, has: "để nói «Số dương» khi số gõ vào lớn hơn 0", right: (q) => { const P = docScratch(q.svg), muon = (v) => [v > 0 ? "Số dương" : "Không phải số dương"];
    assert.equal(chay(P, [-5]).noi.length, 0, "gõ −5 thì nhân vật không nói gì");
    return lc(q, (o) => { const S = suaTheo(P, o); return [-5, 0, 3, 12].every((v) => giong(chay(S, [v]).noi, muon(v))); }); } },
  { id: T.de2, has: "so chiều cao gõ vào với 150 cm", right: (q) => { const P = docScratch(q.svg), noi = (v) => chay(P, [v]).noi.join(" | ");
    assert.equal(new Set(Array.from({ length: 101 }, (_, i) => noi(100 + i))).size, 3, "chương trình có đúng ba lời");
    return lc(q, (o) => new Set(o.split(", ").map(noi)).size === 3); } },
  { id: T.de2, has: "Nối mỗi việc với lợi ích phù hợp của ứng dụng tin học", right: (q) => q.l.map((l) => { assert.ok(l in LOI_ICH, "việc chưa có trong bảng: " + l); return LOI_ICH[l]; }) },
  /* Công nghệ, Đề 1 */
  { id: C.de1, has: "bóng đèn Đ2 bị cháy", right: (q) => { const sd = docMach(q.svg);
    assert.deepEqual(congTac(sd).sort(), ["K1", "K2"]); assert.deepEqual(denCua(sd).sort(), ["Đ1", "Đ2", "Đ3"]);
    assert.ok(cungTap(sang(sd, { dong: ["K1", "K2"] }), ["Đ1", "Đ2", "Đ3"]), "bóng còn tốt thì đóng cả hai công tắc là cả ba đèn sáng");
    return sang(sd, { dong: ["K1", "K2"], thao: ["Đ2"] }).size; } },
  { id: C.de1, has: "Bạn Tâm lắp hai mạch tự động", right: (q) => {
    const mach = Object.fromEntries([...q.q.matchAll(/mạch \((\d)\) cho ([^;.]+)/g)].map((m) => [m[1], moDunCho(m[2])]));
    assert.equal(Object.keys(mach).length, 2, "đọc được hai mạch");
    return q.o.map((s) => { let m;
      if ((m = /^Mạch \((\d)\) cần dùng mô đun cảm biến (.+)\.$/.exec(s))) return mach[m[1]] === m[2];
      if (/^Cả hai mạch đều phải có nguồn điện mới hoạt động được\.$/.test(s)) return SO_DO_KHOI.includes("Nguồn điện");
      if ((m = /^Chỉ cần thay bóng đèn của mạch \((\d)\) bằng một chiếc quạt là mạch \(\1\) làm được việc của mạch \((\d)\)\.$/.exec(s))) return mach[m[1]] === mach[m[2]];
      return assert.fail("ý lạ: " + s); }); } },
  { id: C.de1, has: "Bạn Đạt lắp mạch tự bật quạt", right: (q) => {
    q.o.forEach((o) => assert.ok(o in VIEC_LAP, "việc chưa có trong bảng: " + o)); assert.equal(q.o.length, LAP_RAP.length, "đủ các bước lắp ráp");
    return q.o.slice().sort((a, b) => VIEC_LAP[a] - VIEC_LAP[b]); } },
  { id: C.de1, has: "Mỗi ý sau về mạch điện điều khiển có dùng mô đun cảm biến", right: (q) => q.o.map((o) => { assert.ok(o in Y_MACH, "ý chưa có trong bảng: " + o); return Y_MACH[o]; }) },
  { id: C.de1, has: "được cài nhiệt độ giới hạn là", right: (q) => {
    const [gh] = soCua(/nhiệt độ giới hạn là (\d+) °C: phòng nóng hơn \1 °C thì quạt chạy/, q.q), ds = q.q.match(/lần lượt là ((?:\d+ °C(?:, )?)+)\./)[1].split(", ").map((v) => parseInt(v, 10));
    return ds.filter((t) => t > gh).length; } },
  { id: C.de1, has: "thiết kế giá sách cho lớp", right: (q) => {
    const [kg] = soCua(/chịu được ít nhất (\d+) kg/, q.q), [tuan] = soCua(/Nhóm chỉ có (\d+) tuần/, q.q);
    const gp = [...q.q.matchAll(/\((\d)\) ([^:]+): ([^;?]+)/g)].map((m) => {
      const t = m[3], ngay = /làm trong (\d+) ngày/.exec(t), tu = /làm (?:mất|trong) (\d+) tuần/.exec(t), chiu = /chịu được (\d+) kg/.exec(t);
      return { so: m[1], ten: m[2], tuan: ngay ? +ngay[1] / 7 : tu ? +tu[1] : NaN, chiu: chiu ? +chiu[1] : /rất chắc/.test(t) ? Infinity : NaN, dat: /(?<!không )đắt/.test(t) };
    });
    assert.ok(gp.length === 3 && gp.every((g) => !isNaN(g.tuan) && !isNaN(g.chiu)), "đọc được ba giải pháp");
    const dat = gp.filter((g) => g.chiu >= kg && g.tuan <= tuan && !g.dat); assert.equal(dat.length, 1, "đúng một giải pháp đạt tiêu chí và điều kiện");
    return `Giải pháp (${dat[0].so}): làm bằng ${dat[0].ten}`; } },
  /* Công nghệ, Đề 2 */
  { id: C.de2, has: "chỉ đóng công tắc K2 của mạch điện ở hình", right: (q) => { const sd = docMach(q.svg);
    assert.deepEqual(congTac(sd).sort(), ["K1", "K2", "K3"]); assert.deepEqual(denCua(sd).sort(), ["Đ1", "Đ2", "Đ3"]);
    assert.ok(sang(sd, { dong: ["K1", "K2"] }).has("Đ1") && !sang(sd, { dong: ["K1"] }).has("Đ1") && !sang(sd, { dong: ["K2", "K3"] }).has("Đ1"), "Đ1 cần cả K1 và K2 như lời giải");
    return sang(sd, { dong: ["K2"] }).size; } },
  { id: C.de2, has: "sơ đồ khối của một mạch tự tưới cây", right: (q) => { const b = docBuoc(q.svg), i = b.indexOf("?");
    assert.equal(b.length, SO_DO_KHOI.length, "sơ đồ khối có ba khối"); assert.equal(b[0], SO_DO_KHOI[0], "khối đầu là nguồn điện");
    assert.equal(i, SO_DO_KHOI.indexOf("Mô đun cảm biến"), "ô «?» ở chỗ của mô đun cảm biến"); return "Mô đun cảm biến " + moDunCho(q.q); } },
  { id: C.de2, has: "Bạn Mai lắp xong mạch đèn LED", right: (q) => {
    TIEU_CHI.forEach((t) => assert.ok(q.o.some((o) => o.startsWith(t)), "lựa chọn có tiêu chí của bài: " + t));
    assert.ok(/đèn tự bật khi che tối cảm biến/.test(q.q) && /vắt hờ/.test(q.q), "mạch chạy đúng chức năng nhưng đấu nối chưa chắc"); return TIEU_CHI[1]; } },
  { id: C.de2, has: "Hình là các bước cơ bản trong thiết kế kĩ thuật", right: (q) => {
    assert.deepEqual(docBuoc(q.svg), BUOC_TK, "các bước theo đúng thứ tự của sách");
    const v = VIEC_TK.filter(([re]) => re.test(q.q)); assert.equal(v.length, 1, "nhận ra việc của nhóm"); return BUOC_TK[v[0][1]]; } },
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
// mọi khối lệnh Scratch viết trong «…» ở câu Tin học (đề bài, lựa chọn) có biểu thức đọc được
{
  let dem = 0;
  const VE = [new RegExp("^(?:đặt " + TEN + " thành|thay đổi " + TEN + " một lượng) (.+)$", "u"), /^nói (?!“)(.+?)(?: trong \d+ giây)?$/, /^(?:nếu|lặp lại cho đến khi) (.+?)(?: thì)?$/];
  T.kho.forEach((q) => [q.q].concat(q.o || []).forEach((s) => [...s.matchAll(/«([^»]+)»/g)].forEach(([, t]) => {
    const m = VE.map((re) => re.exec(t)).find(Boolean);
    if (m) { dem++; docBT(m[1]); }
  })));
  assert.ok(dem >= 1, "câu Tin học có khối lệnh viết trong «…» để đọc lại");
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
  assert.ok(!/\d\.\d/.test(s.replace(/Scratch 3\.0|(?:Bảng|Hình) \d+\.\d+/g, "")), at + ": dấu phẩy thập phân (trừ số bảng, số hình của sách)");
  assert.ok(!/(?:phương án|lựa chọn) [A-D]\b|câu [A-D]\b/.test(s), at + ": không nhắc vị trí của phương án");
  if (C.kho.includes(q)) assert.ok(!/(?<![\p{L}\d,])\d+(?:,\d+)? m(?![\p{L}])/u.test(s), at + ": không hỏi số đo khoảng cách an toàn của Bảng 11.1 (quy định có thể đã đổi)");
}));
// chủ đề ôn (đúng chữ chủ đề của kho giữa kì II cùng môn) và chủ đề trọng tâm, theo thứ tự bài của sách (mục lục trong README của cuốn ở OnUp-Book)
const ON = { [T.m]: ["Từ thuật toán đến chương trình", "Biểu diễn dữ liệu", "Cấu trúc điều khiển"], [C.m]: ["Biện pháp an toàn điện", "Sơ cứu người bị tai nạn điện", "Khái quát về mạch điện"] };
const TT = { [T.m]: ["Gỡ lỗi", "Tin học với nghề nghiệp"], [C.m]: ["Cảm biến và mô đun cảm biến", "Mạch điện điều khiển sử dụng mô đun cảm biến",
  "Ngành nghề trong lĩnh vực kĩ thuật điện", "Giới thiệu về thiết kế kĩ thuật", "Các bước cơ bản trong thiết kế kĩ thuật"] };
const soCau = (s, ds) => sum(ds.map((t) => sum(bank(s.pool).pool.matrix[t] || [0])));
// lời dặn: các bài theo mục lục sách in năm 2026, số câu mỗi phần theo ma trận, nhắc phần trường có thể dạy khác; không có câu về đề chung của Sở
// (lớp 8 không thuộc Thông tư 89/2026)
const BAI = {
  [T.m]: () => ["Chủ đề 5 Giải quyết vấn đề với sự trợ giúp của máy tính", "Bài 12 Từ thuật toán đến chương trình", "Bài 13 Biểu diễn dữ liệu", "Bài 14 Cấu trúc điều khiển",
    "Bài 15 Gỡ lỗi", "Chủ đề 6 Hướng nghiệp với Tin học", "Bài 16 Tin học với nghề nghiệp", `${soCau(T, ["Gỡ lỗi"])} câu Bài 15`, `${soCau(T, ["Tin học với nghề nghiệp"])} câu Bài 16`,
    `${soCau(T, ON[T.m])} câu ôn Bài 12–14`, "Chủ đề 4 (Bài 8a–11a hoặc Bài 8b–11b)", "không kiểm tra Bài 16"],
  [C.m]: () => ["Chương IV Kĩ thuật điện", "Bài 15 Cảm biến và mô đun cảm biến", "Bài 16 Mạch điện điều khiển sử dụng mô đun cảm biến", "Bài 17 Ngành nghề trong lĩnh vực kĩ thuật điện",
    "Chương V Thiết kế kĩ thuật", "Bài 18 Giới thiệu về thiết kế kĩ thuật", "Bài 19 Các bước cơ bản trong thiết kế kĩ thuật", `${soCau(C, TT[C.m])} câu Bài 15–19`,
    `${soCau(C, ON[C.m])} câu ôn Bài 12–14`, "Bài 20", "chỉ kiểm tra Bài 15–19"],
};
MON.forEach((s) => {
  s.from.forEach((id) => {
    const note = bank(id).note;
    BAI[s.m]().forEach((b) => assert.ok(note.includes(b), id + ": lời dặn ghi " + b));
    assert.ok(/10 câu Biết, 8 câu Hiểu, 7 câu Vận dụng/.test(note) && !/đề chung/.test(note) && !/Có lời giải từng câu/.test(note), id + ": lời dặn ghi ma trận, không nói đề chung của Sở");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng, ghi số câu ôn và số câu trọng tâm mỗi lần rút
  const p = bank(s.pool);
  if (s.rieng) assert.ok(p.note && p.note.includes(`${soCau(s, ON[s.m])} câu ôn Bài 12–14`) && p.note.includes(`${soCau(s, TT[s.m])} câu Bài 15–19`), s.pool + ": lời dặn ghi số câu mỗi phần");
});

/* ---------- dạng câu, mức độ, ma trận, rút thử ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ở hình", "nào sau", "sau đây", "ý nào", "hình là",
  "chạy chương", "chương trình", "trình ở", "nhân vật", "vật nói", "nói số", "số nào", "sơ đồ", "đồ mạch", "mạch điện", "điện ở", "khi bấm", "bấm vào", "vào lá", "lá cờ", "cờ xanh",
  "theo bài", "bài học", "mô đun", "đun cảm", "cảm biến"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
MON.forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = s.kho, N = p.n, de = s.from.map((id) => bank(id).questions);
  assert.deepEqual(Object.keys(M), ON[s.m].concat(TT[s.m]), s.pool + ": chủ đề của ma trận theo thứ tự bài, phần ôn trước phần trọng tâm");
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
  // chủ đề ôn có ở kho giữa kì II cùng môn (đúng chữ), chủ đề mới thì không; phần trọng tâm từ gấp đôi phần ôn
  const g2 = bank(s.gk2).pool.matrix;
  Object.keys(M).forEach((t) => assert.equal(t in g2, ON[s.m].includes(t), (ON[s.m].includes(t) ? "chủ đề ôn phải có ở kho giữa kì II: " : "chủ đề mới không trùng chữ chủ đề của kho giữa kì II: ") + t));
  const soTT = soCau(s, TT[s.m]), soOn = N - soTT;
  assert.ok(soOn >= 1 && soTT >= 2 * soOn, `${s.pool}: phần trọng tâm (${soTT} câu) từ gấp đôi phần ôn (${soOn} câu)`);
  // câu riêng ở chủ đề trọng tâm, ở ô (chủ đề, mức) có rút
  K.filter((q) => q.src === s.pool).forEach((q) => assert.ok(TT[s.m].includes(q.topic) && M[q.topic][q.lv - 1] > 0, s.pool + ": câu riêng ở chủ đề trọng tâm, ô có rút: " + q.q.slice(0, 50)));
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần); mã đề “Ôn chủ đề” không quá 80 kí tự
  Object.keys(M).forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
    assert.ok((`chu-de:8:${s.file.replace(/^8-|\.js$/g, "")}:` + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t);
  });
  const tf4 = K.filter((q) => q.type === "tf4"), kieuDS = {};
  assert.ok(tf4.length >= 4, s.pool + ": ít nhất 4 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieuDS[k] = (kieuDS[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.ok(Math.max(...Object.values(kieuDS)) <= Math.ceil(tf4.length / 3), s.pool + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp nhiều quá: " + JSON.stringify(kieuDS));
  const mc = K.filter((q) => q.type === "mc");
  mc.forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); });
  mc.forEach((q) => { const dau = (o) => o.split(" ")[0].toLowerCase(), d = q.o.slice(1).map(dau); assert.ok(!(d.every((x) => x === d[0]) && dau(q.o[0]) !== d[0]), "ba lựa chọn sai cùng mở đầu “" + d[0] + "”: " + q.q.slice(0, 50)); });
  K.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => { if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); });
  // không gần trùng câu của các kho cùng môn đã có (Rút ra N25), cả kho lớp 6, 7, 9 và kho lớp 8 cuối kì I, giữa kì II: đề bài cùng các lựa chọn, ô nối
  // có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool));
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    s.cu.forEach((f) => assert.ok(cu.some((e) => e.f === f), s.pool + ": có kho " + f + " để so"));
    [s.m + "8-ck1-", s.m + "8-gk2-"].forEach((pre) => assert.ok(cu.some((e) => e.at.startsWith(pre)), s.pool + ": có kho " + pre + " để so"));
    K.forEach((q) => { const c = capAm(q); cu.forEach((e) => {
      const chung = [...c].filter((x) => e.c.has(x)).length;
      assert.ok(chung / Math.min(c.size, e.c.size) < 0.5, `gần trùng câu của kho cũ ${e.at}: ${q.src} “${q.q.slice(0, 50)}”`);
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
  // học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó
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

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (lời giao việc, như tests/tin-congnghe7-ck2.js): đề bài, đáp án ---------- */
const ten = new Map();
MON.forEach((s) => {
  s.from.forEach((id) => s.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/8-ck2-/, "-") + "#" + (i + 1))));
  s.kho.filter((q) => q.src === s.pool).forEach((q, i) => ten.set(q, s.m + "-rieng#" + (i + 1)));
});
const GK2 = {}; // môn → câu của kho giữa kì II cùng môn ở các chủ đề ôn
MON.forEach((s) => {
  GK2[s.m] = bank(s.gk2).questions.filter((p) => ON[s.m].includes(p.topic));
  assert.ok(GK2[s.m].length, s.gk2 + ": có câu ở các chủ đề ôn");
  GK2[s.m].forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/8-gk2-/, "-gk2-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
  s.kho.filter((q) => ON[s.m].includes(q.topic)).forEach((q) => GK2[s.m].filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
    assert.notEqual(goc(q.q), goc(p.q), at + "đề bài trùng câu của kho giữa kì II");
    if (q.type === "mc" && p.type === "mc") assert.notEqual(goc(q.o[0]), goc(p.o[0]), at + "đáp án trùng câu của kho giữa kì II");
    if (q.type === "num" && p.type === "num") assert.ok(!close(q.ans, p.ans), at + "đáp án số trùng câu của kho giữa kì II");
  }));
});

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe7-ck2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung hai đề và câu riêng,
   đề “Ôn chủ đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, hai chiều) và với lời
   dặn. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia
   có cả hai vế; câu sắp xếp: câu kia có hai bước liền nhau; chữ trong hình của câu kia cũng tính. Đáp án bằng chữ (lựa chọn đúng của câu trắc
   nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG (cuối file):
   chuỗi 3 từ chung của hai môn mà tests/soat-nhap.js không coi là lộ đáp án. ---------- */
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const chuDo = (q) => (q.note ? [q.q] : chu(q).concat(q.svg ? [chuHinh(q.svg)] : []));
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    if (q.note) return;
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
const loAll = [], chuAll = [];
MON.forEach((s) => {
  const laKho = new Set(s.kho);
  const notes = [...new Set(s.from.concat(s.pool).map((id) => bank(id).note).filter(Boolean))].map((note, i) => ({ q: note, x: "", note: true, topic: "", ten: s.m + "-ck2 lời dặn" + (i + 1) }));
  // lời dặn chỉ hiện cùng câu của kho (đề “Ôn chủ đề” có lời dặn riêng)
  const cungLuc = (p, q) => (p.note ? laKho.has(q) : (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q))));
  const r = doLo(s.kho.concat(GK2[s.m], notes), (q) => (q.note ? q.ten : ten.get(q)), cungLuc); loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N8-ck2-tin-congnghe): chữ chung hay lựa chọn sai của câu kia, câu kia không cho biết điều câu này hỏi
const DA_XEM = [];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));

/* ---------- bộ đọc hình, bộ chạy chương trình, bộ sửa chương trình, bộ tính biểu thức, bộ dò lộ tự thử với hình, biểu thức, câu cố ý viết sai ---------- */
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), doi = (s, a, b) => { assert.ok(a instanceof RegExp ? a.test(s) : s.includes(a), "chỗ cần đổi có trong hình"); return s.replace(a, b); };
  const sc = tim("hỏi lần lượt 4 số (chẵn là một biến)").svg;
  assert.throws(() => docScratch(doi(sc, 'fill="ok-soft"', 'fill="moc-soft"')), /màu của khối/, "bộ đọc chương trình bắt khối tô sai màu nhóm lệnh");
  assert.throws(() => docScratch(doi(sc, /<rect x="(\d+)"([^>]*\/><text x=")(\d+)("[^>]*>thay đổi chẵn một lượng 1<\/text>)/, (m, a, b, c, d) => `<rect x="${+a + 18}"${b}${+c + 18}${d}`)), /lùi vào sai chỗ|thân chữ C/, "bộ đọc chương trình bắt khối lùi vào sai chỗ");
  assert.throws(() => docScratch(doi(sc, /<rect [^>]*stroke="none"\/>/, "")), /thân chữ C/, "bộ đọc chương trình bắt thiếu thân chữ C");
  assert.ok(chayScratch(khoiTu([CO, "đặt x thành 1", ["lặp lại cho đến khi x < 0", ["thay đổi x một lượng 1"]]])).lapMai, "bộ chạy nhận ra chương trình lặp mãi");
  assert.equal(chayScratch(khoiTu([CO, "đặt x thành 10", ["lặp lại cho đến khi x > 5", ["nói x trong 1 giây"]]])).noi.length, 0, "điều kiện đúng ngay từ đầu thì khối lặp không chạy");
  assert.ok(!daGiac(chayScratch(khoiTu([CO, ["lặp lại 8", ["di chuyển 30 bước", "xoay ↺ 40 độ"]]])).duong).kin, "xoay 40 độ tám lần thì không khép kín");
  assert.throws(() => docBT("(3 + 4"), /ngoặc/, "bộ tính bắt thiếu ngoặc đóng");
  assert.throws(() => tinh("(5 + 2) và (3 > 1)"), /lôgic/, "bộ tính bắt phép và trên số");
  assert.deepEqual([tinh("17 chia lấy dư 5"), tinh("làm tròn (95 / 60)"), tinh("kết hợp “ab” 12"), tinh("3 + 4 * 5"), tinh("không phải (2 > 1) hoặc 4 = 4")], [2, 2, "ab12", 23, true], "bộ tính đúng thứ tự ưu tiên");
  const P = khoiTu([CO, "đặt k thành 1", ["lặp lại 3", ["nói k trong 1 giây", "thay đổi k một lượng 1"]]]);
  assert.deepEqual(chay(suaTheo(P, "Đổi chỗ hai lệnh trong khối lặp cho nhau")).noi, ["2", "3", "4"], "bộ sửa đổi chỗ hai lệnh trong khối lặp");
  assert.deepEqual(chay(suaTheo(P, "Cho k bắt đầu từ 0 chứ không phải từ 1")).noi, ["0", "1", "2"], "bộ sửa đổi giá trị đầu");
  assert.throws(() => suaTheo(P, "Đổi màu của nhân vật"), /cách sửa lạ/, "bộ sửa bắt cách sửa lạ");
  assert.throws(() => suaTheo(P, "Cho tổng bắt đầu từ 1 chứ không phải từ 0"), /đúng một khối/, "bộ sửa bắt khối không có trong chương trình");
  const mA = tim("bóng đèn Đ2 bị cháy").svg, mB = tim("chỉ đóng công tắc K2 của mạch điện ở hình").svg;
  assert.throws(() => docMach(doi(mB, /<circle cx="150" cy="96" r="3"[^>]*\/>/, "")), /chấm tròn đậm/, "bộ đọc sơ đồ bắt thiếu chấm nối");
  assert.throws(() => docMach(doi(mA, />Đ3</, ">K3<")), /đúng loại/, "bộ đọc sơ đồ bắt tên phần tử sai loại kí hiệu");
  assert.throws(() => docMach(doi(mA, /<line x1="112" y1="148" x2="193" y2="148"/, '<line x1="112" y1="148" x2="205" y2="148"')), /xuyên|đầu nối/, "bộ đọc sơ đồ bắt dây xuyên qua kí hiệu");
  assert.deepEqual([...sang(docMach(mA), { dong: ["K1"], thao: ["Đ1"] })], [], "đèn nối tiếp: tháo Đ1 thì Đ2 cũng tắt");
  assert.deepEqual([...sang(docMach(mB), { dong: ["K1", "K3"] })].sort(), ["Đ2", "Đ3"], "K2 mở thì Đ1 tắt");
  assert.throws(() => docBuoc(doi(tim("Hình là các bước cơ bản trong thiết kế kĩ thuật").svg, /<polygon [^>]*\/>/, "")), /mũi tên/, "bộ đọc các bước bắt thiếu mũi tên");
  assert.throws(() => moDunCho("đèn tự sáng khi trời tối và phòng nóng"), /đúng một loại/, "bảng mô đun bắt việc nói hai đại lượng");
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Theo bài học, mạch điện là gì?");
  assert.ok(khac, "câu dùng để tự thử bộ dò");
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  assert.deepEqual(thu([tim("Bảo tàng bán vé 30 nghìn đồng"), gia(khac, "Ví dụ: tổng tiền là 300.")]), ["300"]);
  const noi = tim("Nối mỗi việc với lợi ích phù hợp");
  assert.deepEqual(thu([noi, gia(khac, noi.l[0] + " là " + noi.r[0].toLowerCase() + ".")]), [noi.l[0] + " → " + noi.r[0]]);
  const sx = tim("Bạn Đạt lắp mạch tự bật quạt");
  assert.deepEqual(thu([sx, gia(khac, "Trước hết " + sx.o[0].toLowerCase() + ", rồi " + sx.o[1].toLowerCase() + ".")]), [sx.o[0] + " | " + sx.o[1]]);
  assert.deepEqual(thu([tim("cần tự tách những quả cà chua"), Object.assign({}, khac, { svg: '<svg viewBox="0 0 160 20"><text x="5" y="15" font-size="13">Cảm biến màu sắc</text></svg>' })]), ["Cảm biến màu sắc"]);
  assert.deepEqual(thu([tim("bóng đèn Đ2 bị cháy"), gia(khac, "Số đèn sáng là 1.")]), []); // số dưới 10 không dò
  daDoc.clear();
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ như sách: mỗi tên tính là một từ
const GOP = ["scratch 3 0", "lop 8b", "lop 8c"].sort((a, b) => b.length - a.length);
// cụm chung của hai môn (tên chủ đề, tên bài, tên chương, tên khối lệnh, tên mô đun, tên nghề, tên các bước, tiêu chí như sách; cách hỏi chung):
// không tính khi so chuỗi
const TU_CHUNG = ["Mỗi ý sau đúng hay sai", "Giải quyết vấn đề với sự trợ giúp của máy tính", "Hướng nghiệp với Tin học", "Từ thuật toán đến chương trình",
  "Biểu diễn dữ liệu", "Cấu trúc điều khiển", "Tin học với nghề nghiệp", "Ngày Quốc tế trẻ em gái với công nghệ thông tin", "khi bấm vào lá cờ xanh",
  "lặp lại cho đến khi", "nếu không thì", "Chương III An toàn điện", "Chương IV Kĩ thuật điện", "Chương V Thiết kế kĩ thuật", "Biện pháp an toàn điện",
  "Sơ cứu người bị tai nạn điện", "Khái quát về mạch điện", "Cảm biến và mô đun cảm biến", "Mạch điện điều khiển sử dụng mô đun cảm biến",
  "Ngành nghề trong lĩnh vực kĩ thuật điện", "Giới thiệu về thiết kế kĩ thuật", "Các bước cơ bản trong thiết kế kĩ thuật", "mô đun cảm biến",
  "lĩnh vực kĩ thuật điện", "Kĩ thuật viên kĩ thuật điện", "Thợ lắp đặt và sửa chữa thiết bị điện", "Nhà thiết kế sản phẩm và may mặc",
  "Nhà thiết kế và trang trí nội thất", "Kiến trúc sư cảnh quan", "Kiến trúc sư xây dựng", "Kĩ sư vũ trụ hàng không", "Kĩ sư cơ học, cơ khí",
  "Xác định vấn đề, xây dựng tiêu chí", "Tìm hiểu tổng quan, đề xuất giải pháp", "Xây dựng nguyên mẫu", "Thử nghiệm, đánh giá", "Lập hồ sơ kĩ thuật",
  "Đấu nối đúng, chắc chắn, an toàn", "xoa bóp tim ngoài lồng ngực", "hà hơi thổi ngạt", "Đưa nạn nhân đến cơ sở y tế gần nhất"].sort((a, b) => b.length - a.length);
// cụm 3 từ chung của hai môn (cho bộ dò lộ của tests/soat-nhap.js)
const CUM_CHUNG = ["xâu kí tự", "các khối lệnh", "giá trị của", "khi chương trình", "chương trình chạy", "một biểu thức", "chia lấy dư", "khối lặp lại", "lặp lại cho",
  "lại cho đến", "cho đến khi", "khi bấm vào", "bấm vào lá", "vào lá cờ", "lá cờ xanh", "trong khối lặp", "lệnh trong khối", "các lệnh trong", "chạy các lệnh",
  "ngôn ngữ lập", "ngữ lập trình", "nhân vật phải", "của dòng điện", "dòng điện đi", "điện đi qua", "nguồn điện cho", "đồ dùng điện", "an toàn điện",
  "tai nạn điện", "bị điện giật", "lưới điện cao", "điện cao áp", "các phần tử", "mô đun cảm", "đun cảm biến", "nhà thiết kế", "kiến trúc sư", "kĩ sư cơ"];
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
console.log(n + " câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + MON.map((s) => s.from.length + " đề cố định, " + s.kho.filter((q) => q.src === s.pool).length + " câu riêng, mỗi lần rút " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
