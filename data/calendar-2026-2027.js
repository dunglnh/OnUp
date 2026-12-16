/* Lịch thi mặc định năm học 2026–2027 cho khối 4–12 (mốc năm học cho mọi khối 1–12).
   Đây là dữ liệu gốc. Khi quản trị viên sửa lịch trong app, bản sửa được lưu trong kho dữ liệu
   (store.js) và nút "Khôi phục lịch mặc định" sẽ chép lại từ file này. Máy đã có dữ liệu nhận kì thi mới và khối mới
   của kì dùng chung qua seedEventsSeen (xem "Lịch mặc định đến máy đã có dữ liệu" trong js/store.js và CLAUDE.md).

   Nguồn mốc chung (tra ngày 21–22/10/2026):
   - Khung kế hoạch thời gian năm học từ 2026–2027 (Quyết định 2308/QĐ-BGDĐT ngày 6/8/2026): khai giảng 5/9, học kì I 18 tuần,
     kết thúc học kì I trước 18/1/2027, kết thúc năm học trước 31/5/2027, thi tốt nghiệp THPT dự kiến 11–12/6/2027.
   - Lịch IOE 2026–2027 đã công bố: cấp trường 26–28/11/2026, cấp xã/phường 7–9/1/2027,
     cấp tỉnh/thành phố 4–6/3/2027, cấp quốc gia dự kiến 1–2/4/2027. IOE chỉ có bài ôn cho khối 4, 6.
   - Thông tư 89/2026/TT-BGDĐT (hiệu lực 1/12/2026): Sở GD&ĐT ra đề kiểm tra định kì chung một số môn ở lớp 5 (cuối kì I,
     cuối năm), lớp 9 và lớp 12 (cuối kì I, cuối kì II); các kì đó ghi chú để phụ huynh xem thông báo của Sở.
   - Thi vào lớp 10 (Thông tư 30/2024): mỗi tỉnh một lịch; năm 2026 TP.HCM thi 1–2/6, Hà Nội 30–31/5; môn thứ ba công bố
     trước 31/3. Lịch mặc định ghi 1–2/6/2027 và Tiếng Anh (như TP.HCM) đến khi Sở công bố.
   - Thi tốt nghiệp THPT (Thông tư 24/2024): Toán, Ngữ văn và 2 môn tự chọn trong 9 môn còn lại.
   Ngày kiểm tra định kì của từng trường khác nhau, nên các mục đó đều đánh dấu tentative: true. Lớp 5 cùng ngày với lớp 4;
   lớp 7, 8, 10, 11 cùng ngày với lớp 6; lớp 9 và 12 học xong sớm hơn nên cuối kì I, giữa kì II, cuối năm sớm hơn một tuần.

   Trường của một kì thi:
   id         mã duy nhất, không đổi sau khi tạo (kết quả, bài ôn và seedEventsSeen gắn vào mã này; kì kiểm tra định kì:
              gk1-l<khối>, ck1-l<khối>, gk2-l<khối>, ck2-l<khối>)
   title      tên hiển thị
   kind       "dinh-ki" (kiểm tra định kì) | "ioe" | "thi-khac" | "moc" (mốc năm học, không thi)
   grades     các khối áp dụng, ví dụ [4] hoặc [4, 6]. Kì thi của khối chưa bật trong data/grades.js vẫn được chép vào máy
              nhưng app không hiện (chỉ hiện khối đang bật và khối đang có học sinh)
   start,end  ngày dạng "YYYY-MM-DD"; null nếu chưa có lịch
   tentative  true = ngày dự kiến, chờ trường thông báo
   subjects   các môn thi
   scope      phạm vi kiến thức (ngắn gọn)
   note       ghi chú (không bắt buộc)
   modules    mã bài ôn trong data/modules.js
   banks      mã ngân hàng câu hỏi (danh mục data/banks/index.js, kể cả đề ngẫu nhiên có pool, hoặc do quản trị viên nhập)
   Thêm kì thi mới: thêm một mục vào mảng (mã mới, không dùng lại mã đã bỏ); máy đã có dữ liệu tự nhận ở lần mở sau.
   Thêm khối vào kì dùng chung đã có: chỉ thêm số khối vào grades; máy đã có dữ liệu chỉ được thêm khối đó, ngày đã sửa giữ nguyên. */
(function () {
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const MON_TH_GK = ["Toán", "Tiếng Việt"];
  const MON_TH_CK = ["Toán", "Tiếng Việt", "Tiếng Anh", "Lịch sử và Địa lí", "Khoa học", "Tin học và Công nghệ"];
  const MON_THCS = ["Toán", "Ngữ văn", "Tiếng Anh", "KHTN", "Lịch sử và Địa lí", "GDCD", "Tin học", "Công nghệ"];
  const MON_THPT = ["Toán", "Ngữ văn", "Tiếng Anh", "Lịch sử", "Vật lí", "Hóa học", "Sinh học", "Địa lí", "GDKT&PL", "Tin học", "Công nghệ"];
  const SO = "Sở GD&ĐT ra đề chung một số môn (Thông tư 89/2026/TT-BGDĐT, từ 1/12/2026); môn và ngày kiểm tra theo thông báo của Sở.";
  const TT27 = (k) => `Theo Thông tư 27, lớp ${k} kiểm tra giữa kì môn Toán và Tiếng Việt.`;

  // Năm học của lịch này (Phiên UX27): Lịch thi của bản đám mây ghi "Năm học …" theo hằng này, không đọc families.school_year;
  // bản lưu trên máy dùng khi quản trị chưa đặt năm học. Sang lịch năm học mới thì đổi cùng file lịch.
  window.ONTAP_SCHOOL_YEAR = "2026–2027";

  window.ONTAP_SEED_EVENTS = [
  { id: "khai-giang", title: "Khai giảng năm học 2026–2027", kind: "moc", grades: ALL,
    start: "2026-09-05", end: "2026-09-05", tentative: false, subjects: [], scope: "", modules: [], banks: [] },

  /* ---------------- Học kì I ---------------- */
  { id: "gk1-l4", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [4],
    start: "2026-11-02", end: "2026-11-13", tentative: true,
    subjects: ["Toán", "Tiếng Việt"],
    scope: "Toán: Bài 1–19. Tiếng Việt: tuần 1–8. Sách Kết nối tri thức với cuộc sống.",
    note: TT27(4),
    modules: ["l4-giua-ki-1"], banks: ["toan4-gk1-de1", "toan4-gk1-de2", "toan4-gk1-ngau-nhien",
      "tv4-gk1-de1", "tv4-gk1-de2", "tv4-gk1-ngau-nhien"] },
  { id: "gk1-l5", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [5],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_TH_GK,
    scope: "Toán: Bài 1–18 (có trường chỉ đến Bài 14). Tiếng Việt: tập một, Bài 1–16 (tuần 1–8). Sách Kết nối tri thức với cuộc sống.", note: TT27(5), modules: [], banks: ["toan5-gk1-de1", "toan5-gk1-de2", "toan5-gk1-ngau-nhien", "tv5-gk1-de1", "tv5-gk1-de2", "tv5-gk1-ngau-nhien"] },
  { id: "gk1-l6", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [6],
    start: "2026-11-02", end: "2026-11-13", tentative: true,
    subjects: MON_THCS,
    scope: "Ngữ văn: Bài 1–3. Toán: Chương I–III; trường dạy song song số và hình: Chương I, II, IV (Đề 1, Đề 3, Đề 4). KHTN: theo cách dạy của trường. Tiếng Anh: Unit 1–3. Lịch sử và Địa lí: Lịch sử Bài 1–6, Địa lí Bài 1–7 (có trường chỉ đến Bài 6). GDCD: Bài 1–4. Tin học: Bài 1–5. Công nghệ: Bài 1–3.",
    modules: ["l6-giua-ki-1", "ioe-6"], banks: ["ta6-gk1-de1", "lsdl6-gk1-de1", "gdcd6-gk1-de1", "tin6-gk1-de1", "congnghe6-gk1-de1",
      "toan6-gk1-de1", "toan6-gk1-de2", "toan6-gk1-ngau-nhien", "van6-gk1-de1", "van6-gk1-de2", "van6-gk1-ngau-nhien",
      "gdcd6-gk1-de2", "gdcd6-gk1-ngau-nhien", "khtn6-gk1-de1", "khtn6-gk1-de2", "khtn6-gk1-ngau-nhien", "congnghe6-gk1-de2",
      "congnghe6-gk1-ngau-nhien", "ta6-gk1-de2", "ta6-gk1-ngau-nhien", "lsdl6-gk1-de2", "lsdl6-gk1-ngau-nhien", "tin6-gk1-de2",
      "tin6-gk1-ngau-nhien", "toan6-gk1-de3", "toan6-gk1-de4"] },
  { id: "gk1-l7", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [7],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 1–11. Ngữ văn: Bài 1–2. Tiếng Anh: Units 1–3. KHTN: Bài 1–11 (trường dạy song song ba phân môn thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 1–5, Địa lí Bài 1–5. GDCD: Bài 1–3. Tin học: Bài 1–5. Công nghệ: Bài 1–4.", modules: [], banks: ["toan7-gk1-de1", "toan7-gk1-de2", "toan7-gk1-ngau-nhien", "van7-gk1-de1", "van7-gk1-de2", "van7-gk1-ngau-nhien", "ta7-gk1-de1", "ta7-gk1-de2", "ta7-gk1-ngau-nhien", "khtn7-gk1-de1", "khtn7-gk1-de2", "khtn7-gk1-ngau-nhien", "lsdl7-gk1-de1", "lsdl7-gk1-de2", "lsdl7-gk1-ngau-nhien", "gdcd7-gk1-de1", "gdcd7-gk1-de2", "gdcd7-gk1-ngau-nhien", "tin7-gk1-de1", "tin7-gk1-de2", "tin7-gk1-ngau-nhien", "congnghe7-gk1-de1", "congnghe7-gk1-de2", "congnghe7-gk1-ngau-nhien"] },
  { id: "gk1-l8", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [8],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 1–14. Ngữ văn: Bài 1–2. Tiếng Anh: Units 1–3. KHTN: Bài 1–9 (trường dạy song song ba phân môn thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 1–6, Địa lí Bài 1–3. GDCD: Bài 1–3. Tin học: Bài 1–4. Công nghệ: Bài 1–7.", modules: [], banks: ["toan8-gk1-de1", "toan8-gk1-de2", "toan8-gk1-ngau-nhien", "van8-gk1-de1", "van8-gk1-de2", "van8-gk1-ngau-nhien", "ta8-gk1-de1", "ta8-gk1-de2", "ta8-gk1-ngau-nhien", "khtn8-gk1-de1", "khtn8-gk1-de2", "khtn8-gk1-ngau-nhien", "lsdl8-gk1-de1", "lsdl8-gk1-de2", "lsdl8-gk1-ngau-nhien", "gdcd8-gk1-de1", "gdcd8-gk1-de2", "gdcd8-gk1-ngau-nhien", "tin8-gk1-de1", "tin8-gk1-de2", "tin8-gk1-ngau-nhien", "congnghe8-gk1-de1", "congnghe8-gk1-de2", "congnghe8-gk1-ngau-nhien"] },
  { id: "gk1-l9", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [9],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 1–6, Bài 11–12 (trường dạy theo thứ tự sách, Chương I–III, thì xem đề cương của trường). Ngữ văn: Bài 1–3. Tiếng Anh: Units 1–3. KHTN: Bài 1, Vật lí Bài 2–5, Hoá học Bài 22–25, Sinh học Bài 36–38 (trường dạy theo thứ tự khác thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 1–8, Địa lí Bài 1–8. GDCD: Bài 1–3. Tin học: Bài 1–4. Công nghệ: Định hướng nghề nghiệp, Bài 1–3.",
    modules: [], banks: ["toan9-gk1-de1", "toan9-gk1-de2", "toan9-gk1-ngau-nhien", "van9-gk1-de1", "van9-gk1-de2", "van9-gk1-ngau-nhien", "ta9-gk1-de1", "ta9-gk1-de2", "ta9-gk1-ngau-nhien",
      "khtn9-gk1-de1", "khtn9-gk1-de2", "khtn9-gk1-ngau-nhien", "lsdl9-gk1-de1", "lsdl9-gk1-de2", "lsdl9-gk1-ngau-nhien",
      "gdcd9-gk1-de1", "gdcd9-gk1-de2", "gdcd9-gk1-ngau-nhien",
      "tin9-gk1-de1", "tin9-gk1-de2", "tin9-gk1-ngau-nhien", "congnghe9-gk1-de1", "congnghe9-gk1-de2", "congnghe9-gk1-ngau-nhien"] },
  { id: "gk1-l10", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [10],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_THPT, scope: "Nửa đầu học kì I.", modules: [], banks: [] },
  { id: "gk1-l11", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [11],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_THPT, scope: "Nửa đầu học kì I.", modules: [], banks: [] },
  { id: "gk1-l12", title: "Kiểm tra giữa học kì I", kind: "dinh-ki", grades: [12],
    start: "2026-11-02", end: "2026-11-13", tentative: true, subjects: MON_THPT,
    scope: "Toán: Bài 1–5 (trường kiểm tra cả Bài 6–8 thì xem đề cương của trường). Ngữ văn: Bài 1–2. Tiếng Anh: Units 1–3. Lịch sử: Bài 1–5 (trường kiểm tra cả Bài 6 thì xem đề cương của trường). Vật lí: Bài 1–7 (vật lí nhiệt; trường kiểm tra đến Bài 8–10 thì xem đề cương của trường). Hóa học: Bài 1–11 (Chương 1–3; trường chỉ kiểm tra Chương 1–2 thì xem đề cương của trường). Sinh học: Bài 1–9 (trường kiểm tra đến Bài 12 thì xem đề cương của trường). Địa lí: Bài 1–9. GDKT&PL: Bài 1–4. Tin học: Bài 1–6 (trường kiểm tra cả Bài 7–8 thì xem đề cương của trường). Công nghệ: Công nghệ điện – điện tử Bài 1–7 (Lâm nghiệp – Thuỷ sản: xem đề cương của trường).",
    modules: [], banks: ["toan12-gk1-de1", "toan12-gk1-de2", "toan12-gk1-ngau-nhien", "van12-gk1-de1", "van12-gk1-de2", "van12-gk1-ngau-nhien", "ta12-gk1-de1", "ta12-gk1-de2", "ta12-gk1-ngau-nhien", "vatli12-gk1-de1", "vatli12-gk1-de2", "vatli12-gk1-ngau-nhien", "hoahoc12-gk1-de1", "hoahoc12-gk1-de2", "hoahoc12-gk1-ngau-nhien", "sinhhoc12-gk1-de1", "sinhhoc12-gk1-de2", "sinhhoc12-gk1-ngau-nhien", "ktpl12-gk1-de1", "ktpl12-gk1-de2", "ktpl12-gk1-ngau-nhien", "lichsu12-gk1-de1", "lichsu12-gk1-de2", "lichsu12-gk1-ngau-nhien", "diali12-gk1-de1", "diali12-gk1-de2", "diali12-gk1-ngau-nhien", "tin12-gk1-de1", "tin12-gk1-de2", "tin12-gk1-ngau-nhien", "congnghe12-gk1-de1", "congnghe12-gk1-de2", "congnghe12-gk1-ngau-nhien"] },
  { id: "ioe-truong", title: "IOE cấp trường", kind: "ioe", grades: [4, 6],
    start: "2026-11-26", end: "2026-11-28", tentative: false,
    subjects: ["Tiếng Anh"], scope: "Lớp 4: Unit 1–6. Lớp 6: Unit 1–4.",
    modules: ["ioe-4", "ioe-6"], banks: [] },
  { id: "ck1-l9", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [9],
    start: "2026-12-14", end: "2027-01-02", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 1–17. Ngữ văn: Bài 1–5. Tiếng Anh: Units 1–6. KHTN: Vật lí Bài 2–10, Hoá học Bài 22–32, Sinh học Bài 36–41 (trường dạy theo thứ tự khác thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 1–12, Địa lí Bài 1–13. GDCD: Bài 1–6. Tin học: Bài 1–8. Công nghệ: Định hướng nghề nghiệp.",
    note: SO, modules: [], banks: ["toan9-ck1-de1", "toan9-ck1-de2", "toan9-ck1-ngau-nhien", "van9-ck1-de1", "van9-ck1-de2", "van9-ck1-ngau-nhien",
      "ta9-ck1-de1", "ta9-ck1-de2", "ta9-ck1-ngau-nhien", "khtn9-ck1-de1", "khtn9-ck1-de2", "khtn9-ck1-ngau-nhien",
      "lsdl9-ck1-de1", "lsdl9-ck1-de2", "lsdl9-ck1-ngau-nhien", "gdcd9-ck1-de1", "gdcd9-ck1-de2", "gdcd9-ck1-ngau-nhien",
      "tin9-ck1-de1", "tin9-ck1-de2", "tin9-ck1-ngau-nhien", "congnghe9-ck1-de1", "congnghe9-ck1-de2", "congnghe9-ck1-ngau-nhien"] },
  { id: "ck1-l12", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [12],
    start: "2026-12-14", end: "2027-01-02", tentative: true, subjects: MON_THPT,
    scope: "Toán: Bài 1–10. Ngữ văn: Bài 1–5. Tiếng Anh: Units 1–5. Lịch sử: Bài 1–8. Vật lí: Bài 1–13 (vật lí nhiệt, khí lí tưởng). Hóa học: Bài 1–15 (trường đã học Bài 16 Điện phân thì xem đề cương của trường). Sinh học: Bài 1–18. Địa lí: Bài 1–19. GDKT&PL: Bài 1–7. Tin học: Bài 1–12. Công nghệ: Công nghệ điện – điện tử Bài 1–12 (Lâm nghiệp – Thuỷ sản: Bài 1–11).",
    note: SO, modules: [], banks: ["toan12-ck1-de1", "toan12-ck1-de2", "toan12-ck1-ngau-nhien", "van12-ck1-de1", "van12-ck1-de2", "van12-ck1-ngau-nhien",
      "ta12-ck1-de1", "ta12-ck1-de2", "ta12-ck1-ngau-nhien", "vatli12-ck1-de1", "vatli12-ck1-de2", "vatli12-ck1-ngau-nhien",
      "hoahoc12-ck1-de1", "hoahoc12-ck1-de2", "hoahoc12-ck1-ngau-nhien", "sinhhoc12-ck1-de1", "sinhhoc12-ck1-de2", "sinhhoc12-ck1-ngau-nhien",
      "ktpl12-ck1-de1", "ktpl12-ck1-de2", "ktpl12-ck1-ngau-nhien",
      "lichsu12-ck1-de1", "lichsu12-ck1-de2", "lichsu12-ck1-ngau-nhien", "diali12-ck1-de1", "diali12-ck1-de2", "diali12-ck1-ngau-nhien",
      "tin12-ck1-de1", "tin12-ck1-de2", "tin12-ck1-ngau-nhien", "congnghe12-ck1-de1", "congnghe12-ck1-de2", "congnghe12-ck1-ngau-nhien"] },
  { id: "ck1-l6", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [6],
    start: "2026-12-21", end: "2027-01-08", tentative: true,
    subjects: MON_THCS,
    scope: "Toàn bộ chương trình học kì I.", modules: ["ioe-6"],
    banks: ["toan6-ck1-de1", "toan6-ck1-de2", "van6-ck1-de1", "van6-ck1-de2", "khtn6-ck1-de1", "lsdl6-ck1-de1",
      "ta6-ck1-de1", "gdcd6-ck1-de1", "tin6-ck1-de1", "congnghe6-ck1-de1", "toan6-ck1-ngau-nhien", "van6-ck1-ngau-nhien",
      "ta6-ck1-de2", "ta6-ck1-ngau-nhien", "khtn6-ck1-de2", "khtn6-ck1-ngau-nhien", "lsdl6-ck1-de2", "lsdl6-ck1-ngau-nhien",
      "gdcd6-ck1-de2", "gdcd6-ck1-ngau-nhien", "tin6-ck1-de2", "tin6-ck1-ngau-nhien", "congnghe6-ck1-de2", "congnghe6-ck1-ngau-nhien"] },
  { id: "ck1-l7", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [7],
    start: "2026-12-21", end: "2027-01-08", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 1–19. Ngữ văn: Bài 1–5. Tiếng Anh: Units 1–6. KHTN: Bài 1–17 (trường dạy song song ba phân môn thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 1–10, Địa lí Bài 1–12. GDCD: Bài 1–6. Tin học: Bài 1–8. Công nghệ: Bài 1–8.",
    modules: [], banks: ["toan7-ck1-de1", "toan7-ck1-de2", "toan7-ck1-ngau-nhien", "van7-ck1-de1", "van7-ck1-de2", "van7-ck1-ngau-nhien", "ta7-ck1-de1", "ta7-ck1-de2", "ta7-ck1-ngau-nhien", "khtn7-ck1-de1", "khtn7-ck1-de2", "khtn7-ck1-ngau-nhien", "lsdl7-ck1-de1", "lsdl7-ck1-de2", "lsdl7-ck1-ngau-nhien", "gdcd7-ck1-de1", "gdcd7-ck1-de2", "gdcd7-ck1-ngau-nhien", "tin7-ck1-de1", "tin7-ck1-de2", "tin7-ck1-ngau-nhien", "congnghe7-ck1-de1", "congnghe7-ck1-de2", "congnghe7-ck1-ngau-nhien"] },
  { id: "ck1-l8", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [8],
    start: "2026-12-21", end: "2027-01-08", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 1–20. Ngữ văn: Bài 1–5. Tiếng Anh: Units 1–6. KHTN: Bài 1–19 (trường dạy song song ba phân môn thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 1–11, Địa lí Bài 1–8. GDCD: Bài 1–6. Tin học: Bài 1–7. Công nghệ: Bài 1–9.",
    modules: [], banks: ["toan8-ck1-de1", "toan8-ck1-de2", "toan8-ck1-ngau-nhien", "van8-ck1-de1", "van8-ck1-de2", "van8-ck1-ngau-nhien", "ta8-ck1-de1", "ta8-ck1-de2", "ta8-ck1-ngau-nhien", "khtn8-ck1-de1", "khtn8-ck1-de2", "khtn8-ck1-ngau-nhien", "lsdl8-ck1-de1", "lsdl8-ck1-de2", "lsdl8-ck1-ngau-nhien", "gdcd8-ck1-de1", "gdcd8-ck1-de2", "gdcd8-ck1-ngau-nhien", "tin8-ck1-de1", "tin8-ck1-de2", "tin8-ck1-ngau-nhien", "congnghe8-ck1-de1", "congnghe8-ck1-de2", "congnghe8-ck1-ngau-nhien"] },
  { id: "ck1-l10", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [10],
    start: "2026-12-21", end: "2027-01-08", tentative: true, subjects: MON_THPT, scope: "Toàn bộ chương trình học kì I.", modules: [], banks: [] },
  { id: "ck1-l11", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [11],
    start: "2026-12-21", end: "2027-01-08", tentative: true, subjects: MON_THPT, scope: "Toàn bộ chương trình học kì I.", modules: [], banks: [] },
  { id: "ck1-l4", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [4],
    start: "2026-12-28", end: "2027-01-08", tentative: true,
    subjects: MON_TH_CK,
    scope: "Toàn bộ chương trình học kì I. Tiếng Anh: Unit 1–10.", modules: ["ioe-4"],
    banks: ["toan4-ck1-de1", "toan4-ck1-de2", "toan4-ck1-de3", "tv4-ck1-de1", "tv4-ck1-de2", "khoahoc4-ck1-de1", "lsdl4-ck1-de1", "tincn4-ck1-de1",
      "tincn4-ck1-de2", "ta4-ck1-de1", "ta4-ck1-de2", "khoahoc4-ck1-de2", "lsdl4-ck1-de2", "toan4-ck1-ngau-nhien", "tv4-ck1-ngau-nhien",
      "ta4-ck1-ngau-nhien", "tincn4-ck1-ngau-nhien", "khoahoc4-ck1-ngau-nhien", "lsdl4-ck1-ngau-nhien"] },
  { id: "ck1-l5", title: "Kiểm tra cuối học kì I", kind: "dinh-ki", grades: [5],
    start: "2026-12-28", end: "2027-01-08", tentative: true, subjects: MON_TH_CK,
    scope: "Toán: Bài 1–35. Tiếng Việt: Bài 1–32 (tuần 1–18). Tiếng Anh: Units 1–10. Lịch sử và Địa lí: Bài 1–11. Khoa học: Bài 1–17. Tin học và Công nghệ: Tin học Bài 1–9, Công nghệ Bài 1–6 (trường dạy theo thứ tự khác thì xem đề cương của trường).",
    note: SO, modules: [], banks: ["toan5-ck1-de1", "toan5-ck1-de2", "toan5-ck1-ngau-nhien", "tv5-ck1-de1", "tv5-ck1-de2", "tv5-ck1-ngau-nhien",
      "ta5-ck1-de1", "ta5-ck1-de2", "ta5-ck1-ngau-nhien", "khoahoc5-ck1-de1", "khoahoc5-ck1-de2", "khoahoc5-ck1-ngau-nhien",
      "lsdl5-ck1-de1", "lsdl5-ck1-de2", "lsdl5-ck1-ngau-nhien",
      "tincn5-ck1-de1", "tincn5-ck1-de2", "tincn5-ck1-ngau-nhien"] },
  { id: "ioe-xa", title: "IOE cấp xã/phường", kind: "ioe", grades: [4, 6],
    start: "2027-01-07", end: "2027-01-09", tentative: false,
    subjects: ["Tiếng Anh"], scope: "Lớp 4: Unit 1–10. Lớp 6: Unit 1–6.",
    modules: ["ioe-4", "ioe-6"], banks: [] },
  { id: "het-hk1", title: "Kết thúc học kì I (trước ngày này)", kind: "moc", grades: ALL,
    start: "2027-01-18", end: "2027-01-18", tentative: false, subjects: [], scope: "", modules: [], banks: [] },

  /* ---------------- Học kì II ---------------- */
  { id: "tet-2027", title: "Tết Nguyên đán Đinh Mùi (mùng 1)", kind: "moc", grades: ALL,
    start: "2027-02-06", end: "2027-02-06", tentative: false, subjects: [],
    scope: "", note: "Lịch nghỉ Tết theo quyết định của từng tỉnh, thành phố.", modules: [], banks: [] },
  { id: "ioe-tinh", title: "IOE cấp tỉnh/thành phố", kind: "ioe", grades: [4, 6],
    start: "2027-03-04", end: "2027-03-06", tentative: false,
    subjects: ["Tiếng Anh"], scope: "Lớp 4: Unit 1–10. Lớp 6: Unit 1–9.", modules: ["ioe-4", "ioe-6"], banks: [] },
  { id: "gk2-l9", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [9],
    start: "2027-03-08", end: "2027-03-19", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 18–21, Bài 27–30. Ngữ văn: Bài 6–7. Tiếng Anh: Units 7–9. KHTN: Vật lí Bài 11–13, Hoá học Bài 18–21, Sinh học Bài 42–46 (trường dạy theo thứ tự khác thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 13–17, Địa lí Bài 14–17. GDCD: Bài 7–8 và ôn Bài 6. Tin học: Bài 9a–13a (trường học Bài 9b–13b thì xem đề cương của trường). Công nghệ: Lắp đặt mạng điện trong nhà, Bài 1–4 (trường học mô đun khác thì xem đề cương của trường).",
    modules: [], banks: ["toan9-gk2-de1", "toan9-gk2-de2", "toan9-gk2-ngau-nhien", "van9-gk2-de1", "van9-gk2-de2", "van9-gk2-ngau-nhien",
      "ta9-gk2-de1", "ta9-gk2-de2", "ta9-gk2-ngau-nhien",
      "khtn9-gk2-de1", "khtn9-gk2-de2", "khtn9-gk2-ngau-nhien", "lsdl9-gk2-de1", "lsdl9-gk2-de2", "lsdl9-gk2-ngau-nhien",
      "gdcd9-gk2-de1", "gdcd9-gk2-de2", "gdcd9-gk2-ngau-nhien",
      "tin9-gk2-de1", "tin9-gk2-de2", "tin9-gk2-ngau-nhien", "congnghe9-gk2-de1", "congnghe9-gk2-de2", "congnghe9-gk2-ngau-nhien"] },
  { id: "gk2-l12", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [12],
    start: "2027-03-08", end: "2027-03-19", tentative: true, subjects: MON_THPT,
    scope: "Toán: Bài 11–15 (trường dạy đến Bài 14 hoặc Bài 16 thì xem đề cương của trường). Ngữ văn: Bài 6–7. Tiếng Anh: Units 6–7. Lịch sử: Bài 10–13 (trường kiểm tra cả Bài 9 hoặc Bài 14 thì xem đề cương của trường). Vật lí: Bài 14–20 (từ trường). Hóa học: Bài 16, Bài 18–24 (trường dạy theo phạm vi khác thì xem đề cương của trường). Sinh học: Bài 19–24. Địa lí: Bài 20–27 (trường kiểm tra cả Bài 28 thì xem đề cương của trường). GDKT&PL: Bài 8–11. Tin học: Bài 13–20 (CSS Bài 13–18; hướng nghiệp Bài 19–20; trường chỉ kiểm tra phần CSS thì xem đề cương của trường). Công nghệ: Công nghệ điện – điện tử Bài 13–20 (Lâm nghiệp – Thuỷ sản: xem đề cương của trường).",
    modules: [], banks: ["toan12-gk2-de1", "toan12-gk2-de2", "toan12-gk2-ngau-nhien", "van12-gk2-de1", "van12-gk2-de2", "van12-gk2-ngau-nhien",
      "ta12-gk2-de1", "ta12-gk2-de2", "ta12-gk2-ngau-nhien",
      "vatli12-gk2-de1", "vatli12-gk2-de2", "vatli12-gk2-ngau-nhien", "hoahoc12-gk2-de1", "hoahoc12-gk2-de2", "hoahoc12-gk2-ngau-nhien",
      "sinhhoc12-gk2-de1", "sinhhoc12-gk2-de2", "sinhhoc12-gk2-ngau-nhien", "ktpl12-gk2-de1", "ktpl12-gk2-de2", "ktpl12-gk2-ngau-nhien",
      "lichsu12-gk2-de1", "lichsu12-gk2-de2", "lichsu12-gk2-ngau-nhien", "diali12-gk2-de1", "diali12-gk2-de2", "diali12-gk2-ngau-nhien",
      "tin12-gk2-de1", "tin12-gk2-de2", "tin12-gk2-ngau-nhien", "congnghe12-gk2-de1", "congnghe12-gk2-de2", "congnghe12-gk2-ngau-nhien"] },
  { id: "gk2-l4", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [4],
    start: "2027-03-15", end: "2027-03-26", tentative: true,
    subjects: ["Toán", "Tiếng Việt"],
    scope: "Toán: Bài 38–59. Tiếng Việt: tập 2, Bài 1–16. Sách Kết nối tri thức với cuộc sống.",
    modules: [], banks: ["toan4-gk2-de1", "toan4-gk2-de2", "tv4-gk2-de1", "tv4-gk2-de2", "toan4-gk2-ngau-nhien", "tv4-gk2-ngau-nhien"] },
  { id: "gk2-l5", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [5],
    start: "2027-03-15", end: "2027-03-26", tentative: true, subjects: MON_TH_GK,
    scope: "Toán: Bài 36–55; trường đã học số đo thời gian, vận tốc (từ Bài 56) thì ôn thêm phần đó trong sách. Tiếng Việt: tập 2, Bài 1–16 (tuần 19–26). Sách Kết nối tri thức với cuộc sống.",
    note: TT27(5), modules: [], banks: ["toan5-gk2-de1", "toan5-gk2-de2", "toan5-gk2-ngau-nhien", "tv5-gk2-de1", "tv5-gk2-de2", "tv5-gk2-ngau-nhien"] },
  { id: "gk2-l6", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [6],
    start: "2027-03-15", end: "2027-03-26", tentative: true,
    subjects: MON_THCS,
    scope: "Toán: Bài 23–35. Ngữ văn: Bài 6–7. Tiếng Anh: Unit 7–9. KHTN: Bài 25–39 (Đa dạng thế giới sống). Lịch sử và Địa lí: Lịch sử Bài 11–15, Địa lí Bài 16–22. GDCD: Bài 7–9. Tin học: Bài 9–13. Công nghệ: Bài 7–10.",
    modules: [], banks: ["toan6-gk2-de1", "toan6-gk2-de2", "toan6-gk2-ngau-nhien", "van6-gk2-de1", "van6-gk2-de2", "van6-gk2-ngau-nhien",
      "ta6-gk2-de1", "ta6-gk2-de2", "ta6-gk2-ngau-nhien", "khtn6-gk2-de1", "khtn6-gk2-de2", "khtn6-gk2-ngau-nhien",
      "lsdl6-gk2-de1", "lsdl6-gk2-de2", "lsdl6-gk2-ngau-nhien", "gdcd6-gk2-de1", "gdcd6-gk2-de2", "gdcd6-gk2-ngau-nhien",
      "tin6-gk2-de1", "tin6-gk2-de2", "tin6-gk2-ngau-nhien", "congnghe6-gk2-de1", "congnghe6-gk2-de2", "congnghe6-gk2-ngau-nhien"] },
  { id: "gk2-l7", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [7],
    start: "2027-03-15", end: "2027-03-26", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 20–28, Bài 31–34 (trường học hết Chương VII, VIII rồi mới học Chương IX thì xem đề cương của trường). Ngữ văn: Bài 6–7. Tiếng Anh: Units 7–9. KHTN: Bài 18–32 (trường dạy song song ba phân môn thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 11–13, Địa lí Bài 13–15 (trường kiểm tra cả các bài cuối học kì I hay Lịch sử Bài 14–15, Địa lí Bài 16–17 thì xem đề cương của trường). GDCD: Bài 7–9. Tin học: Bài 9–12. Công nghệ: Bài 9–11 (trường kiểm tra cả Bài 8 hay Bài 12 thì xem đề cương của trường).",
    modules: [], banks: ["toan7-gk2-de1", "toan7-gk2-de2", "toan7-gk2-ngau-nhien", "van7-gk2-de1", "van7-gk2-de2", "van7-gk2-ngau-nhien", "ta7-gk2-de1", "ta7-gk2-de2", "ta7-gk2-ngau-nhien", "khtn7-gk2-de1", "khtn7-gk2-de2", "khtn7-gk2-ngau-nhien", "lsdl7-gk2-de1", "lsdl7-gk2-de2", "lsdl7-gk2-ngau-nhien", "gdcd7-gk2-de1", "gdcd7-gk2-de2", "gdcd7-gk2-ngau-nhien", "tin7-gk2-de1", "tin7-gk2-de2", "tin7-gk2-ngau-nhien", "congnghe7-gk2-de1", "congnghe7-gk2-de2", "congnghe7-gk2-ngau-nhien"] },
  { id: "gk2-l8", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [8],
    start: "2027-03-15", end: "2027-03-26", tentative: true, subjects: MON_THCS,
    scope: "Toán: Bài 21–26, Bài 33–37 (trường học theo thứ tự sách, kiểm tra đến Bài 29 thì xem đề cương của trường). Ngữ văn: Bài 6–7. Tiếng Anh: Units 7–9. KHTN: Bài 20–35 (trường dạy song song ba phân môn thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 12–16, Địa lí Bài 9–10. GDCD: Bài 7–8. Tin học: Bài 12–14 (trường kiểm tra cả Bài 8a–11a hay Bài 8b–11b, hay chỉ kiểm tra đến Bài 12, thì xem đề cương của trường). Công nghệ: Bài 11–14 (trường kiểm tra cả Bài 8–9 hay Bài 15 thì xem đề cương của trường).",
    modules: [], banks: ["toan8-gk2-de1", "toan8-gk2-de2", "toan8-gk2-ngau-nhien", "van8-gk2-de1", "van8-gk2-de2", "van8-gk2-ngau-nhien", "ta8-gk2-de1", "ta8-gk2-de2", "ta8-gk2-ngau-nhien", "khtn8-gk2-de1", "khtn8-gk2-de2", "khtn8-gk2-ngau-nhien", "lsdl8-gk2-de1", "lsdl8-gk2-de2", "lsdl8-gk2-ngau-nhien", "gdcd8-gk2-de1", "gdcd8-gk2-de2", "gdcd8-gk2-ngau-nhien", "tin8-gk2-de1", "tin8-gk2-de2", "tin8-gk2-ngau-nhien", "congnghe8-gk2-de1", "congnghe8-gk2-de2", "congnghe8-gk2-ngau-nhien"] },
  { id: "gk2-l10", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [10],
    start: "2027-03-15", end: "2027-03-26", tentative: true, subjects: MON_THPT,
    scope: "Toán: Bài 15–22. Ngữ văn: Bài 6–7. Tiếng Anh: Units 6–8. Vật lí: Bài 21, 23–27. Hoá học: Bài 15, 17. Sinh học: Bài 16–22. Lịch sử: Bài 8–9. Địa lí: Bài 17–25. GDKT&PL: Bài 11–15. Tin học: Bài 20–27. Công nghệ: Thiết kế và công nghệ Bài 11–18.",
    modules: [], banks: ["toan10-gk2-de1", "toan10-gk2-de2", "toan10-gk2-ngau-nhien", "van10-gk2-de1", "van10-gk2-de2", "van10-gk2-ngau-nhien", "ta10-gk2-de1", "ta10-gk2-de2", "ta10-gk2-ngau-nhien", "vatli10-gk2-de1", "vatli10-gk2-de2", "vatli10-gk2-ngau-nhien", "hoahoc10-gk2-de1", "hoahoc10-gk2-de2", "hoahoc10-gk2-ngau-nhien", "sinhhoc10-gk2-de1", "sinhhoc10-gk2-de2", "sinhhoc10-gk2-ngau-nhien", "ktpl10-gk2-de1", "ktpl10-gk2-de2", "ktpl10-gk2-ngau-nhien", "lichsu10-gk2-de1", "lichsu10-gk2-de2", "lichsu10-gk2-ngau-nhien", "diali10-gk2-de1", "diali10-gk2-de2", "diali10-gk2-ngau-nhien", "tin10-gk2-de1", "tin10-gk2-de2", "tin10-gk2-ngau-nhien", "congnghe10-gk2-de1", "congnghe10-gk2-de2", "congnghe10-gk2-ngau-nhien"] },
  { id: "gk2-l11", title: "Kiểm tra giữa học kì II", kind: "dinh-ki", grades: [11],
    start: "2027-03-15", end: "2027-03-26", tentative: true, subjects: MON_THPT, scope: "Nửa đầu học kì II.", modules: [], banks: [] },
  { id: "ioe-qg", title: "IOE cấp quốc gia", kind: "ioe", grades: [4, 6],
    start: "2027-04-01", end: "2027-04-02", tentative: true,
    subjects: ["Tiếng Anh"], scope: "Học sinh đủ điều kiện sau vòng cấp tỉnh/thành phố; ban tổ chức sẽ công bố điều kiện và khối dự thi. Lớp 4: Unit 1–15. Lớp 6: Unit 1–10.",
    modules: ["ioe-4", "ioe-6"], banks: [] },
  { id: "ck2-l12", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [12],
    start: "2027-04-12", end: "2027-05-14", tentative: true, subjects: MON_THPT,
    scope: "Học kì II. Toán: Bài 11–19, trọng tâm Bài 16–19. Ngữ văn: Bài 6–9, trọng tâm Bài 8–9. Tiếng Anh: Units 6–10, trọng tâm Units 8–10. Lịch sử: Bài 10–17, trọng tâm Bài 14–17. Vật lí: Bài 14–25 (từ trường, vật lí hạt nhân), trọng tâm Bài 21–24. Hóa học: Chương 6–8 (Bài 18–30), trọng tâm Bài 27–29. Sinh học: Bài 23–35, trọng tâm Bài 26–34 (trường kiểm tra cả Bài 19–22 thì xem đề cương của trường). Địa lí: Bài 20–35, trọng tâm Bài 28–33. GDKT&PL: Bài 10–16, trọng tâm Bài 12–16 (trường kiểm tra cả Bài 8–9 thì xem đề cương của trường). Tin học: phần chung Bài 13–21 (CSS, hướng nghiệp), trọng tâm Bài 17, 19–20 (trường kiểm tra phần riêng của định hướng Khoa học máy tính hoặc Tin học ứng dụng thì xem đề cương của trường). Công nghệ: Công nghệ điện – điện tử Bài 13–26, trọng tâm Chương VIII–IX (Lâm nghiệp – Thuỷ sản: xem đề cương của trường).",
    note: SO, modules: [], banks: ["toan12-ck2-de1", "toan12-ck2-de2", "toan12-ck2-ngau-nhien", "van12-ck2-de1", "van12-ck2-de2", "van12-ck2-ngau-nhien",
      "ta12-ck2-de1", "ta12-ck2-de2", "ta12-ck2-ngau-nhien", "vatli12-ck2-de1", "vatli12-ck2-de2", "vatli12-ck2-ngau-nhien",
      "hoahoc12-ck2-de1", "hoahoc12-ck2-de2", "hoahoc12-ck2-ngau-nhien", "sinhhoc12-ck2-de1", "sinhhoc12-ck2-de2", "sinhhoc12-ck2-ngau-nhien",
      "ktpl12-ck2-de1", "ktpl12-ck2-de2", "ktpl12-ck2-ngau-nhien", "lichsu12-ck2-de1", "lichsu12-ck2-de2", "lichsu12-ck2-ngau-nhien",
      "diali12-ck2-de1", "diali12-ck2-de2", "diali12-ck2-ngau-nhien",
      "tin12-ck2-de1", "tin12-ck2-de2", "tin12-ck2-ngau-nhien", "congnghe12-ck2-de1", "congnghe12-ck2-de2", "congnghe12-ck2-ngau-nhien"] },
  { id: "ck2-l9", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [9],
    start: "2027-04-19", end: "2027-05-14", tentative: true, subjects: MON_THCS,
    scope: "Học kì II. Toán: Bài 18–32, trọng tâm Bài 22–26, 31–32. Ngữ văn: Bài 6–9, trọng tâm Bài 8–9. Tiếng Anh: Units 7–12, trọng tâm Units 10–12. KHTN: Vật lí Bài 11–17, Hoá học Bài 18–21 và Bài 33–35, Sinh học Bài 42–51 (trường dạy theo thứ tự khác thì xem đề cương của trường). Lịch sử và Địa lí: Lịch sử Bài 13–21, Địa lí Bài 14–21, trọng tâm Bài 18–21. GDCD: Bài 7–10, trọng tâm Bài 9–10. Tin học: Bài 9a–13a và Bài 14–17, trọng tâm Bài 14–17 (trường học Bài 9b–13b thì xem đề cương của trường). Công nghệ: Lắp đặt mạng điện trong nhà, Bài 1–7, trọng tâm Bài 5–7, và ôn Định hướng nghề nghiệp (trường học mô đun khác thì xem đề cương của trường).",
    note: SO, modules: [], banks: ["toan9-ck2-de1", "toan9-ck2-de2", "toan9-ck2-ngau-nhien", "van9-ck2-de1", "van9-ck2-de2", "van9-ck2-ngau-nhien",
      "ta9-ck2-de1", "ta9-ck2-de2", "ta9-ck2-ngau-nhien", "khtn9-ck2-de1", "khtn9-ck2-de2", "khtn9-ck2-ngau-nhien",
      "lsdl9-ck2-de1", "lsdl9-ck2-de2", "lsdl9-ck2-ngau-nhien", "gdcd9-ck2-de1", "gdcd9-ck2-de2", "gdcd9-ck2-ngau-nhien",
      "tin9-ck2-de1", "tin9-ck2-de2", "tin9-ck2-ngau-nhien", "congnghe9-ck2-de1", "congnghe9-ck2-de2", "congnghe9-ck2-ngau-nhien"] },
  { id: "ck2-l6", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [6],
    start: "2027-04-26", end: "2027-05-14", tentative: true,
    subjects: MON_THCS,
    scope: "Học kì II. Toán: Bài 23–43. Ngữ văn: Bài 6–9, trọng tâm Bài 8–9. Tiếng Anh: Unit 7–12. KHTN: Bài 40–55, ôn Bài 34–39. Lịch sử và Địa lí: Lịch sử Bài 16–20, Địa lí Bài 23–29. GDCD: Bài 7–12. Tin học: Bài 9–17. Công nghệ: Bài 7–14.",
    modules: [], banks: ["toan6-ck2-de1", "toan6-ck2-de2", "toan6-ck2-ngau-nhien", "van6-ck2-de1", "van6-ck2-de2", "van6-ck2-ngau-nhien",
      "ta6-ck2-de1", "ta6-ck2-de2", "ta6-ck2-ngau-nhien", "khtn6-ck2-de1", "khtn6-ck2-de2", "khtn6-ck2-ngau-nhien",
      "lsdl6-ck2-de1", "lsdl6-ck2-de2", "lsdl6-ck2-ngau-nhien", "gdcd6-ck2-de1", "gdcd6-ck2-de2", "gdcd6-ck2-ngau-nhien",
      "tin6-ck2-de1", "tin6-ck2-de2", "tin6-ck2-ngau-nhien", "congnghe6-ck2-de1", "congnghe6-ck2-de2", "congnghe6-ck2-ngau-nhien"] },
  { id: "ck2-l7", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [7],
    start: "2027-04-26", end: "2027-05-14", tentative: true, subjects: MON_THCS,
    scope: "Học kì II. Toán: Bài 20–37, trọng tâm Bài 29–37 (trường không kiểm tra Chương X thì xem đề cương của trường). Ngữ văn: Bài 6–9, trọng tâm Bài 8–9. Tiếng Anh: Units 7–12, trọng tâm Units 10–12. KHTN: Bài 18–42, trọng tâm Bài 33–42. Lịch sử và Địa lí: Lịch sử Bài 11–18, trọng tâm Bài 14–18; Địa lí Bài 13–19, trọng tâm Bài 16–19. GDCD: Bài 7–10, trọng tâm Bài 10. Tin học: Bài 9–16, trọng tâm Bài 14–16. Công nghệ: Bài 9–15, trọng tâm Bài 14–15 (trường kiểm tra cả Chương II Lâm nghiệp thì xem đề cương của trường).",
    modules: [], banks: ["toan7-ck2-de1", "toan7-ck2-de2", "toan7-ck2-ngau-nhien", "van7-ck2-de1", "van7-ck2-de2", "van7-ck2-ngau-nhien", "ta7-ck2-de1", "ta7-ck2-de2", "ta7-ck2-ngau-nhien", "khtn7-ck2-de1", "khtn7-ck2-de2", "khtn7-ck2-ngau-nhien", "lsdl7-ck2-de1", "lsdl7-ck2-de2", "lsdl7-ck2-ngau-nhien", "gdcd7-ck2-de1", "gdcd7-ck2-de2", "gdcd7-ck2-ngau-nhien", "tin7-ck2-de1", "tin7-ck2-de2", "tin7-ck2-ngau-nhien", "congnghe7-ck2-de1", "congnghe7-ck2-de2", "congnghe7-ck2-ngau-nhien"] },
  { id: "ck2-l8", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [8],
    start: "2027-04-26", end: "2027-05-14", tentative: true, subjects: MON_THCS,
    scope: "Học kì II. Toán: Bài 21–39, trọng tâm Bài 30–39 (trường không kiểm tra Chương X thì xem đề cương của trường). Ngữ văn: Bài 6–9, trọng tâm Bài 8–9. Tiếng Anh: Units 7–12, trọng tâm Units 10–12. KHTN: Bài 20–47, trọng tâm Bài 36–47. Lịch sử và Địa lí: Lịch sử Bài 12–19, trọng tâm Bài 17–19; Địa lí Bài 9–12, trọng tâm Bài 11–12; hai Chủ đề chung. GDCD: Bài 7–10, trọng tâm Bài 9–10. Tin học: Bài 12–16, trọng tâm Bài 15–16 (trường kiểm tra cả Bài 8a–11a hay Bài 8b–11b thì xem đề cương của trường). Công nghệ: Bài 11–19, trọng tâm Bài 15–19 (trường kiểm tra cả Bài 20 thì xem đề cương của trường).",
    modules: [], banks: ["toan8-ck2-de1", "toan8-ck2-de2", "toan8-ck2-ngau-nhien", "van8-ck2-de1", "van8-ck2-de2", "van8-ck2-ngau-nhien", "ta8-ck2-de1", "ta8-ck2-de2", "ta8-ck2-ngau-nhien", "khtn8-ck2-de1", "khtn8-ck2-de2", "khtn8-ck2-ngau-nhien", "lsdl8-ck2-de1", "lsdl8-ck2-de2", "lsdl8-ck2-ngau-nhien", "gdcd8-ck2-de1", "gdcd8-ck2-de2", "gdcd8-ck2-ngau-nhien", "tin8-ck2-de1", "tin8-ck2-de2", "tin8-ck2-ngau-nhien", "congnghe8-ck2-de1", "congnghe8-ck2-de2", "congnghe8-ck2-ngau-nhien"] },
  { id: "ck2-l10", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [10],
    start: "2027-04-26", end: "2027-05-14", tentative: true, subjects: MON_THPT,
    scope: "Toán: Bài 15–27, trọng tâm Bài 23–27. Ngữ văn: Bài 6–9, trọng tâm Bài 8–9. Tiếng Anh: Units 6–10, trọng tâm Units 9–10. Vật lí: Bài 21, 23–29, 31–34, trọng tâm Bài 28–34. Hoá học: Bài 15, 17, 19, 21–22, trọng tâm Bài 19, 21–22. Sinh học: Bài 16–17, 19–22, 24–25, trọng tâm Bài 24–25. Lịch sử: Bài 8–13, trọng tâm Bài 10–13. Địa lí: Bài 17–40, trọng tâm Bài 23–40. GDKT&PL: Bài 11–21, trọng tâm Bài 16–21. Tin học: Bài 20–30, 33–34, trọng tâm Bài 28–30, 33–34. Công nghệ: Thiết kế và công nghệ Bài 11–21, trọng tâm Bài 19–21.",
    modules: [], banks: ["toan10-ck2-de1", "toan10-ck2-de2", "toan10-ck2-ngau-nhien", "van10-ck2-de1", "van10-ck2-de2", "van10-ck2-ngau-nhien", "ta10-ck2-de1", "ta10-ck2-de2", "ta10-ck2-ngau-nhien", "vatli10-ck2-de1", "vatli10-ck2-de2", "vatli10-ck2-ngau-nhien", "hoahoc10-ck2-de1", "hoahoc10-ck2-de2", "hoahoc10-ck2-ngau-nhien", "sinhhoc10-ck2-de1", "sinhhoc10-ck2-de2", "sinhhoc10-ck2-ngau-nhien", "ktpl10-ck2-de1", "ktpl10-ck2-de2", "ktpl10-ck2-ngau-nhien", "lichsu10-ck2-de1", "lichsu10-ck2-de2", "lichsu10-ck2-ngau-nhien", "diali10-ck2-de1", "diali10-ck2-de2", "diali10-ck2-ngau-nhien", "tin10-ck2-de1", "tin10-ck2-de2", "tin10-ck2-ngau-nhien", "congnghe10-ck2-de1", "congnghe10-ck2-de2", "congnghe10-ck2-ngau-nhien"] },
  { id: "ck2-l11", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [11],
    start: "2027-04-26", end: "2027-05-14", tentative: true, subjects: MON_THPT, scope: "Toàn bộ chương trình lớp 11.", modules: [], banks: [] },
  { id: "ck2-l4", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [4],
    start: "2027-05-03", end: "2027-05-14", tentative: true,
    subjects: MON_TH_CK,
    scope: "Toán: cả năm, trọng tâm học kì II (Bài 38–73). Tiếng Việt: tập 2, trọng tâm Bài 17–30. Tiếng Anh: Unit 11–20. Khoa học: Bài 19–31. Lịch sử và Địa lí: Bài 15–27. Tin học và Công nghệ: Tin học Bài 10–16, Công nghệ Bài 7–12.",
    modules: [], banks: ["toan4-ck2-de1", "toan4-ck2-de2", "toan4-ck2-ngau-nhien", "tv4-ck2-de1", "tv4-ck2-de2", "tv4-ck2-ngau-nhien",
      "ta4-ck2-de1", "ta4-ck2-de2", "ta4-ck2-ngau-nhien", "khoahoc4-ck2-de1", "khoahoc4-ck2-de2", "khoahoc4-ck2-ngau-nhien",
      "lsdl4-ck2-de1", "lsdl4-ck2-de2", "lsdl4-ck2-ngau-nhien", "tincn4-ck2-de1", "tincn4-ck2-de2", "tincn4-ck2-ngau-nhien"] },
  { id: "ck2-l5", title: "Kiểm tra cuối năm học", kind: "dinh-ki", grades: [5],
    start: "2027-05-03", end: "2027-05-14", tentative: true, subjects: MON_TH_CK,
    scope: "Toán: cả năm, trọng tâm học kì II (Bài 36–75). Tiếng Việt: tập 2, trọng tâm Bài 17–30 (tuần 28–34). Tiếng Anh: Units 11–20. Lịch sử và Địa lí: Bài 12–27. Khoa học: Bài 18–29. Tin học và Công nghệ: Tin học Bài 10–16, Công nghệ Bài 7–9 (trường dạy theo thứ tự khác thì xem đề cương của trường).",
    note: SO, modules: [], banks: ["toan5-ck2-de1", "toan5-ck2-de2", "toan5-ck2-ngau-nhien", "tv5-ck2-de1", "tv5-ck2-de2", "tv5-ck2-ngau-nhien", "ta5-ck2-de1", "ta5-ck2-de2", "ta5-ck2-ngau-nhien", "khoahoc5-ck2-de1", "khoahoc5-ck2-de2", "khoahoc5-ck2-ngau-nhien", "lsdl5-ck2-de1", "lsdl5-ck2-de2", "lsdl5-ck2-ngau-nhien", "tincn5-ck2-de1", "tincn5-ck2-de2", "tincn5-ck2-ngau-nhien"] },
  { id: "het-nam", title: "Kết thúc năm học (trước ngày này)", kind: "moc", grades: ALL,
    start: "2027-05-31", end: "2027-05-31", tentative: false, subjects: [], scope: "", modules: [], banks: [] },

  /* ---------------- Thi chuyển cấp, thi tốt nghiệp ---------------- */
  { id: "vao10-2027", title: "Thi tuyển sinh vào lớp 10", kind: "thi-khac", grades: [9],
    start: "2027-06-01", end: "2027-06-02", tentative: true,
    subjects: ["Toán", "Ngữ văn", "Tiếng Anh"], scope: "Chương trình THCS, trọng tâm lớp 9. Toán, Ngữ văn 120 phút; môn thứ ba theo đề của Sở.",
    note: "Mỗi tỉnh, thành phố một lịch thi (năm 2026: TP.HCM 1–2/6, Hà Nội 30–31/5). Môn thứ ba do Sở GD&ĐT chọn và công bố trước 31/3/2027; ở đây ghi Tiếng Anh đến khi Sở công bố. Bố mẹ sửa ngày theo thông báo của Sở.",
    modules: [], banks: ["toan9-vao10-de1", "toan9-vao10-de2", "toan9-vao10-de3", "toan9-vao10-de4", "toan9-vao10-de5", "toan9-vao10-de6", "toan9-vao10-de7", "toan9-vao10-de8", "toan9-vao10-de9", "toan9-vao10-de10", "van9-vao10-de1", "van9-vao10-de2", "van9-vao10-de3", "van9-vao10-de4", "van9-vao10-de5", "van9-vao10-de6"] },
  { id: "tn-thpt-2027", title: "Thi tốt nghiệp THPT", kind: "thi-khac", grades: [12],
    start: "2027-06-11", end: "2027-06-12", tentative: true,
    subjects: ["Toán", "Ngữ văn", "Tiếng Anh", "Vật lí", "Hóa học", "Sinh học", "Lịch sử", "Địa lí", "GDKT&PL", "Tin học", "Công nghệ"],
    scope: "Thi 4 môn: Toán, Ngữ văn bắt buộc và 2 môn tự chọn trong 9 môn còn lại (Thông tư 24/2024). Chương trình THPT, trọng tâm lớp 12.",
    note: "Ngày dự kiến theo khung kế hoạch năm học của Bộ (Quyết định 2308/QĐ-BGDĐT), Bộ sẽ công bố lịch chính thức. Năm 2027 thí điểm thi trên máy tính ở nơi đủ điều kiện, đề như thi giấy.",
    modules: [], banks: ["toan12-tn-de1", "toan12-tn-de2", "toan12-tn-de3", "toan12-tn-de4", "toan12-tn-de5", "toan12-tn-de6", "toan12-tn-de7", "toan12-tn-de8", "toan12-tn-de9", "toan12-tn-de10", "van12-tn-de1", "van12-tn-de2", "van12-tn-de3", "van12-tn-de4", "van12-tn-de5", "ta12-tn-de1", "ta12-tn-de2", "ta12-tn-de3", "ta12-tn-de4", "ta12-tn-de5", "ta12-tn-de6", "ta12-tn-de7", "ta12-tn-de8", "ta12-tn-de9", "ta12-tn-de10", "vatli12-tn-de1", "vatli12-tn-de2", "vatli12-tn-de3", "vatli12-tn-de4", "vatli12-tn-de5", "vatli12-tn-de6", "vatli12-tn-de7", "vatli12-tn-de8", "hoahoc12-tn-de1", "hoahoc12-tn-de2", "hoahoc12-tn-de3", "hoahoc12-tn-de4", "hoahoc12-tn-de5", "hoahoc12-tn-de6", "hoahoc12-tn-de7", "hoahoc12-tn-de8", "sinhhoc12-tn-de1", "sinhhoc12-tn-de2", "sinhhoc12-tn-de3", "sinhhoc12-tn-de4", "sinhhoc12-tn-de5", "sinhhoc12-tn-de6", "sinhhoc12-tn-de7", "sinhhoc12-tn-de8", "lichsu12-tn-de1", "lichsu12-tn-de2", "lichsu12-tn-de3", "lichsu12-tn-de4", "lichsu12-tn-de5", "lichsu12-tn-de6", "lichsu12-tn-de7", "lichsu12-tn-de8", "diali12-tn-de1", "diali12-tn-de2", "diali12-tn-de3", "diali12-tn-de4", "diali12-tn-de5", "diali12-tn-de6", "diali12-tn-de7", "diali12-tn-de8", "ktpl12-tn-de1", "ktpl12-tn-de2", "ktpl12-tn-de3", "ktpl12-tn-de4", "ktpl12-tn-de5", "tin12-tn-de1", "tin12-tn-de2", "tin12-tn-de3", "tin12-tn-de4", "tin12-tn-de5", "congnghe12-tn-de1", "congnghe12-tn-de2", "congnghe12-tn-de3", "congnghe12-tn-de4", "congnghe12-tn-de5"] }
  /* Violympic Toán, Trạng Nguyên Tiếng Việt: tạm bỏ ở bản 1.0 (xem docs/TINH-NANG.md mục 6). */
  ];
})();
