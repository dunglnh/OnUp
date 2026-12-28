/* Tự thử các công cụ làm đề (tests/README.md, mục 1), không cần trình duyệt: node tests/thu-cong-cu.js → in CONG CU OK.
   - xem-chu-de.js, tim.js, phu-sach.js chạy được và tìm đúng chỗ đã biết;
   - ghep-de.js --xuat một đề có sẵn ra nháp; soat-nhap.js với nháp đó không báo lỗi; ghep-de.js --thu với nháp đó: đề, dòng danh mục không đổi;
   - nháp dạng đề soạn theo đề kiểm tra chung của Sở (Phiên K6: “… · Theo đề Hà Nội 2025”, mã “…-ck1-hn2025”, có pts): soat-nhap.js nhận tên,
     mã đúng, báo khi thiếu pts, nơi lạ, mã lệch nơi, lệch năm; ghep-de.js --thu nhận (thêm đề, dòng danh mục, gắn kì thi);
   - cài lỗi vào nháp (lộ đáp án, đáp án dài hơn hẳn, điểm sai, kiểu Đ/S lặp, câu trùng kho, nhắc vị trí phương án, mức sai, cách hỏi chung
     trùng câu của kho môn khác, câu chép sách) rồi soát lại: mỗi lỗi phải được báo đúng nhóm;
   - kho Tiếng Anh 7 (hai đề cố định và đề ngẫu nhiên có đoạn đọc) xuất ra nháp rồi soát: lời dặn chuẩn và tên đoạn đọc không làm mục “kho
     khác” báo nhầm (Phiên N7-ck1-khtn), ghép thử không đổi; câu chép câu của kho Tiếng Anh 9 (phần sau lời dặn) thì vẫn báo;
   - ghep-de.js với đề của một file câu hỏi mới (ghép vào bản chép của repo ở thư mục tạm): dòng danh mục đứng sau dòng cuối cùng không phải đề
     thử nghiệm, giữ thứ tự của nháp, đề thử nghiệm vẫn là dòng cuối danh mục (Phiên N7-ck1-tin-congnghe);
   - mục “kho khác” của soat-nhap.js tìm script giữ kho theo tên file, nên tên của mọi script so chuỗi 8 từ với kho khác phải cho ra mã kho có
     trong danh mục (Phiên 9ah, L67); script khai SO_KHO thì lấy kho ở hằng đó (Phiên BS6-hk1-lsdl-a);
   - tên kho, tên cuốn gõ sai: tim.js, xem-chu-de.js, phu-sach.js, soat-nhap.js báo rõ, gợi ý tên gần đúng, thoát mã khác 0 (Phiên 9aj, L69);
   - dòng của đoạn đọc trùng nguyên dòng với kho khác (dòng ghi tên, năm sinh, năm mất của tác giả ở PR #524; câu văn ngắn ở câu mới): soat-nhap.js báo đúng
     script sẽ báo; script nào có bước đó thì công cụ đọc được cách cắt dòng, kho đem so (Phiên 9aj, L69).
   Đề dùng để thử: Lịch sử 12 · Thi thử tốt nghiệp · Đề 8 (đã qua tests/lichsu12-tn.js và mọi script khác); không ghi gì vào repo.
   tests/chay-mon.js chạy cả script này (Phiên 9ah). */
"use strict";
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const D = require("./de-chung.js");

const ROOT = D.ROOT, MA = "lichsu12-tn-de8", MON = "tests/lichsu12-tn.js";
const chay = (f, args) => { const r = spawnSync(process.execPath, [path.join(__dirname, f)].concat(args), { cwd: ROOT, encoding: "utf8", maxBuffer: 64 << 20 }); return { ma: r.status, ra: (r.stdout || "") + (r.stderr || "") }; };
const tam = fs.mkdtempSync(path.join(os.tmpdir(), "onup-thu-"));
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
  assert.ok(/Không có lỗi/.test(r.ra), r.ra);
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
  assert.ok(!/\[kho khác\]/.test(r.ra), "lời dặn chuẩn, tên đoạn đọc bị báo “kho khác”:\n" + r.ra);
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

  // dòng của đoạn đọc (Phiên 9aj, L69): script nào có bước “đoạn … dùng lại câu văn” thì công cụ đọc được cách cắt dòng và kho đem so
  const SD = D.scriptSoKho().filter((s) => s.doan);
  ["van10-ck1.js", "van12-ck2.js", "van7-ck1.js", "ta9-gk1.js"].forEach((f) => assert.ok(SD.some((s) => s.f === f), "tests/" + f + " có bước so từng dòng của đoạn đọc"));
  SD.forEach((s) => {
    assert.ok(!s.doan.loi, `tests/${s.f}: không đọc được bước “đoạn … dùng lại câu văn” (${s.doan.loi}): viết như tests/van10-ck1.js hay sửa docSoDoan của tests/de-chung.js`);
    const cua = kho.filter((b) => s.giu.includes(D.kiCua(b.id))), kia = kho.filter(s.doan.khac), doan = cua.flatMap((b) => Object.values(b.passages || {}));
    assert.ok(kia.length && !kia.some((b) => cua.includes(b)) && doan.flatMap((d) => s.doan.dong(d.text)).length > 20, `tests/${s.f}: kho đem so (${kia.length} đề), dòng của đoạn đọc`);
  });
  // dựng lại trường hợp của PR #524: đoạn đọc mới có dòng ghi tên, năm sinh, năm mất của một tác giả như đoạn đọc của kho Ngữ văn 10 cuối kì I (dưới
  // 8 từ, chỉ tests/van10-ck1.js báo); một câu của kho Ngữ văn 7 có câu văn ngắn của đoạn đọc kho Ngữ văn 8 (tests/van8-ck1.js so cả với câu); đề
  // không sửa thì không bị báo
  const dongCua = (ki, re) => { for (const b of kho.filter((x) => D.kiCua(x.id) === ki)) for (const d of Object.values(b.passages || {})) { const x = String(d.text).split(/\n|(?<=[.!?…»])\s+/).find((l) => re.test(l) && D.boDau(l).split(" ").length < 8); if (x) return x; } return null; };
  const tacGia = dongCua("van10-ck1", /^\([^()]+ – [^()]+, \d{4} – \d{4}\)$/), cauNgan = dongCua("van8-ck1", /^\p{Lu}[^«»“”]*( [^ «»“”]+){4,}\.$/u);
  assert.ok(tacGia && cauNgan, "có dòng ghi tác giả ở đoạn đọc kho Ngữ văn 10 cuối kì I, câu văn ngắn ở đoạn đọc kho Ngữ văn 8 cuối kì I");
  r = chay("ghep-de.js", ["--xuat", "van10-gk1-ngau-nhien", "van7-gk1-de1", "van11-gk1-de1"]);
  assert.equal(r.ma, 0, r.ra);
  const van = path.join(tam, "van.js");
  fs.writeFileSync(van, r.ra);
  const dv = JSON.parse(JSON.stringify(require(van))), pv = Object.keys(dv[0].passages)[0];
  dv[0].passages[pv].text += "\n" + tacGia;
  dv[1].questions[0].x += " " + cauNgan;
  fs.writeFileSync(van, "module.exports = " + JSON.stringify(dv) + ";\n");
  r = chay("soat-nhap.js", [van, "--khong-sach", "--het"]);
  assert.equal(r.ma, 1, r.ra);
  const nguyenDong = r.ra.split("\n").filter((l) => l.includes("[kho khác]") && l.includes("nguyên dòng"));
  assert.ok(nguyenDong.some((l) => l.includes(`van10-gk1-ngau-nhien đoạn ${pv}: tests/van10-ck1.js sẽ báo`) && l.includes("“" + tacGia + "”")), "dòng ghi tác giả của đoạn đọc trùng kho khác phải được báo (PR #524):\n" + r.ra);
  assert.ok(nguyenDong.some((l) => l.includes("van7-gk1-de1#1 x: tests/van8-ck1.js sẽ báo")), "câu văn của đoạn đọc kho Ngữ văn 8 có ở câu mới phải được báo:\n" + r.ra);
  assert.ok(!nguyenDong.some((l) => l.includes("van11-gk1-de1")), "đề không sửa không bị báo:\n" + nguyenDong.join("\n"));
  assert.ok(!/mã đoạn đọc “[^”]+” trùng đoạn của/.test(r.ra), "soát riêng một đề cố định: đoạn đọc đề ngẫu nhiên gộp từ chính đề đó không phải mã trùng:\n" + r.ra);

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
} finally {
  fs.rmSync(tam, { recursive: true, force: true });
}
console.log("CONG CU OK");
