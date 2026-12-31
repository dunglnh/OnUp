// Kiểm tra ngân hàng KHTN 9 cuối kì I của Phiên N9-ck1-khtn (data/banks/9-khtn.js: hai đề cố định và câu riêng của đề ngẫu nhiên
// khtn9-ck1-ngau-nhien), theo mẫu tests/khtn6-ck2.js. Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho
// lớp 9; số câu mỗi phân môn so với lời dặn (note) của đề.
// Câu có phép tính hoặc có hình được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); đáp án tính bằng
// code (so với ans, o[0] hoặc a): động năng, thế năng, cơ năng, công suất; chiết suất (từ tốc độ ánh sáng, từ góc tới và góc khúc xạ);
// ảnh qua thấu kính hội tụ (tam giác đồng dạng như sách, không dùng công thức thấu kính); tính theo phương trình hoá học (khối lượng
// mol từ nguyên tử khối đề cho, hệ số đọc từ phương trình trong lời giải), độ cồn; sơ đồ lai, đếm nucleotide, mạch bổ sung, phiên mã,
// dịch mã (bảng mã di truyền chuẩn). Hình đọc lại: đường truyền tia sáng khi khúc xạ (đúng một tia đúng định luật khúc xạ với chiết
// suất của nước), qua lăng kính (chiết suất tính ở hai mặt bên khớp nhau, tia ló lệch về đáy, tia lệch nhiều hơn là tia tím), vật trước
// thấu kính hội tụ trên lưới ô vuông (kí hiệu thấu kính hội tụ; đếm ô ra d, f, h; ảnh nằm trong lưới),
// công thức cấu tạo (hoá trị từng nguyên tử, công thức phân tử), khung tổ hợp giao tử (ô nào cũng đúng tổ hợp). Mọi phương trình hoá
// học trong câu Hoá học phải cân bằng. Câu trả lời bằng số và câu có hình nào cũng phải có kiểm tra ở đây.
// Rồi: chữ (công thức hoá học viết bằng chữ số dưới dòng, tên chất như sách, không có tên chất kiểu cũ, dấu thanh kiểu cũ như sách “hoá”,
// “thuỷ”; số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân), mức độ và ma trận (24 chủ đề theo thứ tự bài của sách; hai đề cố
// định và câu riêng chia đúng ma trận), dạng câu theo khung Công văn 7991 (đúng/sai 4 ý không lặp kiểu Đ/S, trả lời ngắn bằng số), đáp
// án đúng không dài hơn hẳn lựa chọn sai, rút thử nhiều lần (đúng ma trận, gặp đủ câu riêng; đã làm hết một đề cố định thì không rút lại
// câu của đề đó), đề bài không trùng, dò lộ đáp án giữa các câu rút được cùng lúc (số ở vị trí kết quả: không được có; chuỗi 3 từ của
// đáp án bằng chữ in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM). Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ với
// chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác
// (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ).
// Phiên BS9-hk1-khtn-a thêm câu riêng (sau 25 câu riêng cũ, vẫn chia đúng ma trận) để bảy chủ đề Bài 6–10, 39–41 có từ 10 câu chấm tự
// động cho đề “Ôn chủ đề”: câu mới đúng ô ở THEM, câu nào cũng ở ô có rút câu; kiểu Đ/S của câu mới khác nhau và khác câu cùng chủ đề;
// dò lộ xét thêm mọi cặp cùng chủ đề có câu mới. Hình đọc lại thêm: ba tia tới mặt phân cách (tia nào có góc khúc xạ 90°, tia nào phản xạ
// toàn phần), góc tới và góc phản xạ, ba góc của mặt cắt lăng kính, tia ló qua thấu kính phân kì (đường kéo dài đi qua F), hai tia song
// song gặp nhau ở tiêu điểm của thấu kính hội tụ, các mũi tên được đề nghị là ảnh của vật trên lưới, mạch khuôn và mRNA, đoạn gene trước và
// sau đột biến. Tính lại thêm: số bội giác, ảnh của máy ảnh, tiêu cự từ hai khoảng cách, sơ đồ theo tỉ lệ, số phân tử DNA sau nhiều lần sao
// chép, số nucleotide từng loại sau một lần tái bản, mạch khuôn từ mRNA, số amino acid, bộ ba đối mã, chuỗi amino acid khi đổi codon.
// Phiên BS9-hk1-khtn-b thêm 42 câu nữa cho sáu chủ đề Bài 26–32 (nối tiếp ở THEM, cùng các kiểm tra trên), nên chủ đề nào của ma trận cũng có
// từ 10 câu. Hình đọc lại thêm: hai phân tử có cùng số nguyên tử (phân tử nào có nhóm –OH), liên kết peptide trên mạch chính, ba kiểu mạch
// polymer (đếm vòng, chỗ rẽ nhánh). Tính lại thêm: nổi, chìm theo khối lượng riêng; hiệu suất cộng nước vào ethylene, ester hoá; nhiệt toả
// ra khi đốt cồn; nồng độ giấm từ khối lượng khí bay đi; công thức dạng Cₙ(H₂O)ₘ; số mắt xích; mắt xích lặp lại trong đoạn mạch.
// Chạy: node tests/khtn9-ck1.js → in MATH OK.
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
const pool = BANKS.find((b) => b.pool && /^khtn9-ck1-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn9-ck1");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn9-ck1-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
// 25 câu riêng đầu (Phiên N9-ck1-khtn) chia đúng ma trận; câu riêng sau đó do Phiên BS9-hk1-khtn-a, -b thêm (bảng THEM ở phần ma trận)
const cu = mine.slice(0, pool.n), moi = mine.slice(pool.n), laMoi = new Set(moi);
const cauCua = (id) => (id === S.own ? cu : kho.filter((q) => q.src === id));
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- số ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "7 500" → 7500, "4,4" → 4.4
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const tron = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
const vn = (x) => { const [a, b] = String(tron(x, 6)).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); }; // 7500 → "7 500", 0.15 → "0,15"
const RAD = Math.PI / 180;

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ends = (l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]];
const same = (p, q) => close(p[0], q[0], 1e-6) && close(p[1], q[1], 1e-6);
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const huong = (a, b) => { const L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
const cheo = (u, v) => u[0] * v[1] - u[1] * v[0];
// góc (độ) giữa một tia có hướng u và đường thẳng có hướng n (pháp tuyến)
const gocVoi = (u, n) => Math.acos(Math.min(1, Math.abs(u[0] * n[0] + u[1] * n[1]))) / RAD;
// mũi tên tam giác: điểm đầu tiên là đỉnh; mũi tên nằm trên đoạn [a, b] và chỉ theo chiều a → b
const chiTheo = (dau, a, b) => { const u = huong(a, b), [ngon, b1, b2] = dau, giua = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
  return Math.abs(cheo(u, [ngon[0] - a[0], ngon[1] - a[1]])) < 1 && (ngon[0] - giua[0]) * u[0] + (ngon[1] - giua[1]) * u[1] > 0; };

/* Khúc xạ: mặt phân cách là đoạn nằm ngang màu ink nét 2, pháp tuyến là đường nét đứt thẳng đứng cắt mặt phân cách tại I; các tia màu
   bad: một tia tới đi đến I từ phía trên, các tia còn lại đi từ I xuống dưới; mỗi tia có một mũi tên chỉ chiều truyền; chữ S ở đầu tia
   tới, số ở cuối mỗi tia đi xuống; tên môi trường ghi ở hai phía. Trả về góc tới, góc của từng tia đi xuống với pháp tuyến và phía của
   tia so với pháp tuyến. */
const docKhucXa = (svg) => {
  const mat = tags(svg, "line").filter((l) => l.stroke === "ink" && l.y1 === l.y2);
  assert.equal(mat.length, 1, "đúng một mặt phân cách nằm ngang");
  const yM = num(mat[0], "y1"), phap = tags(svg, "line").filter((l) => l["stroke-dasharray"]);
  assert.ok(phap.length === 1 && phap[0].x1 === phap[0].x2 && num(phap[0], "y1") < yM && num(phap[0], "y2") > yM, "pháp tuyến là đường nét đứt thẳng đứng cắt mặt phân cách");
  const I = [num(phap[0], "x1"), yM], tia = tags(svg, "line").filter((l) => l.stroke === "bad").map(ends);
  const den = tia.filter(([a, b]) => same(b, I) && a[1] < yM), di = tia.filter(([a, b]) => same(a, I) && b[1] > yM);
  assert.ok(den.length === 1 && di.length + 1 === tia.length, "một tia tới đi đến I từ phía trên, các tia còn lại đi từ I xuống dưới");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "bad").map((p) => pts(p.points));
  assert.equal(dau.length, tia.length, "mỗi tia một mũi tên");
  tia.forEach(([a, b]) => assert.equal(dau.filter((d) => chiTheo(d, a, b)).length, 1, "mũi tên chỉ theo chiều truyền của tia"));
  const T = texts(svg), gan = (p, re) => T.filter((t) => re.test(t.t)).reduce((x, t) => (dist([+t.x, +t.y - 5], p) < dist([+x.x, +x.y - 5], p) ? t : x)).t;
  assert.equal(gan(den[0][0], /^[A-Z]$/), "S", "chữ S ở đầu tia tới");
  const goc = (p) => ({ g: gocVoi(huong(I, p), [0, 1]), ben: Math.sign(p[0] - I[0]) });
  const ra = di.map(([, b]) => Object.assign(goc(b), { so: gan(b, /^\d$/) }));
  assert.equal(new Set(ra.map((t) => t.so)).size, ra.length, "mỗi tia đi xuống ghi một số riêng");
  const nuoc = tags(svg, "rect").filter((r) => r.fill === "acc-soft");
  assert.ok(nuoc.length === 1 && num(nuoc[0], "y") === yM, "môi trường phía dưới tô màu, bắt đầu từ mặt phân cách");
  return { i: goc(den[0][0]), ra, tren: T.filter((t) => +t.y < yM).map((t) => t.t), duoi: T.filter((t) => +t.y > yM).map((t) => t.t) };
};
/* Lăng kính: tam giác tô acc-soft, đỉnh A ở trên (có chữ A), đáy ở dưới; tia tới (nét 2,5) đi đến mặt bên bên trái tại I; các tia trong
   lăng kính (nét 1,5) đi từ I tới mặt bên bên phải; mỗi tia ló (nét 2,5) đi từ cuối một tia trong lăng kính ra ngoài, ghi số ở cuối.
   Chiết suất của từng tia tính theo định luật khúc xạ ở mặt vào và ở mặt ra (chiết suất của không khí bằng 1); góc lệch D là góc giữa
   tia tới và tia ló. */
const docLangKinh = (svg) => {
  const lk = tags(svg, "polygon").filter((p) => p.fill === "acc-soft");
  assert.equal(lk.length, 1, "một lăng kính");
  const [A, ...day] = pts(lk[0].points).sort((p, q) => p[1] - q[1]), [B, C] = day.sort((p, q) => p[0] - q[0]);
  assert.ok(close(B[1], C[1], 1e-6) && A[1] < B[1], "đỉnh ở trên, đáy nằm ngang ở dưới");
  assert.ok(texts(svg).some((t) => t.t === "A" && dist([+t.x, +t.y], A) < 12), "đỉnh ghi chữ A");
  const tren = (p, a, b) => Math.abs(cheo(huong(a, b), [p[0] - a[0], p[1] - a[1]])) < 0.6 && dist(a, p) + dist(p, b) < dist(a, b) + 1;
  const L = tags(svg, "line").filter((l) => l.stroke === "ink").map((l) => ({ w: l["stroke-width"], e: ends(l) }));
  const ngoai = L.filter((l) => l.w === "2.5"), trong = L.filter((l) => l.w === "1.5");
  const toi = ngoai.filter((l) => tren(l.e[1], A, B));
  assert.equal(toi.length, 1, "một tia tới mặt bên AB");
  const I = toi[0].e[1], u0 = huong(...toi[0].e);
  const nAB = (() => { const f = huong(A, B); return [-f[1], f[0]]; })(), nAC = (() => { const f = huong(A, C); return [-f[1], f[0]]; })();
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points));
  const T = texts(svg).filter((t) => /^\d$/.test(t.t)), M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  const ra = trong.map((l) => {
    assert.ok(same(l.e[0], I) && tren(l.e[1], A, C), "tia trong lăng kính đi từ I tới mặt bên AC");
    const J = l.e[1], lo = ngoai.filter((m) => same(m.e[0], J));
    assert.equal(lo.length, 1, "mỗi tia trong lăng kính có một tia ló");
    const u1 = huong(I, J), u2 = huong(...lo[0].e);
    const n1 = Math.sin(gocVoi(u0, nAB) * RAD) / Math.sin(gocVoi(u1, nAB) * RAD), n2 = Math.sin(gocVoi(u2, nAC) * RAD) / Math.sin(gocVoi(u1, nAC) * RAD);
    assert.ok(Math.abs(n1 - n2) < 0.01 && n1 > 1.3 && n1 < 1.8, "chiết suất ở mặt vào (" + n1.toFixed(3) + ") và mặt ra (" + n2.toFixed(3) + ") khớp nhau");
    assert.ok(Math.sign(cheo(u0, u2)) === Math.sign(cheo(u0, [M[0] - I[0], M[1] - I[1]])), "tia ló lệch về phía đáy so với tia tới");
    assert.equal(dau.filter((d) => chiTheo(d, ...lo[0].e)).length, 1, "tia ló có mũi tên chỉ ra ngoài");
    const so = T.reduce((x, t) => (dist([+t.x, +t.y - 5], lo[0].e[1]) < dist([+x.x, +x.y - 5], lo[0].e[1]) ? t : x)).t;
    return { so, n: n1, D: Math.acos(u0[0] * u2[0] + u0[1] * u2[1]) / RAD };
  });
  assert.equal(dau.filter((d) => chiTheo(d, ...toi[0].e)).length, 1, "tia tới có mũi tên chỉ vào lăng kính");
  assert.equal(new Set(ra.map((t) => t.so)).size, ra.length, "mỗi tia ló ghi một số riêng");
  return ra;
};
/* Lưới ô vuông: đường lưới màu line cách đều; trục chính màu ink nét 1,5 nằm trên một đường lưới; thấu kính là đoạn thẳng đứng màu ink
   nét 2,5 có hai đầu mũi tên; F là chấm tròn màu ink trên trục chính (chữ F ngay dưới); vật AB là đoạn thẳng đứng màu acc từ trục
   chính lên, B là đỉnh mũi tên màu acc. Trả về số ô: d (từ vật đến thấu kính), f (OF), h (AB), và số ô từ thấu kính đến mép lưới phía
   bên kia, từ trục chính đến mép dưới (chỗ để dựng ảnh thật). */
const docLuoi = (svg) => {
  const L = tags(svg, "line"), doc = L.filter((l) => l.stroke === "line" && l.x1 === l.x2).map((l) => num(l, "x1")).sort((a, b) => a - b);
  const ngang = L.filter((l) => l.stroke === "line" && l.y1 === l.y2).map((l) => num(l, "y1")).sort((a, b) => a - b), px = doc[1] - doc[0];
  [doc, ngang].forEach((v) => v.forEach((x, i) => i && assert.ok(close(x - v[i - 1], px), "lưới ô vuông đều")));
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5" && l.y1 === l.y2);
  assert.ok(truc.length === 1 && ngang.includes(num(truc[0], "y1")), "trục chính nằm trên một đường lưới");
  const yT = num(truc[0], "y1"), tk = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "2.5" && l.x1 === l.x2);
  assert.ok(tk.length === 1 && doc.includes(num(tk[0], "x1")), "thấu kính nằm trên một đường lưới");
  const xO = num(tk[0], "x1"), dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points));
  assert.ok(dau.length === 2 && dau.every(([ngon, b1, b2]) => close(ngon[0], xO) && Math.abs(ngon[1] - yT) > Math.abs((b1[1] + b2[1]) / 2 - yT)), "kí hiệu thấu kính hội tụ: hai đầu mũi tên hướng ra ngoài");
  const F = tags(svg, "circle").filter((c) => c.fill === "ink");
  assert.ok(F.length === 1 && close(num(F[0], "cy"), yT) && doc.includes(num(F[0], "cx")), "F nằm trên trục chính, ở một nút lưới");
  const xF = num(F[0], "cx"), vat = L.filter((l) => l.stroke === "acc"), nguon = tags(svg, "polygon").filter((p) => p.fill === "acc").map((p) => pts(p.points)[0]);
  assert.ok(vat.length === 1 && vat[0].x1 === vat[0].x2 && close(num(vat[0], "y1"), yT), "vật AB vuông góc với trục chính, A trên trục chính");
  const xA = num(vat[0], "x1"), B = nguon[0];
  assert.ok(nguon.length === 1 && close(B[0], xA) && B[1] < yT && ngang.includes(B[1]), "B là đỉnh mũi tên, ở một nút lưới phía trên trục chính");
  const T = texts(svg), chu = (c) => T.filter((t) => t.t === c);
  assert.ok(chu("F").length === 1 && close(+chu("F")[0].x, xF) && chu("A").length === 1 && close(+chu("A")[0].x, xA), "chữ F, A ghi ngay dưới điểm");
  assert.ok(chu("O").length === 1 && Math.abs(+chu("O")[0].x - xO) < 10 && chu("B").length === 1 && dist([+chu("B")[0].x, +chu("B")[0].y], B) < 10, "chữ O, B ghi cạnh điểm");
  assert.ok(Math.sign(xF - xO) === -Math.sign(xA - xO), "F (tiêu điểm của chùm tia ló) ở phía bên kia thấu kính so với vật");
  const bia = Math.sign(xF - xO) > 0 ? doc[doc.length - 1] : doc[0];
  return { d: Math.abs(xA - xO) / px, f: Math.abs(xF - xO) / px, h: (yT - B[1]) / px, ben: Math.abs(bia - xO) / px, duoi: (ngang[ngang.length - 1] - yT) / px, px, xO, yT, chieu: Math.sign(xF - xO) };
};
/* Các mũi tên màu bad trên lưới của docLuoi, được đề nghị là ảnh của AB: gốc trên trục chính, ngọn ở một nút lưới bên kia thấu kính, số “(k)”
   ghi cạnh ngọn. Trả về số, khoảng cách tới thấu kính và độ cao (ô; âm: phía dưới trục chính). */
const docMuiTen = (svg, L) => {
  const than = tags(svg, "line").filter((l) => l.stroke === "bad").map(ends), ngon = tags(svg, "polygon").filter((p) => p.fill === "bad").map((p) => pts(p.points)[0]);
  assert.equal(ngon.length, than.length, "mỗi mũi tên một ngọn");
  return than.map(([a]) => {
    const g = ngon.filter((p) => close(p[0], a[0])), c = ((a[0] - L.xO) / L.px) * L.chieu; assert.ok(g.length === 1 && close(a[1], L.yT) && Number.isInteger(tron(c, 6)) && c > 0, "mũi tên dựng từ trục chính, ở bên kia thấu kính");
    const k = (L.yT - g[0][1]) / L.px; assert.ok(Number.isInteger(tron(k, 6)) && k !== 0, "ngọn mũi tên ở một nút lưới");
    const nhan = texts(svg).filter((t) => /^\(\d\)$/.test(t.t) && dist([+t.x, +t.y - 5], g[0]) < 16); assert.equal(nhan.length, 1, "mỗi mũi tên ghi một số ở cạnh ngọn");
    return { so: nhan[0].t, c, k };
  });
};
/* Mặt phân cách nằm ngang (ink, nét 2), môi trường phía dưới tô acc-soft; các tia màu bad, mỗi tia một mũi tên chỉ chiều truyền; pháp tuyến là
   các đường nét đứt thẳng đứng. */
const docMat = (svg) => {
  const mat = tags(svg, "line").filter((l) => l.stroke === "ink" && l.y1 === l.y2 && l["stroke-width"] === "2"); assert.equal(mat.length, 1, "đúng một mặt phân cách nằm ngang");
  const yM = num(mat[0], "y1"), tia = tags(svg, "line").filter((l) => l.stroke === "bad").map(ends), dau = tags(svg, "polygon").filter((p) => p.fill === "bad").map((p) => pts(p.points));
  assert.equal(dau.length, tia.length, "mỗi tia một mũi tên");
  tia.forEach(([a, b]) => assert.equal(dau.filter((d) => chiTheo(d, a, b) && dist(d[0], a) < dist(a, b) && dist(d[0], b) < dist(a, b)).length, 1, "mũi tên chỉ theo chiều truyền của tia"));
  const nen = tags(svg, "rect").filter((x) => x.fill === "acc-soft"); assert.ok(nen.length === 1 && close(num(nen[0], "y"), yM), "môi trường phía dưới tô màu, bắt đầu từ mặt phân cách");
  const phap = tags(svg, "line").filter((l) => l["stroke-dasharray"]); assert.ok(phap.every((l) => l.x1 === l.x2 && num(l, "y1") < yM && num(l, "y2") > yM), "pháp tuyến thẳng đứng, cắt mặt phân cách");
  return { yM, tia, phap: phap.map((l) => num(l, "x1")) };
};
const chuGan = (svg, p, re, xa) => { const t = texts(svg).filter((x) => re.test(x.t) && dist([+x.x, +x.y - 5], p) < xa); assert.equal(t.length, 1, "đúng một chữ " + re + " cạnh điểm " + p.map((v) => v.toFixed(0))); return t[0].t; };
/* Ba tia cùng xuất phát từ S ở phía dưới, tới mặt phân cách tại các điểm có tên; mỗi tia có đường đi tiếp: ló lên trên, đi sát mặt phân cách
   hoặc quay xuống. Trả về tên điểm, góc tới, góc của tia đi tiếp với pháp tuyến. */
const docBaTia = (svg) => {
  const { yM, tia, phap } = docMat(svg), toi = tia.filter(([a, b]) => a[1] > yM + 1 && close(b[1], yM, 0.05)), goc = toi[0][0];
  assert.ok(toi.length === 3 && tia.length === 6 && toi.every(([a]) => same(a, goc)) && chuGan(svg, goc, /^[A-Z]$/, 22) === "S", "ba tia tới cùng xuất phát từ S, mỗi tia một đường đi tiếp");
  return toi.map(([a, b]) => {
    const tiep = tia.filter(([c]) => same(c, b)); assert.ok(tiep.length === 1 && phap.some((x) => close(x, b[0], 0.05)), "mỗi điểm tới có pháp tuyến và một tia đi tiếp");
    const d = tiep[0][1]; return { ten: chuGan(svg, b, /^[A-Z]$/, 16), i: gocVoi(huong(a, b), [0, 1]), g: gocVoi(huong(b, d), [0, 1]), loai: close(d[1], yM, 0.05) ? "sát" : d[1] < yM ? "ló" : "quay lại" };
  });
};
/* Phản xạ tại I: SI đi lên tới I, IR quay xuống, pháp tuyến qua I; mỗi bên một cung tròn tâm I từ pháp tuyến tới tia, số đo ghi ở cung bên SI,
   dấu “?” ở cung bên IR. Trả về góc tới, góc phản xạ, số đo ghi. */
const docPhanXa = (svg) => {
  const { yM, tia, phap } = docMat(svg), I = [phap[0], yM], den = tia.filter(([, b]) => same(b, I)), di = tia.filter(([a]) => same(a, I));
  assert.ok(phap.length === 1 && tia.length === 2 && den.length === 1 && di.length === 1 && den[0][0][1] > yM && di[0][1][1] > yM, "một tia tới I, một tia từ I quay lại cùng môi trường");
  const [So, R] = [den[0][0], di[0][1]]; assert.ok(chuGan(svg, So, /^[A-Z]$/, 18) === "S" && chuGan(svg, R, /^[A-Z]$/, 18) === "R" && chuGan(svg, I, /^[A-Z]$/, 18) === "I", "chữ S, I, R cạnh điểm");
  const cung = tags(svg, "polyline").map((c) => pts(c.points)); assert.equal(cung.length, 2, "hai cung");
  const nhan = (tiaU) => { const c = cung.filter((ps) => { const u = [huong(I, ps[0]), huong(I, ps[ps.length - 1])]; return u.some((v) => Math.abs(v[0]) < 0.02 && v[1] > 0) && u.some((v) => Math.abs(cheo(v, tiaU)) < 0.02 && v[0] * tiaU[0] > 0); });
    assert.equal(c.length, 1, "cung từ pháp tuyến tới tia"); const giua = c[0][Math.floor(c[0].length / 2)]; return chuGan(svg, [I[0] + (giua[0] - I[0]) * 1.5, I[1] + (giua[1] - I[1]) * 1.5], /^(\d+°|\?)$/, 12); };
  assert.equal(nhan(huong(I, R)), "?", "góc cần tìm ghi dấu hỏi");
  return { i: gocVoi(huong(I, So), [0, 1]), r: gocVoi(huong(I, R), [0, 1]), so: parseInt(nhan(huong(I, So)), 10), khacBen: (So[0] - I[0]) * (R[0] - I[0]) < 0 };
};
/* Mặt cắt lăng kính: tam giác tô acc-soft, tên đỉnh ở ngoài, số đo mỗi góc ghi phía trong gần đỉnh, khớp góc vẽ. Trả về số đo theo tên đỉnh. */
const docMatCat = (svg) => {
  const lk = tags(svg, "polygon").filter((p) => p.fill === "acc-soft").map((p) => pts(p.points)); assert.ok(lk.length === 1 && lk[0].length === 3, "một tam giác");
  const P = lk[0], tam = [0, 1].map((k) => (P[0][k] + P[1][k] + P[2][k]) / 3), ra = {};
  P.forEach((p, i) => { const [a, b] = P.filter((_, j) => j !== i), u = huong(p, a), v = huong(p, b), ve = Math.acos(u[0] * v[0] + u[1] * v[1]) / RAD;
    const so = texts(svg).filter((t) => /^\d+°$/.test(t.t)).reduce((x, t) => (dist([+t.x, +t.y - 5], p) < dist([+x.x, +x.y - 5], p) ? t : x)), q = [+so.x, +so.y - 5];
    assert.ok(dist(q, tam) < dist(p, tam) && Math.abs(parseInt(so.t, 10) - ve) < 0.6, "số đo ghi trong hình (" + so.t + ") bằng góc vẽ (" + ve.toFixed(2) + "°)");
    ra[chuGan(svg, p, /^[A-Z]$/, 20)] = parseInt(so.t, 10); });
  assert.equal(Object.values(ra).reduce((x, y) => x + y, 0), 180, "ba góc có tổng 180°"); return ra;
};
/* Thấu kính phân kì: trục chính (ink 1,5) nằm ngang, thấu kính (ink 2,5) thẳng đứng, mỗi đầu có hai nét chụm vào đầu thấu kính và mở ra ngoài; F
   là chấm trên trục chính, cùng phía với tia tới; tia tới song song với trục chính, gặp thấu kính tại I; các tia từ I đi tiếp có tên ở cuối;
   nét đứt từ I về trục chính là đường kéo dài. Trả về tên, hoành độ chỗ đường kéo dài cắt trục chính (null: song song), hoành độ F. */
const docPhanKi = (svg) => {
  const L = tags(svg, "line"), truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5" && l.y1 === l.y2), tk = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "2.5" && l.x1 === l.x2);
  assert.ok(truc.length === 1 && tk.length === 1, "một trục chính, một thấu kính"); const yT = num(truc[0], "y1"), xO = num(tk[0], "x1"), [y1, y2] = [num(tk[0], "y1"), num(tk[0], "y2")].sort((a, b) => a - b);
  const net = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "2.5" && l.x1 !== l.x2).map(ends);
  assert.ok(net.length === 4 && net.every(([a, b]) => (same(b, [xO, y1]) && a[1] < y1) || (same(b, [xO, y2]) && a[1] > y2)), "kí hiệu thấu kính phân kì: hai đầu mở ra ngoài");
  const F = tags(svg, "circle").map((c) => [num(c, "cx"), num(c, "cy")]); assert.ok(F.length === 1 && close(F[0][1], yT) && chuGan(svg, [F[0][0], yT + 15], /^[A-Z]$/, 10) === "F", "F trên trục chính");
  const tia = L.filter((l) => l.stroke === "bad" && !l["stroke-dasharray"]).map(ends), toi = tia.filter(([a, b]) => close(b[0], xO, 0.05) && a[1] === b[1]); assert.equal(toi.length, 1, "một tia tới song song với trục chính");
  const I = toi[0][1], di = tia.filter(([a]) => same(a, I)), dut = L.filter((l) => l["stroke-dasharray"]).map(ends);
  assert.ok(di.length === tia.length - 1 && (F[0][0] - xO) * (toi[0][0][0] - xO) > 0, "các tia còn lại đi từ I; F cùng phía với tia tới");
  const ra = di.map(([a, b]) => { const u = huong(a, b), x = Math.abs(u[1]) < 1e-3 ? null : I[0] + ((yT - I[1]) / u[1]) * u[0];
    if (x !== null) assert.equal(dut.filter(([c, d]) => same(c, I) && close(d[1], yT, 0.05) && Math.abs(d[0] - x) < 1).length, 1, "nét đứt là đường kéo dài của tia");
    return { ten: chuGan(svg, b, /^[A-Z]$/, 16), x }; });
  assert.equal(dut.length, ra.filter((t) => t.x !== null).length, "không có nét đứt thừa"); return { ra, xF: F[0][0], xO };
};
/* Hai tia song song với trục chính qua thấu kính hội tụ trên lưới ô vuông, gặp nhau trên trục chính. Trả về số ô từ thấu kính tới chỗ gặp nhau;
   hình không được ghi chữ F. */
const docGapNhau = (svg) => {
  const L = tags(svg, "line"), doc = L.filter((l) => l.stroke === "line" && l.x1 === l.x2).map((l) => num(l, "x1")).sort((a, b) => a - b), px = doc[1] - doc[0];
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5" && l.y1 === l.y2), tk = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "2.5" && l.x1 === l.x2); assert.ok(truc.length === 1 && tk.length === 1, "một trục chính, một thấu kính");
  const yT = num(truc[0], "y1"), xO = num(tk[0], "x1"), dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points));
  assert.ok(doc.includes(xO) && dau.length === 2 && dau.every(([n, b1, b2]) => close(n[0], xO) && Math.abs(n[1] - yT) > Math.abs((b1[1] + b2[1]) / 2 - yT)), "kí hiệu thấu kính hội tụ, nằm trên đường lưới");
  const tia = L.filter((l) => l.stroke === "bad").map(ends), vao = tia.filter(([a, b]) => a[1] === b[1] && close(b[0], xO)), ra = vao.map(([, b]) => tia.filter(([c]) => same(c, b))[0]);
  assert.ok(vao.length === 2 && tia.length === 4 && ra.every(Boolean) && close(vao[0][0][1] + vao[1][0][1], 2 * yT), "hai tia vào song song, đối xứng qua trục chính, mỗi tia một tia ló");
  const x = ra.map(([a, b]) => a[0] + ((yT - a[1]) * (b[0] - a[0])) / (b[1] - a[1])), k = (x[0] - xO) / px;
  assert.ok(Math.abs(x[0] - x[1]) < 0.3 && Math.abs(k - Math.round(k)) < 0.03 && !texts(svg).some((t) => t.t === "F"), "hai tia ló cắt trục chính ở cùng một nút lưới; hình không ghi F"); return Math.round(k);
};
/* Hai hàng chữ: mạch khuôn (3' → 5') ở hàng trên, mRNA (5' → 3') ở hàng dưới, chỗ chưa có nucleotide ghi “(1)”, “(2)”…; vạch dọc nối các cặp đã
   ghép. Trả về cặp chữ của từng cột. */
const docHang = (svg, y0, y1) => texts(svg).filter((t) => +t.y > y0 && +t.y < y1 && /^([ATGCU]|\(\d\))$/.test(t.t)).sort((a, b) => a.x - b.x);
const docPhienMa = (svg) => {
  const o = tags(svg, "rect").sort((a, b) => num(a, "y") - num(b, "y")); assert.equal(o.length, 2, "hai hàng");
  const [tr, du] = o.map((x) => docHang(svg, num(x, "y"), num(x, "y") + num(x, "height"))); assert.ok(tr.length === du.length && tr.every((t, i) => t.x === du[i].x), "hai hàng thẳng cột");
  const dauMut = (x) => texts(svg).filter((t) => /^[35]'$/.test(t.t) && +t.y > num(x, "y") && +t.y < num(x, "y") + num(x, "height")).sort((a, b) => a.x - b.x).map((t) => t.t).join("");
  assert.ok(dauMut(o[0]) === "3'5'" && dauMut(o[1]) === "5'3'", "hai mạch ngược chiều"); const vach = tags(svg, "line").map((l) => l.x1);
  return tr.map((t, i) => { const trong = /^\(/.test(du[i].t); assert.equal(vach.includes(t.x), !trong, "vạch nối chỉ ở cặp đã ghép"); return [t.t, du[i].t]; });
};
/* Hai đoạn gene, mỗi đoạn hai mạch (hai hàng chữ thẳng cột, ghép bổ sung), đoạn trên là gene ban đầu. Trả về mạch trên của từng đoạn. */
const docHaiDoan = (svg) => {
  const o = tags(svg, "rect").sort((a, b) => num(a, "y") - num(b, "y")); assert.equal(o.length, 4, "bốn hàng"); const BS = { A: "T", T: "A", G: "C", C: "G" };
  const H = o.map((x) => docHang(svg, num(x, "y"), num(x, "y") + num(x, "height"))), ten = texts(svg).filter((t) => /^Gene /.test(t.t)).sort((a, b) => a.y - b.y).map((t) => t.t);
  assert.deepEqual(ten, ["Gene ban đầu", "Gene đột biến"]); [0, 2].forEach((k) => assert.ok(H[k].length === H[k + 1].length && H[k].every((t, i) => t.x === H[k + 1][i].x && BS[t.t] === H[k + 1][i].t), "hai mạch ghép bổ sung"));
  return [H[0], H[2]].map((h) => h.map((t) => t.t).join(""));
};
/* Ảnh thật qua thấu kính hội tụ (vật ngoài khoảng tiêu cự): hai cặp tam giác đồng dạng như sách (Bài 10): A'B'/AB = OA'/OA và
   A'B'/OI = FA'/OF với OI = AB, nên OA'/d = (OA' − f)/f. Ảnh ảo (vật trong khoảng tiêu cự): OA'/d = (OA' + f)/f. */
const anh = (d, f, h) => { const da = d > f ? (d * f) / (d - f) : (d * f) / (f - d); return { da, ha: (h * da) / d, that: d > f }; };
/* Công thức cấu tạo: chữ in đậm là nguyên tử, đoạn thẳng màu ink là liên kết (nối hai nguyên tử gần hai đầu đoạn; liên kết đôi là hai
   đoạn song song). Kiểm tra hoá trị từng nguyên tử, trả về công thức phân tử (C, H trước, nguyên tố khác theo bảng chữ cái). */
const SUB = "₀₁₂₃₄₅₆₇₈₉", chiSo = (n) => (n > 1 ? String(n).split("").map((c) => SUB[+c]).join("") : "");
const HOA_TRI = { C: 4, H: 1, O: 2, N: 3, Cl: 1, Br: 1 };
const docNguyenTu = (svg) => {
  const ng = texts(svg).filter((t) => /^[A-Z][a-z]?$/.test(t.t)).map((t) => ({ e: t.t, p: [+t.x, +t.y - 5], ke: [] }));
  const gan = (p) => ng.reduce((x, y) => (dist(y.p, p) < dist(x.p, p) ? y : x));
  tags(svg, "line").filter((l) => l.stroke === "ink").map(ends).forEach(([a, b]) => {
    const u = gan(a), v = gan(b);
    assert.ok(u !== v && dist(u.p, a) < 20 && dist(v.p, b) < 20, "liên kết nối hai nguyên tử");
    u.ke.push(v); v.ke.push(u);
  });
  ng.forEach((x) => assert.equal(x.ke.length, HOA_TRI[x.e], "hoá trị của " + x.e)); return ng;
};
const demNguyenTu = (ng) => { const dem = {}; ng.forEach((x) => (dem[x.e] = (dem[x.e] || 0) + 1));
  return ["C", "H", ...Object.keys(dem).filter((e) => e !== "C" && e !== "H").sort()].filter((e) => dem[e]).map((e) => e + chiSo(dem[e])).join(""); };
const docCongThuc = (svg) => demNguyenTu(docNguyenTu(svg));
/* Các cụm rời nhau của một hình (nút có danh sách nút kề ke); mỗi cụm có một nhãn “(…)” ghi ở dưới, thẳng giữa cụm. Trả về nhãn và các nút. */
const docCum = (svg, nut) => {
  const con = new Set(nut), ra = [];
  while (con.size) {
    const cho = [[...con][0]], c = []; con.delete(cho[0]); while (cho.length) { const x = cho.pop(); c.push(x); x.ke.forEach((y) => { if (con.delete(y)) cho.push(y); }); }
    const xs = c.map((n) => n.p[0]), giua = (Math.min(...xs) + Math.max(...xs)) / 2, duoi = Math.max(...c.map((n) => n.p[1]));
    const nhan = texts(svg).filter((t) => /^\([A-Z\d]\)$/.test(t.t) && Math.abs(+t.x - giua) < 1 && +t.y > duoi + 10); assert.equal(nhan.length, 1, "mỗi cụm một nhãn ghi ở dưới"); ra.push({ nhan: nhan[0].t, nut: c });
  }
  return ra.sort((a, b) => (a.nhan < b.nhan ? -1 : 1));
};
/* Vài phân tử vẽ cạnh nhau (công thức cấu tạo như docCongThuc). Trả về nhãn, công thức phân tử, có nhóm –OH hay không. */
const docPhanTu = (svg) => docCum(svg, docNguyenTu(svg)).map(({ nhan, nut }) => ({ nhan, ct: demNguyenTu(nut), OH: nut.some((x) => x.e === "O" && x.ke.some((y) => y.e === "H")) }));
/* Kiểu mạch polymer: chấm tròn là mắt xích, đoạn thẳng nối tâm hai chấm. Có vòng: mạng không gian; không vòng, có chấm nối từ ba chấm khác:
   phân nhánh; còn lại: không phân nhánh. */
const docKieuMach = (svg) => {
  const nut = tags(svg, "circle").map((c) => ({ p: [num(c, "cx"), num(c, "cy")], ke: [] })), tim = (p) => nut.find((n) => same(n.p, p));
  tags(svg, "line").map(ends).forEach(([a, b]) => { const u = tim(a), v = tim(b); assert.ok(u && v && u !== v && !u.ke.includes(v), "vạch nối tâm hai mắt xích"); u.ke.push(v); v.ke.push(u); });
  return docCum(svg, nut).map(({ nhan, nut: c }) => nhan + " " + (sum(c.map((n) => n.ke.length)) / 2 >= c.length ? "mạng không gian" : c.some((n) => n.ke.length > 2) ? "phân nhánh" : "không phân nhánh"));
};
/* Mạch chính nằm ngang: các nhóm nguyên tử (chữ in đậm) nối nhau bằng đoạn thẳng ngang, số “(k)” ghi dưới giữa mỗi đoạn. Trả về số và hai nhóm ở
   hai đầu của từng liên kết. */
const docMachChinh = (svg) => {
  const lk = tags(svg, "line").filter((l) => l.y1 === l.y2).map(ends).sort((a, b) => a[0][0] - b[0][0]), y = lk[0][0][1], T = texts(svg);
  const nhom = T.filter((t) => t["font-weight"] === "700" && Math.abs(+t.y - 5 - y) < 1).sort((a, b) => a.x - b.x); assert.equal(nhom.length, lk.length + 1, "các nhóm nối liền thành một mạch");
  return lk.map(([a, b], i) => {
    assert.ok(a[1] === y && +nhom[i].x < a[0] && b[0] < +nhom[i + 1].x, "liên kết nằm giữa hai nhóm kề nhau"); const so = T.filter((t) => /^\(\d\)$/.test(t.t) && Math.abs(+t.x - (a[0] + b[0]) / 2) < 1 && +t.y > y);
    assert.equal(so.length, 1, "mỗi liên kết ghi một số ở dưới"); return { so: so[0].t, trai: nhom[i].t, phai: nhom[i + 1].t };
  });
};
/* Khung tổ hợp giao tử: giao tử là chữ trong hình tròn, ở hàng trên (của một cây) và cột trái (của cây kia); ô tổ hợp là hình chữ nhật
   tô bg, để trống (học sinh tự điền) hoặc ghi đúng tổ hợp của giao tử ở cột và hàng của ô (allele trội viết trước). Trả về các tổ hợp và
   số ô để trống. */
const ghep = (a, b) => [...a, ...b].sort((x, y) => (x.toLowerCase() === y.toLowerCase() ? (x < y ? -1 : 1) : x.toLowerCase() < y.toLowerCase() ? -1 : 1)).join("");
const docKhung = (svg) => {
  const T = texts(svg), gt = tags(svg, "circle").map((c) => { const p = [num(c, "cx"), num(c, "cy")], t = T.filter((t) => close(+t.x, p[0]) && close(+t.y - 5, p[1]));
    assert.equal(t.length, 1, "mỗi giao tử ghi một chữ"); return { p, g: t[0].t }; });
  const yTren = Math.min(...gt.map((g) => g.p[1])), xTrai = Math.min(...gt.map((g) => g.p[0]));
  const tren = gt.filter((g) => close(g.p[1], yTren)).sort((a, b) => a.p[0] - b.p[0]), trai = gt.filter((g) => close(g.p[0], xTrai)).sort((a, b) => a.p[1] - b.p[1]);
  assert.equal(tren.length + trai.length, gt.length, "giao tử chỉ ở hàng trên và cột trái");
  const o = tags(svg, "rect").filter((r) => r.fill === "bg");
  assert.equal(o.length, tren.length * trai.length, "đủ ô tổ hợp");
  const con = o.map((r) => {
    const x0 = num(r, "x"), y0 = num(r, "y"), x1 = x0 + num(r, "width"), y1 = y0 + num(r, "height");
    const cot = tren.filter((g) => g.p[0] > x0 && g.p[0] < x1), hang = trai.filter((g) => g.p[1] > y0 && g.p[1] < y1), t = T.filter((t) => +t.x > x0 && +t.x < x1 && +t.y > y0 && +t.y < y1);
    assert.ok(cot.length === 1 && hang.length === 1 && t.length <= 1, "mỗi ô ở đúng một cột, một hàng, ghi nhiều nhất một tổ hợp");
    if (t.length) assert.equal(t[0].t, ghep(cot[0].g, hang[0].g), "ô ghi đúng tổ hợp của giao tử ở cột và hàng của ô");
    return { k: ghep(cot[0].g, hang[0].g), trong: !t.length };
  });
  const tieuDe = /<title>([^<]*)<\/title>/.exec(svg);
  return { tren: tren.map((g) => g.g), trai: trai.map((g) => g.g), con: con.map((c) => c.k), trong: con.filter((c) => c.trong).length, tieuDe: tieuDe ? tieuDe[1] : "" };
};

/* ---------- hoá học: công thức (chữ số dưới dòng), khối lượng mol, phương trình ---------- */
const sub2n = (s) => [...s].map((c) => SUB.indexOf(c)).join("");
// "(CH₃COO)₂Mg" → { C: 4, H: 6, O: 4, Mg: 1 }; chữ R (gốc hiđrocacbon của chất béo) đếm như một nguyên tố
const congThuc = (f) => {
  let i = 0;
  const doc = () => {
    const out = {};
    while (i < f.length && f[i] !== ")") {
      let part;
      if (f[i] === "(") { i++; part = doc(); assert.equal(f[i], ")", "thiếu ) trong " + f); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); assert.ok(m, "không đọc được công thức " + f); i += m[0].length; part = { [m[0]]: 1 }; }
      let k = ""; while (i < f.length && SUB.includes(f[i])) k += f[i++];
      const n = k ? +sub2n(k) : 1;
      Object.entries(part).forEach(([e, c]) => (out[e] = (out[e] || 0) + c * n));
    }
    return out;
  };
  const r = doc(); assert.equal(i, f.length, "thừa chữ trong công thức " + f); return r;
};
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108 };
const KL = (f, nt = NTK) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in nt, "thiếu nguyên tử khối của " + e); return s + nt[e] * c; }, 0);
const VE = /\d*\(?[A-Z][A-Za-z₀-₉()]*/.source, PT = new RegExp(`${VE}(?: \\+ ${VE})* (?:→|⇌) ${VE}(?: \\+ ${VE})*`, "g");
const ve = (s) => s.split(" + ").map((t) => { const m = /^(\d*)(\S+)$/.exec(t.trim()); return { k: m[1] ? +m[1] : 1, f: m[2] }; });
const tach = (pt) => pt.split(/ (?:→|⇌) /).map(ve);
const canBang = (pt) => { const dem = (v) => { const o = {}; v.forEach(({ k, f }) => Object.entries(congThuc(f)).forEach(([e, c]) => (o[e] = (o[e] || 0) + k * c))); return o; };
  const [a, b] = tach(pt).map(dem); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((e) => a[e] === b[e]); };
// tính theo phương trình: biết m (gam) hoặc n (mol) của chất x, tìm số mol của chất y
const heSo = (pt, f) => { const c = tach(pt).flat().filter((v) => v.f === f); assert.equal(c.length, 1, f + " có đúng một lần trong " + pt); return c[0].k; };
const molTheoPT = (pt, x, nx, y) => (nx * heSo(pt, y)) / heSo(pt, x);
const ptCua = (q, x, y) => { const p = (q.x.match(PT) || []).filter((s) => tach(s).flat().some((v) => v.f === x) && tach(s).flat().some((v) => v.f === y));
  assert.equal(p.length, 1, "lời giải có đúng một phương trình chứa " + x + " và " + y); return p[0]; };
// nguyên tử khối đề cho: “(Cho C = 12, H = 1, O = 16.)”; phải đúng bảng nguyên tử khối
const ntDe = (q) => { const m = /\(Cho ([^)]*)\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {};
  [...m[1].matchAll(/([A-Z][a-z]?) = ([\d,]+)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };

/* ---------- sinh học: bảng mã di truyền chuẩn ---------- */
const BASE = "UCAG", AA = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
const MA = {}; [...BASE].forEach((a, i) => [...BASE].forEach((b, j) => [...BASE].forEach((c, k) => (MA[a + b + c] = AA[16 * i + 4 * j + k]))));
const TEN_AA = { H: ["histidine", "His"], N: ["asparagine", "Asn"], E: ["glutamic acid", "Glu"], M: ["methionine", "Met"], W: ["tryptophan", "Trp"], A: ["alanine", "Ala"], G: ["glycine", "Gly"], F: ["phenylalanine", "Phe"], L: ["leucine", "Leu"], S: ["serine", "Ser"], K: ["lysine", "Lys"], V: ["valine", "Val"] };
const BO_SUNG = { A: "T", T: "A", G: "C", C: "G" }, PHIEN_MA = { A: "U", T: "A", G: "C", C: "G" };
const chuoiNu = (s) => s.split(/[–-]/).filter((x) => /^[ATGCU]$/.test(x));

/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code. */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const CHECKS = [
  /* ----- Vật lí ----- */
  { id: "de1", has: "Động năng của xe và người", right: (q) => {
    const [m, v] = so(q, /khối lượng của cả xe và người là (\d+) kg\. Xe đang chạy với tốc độ (\d+) km\/h/), vs = (v * 1000) / 3600, W = 0.5 * m * vs * vs;
    coX(q, `${v} km/h = ${vn(v * 1000)} m : ${vn(3600)} s = ${vn(vs)} m/s`, `½ · ${m} · ${vn(vs)}² = ${vn(W)} (J)`); return W; } },
  { id: "de2", has: "Một máy bơm đưa 600 lít nước", right: (q) => {
    // 1 lít nước có khối lượng 1 kg (đề cho)
    const [m, h] = so(q, /đưa (\d+) lít nước lên bể chứa đặt ở độ cao (\d+) m so với mặt đất \(1 lít nước có khối lượng 1 kg\)/), P = 10 * m;
    coX(q, `P = 10m = 10 · ${m} = ${vn(P)} (N)`, `Wt = Ph = ${vn(P)} · ${h} = ${vn(P * h)} (J)`); return P * h; } },
  { id: "own", has: "Tốc độ chạy của vận động viên", right: (q) => {
    const [m, W] = so(q, /khối lượng (\d+) kg đang chạy với động năng ([\d ]+) J/), v = Math.sqrt((2 * W) / m);
    coX(q, `2 · ${vn(W)} : ${m} = ${vn(v * v)}`); return v; } },
  { id: "de2", has: "thì động năng của vật bằng", right: (q) => {
    const [W] = so(q, /thế năng của vật là (\d+) J/); assert.ok(q.q.includes("độ cao h/2") && q.q.includes("Bỏ qua lực cản"), "rơi tới nửa độ cao, bỏ qua lực cản");
    return vn(W - W / 2) + " J"; } },
  { id: "de1", has: "Công suất của cần cẩu", right: (q) => {
    const [A, t] = so(q, /công ([\d ]+) J trong ([\d,]+) phút/); coX(q, `${vn(t)} phút = ${vn(t * 60)} s`, `${vn(A)} : ${vn(t * 60)} = ${vn(A / (t * 60))} (W)`);
    return A / (t * 60); } },
  { id: "own", has: "Máy bơm A thực hiện công", right: (q) => {
    const [A1, t1, A2, t2] = so(q, /Máy bơm A thực hiện công ([\d ]+) J trong (\d+) s; máy bơm B thực hiện công ([\d ]+) J trong (\d+) s/);
    const P1 = A1 / t1, P2 = A2 / t2; coX(q, `${vn(A1)} : ${t1} = ${vn(P1)} (W)`, `${vn(A2)} : ${t2} = ${vn(P2)} (W)`);
    assert.ok(A2 > A1 && P2 < P1, "máy thực hiện công lớn hơn lại có công suất nhỏ hơn (câu hỏi so sánh công suất, không so công)");
    return P1 > P2 ? "Máy A có công suất lớn hơn máy B" : "Máy B có công suất lớn hơn máy A"; } },
  { id: "de1", has: "Tia nào có thể là tia khúc xạ của tia SI", right: (q) => {
    assert.ok(q.q.includes("từ không khí tới mặt nước"), "ánh sáng đi từ không khí vào nước");
    const h = docKhucXa(q.svg), N = 1.333; // chiết suất của nước (Bảng 5.2 của sách)
    assert.ok(h.tren.includes("Không khí") && h.duoi.includes("Nước"), "không khí ở trên, nước ở dưới");
    const rDung = Math.asin(Math.sin(h.i.g * RAD) / N) / RAD, dung = h.ra.filter((t) => t.ben === -h.i.ben && Math.abs(t.g - rDung) < 1);
    assert.equal(dung.length, 1, "đúng một tia đúng định luật khúc xạ (góc tới " + h.i.g.toFixed(1) + "°)");
    h.ra.filter((t) => t !== dung[0]).forEach((t) => assert.ok(t.ben === h.i.ben ? new RegExp(`tia ${t.so} \\(cùng phía với tia tới\\)`).test(q.x) : t.g > h.i.g && q.x.includes(`Tia ${t.so} lệch xa pháp tuyến hơn tia tới`), "lời giải nói vì sao tia " + t.so + " sai"));
    assert.deepEqual(q.o.slice().sort(), h.ra.map((t) => "Tia " + t.so).concat("Không tia nào").sort(), "lựa chọn là các tia trong hình");
    return "Tia " + dung[0].so; } },
  { id: "de2", has: "Chiết suất của loại nhựa này", right: (q) => {
    const [v, c] = so(q, /nhựa trong suốt là ([\d ]+) km\/s\. Biết tốc độ ánh sáng trong chân không là ([\d ]+) km\/s/); coX(q, `n = ${vn(c)} : ${vn(v)} = ${vn(c / v)}`); return c / v; } },
  { id: "own", has: "Chiết suất của chất lỏng này", right: (q) => {
    const [i, r] = so(q, /với góc tới (\d+)° thì góc khúc xạ là (\d+)°/), n = Math.sin(i * RAD) / Math.sin(r * RAD);
    assert.ok(q.q.includes("Làm tròn kết quả đến chữ số thập phân thứ hai") && q.tol && Math.abs(q.ans - n) <= q.tol, "làm tròn hai chữ số, sai số tol");
    coX(q, `sin ${i}° : sin ${r}° ≈ ${vn(Math.sin(i * RAD).toFixed(3))} : ${Math.sin(r * RAD).toFixed(3).replace(".", ",")} ≈ ${vn(tron(n))}`); return tron(n); } },
  { id: "de2", has: "hai màu tách nhau thành tia 1 và tia 2", right: (q) => {
    const ra = docLangKinh(q.svg).sort((a, b) => a.n - b.n), [d, t] = [ra[0], ra[ra.length - 1]];
    assert.ok(ra.length === 2 && d.D < t.D, "tia có chiết suất lớn hơn lệch nhiều hơn");
    coX(q, `tia ${d.so} lệch về phía đáy ít hơn tia ${t.so}`, `tia ${d.so} màu đỏ, tia ${t.so} màu tím`); return String(d.so) === "1" ? "Tia 1 màu đỏ, vì lệch ít hơn" : "Tia 1 màu tím, vì lệch nhiều hơn"; } },
  { id: "de1", has: "Ảnh A'B' của vật AB cách thấu kính bao nhiêu", right: (q) => {
    const L = docLuoi(q.svg), [c] = so(q, /Mỗi ô vuông có cạnh (\d+) cm/), a = anh(L.d * c, L.f * c, L.h * c);
    assert.ok(a.that && a.da / c <= L.ben && a.ha / c <= L.duoi, "ảnh thật nằm trong lưới");
    coX(q, `OA = ${L.d} ô = ${L.d * c} cm`, `AB = ${L.h} ô = ${L.h * c} cm`, `OF = ${L.f} ô = ${L.f * c} cm`, `OA' = ${vn(a.da)} cm`); return a.da; } },
  { id: "de2", has: "Ảnh của con kiến qua kính lúp dài bao nhiêu", right: (q) => {
    const [h, f, d] = so(q, /con kiến dài (\d+) mm .* tiêu cự (\d+) cm, cách kính (\d+) cm/), a = anh(d, f, h);
    assert.ok(!a.that && a.da >= 25, "vật trong khoảng tiêu cự của kính lúp: ảnh ảo, cách kính từ 25 cm trở ra (khoảng nhìn rõ của mắt, Bài 10)"); coX(q, `OA' = ${vn(a.da)} cm`, `A'B' = ${h} · ${vn(a.da)} : ${d} = ${vn(a.ha)} (mm)`); return a.ha; } },
  { id: "own", has: "Ảnh A'B' của vật AB cao bao nhiêu", right: (q) => {
    const L = docLuoi(q.svg), [c] = so(q, /Mỗi ô vuông có cạnh (\d+) cm/), a = anh(L.d * c, L.f * c, L.h * c);
    assert.ok(a.that && a.da / c <= L.ben && a.ha / c <= L.duoi, "ảnh thật nằm trong lưới");
    coX(q, `OA = ${L.d} ô = ${L.d * c} cm`, `AB = ${L.h} ô = ${L.h * c} cm`, `OF = ${L.f} ô = ${L.f * c} cm`, `OA' = ${vn(a.da)} cm`, `A'B' = ${L.h * c} · ${vn(a.da)} : ${L.d * c} = ${vn(a.ha)} (cm)`); return a.ha; } },
  /* ----- Hoá học ----- */
  { id: "de2", has: "Công thức phân tử của chất đó là", right: (q) => docCongThuc(q.svg) },
  { id: "own", has: "Dãy nào sau đây chỉ gồm các hợp chất hữu cơ", right: (q) => {
    // hợp chất hữu cơ: có carbon, trừ CO, CO₂ và muối carbonate
    const huuCo = (f) => !!congThuc(f).C && !["CO", "CO₂"].includes(f) && !/CO₃/.test(f), vo = (o) => o.split(", ").filter((f) => !huuCo(f)).length;
    const dung = q.o.filter((o) => vo(o) === 0); assert.equal(dung.length, 1, "đúng một dãy chỉ gồm chất hữu cơ");
    q.o.filter((o) => o !== dung[0]).forEach((o) => assert.equal(vo(o), 1, "mỗi dãy còn lại có một chất vô cơ: " + o)); return dung[0]; } },
  { id: "de1", has: "Đốt cháy hoàn toàn 4,4 g propane", right: (q) => {
    const nt = ntDe(q), [m] = so(q, /([\d,]+) g propane \(C₃H₈\)/), pt = ptCua(q, "C₃H₈", "H₂O");
    return tron(molTheoPT(pt, "C₃H₈", m / KL("C₃H₈", nt), "H₂O") * KL("H₂O", nt)); } },
  { id: "own", has: "cần dùng bao nhiêu mol khí oxygen", right: (q) => {
    const [n] = so(q, /([\d,]+) mol butane \(C₄H₁₀\)/); return vn(molTheoPT(ptCua(q, "C₄H₁₀", "O₂"), "C₄H₁₀", n, "O₂")) + " mol"; } },
  { id: "de1", has: "Độ cồn của dung dịch thu được", right: (q) => {
    const [V, D, Vt] = so(q, /pha loãng (\d+) mL cồn (\d+)° với nước cất, được (\d+) mL dung dịch/); coX(q, `${V} · ${D} : 100 = ${vn((V * D) / 100)} (mL)`); return (V * D) / Vt; } },
  { id: "own", has: "Cần lấy bao nhiêu mililít cồn", right: (q) => {
    const [D0, Vt, D] = so(q, /bao nhiêu mililít cồn (\d+)° rồi thêm nước cất cho đủ (\d+) mL để được dung dịch cồn (\d+)°/), V = (Vt * D) / 100;
    coX(q, `${Vt} · ${D} : 100 = ${vn(V)} (mL)`); return (V * 100) / D0; } },
  { id: "de2", has: "Đốt cháy hoàn toàn 9,2 g ethylic alcohol", right: (q) => {
    const nt = ntDe(q), [m] = so(q, /([\d,]+) g ethylic alcohol \(C₂H₅OH\)/), pt = ptCua(q, "C₂H₅OH", "CO₂");
    return tron(molTheoPT(pt, "C₂H₅OH", m / KL("C₂H₅OH", nt), "CO₂") * KL("CO₂", nt)); } },
  { id: "de1", has: "tác dụng vừa đủ với 25 g đá vôi", right: (q) => {
    const nt = ntDe(q), [m] = so(q, /vừa đủ với ([\d,]+) g đá vôi \(coi như CaCO₃ tinh khiết\)/), pt = ptCua(q, "CaCO₃", "CH₃COOH");
    return tron(molTheoPT(pt, "CaCO₃", m / KL("CaCO₃", nt), "CH₃COOH") * KL("CH₃COOH", nt)); } },
  { id: "de2", has: "giấm ăn chứa 4% acetic acid", right: (q) => {
    const nt = ntDe(q), [m, p] = so(q, /hết (\d+) g giấm ăn chứa (\d+)% acetic acid/), ma = (m * p) / 100, pt = ptCua(q, "CH₃COOH", "NaOH");
    coX(q, `${m} · ${p} : 100 = ${vn(ma)} (g)`); return vn(tron(molTheoPT(pt, "CH₃COOH", ma / KL("CH₃COOH", nt), "NaOH") * KL("NaOH", nt))) + " g"; } },
  { id: "own", has: "Cho 3,6 g magnesium (Mg)", right: (q) => {
    const nt = ntDe(q), [m] = so(q, /([\d,]+) g magnesium \(Mg\)/), [V0] = so(q, /1 mol khí có thể tích ([\d,]+) L/), pt = ptCua(q, "Mg", "H₂");
    const V = molTheoPT(pt, "Mg", m / KL("Mg", nt), "H₂") * V0;
    assert.ok(q.q.includes("làm tròn kết quả đến chữ số thập phân thứ hai") && q.tol && Math.abs(q.ans - V) <= q.tol, "làm tròn hai chữ số, sai số tol"); return tron(V); } },
  { id: "de1", has: "Monomer dùng để điều chế polymer này", right: (q) => {
    // mắt xích –CH₂–CH(X)– được tạo từ monomer CH₂=CH–X (liên kết đôi mở ra khi trùng hợp)
    const [, X] = /mắt xích là –CH₂–CH\(([^)]+)\)–\./.exec(q.q) || []; assert.ok(X, "đề ghi mắt xích"); return "CH₂=CH–" + X; } },
  /* ----- Sinh học ----- */
  { id: "de1", has: "lá nguyên (B) trội hoàn toàn so với lá chẻ (b)", right: (q) => {
    // P thuần chủng trội – trội × lặn – lặn; F₁ tự thụ phấn; liệt kê 16 tổ hợp của F₂
    const g1 = ["AB", "Ab", "aB", "ab"], F2 = g1.flatMap((x) => g1.map((y) => ghep(x, y))), kh = (k) => (k.includes("A") ? "quả đỏ" : "quả vàng") + ", " + (k.includes("B") ? "lá nguyên" : "lá chẻ");
    const loaiKH = new Set(F2.map(kh)).size, [N, c] = so({ q: q.o[3] }, /có ([\d ]+) cây thì có khoảng ([\d ]+) cây quả vàng, lá nguyên/);
    assert.equal(ghep("AB", "ab"), "AaBb"); coX(q, `${vn(N)} · 3 : 16 = ${vn(c)}`);
    const nhan = (s) => { const m = /F₂ có (\S+) loại kiểu hình/.exec(s); return { "bốn": 4, "chín": 9, "mười sáu": 16 }[m[1]]; };
    return [q.o[0] === "Mọi cây F₁ đều có quả đỏ, lá nguyên." && kh("AaBb") === "quả đỏ, lá nguyên", /bốn loại giao tử, mỗi loại chiếm 1\/4/.test(q.o[1]) && g1.length === 4,
      nhan(q.o[2]) === loaiKH, close(c, (N * F2.filter((k) => kh(k) === "quả vàng, lá nguyên").length) / F2.length)]; } },
  { id: "de2", has: "Hình bên là khung tổ hợp giao tử", right: (q) => {
    const K = docKhung(q.svg), [N] = so(q, /thu được (\d+) hạt ở đời con/), [, D, tim, d, vang] = /allele (\w) quy định hạt (\S+) trội hoàn toàn so với allele (\w) quy định hạt (\S+)\./.exec(q.q);
    assert.ok(q.q.includes("(các ô chưa điền)") === (K.trong === K.con.length) && K.trong === K.con.length, "các ô của khung để trống, học sinh tự điền");
    const kh = (k) => (k.includes(D) ? tim : vang), kg = (g) => ghep(g[0], g[1]);
    assert.ok(new RegExp(`hàng trên là .* của cây hạt ${kh(kg(K.tren))}, cột trái là .* của cây hạt ${kh(kg(K.trai))}`).test(K.tieuDe) && kh(kg(K.tren)) !== kh(kg(K.trai)), "một cây hạt tím, một cây hạt vàng");
    assert.ok(d === D.toLowerCase(), "hai allele của một gene");
    const vangN = K.con.filter((k) => kh(k) === vang).length; coX(q, `${K.con.length} tổ hợp`, `${vn(N)} : ${K.con.length / vangN} = ${vn((N * vangN) / K.con.length)}`);
    return (N * vangN) / K.con.length; } },
  { id: "own", has: "Theo lí thuyết, F₂ có khoảng bao nhiêu cây quả dài", right: (q) => {
    const [N] = so(q, /F₂ gồm ([\d ]+) cây/), F2 = ["A", "a"].flatMap((x) => ["A", "a"].map((y) => ghep(x, y)));
    return (N * F2.filter((k) => !k.includes("A")).length) / F2.length; } },
  { id: "own", has: "Mạch bổ sung với nó (viết thẳng hàng bên dưới) là", right: (q) => {
    // hai mạch ngược chiều: mạch bổ sung viết thẳng hàng bên dưới đi theo chiều 3' → 5'
    const [, s] = /có trình tự 5'–([ATGC–]+)–3'\. Mạch bổ sung với nó \(viết thẳng hàng bên dưới\)/.exec(q.q) || [];
    assert.ok(s, "đề cho mạch theo chiều 5' → 3'"); return "3'–" + chuoiNu(s).map((x) => BO_SUNG[x]).join("–") + "–5'"; } },
  { id: "de1", has: "Đoạn mRNA tạo thành có trình tự", right: (q) => {
    // mạch 2 bổ sung với mạch 1 (ngược chiều, viết thẳng hàng 3' → 5'); mRNA bổ sung với mạch khuôn là mạch 2 nên đọc 5' → 3'
    const [, s] = /có mạch 1 là 5'–([ATGC–]+)–3'; mạch 2 bổ sung với mạch 1 và được dùng làm khuôn/.exec(q.q) || [];
    assert.ok(s, "đề cho mạch 1 theo chiều 5' → 3', mạch 2 làm khuôn");
    const m2 = chuoiNu(s).map((x) => BO_SUNG[x]); return "5'–" + m2.map((x) => PHIEN_MA[x]).join("–") + "–3'"; } },
  { id: "de2", has: "tái bản một lần, môi trường tế bào cần cung cấp", right: (q) => {
    const [A, G] = so(q, /có (\d+) nucleotide loại A và (\d+) nucleotide loại G/); coX(q, `2 · ${A} + 2 · ${G} = ${vn(2 * A + 2 * G)}`); return 2 * A + 2 * G; } },
  { id: "own", has: "Mạch 2 được dùng làm khuôn để phiên mã", right: (q) => {
    const [, s] = /có mạch 1 là ([ATGC–]+) và mạch 2/.exec(q.q), m1 = chuoiNu(s), m2 = m1.map((x) => BO_SUNG[x]), mRNA = m2.map((x) => PHIEN_MA[x]);
    const tr = (o) => { const m = /có trình tự ([ATGCU–]+)\.$/.exec(o); return m ? chuoiNu(m[1]).join("") : null; };
    const [a, b, c, d] = q.o, nU = +(/có (\d+) nucleotide loại U\./.exec(d) || [])[1], [, at, gc] = /^Đoạn gene này có (\d+) cặp A – T và (\d+) cặp G – C\.$/.exec(c) || [];
    assert.ok(/^Đoạn mRNA/.test(a) && /^Mạch 2/.test(b) && gc, "thứ tự các ý");
    // mỗi A hay T của mạch 1 nằm trong một cặp A – T, mỗi G hay C trong một cặp G – C
    const nAT = m1.filter((x) => x === "A" || x === "T").length; coX(q, `đoạn gene có ${nAT} cặp A – T`, `có ${m1.length - nAT} cặp G – C`);
    return [tr(a) === mRNA.join(""), tr(b) === m2.join(""), +at === nAT && +gc === m1.length - nAT, nU === mRNA.filter((x) => x === "U").length]; } },
  { id: "de1", has: "Cho biết một số codon và amino acid tương ứng", right: (q) => {
    const bang = {}; [...q.q.matchAll(/([AUGC]{3}) – (\p{L}+) \((\w+)\)/gu)].forEach((m) => { bang[m[1]] = m[3]; assert.deepEqual(TEN_AA[MA[m[1]]], [m[2], m[3]], "bảng mã đề cho đúng mã chuẩn: " + m[1]); });
    const ket = [...q.q.matchAll(/([AUGC]{3}) là codon kết thúc/g)].map((m) => m[1]); ket.forEach((c) => assert.equal(MA[c], "*", c + " là codon kết thúc"));
    const [, mRNA] = /5'–([AUGC–]+)–3'/.exec(q.q), out = [];
    for (const c of mRNA.split("–")) { if (ket.includes(c)) break; assert.ok(bang[c], "codon " + c + " có trong bảng đề cho"); out.push(bang[c]); }
    return out.join(" – "); } },
  { id: "own", has: "Mỗi ý sau nói về mã di truyền và về dịch mã", right: (q) => {
    const [a, b, c, d] = q.o, soCodon = {}; Object.values(MA).forEach((x) => (soCodon[x] = (soCodon[x] || 0) + 1));
    const [, nu, cd] = /gồm (\d+) nucleotide liền nhau, đọc từ nucleotide đầu tiên, chứa (\d+) codon/.exec(a) || [];
    assert.ok(nu && /^Phân tử mRNA trực tiếp vận chuyển amino acid/.test(d), "thứ tự các ý"); coX(q, `${nu} : 3 = ${cd} codon`);
    const [, cb] = /^Codon ([AUGC]{3}) quy định một loại amino acid/.exec(b) || [];
    const ala = Object.keys(MA).filter((k) => MA[k] === "A"); coX(q, ala.join(", ") + " đều quy định alanine");
    return [Object.keys(MA).every((k) => k.length === 3) && nu % 3 === 0 && nu / 3 === +cd, MA[cb] !== "*", Object.values(soCodon).every((k) => k === 1), false]; } },
  /* ----- Phiên BS9-hk1-khtn-a (câu riêng thêm sau 25 câu riêng cũ): quang học ----- */
  { id: "own", has: "Tia nào có góc tới đúng bằng góc tới hạn", right: (q) => {
    const T = docBaTia(q.svg), [lo, sat, lai] = ["ló", "sát", "quay lại"].map((k) => { const v = T.filter((t) => t.loai === k); assert.equal(v.length, 1, "đúng một tia " + k); return v[0]; });
    const n = Math.sin(lo.g * RAD) / Math.sin(lo.i * RAD), th = Math.asin(1 / n) / RAD; // n₁/n₂ từ tia ló; góc tới hạn
    assert.ok(n > 1.2 && lo.i < th && Math.abs(sat.i - th) < 0.5 && lai.i > th + 5 && Math.abs(lai.g - lai.i) < 0.5, "góc tới hạn " + th.toFixed(1) + "°, tia sát mặt phân cách có góc tới " + sat.i.toFixed(1) + "°");
    coX(q, `đó là tia S${sat.ten}`, `Ở ${lo.ten}, tia khúc xạ còn chếch lên trên`, `ở ${lai.ten}, tia sáng quay trở lại môi trường (1)`); return "Tia S" + sat.ten; } },
  { id: "own", has: "bị phản xạ toàn phần thành tia IR", right: (q) => {
    const h = docPhanXa(q.svg); assert.ok(h.khacBen && Math.abs(h.i - h.so) < 0.5 && Math.abs(h.r - h.i) < 0.5, "số đo ghi khớp góc vẽ, góc phản xạ bằng góc tới"); coX(q, `là ${h.so}°`, `Góc ${90 - h.so}° là góc giữa IR và mặt phân cách`); return h.so; } },
  { id: "own", has: "Góc chiết quang của lăng kính này", right: (q) => {
    const g = docMatCat(q.svg), [, m1, m2] = /đi vào ở mặt ([A-C]{2}) và ló ra ở mặt ([A-C]{2})/.exec(q.q), dinh = [...m1].filter((c) => m2.includes(c)); assert.equal(dinh.length, 1, "hai mặt bên có chung một đỉnh");
    coX(q, `góc ${dinh[0]}, bằng ${g[dinh[0]]}°`); assert.equal(new Set(Object.values(g)).size, 3, "ba góc khác nhau"); return g[dinh[0]]; } },
  { id: "own", has: "Tia ló là tia nào", right: (q) => {
    const h = docPhanKi(q.svg), dung = h.ra.filter((t) => t.x !== null && Math.abs(t.x - h.xF) < 1); assert.equal(dung.length, 1, "đúng một tia có đường kéo dài đi qua F");
    assert.deepEqual(q.o.slice().sort(), h.ra.map((t) => "Tia I" + t.ten).concat("Không tia nào").sort(), "lựa chọn là các tia trong hình"); return "Tia I" + dung[0].ten; } },
  { id: "own", has: "Tiêu cự của thấu kính này bằng bao nhiêu", right: (q) => {
    const k = docGapNhau(q.svg), [c] = so(q, /Cạnh mỗi ô vuông ứng với (\d+) cm/); coX(q, `dài ${k} ô`, `${k} · ${c} = ${k * c} (cm)`); return k * c; } },
  { id: "own", has: "Kính lúp A có ghi", right: (q) => {
    const [gA, fB] = so(q, /Kính lúp A có ghi (\d+)x trên khung, kính lúp B có tiêu cự (\d+) cm/), gB = 25 / fB, fA = 25 / gA; coX(q, `G = 25 : ${fB} = ${gB}`, `loại ${gB}x, lớn hơn ${gA}x`, `25 : ${gA} = ${vn(fA)} (cm)`);
    assert.ok(gB > gA && fA > fB, "kính có tiêu cự ngắn hơn có số bội giác lớn hơn"); return "Kính B, vì số bội giác của nó lớn hơn"; } },
  { id: "own", has: "Ảnh của toà tháp trên cảm biến cao bao nhiêu", right: (q) => {
    const [h, d, da] = so(q, /toà tháp cao (\d+) m .* đặt cách chân tháp (\d+) m\. .* cách vật kính \(một thấu kính hội tụ\) (\d+) cm/), ha = (h * 100 * da) / (d * 100); coX(q, `${vn(h * 100)} · ${da} : ${vn(d * 100)} = ${vn(ha)} (cm)`);
    assert.ok(ha <= 3.6, "ảnh nằm vừa trong cảm biến của máy ảnh"); return ha; } },
  { id: "own", has: "Một ngọn nến đặt cách thấu kính hội tụ", right: (q) => {
    // OA : OA' = AB : A'B' = k; FO : FA' = k nên OA' = (k + 1) · FA' và FO = k · FA'
    const [d, da] = so(q, /cách thấu kính hội tụ (\d+) cm .* cách thấu kính (\d+) cm/), k = d / da, fa = da / (k + 1), f = k * fa; assert.ok(Number.isInteger(k) && close(anh(d, f, 1).da, da), "ảnh của vật với tiêu cự tìm được đúng ở màn chắn");
    coX(q, `${d} : ${da} = ${k}`, `FO = ${k} · FA'`, `OA' = ${k + 1} · FA'`, `FA' = ${da} : ${k + 1} = ${fa} (cm)`, `FO = ${k} · ${fa} = ${f} (cm)`); return f; } },
  { id: "own", has: "Gọi A'B' là ảnh của vật sáng AB qua thấu kính này", right: (q) => {
    // tính theo ô rồi mới đổi ra cm
    const L = docLuoi(q.svg), [c] = so(q, /mỗi ô vuông có cạnh ứng với (\d+) cm/), a = anh(L.d, L.f, L.h), [s1, s2, s3, s4] = q.o;
    assert.ok(a.that && a.da <= L.ben && a.ha <= L.duoi && L.chieu > 0, "ảnh thật nằm trong lưới, ở bên phải thấu kính"); const [x] = so({ q: s1 }, /cách vật AB (\d+) cm/), [y] = so({ q: s2 }, /màn chắn ở bên phải thấu kính, cách thấu kính (\d+) cm/), [z] = so({ q: s4 }, /ra xa thấu kính thêm (\d+) ô/);
    assert.ok(/cao gấp rưỡi vật AB/.test(s3) && /ảnh thật của vật cao hơn trước/.test(s4), "thứ tự các ý"); const xa = anh(L.d + z, L.f, L.h); assert.ok(close(x, (a.da - L.d) * c) && close(xa.ha, L.h), "ý a sai kiểu lấy hiệu hai khoảng cách; ý d: ảnh cao bằng vật");
    coX(q, `OA = ${L.d}, OF = ${L.f}, AB = ${L.h}`, `OA' : ${L.d} = (OA' − ${L.f}) : ${L.f}`, `OA' = ${vn(a.da)} ô = ${vn(a.da * c)} cm`, `${L.h} · ${vn(a.da)} : ${L.d} = ${vn(a.ha)} (ô)`, `${L.d} + ${vn(a.da)} = ${vn(L.d + a.da)} (ô), tức là ${vn((L.d + a.da) * c)} cm`, `cách thấu kính ${L.d + z} ô, tính tương tự thì ảnh chỉ còn cao bằng vật`);
    return [close(x, (L.d + a.da) * c), close(y, a.da * c), close(a.ha, 1.5 * L.h), xa.ha > a.ha]; } },
  { id: "own", has: "Bạn Hân cầm kính lúp", right: (q) => {
    const [f, d] = so(q, /tiêu cự (\d+) cm, đặt cách trang sách (\d+) cm/); assert.ok(d > f && anh(d, f, 1).that && !anh(f - 1, f, 1).that && anh(f - 1, f, 1).ha > 1, "ngoài tiêu cự: ảnh thật, lộn ngược; trong tiêu cự: ảnh ảo, lớn hơn vật");
    return `đưa kính lại gần, cách trang sách chưa tới ${f} cm`; } },
  { id: "own", has: "Bạn Nam vẽ sơ đồ tạo ảnh trên giấy kẻ ô", right: (q) => {
    const [h, d, f, t] = so(q, /vật sáng cao (\d+) cm đặt cách thấu kính hội tụ (\d+) cm; thấu kính có tiêu cự (\d+) cm\. .* mỗi cạnh ô ứng với (\d+) cm\./), o = [h, d, f].map((x) => x / t), a = anh(o[1], o[2], o[0]), ten = (c, k) => `Cách ${c} ô, cao ${k} ô`;
    assert.ok(o.concat(a.da, a.ha).every(Number.isInteger) && a.that, "các đoạn dài đúng một số ô"); coX(q, `vật cao ${o[0]} ô, cách thấu kính ${o[1]} ô, tiêu điểm chính F cách quang tâm O ${o[2]} ô`, `cách thấu kính ${a.da} ô, cách trục chính ${a.ha} ô`, `sát F (cách ${o[2]} ô)`);
    assert.deepEqual(q.o.slice(1).sort(), [ten(o[2], a.ha), ten(a.da, o[0]), ten(o[1], o[0])].sort(), "lựa chọn sai: ảnh ở F, ảnh cao bằng vật, cách và cao như vật"); return ten(a.da, a.ha); } },
  { id: "own", has: "Mũi tên nào ở bên phải thấu kính là ảnh của AB", right: (q) => {
    const L = docLuoi(q.svg), a = anh(L.d, L.f, L.h), M = docMuiTen(q.svg, L), dung = M.filter((m) => close(m.c, a.da) && close(m.k, -a.ha)); assert.ok(L.chieu > 0 && a.that && dung.length === 1, "đúng một mũi tên trùng ảnh");
    // mũi tên trên tia qua O: k = −h·c/d; trên tia qua F: k = h − h·c/f
    const quaO = M.filter((m) => m !== dung[0] && close(m.k, (-L.h * m.c) / L.d)), quaF = M.filter((m) => m !== dung[0] && close(m.k, L.h - (L.h * m.c) / L.f)); assert.ok(quaO.length === 1 && quaF.length === 1, "hai mũi tên sai nằm trên một trong hai tia");
    coX(q, `cách thấu kính ${a.da} ô, dưới trục chính ${a.ha} ô`, `mũi tên ${dung[0].so}`, `mũi tên ${quaO[0].so} chỉ nằm trên tia qua O`, `mũi tên ${quaF[0].so} chỉ nằm trên tia qua F`);
    assert.deepEqual(q.o.slice().sort(), M.map((m) => "Mũi tên " + m.so).sort(), "lựa chọn là các mũi tên trong hình"); return "Mũi tên " + dung[0].so; } },
  /* ----- di truyền ----- */
  { id: "own", has: "Trong máy PCR", right: (q) => { const [k] = so(q, /sau (\d+) chu kì có tất cả/); assert.ok(/được sao chép thành hai/.test(q.q)); coX(q, `phải nhân 2 ${["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"][k]} lần: 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[k]} = ${2 ** k} (phân tử)`); return 2 ** k; } },
  { id: "own", has: "Số nucleotide loại U của đoạn mRNA", right: (q) => {
    const [cap, , T] = so(q, /có (\d+) cặp A – T và (\d+) cặp G – C; trên mạch khuôn có (\d+) nucleotide loại T/), A = cap - T; // mỗi cặp A – T góp cho mạch khuôn hoặc A hoặc T
    assert.ok(PHIEN_MA.A === "U" && A > 0 && A !== T); coX(q, `mạch khuôn có ${cap} − ${T} = ${A} nucleotide loại A`, `Số ${T} là số nucleotide loại A của mRNA`); return A; } },
  { id: "own", has: "Số nucleotide loại G của cả hai đoạn DNA tạo thành cộng lại", right: (q) => {
    const [L, l, pA] = so(q, /dài ([\d ]+) Å; mỗi cặp nucleotide dài ([\d,]+) Å và (\d+)% số nucleotide của đoạn là loại A\. Đoạn này tái bản một lần\./), cap = L / l, pG = (100 - 2 * pA) / 2, G = (2 * cap * pG) / 100;
    assert.ok(close(cap, Math.round(cap)) && close(G, Math.round(G)), "số cặp, số nucleotide là số nguyên"); coX(q, `${vn(L)} : ${vn(l)} = ${vn(cap)} cặp`, `(100% − 2 · ${pA}%) : 2 = ${pG}%, tức là ${vn(G)} nucleotide`, `2 · ${vn(G)} = ${vn(2 * G)} nucleotide loại G`); return Math.round(2 * G); } },
  { id: "own", has: "Người ta đánh dấu cả hai mạch của một phân tử DNA", right: (q) => {
    // mỗi lần tái bản, mỗi mạch cũ làm khuôn cho một mạch mới (không đánh dấu); "*" là mạch được đánh dấu
    let ds = [["*a", "*b"]]; for (let k = 0; k < 2; k++) ds = ds.flatMap(([x, y]) => [[x, "mới"], ["mới", y]]); assert.ok(/tái bản hai lần liên tiếp/.test(q.q));
    const co = ds.filter((d) => d.some((m) => m[0] === "*")).length, [n] = so({ q: q.o[0] }, /có (\d+) phân tử DNA/), [m] = so({ q: q.o[3] }, /Có (\d+) mạch hoàn toàn mới/);
    assert.ok(/^Sau lần tái bản thứ hai, phân tử DNA nào cũng có một mạch được đánh dấu\.$/.test(q.o[1]) && /nằm ở hai phân tử DNA khác nhau/.test(q.o[2]), "thứ tự các ý"); coX(q, `chỉ ${co} trong ${ds.length} phân tử có mạch được đánh dấu`, `${2 * ds.length} − 2 = ${2 * ds.length - 2}`);
    return [n === ds.length, co === ds.length, ds.every((d) => d.filter((x) => x[0] === "*").length <= 1), m === 2 * ds.length - 2]; } },
  { id: "own", has: "được tổng hợp từ đoạn mạch khuôn nào sau đây của gene", right: (q) => {
    const [, m] = /Đoạn mRNA 5'–([AUGC]+)–3'/.exec(q.q), kh = [...m].map((c) => Object.keys(PHIEN_MA).find((k) => PHIEN_MA[k] === c)).join(""); assert.ok(kh !== [...kh].reverse().join(""), "mạch không đối xứng nên hai chiều là hai mạch khác nhau");
    assert.deepEqual(q.o.slice(1).sort(), [`3'–${kh.replace(/T/g, "U")}–5'`, `3'–${m.replace(/U/g, "T")}–5'`, `5'–${kh}–3'`].sort(), "lựa chọn sai: có U, chép lại mRNA, sai chiều"); return `3'–${kh}–5'`; } },
  { id: "own", has: "Bạn Phúc viết đoạn mạch mới", right: (q) => {
    const [, k, m] = /có đoạn ([ATGC–]+)\. Bạn Phúc viết đoạn mạch mới ghép với đoạn này là ([ATGC–]+)\./.exec(q.q), K = chuoiNu(k), N = chuoiNu(m), sai = K.map((c, i) => (BO_SUNG[c] === N[i] ? -1 : i)).filter((i) => i >= 0);
    assert.ok(K.length === N.length && sai.length === 1, "sai đúng một chỗ"); return `Sai một chỗ: nucleotide thứ ${["nhất", "hai", "ba", "tư", "năm", "sáu"][sai[0]]} phải là ${BO_SUNG[K[sai[0]]]}`; } },
  { id: "own", has: "Ba nucleotide sẽ lần lượt vào các chỗ này", right: (q) => {
    const C = docPhienMa(q.svg); C.filter(([, d]) => !/^\(/.test(d)).forEach(([k, d]) => assert.equal(PHIEN_MA[k], d, "cặp đã ghép đúng nguyên tắc bổ sung")); const T = C.filter(([, d]) => /^\(/.test(d));
    assert.deepEqual(T.map(([, d]) => d), ["(1)", "(2)", "(3)"], "ba chỗ trống theo thứ tự"); assert.ok(C.slice(-T.length).every((c) => T.includes(c)), "mRNA dài thêm ở đầu 3' nên các chỗ trống nằm liền nhau ở đầu 3'"); assert.ok(q.o.includes(T.map(([k]) => k).join(", ")), "một lựa chọn sai chép lại mạch khuôn"); return T.map(([k]) => PHIEN_MA[k]).join(", "); } },
  { id: "own", has: "Trên các mRNA này có nhiều nhất bao nhiêu loại codon khác nhau", right: (q) => {
    const [, a, b] = /chỉ gồm hai loại nucleotide là ([AUGC]) và ([AUGC])\./.exec(q.q), n = Object.keys(MA).filter((c) => [...c].every((k) => k === a || k === b)).length; // đếm trong bảng mã di truyền
    assert.ok(a !== b && n === 8 && q.o.includes(`${Object.keys(MA).length} loại`), "một lựa chọn sai là số codon khi dùng cả bốn loại nucleotide"); coX(q, `2 · 2 · 2 = ${n} loại`); return `${n} loại`; } },
  { id: "own", has: "Chuỗi polypeptide vừa được tổng hợp xong từ đoạn mRNA này", right: (q) => {
    const [, dau, cuoi] = /mở đầu bằng codon ([AUGC]{3}), kết thúc bằng codon ([AUGC]{3})/.exec(q.q), [nu] = so(q, /dài tất cả (\d+) nucleotide/); assert.ok(MA[dau] === "M" && MA[cuoi] === "*" && nu % 3 === 0); coX(q, `${nu} : 3 = ${nu / 3} codon`, `${nu / 3} − 1 = ${nu / 3 - 1} amino acid`); return nu / 3 - 1; } },
  { id: "own", has: "Phân tử tRNA khớp với codon này", right: (q) => {
    const [, c] = /codon 5'–([AUGC]{3})–3'/.exec(q.q), GH = { A: "U", U: "A", G: "C", C: "G" }, d = [...c].map((x) => GH[x]).join(""); assert.ok(MA[c] !== "*" && d !== [...d].reverse().join("") && d !== c, "codon có nghĩa, bộ ba đối mã không đối xứng"); assert.ok(q.o.every((o) => /^3'–[AUGCT]{3}–5'$/.test(o)), "các lựa chọn viết cùng một chiều"); return `3'–${d}–5'`; } },
  { id: "own", has: "Một đoạn mRNA có ba codon liên tiếp", right: (q) => {
    const bang = {}; [...q.q.matchAll(/((?:[AUGC]{3}(?:, )?)+) (?:cùng )?mã hoá ([a-z ]+)(?=;)/g)].forEach((m) => m[1].split(", ").forEach((c) => { bang[c] = m[2]; assert.equal(TEN_AA[MA[c]][0], m[2], "bảng đề cho đúng mã chuẩn: " + c); }));
    const [, ket] = /([AUGC]{3}) là codon kết thúc/.exec(q.q), [, m] = /ba codon liên tiếp ([AUGC–]+)\./.exec(q.q), C = m.split("–"); assert.equal(MA[ket], "*");
    const dich = (cs) => { const r = []; for (const c of cs) { if (c === ket) break; assert.ok(bang[c], c + " có trong bảng đề cho"); r.push(bang[c]); } return r; }, goc = dich(C).join(), [a, b, c, d] = q.o;
    const doi = (s) => { const [, x, y] = /Nếu ([AUGC]{3}) đổi thành ([AUGC]{3})/.exec(s); assert.equal([...x].filter((t, i) => t !== y[i]).length, 1, "đổi đúng một nucleotide"); return dich(C.map((t) => (t === x ? y : t))); }, [, x, y] = /đổi chỗ ([AUGC]{3}) và ([AUGC]{3})/.exec(c);
    assert.ok(/mã hoá chín amino acid/.test(a) && /chỉ amino acid đầu tiên thay đổi/.test(b) && /không đổi/.test(c) && /ngắn đi/.test(d), "thứ tự các ý"); const kb = doi(b), kg = dich(C); return [kg.length === 9, kb.length === kg.length && kb[0] !== kg[0] && kb.slice(1).join() === kg.slice(1).join(), dich(C.map((t) => (t === x ? y : t === y ? x : t))).join() === goc, doi(d).length < C.length]; } },
  { id: "own", has: "So với gene ban đầu, gene đột biến", right: (q) => {
    const [g, m] = docHaiDoan(q.svg); assert.equal(m.length, g.length - 1, "gene đột biến ngắn hơn một cặp"); const vt = [...g].map((_, i) => i).filter((i) => g.slice(0, i) + g.slice(i + 1) === m); assert.equal(vt.length, 1, "chỉ một cách mất một cặp");
    coX(q, `Đoạn ban đầu có ${g.length} cặp`, `chỉ còn ${m.length} cặp`, `cặp thứ ${["nhất", "hai", "ba", "tư", "năm", "sáu", "bảy"][vt[0]]} (${g[vt[0]]} – ${BO_SUNG[g[vt[0]]]})`); coX(q, `đổi thành T – A thì đoạn này vẫn còn đủ ${g.length} cặp`); return `bị mất cặp ${g[vt[0]]} – ${BO_SUNG[g[vt[0]]]}`; } },
  { id: "own", has: "bị đột biến thêm một cặp nucleotide", right: (q) => { const [c] = so(q, /Một gene có ([\d ]+) cặp nucleotide/); coX(q, `${vn(c)} + 1 = ${vn(c + 1)} cặp`, `2 · ${vn(c + 1)} = ${vn(2 * (c + 1))}`); return 2 * (c + 1); } },
  /* ----- Phiên BS9-hk1-khtn-b (câu riêng thêm cho Bài 26–32) ----- */
  { id: "own", has: "Bạn Vy thả vào mỗi cốc một viên nước đá", right: (q) => {
    // vật chìm khi khối lượng riêng lớn hơn của chất lỏng; khối lượng riêng của nước: 1 g/mL
    const [con, da] = so(q, /cồn 96° \(khối lượng riêng khoảng ([\d,]+) g\/mL\).* viên nước đá \(khối lượng riêng khoảng ([\d,]+) g\/mL\)/), [, noi, chim] = /viên đá nổi ở cốc \((\d)\) và chìm ở cốc \((\d)\)/.exec(q.q);
    assert.ok(con < da && da < 1 && noi !== chim, "nước đá chìm trong cồn, nổi trên nước");
    assert.deepEqual(q.o.slice().sort(), [1, 2].flatMap((c) => ["nặng", "nhẹ"].map((k) => `Cốc (${c}), vì nước đá ${k} hơn cồn có cùng thể tích`)).sort(), "bốn lựa chọn: hai cốc, nặng hơn hoặc nhẹ hơn");
    coX(q, `nước đá (${vn(da)} g/mL) lớn hơn của cồn (${vn(con)} g/mL) nhưng nhỏ hơn của nước (1 g/mL)`); return `Cốc (${chim}), vì nước đá nặng hơn cồn có cùng thể tích`; } },
  { id: "own", has: "công thức cấu tạo của hai chất X và Y", right: (q) => {
    const P = docPhanTu(q.svg), co = P.filter((p) => p.OH), [, ct] = /đều là ([A-Z₀-₉]+)\./.exec(q.q); assert.ok(P.length === 2 && P.every((p) => p.ct === ct) && co.length === 1, "cùng công thức phân tử, một chất có nhóm –OH");
    coX(q, `Phân tử ${co[0].nhan[1]} có nhóm –OH`, `cả ${["", "", "", "", "", "", "sáu", "bảy", "tám"][congThuc(ct).H]} nguyên tử hydrogen đều gắn với carbon`); return `Chỉ chất ${co[0].nhan[1]}, vì có nhóm –OH`; } },
  { id: "own", has: "cho ethylene (C₂H₄) cộng nước", right: (q) => {
    const nt = ntDe(q), [H, m] = so(q, /hiệu suất (\d+)%, từ (\d+) tấn ethylene/), M1 = KL("C₂H₄", nt), M2 = KL("C₂H₅OH", nt), lt = molTheoPT(ptCua(q, "C₂H₄", "C₂H₅OH"), "C₂H₄", m / M1, "C₂H₅OH") * M2;
    coX(q, `Cứ ${M1} tấn ethylene tạo ra ${M2} tấn ethylic alcohol`, `${m} · ${M2} : ${M1} = ${vn(lt)} (tấn)`, `${vn(lt)} · ${H} : 100 = ${vn((lt * H) / 100)} (tấn)`); return tron((lt * H) / 100); } },
  { id: "own", has: "Bếp cồn đốt cháy hết", right: (q) => {
    const [Q, V, D, r] = so(q, /Biết 1 g ethylic alcohol cháy hoàn toàn toả ra (\d+) kJ nhiệt\. .* (\d+) mL cồn (\d+)° .* nguyên chất: ([\d,]+) g\/mL/), v = (V * D) / 100, m = v * r;
    coX(q, `${V} mL cồn ${D}° chứa ${v} mL ethylic alcohol nguyên chất`, `${v} · ${vn(r)} = ${vn(m)} (g)`, `${vn(m)} · ${Q} = ${vn(m * Q)} (kJ)`); return tron(m * Q); } },
  { id: "own", has: "Mỗi dự đoán sau về propionic acid", right: (q) => {
    const [, f] = /Propionic acid \((CH₃–CH₂–COOH)\)/.exec(q.q), nhom = f.split("COOH").length - 1, [a, b, c, d] = q.o, [n] = so({ q: d }, /^1 mol propionic acid tác dụng vừa đủ với (\d) mol NaOH\.$/);
    assert.ok(/với kẽm, giải phóng khí hydrogen/.test(a) && /với đá vôi, giải phóng khí carbon dioxide/.test(b) && /với ethylic alcohol, có H₂SO₄ đặc, thu được một ester/.test(c), "thứ tự các ý"); assert.deepEqual(congThuc("C₂H₅COOH"), congThuc(f.replace(/–/g, "")));
    ["2C₂H₅COOH + Zn → (C₂H₅COO)₂Zn + H₂", "2C₂H₅COOH + CaCO₃ → (C₂H₅COO)₂Ca + CO₂ + H₂O", "C₂H₅COOH + C₂H₅OH ⇌ C₂H₅COOC₂H₅ + H₂O"].forEach((pt) => { assert.ok(canBang(pt)); coX(q, pt); }); return [true, true, true, n === nhom]; } },
  { id: "own", has: "Sau phản ứng tách được", right: (q) => {
    const nt = ntDe(q), [m, me] = so(q, /Đun nóng (\d+) g acetic acid .* tách được ([\d,]+) g ethyl acetate/), pt = "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O", M1 = KL("CH₃COOH", nt), M2 = KL("CH₃COOC₂H₅", nt); assert.ok(canBang(pt) && /ethylic alcohol lấy dư/.test(q.q));
    const n = m / M1, lt = molTheoPT(pt, "CH₃COOH", n, "CH₃COOC₂H₅") * M2, H = tron((me / lt) * 100); coX(q, `${m} : ${M1} = ${vn(n)} (mol)`, `${vn(n)} · ${M2} = ${vn(lt)} (g)`, `${vn(me)} : ${vn(lt)} · 100% = ${vn(H)}%`); assert.ok(H < 100); return H; } },
  { id: "own", has: "vì khí carbon dioxide đã bay đi", right: (q) => {
    const nt = ntDe(q), [m, d] = so(q, /rót vào đó (\d+) g giấm\. .* giảm ([\d,]+) g so với lúc vừa rót xong/), M1 = KL("CO₂", nt), M2 = KL("CH₃COOH", nt), n = d / M1, na = molTheoPT(ptCua(q, "CO₂", "CH₃COOH"), "CO₂", n, "CH₃COOH"), ma = tron(na * M2, 6), C = tron((ma / m) * 100);
    coX(q, `${vn(d)} : ${M1} = ${vn(n)} (mol)`, `${na / n} · ${vn(n)} = ${vn(na)} (mol)`, `${vn(na)} · ${M2} = ${vn(ma)} (g)`, `${vn(ma)} : ${m} · 100% = ${vn(C)}%`); assert.ok(C >= 2 && C <= 5, "giấm ăn có nồng độ acetic acid từ 2% đến 5%"); return C; } },
  { id: "own", has: "Công thức nào sau đây viết được dưới dạng đó", right: (q) => {
    const dung = q.o.filter((o) => { const c = congThuc(o.split(" ")[0]); return c.O && c.H === 2 * c.O; }); assert.equal(dung.length, 1, "đúng một công thức viết được thành Cₙ(H₂O)ₘ");
    q.o.filter((o) => o !== dung[0]).forEach((o) => { const c = congThuc(o.split(" ")[0]); assert.ok(c.O && c.H > 2 * c.O, "ba công thức còn lại có H nhiều hơn hai lần O"); }); const c = congThuc(dung[0].split(" ")[0]); coX(q, `C${chiSo(c.C)}(H₂O)${chiSo(c.O)}`); return dung[0]; } },
  { id: "own", has: "đưa vào cơ thể bao nhiêu gam đường", right: (q) => {
    // chất nào trên nhãn là đường: saccharose, glucose, fructose; citric acid, muối ăn thì không
    const [V, v] = so(q, /nước ngọt (\d+) mL ghi: trong (\d+) mL có/), chat = [...q.q.matchAll(/([\d,]+) g (saccharose|glucose|fructose|citric acid|muối ăn)/g)].map((m) => [m[2], val(m[1])]), duong = chat.filter(([t]) => /ose$/.test(t)).map(([, m]) => m);
    assert.ok(chat.length === 4 && duong.length === 2, "bốn chất trên nhãn, hai chất là đường"); const d = tron(sum(duong)), m = tron((V / v) * d); coX(q, `${duong.map(vn).join(" + ")} = ${vn(d)} (g)`, `${V / v} · ${vn(d)} = ${vn(m)} (g)`, `khoảng ${vn(m / 4)} thìa cà phê`); return m; } },
  { id: "own", has: "Liên kết peptide là liên kết nào", right: (q) => {
    const L = docMachChinh(q.svg), pep = L.filter((l) => l.trai === "CO" && l.phai === "NH"); assert.ok(pep.length === 1 && L[0].trai === "H₂N" && L[L.length - 1].phai === "COOH", "hai amino acid, một liên kết peptide");
    assert.ok(q.q.includes(`từ ${L[0].so} đến ${L[L.length - 1].so}`) && q.o.every((o) => L.some((l) => "Liên kết " + l.so === o)), "lựa chọn là các liên kết trong hình"); return "Liên kết " + pep[0].so; } },
  { id: "own", has: "Mỗi ý sau về protein đúng hay sai", right: (q) => {
    const M = KL("C₆H₁₂O₆"); coX(q, `phân tử glucose chỉ nặng ${M} amu`); assert.ok(/còn có nitrogen/.test(q.o[0]) && /nhẹ hơn phân tử glucose/.test(q.o[1]) && /không cần tiêu hoá/.test(q.o[2]) && /cấu tạo nên tế bào/.test(q.o[3]), "thứ tự các ý");
    // hai amino acid nhỏ nhất nối nhau (glycine: C₂H₅NO₂) đã có nitrogen; protein nhỏ (khoảng 10 000 amu) vẫn nặng hơn glucose nhiều lần
    return [!!congThuc("C₂H₅NO₂").N, 10000 < M, false, true]; } },
  { id: "own", has: "Phân tử này có bao nhiêu mắt xích", right: (q) => {
    // mỗi phân tử monomer nối vào mạch thành một mắt xích, không mất nguyên tử nào
    const nt = ntDe(q), [, mo] = /nhiều phân tử ethylene \((C₂H₄)\) nối với nhau/.exec(q.q), c = congThuc(mo), [m] = so(q, /có khối lượng ([\d ]+) amu/), M = c.C * nt.C + c.H * nt.H; assert.deepEqual(congThuc(/mắt xích –(\S+)–,/.exec(q.x)[1].replace(/–/g, "")), c);
    coX(q, `${c.C} · ${nt.C} + ${c.H} · ${nt.H} = ${M} (amu)`, `${vn(m)} : ${M} = ${vn(m / M)}`); assert.ok(Number.isInteger(m / M)); return m / M; } },
  { id: "own", has: "Hình bên vẽ ba kiểu mạch polymer", right: (q) => docKieuMach(q.svg).join("; ") },
  { id: "own", has: "Mắt xích của polystyrene là", right: (q) => {
    // phần ngắn nhất lặp lại trong đoạn mạch
    const [, doan] = /của polymer này là\n–(\S+)–\nMắt xích/.exec(q.q), v = doan.split("–"), k = v.findIndex((_, i) => i > 0 && v.length % i === 0 && v.every((x, j) => x === v[j % i])); assert.ok(k > 0 && v.length / k === 2, "đoạn mạch gồm hai mắt xích"); coX(q, "lặp lại hai lần"); return "–" + v.slice(0, k).join("–") + "–"; } }
];

let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, S[c.id], at + ": câu nằm ở đề " + q.src);
  try {
    const want = c.right(q), got = q.type === "num" ? q.ans : q.type === "tf4" ? q.a : q.o[0];
    if (q.type === "num") assert.ok(close(got, want, 1e-9), "đáp án " + got + ", tính được " + want);
    else assert.strictEqual(JSON.stringify(got), JSON.stringify(want), "đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
    if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
  } catch (e) { e.message = at + ": " + e.message; throw e; }
  daKiem.add(q); n++;
});
// câu trả lời bằng số và câu có hình nào cũng phải được tính lại, đọc lại ở trên
kho.filter((q) => q.svg || q.type === "num").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));

/* ---------- chữ ---------- */
const PHAN_MON = { "Vật lí": [2, 10], "Hoá học": [22, 32], "Sinh học": [36, 41] };
// 24 chủ đề theo thứ tự bài của sách (Bài 8 và Bài 9 chung chủ đề Thấu kính, Bài 29 và Bài 30 chung chủ đề Carbohydrate)
const CHU_DE = [["Động năng. Thế năng", 2], ["Cơ năng", 3], ["Công và công suất", 4], ["Khúc xạ ánh sáng", 5], ["Phản xạ toàn phần", 6], ["Lăng kính", 7],
  ["Thấu kính", 8], ["Kính lúp. Bài tập thấu kính", 10], ["Giới thiệu về hợp chất hữu cơ", 22], ["Alkane", 23], ["Alkene", 24], ["Nguồn nhiên liệu", 25],
  ["Ethylic alcohol", 26], ["Acetic acid", 27], ["Lipid", 28], ["Carbohydrate", 29], ["Protein", 31], ["Polymer", 32], ["Khái quát về di truyền học", 36],
  ["Các quy luật di truyền của Mendel", 37], ["Nucleic acid và gene", 38], ["Tái bản DNA và phiên mã tạo RNA", 39], ["Dịch mã và mối quan hệ từ gene đến tính trạng", 40], ["Đột biến gene", 41]];
const monCua = (t) => { const b = CHU_DE.find((c) => c[0] === t)[1]; return Object.keys(PHAN_MON).find((k) => b >= PHAN_MON[k][0] && b <= PHAN_MON[k][1]); };
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (C₂H₅OH, F₁), không viết C2H5OH, F1
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?)+\d/.test(s.replace(/\d+(?:,\d+)? (?:mL|mol|g|L)\b/g, "")), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên chất như sách (ethylic alcohol, acetic acid, saccharose, nước bromine…), không dùng tên kiểu cũ hay tên khác
    assert.ok(!/(?<![\p{L}])(?:etilen|metan|etan|axit|axetic|glucozơ|saccarozơ|xenlulozơ|fructozơ|polime|monome|brom|hiđro|hidro|cacbon|oxi|nitơ|clo|benzen|este|natri hiđroxit|ethanol|sucrose|ethene|propene|anticodon)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, thuỷ, toả, huỷ, tuỳ, hoà)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
  });
});
// mọi phương trình hoá học trong câu Hoá học phải cân bằng; mũi tên trong câu Hoá học chỉ dùng trong phương trình
let soPT = 0;
kho.filter((q) => monCua(q.topic) === "Hoá học").forEach((q) => chu(q).forEach((s) => {
  (s.match(PT) || []).forEach((pt) => { assert.ok(canBang(pt), "phương trình chưa cân bằng: " + pt); soPT++; });
  assert.ok(!/→|⇌/.test(s.replace(PT, "")), "mũi tên ngoài phương trình: " + s);
}));
assert.ok(soPT > 0, "có phương trình hoá học");
// bộ đọc phương trình bắt được phương trình chưa cân bằng
assert.ok(canBang("C₃H₈ + 5O₂ → 3CO₂ + 4H₂O") && canBang("(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃") && !canBang("C₂H₅OH + 2O₂ → 2CO₂ + 3H₂O") && !canBang("CH₃COOH + Mg → (CH₃COO)₂Mg + H₂"));
assert.equal(KL("(CH₃COO)₂Mg"), 142); assert.equal(KL("C₁₂H₂₂O₁₁"), 342);

/* ---------- mức độ, ma trận, phân môn ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), pool.n, "tổng ma trận bằng n");
assert.deepEqual(Object.keys(M), CHU_DE.map((c) => c[0]), "chủ đề theo thứ tự bài của sách");
[S.de1, S.de2, S.own].forEach((id) => assert.deepEqual([...new Set(cauCua(id).map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, đúng thứ tự"));
// hai đề cố định và 25 câu riêng cũ đều chia đúng ma trận, nên ô nào cũng có từ gấp ba số câu ô đó rút; câu nào cũng ở ô có rút câu
[S.de1, S.de2, S.own].forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => cauCua(id).filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t)));
kho.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `${q.src}: ô (${q.topic}, mức ${q.lv}) không rút câu nào: ${q.q.slice(0, 50)}`));
// câu riêng thêm sau 25 câu riêng cũ để mỗi chủ đề có từ 10 câu chấm tự động cho đề “Ôn chủ đề” (chủ đề|mức → số câu): Phiên BS9-hk1-khtn-a
// (phần đầu của câu thêm), Phiên BS9-hk1-khtn-b (phần sau)
const THEM_A = {
  "Phản xạ toàn phần|1": 7, "Lăng kính|1": 7, "Thấu kính|1": 7, "Kính lúp. Bài tập thấu kính|3": 7, "Tái bản DNA và phiên mã tạo RNA|3": 7,
  "Dịch mã và mối quan hệ từ gene đến tính trạng|2": 7, "Đột biến gene|1": 7
}, THEM_B = { "Ethylic alcohol|3": 7, "Acetic acid|3": 7, "Lipid|1": 7, "Carbohydrate|2": 7, "Protein|1": 7, "Polymer|2": 7 }, THEM = Object.assign({}, THEM_A, THEM_B);
const moiA = moi.slice(0, sum(Object.values(THEM_A))), moiB = moi.slice(moiA.length);
[[moiA, THEM_A], [moiB, THEM_B]].forEach(([ds, them]) => { const dem = {}; ds.forEach((q) => { const k = q.topic + "|" + q.lv; dem[k] = (dem[k] || 0) + 1; }); assert.deepEqual(dem, them, "câu riêng mới đúng chủ đề, mức ghi ở THEM"); });
// chủ đề nào của ma trận cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 9 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần)
CHU_DE.forEach(([t]) => {
  const keys = new Set(BANKS.filter((b) => b.file === "9-khtn.js").flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q)));
  assert.ok(keys.size >= 10, `chủ đề “${t}” có ${keys.size} câu chấm tự động, cần từ 10 câu`);
});
// số câu mỗi phân môn đúng như lời dặn của đề
const theoMon = Object.keys(PHAN_MON).map((m) => [m, sum(Object.entries(M).filter(([t]) => monCua(t) === m).map(([, v]) => sum(v)))]);
[S.de1, S.de2, S.own].forEach((id) => {
  assert.ok(bank(id).note.includes("Mỗi đề " + theoMon.map(([m, k]) => k + " câu " + m).join(", ")), id + ": lời dặn ghi số câu mỗi phân môn");
  theoMon.forEach(([m]) => assert.ok(bank(id).note.includes(`${m} Bài ${PHAN_MON[m][0]}–${PHAN_MON[m][1]}`), id + ": lời dặn ghi phạm vi " + m));
});
/* ---------- dạng câu ---------- */
assert.ok(kho.every((q) => ["mc", "tf4", "num", "fill"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991, không có tự luận");
[S.de1, S.de2].forEach((id) => {
  const qs = bank(id).questions;
  assert.ok(qs.filter((q) => q.type === "tf4").length >= 3, id + ": cần câu đúng/sai 4 ý");
  assert.ok(qs.filter((q) => q.type === "num").length >= 3, id + ": cần câu trả lời bằng số");
});
const tf4 = kho.filter((q) => q.type === "tf4"), kieuCua = (q) => q.a.map((a) => (a ? "Đ" : "S")).join("");
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => assert.ok(q.o.length === 4 && /Đ/.test(kieuCua(q)) && /S/.test(kieuCua(q)), "câu đúng/sai 4 ý có cả ý đúng và ý sai"));
// kho cũ đã dùng 12 trong 14 kiểu Đ/S: câu cũ không lặp kiểu; câu mỗi phiên BS9-hk1-khtn-a, -b thêm khác kiểu nhau và khác câu cùng chủ đề
[tf4.filter((q) => !laMoi.has(q)), tf4.filter((q) => moiA.includes(q)), tf4.filter((q) => moiB.includes(q)), ...CHU_DE.map(([t]) => tf4.filter((q) => q.topic === t))].forEach((ds) => assert.equal(new Set(ds.map(kieuCua)).size, ds.length, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + ds.map((q) => kieuCua(q) + " " + q.topic).join(", ")));
// chủ đề thêm từ 4 câu có ít nhất hai dạng câu trong các câu thêm
Object.keys(THEM).forEach((k) => { const ds = moi.filter((q) => q.topic + "|" + q.lv === k); assert.ok(ds.length < 4 || new Set(ds.map((q) => q.type)).size >= 2, "chủ đề " + k + ": các câu thêm cần ít nhất hai dạng câu"); });
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án (ý của câu đúng/sai giữ thứ tự a, b, c, d)
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
// câu số dùng máy tính cầm tay dặn làm tròn đến chữ số thập phân thứ hai (phần Đáp án của app ghi hai chữ số)
kho.filter((q) => q.type === "num" && !Number.isInteger(q.ans * 10)).forEach((q) => assert.ok(/làm tròn kết quả đến chữ số thập phân thứ hai/i.test(q.q), "dặn làm tròn: " + q.q.slice(0, 50)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau
kho.filter((q) => q.type === "mc").forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
});

/* ---------- rút thử ---------- */
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, pool.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  return d;
};
const seen = new Set();
for (let k = 0; k < 400; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
pool.pool.from.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 30; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/9-khtn.js (Rút ra N8) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "9-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc (khác ô (chủ đề, mức), hoặc cùng một ô rút từ 2 câu; câu hai phiên BS9-hk1-khtn thêm:
   mọi cặp cùng chủ đề, vì đề “Ôn chủ đề” rút chung mười câu của chủ đề) ----------
   Đáp án là số (từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”): không được có.
   Đáp án bằng chữ (lựa chọn đúng) tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án, Rút ra N19); chuỗi
   có trong đề bài, lựa chọn, lời giải của câu kia thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const ten = new Map();
[S.de1, S.de2, S.own].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, (id === S.own ? "own" : id.slice(-3)) + "#" + (i + 1))));
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const cungLuc = (p, q) => p !== q && (p.topic !== q.topic || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2 || laMoi.has(p) || laMoi.has(q));
const tu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tu(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const doLo = (qs, tenCau = (q) => ten.get(q)) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const soDa = q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans)) ? [q.ans] : [], C = q.type === "mc" ? [...new Set(cum(q.o[0]))] : [];
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + chu(p).map((s) => tu(s).join(" ")).join(" | ") + " ";
      soDa.filter((x) => chu(p).flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const { lo, chuLo } = doLo(kho);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N9-ck1-khtn): chữ chung, câu kia không nói tới điều câu này hỏi. “suất lớn hơn”: “chiết suất lớn hơn” của câu phản xạ
// toàn phần (câu này so công suất hai máy bơm); “cách thấu kính”: câu lưới ô vuông hỏi ảnh cách thấu kính bao xa (câu này hỏi vị trí vật,
// ảnh khi đo tiêu cự bằng phương pháp Silbermann); “a c g”, “c a g”: ba chữ cái liền nhau trong trình tự của câu khác (câu kia không viết
// mạch bổ sung hay mRNA của trình tự câu này); “tia 1”: tên tia trong hình lăng kính; “tan trong nước”: nói về ethane, ethylene (câu này
// hỏi về chất béo); “khi đun nóng”: phản ứng tráng bạc; “không có enzyme”: cơ thể người không tiêu hoá được cellulose (câu này hỏi màu hoa
// khi gene hỏng).
// Đã xem (Phiên BS9-hk1-khtn-a), câu kia ở bên trái mũi tên: “phản xạ ánh sáng”, “ánh sáng màu” → câu quả cà chua: gương phẳng, góc phản xạ, tấm kính lam, bảy đèn màu, gương chiếu hậu (không câu nào
// nói vật trông có màu gì là vì phản xạ màu đó); “cách thấu kính”, “vật và ảnh”, “ảnh cách thấu” → câu Silbermann: khoảng cách đo trong bài
// tập, không câu nào nói khoảng 2f; “a c g”, “c a t”, “c a u”: ba chữ cái liền nhau trong trình tự hoặc lựa chọn sai của câu khác; “một cặp
// nucleotide” → câu dạng đột biến: chữ có ở cả bốn lựa chọn; “tia khúc xạ” → câu tăng dần góc tới: câu kia không nói tia sáng
// hay mờ; “chỉ có một” → câu laser: RNA thường chỉ có một mạch; “tạo ra các” → câu cây ngô, con gà: đột biến tạo ra các allele mới; “trên màn chắn” →
// câu ảnh ảo: ảnh thật của ngọn nến.
// Đã xem (Phiên BS9-hk1-khtn-b): “tinh bột” → câu lát khoai tây gặp iodine: câu kia nói tinh bột bị ướt, bị thuỷ phân, không tan trong nước nguội,
// có trong cơm, bún, hạt gạo, không câu nào nói màu khi gặp iodine; “phản ứng với” → câu mâm đồng: ethane không phản ứng với nước bromine;
// “8 g” → câu trung hoà giấm: khối lượng riêng 0,8 g/mL.
// Đã xem (Phiên RS9-3): “ánh sáng đỏ”, “ánh sáng màu” → câu quả cà chua: tấm kính lam hấp thụ ánh sáng đỏ, ánh sáng màu nào cũng phản xạ toàn
// phần được; “cặp g c”, “cặp a t” → câu nhận ra đột biến gene: đếm số cặp nucleotide của một đoạn gene bình thường;
// “g t c”, “t c a”: trình tự của câu khác; “tinh bột” → câu lát khoai tây: amylase giúp tiêu hoá tinh bột.
const DA_XEM = [
  "de1#6 → own#4: suất lớn hơn", "own#30 → own#7: phản xạ ánh", "own#30 → own#7: xạ ánh sáng",
  "own#31 → own#7: phản xạ ánh", "own#31 → own#7: xạ ánh sáng", "own#36 → own#7: ánh sáng đỏ", "own#38 → own#7: ánh sáng màu", "own#44 → own#7: phản xạ ánh",
  "own#44 → own#7: xạ ánh sáng", "de2#6 → own#7: ánh sáng màu", "own#49 → own#8: cách thấu kính", "own#50 → own#8: vật và ảnh", "own#50 → own#8: cách thấu kính", "own#52 → own#8: ảnh cách thấu",
  "own#52 → own#8: cách thấu kính", "own#53 → own#8: cách thấu kính", "de1#9 → own#8: cách thấu kính", "own#23 → own#22: a c g", "own#59 → own#22: a c g",
  "own#60 → own#22: c a t", "de1#23 → own#22: a c g", "de1#23 → own#22: g t c", "de1#23 → own#22: t c a", "own#68 → own#25: một cặp nucleotide", "own#70 → own#25: một cặp nucleotide", "own#71 → own#25: một cặp nucleotide",
  "own#27 → own#26: tia khúc xạ", "de1#5 → own#26: tia khúc xạ", "de2#6 → own#26: tia khúc xạ",
  "de2#22 → own#34: chỉ có một", "own#22 → own#60: c a u", "de2#25 → own#63: tạo ra các", "de1#12 → own#83: phản ứng với", "de2#7 → de1#5: tia 1",
  "own#49 → de1#8: trên màn chắn", "own#89 → de1#17: tinh bột", "own#96 → de1#17: tinh bột", "own#98 → de1#17: tinh bột", "own#99 → de1#17: tinh bột",
  "own#102 → de1#17: tinh bột", "own#104 → de1#17: tinh bột", "own#105 → de1#17: tinh bột", "own#106 → de1#17: tinh bột", "own#108 → de1#17: tinh bột", "own#22 → de1#23: c a g",
  "own#23 → de1#25: cặp g c", "own#23 → de1#25: cặp a t", "own#55 → de1#25: cặp g c", "own#55 → de1#25: cặp a t",
  "own#80 → de2#15: 8 g", "de2#12 → de2#16: tan trong nước", "own#17 → de2#18: khi đun nóng", "de2#17 → de2#24: không có enzyme"
];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 18 000”, “là 1,6”, cụm của đáp án bằng chữ
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Trường hợp nào sau đây là đột biến gene");
  const thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Động năng của xe và người"), gia(khac, "Ví dụ Wđ = 18 000 J.")]), ["18000"]);
  assert.deepEqual(thuLo([tim("Chiết suất của loại nhựa này"), gia(khac, "Chiết suất là 1,6.")]), ["1.6"]);
  assert.deepEqual(thuLo([tim("Khi khoan vào một mỏ dầu"), gia(khac, "Lớp trên cùng là khí mỏ dầu.")]), ["khí mỏ dầu"]);
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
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
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
// cụm từ chung của môn (tên bài, cách nói chuẩn của đề bài tập, lời dặn làm tròn) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít
// nhất 5 từ có chữ (bỏ qua chuỗi toàn kí hiệu nucleotide, số)
const TU_CHUNG = ["làm tròn kết quả đến chữ số thập phân thứ hai", "đặt vuông góc với trục chính của"].map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
if (SACH.length) {
  assert.ok(SACH.some((f) => /khoa-hoc-tu-nhien-9/.test(f)), "OnUp-Book có Khoa học tự nhiên 9");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · trang in \d+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu của kho khác ---------- */
{
  const khac = BANKS.filter((b) => !b.pool && !/^khtn9-ck1-/.test(b.id)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + soPT + " phương trình hoá học cân bằng); kho " + kho.length + " câu (" + mine.length + " câu riêng), ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + theoMon.map(([m, k]) => m + " " + k).join(", ") + ".");
console.log("MATH OK");
