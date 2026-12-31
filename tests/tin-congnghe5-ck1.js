// Kiểm tra hai ngân hàng lớp 5 cuối kì I: Tin học (data/banks/5-tin.js, tin5-ck1-*) và Công nghệ (data/banks/5-congnghe.js,
// congnghe5-ck1-*). Hai kho làm ở Phiên N5-ck1-tincn thành một kho Tin học và Công nghệ 5 (tincn5-ck1-*); Phiên 9ad (L58) tách thành hai
// môn: Đề 1, Đề 2 của mỗi môn là câu 1–13 (Tin học), 14–25 (Công nghệ) của đề cũ. Script này là tests/tincn5-ck1.js cũ (theo mẫu
// tests/tincn4-ck2.js, tests/lsdl5-ck1.js và các ý chung của các phiên lớp 5, đoạn “Chung của các phiên lớp 5” ở mục 7 của
// docs/KE-HOACH-NOI-DUNG.md) đổi sang hai kho, như tests/tin-congnghe9-ck1.js. Mỗi kho = Đề 1 + Đề 2 (13 câu Tin học, 12 câu Công
// nghệ mỗi đề, 20 phút) + câu riêng của đề ngẫu nhiên (Phiên BS5-hk1-tin-congnghe thêm 54 câu Tin học, 36 câu Công nghệ để mỗi chủ đề có
// 10 câu cho đề “Ôn chủ đề”; ô ghi ở THEM). Tên câu: <mã môn>:<đề>#<số câu trong đề>, ví dụ congnghe:de1#7, tin:ngau-nhien#24.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho, đúng đề ghi ở id) theo bảng ghi trong
// script (theo sách Tin học 5, Công nghệ 5 in năm 2026): công cụ của Paint (Bài 8A, 9A), nút trên website (Bài 2), cách ghi nguồn (Bài 5),
// nhà sáng chế và năm được cấp bằng sáng chế (Công nghệ Bài 2), bộ phận của đồng hồ đeo tay, treo tường (Bài 4), tiêu chí đánh giá sản phẩm
// mẫu (đúng hình dạng, chắc chắn, thẩm mĩ), bộ phận của điện thoại cố định, số điện thoại khẩn cấp, các bước gọi điện (Bài 5), khoang của tủ
// lạnh và thời gian giữ thịt, cá (Bài 6); thứ tự các việc khi sao chép văn bản (Bài 7).
// Hình đọc lại từ chuỗi SVG: cây thư mục (docCay: mỗi dòng một tên, lùi vào 26 đơn vị mỗi mức; biểu tượng bên trái tên: ổ đĩa, thư mục,
// tệp (tên có đuôi như .png); đoạn nối dọc từ dưới biểu tượng của thư mục cha, đoạn nối ngang tới từng con, không thừa đoạn nào) rồi tính
// đường đi tới một tệp, số thư mục con nằm ngay bên trong một thư mục; sơ đồ các bước thiết kế (docBuoc: các ô từ trên xuống, mũi tên từ
// ô trên tới ô dưới, một ô “?”), so với bốn bước của Bài 3. Chữ trong hình từ cỡ 13 và nằm trọn trong khung hình.
// Hình của câu riêng: hai cây thư mục (docCay: tệp cất nhầm thư mục, đường tới tệp sau khi chuyển cả thư mục), hai dòng chữ trước và sau khi
// định dạng (docDong), ba trang có ảnh (docTrang: chữ ở bên cạnh ảnh, ảnh để riêng, ảnh đè lên chữ), mặt số đồng hồ (docMatSo: số nào nằm
// nhầm chỗ). Câu riêng tính lại thêm: phím nào nối lại dòng bị tách (soanThao), thứ tự chọn màu, vẽ khung, tô màu trong Paint (thử mọi thứ
// tự, chỉ một thứ tự cho ra viền xanh, trong vàng), số dòng phải gõ khi sao chép dòng giống nhau, cạnh miếng bìa cắt mặt số, kích thước hộp
// đựng vở, tên của cả nhóm tệp; cặp nối theo bảng NOI, thứ tự câu sắp xếp theo BUOC, NAM_DEN, đúng/sai một ý theo DUNG_SAI,
// câu trắc nghiệm còn lại theo DAP_AN (câu riêng nào cũng có ở một trong các chỗ đó).
// Rồi kiểm tra mức độ, ma trận của từng kho (Tin học 5 Biết, 4 Hiểu, 4 Vận dụng; Công nghệ 5 – 4 – 3; chủ đề không còn tiền tố; hai đề
// cố định chia đúng ma trận, mỗi ô có rút có một câu ở mỗi đề; câu riêng đúng ô ở THEM; chủ đề nào cũng từ 10 câu chấm tự động, câu riêng của
// mỗi chủ đề có ít nhất hai dạng, không dùng tên nhân vật của sách), dạng câu (ít nhất 2 câu đúng/sai 4 ý, kiểu Đ/S không lặp), nối cột có một ô thừa và không nối được
// nhờ chữ trùng, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một
// phần sáu số câu nhiều lựa chọn, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, đáp án không lặp chữ của nhãn chủ
// đề, lời giải không nhắc vị trí phương án, gọi người làm bài là “bạn”, chữ như sách (“hoá”, “hoạ”,
// “khoẻ”…; không tên hãng điện thoại, tủ lạnh; tên cơ quan, địa danh sách in năm 2026 đã sửa ở tr. 13–17), note (phạm vi, phần A, B của Chủ
// đề 5, Bài 7 Công nghệ, đề cương của trường; theo ý “Lời dặn” của Quy định chung: không ghi số câu từng mức, “ma trận”, “cấu trúc đề”),
// đề bài không trùng, rút thử mỗi kho (đúng ma trận, gặp đủ kho; đã làm hết đề cố định nào thì không rút lại câu của đề đó, làm hết cả hai
// đề thì rút toàn câu riêng), dò lộ đáp án giữa
// mọi cặp câu của cùng một kho và lời dặn (đề “Ôn chủ đề” rút chung mọi câu của một chủ đề; cách dò ở chú thích của doLo), đề bài không gần
// trùng câu của data/banks/4-tin.js, 4-congnghe.js (cặp hai âm tiết liền nhau chung). Có ../OnUp-Book
// (repo riêng tư): mọi trường chữ, cả chữ trong hình, không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, tên
// riêng nhiều chữ tính là một từ; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác, cả câu riêng của các đề ngẫu nhiên: không
// có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 6 từ và câu gần trùng kho lớp 4.
// Chạy: node tests/tin-congnghe5-ck1.js → in TIN-CONGNGHE5 OK. DO_LO=1 in đáp án bằng chữ có ở câu khác để người làm xem.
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
const sum = (a) => a.reduce((s, v) => s + v, 0);
const close = (x, y) => Math.abs(x - y) < 1e-9;
const low = (s) => String(s).normalize("NFC").toLowerCase();
const val = (s) => +String(s).replace(/\s/g, "").replace(",", ".");

/* ---------- danh mục: hai kho [mã môn, môn, file, số câu mỗi đề, số câu từng mức (Biết, Hiểu, Vận dụng), số câu riêng] ---------- */
const MON = [["tin", "Tin học", "5-tin.js", 13, [5, 4, 4], 54], ["congnghe", "Công nghệ", "5-congnghe.js", 12, [5, 4, 3], 36]].map(([m, mon, file, n, muc, rieng]) => {
  const S = { m, mon, file, n, muc, rieng, de1: m + "5-ck1-de1", de2: m + "5-ck1-de2", pool: m + "5-ck1-ngau-nhien" };
  S.p = bank(S.pool);
  assert.ok(S.p && S.p.pool, "thiếu đề ngẫu nhiên " + S.pool);
  assert.deepEqual(S.p.pool.from, [S.de1, S.de2], S.pool + ": from là Đề 1 và Đề 2");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const b = bank(id);
    assert.ok(b.grade === 5 && b.subject === mon && b.minutes === 20 && b.n === n && b.file === file, `${id}: lớp 5, ${mon}, 20 phút, ${n} câu, file ${file}`);
    if (id !== S.pool) assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
  });
  S.kho = S.p.questions; S.mine = S.kho.filter((q) => q.src === S.pool);
  assert.equal(S.mine.length, rieng, `${S.pool}: ${rieng} câu riêng (Phiên BS5-hk1-tin-congnghe)`);
  assert.equal(S.kho.length, 2 * n + rieng, `${S.pool}: kho = ${2 * n} câu của hai đề cố định và ${rieng} câu riêng`);
  return S;
});
const [T, C] = MON;
const kho = MON.flatMap((S) => S.kho), mine = MON.flatMap((S) => S.mine);
{
  const cal = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ck1 = /id: "ck1-l5"[\s\S]*?banks: \[([^\]]*)\]/.exec(cal);
  assert.ok(ck1, "lịch có kì ck1-l5");
  MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => assert.ok(ck1[1].includes(`"${id}"`), id + " gắn vào ck1-l5")));
  assert.ok(!/tincn/.test(ck1[1]), "ck1-l5 không còn mã tincn");
}
const ten = new Map();
MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => S.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("5-ck1-", ":") + "#" + (i + 1)))));

/* ---------- hình SVG ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const TAGS = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const RECTS = (svg) => TAGS(svg, "rect").map((a) => ({ x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "none" }));
const LINES = (svg) => TAGS(svg, "line").map((a) => ({ a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "none" }));
const POLYS = (svg) => TAGS(svg, "polygon").map((a) => ({ p: pts2(a.points), fill: a.fill || "none" }));
const TEXTS = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", b: a["font-weight"] === "700" }; });
const rong = (t) => (t.b ? 0.62 : 0.56) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans)
const daDoc = new Set(); // hình đã đọc lại bằng code
// chữ trong hình từ cỡ 13 và nằm trọn trong khung hình
const chuHinh = (svg, at) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]);
  TEXTS(svg).forEach((t) => {
    assert.ok(t.fs >= 13, `${at}: chữ “${t.t}” cỡ ${t.fs}, cần từ cỡ 13`);
    const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
    assert.ok(x0 >= v[0] && x0 + w <= v[0] + v[2] && t.at[1] - 0.75 * t.fs >= v[1] && t.at[1] + 0.25 * t.fs <= v[1] + v[3], `${at}: chữ “${t.t}” tràn khỏi khung hình`);
  });
};
/* Cây thư mục (Tin học 5 Bài 4, Hình 18, 19): mỗi dòng một tên (chữ căn trái), dòng sau thấp hơn dòng trước; mức lùi vào 26 đơn vị mỗi mức,
   dòng đầu là ổ đĩa (mức 0), con chỉ sâu hơn cha một mức. Bên trái mỗi tên một biểu tượng (hình chữ nhật cách chữ 4–22 đơn vị, ngang tầm chữ):
   ổ đĩa tô màu line, thư mục tô màu sun, tệp tô màu surface; tên có đuôi (.png, .docx, .mp4…) là tệp và tệp không có con. Thư mục cha của
   một dòng là dòng gần nhất phía trên có mức nhỏ hơn một. Đường nối: mỗi thư mục có con một đoạn dọc ở giữa biểu tượng, từ ngay dưới biểu
   tượng tới ngang tầm con cuối; mỗi con một đoạn ngang từ đoạn dọc đó tới sát biểu tượng của con; không có đoạn thừa. Trả về { duong(tên):
   các thư mục phải mở lần lượt để tới tên đó, “D: › A › B”; con(tên): thư mục con nằm ngay bên trong; tep(tên): mọi tệp bên trong, kể cả trong
   thư mục con; cha(tên); chuyen(a, b, tên): đường tới tên đó sau khi chuyển cả thư mục a vào thư mục b }. */
const BUOC_CAY = 26;
const docCay = (svg) => {
  daDoc.add(svg);
  const tx = TEXTS(svg).sort((a, b) => a.at[1] - b.at[1]), rc = RECTS(svg), x0 = tx[0].at[0];
  assert.ok(tx.every((t) => t.anchor === "start"), "tên trong cây thư mục căn trái");
  tx.forEach((t, i) => assert.ok(i === 0 || t.at[1] > tx[i - 1].at[1], "mỗi dòng một tên"));
  const nut = tx.map((t) => {
    const d = (t.at[0] - x0) / BUOC_CAY;
    assert.ok(Number.isInteger(d) && d >= 0, `“${t.t}” lùi vào đúng bội của ${BUOC_CAY} đơn vị`);
    const ic = rc.filter((r) => r.x + r.w <= t.at[0] - 4 && r.x >= t.at[0] - 24 && r.y < t.at[1] && r.y + r.h > t.at[1] - 12);
    assert.equal(ic.length, 1, `“${t.t}” có đúng một biểu tượng bên trái`);
    const loai = { line: "o", sun: "thu-muc", surface: "tep" }[ic[0].fill];
    assert.ok(loai, `biểu tượng của “${t.t}” tô màu line, sun hoặc surface`);
    return { ten: t.t, d, y: t.at[1], ic: ic[0], loai };
  });
  assert.equal(nut[0].d, 0, "dòng đầu là ổ đĩa (mức 0)");
  assert.ok(/^Ổ đĩa [A-Z]:$/.test(nut[0].ten) && nut[0].loai === "o", "dòng đầu ghi “Ổ đĩa D:”, biểu tượng ổ đĩa");
  assert.equal(rc.length, nut.length, "mỗi dòng đúng một biểu tượng, không có hình chữ nhật thừa");
  nut.forEach((v, i) => {
    if (i === 0) return;
    assert.ok(v.d >= 1 && v.d <= nut[i - 1].d + 1, `“${v.ten}” chỉ sâu hơn dòng trên tối đa một mức`);
    for (let j = i - 1; j >= 0; j--) if (nut[j].d === v.d - 1) { v.cha = nut[j]; break; }
    assert.ok(v.loai !== "o", "chỉ dòng đầu là ổ đĩa");
    assert.equal(v.loai === "tep", /\.[a-z0-9]{2,4}$/.test(v.ten), `“${v.ten}”: tên có đuôi thì là tệp, không thì là thư mục`);
    assert.ok(v.cha.loai !== "tep", `tệp “${v.cha.ten}” không chứa gì bên trong`);
  });
  assert.equal(new Set(nut.map((v) => v.ten)).size, nut.length, "mỗi tên chỉ một dòng");
  // đường nối
  const ln = LINES(svg), dung = new Set();
  const tim = (f, s) => { const k = ln.filter((l, i) => !dung.has(i) && f(l)); assert.equal(k.length, 1, s); dung.add(ln.indexOf(k[0])); };
  nut.forEach((p) => {
    const con = nut.filter((v) => v.cha === p);
    if (!con.length) return;
    const cx = p.ic.x + p.ic.w / 2, cuoi = con[con.length - 1];
    tim((l) => l.a[0] === cx && l.b[0] === cx && Math.abs(Math.min(l.a[1], l.b[1]) - (p.ic.y + p.ic.h)) <= 2 && close(Math.max(l.a[1], l.b[1]), cuoi.y - 6), `“${p.ten}” có đoạn nối dọc từ biểu tượng xuống tới con cuối`);
    con.forEach((c) => tim((l) => l.a[1] === c.y - 6 && l.b[1] === c.y - 6 && Math.min(l.a[0], l.b[0]) === cx && Math.abs(Math.max(l.a[0], l.b[0]) - c.ic.x) <= 3, `“${c.ten}” có đoạn nối ngang tới thư mục cha “${p.ten}”`));
  });
  assert.equal(dung.size, ln.length, "cây thư mục không có đoạn nối thừa");
  const theoTen = (s) => { const v = nut.find((x) => x.ten === s); assert.ok(v, "cây không có “" + s + "”"); return v; };
  return {
    duong: (s) => { const a = []; for (let v = theoTen(s).cha; v; v = v.cha) a.unshift(v.d === 0 ? v.ten.replace("Ổ đĩa ", "") : v.ten); return a.join(" › "); },
    con: (s) => nut.filter((v) => v.cha === theoTen(s) && v.loai === "thu-muc").map((v) => v.ten),
    tep: (s) => nut.filter((v) => { if (v.loai !== "tep") return false; for (let k = v.cha; k; k = k.cha) if (k === theoTen(s)) return true; return false; }).map((v) => v.ten),
    cha: (s) => theoTen(s).cha.ten,
    chuyen: (a, b, s) => { const A = theoTen(a), B = theoTen(b), k = []; assert.ok(A.loai === "thu-muc" && B.loai === "thu-muc" && A.cha !== B, "chuyển một thư mục sang thư mục khác");
      for (let v = theoTen(s).cha; v; v = v === A ? B : v.cha) { assert.ok(k.length < nut.length, "không chuyển thư mục vào bên trong chính nó"); k.unshift(v.d === 0 ? v.ten.replace("Ổ đĩa ", "") : v.ten); } return k.join(" › "); },
    ten: nut.map((v) => v.ten)
  };
};
/* Sơ đồ các bước (Công nghệ 5 Bài 3): các ô chữ nhật từ trên xuống, chữ của mỗi ô (một hay hai dòng, căn giữa) nằm trong ô; giữa hai ô liền
   nhau một đoạn dọc từ đáy ô trên và một đầu tam giác chạm đỉnh ô dưới (mũi tên đi xuống); ô “?” tô màu sun-soft. Trả về chữ các ô theo thứ tự. */
const docBuoc = (svg) => {
  daDoc.add(svg);
  const o = RECTS(svg).sort((a, b) => a.y - b.y), tx = TEXTS(svg);
  const chu = o.map((r) => {
    const t = tx.filter((x) => x.at[0] > r.x && x.at[0] < r.x + r.w && x.at[1] > r.y && x.at[1] < r.y + r.h).sort((a, b) => a.at[1] - b.at[1]);
    assert.ok(t.length && t.every((x) => x.anchor === "middle" && close(x.at[0], r.x + r.w / 2)), "ô nào cũng có chữ căn giữa");
    const s = t.map((x) => x.t).join(" ");
    assert.equal(r.fill === "sun-soft", s === "?", "chỉ ô “?” tô màu sun-soft");
    return s;
  });
  assert.equal(sum(o.map((r) => tx.filter((x) => x.at[0] > r.x && x.at[0] < r.x + r.w && x.at[1] > r.y && x.at[1] < r.y + r.h).length)), tx.length, "chữ nào cũng nằm trong một ô");
  const ln = LINES(svg), dau = POLYS(svg).filter((g) => g.p.length === 3);
  assert.equal(ln.length, o.length - 1, "giữa hai ô liền nhau một đoạn nối"); assert.equal(dau.length, o.length - 1, "mỗi đoạn nối một đầu mũi tên");
  o.slice(1).forEach((r, i) => {
    const tren = o[i], cx = r.x + r.w / 2;
    assert.ok(ln.some((l) => l.a[0] === cx && l.b[0] === cx && close(Math.min(l.a[1], l.b[1]), tren.y + tren.h) && Math.max(l.a[1], l.b[1]) < r.y), `có đoạn nối từ ô “${chu[i]}” xuống ô dưới`);
    assert.ok(dau.some((g) => { const d = g.p.reduce((a, p) => (p[1] > a[1] ? p : a)); return close(d[0], cx) && close(d[1], r.y) && g.p.every((p) => p[1] <= d[1]); }), `mũi tên chỉ xuống ô “${chu[i + 1]}”`);
  });
  return chu;
};

/* Hai dòng chữ giống nhau (câu riêng, Tin học Bài 6), mũi tên chỉ từ dòng trên xuống dòng dưới. Trả về những gì đã đổi: cỡ chữ, màu chữ, kiểu
   chữ đậm, nghiêng, gạch chân (đoạn thẳng nằm ngay dưới dòng chữ). */
const docDong = (svg) => {
  daDoc.add(svg);
  const d = [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { y: +a.y, t: m[2], "cỡ chữ": +(a["font-size"] || 15), "màu chữ": a.fill || "ink", "kiểu chữ đậm": +(a["font-weight"] || 400) >= 600, "kiểu chữ nghiêng": a["font-style"] === "italic" }; }).sort((a, b) => a.y - b.y);
  assert.ok(d.length === 2 && d[0].t === d[1].t, "hai dòng cùng một chữ");
  const g = POLYS(svg), ln = LINES(svg); assert.equal(g.length, 1, "một mũi tên");
  const ngon = g[0].p.reduce((a, p) => (p[1] > a[1] ? p : a)); assert.ok(g[0].p.filter((p) => p[1] < ngon[1]).length === 2 && g[0].p.every((p) => p[1] > d[0].y && p[1] < d[1].y - 0.75 * d[1]["cỡ chữ"]), "mũi tên nằm giữa hai dòng, chỉ xuống dưới");
  assert.equal(ln.filter((l) => l.a[0] === ngon[0] && l.b[0] === ngon[0] && Math.min(l.a[1], l.b[1]) > d[0].y).length, 1, "mũi tên có một thân thẳng đứng");
  d.forEach((x) => (x["kiểu chữ gạch chân"] = ln.some((l) => l.a[1] === l.b[1] && l.a[1] > x.y && l.a[1] < x.y + 10)));
  return Object.keys(d[0]).filter((k) => !["y", "t"].includes(k) && d[0][k] !== d[1][k]);
};
/* Ba trang văn bản (câu riêng, Tin học Bài 6): trang là hình chữ nhật cao từ 100, số trang ngay bên dưới; gạch ngang là dòng chữ; ảnh là hình chữ
   nhật tô màu sun nằm trong trang; ảnh đè lên chữ thì vẽ sau các dòng chữ và tô mờ một nửa cho thấy chữ ở dưới nó. Trả về { số trang: “riêng”
   (không dòng nào ngang tầm ảnh), “bên cạnh” (có dòng ngang tầm ảnh, không dòng nào chạm ảnh), “đè” (ảnh đè lên dòng chữ) }. */
const docTrang = (svg) => {
  daDoc.add(svg);
  const rc = RECTS(svg), trang = rc.filter((k) => k.h >= 100), anh = rc.filter((k) => k.h < 100), ln = LINES(svg), ra = {}, dai = {}; let dem2 = 0;
  assert.ok(trang.length === 3 && anh.length === 3 && anh.every((k) => k.fill === "sun"), "ba trang, mỗi trang một ảnh tô màu");
  assert.ok(ln.every((l) => l.a[1] === l.b[1]), "dòng chữ nằm ngang");
  trang.forEach((t) => {
    const so = TEXTS(svg).filter((k) => close(k.at[0], t.x + t.w / 2) && k.at[1] > t.y + t.h), a = anh.filter((k) => k.x >= t.x && k.x + k.w <= t.x + t.w && k.y >= t.y && k.y + k.h <= t.y + t.h);
    assert.ok(so.length === 1 && a.length === 1, "mỗi trang một số ở dưới và một ảnh nằm trong trang");
    const dong = ln.filter((l) => l.a[0] > t.x && l.b[0] < t.x + t.w); dem2 += dong.length; assert.ok(dong.length >= 6, "trang có từ sáu dòng chữ");
    const ngang = dong.filter((l) => l.a[1] >= a[0].y && l.a[1] <= a[0].y + a[0].h), cham = ngang.filter((l) => l.b[0] > a[0].x && l.a[0] < a[0].x + a[0].w);
    const the = svg.slice(svg.indexOf(`<rect x="${a[0].x}" y="${a[0].y}"`)), mo = +(attrs("<t " + the.slice(6, the.indexOf(">")) + ">")["fill-opacity"] || 1);
    assert.equal(mo, cham.length ? 0.5 : 1, "chỉ ảnh đè lên chữ được tô mờ"); if (cham.length) assert.ok(!the.includes("<line"), "ảnh vẽ sau các dòng chữ nên đè lên chữ");
    ra[so[0].t] = cham.length ? "đè" : ngang.length ? "bên cạnh" : "riêng";
    dai[so[0].t] = dong.reduce((s, l) => s + l.b[0] - l.a[0], 0); // tổng độ dài các dòng chữ của trang
  });
  Object.defineProperty(ra, "dai", { value: dai });
  assert.equal(dem2, ln.length, "dòng chữ nào cũng nằm trong một trang");
  return ra;
};
// mặt số đồng hồ (câu riêng, Công nghệ Bài 4): 12 số xếp đều quanh tâm hình tròn lớn; trả về { vị trí (1–12, theo chiều kim đồng hồ): số ghi ở đó }
const docMatSo = (svg) => {
  daDoc.add(svg);
  const o = TAGS(svg, "circle").map((a) => ({ x: +a.cx, y: +a.cy, r: +a.r })).sort((a, b) => b.r - a.r)[0], vt = {};
  TEXTS(svg).forEach((t) => {
    const dx = t.at[0] - o.x, dy = t.at[1] - 6 - o.y, g = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360, k = Math.round(g / 30) % 12 || 12;
    assert.ok(Math.min(Math.abs(g - 30 * k), Math.abs(g - 30 * k + 360)) < 2 && Math.hypot(dx, dy) < o.r - 10, `số ${t.t} nằm đúng một vị trí giờ, trong mặt đồng hồ`);
    assert.ok(!vt[k], "mỗi vị trí một số"); vt[k] = +t.t;
  });
  assert.equal(Object.keys(vt).length, 12, "đủ mười hai vị trí");
  return vt;
};

/* ---------- bảng tra (theo sách Tin học 5, Công nghệ 5 in năm 2026) ---------- */
// Tin học 5 Bài 8A: công cụ của Paint và việc công cụ đó làm (nhóm công cụ vẽ hình, công cụ chọn, tô màu, viết chữ; lệnh Flip horizontal
// trong mục Rotate)
const PAINT = { Oval: "Vẽ hình ô van", Line: "Vẽ đoạn thẳng", Rectangle: "Vẽ hình chữ nhật", Text: "Viết chữ lên trang vẽ", Fill: "tô màu", Select: "chọn",
  "Flip horizontal": "Lật hình theo chiều ngang" };
// Tin học 5 Bài 2: nút tìm kiếm thường có hình kính lúp, nút về trang chủ hình ngôi nhà; Bài 5: cách ghi nguồn
const NUT_WEB = { "nút tìm kiếm": "kính lúp", "trang chủ": "ngôi nhà" };
const GHI_NGUON = { "không biết ai là tác giả": "sưu tầm", "kể lại bằng lời của mình": "phỏng theo" };
// Công nghệ 5 Bài 2: nhà sáng chế, sáng chế và năm được cấp bằng sáng chế (tr. 10–12)
const SANG_CHE = { "Giêm Oát": ["Động cơ hơi nước", 1784], "A-lếch-xan-đơ Gra-ham Beo": ["Điện thoại", 1876], "Tô-mát Ê-đi-xơn": ["Bóng đèn sợi đốt", 1879],
  "Các Ben": ["Ô tô", 1886] };
// Công nghệ 5 Bài 3: bốn bước chính khi thiết kế (tr. 15)
const BUOC_TK = ["Hình thành ý tưởng về sản phẩm", "Vẽ phác thảo sản phẩm và lựa chọn vật liệu, dụng cụ", "Làm sản phẩm mẫu", "Đánh giá và hoàn thiện sản phẩm"];
// Công nghệ 5 Bài 4: bộ phận của đồng hồ đồ chơi (bản vẽ phác thảo đồng hồ đeo tay: vỏ, mặt số, quai đeo, núm vặn, bộ kim); đồng hồ treo
// tường không đeo vào tay nên không có quai đeo; tiêu chí đánh giá sản phẩm mẫu
const DONG_HO = { "đeo tay": ["Vỏ đồng hồ", "Mặt số", "Quai đeo", "Kim giờ và kim phút"], "treo tường": ["Vỏ đồng hồ", "Mặt số", "Kim giờ và kim phút"] };
const TIEU_CHI = { "mặt số tròn, đủ 12 số": ["đúng hình dạng", true], "kim quay được": ["đúng hình dạng", true], "một bên quai đeo bị bong keo": ["chắc chắn", false],
  "màu sắc tươi, hài hoà": ["thẩm mĩ", true] };
// Công nghệ 5 Bài 5: bộ phận cơ bản của điện thoại cố định; số điện thoại khẩn cấp (tr. 22); các bước gọi điện (tr. 23)
const DT_CO_DINH = "Ống nghe và nói, bàn phím";
const KHAN_CAP = { 111: "bảo vệ trẻ em", 112: "tìm kiếm, cứu nạn", 113: "công an", 114: "cứu hoả", 115: "cấp cứu y tế" };
const BUOC_GOI = [/^Mở ứng dụng Điện thoại$/, /chọn số/, /^Nhấn biểu tượng Gọi$/, /Kết thúc cuộc gọi$/];
// Công nghệ 5 Bài 6: khoang của tủ lạnh; thịt, cá ở khoang làm lạnh (1 °C đến 7 °C) giữ được từ 3 ngày đến 5 ngày (tr. 26–29)
const TU_LANH = { "cấp đông": /nước đá|đông lạnh/, "làm lạnh": /tươi mát|cho mát|rau|sữa/, giuLanh: "Từ 3 ngày đến 5 ngày" };
/* bảng cho câu riêng (Phiên BS5-hk1-tin-congnghe) */
// cặp nối đúng của các câu nối cột (vế trái → vế phải)
const NOI = {
  // Tin học: việc → phần mềm (Bài 1), vấn đề → thông tin cần tìm (Bài 3), nhóm thư mục → cách phân loại (Bài 4, tr. 20), dòng ghi nguồn → điều
  // cho biết (Bài 5), điều muốn đổi → lệnh trong nhóm Font (Bài 6, Hình 31), lỗi → cách sửa (Bài 7), việc → lệnh của Paint (Bài 8A, 9A, tr. 40–44)
  "Gõ bài giới thiệu quê mình dài ba trang": "Phần mềm soạn thảo văn bản", "Cho cả lớp xem lần lượt từng trang có ảnh và ý chính": "Phần mềm trình chiếu", "Thu giọng mình đọc thơ để nghe lại": "Phần mềm ghi âm",
  "Mua giày tặng chị": "Số đo bàn chân", "Tổ chức sinh nhật ngoài sân": "Hôm đó có mưa hay không", "Nấu chè đỗ đen đãi mười bạn": "Lượng nguyên liệu cần dùng",
  "«Thang-9», «Thang-10», «Thang-11»": "Theo thời gian", "«Bai-hat», «Phim», «Tranh»": "Theo loại tệp", "«Dao-duc», «Toan», «Tieng-Viet»": "Theo môn học",
  "“Dịch: Trần Vũ Long”": "Người chuyển truyện sang tiếng Việt", "“Nhạc và lời: Đỗ Bích”": "Người viết bài hát", "“Trích báo Măng Non, số 12”": "Nơi đăng đoạn văn gốc",
  "Tên lớp to gấp đôi, nhìn xa vẫn rõ": "Cỡ chữ", "Tiêu đề từ đen thành đỏ": "Màu chữ", "Nét cứng thành nét mềm, tròn": "Phông chữ",
  "Thừa hẳn một câu": "Chọn rồi nhấn phím Delete", "Hai từ gõ dính liền nhau": "Đặt con trỏ vào chỗ nối, nhấn phím cách", "Thiếu một câu ở giữa bài": "Nháy chuột vào chỗ cần thêm rồi gõ",
  "Phóng to hoặc thu nhỏ hình": "Resize", "Xoay hình sang hướng khác": "Rotate", "Chọn nét vẽ dày hay mảnh": "Size", "Xoá chỗ vẽ bị lem": "Tẩy",
  // Công nghệ: đồ vật → nhu cầu (Bài 1), nhà sáng chế → quê hương (Bài 2, tr. 11–12), sáng chế → điều nhờ nó làm được (Bài 2; ngoài các ví dụ của sách)
  "Máy dệt vải": "Mặc", "Xe buýt": "Đi lại", "Đàn ghi-ta": "Giải trí",
  "Giêm Oát": "Xcốt-len", "Tô-mát Ê-đi-xơn": "Mỹ", "Các Ben": "Đức",
  "Thang máy": "Lên tầng cao mà không phải leo bậc", "La bàn": "Đi biển xa mà vẫn biết hướng", "Máy in": "Có nhiều cuốn sách giống hệt nhau"
};
// lệnh khi nháy nút phải chuột vào ảnh trên trang web (Tin học Bài 2, Hình 9) → kết quả; việc với chiếc xe đạp → hoạt động (Công nghệ Bài 3, tr. 14)
const LENH_ANH = { "Save image as…": "tệp trong máy", "Copy image": "chép tạm", "Copy image address": "chép địa chỉ", "Open image in new tab": "mở thẻ mới" };
const DUNG_CU = { "kéo": true, "thước kẻ": true, "com pa": true, "giấy màu": false, "giấy bìa": false, "dây chun": false }; // dụng cụ (đúng) hay vật liệu (sai) khi làm mặt nạ (Công nghệ Bài 3, 4)
const HOAT_DONG = { "Vẽ kiểu khung xe lên giấy": "thiết kế", "Hàn ống thép thành khung xe": "sản xuất", "Đạp xe đến trường mỗi sáng": "sử dụng", "Tra dầu vào xích, bơm bánh xe": "bảo dưỡng, sửa chữa" };
const NGON_MUI_TEN = { "trái": "Ngón trỏ", "lên": "Ngón giữa", "xuống": "Ngón giữa", "phải": "Ngón áp út" }; // ngón tay phải ở các phím mũi tên (Tin học Bài 1, Hình 2, tr. 7)
// thứ tự của các câu sắp xếp: mỗi bước cần kết quả của bước trước
const BUOC = {
  chonCay: [/^Tìm xem những cây/, /^So sánh/, /^Đi mua/, /tưới/],
  doiAnh: [/^Nháy chọn ảnh/, /^Xoá ảnh vừa chọn$/, /^Chèn ảnh .* vừa trống$/, /^Chỉnh ảnh vừa chèn/, /^Gõ nguồn ảnh .* đã chỉnh$/],
  ongTien: [/^Bàn nhau xem ống đựng loại tiền nào/, /^Vẽ chiếc ống đúng cỡ đã bàn/, /^Khoét khe .* theo hình đã vẽ$/, /^Nhét thử .* thì sửa lại khe$/], // ý tưởng, phác thảo, làm mẫu, đánh giá và hoàn thiện (Bài 3, tr. 15)
  lauTu: [/rút phích cắm/, /^Chuyển thức ăn .* sang thùng đá$/, /^Lau sạch/, /cắm điện lại/, /^Đợi tủ đủ lạnh mới xếp thức ăn/]
};
// năm (khoảng) mỗi loại đèn ra đời: đuốc từ thời nguyên thuỷ, đèn dầu từ thời cổ, bóng đèn sợi đốt 1879 (sách, tr. 11), đèn LED từ năm 1962
const NAM_DEN = { "Bó đuốc": -400000, "Đèn dầu": -10000, "Bóng đèn sợi đốt": 1879, "Đèn LED": 1962 };
// câu đúng/sai một ý của câu riêng
const DUNG_SAI = [
  [/^Máy tính của Vy có phần mềm soạn thảo và phần mềm trình chiếu, .+ Vy không làm được tờ thực đơn/, false], [/^Thuý .+ tự tay vẽ lại y hệt\. .+ Thuý chỉ cần ghi tên mình\.$/, false],
  [/^Tiêu đề đang in đậm, cỡ chữ 20\. Đổi tiêu đề sang màu nâu thì chữ vẫn đậm và vẫn cỡ 20\.$/, true], [/^Bức tranh vẽ bằng Paint, lưu lại rồi thì chèn được/, true],
  [/không cắm điện nên không phải là sản phẩm công nghệ/, false], [/^Ngày trước, va li chỉ có quai xách\. .* là một việc thiết kế\.$/, true],
  [/^Muốn có danh sách 20 món đồ .* nhắn tin gửi sang tiện hơn là gọi điện/, true], [/^Mở cửa tủ lạnh thấy đèn bên trong vẫn sáng thì biết tủ vẫn làm lạnh tốt\.$/, false]
];
// nhấn một phím khi con trỏ (dấu |) đứng trong đoạn chữ
const soanThao = (s, phim) => { const i = s.indexOf("|"), a = s.slice(0, i), b = s.slice(i + 1); return { Backspace: a.slice(0, -1) + "|" + b, Delete: a + "|" + b.slice(1), Shift: s, "Phím cách (Space)": a + " |" + b, Enter: a + "\n|" + b }[phim]; };
const noi = (q) => { const r = q.l.map((l) => NOI[l] || assert.fail("vế trái chưa có trong bảng NOI: " + l)); q.r.slice(q.l.length).forEach((t) => assert.ok(!r.includes(t), "ô thừa đúng với một vế trái: " + t)); return r; };
const xep = (q, res) => { assert.equal(q.o.length, res.length); return res.map((re) => { const k = q.o.filter((o) => re.test(o)); assert.equal(k.length, 1, "nhận ra ô: " + re); return k[0]; }); };
const theoBang = (q, bang) => q.o.map((o) => { const k = bang.filter(([re]) => re.test(o)); assert.equal(k.length, 1, "ý chưa có (hay khớp hai dòng) trong bảng: " + o); return typeof k[0][1] === "function" ? k[0][1](o) : k[0][1]; });
const motDung = (q, f) => { const d = q.o.map(f); assert.deepEqual(d.map(Boolean), q.o.map((o, i) => i === 0), "chỉ lựa chọn đầu khớp: " + q.q.slice(0, 50)); return q.o[0]; };

/* ---------- kiểm tra từng câu: id (đề), has (chữ có trong đề bài), right(q) (đáp án tính bằng code) ---------- */
const CHECKS = [
  { id: T.de1, has: "muốn tới được tệp «Thiep-Tet.png»", right: (q) => {
    const c = docCay(q.svg), dung = c.duong("Thiep-Tet.png");
    return motDung(q, (o) => o === dung); } },
  { id: T.de2, has: "thư mục «Gia-dinh-Nam» có bao nhiêu thư mục con", right: (q) => {
    const c = docCay(q.svg), con = c.con("Gia-dinh-Nam");
    const so = ["không", "một", "hai", "ba", "bốn", "năm"][con.length];
    assert.ok(q.x.includes(so + " thư mục") && con.every((t) => q.x.includes(t)), "lời giải ghi số thư mục con bằng chữ và kể đủ tên");
    return con.length; } },
  { id: C.de1, has: "Bước ở ô có dấu “?” là", right: (q) => {
    const b = docBuoc(q.svg), k = b.indexOf("?");
    assert.equal(b.length, BUOC_TK.length, "sơ đồ có đủ bốn bước");
    b.forEach((s, i) => assert.ok(i === k || s === BUOC_TK[i], `ô thứ ${i + 1} ghi đúng bước của sách: ${s}`));
    assert.ok(q.o.slice(1).every((o) => !BUOC_TK.includes(o)), "lựa chọn sai không là bước nào của thiết kế");
    return BUOC_TK[k]; } },
  { id: T.de1, has: "công cụ nào dùng để tô màu kín", right: (q) => {
    assert.ok(q.o.every((o) => PAINT[o]), "lựa chọn là tên công cụ của Paint"); return motDung(q, (o) => PAINT[o] === "tô màu"); } },
  { id: T.de2, has: "Nối mỗi công cụ của phần mềm Paint", right: (q) => {
    assert.ok(!q.r.slice(q.l.length).some((r) => q.l.some((l) => PAINT[l] === r)), "ô thừa không là việc của công cụ nào ở cột trái");
    assert.ok(q.r.slice(q.l.length).every((r) => Object.values(PAINT).includes(r)), "ô thừa là việc của một công cụ, lệnh khác của Paint");
    return q.l.map((l) => PAINT[l]); } },
  { id: T.de1, has: "giống hệt mà không phải vẽ lại", right: (q) => motDung(q, (o) => /Select/.test(o) && /Copy/.test(o) && /Paste/.test(o)) },
  { id: T.de2, has: "nút tìm kiếm thường có hình chiếc", right: () => NUT_WEB["nút tìm kiếm"] },
  { id: T.de1, has: "không biết ai là tác giả", right: () => GHI_NGUON["không biết ai là tác giả"] },
  { id: T.de1, has: "điệp khúc lần hai mà không phải gõ lại", right: (q) => { // chọn → sao chép → đặt con trỏ → dán
    const thu = [/^Chọn phần/, /gõ phím C$/, /^Đặt con trỏ/, /gõ phím V$/];
    return thu.map((r) => { const k = q.o.filter((o) => r.test(o)); assert.equal(k.length, 1, "nhận ra ô: " + r); return k[0]; }); } },
  { id: C.de1, has: "Nối mỗi nhà sáng chế", right: (q) => {
    const tim = (s) => SANG_CHE[s] || assert.fail("không có nhà sáng chế " + s);
    q.l.forEach((l) => assert.ok(q.x.includes(String(tim(l)[1])), `lời giải ghi năm ${l} được cấp bằng sáng chế`));
    const thua = q.r.slice(q.l.length); assert.ok(thua.every((r) => !Object.values(SANG_CHE).some(([s]) => low(r).startsWith(low(s)))), "ô thừa không là sáng chế của ai trong bảng");
    return q.l.map((l) => q.r.find((r) => low(r).startsWith(low(tim(l)[0])))); } },
  { id: C.de1, has: "đồng hồ treo tường đồ chơi", right: (q) => {
    const thieu = DONG_HO["đeo tay"].filter((b) => !DONG_HO["treo tường"].includes(b)); assert.equal(thieu.length, 1);
    assert.ok(q.o.slice(1).every((o) => DONG_HO["treo tường"].includes(o)), "lựa chọn sai là bộ phận đồng hồ treo tường vẫn cần");
    return thieu[0]; } },
  { id: C.de2, has: "Mỗi nhận xét sau đúng hay sai?", right: (q) => {
    const co = Object.keys(TIEU_CHI).filter((f) => q.q.includes(f)); assert.equal(co.length, Object.keys(TIEU_CHI).length, "đề tả đủ các điểm trong bảng TIEU_CHI");
    const dat = (tc) => co.filter((f) => TIEU_CHI[f][0] === tc).every((f) => TIEU_CHI[f][1]);
    return q.o.map((o) => { let m;
      if ((m = /^Sản phẩm (?:đã )?đạt tiêu chí (.+)\.$/.exec(o))) return dat(m[1]);
      if (/^Nhóm cần dán lại quai đeo/.test(o)) return !dat("chắc chắn") && co.some((f) => /quai đeo/.test(f) && !TIEU_CHI[f][1]);
      return assert.fail("không đọc được ý: " + o); }); } },
  { id: C.de1, has: "có hai bộ phận cơ bản nào?", right: (q) => DT_CO_DINH },
  { id: C.de2, has: "Nối mỗi số điện thoại khẩn cấp", right: (q) => {
    const thua = q.r.slice(q.l.length); assert.ok(thua.every((r) => !Object.values(KHAN_CAP).some((v) => low(r).includes(v.split(",")[0]))), "ô thừa không là việc của số khẩn cấp nào");
    return q.l.map((l) => { assert.ok(KHAN_CAP[l], "số " + l + " có trong bảng"); const k = q.r.filter((r) => low(r).includes(KHAN_CAP[l].split(",")[0])); assert.equal(k.length, 1, "nhận ra việc của số " + l); return k[0]; }); } },
  { id: C.de2, has: "gọi điện cho bà bằng số đã lưu trong danh bạ", right: (q) => BUOC_GOI.map((r) => { const k = q.o.filter((o) => r.test(o)); assert.equal(k.length, 1, "nhận ra bước: " + r); return k[0]; }) },
  { id: C.de1, has: "Khoang cấp đông của tủ lạnh dùng để làm gì?", right: (q) => motDung(q, (o) => TU_LANH["cấp đông"].test(o) && !TU_LANH["làm lạnh"].test(o)) },
  { id: C.de2, has: "giữ được bao lâu?", right: (q) => { assert.ok(q.q.includes("1 °C đến 7 °C") && q.q.includes("khoang làm lạnh")); return TU_LANH.giuLanh; } },
  // câu riêng Tin học 5
  { id: T.pool, has: "phần mềm phù hợp để làm việc đó", right: noi },
  { id: T.pool, has: "mất mạng Internet nhưng vẫn có điện", right: (q) => motDung(q, (o) => !/^Gửi |gọi video|website/i.test(o)) },
  { id: T.pool, has: "nêu một việc làm trên máy tính hoặc điện thoại", right: (q) => theoBang(q, [[/^Chơi cờ/, "giải trí"], [/^Nhắn tin/, "trao đổi thông tin"], [/sửa chung một bài/, "hợp tác"], [/^Mở bản đồ/, "tìm kiếm thông tin"]].map(([re, v]) => [re, (o) => o.endsWith(v + ".")])) },
  { id: T.pool, has: "cất ảnh thành một tệp trong máy", right: (q) => motDung(q, (o) => (LENH_ANH[o] || assert.fail("lệnh chưa có trong bảng: " + o)) === "tệp trong máy") },
  { id: T.pool, has: "thông tin nào nên chép vào tờ hướng dẫn", right: (q) => theoBang(q, [[/^Gạo nếp vo sạch/, true], [/^Luộc bánh/, true], [/giảm giá/, false], [/Lang Liêu/, false]]) },
  { id: T.pool, has: "thông tin nên tìm trước", right: noi },
  { id: T.pool, has: "góc lớp ít nắng", right: (q) => xep(q, BUOC.chonCay) },
  { id: T.pool, has: "cách phân loại đã được dùng", right: noi },
  { id: T.pool, has: "Đặt tên ba tệp thế nào hợp lí nhất", right: (q) => { // ba tên cùng một kiểu, tên nào cũng cho biết bài của ai
    const ban = /^(\S+), (\S+), (\S+) mỗi bạn gửi/.exec(q.q).slice(1).map((s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    return motDung(q, (o) => { const t = [...o.matchAll(/«(.+?)»/g)].map((m) => m[1]); assert.equal(t.length, 3); return t.every((s, i) => s.endsWith("-" + ban[i])) && new Set(t.map((s, i) => s.slice(0, -ban[i].length))).size === 1; }); } },
  { id: T.pool, has: "bị cất nhầm chỗ", right: (q) => { // mỗi thư mục chứa một loại tệp: thư mục nào có hai loại thì tệp thuộc loại của thư mục kia là tệp cất nhầm
    const c = docCay(q.svg), duoi = (t) => /\.(\w+)$/.exec(t)[1], loai = { "Am-nhac": "mp3", "My-thuat": "png" };
    assert.ok(q.q.includes("mp3 là bài hát") && q.q.includes("png là hình ảnh"));
    const nham = Object.keys(loai).flatMap((t) => c.tep(t).filter((x) => duoi(x) !== loai[t])); assert.equal(nham.length, 1, "đúng một tệp cất nhầm");
    assert.ok(q.o.every((o) => c.ten.includes(o)), "lựa chọn là tệp có trong hình"); return nham[0]; } },
  { id: T.pool, has: "chọn Open file location", right: (q) => motDung(q, (o) => /nằm cùng chỗ với nó$/.test(o)) }, // mở thư mục đang chứa tệp (Bài 4, tr. 23)
  { id: T.pool, has: "Long chuyển cả thư mục", right: (q) => {
    const c = docCay(q.svg), [a, b, t] = [/cả thư mục «(.+?)»/, /vào thư mục «(.+?)»/, /tới được tệp «(.+?)»/].map((re) => re.exec(q.q)[1]), dung = c.chuyen(a, b, t);
    assert.ok(dung !== c.duong(t) && q.o.includes(c.duong(t)), "đường cũ là một lựa chọn sai"); return motDung(q, (o) => o === dung); } },
  { id: T.pool, has: "có dòng chữ “©", right: (q) => { const [, nam, ai] = /© (\d{4}) ([^”]+)”/.exec(q.q); assert.ok(nam === "2026" && /^© là kí hiệu bản quyền/.test(q.x)); return motDung(q, (o) => o === "Muốn dùng tranh thì phải hỏi " + ai); } },
  { id: T.pool, has: "ghi trong tập san của lớp", right: noi },
  { id: T.pool, has: "Nối mỗi điều muốn thay đổi với lệnh", right: noi },
  { id: T.pool, has: "Dòng chữ ở trên được sửa thành dòng chữ ở dưới", right: (q) => { const d = docDong(q.svg).sort().join(); return motDung(q, (o) => low(o).split(" và ").sort().join() === d); } },
  { id: T.pool, has: "xếp được nhiều chữ nhất vào một trang", right: (q) => { const c = docTrang(q.svg); assert.deepEqual(Object.values(c).sort(), ["bên cạnh", "riêng", "đè"]); const [canh, rieng] = ["bên cạnh", "riêng"].map((k) => c.dai[Object.keys(c).find((s) => c[s] === k)]); assert.ok(canh > rieng, "trang có chữ bên cạnh ảnh chứa nhiều chữ hơn trang để ảnh riêng"); return motDung(q, (o) => c[o.replace("Trang ", "")] === "bên cạnh"); } },
  { id: T.pool, has: "nháy nút B thêm một lần nữa", right: (q) => { let dam = false; [1, 2].forEach(() => (dam = !dam)); assert.ok(q.q.includes("đang in đậm")); return motDung(q, (o) => !dam && /nét thường/.test(o)); } },
  { id: T.pool, has: "Ngân phải tự gõ mấy dòng", right: (q) => { const d = q.q.split("\n").slice(1), k = new Set(d).size; assert.ok(d.length > k && q.x.includes(`${k - 1} + 1 = ${k}`), "có dòng lặp lại; lời giải ghi phép cộng"); return k; } },
  { id: T.pool, has: "hai dòng nối lại như cũ", right: (q) => { const goc2 = "Đồng làng| tôi", tach = soanThao(goc2, "Enter"); return motDung(q, (o) => { const k = soanThao(tach, o); assert.ok(k !== undefined, "phím chưa có: " + o); return k === goc2; }); } },
  { id: T.pool, has: "Trò chơi kéo co", right: (q) => theoBang(q, [[/nhấn Delete thì ảnh mất, chữ vẫn còn/, true], [/tệp ảnh cất trong máy cũng mất theo/, false], [/ảnh đứng yên, che mất chữ/, false], [/^Chèn tệp ấy thêm lần nữa .* hai ảnh như nhau/, true]]) }, // ảnh chèn vào nằm theo dòng chữ, là một bản chép của tệp
  { id: T.pool, has: "cách sửa nhanh nhất", right: noi },
  { id: T.pool, has: "chèn nhầm ảnh chim sẻ", right: (q) => xep(q, BUOC.doiAnh) },
  { id: T.pool, has: "Bức vẽ trong Paint cần chỉnh lại", right: noi },
  { id: T.pool, has: "Muốn xe rẽ sang phải", right: (q) => { assert.ok(Object.values(NGON_MUI_TEN).every((n) => q.o.includes(n))); return NGON_MUI_TEN["phải"]; } },
  { id: T.pool, has: "vẽ thùng xe tải viền xanh, bên trong màu vàng", right: (q) => {
    // làm thử mọi thứ tự bốn việc như Paint: vẽ, tô bằng màu đang chọn; hình vừa vẽ còn được chọn nên đổi màu thì viền đổi theo, sang công cụ
    // khác mới thôi; nháy bằng công cụ tô màu thì tô kín khung, chưa có khung thì tô cả trang; nháy bằng công cụ khác không tô gì
    const lam = (s, o) => {
      if (/^Chọn màu xanh/.test(o)) return Object.assign({}, s, { mau: "xanh", vien: s.dangChon ? "xanh" : s.vien });
      if (/^Vẽ khung màu xanh/.test(o)) return Object.assign({}, s, { hong: s.hong || s.mau !== "xanh", vien: s.mau, dangChon: true, congCu: "hình" });
      if (/^Chọn công cụ tô màu rồi đổi sang màu vàng$/.test(o)) return Object.assign({}, s, { congCu: "tô", dangChon: false, mau: "vàng" });
      assert.ok(/^Nháy chuột vào bên trong khung/.test(o), "việc chưa có: " + o); return s.congCu !== "tô" ? s : Object.assign({}, s, s.vien ? { trong: s.mau } : { hong: true });
    };
    const hoanVi = (a) => (a.length ? a.flatMap((x, i) => hoanVi(a.slice(0, i).concat(a.slice(i + 1))).map((r) => [x].concat(r))) : [[]]);
    const dat = hoanVi(q.o).filter((h) => { const k = h.reduce(lam, { mau: "đen" }); return k.vien === "xanh" && k.trong === "vàng" && !k.hong; }); assert.equal(dat.length, 1, "chỉ một thứ tự cho ra viền xanh, bên trong vàng"); return dat[0]; } },
  // câu riêng Công nghệ 5
  { id: C.pool, has: "với nhu cầu mà nó đáp ứng", right: noi },
  { id: C.pool, has: "Nhắc đến Gra-ham Beo", right: (q) => { const [t] = Object.keys(SANG_CHE).filter((s) => s.endsWith("Gra-ham Beo")), [sc, nam] = SANG_CHE[t]; assert.ok(q.x.includes(t) && q.x.includes("năm " + nam)); return motDung(q, (o) => low(o).includes(low(sc))); } },
  { id: C.pool, has: "Ba nhà sáng chế dưới đây quê ở đâu", right: noi },
  { id: C.pool, has: "điều mà nhờ nó con người làm được", right: noi },
  { id: C.pool, has: "cách thắp sáng của con người", right: (q) => q.o.slice().sort((a, b) => { assert.ok(NAM_DEN[a] && NAM_DEN[b], "loại đèn có trong bảng"); return NAM_DEN[a] - NAM_DEN[b]; }) },
  { id: C.pool, has: "thuộc hoạt động sản xuất xe đạp", right: (q) => motDung(q, (o) => (HOAT_DONG[o] || assert.fail("việc chưa có trong bảng: " + o)) === "sản xuất") },
  { id: C.pool, has: "chỉ gồm dụng cụ, không lẫn vật liệu", right: (q) => motDung(q, (o) => o.split(", ").map((v) => { const d = DUNG_CU[low(v)]; assert.ok(d !== undefined, "đồ chưa có trong bảng: " + v); return d; }).every(Boolean)) },
  { id: C.pool, has: "vẽ mặt số cho chiếc đồng hồ đồ chơi như hình", right: (q) => {
    const vt = docMatSo(q.svg), sai = Object.keys(vt).map(Number).filter((k) => vt[k] !== k); assert.equal(sai.length, 2, "đúng hai số nằm nhầm chỗ");
    sai.forEach((k) => assert.ok(q.x.includes(`sau số ${k - 1} lại là số ${vt[k]}`), "lời giải nêu đúng chỗ sai"));
    return motDung(q, (o) => { const m = /^Đổi chỗ số (\d+) và số (\d+)$/.exec(o); if (!m) return false; const [a, b] = m.slice(1).map(Number); return Object.keys(vt).map(Number).every((k) => (vt[k] === a ? b : vt[k] === b ? a : vt[k]) === k); }); } },
  { id: C.pool, has: "Cạnh của miếng bìa phải dài ít nhất", right: (q) => { const r = +/bán kính (\d+) cm/.exec(q.q)[1]; assert.ok(q.x.includes(`${r} × 2 = ${2 * r} (cm)`)); return 2 * r; } },
  { id: C.pool, has: "ống tiết kiệm từ hộp sữa giấy", right: (q) => xep(q, BUOC.ongTien) },
  { id: C.pool, has: "làm hộp đựng vở với ba yêu cầu", right: (q) => {
    const [vd, vr, hd, hr] = [/quyển vở dài (\d+) cm/, /quyển vở dài \d+ cm, rộng (\d+) cm/, /hộp làm xong: dài (\d+) cm/, /hộp làm xong: dài \d+ cm, rộng (\d+) cm/].map((re) => +re.exec(q.q)[1]), vua = (d, r) => d >= vd && r >= vr, nap = /nắp đậy khít/i.test(q.q); assert.ok(/chưa có chỗ ghi tên/.test(q.q));
    assert.ok(q.x.includes(`${vr} − ${hr} = ${vr - hr} (cm)`), "lời giải ghi phép trừ");
    return theoBang(q, [[/^Thêm chỗ ghi tên nữa là hộp đạt hết yêu cầu/, vua(hd, hr) && nap], [/^Bớt chiều dài hộp đi/, (o) => vua(hd - +/đi (\d+) cm/.exec(o)[1], hr)], [/^Chiều dài bên trong hộp đủ/, hd >= vd], [/rộng thêm ít nhất/, (o) => +/ít nhất (\d+) cm/.exec(o)[1] === vr - hr]]); } },
  { id: C.pool, has: "lau dọn tủ lạnh", right: (q) => xep(q, BUOC.lauTu) }
];
// câu trắc nghiệm còn lại của câu riêng: [đoạn chữ của đề, chữ của đáp án đúng]; đúng một lựa chọn khớp và phải là lựa chọn đầu. Câu trắc nghiệm
// nào của câu riêng cũng có ở CHECKS hoặc ở bảng này, nên đổi chỗ lựa chọn hay sửa nhầm đáp án thì báo.
const DAP_AN = [
  // Tin học: Bài 1, 2, 3
  ["Hiếu viết xong một câu chuyện", /^Gửi thư điện tử kèm tệp/], ["Vinh mê gấp giấy", /nhóm .* trên mạng$/], ["mỗi tối ra sân xem trăng", /^Xem video quay trăng/],
  ["nháy vào nút hình ngôi nhà", /^Trang chủ website/], ["USB hiện ra ở đâu", /^Cạnh các ổ đĩa/], ["cách làm bánh flan", /google\.com/], ["không thấy video đâu", /chưa chép video vào máy/],
  ["phiên chợ của làng mình ngày xưa", /^Hỏi các cụ sống ở làng từ nhỏ$/], ["cách chăm chim bồ câu", /nằm trên cùng$/], ["Trí tìm được giờ tàu về quê", /^Địa chỉ trang web/], ["tối mai mới có xiếc", /^Lịch diễn/],
  // Tin học: Bài 4, 5, 6
  ["hai thư mục nằm cạnh nhau", /^Mở «Da-ngoai» ra rồi mới tạo/], ["người khác không mở được bài", /^Cất bài trong USB của riêng mình$/], ["tự đem bản nhạc bán", /^Chú chưa cho dùng nhạc vào việc ấy$/], ["lén chép tệp bài làm của Lam", /xoá đi rồi tự làm bài/],
  ["Lần sửa nào là định dạng chữ", /^Gạch chân tên các cầu thủ$/], ["lướt qua vẫn thấy ngay ba phần", /^Cùng in đậm, cùng một màu, cùng một cỡ$/], ["Nga kéo ảnh sang bên trái", /dồn về phía bên phải ảnh$/],
  // Tin học: Bài 7, 8A, 9A
  ["bài có hai khổ thơ giống hệt nhau", /^Dùng lệnh Copy thay vì lệnh Cut$/], ["chèn xong thì ảnh lại nằm ở cuối bài", /^Con trỏ đứng ở cuối bài lúc chèn$/], ["đổi chữ q thành chữ hoa", /giữ Shift/],
  ["đã chọn công cụ vẽ hình tam giác", /^Nhấn giữ chuột rồi kéo/], ["một mảng cỏ cũng dời theo", /^Vẽ hoa ở chỗ trống rồi mới dời vào$/], ["gõ lời chúc lên tấm thiệp", /^Khung chữ đã đóng/],
  // Công nghệ: Bài 1, 2, 3
  ["mặt trái của công nghệ đối với môi trường", /làm bẩn đất$/], ["được trò chuyện trực tiếp với nhau", /^Sang nhà ông bà chơi/], ["nhờ phần mềm viết hộ", /^Nghĩ mãi không ra ý/], ["đáng ngờ, dễ làm lộ thông tin riêng", /^Ứng dụng đèn pin xin xem danh bạ$/],
  ["một kiểu động cơ hơi nước mới", /ít nhiên liệu/], ["Việc ghi lại giúp Hải", /^Biết kiểu nào đã hỏng/], ["Trên bản vẽ cần có thêm gì", /^Số đo/], ["bàn chải đánh răng", /^Cán to hơn/], ["Dải phản quang trên cặp sách học sinh", /^Giúp người lái xe dễ thấy bạn$/],
  // Công nghệ: Bài 4, 5, 6
  ["Vy làm ô tô từ hộp giấy", /^Gắn nắp chai vào hai que/], ["nơi hay bị mưa hắt", /^Vỏ sò và ống tre$/], ["giá đổ ngửa ra sau", /đế dài thêm về phía sau$/], ["bé Bông 5 tuổi", /^Số to, hai kim khác màu/],
  ["chiếc điện thoại cố định để ở phòng khách", /^Gọi về nhà khi đang ở ngoài chợ$/], ["bước vào thang máy", /^Sóng điện thoại .* quá yếu$/], ["Nhà Ngọc sắp đi hội chợ", /^Học thuộc số điện thoại/], ["Nhờ có tủ lạnh, gia đình bạn", /^Đi chợ .* mỗi ngày$/], ["Ngăn nhỏ ở cánh cửa tủ lạnh", /^Chai nước, lọ/],
  ["nồi chè còn bốc hơi", /làm hộp sữa cạnh nó ấm lên$/], ["Tủ lạnh nhà Thư", /^Lấy bớt đồ ra/]
];
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = ten.get(q) + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q);
  const got = { mc: () => q.o[0], fill: () => q.ans[0], num: () => q.ans, tf: () => q.a, tf4: () => q.a, order: () => q.o, match: () => q.r.slice(0, q.l.length) }[q.type]();
  assert.ok(want !== undefined, at + ": không tính được đáp án");
  if (Array.isArray(want)) assert.deepEqual(got, want, at);
  else assert.ok(typeof want === "number" ? close(got, want) : got === want, `${at}: đáp án ${JSON.stringify(got)}, tính được ${JSON.stringify(want)}`);
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": lựa chọn sai trùng đáp án đúng");
  checked.add(q); n++;
});
mine.filter((q) => q.type === "tf").forEach((q) => { const k = DUNG_SAI.filter(([re]) => re.test(q.q)); assert.equal(k.length, 1, "câu đúng/sai chưa có trong bảng DUNG_SAI: " + q.q.slice(0, 60)); assert.equal(q.a, k[0][1], "đúng hay sai: " + q.q.slice(0, 60)); checked.add(q); n++; });
DAP_AN.forEach(([has, re]) => { const m = mine.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu riêng, có ${m.length}`); assert.ok(m[0].type === "mc" && !checked.has(m[0]), "câu trắc nghiệm chưa có ở CHECKS: " + has); motDung(m[0], (o) => re.test(o)); checked.add(m[0]); });
assert.deepEqual(mine.filter((q) => !checked.has(q)).map((q) => q.q.slice(0, 60)), [], "câu riêng nào cũng có kiểm tra đáp án (CHECKS, DUNG_SAI, DAP_AN)");
// lời giải câu đúng/sai 4 ý của câu riêng nói từng ý đúng hay sai (“a) Đúng: …”, “b), d) Sai: …”)
mine.filter((q) => q.type === "tf4").forEach((q) => q.a.forEach((a, i) => assert.ok(new RegExp(`${"abcd"[i]}\\)(?:, [a-d]\\))* ${a ? "Đúng" : "Sai"}:`).test(q.x), `${ten.get(q)}: lời giải ý ${"abcd"[i]} ghi “${a ? "Đúng" : "Sai"}”`)));
// câu có hình, câu trả lời bằng số, câu sắp xếp, nối cột, điền nào cũng phải có kiểm tra; câu riêng thêm câu đúng/sai một ý, 4 ý
kho.filter((q) => q.svg || ["num", "order", "match", "fill"].includes(q.type) || (mine.includes(q) && /^tf/.test(q.type))).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => {
  assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)); chuHinh(q.svg, ten.get(q));
  const r = Quiz.svg(q.svg); assert.ok(r.svg && !r.problems.length, "bộ lọc hình bỏ bớt: " + q.q.slice(0, 40));
});
// bộ đọc hình bắt được hình vẽ sai: tên lùi sai mức, biểu tượng thư mục cho một tệp, thiếu đoạn nối, thứ tự bước đổi chỗ, mũi tên chỉ lên
{ const tim = (has) => kho.find((q) => q.q.includes(has));
  const c1 = tim("muốn tới được tệp").svg, c2 = tim("thư mục «Gia-dinh-Nam»").svg, b = tim("Bước ở ô có dấu").svg;
  assert.throws(() => docCay(c1.replace('x="112" y="154"', 'x="100" y="154"')), /bội của 26/);
  assert.throws(() => docCay(c1.replace('<rect x="118" y="166" width="12" height="15" fill="surface"', '<rect x="118" y="166" width="12" height="15" fill="sun"')), /tên có đuôi/);
  assert.throws(() => docCay(c2.replace(/<line [^>]*\/>/, "")), /đoạn nối/);
  assert.deepEqual(docCay(c2).con("Hinh-anh"), ["Tet-2026", "He-2026"], "bộ đọc tự thử: thư mục con của Hinh-anh");
  assert.equal(docCay(c1).duong("San-pham"), "D: › Lop-5A › Tin-hoc", "bộ đọc tự thử: đường tới thư mục San-pham");
  assert.throws(() => docBuoc(b.replace(">?<", ">Làm sản phẩm mẫu<")), /sun-soft/);
  const doi = b.replace(">Hình thành ý tưởng về sản phẩm<", ">Đánh giá và hoàn thiện sản phẩm<");
  assert.throws(() => CHECKS[2].right(Object.assign({}, tim("Bước ở ô có dấu"), { svg: doi })), /bước của sách/);
  assert.throws(() => docBuoc(b.replace(/points="154,(\d+) 166,\1 160,(\d+)"/, (m, a, c) => `points="154,${c} 166,${c} 160,${a}"`)), /mũi tên chỉ xuống/); }
// câu riêng: cài lỗi vào hình, số liệu, đáp án thì phép tính lại phải báo
{ const cau = (has) => mine.find((q) => q.q.includes(has)) || assert.fail("tự thử: không thấy câu " + has);
  const thu = (has, doi) => { const q = cau(has), c = CHECKS.find((k) => k.has === has), m = Object.assign({}, q, doi(q)); assert.throws(() => { const w = c.right(m), g = { mc: () => m.o[0], num: () => m.ans, tf4: () => m.a, order: () => m.o, match: () => m.r.slice(0, m.l.length) }[m.type](); assert.deepEqual(g, w); }, undefined, "tự thử không báo: " + has); };
  const doiCho = (a, i, j) => { const b = a.slice(); [b[i], b[j]] = [b[j], b[i]]; return b; };
  thu("bị cất nhầm chỗ", (q) => ({ svg: q.svg.replace("Cay-truc-xinh.mp3", "Cay-truc-xinh.png") })); // không còn tệp nào cất nhầm
  thu("Long chuyển cả thư mục", (q) => ({ o: doiCho(q.o, 0, 1) })); // đường cũ
  thu("Dòng chữ ở trên được sửa thành dòng chữ ở dưới", (q) => ({ svg: q.svg.replace(' font-style="italic"', ' font-weight="700"') })); // đậm chứ không nghiêng
  thu("xếp được nhiều chữ nhất vào một trang", (q) => ({ svg: q.svg.replace(">2<", ">9<").replace(">3<", ">2<").replace(">9<", ">3<") })); // đổi số trang 2 và 3
  thu("xếp được nhiều chữ nhất vào một trang", (q) => ({ svg: q.svg.replace(' fill-opacity="0.5"', "") })); // ảnh tô kín, không thấy chữ ở dưới
  thu("vẽ thùng xe tải viền xanh, bên trong màu vàng", (q) => ({ o: doiCho(q.o, 0, 2) })); // đổi sang màu vàng trước khi vẽ khung
  thu("cất ảnh thành một tệp trong máy", (q) => ({ o: doiCho(q.o, 0, 1) }));
  thu("Nhắc đến Gra-ham Beo", (q) => ({ o: doiCho(q.o, 0, 1) }));
  thu("thuộc hoạt động sản xuất xe đạp", (q) => ({ o: doiCho(q.o, 0, 1) }));
  thu("vẽ mặt số cho chiếc đồng hồ đồ chơi như hình", (q) => ({ svg: q.svg.replace(">1<", ">5#<").replace(">5<", ">1<").replace(">5#<", ">5<") })); // thêm hai số nhầm chỗ
  thu("hai dòng nối lại như cũ", (q) => ({ o: doiCho(q.o, 0, 1) }));
  thu("Ngân phải tự gõ mấy dòng", () => ({ ans: 6 }));
  thu("Cạnh của miếng bìa phải dài ít nhất", () => ({ ans: 4 })); // quên nhân đôi bán kính
  thu("làm hộp đựng vở với ba yêu cầu", (q) => ({ q: q.q.replace("rộng 16 cm", "rộng 18 cm") }));
  thu("cách thắp sáng của con người", (q) => ({ o: doiCho(q.o, 1, 2) }));
  thu("lau dọn tủ lạnh", (q) => ({ o: doiCho(q.o, 0, 2) }));
  thu("Ba nhà sáng chế dưới đây quê ở đâu", (q) => ({ r: doiCho(q.r, 0, 1) }));
  thu("Trò chơi kéo co", (q) => ({ a: q.a.map((a) => !a) })); }

/* ---------- mức độ và ma trận (mỗi kho) ---------- */
const CHU_DE = MON.flatMap((S) => Object.keys(S.p.pool.matrix));
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// câu riêng Phiên BS5-hk1-tin-congnghe thêm, để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề” (môn → chủ đề|mức → số câu); chỉ ở ô có rút, ô hai mức
// chia đều (Sử dụng điện thoại: ô ba mức 1 – 1 – 1, thêm 1 – 2 – 1)
const THEM = {
  tin: { "Làm được gì với máy tính|1": 8, "Tìm kiếm thông tin trên website|1": 3, "Tìm kiếm thông tin trên website|3": 3, "Tìm kiếm thông tin trong giải quyết vấn đề|1": 3,
    "Tìm kiếm thông tin trong giải quyết vấn đề|2": 3, "Cây thư mục|2": 3, "Cây thư mục|3": 3, "Bản quyền nội dung thông tin|1": 3, "Bản quyền nội dung thông tin|2": 3,
    "Định dạng kí tự và bố trí hình ảnh|2": 8, "Thực hành soạn thảo văn bản|3": 8, "Phần mềm đồ hoạ|1": 3, "Phần mềm đồ hoạ|3": 3 },
  congnghe: { "Vai trò của công nghệ|1": 3, "Vai trò của công nghệ|2": 3, "Nhà sáng chế|1": 3, "Nhà sáng chế|2": 3, "Tìm hiểu thiết kế|1": 3, "Tìm hiểu thiết kế|2": 3,
    "Thiết kế sản phẩm|3": 8, "Sử dụng điện thoại|1": 1, "Sử dụng điện thoại|2": 2, "Sử dụng điện thoại|3": 1, "Sử dụng tủ lạnh|1": 3, "Sử dụng tủ lạnh|3": 3 }
};
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
MON.forEach((S) => {
  const M = S.p.pool.matrix, cells = Object.values(M);
  assert.ok(cells.every(Array.isArray), S.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), S.muc, `${S.pool}: ma trận ${S.muc.join(" – ")}`);
  assert.equal(sum(cells.map(sum)), S.p.n, S.pool + ": tổng ma trận bằng n");
  assert.ok(Object.keys(M).every((t) => !/^(Tin học|Công nghệ) · /.test(t)), S.pool + ": chủ đề không còn tiền tố “Tin học · ”, “Công nghệ · ” (Phiên 9ad)");
  Object.keys(M).forEach((t) => assert.ok(`chu-de:5:${S.m}:${t}`.length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  [S.de1, S.de2].forEach((id) => {
    const d = bank(id).questions;
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, theo thứ tự của ma trận");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${id} đúng ma trận ở chủ đề ${t}`));
  });
  Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
    const o = S.kho.filter((q) => q.topic === t && q.lv === l && q.src !== S.pool);
    assert.deepEqual(o.map((q) => q.src).sort(), v[l - 1] ? [S.de1, S.de2] : [], `ô (${t}, mức ${l}): một câu ở mỗi đề cố định`);
    assert.ok(v[l - 1] <= 1, `ô (${t}, mức ${l}) rút nhiều nhất 1 câu`);
    assert.equal(dem(S.mine, t, l), THEM[S.m][t + "|" + l] || 0, `ô (${t}, mức ${l}): số câu riêng ghi ở THEM`);
    assert.ok(v[l - 1] || !dem(S.mine, t, l), `ô (${t}, mức ${l}): câu riêng chỉ ở ô có rút`);
  }));
  assert.equal(sum(Object.values(THEM[S.m])), S.rieng, S.pool + ": THEM đủ số câu riêng");
  // chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn cùng file (đề “Ôn chủ đề”; câu trùng tính một lần), câu riêng có từ hai dạng
  const it = Object.keys(M).map((t) => [t, new Set(BANKS.filter((b) => b.file === S.file).flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
  it.forEach(([t, k]) => { assert.ok(k >= 10, `chủ đề “${t}” (${S.file}) chỉ có ${k} câu chấm tự động, cần từ 10 câu`); assert.ok(new Set(S.mine.filter((q) => q.topic === t).map((q) => q.type)).size >= 2, `câu riêng của chủ đề “${t}” có ít nhất hai dạng`); });
  console.log(`${S.mon} 5 cuối kì I, số câu chấm tự động của từng chủ đề (đề “Ôn chủ đề”): ` + it.map(([t, k]) => `${t} ${k}`).join("; "));
});
// câu riêng không dùng tên nhân vật của sách (Tin học 5: An, Minh, Khoa, Hoa, Bình; Công nghệ 5: Nam, Mai, An, Dũng)
MON.forEach((S) => S.mine.forEach((q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).forEach((t) => assert.ok(!(S === T ? /(^|[^\p{L}])(An|Minh|Khoa|Hoa|Bình)(?!\p{L})/u : /(^|[^\p{L}])(Nam|Mai|An|Dũng)(?!\p{L})/u).test(t), "tên nhân vật của sách: " + t))));
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 2 && !kho.some((q) => q.type === "essay"), "ít nhất 2 câu đúng/sai 4 ý, không có câu tự luận");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
["match", "order", "fill", "num", "tf", "tf4"].forEach((t) => assert.ok(kho.some((q) => q.type === t), "kho có câu dạng " + t));
kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length >= 4 && new Set(q.o).size === q.o.length, "câu sắp xếp có ít nhất 4 ô khác nhau"));
// nối cột: mỗi ô bên phải chỉ một ô bên trái, có một ô thừa; không nối được chỉ nhờ chữ trùng
{ const tu = (s) => new Set(low(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1));
  kho.filter((q) => q.type === "match").forEach((q) => {
    assert.equal(new Set(q.r).size, q.r.length); assert.equal(q.r.length, q.l.length + 1, "nối cột có một ô thừa");
    q.l.forEach((l, i) => assert.deepEqual([...tu(l)].filter((w) => tu(q.r[i]).has(w)), [], `cặp nối “${l} → ${q.r[i]}” có chữ trùng`));
  }); }
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2) và không hay là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba
// và không dưới một phần sáu số câu nhiều lựa chọn (Rút ra N9-ck1-tin-congnghe, N5-ck1-ta). Tỉ lệ tính trên câu của hai kho như trước Phiên
// 9ad: tính riêng từng kho thì lệch (Tin học: đáp án dài nhất ở 7/18 câu; Công nghệ: 2/14 câu); Phiên 9ad không sửa chữ câu, ghi ở Pull Request.
const mcs = kho.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
mcs.forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); assert.equal(new Set(q.o).size, q.o.length); });
const daiNhat = mcs.filter((q) => hon(q, (a, b) => a > b)).length, nganNhat = mcs.filter((q) => hon(q, (a, b) => a < b)).length;
[[daiNhat, "dài nhất"], [nganNhat, "ngắn nhất"]].forEach(([k, s]) => assert.ok(k <= mcs.length / 3 && k >= mcs.length / 6, `đáp án đúng là lựa chọn ${s} ở ${k}/${mcs.length} câu nhiều lựa chọn`));
// ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có (ba lựa chọn “Vì …” và đáp án không có “Vì” thì đoán được đáp án)
const cungDau = (q) => { const dau = (s) => String(s).trim().split(/\s+/)[0].toLowerCase(), w = q.o.slice(1).map(dau); return w.every((x) => x === w[0]) && dau(q.o[0]) !== w[0]; };
assert.ok(cungDau({ o: ["Nhớ ơn bà", "Vì bà A", "Vì bà B", "vì C"] }) && !cungDau({ o: ["Vì A", "Vì B", "Vì C", "Vì D"] }) && !cungDau({ o: ["A", "Vì B", "Để C", "Vì D"] }), "bộ dò lựa chọn cùng mở đầu tự thử");
mcs.forEach((q) => assert.ok(!cungDau(q), "ba lựa chọn sai cùng mở đầu một chữ, đáp án đúng thì không: " + q.q.slice(0, 60)));
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b; nhãn hiện trên câu là tên chủ đề), trừ khi mọi lựa chọn cùng có chữ đó
{ const phanNhan = (t) => t.split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  kho.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => {
    if (low(d).includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => low(o).includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); }); }
// lời giải không nhắc vị trí phương án (app xáo phương án); gọi người làm bài là “bạn”; chữ như sách; không tên hãng điện thoại, tủ lạnh;
// tên cơ quan, địa danh sách Tin học 5 in năm 2026 đã sửa ở tr. 13–17 (“Cục Khí tượng Thủy văn”, “vùng đất cao nguyên”, “điểm du lịch biển”,
// “tỉnh Lào Cai”)
const HANG = /\b(Samsung|Apple|iPhone|Nokia|Oppo|OPPO|Xiaomi|Vivo|Realme|Huawei|Panasonic|Toshiba|Sharp|LG|Electrolux|Aqua|Hitachi|Sanyo|Sony|Casio|Bphone)\b/;
const chuCau = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.ans == null || typeof q.ans === "number" ? [] : [].concat(q.ans)).join(" ");
kho.forEach((q) => {
  assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50));
  const C = chuCau(q);
  assert.ok(!/(^|[^\p{L}])em([^\p{L}]|$)/u.test(C.replace(/trẻ em/giu, "")), "gọi người làm bài là “bạn”, không “em” (“trẻ em” thì được): " + q.q.slice(0, 50));
  assert.ok(!/hóa|họa|thủy|khỏe|tùy|hòa/u.test(C), "viết “hoá”, “hoạ”, “thuỷ”, “khoẻ”, “tuỳ”, “hoà” như sách: " + q.q.slice(0, 50));
  assert.ok(!HANG.test(C), "không nhắc tên hãng: " + q.q.slice(0, 50));
  assert.ok(!/Tổng cục|thành phố (Lào Cai|Nha Trang|Đà Lạt)|(^|[^\p{L}])huyện([^\p{L}]|$)|63 tỉnh/u.test(C), "tên cơ quan, địa danh như sách in năm 2026: " + q.q.slice(0, 50));
});
// lời dặn (ý “Lời dặn” của Quy định chung của các phiên N, Phiên 9ad): phạm vi theo bài, phần A, B của Chủ đề 5 (Tin học), Bài 7 (Công
// nghệ), đề cương của trường; không ghi số câu từng mức, “Có lời giải từng câu.”, “ma trận”, “cấu trúc đề”; một đến ba câu
MON.forEach((S) => [S.de1, S.de2].forEach((id) => { const t = bank(id).note;
  assert.ok(S === T ? /Bài 1–7/.test(t) && /Bài 8A, 9A/.test(t) && /Bài 8B, 9B/.test(t) : /Bài 1–6/.test(t) && /Bài 7/.test(t), id + ": note ghi phạm vi" + (S === T ? ", phần A, B của Chủ đề 5" : ", Bài 7"));
  assert.ok(/đề cương của trường/.test(t) && !/mức Biết|lời giải từng câu|ma trận|cấu trúc đề|\d+ câu/i.test(t), id + ": note theo ý “Lời dặn”");
  assert.ok(t.split(/[.!?](?:\s|$)/).filter((x) => x.trim()).length <= 3, id + ": lời dặn một đến ba câu"); }));
MON.forEach((S) => {
  const M = S.p.pool.matrix, seen = new Set();
  const thuRut = (hist) => {
    const d = Quiz.draw(S.p, hist);
    assert.equal(d.notes.length, 0, S.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, S.p.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, S.pool + ": rút đúng ma trận ở chủ đề " + t));
    return d;
  };
  for (let k = 0; k < 400; k++) thuRut().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, S.kho.length, S.pool + ": 400 lần rút thử phải gặp đủ các câu của kho");
  // học sinh đã làm hết đề cố định nào (đúng cả) thì lần rút sau không gặp lại câu của đề đó; làm hết cả hai đề thì gặp toàn câu riêng
  [[S.de1], [S.de2], [S.de1, S.de2]].forEach((lam) => {
    const done = new Set(lam.flatMap((id) => bank(id).questions.map(Quiz.key)));
    for (let k = 0; k < 30; k++) thuRut((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), `đã làm hết ${lam.join(", ")} mà vẫn gặp lại câu của đề đó`));
  });
});

/* ---------- đề bài không trùng câu nào khác trong data/banks/5-tin.js, 5-congnghe.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => MON.some((S) => S.file === b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung2 = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung2, [d.at], "đề bài trùng: " + cung2.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5, N25, RS9; như tests/lsdl5-ck1.js) giữa mọi cặp câu của cùng một kho (câu Tin học và câu Công nghệ
   không bao giờ cùng một đề từ Phiên 9ad): đề “Ôn chủ đề” rút chung mọi câu của một
   chủ đề (chủ đề nào cũng dưới 10 câu nên lấy hết), đề ngẫu nhiên rút chung câu của các chủ đề khác; lời dặn (note) hiện ở màn mở đề nên cũng
   là “câu kia”. Chữ của câu kia gồm đề bài, lời giải, các ô, đáp án và chữ trong hình. Số (từ 10) chỉ tìm ở vị trí kết quả (ngay sau “=”,
   “là”, “bằng”, “được”); cặp nối: câu kia có cả hai vế; câu sắp xếp: câu kia có hai ô liền nhau theo đúng thứ tự; đáp án bằng chữ (lựa chọn
   đúng, đáp án điền) có ở câu kia thì in ra với DO_LO=1 để người làm xem (đáp án một, hai từ chỉ tính khi câu kia cùng chủ đề), danh sách đã
   xem ghi ở DA_XEM. ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || typeof q.ans === "number" ? [] : [].concat(q.ans), q.l || [], q.r || [], q.svg ? TEXTS(q.svg).map((t) => t.t) : []).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const coCum = (t, s) => new RegExp("(?<![\\p{L}\\p{N}])" + low(s).replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "u").test(t);
const LOI_DAN = MON.flatMap((S) => [...new Set([S.de1, S.de2].map((id) => bank(id).note))].map((note, i) => ({ q: note, note: true, ten: S.m + ":note" + (i + 1), m: S.m })));
const doLo = (qs, name, notes) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so = q.type === "num" && q.ans >= 10 ? [q.ans] : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const lien = q.type === "order" ? q.o.slice(1).map((o, k) => [q.o[k], o]) : [], cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : [];
    qs.concat(notes || []).forEach((p) => {
      if (p === q) return;
      const C = p.note ? [p.q] : chu(p), T = C.map(low), at = `${name(p)} → ${name(q)}: `;
      so.filter((x) => C.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l) && coCum(t, r))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      lien.filter(([a, b]) => T.some((t) => t.includes(low(a)) && t.includes(low(b)) && t.indexOf(low(a)) < t.indexOf(low(b)))).forEach(([a, b]) => lo.push(at + a + " → " + b));
      cum.filter((s) => (s.split(/\s+/).length > 2 || p.topic === q.topic) && T.some((t) => coCum(t, s))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q));
const r = MON.map((S) => doLo(S.kho, tenCau, LOI_DAN.filter((d) => d.m === S.m))).reduce((a, b) => ({ lo: a.lo.concat(b.lo), chuLo: a.chuLo.concat(b.chuLo) }));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho (xem tay):\n" + r.chuLo.join("\n"));
// đã xem: câu đánh giá đồng hồ đeo tay (Đề 2) nhắc quai đeo bị bong keo, không cho biết đồng hồ treo tường có cần quai đeo hay không
// (Phiên 9ad chỉ đổi tên câu: de2#20 → de1#20 thành congnghe:de2#7 → congnghe:de1#7)
const DA_XEM = ["congnghe:de2#7 → congnghe:de1#7: Quai đeo"];
assert.deepEqual(r.chuLo, DA_XEM, "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(r.lo, [], "lộ đáp án:\n" + r.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “là 114”, cả hai vế một cặp nối, hai ô liền nhau của câu sắp xếp, lựa chọn đúng
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const k = doLo(qs, (q) => q.q.slice(0, 12)); return k.lo.concat(k.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const khac = tim("Thịt, cá cất ở khoang làm lạnh"), so = Object.assign({}, tim("Nối mỗi số điện thoại khẩn cấp"), { type: "num", ans: 114 });
  assert.deepEqual(thuLo([so, gia(khac, "Số gọi cứu hoả là 114.")]), ["114"]);
  assert.deepEqual(thuLo([tim("Nối mỗi nhà sáng chế"), gia(khac, "Giêm Oát làm ra động cơ hơi nước.")]), ["Giêm Oát → Động cơ hơi nước"]);
  assert.deepEqual(thuLo([tim("gọi điện cho bà bằng số đã lưu"), gia(khac, "Mở ứng dụng Điện thoại rồi mở danh bạ, chọn số của bà.")]), ["Mở ứng dụng Điện thoại → Mở danh bạ, chọn số của bà"]);
  assert.deepEqual(thuLo([tim("bảo tàng có hoạt động gì"), gia(khac, "Xem chủ đề Hoạt động cho thiếu nhi của website.")]), ["Hoạt động cho thiếu nhi"]); }

/* ---------- không gần trùng câu của kho Tin học và Công nghệ lớp 4 (lời giao việc; Rút ra N25, như tests/lsdl5-ck1.js): đề bài cùng lựa
   chọn, ô nối, ô sắp xếp có từ 4 cặp hai âm tiết liền nhau chung với một câu của data/banks/4-tin.js, 4-congnghe.js và số cặp chung từ một nửa số cặp của
   câu ít cặp hơn thì báo. Bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu của hai file. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nào sau đây", "dưới đây", "bạn nên làm gì", "theo đúng thứ tự", "sắp xếp các việc"];
  const cap2 = (s) => { let t = low(s); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const cauCua = (file) => BANKS.filter((b) => b.file === file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const lop4 = cauCua("4-tin.js").concat(cauCua("4-congnghe.js")), ca = lop4.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const P4 = lop4.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return P4.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Tin học và Công nghệ 4:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Tin học và Công nghệ 4");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) không có trong sách; tên riêng nhiều chữ (GOP) tính là
   một từ; cụm từ chung của môn (tên bài, tên chủ đề, tên bước, thuật ngữ như sách: TU_CHUNG) thay bằng dấu ngăn trước khi so; chuỗi so phải có
   ít nhất 5 từ có chữ. */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP = ["file explorer", "this pc", "microsoft word", "microsoft paint", "giem oat", "to mat e di xon", "a lech xan do gra ham beo", "cac ben",
  "flip horizontal", "ket noi tri thuc"].sort((a, b) => b.length - a.length).map((g, i) => [" " + g + " ", " g" + i + " "]);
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
const khongDau = nhoChuoi((s) => { let t = " " + boDau(s) + " "; GOP.forEach(([a, b]) => { while (t.includes(a)) t = t.replace(a, b); });
  return t.trim().split(" ").map((w) => (/^g\d+$/.test(w) ? w : w.replace(/[aeiouy]+/g, "a"))).join(" "); });
const TU_CHUNG = [...CHU_DE, ...BUOC_TK, "Em có thể làm gì với máy tính", "Định dạng kí tự và bố trí hình ảnh trong văn bản",
  "Làm quen với phần mềm đồ hoạ", "Sử dụng phần mềm đồ hoạ tạo sản phẩm số", "Lắp ráp mô hình xe điện chạy bằng pin", "Công nghệ và đời sống",
  "Sở GD&ĐT ra đề chung cuối kì một số môn lớp 5", "mỗi ý sau đúng hay sai", "nhóm lệnh Font của dải lệnh Home"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}|^g\d+$/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
if (SACH.length) {
  ["lop-5/tin-hoc-5", "lop-5/cong-nghe-5", "lop-4/tin-hoc-4", "lop-4/cong-nghe-4"].forEach((c) => assert.ok(SACH.some((f) => f.includes(c)), "OnUp-Book có " + c));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((d) => chuoi(d.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${d.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !MON.some((S) => S.file === b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n + " câu đã tính lại hoặc đọc lại hình, " + DAP_AN.length + " câu trắc nghiệm so với bảng đáp án; " + kho.filter((q) => q.svg).length + " hình; đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn của hai kho.");
MON.forEach((S) => console.log(`${S.mon}: kho ${S.kho.length} câu (${[S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ")} câu của hai đề cố định, ${S.mine.length} câu riêng Phiên BS5-hk1-tin-congnghe), ma trận ${S.muc.join(" – ")} trên ${Object.keys(S.p.pool.matrix).length} chủ đề.`));
console.log("TIN-CONGNGHE5 OK");
