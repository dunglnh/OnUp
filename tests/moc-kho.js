/* Móc nạp trước để chạy một script kiểm tra đề của môn trên kho đã cài đề nháp trong bộ nhớ, không ghi gì vào data/banks/ (Phiên 9am, L77):
     KHO_NHAP=<nháp.js> node -r ./tests/moc-kho.js tests/<script>.js
   KHO_NHAP: một hay nhiều file nháp (ngăn bằng dấu “:”), viết như file đưa cho tests/soat-nhap.js, tests/ghep-de.js.
   Script không dừng ở lỗi đầu tiên: mỗi assert không đạt được ghi lại rồi chạy tiếp; câu lệnh ngoài cùng nào hỏng vì lỗi khác (câu mới chưa có trong bảng
   của script) thì bỏ, chạy câu lệnh sau. Cuối cùng in mỗi lỗi một dòng “BÁO <lời báo>”, kèm các dòng script liệt kê (“BÁO <lời báo> ¦ <dòng>”), mỗi câu
   lệnh bỏ dở một dòng “HỎNG …”. Vài phép tự thử của script (chờ một assert dừng lại) vì thế cũng ghi lỗi: chỉ đọc dòng cần xem. Không đọc ../OnUp-Book
   (CO_SACH=1 thì đọc), nên mỗi script chỉ mất vài giây. Chạy mãi không xong: một bộ đọc của script đang lặp ở câu viết sai khuôn, vì assert không dừng nó
   lại (đã gặp ở tests/toan10-gk1.js với câu thử vô nghĩa); sửa câu đó hay chạy thẳng script sau khi ghép.
   Dùng ở tests/thu-cong-cu.js để so lời báo của script thật với tests/soat-nhap.js; phiên làm đề dùng được để thử script trước khi ghép. */
"use strict";
const Module = require("module");
const fs = require("fs");
const path = require("path");
const nap = require("./nap-de.js"), D = require("./de-chung.js"), S = require("./doc-script.js");

const nhap = (process.env.KHO_NHAP || "").split(path.delimiter).filter(Boolean).flatMap((f) => D.docNhap(f)), goc = nap.napDe;
nap.napDe = () => goc(nhap);

const A = require("assert"), bao = [], hong = [];
const boc = (f) => function (...a) {
  try { return f.apply(this, a); } catch (e) {
    if (!e || e.code !== "ERR_ASSERTION") throw e;
    const loi = String(e.message).split("\n")[0].trim(), ds = Array.isArray(e.actual) ? e.actual.map(String) : [];
    bao.push(...(ds.length ? ds.map((d) => loi + " ¦ " + d.replace(/\s*\n\s*/g, " ")) : [loi]));
    return undefined;
  }
};
const mem = boc(A);
Object.keys(A).forEach((k) => { mem[k] = typeof A[k] === "function" && !/^[A-Z]/.test(k) ? boc(A[k]) : A[k]; });
const load = Module._load;
Module._load = function (ten, ...x) { return ten === "assert" ? mem : load.call(this, ten, ...x); };
// mỗi câu lệnh ngoài cùng của script chạy trong một try (const, let thành var để tên vẫn dùng được ở các câu lệnh sau), giữ nguyên số dòng
const chinh = path.resolve(process.argv[1] || ""), doc = Module._extensions[".js"];
Module._extensions[".js"] = function (m, f) {
  if (path.resolve(f) !== chinh) return doc(m, f);
  const src = fs.readFileSync(f, "utf8");
  let ra = "", tu = 0;
  S.cauLenh(src).forEach((c) => {
    if (/^(?:async\s+)?function\b/.test(c.code)) return;
    ra += src.slice(tu, c.a) + "try { " + c.code.replace(/^(?:const|let)(?=\s)/, "var") + " } catch (e) { __hong(e); }"; tu = c.b;
  });
  return m._compile(ra + src.slice(tu), f);
};
global.__hong = (e) => { const d = /:(\d+):\d+\)?$/.exec((String(e && e.stack).split("\n").find((l) => l.includes(chinh)) || "").trim()); hong.push(`dòng ${d ? d[1] : "?"}: ${String((e && e.message) || e).split("\n")[0]}`); };
if (process.env.CO_SACH !== "1") { const co = fs.existsSync; fs.existsSync = (p) => !/OnUp-Book/.test(String(p)) && co(p); }
process.on("exit", () => {
  const ra = [...new Set(bao)].map((x) => "BÁO " + x).concat([...new Set(hong)].map((x) => "HỎNG " + x)), b = Buffer.from(ra.length ? "\n" + ra.join("\n") + "\n" : "");
  for (let i = 0; i < b.length;) { // ghi từng phần đến hết: ống dẫn (| grep, spawn) chỉ nhận 64 KB mỗi lần
    try { i += fs.writeSync(1, b, i); } catch (e) { if (e.code !== "EAGAIN") throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5); }
  }
});
