// Kiểm tra ngân hàng Lịch sử 11 và Địa lí 11 cuối năm của Phiên N11-ck2-lichsu-diali (data/banks/11-lichsu.js, data/banks/11-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó; Lịch sử có thêm câu riêng của đề ngẫu nhiên), theo mẫu
// tests/lichsu-diali11-gk2.js (bộ đọc biểu đồ, trục thời gian, gộp tên riêng khi so chữ với sách, dò lộ), tests/lichsu-diali10-ck2.js (phần
// ôn đúng chữ chủ đề của kho giữa kì II, phạm vi có trọng tâm, chủ đề ghi gọn, dò lộ với câu cùng chủ đề của kho giữa kì II) và
// tests/sinhhoc-ktpl11-ck2.js (câu riêng của đề ngẫu nhiên). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu tự luận và các câu đối chiếu bảng theo sách nhận ra bằng một đoạn chữ của đề (has: đúng một câu
// trong kho, đúng đề ghi ở id; “lsr” là câu riêng của đề ngẫu nhiên); số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code hay tra
// bảng ghi trong script (so với ans, o[0], o của câu sắp xếp, a của câu đúng/sai; câu tự luận so với thang chấm, bài gợi ý).
// Lịch sử (Bài 7–13, trọng tâm Bài 9–13; bảng theo sách in năm 2026): thời gian của ba cuộc cải cách (CAI_CACH; đọc lại trục thời gian ba
// thời kì: vạch, mốc ghi dưới vạch, nhãn thời kì ở giữa hai mốc), chính sách của Triều Hồ (HO), Lê Thánh Tông và Minh Mạng (LE_MINH), số
// liệu về Biển Đông và vùng biển Việt Nam (BIEN), phạm vi hai quần đảo (QUAN_DAO; đọc lại lược đồ: lưới kinh tuyến, vĩ tuyến cách đều, phạm
// vi hai quần đảo, vị trí Đà Nẵng, Cam Ranh), trình tự các sự kiện ở hai quần đảo (BIEN_DAO, câu sắp xếp).
// Địa lí (Bài 20–27, trọng tâm Bài 23–27): mật độ dân số, số dân thành thị, số người cao tuổi, năng suất lúa (làm tròn như đề ghi); bốn hình
// đọc lại bằng code (bộ đọc chép từ script lớp 11, lớp 12): cột hai dãy (xuất khẩu, nhập khẩu của Nhật Bản), miền (ba nhóm tuổi của Trung
// Quốc), đường (thuỷ sản của Nhật Bản), tròn (cơ cấu xuất khẩu của Trung Quốc); nhận xét của câu đọc hình xét lại bằng dungMot (mỗi lựa chọn
// đúng một luật, đúng một lựa chọn đúng); câu tự luận xuất, nhập khẩu của Trung Quốc tính lại số lần tăng, cán cân.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, dấu thanh kiểu sách “hoá”, “thuỷ”; không “huyện”, tên tỉnh theo 34 đơn
// vị hành chính cấp tỉnh, tỉnh đã nhập năm 2025 chỉ ghi kèm tên mới; Lịch sử: thế kỉ bằng số La Mã), lời dặn (X86: phạm vi, trọng tâm,
// trường học khác phạm vi; một đến ba câu, hai đề và đề ngẫu nhiên có câu riêng cùng một lời dặn), môn, sáu mã gắn vào ck2-l11 và phạm vi
// Lịch sử, Địa lí của kì thi (các bài có chủ đề cùng các bài không có chủ đề riêng đúng phạm vi; phần trọng tâm từ hai phần ba số câu), mức độ
// và ma trận 10 – 8 – 7 (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới là tên bài trong mục lục hay ghi gọn), mỗi chủ đề mới ít nhất
// 10 câu chấm tự động ngay trong kho này (cả câu riêng), câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu
// đúng/sai 4 ý không lặp kiểu Đ/S; Địa lí ít nhất 4 câu trả lời ngắn đáp án là số; 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không
// dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn
// duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết
// một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của các kho cùng nội dung (lớp 4–10, lớp
// 12 và kho giữa kì II lớp 11; cặp hai âm tiết chung). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ đề
// của kho giữa kì II (số ở vị trí kết quả của câu kia, ngày tháng của các sự kiện trong câu sắp xếp: không được có; chuỗi 3 từ của đáp án
// bằng chữ: DO_LO=1 để xem tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình tự thử với câu, hình cố ý viết sai. Có sách ở ../OnUp-Book thì
// so mọi trường chữ (cả lời dặn) với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ thành một từ (không chuỗi 8
// từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác, cả câu riêng của các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1
// in chuỗi 6 từ).
// Chạy: node tests/lichsu-diali11-ck2.js → in MATH OK.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const { choSo } = require("./doc-hinh.js"); // số ghi ngoài biểu đồ có vạch nối (Phiên 9al, L75)
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   CHU_DE_LS, CHU_DE_DL: chủ đề theo thứ tự của sách. BAI: chủ đề, các bài của chủ đề, cách đối chiếu tên, chủ đề ôn (true: đúng chữ chủ đề
   của kho giữa kì II cùng môn). Cách đối chiếu: null là tên bài trong mục lục (README của cuốn ở OnUp-Book); { gon } là tên ghi gọn: mọi từ
   của chủ đề có trong tên các bài, theo thứ tự (noi: từ nối không tính, như “và” nối tên hai bài); { vung } là tên quốc gia in đậm trong mục
   lục mà các bài của chủ đề thuộc về. KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề (bài thực hành); RIENG: số câu riêng của
   đề ngẫu nhiên; NHAC: các ý lời dặn phải có (phạm vi, trọng tâm, trường học khác phạm vi); CUOI: câu cuối của lời dặn. */
const CHU_DE_LS = ["Khái quát về chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam", "Khởi nghĩa và chiến tranh giải phóng trong lịch sử Việt Nam",
  "Cuộc cải cách của Hồ Quý Ly và Triều Hồ", "Cuộc cải cách của Lê Thánh Tông và Minh Mạng", "Vị trí và tầm quan trọng của Biển Đông", "Việt Nam và Biển Đông"];
const CHU_DE_DL = ["Liên bang Nga", "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Nhật Bản", "Kinh tế Nhật Bản",
  "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Trung Quốc", "Kinh tế Trung Quốc"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-11", ki: "ls", PHAM_VI: "Lịch sử: Bài 7–13, trọng tâm Bài 9–13.", RIENG: 2,
    BAI: [[CHU_DE_LS[0], [7], null, true], [CHU_DE_LS[1], [8], { gon: true }, true], [CHU_DE_LS[2], [9], null, false],
      [CHU_DE_LS[3], [10, 11], { gon: true, noi: "và" }, false], [CHU_DE_LS[4], [12], null, false], [CHU_DE_LS[5], [13], null, false]],
    KHONG: {},
    NHAC: ["Lịch sử 11, Bài 7–13", "ôn chiến tranh bảo vệ Tổ quốc", "trọng tâm các cuộc cải cách", "Biển Đông", "trường chỉ kiểm tra từ Bài 9 hay Bài 10",
      "Bài 5–6 (Đông Nam Á)"],
    CUOI: "thì xem đề cương của trường." },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-11", ki: "dl", PHAM_VI: "Địa lí: Bài 20–27, trọng tâm Bài 23–27.", RIENG: 0,
    BAI: [[CHU_DE_DL[0], [20, 21], { vung: CHU_DE_DL[0] }, true], [CHU_DE_DL[1], [23], null, false], [CHU_DE_DL[2], [24], null, false],
      [CHU_DE_DL[3], [26], null, false], [CHU_DE_DL[4], [27], null, false]],
    // Bài 22, 25 là bài thực hành
    KHONG: { 22: /^Thực hành/, 25: /^Thực hành/ },
    NHAC: ["Địa lí 11, Bài 20–27", "ôn Liên bang Nga", "trọng tâm Nhật Bản và Trung Quốc", "không có câu của các bài thực hành",
      "Tây Nam Á, Hoa Kỳ (Bài 15–19)", "Cộng hoà Nam Phi (Bài 30–31)"],
    CUOI: "Một số câu cần máy tính cầm tay." }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-ck2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-ck2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 11 · Cuối năm · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Cuối năm · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
  // kho giữa kì II cùng môn: phần ôn mang đúng chữ chủ đề của kho đó (đề “Ôn chủ đề” rút chung câu của hai kho)
  const cu = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk2-ngau-nhien");
  assert.ok(cu, "thiếu kho giữa kì II " + m.ma + "11-gk2-ngau-nhien");
  m.cu = cu.questions; m.cuM = cu.pool.matrix;
  m.cu.forEach((q) => ten.set(q, q.src.replace(m.ma + "11-gk2-de", m.ki + "gk") + "#" + (cu.questions.filter((x) => x.src === q.src).indexOf(q) + 1)));
  m.BAI.forEach(([t, , , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
});
const [LS, DL] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 11, phạm vi của kì thi ghi đúng các bài của BAI, KHONG;
// phần trọng tâm nằm trong phạm vi, chủ đề nằm trọn trong phần trọng tâm có từ hai phần ba số câu của một đề
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck2-l11");
  const khoang = (s) => s.split(", ").flatMap((p) => { const [a, b] = p.split("–").map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i); });
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck2-l11 ghi “" + m.PHAM_VI + "”");
    const [, bai, tam] = /Bài ([\d–, ]+), trọng tâm Bài ([\d–, ]+)\.$/.exec(m.PHAM_VI);
    assert.deepEqual([...new Set(m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number)))].sort((a, b) => a - b), khoang(bai), m.ma + ": các bài của chủ đề cùng các bài không có chủ đề đúng phạm vi của ck2-l11");
    assert.ok(khoang(tam).every((b) => khoang(bai).includes(b)), m.ma + ": phần trọng tâm nằm trong phạm vi");
    const trongTam = m.BAI.filter((b) => b[1].every((k) => khoang(tam).includes(k))).map((b) => b[0]);
    assert.ok(3 * sum(trongTam.map((t) => sum(m.M[t]))) >= 2 * m.pool.n, m.ma + ": chủ đề của phần trọng tâm có từ hai phần ba số câu");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # ha") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
// năm (viết liền, không ngăn hàng nghìn): soNam(s, "(# – #)") → [năm]
const soNam = (s, mau) => { const m = new RegExp(mau.split("#").map(escRe).join("(\\d{1,4})"), "u").exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(Number); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };

/* ---------- hình ----------
   Các hình tự vẽ (số liệu tự đặt), đọc lại bằng code: toạ độ làm tròn 0,1 đơn vị vẽ, nên số ghi trên hình khớp vị trí khi lệch không quá nửa
   đơn vị làm tròn. Cột: số ở đỉnh cột; tròn: góc của từng phần; đường: chấm tròn và số ở mỗi năm; tháp dân số: bề dài thanh của nam (bên
   trái), nữ (bên phải); trục thời gian: vạch, nhãn thời kì, mốc. Chữ cỡ 15, chú giải là ô màu hoặc đoạn thẳng ngắn có chữ bên phải. */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const lech = (a, b) => Math.abs(((((a - b) % 360) + 540) % 360) - 180);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ngang = (l) => num(l, "y1") === num(l, "y2");
const daDoc = new Set(), LOAI_HINH = new Map(); // hình đã đọc lại bằng code, loại hình của mỗi hình
// trục số: số đặt ngay cạnh vạch (chân chữ thấp hơn vạch 5), cách đều theo giá trị; trả về hàm đổi y ra giá trị và số đơn vị mỗi đơn vị vẽ
const trucSo = (nhan, vach, tenTruc) => {
  assert.ok(nhan.length >= 3, tenTruc + ": cần ít nhất 3 số trên trục");
  nhan.forEach((n) => assert.ok(vach.some((yy) => Math.abs(yy - (n.y - 5)) < 0.051), `${tenTruc}: số ${n.v} phải đặt ngay cạnh một vạch`));
  const s = [...nhan].sort((a, b) => a.v - b.v), k = (s[0].y - s[s.length - 1].y) / (s[s.length - 1].v - s[0].v);
  assert.ok(k > 0, tenTruc + ": số lớn ở trên");
  s.forEach((n) => assert.ok(Math.abs(n.y - (s[0].y - k * (n.v - s[0].v))) < 0.051, `${tenTruc}: số ${n.v} không đặt đúng vạch`));
  const f = (yy) => s[0].v + (s[0].y - 5 - yy) / k; f.moi = 1 / k; return f;
};
// giá trị đọc từ toạ độ khớp số ghi (toạ độ làm tròn 0,1 đơn vị vẽ)
const khop = (f, yy, v, tenHinh) => assert.ok(Math.abs(f(yy) - v) <= 0.051 * f.moi + 1e-9, `${tenHinh}: số ghi ${v} không khớp vị trí (đọc được ${f(yy).toFixed(2)})`);
const chuGiaiCua = (svg, o) => o.map((r) => {
  const t = texts(svg).filter((x) => close(+x.y, num(r, "y") + 13) && +x.x > num(r, "x") + num(r, "width") && +x.x < num(r, "x") + num(r, "width") + 12);
  assert.equal(t.length, 1, "ô chú giải nào cũng có chữ"); return { fill: r.fill, ten: t[0].t };
});
const luoi = (svg) => { const lu = tags(svg, "line").filter((l) => l.stroke === "line"); assert.ok(lu.length >= 4 && lu.every(ngang), "đường lưới nằm ngang"); return lu; };
const namDuoi = (svg, day) => texts(svg).filter((t) => +t.y > day && /^\d{4}$/.test(t.t));

/* Biểu đồ cột (một hay hai dãy) */
const docCot = (svg, donVi) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "cột");
  const lu = luoi(svg), x0 = Math.min(...lu.map((l) => num(l, "x1"))), ys = lu.map((l) => num(l, "y1")), day = Math.max(...ys), tx = texts(svg);
  const gt = trucSo(tx.filter((t) => /^\d[\d ]*(,\d+)?$/.test(t.t) && t["text-anchor"] === "end" && +t.x < x0).map((t) => ({ v: val(t.t), y: +t.y })), ys, "trục số");
  assert.ok(Math.abs(gt(day)) < 1e-6, "số 0 ở đường đáy");
  assert.ok(tx.some((t) => t.t === donVi && !t["text-anchor"] && +t.y < Math.min(...ys)), "trục ghi đơn vị " + donVi);
  const hcn = tags(svg, "rect"), chuGiai = chuGiaiCua(svg, hcn.filter((r) => num(r, "y") > day)), nd = namDuoi(svg, day);
  const cot = hcn.filter((r) => num(r, "y") <= day).map((r) => {
    assert.ok(close(num(r, "y") + num(r, "height"), day), "cột đứng trên đường đáy");
    const cx = num(r, "x") + num(r, "width") / 2, dinh = tx.filter((t) => t["text-anchor"] === "middle" && Math.abs(+t.x - cx) < 0.051 && +t.y < day);
    assert.equal(dinh.length, 1, "mỗi cột một số ở đỉnh"); assert.ok(Math.abs(+dinh[0].y - (num(r, "y") - 6)) < 0.051, "số ghi ngay trên đỉnh cột");
    const v = val(dinh[0].t); khop(gt, num(r, "y"), v, "cột");
    const n = [...nd].sort((a, b) => Math.abs(+a.x - cx) - Math.abs(+b.x - cx))[0];
    assert.ok(n && Math.abs(+n.x - cx) < 30, "cột nào cũng có năm ở dưới");
    const d = chuGiai.find((c) => c.fill === r.fill); if (chuGiai.length) assert.ok(d, "màu cột có trong chú giải");
    return { nam: +n.t, v, day: d && d.ten };
  });
  if (!chuGiai.length) {
    assert.ok(cot.length >= 4 && new Set(cot.map((c) => c.nam)).size === cot.length, "biểu đồ một dãy: ít nhất 4 cột, mỗi năm một cột");
    return cot.sort((a, b) => a.nam - b.nam).map(({ nam, v }) => ({ nam, v }));
  }
  const out = {};
  cot.forEach((c) => { out[c.nam] = out[c.nam] || {}; assert.equal(out[c.nam][c.day], undefined, "mỗi năm một cột của mỗi dãy"); out[c.nam][c.day] = c.v; });
  Object.values(out).forEach((g) => assert.deepEqual(Object.keys(g).sort(), chuGiai.map((c) => c.ten).sort(), "năm nào cũng đủ các dãy cột"));
  return out;
};

/* Biểu đồ tròn: { năm: { nhóm: % } } */
const docTron = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "tròn");
  const tx = texts(svg), cho = choSo(svg), chuGiai = chuGiaiCua(svg, tags(svg, "rect")); // cho: chỗ mỗi số chỉ vào (số ngoài hình có vạch nối)
  assert.equal(new Set(chuGiai.map((c) => c.fill)).size, chuGiai.length, "mỗi ô chú giải một màu");
  const goc = (cx, cy, x, yy) => (Math.atan2(yy - cy, x - cx) * 180) / Math.PI, hinh = {};
  tags(svg, "path").forEach((p) => {
    const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(p.d);
    assert.ok(m, "phần của biểu đồ tròn là một hình quạt: " + p.d);
    const [cx, cy, x0, y0, r, r2, lon, x1, y1] = m.slice(1).map(Number);
    assert.ok(r === r2 && Math.abs(Math.hypot(x0 - cx, y0 - cy) - r) < 0.15 && Math.abs(Math.hypot(x1 - cx, y1 - cy) - r) < 0.15, "hai đầu cung nằm trên đường tròn");
    const a0 = goc(cx, cy, x0, y0), a1 = goc(cx, cy, x1, y1), d = (((a1 - a0) % 360) + 360) % 360;
    assert.equal(lon, d > 180 ? 1 : 0, "cờ cung lớn khớp số đo của phần");
    const c = chuGiai.find((g) => g.fill === p.fill); assert.ok(c, "màu của phần có trong chú giải");
    const nhan = tx.filter((t) => { const [x, y] = cho(t); return /^\d+(,\d+)?%$/.test(t.t) && Math.hypot(x - cx, y - cy) < r && (((goc(cx, cy, x, y) - a0) % 360) + 360) % 360 < d; });
    assert.equal(nhan.length, 1, "mỗi phần một số phần trăm ở trong");
    const k = cx + "," + cy; (hinh[k] = hinh[k] || { cx, cy, r, phan: [] }).phan.push({ a0, a1, d, ten: c.ten, v: val(nhan[0].t.slice(0, -1)) });
  });
  const out = {};
  Object.values(hinh).forEach((h) => {
    assert.ok(Math.abs(sum(h.phan.map((p) => p.d)) - 360) < 0.5, "các phần đủ một vòng tròn");
    h.phan.forEach((p, i) => {
      assert.ok(lech(h.phan[(i + 1) % h.phan.length].a0, p.a1) < 0.5, "các phần nối tiếp nhau");
      assert.ok(Math.abs(p.d / 3.6 - p.v) < 0.3, `phần “${p.ten}”: góc ${p.d.toFixed(1)}° khớp ${p.v}%`);
    });
    assert.ok(Math.abs(sum(h.phan.map((p) => p.v)) - 100) < 1e-9, "các phần cộng lại 100%");
    assert.deepEqual(h.phan.map((p) => p.ten).sort(), chuGiai.map((c) => c.ten).sort(), "mỗi hình đủ các nhóm của chú giải");
    const n = tx.filter((x) => /^Năm \d{4}$/.test(x.t) && close(+x.x, h.cx) && +x.y > h.cy + h.r);
    assert.equal(n.length, 1, "mỗi biểu đồ tròn một năm ở dưới");
    out[n[0].t.slice(4)] = Object.fromEntries(h.phan.map((p) => [p.ten, p.v]));
  });
  return out;
};

/* Biểu đồ đường: { dãy: [{ nam, v }] } */
const docDuong = (svg, donVi) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "đường");
  const lu = luoi(svg), x0 = Math.min(...lu.map((l) => num(l, "x1"))), ys = lu.map((l) => num(l, "y1")), day = Math.max(...ys), tx = texts(svg);
  const gt = trucSo(tx.filter((t) => /^\d[\d ]*(,\d+)?$/.test(t.t) && t["text-anchor"] === "end" && +t.x < x0).map((t) => ({ v: val(t.t), y: +t.y })), ys, "trục số");
  assert.ok(tx.some((t) => t.t === donVi && !t["text-anchor"] && +t.y < Math.min(...ys)), "trục ghi đơn vị " + donVi);
  const nd = namDuoi(svg, day), ci = tags(svg, "circle"), chu = tags(svg, "line").filter((l) => l.stroke !== "line");
  const out = {};
  tags(svg, "polyline").forEach((pl) => {
    const lg = chu.filter((l) => l.stroke === pl.stroke && (l["stroke-dasharray"] || "") === (pl["stroke-dasharray"] || "") && ngang(l) && num(l, "y1") > day);
    assert.equal(lg.length, 1, "đường nào cũng có chú giải cùng nét");
    const tn = tx.filter((t) => close(+t.y, num(lg[0], "y1") + 5) && Math.abs(+t.x - (num(lg[0], "x2") + 6)) < 0.051);
    assert.equal(tn.length, 1, "chú giải có chữ ngay bên phải");
    const p = pts(pl.points);
    assert.ok(p.every((q, i) => !i || q[0] > p[i - 1][0]), "đường đi từ trái sang phải");
    out[tn[0].t] = p.map(([x, yy]) => {
      assert.equal(ci.filter((c) => Math.abs(+c.cx - x) < 0.051 && Math.abs(+c.cy - yy) < 0.051 && c.fill === pl.stroke).length, 1, "mỗi năm một chấm tròn cùng màu đường");
      const nh = tx.filter((t) => t["text-anchor"] === "middle" && Math.abs(+t.x - x) < 0.051 && (Math.abs(+t.y - (yy - 8)) < 0.051 || Math.abs(+t.y - (yy + 20)) < 0.051) && +t.y < day && /^\d[\d ]*(,\d+)?$/.test(t.t));
      assert.equal(nh.length, 1, "mỗi chấm một số ngay trên hoặc dưới");
      const v = val(nh[0].t); khop(gt, yy, v, "điểm của đường " + tn[0].t);
      const n = nd.filter((t) => Math.abs(+t.x - x) < 0.051); assert.equal(n.length, 1, "điểm nào cũng có năm ở dưới");
      return { nam: +n[0].t, v };
    });
  });
  assert.ok(Object.keys(out).length >= 1, "có ít nhất một đường");
  return out;
};

/* Biểu đồ miền (chép từ tests/lichsu-diali12-ck2.js): { nhóm: { năm: % } }. Trục 0–100%, các miền xếp chồng từ đáy, số % ở giữa mỗi miền. */
const docMien = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "miền");
  const tx = texts(svg), cho = choSo(svg), pg = tags(svg, "polygon"), chuGiai = chuGiaiCua(svg, tags(svg, "rect")); // cho: chỗ mỗi số chỉ vào (số ngoài hình có vạch nối)
  assert.ok(tx.some((t) => t.t === "%" && !t["text-anchor"]), "trục ghi đơn vị %");
  const x0 = Math.min(...pg.flatMap((p) => pts(p.points).map((q) => q[0]))), nhanTruc = tx.filter((t) => t["text-anchor"] === "end" && +t.x < x0 && /^\d+$/.test(t.t)).map((t) => ({ v: +t.t, y: +t.y }));
  assert.deepEqual(nhanTruc.map((n) => n.v).sort((a, b) => a - b), [0, 20, 40, 60, 80, 100], "trục 0–100%");
  const y0 = nhanTruc.find((n) => n.v === 0).y - 5, y100 = nhanTruc.find((n) => n.v === 100).y - 5, phanTram = (a, b) => ((a - b) / (y0 - y100)) * 100;
  nhanTruc.forEach((n) => assert.ok(Math.abs(n.y - 5 - (y0 - ((y0 - y100) * n.v) / 100)) < 0.051, "số trên trục cách đều"));
  const mien = pg.map((p) => {
    const q = pts(p.points), k = q.length / 2; assert.ok(Number.isInteger(k) && k >= 3, "miền có cạnh trên, cạnh dưới qua các năm");
    const tren = q.slice(0, k), duoi = q.slice(k).reverse();
    assert.ok(tren.every((t, i) => close(t[0], duoi[i][0]) && t[1] <= duoi[i][1] && (!i || t[0] > tren[i - 1][0])), "miền đi từ trái sang phải, cạnh trên ở trên");
    const c = chuGiai.find((g) => g.fill === p.fill); assert.ok(c, "màu miền có trong chú giải");
    return { ten: c.ten, tren, duoi };
  }).sort((a, b) => b.duoi[0][1] - a.duoi[0][1]);
  assert.ok(mien[0].duoi.every((d) => Math.abs(d[1] - y0) < 0.051) && mien[mien.length - 1].tren.every((t) => Math.abs(t[1] - y100) < 0.051), "các miền phủ từ 0 đến 100%");
  mien.forEach((m, j) => j && assert.ok(m.duoi.every((d, i) => close(d[1], mien[j - 1].tren[i][1])), "miền xếp chồng liền nhau"));
  const xs = mien[0].tren.map((t) => t[0]), nam = xs.map((x) => { const n = tx.filter((t) => /^\d{4}$/.test(t.t) && +t.y > y0 && Math.abs(+t.x - x) < 0.051); assert.equal(n.length, 1, "năm ở dưới mỗi mốc"); return n[0].t; });
  const out = {};
  mien.forEach((m) => {
    out[m.ten] = {};
    xs.forEach((x, i) => {
      const lo = m.duoi[i][1], hi = m.tren[i][1];
      const nh = tx.filter((t) => { const [xt, yt] = cho(t); return t["text-anchor"] === "middle" && Math.abs(+t.x - x) <= 18.05 && Math.abs(xt - +t.x) < 0.05 && yt > hi && yt < lo && /^\d+(,\d+)?$/.test(t.t); });
      assert.equal(nh.length, 1, `miền ${m.ten}, năm ${nam[i]}: một số ở giữa miền`);
      const v = val(nh[0].t); assert.ok(Math.abs(phanTram(lo, hi) - v) <= 0.1, `miền ${m.ten}, năm ${nam[i]}: bề dày ${phanTram(lo, hi).toFixed(2)}% khớp số ${v}`);
      out[m.ten][nam[i]] = v;
    });
  });
  nam.forEach((n) => assert.ok(Math.abs(sum(Object.values(out).map((o) => o[n])) - 100) < 1e-9, "năm " + n + ": các miền cộng lại 100%"));
  return out;
};

/* Lược đồ đơn giản (người soạn vẽ): lưới kinh tuyến (đường dọc nét đứt, “k°Đ” ngay dưới) và vĩ tuyến (đường ngang nét đứt, “v°B” ngay bên
   trái), cách đều theo độ; mỗi vùng là một hình chữ nhật nét đứt có nhãn “(k)” ở giữa; mỗi địa điểm một chấm tròn, tên hay nhãn “(k)” ngay bên trái.
   Trả về { vung: { "(k)": { vi: [từ, đến], kinh: [từ, đến] } }, diem: { tên: { vi, kinh } } } (độ, đổi từ toạ độ theo lưới). */
const docLuocDo = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "lược đồ");
  const tx = texts(svg), ln = tags(svg, "line").filter((l) => l.stroke === "line" && l["stroke-dasharray"]);
  const dung = ln.filter((l) => close(num(l, "x1"), num(l, "x2"))), nam_ = ln.filter(ngang);
  assert.ok(dung.length >= 3 && nam_.length >= 3 && dung.length + nam_.length === ln.length, "lưới: các đường dọc, đường ngang");
  const kinh = dung.map((l) => { const x = num(l, "x1"), t = tx.filter((t) => t["text-anchor"] === "middle" && close(+t.x, x) && +t.y > Math.max(num(l, "y1"), num(l, "y2")) && /^\d+°Đ$/.test(t.t));
    assert.equal(t.length, 1, "kinh tuyến nào cũng có số độ ngay dưới"); return { v: parseInt(t[0].t, 10), p: x }; });
  const vi = nam_.map((l) => { const yy = num(l, "y1"), t = tx.filter((t) => t["text-anchor"] === "end" && close(+t.y, yy + 5) && +t.x < Math.min(num(l, "x1"), num(l, "x2")) && /^\d+°B$/.test(t.t));
    assert.equal(t.length, 1, "vĩ tuyến nào cũng có số độ ngay bên trái"); return { v: parseInt(t[0].t, 10), p: yy }; });
  // đổi toạ độ ra độ: lưới cách đều (mỗi độ cùng một số đơn vị vẽ), kinh độ tăng sang phải, vĩ độ tăng lên trên
  const thang = (a, tenTruc, chieu) => {
    const s = [...a].sort((u, w) => u.v - w.v), k = (s[s.length - 1].p - s[0].p) / (s[s.length - 1].v - s[0].v);
    assert.ok(chieu * k > 0, tenTruc + ": số độ tăng đúng chiều");
    s.forEach((u) => assert.ok(Math.abs(u.p - (s[0].p + k * (u.v - s[0].v))) < 0.051, tenTruc + ": lưới cách đều"));
    return (p) => s[0].v + (p - s[0].p) / k;
  };
  const lon = thang(kinh, "kinh tuyến", 1), lat = thang(vi, "vĩ tuyến", -1), vung = {}, diem = {};
  tags(svg, "rect").filter((r) => r["stroke-dasharray"]).forEach((r) => {
    const x = num(r, "x"), yy = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    const n = tx.filter((t) => /^\(\d\)$/.test(t.t) && t["text-anchor"] === "middle" && Math.abs(+t.x - (x + w / 2)) < 0.051 && Math.abs(+t.y - 5 - (yy + h / 2)) < 0.051);
    assert.equal(n.length, 1, "vùng nào cũng có nhãn (k) ở giữa"); assert.ok(!vung[n[0].t], "mỗi nhãn một vùng");
    vung[n[0].t] = { vi: [lat(yy + h), lat(yy)], kinh: [lon(x), lon(x + w)] };
  });
  tags(svg, "circle").forEach((c) => {
    const t = tx.filter((t) => t["text-anchor"] === "end" && Math.abs(+t.x - (num(c, "cx") - 6)) < 0.051 && Math.abs(+t.y - (num(c, "cy") + 5)) < 0.051);
    assert.equal(t.length, 1, "chấm nào cũng có tên ngay bên trái"); diem[t[0].t] = { vi: lat(num(c, "cy")), kinh: lon(num(c, "cx")) };
  });
  assert.ok(Object.keys(vung).length + Object.keys(diem).length >= 3, "lược đồ có ít nhất ba vùng, địa điểm");
  return { vung, diem };
};

/* Trục thời gian: [{ nhan: "(k)", tu, den }] theo thứ tự trên trục. Trục là đoạn ngang có mũi tên, mỗi mốc một vạch dọc cắt trục và chữ
   của mốc ngay dưới vạch (giữa vạch, hoặc vạch cuối thì chữ kết thúc ở vạch); nhãn thời kì “(k)” ở trên trục, giữa hai mốc liền nhau (thời
   kì đầu: giữa đầu trục và mốc đầu). */
const docTruc = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "trục thời gian");
  const tx = texts(svg), ln = tags(svg, "line"), truc = ln.filter(ngang);
  assert.equal(truc.length, 1, "một trục ngang"); const ty = num(truc[0], "y1"), t0 = num(truc[0], "x1"), t1 = num(truc[0], "x2");
  const mui = tags(svg, "polygon"); assert.ok(mui.length === 1 && pts(mui[0].points).some(([x, yy]) => x > t1 && close(yy, ty)), "mũi tên ở cuối trục");
  const vach = ln.filter((l) => !ngang(l)).map((l) => { assert.ok(close(num(l, "x1"), num(l, "x2")) && num(l, "y1") < ty && num(l, "y2") > ty && num(l, "x1") > t0 && num(l, "x1") <= t1, "vạch dọc cắt trục"); return num(l, "x1"); }).sort((a, b) => a - b);
  assert.ok(vach.length >= 2, "ít nhất hai mốc");
  const moc = vach.map((x, i) => { const c = tx.filter((t) => +t.y > ty && ((t["text-anchor"] === "middle" && close(+t.x, x)) || (i === vach.length - 1 && t["text-anchor"] === "end" && close(+t.x, x))));
    assert.equal(c.length, 1, "mỗi vạch một mốc ghi ngay dưới"); return c[0].t; });
  const ki = tx.filter((t) => /^\(\d\)$/.test(t.t));
  assert.equal(ki.length, vach.length, "mỗi thời kì một nhãn (k)");
  return ki.map((t) => { assert.ok(+t.y < ty && t["text-anchor"] === "middle", "nhãn thời kì ở trên trục");
    const i = [t0, ...vach].findIndex((x, j, a) => j < a.length - 1 && close(+t.x, (x + a[j + 1]) / 2)); assert.ok(i >= 0, "nhãn " + t.t + " ở giữa hai mốc liền nhau");
    return { nhan: t.t, tu: i ? moc[i - 1] : null, den: moc[i] }; }).sort((a, b) => (a.nhan < b.nhan ? -1 : 1));
};
// câu nhiều lựa chọn xét từng lựa chọn bằng luật (biểu thức chữ → hàm tính trên số liệu): lựa chọn nào cũng khớp đúng một luật, đúng một
// lựa chọn đúng; trả về lựa chọn đúng (so với o[0])
const dungMot = (q, LUAT) => {
  const dung = q.o.filter((o) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "lựa chọn nào cũng có đúng một luật: " + o); return l[0][1](l[0][0]); });
  assert.equal(dung.length, 1, "đúng một lựa chọn đúng: " + JSON.stringify(dung)); return dung[0];
};


/* ---------- Lịch sử: bảng theo sách in năm 2026 (Lịch sử 11, Bài 7–13) ----------
   CAI_CACH: ba cuộc cải cách [người tiến hành, năm đầu, năm cuối] (Bài 9: Hồ Quý Ly cải cách từ cuối thế kỉ XIV, Triều Hồ đến năm 1407;
   Bài 10: Lê Thánh Tông trị vì 1460 – 1497; Bài 11: Minh Mạng trị vì 1820 – 1841). HO: chính sách của Hồ Quý Ly, Triều Hồ (Bài 9, tr. 61–63:
   hạn điền, thống kê nhân khẩu, nhà sư hoàn tục, khoa thi 1400 – 1407). LE_MINH: cải cách của Lê Thánh Tông, Minh Mạng (Bài 10–11, tr. 64–72):
   [năm, chữ nhận ra câu, đáp án]. BIEN: số liệu của Bài 12–13 (tr. 76–83, chữ đã sửa năm 2026: 21 trong 34 tỉnh, thành phố giáp biển, 13 đặc
   khu). QUAN_DAO: phạm vi hai quần đảo (Bài 12, tr. 78): [tên, vĩ độ từ, đến, kinh độ từ, đến] (phút đổi ra phần của độ). DIEM: vị trí trên
   lược đồ (toạ độ thật làm tròn 0,1 độ). BIEN_DAO: các sự kiện ở hai quần đảo (Bài 13, tr. 85–87): [chữ nhận ra trong ô sắp xếp, năm, cách
   ghi trong lời giải]. SU_KIEN: khởi nghĩa thời Bắc thuộc (Bảng 1, Bài 8, tr. 51), của câu sắp xếp ở kho giữa kì II (dò lộ ngày tháng). */
const CAI_CACH = [["Hồ Quý Ly", 1396, 1407], ["Lê Thánh Tông", 1460, 1497], ["Minh Mạng", 1820, 1841]];
const HO = { hanDien: 10, nhanKhau: 2, hoanTuc: 50, khoaThi: 2, nam: [1400, 1407], tienGiay: "1 quan 2 tiền giấy" };
const LE_MINH = [[1466, "Cuộc cải cách hành chính năm 1466", "12 thừa tuyên và phủ Trung Đô"], [1483, "Năm 1483, dưới thời vua Lê Thánh Tông", "Quốc triều hình luật (Luật Hồng Đức)"],
  [1829, "Năm 1829, vua Minh Mạng lập Nội các", "Văn thư phòng"], [1834, "Năm 1834, vua Minh Mạng lập cơ quan nào", "Cơ mật viện"]];
const BIEN = { dienTich: "3,5 triệu km²", tuyen: [5, 10], viDo: "Từ khoảng 3°N đến 26°B", tinhGiapBien: 21, tinh: 34, phia: ["đông", "nam", "tây nam"], ca: 2.3, dau: 550, daoLon: "Ba Bình" };
const QUAN_DAO = [["Hoàng Sa", 15 + 45 / 60, 17 + 15 / 60, 111, 113], ["Trường Sa", 6 + 30 / 60, 12, 111 + 30 / 60, 117 + 20 / 60]];
const DIEM = { "Đà Nẵng": [16.05, 108.2], "Cam Ranh": [11.9, 109.2] };
// Địa lí: vị trí ba thành phố lớn của Trung Quốc trên lược đồ đơn giản (toạ độ thật làm tròn 0,1 độ)
const THANH_PHO_TQ = { "Bắc Kinh": [39.9, 116.4], "Thượng Hải": [31.2, 121.5], "Quảng Châu": [23.1, 113.3] };
const BIEN_DAO = [["Nhật Bản tuyên bố chiếm", 1939, "Năm 1939"], ["Trung Hoa Dân quốc rút", 1946, "Năm 1946"], ["Quân đội Sài Gòn thất bại", 1974, "Tháng 1 – 1974"],
  ["Gạc Ma, Cô Lin, Len Đao", 1988, "Tháng 3 – 1988"]];
const SU_KIEN = [["Hai Bà Trưng", 40, "năm 40"], ["Bà Triệu", 248, "năm 248"], ["Lý Bí", 542, "năm 542"], ["Phùng Hưng", 790, "cuối thế kỉ VIII"]];
const suKien = (s) => { const m = BIEN_DAO.concat(SU_KIEN).filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
const tangLT = (a) => a.every((v, i) => !i || v > a[i - 1]), giamLT = (a) => a.every((v, i) => !i || v < a[i - 1]);
const vn1 = (x) => x.toFixed(1).replace(".", ","); // một chữ số thập phân như lời giải ghi (5,0; 1,0)
const CHECKS = [
  // ---- Lịch sử ----
  { id: "ls1", has: "Theo phép hạn điền thời Hồ", right: (q) => { coX(q, "tối đa " + HO.hanDien + " mẫu"); return HO.hanDien + " mẫu"; } },
  { id: "ls1", has: "Triều Hồ cho thống kê nhân khẩu từ bao nhiêu tuổi", right: (q) => { coX(q, "từ " + HO.nhanKhau + " tuổi trở lên"); return HO.nhanKhau + " tuổi"; } },
  { id: "ls2", has: "nhà sư chưa đến bao nhiêu tuổi", right: (q) => { coX(q, "chưa đủ " + HO.hoanTuc + " tuổi"); return HO.hoanTuc + " tuổi"; } },
  { id: "ls2", has: "Triều Hồ quy định mỗi quan tiền đồng", right: (q) => { coX(q, "mỗi quan tiền đồng được " + HO.tienGiay); return HO.tienGiay; } },
  { id: "lsr", has: "Triều Hồ mở mấy khoa thi", right: (q) => {
    const [a, b] = soNam(q.q, "Từ năm # đến năm #"); assert.deepEqual([a, b], HO.nam, "năm đầu, năm cuối của Triều Hồ"); coX(q, "Trong " + (b - a) + " năm");
    return ["Một", "Hai", "Ba"][HO.khoaThi - 1] + " khoa thi"; } },
  ...LE_MINH.map(([nam, has, dung]) => ({ id: nam < 1500 ? "ls1" : "ls2", has, right: (q) => { assert.ok(q.q.includes(String(nam)), "đề có năm " + nam); return dung; } })),
  { id: "ls1", has: "Vua Lê Thánh Tông và vua Minh Mạng tiến hành cải cách", right: (q) => {
    const tk = docTruc(q.svg);
    assert.deepEqual(tk.map((t) => [t.tu, t.den]), [[null, "1428"], ["1428", "1802"], ["1802", "1858"]], "ba thời kì trên trục: trước 1428, 1428 – 1802, 1802 – 1858");
    const thoiKi = (ai) => { const [, a, b] = CAI_CACH.find((c) => c[0] === ai), k = tk.filter((t) => (t.tu === null || +t.tu <= a) && b <= +t.den);
      assert.equal(k.length, 1, ai + " cải cách trong đúng một thời kì"); return k[0].nhan; };
    CAI_CACH.slice(1).forEach(([, a, b]) => coX(q, "từ năm " + a + " đến năm " + b)); coX(q, "thuộc thời kì " + thoiKi("Hồ Quý Ly"));
    return thoiKi("Lê Thánh Tông") + " và " + thoiKi("Minh Mạng");
  } },
  { id: "ls1", has: "cải cách hành chính địa phương thời Minh Mạng", essay: (q) => {
    const [bac, nam] = so(q.x, "phía bắc # tỉnh, phía nam # tỉnh"), [tong] = so(q.x, "chia thành # tỉnh");
    assert.equal(bac + nam, tong, "số tỉnh của hai miền cộng lại bằng số tỉnh cả nước");
    coThang(q, tong + " tỉnh", "phủ Thừa Thiên", "Bắc Thành", "Gia Định Thành", "Tổng đốc", "Tuần phủ"); coX(q, "Năm 1831 và năm 1832");
  } },
  { id: "ls2", has: "ba chính sách cải cách của Hồ Quý Ly", essay: (q) => { coThang(q, "ba lĩnh vực", "táo bạo", "chưa triệt để"); coX(q, "hạn điền", "tiền giấy", "chữ Nôm", "thành luỹ"); } },
  { id: "ls1", has: "Diện tích Biển Đông khoảng bao nhiêu", right: (q) => { coX(q, BIEN.dienTich); return BIEN.dienTich; } },
  { id: "ls1", has: "Thế giới có 10 tuyến vận tải biển", right: (q) => {
    assert.equal(so(q.q, "Thế giới có # tuyến")[0], BIEN.tuyen[1]); coX(q, BIEN.tuyen[0] + " trong " + BIEN.tuyen[1]); return BIEN.tuyen[0] + " tuyến"; } },
  { id: "ls2", has: "Đảo nào rộng nhất trong quần đảo Trường Sa", right: (q) => { coX(q, "0,6 km²"); return BIEN.daoLon; } },
  { id: "ls2", has: "Biển Đông trải rộng trong khoảng vĩ độ nào", right: (q) => { coX(q, BIEN.viDo.replace(/^Từ/, "từ")); return BIEN.viDo; } },
  { id: "ls1", has: "số tỉnh, thành phố ven biển", right: (q) => { coX(q, "Trong " + BIEN.tinh + " tỉnh", BIEN.tinhGiapBien + " đơn vị giáp biển"); return String(BIEN.tinhGiapBien); } },
  { id: "ls1", has: "Một đoàn tàu đi dọc bờ biển nước ta", right: (q) => {
    // ý c: biển chỉ ở phía đông (nước ta giáp Biển Đông ở ba phía); ý d: trữ lượng cá khai thác được hằng năm không đáng kể (khoảng 2,3 triệu tấn)
    assert.ok(/chỉ nằm ở phía đông/.test(q.o[2]) && /trữ lượng cá có thể khai thác hằng năm không đáng kể/.test(q.o[3]), "ý c, d theo bảng BIEN");
    coX(q, vn(BIEN.ca) + " triệu tấn", BIEN.phia.map((p) => "phía " + p).join(", ").replace(/, ([^,]+)$/, " và $1"), "dầu gần " + vn(BIEN.dau) + " triệu tấn");
    return [null, null, BIEN.phia.length === 1, BIEN.ca < 1]; } },
  { id: "ls2", has: "tàu Bê-lô-na bị đắm ở vùng biển Hoàng Sa", right: (q) => {
    // tàu Bê-lô-na (Đức) đắm ở Hoàng Sa, công ti bảo hiểm Anh đòi Trung Quốc bồi thường, chính quyền Mãn Thanh từ chối (Bài 13, Em có biết, tr. 85);
    // đề bài không nói tên nước của ngư dân, của công ti bảo hiểm
    assert.ok(!/Trung Quốc|Anh|Đức/.test(q.q), "đề bài không lộ tên nước"); coX(q, "Bê-lô-na của Đức", "công ti bảo hiểm của Anh", "Mãn Thanh không chịu trả");
    return "Chính quyền Mãn Thanh"; } },
  { id: "ls2", has: "Một hướng dẫn viên giới thiệu với du khách về lịch sử hai quần đảo Hoàng Sa", right: (q) => {
    // đội Hoàng Sa: từ thế kỉ XVII đến đầu thế kỉ XIX, mỗi năm đi từ tháng Hai đến tháng Tám (Tư liệu 1, tr. 84); cột hải đăng trên Hoàng Sa do người
    // Pháp xây năm 1937 (Hình 7); khảo sát khoa học ở Hoàng Sa năm 1925, ở Trường Sa năm 1927 (Bài 13, tr. 85)
    const DOI_HS = { tu: 1601, den: 1830, di: 2, ve: 8 }, HAI_DANG = 1937, KHAO_SAT = { "Hoàng Sa": 1925, "Trường Sa": 1927 };
    const [a, , c, d] = q.o, ks = /khảo sát khoa học ở quần đảo (Hoàng Sa|Trường Sa) sớm hơn ở quần đảo (Hoàng Sa|Trường Sa)\.$/.exec(d);
    assert.ok(/^Từ thế kỉ XVII/.test(a) && /khoảng nửa năm/.test(a) && /hải đăng/.test(c) && /từ thời đội Hoàng Sa/.test(c) && ks && ks[1] !== ks[2], "nhận ra bốn ý");
    coX(q, "tháng Hai", "tháng Tám", "năm " + HAI_DANG, "đầu thế kỉ XIX", "năm " + KHAO_SAT["Hoàng Sa"], "năm " + KHAO_SAT["Trường Sa"]);
    return [DOI_HS.tu <= 1700 && DOI_HS.ve - DOI_HS.di === 6, null, HAI_DANG <= DOI_HS.den, KHAO_SAT[ks[1]] < KHAO_SAT[ks[2]]]; } },
  { id: "ls1", has: "Sắp xếp các sự kiện sau liên quan tới hai quần đảo", right: (q) => {
    const sk = q.o.map(suKien); sk.forEach(([, , ghi]) => coX(q, ghi));
    assert.equal(new Set(sk.map((s) => s[1])).size, sk.length, "các sự kiện khác năm nhau");
    return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]); } },
  { id: "ls2", has: "Hai quần đảo đó là", right: (q) => {
    const { vung, diem } = docLuocDo(q.svg), gan01 = (a, b) => Math.abs(a - b) < 0.01;
    Object.entries(DIEM).forEach(([t, [v, k]]) => assert.ok(diem[t] && gan01(diem[t].vi, v) && gan01(diem[t].kinh, k), "vị trí " + t + " trên lược đồ"));
    const laQD = (k) => { const v = vung[k], r = QUAN_DAO.filter(([, a, b, c, d]) => gan01(v.vi[0], a) && gan01(v.vi[1], b) && gan01(v.kinh[0], c) && gan01(v.kinh[1], d));
      assert.equal(r.length, 1, "vùng " + k + " khớp phạm vi một quần đảo"); return r[0][0]; };
    const dp = (x) => { const d = Math.floor(x + 1e-9), p = Math.round((x - d) * 60); return d + "°" + (p ? p + "'" : ""); };
    QUAN_DAO.forEach(([, a, b, c, d]) => coX(q, "từ " + dp(a) + "B đến " + dp(b) + "B", "từ " + dp(c) + "Đ đến " + dp(d) + "Đ"));
    const dn = diem["Đà Nẵng"], v1 = vung["(1)"];
    assert.ok(v1.kinh[0] > dn.kinh && v1.vi[0] < dn.vi && dn.vi < v1.vi[1], "vùng (1) ở phía đông Đà Nẵng, như lời giải");
    return "(1) " + laQD("(1)") + ", (2) " + laQD("(2)"); } },
  // ---- Địa lí ----
  { id: "dl1", has: "vị trí ba thành phố lớn của Trung Quốc", right: (q) => {
    const { diem } = docLuocDo(q.svg), la = (k) => { const p = diem[k], r = Object.entries(THANH_PHO_TQ).filter(([, [v, kk]]) => Math.abs(p.vi - v) < 0.1 && Math.abs(p.kinh - kk) < 0.1);
      assert.equal(r.length, 1, "điểm " + k + " khớp đúng một thành phố"); coX(q, ": " + (r[0][0] === "Bắc Kinh" ? "thủ đô " : "") + r[0][0]); return r[0][0]; };
    assert.deepEqual(Object.keys(diem).sort(), ["(1)", "(2)", "(3)"], "ba điểm (1), (2), (3)");
    return ["(1)", "(2)", "(3)"].map(la).join(", "); } },
  { id: "dl1", has: "Mật độ dân số trung bình của Liên bang Nga", right: (q) => { const [d, s] = so(q.q, "có # triệu dân và rộng khoảng # triệu km²"); return Math.round((d / s) * 10) / 10; } },
  { id: "dl1", has: "nhóm từ 65 tuổi trở lên chiếm", right: (q) => { const [d, p] = so(q.q, "có # triệu dân, trong đó nhóm từ 65 tuổi trở lên chiếm #%"); return Math.round((d * p) / 10) / 10; } },
  { id: "dl1", has: "Trung bình mỗi ha cho bao nhiêu tạ lúa gạo", right: (q) => { const [sl, dt] = so(q.q, "thu được # nghìn tấn lúa gạo trên # nghìn ha"); return Math.round((sl / dt) * 100) / 10; } },
  { id: "dl2", has: "Số dân thành thị của Liên bang Nga", right: (q) => { const [d, p] = so(q.q, "có # triệu dân, #% số dân sống ở thành thị"); return Math.round((d * p) / 10) / 10; } },
  { id: "dl2", has: "Trung Quốc rộng khoảng", right: (q) => { const [s, d] = so(q.q, "rộng khoảng # triệu km²; năm 2020, số dân là # triệu người"); return Math.round(d / s); } },
  { id: "dl1", has: "trị giá xuất khẩu, nhập khẩu hàng hoá và dịch vụ của Nhật Bản", right: (q) => {
    // số liệu của Hình 24.3 (Địa lí 11, sách in năm 2026, tr. 126), làm tròn đến tỉ USD
    const d = docCot(q.svg, "Tỉ USD"), nam = Object.keys(d).sort(), XK = nam.map((n) => d[n]["Xuất khẩu"]), NK = nam.map((n) => d[n]["Nhập khẩu"]), tong = XK.map((v, i) => v + NK[i]);
    coX(q, "xuất khẩu " + XK.map((v) => vn(v)).join(", "), "nhập khẩu " + NK.map((v) => vn(v)).join(", "), "(" + vn(Math.min(...tong)) + " tỉ USD)");
    return dungMot(q, [
      [/^Năm (\d{4}), (?:trị giá )?nhập khẩu lớn hơn xuất khẩu$/, (m) => d[m[1]]["Nhập khẩu"] > d[m[1]]["Xuất khẩu"]],
      [/^Xuất khẩu năm sau luôn cao hơn năm trước$/, () => tangLT(XK)],
      [/^Tổng xuất, nhập khẩu năm (\d{4}) thấp nhất$/, (m) => tong[nam.indexOf(m[1])] === Math.min(...tong)]]); } },
  { id: "dl1", has: "tỉ trọng ba nhóm tuổi trong dân số Trung Quốc", right: (q) => {
    // số liệu của Bảng 26.1 (Địa lí 11, sách in năm 2026, tr. 136)
    const d = docMien(q.svg), D = "Dưới 15 tuổi", G = "Từ 15 đến 64 tuổi", C = "Từ 65 tuổi trở lên", nam = Object.keys(d[D]).sort(), day = (t) => nam.map((n) => d[t][n]);
    assert.deepEqual([day(D), day(G), day(C)], [[28.6, 24.8, 18.7, 17.0], [65.8, 68.4, 73.2, 70.0], [5.6, 6.8, 8.1, 13.0]], "số liệu như Bảng 26.1 của sách");
    coX(q, "dưới 15 tuổi " + day(D).map(vn1).join("; "), "từ 15 đến 64 tuổi " + day(G).map(vn1).join("; "), "từ 65 tuổi trở lên " + day(C).map(vn1).join("; "));
    return dungMot(q, [
      [/^Tỉ trọng của nhóm từ 65 tuổi trở lên ngày càng tăng$/, () => tangLT(day(C))],
      [/^Tỉ trọng nhóm 15 – 64 tuổi năm (\d{4}) cao hơn mọi năm trước$/, (m) => nam.filter((n) => n < m[1]).every((n) => d[G][m[1]] > d[G][n])],
      [/^Năm (\d{4}), trẻ dưới 15 tuổi chiếm hơn một phần ba$/, (m) => d[D][m[1]] * 3 > 100],
      [/^Tỉ trọng nhóm dưới 15 tuổi năm (\d{4}) chỉ bằng một nửa năm (\d{4})$/, (m) => Math.abs(d[D][m[1]] * 2 - d[D][m[2]]) < 0.5]]); } },
  { id: "dl2", has: "thuỷ sản khai thác và thuỷ sản nuôi trồng ở Nhật Bản", right: (q) => {
    const d = docDuong(q.svg, "Triệu tấn"), nam = d["Khai thác"].map((p) => p.nam), KT = d["Khai thác"].map((p) => p.v), NT = d["Nuôi trồng"].map((p) => p.v), i = (n) => nam.indexOf(+n);
    assert.deepEqual(d["Nuôi trồng"].map((p) => p.nam), nam, "hai đường cùng các năm");
    coX(q, "khai thác " + KT.map(vn1).join("; "), "nuôi trồng " + NT.map(vn1).join("; "));
    return dungMot(q, [
      [/^Sản lượng khai thác năm sau thấp hơn năm trước$/, () => giamLT(KT)],
      [/^Có năm sản lượng nuôi trồng vượt khai thác$/, () => NT.some((v, k) => v > KT[k])],
      [/^Năm (\d{4}), khai thác bằng khoảng năm lần nuôi trồng$/, (m) => Math.abs(KT[i(m[1])] / NT[i(m[1])] - 5) < 0.5],
      [/^Sản lượng nuôi trồng năm (\d{4}) cao hơn năm (\d{4})$/, (m) => NT[i(m[1])] > NT[i(m[2])]]]); } },
  { id: "dl2", has: "tỉ trọng các nhóm hàng trong giá trị xuất khẩu của Trung Quốc", right: (q) => {
    const d = docTron(q.svg), [a, b] = Object.keys(d).sort(), MM = "Máy móc, thiết bị", DM = "Hàng dệt may, giày dép", KH = "Hàng hoá khác";
    coX(q, `năm ${a}, máy móc, thiết bị ${d[a][MM]}, hàng dệt may, giày dép ${d[a][DM]}, hàng hoá khác ${d[a][KH]}`, `năm ${b} lần lượt là ${d[b][MM]}, ${d[b][DM]}, ${d[b][KH]}`);
    return dungMot(q, [
      [/^Năm (\d{4}), máy móc, thiết bị chiếm một nửa$/, (m) => d[m[1]][MM] === 50],
      [/^Tỉ trọng hàng dệt may, giày dép tăng lên$/, () => d[b][DM] > d[a][DM]],
      [/^Năm (\d{4}), hàng dệt may, giày dép chiếm tỉ trọng lớn nhất$/, (m) => d[m[1]][DM] === Math.max(...Object.values(d[m[1]]))],
      [/^Tỉ trọng nhóm hàng hoá khác giảm đi$/, () => d[b][KH] < d[a][KH]]]); } },
  { id: "dl1", has: "xuất khẩu, nhập khẩu hàng hoá của Trung Quốc (số liệu tự đặt", essay: (q) => {
    const xn = [1990, 2005, 2022].map((y) => so(q.q, "năm " + y + ", xuất khẩu # và nhập khẩu #")), [[x0, n0], , [x2, n2]] = xn;
    const lanX = Math.round(x2 / x0), lanN = Math.round(n2 / n0), cc = xn.map(([a, b]) => vn(a - b));
    assert.ok(xn.every(([a, b]) => a > b), "năm nào cũng xuất siêu, như thang chấm");
    coThang(q, "khoảng " + lanX + " lần", "khoảng " + lanN + " lần", "năm nào cũng xuất siêu", cc[0] + ", " + cc[1] + " rồi " + cc[2] + " tỉ USD");
    coX(q, "gấp khoảng " + lanX + " lần", "gấp khoảng " + lanN + " lần", cc[0] + " tỉ USD năm 1990", cc[1] + " tỉ USD năm 2005", cc[2] + " tỉ USD năm 2022"); } },
  { id: "dl1", has: "sang Nhật Bản du học năm 2020", right: (q) => {
    // ý a: số dân giảm (tỉ lệ tăng âm); ý c: phần lớn sống ở thành phố (tỉ lệ dân thành thị trên 50%); ý d: nhiều người chưa có dịch vụ y tế,
    // giáo dục cơ bản (sai khi HDI thuộc nhóm rất cao, từ 0,8)
    assert.ok(/số dân cả nước đang giảm/.test(q.o[0]) && /Phần lớn người Nhật sống ở thành phố/.test(q.o[2]) && /chưa được chăm sóc sức khoẻ/.test(q.o[3]), "ý a, c, d");
    const [tg] = so(q.x, "tỉ lệ tăng dân số là #%"), [tt] = so(q.x, "tỉ lệ dân thành thị là #%"), [hdi] = so(q.x, "HDI đạt #");
    return [tg < 0, null, tt > 50, !(hdi >= 0.8)]; } },
  { id: "dl2", has: "Mỗi nhận định sau về nền kinh tế Nhật Bản năm 2020", right: (q) => {
    // ý a: nông nghiệp, lâm nghiệp và thuỷ sản đóng góp vào GDP nhiều hơn công nghiệp; ý b: khoảng 7 trong 10 lao động làm dịch vụ; ý c: phần lớn hàng
    // hoá trong nước chở bằng đường hàng không (sai khi đường bộ chiếm hơn một nửa)
    assert.ok(/đóng góp vào GDP nhiều hơn công nghiệp/.test(q.o[0]) && /Cứ 10 người lao động thì có khoảng 7 người/.test(q.o[1]) && /đường hàng không/.test(q.o[2]), "ý a, b, c");
    const [nn] = so(q.x, "chỉ chiếm khoảng #% GDP"), [cn] = so(q.x, "công nghiệp chiếm khoảng #% GDP"), [dv] = so(q.x, "khoảng #% người lao động"), [bo] = so(q.x, "đường bộ đảm nhận hơn #%");
    return [nn > cn, Math.round(dv / 10) === 7, bo < 50, null]; } }
];
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, c.id.endsWith("r") ? m.pool.id : m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Gợi ý: /.test(q.x), "bài gợi ý mở đầu bằng “Gợi ý:”");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want);
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
        coX(q, vn(q.ans));
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "order").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
assert.deepEqual([...new Set(LS.kho.filter((q) => q.svg).map((q) => LOAI_HINH.get(q.svg)))].sort(), ["lược đồ", "trục thời gian"], "Lịch sử: hình là trục thời gian, lược đồ");
{
  const loai = (kind) => DL.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  ["cột", "tròn", "đường", "miền"].forEach((k) => assert.ok(loai(k) >= 1, "Địa lí: có hình " + k));
  DL.DE.forEach((id) => assert.ok(DL.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có hình"));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// 34 đơn vị hành chính cấp tỉnh (Nghị quyết 202/2025/QH15)
const TINH = ["Hà Nội", "Huế", "Hải Phòng", "Đà Nẵng", "Cần Thơ", "Thành phố Hồ Chí Minh", "Lai Châu", "Điện Biên", "Sơn La", "Lạng Sơn", "Quảng Ninh",
  "Thanh Hoá", "Nghệ An", "Hà Tĩnh", "Cao Bằng", "Tuyên Quang", "Lào Cai", "Thái Nguyên", "Phú Thọ", "Bắc Ninh", "Hưng Yên", "Ninh Bình", "Quảng Trị",
  "Quảng Ngãi", "Gia Lai", "Khánh Hoà", "Lâm Đồng", "Đắk Lắk", "Đồng Nai", "Tây Ninh", "Vĩnh Long", "Đồng Tháp", "Cà Mau", "An Giang"];
assert.equal(TINH.length, 34);
// thành phố của nước ngoài (Địa lí 11: khu vực, quốc gia trên thế giới) gọi là “thành phố …”
const THANH_PHO_NGOAI = ["Niu Oóc", "Mát-xcơ-va", "Xanh Pê-téc-bua", "Tê-hê-ran", "Bát-đa", "Ri-át", "I-xtan-bun"];
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa – Vũng Tàu", "Bà Rịa - Vũng Tàu", "Bình Dương", "Bình Phước",
  "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên Huế"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1814, 2024)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, hoà, khoẻ, tuỳ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “cấp huyện”, “63 tỉnh”; tỉnh đã nhập chỉ ghi kèm “nay thuộc …”
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    // Thái Bình Dương, sông Thái Bình, Bình Định Vương (tước hiệu Lê Lợi xưng năm 1418) không phải tên tỉnh
    const s2 = s.replace(/Thái Bình Dương|sông (?:Hồng, )?Thái Bình|Bình Định Vương/g, "");
    TINH_CU.forEach((t) => { if (s2.includes(t)) assert.ok(new RegExp(escRe(t) + " \\(nay (?:thuộc|là) ").test(s2), at + ": tên tỉnh cũ “" + t + "” không ghi tên mới"); });
    [...s.matchAll(/(?:tỉnh|thành phố) (\p{Lu}[\p{L}]*(?: \p{Lu}[\p{L}]*)*)/gu)].forEach((x) => assert.ok(TINH.includes(x[1]) || TINH.includes("Thành phố " + x[1]) || THANH_PHO_NGOAI.includes(x[1]) || /^\p{Lu}$/u.test(x[1]) || /^Hồ Chí Minh$/.test(x[1]), at + ": tên tỉnh, thành phố không có trong 34 đơn vị: " + x[0]));
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn"); // “triệu người”: ghi đủ (L73)
}));
// Lịch sử: thế kỉ viết bằng số La Mã, “TCN” như sách; không “6/3/1946”, “6-3-1946”
LS.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/thế kỉ \d|(?<!\d)\d{1,2}\/\d{1,2}(?!\d)|\b\d{1,2}-\d{1,2}-\d{4}\b|trước Công nguyên/.test(s), ten.get(q) + ": thế kỉ, năm viết như sách (thế kỉ VII, TCN): " + s)));

/* ---------- lời dặn, mức độ, ma trận ---------- */
const chuanDau = (s) => String(s).replace(/\s+[-–—]\s+/g, " – ").replace(/^(\d)\.\s*/, "$1. ").trim();
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”: câu của các đề cố định, câu riêng của đề ngẫu
  // nhiên); chủ đề mới đủ 10 câu ngay trong kho này
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.BAI.filter((b) => !b[3]).forEach(([t]) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề mới dưới 10 câu chấm tự động trong kho: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trọng tâm, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu
    // về đề chung của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith(m.CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + m.CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng trong file câu hỏi (như của hai đề cố định); câu riêng chỉ ở ô có rút, không là tự luận
  if (m.RIENG) assert.equal(bank(m.pool.id).note, bank(m.DE[0]).note, m.pool.id + ": lời dặn của đề ngẫu nhiên");
  m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] >= 1 && q.type !== "essay", ten.get(q) + ": câu riêng ở ô có rút, không là tự luận"));
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book), ghi gọn (mọi từ của chủ đề, trừ từ nối, có trong tên các bài, theo thứ
  // tự) hay tên quốc gia in đậm trong mục lục mà các bài của chủ đề thuộc về; bài nằm giữa phạm vi mà không có chủ đề: đúng KHONG
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, c]) => {
      const tenBai = b.map((k) => ml[k]).join(". ");
      b.forEach((k) => assert.ok(ml[k], m.ma + ": Bài " + k + " có trong mục lục"));
      if (c && c.vung) {
        assert.equal(c.vung, t, m.ma + ": chủ đề “" + t + "” là tên quốc gia"); const i = md.indexOf("**" + c.vung + "**"); assert.ok(i >= 0, m.ma + ": “" + c.vung + "” có trong mục lục");
        b.forEach((k) => { const j = md.indexOf("Bài " + k + ". "); assert.ok(j > i && !/\*\*/.test(md.slice(i + c.vung.length + 4, j)), m.ma + ": Bài " + k + " thuộc " + c.vung); });
      } else if (c && c.gon) {
        const nguon = " " + boDau(tenBai) + " "; let i = 0;
        boDau(t).split(" ").filter((w) => !c.noi || w !== boDau(c.noi)).forEach((w) => { const j = nguon.indexOf(" " + w + " ", i); assert.ok(j >= 0, m.ma + ": từ “" + w + "” của chủ đề ghi gọn “" + t + "” có trong tên Bài " + b.join(", ")); i = j + w.length + 1; });
      } else assert.equal(t, tenBai, m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
    const bai = m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number)), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!m.BAI.some((x) => x[1].includes(b))) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Lịch sử có thêm câu sắp xếp sự kiện
  assert.ok(m.kho.every((q) => (m === LS ? ["mc", "tf4", "order", "essay"] : ["mc", "tf4", "num", "essay"]).includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === DL) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn đáp án là số");
  if (m === LS) assert.ok(dem((q) => q.type === "order") <= 2, m.ma + ": nhiều nhất 2 câu sắp xếp");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận có lời dặn “Bạn hãy…”: " + ten.get(q))); // gọi người làm bài là “bạn” (Phiên RS12)
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu sắp xếp: 4 ô, mỗi ô là một sự kiện trong bảng
  m.kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length === 4 && /theo (?:trình tự|thứ tự) thời gian/.test(q.q), "câu sắp xếp 4 sự kiện theo trình tự thời gian: " + ten.get(q)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q) + " " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|sau|từ|đến|năm)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${ten.get(q)} ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + ten.get(q));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn
  const le = mc.filter((q) => { const L = q.o.map((o) => o.length); return L[0] > Math.max(...L.slice(1)) || L[0] < Math.min(...L.slice(1)); });
  assert.ok(le.length * 3 <= mc.length && le.length * 6 >= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu: ` + le.map((q) => ten.get(q)).join(", "));
  m.le = le.length + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (so sau khi bỏ dấu câu, khoảng trắng)
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const caFile = file.map((q) => goc(q.q));
  m.kho.forEach((q) => assert.equal(caFile.filter((k) => k === goc(q.q)).length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)));
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/lichsu-diali11-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   các kho Lịch sử và Địa lí lớp 4–9 (4-lsdl.js … 9-lsdl.js: Biển Đông, biển đảo Việt Nam, nhà Hồ, Lê Thánh Tông, Minh Mạng, các cuộc khởi
   nghĩa), 10-lichsu.js, 10-diali.js, 12-lichsu.js, 12-diali.js (cả đề thi thử tốt nghiệp có câu lớp 11 về cải cách, Biển Đông) và hai đề cố
   định của kho giữa kì II lớp 11, và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của
   nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "ý nào đúng, ý nào sai", "mỗi nhận định sau đúng hay sai", "từng nhận định dưới đây đúng hay sai", "các ý dưới đây đúng hay sai",
    "nhận xét nào sau đây", "số liệu tự đặt", "người soạn vẽ", "người soạn viết", "theo trình tự thời gian", "theo thứ tự thời gian", "sau đây", "bao nhiêu",
    "biển đông", "hoàng sa", "trường sa", "liên bang nga", "nhật bản", "trung quốc", "thực dân pháp", "cho biểu đồ về", "làm tròn kết quả đến hàng phần mười",
    "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng đơn vị", "khởi nghĩa lam sơn", "phong trào tây sơn", "hồ quý ly", "triều hồ",
    "lê thánh tông", "minh mạng", "tỉ trọng", "sản lượng", "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng", "mật độ dân số", "xuất khẩu",
    "nhập khẩu", "khí hậu", "ôn đới", "cận nhiệt", "tỉ lệ dân thành thị", "số dân thành thị", "dân thành thị", "thành thị", "số dân", "diện tích",
    "năng suất", "trữ lượng", "khoáng sản", "thuỷ sản", "nuôi trồng", "khai thác", "điện mặt trời", "điện gió", "điện hạt nhân", "thuỷ điện", "nhiệt điện", "nguồn điện",
    "cán cân xuất, nhập khẩu", "cán cân", "hàng hoá", "tỉ usd"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase().replace(/(\p{L})-(?=\p{L})/gu, "$1"); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["4-lsdl.js", "5-lsdl.js", "6-lsdl.js", "7-lsdl.js", "8-lsdl.js", "9-lsdl.js", "10-lichsu.js", "10-diali.js", "12-lichsu.js", "12-diali.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f + " để so"));
  const giua = new Set(MON.flatMap((m) => [...new Set(m.cu.map((q) => q.src))]));
  const ca = BANKS.filter((b) => FILE.includes(b.file) || giua.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên 9am): chỉ chung tên vài đảo ở lựa chọn; câu này hỏi đảo rộng nhất của Trường Sa, câu lớp 12 hỏi các đảo của sự kiện tháng 3 – 1988
  const GAN_DA_XEM = ["ls2#16 ~ lichsu12-tn-de3"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["liên bang nga", "của nhật bản", "của trung quốc", "nông nghiệp lâm", "nghiệp lâm nghiệp", "lâm nghiệp và", "nghiệp và thuỷ",
  "và thuỷ sản", "công nghiệp và", "nghiệp và xây", "và xây dựng", "khoa học công", "học công nghệ", "sự phát triển", "phát triển của", "của biển đông",
  "quần đảo hoàng", "đảo hoàng sa", "quần đảo trường", "đảo trường sa", "hoàng sa trường", "sa trường sa", "chiến tranh bảo", "tranh bảo vệ", "bảo vệ tổ",
  "vệ tổ quốc", "khởi nghĩa lam", "nghĩa lam sơn", "của nhà nước", "của triều đình", "đảo quần đảo", "các đảo quần", "của việt nam", "việt nam và",
  "phát triển kinh", "triển kinh tế", "nhóm từ 65", "từ 65 tuổi", "65 tuổi trở", "tuổi trở lên", "qua các năm", "ngày càng tăng"]);
// đã xem (Phiên N11-ck2-lichsu-diali): chữ chung, câu kia không nói tới điều câu này hỏi. “quyền lực của” ở lời giải câu hạn nô (Triều Hồ củng
// cố quyền lực của Nhà nước trung ương) không cho biết mục đích chính sách miền núi của Minh Mạng; “U-ran” ở câu vùng kinh tế của kho giữa kì II là tên vùng kinh tế, không nói dãy núi nào ngăn cách
// phần châu Âu, châu Á của Liên bang Nga; “ở vùng núi” ở câu miền Tây Trung Quốc nói về sông của Trung Quốc, không nói về khoáng sản của Liên
// bang Nga.
const DA_XEM = ["ls1#8 → ls2#13: quyền lực của", "dlgk2#22 → dl1#1: u ran", "dl1#19 → dl2#2: ở vùng núi"];
// tên riêng nhiều chữ (quốc gia, vùng đất, nhân vật, địa danh, cơ quan, bộ luật, văn kiện): mỗi tên tính là một từ khi so với chữ của sách và
// của kho khác
const GOP = [
  // Lịch sử, Bài 7–8 (ôn)
  "Trần Quốc Tuấn", "Hưng Đạo Vương", "Lý Công Uẩn", "Nguyễn Trãi", "Lê Lợi", "Lam Sơn", "Lũng Nhai", "Đông Quan", "Diên Hồng", "Bình Than", "Bình Định Vương",
  "Bắc Bình Vương", "Nguyễn Huệ", "Quang Trung", "Phùng Hưng", "Đường Lâm", "Tống Bình", "Hai Bà Trưng", "Hát Môn", "Mê Linh", "Cổ Loa", "Tô Định",
  "Vạn Kiếp", "Bạch Hạc", "Hoa Lư", "Phong Châu", "Thiên Trường", "An Dương Vương", "Cao Lỗ", "Âu Lạc", "Bình Ngô đại cáo", "Hịch tướng sĩ", "Chiếu dời đô",
  "Nam quốc sơn hà", "Tây Ban Nha", "Bồ Đào Nha", "Sơn Trà", "Gia Định", "Bắc Kì", "Thanh Hoá", "Hà Nội", "Tây Sơn", "Lê sơ",
  // Lịch sử, Bài 9–11
  "Hồ Quý Ly", "Triều Hồ", "Hồ Hán Thương", "Đại Ngu", "Đại Việt", "Tây Đô", "Đa Bang", "Ngô Bệ", "Phạm Sư Ôn", "Chăm-pa", "Lê Thánh Tông", "Minh Mạng",
  "Gia Long", "Lục Bộ", "Lục Tự", "Lục Khoa", "Trung Đô", "Thăng Long", "Hải Tây", "Bắc Thành", "Gia Định Thành", "Thừa Thiên", "Tổng đốc", "Tuần phủ",
  "Cơ mật viện", "Văn thư phòng", "Thị thư viện", "Nội các", "Đô sát viện", "Hàn lâm viện", "Quốc tử giám", "Văn Miếu", "Quốc Tử Giám", "Thái học sinh",
  "Quốc triều hình luật", "Luật Hồng Đức", "Hoàng Việt luật lệ", "Luật Gia Long", "Hình thư", "Đại Việt sử kí toàn thư",
  // Lịch sử, Bài 12–13
  "Biển Đông", "Thái Bình Dương", "Ấn Độ Dương", "Địa Trung Hải", "Ma-lắc-ca", "Hoàng Sa", "Trường Sa", "quần đảo Hoàng Sa", "quần đảo Trường Sa",
  "đặc khu Hoàng Sa", "đặc khu Trường Sa", "Ba Bình", "Song Tử Tây", "Sinh Tồn", "Gạc Ma", "Cô Lin", "Len Đao", "Cam Ranh", "Đà Nẵng", "Khánh Hoà",
  "Quảng Ngãi", "Quảng Nghĩa", "Quảng Ninh", "An Giang", "An Vĩnh", "đội Hoàng Sa", "đội Bắc Hải", "Lê Quý Đôn", "Phủ biên tạp lục", "Xan Phran-xi-xcô",
  "Trung Hoa Dân quốc", "Sài Gòn", "Hoàng đế An Nam", "Bộ Ngoại giao Pháp", "Liên hợp quốc", "Công ước của Liên hợp quốc về Luật Biển năm 1982",
  "Tuyên bố về ứng xử của các bên ở Biển Đông", "Luật Biên giới quốc gia", "Luật Biển Việt Nam", "Thành phố Hồ Chí Minh", "Việt Nam",
  // Địa lí, Bài 20–27
  "Liên bang Nga", "U-ran", "A-pa-lát", "Cáp-ca", "An-tai", "Xi-bia", "Tây Xi-bia", "Đông Âu", "Bắc Băng Dương", "Bai-can", "Von-ga", "Mát-xcơ-va",
  "Xanh Pê-téc-bua", "Tác-ta", "Chu-vát", "Mi-xi-xi-pi", "Nhật Bản", "Hôn-su", "Hô-cai-đô", "Kiu-xiu", "Xi-cô-cư", "Cư-rô-si-ô", "Ôi-a-si-vô", "Tô-ky-ô",
  "Ky-ô-tô", "Si-na-nô", "Phú Sĩ", "Can-tô", "Can-sai", "Shin-tô", "Sin-can-sen", "Na-ri-ta", "Ha-nê-đa", "Trung Quốc", "Hoàng Hà", "Trường Giang", "Hoa Bắc",
  "Hoa Trung", "Hi-ma-lay-a", "Ê-vơ-rét", "Thiên Sơn", "Côn Luân", "Thượng Hải", "Bắc Kinh", "Vạn Lý Trường Thành", "Tử Cấm Thành", "Tần Thuỷ Hoàng",
  "Hoa Kỳ", "Hàn Quốc", "Tây Nam Á", "Đông Nam Á", "Nam Phi", "Kru-gơ", "Xi-ê-ra Nê-va-đa", "Pê-tra", "Hin-đu", "Do Thái",
  // tên riêng Địa lí của kho giữa kì II (tests/lichsu-diali11-gk2.js)
  "Ti-grơ", "Ơ-phrát", "Lưỡng Hà", "Péc-xích", "Xuy-ê", "A-ráp", "Ca-xpi", "Biển Đỏ", "Biển Đen", "Ả-rập", "A-rập Xê-út", "Các Tiểu vương quốc A-rập Thống nhất", "Thổ Nhĩ Kỳ", "I-xra-en", "I-ran", "I-rắc", "Xi-ri", "Nê-phút", "Rúp-en Kha-li", "Ha-oai", "A-la-xca", "Ngũ Hồ", "Coóc-đi-e", "Rốc-ki", "Nê-va-đa", "Đồng bằng Trung tâm", "Đồng bằng Lớn", "Vành đai Mặt Trời", "Niu Oóc", "Phố Uôn", "Át-lan-ta", "Si-ca-gô", "Lốt An-giơ-lét", "Đa-lát", "Phi-la-đen-phi-a", "Bô-xtơn", "Ca-na-đa", "Mê-hi-cô", "Ca-li-nin-grát", "I-ê-nít-xây", "Ô-bi", "Lê-na", "Viễn Đông", "Trung tâm đất đen", "Lít-va", "Ba Lan", "Đại Tây Dương"
];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_LS, ...CHU_DE_DL, "mỗi ý sau đúng hay sai", "Mỗi nhận định sau đúng hay sai", "Nhận xét nào sau đây đúng", "Cho biểu đồ về",
  "Cho bảng số liệu về", "số liệu tự đặt", "người soạn vẽ", "Lược đồ đơn giản", "theo trình tự thời gian", "sự kiện sớm nhất đứng đầu",
  "Một số câu cần máy tính cầm tay", "thì xem đề cương của trường", "Làm tròn kết quả đến hàng phần mười", "Làm tròn kết quả đến hàng đơn vị",
  // Lịch sử: tên bài, chủ đề, thuật ngữ
  "Chiến tranh bảo vệ Tổ quốc và chiến tranh giải phóng dân tộc trong lịch sử Việt Nam", "Một số cuộc khởi nghĩa và chiến tranh giải phóng trong lịch sử Việt Nam",
  "từ thế kỉ III trước Công nguyên đến cuối thế kỉ XIX", "trước Cách mạng tháng Tám năm 1945", "Một số cuộc cải cách lớn trong lịch sử Việt Nam (trước năm 1858)",
  "Cuộc cải cách của Lê Thánh Tông (thế kỉ XV)", "Cuộc cải cách của Minh Mạng (nửa đầu thế kỉ XIX)",
  "Lịch sử bảo vệ chủ quyền, các quyền và lợi ích hợp pháp của Việt Nam ở Biển Đông", "cải cách của Hồ Quý Ly và Triều Hồ",
  "cải cách của vua Lê Thánh Tông", "cải cách của Lê Thánh Tông", "cải cách của vua Minh Mạng", "cải cách của Minh Mạng", "chiến tranh bảo vệ Tổ quốc", "chiến tranh giải phóng",
  "kháng chiến chống thực dân Pháp", "khởi nghĩa Lam Sơn", "phong trào Tây Sơn", "chủ quyền, quyền và lợi ích hợp pháp", "quyền và lợi ích hợp pháp",
  "an ninh, an toàn hàng hải", "Hội nghị Hoà bình",
  // Địa lí: tên bài, thuật ngữ như sách
  "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga", "Kinh tế Liên bang Nga", "Cộng hoà nhân dân Trung Hoa", "vị trí địa lí",
  "điều kiện tự nhiên", "tài nguyên thiên nhiên", "kinh tế – xã hội", "khoa học – công nghệ", "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng",
  "cơ cấu dân số già", "tỉ lệ dân thành thị", "mật độ dân số", "GDP bình quân đầu người", "chỉ số phát triển con người", "tỉ lệ tăng dân số",
  "hàng hoá và dịch vụ", "xuất siêu", "nhập siêu", "cải cách, mở cửa", "đặc khu kinh tế", "năng lượng tái tạo", "khai thác dầu khí",
  "dầu mỏ và khí tự nhiên", "dầu mỏ, khí tự nhiên", "rừng lá kim", "đô thị vệ tinh", "trung tâm tài chính", "đường ống", "cơ cấu dân số vàng", "cơ cấu dân số trẻ",
  "hàng không – vũ trụ", "điện tử – tin học"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = ["Đem đại nghĩa để thắng hung tàn, Lấy chí nhân để thay cường bạo", "Nó cậy trường trận, ta dựa vào đoản binh. Dùng đoản binh chế trường trận là sự thường của binh pháp",
  "Họ Nguyễn đặt đội Hoàng Sa 70 suất lấy người xã An Vĩnh sung vào, cắt phiên mỗi năm cứ tháng Hai nhận giấy sai đi", "Đến kì tháng Tám thì về"];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp
   có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”, “đạt”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách
   thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung
   của môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không
   tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Ô của câu sắp xếp: hai ô liền nhau theo đúng thứ tự có ở
   câu sắp xếp kia thì in ra để xem tay. */
const DON_VI = "(?:triệu người|nghìn người|tỉ USD|USD\\/người|USD|triệu tấn|triệu|tấn|người\\/km²|tạ\\/ha|ha|‰|%|năm|lần)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    else if (q.type === "order") C = q.o.slice(1).map((o, i) => [q.o[i], o]);
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u.startsWith(d.u) || d.u.startsWith(yy.u)))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (q.type === "order") { if (p.type === "order") C.forEach(([a, b]) => { const i = p.o.indexOf(a); if (i >= 0 && p.o[i + 1] === b) chuLo.push(at + a + " → " + b); }); return; }
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
// Lịch sử: thời điểm của các sự kiện trong câu sắp xếp (của kho này và của kho giữa kì II), ghi như lời giải, có ở câu kia thì lộ thứ tự
// (đã xem: NGAY_DA_XEM)
const ngayCua = (q) => [...new Set((q.type === "order" ? q.o : []).map((d) => suKien(d)[2]))];
const coNgay = (s, g) => new RegExp("(?<![\\d,]|[\\d,] )" + escRe(g.replace(/^khoảng /, "")) + "(?![\\dIVXL])", "i").test(s);
const loNgay = (qs, M, tenCau, chap = () => true) => {
  const cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2), ra = [];
  qs.forEach((q) => ngayCua(q).forEach((g) => qs.forEach((p) => { if (cungLuc(p, q) && chu(p).some((s) => coNgay(s, g))) ra.push(`${tenCau(p)} → ${tenCau(q)}: ngày ${g}`); })));
  return ra;
};
// thời điểm đã xem tay: trùng mà không nói thời điểm của sự kiện trong câu sắp xếp
const NGAY_DA_XEM = [];
const lo = [], chuLo = [], ngay = [];
// cặp câu của kho này với nhau; cặp câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, không rút tự luận)
MON.forEach((m) => {
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[3] && b[0] === q.topic));
  const chap = (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay");
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), chap); lo.push(...r.lo); chuLo.push(...r.chuLo);
  if (m === LS) ngay.push(...loNgay(m.kho.concat(cu), m.M, (q) => ten.get(q), chap));
});
NGAY_DA_XEM.forEach((g) => assert.ok(ngay.includes(g), "dòng đã xem không còn, bỏ khỏi NGAY_DA_XEM: " + g));
lo.push(...ngay.filter((g) => !NGAY_DA_XEM.includes(g)));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ; cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn; câu trích nguyên văn (TRICH) không tính.
   Chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length);
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/lichsu-diali12-gk2.js): băm mọi chuỗi k từ của chữ đã chuẩn hoá, chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), H = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" | "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
// chữ của câu và lời dặn của đề chứa câu (mỗi lời dặn so một lần)
const chuMoi = (q) => chu(q).concat(MON.find((m) => m.kho.includes(q)).DE.map((id) => bank(id).note).filter((nt, i, a) => a.indexOf(nt) === i && bank(q.src).note === nt));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-11", m.sach))), "OnUp-Book có " + m.sach));
  const sach = new Set(), them = (t, k) => { const w = t.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) sach.add(k + ":" + w.slice(i, i + k).join(" ")); };
  SACH.forEach((f) => { const t = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")); them(t, 8); if (process.env.DO_SACH) them(t, 6); });
  const bao = (k) => tatCa.flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => sach.has(k + ":" + c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}

/* ---------- tự thử: bộ dò lộ đáp án, bộ đọc hình bắt được chỗ cố ý viết sai ---------- */
{
  const tim = (has) => { const r = tatCa.filter((q) => q.q.includes(has)); assert.equal(r.length, 1, "tự thử: cần đúng một câu có “" + has + "”"); return r[0]; };
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 40)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  // số ở vị trí kết quả của câu kia, cùng đơn vị: lộ; số không ở vị trí kết quả: không lộ
  const nangSuat = tim("Trung bình mỗi ha cho bao nhiêu tạ lúa gạo"), thep = tim("Trung Quốc sản xuất khoảng 56,5% sản lượng thép");
  assert.deepEqual(thuLo([nangSuat, gia(thep, "Năng suất lúa năm đó đạt 66,4 tạ/ha.")]), ["66,4 tạ/ha"]);
  assert.deepEqual(thuLo([nangSuat, gia(thep, "Có 66,4 nghìn công nhân.")]), []);
  // đáp án bằng chữ có ở câu kia: in ra để xem
  const coMat = tim("Năm 1834, vua Minh Mạng lập cơ quan nào"), mienNui = tim("Ở miền núi, vua Minh Mạng");
  assert.deepEqual(thuLo([coMat, gia(mienNui, "Về sau, " + coMat.o[0] + " bàn việc quân.")]), [tuCua(coMat.o[0]).join(" ")]);
  // hai ô liền nhau đúng thứ tự có ở câu sắp xếp kia: báo ở cả hai chiều
  const xep = LS.kho.filter((q) => q.type === "order"), [x1] = xep;
  assert.equal(xep.length, 1, "tự thử: một câu sắp xếp");
  assert.deepEqual(thuLo([x1, Object.assign({}, x1, { q: "Bản thử. " + x1.q, o: [x1.o[1], x1.o[2], x1.o[0], x1.o[3]] })]), [x1.o[1] + " → " + x1.o[2], x1.o[1] + " → " + x1.o[2]]);
  // thời điểm của sự kiện trong câu sắp xếp có ở câu kia (không phân biệt hoa thường); “năm 19390” không phải “năm 1939”
  const thuNgay = (qs) => loNgay(qs, LS.M, (q) => q.q.slice(0, 40)).map((s) => s.replace(/^.*: /, ""));
  const tauDam = tim("tàu Bê-lô-na bị đắm ở vùng biển Hoàng Sa");
  assert.deepEqual(thuNgay([x1, gia(tauDam, "Từ năm 1939, có tranh chấp.")]), ["ngày Năm 1939"]);
  assert.deepEqual(thuNgay([x1, gia(tauDam, "Năm 19390, chưa có gì.")]), []);
  assert.deepEqual(thuNgay([x1, gia(tauDam, "Đến tháng 3 – 1988, có trận đánh.")]), ["ngày Tháng 3 – 1988"]);
  // bộ đọc hình bắt được số ghi lệch, mốc lệch, lưới lệch
  const hinh = (has) => tim(has).svg, sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const cot = hinh("trị giá xuất khẩu, nhập khẩu hàng hoá và dịch vụ của Nhật Bản"), tron = hinh("tỉ trọng các nhóm hàng trong giá trị xuất khẩu");
  const duong = hinh("thuỷ sản khai thác và thuỷ sản nuôi trồng"), mien = hinh("tỉ trọng ba nhóm tuổi"), truc = hinh("Vua Lê Thánh Tông và vua Minh Mạng tiến hành cải cách");
  const ld = hinh("Hai quần đảo đó là");
  sai((s) => docCot(s, "Tỉ USD"), cot.replace(">859<", ">899<"), "cột: số ghi lệch bề cao");
  sai(docTron, tron.replace(">50%<", ">54%<"), "tròn: số ghi lệch góc");
  sai((s) => docDuong(s, "Triệu tấn"), duong.replace(">4,4<", ">4,8<"), "đường: số ghi lệch vị trí");
  sai(docMien, mien.replace(">24,8<", ">20,8<"), "miền: số ghi lệch bề dày");
  sai(docTruc, truc.replace('x="155" y="40"', 'x="170" y="40"'), "trục thời gian: nhãn thời kì không ở giữa hai mốc");
  sai(docTruc, truc.replace('<text x="230" y="84"', '<text x="222" y="84"'), "trục thời gian: mốc không ngay dưới vạch");
  sai(docLuocDo, ld.replace(">116°Đ<", ">115°Đ<"), "lược đồ: lưới không cách đều");
  sai(docLuocDo, ld.replace(">(2)<", ">(1)<"), "lược đồ: hai vùng cùng một nhãn");
  const ldTQ = hinh("vị trí ba thành phố lớn của Trung Quốc");
  sai(docLuocDo, ldTQ.replace(">110°Đ<", ">112°Đ<"), "lược đồ: kinh tuyến không cách đều");
}

MON.forEach((m) => console.log(`${m.ten} 11 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  "câu chấm tự động mỗi chủ đề: " + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
