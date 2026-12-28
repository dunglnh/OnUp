/* Chạy riêng vài bước của một script kiểm thử giao diện (Phiên 9am, L78): BUOC="UX30" node tests/e2e.js.
   Script viết thành một hàm async dài, mỗi bước là đoạn từ step("<tên>") đến step kế tiếp. Khi có BUOC, đầu script gọi hàm này thay cho chạy thẳng:
     chayBuoc({ file, tu, ket, kem })
       file: đường dẫn script; tu: chữ mở đầu tên bước đầu tiên bỏ được (mọi thứ đứng trước nó là phần dựng dữ liệu, luôn chạy); ket: tên hằng khai báo ở
       câu lệnh đầu tiên của phần kết (in kết quả, đóng trình duyệt); kem: { "<chữ trong tên bước>": ["<chữ trong tên bước phải chạy trước>", …] }.
   Hàm đọc lại script, xóa trắng các bước không chọn (giữ dấu xuống dòng, nên số dòng ở lời báo lỗi đúng với file), rồi chạy phần còn lại như chính file đó.
   Cờ kết quả (ux29OK…) của bước không chạy được đặt là true để phần kết không báo sai; phần kết xem global.__BUOC (tên các bước đã chạy) mà in “MOT PHAN OK”.
   Chọn bước: BUOC là chữ trong tên bước, nhiều bước ngăn bằng “|”; ưu tiên khớp trọn từ (“UX2” không khớp “UX23a”), không có thì khớp một phần (“UX23” khớp
   UX23a, UX23b, UX23c). BUOC="?" hay chữ không khớp bước nào thì in tên các bước. */
"use strict";
const fs = require("fs");
const path = require("path");
const Module = require("module");
const { cauLenh } = require("./doc-script.js");

const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// các bước (số thứ tự trong tens) có chữ chu trong tên: trọn từ trước, không có thì một phần
function khop(tens, chu) {
  const tron = new RegExp("(?<![\\p{L}\\p{N}])" + thoat(chu) + "(?![\\p{L}\\p{N}])", "iu"), i = tens.map((t, k) => k), a = i.filter((k) => tron.test(tens[k]));
  return a.length ? a : i.filter((k) => tens[k].toLowerCase().includes(chu.toLowerCase()));
}
// cắt script: { tens: tên các bước, chon: số thứ tự các bước sẽ chạy, ma: mã đã cắt, thieu: chữ không khớp bước nào }
function catBuoc({ src, tu, ket, kem }, buoc) {
  const mo = src.indexOf("(async () => {") + "(async () => {".length, ds = cauLenh(src.slice(mo, src.lastIndexOf("})();")));
  const buocCua = [], tens = [];
  ds.forEach((d) => { const m = /^step\("((?:[^"\\]|\\.)*)"\)/.exec(d.code); if (m) tens.push(JSON.parse(`"${m[1]}"`)); buocCua.push(tens.length - 1); });
  const dau = tens.findIndex((t) => t.startsWith(tu)), het = ds.findIndex((d) => d.khai.has(ket));
  if (dau < 0 || het < 0) throw new Error(`tests/chay-buoc.js: không thấy ${dau < 0 ? `bước “${tu}”` : `hằng ${ket}`} trong script`);
  const chon = new Set(), thieu = [], them = (chu) => { const k = khop(tens, chu); if (!k.length) thieu.push(chu); k.forEach((i) => { if (!chon.has(i)) { chon.add(i); Object.entries(kem || {}).filter(([a]) => khop(tens, a).includes(i)).forEach(([, b]) => b.forEach(them)); } }); };
  buoc.split("|").map((x) => x.trim()).filter(Boolean).forEach(them);
  const bo = (i) => i < het && buocCua[i] >= dau && !chon.has(buocCua[i]), xoa = (s) => s.replace(/[^\n]+/g, "");
  // tên khai báo ở bước bị bỏ mà phần kết dùng: các cờ kết quả
  const mat = new Set(ds.flatMap((d, i) => (bo(i) ? [...d.khai] : []))), co = [...new Set(ds.slice(het).flatMap((d) => [...d.dung]))].filter((n) => mat.has(n));
  let ma = src.slice(0, mo), i0 = mo;
  ds.forEach((d, i) => { const a = d.a + mo, b = d.b + mo; ma += (bo(i) ? xoa : (s) => s)(src.slice(i0, a)) + (i === het && co.length ? `const ${co.map((n) => n + " = true").join(", ")}; ` : "") + (bo(i) ? xoa(d.code) : d.code); i0 = b; });
  return { tens, dau, chon: [...chon].sort((a, b) => a - b), ma: ma + src.slice(i0), thieu, mat: new Map(ds.flatMap((d, i) => (bo(i) ? [...d.khai].map((n) => [n, tens[buocCua[i]]]) : []))) };
}
function chayBuoc({ file, tu, ket, kem }) {
  const buoc = process.env.BUOC, r = catBuoc({ src: fs.readFileSync(file, "utf8"), tu, ket, kem }, buoc === "?" ? "" : buoc), ten = path.relative(process.cwd(), file);
  if (buoc === "?" || r.thieu.length || !r.chon.length) {
    if (buoc !== "?") { console.error(`Không có bước nào có chữ “${r.thieu.join("”, “") || buoc}” trong tên.`); process.exitCode = 1; }
    console.log(`Các bước của ${ten} (từ bước “${r.tens[r.dau]}” trở đi chạy riêng được; các bước trước đó là phần dựng dữ liệu, luôn chạy):\n` + r.tens.map((t, i) => (i < r.dau ? "  · " : "  ") + t).join("\n"));
    return;
  }
  const rieng = r.chon.filter((i) => i >= r.dau).map((i) => r.tens[i]);
  global.__BUOC = rieng.length ? rieng : ["phần dựng dữ liệu"];
  console.log(`BUOC="${buoc}": chạy phần dựng dữ liệu (${r.dau} bước), rồi ${rieng.length} bước:${rieng.map((t) => "\n  " + t).join("") || " không bước nào, vì các bước có chữ đó nằm trong phần dựng dữ liệu"}`);
  process.on("unhandledRejection", (e) => { // bước dùng hàm khai báo ở một bước không chạy
    const n = e instanceof ReferenceError && (/^(\S+) is not defined/.exec(e.message) || [])[1];
    console.error(e);
    if (r.mat.has(n)) console.error(`“${n}” khai báo ở bước “${r.mat.get(n)}”, bước này không chạy: chuyển lên khối “Đồ dùng chung” của ${ten}, hay ghi hai bước vào BUOC_KEM ở đầu file.`);
    process.exit(1);
  });
  const m = new Module(file, module.parent);
  m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile(r.ma, file);
}
module.exports = Object.assign(chayBuoc, { catBuoc, khop });
