// Kiểm tra ngân hàng Ngữ văn 10 cuối năm của Phiên N10-ck2-van (data/banks/10-van.js, van10-ck2-*), theo mẫu tests/van10-gk2.js,
// tests/van12-ck2.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho
// lớp 10 (đoạn “Chung của các phiên lớp 10” của docs/KE-HOACH-NOI-DUNG.md).
// Đọc lại bằng code:
// – thơ chữ Hán («Thôn xá thu châm», «Giang hành»): phiên âm đối chiếu từng chữ với nguyên văn chữ Hán ghi ở HAN (âm Hán Việt ở AM), thể thơ tính
//   từ số câu, số chữ, thanh của chữ cuối mỗi câu, dịch nghĩa mỗi cặp câu một câu và có ý của cặp câu ấy (Y); thơ Nôm «Cây đa già»: số tiếng từng câu;
// – đoạn truyện: ngôi kể tính từ đại từ của người kể trong lời kể (NGOI), lời nhân vật tách theo dấu gạch đầu dòng;
// – hình của chủ đề «Sử dụng phương tiện phi ngôn ngữ» và hình của đoạn đọc: biểu đồ tròn (góc từng phần khớp số %, số % nằm trong phần, chú giải),
//   biểu đồ cột (trục số, chiều cao cột khớp số ở đỉnh cột), biểu tượng cấm (vòng tròn đỏ, gạch chéo qua tâm; vật bên trong nhận ra theo hình), sơ đồ
//   Venn (chữ nằm ở phần riêng hay phần chung của hai hình tròn), sơ đồ cây (nút cha của mỗi nút theo nét nối), biểu đồ thời gian (các mốc cách nhau
//   đúng theo số năm), bảng (chữ của từng ô theo nét kẻ), sơ đồ ô và mũi tên (ô đi trước, ô đi sau theo chiều mũi tên; số thứ tự trong vòng tròn);
//   số liệu đọc được phải bằng bảng HINH ghi trong script, rồi đáp án tính từ bảng đó.
// Rồi CHECKS tính lại đáp án từng câu chấm tự động (mỗi câu khớp đúng một mục theo chữ của đề bài; câu đúng/sai 4 ý tính từng ý). Kiểm tra ma trận
// (ôn Bài 6, 7 mỗi bài [1, 1, 1] đúng chữ chủ đề của kho giữa kì II; trọng tâm Bài 8, 9 mỗi bài [2, 2, 2]; mỗi đề cố định và phần câu riêng một đoạn 3 câu
// mức 1-2-3 mỗi bài ôn, hai đoạn mỗi bài trọng tâm; ba chủ đề tiếng Việt ôn đúng chữ của kho giữa kì II, chủ đề «Sử dụng phương tiện phi ngôn ngữ» từ
// 10 câu chấm tự động, câu nào cũng có hình; chủ đề nào cũng từ 10 câu chấm tự động trong các kho Ngữ văn 10; Viết chỉ có tự luận, đủ bốn kiểu bài
// của Bài 6–9), ngữ liệu (không dùng văn bản đọc của sách, kể cả Thực hành đọc, Ôn tập học kì II; không đơn vị hành chính cũ), note, lịch thi, dạng câu
// (ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S), lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và
// cộng lại không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng, rút thử (đúng ma
// trận, trọn đoạn; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề” (rút chung câu cùng chủ đề của kho giữa kì II), dò lộ
// đáp án giữa mọi cặp câu của kho, lời dặn và giữa câu cùng chủ đề của kho này với kho giữa kì II, so với kho Ngữ văn 9, 12 và kho giữa kì II (đề bài
// không gần trùng, đoạn đọc không dùng lại câu văn), có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng;
// DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van10-ck2.js → in VAN10 CK2 OK.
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
const S = { de1: "van10-ck2-de1", de2: "van10-ck2-de2", pool: "van10-ck2-ngau-nhien" };
const GK2 = { de1: "van10-gk2-de1", de2: "van10-gk2-de2", pool: "van10-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "10-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van10-ck2-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, ...s) => { s.forEach((x) => assert.ok(doan(id).includes(x), `đoạn ${id} phải có «${x}»`)); return true; };
const khongCo = (id, ...s) => { s.forEach((x) => assert.ok(!doan(id).includes(x), `đoạn ${id} không được có «${x}»`)); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o)); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}`); return ok[0]; };
const tf = (q, rules) => q.o.map((o) => { const r = rules.find(([re]) => re.test(o)); assert.ok(r, "ý chưa có cách tính: " + o); return r[1](); });
const boNgoac = (o) => o.replace(/^«|»$/g, "");
// phần của đoạn thơ: “Phiên âm:”, “Dịch nghĩa:”; thơ Nôm: các dòng trước “Chú thích”
const phan = (id, ten2) => { const t = doan(id), i = t.indexOf(ten2 + ":\n"); assert.ok(i >= 0, `đoạn ${id} có phần ${ten2}`); const r = t.slice(i + ten2.length + 2); const j = r.search(/\n(Phiên âm|Dịch nghĩa|Chú thích[^:]*):/); return (j < 0 ? r : r.slice(0, j)).split("\n").filter((l) => l.trim()); };
const thoNom = (id) => doan(id).split("\n").filter((l) => l.trim() && !/^Chú thích/.test(l));
const chuThich = (id) => (doan(id).split("\n").find((l) => /^Chú thích/.test(l)) || "");

/* ---------- thơ chữ Hán: phiên âm đối chiếu nguyên văn (thivien.net, «Ức Trai thi tập», đối chiếu từng chữ) ---------- */
const HAN = {
  "thon-xa": ["滿江何處響東丁", "夜月偏驚久客情", "一種蕭關征婦怨", "總將離恨入秋聲"],
  "giang-hanh": ["西津初艤棹", "風景便江湖", "雨過山容瘦", "天長鴈影孤", "滄浪何處是", "漁釣好為徒", "回首東華地", "塵埃覺已無"],
};
// âm Hán Việt (viết như sách Kết nối tri thức: li)
const AM = {
  滿: "mãn", 江: "giang", 何: "hà", 處: "xứ", 響: "hưởng", 東: "đông", 丁: "đinh", 夜: "dạ", 月: "nguyệt", 偏: "thiên", 驚: "kinh", 久: "cửu", 客: "khách",
  情: "tình", 一: "nhất", 種: "chủng", 蕭: "tiêu", 關: "quan", 征: "chinh", 婦: "phụ", 怨: "oán", 總: "tổng", 將: "tương", 離: "li", 恨: "hận", 入: "nhập",
  秋: "thu", 聲: "thanh", 西: "tây", 津: "tân", 初: "sơ", 艤: "nghĩ", 棹: "trạo", 風: "phong", 景: "cảnh", 便: "tiện", 湖: "hồ", 雨: "vũ", 過: "quá",
  山: "sơn", 容: "dung", 瘦: "sấu", 天: "thiên", 長: "trường", 鴈: "nhạn", 影: "ảnh", 孤: "cô", 滄: "thương", 浪: "lang", 是: "thị", 漁: "ngư", 釣: "điếu",
  好: "hảo", 為: "vi", 徒: "đồ", 回: "hồi", 首: "thủ", 華: "hoa", 地: "địa", 塵: "trần", 埃: "ai", 覺: "giác", 已: "dĩ", 無: "vô",
};
// ý của từng cặp câu phải có trong câu dịch nghĩa tương ứng (dịch nghĩa viết mỗi cặp câu một câu)
const Y = {
  "thon-xa": [["tiếng chày nện vải", "khắp mặt sông", "trăng đêm", "khách", "xa nhà lâu ngày"], ["oán than", "Tiêu quan", "chia lìa", "mùa thu"]],
  "giang-hanh": [["ghé thuyền", "bến phía tây", "sông hồ"], ["Mưa", "dáng núi như gầy đi", "bóng nhạn lẻ loi"], ["Thương Lang", "người câu cá"], ["Đông Hoa", "bụi trần"]],
};
const theTho = (lines) => { const n = lines.map((l) => tieng(l).length); return lines.length === 8 && n.every((x) => x === 5) ? "Ngũ ngôn bát cú Đường luật" : lines.length === 8 && n.every((x) => x === 7) ? "Thất ngôn bát cú Đường luật" : lines.length === 4 && n.every((x) => x === 7) ? "Thất ngôn tứ tuyệt" : lines.length === 4 && n.every((x) => x === 5) ? "Ngũ ngôn tứ tuyệt" : null; };
Object.entries(HAN).forEach(([id, han]) => {
  const pa = phan(id, "Phiên âm");
  assert.equal(pa.length, han.length, id + ": phiên âm đủ số câu của nguyên văn");
  pa.forEach((l, i) => {
    const am = [...han[i]].map((c) => { assert.ok(AM[c], "thiếu âm Hán Việt của chữ " + c); return AM[c]; });
    assert.deepEqual(tieng(l.toLowerCase()), am, `${id}, câu ${i + 1}: phiên âm khớp nguyên văn ${han[i]}`);
  });
  assert.ok(theTho(pa), id + ": bài thơ Đường luật");
  [1, 3].concat(pa.length === 8 ? [5, 7] : [0]).forEach((k) => assert.equal(thanh(tieng(pa[k]).pop()), "B", `${id}, câu ${k + 1}: vần bằng`));
  const dn = phan(id, "Dịch nghĩa").join(" ").split(/(?<=[.?!])\s+/).filter(Boolean);
  assert.equal(dn.length, han.length / 2, id + ": dịch nghĩa mỗi cặp câu một câu");
  Y[id].forEach((ys, k) => ys.forEach((y) => assert.ok(dn[k].includes(y), `${id}: câu dịch nghĩa ${k + 1} phải có «${y}»`)));
  assert.ok(/dịch nghĩa/.test(PSG[id].title) && /người soạn/.test(PSG[id].title) && /Nguyễn Trãi/.test(PSG[id].title) && /chữ Hán/.test(PSG[id].title) && /Ức Trai thi tập/.test(PSG[id].title), id + ": tên đoạn ghi tác giả, thơ chữ Hán, dịch nghĩa của người soạn");
  assert.ok(/^Chú thích \(người soạn\):/.test(chuThich(id)), id + ": chú thích của người soạn");
});
// thơ Nôm: số tiếng từng câu
const NOM = { "cay-da-gia": [7, 7, 7, 7] };
Object.entries(NOM).forEach(([id, n]) => {
  assert.deepEqual(thoNom(id).map((l) => tieng(l).length), n, id + ": số tiếng từng câu");
  assert.ok(/thơ Nôm/.test(PSG[id].title) && /Quốc âm thi tập/.test(PSG[id].title) && /Nguyễn Trãi/.test(PSG[id].title), id + ": tên đoạn ghi thơ Nôm, «Quốc âm thi tập»");
  assert.ok(/^Chú thích \(người soạn\):/.test(chuThich(id)), id + ": chú thích của người soạn");
});

/* ---------- đoạn truyện: ngôi kể theo đại từ của người kể ---------- */
const dongTruyen = (id) => doan(id).split("\n").filter((l) => l.trim());
const loiNhanVat = (id) => dongTruyen(id).filter((l) => /^–/.test(l.trim()));
const loiKe = (id) => dongTruyen(id).filter((l) => !/^–/.test(l.trim())).join(" ").replace(/«[^»]*»/g, " ");
const ngoiCua = (id) => (/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(loiKe(id)) ? 1 : 3);
const NGOI = { "chao-khe": 1, "den-bao": 3, "nguoi-dua-thu": 1 };
Object.entries(NGOI).forEach(([id, n]) => assert.equal(ngoiCua(id), n, id + ": ngôi kể"));

/* ---------- đọc hình SVG ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const N = (a, k) => +a[k];
const gan = (x, y, e = 0.051) => Math.abs(x - y) < e;
const val = (s) => { const m = /^\d+(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(",", "."); };
const gocDo = (cx, cy, x, y) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
const vong = (a) => ((a % 360) + 360) % 360;
// chú giải: ô vuông 16 × 16 tô màu, chữ ngay bên phải (cách 24, chân chữ thấp hơn đỉnh ô 13)
const chuGiai = (svg) => tags(svg, "rect").filter((r) => N(r, "width") === 16 && N(r, "height") === 16).map((r) => {
  const t = texts(svg).filter((x) => gan(+x.x, N(r, "x") + 24) && gan(+x.y, N(r, "y") + 13));
  assert.equal(t.length, 1, "ô chú giải có đúng một chữ bên phải"); return { fill: r.fill, ten: t[0].t };
});
// biểu đồ tròn: [{ ten, v }] theo chiều kim đồng hồ từ đỉnh
const docTron = (svg) => {
  const cg = chuGiai(svg), tx = texts(svg);
  assert.equal(new Set(cg.map((c) => c.fill)).size, cg.length, "mỗi ô chú giải một màu");
  const phan2 = tags(svg, "path").map((pp) => {
    const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(pp.d);
    assert.ok(m, "phần của biểu đồ tròn là một hình quạt: " + pp.d);
    const [cx, cy, x0, y0, r, r2, lon, x1, y1] = m.slice(1).map(Number);
    assert.ok(r === r2 && gan(Math.hypot(x0 - cx, y0 - cy), r, 0.15) && gan(Math.hypot(x1 - cx, y1 - cy), r, 0.15), "hai đầu cung nằm trên đường tròn");
    const a0 = gocDo(cx, cy, x0, y0), d = vong(gocDo(cx, cy, x1, y1) - a0);
    assert.equal(lon, d > 180 ? 1 : 0, "cờ cung lớn khớp số đo của phần");
    const c = cg.find((g) => g.fill === pp.fill); assert.ok(c, "màu của phần có trong chú giải");
    const nhan = tx.filter((t) => /^\d+%$/.test(t.t) && Math.hypot(+t.x - cx, +t.y - 5 - cy) < r && vong(gocDo(cx, cy, +t.x, +t.y - 5) - a0) < d);
    assert.equal(nhan.length, 1, "mỗi phần một số % ở trong");
    const v = +nhan[0].t.slice(0, -1);
    assert.ok(Math.abs(d / 3.6 - v) < 0.3, `phần “${c.ten}”: góc ${d.toFixed(1)}° khớp ${v}%`);
    return { a0, ten: c.ten, v };
  });
  assert.equal(sum(phan2.map((x) => x.v)), 100, "các phần cộng lại 100%");
  assert.deepEqual(phan2.map((x) => x.ten).sort(), cg.map((c) => c.ten).sort(), "đủ các phần của chú giải");
  return phan2.sort((a, b) => vong(a.a0 + 90) - vong(b.a0 + 90)).map(({ ten: t, v }) => ({ ten: t, v }));
};
// biểu đồ cột: { donVi, cot: [{ ten, v }] } theo thứ tự từ trái sang phải
const docCot = (svg) => {
  const tx = texts(svg), truc = tx.filter((t) => t["text-anchor"] === "end" && /^\d+(,\d+)?$/.test(t.t)).map((t) => ({ v: val(t.t), y: +t.y - 5 }));
  assert.ok(truc.length >= 4, "trục số có ít nhất 4 số");
  const s = truc.sort((a, b) => a.v - b.v), k = (s[0].y - s[s.length - 1].y) / (s[s.length - 1].v - s[0].v), day = s[0].y;
  assert.equal(s[0].v, 0, "trục số bắt đầu từ 0");
  s.forEach((n) => assert.ok(gan(n.y, day - k * n.v), "số " + n.v + " đặt đúng vạch"));
  const dv = tx.filter((t) => !t["text-anchor"]);
  assert.equal(dv.length, 1, "trục số ghi đơn vị"); assert.ok(+dv[0].y < day - k * s[s.length - 1].v, "đơn vị ghi ở đầu trục");
  const cot = tags(svg, "rect").map((r) => {
    assert.ok(gan(N(r, "y") + N(r, "height"), day, 0.11), "cột đứng trên đường đáy");
    const cx = N(r, "x") + N(r, "width") / 2, v = N(r, "height") / k;
    const dinh = tx.filter((t) => t["text-anchor"] === "middle" && gan(+t.x, cx, 0.11) && gan(+t.y, N(r, "y") - 6, 0.11));
    assert.equal(dinh.length, 1, "mỗi cột một số ở đỉnh"); assert.ok(gan(val(dinh[0].t), v, 0.01), `cột cao ${v.toFixed(2)}, ghi ${dinh[0].t}`);
    const duoi = tx.filter((t) => t["text-anchor"] === "middle" && gan(+t.x, cx, 0.11) && gan(+t.y, day + 20, 0.11));
    assert.equal(duoi.length, 1, "mỗi cột một tên ở dưới");
    return { x: cx, ten: duoi[0].t, v: val(dinh[0].t) };
  });
  return { donVi: dv[0].t, cot: cot.sort((a, b) => a.x - b.x).map(({ ten: t, v }) => ({ ten: t, v })) };
};
// biểu tượng cấm: vòng tròn tô viền bad, gạch chéo bad qua tâm; vật bên trong: máy ảnh (thân bo góc, ống kính tròn, tia chớp tô sun) hay điếu thuốc
// (thân và đầu lọc tô sun nằm liền một hàng, khói là đường cong viền muted)
const docCam = (svg) => {
  const vt = tags(svg, "circle").filter((c) => c.stroke === "bad");
  assert.equal(vt.length, 1, "có một vòng tròn đỏ");
  const [cx, cy, r] = ["cx", "cy", "r"].map((k) => N(vt[0], k)), g = tags(svg, "line").filter((l) => l.stroke === "bad");
  assert.equal(g.length, 1, "có một gạch chéo đỏ");
  const [x1, y1, x2, y2] = ["x1", "y1", "x2", "y2"].map((k) => N(g[0], k));
  assert.ok(gan((x1 + x2) / 2, cx, 0.11) && gan((y1 + y2) / 2, cy, 0.11) && gan(Math.hypot(x2 - x1, y2 - y1), 2 * r, 0.3) && x1 !== x2 && y1 !== y2, "gạch chéo là một đường kính xiên");
  const rect = tags(svg, "rect"), tron = tags(svg, "circle").filter((c) => c.stroke !== "bad");
  const vat = [];
  if (rect.some((x) => x.rx) && tron.some((c) => N(c, "r") > 8) && tags(svg, "polygon").some((x) => x.fill === "sun")) vat.push("máy ảnh", "đèn nháy");
  const loc = rect.find((x) => x.fill === "sun"), than = rect.find((x) => x.fill === "none" && loc && gan(N(x, "y"), N(loc, "y")) && gan(N(x, "x") + N(x, "width"), N(loc, "x")));
  if (loc && than && tags(svg, "path").some((x) => x.stroke === "muted")) vat.push("điếu thuốc lá", "khói");
  [...rect, ...tron].forEach((x) => { const px = x.cx ? N(x, "cx") : N(x, "x"), py = x.cy ? N(x, "cy") : N(x, "y"); assert.ok(Math.hypot(px - cx, py - cy) < r, "vật nằm trong vòng tròn"); });
  return { cam: true, vat };
};
// sơ đồ Venn: { tenTrai, tenPhai, trai, giua, phai } (chữ đậm ở trên là tên hai hình tròn)
const docVenn = (svg) => {
  const c = tags(svg, "circle").sort((a, b) => N(a, "cx") - N(b, "cx"));
  assert.equal(c.length, 2, "sơ đồ Venn có hai hình tròn");
  const [A, B] = c.map((x) => ({ x: N(x, "cx"), y: N(x, "cy"), r: N(x, "r") }));
  assert.ok(Math.hypot(B.x - A.x, B.y - A.y) < A.r + B.r, "hai hình tròn chồng lên nhau");
  const trong = (o, t) => Math.hypot(+t.x - o.x, +t.y - 5 - o.y) < o.r - 4;
  const tx = texts(svg), ten2 = tx.filter((t) => t["font-weight"] === "700").sort((a, b) => +a.x - +b.x);
  assert.equal(ten2.length, 2, "hai tên ở trên"); ten2.forEach((t) => assert.ok(+t.y < A.y - A.r + 5, "tên ở trên hình tròn"));
  const ra = { tenTrai: ten2[0].t, tenPhai: ten2[1].t, trai: [], giua: [], phai: [] };
  tx.filter((t) => !ten2.includes(t)).forEach((t) => { const a = trong(A, t), b = trong(B, t); assert.ok(a || b, "chữ nằm trong hình tròn: " + t.t); ra[a && b ? "giua" : a ? "trai" : "phai"].push(t.t); });
  return ra;
};
// sơ đồ cây: { nút: nút cha } theo nét dọc từ nút cha xuống và nét ngang tới chữ của nút con
const docCay = (svg) => {
  const tx = texts(svg), ln = tags(svg, "line").map((l) => ["x1", "y1", "x2", "y2"].map((k) => N(l, k)));
  const cha = {};
  tx.forEach((t) => {
    const ngang = ln.find(([a, b, c, d]) => b === d && gan(b, +t.y - 5) && gan(c, +t.x - 6));
    if (!ngang) { assert.equal(t["font-weight"], "700", "nút gốc viết đậm: " + t.t); return; }
    const doc = ln.find(([a, b, c, d]) => a === c && gan(a, ngang[0]) && gan(d, ngang[1]));
    assert.ok(doc, "có nét dọc tới nút " + t.t);
    const ch = tx.filter((u) => gan(+u.y - 5 + 10, doc[1]) && +u.x < ngang[0]);
    assert.equal(ch.length, 1, "nét dọc bắt đầu ngay dưới đúng một nút cha: " + t.t);
    cha[t.t] = ch[0].t;
  });
  return cha;
};
// biểu đồ thời gian dọc: [[năm, chữ]]; các mốc cách nhau tỉ lệ với số năm
const docThoiGian = (svg) => {
  const tx = texts(svg), moc = tags(svg, "circle").map((c) => {
    const y = N(c, "cy"), nam = tx.filter((t) => t["text-anchor"] === "end" && /^\d{4}$/.test(t.t) && gan(+t.y, y + 5)), chu2 = tx.filter((t) => !t["text-anchor"] && gan(+t.y, y + 5));
    assert.equal(nam.length, 1, "mỗi mốc một năm"); assert.equal(chu2.length, 1, "mỗi mốc một dòng chữ");
    return { y, nam: +nam[0].t, chu: chu2[0].t };
  }).sort((a, b) => a.y - b.y);
  assert.ok(moc.length >= 3, "ít nhất 3 mốc");
  const k = (moc[1].y - moc[0].y) / (moc[1].nam - moc[0].nam);
  moc.forEach((m) => assert.ok(k > 0 && gan(m.y - moc[0].y, k * (m.nam - moc[0].nam)), "các mốc cách nhau theo đúng số năm"));
  return moc.map((m) => [m.nam, m.chu]);
};
// bảng: mảng các hàng, mỗi ô một chữ (chữ ở giữa ô)
const docBang = (svg) => {
  const ln = tags(svg, "line").map((l) => ["x1", "y1", "x2", "y2"].map((k) => N(l, k)));
  const ys = [...new Set(ln.filter(([a, b, c, d]) => b === d).map((l) => l[1]))].sort((a, b) => a - b), xs = [...new Set(ln.filter(([a, b, c, d]) => a === c).map((l) => l[0]))].sort((a, b) => a - b);
  const bang2 = ys.slice(1).map(() => xs.slice(1).map(() => []));
  texts(svg).forEach((t) => {
    assert.equal(t["text-anchor"], "middle", "chữ của bảng căn giữa ô");
    const i = ys.findIndex((y, j) => j && +t.y - 5 < y) - 1, j = xs.findIndex((x, m) => m && +t.x < x) - 1;
    assert.ok(i >= 0 && j >= 0, "chữ nằm trong bảng: " + t.t);
    assert.ok(gan(+t.x, (xs[j] + xs[j + 1]) / 2, 0.11), "chữ ở giữa ô theo chiều ngang: " + t.t);
    bang2[i][j].push(t.t);
  });
  return bang2.map((h) => h.map((o) => { assert.equal(o.length, 1, "mỗi ô đúng một chữ"); return o[0]; }));
};
// sơ đồ ô và mũi tên: { o: [chữ], noi: [[ô trước, ô sau]], so: { chữ: số } }
const docO = (svg) => {
  const tx = texts(svg), o = tags(svg, "rect").map((r) => {
    const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => N(r, k)), chu2 = tx.filter((t) => t["text-anchor"] === "middle" && !/^\d$/.test(t.t) && +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h);
    assert.equal(chu2.length, 1, "mỗi ô một dòng chữ"); return { x, y, w, h, ten: chu2[0].t };
  });
  const tren = (b, px, py) => (gan(px, b.x, 0.6) || gan(px, b.x + b.w, 0.6)) && py >= b.y - 0.6 && py <= b.y + b.h + 0.6 || (gan(py, b.y, 0.6) || gan(py, b.y + b.h, 0.6)) && px >= b.x - 0.6 && px <= b.x + b.w + 0.6;
  const ln = tags(svg, "line").map((l) => ["x1", "y1", "x2", "y2"].map((k) => N(l, k)));
  const noi = tags(svg, "polygon").map((pg) => {
    const [dau] = pg.points.trim().split(/\s+/).map((s) => s.split(",").map(Number));
    const l = ln.find(([a, b, c, d]) => gan(Math.hypot(c - dau[0], d - dau[1]), 10, 0.2));
    assert.ok(l, "đầu mũi tên nối với một nét");
    const A = o.filter((b) => tren(b, l[0], l[1])), B = o.filter((b) => tren(b, dau[0], dau[1]));
    assert.equal(A.length, 1, "mũi tên đi ra từ cạnh của đúng một ô"); assert.equal(B.length, 1, "mũi tên chỉ vào cạnh của đúng một ô");
    return [A[0].ten, B[0].ten];
  });
  const so = {};
  tags(svg, "circle").forEach((c) => {
    const s = tx.filter((t) => /^\d$/.test(t.t) && gan(+t.x, N(c, "cx")) && gan(+t.y, N(c, "cy") + 5)), b = o.filter((x) => N(c, "cx") > x.x && N(c, "cx") < x.x + x.w && N(c, "cy") > x.y && N(c, "cy") < x.y + x.h);
    assert.equal(s.length, 1, "vòng tròn có một chữ số"); assert.equal(b.length, 1, "vòng số nằm trong một ô"); so[b[0].ten] = +s[0].t;
  });
  return { o: o.map((b) => b.ten), noi, so };
};
// đường đi theo mũi tên: bắt đầu ở ô không có mũi tên chỉ vào, mỗi ô ra đúng một mũi tên (trừ ô cuối)
const duongDi = (noi) => {
  const vao = new Set(noi.map((x) => x[1])), dau = noi.map((x) => x[0]).filter((x) => !vao.has(x));
  assert.equal(new Set(dau).size, 1, "đường đi có một điểm đầu");
  const ra = [dau[0]];
  for (;;) { const tiep = noi.filter((x) => x[0] === ra[ra.length - 1]); if (!tiep.length) break; assert.equal(tiep.length, 1, "mỗi ô một mũi tên đi ra"); ra.push(tiep[0][1]); }
  assert.equal(ra.length, noi.length + 1, "mũi tên nối thành một đường"); return ra;
};

/* ---------- hình: số liệu đọc lại bằng code phải bằng bảng ghi ở đây ---------- */
const HINH = [ // [chữ của đề bài, hay "đoạn <mã>"; hàm đọc; số liệu]
  ["về cách mình chia thời gian trong một ngày", docTron, [{ ten: "Ngủ", v: 35 }, { ten: "Học ở trường", v: 30 }, { ten: "Học ở nhà", v: 15 }, { ten: "Việc khác", v: 20 }]],
  ["trong nội quy của các bảo tàng", docCam, { cam: true, vat: ["máy ảnh", "đèn nháy"] }],
  ["so sánh bản tin với văn bản nội quy", docVenn, { tenTrai: "Bản tin", tenPhai: "Văn bản nội quy", trai: ["Tin mới", "Nêu quan điểm"], giua: ["Chính xác", "Rõ ràng"], phai: ["Quy định", "Câu mệnh lệnh"] }],
  ["thi đua thu gom giấy vụn", docCot, { donVi: "kg", cot: [{ ten: "10A1", v: 45 }, { ten: "10A2", v: 62 }, { ten: "10A3", v: 38 }, { ten: "10A4", v: 54 }] }],
  ["cách tổ chức của một câu lạc bộ", docCay, { "Ban Tuyên truyền": "Câu lạc bộ Môi trường xanh", "Nhóm viết bài": "Ban Tuyên truyền", "Nhóm làm áp phích": "Ban Tuyên truyền", "Ban Hành động": "Câu lạc bộ Môi trường xanh",
    "Nhóm thu gom rác": "Ban Hành động", "Nhóm trồng cây": "Ban Hành động", "Ban Hậu cần": "Câu lạc bộ Môi trường xanh" }],
  ["giới thiệu về thư viện trường dùng biểu đồ thời gian", docThoiGian, [[2005, "Thư viện trường mở cửa"], [2012, "Có phòng đọc mở"], [2018, "Mượn sách bằng thẻ từ"], [2024, "Có thư viện số"]]],
  ["giờ mở cửa của thư viện một trường học", docBang, [["Ngày", "Sáng", "Chiều", "Tối"], ["Thứ 2 – 6", "7–11 giờ", "13–17 giờ", "Nghỉ"], ["Thứ 7", "7–11 giờ", "13–17 giờ", "18–20 giờ"], ["Chủ nhật", "8–11 giờ", "Nghỉ", "Nghỉ"]]],
  ["Ở cổng trường, bến xe, bệnh viện", docCam, { cam: true, vat: ["điếu thuốc lá", "khói"] }],
  ["chỉ đường tham quan một bảo tàng", docO, { o: ["Sảnh đón khách", "Phòng Hoá thạch", "Phòng Khoáng vật", "Phòng Sinh vật biển", "Lối ra"],
    noi: [["Sảnh đón khách", "Phòng Hoá thạch"], ["Phòng Hoá thạch", "Phòng Khoáng vật"], ["Phòng Khoáng vật", "Phòng Sinh vật biển"], ["Phòng Sinh vật biển", "Lối ra"]], so: {} }],
  ["những loại rác đã gom được", docTron, [{ ten: "Nhựa", v: 42 }, { ten: "Giấy", v: 28 }, { ten: "Thuỷ tinh", v: 18 }, { ten: "Kim loại", v: 12 }]],
  ["số học sinh đăng kí mỗi môn thể thao", docBang, [["Môn thể thao", "Số học sinh"], ["Bóng đá", "60"], ["Cầu lông", "25"], ["Bơi", "40"], ["Cờ vua", "35"]]],
  ["hướng dẫn cách mượn sách ở thư viện", docO, { o: ["Chọn sách trên giá", "Đưa thẻ để thủ thư quét mã", "Nhận phiếu hẹn ngày trả", "Trả sách đúng hạn"],
    noi: [["Chọn sách trên giá", "Đưa thẻ để thủ thư quét mã"], ["Đưa thẻ để thủ thư quét mã", "Nhận phiếu hẹn ngày trả"], ["Nhận phiếu hẹn ngày trả", "Trả sách đúng hạn"]],
    so: { "Chọn sách trên giá": 1, "Đưa thẻ để thủ thư quét mã": 2, "Nhận phiếu hẹn ngày trả": 3, "Trả sách đúng hạn": 4 } }],
  ["đoạn khao-sat-doc", docTron, [{ ten: "Sách giấy", v: 40 }, { ten: "Sách điện tử", v: 25 }, { ten: "Sách nói", v: 15 }, { ten: "Gần như không đọc", v: 20 }]],
  ["đoạn thoi-gian-dt", docCot, { donVi: "giờ", cot: [{ ten: "T2", v: 3 }, { ten: "T3", v: 2.5 }, { ten: "T4", v: 3 }, { ten: "T5", v: 3.5 }, { ten: "T6", v: 3 }, { ten: "T7", v: 6 }, { ten: "CN", v: 6 }] }],
];
const HINH_DOC = new Map();
HINH.forEach(([has, doc2, mong]) => {
  const svg = /^đoạn /.test(has) ? (PSG[has.slice(5)] || {}).svg : motCau(has).svg;
  assert.ok(svg, has + ": có hình");
  assert.deepEqual(doc2(svg), mong, has + ": hình khớp bảng số liệu");
  HINH_DOC.set(has, mong);
});
const so = (has) => HINH_DOC.get(has);
// mọi hình của kho đã đọc lại; câu chủ đề phương tiện phi ngôn ngữ nào cũng có hình
const coHinh = kho.filter((q) => q.svg).map((q) => q.q), hinhDoan = Object.keys(PSG).filter((id) => PSG[id].svg);
assert.equal(coHinh.length + hinhDoan.length, HINH.length, "mỗi hình của kho có một dòng trong HINH");
const NAM_NGAY = { "Thứ 2 – 6": "Từ thứ Hai đến thứ Sáu", "Thứ 7": "Thứ Bảy", "Chủ nhật": "Chủ nhật" };

/* ---------- đáp án tính lại bằng code ---------- */
const CHECKS = [
  // Bài 6: thơ Nôm, thơ chữ Hán của Nguyễn Trãi
  { has: "Hai câu đầu cho biết cây đa sống ở đâu", right: (q) => coTrong("cay-da-gia", "Tìm được lâm tuyền chốn dưỡng thân") && /lâm tuyền: rừng và suối/.test(chuThich("cay-da-gia")) && motLuaChon(q, /^Nơi rừng suối$/) },
  { has: "Tuy đà chửa có tài lương đống, / Bóng cả", right: (q) => coTrong("cay-da-gia", "Tuy đà chửa có tài lương đống,\nBóng cả nhờ còn rợp đến dân.") && /lương đống: .*việc lớn/.test(chuThich("cay-da-gia")) && motLuaChon(q, /chưa gánh được việc lớn.*có ích cho dân/i) },
  { has: "Xem «Cây đa già» như lời nhà thơ tự nói về mình", right: (q) => tf(q, [[/bốn câu, câu nào cũng bảy tiếng/, () => thoNom("cay-da-gia").length === 4 && thoNom("cay-da-gia").every((l) => tieng(l).length === 7)],
    [/từ Hán Việt như «lâm tuyền», «dưỡng thân», «lương đống»/, () => ["lâm tuyền", "dưỡng thân", "lương đống"].every((w) => HV_TU.has(w) && thoNom("cay-da-gia").join(" ").includes(w) && chuThich("cay-da-gia").includes(w + ": "))],
    [/đã khô héo/, () => /khô|héo/.test(doan("cay-da-gia")) || !/Một phen xuân tới một phen xuân/.test(doan("cay-da-gia"))], [/gỗ của nó quý nhất/, () => !/chửa có tài lương đống/.test(doan("cay-da-gia"))]]) },
  { has: "âm thanh nào vang khắp mặt sông", right: (q) => { assert.ok(/hưởng đông đinh/.test(phan("thon-xa", "Phiên âm")[0])); return coTrong("thon-xa", "tiếng chày nện vải") && motLuaChon(q, /^Tiếng chày nện vải$/); } },
  { has: "Nhất chủng Tiêu quan chinh phụ oán", right: (q) => coTrong("thon-xa", "oán than của người vợ có chồng ra trấn ải Tiêu quan") && motLuaChon(q, /thương cả nỗi chia lìa của người khác/) },
  { has: "Về bài thơ «Thôn xá thu châm»", right: (q) => { const pa = phan("thon-xa", "Phiên âm");
    return tf(q, [[/thất ngôn tứ tuyệt/, () => theTho(pa) === "Thất ngôn tứ tuyệt"], [/tâm sự của người khách xa nhà/, () => /cửu khách tình/.test(pa[1]) && /xa nhà lâu ngày/.test(doan("thon-xa"))],
      [/chỉ tả cảnh/, () => !/oán|li hận|tình/.test(pa.join(" "))], [/câu 1, 2, 4 đều mang thanh bằng/, () => [0, 1, 3].every((k) => thanh(tieng(pa[k]).pop()) === "B")]]); } },
  { has: "sau cơn mưa, dáng núi hiện lên thế nào", right: (q) => { assert.ok(/sơn dung sấu/.test(phan("giang-hanh", "Phiên âm")[2])); return coTrong("giang-hanh", "dáng núi như gầy đi") && motLuaChon(q, /^Như gầy đi$/); } },
  { has: "Câu «Ngư điếu hảo vi đồ» thể hiện mong muốn gì", right: (q) => coTrong("giang-hanh", "làm bạn với người câu cá thì thật hay") && motLuaChon(q, /xa vòng danh lợi/) },
  { has: "Đọc bài thơ «Giang hành»", right: (q) => { const pa = phan("giang-hanh", "Phiên âm");
    return tf(q, [[/tám câu năm chữ/, () => theTho(pa) === "Ngũ ngôn bát cú Đường luật"], [/tâm hồn yêu thiên nhiên/, () => /núi/.test(doan("giang-hanh")) && /bóng nhạn/.test(doan("giang-hanh"))],
      [/nhẹ nhõm khi rời xa chốn quan trường/, () => /Trần ai giác dĩ vô/.test(pa[7]) && /chốn triều đình, quan trường/.test(chuThich("giang-hanh"))], [/về kinh thành làm quan/, () => !/làm bạn với người câu cá/.test(doan("giang-hanh"))]]); } },
  // Bài 7: người kể chuyện, điểm nhìn, lời người kể và lời nhân vật
  { has: "Chi tiết nào cho biết thời điểm người kể kể lại câu chuyện", right: (q) => { q.o.forEach((o) => coTrong("chao-khe", boNgoac(o))); return motLuaChon(q, /^«Giờ đây/); } },
  { has: "Câu «Bà khen đứa cháu vừa lớn thêm một chút.» thể hiện cách hiểu của ai", right: (q) => coTrong("chao-khe", "Thỉnh thoảng nhớ lại, tôi mới hiểu", "Hồi đó, tôi chẳng nghĩ được gì") && motLuaChon(q, /khi đã trưởng thành nhìn lại/) },
  { has: "Bàn về cách kể của đoạn trích «Nồi cháo khê»", right: (q) => tf(q, [[/xưng «tôi» và cũng là nhân vật chính/, () => ngoiCua("chao-khe") === 1 && /tôi tự nhóm bếp/.test(doan("chao-khe"))],
    [/chỉ đứng ngoài chứng kiến/, () => !/tôi tự nhóm bếp/.test(doan("chao-khe"))], [/hai lớp thời gian/, () => /Năm tôi mười tuổi/.test(doan("chao-khe")) && /Giờ đây/.test(doan("chao-khe"))],
    [/nỗi bực bội với căn bếp/, () => !/Bà khen đứa cháu vừa lớn thêm một chút/.test(doan("chao-khe"))]]) },
  { has: "Đâu là lời của nhân vật trong đoạn trích", right: (q) => { const nv = loiNhanVat("den-bao").join(" "), ke = loiKe("den-bao");
    q.o.map(boNgoac).forEach((o) => assert.ok(nv.includes(o) || ke.includes(o), "lựa chọn phải là câu của đoạn đọc: " + o)); return motLuaChonF(q, (o) => nv.includes(boNgoac(o)) && !ke.includes(boNgoac(o))); } },
  { has: "không cho biết ông Sáu nghĩ gì khi thắp đèn", right: (q) => { assert.equal(ngoiCua("den-bao"), 3); khongCo("den-bao", "ông nghĩ", "ông nhớ", "Ông nghĩ", "Ông nhớ"); coTrong("den-bao", "Ông Sáu không trả lời"); return motLuaChon(q, /tự đoán nỗi niềm/); } },
  { has: "việc ông Sáu vẫn thắp đèn ở bến đò đã vắng", right: (q) => coTrong("den-bao", "Đò ngang đã thôi chạy", "lại thấy ông ra bến, tay xách can dầu") && khongCo("den-bao", "bán dầu", "bắt cá", "lái đò mới") && motLuaChon(q, /gắn bó với bến đò/) },
  { has: "người kể chuyện trò chuyện trực tiếp với người đọc", right: (q) => { q.o.forEach((o) => coTrong("nguoi-dua-thu", boNgoac(o))); return motLuaChon(q, /^«Bạn đọc thân mến/); } },
  { has: "Câu «Người viết truyện có quyền ấy, bạn ạ.»", right: (q) => { assert.equal(ngoiCua("nguoi-dua-thu"), 1); coTrong("nguoi-dua-thu", "những điều bác chưa bao giờ nói với ai", "Người viết truyện có quyền ấy"); return motLuaChon(q, /tác giả lộ diện/); } },
  { has: "Lời nhắn ở câu cuối", right: (q) => coTrong("nguoi-dua-thu", "bạn sẽ nhớ đến một bác Thìn nào đó ở quê mình") && motLuaChon(q, /tận tuỵ quanh mình/) },
  // Bài 8: văn bản thông tin, bản tin
  { has: "người đến ngày hội đổi sách bằng cách nào", right: (q) => coTrong("doi-sach", "Mỗi người mang đến một cuốn sách còn đọc được thì nhận một phiếu, dùng phiếu đổi lấy một cuốn khác") && motLuaChon(q, /^Đem sách cũ đến đổi phiếu/) },
  { has: "«khoảng 1 200 lượt», «hơn 3 000 cuốn sách»", right: (q) => { const dau = doan("doi-sach").split("\n")[1]; assert.ok(/khoảng 1 200 lượt/.test(dau) && /hơn 3 000 cuốn/.test(dau), "hai con số ở đoạn mở đầu"); return motLuaChon(q, /quy mô và kết quả/); } },
  { has: "Xét cách viết bản tin «Sách cũ tìm chủ mới»", right: (q) => tf(q, [[/không cho biết ngày hội diễn ra ở đâu/, () => !(/tại sân trường/.test(doan("doi-sach")) && /từ 7 giờ 30 đến 11 giờ/.test(doan("doi-sach")))],
    [/bạn Châu và của cô Hà/, () => /Bạn Lê Minh Châu/.test(doan("doi-sach")) && /cô Phạm Thu Hà/.test(doan("doi-sach"))], [/thái độ tán thưởng/, () => /tín hiệu đáng mừng\.$/.test(doan("doi-sach"))],
    [/mọi thông tin trong bản tin đều thiếu khách quan/, () => !(/khoảng 1 200 lượt/.test(doan("doi-sach")) && /Sáng 18\/4/.test(doan("doi-sach")))]]) },
  { has: "cây đước đứng vững trên nền bùn nhão là nhờ đâu", right: (q) => coTrong("rung-ngap-man", "Cây đước đứng vững trên nền bùn nhão nhờ bộ rễ chống toả ra từ thân", "Cây mắm, cây bần lại có rễ thở") && motLuaChon(q, /^Bộ rễ chống/) },
  { has: "Đoạn (1) tả cảnh rừng lúc thuỷ triều rút", right: (q) => coTrong("rung-ngap-man", "rễ cong queo", "cua còng chạy lách tách") && motLuaChon(q, /hình dung khu rừng/) },
  { has: "Câu kết «Giữ rừng hôm nay là giữ bờ biển cho ngày mai.»", right: (q) => { assert.ok(/Giữ rừng hôm nay là giữ bờ biển cho ngày mai\.$/.test(doan("rung-ngap-man"))); return motLuaChon(q, /^Nghị luận/); } },
  { has: "ngoài các kiểu bơi cơ bản, học sinh còn được tập", right: (q) => coTrong("hoc-boi", "Ngoài các kiểu bơi cơ bản, học sinh còn được tập cách nổi, cách kêu cứu và cách giúp bạn") && motLuaChon(q, /^Cách nổi, cách kêu cứu/) },
  { has: "Con số «186 trong số 200 học viên»", right: (q) => { coTrong("hoc-boi", "Năm ngoái, 186 trong số 200 học viên đã bơi được ít nhất 25 mét"); assert.ok(186 / 200 > 0.9); return motLuaChon(q, /kết quả tốt của lớp học năm trước/); } },
  { has: "Về cách đưa tin của bản tin «Mùa hè dưới nước»", right: (q) => tf(q, [[/không cho biết lớp học diễn ra ở đâu/, () => !/bể bơi lắp ghép đặt trong sân nhà văn hoá/.test(doan("hoc-boi"))],
    [/ông Lực và chị Hoa/, () => /Ông Trần Văn Lực, phụ trách lớp học/.test(doan("hoc-boi")) && /Chị Nguyễn Thị Hoa, có con/.test(doan("hoc-boi"))], [/chưa đến một nửa/, () => 186 / 200 < 0.5],
    [/«chiếc phao»/, () => /có thể là chiếc phao giữ an toàn/.test(doan("hoc-boi"))]]) },
  { has: "khi vùng hoa ở xa tổ, ong thợ báo tin", right: (q) => coTrong("dieu-nhay", "Nếu vùng hoa ở xa, nó bay theo hình số tám và lắc mạnh phần bụng khi đi qua đoạn giữa") && motLuaChon(q, /^Bay theo hình số tám/) },
  { has: "mở đầu văn bản bằng chuyện người ông nuôi ong", right: (q) => coTrong("dieu-nhay", "(1) Ông tôi nuôi ong", "(2) Các nhà khoa học đã giải thích") && motLuaChon(q, /trải nghiệm gần gũi tới lời giải thích khoa học/) },
  { has: "Về văn bản «Điệu nhảy của loài ong»", right: (q) => tf(q, [[/lồng ghép yếu tố tự sự/, () => /Ông tôi nuôi ong/.test(doan("dieu-nhay"))], [/lắc bụng càng lâu thì vùng hoa càng gần/, () => !/càng dài thì vùng hoa càng xa/.test(doan("dieu-nhay"))],
    [/giải Nô-ben/, () => /được trao giải Nô-ben năm 1973/.test(doan("dieu-nhay"))], [/không chỉ con người mới biết truyền đi thông tin/, () => /không chỉ có ở loài người\.$/.test(doan("dieu-nhay"))]]) },
  { has: "cách đọc nào được nhiều học sinh chọn nhất", right: (q) => { const bd = so("đoạn khao-sat-doc"), m = bd.reduce((a, b) => (b.v > a.v ? b : a)); assert.equal(m.ten, "Sách giấy"); coTrong("khao-sat-doc", "vẫn đông nhất"); return motLuaChon(q, /^Đọc sách giấy$/); } },
  { has: "Biểu đồ tròn đi kèm có tác dụng gì", right: (q) => coTrong("khao-sat-doc", "Kết quả được trình bày ở biểu đồ dưới đây") && motLuaChon(q, /^Minh hoạ trực quan tỉ lệ/) },
  { has: "Từ văn bản và biểu đồ, mỗi nhận định sau đúng hay sai", right: (q) => { const bd = Object.fromEntries(so("đoạn khao-sat-doc").map((x) => [x.ten, x.v]));
    coTrong("khao-sat-doc", "320 học sinh", "cứ năm bạn thì có một bạn trả lời gần như không đọc");
    return tf(q, [[/cứ năm bạn thì có một bạn/, () => 100 / 5 === bd["Sách điện tử"]], [/Có 48 học sinh chọn nghe sách nói/, () => (320 * bd["Sách nói"]) / 100 === 48],
      [/đọc sách điện tử nhiều hơn số bạn gần như không đọc/, () => bd["Sách điện tử"] > bd["Gần như không đọc"]], [/dựa trên kết quả khảo sát/, () => /Từ kết quả này, Đoàn trường dự định/.test(doan("khao-sat-doc"))]]); } },
  { has: "đồng hồ mặt trời không dùng được khi nào", right: (q) => coTrong("do-thoi-gian", "hôm trời âm u, chiếc đồng hồ ấy đành «nghỉ việc»") && motLuaChon(q, /^Khi trời âm u/) },
  { has: "Văn bản sắp xếp thông tin theo trình tự nào", right: (q) => { const t = doan("do-thoi-gian"), vt = ["Từ rất xa xưa", "Đồng hồ nước", "thế kỉ XVII", "thế kỉ XX", "Ngày nay"].map((s) => t.indexOf(s));
    assert.ok(vt.every((v, i) => v >= 0 && (!i || v > vt[i - 1])), "các mốc thời gian theo thứ tự trước sau"); return motLuaChon(q, /^Xưa trước, nay sau/); } },
  { has: "Về văn bản «Con người đo thời gian như thế nào?»", right: (q) => tf(q, [[/«nghỉ việc»/, () => /đành «nghỉ việc»/.test(doan("do-thoi-gian"))], [/đồng hồ cát chạy chính xác hơn đồng hồ quả lắc/, () => !/chạy đều hơn hẳn trước/.test(doan("do-thoi-gian"))],
    [/người châu Âu làm ra chiếc đồng hồ mặt trời đầu tiên/, () => /đồng hồ mặt trời[^.]*châu Âu/.test(doan("do-thoi-gian"))], [/không còn cần đo thời gian/, () => !/ngày một tinh tế hơn/.test(doan("do-thoi-gian"))]]) },
  // Bài 9: nghị luận, thơ, thư, lời phát biểu
  { has: "người bạn của tác giả nhận ra mình giỏi điều gì", right: (q) => coTrong("tim-minh", "Cậu không biết mình giỏi việc tổ chức cho đến khi bắt tay vào làm") && motLuaChon(q, /^Tổ chức/) },
  { has: "Câu chuyện về người bạn ở đoạn (3)", right: (q) => coTrong("tim-minh", "(3) Muốn hiểu mình, trước hết hãy thử. Tôi có một người bạn") && motLuaChon(q, /^Làm bằng chứng cho lí lẽ «Muốn hiểu mình, trước hết hãy thử»$/) },
  { has: "Về văn bản «Đi tìm chính mình»", right: (q) => tf(q, [[/bối cảnh xã hội/, () => /\(2\) Ngày nay, chỉ cần mở điện thoại/.test(doan("tim-minh"))], [/con đường đang được nhiều người khen nhất/, () => !/vội chọn một con đường chỉ vì nó đang được nhiều người khen/.test(doan("tim-minh"))],
    [/chỉ cần biết điểm mạnh/, () => !/dám nhìn vào chỗ yếu/.test(doan("tim-minh"))], [/«tấm bản đồ về chính mình»/, () => /tấm bản đồ về chính mình, mà mỗi người phải tự vẽ/.test(doan("tim-minh"))]]) },
  { has: "con đường làng chia đôi ở đâu", right: (q) => coTrong("nga-ba", "Con đường làng chia đôi ở gốc gạo") && motLuaChon(q, /^Ở gốc gạo$/) },
  { has: "Hình ảnh ngã ba trong bài thơ gợi điều gì", right: (q) => coTrong("nga-ba", "một lối ra thành phố, một lối về cánh đồng", "tôi chưa trả lời") && motLuaChon(q, /đứng trước một lựa chọn lớn/) },
  { has: "bạn rút ra suy nghĩ nào hợp lí nhất", right: (q) => coTrong("nga-ba", "có những con đường không ai chọn hộ\nbước đầu tiên phải tự mình đi") && motLuaChon(q, /do mình tự quyết/) },
  { has: "vấp ngã chỉ trở thành bài học khi nào", right: (q) => coTrong("vap-nga", "Vấp ngã chỉ thành bài học khi ta chịu nhìn thẳng vào nó") && motLuaChon(q, /dám nhìn thẳng vào nó/) },
  { has: "Hình ảnh đứa trẻ tập đi ở đoạn (1)", right: (q) => coTrong("vap-nga", "Đứa trẻ tập đi ngã hàng trăm lần") && motLuaChon(q, /ngã là chuyện tự nhiên/) },
  { has: "Về văn bản «Những lần vấp ngã»", right: (q) => tf(q, [[/khuyên nên chọn việc chắc chắn làm được/, () => !/hãy để dành một chỗ cho những lần vấp ngã/.test(doan("vap-nga"))], [/tự khắc trưởng thành/, () => !/không phải cứ ngã là trưởng thành/.test(doan("vap-nga"))],
    [/bối cảnh xã hội/, () => /Điểm số được công khai/.test(doan("vap-nga")) && /lan khắp mạng/.test(doan("vap-nga"))], [/Câu cuối dùng hình ảnh/, () => /Chúng nặng, nhưng chúng giúp ta đứng vững\.$/.test(doan("vap-nga"))]]) },
  { has: "Người cha mong con mang theo «ba thứ» nào", right: (q) => coTrong("thu-bo", "Thứ nhất là sức khoẻ", "Thứ hai là vài người bạn thật lòng", "Thứ ba là thói quen tự học") && motLuaChon(q, /^Sức khoẻ, bạn bè thật lòng, thói quen tự học$/) },
  { has: "nhắc tới chiếc đài của cả xóm ngày trước", right: (q) => coTrong("thu-bo", "cả xóm chỉ có một chiếc đài", "quá nhiều thông tin mà thiếu thời gian để nghĩ") && motLuaChon(q, /^So sánh hai thời/) },
  { has: "Còn nỗi nhớ nhà thì con cứ mang theo", right: (q) => coTrong("thu-bo", "Còn nỗi nhớ nhà thì con cứ mang theo, chẳng nặng đâu.") && motLuaChon(q, /^Tình thương gia đình/) },
  { has: "Người nói kể về lần mình bỏ cuộc trong việc gì", right: (q) => coTrong("phat-bieu", "tôi rời đội bóng chuyền của trường chỉ sau hai tuần") && motLuaChon(q, /^Rời đội bóng chuyền/) },
  { has: "chọn kể về một lần bỏ cuộc thay vì kể về thành công", right: (q) => coTrong("phat-bieu", "Tôi không định nói với các em về thành công. Tôi muốn kể về một lần tôi bỏ cuộc.") && motLuaChon(q, /chính sai lầm của người nói/) },
  { has: "hợp nhất với thông điệp của bài nói", right: (q) => coTrong("phat-bieu", "nhiều lần dám bắt đầu, và ít nhất một lần dám ở lại", "Đừng vội nói «không» trước khi thử") && motLuaChon(q, /^Mạnh dạn thử điều mới và kiên trì/) },
  { has: "những ngày nào nhóm học sinh dùng điện thoại nhiều nhất", right: (q) => { const c = so("đoạn thoi-gian-dt").cot, m = Math.max(...c.map((x) => x.v));
    assert.deepEqual(c.filter((x) => x.v === m).map((x) => x.ten), ["T7", "CN"]); coTrong("thoi-gian-dt", "hai ngày cuối tuần"); return motLuaChon(q, /^Hai ngày cuối tuần$/); } },
  { has: "Biểu đồ giúp gì cho lập luận của người viết", right: (q) => { const c = so("đoạn thoi-gian-dt").cot; assert.ok(c.find((x) => x.ten === "T7").v === 2 * 3); coTrong("thoi-gian-dt", "con số ấy lên tới 6 giờ"); return motLuaChon(q, /^Cho thấy tận mắt điều mà đoạn \(2\) nhận xét$/); } },
  { has: "Về văn bản «Ai lấy mất thời gian của tôi?»", right: (q) => { const c = so("đoạn thoi-gian-dt").cot, hoc = c.slice(0, 5), it = hoc.reduce((a, b) => (b.v < a.v ? b : a));
    return tf(q, [[/thứ Năm là ngày dùng điện thoại ít nhất/, () => it.ten === "T5"], [/Trung bình năm ngày đi học/, () => sum(hoc.map((x) => x.v)) / 5 === 3],
      [/đổ lỗi hoàn toàn/, () => !/Điện thoại không có lỗi/.test(doan("thoi-gian-dt"))], [/không nêu cách giữ thời gian/, () => !/tắt thông báo khi học/.test(doan("thoi-gian-dt"))]]); } },
  // tiếng Việt: từ Hán Việt, chêm xen, liệt kê (ôn), phương tiện phi ngôn ngữ (hình đọc lại bằng code)
  { has: "Cặp từ nào dưới đây gồm một từ Hán Việt và một từ thuần Việt", right: (q) => motLuaChonF(q, (o) => { const [a, b] = o.match(/«[^»]+»/g).map(boNgoac); return HV_TU.has(a) && THUAN.has(b) && NGHIA_TV[a] === b; }) },
  { has: "Đâu là từ Hán Việt trong câu", right: (q) => { const cau = /«([^»]+)»/.exec(q.q)[1]; q.o.map(boNgoac).forEach((o) => assert.ok(cau.toLowerCase().includes(o.toLowerCase()), "lựa chọn là từ của câu: " + o)); return motLuaChonF(q, (o) => HV_TU.has(boNgoac(o)) && q.o.filter((x) => THUAN.has(boNgoac(x))).length === 3); } },
  { has: "được tách ra bằng dấu phẩy", right: (q) => motLuaChonF(q, (o) => chemXen(o).some((c) => c.dau === ",")) },
  { has: "Câu nào dưới đây KHÔNG có thành phần chêm xen", right: (q) => { q.o.slice(1).forEach((o) => assert.equal(chemXen(o).length, 1, "câu có đúng một bộ phận chêm xen: " + o)); return motLuaChonF(q, (o) => !chemXen(o).length); } },
  { has: "Phép liệt kê trong câu «Trước chuyến dã ngoại", right: (q) => { assert.deepEqual(chuoiLK(/«([^»]+)»/.exec(q.q)[1]), ["mũ", "áo mưa", "nước uống", "thuốc chống muỗi", "túi đựng rác"]); return motLuaChon(q, /^Cung cấp đầy đủ, cụ thể/); } },
  { has: "Phép liệt kê trong câu «Bảy giờ sáng", right: (q) => { assert.deepEqual(chuoiLK(/«([^»]+)»/.exec(q.q)[1]), ["xe máy", "xe đạp", "xe đẩy hàng", "những gánh rau còn ướt sương"]); assert.ok(/chật kín:/.test(q.q)); return motLuaChon(q, /^Gợi cảnh đông đúc, nhộn nhịp/); } },
  { has: "về cách mình chia thời gian trong một ngày", right: (q) => { const bd = so("về cách mình chia thời gian trong một ngày"), m = bd.reduce((a, b) => (b.v < a.v ? b : a));
    q.o.forEach((o) => assert.ok(bd.some((x) => x.ten === o), "lựa chọn là tên một phần: " + o)); return motLuaChonF(q, (o) => o === m.ten); } },
  { has: "trong nội quy của các bảo tàng", right: (q) => { const h = so("trong nội quy của các bảo tàng"); assert.ok(h.cam && h.vat.includes("đèn nháy")); return motLuaChon(q, /^Không chụp ảnh có dùng đèn nháy$/); } },
  { has: "so sánh bản tin với văn bản nội quy", right: (q) => { const h = so("so sánh bản tin với văn bản nội quy");
    h.giua.forEach((x) => assert.deepEqual(CO[x], ["bản tin", "nội quy"], x + ": điểm chung")); h.trai.forEach((x) => assert.deepEqual(CO[x], ["bản tin"], x + ": chỉ bản tin")); h.phai.forEach((x) => assert.deepEqual(CO[x], ["nội quy"], x + ": chỉ nội quy"));
    return motLuaChon(q, /cả hai loại văn bản cùng có/); } },
  { has: "thi đua thu gom giấy vụn", right: (q) => { const c = so("thi đua thu gom giấy vụn").cot, m = c.reduce((a, b) => (b.v > a.v ? b : a)); q.o.forEach((o) => assert.ok(c.some((x) => "Lớp " + x.ten === o))); return motLuaChonF(q, (o) => o === "Lớp " + m.ten); } },
  { has: "cách tổ chức của một câu lạc bộ", right: (q) => { const cha = so("cách tổ chức của một câu lạc bộ"); assert.ok(/nhóm làm áp phích/.test(q.q)); return motLuaChonF(q, (o) => o === cha["Nhóm làm áp phích"]); } },
  { has: "giới thiệu về thư viện trường dùng biểu đồ thời gian", right: (q) => { const m = so("giới thiệu về thư viện trường dùng biểu đồ thời gian"); assert.ok(m.every((x, i) => !i || x[0] > m[i - 1][0]), "các mốc là các năm nối tiếp nhau"); return motLuaChon(q, /phát triển qua từng mốc năm/); } },
  { has: "giờ mở cửa của thư viện một trường học", right: (q) => { const b = so("giờ mở cửa của thư viện một trường học"), j = b[0].indexOf("Tối"), mo = b.slice(1).filter((h) => h[j] !== "Nghỉ").map((h) => NAM_NGAY[h[0]]);
    assert.equal(mo.length, 1); return motLuaChonF(q, (o) => o === mo[0]); } },
  { has: "Ở cổng trường, bến xe, bệnh viện", right: (q) => { const h = so("Ở cổng trường, bến xe, bệnh viện"); assert.ok(h.cam && h.vat.includes("điếu thuốc lá")); return motLuaChon(q, /^Không hút thuốc lá$/); } },
  { has: "chỉ đường tham quan một bảo tàng", right: (q) => { const d = duongDi(so("chỉ đường tham quan một bảo tàng").noi), i = d.indexOf("Phòng Khoáng vật"); assert.ok(i > 0); return motLuaChonF(q, (o) => o === d[i - 1]); } },
  { has: "những loại rác đã gom được", right: (q) => { const g = so("những loại rác đã gom được").find((x) => x.ten === "Giấy"); return motLuaChonF(q, (o) => o === g.v + "%"); } },
  { has: "số học sinh đăng kí mỗi môn thể thao", right: (q) => { const b = so("số học sinh đăng kí mỗi môn thể thao"); assert.ok(b.slice(1).every((h) => /^\d+$/.test(h[1])) && !b.some((h) => /\d{4}/.test(h[0])), "bốn nhóm riêng rẽ, mỗi nhóm một số, không có mốc thời gian");
    return motLuaChon(q, /^Biểu đồ cột/); } },
  { has: "hướng dẫn cách mượn sách ở thư viện", right: (q) => { const h = so("hướng dẫn cách mượn sách ở thư viện"), d = duongDi(h.noi); assert.deepEqual(d.map((x) => h.so[x]), [1, 2, 3, 4], "số thứ tự theo chiều mũi tên"); return motLuaChon(q, /^Cho biết làm bước nào trước, bước nào sau$/); } },
];
// bảng tiếng Việt: từ Hán Việt, từ thuần Việt, cặp nghĩa tương đương; bộ phận chêm xen; chuỗi liệt kê
const HV_TU = new Set(["hải đăng", "quốc gia", "tổ quốc", "tình nguyện", "lâm tuyền", "dưỡng thân", "lương đống"]);
const THUAN = new Set(["đèn biển", "sông núi", "đồi núi", "cây cầu", "con đường", "mùa hè", "bản xa", "các em nhỏ"]);
const NGHIA_TV = { "hải đăng": "đèn biển" };
// bộ phận chêm xen: giữa hai dấu gạch ngang, trong ngoặc đơn, giữa hai dấu phẩy mà phần trước là một danh từ chỉ người, vật (bảng CX_PHAY)
const CX_PHAY = ["người dạy tôi môn Văn ba năm liền", "thứ ông quý nhất nhà"];
const chemXen = (s) => [...s.matchAll(/ – ([^–]+) – /g)].map((m) => ({ dau: "–", c: m[1] })).concat([...s.matchAll(/\(([^)]+)\)/g)].map((m) => ({ dau: "(", c: m[1] })),
  CX_PHAY.filter((c) => s.includes(", " + c + ",")).map((c) => ({ dau: ",", c })));
// chuỗi liệt kê sau dấu hai chấm, hay sau «mang theo»: các vế ngăn bằng dấu phẩy, vế cuối có thể nối bằng «và»
const chuoiLK = (s) => { const m = /(?::|mang theo) ([^.]+)\./.exec(s); assert.ok(m, "không thấy chuỗi liệt kê: " + s); return m[1].split(/, | và /).map((x) => x.trim()); };
// đặc điểm của bản tin, văn bản nội quy (Tri thức ngữ văn Bài 8)
const CO = { "Tin mới": ["bản tin"], "Nêu quan điểm": ["bản tin"], "Chính xác": ["bản tin", "nội quy"], "Rõ ràng": ["bản tin", "nội quy"], "Quy định": ["nội quy"], "Câu mệnh lệnh": ["nội quy"] };

let n = 0;
kho.filter((q) => q.type !== "essay").forEach((q) => {
  const cs = CHECKS.filter((c) => q.q.includes(c.has));
  assert.equal(cs.length, 1, `${ten.get(q)}: cần khớp đúng một mục kiểm tra, có ${cs.length}`);
  const c = cs[0], at = ten.get(q) + ": " + c.has, want = c.right(q);
  assert.equal(motCau(c.has), q);
  const got = q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) { assert.ok(want.every((w) => typeof w === "boolean"), at + ": chưa tính được ý nào"); assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want)); }
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  n++;
});
assert.equal(n, CHECKS.length, "mỗi mục kiểm tra khớp một câu");
// chữ trích trong «» ở đề bài, lựa chọn của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ); câu thơ ngăn bằng « / »
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ");
  [q.q].concat(q.o || []).forEach((s) => (s.match(/«[^»]+»/g) || []).map((x) => x.slice(1, -1).replace(/…$/, "")).filter((x) => tieng(x).length > 1)
    .forEach((x) => x.split(" / ").forEach((y) => assert.ok(t.includes(y.trim()), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
});

/* ---------- ma trận, đoạn đọc, chủ đề, câu Viết, note ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const demLv = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.equal(TOPICS[TOPICS.length - 1], "Viết", "chủ đề Viết đứng cuối ma trận");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = demLv(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// câu riêng chỉ ở ô có rút (không ô nào chỉ để lấy bù)
rieng.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + ten.get(q)));
// bốn chủ đề đọc hiểu theo tên Bài 6–9 (mục lục của sách in năm 2026); hai bài ôn đúng chữ chủ đề của kho giữa kì II
const gk2 = [bank(GK2.de1), bank(GK2.de2), bank(GK2.pool)], MG = gk2[2].pool.matrix, TG = Object.keys(MG);
const BAI = ["Nguyễn Trãi – “Dành còn để trợ dân này”", "Quyền năng của người kể chuyện", "Thế giới đa dạng của thông tin", "Hành trang cuộc sống"];
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, BAI, "bốn chủ đề đọc hiểu theo tên Bài 6–9, đứng đầu ma trận");
assert.deepEqual(BAI.slice(0, 2), TG.slice(0, 2), "hai bài ôn đúng chữ chủ đề của kho giữa kì II");
const MUC = { [BAI[0]]: [1, 1, 1], [BAI[1]]: [1, 1, 1], [BAI[2]]: [2, 2, 2], [BAI[3]]: [2, 2, 2] };
docHieu.forEach((t) => {
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], MUC[t], t + ": ma trận");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, M[t][0], `${id}, ${t}: ${M[t][0]} đoạn`);
    ps.forEach((pp) => assert.deepEqual(qs.filter((q) => q.p === pp).map((q) => q.lv), [1, 2, 3], `${id}, ${t}, đoạn ${pp}: 3 câu mức 1-2-3`));
  });
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở tiếng Việt, Viết");
// ngữ liệu: Bài 6 thơ Nôm và thơ chữ Hán của Nguyễn Trãi; Bài 7 đủ người kể ngôi thứ nhất, ngôi thứ ba; Bài 8 có bản tin, văn bản thông tin lồng
// ghép yếu tố khác, văn bản có biểu đồ; Bài 9 có văn bản nghị luận, thơ, văn bản có biểu đồ
const loai = (id) => (HAN[id] ? "thơ chữ Hán" : NOM[id] ? "thơ Nôm" : NGOI[id] ? "truyện ngôi " + NGOI[id] : /bản tin/.test(PSG[id].title) ? "bản tin" : /văn bản thông tin/.test(PSG[id].title) ? "văn bản thông tin"
  : /văn bản nghị luận/.test(PSG[id].title) ? "nghị luận" : /thơ người soạn viết/.test(PSG[id].title) ? "thơ" : /^Thư /.test(PSG[id].title) ? "thư" : /nói tại lễ/.test(PSG[id].title) ? "lời phát biểu" : null);
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiCua = (t) => kho.filter((q) => q.topic === t).map((q) => loai(q.p));
assert.ok(["thơ Nôm", "thơ chữ Hán"].every((l) => loaiCua(BAI[0]).includes(l)) && loaiCua(BAI[0]).every((l) => /^thơ (Nôm|chữ Hán)$/.test(l)), "Bài 6: thơ Nôm, thơ chữ Hán");
assert.ok(["truyện ngôi 1", "truyện ngôi 3"].every((l) => loaiCua(BAI[1]).includes(l)), "Bài 7: người kể ngôi thứ nhất, ngôi thứ ba");
assert.ok(["bản tin", "văn bản thông tin"].every((l) => loaiCua(BAI[2]).includes(l)) && loaiCua(BAI[2]).every((l) => /^(bản tin|văn bản thông tin)$/.test(l)), "Bài 8: bản tin, văn bản thông tin");
assert.ok(["nghị luận", "thơ"].every((l) => loaiCua(BAI[3]).includes(l)), "Bài 9: văn bản nghị luận, thơ");
[BAI[2], BAI[3]].forEach((t) => assert.ok(kho.some((q) => q.topic === t && PSG[q.p].svg), t + ": có đoạn đọc kèm biểu đồ"));
// mọi đoạn đọc người soạn viết; tên người, trường, xã, số liệu tự đặt ghi ở tên đoạn
Object.entries(PSG).forEach(([id, x]) => assert.ok(HAN[id] || NOM[id] || /người soạn viết/.test(x.title), id + ": ghi người soạn viết"));
["doi-sach", "hoc-boi"].forEach((id) => assert.ok(/tự đặt/.test(PSG[id].title), id + ": bản tin ghi tên, số liệu tự đặt"));
Object.keys(PSG).filter((id) => PSG[id].svg).forEach((id) => assert.ok(/số liệu tự đặt/.test(PSG[id].title), id + ": số liệu của biểu đồ tự đặt"));
// không dùng văn bản đọc của sách (Ngữ văn 10 tập hai Bài 6–9, cả Thực hành đọc, bài viết tham khảo, Ôn tập học kì II)
const VB_SACH = ["Bình Ngô đại cáo", "Bảo kính cảnh giới", "Dục Thuý sơn", "Ngôn chí", "Bạch Đằng hải khẩu", "Người cầm quyền khôi phục uy quyền", "Dưới bóng hoàng lan",
  "Một chuyện đùa nho nhỏ", "Con khướu sổ lồng", "Sự sống và cái chết", "Nghệ thuật truyền thống của người Việt", "Phục hồi tầng ozone", "Tính cách của cây", "Về chính chúng ta",
  "Con đường không chọn", "Một đời như kẻ tìm đường", "Mãi mãi tuổi hai mươi", "Hãy đam mê, hãy dại khờ", "Vật liệu thông minh", "80 năm nhìn lại", "cố đô Hoa Lư", "Ba Vì"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
kho.forEach((q) => VB_SACH.forEach((v) => assert.ok(![q.q, q.x].concat(q.o || []).join(" ").includes(v), `${ten.get(q)} nhắc văn bản của sách: ${v}`)));
// tiếng Việt: ba chủ đề ôn đúng chữ của kho giữa kì II (mỗi chủ đề một câu mỗi đề) và «Sử dụng phương tiện phi ngôn ngữ» (gộp hai bài Thực hành tiếng
// Việt của Bài 8, 9; câu nào cũng có hình)
const PN = "Sử dụng phương tiện phi ngôn ngữ", ON = ["Từ Hán Việt", "Biện pháp chêm xen", "Biện pháp liệt kê"];
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), ON.concat([PN]), "chủ đề tiếng Việt: ba chủ đề ôn, rồi phương tiện phi ngôn ngữ");
ON.forEach((t) => { assert.ok(TG.includes(t), t + ": đúng chữ chủ đề của kho giữa kì II"); assert.equal(sum(M[t]), 1, t + ": mỗi đề một câu"); });
assert.ok(kho.filter((q) => q.topic === PN).every((q) => q.type === "mc" && q.svg), PN + ": câu nào cũng có hình");
assert.ok(kho.filter((q) => q.svg).every((q) => q.topic === PN), "chỉ câu phương tiện phi ngôn ngữ có hình riêng");
// chủ đề đủ câu để ôn riêng: mỗi chủ đề của ma trận (trừ Viết) từ 10 câu chấm tự động trong các kho Ngữ văn 10 (cả kho giữa kì II)
const VAN10 = BANKS.filter((b) => b.file === "10-van.js");
const cauVan10 = VAN10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
TOPICS.filter((t) => t !== "Viết").forEach((t) => assert.ok(cauVan10.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": từ 10 câu chấm tự động trong các kho Ngữ văn 10"));
assert.ok(kho.filter((q) => q.topic === PN).length >= 10, PN + ": kho này có từ 10 câu");
// câu Viết: chỉ tự luận, tự chấm 4 điểm, đủ bốn kiểu bài Viết của Bài 6–9 (Đề 1 nội quy, Đề 2 bài luận về bản thân, hai câu riêng Bài 6, 7)
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25");
  assert.ok(/khoảng (300|600) chữ/.test(q.q), "câu Viết ghi độ dài: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
const KIEU = [[6, /trình bày quan điểm của mình về .*bài nghị luận/], [7, /^Hãy phân tích, đánh giá nhân vật và chủ đề của một truyện ngắn/], [8, /viết một văn bản nội quy \(khoảng 300 chữ\)/], [9, /viết bài luận \(khoảng 600 chữ\)/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.equal(viet.length, 4, "bốn câu Viết");
const kieuCua = (q) => KIEU.find(([, re]) => re.test(q.q))[0];
assert.deepEqual([S.de1, S.de2].map((id) => kieuCua(viet.find((q) => q.src === id))), [8, 9], "câu Viết của hai đề cố định: Bài 8, Bài 9");
assert.ok(viet.filter((q) => q.src === S.pool).every((q) => [6, 7].includes(kieuCua(q))), "hai câu Viết riêng: Bài 6, Bài 7");
// vấn đề nghị luận xã hội, đề tài Viết không trùng các đề Viết của kho giữa kì II, của Ôn tập học kì II trong sách
["hoạt động vì cộng đồng", "Tình thế lựa chọn khó khăn", "không gian sinh hoạt cộng đồng", "trưởng ban truyền thông"].forEach((k) => viet.forEach((q) => assert.ok(!q.q.includes(k), "đề Viết trùng đề tài: " + k)));
// note: phạm vi, nhắc trường chỉ kiểm tra Bài 8–9; lớp 10 không thuộc Thông tư 89/2026 nên không có câu về đề chung của Sở
assert.ok(/^Cuối năm học \(Bài 6–9, trọng tâm Bài 8–9\)/.test(p.note) && /Trường chỉ kiểm tra Bài 8–9 thì đối chiếu đề cương của trường/.test(p.note) && !/Sở GD&ĐT/.test(p.note), p.id + ": note ghi phạm vi, nhắc trường chỉ kiểm tra Bài 8–9");
[d1, d2].forEach((b) => {
  assert.ok(/^Cuối năm học \(Bài 6–9, trọng tâm Bài 8–9\)/.test(b.note) && /10 câu mức Biết, 8 câu mức Hiểu, 7 câu mức Vận dụng/.test(b.note), b.id + ": note ghi phạm vi, ma trận");
  assert.ok(/Trường chỉ kiểm tra Bài 8–9 thì đối chiếu đề cương của trường/.test(b.note), b.id + ": note nhắc trường chỉ kiểm tra Bài 8–9");
  assert.ok(!/Sở GD&ĐT/.test(b.note) && !/Có lời giải từng câu/.test(b.note), b.id + ": không có câu về đề chung của Sở, không ghi «Có lời giải từng câu» (UX24)");
});
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "ck2-l10");
  assert.ok(k, "có kì thi ck2-l10");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "ck2-l10 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–9, trọng tâm Bài 8–9\./.test(k.scope), "phạm vi của ck2-l10 ghi Ngữ văn Bài 6–9, trọng tâm Bài 8–9");
}
// không viết theo đơn vị hành chính cũ
kho.forEach((q) => assert.ok(!/(^|[^\p{L}])huyện([^\p{L}]|$)|63 tỉnh/u.test([q.q, q.x].concat(q.o || [], q.p ? [PSG[q.p].text] : []).join(" ")), "đơn vị hành chính cũ: " + ten.get(q)));

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.every((q) => ["mc", "tf4", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|câu) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại (mỗi đề và cả kho), hai loại cộng lại không ít hơn một phần sáu
const hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const daiNgan = (qs) => [qs.filter((q) => hon(q, (a, b) => a > b)).length, qs.filter((q) => hon(q, (a, b) => a < b)).length];
const [dai, ngan] = daiNgan(mc);
[[mc, "kho"], ...[S.de1, S.de2, S.pool].map((id) => [mc.filter((q) => q.src === id), id])].forEach(([qs, at]) => {
  const [a, b] = daiNgan(qs);
  assert.ok(a <= qs.length / 3 && b <= qs.length / 3, `${at}: đáp án là lựa chọn dài nhất ở ${a}, ngắn nhất ở ${b}/${qs.length} câu nhiều lựa chọn`);
  assert.ok(a + b >= qs.length / 6, `${at}: đáp án là lựa chọn dài nhất hay ngắn nhất ở dưới một phần sáu (${a + b}/${qs.length}) số câu nhiều lựa chọn`);
});
// nhãn chủ đề hiện trên câu: đáp án không là lựa chọn duy nhất có chữ của nhãn (Rút ra N6)
const khongDau0 = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
mc.forEach((q) => {
  const w = khongDau0(q.topic).split(/[^a-z0-9]+/).filter((x) => x.length > 1), cap = [];
  for (let i = 0; i + 1 < w.length; i++) cap.push(w[i] + " " + w[i + 1]);
  cap.forEach((c) => { const co = q.o.map((o) => " " + khongDau0(o).replace(/[^a-z0-9]+/g, " ") + " ").map((o) => o.includes(" " + c + " ")); assert.ok(!(co[0] && co.filter(Boolean).length === 1), `chỉ đáp án có chữ «${c}» của nhãn chủ đề: ${ten.get(q)}`); });
});
// ba lựa chọn sai cùng mở đầu bằng một chữ mà đáp án đúng không có
mc.forEach((q) => { const dau = (o) => tieng(o.toLowerCase())[0], sai = q.o.slice(1).map(dau); assert.ok(!(new Set(sai).size === 1 && dau(q.o[0]) !== sai[0]), "ba lựa chọn sai cùng mở đầu: " + ten.get(q)); });

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = VAN10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 500; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, M[t][0], t + ": số đoạn rút");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
assert.equal(seen.size, kho.length, "500 lần rút thử phải gặp đủ câu của kho");
// học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó (Rút ra N12)
[S.de1, S.de2].forEach((lam) => {
  const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    assert.ok(d.questions.every((q) => q.src !== lam), `đã làm hết ${lam} thì không rút lại câu của đề đó`);
  }
});
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 10; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc đi trọn
// (nhiều nhất một đoạn lấy một phần)
const VAN10_DE = VAN10.filter((b) => !b.pool || b.questions.some((q) => q.src === b.id));
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN10, t, { id: "chu-de", title: t });
  const co = cauVan10.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho Ngữ văn 10 có ${co} câu`);
  assert.equal(tb.n, Math.min(co, Quiz.TOPIC_N), `Ôn chủ đề «${t}»: rút ${Math.min(co, Quiz.TOPIC_N)} câu`);
  for (let k = 0; k < 40; k++) {
    const d = Quiz.draw(tb);
    assert.equal(d.notes.length, 0, `Ôn chủ đề «${t}»: rút có ghi chú`);
    assert.equal(d.questions.length, tb.n);
    const ps = [...new Set(d.questions.filter((q) => q.p).map((q) => q.p))];
    const motPhan = ps.filter((pp) => d.questions.filter((q) => q.p === pp).length < tb.questions.filter((q) => q.p === pp).length);
    assert.ok(motPhan.length <= 1 && ps.length <= Math.ceil(Quiz.TOPIC_N / 3), `Ôn chủ đề «${t}»: ${ps.length} đoạn, ${motPhan.length} đoạn lấy một phần`);
  }
});
assert.ok(VAN10_DE.length >= 6, "có kho giữa kì II và kho cuối năm");

/* ---------- dò lộ đáp án giữa hai câu hiện cùng lúc ----------
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề; đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề, và mọi cặp câu cùng
   chủ đề của kho này với kho giữa kì II (đề “Ôn chủ đề” rút chung). Đáp án tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả
   đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc
   (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type !== "mc") return [];
  const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " ");
  return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2);
};
const PSG2 = Object.assign({}, gk2[0].passages, gk2[1].passages, gk2[2].passages);
const psgCua = (q) => (/^van10-gk2-/.test(q.src) ? PSG2[q.p] : PSG[q.p]);
const khoGK2 = gk2[2].questions;
const ten2 = new Map(khoGK2.map((q) => [q, "gk2:" + q.src.replace("van10-gk2-", "") + "#" + (khoGK2.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tenAll = (q) => ten.get(q) || ten2.get(q);
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van10-ck2-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const pb = b.p ? psgCua(b) : null;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(pb && b.p !== a.p ? [pb.title + " " + pb.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, tenAll, LOI_DAN).concat(TOPICS.filter((t) => TG.includes(t) && t !== "Viết")
  .flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(khoGK2.filter((q) => q.topic === t)), tenAll).filter((s) => /gk2:/.test(s))));
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + [...new Set(lo)].map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual([...new Set(lo)], DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = motCau("con đường làng chia đôi ở đâu"), b = motCau("Câu nào dưới đây KHÔNG có thành phần chêm xen");
  const gia = Object.assign({}, b, { x: b.x + " Như cây đa ở gốc gạo đầu làng." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: ở gốc gạo"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho Ngữ văn 9, 12 và kho Ngữ văn 10 giữa kì II: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|12)-van\.js$/.test(b.file) || /^van10-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  assert.ok(khac.some((x) => /^van9-/.test(x.id)) && khac.some((x) => /^van12-/.test(x.id)) && khac.some((x) => /^van10-gk2-/.test(x.id)), "có kho Ngữ văn 9, 12, kho Ngữ văn 10 giữa kì II");
  // gần trùng (Rút ra N25; như tests/van10-gk2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "dưới đây", "đoạn trích", "đoạn truyện", "người viết", "người kể chuyện", "từ hán việt", "chêm xen", "liệt kê",
    "ngũ ngôn bát cú đường luật", "thất ngôn tứ tuyệt", "lục bát", "thể thơ", "biểu đồ", "sơ đồ", "văn bản thông tin", "bản tin", "khoảng 600 chữ", "số liệu tự đặt"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tatCa.length)); };
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return khac.map((o) => { const d = capAm(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 9, 12, kho Ngữ văn 10 giữa kì II");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 12, kho giữa kì II: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Nguyễn Trãi", "Ức Trai thi tập", "Quốc âm thi tập", "Lê Minh Châu", "Phạm Thu Hà", "Hướng Dương", "Tân Hưng", "Trần Văn Lực", "Nguyễn Thị Hoa", "Các-lơ phôn Phrít-sơ", "Karl von Frisch",
  "Thương Lang", "Đông Hoa", "Tiêu quan"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, khái niệm của Tri thức ngữ văn
// Bài 6–9): thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "truyện ngắn người soạn viết", "dịch nghĩa của người soạn", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây", "có tác dụng gì",
  "Dành còn để trợ dân này", "Quyền năng của người kể chuyện", "Thế giới đa dạng của thông tin", "Hành trang cuộc sống", "Từ Hán Việt", "Biện pháp chêm xen", "Biện pháp liệt kê",
  "Sử dụng phương tiện phi ngôn ngữ", "phương tiện phi ngôn ngữ", "văn bản nội quy", "bài luận về bản thân", "văn bản thông tin", "người kể chuyện ngôi thứ nhất",
  "người kể chuyện ngôi thứ ba", "lời người kể chuyện", "lời nhân vật", "điểm nhìn", "Ngũ ngôn bát cú Đường luật", "Thất ngôn tứ tuyệt", "số liệu tự đặt"];
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), m = Math.max(0, w.length - k + 1), H = new Float64Array(m);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < m; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((c) => " " + boDau(c) + " ").sort((a, b) => b.length - a.length);
// bỏ dấu, bỏ câu trích, thay cụm chung bằng dấu ngăn, gộp tên riêng nhiều chữ thành một từ, gộp nguyên âm (chữ OCR hay đọc sai dấu, nguyên âm)
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((c) => { while (t.includes(c)) t = t.replace(c, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
// chuỗi k từ (không qua dấu ngăn), ít nhất 5 từ có chữ cái
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-10-tap-1/.test(f)) && SACH.some((f) => /ngu-van-10-tap-2/.test(f)), "OnUp-Book có Ngữ văn 10 hai tập");
  // Ngữ văn 10 hai tập trước tiên, rồi mọi cuốn
  const doc = (fs2) => " " + fs2.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const nv10 = doc(SACH.filter((f) => /ngu-van-10-tap-/.test(f))), sach = doc(SACH);
  const bao = (k, s) => kho.flatMap((q) => truong(q).flatMap((x) => chuoi(x, k).filter((c) => traChu.co(s, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6, sach))].join("\n"));
  assert.deepEqual([...new Set(bao(8, nv10))], [], "chuỗi 8 từ trùng chữ của Ngữ văn 10");
  assert.deepEqual([...new Set(bao(8, sach))], [], "chuỗi 8 từ trùng chữ của sách");
  // các bài thơ không có trong sách nào ở OnUp-Book (tìm câu thơ đặc trưng sau khi bỏ dấu)
  const tho = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Bóng cả nhờ còn rợp đến dân", "Mãn giang hà xứ hưởng đông đinh", "Tây tân sơ nghĩ trạo", "Thiên trường nhạn ảnh cô"].forEach((c) => assert.ok(!tho.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van10-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code (" + HINH.length + " hình đọc lại); kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN10 CK2 OK");
