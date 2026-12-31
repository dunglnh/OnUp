/* Tự thử các công cụ làm đề (tests/README.md, mục 1), không cần trình duyệt: node tests/thu-cong-cu.js → in CONG CU OK.
   - xem-chu-de.js, tim.js, phu-sach.js chạy được và tìm đúng chỗ đã biết;
   - ghep-de.js --xuat một đề có sẵn ra nháp; soat-nhap.js với nháp đó không báo lỗi; ghep-de.js --thu với nháp đó: đề, dòng danh mục không đổi;
   - nháp dạng đề soạn theo đề kiểm tra chung của Sở (Phiên K6: “… · Theo đề Hà Nội 2025”, mã “…-ck1-hn2025”, có pts): soat-nhap.js nhận tên,
     mã đúng, báo khi thiếu pts, nơi lạ, mã lệch nơi, lệch năm; ghep-de.js --thu nhận (thêm đề, dòng danh mục, gắn kì thi);
   - nhóm chủ đề (Phiên K8; bảng ONTAP_TOPIC_GROUPS): xem-chu-de.js in số câu từng nguồn của nhóm, chủ đề còn dưới 10 câu; tìm bằng tên nhóm thì in cả câu
     của file lớp dưới;
   - nháp đề chỉ góp câu cho “Ôn chủ đề” (topicOnly, Phiên K8): soat-nhap.js nhận tên “… · Câu ôn thêm”, mã “…-them”, không đòi số phút, lời dặn, kì thi;
     báo khi mã lệch tên, có số phút, có kì thi, có câu tự luận; dò lộ cả giữa các chủ đề cùng nhóm (Xem); ghep-de.js ghép vào bản chép của repo: dòng danh mục có topicOnly: true, danh mục chủ đề
     đếm thêm câu của đề, tests/kiem-tra-de.js nhận; xuất lại ra đúng nháp;
   - cài lỗi vào nháp (lộ đáp án, đáp án dài hơn hẳn, điểm sai, kiểu Đ/S lặp, câu trùng kho, nhắc vị trí phương án, mức sai, cách hỏi chung
     trùng câu của kho môn khác, câu chép sách) rồi soát lại: mỗi lỗi phải được báo đúng nhóm;
   - kho Tiếng Anh 7 (hai đề cố định và đề ngẫu nhiên có đoạn đọc) xuất ra nháp rồi soát: lời dặn chuẩn và tên đoạn đọc không làm mục “kho
     khác” báo nhầm (Phiên N7-ck1-khtn), ghép thử không đổi; câu chép câu của kho Tiếng Anh 9 (phần sau lời dặn) thì vẫn báo;
   - ghep-de.js với đề của một file câu hỏi mới (ghép vào bản chép của repo ở thư mục tạm): dòng danh mục đứng sau dòng cuối cùng không phải đề
     thử nghiệm, giữ thứ tự của nháp, đề thử nghiệm vẫn là dòng cuối danh mục (Phiên N7-ck1-tin-congnghe);
   - mục “kho khác” của soat-nhap.js tìm script giữ kho theo tên file, nên tên của mọi script so chuỗi 8 từ với kho khác phải cho ra mã kho có
     trong danh mục (Phiên 9ah, L67); script khai SO_KHO thì lấy kho ở hằng đó (Phiên BS6-hk1-lsdl-a);
   - tên kho, tên cuốn gõ sai: tim.js, xem-chu-de.js, phu-sach.js, soat-nhap.js báo rõ, gợi ý tên gần đúng, thoát mã khác 0 (Phiên 9aj, L69);
   - bước so trùng của script (Phiên 9am, L77; tests/doc-script.js): của script nào cũng chạy riêng được, trên kho đang có không báo gì; cài câu trùng vào đề
     của kho script và của kho khác (câu ví dụ, đáp án dùng lại khác chủ đề: PR #543; chuỗi 6 từ trùng đề bài khối khác: PR #546; dòng ghi tên, năm sinh, năm
     mất của tác giả: PR #524) thì soat-nhap.js báo đúng những dòng script thật báo, không thiếu, không thừa; kho để nguyên thì không báo;
   - cụm bỏ qua của script giữ kho khác: câu trùng tests/toan9-vao10.js chỉ ở cụm chung của nó (danh sách tên CUM_CHUNG: PR #575) thì không báo, trùng thật thì
     vẫn báo;
   - BUOC của tests/e2e.js (Phiên 9am, L78; tests/chay-buoc.js): cắt riêng được từng bước, số dòng giữ nguyên, tên gõ sai thì báo.
   - tests/luat-kho.js (Phiên RS6-2): kho GDCD 6 giữa kì II không lỗi; cài lỗi (đáp án dài hơn hẳn, dài nhất ở quá nhiều câu, ba lựa chọn sai cùng mở đầu, kiểu
     Đ/S, dấu thanh cũ, xưng “em”, nhắc phương án A, lời giải câu này nói đáp án câu kia, chép câu của kho khác) thì báo đúng lỗi đó.
   - tests/doc-ta.js (Phiên RS6-2): câu phát âm, trọng âm, dạng của từ, điểm ngữ pháp, chữ trích đoạn đọc viết đúng thì qua, viết sai thì báo.
   - tests/doc-tu.js (Phiên RS6-2): từ láy, từ ghép, cụm từ, trạng ngữ, chữ trích, thứ tự sự việc, thang chấm viết đúng thì qua, viết sai thì báo.
   - tests/doc-tv4.js (Phiên RS4-1): thành phần câu, loại trạng ngữ, kiểu câu, dấu ngoặc kép, tên cơ quan, chính tả, đọc hiểu, câu Viết viết đúng thì qua, viết sai thì báo.
   Đề dùng để thử: Lịch sử 12 · Thi thử tốt nghiệp · Đề 8 (đã qua tests/lichsu12-tn.js và mọi script khác); không ghi gì vào repo.
   tests/chay-mon.js chạy cả script này (Phiên 9ah). */
"use strict";
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn, spawnSync } = require("child_process");
const D = require("./de-chung.js"), S = require("./doc-script.js"), N = require("./nap-de.js");

const ROOT = D.ROOT, MA = "lichsu12-tn-de8", MON = "tests/lichsu12-tn.js";
const chay = (f, args) => { const r = spawnSync(process.execPath, [path.join(__dirname, f)].concat(args), { cwd: ROOT, encoding: "utf8", maxBuffer: 64 << 20 }); return { ma: r.status, ra: (r.stdout || "") + (r.stderr || "") }; };
const tam = fs.mkdtempSync(path.join(os.tmpdir(), "onup-thu-"));
(async () => {
try {
  // script giữ kho, tìm theo tên file (mục “kho khác” của soat-nhap.js)
  const maKho = new Set(D.kho().map((b) => D.kiCua(b.id)));
  assert.deepEqual(D.scriptSoKho().flatMap((s) => s.giu.filter((k) => !maKho.has(k)).map((k) => `tests/${s.f}: không có kho ${k}`)), [], "tên script không cho ra mã kho: đổi tên script hoặc sửa scriptSoKho của tests/de-chung.js");
  // script khai SO_KHO thì lấy hằng đó thay cho tên file: ta-lsdl-tin6-gk1.js không so kho Tiếng Anh 6, lsdl-tin6-ck1.js so cả kho GDCD 6
  const giuCua = (f) => (D.scriptSoKho().find((s) => s.f === f) || { giu: [] }).giu;
  assert.ok(giuCua("ta-lsdl-tin6-gk1.js").includes("lsdl6-gk1") && !giuCua("ta-lsdl-tin6-gk1.js").includes("ta6-gk1") && giuCua("lsdl-tin6-ck1.js").includes("gdcd6-ck1"), "scriptSoKho đọc hằng SO_KHO của script");
  // script theoso-… giữ đúng các đề soạn theo đề của Sở của môn, kì đó, không giữ kho cùng kì (Phiên N9-dc1-toan)
  assert.ok(["toan9-ck1-hn2026", "toan9-ck1-hcm2026"].every((k) => giuCua("theoso-toan9-ck1.js").includes(k)) && !giuCua("theoso-toan9-ck1.js").includes("toan9-ck1") && giuCua("toan9-ck1.js").join() === "toan9-ck1", "scriptSoKho: tên theoso-… cho ra mã đề theo đề của Sở");
  // công cụ xem, tìm
  let r = chay("xem-chu-de.js", ["12-lichsu.js"]);
  assert.equal(r.ma, 0, r.ra); assert.ok(/Liên hợp quốc/.test(r.ra), "xem-chu-de.js: bảng chủ đề có “Liên hợp quốc”");
  r = chay("xem-chu-de.js", ["12-lichsu.js", "Liên hợp quốc", "--giai"]);
  assert.equal(r.ma, 0, r.ra); assert.ok(/lichsu12-tn-de\d+#\d+/.test(r.ra) && /\n {4}x: /.test(r.ra), "xem-chu-de.js: câu của chủ đề kèm lời giải");
  // nhóm chủ đề (Phiên K8): bảng của cả file có số câu từng nguồn của nhóm; tìm bằng tên nhóm thì in cả câu ở file lớp dưới
  const nhomHoa = N.napNhom()["12-hoahoc.js"].find((g) => /Nitrogen/.test(g.t)), nguonHoa = nhomHoa.from[0];
  r = chay("xem-chu-de.js", ["12-hoahoc.js"]);
  assert.equal(r.ma, 0, r.ra); assert.ok(r.ra.includes(`\n   ${N.khoChuDe(D.kho(), N.napQuiz(), N.napNhom(), "12-hoahoc.js", nhomHoa.t).bank.questions.length}  ${nhomHoa.t}\n`) && r.ra.includes(`${nguonHoa[0]} “${nguonHoa[1]}” `), "xem-chu-de.js: nhóm chủ đề, số câu từng nguồn:\n" + r.ra);
  r = chay("xem-chu-de.js", ["12-hoahoc.js", nhomHoa.t]);
  assert.equal(r.ma, 0, r.ra); assert.ok(r.ra.includes(`=== ${nhomHoa.t} · `) && r.ra.includes(`=== ${nguonHoa[0]} · ${nguonHoa[1]} · `) && /hoahoc11-[a-z0-9-]+#\d+/.test(r.ra), "xem-chu-de.js: tìm bằng tên nhóm in cả câu của file lớp dưới:\n" + r.ra.slice(0, 2000));
  r = chay("tim.js", ["Tuần lễ vàng", "--kho", "12-lichsu.js", "--chi-kho"]);
  assert.equal(r.ma, 0, r.ra); assert.ok(r.ra.includes(MA + "#23"), "tim.js: thấy “Tuần lễ vàng” ở câu 23 Đề 8");
  // tên kho gõ sai: báo rõ, kèm tên gần đúng, thoát mã khác 0, không in “Kho: 0 chỗ” như đã tìm mà không thấy (Phiên 9aj, L69)
  r = chay("tim.js", ["Tuần lễ vàng", "--kho", "khongco.js", "--chi-kho"]);
  assert.ok(r.ma !== 0 && r.ra.includes("Không có kho nào tên “khongco.js”") && !/\d chỗ/.test(r.ra), "tim.js: --kho không khớp kho nào thì báo rõ, thoát mã khác 0:\n" + r.ra);
  ["tim.js", "xem-chu-de.js"].forEach((f) => { r = chay(f, f === "tim.js" ? ["Tuần lễ vàng", "--kho", "lichsu12.js"] : ["lichsu12.js"]);
    assert.ok(r.ma !== 0 && /Không có kho nào tên “lichsu12\.js”[^\n]*Gần đúng: 12-lichsu\.js/.test(r.ra), f + ": gõ lichsu12.js thì gợi ý 12-lichsu.js:\n" + r.ra); });
  if (D.coSach()) {
    r = chay("tim.js", ["Tuần lễ vàng", "--sach", "lichsu12"]);
    assert.ok(r.ma !== 0 && /Không có cuốn sách nào tên “lichsu12”[^\n]*Gần đúng: lop-12\/lich-su-12/.test(r.ra), "tim.js: --sach không khớp cuốn nào thì báo rõ:\n" + r.ra);
    r = chay("soat-nhap.js", ["nhap.js", "--sach", "lichsu12"]);
    assert.ok(r.ma !== 0 && r.ra.includes("Không có cuốn sách nào tên “lichsu12”"), "soat-nhap.js: --sach không khớp cuốn nào thì dừng, không bỏ qua bước so với sách:\n" + r.ra);
    r = chay("phu-sach.js", ["lop-12/lich-su-12", "khongco.js"]);
    assert.ok(r.ma !== 0 && r.ra.includes("Không có kho nào tên “khongco.js”"), "phu-sach.js: tên kho sai thì báo rõ, không in độ phủ 0%:\n" + r.ra);
    r = chay("tim.js", ["Tuần lễ vàng", "--sach", "lich-su-12", "--chi-sach"]);
    assert.equal(r.ma, 0, r.ra); assert.ok(/lop-12\/lich-su-12 · trang in \d+/.test(r.ra), "tim.js: thấy “Tuần lễ vàng” trong Lịch sử 12");
    r = chay("phu-sach.js", ["lop-12/lich-su-12", "12-lichsu.js", "--it", "3"]);
    assert.equal(r.ma, 0, r.ra); assert.ok(/Bài 1\. Liên hợp quốc/.test(r.ra), "phu-sach.js: độ phủ theo bài của mục lục");
    r = chay("phu-sach.js", ["lop-12/lich-su-12", "--doc", "8"]);
    assert.equal(r.ma, 0, r.ra); assert.ok(/page-\d+; ảnh: /.test(r.ra), "phu-sach.js --doc in một trang");
  }

  // xuất, soát, ghép thử: không lỗi, không đổi
  r = chay("ghep-de.js", ["--xuat", MA]);
  assert.equal(r.ma, 0, r.ra);
  const goc = path.join(tam, "goc.js");
  fs.writeFileSync(goc, r.ra);
  const soat = (f) => chay("soat-nhap.js", [f, "--mon", MON]);
  r = soat(goc);
  assert.equal(r.ma, 0, "soat-nhap.js báo lỗi ở đề đã qua mọi script:\n" + r.ra);
  assert.ok(/Không có lỗi/.test(r.ra) && /bước so trùng của \d+ script \(/.test(r.ra), r.ra);
  r = chay("ghep-de.js", [goc, "--thu"]);
  assert.equal(r.ma, 0, r.ra);
  assert.ok(r.ra.includes(MA + ": đề trong data/banks/12-lichsu.js không đổi") && r.ra.includes(MA + ": dòng danh mục không đổi"), "ghep-de.js --thu với nháp xuất ra: không đổi\n" + r.ra);

  // đề soạn theo đề kiểm tra chung của Sở (Phiên K6): năm nháp chép ba câu đầu của đề trên, chỉ xét lời báo về tên, mã, pts
  const so = [["ck1-hn2025", "Cuối kì I · Theo đề Hà Nội 2025"], ["ck2-hcm2025", "Cuối năm · Theo đề TP.HCM 2025", { pts: undefined }, "luôn là đề tính điểm"], ["gk1-dn2025", "Giữa kì I · Theo đề Đà Nẵng 2025", {}, "phải đúng dạng"],
    ["ck1-hcm2025", "Cuối kì I · Theo đề Hà Nội 2025", {}, "không khớp tên"], ["gk2-hn2024", "Giữa kì II · Theo đề Hà Nội 2025", {}, "không khớp tên"]];
  const deSo = so.map(([ma, ten, doi]) => Object.assign(JSON.parse(JSON.stringify(require(goc))), { id: "lichsu12-" + ma, title: "Lịch sử 12 · " + ten, ki: ["ck1-l12"] }, doi)).map((x) => Object.assign(x, { questions: x.questions.slice(0, 3) }));
  const nhapSo = path.join(tam, "so.js"), viet = (ds) => fs.writeFileSync(nhapSo, "module.exports = " + JSON.stringify(ds) + ";\n");
  viet(deSo);
  r = chay("soat-nhap.js", [nhapSo, "--khong-sach", "--het"]);
  so.forEach(([ma, , , cum]) => {
    const phan = r.ra.split("\n=== ").find((x) => x.startsWith("lichsu12-" + ma + " ")) || "", bao = phan.split("\n").filter((l) => /\[cấu trúc\] (?:tên|mã đề|đề) /.test(l));
    assert.ok(phan && (cum ? bao.length === 1 && bao[0].includes(cum) : !bao.length), `soat-nhap.js, đề theo đề của Sở ${ma}: ${cum ? "cần báo “" + cum + "”" : "tên, mã đúng không bị báo"}, đang có:\n${bao.join("\n") || "(không có)"}`);
  });
  viet(deSo.slice(0, 1));
  r = chay("ghep-de.js", [nhapSo, "--thu"]);
  assert.equal(r.ma, 0, r.ra);
  ["thêm đề vào data/banks/12-lichsu.js", "thêm dòng danh mục (n: 3)", "gắn vào banks của kì thi ck1-l12"].forEach((x) => assert.ok(r.ra.includes("lichsu12-ck1-hn2025: " + x), "ghep-de.js --thu với đề theo đề của Sở: " + x + "\n" + r.ra));

  // đề chỉ góp câu cho “Ôn chủ đề” (topicOnly, Phiên K8): năm nháp chép ba câu trắc nghiệm của đề trên (đề bài thêm số thứ tự), chỉ xét lời báo về tên, mã, trường
  const cauGop = require(goc).questions.filter((q) => q.type === "mc").slice(0, 3).map((q, i) => { const x = Object.assign({}, q, { q: `(Câu ôn thêm ${i + 1}) ${q.q}` }); delete x.pt; delete x.part; return x; });
  const deGop = (doi) => Object.assign({ id: "lichsu12-tn-them", title: "Lịch sử 12 · Thi thử tốt nghiệp · Câu ôn thêm", grade: 12, subject: "Lịch sử", file: "12-lichsu.js", topicOnly: true, questions: cauGop }, doi);
  const thuGop = [[{}], [{ id: "lichsu12-vao10-them" }, "không khớp tên"], [{ id: "lichsu12-gk1-them", title: "Lịch sử 12 · Giữa kì I · Câu ôn thêm", minutes: 45 }, "không có minutes"],
    [{ id: "lichsu12-ck2-them", title: "Lịch sử 12 · Cuối năm · Câu ôn thêm", ki: ["ck2-l12"] }, "không gắn kì thi"],
    [{ id: "lichsu12-gk2-them", title: "Lịch sử 12 · Giữa kì II · Câu ôn thêm", questions: cauGop.concat({ topic: cauGop[0].topic, type: "essay", q: "Viết đoạn văn ngắn.", rubric: [{ c: "Đủ ý", p: 1 }], x: "Gợi ý.", lv: 3 }) }, "không có câu tự luận"]];
  viet(thuGop.map(([doi]) => deGop(doi)));
  r = chay("soat-nhap.js", [nhapSo, "--khong-sach", "--het"]);
  thuGop.forEach(([doi, cum]) => {
    const ma = deGop(doi).id, phan = r.ra.split("\n=== ").find((x) => x.startsWith(ma + " ")) || "", bao = phan.split("\n").filter((l) => /\[cấu trúc\]/.test(l));
    assert.ok(phan && (cum ? bao.length === 1 && bao[0].includes(cum) : !bao.length), `soat-nhap.js, đề topicOnly ${ma}: ${cum ? "cần báo “" + cum + "”" : "không báo gì về cấu trúc"}, đang có:\n${bao.join("\n") || "(không có)"}`);
  });

  // dò lộ giữa các chủ đề cùng nhóm (Phiên K8): câu nháp ở chủ đề t của nhóm, lời giải chép đáp án của một câu ở file lớp dưới góp cho nhóm: ghi ở Xem, không là Lỗi
  const nhomSu = N.napNhom()["12-lichsu.js"].find((g) => g.from.some((y) => y[0] !== "12-lichsu.js")), nguonSu = nhomSu.from.find((y) => y[0] !== "12-lichsu.js");
  const cauDuoi = D.cacCau().find((e) => e.b.file === nguonSu[0] && N.gopChuDe(e.q.topic) === N.gopChuDe(nguonSu[1]) && e.q.type === "mc" && e.q.o[0].split(/\s+/).length > 5 && !/\d/.test(e.q.o[0]));
  viet([deGop({ questions: [Object.assign({}, cauGop[0], { topic: nhomSu.t, x: `Vì ${cauDuoi.q.o[0]}.` })] })]);
  r = chay("soat-nhap.js", [nhapSo, "--khong-sach", "--het"]);
  const xemSu = r.ra.split(/\nXem \(\d+\):\n/)[1] || "", dongSu = `[dò lộ] lichsu12-tn-them#1 → ${cauDuoi.ma} (đáp án`;
  assert.ok(xemSu.split("\n").some((l) => l.includes(dongSu) && l.includes("cùng nhóm 12-lichsu.js “" + nhomSu.t + "”")), `soat-nhap.js: dò lộ cùng nhóm chủ đề, cần dòng “${dongSu} …” ở mục Xem:\n` + r.ra.slice(0, 3000));

  // trong một đề topicOnly chỉ dò lộ giữa câu cùng chủ đề hay cùng nhóm (đề không bao giờ hiện cả đề; Phiên BS12-tn): lời giải câu 2 chép đáp án câu 1, hai chủ
  // đề không chung nhóm thì không báo, cùng chủ đề thì là Lỗi
  const nhomCuaCD = (t) => N.napNhom()["12-lichsu.js"].filter((g) => g.t === t || g.from.some((y) => y[0] === "12-lichsu.js" && N.gopChuDe(y[1]) === t)).map((g) => g.t);
  const cdSu = [...new Set(D.cacCau().filter((e) => e.b.file === "12-lichsu.js" && N.kiCuaDe(e.b.id) === "tn").map((e) => N.gopChuDe(e.q.topic)))], cd1 = cdSu[0], cd2 = cdSu.find((t) => t !== cd1 && !nhomCuaCD(t).some((g) => nhomCuaCD(cd1).includes(g)));
  viet([cd2, cd1].map((t, k) => deGop({ id: ["lichsu12-tn-them", "lichsu12-gk2-them"][k], title: `Lịch sử 12 · ${["Thi thử tốt nghiệp", "Giữa kì II"][k]} · Câu ôn thêm`, questions: [Object.assign({}, cauGop[0], { topic: cd1, o: cauDuoi.q.o }), Object.assign({}, cauGop[1], { topic: t, x: `Vì ${cauDuoi.q.o[0]}.` })] })));
  r = chay("soat-nhap.js", [nhapSo, "--khong-sach", "--het"]);
  assert.ok(cd2 && !r.ra.includes("[dò lộ] lichsu12-tn-them#2 → lichsu12-tn-them#1") && r.ra.includes("[dò lộ] lichsu12-gk2-them#2 → lichsu12-gk2-them#1"), `soat-nhap.js: đề topicOnly chỉ dò lộ giữa câu cùng chủ đề hay cùng nhóm (${cd1}; ${cd2}):\n` + r.ra.split("\n").filter((l) => l.includes("dò lộ")).slice(0, 12).join("\n"));

  // phần chung của các script môn về câu ôn thêm (tests/cau-them.js): đề thật qua được; đáp án sai, dòng dò lộ chưa xem, chủ đề còn dưới 10 câu, chữ sai quy ước thì
  // báo; luật lục bát, thơ tự do
  const { soatThem, loiLucBat, loiTuDo } = require("./cau-them.js"), khoSu = () => N.napDe().filter((b) => b.file === "12-lichsu.js" || (N.napNhom()["12-lichsu.js"] || []).some((g) => g.from.some((y) => y[0] === b.file)));
  const thuThem = (sua, doi) => { const BANKS = khoSu(), b = BANKS.find((x) => x.id === "lichsu12-tn-them"); if (sua) sua(b);
    return soatThem(Object.assign({ BANKS, ma: b.id, muc: [{ has: "Nhà mồ Ba Chúc", right: () => "Bảo vệ biên giới Tây Nam" }], daXem: ["biên giới tây", "giới tây nam"].map((x) => "lichsu12-tn-de7#15 → lichsu12-tn-them#1: " + x) }, doi)); };
  assert.equal(thuThem().so, 1, "cau-them.js: đề thật qua được");
  [["đáp án khác", null, { muc: [{ has: "Nhà mồ Ba Chúc", right: (q) => q.o[1] }] }], ["cần đúng một mục", null, { muc: [] }], ["cùng lượt", null, { daXem: [] }], ["chủ đề dưới 10 câu", (b) => { b.questions[0].topic = cd2; }],
    ["chữ viết khác quy ước", (b) => { b.questions[0].x += " Xem kỹ."; }], ["n bằng số câu", (b) => { b.questions.push(b.questions[0]); }], ["không có pt", (b) => { b.questions[0].pt = 1; }],
    ["lựa chọn, dạng câu", (b) => { b.questions[0].o[0] += " trong những năm cuối của thế kỉ trước"; }, { muc: [{ has: "Nhà mồ Ba Chúc", right: (q) => q.o[0] }] }]].forEach(([cum, sua, doi]) =>
    assert.throws(() => thuThem(sua, doi), (e) => String(e.message).includes(cum), `cau-them.js phải báo “${cum}”`));
  assert.equal(loiLucBat("Trăm năm trong cõi người ta,\nChữ tài chữ mệnh khéo là ghét nhau."), "");
  assert.deepEqual([loiLucBat("Trăm năm trong cõi người ta,\nChữ tài chữ mệnh khéo ghét nhau."), loiLucBat("Trăm năm trong cõi người ta,\nChữ tài chữ mệnh khéo mà ghen nhau thôi.") !== "", loiLucBat("Trăm năm trong cõi người ta,\nChữ tài chữ mệnh khéo sao ghét nhau.")],
    ["dòng 2 có 7 tiếng", true, "dòng 2 không vần với dòng trước"], "cau-them.js: luật lục bát");
  assert.ok(loiTuDo("một hai ba\nbốn năm sáu bảy\n\ntám chín\n\nmười một mười hai mười ba") === "" && loiTuDo("một hai ba\nbốn năm sáu") !== "", "cau-them.js: thơ tự do");
  // luật chung của kho viết trước khi môn có script riêng (tests/luat-kho.js, Phiên RS6-2): kho đang có không lỗi; cài lỗi nào vào câu của kho GDCD 6 giữa kì II thì báo lỗi đó
  const L = require("./luat-kho.js"), khoGD = () => L.moKho(N.napDe().filter((b) => /^[67]-gdcd\.js$/.test(b.file)), "gdcd6-gk2"), caLoi = (K) => L.loiLuaChon(K).loi.concat(L.loiDungSai(K), L.loiChu(K), L.loiDoan(K).loi);
  assert.deepEqual(caLoi(khoGD()), [], "luat-kho.js: kho GDCD 6 giữa kì II không lỗi");
  const loiCai = (doi) => { const K = khoGD(), truoc = L.doLo(K).concat(L.trungChuoi(K, 8, {})), q = K.cau.filter((x) => x.type === "mc"), t = K.cau.filter((x) => x.type === "tf4"); doi(q, t, K); return caLoi(K).concat(L.doLo(K), L.trungChuoi(K, 8, {})).filter((x) => !truoc.includes(x)).join("\n"); };
  [["đáp án đúng dài hơn hẳn", (q) => { q[0].o[0] += ", làm ai đi qua đó cũng phải dừng lại rồi tìm đường khác để đi cho an toàn"; }],
    ["ba lựa chọn sai cùng mở đầu bằng “Vì”", (q) => { q[0].o = ["Do trời mưa to", "Vì trời nắng to", "Vì trời đầy mây", "Vì trời trở gió"]; }],
    ["đáp án đúng dài nhất ở", (q) => { q.forEach((x) => { x.o = [x.o[0] + "…"].concat(x.o.slice(1).map((o) => o.slice(0, 12) + o.length)); }); }],
    ["bốn ý toàn Đ", (q, t) => { t[0].a = [true, true, true, true]; }], ["ý a của mọi câu bốn ý đều đúng", (q, t) => { t.forEach((x) => { x.a = [true].concat(x.a.slice(1)); }); }],
    ["viết kiểu cũ", (q) => { q[1].x += " Giữ gìn sức khỏe."; }], ["gọi người làm bài là “bạn”", (q) => { q[1].q += " Em sẽ làm gì?"; }], ["nhắc vị trí của phương án", (q) => { q[1].x += " Vậy phương án A đúng."; }],
    [": soạn sẵn sách", (q, t, K) => { K.tim("tiết kiệm sức lực").x += " Nên soạn sẵn sách vở từ hôm trước."; }],
    ["gdcd7-", (q, t, K) => { q[2].x += " " + K.BANKS.find((b) => b.id === "gdcd7-gk2-de1").questions[0].q; }]
  ].forEach(([cum, doi]) => assert.ok(loiCai(doi).includes(cum), `luat-kho.js phải báo “${cum}”`));
  {
    // phần Tiếng Anh (tests/doc-ta.js, Phiên RS6-2): câu đúng thì qua; đáp án phát âm sai, hai lựa chọn cùng hợp, phiên âm sai, hỏi lại một điểm ngữ pháp, dạng của từ sai, chữ trích không có trong đoạn thì báo
    const TA = require("./doc-ta.js"), AM = { ready: "ˈredi", team: "tiːm", beach: "biːtʃ", clean: "kliːn", head: "hed", machine: "məˈʃiːn", garden: "ˈɡɑːdn", kitchen: "ˈkɪtʃɪn", window: "ˈwɪndəʊ" };
    const khoTA = (ds) => ({ ma: "thử", p: { file: "thử" }, BANKS: [], cau: ds, d1: { questions: ds }, d2: { questions: [] }, ten: (q) => "de1#" + (ds.indexOf(q) + 1), doan: () => ({ text: "We swim in the sea." }) });
    const ea = (o, x) => ({ topic: "Pronunciation", type: "mc", q: "Which word has the letters ea pronounced differently from the others?", o, x }), xEa = "In ready /ˈredi/, the letters ea are pronounced /e/. In team, beach and clean, they are pronounced /iː/.";
    const un = (q, o) => ({ topic: "Unit 1 · Test", type: "mc", q, o, x: "" }), dien = (q, a) => ({ topic: "Unit 1 · Test", type: "fill", q: "Write the correct form of the verb in brackets. " + q, ans: [a], x: a + "." });
    assert.equal(TA.soatPhatAm(khoTA([ea(["ready", "team", "beach", "clean"], xEa), { topic: "Pronunciation", type: "mc", q: "Choose the word with a different stress pattern.", o: ["machine", "garden", "kitchen", "window"], x: "" }]), AM), 2);
    assert.equal(TA.soatDang(khoTA([dien("Last week, the bus ___ (stop) here.", "stopped"), dien("Did you ___ (swim) there?", "swim"), dien("If Nam ___ (not bring) it, we can't play.", "doesn't bring"), dien("This box is ___ (heavy) than that one.", "heavier")])), 4);
    [["đáp án khác kết quả tính lại", () => TA.soatPhatAm(khoTA([ea(["team", "ready", "beach", "clean"], xEa)]), AM)], ["đúng một lựa chọn hợp, có 0", () => TA.soatPhatAm(khoTA([ea(["ready", "team", "head", "clean"], xEa)]), AM)],
      ["khác bảng", () => TA.soatPhatAm(khoTA([ea(["ready", "team", "beach", "clean"], xEa.replace("ˈredi", "ˈriːdi"))]), AM)], ["lời giải nói “clean” có âm /e/", () => TA.soatPhatAm(khoTA([ea(["ready", "team", "beach", "clean"], "Ready and clean have the sound /e/.")]), AM)],
      ["hỏi lại điểm so", () => TA.soatDiem(khoTA([un("a ___", ["so"]), un("b ___", ["so"])]), { de1: { 1: "so", 2: "so" }, de2: {} })], ["đáp án khác kết quả tính lại", () => TA.soatDang(khoTA([dien("Last week, the bus ___ (stop) here.", "stoped")]))],
      ["không có trong đoạn đọc", () => TA.soatTrichDoc(khoTA([{ p: "a", x: "The text says: We swim in the lake." }]))]
    ].forEach(([cum, lam]) => assert.throws(lam, (e) => `${e.message} ${e.actual}`.includes(cum), `doc-ta.js phải báo “${cum}”`));
    // phần Ngữ văn (tests/doc-tu.js, Phiên RS6-2): từ láy, từ ghép, cụm từ, trạng ngữ, chữ trích, thứ tự sự việc, thang chấm
    const TU = require("./doc-tu.js"), LOAI = { danh: ["thuyền"], "động": ["gặt"], "tính": ["cao"] }, muc = (topic, q, o, a) => Object.assign({ topic, type: a ? "tf4" : "mc", q, o, x: "" }, a ? { a } : {});
    assert.deepEqual(["rì rầm", "lao xao", "học hỏi", "bà nội", "kéo"].map((t) => TU.kieuTu(t, ["học hỏi"])), ["láy", "láy", "ghép", "ghép", "đơn"], "doc-tu.js: kiểu từ");
    assert.equal(TU.soatTu(khoTA([muc("Từ đơn và từ phức", "Từ nào dưới đây là từ láy?", ["rì rầm", "bà nội", "xóm làng", "kéo"]), muc("Từ đơn và từ phức", "Mỗi nhận xét sau về các từ trong câu «Gió lao xao.» đúng hay sai?", ["“lao xao” là từ láy.", "“gió” là từ phức."], [true, false])]), { ghep: [] }), 3);
    assert.equal(TU.soatCum(khoTA([muc("Cụm danh từ, cụm động từ, cụm tính từ", "Cụm từ nào dưới đây là cụm động từ?", ["đang gặt lúa", "những thuyền nan", "rất cao"])]), LOAI), 1);
    assert.equal(TU.soatTrangNgu(khoTA([muc("Trạng ngữ", "Trạng ngữ trong câu «Các bạn, sau giờ học, ở lại quét lớp.» đứng ở vị trí nào?", ["Giữa câu", "Đầu câu", "Cuối câu"])]), ["sau giờ học"]), 1);
    const tuLuan = (rubric, x) => Object.assign({ type: "essay", topic: "Viết", q: "Viết đoạn văn (khoảng 5–10 chữ)", x }, { rubric: rubric.map((d) => ({ c: "ý", p: d })) });
    assert.equal(TU.soatViet(khoTA([tuLuan([3, 1], "Đoạn văn tham khảo: Hôm nay trời đẹp, tôi đi học.")]), 4), 1);
    [["đúng một lựa chọn hợp", () => TU.soatTu(khoTA([muc("Từ đơn và từ phức", "Từ nào dưới đây là từ láy?", ["bà nội", "rì rầm", "xóm làng"])]), { ghep: [] })], ["tính lại được Sai", () => TU.soatTu(khoTA([muc("Từ đơn và từ phức", "Các từ trong câu «Học hỏi.»", ["“học hỏi” là từ láy."], [true])]), { ghep: ["học hỏi"] })],
      ["đúng một lựa chọn hợp", () => TU.soatCum(khoTA([muc("Cụm danh từ, cụm động từ, cụm tính từ", "Cụm từ nào dưới đây là cụm tính từ?", ["đang gặt lúa", "rất cao"])]), LOAI)], ["không có trong đoạn đọc", () => TU.soatTrich(khoTA([{ p: "a", type: "mc", x: "Văn bản kể: “We swim in the lake.”" }].map((q) => q)))],
      ["thứ tự các ô khác thứ tự", () => TU.soatThuTu(khoTA([{ p: "a", type: "order", o: ["biển", "bơi"] }]), [["biển", "sea"], ["bơi", "swim"]])], ["thang chấm cộng được 3", () => TU.soatViet(khoTA([tuLuan([2, 1], "Đoạn văn tham khảo: Hôm nay trời đẹp, tôi đi học.")]), 4)],
      ["bài tham khảo 2 chữ", () => TU.soatViet(khoTA([tuLuan([4], "Đoạn văn tham khảo: Hôm nay.")]), 4)]
    ].forEach(([cum, lam]) => assert.throws(lam, (e) => `${e.message} ${e.actual}`.includes(cum), `doc-tu.js phải báo “${cum}”`));
    // phần Tiếng Việt 4 (tests/doc-tv4.js, Phiên RS4-1): thành phần câu, loại trạng ngữ, kiểu câu, dấu ngoặc kép, tên cơ quan, chính tả, chữ của đoạn đọc, câu Viết
    const TV = require("./doc-tv4.js"), BTV = { cau: ["[T Sáng sớm], bà em / ra vườn tưới rau.", "[N Ngoài sân], các bạn / đang chơi nhảy dây."], ten: ["Bộ|Y tế", "Hội|Nông dân|Việt Nam"], chinhTa: ["sẵn sàng"], doc: [["Bà ra vườn lúc nào", "Sáng sớm", "swim in the sea"]] };
    const tv = (q, o, them) => Object.assign({ topic: "Trạng ngữ", type: "mc", q, o, x: "" }, them), dsTV = [tv("Chủ ngữ của câu “Sáng sớm, bà em ra vườn tưới rau.” là:", ["bà em", "Sáng sớm"]), tv("Câu nào có trạng ngữ chỉ nơi chốn?", ["Ngoài sân, các bạn đang chơi nhảy dây.", "Sáng sớm, bà em ra vườn tưới rau."]),
      tv("Câu “Bạn có mệt không?” là kiểu câu gì?", ["Câu hỏi", "Câu kể"]), tv("Mỗi câu sau dùng dấu ngoặc kép đúng hay sai?", ["Em đọc truyện “Tấm Cám”.", "“Hôm nay” trời đẹp."], { type: "tf4", a: [true, false] }), tv("Tên cơ quan, tổ chức nào dưới đây viết hoa chưa đúng?", ["Hội Nông Dân Việt Nam", "Bộ Y tế"]),
      tv("Từ nào viết đúng chính tả?", ["sẵn sàng", "sẳn sàng"]), tv("Bà ra vườn lúc nào?", ["Sáng sớm", "Chiều muộn"], { p: "a" })];
    const loiTV = (doi) => { const ds = JSON.parse(JSON.stringify(dsTV)); doi(ds); return TV.soatTV(khoTA(ds), BTV).loi.join("\n"); };
    assert.equal(loiTV(() => {}), "", "doc-tv4.js: câu viết đúng thì qua");
    dsTV.forEach((q, i) => assert.ok(loiTV((ds) => { if (q.a) ds[i].a = q.a.map((x) => !x); else ds[i].o.reverse(); }).startsWith(`de1#${i + 1}:`), `doc-tv4.js phải báo đáp án sai của câu ${i + 1}`));
    assert.ok(loiTV((ds) => { ds[0].q = "Câu này hỏi gì?"; }).includes("chưa có cách đọc câu này"), "doc-tv4.js phải báo câu lạ");
    assert.throws(() => TV.tachCau("[N Sáng sớm], bà em / ra vườn."), /là loại T, bảng ghi N/, "doc-tv4.js phải báo loại trạng ngữ ghi sai");
    const viTV = (p, vd) => TV.soatVi(khoTA([{ type: "essay", q: "Viết đoạn văn (khoảng 5 đến 7 câu) tả mẹ.", x: "Đoạn văn cần: …\nVí dụ: “" + vd + "”", rubric: [{ c: "Đúng hình thức đoạn văn (khoảng 5 đến 7 câu)", p }, { c: "ý", p: 4 }] }])).loi.join("\n");
    assert.deepEqual([viTV(1, "A. ".repeat(6).trim()), /cộng được 5.5/.test(viTV(1.5, "A. ".repeat(6).trim())), /bài ví dụ 3 câu/.test(viTV(1, "A. B. C."))], ["", true, true], "doc-tv4.js: câu Viết");
    // điều đề dặn và điều thang chấm hỏi phải khớp nhau
    const khopTV = (de, thang) => TV.soatVi(khoTA([{ type: "essay", q: de, x: "Bài cần: …\nVí dụ: “A.”", rubric: [{ c: thang, p: 5 }] }])).loi.join("\n");
    assert.deepEqual([khopTV("Viết bài hướng dẫn, có tên bài.", "Có tên bài"), khopTV("Viết bài hướng dẫn, có tên bài.", "Có tên bài hoặc câu mở đầu").includes("đề bắt có tên bài"), khopTV("Thuật lại buổi lễ.", "Có chi tiết nổi bật").includes("“chi tiết nổi bật” chỉ có ở thang chấm"),
      khopTV("Tả cây bàng, dùng hình ảnh so sánh.", "Tả rõ thân, lá").includes("“so sánh” chỉ có ở đề"), khopTV("Viết đoạn văn (khoảng 5 đến 7 câu) tả mẹ.", "Đủ ba phần, khoảng 8 đến 10 câu").includes("đề ghi 5 đến 7 câu, thang chấm ghi 8 đến 10")], ["", true, true, true, true], "doc-tv4.js: thang chấm khớp với đề");
  }
  {
    // câu hỏi về viết hoa: hai lựa chọn chỉ khác chữ hoa thì được, câu khác thì báo (Phiên RS4-1)
    const K = khoGD(), q = K.cau.filter((x) => x.type === "mc")[0]; q.o = ["Bảo tàng Hồ Chí Minh", "Bảo Tàng Hồ Chí Minh", "bảo tàng Hồ Chí Minh"];
    assert.ok(L.loiLuaChon(K).loi.some((x) => x.includes("lựa chọn trùng nhau")), "luat-kho.js phải báo hai lựa chọn chỉ khác chữ hoa"); q.q = "Tên nào viết hoa đúng?";
    assert.ok(!L.loiLuaChon(K).loi.some((x) => x.includes("lựa chọn trùng nhau")), "luat-kho.js: câu hỏi về viết hoa thì so cả chữ hoa");
    // chỉ đáp án đúng có dấu phẩy, viết hoa chữ đầu
    const hinhThuc = (o) => { q.o = o; return L.loHinhThuc(K).filter((x) => x.startsWith(K.ten(q) + ":")).map((x) => x.slice(K.ten(q).length + 2)); };
    assert.deepEqual([["Sáng sớm", "bà em", "ra vườn"], ["Vì vui, đỡ mệt", "Vì được khen", "Vì được quà"], ["Vì vui, đỡ mệt", "Vì được khen, thưởng", "Vì được quà"], ["bà em", "Sáng sớm", "ra vườn"]].map((o) => hinhThuc(o).join()),
      ["chỉ đáp án đúng viết hoa chữ đầu", "chỉ đáp án đúng có dấu phẩy", "", ""], "luat-kho.js: dấu hiệu hình thức");
    // lời giải trỏ vị trí của lựa chọn: câu không có đoạn đọc thì báo
    const viTri = (x, p) => { q.x = x; q.p = p; return L.loiViTri(K).filter((s) => s.startsWith(K.ten(q) + ":")).length; };
    assert.deepEqual([viTri("Hai dòng cuối nói về lòng can đảm."), viTri("Hai dòng cuối nói về lòng can đảm.", "bai-tho"), viTri("Câu cuối có dấu chấm.")], [1, 0, 0], "luat-kho.js: lời giải trỏ vị trí");
  }

  // cài lỗi
  const d = JSON.parse(JSON.stringify(require(goc))), qs = d.questions;
  const kho = D.kho(), cau = D.cacCau(kho);
  qs[1].x += " Ghi nhớ: " + qs[4].o[0] + ".";                                               // #2 lộ đáp án #5
  qs[2].o[0] += ", đây là phần viết thêm rất dài để đáp án đúng dài hơn hẳn các lựa chọn sai";  // #3 đáp án dài
  qs[0].pt = 0.3;                                                                           // #1 điểm sai, tổng điểm sai
  const tf = qs.map((q, i) => i).filter((i) => qs[i].type === "tf4");
  qs[tf[1]].a = qs[tf[0]].a.slice();                                                        // kiểu Đ/S lặp
  const gk = cau.find((e) => e.b.id === "lichsu12-gk2-de1" && e.q.type === "mc");
  qs[6] = Object.assign({}, gk.q, { part: qs[6].part, pt: 0.25 });                          // #7 trùng câu kho
  qs[9].x += " Phương án B sai vì không đúng thời gian.";                                   // #10 nhắc vị trí phương án
  qs[14].lv = 4;                                                                            // #15 mức sai
  const gd = cau.find((e) => /^Việc làm nào sau đây của học sinh thể hiện thái độ phản đối chiến tranh phi nghĩa/.test(e.q.q));
  qs[16].q = gd.q.q;                                                                        // #17 cách hỏi trùng câu của kho GDCD 9
  delete d.noteTu; d.note = "Đề theo ma trận đề tham khảo. Có lời giải từng câu.";                // lời dặn kiểu cũ (Phiên 9ac, L56)
  let sach = null;
  if (D.coSach()) {
    const tr = D.trangCua(D.cacCuon("lop-12/lich-su-12")[0]).find((p) => p.trang === "101");
    sach = tr.chu.replace(/\s+/g, " ").slice(200, 420);
    const p0 = Object.keys(d.passages)[0];
    d.passages[p0].text += " " + sach;                                                      // chép sách vào đoạn tư liệu
  }
  const hong = path.join(tam, "hong.js");
  fs.writeFileSync(hong, "module.exports = " + JSON.stringify(d) + ";\n");
  r = soat(hong);
  assert.equal(r.ma, 1, "soat-nhap.js phải thoát mã 1 khi có lỗi:\n" + r.ra);
  const can = [
    [/\[dò lộ\] lichsu12-tn-de8#2 → lichsu12-tn-de8#5 /, "lộ đáp án câu 5 ở lời giải câu 2"],
    [/\[lựa chọn\] #3: đáp án đúng dài hơn hẳn/, "đáp án đúng dài hơn hẳn"],
    [/\[cấu trúc\] #1: pt = 0\.3/, "điểm của câu"],
    [/\[cấu trúc\] tổng pt của các câu là 10\.05/, "tổng điểm"],
    [/\[lựa chọn\] kiểu Đ\/S của các câu đúng\/sai 4 ý lặp/, "kiểu Đ/S lặp"],
    [/\[cấu trúc\] #7: trùng câu lichsu12-gk2-de1#\d+/, "câu trùng kho"],
    [/\[lựa chọn\] #10: nhắc vị trí của phương án/, "nhắc vị trí phương án"],
    [/\[cấu trúc\] #15: mức độ lv = 4/, "mức độ"],
    [/\[cấu trúc\] lời dặn có “ma trận”/, "thuật ngữ ở lời dặn"], [/\[cấu trúc\] lời dặn có “Có lời giải từng câu”/, "câu thừa ở lời dặn"],
    [/\[kho khác\] lichsu12-tn-de8#17 q: tests\/lsdl-gdcd9-ck1\.js sẽ báo/, "cách hỏi chung làm script của môn khác báo lỗi"],
  ].concat(sach ? [[/\[sách\] lichsu12-tn-de8 đoạn [^:]+: chuỗi 8 từ trùng [^\n]*lop-12\/lich-su-12 trang in/, "chép sách"]] : []);
  const thieu = can.filter(([re]) => !re.test(r.ra)).map(([, t]) => t);
  assert.deepEqual(thieu, [], "soat-nhap.js không báo: " + thieu.join("; ") + "\n" + r.ra);

  // kho Tiếng Anh 7: các script Tiếng Anh 5, 9, 12 bỏ lời dặn chuẩn khỏi đề bài (boLoiDan: “Write the correct form of the verb in brackets.”,
  // “Read the text again. Is each sentence true or false?”, “Which part of the sentence is wrong?”) và không so tên đoạn đọc (“Read the text.
  // Then answer the questions.”), nên các chỗ đó không được báo “kho khác”; đề ngẫu nhiên xuất ra chỉ có đoạn đọc câu riêng dùng
  const TA = ["ta7-ck1-de1", "ta7-ck1-de2", "ta7-ck1-ngau-nhien"], MON_TA = "tests/ta7-ck1.js";
  r = chay("ghep-de.js", ["--xuat"].concat(TA));
  assert.equal(r.ma, 0, r.ra);
  const ta = path.join(tam, "ta.js");
  fs.writeFileSync(ta, r.ra);
  r = chay("soat-nhap.js", [ta, "--mon", MON_TA]);
  assert.equal(r.ma, 0, "soat-nhap.js báo lỗi ở kho Tiếng Anh 7 đã qua mọi script:\n" + r.ra);
  assert.ok(!/\[kho khác\]|\[so trùng\]/.test(r.ra), "lời dặn chuẩn, tên đoạn đọc bị báo “kho khác”, hay đề để nguyên mà bước so trùng báo:\n" + r.ra);
  r = chay("ghep-de.js", [ta, "--thu"]);
  assert.equal(r.ma, 0, r.ra);
  TA.forEach((id) => assert.ok(r.ra.includes(id + ": đề trong data/banks/7-ta.js không đổi"), "ghep-de.js --thu với kho Tiếng Anh 7 xuất ra: " + id + " không đổi\n" + r.ra));
  // câu chép câu của kho Tiếng Anh 9 (cùng lời dặn, cả câu sau lời dặn) thì script Tiếng Anh 9 vẫn báo
  const c9 = cau.find((e) => /^ta9-ck1-/.test(e.b.id) && /^Write the correct form of the verb in brackets\. \S+( \S+){9}/.test(e.q.q)), dt = JSON.parse(JSON.stringify(require(ta)));
  dt[0].questions[0].q = c9.q.q;
  const taHong = path.join(tam, "ta-hong.js");
  fs.writeFileSync(taHong, "module.exports = " + JSON.stringify(dt) + ";\n");
  r = chay("soat-nhap.js", [taHong, "--mon", MON_TA]);
  assert.ok(/\[kho khác\] ta7-ck1-de1#1 q: tests\/ta9-ck1\.js sẽ báo/.test(r.ra), "câu chép câu Tiếng Anh 9 phải được báo “kho khác”:\n" + r.ra);

  /* Bước so trùng của script (Phiên 9am, L77). Mỗi câu cài là câu mới ở cuối đề, chỉ có một mảnh dưới 8 từ lấy từ kho khác (mục “Kho khác” không thấy); mỗi
     dòng của CAI có script phải báo và vài chữ phải có trong lời báo. Script thật chạy trên kho đã cài nháp (tests/moc-kho.js: không dừng ở lỗi đầu); so với chữ soat-nhap.js in ra. */
  const motCau = (ki, dk) => cau.find((e) => D.kiCua(e.b.id) === ki && dk(e.q)).q, bayDau = (s) => s.split(" ").slice(0, 7).join(" ");
  let soMoi = 0;
  const cauMoi = (doi) => Object.assign({ topic: "Chủ đề thử", type: "mc", q: `Câu thử số ${++soMoi} của phép tự thử này hỏi gì?`, o: ["một", "hai", "ba", "bốn"].map((x) => `phương án thử ${x} ${soMoi}`), x: `Lời giải thử số ${soMoi}.`, lv: 1 }, doi);
  const dap = (dau, sai) => { const c = cauMoi(); c.o[0] = dau; if (sai) c.o[1] = sai; return c; };
  const vua = (s) => s.length > 18 && s.split(" ").length < 8 && !/\d/.test(s), mcVua = (q) => q.type === "mc" && !q.p && vua(q.o[0]);
  const vanA = motCau("van7-ck1", mcVua), vanB = motCau("van7-ck1", (q) => mcVua(q) && vua(q.o[1]) && q !== vanA);
  // 7 từ đầu của một câu Toán 10 không vướng cụm chung của script đó; dòng ghi tên, năm sinh, năm mất của tác giả (dưới 8 từ)
  const chuoi10 = S.layHam(fs.readFileSync(path.join(__dirname, "toan10-gk2.js"), "utf8"), "chuoi", kho), t10 = bayDau(motCau("toan10-gk2", (q) => chuoi10(bayDau(q.q), 6).length > 0).q);
  const tacGia = Object.values(kho.find((b) => b.id === "van10-ck1-ngau-nhien").passages).flatMap((d) => String(d.text).split("\n")).find((l) => /^\([^()]+ – [^()]+, \d{4} – \d{4}\)$/.test(l) && D.boDau(l).split(" ").length < 8);
  assert.ok(tacGia, "có dòng ghi tác giả ở đoạn đọc kho Ngữ văn 10 cuối kì I");
  // hai đoạn 9 từ của đề thi thử vào 10 môn Toán: đoạn chỉ gồm cụm chung ghi ở CUM_CHUNG của tests/toan9-vao10.js, và đoạn script đó sẽ báo (PR #575)
  const F9 = "toan9-vao10.js", c8 = S.cach8(fs.readFileSync(path.join(__dirname, F9), "utf8"), kho), DE9 = "khtn7-ck1-de1"; // script này không so với đề cùng file, nên cài vào đề của file khác
  const chin = cau.filter((e) => /^toan9-vao10-de/.test(e.b.id)).flatMap((e) => D.truongCau(e.q)).flatMap(([tr, v]) => { const cua = c8.cua(tr, v), w = v.split(/\s+/);
    return w.slice(8).map((x, i) => w.slice(i, i + 9).join(" ")).filter((x) => D.chuoiTu(D.tuChuan(x, { nguyenAm: true }), 8).length).map((x) => [x, cua.some((c) => c8.kia("q", x).includes(" " + c + " "))]); });
  const [chung9] = chin.find(([x, bao]) => !bao && /làm tròn đến hàng/.test(x)), [that9] = chin.find(([, bao]) => bao);
  const CAI = [ // [đề, câu (hay dòng thêm vào đoạn đọc), script phải báo, chữ trong lời báo]
    ["van7-gk1-de1", dap(vanA.o[0]), "van7-gk1.js", "đáp án trùng một câu của kho cuối kì I"],
    ["van7-gk1-de1", dap("đáp án thử riêng", vanB.o[1]), "van7-gk1.js", "câu ví dụ dùng lại của kho cuối kì I"],
    ["toan9-ck1-de1", cauMoi({ q: t10 + " đó, bạn hãy chọn cách trả lời đúng cho câu thử?" }), "toan10-gk2.js", "đề bài gần trùng câu của 9-toan.js"],
    ["khtn7-ck1-de1", dap(motCau("khtn7-ck2", mcVua).o[0]), "khtn7-ck2.js", "đáp án trùng đáp án của kho cuối kì I, giữa kì II"],
    ["lsdl7-ck1-de1", dap(motCau("lsdl7-gk2", mcVua).o[0]), "lsdl-gdcd7-gk2.js", "đáp án trùng đáp án của kho cuối kì I"],
    ["van11-gk1-de1", tacGia, "van10-ck1.js", "dùng lại câu văn"],
  ];
  r = chay("ghep-de.js", ["--xuat"].concat([...new Set(CAI.map(([id]) => id))]));
  assert.equal(r.ma, 0, r.ra);
  const nhapCai = path.join(tam, "so-cai.js"), scripts = [...new Set(CAI.map(([, , f]) => f))];
  fs.writeFileSync(nhapCai, r.ra);
  const dc = JSON.parse(JSON.stringify(require(nhapCai))), deCai = (id) => dc.find((d) => d.id === id);
  CAI.forEach(([id, x]) => { const de = deCai(id); if (typeof x !== "string") de.questions.push(x); else de.passages[Object.keys(de.passages)[0]].text += "\n" + x; });
  deCai(DE9).questions.push(...[chung9, that9].map((x) => cauMoi({ q: x + " – kết quả là bao nhiêu?" })));
  fs.writeFileSync(nhapCai, "module.exports = " + JSON.stringify(dc) + ";\n");
  const chayNen = (args, env) => new Promise((ok) => { const p = spawn(process.execPath, args, { cwd: ROOT, env: Object.assign({}, process.env, env) }); let ra = ""; [p.stdout, p.stderr].forEach((l) => l.setEncoding("utf8").on("data", (x) => { ra += x; })); p.on("close", () => ok(ra)); });
  const [cong, ...that] = await Promise.all([chayNen([path.join(__dirname, "soat-nhap.js"), nhapCai, "--khong-sach", "--het"])]
    .concat(scripts.concat(F9).map((f) => chayNen(["-r", path.join(__dirname, "moc-kho.js"), path.join(__dirname, f)], { KHO_NHAP: nhapCai }))));
  // soat-nhap.js in “[so trùng] tests/<script> sẽ báo “<lời báo>”:” rồi các dòng script liệt kê; moc-kho.js in “BÁO <lời báo> ¦ <dòng>”
  const gon = (x) => x.replace(/\s+/g, " ").trim(), baoCua = {}, them = (f, x) => (baoCua[f] = baoCua[f] || new Set()).add(gon(x));
  let dau = null;
  cong.split("\n").forEach((l) => {
    const m = /^  \[so trùng\] tests\/(\S+) sẽ báo “(.*)”(:?)$/.exec(l);
    if (m) { dau = m[3] ? m : null; if (!dau) them(m[1], m[2]); } else if (dau && /^ {6}\S/.test(l)) them(dau[1], dau[2] + " ¦ " + l); else dau = null;
  });
  scripts.forEach((f, i) => {
    const bao = new Set(that[i].split("\n").filter((l) => l.startsWith("BÁO ") && S.BUOC_TRUNG.test(l) && !/chuỗi 8 từ/.test(l)).map((l) => gon(l.slice(4)))), cu = baoCua[f] || new Set();
    CAI.filter(([, , x]) => x === f).forEach(([id, , , chu]) => assert.ok([...bao].some((l) => l.includes(chu)), `tests/${f} thật phải báo “${chu}” khi cài câu trùng vào ${id}:\n` + that[i].slice(0, 3000)));
    assert.deepEqual([[...bao].filter((l) => !cu.has(l)), [...cu].filter((l) => !bao.has(l))], [[], []], `tests/${f}: [dòng script báo mà soat-nhap.js không báo, dòng soat-nhap.js báo thừa]`);
  });
  const n9 = deCai(DE9).questions.length, bao9 = cong.split("\n").filter((l) => l.includes("[kho khác]") && l.includes(F9)), goc9 = that[scripts.length].split("\n").filter((l) => /^BÁO .*chuỗi 8 từ/.test(l));
  assert.ok(goc9.length && goc9.every((l) => l.includes(DE9)), `tests/${F9} thật phải báo đoạn “${that9}”:\n` + that[scripts.length].slice(0, 2000));
  assert.ok(bao9.length === 1 && bao9[0].includes(`${DE9}#${n9} q:`), `cụm chung của tests/${F9} (“${chung9}”) không được báo, đoạn “${that9}” thì phải báo:\n${bao9.join("\n") || "(không báo gì)"}`);
  // trên kho đang có, bước so trùng của mọi script chạy riêng được và không báo gì
  const moi2 = await S.chayNen([], null);
  assert.ok(moi2.length > 190, "chạy bước so trùng của mọi script, đang có " + moi2.length);
  assert.deepEqual(moi2.filter((x) => x.hong.length || x.bao.length), [], "bước so trùng của script không chạy riêng được (viết bước đó như các script khác, hay sửa tests/doc-script.js), hoặc báo trùng trên kho đang có");

  // BUOC của tests/e2e.js (Phiên 9am, L78): bước nào từ bước 360px trở đi cũng cắt riêng được, giữ nguyên số dòng; tên không có thì báo
  const { catBuoc } = require("./chay-buoc.js"), e2e = fs.readFileSync(path.join(__dirname, "e2e.js"), "utf8"), CAT = { src: e2e, tu: "360px light + dark", ket: "cloudMode", kem: {} }, t0 = catBuoc(CAT, "");
  assert.ok(t0.tens.length - t0.dau > 55, "tests/e2e.js có hơn 55 bước chạy riêng được, đang có " + (t0.tens.length - t0.dau));
  t0.tens.slice(t0.dau).forEach((ten) => { const c = catBuoc(CAT, ten); assert.ok(c.chon.map((i) => c.tens[i]).join() === ten && c.ma.split("\n").length === e2e.split("\n").length, "BUOC=" + ten); new Function(c.ma); });
  assert.deepEqual([catBuoc(CAT, "UX2").chon.length, catBuoc(CAT, "UX23").chon.length, catBuoc(CAT, "không có bước này").thieu.length], [1, 3, 1], "BUOC: khớp trọn từ trước, không có thì khớp một phần");

  // file câu hỏi mới: ghép hai đề (chép từ nháp của đề Lịch sử 12, đổi mã, tên, file) vào bản chép của repo ở thư mục tạm; dòng danh mục đứng
  // sau dòng cuối cùng không phải đề thử nghiệm, theo thứ tự của nháp, đề thử nghiệm vẫn là dòng cuối danh mục (Phiên N7-ck1-tin-congnghe)
  const ban = path.join(tam, "ban");
  ["tests", "js", "data"].forEach((d) => fs.cpSync(path.join(ROOT, d), path.join(ban, d), { recursive: true, filter: (f) => path.basename(f) !== "screenshots" })); // bỏ ảnh của tests/e2e.js
  const moi = [1, 2].map((k) => Object.assign(JSON.parse(JSON.stringify(require(goc))), { id: "thu12-tn-de" + k, title: "Lịch sử 12 · Thi thử tốt nghiệp · Đề " + (90 + k), file: "12-thu.js", ki: [] }));
  const nhapMoi = path.join(tam, "file-moi.js");
  fs.writeFileSync(nhapMoi, "module.exports = " + JSON.stringify(moi) + ";\n");
  const g = spawnSync(process.execPath, [path.join(ban, "tests/ghep-de.js"), nhapMoi], { cwd: ban, encoding: "utf8", maxBuffer: 64 << 20 });
  assert.equal(g.status, 0, "ghep-de.js với file câu hỏi mới:\n" + (g.stdout || "") + (g.stderr || ""));
  const ti = fs.readFileSync(path.join(ban, "data/banks/index.js"), "utf8"), vt = (id) => ti.lastIndexOf('{ id: "' + id + '",');
  const thuNghiem = D.kho().filter((b) => b.subject === "Thử nghiệm").map((b) => b.id), cuoi = D.kho().filter((b) => b.subject !== "Thử nghiệm").pop().id;
  const thuTu = [cuoi, "thu12-tn-de1", "thu12-tn-de2"].concat(thuNghiem).map(vt);
  assert.ok(thuNghiem.length && thuTu.every((x, i) => x >= 0 && (!i || x > thuTu[i - 1])), "file câu hỏi mới: dòng danh mục phải đứng sau " + cuoi + ", trước đề thử nghiệm: " + thuTu.join(", "));
  assert.ok(!/\{ id: "/.test(ti.slice(vt(thuNghiem[thuNghiem.length - 1]) + 1)), "đề thử nghiệm phải là dòng cuối danh mục");
  // đề chỉ góp câu (topicOnly, Phiên K8) ghép vào bản chép: dòng danh mục, danh mục chủ đề đếm thêm câu của đề; xuất lại ra đúng nháp
  // (mã thử lichsu12-gk2-them: chưa có đề thật nào mang mã này)
  const thuBan = deGop({ id: "lichsu12-gk2-them", title: "Lịch sử 12 · Giữa kì II · Câu ôn thêm" });
  viet([thuBan]);
  const chayBan = (args) => spawnSync(process.execPath, [path.join(ban, "tests/ghep-de.js")].concat(args), { cwd: ban, encoding: "utf8", maxBuffer: 64 << 20 }), docBan = () => { const c = require("vm").createContext({ window: {} }); require("vm").runInContext(fs.readFileSync(path.join(ban, "data/banks/index.js"), "utf8"), c); return c.window; };
  const chuDeCua = (w, t) => (w.ONTAP_SEED_TOPICS["12-lichsu.js"].find((x) => x[0] === N.gopChuDe(t)) || [0, 0])[1], truoc = docBan(), gop = chayBan([nhapSo]), sau = docBan();
  assert.equal(gop.status, 0, "ghep-de.js với đề topicOnly:\n" + (gop.stdout || "") + (gop.stderr || ""));
  const gopCua = (w) => w.ONTAP_SEED_BANKS.filter((b) => b.topicOnly).map((b) => JSON.stringify(b)), cuBan = gopCua(truoc), moiBan = gopCua(sau);
  assert.deepEqual([moiBan.filter((x) => !cuBan.includes(x)), cuBan.filter((x) => !moiBan.includes(x))], [[JSON.stringify({ id: thuBan.id, title: thuBan.title, grade: 12, subject: "Lịch sử", n: 3, file: "12-lichsu.js", topicOnly: true })], []], "ghep-de.js với đề topicOnly: thêm đúng một dòng danh mục, các dòng cũ giữ nguyên");
  [...new Set(cauGop.map((q) => q.topic))].forEach((t) => assert.equal(chuDeCua(sau, t), chuDeCua(truoc, t) + cauGop.filter((q) => q.topic === t).length, "danh mục chủ đề đếm thêm câu của đề topicOnly: " + t));
  const lai = chayBan(["--xuat", thuBan.id]), nhapLai = path.join(tam, "lai.js");
  assert.equal(lai.status, 0, lai.stderr); fs.writeFileSync(nhapLai, lai.stdout);
  assert.deepEqual([require(nhapLai)].flat().map((d) => [d.id, d.topicOnly, "minutes" in d, d.questions.map((q) => q.q)]), [[thuBan.id, true, false, cauGop.map((q) => q.q)]], "ghep-de.js --xuat đề topicOnly");
} finally {
  fs.rmSync(tam, { recursive: true, force: true });
}
console.log("CONG CU OK");
})().catch((e) => { console.error(e); process.exit(1); });
