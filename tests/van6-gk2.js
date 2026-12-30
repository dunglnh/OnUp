// Kiểm tra ngân hàng Ngữ văn 6 giữa kì II (data/banks/6-van.js, van6-gk2-*; câu của các phiên đầu và Phiên N10, rà soát ở Phiên RS6-2): Bài 6 Chuyện kể về những người anh
// hùng, Bài 7 Thế giới cổ tích, tiếng Việt, Viết. Luật chung ở tests/luat-kho.js (ma trận, lựa chọn, kiểu Đ/S, chữ, đoạn đọc, dò lộ, so với sách và kho khác); phần của môn ở
// tests/doc-tu.js: từ đơn, từ láy, từ ghép tính lại từ âm đầu, vần; cụm từ theo từ trung tâm; câu dấu chấm phẩy đếm lại các nhóm; chữ trích trong lời giải có trong đoạn đọc;
// các sự việc xếp đúng thứ tự trong đoạn đọc; thang chấm 4 điểm, bài tham khảo đúng số chữ. DO_LO=1, DO_KHO=1, DO_SACH=1 như tests/luat-kho.js.
// Chạy: node tests/van6-gk2.js → in VAN6 GK2 OK.
"use strict";
const assert = require("assert");
const BANKS = require("./nap-de.js").napDe();
const L = require("./luat-kho.js"), T = require("./doc-tu.js"), K = L.moKho(BANKS, "van6-gk2");

// từ ghép mà hai tiếng tình cờ cùng âm đầu hay cùng vần; câu hỏi về nghĩa ghi thẳng đáp án
const GHEP = ["trống trận", "học hỏi", "núi non", "cày cấy"];
let n = T.soatTu(K, { ghep: GHEP, khac: { "hai tiếng có nghĩa giống nhau": "núi non", "gợi tả dáng đi": "chập chững" } });
n += T.soatCum(K, {
  danh: ["con thuyền nhỏ", "chiếc thuyền", "người lính", "đốt", "con trâu"], "động": ["gặt", "về", "gánh", "đánh"], "tính": ["đẹp", "cao", "hiền lành", "đông vui", "đông"]
}, { "nói về việc chưa xảy ra": "sẽ mở hội ở sân đình", "Vì sao «đông vui hơn hẳn mọi năm»": "Vì từ trung tâm “đông vui” là tính từ" });

/* dấu chấm phẩy: mỗi phần giữa hai dấu chấm phẩy là một nhóm */
{
  const SO = { 2: "Hai", 3: "Ba", 4: "Bốn" }, nhom = (c) => c.replace(/^.*?: /, "").split("; ");
  const a = K.tim("Hai dấu chấm phẩy giúp người đọc"), b = K.tim("Đồ lễ gồm: xôi gấc"), c = K.tim("dùng dấu chấm phẩy đúng"), cau = (q) => /«([^»]+)»/.exec(q.q)[1];
  assert.ok(a.o[0].startsWith(SO[nhom(cau(a)).length] + " nhóm"), "số nhóm ở câu hội làng");
  const na = nhom(cau(a)); assert.ok(/^trẻ con/.test(na[0]) && /^người lớn/.test(na[1]) && /^các cụ già/.test(na[2]), "mỗi nhóm mở đầu bằng người chơi");
  assert.equal(b.a[b.o.findIndex((o) => /^Câu liệt kê ba nhóm/.test(o))], nhom(cau(b)).length === 3);
  // câu đúng: dấu chấm phẩy ngăn hai đội, trong mỗi đội chỉ có dấu phẩy
  const dung = (o) => { const p = o.replace(/\.$/, "").split("; "); return p.length === 2 && p.every((x) => /^[Đđ]ội \S+ thi [^,;]+, [^,;]+$/.test(x)); };
  assert.deepEqual(c.o.filter(dung), [c.o[0]], "đúng một câu dùng dấu chấm phẩy ngăn hai đội");
  n += 3;
}
const trich = T.soatTrich(K, []);
const xep = T.soatThuTu(K, [
  ["Khoai tin lời phú ông, ra sức cày cuốc", "Khoai tin lời"], ["Phú ông sai Khoai tìm cây tre trăm đốt", "Mày vào rừng chặt"], ["Ông lão dạy Khoai hai câu thần chú", "dạy anh hai câu thần chú"],
  ["Phú ông và nhà trai dính chặt vào cây tre", "lập tức bị dính chặt"], ["Phú ông chịu gả con gái cho Khoai", "Phú ông đành hứa gả con gái"]
]);
const viet = T.soatViet(K, 4);

L.soatKho(K, {
  // tên văn bản, tên tác giả viết đúng như sách
  boQua: T.BO_QUA.concat(["Ai ơi mồng 9 tháng 4 (Anh Thư)"]),
  // tên gọi chung của chủ đề; thành ngữ “mưa thuận gió hoà” có ở hai bài viết về hội làng
  cumChung: ["từ láy", "đều có nghĩa", "cụm động từ", "từ trung tâm", "là tính từ", "so sánh", "điệp ngữ", "dấu chấm phẩy", "mưa thuận gió", "thuận gió hoà"],
  // tên truyện nhắc tới ở câu có đoạn đọc khác
  trich: ["Thạch Sanh"],
  // “em” ở các câu này là nhân vật (người em, em nào trả lời đúng), không phải người làm bài
  emDaXem: ["de1#14", "de1#25"],
  // ô (chủ đề, mức) của hai chủ đề đọc hiểu luôn được lấp bằng hai đoạn đọc nên đề ngẫu nhiên không rút tới câu về truyện đã học
  khongRut: ["de1#5", "de1#6", "de1#7", "de1#12", "de1#13", "de1#14", "de2#5", "de2#6", "de2#7", "de2#12", "de2#13", "de2#14"],
  // đã xem (Phiên RS6-2): “cao” ở câu kia tả bụi tre
  daXem: ["de1#23 → de1#21: cao"]
});
console.log(`${n} câu, ý tiếng Việt tính lại; ${trich} chỗ trích đoạn đọc, ${xep} câu sắp xếp, ${viet} câu tự luận đã soát.`);
console.log("VAN6 GK2 OK");
