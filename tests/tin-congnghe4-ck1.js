// Kiểm tra hai ngân hàng lớp 4 cuối kì I: Tin học (data/banks/4-tin.js, tin4-ck1-*) và Công nghệ (data/banks/4-congnghe.js,
// congnghe4-ck1-*). Hai kho làm ở Phiên N3, N3b thành một kho Tin học và Công nghệ 4 (tincn4-ck1-*, chưa có script kiểm tra); Phiên 9ad
// (L58) tách thành hai môn: Đề 1, Đề 2 của mỗi môn là câu 1–13 (Tin học), 14–25 (Công nghệ) của đề cũ; chữ câu, mức, thứ tự giữ nguyên,
// chủ đề bỏ tiền tố “Tin học · ”, “Công nghệ · ”. Script viết ở Phiên 9ad theo mẫu tests/tin-congnghe4-ck2.js.
// Mỗi kho = Đề 1 + Đề 2 (13 câu Tin học, 12 câu Công nghệ mỗi đề, 20 phút) + câu riêng của đề ngẫu nhiên (Phiên BS4-hk1-tin-congnghe
// thêm 44 câu Tin học, 36 câu Công nghệ để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề”; ô ghi ở THEM). Kiểm tra: mã, môn, số
// phút, số câu, file, kì thi ck1-l4 gắn đủ đề; lời dặn (phạm vi theo bài, không ghi số câu từng mức, “Có lời giải từng câu.”, “ma
// trận”, “cấu trúc đề”); mức độ và ma trận (Tin học 5 Biết, 4 Hiểu, 4 Vận dụng; Công nghệ 5 – 4 – 3), chủ đề không còn tiền tố; Đề 2
// chia đúng ma trận, Đề 1 đủ chủ đề theo thứ tự của ma trận (Đề 1 làm trước khi có ma trận nên lệch mức: câu ở ô ma trận không rút ghi
// ở KHONG_RUT); ô nào của ma trận cũng đủ câu; rút thử nhiều lần (đúng ma trận, không ghi chú, gặp đủ câu rút được; đã làm hết một đề
// cố định thì rút câu chưa làm trước, làm hết cả hai đề thì rút toàn câu riêng); kiểu Đ/S của câu đúng/sai 4 ý không lặp trong một kho; đáp án đúng không dài hơn hẳn lựa chọn
// sai; nối cột không có hai ô phải trùng nhau; câu sắp xếp có từ 4 ô; đề bài không trùng câu nào khác trong hai file; dò lộ đáp án
// giữa các câu của cùng một kho (như tests/tin-congnghe4-ck2.js: số ở vị trí kết quả, cặp nối có cả hai vế, chuỗi của câu sắp xếp:
// không được có, trừ chỗ lộ cũ ở LO_CU; đáp án bằng chữ có ở câu kia in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM). Tên câu:
// <mã môn>:<đề>#<số câu trong đề>, ví dụ tin:de1#12. Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ của câu với chữ OCR
// của Tin học 4, Công nghệ 4 (và lớp 5 nếu có) sau khi bỏ dấu, gộp nguyên âm: không có chuỗi 8 từ liền nhau trùng sách (DO_SACH=1 in
// chuỗi 6 từ); với mọi câu của các kho khác: không có chuỗi 8 từ trùng (DO_KHO=1 in chuỗi 5 từ).
// Câu riêng (tên tin:ngau-nhien#1, congnghe:ngau-nhien#1…): tính lại đáp án bằng bảng, bằng code ở CHECKS (ngón tay gõ phím số, chữ gõ kiểu
// Telex, chỗ đặt phím cách và dấu câu, cây thư mục và chậu cây trong hình, số chậu, nước pha, giờ ngâm hạt, lịch tưới, thứ tự các bước, cặp
// nối, dạng thông tin, từ khoá); câu nào có hình, có số, câu nối, sắp xếp, điền, đúng/sai 4 ý cũng phải có kiểm tra; không dùng tên nhân
// vật của sách; chủ đề nào của ma trận cũng có từ 10 câu chấm tự động. Cài lỗi vào hình, bảng, câu để thử bộ đọc và bộ dò (cuối script).
// Chạy: node tests/tin-congnghe4-ck1.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // “3 000” → 3000
const vn = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, " "); // 8000 → “8 000”

/* ---------- hai kho: [mã môn, môn, file, số câu mỗi đề, số câu từng mức (Biết, Hiểu, Vận dụng), bài trong lời dặn, số câu riêng] ---------- */
const MON = [["tin", "Tin học", "4-tin.js", 13, [5, 4, 4], "Tin học 4, Bài 1–9", 44], ["congnghe", "Công nghệ", "4-congnghe.js", 12, [5, 4, 3], "Công nghệ 4, Bài 1–6", 36]]
  .map(([m, mon, file, n, muc, bai, rieng]) => {
    const S = { m, mon, file, n, muc, bai, rieng, de1: m + "4-ck1-de1", de2: m + "4-ck1-de2", pool: m + "4-ck1-ngau-nhien" };
    S.p = bank(S.pool); S.d1 = bank(S.de1); S.d2 = bank(S.de2);
    assert.ok(S.p && S.d1 && S.d2, "thiếu đề " + m + "4-ck1");
    assert.deepEqual(S.p.pool.from, [S.de1, S.de2], S.pool + ": from là Đề 1 và Đề 2");
    [S.p, S.d1, S.d2].forEach((b) => assert.ok(b.grade === 4 && b.subject === mon && b.minutes === 20 && b.n === n && b.file === file,
      `${b.id}: lớp 4, môn ${mon}, 20 phút, ${n} câu, file ${file}`));
    assert.equal(S.d1.questions.length, n); assert.equal(S.d2.questions.length, n);
    S.kho = S.p.questions; S.mine = S.kho.filter((q) => q.src === S.pool);
    assert.equal(S.mine.length, rieng, `${S.pool}: ${rieng} câu riêng (Phiên BS4-hk1-tin-congnghe)`);
    assert.equal(S.kho.length, 2 * n + rieng, `${S.pool}: kho = ${2 * n} câu của hai đề cố định và ${rieng} câu riêng`);
    return S;
  });
const [T, C] = MON;
const kho = MON.flatMap((S) => S.kho), mine = MON.flatMap((S) => S.mine);
// kì thi cuối kì I lớp 4 trong lịch mặc định gắn đủ sáu đề, môn thi có Tin học, Công nghệ (không còn “Tin học và Công nghệ”)
{
  const c = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), c);
  const ev = (c.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "ck1-l4");
  assert.ok(ev, "thiếu kì ck1-l4");
  MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l4")));
  assert.ok(ev.subjects.includes("Tin học") && ev.subjects.includes("Công nghệ") && !ev.subjects.includes("Tin học và Công nghệ"), "môn thi của ck1-l4");
}
// lời dặn (Quy định chung của các phiên N, ý “Lời dặn”): phạm vi theo bài; không ghi số câu từng mức, “Có lời giải từng câu.”, “ma trận”
MON.forEach((S) => [S.d1, S.d2, S.p].forEach((b) => {
  assert.ok(b.note.startsWith(`Học kì I (sách Kết nối tri thức, ${S.bai})`), b.id + ": lời dặn ghi phạm vi " + S.bai);
  assert.ok(/đề cương của trường/.test(b.note) && !/mức Biết|lời giải từng câu|ma trận|cấu trúc đề|\d+ câu/i.test(b.note), b.id + ": lời dặn theo ý “Lời dặn”");
  assert.ok(b.note.split(/[.!?](?:\s|$)/).filter((x) => x.trim()).length <= 3, b.id + ": lời dặn một đến ba câu");
}));

/* ---------- mức độ và ma trận (mỗi kho) ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
// câu của Đề 1 ở ô ma trận không rút (Đề 1 làm trước khi có ma trận, Phiên N3b): vẫn có ở đề “Ôn chủ đề”
const KHONG_RUT = { tin: [], congnghe: ["de1#11"] };
const ten = new Map();
MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => S.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("4-ck1-", ":") + "#" + (i + 1)))));
// câu riêng Phiên BS4-hk1-tin-congnghe thêm, để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề” (môn → chủ đề|mức → số câu); chỉ ở ô có rút,
// ô hai mức chia đều (Bài trình chiếu: ô ba mức, câu cũ 3 – 2 – 1 nên thêm 1 – 1 – 2)
const THEM = {
  tin: { "Phần cứng và phần mềm|1": 3, "Phần cứng và phần mềm|2": 3, "Gõ bàn phím đúng cách|1": 3, "Gõ bàn phím đúng cách|3": 3,
    "Thông tin trên trang web|1": 3, "Thông tin trên trang web|3": 3, "Tìm kiếm thông tin trên Internet|3": 8, "Tệp và thư mục|1": 3,
    "Tệp và thư mục|2": 3, "Dùng phần mềm khi được phép|2": 8, "Bài trình chiếu|1": 1, "Bài trình chiếu|2": 1, "Bài trình chiếu|3": 2 },
  congnghe: { "Lợi ích của hoa, cây cảnh|1": 3, "Lợi ích của hoa, cây cảnh|2": 3, "Một số loại hoa, cây cảnh|1": 6,
    "Vật liệu và dụng cụ trồng cây trong chậu|1": 3, "Vật liệu và dụng cụ trồng cây trong chậu|3": 3, "Gieo hạt hoa, cây cảnh trong chậu|2": 3,
    "Gieo hạt hoa, cây cảnh trong chậu|3": 3, "Trồng hoa, cây cảnh trong chậu|1": 3, "Trồng hoa, cây cảnh trong chậu|2": 3,
    "Chăm sóc hoa, cây cảnh trong chậu|2": 3, "Chăm sóc hoa, cây cảnh trong chậu|3": 3 }
};
MON.forEach((S) => {
  const M = S.p.pool.matrix, cells = Object.values(M);
  assert.ok(cells.every(Array.isArray), S.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), S.muc, `${S.pool}: ma trận ${S.muc.join(" – ")}`);
  assert.ok(Object.keys(M).every((t) => !/^(Tin học|Công nghệ) · /.test(t)), S.pool + ": chủ đề không còn tiền tố “Tin học · ”, “Công nghệ · ” (Phiên 9ad)");
  [S.d1, S.d2].forEach((b) => assert.deepEqual([...new Set(b.questions.map((q) => q.topic))], Object.keys(M), `${b.id} đủ chủ đề, theo thứ tự của ma trận`));
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(S.d2.questions, t, l)), v, `${S.de2} đúng ma trận ở chủ đề ${t}`));
  Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => assert.ok(dem(S.kho, t, l) >= v[l - 1], `${S.pool}: ô (${t}, mức ${l}) thiếu câu`)));
  { const d = {}; S.mine.forEach((q) => { const k = q.topic + "|" + q.lv; d[k] = (d[k] || 0) + 1; }); assert.deepEqual(d, THEM[S.m], S.pool + ": câu riêng đúng chủ đề, mức ghi ở THEM"); }
  const khongRut = S.kho.filter((q) => !(M[q.topic][q.lv - 1] > 0)).map((q) => ten.get(q).replace(S.m + ":", ""));
  assert.deepEqual(khongRut, KHONG_RUT[S.m], S.pool + ": câu ở ô ma trận không rút");
  // rút thử: đúng ma trận, không ghi chú, gặp đủ câu rút được; đã làm hết đề cố định nào thì không rút lại câu của đề đó (ô nào cũng còn
  // câu riêng chưa làm); làm hết cả hai đề thì rút toàn câu riêng
  const seen = new Set();
  for (let k = 0; k < 400; k++) {
    const d = Quiz.draw(S.p);
    assert.equal(d.notes.length, 0, S.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, S.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${S.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.equal(seen.size, S.kho.length - khongRut.length, `${S.pool}: 400 lần rút thử phải gặp đủ câu rút được của kho`);
  [[S.de1], [S.de2], [S.de1, S.de2]].forEach((lam) => {
    const hist = (q) => (lam.includes(q.src) ? { done: 1, wrong: 0 } : null);
    for (let k = 0; k < 30; k++) {
      const d = Quiz.draw(S.p, hist);
      assert.equal(d.notes.length, 0); assert.equal(d.questions.length, S.n);
      assert.ok(d.questions.every((q) => !lam.includes(q.src)), `đã làm hết ${lam.join(", ")} thì không rút lại câu của đề đó`);
    }
  });
  // chủ đề nào của ma trận cũng có từ 10 câu chấm tự động trong các đề có sẵn cùng file (đề “Ôn chủ đề”; câu trùng tính một lần)
  const it = Object.keys(M).map((t) => [t, new Set(BANKS.filter((b) => b.file === S.file).flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
  it.forEach(([t, n]) => assert.ok(n >= 10, `chủ đề “${t}” (${S.file}) chỉ có ${n} câu chấm tự động, cần từ 10 câu`));
  console.log(`${S.mon} 4 cuối kì I, số câu chấm tự động của từng chủ đề (đề “Ôn chủ đề”): ` + it.map(([t, n]) => `${t} ${n}`).join("; "));
});

/* ---------- hình của câu riêng (Phiên BS4-hk1-tin-congnghe): hai cây thư mục, một chậu cây bổ dọc ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const TAGS = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const LINES = (svg) => TAGS(svg, "line").map((a) => ({ a: [+a.x1, +a.y1], b: [+a.x2, +a.y2] }));
const TEXTS = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const daDoc = new Set(); // hình đã đọc lại bằng code
// chữ trong hình từ cỡ 13 và nằm trọn trong khung hình (ước bề rộng chữ theo Noto Sans)
const chuHinh = (svg, at) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]);
  TEXTS(svg).forEach((t) => {
    assert.ok(t.fs >= 13, `${at}: chữ “${t.t}” cỡ ${t.fs}, cần từ cỡ 13`);
    assert.ok(t.at[0] >= v[0] && t.at[0] + 0.56 * t.fs * [...t.t].length <= v[0] + v[2] && t.at[1] - 0.75 * t.fs >= v[1] && t.at[1] + 0.25 * t.fs <= v[1] + v[3], `${at}: chữ “${t.t}” tràn khỏi khung hình`);
  });
};
/* Cây thư mục (vẽ và đọc như docCay của tests/tin-congnghe5-ck1.js): mỗi dòng một tên, lùi vào 26 đơn vị mỗi mức, dòng đầu là ổ đĩa; bên trái
   tên một biểu tượng: ổ đĩa tô màu line, thư mục tô màu sun, tệp tô màu surface (tên có đuôi). Cha của một dòng là dòng gần nhất phía trên có
   mức nhỏ hơn một; mỗi thư mục có con một đoạn nối dọc, mỗi con một đoạn nối ngang, không có đoạn thừa. Trả về { cha(tên), tep(tên): mọi tệp
   bên trong, kể cả trong thư mục con; ngay(tên): tệp nằm ngay bên trong }. */
const docCay = (svg) => {
  daDoc.add(svg);
  const tx = TEXTS(svg).sort((a, b) => a.at[1] - b.at[1]), x0 = tx[0].at[0], rc = TAGS(svg, "rect").map((a) => ({ x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill }));
  const nut = tx.map((t) => {
    const d = (t.at[0] - x0) / 26;
    assert.ok(Number.isInteger(d) && d >= 0, `“${t.t}” lùi vào đúng bội của 26 đơn vị`);
    const ic = rc.filter((k) => k.x + k.w <= t.at[0] - 4 && k.x >= t.at[0] - 24 && k.y < t.at[1] && k.y + k.h > t.at[1] - 12);
    assert.equal(ic.length, 1, `“${t.t}” có đúng một biểu tượng bên trái`);
    const loai = { line: "o", sun: "thu-muc", surface: "tep" }[ic[0].fill];
    assert.ok(loai, `biểu tượng của “${t.t}” tô màu line, sun hoặc surface`);
    return { ten: t.t, d, y: t.at[1], ic: ic[0], loai };
  });
  assert.ok(/^Ổ đĩa [A-Z]:$/.test(nut[0].ten) && nut[0].loai === "o" && rc.length === nut.length, "dòng đầu ghi “Ổ đĩa D:”, mỗi dòng đúng một biểu tượng");
  assert.equal(new Set(nut.map((v) => v.ten)).size, nut.length, "mỗi tên chỉ một dòng");
  nut.forEach((v, i) => {
    if (i === 0) return;
    assert.ok(v.d >= 1 && v.d <= nut[i - 1].d + 1, `“${v.ten}” chỉ sâu hơn dòng trên tối đa một mức`);
    for (let j = i - 1; j >= 0; j--) if (nut[j].d === v.d - 1) { v.cha = nut[j]; break; }
    assert.equal(v.loai === "tep", /\.[a-z0-9]{2,4}$/.test(v.ten), `“${v.ten}”: tên có đuôi thì là tệp, không thì là thư mục`);
    assert.ok(v.cha.loai !== "tep" && v.loai !== "o", `“${v.ten}” nằm trong ổ đĩa hoặc thư mục`);
  });
  const ln = LINES(svg), dung = new Set();
  const tim = (f, s) => { const k = ln.filter((l, i) => !dung.has(i) && f(l)); assert.equal(k.length, 1, s); dung.add(ln.indexOf(k[0])); };
  nut.forEach((p) => {
    const con = nut.filter((v) => v.cha === p); if (!con.length) return;
    const cx = p.ic.x + p.ic.w / 2;
    tim((l) => l.a[0] === cx && l.b[0] === cx && Math.abs(Math.min(l.a[1], l.b[1]) - (p.ic.y + p.ic.h)) <= 2 && close(Math.max(l.a[1], l.b[1]), con[con.length - 1].y - 6), `“${p.ten}” có đoạn nối dọc xuống tới con cuối`);
    con.forEach((c) => tim((l) => l.a[1] === c.y - 6 && l.b[1] === c.y - 6 && Math.min(l.a[0], l.b[0]) === cx && Math.abs(Math.max(l.a[0], l.b[0]) - c.ic.x) <= 3, `“${c.ten}” có đoạn nối ngang tới “${p.ten}”`));
  });
  assert.equal(dung.size, ln.length, "cây thư mục không có đoạn nối thừa");
  const theo = (s) => { const v = nut.find((k) => k.ten === s); assert.ok(v, "cây không có “" + s + "”"); return v; };
  const trong = (v, p) => { for (let k = v.cha; k; k = k.cha) if (k === p) return true; return false; };
  return { cha: (s) => theo(s).cha.ten, tep: (s) => nut.filter((v) => v.loai === "tep" && trong(v, theo(s))).map((v) => v.ten), ngay: (s) => nut.filter((v) => v.loai === "tep" && v.cha === theo(s)).map((v) => v.ten) };
};
/* Chậu cây bổ dọc: hai đường gấp khúc là thành và nửa đáy chậu, giữa hai nửa đáy là lỗ thoát nước; đa giác tô sun-soft là giá thể; hình bầu dục
   tô line nằm sát đáy, che hết lỗ, là viên sỏi; các hình bầu dục tô ok-soft là lá. Mỗi số có một đường chỉ, đầu kia là chấm tròn nằm trên phần
   được chỉ. Trả về { số: phần }. */
const docChau = (svg) => {
  daDoc.add(svg);
  const el = TAGS(svg, "ellipse").map((a) => ({ x: +a.cx, y: +a.cy, rx: +a.rx, ry: +a.ry, fill: a.fill })), thanh = TAGS(svg, "polyline").map((a) => pts2(a.points));
  const dat = TAGS(svg, "polygon").filter((a) => a.fill === "sun-soft").map((a) => pts2(a.points)), soi = el.filter((e) => e.fill === "line"), la = el.filter((e) => e.fill === "ok-soft");
  assert.ok(thanh.length === 2 && dat.length === 1 && soi.length === 1 && la.length >= 2, "chậu có hai thành, một lớp giá thể, một viên sỏi, có lá");
  const day = Math.max(...thanh.flat().map((p) => p[1])), mep = thanh.map((t) => t.filter((p) => p[1] === day).map((p) => p[0])), lo = [Math.max(...mep[0]), Math.min(...mep[1])];
  assert.ok(lo[0] < lo[1] && soi[0].x - soi[0].rx < lo[0] && soi[0].x + soi[0].rx > lo[1] && close(soi[0].y + soi[0].ry, day), "viên sỏi nằm sát đáy, che hết lỗ thoát nước");
  const trong = (p, g) => { let k = false; for (let i = 0, j = g.length - 1; i < g.length; j = i++) if (g[i][1] > p[1] !== g[j][1] > p[1] && p[0] < ((g[j][0] - g[i][0]) * (p[1] - g[i][1])) / (g[j][1] - g[i][1]) + g[i][0]) k = !k; return k; };
  const trongEl = (p, e) => ((p[0] - e.x) / e.rx) ** 2 + ((p[1] - e.y) / e.ry) ** 2 <= 1;
  const cach = (p, a, b) => { const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2))); return Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1])); };
  const cham = TAGS(svg, "circle").map((a) => [+a.cx, +a.cy]), ln = LINES(svg), ra = {};
  TEXTS(svg).forEach((t) => {
    const l = ln.filter((k) => [k.a, k.b].some((p) => Math.abs(p[1] - (t.at[1] - 5)) <= 2 && Math.min(Math.abs(p[0] - t.at[0]), Math.abs(p[0] - t.at[0] - 9)) <= 10));
    assert.equal(l.length, 1, `số ${t.t} có đúng một đường chỉ`);
    const c = cham.filter((p) => [l[0].a, l[0].b].some((k) => close(k[0], p[0]) && close(k[1], p[1]))); assert.equal(c.length, 1, `đường chỉ của số ${t.t} có một chấm ở đầu`);
    const p = c[0], phan = trongEl(p, soi[0]) ? "viên sỏi" : la.some((e) => trongEl(p, e)) ? "lá cây" : thanh.some((g) => g.slice(1).some((k, i) => cach(p, g[i], k) <= 2.5)) ? "thành chậu" : trong(p, dat[0]) ? "lớp giá thể" : "";
    assert.ok(phan && !Object.values(ra).includes(phan), `số ${t.t} chỉ vào một phần riêng của chậu cây`); ra[t.t] = phan;
  });
  assert.equal(Object.keys(ra).length, cham.length, "mỗi chấm một số");
  return ra;
};

/* ---------- bảng tra cho câu riêng (sách Tin học 4, Công nghệ 4 in năm 2026) ---------- */
// Tin học 4 Bài 2 (tr. 11, 13): ngón tay phụ trách từng phím số
const NGON = { 1: "út trái", 2: "áp út trái", 3: "giữa trái", 4: "trỏ trái", 5: "trỏ trái", 6: "trỏ phải", 7: "trỏ phải", 8: "giữa phải", 9: "áp út phải", 0: "út phải" };
const HANG_CHU = "qwertyuiop"; // hàng phím trên, từ trái sang phải; tay phải gõ từ y
// Bài 7 (tr. 31): kiểu gõ Telex; từ có một nguyên âm, phím dấu thanh gõ ở cuối từ
const telex = (w) => {
  const DAU = { s: "\u0301", f: "\u0300", r: "\u0309", x: "\u0303", j: "\u0323" }, m = /^(.*?)([sfrxj])?$/.exec(w);
  const t = m[1].replace(/aa/g, "â").replace(/aw/g, "ă").replace(/ee/g, "ê").replace(/oo/g, "ô").replace(/ow/g, "ơ").replace(/uw/g, "ư").replace(/dd/g, "đ"), na = t.match(/[aăâeêioôơuưy]/g) || [];
  assert.equal(na.length, 1, "bộ gõ thử chỉ nhận từ có một nguyên âm: " + w);
  return t.replace(na[0], (na[0] + (m[2] ? DAU[m[2]] : "")).normalize("NFC"));
};
// cặp nối đúng của các câu nối cột (vế trái → vế phải)
const NOI = {
  // Tin học: việc hại máy (Bài 1), điều cần biết → từ khoá (Bài 4), việc làm → điều dễ xảy ra (Bài 5), dùng phần mềm không có bản quyền → thiệt hại (Bài 6, tr. 29)
  "Cầm mép màn hình để nhấc máy tính xách tay": "Bản lề lỏng ra, dễ gãy", "Để chân ghế đè lên dây sạc": "Đứt bên trong, không nạp được điện", "Cắm USB nhặt được vào máy tính": "Dễ bị nhiễm virus",
  "Chiều nay có cần mang áo mưa không?": "dự báo thời tiết", "“Window” nghĩa là gì?": "từ điển tiếng Anh", "Đội tuyển nước mình tối qua thắng hay thua?": "kết quả bóng đá",
  "Xoá một tệp nằm trong thư mục của trò chơi đã cài": "Mở lên thì báo lỗi, không chạy được", "Rút USB ra khi máy đang chép dở": "Bản sao bị thiếu, phải làm lại từ đầu",
  "Đặt tên các bài làm là «1», «2», «3»": "Lúc cần không nhớ bài nào ở đâu",
  "Phần mềm báo lỗi giữa chừng": "Không biết nhờ ai sửa giúp", "Đoàn kiểm tra đến cửa hàng": "Bị phạt tiền", "Phần mềm có kèm chương trình lạ": "Ảnh, thư riêng bị lấy trộm",
  // Công nghệ: công dụng khác (Bài 1, tr. 10), bộ phận cây sen (Bài 2, tr. 15), đặc điểm nhận ra cây (hình tr. 7–8), nguồn gốc giá thể (Bài 3,
  // tr. 19), việc làm chưa đúng khi trồng (Bài 5), dấu hiệu của cây (Bài 6)
  "Hoa oải hương": "Làm nước hoa, túi thơm", "Hoa cúc": "Phơi khô, pha trà uống", "Cây nha đam": "Lấy phần thịt lá nấu chè",
  "Hạt sen": "Nấu chè", "Ngó sen": "Trộn nộm (gỏi)", "Lá sen": "Gói xôi, gói cốm", "Bông sen": "Cắm lọ, dâng lễ",
  "Nha đam": "Lá mọng, mép có gai nhỏ, bên trong nhầy", "Lưỡi hổ": "Lá dẹt, cứng, mọc thẳng đứng, viền vàng", "Lan ý": "Hoa trắng, cong như chiếc thìa",
  "Phát lộc": "Thân có đốt như tre, cắm trong lọ nước vẫn sống",
  "Trấu hun": "Vỏ của hạt thóc", "Mùn cưa": "Gỗ được xẻ ở xưởng mộc", "Than bùn": "Cây cỏ mục lâu năm ở đầm lầy",
  "Trồng xong mà quên tưới nước": "Cây héo, lá rũ xuống", "Nén giá thể thật chặt quanh gốc": "Rễ khó mọc dài ra", "Để xẻng dính đất ngoài mưa": "Dụng cụ mau gỉ, hỏng",
  "Lá mềm rũ, nhấc chậu thấy nhẹ bẫng": "Thiếu nước", "Lá thủng lỗ chỗ, mép lá nham nhở": "Bị sâu, ốc sên ăn", "Gốc cây mềm nhũn, rễ có mùi thối": "Thừa nước"
};
// thứ tự của hai câu sắp xếp: từ khoá từ rộng đến hẹp (giấy → việc gấp giấy → gấp con vật → cách gấp đúng con hạc), sao chép tệp (Bài 5, tr. 25)
const BUOC = [
  [/^giấy$/, /^gấp giấy$/, /^gấp con vật bằng giấy$/, /^cách gấp con hạc giấy$/],
  [/^Mở thư mục có tệp/, /^Nháy chọn tệp/, /lệnh Copy/, /^Mở USB rồi chọn lệnh Paste$/]
];

/* ---------- tính lại câu riêng: has (chữ có trong đề bài), right(q) (đáp án tính bằng code; với câu nối, sắp xếp, đúng/sai 4 ý: xét xong trả
   về true) ---------- */
const motDung = (q, f) => { assert.deepEqual(q.o.map((o) => Boolean(f(o))), q.o.map((o, i) => i === 0), "chỉ lựa chọn đầu khớp: " + q.q.slice(0, 50)); return q.o[0]; };
const theoBang = (q, bang) => { const a = q.o.map((o) => { const k = bang.filter(([re]) => re.test(o)); assert.equal(k.length, 1, "ý chưa có (hay khớp hai dòng) trong bảng: " + o); return typeof k[0][1] === "function" ? k[0][1](o) : k[0][1]; }); assert.deepEqual(q.a, a, "Đ/S theo bảng: " + q.q.slice(0, 50)); return true; };
const dungSaiX = (q) => { q.a.forEach((a, i) => { const m = new RegExp(`(?:^|[ ,])${"abcd"[i]}\\)[^:]*: `).exec(q.x) || new RegExp(`${"abcd"[i]}\\)(?:, [a-d]\\))* (Đúng|Sai)`).exec(q.x); assert.ok(m, `lời giải nhắc ý ${"abcd"[i]}`); assert.ok(new RegExp(`${"abcd"[i]}\\)(?:, [a-d]\\))* ${a ? "Đúng" : "Sai"}`).test(q.x), `lời giải ý ${"abcd"[i]} ghi đúng ${a ? "Đúng" : "Sai"}`); }); };
const noi = (q) => { q.l.forEach((l, i) => { assert.ok(NOI[l], "vế trái chưa có trong bảng NOI: " + l); assert.equal(q.r[i], NOI[l], "cặp nối của " + l); }); q.r.slice(q.l.length).forEach((x) => assert.ok(!q.l.some((l) => NOI[l] === x), "ô thừa đúng với một vế trái: " + x)); return true; };
const buoc = (q, res) => { assert.equal(q.o.length, res.length); q.o.forEach((o, i) => assert.deepEqual(res.map((re) => re.test(o)), res.map((_, k) => k === i), "bước " + (i + 1) + ": " + o)); return true; };
const CHECKS = [
  // Tin học 4
  { S: T, has: "Hân dùng ngón nào để gõ số", right: (q) => { const so = /để gõ số (\d)/.exec(q.q)[1]; assert.ok(q.q.includes(`điểm ${so} vào`)); return motDung(q, (o) => o.toLowerCase().replace("ngón ", "").replace(" tay ", " ") === NGON[so]); } },
  { S: T, has: "Dòng nào gõ phím cách và dấu câu đúng", right: (q) => motDung(q, (o) => !/\s[,.]/.test(o) && !/,(?! \S)/.test(o) && /\.$/.test(o)) },
  { S: T, has: "Bạn cần gõ số nhà", right: (q) => { const so = /số nhà (\d+)/.exec(q.q)[1], d = [...so].map((c) => NGON[c]).join(", "); return motDung(q, (o) => o.toLowerCase() === d); } },
  { S: T, has: "Vy đã dùng mấy ngón tay khác nhau", right: (q) => { const p = /phím số ([\d, ]+) bằng/.exec(q.q)[1].split(", "); assert.equal(p.length, 4); return new Set(p.map((c) => NGON[c])).size; } },
  { S: T, has: "Linh định gõ chữ", right: (q) => {
    const cap = [...q.q.matchAll(/“(\w)” thì máy hiện “(\w)”/g)].map((m) => [HANG_CHU.indexOf(m[1]), HANG_CHU.indexOf(m[2])]);
    assert.ok(cap.length === 2 && cap.every(([a, b]) => a >= HANG_CHU.indexOf("y") && b === a + 1), "hai chữ do tay phải gõ, máy hiện chữ ở ngay bên phải");
    assert.ok(/tay trái gõ vẫn đúng/.test(q.q) && /lệch sang phải một phím/.test(q.x)); return motDung(q, (o) => /tay phải/.test(o)); } },
  { S: T, has: "Trang web của một vườn thú", right: (q) => theoBang(q, [[/^Bài viết/, "văn bản"], [/^Tấm ảnh/, "hình ảnh"], [/^Đoạn quay/, "video"], [/nghe .*hót/, "âm thanh"]].map(([re, d]) => [re, (o) => new RegExp("thông tin dạng " + d + "\\.$").test(o)])) },
  { S: T, has: "tìm công thức làm bánh trôi", right: (q) => theoBang(q, [[/./, (o) => /bánh trôi/.test(o)]]) },
  { S: T, has: "con hạc giấy", right: (q) => buoc(q, BUOC[0]) },
  { S: T, has: "thêm một bản của tệp", right: (q) => buoc(q, BUOC[1]) },
  { S: T, has: "nằm ngay trong thư mục nào", right: (q) => { const c = docCay(q.svg), t = /[Tt]hư mục «([^»]+)» nằm/.exec(q.q)[1]; return motDung(q, (o) => o === c.cha(t)); } },
  { S: T, has: "Trong USB có thêm mấy tệp", right: (q) => {
    const c = docCay(q.svg), t = /thư mục «([^»]+)»/.exec(q.q)[1], n = c.tep(t).length, k = c.ngay(t).length;
    assert.ok(k > 0 && k < n && q.x.includes(`${k} + ${n - k} = ${n}`), "có tệp nằm ngay trong và tệp trong thư mục con; lời giải ghi phép cộng"); return n; } },
  { S: T, has: "học bảng nhân", right: (q) => theoBang(q, [[/là tác giả của phần mềm/, true], [/có quyền cho mọi người dùng/, true], [/có quyền bán/, true], [/đem bán lại/, false]]) },
  { S: T, has: "trình chiếu từ trang đầu tiên", right: () => "F5" },
  { S: T, has: "dùng kiểu gõ Telex", right: (q) => {
    const [muon, ra] = [...q.q.matchAll(/“(\S+) tràm”/g)].map((m) => m[1].toLowerCase()), [sai, dung] = [...q.x.matchAll(/gõ (\w+f)\b/gi)].map((m) => m[1].toLowerCase()), k = new Set();
    assert.ok(telex(sai) === ra && telex(dung) === muon && telex("tramf") === "tràm", "chữ gõ trong lời giải ra đúng hai chữ của đề");
    for (let i = 0; i <= sai.length; i++) for (const c of "abcdefghijklmnopqrstuvwxyz") { const w = sai.slice(0, i) + c + sai.slice(i); let t; try { t = telex(w); } catch { continue; } if (t === muon) k.add(c); }
    assert.equal(k.size, 1, "chỉ một phím thêm vào thì ra đúng chữ"); return motDung(q, (o) => o === "Phím " + [...k][0]); } },
  { S: T, has: "lỡ tay chọn hiệu ứng", right: (q) => { // mỗi trang một hiệu ứng, chọn sau thay chọn trước: muốn lại hiệu ứng đầu thì chọn lại cho đúng trang đó
    const h = [...q.q.matchAll(/hiệu ứng(?: chuyển trang)? ([A-Z]\w+)(?: cũng)? cho trang (\d)/g)].map((m) => [m[1], m[2]]); assert.ok(h.length === 2 && h[0][1] === h[1][1] && h[0][0] !== h[1][0] && q.q.includes(`thích ${h[0][0]} hơn`));
    return motDung(q, (o) => o === `Chọn trang ${h[0][1]} rồi chọn lại ${h[0][0]}`); } },
  // Công nghệ 4
  { S: C, has: "Bao đó đủ cho nhiều nhất mấy chậu", right: (q) => { const [m, b] = [/cần (\d+) lít/, /giá thể (\d+) lít/].map((re) => +re.exec(q.q)[1]), n = Math.floor(b / m); assert.ok(b % m > 0 && q.x.includes(`${b} : ${m} = ${n} (dư ${b % m})`), "chia có dư, lời giải ghi phép chia"); return n; } },
  { S: C, has: "cần thêm mấy cốc nước lạnh", right: (q) => { const [soi, lanh, co] = [/cứ (\d+) cốc nước sôi/, /với (\d+) cốc nước lạnh/, /(\d+) cốc nước sôi\. /].map((re) => +re.exec(q.q)[1]); assert.ok(soi === 2 && lanh === 3 && co % soi === 0, "2 phần nước sôi, 3 phần nước lạnh (tr. 22)"); const n = (co / soi) * lanh; assert.ok(q.x.includes(`${lanh} × ${co / soi} = ${n}`)); return n; } },
  { S: C, has: "bắt đầu ngâm hạt lúc nào", right: (q) => {
    const [a, b] = /ít nhất (\d+) giờ, nhiều nhất (\d+) giờ/.exec(q.q).slice(1).map(Number), gio = (s) => (/tối hôm trước/.test(s) ? 20 - 24 : +/(\d+) giờ/.exec(s)[1] + (/chiều/.test(s) ? 12 : 0)), gieo = gio(/lúc (\d+ giờ chiều)/.exec(q.q)[1]);
    assert.ok(a === 2 && b === 5, "ngâm hạt từ 2 giờ đến 5 giờ (tr. 22)"); return motDung(q, (o) => gieo - gio(o) >= a && gieo - gio(o) <= b); } },
  { S: C, has: "chưa có mầm nào", right: (q) => theoBang(q, [[/gieo thưa/, false], [/bị mốc/, true], [/ngâm nước ấm \d+ giờ/, (o) => { const h = +/(\d+) giờ/.exec(o)[1]; return h < 2 || h > 5; }], [/văng ra ngoài/, true]]) },
  { S: C, has: "Số mấy chỉ vào lớp giá thể", right: (q) => {
    const c = docChau(q.svg), k = Object.keys(c).find((n) => c[n] === "lớp giá thể");
    Object.entries(c).forEach(([n, p]) => assert.ok(new RegExp(`số ${n} chỉ ${p}`, "i").test(q.x), `lời giải nói số ${n} chỉ ${p}`)); return +k; } },
  { S: C, has: "trồng cây dạ yến thảo", right: (q) => theoBang(q, [[/nhẹ tay để rễ/, true], [/lên cả lá/, false], [/Chọn chậu vừa/, true], [/rơi vãi/, false]]) },
  { S: C, has: "Hiền đã tưới mấy lần", right: (q) => {
    const [k, d, c] = [/tưới (\d+) ngày một lần/, /vào ngày (\d+) tháng 11/, /hết ngày (\d+) tháng 11/].map((re) => +re.exec(q.q)[1]), ng = []; for (let x = d; x <= c; x += k) ng.push(x);
    assert.ok(q.x.includes("ngày " + ng.join(", ") + ".") && q.x.includes("ngày " + (ng[ng.length - 1] + k)), "lời giải kể đủ các ngày tưới và lần kế tiếp"); return ng.length; } }
];
// câu đúng/sai một ý: điều ghi trong bảng (chữ đầu đề bài hay cụm riêng của câu → đúng hay sai); câu “Dùng cho N máy tính” đếm số máy trong đề
const MAU_DAO = { "đào bích": "đỏ thắm", "đào phai": "hồng nhạt", "đào bạch": "trắng" };
const DUNG_SAI = [
  [/lún trong chăn/, false], [/Caps Lock .*được chữ hoa/, true], [/siêu liên kết có thể gắn vào một dòng chữ, cũng có thể gắn vào một tấm ảnh/, true], [/^Khi xoá một thư mục, các tệp bên trong cũng bị xoá theo/, true],
  [/miễn phí tức là dùng phần mềm không có bản quyền/, false], [/Dùng cho \d+ máy tính/, (q) => (q.q.match(/máy của/g) || []).length <= +/Dùng cho (\d+) máy tính/.exec(q.q)[1]],
  [/trồng nhiều cây xanh.*nóng hơn/, false], [/nở hoa cùng một màu/, (q) => { const m = Object.keys(MAU_DAO).filter((k) => q.q.toLowerCase().includes(k)).map((k) => MAU_DAO[k]); assert.ok(m.length === 2 && m.every((k) => q.x.includes(k)), "lời giải nêu màu của hai giống đào trong đề"); return m[0] === m[1]; }],
  [/đục vài lỗ ở đáy thì dùng làm chậu trồng hoa được/, true], [/nước đang sôi thì hạt nảy mầm nhanh hơn/, false]
];
let n = 0;
const checked = new Set();
mine.filter((q) => q.type === "tf").forEach((q) => { const k = DUNG_SAI.filter(([re]) => re.test(q.q)); assert.equal(k.length, 1, "câu đúng/sai chưa có trong bảng DUNG_SAI: " + q.q.slice(0, 60)); assert.equal(q.a, typeof k[0][1] === "function" ? k[0][1](q) : k[0][1], "đúng hay sai: " + q.q.slice(0, 60)); n++; });
CHECKS.forEach((c) => {
  const m = c.S.mine.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu riêng, có ${m.length}`);
  const q = m[0], at = ten.get(q) + ": " + c.has, want = c.right(q);
  if (want !== true) { const got = q.type === "num" ? q.ans : q.type === "fill" ? q.ans[0] : q.o[0]; assert.ok(typeof want === "number" ? close(got, want) : got === want, `${at}: đáp án ${JSON.stringify(got)}, tính được ${JSON.stringify(want)}`); }
  checked.add(q); n++;
});
mine.filter((q) => q.type === "match").forEach((q) => { noi(q); checked.add(q); n++; });
mine.filter((q) => q.type === "tf4").forEach(dungSaiX);
// câu riêng có hình, câu trả lời bằng số, câu nối, sắp xếp, điền, đúng/sai 4 ý nào cũng phải có kiểm tra ở trên
mine.filter((q) => q.svg || ["num", "order", "match", "fill", "tf4"].includes(q.type)).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
mine.filter((q) => q.svg).forEach((q) => { assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)); chuHinh(q.svg, ten.get(q)); const k = Quiz.svg(q.svg); assert.ok(k.svg && !k.problems.length, "bộ lọc hình bỏ bớt: " + q.q.slice(0, 40)); });

/* ---------- dạng câu, lựa chọn ---------- */
MON.forEach((S) => {
  const kieu = {};
  S.kho.filter((q) => q.type === "tf4").forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.ok(Object.values(kieu).every((v) => v === 1), S.pool + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
});
assert.ok(!kho.some((q) => q.type === "essay"), "không có câu tự luận");
assert.ok(!kho.some((q) => q.svg && q.src !== (T.kho.includes(q) ? T.pool : C.pool)), "câu của đề cố định không có hình");
// chủ đề thêm từ 4 câu có ít nhất hai dạng câu (đoạn “Chung của các phiên BS học kì I”)
MON.forEach((S) => Object.keys(S.p.pool.matrix).forEach((t) => assert.ok(new Set(S.mine.filter((q) => q.topic === t).map((q) => q.type)).size >= 2, `${S.pool}: câu riêng của chủ đề “${t}” có ít nhất hai dạng`)));
// câu riêng không dùng tên nhân vật của sách (Tin học 4: An, Minh, Khoa, Huy; Công nghệ 4: Nam, Lan)
MON.forEach((S) => S.mine.forEach((q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).forEach((s) => assert.ok(!(S === T ? /(^|[^\p{L}])(An|Minh|Khoa|Huy)(?!\p{L})/u : /(^|[^\p{L}])(Nam|Lan)(?!\p{L}| ý)/u).test(s), "tên nhân vật của sách: " + s))));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2; ngưỡng như tests/tin-congnghe4-ck2.js). DAI_CU: câu đã có từ Phiên N3, N3b
// (trước Rút ra N2, chưa có script kiểm tra); Phiên 9ad không sửa chữ câu, ghi ở Pull Request để sửa ở phiên sau.
const DAI_CU = ["tin:de1#7", "tin:de2#7", "tin:de2#12", "congnghe:de1#1", "congnghe:de1#9", "congnghe:de2#6", "congnghe:de2#12"];
assert.deepEqual(kho.filter((q) => q.type === "mc").filter((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); return q.o[0].length > Math.max(1.2 * m, m + 8); }).map((q) => ten.get(q)),
  DAI_CU, "đáp án đúng dài hơn hẳn các lựa chọn sai (ngoài DAI_CU là câu mới bị báo, câu đã sửa thì bỏ khỏi DAI_CU)");
kho.filter((q) => q.type === "mc").forEach((q) => assert.equal(new Set(q.o).size, q.o.length, "các lựa chọn trùng nhau: " + q.q.slice(0, 60)));
// nối cột: mỗi ô bên phải chỉ một ô bên trái (không có ô phải trùng nhau); câu sắp xếp có ít nhất 4 ô khác nhau
kho.filter((q) => q.type === "match").forEach((q) => assert.equal(new Set(q.r).size, q.r.length));
kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length >= 4 && new Set(q.o).size === q.o.length, "câu sắp xếp có ít nhất 4 ô khác nhau"));

/* ---------- đề bài không trùng câu nào khác trong hai file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => MON.some((S) => S.file === b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.filter((d) => /-ck1-/.test(d.at)).forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5) giữa hai câu của cùng một kho: đề ngẫu nhiên rút cùng lúc câu ở hai ô khác nhau, đề “Ôn chủ đề”
   rút chung mọi câu của một chủ đề, lời dặn hiện ở màn mở đề nên cũng là “câu kia”. Số (từ hai chữ số) chỉ tìm ở vị trí kết quả của câu
   kia; cặp nối: câu kia có cả hai vế; câu sắp xếp: câu kia có cả chuỗi (“A → B → C”). Lựa chọn đúng, đáp án điền có ở câu kia thì in ra
   với DO_LO=1, danh sách đã xem ở DA_XEM. ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,]| \d)/gu)].map((m) => val(m[1]));
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
const doLo = (qs, tenCau) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so = q.type === "num" && q.ans >= 10 ? [q.ans] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const xep = q.type === "order" ? [q.o.join(" → ").toLowerCase()] : [];
    qs.forEach((p2, j) => {
      if (j === i) return;
      const C = chu(p2), T = C.map((s) => s.toLowerCase()), at = `${tenCau(p2)} → ${tenCau(q)}: `;
      so.filter((x) => C.flatMap(soKQ).some((y) => close(x, y)) || C.some((s) => coCum(s, vn(x)))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      xep.filter((s) => T.some((t) => t.includes(s))).forEach((s) => lo.push(at + s));
      cum.filter((s) => T.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const r = MON.map((S) => {
  const notes = [...new Set([S.d1.note, S.d2.note])].map((note, i) => ({ q: note, x: "", note: true, ten: S.m + ":note" + (i + 1) }));
  notes.forEach((x) => ten.set(x, x.ten));
  return doLo(S.kho.concat(notes), (q) => ten.get(q));
}).reduce((a, b) => ({ lo: a.lo.concat(b.lo), chuLo: a.chuLo.concat(b.chuLo) }));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu cùng kho (xem tay):\n" + r.chuLo.join("\n"));
// đã xem (Phiên 9ad), không lộ thật: chữ “bàn phím” ở câu khác (gõ bàn phím, câu nối chức năng các bộ phận) không cho biết bàn phím là
// phần cứng (tin:de1#1; lựa chọn sai đều là phần mềm); “Ngón cái tay phải” là lựa chọn sai của tin:de2#4, không cho biết ngón gõ phím cách.
// Phiên BS4-hk1-tin-congnghe thêm hai câu gõ phím cũng nhắc “bàn phím” (đèn Caps Lock trên bàn phím, gờ nổi trên bàn phím); “nhấn phím
// Enter” ở câu đổi tên tệp, tạo thư mục là để nhận tên mới, không cho biết cách bắt đầu tìm kiếm (tin:ngau-nhien#25).
const DA_XEM = ["tin:de1#3 → tin:de1#1: Bàn phím", "tin:de1#4 → tin:de1#1: Bàn phím", "tin:de2#1 → tin:de1#1: Bàn phím", "tin:note1 → tin:de1#1: Bàn phím",
  "tin:de2#4 → tin:de1#4: Ngón cái", "tin:ngau-nhien#8 → tin:de1#1: Bàn phím", "tin:ngau-nhien#12 → tin:de1#1: Bàn phím",
  "tin:de1#8 → tin:ngau-nhien#25: Nhấn phím Enter", "tin:de2#9 → tin:ngau-nhien#25: Nhấn phím Enter"];
// lộ cũ (đề làm ở Phiên N3, N3b, trước khi có script; Phiên 9ad không sửa chữ câu, ghi ở Pull Request để phiên sau sửa): đề bài tin:de1#3
// và lời giải tin:de1#4 có “hàng phím cơ sở”, đáp án của câu điền tin:de2#3 (cùng chủ đề: đề “Ôn chủ đề” rút chung); lời giải
// congnghe:de2#3 nêu hoa đào nở dịp Tết (đáp án congnghe:de1#3), lời giải congnghe:de1#3, de1#4 nêu hoa sen nở mùa hè, sống dưới nước
// (đáp án congnghe:de2#3); ô (Một số loại hoa, cây cảnh, Biết) rút 2 trong 4 câu nên đề ngẫu nhiên cũng rút chung được.
const LO_CHU_CU = ["tin:de1#3 → tin:de2#3: cơ sở", "tin:de1#3 → tin:de2#3: hàng phím cơ sở", "tin:de1#4 → tin:de2#3: cơ sở", "tin:de1#4 → tin:de2#3: hàng phím cơ sở",
  "congnghe:de2#3 → congnghe:de1#3: Hoa đào", "congnghe:de1#3 → congnghe:de2#3: Hoa sen", "congnghe:de1#4 → congnghe:de2#3: Hoa sen"];
assert.deepEqual(r.chuLo.slice().sort(), DA_XEM.concat(LO_CHU_CU).sort(), "đáp án bằng chữ có ở câu cùng kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM (câu đã sửa thì bỏ khỏi LO_CHU_CU)");
const LO_CU = [];
assert.deepEqual(r.lo, LO_CU, "lộ đáp án:\n" + r.lo.join("\n"));

/* ---------- tự thử: cài lỗi vào hình, bảng, câu thì bộ đọc hình, phép tính lại và bộ dò lộ phải báo ---------- */
{
  const cau = (has) => { const q = mine.find((k) => k.q.includes(has)); assert.ok(q, "tự thử: không thấy câu " + has); return q; };
  const thu = (has, doi, loi) => { const q = cau(has), c = CHECKS.find((k) => k.has === has), m = Object.assign({}, q, doi(q)); assert.throws(() => { const w = c.right(m); if (w !== true) assert.equal(m.type === "num" ? m.ans : m.type === "fill" ? m.ans[0] : m.o[0], w); }, loi, "tự thử không báo: " + has); };
  const c1 = cau("nằm ngay trong thư mục nào").svg, c2 = cau("Trong USB có thêm mấy tệp").svg, c3 = cau("Số mấy chỉ vào lớp giá thể").svg;
  assert.throws(() => docCay(c1.replace(/<line [^>]*\/>/, "")), /đoạn nối/); // thiếu một đoạn nối
  assert.throws(() => docCay(c1.replace('x="86" y="154"', 'x="80" y="154"')), /bội của 26/); // tên lùi sai mức
  assert.throws(() => docCay(c2.replace('fill="surface"', 'fill="sun"')), /tên có đuôi/); // tệp vẽ thành thư mục
  assert.throws(() => docChau(c3.replace(/<circle [^>]*\/>/, "")), /chấm/); // mất một chấm
  assert.throws(() => docChau(c3.replace('cx="160" cy="188" rx="20"', 'cx="160" cy="188" rx="8"')), /che hết lỗ/); // sỏi bé hơn lỗ
  thu("Số mấy chỉ vào lớp giá thể", (q) => ({ svg: q.svg.replace(">2</text>", ">9</text>").replace(">3</text>", ">2</text>").replace(">9</text>", ">3</text>") })); // đổi chỗ hai số
  thu("Trong USB có thêm mấy tệp", (q) => ({ ans: 2 })); // quên thư mục con
  thu("Vy đã dùng mấy ngón tay khác nhau", () => ({ ans: 4 }));
  thu("Bạn cần gõ số nhà", (q) => ({ q: q.q.replace("213", "231") }));
  thu("dùng kiểu gõ Telex", (q) => ({ o: [q.o[2], q.o[1], q.o[0], q.o[3]] }));
  thu("bắt đầu ngâm hạt lúc nào", (q) => ({ q: q.q.replace("4 giờ chiều", "8 giờ tối") }));
  thu("Bao đó đủ cho nhiều nhất mấy chậu", (q) => ({ q: q.q.replace("25 lít", "28 lít") }));
  thu("Hiền đã tưới mấy lần", (q) => ({ q: q.q.replace("hết ngày 20", "hết ngày 25") }));
  thu("chưa có mầm nào", (q) => ({ o: q.o.map((o) => o.replace("ấm 3 giờ", "ấm 9 giờ")) }));
  thu("con hạc giấy", (q) => ({ o: [q.o[1], q.o[0], q.o[2], q.o[3]] }));
  { const q = cau("Nối mỗi bộ phận của cây sen"); assert.throws(() => noi(Object.assign({}, q, { r: [q.r[1], q.r[0]].concat(q.r.slice(2)) })), /cặp nối/); }
  // bộ dò lộ: lời giải câu khác nêu đáp án bằng chữ, cả hai vế một cặp nối, cả chuỗi của câu sắp xếp
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), ba = cau("Đào bích và đào phai"), dl = (q, x) => { const k = doLo([q, gia(ba, x)], (y) => y.q.slice(0, 9)); return k.lo.concat(k.chuLo).length; };
  assert.equal(dl(cau("rễ phụ mọc từ cành"), "Đó là cây sanh."), 1); assert.equal(dl(cau("Nối mỗi bộ phận của cây sen"), "Hạt sen dùng nấu chè."), 1);
  assert.equal(dl(cau("thêm một bản của tệp"), cau("thêm một bản của tệp").o.join(" → ")), 1); assert.equal(dl(cau("rễ phụ mọc từ cành"), "Cây này mọc chậm."), 0);
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = ["lop-4/tin-hoc-4", "lop-4/cong-nghe-4", "lop-5/tin-hoc-5", "lop-5/cong-nghe-5"].map((c) => path.join(BOOK, c, "chu.txt")).filter((f) => fs.existsSync(f));
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như sach.includes(" " + c + " "), ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n = Math.max(0, w.length - k + 1), H = new Float64Array(n);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H;
  };
  const co = (H, h) => { let l = 0, r = H.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H[m] === h) return true; if (H[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
if (SACH.length) {
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · trang in \d+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  // chuỗi trùng sách của câu cũ (Phiên N3, N3b; đã xem ở Phiên 9ad): thuật ngữ, danh sách vật liệu của sách (“cần có phần mềm hỗ trợ gõ
  // tiếng Việt”, “vị trí xuất phát trên hàng phím cơ sở”, “xơ dừa, trấu hun, mùn cưa, than bùn hoặc”, “pha với nước rồi tưới quanh gốc”,
  // “Người ta nhận ra các loại cây cảnh nhờ”), không chép bài tập, hoạt động của sách; Phiên 9ad không sửa chữ câu.
  const SACH_CU = ["tin:de1#11: can ca phan mam ha tra ga tang", "tin:de1#11: ca phan mam ha tra ga tang vat", "tin:de2#3: va tra xat phat tran hang pham ca",
    "tin:de2#3: tra xat phat tran hang pham ca sa", "tin:de2#11: can ca phan mam ha tra ga tang", "tin:de2#11: ca phan mam ha tra ga tang vat",
    "congnghe:de1#5: xa da tra han man ca than ban", "congnghe:de1#5: da tra han man ca than ban hac", "congnghe:de1#11: qanh gac ca pha va nac ra ta",
    "congnghe:de1#11: gac ca pha va nac ra ta qanh", "congnghe:de1#11: ca pha va nac ra ta qanh gac", "congnghe:de2#4: nga ta nhan ra cac la ca canh",
    "congnghe:de2#4: ta nhan ra cac la ca canh nha"];
  assert.deepEqual([...new Set(bao(8))], SACH_CU, "chuỗi 8 từ trùng chữ của sách (ngoài SACH_CU là câu mới bị báo; câu đã sửa thì bỏ khỏi SACH_CU)");
  console.log("Đã so với chữ OCR của " + SACH.map((f) => path.basename(path.dirname(f))).join(", ") + " (OnUp-Book).");
} else console.log("Không có ../OnUp-Book/lop-4/tin-hoc-4/chu.txt: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu của kho khác ---------- */
{
  const khac = BANKS.filter((b) => !/^(tin|congnghe)4-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  // đã xem (Phiên 9ad): câu chữ chung mà các kho làm sau dùng lại (“và kể với bố mẹ hoặc thầy cô”, tin nhắn lừa “trúng thưởng một chiếc
  // điện thoại! Hãy nháy vào”, lời dặn “Sắp xếp các việc theo đúng thứ tự.”), không trùng ý câu hỏi
  const KHO_CU = ["tin:de1#6 ~ gdcd6-ck2-de2: va ka va ba ma hac tha ca", "tin:de2#6 ~ tin6-ck1-de2: trang thang mat chac dan tha ha nha",
    "tin:de2#6 ~ tin6-ck1-de2: thang mat chac dan tha ha nha va", "tin:de2#13 ~ tin6-gk2-de1: sap xap cac vac tha dang tha ta",
    "tin:de2#13 ~ congnghe6-gk2-de1: sap xap cac vac tha dang tha ta", "tin:de2#13 ~ khoahoc4-ck2-de2: sap xap cac vac tha dang tha ta",
    "tin:de2#13 ~ congnghe6-ck2-de1: sap xap cac vac tha dang tha ta"];
  assert.deepEqual([...new Set(bao(8))].sort(), KHO_CU.slice().sort(), "chuỗi 8 từ trùng câu của kho khác (ngoài KHO_CU)");
}
MON.forEach((S) => console.log(`${S.mon}: kho ${S.kho.length} câu (hai đề cố định, ${S.mine.length} câu riêng Phiên BS4-hk1-tin-congnghe), ma trận ${S.muc.join(" – ")} trên ${Object.keys(S.p.pool.matrix).length} chủ đề.`));
console.log("MATH OK");
