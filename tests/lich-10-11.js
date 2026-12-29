/* Lịch mặc định như ngày 10/11/2026 (L79, Phiên UX31): máy, tài khoản tạo trước ngày đó mang những chữ này. Dùng ở bước UX31 của tests/e2e.js và ở
   tests/supabase/store-test.mjs để thử đổi phạm vi cũ sang phạm vi mới; ghi sẵn ở đây vì bản sao nông không có lịch sử git.
   PHAM_VI: scope của các kì mà bản ngày đó (commit 0c4bd82) khác bản ngày 29/12/2026. MON_TH: bốn kì hồi đó ghi một môn “Tin học và Công nghệ” (tách
   thành hai môn ở Phiên 9ad). lichCu(kì của lịch nay) → bản sao với chữ cũ; kì khác giữ nguyên. */
"use strict";
const HK1 = "Toàn bộ chương trình học kì I.", GK1 = "Nửa đầu học kì I.", GK2 = "Nửa đầu học kì II.", SACH = " Sách Kết nối tri thức với cuộc sống.", LOP = (k) => `Toàn bộ chương trình lớp ${k}.`;
const PHAM_VI = {
  "gk1-l5": GK1 + SACH, "gk1-l7": GK1, "gk1-l8": GK1, "gk1-l10": GK1, "gk1-l11": GK1, "gk1-l12": GK1,
  "ck1-l6": HK1, "ck1-l7": HK1, "ck1-l8": HK1, "ck1-l10": HK1, "ck1-l11": HK1, "ck1-l4": HK1 + " Tiếng Anh: Unit 1–10.",
  "ck1-l5": "Toán: Bài 1–35. Tiếng Việt: Bài 1–32 (tuần 1–18). Tiếng Anh: Units 1–10. Lịch sử và Địa lí: Bài 1–11. Khoa học: Bài 1–17. Tin học và Công nghệ: Tin học Bài 1–9, Công nghệ Bài 1–6 (trường dạy theo thứ tự khác thì xem đề cương của trường).",
  "gk2-l5": GK2 + SACH, "gk2-l7": GK2, "gk2-l8": GK2, "gk2-l10": GK2, "gk2-l11": GK2,
  "ck2-l7": LOP(7), "ck2-l8": LOP(8), "ck2-l10": LOP(10), "ck2-l11": LOP(11), "ck2-l5": LOP(5),
  "ck2-l4": "Toán: cả năm, trọng tâm học kì II (Bài 38–73). Tiếng Việt: tập 2, trọng tâm Bài 17–30. Tiếng Anh: Unit 11–20. Khoa học: Bài 19–31. Lịch sử và Địa lí: Bài 15–27. Tin học và Công nghệ: Tin học Bài 10–16, Công nghệ Bài 7–12."
};
const MON_TH = ["ck1-l4", "ck1-l5", "ck2-l4", "ck2-l5"];
function lichCu(events) {
  return events.map((e) => {
    const x = JSON.parse(JSON.stringify(e));
    if (PHAM_VI[e.id]) x.scope = PHAM_VI[e.id];
    if (MON_TH.includes(e.id)) x.subjects = x.subjects.filter((m) => m !== "Tin học" && m !== "Công nghệ").concat("Tin học và Công nghệ");
    return x;
  });
}
module.exports = { PHAM_VI, MON_TH, lichCu };
