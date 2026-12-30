// Kiểm tra ngân hàng Ngữ văn 6 cuối năm (data/banks/6-van.js, van6-ck2-*; câu của các phiên đầu, Phiên N20, BS6-nho, rà soát ở Phiên RS6-2): Bài 6–9, tiếng Việt, Viết.
// Luật chung ở tests/luat-kho.js, phần của môn ở tests/doc-tu.js, như tests/van6-gk2.js; thêm: từ mượn theo bảng nguồn gốc, trạng ngữ (có hay không, đứng ở đâu, nêu thông tin gì).
// Dò lộ cả với câu cùng chủ đề của các kì trước (đề “Ôn chủ đề” rút chung). DO_LO=1, DO_KHO=1, DO_SACH=1 như tests/luat-kho.js.
// Chạy: node tests/van6-ck2.js → in VAN6 CK2 OK.
"use strict";
const BANKS = require("./nap-de.js").napDe();
const L = require("./luat-kho.js"), T = require("./doc-tu.js"), K = L.moKho(BANKS, "van6-ck2");

let n = T.soatTu(K, { ghep: ["bờ đê"] });
n += T.soatCum(K, { danh: ["chiếc thuyền nan", "chùm hoa bưởi", "cây bưởi", "khóm hoa"], "động": ["neo", "ra khơi", "hái", "leo", "chụp"], "tính": ["mới tinh", "thơm ngọt", "vàng rực"] });
n += T.soatMuon(K, { ga: "Pháp", "sông": "Việt", "cây": "Việt", "đi": "Việt", "thảo nguyên": "Hán", "cánh đồng": "Việt", "bờ ruộng": "Việt", "bãi cỏ": "Việt", online: "Anh", "lớp học": "Hán", "bài tập": "Hán", "trang vở": "Việt",
  "sô-cô-la": "Pháp", "ban công": "Pháp", "xích lô": "Pháp", "giang sơn": "Hán", "quốc gia": "Hán", "hoà bình": "Hán", "làng xóm": "Việt", "ruộng nương": "Việt", "sông ngòi": "Việt" });
n += T.soatTrangNgu(K, ["gần nửa đêm", "dưới chân cầu thang", "bằng những bước chân thật khẽ", "dưới gầm cầu", "chiều qua", "vì mất điện", "sau giờ tan học", "để giữ ấm cho đàn gà con", "ngay sau kì thi học kì", "trên mái ngói phủ rêu"]);
const trich = T.soatTrich(K, []);
const xep = T.soatThuTu(K, [
  ["Cây bị chặt để mở đường, xây nhà", "cây bị chặt để mở đường"], ["Mặt đường phơi nắng cả ngày, tối vẫn nóng", "mặt đường phơi nắng"], ["Nhà nào cũng bật máy điều hoà, thổi hơi nóng ra phố", "Nhà nào cũng bật máy điều hoà"],
  ["Cần trồng thêm cây, giữ những cây đang có", "cần được trồng thêm cây"], ["Bị vứt bừa bãi ra đường, xuống mương", "bị vứt bừa bãi"], ["Bị mưa cuốn xuống cống, ra sông", "Mưa cuốn chúng"], ["Theo dòng chảy ra biển", "theo dòng chảy ra biển"],
  ["Bị sóng và nắng làm rách vụn thành mảnh nhựa nhỏ", "sóng và nắng làm túi rách vụn"]
]);
const viet = T.soatViet(K, 4);

L.soatKho(K, {
  boQua: T.BO_QUA,
  // tên gọi chung của chủ đề; cách kể hay gặp ở đoạn đọc khác
  cumChung: ["từ láy", "đều có nghĩa", "cụm động từ", "so sánh", "là bằng chứng", "mục đích của", "đích của sự", "một cụ già", "mỗi lúc một"],
  // “em” ở các câu này là nhân vật (em họ của bạn, người nói trong câu ví dụ), không phải người làm bài
  emDaXem: ["nn#10", "nn#26", "de1#16"],
  // đã xem (Phiên RS6-2): chỉ chung cách nói, câu kia không nói đáp án
  daXem: ["de1#25 → de1#7: thói quen cần", "de1#25 → de1#8: bằng chứng lời", "de2#4 → de2#13: kết thành quả", "de2#5 → de2#13: kết thành quả", "de2#6 → de2#13: kết thành quả", "van6-gk2-de2#17 → nn#20: từ sáng sớm"]
});
console.log(`${n} câu, ý tiếng Việt tính lại; ${trich} chỗ trích đoạn đọc, ${xep} câu sắp xếp, ${viet} câu tự luận đã soát.`);
console.log("VAN6 CK2 OK");
