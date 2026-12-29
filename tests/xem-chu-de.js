/* Xem các câu đã có trước khi viết câu mới (tests/README.md, mục 1).
   node tests/xem-chu-de.js <file câu hỏi | tiền tố mã đề>
     → bảng chủ đề: số câu, số câu từng mức (Biết/Hiểu/Vận dụng), dạng câu, số đề có chủ đề đó. Chủ đề ít câu là chỗ còn trống.
       Cho cả một file thì in thêm (Phiên K8): các nhóm chủ đề của file (bảng ONTAP_TOPIC_GROUPS của data/banks/index.js: một chủ đề hiện ra
       lấy câu của nhiều chủ đề, kể cả ở file lớp dưới) với số câu chấm tự động app rút được, số câu của từng nguồn; rồi các chủ đề, nhóm
       còn dưới 10 câu chấm tự động (như danh mục ONTAP_SEED_TOPICS) và số câu còn thiếu.
   node tests/xem-chu-de.js <file | tiền tố> "<chữ trong tên chủ đề>" [--day] [--giai] [--doan]
     → mọi câu của các chủ đề có chữ đó (không phân biệt dấu): mã câu, mức, dạng, đề bài, đáp án; chữ đó có trong tên một nhóm thì in câu của
       mọi chủ đề trong nhóm (chủ đề của file lớp dưới ghi kèm tên file);
       --giai thêm lời giải (chỗ hay lộ đáp án nhất), --doan thêm đoạn đọc, --day in đủ chữ (mặc định cắt ở 200 kí tự).
   Ví dụ: node tests/xem-chu-de.js 12-lichsu.js
          node tests/xem-chu-de.js 12-lichsu.js "Liên hợp quốc" --giai
          node tests/xem-chu-de.js 12-congnghe.js "Lâm nghiệp · Trồng" */
"use strict";
const D = require("./de-chung.js");
const N = require("./nap-de.js");

const args = process.argv.slice(2), co = (f) => args.includes(f), tham = args.filter((a) => !a.startsWith("--"));
if (!tham.length) {
  console.log("Cách dùng: node tests/xem-chu-de.js <file câu hỏi | tiền tố mã đề> [\"chữ trong tên chủ đề\"] [--giai] [--doan] [--day]");
  console.log("File câu hỏi: " + D.fileCauHoi().join(", "));
  process.exit(0);
}
const de = D.chonDe(tham[0]);
if (!de.length) { console.error(D.baoKho(tham[0])); process.exit(1); }
const cau = D.cacCau(de), file = de[0].file, caFile = de.length === D.kho().filter((b) => b.file === file).length && de.every((b) => b.file === file);
const Quiz = N.napQuiz(), nhom = N.napNhom(), TU = 10; // TU: chủ đề đủ câu để ôn riêng (Quy định chung, mục 7 của docs/KE-HOACH-NOI-DUNG.md)
// số câu chấm tự động không trùng của một chủ đề trong một file (như đề "Ôn chủ đề", không theo nhóm)
const soCau = (f, t) => N.khoChuDe(D.kho(), Quiz, {}, f, t).bank.questions.length;

if (tham.length < 2) {
  // bảng chủ đề theo thứ tự gặp lần đầu (thường theo thứ tự bài)
  const cd = new Map();
  cau.forEach(({ b, q }) => {
    if (!cd.has(q.topic)) cd.set(q.topic, { n: 0, lv: { 1: 0, 2: 0, 3: 0, "?": 0 }, dang: {}, de: new Set() });
    const c = cd.get(q.topic); c.n++; c.lv[q.lv in c.lv ? q.lv : "?"]++; c.dang[q.type] = (c.dang[q.type] || 0) + 1; c.de.add(b.id);
  });
  console.log(`${de.length} đề, ${cau.length} câu, ${cd.size} chủ đề (${de.map((b) => b.id).join(", ")})\n`);
  console.log("  Câu  B/H/V     Đề  Dạng câu                          Chủ đề");
  [...cd].forEach(([t, c]) => {
    const lv = `${c.lv[1]}/${c.lv[2]}/${c.lv[3]}` + (c.lv["?"] ? "+" + c.lv["?"] : "");
    const dang = Object.entries(c.dang).map(([k, v]) => k + " " + v).join(", ");
    console.log(`${String(c.n).padStart(5)}  ${lv.padEnd(9)} ${String(c.de.size).padStart(3)}  ${dang.padEnd(33)} ${t}`);
  });
  if (caFile) {
    const muc = N.chuDe(D.kho().filter((b) => b.file === file || (nhom[file] || []).some((g) => g.from.some((y) => y[0] === b.file))), Quiz, nhom)[file];
    if ((nhom[file] || []).length) {
      console.log(`\nNhóm chủ đề (${nhom[file].length}; ONTAP_TOPIC_GROUPS): số câu chấm tự động app rút được, từng nguồn`);
      nhom[file].forEach((g) => {
        const rieng = soCau(file, g.t), nguon = (rieng ? [`${file} ${rieng}`] : []).concat(g.from.map(([f, t]) => `${f === file ? "" : f + " "}“${t}” ${soCau(f, t)}`));
        console.log(`${String((muc.find((x) => x[0] === N.gopChuDe(g.t)) || [0, 0])[1]).padStart(5)}  ${g.t}\n         ${nguon.join("; ")}`);
      });
    }
    const it = muc.filter((x) => x[1] < TU);
    console.log(it.length ? `\nChủ đề, nhóm còn dưới ${TU} câu chấm tự động (${it.length}, thiếu ${it.reduce((a, x) => a + TU - x[1], 0)} câu):\n` + it.map((x) => `${String(x[1]).padStart(5)}  thiếu ${TU - x[1]}  ${x[0]}`).join("\n")
      : `\nMọi chủ đề, nhóm có từ ${TU} câu chấm tự động.`);
  }
  console.log("\nXem câu của một chủ đề: node tests/xem-chu-de.js " + tham[0] + " \"<chữ trong tên chủ đề>\" --giai");
  process.exit(0);
}

const tim = D.boDau(tham[1]);
// chủ đề có chữ đang tìm; chữ có trong tên một nhóm thì thêm mọi chủ đề của nhóm (cả ở file lớp dưới)
const cua = new Set();
[...new Set(de.map((b) => b.file))].forEach((f) => (nhom[f] || []).filter((g) => D.boDau(g.t).includes(tim)).forEach((g) => { cua.add(f + "\n" + N.gopChuDe(g.t)); g.from.forEach(([y, t]) => cua.add(y + "\n" + N.gopChuDe(t))); }));
const khac = [...new Set([...cua].map((k) => k.split("\n")[0]))].filter((f) => !de.some((b) => b.file === f));
const ds = cau.concat(D.cacCau(D.kho().filter((b) => khac.includes(b.file)))).filter(({ b, q }) => cua.has(b.file + "\n" + N.gopChuDe(q.topic)) || (de.includes(b) && D.boDau(q.topic).includes(tim)));
if (!ds.length) { console.log("Không có câu nào có chủ đề chứa “" + tham[1] + "”."); process.exit(0); }
const theoCd = new Map();
ds.forEach((e) => { const k = (khac.includes(e.b.file) ? e.b.file + " · " : "") + e.q.topic; if (!theoCd.has(k)) theoCd.set(k, []); theoCd.get(k).push(e); });
const daIn = new Set(); // đoạn đọc đã in
theoCd.forEach((ls, t) => {
  console.log(`\n=== ${t} · ${ls.length} câu`);
  ls.forEach((e) => console.log(D.inCau(e, { day: co("--day"), giai: co("--giai"), doan: co("--doan") && daIn }).join("\n")));
});
