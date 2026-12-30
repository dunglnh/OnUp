/* Bộ làm bài chung cho các ngân hàng câu hỏi (đề có sẵn trong data/banks/ và ngân hàng do quản trị viên nhập).
   Quiz.run(el, bank, {mode:"exam"|"practice", onExit, onFinish, name?, previous?}) → {stop(), busy(), answered(), submit(), count(), left(), exam, retry}
     busy(): đang làm dở (làm như thi chưa nộp, hoặc ôn luyện đã trả lời hoặc bỏ qua ít nhất một câu);
     answered(): số câu đã trả lời (câu bấm "Bỏ qua" không tính); submit(): nộp bài như bấm Nộp; count(): số câu của lượt đang làm;
     left(): [số câu chấm tự động còn trống, số câu tự luận còn trống] như lời hỏi khi nộp bài (Phiên UX18b, X78).
     Nút trên cùng (Phiên UX5, X6): ôn luyện "← Thoát" (#qzExit); làm như thi "Nộp bài" (#qzSubmit, bên phải). Cả hai hỏi lại trong
     trang trước (chưa trả lời câu nào thì hỏi "Thoát đề?"). Ôn luyện đã trả lời: hộp hỏi ghi số câu đã làm, có link #qzLater "Để sau,
     lần tới làm tiếp →" giữ lượt dở (Phiên UX24, X71; xem confirmExit). Chip đồng hồ "Còn 12:30" (#qzTimer, role="timer", aria-label
     "Thời gian còn lại", X7) và tiến độ "Câu 9/25" (#qzProg).
     Bàn phím (Phiên UX21, X60): câu nhiều lựa chọn phím 1–9, A–J chọn lựa chọn; Enter bấm nút chính #qzGo; dòng #qzKeys sau lần gõ phím
     đầu tiên (xem keyFor); ôn luyện, sau Kiểm tra thì không có dòng đó (Phiên UX18b, X91).
     Chưa trả lời câu nào (kể cả khi hết giờ) thì nộp bài không gọi onFinish: không lưu điểm.
     Bỏ qua rồi quay lại, bảng số câu (Phiên 9n, L38, L39; flow ở docs/SUA-LOI-CHAY-THU.md mục 2, thiết kế ở docs/CAI-TIEN-UX-2X.md mục 3):
     #qzProg là nút mở bảng số câu #qzGrid (ô .qz-cell theo trạng thái chưa làm, bỏ qua, đã trả lời, đã làm, đúng, chưa đúng; bấm ô thì
     tới câu đó). Làm như thi mở lại câu đã trả lời thì sửa được (dòng #qzEditNote, chỉ nút "Trả lời"); rời câu bằng bảng hay nộp bài
     (nút, hết giờ, rời trang) thì lựa chọn đã đủ của câu đang mở được ghi (X23). Ôn luyện mở lại câu đã Kiểm tra thì chỉ xem lại. Qua câu
     cuối mà còn câu trống (chưa làm hoặc bỏ qua), hoặc làm như thi (cả khi đã làm hết), thì tới màn "Xem lại bài làm" #qzRecap (vẫn thuộc
     lượt: đồng hồ chạy, chế độ tập trung giữ nguyên): "Làm tiếp N câu" (#qzMore) mở vòng chỉ gồm các câu còn trống (nhãn "Câu còn trống
     2/3"), "Nộp bài"/"Xem kết quả" (#qzEnd) hỏi lại "Còn N câu chưa làm, sẽ tính là sai." (ôn luyện: ghi các câu đó như bỏ qua rồi chấm).
     Làm như thi, dòng đầu màn đếm riêng câu tự luận còn trống như lời hỏi đó (Phiên UX29, X95; xem recap).
     Nút đi tiếp sau Kiểm tra ghi tên màn sẽ tới (X25). Cách chấm, cách lưu không đổi; answered() tính cả lựa chọn đã đủ đang chờ ghi.
     "Làm lại" dùng tiếp đối tượng này, nên app luôn dừng hoặc nộp đúng lượt đang làm. opts.redraw() → {questions} (đề
     ngẫu nhiên): nút thành "Làm đề khác", lượt sau dùng bộ câu mới.
   Đề tính điểm (Phiên K5; dữ liệu ở đầu data/banks/index.js): bank.pts là thang điểm (đề thi thử: 10), mỗi câu có pt (điểm tối đa) và
     part (tên phần). Không xáo thứ tự câu (Phần I → II → III), vẫn xáo phương án. Màn kết quả ghi điểm của đề "6,35/10" (Quiz.grade),
     bảng theo phần (#qzParts), so với lần trước theo điểm; đề có tự luận thì thêm dòng tổng tạm tính gồm phần tự chấm (#qzTotal), tính
     lại khi chọn mức tự chấm. Lượt ôn lại câu sai chấm như đề thường (không lưu). Chữ "được 0,5/1 điểm" của câu đúng/sai 4 ý, nối cột
     theo pt của câu. Đề có cả câu chấm tự động và câu tự luận (Phiên 9u, L47; Ngữ văn thi thử, auto trong danh mục): điểm to "3/3" kèm
     "Điểm phần app chấm…" (L.scoredAuto), lời khen và so với lần trước theo phần app chấm (G.got trên G.auto), tổng tạm tính theo
     thang của đề; điểm lưu vẫn r = G.got, t = bank.pts.
   Màn kết quả (Phiên UX1): lời khen theo điểm (opts.name: tên học sinh, để trống thì không xưng tên); opts.previous() → {r, t} của
     lần trước cùng đề (app đọc từ kết quả đã lưu, gọi trước khi lưu lượt này) thì có nhãn "Hơn/Kém/Bằng lần trước"; nút "Ôn lại N câu sai"
     mở một lượt ôn luyện chỉ gồm các câu sai (retry = true trong lúc đó), không gọi onFinish, không lưu điểm; "Làm lại cả đề" về đề đầy đủ
     cùng cách làm; câu cần xem lại thu gọn (<details class="rv">, bấm mới xem đáp án, lời giải); theo chủ đề chỉ hiện chủ đề cần ôn thêm.
     Bảng câu (Phiên UX11, X42): ngay sau hàng nút đó, #qzSheet có một ô ✓ ✗ cho mỗi câu của lượt; chạm ô câu sai thì mở câu đó ở
     "Câu cần xem lại", chạm ô khác thì hộp #qzPeek ngay dưới lưới ghi câu hỏi, đáp án, lời giải (xem finish()).
     Trên câu chỉ một dòng nhãn "môn · chủ đề" (dạng đúng/sai 4 ý, nối cột, sắp xếp, tự luận ghi thêm cách làm); câu điền mà mọi đáp án
     là số thì ô nhập có inputmode="decimal" (bàn phím số), trừ khi có đáp án âm (L30: bàn phím thường, dòng nhắc số âm dưới câu).
   Bài đã gửi cho bố mẹ chưa (Phiên UX6, X10): màn kết quả có chỗ trống <p class="saved" id="qzSaved" hidden> trong #qzScore;
     bản đám mây, app điền sau khi lưu (onFinish) và lượt gửi xong (js/app.js, savedLine). Chữ: TXT.appSent, appPending.
   Chế độ tập trung (Phiên UX5, X5): opts.onStart() khi một lượt bắt đầu (cả "Làm lại", "Ôn lại câu sai"), opts.onEnd() khi lượt
     đó xong, ở mọi nhánh của finish() (có màn kết quả hoặc chưa trả lời câu nào) và khi thoát đề chưa làm câu nào. App ẩn thanh trên
     trong khoảng giữa hai lần gọi.
   Lượt dở (Phiên UX16, X52): opts.onSave(state) giữ lượt đang làm để làm tiếp sau khi bị ngắt (đóng app, tải lại trang, máy tắt). Gọi
     khi lượt đã có ít nhất một câu trả lời: sau mỗi lần vẽ câu, vẽ màn "Xem lại bài làm", Kiểm tra, chọn mức tự chấm; mỗi 15 giây khi làm
     như thi; khi trang ẩn (visibilitychange, pagehide); khi app dừng lượt chưa xong (stop()). state = { mode, keys, order, ans, idx, used,
     at }: keys mã câu (Quiz.key) theo thứ tự của lượt; order thứ tự phương án đã xáo của từng câu (trắc nghiệm, nối cột, sắp xếp; câu
     khác null); ans câu trả lời đã ghi của từng câu (null: chưa làm; {g: null}: bỏ qua; {g}: đã trả lời, cả câu đã Kiểm tra khi ôn luyện;
     câu tự luận {g, done: true}, đã tự chấm thì thêm self); idx câu đang mở (-1: màn "Xem lại bài làm"); used số giây đã làm; at lúc lưu
     (ISO). Lượt kết thúc (finish: nộp bài, dừng, hết giờ, ra màn kết quả; thoát khi chưa làm câu nào) thì gọi opts.onSave(null). Lượt
     "Ôn lại câu sai" không lưu. opts.resume (một state đã lưu, Quiz.canResume(bank, state) phải đúng: bank.questions có mọi câu của keys;
     đề trộn, đề "Ôn chủ đề" đưa cả kho) thì dựng lại đúng lượt đó (điểm chấm lại theo đáp án hiện tại) và mở câu idx. Đồng hồ chỉ chạy
     khi trang đang hiện: "Còn …" là số phút của đề trừ used; trang ẩn thì đồng hồ dừng.
   Lượt đang chấm (Phiên 9af, L60): đề tính điểm có câu tự luận, làm như thi (khối chấm từng bài #qzMark ở màn kết quả) thì nộp bài không
     bỏ lượt dở mà giữ thành lượt đang chấm: opts.onSave(state) với state như trên, used là số giây lúc nộp, self của mọi câu tự luận (cả câu
     làm ra giấy, không có chữ trong app), thêm mark (bài đang chấm, đếm từ 0), marks ([số bài đã chấm đủ mọi ý, số bài]) và prev (lần
     trước cùng đề, để dòng so với lần trước giữ nguyên). Lưu khi vẽ mỗi bài và mỗi lần chọn mức; "Lưu điểm tự chấm" xong, hoặc "Làm lại
     cả đề" (chưa lưu thì hỏi lại: .confirm#qzAgainAsk) thì mới onSave(null). opts.resume có mark thì vẽ thẳng màn kết quả ở bài đó: không
     gọi lại onFinish, onMarks của lúc nộp, không onStart, không chạy đồng hồ. opts.keepDays: số ngày app giữ, ghi ở dòng #qzMarkLater dưới
     nút của khối (mặc định 7). Không có onSave (bố mẹ xem thử) thì không giữ, không có dòng đó.
   onFinish(res) được gọi cho hai loại kết quả:
     - phần chấm tự động: {r, t, s, mode, wrongTopics}. t: số câu, r: số câu đúng, có thể lẻ đến 0,01 vì câu đúng/sai 4 ý
       và nối cột chấm theo từng ý (score); câu tự luận không tính vào r, t. Đề tính điểm (bank.pts, Phiên K5): r là điểm phần
       chấm tự động của cả đề (Quiz.grade, câu chưa làm 0 điểm), t là bank.pts (10). mode: "exam", "practice", hoặc "part" (Phiên
       UX16, X52; UX23a cho đề "Ôn chủ đề"): lượt ôn luyện kết thúc trước câu cuối của lượt (bấm "← Thoát" rồi "Dừng": còn câu chưa
       tới; đi hết lượt rồi nộp ở màn "Xem lại bài làm" thì không phải "part");
     - điểm tự chấm phần tự luận: {mode: "self", r, t, s}, r và t tính bằng phần tư điểm (số nguyên), không cộng vào
       điểm trung bình (app ghi riêng). Ôn luyện: lưu lúc nộp; làm như thi: lưu khi bấm "Lưu điểm tự chấm" ở trang kết quả. s là 0, vì số
       giây đã ở kết quả trên; riêng đề tính điểm không có câu app chấm (Toán vào 10: chỉ có kết quả này) thì s là số giây đã làm (Phiên 9af).
   Lịch sử câu (đề ngẫu nhiên): opts.onMarks(marks, late) khi một lượt làm xong (không gọi ở lượt ôn lại câu sai), marks:
     [[Quiz.key(câu), điểm 0–1]] của từng câu đã làm: câu chấm tự động (câu bỏ qua, chưa làm: 0) và câu tự luận đã làm (ôn luyện: đã
     bấm Xem gợi ý; làm như thi: đã bấm Trả lời), điểm 0 khi đã tự chấm mà được dưới một nửa số điểm, còn lại 1 (essayMark). Làm như
     thi tự chấm sau khi nộp, nên bấm "Lưu điểm tự chấm" thì gọi thêm: onMarks(marks, true) với các câu đã trả lời mà tự chấm dưới một
     nửa số điểm (lần làm đã ghi lúc nộp, app chỉ ghi thêm lần sai), onMarks(marks) với các câu bỏ qua hoặc chưa tới mà nay tự chấm
     (có thể đã làm ra giấy). Câu tự luận bỏ qua mà không tự chấm không ghi gì: vẫn là câu chưa làm.
   Dạng câu (xem đầu data/banks/index.js): mc, fill, tf, tf4 (đúng/sai 4 ý), num (trả lời ngắn bằng số; ans là số hoặc phân số
   "a/b", ô nhập có nút ± và nút "/", L29), match (nối cột),
   order (sắp xếp), essay (tự luận tự chấm). Trường chung không bắt buộc: lv (mức độ 1 Biết, 2 Hiểu, 3 Vận dụng),
   p (mã đoạn đọc trong bank.passages), svg (hình, lọc bằng Quiz.svg). Mọi thao tác là chạm, không kéo thả.
   Quiz.parse(text) → {questions, passages, errors, issues, asks, orders, skipped}: đọc đề dán vào ô nhập đề, viết theo mẫu của app (xem "Cú pháp nhập
     câu hỏi") hay trình bày như trong Word (Phiên K7, X101; xem "đề dán từ Word"). errors: lỗi dạng chữ ("Câu 3: …", "Đoạn đọc 1: …"); issues (Phiên
     UX7, X13): cùng các lỗi đó gắn với câu hoặc đoạn đọc: {n, msg, dropped} cho câu (n: thứ tự câu trong văn bản dán vào, kể cả câu bị bỏ; dropped:
     câu bị bỏ hẳn, kèm topic và text là chữ đã dán của câu), {p, msg} cho đoạn đọc (p: số thứ tự đoạn; dropped khi thiếu “Hết đoạn”, đoạn không
     được tạo). Đề kiểu Word có thêm: asks, các câu chưa có đáp án {n, type: "mc" | "tf4" | "text", at, q} (cũng có trong issues, dropped; q: câu
     chưa có đáp án, lựa chọn theo thứ tự của đề); orders[i]: thứ tự lựa chọn của đề gốc cho questions[i] (null: không phải trắc nghiệm; không lưu
     vào đề); skipped: các dòng không thuộc câu nào. Đề theo mẫu của app: asks, skipped rỗng.
   Quiz.putAnswer(text, ask, v): text có thêm dòng "Đáp án: <v>" ngay dưới câu của ask (một mục của asks, đọc từ đúng text đó).
   Quiz.preview(q, order): HTML xem trước một câu ở màn nhập đề (câu hỏi, hình, đáp án được chấm đúng, lời giải; Phiên UX7, X13); order: một mục
     của orders.
   Quiz.ownLabel(x): lời giải x đã tự mở đầu bằng nhãn ("Gợi ý:", "Dàn ý gợi ý:") thì app không in thêm nhãn (Phiên 9ai, L68).
   Quiz.svg(src) → {svg, problems}: hình đã lọc (chuỗi rỗng nếu không đọc được) và các chỗ bị bỏ.
   Quiz.grade(questions, answers) → {parts, got, max, auto}: điểm của đề tính điểm (xem grade).
   Quiz.draw(bank, hist) → {questions, notes}: rút đề ngẫu nhiên theo ma trận của đề có pool (Phiên K3; câu dùng chung đoạn đọc
     rút theo đoạn từ Phiên K4, xem draw).
   Quiz.topicBank(srcs, topic, meta): đề "Ôn chủ đề" (Phiên UX14, X48), kho câu của một chủ đề trong các đề có sẵn của một khối, một
     môn, rút Quiz.TOPIC_N (10) câu bằng Quiz.draw (xem topicBank). opts.topicHref(chủ đề) → địa chỉ đề đó: chủ đề cần ôn thêm ở màn kết
     quả (#qzTopics) có nút "Ôn 10 câu: <chủ đề>"; opts.topicN(chủ đề) → số câu của đề đó, để chủ đề ít câu ghi "Ôn 3 câu: …" (Phiên
     UX29, X85). Quiz.TOPIC_MIN (5): từ bao nhiêu câu thì chủ đề có dòng riêng ở tab Bài ôn (js/app.js, topicsOf). opts.nextTopic() →
     { href, t, lang? } hoặc null (Phiên UX30, X100): chủ đề kế tiếp sau một lượt "Ôn chủ đề" làm hết, cho nút "Ôn tiếp: <chủ đề>" (#qzNext) ở
     màn kết quả; gọi sau onFinish. lang: ngôn ngữ của tên chủ đề. opts.topicName(chủ đề) → tên hiện ra ở mục Theo chủ đề (Phiên K8: chủ đề
     đã vào một nhóm mang tên của nhóm); không có thì chữ topic của câu.
   Quiz.topicGroup(groups, file, topic) → { file, t, from } | null: nhóm chủ đề của ONTAP_TOPIC_GROUPS (Phiên K8, X114; xem topicGroup).
   Quiz.key(q): mã ổn định của một câu (băm nội dung), dùng để ghi nhớ câu đã làm; opts.onMarks nhận [[mã câu, điểm]].
   Báo câu sai (Phiên R1): có opts.onReport thì dưới lời giải khi ôn luyện (sau khi Kiểm tra, cả câu tự luận sau khi Xem gợi ý)
     và dưới từng câu ở màn kết quả (câu cần xem lại, câu tự luận tự chấm) có link nhỏ "Báo câu này sai"; bấm thì mở hộp
     chọn lí do (Quiz.REASONS) và ghi chú (tối đa 200 kí tự) ngay bên dưới, không dùng hộp nổi.
     onReport(q, {reason, note}) → Promise: gửi xong thì hiện lời cảm ơn, lỗi (reject) thì hiện e.message trong hộp. Lời cảm ơn
     (Phiên UX28): bản đám mây L.rpThanks (OnUp xem lại, báo cho bố mẹ khi sửa xong); opts.reportLocal (bản lưu trên máy: báo cáo chỉ
     nằm trên máy) thì L.rpThanksLocal (nhờ bố mẹ, thầy cô gửi cho OnUp).
     opts.reported(q) → true nếu người này đã báo câu đó từ trước: link ghi "Đã báo câu này", không bấm được.
     q là câu đã dựng (có key = Quiz.key(câu gốc), src nếu từ đề ngẫu nhiên). Quiz.text(q): bản chụp nội dung câu
     (câu hỏi, các ô, đáp án; tối đa 500 kí tự) để lưu kèm báo cáo.
   Đề Tiếng Anh (Phiên TA2): mọi chữ của màn làm bài lấy từ bảng chữ TXT (vi, en). Quiz.lang(bank) → "en" khi môn là Tiếng Anh
     (hoặc bank.lang = "en"), còn lại "vi"; Quiz.run đọc opts.lang, mặc định Quiz.lang(bank). Quiz.title(bank, lang): tên hiển thị
     dựng từ tên chuẩn (Phiên UX23a: "Toán 4 · Cuối kì I · Đề ngẫu nhiên" → "Toán 4 · Cuối kì I · Đề trộn"; tiếng Anh "Tiếng Anh 4 ·
     Cuối kì I · Đề 1" → "English 4 · End-of-term 1 · Test 1"; xem title). Quiz.deptOf(bank): đề soạn theo đề kiểm tra chung của một Sở
     ("… · Theo đề Hà Nội 2026", Phiên K6; các nơi ở Quiz.PLACES), đề khác null. Quiz.TXT[lang]
     cho js/app.js dùng cùng bảng chữ (màn mở đề, hộp rời trang, thông báo lưu điểm). Quiz.fmtN(x, lang): số thập phân
     tiếng Anh dùng dấu chấm. Khung làm bài có lang="en" để trình đọc màn hình đọc đúng giọng. */
(function () {
  const LET = "ABCDEFGHIJ";
  // Làm đề bằng bàn phím (Phiên UX21, X60; xem keyFor trong start): true sau lần gõ phím đầu tiên trên màn câu hỏi (trong lần mở trang này)
  let kbUsed = false;
  const ABCD = "abcd";
  /* ---------------- bảng chữ hai ngôn ngữ (Phiên TA2) ----------------
     Mọi chữ học sinh thấy khi làm một đề (màn làm bài, màn kết quả, hộp hỏi, thang tự chấm, đoạn đọc, gợi ý nối cột và sắp xếp,
     aria-label, tên mức độ, Đúng/Sai, link và hộp báo câu sai) và chữ của js/app.js quanh đề (các khóa app…: màn mở đề, màn tải đề,
     hộp rời trang, thông báo lưu điểm, khung bài ôn IOE) lấy từ đây. Đề Tiếng Anh (Quiz.lang(bank) → "en") dùng cột en, còn lại
     cột vi. Thêm chữ mới cho màn làm đề thì thêm ở cả hai cột (CLAUDE.md, "Quy ước code"); chuỗi có tham số viết là hàm.
     Dữ liệu lưu (kết quả, bản chụp câu bị báo Quiz.text) và chữ ở trang chủ, báo cáo, khu phụ huynh không qua bảng này (trừ appWhen:
     ago() trong js/app.js dùng TXT.vi.appWhen cho chữ "Hôm nay 12:43" ở mọi màn hình, Phiên UX5). */
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const TXT = {
    vi: {
      lang: "vi", lv: { 1: "Biết", 2: "Hiểu", 3: "Vận dụng" }, tfYes: "Đúng", tfNo: "Sai", blank: "(bỏ trống)", topicGeneral: "Chung",
      tol: (x) => ` (sai số cho phép ±${x})`,
      // rút đề ngẫu nhiên (draw)
      drawLv: (t, n, lv, from) => `${t}: thiếu ${n} câu mức ${lv}, lấy bù ${from}`, lvOf: (lv) => "mức " + lv, noLv: "câu chưa ghi mức",
      drawOther: (t, n) => `${t}: thiếu ${n} câu, lấy từ chủ đề khác`, drawShort: (t, n) => `${t}: kho chưa đủ câu, thiếu ${n} câu`,
      drawPsg: (t, d) => `${t}: lấy cả đoạn đọc nên ${d}`, lvDiff: (lv, n, want) => `mức ${lv} có ${n} câu thay vì ${want}`,
      // đoạn đọc
      psgTitle: "Đọc kĩ rồi trả lời", psgFor: (n) => `Dùng chung cho ${n} câu`, psgHide: "Thu gọn", psgShow: "Mở ra",
      // thân câu hỏi (UX1: trên câu chỉ một dòng nhãn "môn · chủ đề", dạng phức tạp ghi thêm cách làm: tf4Label, matchLabel, orderLabel, essayLabel)
      fillAria: "Câu trả lời", negHint: "Số âm: gõ dấu trừ phía trước, ví dụ -12.", numSign: "Thêm hoặc bỏ dấu trừ", numSlash: "Thêm dấu phân số", numAria: "Đáp số",
      numHint: "Phân số viết a/b, ví dụ 3/4. Số thập phân viết bằng dấu phẩy, ví dụ 2,5.", tf4Label: "Đúng hay sai? Chọn cho từng ý", tf4Group: (c) => `Ý ${c}`,
      ptLabel: (p) => `${p}\u00a0điểm`, // nhãn câu của đề tính điểm, làm như thi: "Phần III · 0,5 điểm" (Phiên UX31, X116)
      matchLabel: "Nối cột", orderLabel: "Sắp xếp thứ tự", orderYours: "Thứ tự của bạn", essayLabel: "Tự luận · tự chấm", essayAria: "Bài làm",
      essayPh: "Viết bài làm ở đây, hoặc viết ra giấy.", essayNote: "Phần tự luận không tính vào điểm trung bình.",
      essayExam: "Nộp bài xong, bạn xem gợi ý và tự chấm.", essayPractice: "Bấm Xem gợi ý để tự chấm theo thang điểm.",
      needTf4: "Bạn chọn Đúng hoặc Sai cho cả 4 ý", needMatch: "Bạn nối hết các ô ở cột trái", needOrder: "Bạn xếp hết các ô", needAnswer: "Bạn trả lời trước", needTail: ", hoặc bấm Bỏ qua nhé.",
      // thang tự chấm (số điểm đã định dạng, kèm giá trị số để tiếng Anh chia số ít/nhiều)
      rubricHead: (m) => `Thang tự chấm · ${m} điểm`, rubricPts: (p) => `(${p}\u00a0điểm)`, lvNone: "Chưa có", lvPart: "Một phần", lvFull: "Đủ",
      selfSum: (g, m) => `Tự chấm: <b>${g}/${m} điểm</b>`, selfPick: "Chọn mức cho từng ý để tính điểm.",
      // báo câu sai (R1)
      rpLink: "Báo câu này sai", rpDone: "Đã báo câu này", rpHead: "Câu này sai ở đâu?", rpReason: "Lí do",
      reasons: { wrong: "Đáp án sai", unclear: "Câu hỏi khó hiểu", typo: "Lỗi chính tả", other: "Khác" },
      rpNote: "Ghi chú", rpNoteOpt: "(không bắt buộc, tối đa 200 kí tự)", rpNotePh: "Viết thêm nếu muốn", rpSend: "Gửi", rpCancel: "Thôi",
      rpNeed: "Bạn chọn một lí do nhé.", rpThanks: "Cảm ơn bạn! OnUp sẽ xem lại câu này và báo cho bố mẹ khi sửa xong.",
      rpThanksLocal: "Cảm ơn bạn! Nhờ bố mẹ hoặc thầy cô gửi câu này cho OnUp.", rpFail: "Chưa gửi được. Thử lại nhé.",
      // màn làm bài
      // X7: chip đồng hồ "Còn 12:30" (aria-label "Thời gian còn lại"), tiến độ "Câu 9/25"
      timeLeft: (t) => `Còn ${t}`, timeAria: "Thời gian còn lại", progress: (i, n) => `Câu ${i}/${n}`,
      exit: "← Thoát", submit: "Nộp bài", skip: "Bỏ qua", answer: "Trả lời", seeGuide: "Xem gợi ý", check: "Kiểm tra", next: "Câu tiếp", seeResults: "Xem kết quả",
      guide: "Gợi ý:", noGuide: "Chưa có gợi ý.", right: "Đúng rồi!", wrong: "Chưa đúng.", ansLabel: "Đáp án:", ordRight: "Thứ tự đúng:",
      tf4All: "Đúng cả 4 ý!", tf4Part: (k, p, m = "1") => `Đúng ${k}/4 ý · được ${p}/${m} điểm`,
      mtNone: "Chưa nối", mtItem: (i) => "Ô " + i, mtCols: ["Cột trái", "Cột phải"], mtDone: "Đã nối đủ. Chạm một ô ở cột trái để đổi.", mtPick: (i) => `Chọn ô nối với ô ${i}`,
      mtWrong: (g) => `Bạn nối: ${g} · Đúng: `, mtAll: "Nối đúng hết!", mtPart: (k, n, p, m = "1") => `Nối đúng ${k}/${n} cặp · được ${p}/${m} điểm`,
      ordRemove: (i, s) => `Bỏ ô ${i}: ${s}`, ordTap: (i) => `Chạm ô thứ ${i}`, ordDone: "Đã xếp đủ. Chạm một ô ở trên để bỏ ra.",
      // hộp hỏi khi bấm "← Thoát" (ôn luyện) hoặc "Nộp bài" (làm như thi, X6) trong màn làm bài; exPractice ghi số câu đã làm (k/n, Phiên
      // UX24, X71); later: link "Để sau" của hộp "← Thoát" lúc ôn luyện (#qzLater) và của hộp rời trang (#leaveLater, js/app.js)
      exNone: ["Thoát đề? Bạn chưa làm câu nào nên không lưu điểm.", "Thoát"], exExam: ["Nộp bài ngay?", "Nộp bài"],
      exPractice: [(k, n) => `Dừng ôn và xem kết quả? Bạn đã làm ${k}/${n} câu.`, "Dừng"], exRetry: ["Dừng ôn lại câu sai? Lượt này không lưu điểm.", "Dừng"], keepGoing: "Làm tiếp",
      later: "Để sau, lần tới làm tiếp →",
      // bảng số câu và màn "Xem lại bài làm" (Phiên 9n, L38, L39): ô số câu (aria và chú thích theo trạng thái), nhãn vòng làm tiếp, dòng ở câu đã trả lời mở lại
      gridAria: "Bảng số câu", cellAria: (n, st, cur) => `Câu ${n}, ${st}${cur ? ", đang làm" : ""}`,
      stAria: { blank: "chưa làm", skip: "đã bỏ qua", ans: "đã trả lời", done: "đã làm", ok: "đúng", bad: "chưa đúng" },
      stKey: { blank: "Chưa làm", skip: "Bỏ qua", ans: "Đã trả lời", done: "Đã làm", ok: "Đúng", bad: "Chưa đúng", cur: "Đang làm" },
      recapHead: "Xem lại bài làm", recapLeft: (n) => `Bạn còn ${n} câu chưa làm.`, recapAll: (n) => `Bạn đã làm hết ${n} câu. Xem lại hoặc nộp bài.`,
      doLeft: (n) => `Làm tiếp ${n} câu`, leftWarn: (n) => `Còn ${n} câu chưa làm, sẽ tính là sai.`, leftTag: (i, n) => `Câu còn trống ${i}/${n}`,
      editNote: "Bạn đã trả lời câu này. Muốn sửa thì chọn lại rồi bấm Trả lời.", backRecap: "Xem lại bài làm",
      // dòng phím dưới các lựa chọn (Phiên UX21, X60; #qzKeys): n là số lựa chọn của câu (câu 4 lựa chọn: "Phím 1–4…")
      keyHint: (n) => `Phím 1–${n} chọn đáp án, Enter để tiếp`,
      // đề thi thử làm ra giấy (Phiên UX18, X56): trang cả đề (nút #qzAll trong bảng số câu; đề mà mọi câu tự chấm mở thẳng trang này), dòng
      // đầu trang (n: số bài; p: số điểm đã định dạng, v: số điểm; paper: đề làm ra giấy), nút cuối trang; lời hỏi khi nộp đếm riêng câu tự luận còn trống
      allBtn: "Xem cả đề", allIntro: (n, p, v, paper) => `${n} bài, ${p} điểm.${paper ? " Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài." : ""}`,
      allDone: "Làm xong, chấm bài", allBack: "Về câu đang làm", allCont: "(tiếp)", // allCont: thẻ sau của cùng một phần (Phiên UX31, X111)
      essayLeft: (n) => `${n} câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.`,
      // màn kết quả
      modeExam: "Làm như thi", modePractice: "Ôn luyện", noneDone: "Bạn chưa làm câu nào nên không lưu điểm.", again: "Làm lại", newTest: "Làm đề khác", home: "Về trang chính",
      // UX1: lời khen theo điểm (thang 10; nm: ", tên" hoặc rỗng), so với lần trước cùng đề, ôn lại câu sai, câu sai thu gọn, chủ đề cần ôn
      praise: (d, nm) => (d >= 9 ? `Xuất sắc${nm}!` : d >= 8 ? `Giỏi lắm${nm}!` : d >= 6.5 ? `Khá tốt${nm}! Cố thêm chút nữa nhé.` : d >= 5 ? `Được rồi${nm}! Ôn thêm là lên điểm thôi.` : `Chưa sao${nm}. Xem lại lời giải rồi thử lại nhé.`),
      cmpMore: (n, p) => `Hơn lần trước ${n} câu (${p})`, cmpLess: (n, p) => `Kém lần trước ${n} câu (${p})`, cmpSame: (p) => `Bằng lần trước (${p})`, cmpPrev: (p) => `Lần trước: ${p}`,
      retry: (n) => `Ôn lại ${n} câu sai`, againAll: "Làm lại cả đề", retryHead: "Ôn lại câu sai", retryNote: "Lượt ôn lại câu sai không lưu điểm.",
      // lượt "Ôn chủ đề" làm hết (Phiên UX30, X100): nút sang chủ đề kế tiếp (t: tên chủ đề, HTML đã esc), link làm bộ câu khác của chủ đề này
      nextTopic: (t) => `Ôn tiếp: ${t}`, moreTopic: (n) => `${n} câu khác của chủ đề này`,
      qN: (n) => `Câu ${n}`, rvTap: "bấm để xem đáp án, lời giải",
      // xem lại câu đúng/sai 4 ý, nối cột, sắp xếp (Phiên 9af, L64): dòng tóm tắt ghi số ý đúng (tf4Part, mtPart), "Chưa đúng thứ tự", rồi rvSee;
      // rvMark: tên đọc của dấu ✓, ✗ trước mỗi ý; rvPicked, rvMatched: phần con trả lời ở ý sai (v: Đúng, Sai; s: chữ của ô đã nối)
      rvSee: "bấm để xem", rvOrd: "Chưa đúng thứ tự", rvMark: { ok: "Bạn làm đúng", bad: "Bạn làm chưa đúng" }, rvPicked: (v) => `bạn chọn ${v}`, rvMatched: (s) => `bạn nối: ${s}`,
      // bảng câu (Phiên UX11, X42): ô ✓ ✗ của mọi câu trong lượt, chạm để xem lại câu đó
      sheet: "Bảng câu", sheetAria: "Bảng câu của lượt này", sheetTap: "Chạm vào số câu để xem lại câu đó.", peekClose: "Đóng",
      sheetSt: { ok: "đúng", bad: "chưa đúng", done: "tự chấm", blank: "chưa làm" }, sheetKey: { ok: "Đúng", bad: "Chưa đúng", done: "Tự chấm", blank: "Chưa làm" },
      topicsAll: (m) => `Đúng hết cả ${m} chủ đề!`, topicsOk: (k, m) => `Đúng hết ${k}/${m} chủ đề. Cần ôn thêm:`, topicsShow: (m) => `Xem cả ${m} chủ đề`,
      topicGo: (t, n) => `Ôn ${n} câu: ${t}`, // link ở chủ đề cần ôn thêm (Phiên UX14, X48): đề "Ôn chủ đề" của chủ đề đó; n: số câu của đề đó (Phiên UX29)
      essayHead: (n) => `Tự luận · tự chấm (${n} câu)`, essayExamNote: "Không tính vào điểm trung bình. Đọc gợi ý, chọn mức cho từng ý rồi bấm Lưu.",
      saveSelf: "Lưu điểm tự chấm", notMarked: "chưa chấm", selfSaved: (g, m) => `Đã lưu điểm tự chấm: ${g}/${m} điểm.`, selfNoAvg: "Không tính vào điểm trung bình.",
      selfNeed: "Chọn mức cho từng ý của ít nhất một câu rồi bấm Lưu nhé.",
      // chấm từng bài (Phiên UX18, X56): khối #qzMark đầu màn kết quả (b: tên bài kèm điểm "Bài 1 (1,5 điểm)"; i/n: bài thứ mấy trên số bài;
      // k: số bài đã chấm đủ mọi ý)
      markHead: (b, i, n) => `Chấm bài: ${b} · ${i}/${n} bài`, markHint: "Đặt bài làm trên giấy cạnh máy. Chọn mức đúng với bài của bạn ở từng ý.",
      markNext: (b) => `${b}\u00a0→`, markPrev: (b) => `←\u00a0${b}`, markDone: (k, n) => `Đã chấm ${k}/${n} bài`,
      // lượt đang chấm được giữ lại (Phiên 9af, L60): dòng nhỏ dưới nút của #qzMark (d: số ngày app giữ), lời hỏi khi bấm "Làm lại cả đề" mà chưa lưu
      markLater: (d) => `Chấm sau cũng được: app giữ bài này ${d}\u00a0ngày trên máy này.`, againAsk: "Làm lại cả đề? Phần tự chấm chưa lưu sẽ bị bỏ.",
      scoreLine: (r, t) => `${r}/${t} câu đúng`, time: "Thời gian: ", partNote: "Câu đúng/sai 4 ý và nối cột tính điểm theo từng ý.",
      onlyEssay: "Lượt này chỉ có câu tự luận.", byTopic: "Theo chủ đề", byLv: "Theo mức độ", review: (n) => `Câu cần xem lại (${n})`,
      yourAns: "Bạn trả lời: ", ansIn: " · Đáp án: ", emptyBank: "Ngân hàng này chưa có câu hỏi.",
      // đề tính điểm (Phiên K5): điểm hai chữ số lẻ "6,35/10", bảng theo phần, so với lần trước theo điểm, tổng tạm tính gồm phần tự luận tự chấm
      scoredHow: "Chấm theo điểm từng câu, từng phần như đề thi.", byPart: "Theo phần", partNone: "Câu không ghi phần",
      partSelf: "gồm phần tự luận tự chấm", partWait: "phần tự luận chưa tự chấm",
      totalTmp: (s, m) => `Tổng tạm tính, gồm phần tự luận tự chấm: ${s}/${m} điểm.`, totalWait: (s, m) => `Tổng tạm tính: ${s}/${m} điểm, còn phần tự luận chưa tự chấm.`,
      cmpMorePts: (d, p) => `Hơn lần trước ${d} điểm (${p})`, cmpLessPts: (d, p) => `Kém lần trước ${d} điểm (${p})`,
      // đề tính điểm có cả câu chấm tự động và câu tự luận (Phiên 9u, L47): điểm to, so với lần trước, thẻ "Lần trước" theo phần app chấm ("3/3")
      scoredAuto: "Điểm phần app chấm, theo điểm từng câu như đề thi.",
      cmpMoreAuto: (d, p) => `Hơn lần trước ${d} điểm phần app chấm (${p})`, cmpLessAuto: (d, p) => `Kém lần trước ${d} điểm phần app chấm (${p})`,
      // js/app.js: màn mở đề, màn tải đề, hộp rời trang, thông báo lưu điểm, khung bài ôn (renderQuiz, loadQuiz, renderPlay)
      appHome: "Trang chính", appGrade: (g) => `Lớp ${g}`, english: "Tiếng Anh", appRandom: "Đề trộn", // đề ngẫu nhiên (Phiên UX23a; UX22: "Ôn tổng hợp")
      appPoolIntro: (n, all) => `Mỗi lần một đề khác: ${n} câu rút từ ${all} câu của các đề, câu bạn chưa gặp đứng trước`,
      appCount: (n) => `${n} câu`, appEssayN: (n) => ` (${n} câu tự luận tự chấm)`, appEssayAll: (n) => `${n} câu tự luận tự chấm`, appNotes: (s) => `Kho còn thiếu câu, lần này: ${s}.`, appNotesToast: (s) => "Kho còn thiếu câu: " + s,
      // đề "Ôn chủ đề" (Phiên UX14, X48): nhãn và dòng giới thiệu ở màn mở đề; chủ đề chưa có câu trong đề có sẵn (t đã esc)
      appTopic: "Ôn chủ đề", appTopicIntro: (n, all, gs) => { const g = gs.join(", ").replace(/, (\d+)$/, " và $1"); return n < all ? `${n} câu của chủ đề này, rút từ ${all} câu trong các đề lớp ${g}, câu bạn chưa làm hoặc hay sai đứng trước` : `Cả ${n} câu của chủ đề này trong các đề lớp ${g}`; }, // gs: các khối góp câu (Phiên K8)
      appTopicEmpty: "Chưa có câu để ôn", appTopicNone: (t, g) => `Chủ đề “${t}” chưa có câu nào trong các đề có sẵn của lớp ${g}.`,
      appSaved: "Đã lưu kết quả", appSavedSelf: "Đã lưu điểm tự chấm",
      // bản đám mây (UX6, X10): dòng #qzSaved ở màn kết quả và thông báo lưu điểm ghi bài đã tới bố mẹ chưa; bài ôn trong khung: "18/20 câu đúng. Đã lưu và gửi…"
      appSent: "Đã lưu và gửi cho bố mẹ.", appPending: "Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng.", appModScore: (r, t) => `${r}/${t} câu đúng.`,
      // màn mở đề (UX5, X9): thẻ "Lần trước" (số câu đúng; lúc làm · cách làm · thời gian), hai thẻ chọn cách làm có một dòng giải thích.
      // appWhen: lúc làm (diff: số ngày trước hôm nay, hm: giờ:phút, d/m: ngày, tháng), cũng là chữ "Hôm nay 12:43" của ago() trong js/app.js
      appPrev: (r, t) => `Lần trước: ${r}/${t} câu đúng`, appPrevPts: (r, t) => `Lần trước: ${r}/${t} điểm`, appPrevAuto: (r, t) => `Lần trước: ${r}/${t} điểm phần app chấm`, appPrevMode: { exam: "làm như thi", practice: "ôn luyện", part: "dừng giữa chừng" },
      // dòng tóm tắt của màn mở đề (Phiên UX17, X54): "28 câu · 50 phút · chấm thang 10 điểm như đề thật." hay "25 câu · 40 phút · có lời giải
      // từng câu."; đề mà mọi câu là tự luận: "12 câu tự luận tự chấm · …" (appEssayAll, Phiên UX31, X111); lời dặn dài của đề thu gọn trong
      // #qNote (appNoteHead, appNoteSub là dòng summary; đề định kì, đề tự soạn: appNoteTerm, vì lời dặn chỉ ghi phạm vi; X112)
      appMin: (m) => `${m} phút`, appSol: "có lời giải từng câu", appScoredLine: (m) => `chấm thang ${m} điểm như đề thật`,
      appNoteHead: "Lời dặn của đề", appNoteSub: "Cấu trúc, phạm vi, cách chấm", appNoteTerm: "Phạm vi và điều cần biết",
      appWhen: (diff, hm, d, m) => (diff <= 0 ? "Hôm nay " + hm : diff === 1 ? "Hôm qua " + hm : `${d}/${m} ${hm}`),
      appDur: (s) => (s < 60 ? `${s} giây` : `${Math.round(s / 60)} phút`),
      appChoose: "Chọn cách làm", appPractice: "Ôn luyện", appPracticeNote: "Xem đáp án và lời giải ngay sau mỗi câu. Không tính giờ.",
      appExam: (m) => `Làm như thi · ${m} phút`, appExamNote: "Tính giờ như ở trường, chấm điểm khi nộp bài.",
      // lượt dở (Phiên UX16, X52): thẻ #qResume của màn mở đề (m: số phút còn lại khi làm như thi; n: số câu còn lại), hộp hỏi #qRestart
      appResume: (m, n) => (m ? `Làm tiếp · còn ${m} phút` : `Làm tiếp · còn ${n} câu`), appResumeNote: (k, n) => `Đã làm ${k}/${n} câu. Câu trả lời lưu trên máy này.`,
      // lượt dở ở trang cả đề (all: true; đề làm ra giấy, Phiên UX18b, X77): không đếm câu (con làm trên giấy); m: số phút còn lại, 0 khi không có giờ.
      // Dòng của thẻ #qResume và dòng lí do của thẻ #todayResume ở Hôm nay (js/app.js, cột vi); askPaper: hộp #qRestart của lượt đó
      appResumePaper: (m) => (m ? `Bạn đang làm đề ra giấy, còn ${m} phút.` : "Bạn đang làm đề ra giấy."),
      appRestart: { ask: (k, n) => `Bắt đầu lại từ câu 1? Lượt đang làm dở (${k}/${n} câu) sẽ bị bỏ.`, askPaper: "Bắt đầu lại từ đầu? Lượt đang làm đề ra giấy sẽ bị bỏ.", askMark: "Bắt đầu lại từ đầu? Phần tự chấm chưa lưu sẽ bị bỏ.", yes: "Bắt đầu lại", no: "Thôi" },
      // lượt đã nộp, đang tự chấm (mark; Phiên 9af, L60): thẻ #qResume và thẻ #todayResume ở Hôm nay (cột vi); k: số bài đã chấm đủ mọi ý, n: số bài
      appMark: "Chấm tiếp", appMarkNote: (k, n) => (k < n ? `Bạn đã nộp bài, còn ${n - k}/${n} bài chưa chấm.` : `Bạn đã chấm xong ${k}/${n} bài, chưa lưu điểm tự chấm.`),
      appLeaveNone: { ask: "Thoát đề?", note: "Bạn chưa làm câu nào nên không lưu điểm.", yes: "Thoát", no: "Làm tiếp" },
      appLeaveExam: { ask: "Nộp bài và rời trang?", note: "Câu chưa làm tính là sai.", yes: "Nộp bài", no: "Làm tiếp" },
      // hộp rời trang khi làm như thi mà câu còn trống chỉ là câu tự luận (Phiên UX18b, X78; đếm như hộp nộp bài, essayLeft): thay note của appLeaveExam
      appLeaveEssay: (n) => `Bạn chấm ${n} câu tự luận ngay sau khi nộp.`,
      appLeavePractice: { ask: "Dừng ôn và rời trang?", note: "Kết quả các câu đã làm được lưu lại.", yes: "Dừng ôn", no: "Ôn tiếp" },
      appLeaveRetry: { ask: "Dừng ôn lại và rời trang?", note: "Lượt ôn lại câu sai không lưu điểm.", yes: "Dừng", no: "Ôn tiếp" },
      appLoading: "Đang tải đề…", appOpening: "Đang mở bộ ôn…", appLoadFail: "Chưa tải được đề này. Bạn kiểm tra mạng rồi bấm Thử lại nhé.",
      appLoadTip: "Đề đã mở một lần khi có mạng thì lần sau mở được cả khi mất mạng.", appRetry: "Thử lại",
      appScoreSaved: ["Điểm được lưu", "Điểm mỗi lần làm xong được lưu vào hồ sơ của bạn."],
      appLeavePlay: { ask: "Rời bộ ôn?", note: "Bài đang làm dở sẽ không được lưu.", yes: "Rời bài", no: "Ở lại" },
      appSavedModule: (r, t) => `Đã lưu kết quả: ${r}/${t} câu đúng`
    },
    en: {
      lang: "en", lv: { 1: "Know", 2: "Understand", 3: "Apply" }, tfYes: "True", tfNo: "False", blank: "(no answer)", topicGeneral: "General",
      tol: (x) => ` (±${x} allowed)`,
      drawLv: (t, n, lv, from) => `${t}: ${n} missing at level ${lv}, filled with ${from}`, lvOf: (lv) => "level " + lv, noLv: "questions without a level",
      drawOther: (t, n) => `${t}: ${n} missing, taken from other topics`, drawShort: (t, n) => `${t}: not enough questions in the bank, ${n} missing`,
      drawPsg: (t, d) => `${t}: whole passages were kept, so ${d}`, lvDiff: (lv, n, want) => `${n} at level ${lv} instead of ${want}`,
      psgTitle: "Read and answer", psgFor: (n) => (n === 1 ? "For 1 question" : `For ${n} questions`), psgHide: "Hide", psgShow: "Show",
      fillAria: "Your answer", negHint: "For a negative number, type the minus sign first, for example -12.", numSign: "Add or remove the minus sign", numSlash: "Add a fraction bar", numAria: "Your answer",
      numHint: "Write a fraction as a/b, for example 3/4. Use a decimal point, for example 2.5.", tf4Label: "True or false? Choose for each sentence", tf4Group: (c) => `Sentence ${c}`,
      ptLabel: (p, n) => `${p}\u00a0${n === 1 ? "point" : "points"}`,
      matchLabel: "Match", orderLabel: "Put in order", orderYours: "Your order", essayLabel: "Writing · self-check", essayAria: "Your writing",
      essayPh: "Write here, or on paper.", essayNote: "Writing is not counted in your average score.",
      essayExam: "After you finish, read the guide and mark your own work.", essayPractice: "Tap See the guide to mark your own work.",
      needTf4: "Choose True or False for all 4 sentences", needMatch: "Match all the items in the left column", needOrder: "Put all the items in order", needAnswer: "Answer the question first", needTail: ", or tap Skip.",
      rubricHead: (m, n) => `Marking guide · ${m} ${n === 1 ? "point" : "points"}`, rubricPts: (p, n) => `(${p}\u00a0${n === 1 ? "point" : "points"})`, lvNone: "Not yet", lvPart: "Partly", lvFull: "Fully",
      selfSum: (g, m, n) => `My score: <b>${g}/${m} ${n === 1 ? "point" : "points"}</b>`, selfPick: "Choose a level for each part to get your score.",
      rpLink: "Report a problem", rpDone: "Reported", rpHead: "What's wrong with this question?", rpReason: "Reason",
      reasons: { wrong: "Wrong answer", unclear: "Confusing question", typo: "Spelling mistake", other: "Other" },
      rpNote: "Note", rpNoteOpt: "(optional, up to 200 characters)", rpNotePh: "Write more if you like", rpSend: "Send", rpCancel: "Cancel",
      rpNeed: "Please choose a reason.", rpThanks: "Thanks! OnUp will check this question and tell your parents when it is fixed.",
      rpThanksLocal: "Thanks! Ask your parents or teacher to send this question to OnUp.", rpFail: "Couldn't send. Please try again.",
      timeLeft: (t) => `${t} left`, timeAria: "Time left", progress: (i, n) => `${i} of ${n}`,
      exit: "← Exit", submit: "Finish test", skip: "Skip", answer: "Answer", seeGuide: "See the guide", check: "Check", next: "Next question", seeResults: "See results",
      guide: "Guide:", noGuide: "No guide yet.", right: "Correct!", wrong: "Not quite.", ansLabel: "Answer:", ordRight: "Correct order:",
      tf4All: "All 4 correct!", tf4Part: (k, p, m = "1") => `${k}/4 correct · ${p}/${m} ${m === "1" ? "point" : "points"}`,
      mtNone: "Not matched yet", mtItem: (i) => "Item " + i, mtCols: ["Left column", "Right column"], mtDone: "All matched. Tap an item in the left column to change it.", mtPick: (i) => `Choose a match for item ${i}`,
      mtWrong: (g) => `You matched: ${g} · Correct: `, mtAll: "All matched!", mtPart: (k, n, p, m = "1") => `${k}/${n} matched · ${p}/${m} ${m === "1" ? "point" : "points"}`,
      ordRemove: (i, s) => `Remove item ${i}: ${s}`, ordTap: (i) => `Tap item ${i}`, ordDone: "All placed. Tap an item above to remove it.",
      exNone: ["Exit the test? You haven't answered any questions, so no score is saved.", "Exit"], exExam: ["Finish test now?", "Finish test"],
      exPractice: [(k, n) => `End practice and see your results? You've answered ${k}/${n} questions.`, "End practice"], exRetry: ["Stop reviewing your mistakes? This round is not scored.", "Stop"], keepGoing: "Keep going",
      later: "Save and finish later →",
      gridAria: "Question board", cellAria: (n, st, cur) => `Question ${n}, ${st}${cur ? ", current" : ""}`,
      stAria: { blank: "not done", skip: "skipped", ans: "answered", done: "done", ok: "correct", bad: "not correct" },
      stKey: { blank: "Not done", skip: "Skipped", ans: "Answered", done: "Done", ok: "Correct", bad: "Not correct", cur: "Current" },
      recapHead: "Review your answers", recapLeft: (n) => `You have ${n} ${n === 1 ? "question" : "questions"} left.`, recapAll: (n) => `You have answered all ${n} questions. Review or finish the test.`,
      doLeft: (n) => `Do the ${n} left`, leftWarn: (n) => (n === 1 ? "1 question is not done and will count as wrong." : `${n} questions are not done and will count as wrong.`), leftTag: (i, n) => `Left to do: ${i} of ${n}`,
      editNote: "You have answered this question. To change it, choose again and tap Answer.", backRecap: "Back to review",
      keyHint: (n) => `Press 1–${n} to choose, Enter to go on`,
      allBtn: "See the whole test", allIntro: (n, p, v, paper) => `${n} ${n === 1 ? "part" : "parts"}, ${p} ${v === 1 ? "point" : "points"}.${paper ? " Work on paper, then mark each part after you finish." : ""}`,
      allDone: "Finish and mark", allBack: "Back to the question", allCont: "(continued)",
      essayLeft: (n) => `${n} writing ${n === 1 ? "question" : "questions"}: you mark ${n === 1 ? "it" : "them"} right after you finish, using the guide for each point.`,
      modeExam: "Test mode", modePractice: "Practice", noneDone: "You haven't answered any questions, so no score is saved.", again: "Try again", newTest: "New test", home: "Go to home",
      praise: (d, nm) => (d >= 9 ? `Excellent${nm}!` : d >= 8 ? `Great job${nm}!` : d >= 6.5 ? `Good work${nm}! Keep it up.` : d >= 5 ? `Nice try${nm}! A bit more practice and you'll get there.` : `Don't worry${nm}. Read the guides and try again.`),
      cmpMore: (n, p) => `${n} more than last time (${p})`, cmpLess: (n, p) => `${n} fewer than last time (${p})`, cmpSame: (p) => `Same as last time (${p})`, cmpPrev: (p) => `Last time: ${p}`,
      retry: (n) => `Review ${n} ${n === 1 ? "mistake" : "mistakes"}`, againAll: "Try the whole test again", retryHead: "Reviewing mistakes", retryNote: "Reviewing your mistakes is not scored.",
      nextTopic: (t) => `Next: ${t}`, moreTopic: (n) => `${n} more ${n === 1 ? "question" : "questions"} on this topic`,
      qN: (n) => `Question ${n}`, rvTap: "tap to see the answer and guide",
      rvSee: "tap to see", rvOrd: "Not in the right order", rvMark: { ok: "You got it right", bad: "You got it wrong" }, rvPicked: (v) => `you chose ${v}`, rvMatched: (s) => `you matched: ${s}`,
      sheet: "Answers", sheetAria: "Answers for this round", sheetTap: "Tap a number to review that question.", peekClose: "Close",
      sheetSt: { ok: "correct", bad: "not correct", done: "self-marked", blank: "not done" }, sheetKey: { ok: "Correct", bad: "Not correct", done: "Self-marked", blank: "Not done" },
      topicsAll: (m) => `All ${m} topics correct!`, topicsOk: (k, m) => `${k}/${m} topics fully correct. Needs more practice:`, topicsShow: (m) => `Show all ${m} topics`,
      topicGo: (t, n) => `Practise ${n} ${n === 1 ? "question" : "questions"}: ${t}`,
      essayHead: (n) => `Writing · self-check (${n} ${n === 1 ? "question" : "questions"})`, essayExamNote: "Not counted in your average score. Read the guide, choose a level for each part, then tap Save.",
      saveSelf: "Save my score", notMarked: "not marked", selfSaved: (g, m, n) => `Self-check score saved: ${g}/${m} ${n === 1 ? "point" : "points"}.`, selfNoAvg: "Not counted in your average score.",
      selfNeed: "Choose a level for each part of at least one question, then tap Save.",
      markHead: (b, i, n) => `Mark your work: ${b} · ${i} of ${n}`, markHint: "Put your paper next to the screen. Choose the level that matches your work for each point.",
      markNext: (b) => `${b}\u00a0→`, markPrev: (b) => `←\u00a0${b}`, markDone: (k, n) => (k === n && n > 1 ? `Marked all ${n} parts` : `Marked ${k} of ${n} ${n === 1 ? "part" : "parts"}`),
      markLater: (d) => `You can mark it later: this test is kept for ${d}\u00a0days on this device.`, againAsk: "Try the whole test again? Marking you haven't saved will be dropped.",
      scoreLine: (r, t) => `${r}/${t} correct`, time: "Time: ", partNote: "True/false and matching questions are scored by part.",
      onlyEssay: "This round had only writing questions.", byTopic: "By topic", byLv: "By level", review: (n) => `Review mistakes (${n})`,
      yourAns: "Your answer: ", ansIn: " · Answer: ", emptyBank: "This bank has no questions yet.",
      scoredHow: "Scored by points for each question and part, like the real exam.", byPart: "By part", partNone: "Questions with no part",
      partSelf: "includes your self-checked writing", partWait: "writing not self-checked yet",
      totalTmp: (s, m) => `Provisional total, including your self-checked writing: ${s}/${m} points.`, totalWait: (s, m) => `Provisional total: ${s}/${m} points. Your writing is not self-checked yet.`,
      cmpMorePts: (d, p) => `${d} ${d === "1" ? "point" : "points"} higher than last time (${p})`, cmpLessPts: (d, p) => `${d} ${d === "1" ? "point" : "points"} lower than last time (${p})`,
      scoredAuto: "Points on the auto-marked part, scored like the real exam.",
      cmpMoreAuto: (d, p) => `${d} ${d === "1" ? "point" : "points"} higher on the auto-marked part than last time (${p})`, cmpLessAuto: (d, p) => `${d} ${d === "1" ? "point" : "points"} lower on the auto-marked part than last time (${p})`,
      appHome: "Home", appGrade: (g) => `Grade ${g}`, english: "English", appRandom: "Mixed test",
      appPoolIntro: (n, all) => `A new test every time: ${n} questions from the ${all} in the tests, ones you haven't seen first`,
      appCount: (n) => `${n} questions`, appEssayN: (n) => ` (${n} self-check writing ${n === 1 ? "question" : "questions"})`, appEssayAll: (n) => `${n} self-check writing ${n === 1 ? "question" : "questions"}`, appNotes: (s) => `Not enough questions in the bank this time: ${s}.`, appNotesToast: (s) => "Not enough questions in the bank: " + s,
      appTopic: "Topic practice", appTopicIntro: (n, all, gs) => { const g = gs.join(", ").replace(/, (\d+)$/, " and $1"); return n < all ? `${n} questions on this topic from ${all} in the Grade ${g} tests, more of the ones you haven't done or often get wrong` : n === 1 ? `The only question on this topic in the Grade ${g} tests` : `All ${n} questions on this topic in the Grade ${g} tests`; },
      appTopicEmpty: "No questions to practise yet", appTopicNone: (t, g) => `There are no questions on “${t}” in the Grade ${g} tests yet.`,
      appSaved: "Result saved", appSavedSelf: "Self-check score saved",
      appSent: "Saved and sent to your parents.", appPending: "Saved on this device. It will be sent to your parents when you're online.", appModScore: (r, t) => `${r}/${t} correct.`,
      appPrev: (r, t) => `Last time: ${r}/${t} correct`, appPrevPts: (r, t) => `Last time: ${r}/${t} points`, appPrevAuto: (r, t) => `Last time: ${r}/${t} points on the auto-marked part`, appPrevMode: { exam: "test mode", practice: "practice", part: "stopped early" },
      appMin: (m) => `${m} ${+m === 1 ? "minute" : "minutes"}`, appSol: "worked solutions for every question", appScoredLine: (m) => `marked out of ${m} like the real exam`,
      appNoteHead: "Test notes", appNoteSub: "Structure, scope, marking", appNoteTerm: "Scope and what to know",
      appWhen: (diff, hm, d, m) => (diff <= 0 ? "Today " + hm : diff === 1 ? "Yesterday " + hm : `${d} ${MONTHS[m - 1]} ${hm}`),
      appDur: (s) => (s < 60 ? `${s} ${s === 1 ? "second" : "seconds"}` : `${Math.round(s / 60)} ${Math.round(s / 60) === 1 ? "minute" : "minutes"}`),
      appChoose: "Choose a mode", appPractice: "Practice", appPracticeNote: "See the answer and guide right after each question. No timer.",
      appExam: (m) => `Test mode · ${m} minutes`, appExamNote: "Timed like at school, scored when you finish.",
      appResume: (m, n) => (m ? `Continue · ${m} ${+m === 1 ? "minute" : "minutes"} left` : `Continue · ${n} left`), appResumeNote: (k, n) => `${k} of ${n} done. Your answers are saved on this device.`,
      appResumePaper: (m) => (m ? `You are doing this test on paper, ${m} ${+m === 1 ? "minute" : "minutes"} left.` : "You are doing this test on paper."),
      appRestart: { ask: (k, n) => `Start again from question 1? Your unfinished attempt (${k} of ${n}) will be dropped.`, askPaper: "Start again from the beginning? The test you are doing on paper will be dropped.", askMark: "Start again from the beginning? Marking you haven't saved will be dropped.", yes: "Start again", no: "Cancel" },
      appMark: "Continue marking", appMarkNote: (k, n) => (k < n ? `You have finished the test. ${n - k} of ${n} ${n === 1 ? "part" : "parts"} left to mark.` : `You have marked ${n === 1 ? "your work" : `all ${n} parts`}. Your score is not saved yet.`),
      appLeaveNone: { ask: "Exit the test?", note: "You haven't answered any questions, so no score is saved.", yes: "Exit", no: "Keep going" },
      appLeaveExam: { ask: "Finish the test and leave?", note: "Unanswered questions count as wrong.", yes: "Finish test", no: "Keep going" },
      appLeaveEssay: (n) => `You mark ${n} writing ${n === 1 ? "question" : "questions"} right after you finish.`,
      appLeavePractice: { ask: "End practice and leave?", note: "Your answers so far will be saved.", yes: "End practice", no: "Keep practising" },
      appLeaveRetry: { ask: "Stop reviewing and leave?", note: "Reviewing your mistakes is not scored.", yes: "Stop", no: "Keep going" },
      appLoading: "Loading the test…", appOpening: "Opening the practice set…", appLoadFail: "Can't load this test. Check your internet and tap Try again.",
      appLoadTip: "Once a test has been opened online, it also opens offline.", appRetry: "Try again",
      appScoreSaved: ["Score saved", "Your score is saved to your profile each time you finish."],
      appLeavePlay: { ask: "Leave this practice set?", note: "Your unfinished work won't be saved.", yes: "Leave", no: "Stay" },
      appSavedModule: (r, t) => `Result saved: ${r}/${t} correct`
    }
  };
  const LV = TXT.vi.lv; // tên mức độ tiếng Việt (Quiz.LV, dùng ở js/app.js và tests/kiem-tra-de.js)
  /* Ngôn ngữ của một đề: "en" khi bank.lang là "en" hoặc môn là Tiếng Anh (so sau khi bỏ dấu, chữ thường: "tieng anh", "english"),
     còn lại "vi". Đề có sẵn lẫn ngân hàng phụ huynh tự nhập đều qua đây. */
  const foldS = (s) => String(s == null ? "" : s).normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase().replace(/\s+/g, " ").trim();
  const EN_SUBJECTS = ["tieng anh", "english"];
  const langOf = (bank) => (bank && (bank.lang === "en" || EN_SUBJECTS.includes(foldS(bank.subject))) ? "en" : "vi");
  /* Tên hiển thị của một đề, dựng từ tên chuẩn "<môn> <khối> · <kì> · Đề N" (CLAUDE.md). Dữ liệu (tên trong danh mục, label của kết
     quả đã lưu, mã đề) không đổi; mọi chỗ hiện tên một đề có sẵn hoặc label của kết quả đi qua đây (Phiên UX22, X65):
     - kì kiểm tra định kì (Giữa kì I, Cuối kì I, Giữa kì II, Cuối năm): "· Đề N" giữ "· Đề N", "· Đề ngẫu nhiên" → "· Đề trộn" (Phiên
       UX23a; Phiên UX22 gọi "Bài ôn N", "Ôn tổng hợp"); tiếng Anh "Test N", "Mixed test" ("Tiếng Anh 4 · Cuối kì I · Đề 1" → "English 4 ·
       End-of-term 1 · Test 1");
     - đề thi thử (Phiên K5; lớp 9: "Thi thử vào 10", lớp 12: "Thi thử tốt nghiệp") giữ "Đề N", tiếng Anh "Test N" (đó là đề thi, chấm
       như đề thật);
     - đề soạn theo đề kiểm tra chung của Sở (Phiên K6; deptOf ngay dưới) giữ tên, tiếng Anh "English 9 · End-of-year · Ha Noi 2027 format";
     - đề "Ôn chủ đề" giữ tên, tiếng Anh "English 4 · Topic practice · <chủ đề>"; tên tự đặt (ngân hàng tự nhập) giữ nguyên.
     Chữ hiện ra đi qua nb() (js/app.js, ở đây) để "Đề N", "Đề trộn", "Hà Nội 2026" không tách dòng; aria-label, dữ liệu lưu giữ khoảng
     trắng thường. */
  const TERMS = { "Giữa kì I": "Mid-term 1", "Cuối kì I": "End-of-term 1", "Giữa kì II": "Mid-term 2", "Cuối năm": "End-of-year",
    "Thi thử vào 10": "Mock Entrance Exam", "Thi thử tốt nghiệp": "Mock Graduation Exam" };
  const MOCK = ["Thi thử vào 10", "Thi thử tốt nghiệp"];
  const TITLE_RE = new RegExp(`^(.+?) (\\d{1,2}) · (${Object.keys(TERMS).join("|")}) · (?:Đề (\\d+)|Đề ngẫu nhiên)$`, "u");
  /* Đề soạn theo đề kiểm tra chung của một Sở (Phiên K6; lớp 5, 9, 12): tên "<môn> <khối> · <kì> · Theo đề <nơi> <năm>" (kì: bốn kì kiểm tra
     định kì), mã "<mã môn><khối>-<kì>-<mã nơi><năm>" ("toan9-ck1-hn2026"), luôn là đề tính điểm (pts), không có pool.
     PLACES là chỗ duy nhất khai báo nơi: code là mã nơi trong mã đề, name là chữ trong tên đề và trên nút, en là tên tiếng Anh; thứ tự ở đây
     là thứ tự nút khi cùng năm. Thêm tỉnh: thêm một mục (js/app.js, tests/ đọc danh sách này; nb() giữ liền mọi tên riêng đứng trước năm).
     deptOf(bank) → { subject, grade, term, at (vị trí trong PLACES), place, year } đọc từ tên, tên khác dạng này → null. */
  const PLACES = [{ code: "hn", name: "Hà Nội", en: "Ha Noi" }, { code: "hcm", name: "TP.HCM", en: "Ho Chi Minh City" }];
  const DEPT_RE = new RegExp(`^(.+?) (\\d{1,2}) · (${Object.keys(TERMS).filter((x) => !MOCK.includes(x)).join("|")}) · Theo đề (${PLACES.map((x) => x.name.replace(/\./g, "\\.")).join("|")}) (\\d{4})$`, "u");
  function deptOf(bank) {
    const m = DEPT_RE.exec(String((bank && bank.title) || "").normalize("NFC").replace(/\s+/g, " ").trim());
    return m && { subject: m[1], grade: +m[2], term: m[3], at: PLACES.findIndex((x) => x.name === m[4]), place: m[4], year: +m[5] };
  }
  // đề "Ôn chủ đề" (Phiên UX14, X48): "Tiếng Anh 4 · Ôn chủ đề · <chủ đề>" → "English 4 · Topic practice · <chủ đề>" (chủ đề có thể có "·")
  const TOPIC_RE = /^(.+?) (\d{1,2}) · Ôn chủ đề · (.+)$/u;
  function title(bank, lg) {
    const t = String((bank && bank.title) || ""), en = (lg || langOf(bank)) === "en";
    const s = t.normalize("NFC").replace(/\s+/g, " ").trim(), m = TITLE_RE.exec(s), tp = !m && en && TOPIC_RE.exec(s);
    const subj = (x) => (en && EN_SUBJECTS.includes(foldS(x)) ? "English" : x);
    if (tp) return `${subj(tp[1])} ${tp[2]} · Topic practice · ${tp[3]}`;
    const d = en && !m ? deptOf(bank) : null;
    if (d) return `${subj(d.subject)} ${d.grade} · ${TERMS[d.term]} · ${PLACES[d.at].en} ${d.year} format`;
    if (!m) return t;
    const mock = MOCK.includes(m[3]);
    const last = en ? (m[4] ? "Test " + m[4] : mock ? "Random test" : "Mixed test") : m[4] ? "Đề " + m[4] : mock ? "Đề ngẫu nhiên" : "Đề trộn";
    return `${subj(m[1])} ${m[2]} · ${en ? TERMS[m[3]] : m[3]} · ${last}`;
  }
  const TF4_PTS = [0, 0.1, 0.25, 0.5, 1]; // đúng 0/1/2/3/4 ý, như đề thi tốt nghiệp THPT
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // khoảng trắng ngay trước " · " thành khoảng trắng không ngắt, để tên đề không xuống dòng bắt đầu bằng "·" (như nb của js/app.js, L26);
  // tên hiển thị "Đề N", "Đề trộn" (tiếng Anh "Test N", "Mixed test") không tách dòng (Phiên UX23a; title); bốn tên kì ngắn và bản tiếng
  // Anh (TERMS: "Cuối kì I", "End-of-term 1"…) giữ liền, gạch nối thành U+2011 (Phiên UX24, X74; bản giống hệt nb của js/app.js);
  // "Unit N" của chủ đề Tiếng Anh giữ liền như "Đề N" (Phiên UX26, X87); "Bài N", "Lớp N" và khoảng số "1–37" cũng giữ liền (U+2060, kí tự
  // nối không có bề rộng, sau gạch nối đứng giữa hai số; Phiên UX29); tên riêng (mọi tiếng viết hoa) đứng ngay trước năm giữ liền với năm, cả
  // cụm tối đa 16 kí tự để không tràn tiêu đề ở 360px: nơi ra đề chung "Hà Nội 2026", "TP.HCM 2026" (Phiên K6; "Ho Chi Minh City" / "2027 …"
  // thì ngắt trước năm), nên thêm tỉnh ở PLACES không phải sửa nb; "Theo đề" đứng trước nơi cũng giữ liền; mũi tên "→" liền với chữ trước nó (UX31)
  const nb = (s) => String(s).replace(/ (?=[·→])/g, "\u00a0").replace(/(?:Đề|Bài|Lớp|Test|Unit) (?=\d)|Đề trộn|Theo đề|Mixed test|Giữa kì II?|Cuối kì I|Cuối năm|Mid-term [12]|End-of-term 1|End-of-year/g, (x) => x.replace(/ /g, "\u00a0").replace(/-/g, "\u2011")).replace(/(?:\p{Lu}[\p{L}.]* )+(?=\d{4}(?!\d))/gu, (x) => (x.length > 17 ? x : x.trim().replace(/ /g, "\u00a0") + (x.length > 12 ? " " : "\u00a0"))).replace(/(\d[–-])(?=\d)/g, "$1\u2060");
  /* Chữ của câu khi hiện ra (câu hỏi, các ô, đáp án, câu trả lời, lời giải, đoạn đọc, thang tự chấm, chủ đề), dùng sau esc():
     1. số ngăn hàng nghìn bằng khoảng trắng ("1 200", "987 650"): khoảng trắng giữa các nhóm số thành khoảng trắng không ngắt, để số không
        bị tách ra hai dòng ở màn hình hẹp;
     2. số và đơn vị ngay sau nó ("6 cm", "20 °C", "= 42 (cm²)", "5 người/km²"; Phiên UX30, X102): khoảng trắng không ngắt. UNITS là các đơn vị
        đo; dạng "chữ/chữ" luôn là đơn vị. Sau đơn vị còn chữ hay số thì không phải ("5 mặt"). Không có "ngày", "tháng", "năm": "ngày 2 tháng
        9 năm 1945" không được dính "9 năm";
     3. khoảng, toạ độ trong ngoặc tròn, ngoặc vuông có dấu ";" ("(−∞; 2]", "M(1; −2; 3)"), trong ngoặc tối đa 16 kí tự: các khoảng trắng bên
        trong không ngắt; dài hơn thì để ngắt như thường, cho khỏi tràn khung;
     4. chỉ số dưới viết bằng "_": "F_ms", "U_vào1", "qV_M" hiện chữ nhỏ dưới dòng (<sub>, css/app.css): một chữ cái Latinh hay Hi Lạp (có thể
        thêm một chữ hoa hoặc "đ"), "_", một đến năm chữ, số. Giữ nguyên kiểu gen ("A_B_", "A_bb", "aaB_"; isGene), tên biến ("so_ban",
        "ma_lop"), chỗ trống "___". "U_bI" là U_b nhân I: chữ hoa cuối đứng sau chữ thường là đại lượng kế tiếp.
     5. dấu "·" (nhân, hay ngăn hai phần) liền với chữ trước nó, để dòng dưới không mở đầu bằng "·" ("A · B = A"); dấu trọng âm "ˈ", "ˌ" của phiên
        âm liền với chữ trước nó bằng U+2060 (trình duyệt coi chỗ trước dấu này là chỗ ngắt được: "ar" / "ˈrive"; Phiên UX31, X112).
     Kết quả là HTML (có <sub>): gán bằng innerHTML, không textContent; đặt trong một <span> khi ô chứa là khung flex (.opt, .grow), không thì
     <sub> thành một mục riêng, tách khỏi chữ; không dùng cho aria-label, hình. Dữ liệu, Quiz.key, Quiz.text giữ
     khoảng trắng thường và "_"; cách chấm không đổi (fillRight, numVals coi U+00A0 như khoảng trắng thường). Quiz.nbNum cho js/app.js. Hai bài
     ôn l4-giua-ki-1, l6-giua-ki-1 có bản riêng, chỉ có ý 1. Không dùng lookbehind trong biểu thức: Safari trước 16.4 không đọc được cả file. */
  const UNITS = ("km hm dam m dm cm mm μm µm nm pm Å inch px pt ha tấn tạ yến kg hg dag g mg μg µg lít L dL mL l dl ml giờ phút giây h min s ms μs µs ns "
    + "°C °F ° độ K cal kcal Kcal J mJ μJ µJ kJ MJ Wh kWh MWh eV keV MeV W mW kW MW GW HP V mV kV A mA μA µA C mC μC µC nC Ω kΩ MΩ Ωm F mF μF µF nF pF "
    + "H mH μH µH T mT μT µT Wb mWb N mN kN Nm Pa hPa kPa MPa atm bar mmHg Hz kHz MHz GHz rad dB lm lx cd mol mmol μmol µmol nmol kmol M amu u AU Bq kBq MBq Ci "
    + "bit byte B KB kB MB GB TB đồng đ nghìn triệu tỉ tỷ USD % ‰ mét ki-lô-mét ki-lô-gam héc-ta "
    + "metre metres kilometre kilometres centimetres kilograms grams litres second seconds minute minutes hour hours dong thousand million billion").split(" ");
  const UNIT_RE = new RegExp("([\\d⁰¹²³⁴-⁹½¼¾]) (?=\\(?(?:" + UNITS.join("|") + "|\\p{L}+/\\p{L}+)(?:⁻?[¹²³⁴-⁹])*(?![\\p{L}\\p{N}]))", "gu");
  const SUB_RE = /(^|[^\p{L}\p{N}_])(\d*[A-Za-zΑ-Ωα-ω][A-Zđ]?)_([\p{L}\p{N}]{1,5})(?![\p{L}\p{N}_])/gu;
  // sau "_" là các cặp chữ giống nhau ("bb", "Bb", "bbdd"): kiểu gen; trừ nguồn điện "V_CC", "U_DD"
  const isGene = (a, b) => /^(?:(\p{L})\1)+$/iu.test(b) && !(/[UV]$/.test(a) && b === b.toUpperCase());
  const subTxt = (m, pre, a, b) => { const x = /^(\p{Ll}+)(\p{Lu})$/u.exec(b) || [b, b, ""]; return isGene(a, b) ? m : `${pre}${a}<sub>${x[1]}</sub>${x[2]}`; };
  // cả cụm trong ngoặc, kể hai dấu ngoặc, tối đa 18 kí tự ("&lt;" của esc() là một kí tự, dấu ";" của nó không phải dấu ngăn)
  const pairTxt = (g) => { const t = g.replace(/&\w+;/g, "&"); return t.includes(";") && t.length <= 18 ? g.replace(/ /g, "\u00a0") : g; };
  const nbNum = (s) => String(s).replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(UNIT_RE, "$1\u00a0").replace(/[([][^()[\]]*;[^()[\]]*[)\]]/g, pairTxt).replace(SUB_RE, subTxt).replace(/ (?=·)/g, "\u00a0").replace(/(\S)(?=[ˈˌ])/g, "$1\u2060");
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const range = (n) => [...Array(n).keys()];
  // xáo đến khi khác thứ tự gốc (để câu nối cột, sắp xếp không có sẵn đáp án)
  const mix = (n) => { let a = range(n); for (let k = 0; k < 20 && n > 1 && a.every((v, i) => v === i); k++) a = shuffle(a); return a; };
  const fmtTime = (s) => { s = Math.max(0, Math.round(s)); return String((s / 60) | 0).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
  const r2 = (x) => Math.round(x * 100) / 100;
  // số kiểu Việt Nam: 12,5; từ 10 000 thì ngăn hàng nghìn bằng khoảng trắng; số âm có dấu trừ "−" (U+2212) như trong đề bài (L80, Phiên UX31;
  // con gõ "-", "−" hay "–" đều chấm được: numVals). lang "en" (đề Tiếng Anh, TA2): 12.5 và 10,000
  const fmtN = (x, lang) => { const [i, d] = String(Math.abs(r2(x))).split("."), en = lang === "en"; return (x < 0 ? "−" : "") + (i.length > 4 ? i.replace(/\B(?=(\d{3})+$)/g, en ? "," : " ") : i) + (d ? (en ? "." : ",") + d : ""); };
  const normT = (s) => String(s).normalize("NFC").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").replace(/[.!?;:,]+$/, "").trim().toLowerCase();
  const isNum = (s) => /^[-−–]?\s*\d[\d\s.,]*$/.test(String(s).trim());
  const isNeg = (s) => /^\(?\s*[-−–]\s*\d/.test(String(s).trim()); // số âm: "-7", "(−7)" (L30)
  const numKey = (s) => String(s).trim().replace(/[−–]/g, "-").replace(/[\s.]/g, "").replace(",", ".");

  /* ---------------- hình SVG ----------------
     Chỉ giữ thẻ, thuộc tính vẽ trong danh sách dưới đây; dựng lại chuỗi từ đầu nên không lọt mã chạy (script, on…),
     link ngoài (href, url()), style. Màu (fill, stroke) chỉ nhận tên token của css/app.css, đổi thành var(--…) để đọc được
     ở chế độ tối. Mặc định (css/app.css, .qfig): nét màu chữ, không tô, chữ màu chữ. Chạy được cả trong node (tests/kiem-tra-de.js). */
  const SVG_TAGS = ["svg", "g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "text", "tspan", "title"];
  const SVG_ATTRS = ["x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "width", "height", "d", "points", "dx", "dy", "transform",
    "stroke-width", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "opacity", "fill-opacity", "stroke-opacity", "fill-rule",
    "font-size", "font-weight", "font-style", "text-anchor", "dominant-baseline"];
  const SVG_COLORS = ["ink", "muted", "line", "surface", "bg", "acc", "acc-soft", "sun", "sun-soft", "ok", "ok-soft", "bad", "bad-soft", "ioe", "ioe-soft", "moc", "moc-soft"];
  const ENT = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'", nbsp: " " };
  const decode = (s, bad) => String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") { const c = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1); return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : ""; }
    if (ENT[e.toLowerCase()]) return ENT[e.toLowerCase()];
    bad.push("kí tự " + m + " lạ"); return "";
  });
  function svg(src) {
    const problems = [], out = [], stack = [];
    let root = 0, count = 0, broken = false, hasBox = false;
    const s = String(src || "").trim();
    if (!s) return { svg: "", problems: ["hình trống"] };
    if (s.length > 30000) return { svg: "", problems: ["hình dài quá 30 000 kí tự"] };
    const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/\s*([^\s>]+)\s*>|<([a-zA-Z][\w:.-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|([^<]+)|</g;
    const attrRe = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let m;
    while ((m = re.exec(s))) {
      const [all, close, name, attrs, selfClose, text] = m;
      const skipping = stack.some((e) => !e.kept);
      if (text != null) {
        if (!text.trim()) continue;
        const top = stack[stack.length - 1];
        if (!top) { problems.push("có chữ nằm ngoài thẻ svg"); broken = true; }
        else if (!["text", "tspan", "title"].includes(top.name)) { if (!skipping) problems.push(`chữ “${text.trim().slice(0, 20)}” nằm ngoài thẻ text`); }
        else if (!skipping) out.push(esc(decode(text, problems)));
        continue;
      }
      if (close) {
        const top = stack.pop();
        if (!top || top.name !== close) { problems.push(`thẻ đóng </${close}> không khớp`); broken = true; break; }
        if (top.kept) out.push(`</${close}>`);
        continue;
      }
      if (!name) {
        if (all === "<") { problems.push("có dấu < lẻ"); broken = true; break; }
        if (/^<!\[CDATA\[|^<![^-]/.test(all)) problems.push("bỏ " + all.slice(0, 12) + "…");
        continue; // chú thích, <?xml…?>
      }
      const entry = { name, kept: false };
      if (skipping) { if (!selfClose) stack.push(entry); continue; }
      if (!SVG_TAGS.includes(name)) problems.push(`bỏ thẻ <${name}>`);
      else if (!stack.length && (name !== "svg" || root)) { problems.push("hình phải nằm trong đúng một thẻ <svg>"); broken = true; break; }
      else if (stack.length && name === "svg") problems.push("bỏ thẻ <svg> lồng bên trong");
      else if (++count > 800) { problems.push("hình có quá 800 phần tử"); broken = true; break; }
      else {
        entry.kept = true;
        if (name === "svg") root++;
        const kept = [], style = [];
        let a;
        attrRe.lastIndex = 0;
        while ((a = attrRe.exec(attrs || ""))) {
          const an = a[1], v = decode(a[2] != null ? a[2] : a[3] != null ? a[3] : a[4] != null ? a[4] : "", problems).trim();
          if (/^xmlns(:|$)/.test(an)) continue;
          if (an === "fill" || an === "stroke") {
            if (SVG_COLORS.includes(v)) style.push(`${an}:var(--${v})`);
            else if (v === "none" || v === "currentColor") style.push(`${an}:${v}`);
            else problems.push(`màu ${an}="${v.slice(0, 20)}": dùng tên màu của app (${SVG_COLORS.slice(0, 6).join(", ")}…), none hoặc currentColor`);
            continue;
          }
          if (name === "svg" && an === "viewBox") {
            if (/^\s*-?[\d.]+([\s,]+-?[\d.]+){3}\s*$/.test(v)) { kept.push(` viewBox="${esc(v)}"`); hasBox = true; } else problems.push(`viewBox="${v.slice(0, 30)}" chưa đúng`);
            continue;
          }
          if (name === "svg" && (an === "width" || an === "height")) { if (an === "width" && /^\d+(\.\d+)?(px)?$/.test(v)) style.push(`max-width:${parseFloat(v)}px`); continue; }
          if (!SVG_ATTRS.includes(an)) { problems.push(`bỏ thuộc tính ${an}`); continue; }
          if (v.length > 20000 || !/^[-+.,\d\s%a-zA-Z()]*$/.test(v) || /url|script|expression/i.test(v)) { problems.push(`bỏ ${an}="${v.slice(0, 20)}"`); continue; }
          kept.push(` ${an}="${esc(v)}"`);
        }
        if (name === "svg") kept.push(' role="img" focusable="false"');
        out.push(`<${name}${kept.join("")}${style.length ? ` style="${esc(style.join(";"))}"` : ""}>`);
        if (selfClose) out.push(`</${name}>`);
      }
      if (!selfClose) stack.push(entry);
    }
    if (!broken && stack.length) { problems.push(`thiếu thẻ đóng </${stack[stack.length - 1].name}>`); broken = true; }
    if (!broken && !root) { problems.push("không có thẻ <svg>"); broken = true; }
    if (!broken && !hasBox) { problems.push("thẻ <svg> cần viewBox, ví dụ viewBox=\"0 0 320 200\""); broken = true; }
    return { svg: broken ? "" : out.join(""), problems: [...new Set(problems)] };
  }
  const fig = (src) => { const c = src ? svg(src).svg : ""; return c ? `<div class="qfig">${c}</div>` : ""; };

  /* ---------------- mã câu, rút đề ngẫu nhiên ----------------
     key(q): băm dạng câu, câu hỏi và các ô (bỏ dấu câu, khoảng trắng, chữ hoa) thành chuỗi ngắn; sửa lời giải hay chủ đề
     không đổi mã, sửa câu hỏi thì thành câu mới. */
  const flat = (x) => String(x == null ? "" : x).normalize("NFC").replace(/[\p{P}\s]+/gu, "").toLowerCase();
  const topicOf = (t) => String(t == null ? "" : t).normalize("NFC").replace(/\s+/g, " ").trim(); // chủ đề so sau khi gộp khoảng trắng
  function key(q) {
    const text = [q.type, q.q].concat(q.o || [], q.l || [], q.r || []).map(flat).join("|");
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36) + text.length.toString(36);
  }
  /* draw(bank, hist, lg): rút đề từ kho câu của đề ngẫu nhiên (bank.questions, mỗi câu có topic, lv?, src?, p?) theo ma trận
     bank.pool.matrix: { "<chủ đề>": số câu } hoặc { "<chủ đề>": [Biết, Hiểu, Vận dụng] } (xem đầu data/banks/index.js).
     hist(q) → {done, wrong}: số lần học sinh đã làm, làm sai câu đó (app tính từ kết quả); không có thì coi như chưa làm.
     Điểm ưu tiên của một câu là done − 2·wrong, thấp trước (câu hay sai, rồi câu chưa làm, rồi câu đã làm đúng), bằng nhau thì
     ngẫu nhiên. Đi theo từng chủ đề của ma trận:
     - Câu dùng chung đoạn đọc (q.p có trong bank.passages, Phiên K4) rút theo đoạn: k câu của chủ đề lấy từ không quá ⌈k/3⌉ đoạn.
       Mỗi đoạn tính điểm trung bình của các câu còn lại (đoạn có câu hay sai, chưa làm đứng trước), bằng điểm thì đoạn đã rút cho
       chủ đề khác trong lần này đứng trước (câu Viết về bài thơ đi cùng bài thơ), rồi đoạn nhiều câu trước, rồi ngẫu nhiên. Mỗi
       lượt lấy cả đoạn: trong nhóm đoạn bằng điểm chọn đoạn lớn nhất còn vừa số câu cần; không đoạn nào vừa thì lấy phần vừa đủ của
       đoạn hợp mức ma trận nhất, chọn câu theo mức còn thiếu. Câu lẻ (không đoạn) của chủ đề chỉ được rút khi ưu tiên hơn mọi đoạn
       còn lại (câu lẻ chưa làm, đoạn đã làm) hoặc khi đã đủ số đoạn: phần còn lại rút theo ô như bên dưới; chủ đề ghi số câu, không
       theo mức (đề "Ôn chủ đề", Phiên UX14) thì câu lẻ đó được lấy rồi xét tiếp các đoạn, nên đoạn vẫn rút cả đoạn. Số câu từng mức theo
       đoạn có thể lệch ma trận: lệch quá 1 câu ở một mức thì ghi notes (L.drawPsg). Câu cùng đoạn đứng liền nhau trong questions,
       theo thứ tự trong kho (Quiz.run giữ nhóm đó, chủ đề sau đứng sau).
     - Câu không có đoạn đọc (và đề không có passages) rút theo từng ô (chủ đề, mức) như Phiên K3: ô lấy câu đúng chủ đề (đúng mức
       nếu ô ghi theo mức) theo điểm ưu tiên; ở chủ đề có đoạn đọc, câu còn lại của các đoạn chỉ được lấy khi câu lẻ không đủ (câu
       hay sai của một đoạn được rút cùng đoạn, không tách lẻ). Ô thiếu câu thì lấy bù cùng chủ đề: câu chưa ghi mức trước, rồi mức
       gần nhất, rồi từ chủ đề khác; mỗi chỗ bù ghi một dòng vào notes (chưa esc; theo ngôn ngữ lg, mặc định Quiz.lang(bank)). Kho
       đủ câu thì trả về đúng tổng của ma trận. */
  function draw(bank, hist, lg) {
    const m = (bank.pool && bank.pool.matrix) || {}, notes = [], L = TXT[lg] || TXT[langOf(bank)];
    const weight = (q) => { const h = hist ? hist(q) : null; return h ? (+h.done || 0) - 2 * (+h.wrong || 0) : 0; };
    const psg = bank.passages && typeof bank.passages === "object" && !Array.isArray(bank.passages) ? bank.passages : {};
    const pOf = (q) => (q && q.p != null && Object.prototype.hasOwnProperty.call(psg, q.p) ? String(q.p) : "");
    // xáo rồi sắp theo điểm ưu tiên (sort giữ thứ tự câu bằng điểm): câu bằng điểm đứng ngẫu nhiên. i: vị trí trong kho.
    const ranked = shuffle((bank.questions || []).map((q, i) => ({ q, i, w: weight(q), t: topicOf(q.topic), p: pOf(q) }))).sort((a, b) => a.w - b.w);
    const used = new Set(), usedP = new Set(), out = [];
    const take = (list, k) => { const got = []; for (const x of list) { if (got.length >= k) break; if (!used.has(x)) { used.add(x); got.push(x); } } return got; };
    const lvN = (x) => (LV[x.q.lv] ? x.q.lv : 0);
    const dist = (q, lv) => (LV[q.lv] ? Math.abs(q.lv - lv) : 0.5); // câu chưa ghi mức: lấy trước mức kề
    const topics = [];
    Object.keys(m).forEach((t) => {
      const v = m[t], topic = topicOf(t);
      if (Array.isArray(v)) { const need = [0, 1, 2].map((i) => Math.max(0, Math.floor(v[i]) || 0)); if (need.some((n) => n > 0)) topics.push({ topic, need, k: need.reduce((a, n) => a + n, 0) }); }
      else if (v > 0) topics.push({ topic, need: null, k: Math.floor(v) });
    });
    topics.forEach((T) => {
      const same = ranked.filter((x) => x.t === T.topic), need = T.need ? T.need.slice() : null, got = [], cap = Math.ceil(T.k / 3);
      let r = T.k, nP = 0;
      const useLv = (x) => { if (need && lvN(x)) need[lvN(x) - 1] = Math.max(0, need[lvN(x) - 1] - 1); };
      const fit = (x) => (need ? (lvN(x) ? need[lvN(x) - 1] : 0.5) : 0); // mức còn thiếu nhiều lấy trước; câu chưa ghi mức sau mức còn thiếu
      // --- theo đoạn (K4) ---
      while (r > 0 && nP < cap && same.some((x) => x.p && !used.has(x))) {
        const groups = {}, units = [];
        same.forEach((x) => { if (used.has(x)) return; if (x.p) (groups[x.p] = groups[x.p] || []).push(x); else units.push({ p: "", g: [x], size: 1, mean: x.w, inUse: 0 }); });
        Object.keys(groups).forEach((p) => { const g = groups[p]; units.push({ p, g, size: g.length, mean: g.reduce((a, x) => a + x.w, 0) / g.length, inUse: usedP.has(p) ? 1 : 0 }); });
        units.forEach((u) => (u.rnd = Math.random()));
        units.sort((a, b) => a.mean - b.mean || b.inUse - a.inUse || b.size - a.size || a.rnd - b.rnd);
        const top = units[0];
        if (!top.p && need) break; // câu lẻ ưu tiên hơn mọi đoạn còn lại: phần còn lại rút theo ô
        // ma trận ghi số câu, không theo mức (đề "Ôn chủ đề", UX14): lấy câu lẻ đó rồi xét tiếp, để các đoạn vẫn rút cả đoạn
        if (!top.p) { used.add(top.g[0]); got.push(top.g[0]); r--; continue; }
        const group = units.filter((u) => u.p && u.mean === top.mean && u.inUse === top.inUse);
        const fitOf = (u) => (need ? [1, 2, 3].reduce((a, lv) => a + Math.min(need[lv - 1], u.g.filter((x) => x.q.lv === lv).length), 0) : 0);
        const pick = group.find((u) => u.size <= r) || group.slice().sort((a, b) => fitOf(b) - fitOf(a) || a.rnd - b.rnd)[0];
        let sel = pick.g.slice();
        if (sel.length > r) { // lấy một phần: câu theo mức còn thiếu, rồi điểm ưu tiên, rồi ngẫu nhiên
          const rest = sel, want = r; sel = [];
          while (sel.length < want) { rest.sort((a, b) => fit(b) - fit(a) || a.w - b.w); const x = rest.shift(); sel.push(x); useLv(x); }
        } else sel.forEach(useLv);
        sel.sort((a, b) => a.i - b.i).forEach((x) => { used.add(x); got.push(x); });
        r -= sel.length; nP++; usedP.add(pick.p);
      }
      // --- phần còn lại theo ô (K3) ---
      let cells = [];
      if (need) {
        // ô còn lại theo mức còn thiếu, bớt cho vừa số câu còn cần (đoạn đã lấy dư ở mức này thì bớt ở mức còn thiếu nhiều nhất)
        for (let s = need.reduce((a, n) => a + n, 0); s > r; s--) need[need.indexOf(Math.max(...need))]--;
        cells = [1, 2, 3].filter((lv) => need[lv - 1] > 0).map((lv) => ({ lv, n: need[lv - 1] }));
        const plan = [1, 2, 3].map((lv) => got.filter((x) => x.q.lv === lv).length + need[lv - 1]);
        if (plan.some((n, i) => Math.abs(n - T.need[i]) > 1)) notes.push(L.drawPsg(T.topic, plan.map((n, i) => (n === T.need[i] ? "" : L.lvDiff(L.lv[i + 1], n, T.need[i]))).filter(Boolean).join(", ")));
      } else if (r > 0) cells = [{ lv: 0, n: r }];
      // câu lẻ trước (theo điểm ưu tiên), câu còn lại của các đoạn chỉ khi câu lẻ không đủ: câu hay sai của một đoạn được rút theo đoạn, không tách lẻ
      const rest = same.filter((x) => !used.has(x)).sort((a, b) => (a.p ? 1 : 0) - (b.p ? 1 : 0) || a.w - b.w);
      cells.forEach((c) => {
        let g = take(c.lv ? rest.filter((x) => x.q.lv === c.lv) : rest, c.n);
        if (g.length < c.n && c.lv) {
          const near = rest.filter((x) => x.q.lv !== c.lv).sort((a, b) => dist(a.q, c.lv) - dist(b.q, c.lv));
          const more = take(near, c.n - g.length);
          if (more.length) notes.push(L.drawLv(T.topic, more.length, L.lv[c.lv], [...new Set(more.map((x) => (LV[x.q.lv] ? L.lvOf(L.lv[x.q.lv]) : L.noLv)))].join(", ")));
          g = g.concat(more);
        }
        if (g.length < c.n) {
          const more = take(ranked.filter((x) => x.t !== T.topic), c.n - g.length);
          if (more.length) notes.push(L.drawOther(T.topic, more.length));
          g = g.concat(more);
        }
        if (g.length < c.n) notes.push(L.drawShort(T.topic, c.n - g.length));
        g.forEach((x) => { if (x.p) usedP.add(x.p); }); // đoạn có câu được lấy ở đây cũng tính là đã rút (chủ đề sau ưu tiên câu của nó khi bằng điểm)
        got.push(...g);
      });
      out.push(...got.map((x) => x.q));
    });
    return { questions: out, notes };
  }
  /* Nhóm chủ đề (Phiên K8, X114; bảng viết tay window.ONTAP_TOPIC_GROUPS của data/banks/index.js): một chủ đề hiện ra lấy câu của nhiều chủ
     đề, kể cả ở file câu hỏi của lớp dưới. topicGroup(groups, file, topic) → { file, t, from } của nhóm mà topic (chủ đề của file đó: tên của
     nhóm, hay tên một chủ đề của chính file đó đã vào nhóm) thuộc về, null khi chủ đề đứng riêng. Dùng chung cho js/app.js, tests/nap-de.js. */
  const GROUP_IX = new WeakMap(); // nhóm của một file (groups[file]) → Map(tên chủ đề → nhóm), dựng một lần: tab Bài ôn hỏi cho từng chủ đề, từng kết quả
  function topicGroup(groups, file, topic) {
    const l = groups && groups[file];
    if (!l) return null;
    let ix = GROUP_IX.get(l);
    if (!ix) {
      ix = new Map(); GROUP_IX.set(l, ix);
      l.forEach((x) => { const g = { file, t: topicOf(x.t), from: x.from || [] }, add = (t) => { if (!ix.has(t)) ix.set(t, g); }; add(g.t); g.from.forEach((y) => { if (y[0] === file) add(topicOf(y[1])); }); });
    }
    return ix.get(topicOf(topic)) || null;
  }
  /* topicBank(srcs, topic, meta, group) → đề "Ôn chủ đề" (Phiên UX14, X48), rút bằng draw như đề ngẫu nhiên: kho câu là các câu có chủ đề
     topic (so sau khi gộp khoảng trắng) trong các đề có sẵn srcs của một khối, một môn (đã tải câu hỏi; thứ tự: kì gần nhất trước), mỗi
     câu kèm src là mã đề gốc. Đề ngẫu nhiên trong srcs chỉ góp câu riêng của nó (câu của đề cố định trong from lấy ở chính đề đó); bỏ câu
     tự luận (ôn nhanh câu chấm tự động) và câu trùng (cùng key). Mã đoạn đọc thành "<mã đề gốc>/<mã đoạn>", vì hai đề có thể dùng cùng
     mã đoạn. meta: { id, title, grade, subject }. Trả về meta cộng topic, questions, passages?, n = min(TOPIC_N, số câu) và
     pool.matrix một chủ đề { topic: n }; câu cùng đoạn đọc rút cả đoạn (K4). tests/kiem-tra-de.js thử mọi chủ đề có ít nhất 10 câu.
     group (topicGroup; Phiên K8): topic là tên của nhóm (group.t), srcs gồm cả đề của các file trong group.from; góp câu của topic trong
     group.file và của từng chủ đề trong from. Mỗi câu mang tên của nhóm (topic), câu của chủ đề khác tên kèm topic0 là tên cũ (app đối chiếu
     với chủ đề sai của đề gốc); src vẫn là mã đề gốc nên báo câu sai, đếm câu đã làm như thường.
     TOPIC_MIN (Phiên UX29, X85): chủ đề có từ 5 câu chấm tự động (số thứ hai của mục ONTAP_SEED_TOPICS) mới có dòng riêng ở bên "Ôn theo
     chủ đề" và được đếm, gợi ý (js/app.js: topicsOf, topicQueue); đề "Ôn chủ đề" của chủ đề ít hơn vẫn mở được bằng địa chỉ. */
  const TOPIC_N = 10, TOPIC_MIN = 5;
  function topicBank(srcs, topic, meta, group) {
    const t = topicOf(topic), seen = new Set(), questions = [], passages = {}, from = new Set(((group && group.from) || []).map((y) => y[0] + "\n" + topicOf(y[1])));
    const mine = (b, t0) => (group ? (t0 === t && b.file === group.file) || from.has(b.file + "\n" + t0) : t0 === t);
    (srcs || []).forEach((b) => {
      const ps = b.passages && typeof b.passages === "object" && !Array.isArray(b.passages) ? b.passages : {};
      (b.questions || []).forEach((q) => {
        const src = q && (q.src || b.id), t0 = q && topicOf(q.topic);
        if (!q || (b.pool && src !== b.id) || q.type === "essay" || !mine(b, t0)) return;
        const k = key(q);
        if (seen.has(k)) return;
        seen.add(k);
        const x = Object.assign({}, q, { src });
        if (t0 !== t) Object.assign(x, { topic: t, topic0: t0 });
        if (q.p != null && Object.prototype.hasOwnProperty.call(ps, q.p)) { x.p = src + "/" + q.p; passages[x.p] = ps[q.p]; } else delete x.p;
        questions.push(x);
      });
    });
    const n = Math.min(TOPIC_N, questions.length), out = Object.assign({}, meta, { topic: t, questions, n, pool: { matrix: { [t]: n } } });
    if (Object.keys(passages).length) out.passages = passages;
    return out;
  }

  /* ---------------- chấm ---------------- */
  function prep(q, L) {
    // mã câu tính trên câu gốc (đúng/sai thêm o khi dựng, theo ngôn ngữ L); orig: câu gốc, để "Ôn lại câu sai" dựng lại từ đầu
    const x = Object.assign({ key: key(q), orig: q }, q);
    if (q.type === "mc") { x.order = shuffle(q.o.map((_, i) => i)); x.a = 0; }
    if (q.type === "tf") { x.o = [L.tfYes, L.tfNo]; x.order = [0, 1]; x.a = q.a ? 0 : 1; }
    if (q.type === "match") x.rOrder = mix(q.r.length);
    if (q.type === "order") x.pOrder = mix(q.o.length);
    return x;
  }
  // Đơn vị in ngay sau chỗ trống ("___ kg", "___ cây.", "___°"); học sinh hay gõ kèm nó vào ô.
  const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase().replace(/2/g, "²").replace(/3/g, "³");
  const unitAfter = (q) => { const w = ((String(q.q).split("___")[1] || "").trim().split(/\s+/)[0] || "").normalize("NFC").replace(/[.,;:!?]+$/, ""); return /^[\p{L}°²³]+$/u.test(w) ? w.toLowerCase() : ""; };
  /* Đáp án và chữ gõ đều là số (L31): có dấu chấm hoặc dấu phẩy thì so giá trị, đọc như câu trả lời bằng số (numVals), nên dấu phẩy
     hay dấu chấm thập phân đều đúng ("1,25", "1.25" với đáp án 1,25), còn "2.5" không đúng với đáp án 25. Chữ viết mơ hồ ("1.200")
     có hai cách đọc, trùng một cách là đúng. Chỉ có chữ số (và khoảng trắng), hoặc không đọc được thành một số (dãy "1, 2, 3, 6"),
     thì so chữ như trước (numKey): "1 200" đúng với "1200", "05" không đúng với 5. */
  const sameNum = (a, c) => {
    const va = /[.,]/.test(a + c) ? numVals(a) : [], vc = va.length ? numVals(c) : [];
    return vc.length ? vc.some((v) => va.some((w) => Math.abs(v - w) < 1e-9)) : numKey(a) === numKey(c);
  };
  /* Đáp án là phân số, hỗn số ("3/4", "-3/4", "3 1/2"; L32): bỏ khoảng trắng quanh "/" ở cả đáp án và chữ gõ rồi so chữ, nên
     "3 / 4" đúng với "3/4", "3 1 / 2" đúng với "3 1/2"; "6/8" vẫn sai với "3/4" (câu bắt viết phân số tối giản). Dấu trừ đầu chữ
     "−", "–" thành "-" và bỏ khoảng trắng ngay sau nó (L35, như numKey, numVals với số): "-3/4", "- 3/4" đúng với "−3/4";
     "-6/8" vẫn sai với "−3/4", "-3/4" sai với "3/4". */
  const isFrac = (s) => /^[-−–]?\s*(\d+\s+)?\d+\s*\/\s*\d+$/.test(String(s).trim());
  const fracT = (s) => normT(s).replace(/^[-−–]\s*/, "-").replace(/\s*\/\s*/g, "/");
  function fillRight(q, g) {
    const t = String(g).normalize("NFC").trim(), u = unitAfter(q), cands = [t];
    const bare = t.replace(/[.!?;:]+$/, "").trim();
    // Đơn vị gõ không dấu hoặc gõ "cm2" thay cho "cm²" vẫn tính là đơn vị đó.
    const tail = !u ? "" : bare.toLowerCase().endsWith(u) ? bare.slice(-u.length) : !/\p{L}/u.test(u) ? "" : [...Array(Math.min(bare.length, u.length + 3)).keys()].map((k) => bare.slice(-(k + 1))).find((w) => /^[\p{L}°]/u.test(w) && fold(w) === fold(u))  || "";
    if (tail) {
      const rest = bare.slice(0, -tail.length);
      // "5030kg", "5 030 kg"; phân số, hỗn số cũng vậy (L34): "3/4 kg", "3 1/2 m", rồi so như L32 ("6/8 kg" vẫn sai với "3/4").
      // Chỗ trống là một số lượng (có đáp án bằng số) thì nhận cả số viết bằng chữ: "tám tiếng".
      if (isNum(rest) || isFrac(rest) || (/\s$/.test(rest) && rest.trim() && /___\s/.test(q.q) && q.ans.some(isNum))) cands.push(rest.trim());
    }
    // Số âm hay được viết trong ngoặc: "(-7)".
    cands.slice().forEach((c) => { const m = /^\(\s*(.+?)\s*\)$/.exec(c.replace(/[.!?;:]+$/, "").trim()); if (m && isNum(m[1])) cands.push(m[1]); });
    return cands.some((c) => q.ans.some((a) => (isNum(a) && isNum(c)) ? sameNum(a, c) : isFrac(a) ? fracT(a) === fracT(c) : normT(a) === normT(c)));
  }
  /* Trả lời ngắn bằng số: các cách đọc của số học sinh gõ. Dấu phẩy thập phân kiểu Việt Nam ("12,5", "1.000,5"), dấu chấm
     thập phân ("12.5"), phân số ("3/4"), hỗn số ("1 1/2"), số âm ("-2", "(-2)"), gõ kèm đơn vị của câu. Số viết mơ hồ ("1.000",
     "1,000") thì nhận cả hai cách đọc. */
  function numVals(g, unit) {
    let t = String(g).normalize("NFC").trim().replace(/[−–]/g, "-");
    if (unit) { const m = /^(.*\d)\s*(\D+?)\.?$/u.exec(t); if (m && fold(m[2].trim()) === fold(unit)) t = m[1]; }
    t = t.replace(/\.$/, "");
    const out = [];
    /* Hỗn số "a b/c" (L32): a + b/c, dấu trừ áp cho cả số ("-1 1/2" là −1,5), có thể trong ngoặc. Đọc trước khi bỏ khoảng trắng,
       nên "1 1/2" không còn là 11/2. Phần trước "/" viết được như số ngăn hàng nghìn ("1 200/3") thì nhận cả cách đọc 1 200 phần 3. */
    const h = /^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(t.trim().replace(/^\(\s*(.+?)\s*\)$/, "$1"));
    if (h && +h[4]) out.push((h[1] ? -1 : 1) * (+h[2] + h[3] / h[4]));
    if (h && !(h[2].length <= 3 && h[3].length === 3)) return out;
    t = t.replace(/\s+/g, "");
    const p = /^\((.+)\)$/.exec(t); if (p) t = p[1];
    const f = /^(-?)(\d+)\/(\d+)$/.exec(t);
    if (f && +f[3]) out.push((f[1] ? -1 : 1) * f[2] / f[3]);
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t) || /^-?\d+(,\d+)?$/.test(t)) out.push(+t.replace(/\./g, "").replace(",", "."));
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) || /^-?\d+\.\d+$/.test(t)) out.push(+t.replace(/,/g, ""));
    return out.filter(Number.isFinite);
  }
  /* Đáp án của câu trả lời bằng số: một số, hoặc phân số là chuỗi "a/b" ("2/3", "-3/4"; L29). Chấm theo giá trị nên 0,75 hay 6/8
     cũng đúng với đáp án "3/4"; chỗ hiện đáp án (correctText) ghi đúng "2/3", không làm tròn. */
  const numAns = (q) => (typeof q.ans === "number" ? [q.ans] : numVals(q.ans));
  /* Điểm của một câu, từ 0 đến 1. Câu đúng/sai 4 ý: đúng 1/2/3/4 ý được 0,1/0,25/0,5/1. Nối cột: theo số cặp nối đúng.
     Sắp xếp: đúng cả thứ tự mới được điểm. Tự luận: 0 (tự chấm riêng). */
  function score(q, g) {
    if (g == null || g === "") return 0;
    switch (q.type) {
      case "fill": return fillRight(q, g) ? 1 : 0;
      case "num": { const a = numAns(q); return numVals(g, q.unit).some((v) => a.some((x) => Math.abs(v - x) <= (+q.tol || 0) + 1e-9)) ? 1 : 0; }
      case "tf4": return Array.isArray(g) ? TF4_PTS[q.a.filter((a, i) => g[i] === a).length] : 0;
      case "match": return Array.isArray(g) ? q.l.filter((_, i) => g[i] === i).length / q.l.length : 0;
      case "order": return Array.isArray(g) && g.length === q.o.length && g.every((v, k) => v === k) ? 1 : 0;
      case "essay": return 0;
      default: return g === q.a ? 1 : 0;
    }
  }
  const isRight = (q, g) => score(q, g) === 1;
  // số ý đúng của câu đúng/sai 4 ý, số cặp đúng của câu nối cột (g: câu trả lời đủ các ý)
  const hits = (q, g) => (q.type === "tf4" ? q.a.filter((a, i) => g[i] === a) : q.l.filter((_, i) => g[i] === i)).length;
  /* Đề tính điểm (Phiên K5): đề có bank.pts (thang điểm, đề thi thử: 10), mỗi câu có pt (điểm tối đa, bội của 0,25; đúng/sai 4 ý
     pt 1, vẫn chấm 0,1/0,25/0,5/1 theo TF4_PTS) và part (tên phần). grade(questions, answers) → { parts, got, max, auto }: điểm từng
     phần theo thứ tự gặp trong đề ({ part, got, max, n, essay }: essay là điểm tối đa của câu tự luận trong phần), got là tổng
     score × pt của câu chấm tự động, max là tổng pt, auto là tổng pt của câu chấm tự động. Câu tự luận chỉ góp vào max (tự chấm
     riêng). answers[i] là câu trả lời của câu i như score nhận (câu gốc trong dữ liệu: trắc nghiệm là số thứ tự lựa chọn, đáp án
     đúng là 0; đúng/sai là true, false). Hàm thuần, thử được bằng node (tests/kiem-tra-de.js). */
  const ptOf = (q) => (typeof q.pt === "number" && q.pt > 0 ? q.pt : 0);
  function grade(questions, answers) {
    const parts = [], byName = {};
    let got = 0, max = 0, auto = 0;
    (questions || []).forEach((q, i) => {
      const name = q.part || "", p = ptOf(q), essay = q.type === "essay";
      const x = byName[name] || (byName[name] = parts[parts.push({ part: name, got: 0, max: 0, n: 0, essay: 0 }) - 1]);
      const a = q.type === "mc" && q.a == null ? Object.assign({}, q, { a: 0 }) : q; // câu trắc nghiệm gốc: đáp án đúng đứng đầu
      const s = essay ? 0 : r2(score(a, answers ? answers[i] : null) * p);
      x.got = r2(x.got + s); x.max = r2(x.max + p); x.n++;
      if (essay) x.essay = r2(x.essay + p); else auto = r2(auto + p);
      got = r2(got + s); max = r2(max + p);
    });
    return { parts, got, max, auto };
  }
  // Chữ đáp án theo bảng chữ L (mặc định tiếng Việt: Quiz.text dùng cho bản chụp câu bị báo).
  const yn = (v, L) => (v == null ? "?" : v ? (L || TXT.vi).tfYes : (L || TXT.vi).tfNo);
  // Số âm in dấu trừ "−" như đề bài (L80); raw (bản chụp Quiz.text): như trước Phiên UX31, để bản chụp cũ và mới của cùng một câu giống nhau.
  function correctText(q, L, raw) {
    L = L || TXT.vi;
    const num = (a) => (typeof a === "number" ? (raw ? fmtN(a, L.lang).replace("−", "-") : fmtN(a, L.lang)) : raw ? String(a).trim() : String(a).trim().replace(/^-/, "−"));
    switch (q.type) {
      case "fill": return q.ans[0];
      case "num": return num(q.ans) + (q.unit ? " " + q.unit : "") + (q.tol ? L.tol(fmtN(q.tol, L.lang)) : "");
      case "tf4": return q.a.map((v, i) => `${ABCD[i]}) ${yn(v, L)}`).join("; ");
      case "match": return q.l.map((l, i) => `${l} → ${q.r[i]}`).join("; ");
      case "order": return q.o.join(" → ");
      default: return q.o[q.a];
    }
  }
  function givenText(q, g, L) {
    L = L || TXT.vi;
    if (g == null || g === "") return L.blank;
    switch (q.type) {
      case "fill": case "num": return String(g);
      case "tf4": return g.map((v, i) => `${ABCD[i]}) ${yn(v, L)}`).join("; ");
      case "match": return q.l.map((l, i) => `${l} → ${g[i] == null ? "?" : q.r[g[i]]}`).join("; ");
      case "order": return g.map((k) => q.o[k]).join(" → ");
      default: return q.o[g];
    }
  }
  /* Thang tự chấm: mỗi ý chọn Chưa có (0), Một phần (nửa số điểm, khi chia được thành phần tư điểm) hoặc Đủ. */
  const levels = (p, L) => [[0, L.lvNone]].concat(Math.round(p * 2) === p * 2 && p >= 0.5 ? [[p / 2, L.lvPart]] : [], [[p, L.lvFull]]);
  const rubricMax = (q) => q.rubric.reduce((a, c) => a + c.p, 0);

  /* ---------------- báo câu sai (Phiên R1) ----------------
     REASONS: mã lí do lưu trong báo cáo (cả hai kho, bảng question_reports) và chữ hiện trên nút.
     text(q): bản chụp nội dung câu để người làm đề biết câu nào bị báo kể cả khi đề đã sửa: câu hỏi, các ô (trắc nghiệm:
     ✓ đáp án đúng, – các ô sai), đáp án hoặc gợi ý; tối đa 500 kí tự. Nhận câu gốc lẫn câu đã dựng (prep: câu đúng/sai có a = 0
     khi Đúng). Luôn ghi tiếng Việt, kể cả câu của đề Tiếng Anh: là dữ liệu cho người làm đề, không phải chữ trên màn hình. */
  const REASONS = Object.entries(TXT.vi.reasons);
  // biểu tượng đồng hồ trên chip thời gian còn lại (X7)
  const CLOCK = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
  const FLAG = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4h12l-2.5 4.5L17 13H5"/></svg>`;
  // mũi tên của nút mở bảng số câu (#qzProg, 9n) và dấu trạng thái trong ô số câu (không chỉ dựa vào màu)
  const CHEV = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
  const MARK = { skip: "–", ok: "✓", bad: "✗" };
  /* ownLabel(x) (Phiên 9ai, L68): lời giải x đã tự mở đầu bằng nhãn ("Gợi ý:", "Dàn ý gợi ý:", "Bài hướng dẫn cần:") thì app không in thêm nhãn của
     mình ("Gợi ý:", "Guide:" ở guideHtml; "Lời giải:" ở preview), để con không đọc "Gợi ý: Dàn ý gợi ý: …". Nhãn là cụm dưới 25 kí tự ở đầu lời
     giải, trong cụm không có dấu câu, hết bằng dấu hai chấm (LABEL_HEAD), có chữ của nhãn (LABEL_WORD); trước dấu hai chấm được có một ngoặc
     đơn, dài bao nhiêu cũng được: "Dàn ý gợi ý (ví dụ: dựa theo truyện …):". "giải", "giải thích" chỉ là nhãn khi đứng một mình: "Giải phương
     trình:", "Văn bản giải thích:", "Độ phân giải:" là chữ của lời giải. Chỉ để chọn nhãn: chữ lời giải hiện nguyên như trong dữ liệu. */
  const LABEL_HEAD = /^\s*([^:.;,!?()\n]{1,24}?)\s*(?:\([^()\n]*\)\s*)?:/u;
  const LABEL_WORD = /(?:^|[^\p{L}])(?:gợi ý|hướng dẫn|(?:lời|bài|cách) giải|guide|suggested|(?:sample|model) answer)(?!\p{L})|^giải(?: thích| chi tiết)?$/iu;
  const ownLabel = (x) => { const m = LABEL_HEAD.exec(String(x == null ? "" : x).normalize("NFC")); return !!m && LABEL_WORD.test(m[1]); };
  /* preview(q, order): xem trước một câu ở màn nhập đề (js/app.js, renderBankForm; Phiên UX7, X13). Chữ của khu quản trị nên luôn tiếng Việt:
     câu hỏi (câu điền: chỗ trống tô màu), hình (qua svg), đáp án được chấm đúng: trắc nghiệm đánh dấu ✓ lựa chọn đúng, các lựa chọn theo
     thứ tự của đề gốc (order, một mục của orders do parse trả về; không có thì đáp án đúng đứng đầu như trong dữ liệu; khi làm bài app tự
     xáo); điền khuyết ghi mọi đáp án nhận được; trả lời bằng số ghi đáp án, đơn vị, sai số; đúng/sai, đúng/sai 4 ý, nối cột (cả ô thừa), sắp
     xếp ghi đáp án; tự luận ghi thang tự chấm. Cuối cùng là lời giải (tự luận: gợi ý). */
  function preview(q, order) {
    const T = (s) => nbNum(esc(s)), B = (s) => `<b>${T(s)}</b>`, L = TXT.vi;
    let h = `<p class="pv-q">${q.type === "fill" ? T(q.q).replace("___", '<span class="pv-blank">___</span>') : T(q.q)}</p>` + fig(q.svg);
    const list = (tag, items) => `<${tag} class="pv-opts">${items.join("")}</${tag}>`;
    switch (q.type) {
      case "mc": h += list("ul", (order || q.o.map((o, i) => i)).map((i, k) => `<li${i ? "" : ' class="right"'}><span class="k">${LET[k]}</span><span class="grow">${T(q.o[i])}</span>${i ? "" : `<span class="pv-ok">✓ ${L.tfYes}</span>`}</li>`)); break;
      case "fill": h += `<p class="pv-ans">Đáp án được chấm đúng: ${q.ans.map(B).join(" hoặc ")}</p>`; break;
      case "tf": h += `<p class="pv-ans">Đáp án: ${B(yn(q.a))}</p>`; break;
      case "tf4": h += list("ul", q.o.map((o, i) => `<li><span class="k">${ABCD[i]})</span><span class="grow">${T(o)}</span><b class="pv-tf">${yn(q.a[i])}</b></li>`)); break;
      case "num": h += `<p class="pv-ans">Đáp án được chấm đúng: ${B(correctText(q))}${typeof q.ans === "string" ? ". Số bằng giá trị đó (6/8 với 3/4, 0,75) cũng đúng" : ""}</p>`; break;
      case "match": h += `<p class="pv-ans">Nối đúng:</p>` + list("ul", q.l.map((l, i) => `<li><span class="grow">${T(l)}</span><b class="pv-to">→ ${T(q.r[i])}</b></li>`)
        .concat(q.r.slice(q.l.length).map((r) => `<li class="pv-extra"><span class="grow">Ô thừa: ${T(r)}</span></li>`))); break;
      case "order": h += `<p class="pv-ans">Thứ tự đúng:</p>` + list("ol", q.o.map((o, i) => `<li><span class="k">${i + 1}</span><span class="grow">${T(o)}</span></li>`)); break;
      case "essay": h += `<p class="pv-ans">${L.rubricHead(fmtN(rubricMax(q)))}</p>` + list("ul", q.rubric.map((c) => `<li><span class="grow">${T(c.c)}</span><b class="pv-to">${L.rubricPts(fmtN(c.p))}</b></li>`)); break;
    }
    if (q.x) h += `<p class="small pv-x">${ownLabel(q.x) ? "" : `<b>${q.type === "essay" ? "Gợi ý" : "Lời giải"}:</b> `}${T(q.x)}</p>`;
    return h;
  }
  function text(q) {
    let s = String(q.q == null ? "" : q.q);
    if (q.type === "mc") s += " · " + (q.o || []).map((o, i) => (i ? "– " : "✓ ") + o).join(" · ");
    else if (q.type === "tf") s += " · Đáp án: " + yn(typeof q.a === "boolean" ? q.a : q.a === 0);
    else if (q.type === "essay") s += q.x ? " · Gợi ý: " + q.x : "";
    else if (q.type) s += " · Đáp án: " + correctText(q, null, true);
    s = s.replace(/\s+/g, " ").trim();
    return s.length > 500 ? s.slice(0, 499) + "…" : s;
  }

  /* Lượt dở (Phiên UX16, X52; xem đầu file): canResume(bank, state) đúng khi mọi câu của lượt đã lưu (state.keys) còn trong bank.questions
     (phiên làm đề sửa câu thì mã câu đổi: bỏ lượt dở). orderOf, setOrder: thứ tự phương án đã xáo của một câu của lượt (trắc nghiệm: order;
     nối cột: rOrder; sắp xếp: pOrder; câu khác không xáo); thứ tự đã lưu không khớp số phương án thì giữ thứ tự vừa xáo. okAns: câu trả lời
     đã lưu đúng dạng của câu (lượt dựng lại bỏ câu trả lời hỏng, coi như câu chưa làm). Lượt đang chấm (mark; Phiên 9af, L60): đề phải còn là
     đề tính điểm có câu tự luận. */
  function canResume(bank, state) {
    if (!state || !Array.isArray(state.keys) || !state.keys.length) return false;
    const have = new Map((bank.questions || []).map((q) => [key(q), q]));
    if (!state.keys.every((k) => have.has(k))) return false;
    return state.mark == null || (bank.pts > 0 && state.mode === "exam" && state.keys.some((k) => have.get(k).type === "essay"));
  }
  const orderOf = (x) => (x.type === "mc" ? x.order : x.type === "match" ? x.rOrder : x.type === "order" ? x.pOrder : null);
  const isPerm = (o, n) => Array.isArray(o) && o.length === n && o.slice().sort((a, b) => a - b).every((v, i) => v === i);
  function setOrder(x, o) {
    if (x.type === "mc" && isPerm(o, x.o.length)) x.order = o.slice();
    if (x.type === "match" && isPerm(o, x.r.length)) x.rOrder = o.slice();
    if (x.type === "order" && isPerm(o, x.o.length)) x.pOrder = o.slice();
    return x;
  }
  const idxIn = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
  function okAns(q, g) {
    if (q.type === "mc" || q.type === "tf") return idxIn(g, q.o.length);
    if (q.type === "tf4") return Array.isArray(g) && g.length === 4 && g.every((v) => typeof v === "boolean");
    if (q.type === "match") return Array.isArray(g) && g.length === q.l.length && g.every((v) => idxIn(v, q.r.length));
    if (q.type === "order") return Array.isArray(g) && g.length === q.o.length && new Set(g).size === g.length && g.every((v) => idxIn(v, q.o.length));
    return typeof g === "string";
  }
  const run = (el, bank, opts) => start(el, bank, opts, {});
  /* retry (UX1, "Ôn lại câu sai"): lượt ôn luyện chỉ gồm các câu sai của lượt trước, không gọi onFinish (không lưu điểm);
     h.full, h.opts0: đề và tùy chọn của lượt đầy đủ, để "Làm lại cả đề" quay về đề đầy đủ (cùng cách làm). */
  function start(el, bank, opts, h, retry) {
    const exam = opts.mode === "exam";
    h.exam = exam; h.retry = !!retry;
    // lượt dở đã lưu (Phiên UX16): chỉ dựng lại ở lượt đầu của lần mở đề; "Làm lại", "Ôn lại câu sai" là lượt mới (h.opts0 bỏ resume)
    const R = !retry && opts.resume && canResume(bank, opts.resume) ? opts.resume : null;
    // h.marking: máy này đang giữ lượt đang chấm của đề, chưa lưu điểm tự chấm (Phiên 9af, L60); lượt "Ôn lại câu sai" không đụng tới nó
    if (!retry) { h.full = bank; h.opts0 = opts.resume ? Object.assign({}, opts, { resume: null }) : opts; h.marking = false; }
    // Ngôn ngữ của màn làm bài (TA2): opts.lang, mặc định theo môn của đề (Quiz.lang). N: số theo ngôn ngữ; LANG: lang="en" cho khung.
    const lang = TXT[opts.lang] ? opts.lang : langOf(bank), L = TXT[lang], N = (x) => fmtN(x, lang), ttl = title(bank, lang), LANG = lang === "en" ? ' lang="en"' : "";
    // Dòng nhãn trên câu (UX1): "môn · chủ đề", dạng phức tạp ghi thêm cách làm. Đề Tiếng Anh ghi môn bằng tiếng Anh; đề không ghi môn thì tên đề.
    const subj = bank.subject ? (lang === "en" && EN_SUBJECTS.includes(foldS(bank.subject)) ? L.english : bank.subject) : ttl;
    const INSTR = { tf4: L.tf4Label, match: L.matchLabel, order: L.orderLabel, essay: L.essayLabel };
    // tên ngắn của một phần: chữ trước dấu chấm đầu tiên ("Phần III. Trả lời ngắn" → "Phần III", "Bài 5. Chọn cách nào?" → "Bài 5"; "Đọc hiểu" giữ nguyên);
    // dùng ở nhãn câu, nút "← Bài I", "Bài III →" của khối chấm từng bài
    const partShort = (x) => String(x || "").split(".")[0].trim();
    const PT_TAIL = /\s*\(\s*[\d.,]+\s*(?:điểm|points?)\s*\)\s*$/iu; // phần điểm ở cuối tiêu đề đoạn chung: "Bài 1 (1,5 điểm)"
    const passages = bank.passages || {};
    // Câu dùng chung một đoạn đọc đứng liền nhau, giữ thứ tự trong đề; các nhóm và câu lẻ thì xáo. Đề tính điểm (bank.pts, Phiên K5)
    // không xáo thứ tự câu (Phần I → II → III, như đề thi), vẫn xáo phương án; màn kết quả chấm theo điểm (grade), trừ lượt ôn lại câu sai.
    const PTS = bank.pts > 0 ? bank.pts : 0, scored = !!PTS && !retry;
    // điểm của câu theo thang của đề (đề tính điểm: pt của câu; đề thường: 1), cho chữ "được 0,5/1 điểm"
    const ptsOf = (q, pts) => (scored ? [N(r2(pts * ptOf(q))), N(ptOf(q))] : [N(pts), "1"]);
    const units = [], seenP = {};
    (bank.questions || []).forEach((q) => {
      if (q.p && passages[q.p]) { if (!seenP[q.p]) units.push((seenP[q.p] = [])); seenP[q.p].push(q); } else units.push([q]);
    });
    // lượt dở: đúng các câu, thứ tự câu và thứ tự phương án đã lưu (mỗi câu lấy theo mã câu trong bank.questions); dữ liệu hỏng thì lượt mới
    const qsR = R && (() => {
      try {
        const byKey = {}, ord = Array.isArray(R.order) ? R.order : [];
        (bank.questions || []).forEach((q) => { const k = key(q); if (!byKey[k]) byKey[k] = q; });
        return R.keys.map((k, i) => setOrder(prep(byKey[k], L), ord[i]));
      } catch (e) { return null; }
    })();
    const qs = qsR || (PTS ? units : shuffle(units)).flat().map((q) => prep(q, L));
    /* Đề thi thử làm ra giấy (Phiên UX18, X56): đề tính điểm có câu tự luận, làm như thi (allOn) có trang cả đề (renderAll; nút #qzAll
       trong bảng số câu) và khối chấm từng bài ở màn kết quả (#qzMark). Đề mà mọi câu tự chấm (paper: Toán thi thử vào 10) mở thẳng trang
       cả đề khi bắt đầu: đó là màn làm bài, con làm ra giấy, không có màn từng câu. */
    const allOn = exam && scored && qs.some((q) => q.type === "essay"), paper = allOn && qs.every((q) => q.type === "essay");
    /* Đi giữa các câu (Phiên 9n, L38, L39): from = "seq" (lượt đầu: đi tiếp theo số câu), "round" (vòng làm tiếp: S.round là danh sách
       câu còn trống lúc bấm "Làm tiếp", đi tiếp tới câu kế tiếp trong danh sách còn trống), "recap" (câu mở từ màn "Xem lại bài làm":
       xong câu đó thì về lại màn đó). recap: đang ở màn "Xem lại bài làm" (#qzRecap); all: đang ở trang cả đề (UX18). */
    const S = { i: 0, ans: [], cur: null, checked: false, limit: exam && bank.minutes ? bank.minutes * 60 : 0, timer: null, autosave: null, done: false, psgOpen: {}, self: {}, from: "seq", round: null, recap: false, all: false };
    /* Thời gian làm (Phiên UX16, X52): chỉ tính khi trang đang hiện. T.used: số giây đã làm đến lần trang ẩn gần nhất (lượt dở: số giây đã
       lưu); T.since: lúc trang hiện lại gần nhất, null khi trang đang ẩn. Con bị gọi đi ăn cơm, đóng app thì không mất giờ. */
    const T = { used: 0, since: document.visibilityState === "hidden" ? null : Date.now() };
    const usedNow = () => T.used + (T.since == null ? 0 : (Date.now() - T.since) / 1000);
    const pause = () => { T.used = usedNow(); T.since = null; };
    const unpause = () => { if (T.since == null) T.since = Date.now(); };
    const answered = () => S.ans.filter((a) => a && (a.done || (a.g != null && a.g !== ""))).length;
    /* Trạng thái từng câu (bảng số câu): blank chưa làm (chưa mở, hoặc mở rồi rời đi mà chưa trả lời), skip đã bỏ qua, ans đã trả lời
       (làm như thi), done đã làm (ôn luyện, câu tự luận đã Xem gợi ý), ok đúng, bad chưa đúng (ôn luyện, dưới 1 điểm). "Câu còn trống" là
       blank hoặc skip. */
    const stOf = (i) => { const a = S.ans[i]; return !a ? "blank" : a.g == null && !a.done ? "skip" : exam ? "ans" : a.done ? "done" : a.pts === 1 ? "ok" : "bad"; };
    const isBlank = (i) => { const st = stOf(i); return st === "blank" || st === "skip"; };
    const blanks = () => range(qs.length).filter(isBlank);
    // câu đang mở có lựa chọn đã đủ (câu tự luận: có chữ); làm như thi thì nộp bài hay rời câu bằng bảng số câu đều ghi lựa chọn đó (X23)
    const curFilled = () => { const q = qs[S.i]; return !!q && S.cur != null && (q.type === "essay" ? String(S.cur).trim() !== "" : filled(q, S.cur)); };
    const pending = () => exam && !S.done && !S.recap && !S.all && !S.checked && isBlank(S.i) && curFilled();
    // đề làm ra giấy (UX18): lượt đang làm tính như đã có câu trả lời (con làm trên giấy): lưu lượt dở ngay, nộp bài thì ra màn chấm bài,
    // hộp rời trang của app hỏi "Nộp bài và rời trang?" kèm "Để sau"
    const answeredNow = () => answered() + (pending() ? 1 : 0) || (paper && !S.done ? 1 : 0);
    /* Lượt dở (Phiên UX16): câu trả lời đã lưu (điểm chấm lại theo đáp án hiện tại; câu trả lời không đúng dạng của câu thì coi như chưa
       làm), điểm tự chấm câu tự luận, số giây đã làm, câu đang mở (idx -1: màn "Xem lại bài làm"). Đang ở vòng làm tiếp các câu còn trống
       (có câu đã làm sau câu đang mở) thì đi tiếp theo các câu còn trống, như sau "Làm tiếp N câu". Lượt lưu khi đang ở trang cả đề (all:
       true; đề làm ra giấy: luôn) mở lại trang đó (UX18). Lượt đang chấm (mark; atMark, Phiên 9af, L60): bài đã nộp, vẽ thẳng màn kết quả ở
       bài đang chấm (finish), mức đã chọn của mọi câu tự luận còn nguyên, kể cả câu không có chữ trong app (con làm ra giấy). */
    let atRecap = false, atAll = paper, atMark = false;
    if (qsR) try {
      const ans = [], self = {};
      (Array.isArray(R.ans) ? R.ans : []).forEach((a, i) => {
        const q = qs[i];
        if (!q || !a || typeof a !== "object") return;
        if (q.type === "essay" && q.rubric && Array.isArray(a.self) && a.self.length === q.rubric.length) self[i] = a.self.map((v) => (typeof v === "number" ? v : null));
        if (a.done && q.type === "essay") ans[i] = { q, g: typeof a.g === "string" ? a.g : "", done: true };
        else if (a.g == null) ans[i] = { q, g: null, ok: false, pts: 0 };
        else if (q.type !== "essay" && okAns(q, a.g)) { const pts = score(q, a.g); ans[i] = { q, g: a.g, pts, ok: pts === 1 }; }
      });
      S.ans = ans; S.self = self;
      T.used = Math.max(0, +R.used || 0);
      atMark = allOn && idxIn(R.mark, qs.length);
      atAll = paper || (allOn && R.all === true);
      atRecap = !atAll && R.idx === -1;
      S.i = idxIn(R.idx, qs.length) ? R.idx : 0;
      if (!atRecap && range(qs.length).some((k) => k > S.i && !isBlank(k))) { S.round = blanks(); S.from = "round"; }
    } catch (e) { S.ans = []; S.self = {}; T.used = 0; S.i = 0; S.round = null; S.from = "seq"; atRecap = false; atAll = paper; atMark = false; }
    // đồng hồ (X7): "Còn 12:30"; còn dưới 2 phút thì chip đổi màu (.warn)
    const remain = () => S.limit - usedNow();
    if (S.limit && !atMark) S.timer = setInterval(() => { const s = remain(), t = el.querySelector("#qzTimer"); if (t) { t.lastElementChild.textContent = L.timeLeft(fmtTime(s)); t.classList.toggle("warn", s < 120); } if (s <= 0) finish(); }, 500);
    /* Giữ lượt đang làm (Phiên UX16; xem đầu file): snap() là lượt lúc này; làm như thi thì lựa chọn đã đủ của câu đang mở lưu như đã trả
       lời (như khi rời câu, nộp bài: leaveCur, X23). save() chỉ khi đã có câu trả lời; drop() khi lượt kết thúc. Lượt "Ôn lại câu sai"
       (retry) không lưu. Trang ẩn thì đồng hồ dừng và lưu; trang hiện lại thì đồng hồ chạy tiếp. quiet(): bỏ đồng hồ, lần lưu 15 giây,
       các sự kiện của trang khi lượt dừng. */
    const canSave = !retry && typeof opts.onSave === "function";
    function snap() {
      const q0 = qs[S.i], cur = exam && !S.recap && !S.all && curFilled() ? (q0.type === "essay" ? { g: String(S.cur).trim(), done: true } : { g: Array.isArray(S.cur) ? S.cur.slice() : S.cur }) : null;
      return Object.assign({
        mode: exam ? "exam" : "practice",
        keys: qs.map((q) => q.key),
        order: qs.map((q) => { const o = orderOf(q); return o ? o.slice() : null; }),
        ans: qs.map((q, i) => {
          const a = cur && i === S.i ? cur : S.ans[i];
          if (!a) return null;
          const o = { g: a.g == null ? null : a.g };
          if (a.done) o.done = true;
          if (S.self[i] && S.self[i].some((v) => v != null)) o.self = S.self[i].slice();
          return o;
        }),
        idx: S.recap ? -1 : S.i, used: Math.round(usedNow()), at: new Date().toISOString()
      }, S.all ? { all: true } : {}); // all: đang ở trang cả đề (UX18; idx vẫn là câu đang làm, để "Về câu đang làm")
    }
    function save() { if (canSave && !S.done && answeredNow()) try { opts.onSave(snap()); } catch (e) { /* không lưu được: lượt vẫn làm tiếp */ } }
    function drop() { if (canSave) try { opts.onSave(null); } catch (e) { /* như trên */ } }
    if (canSave && exam && !atMark) S.autosave = setInterval(save, 15000);
    const onVis = () => { if (S.done) return; if (document.visibilityState === "hidden") { pause(); save(); } else unpause(); };
    const onHide = () => { if (!S.done) { pause(); save(); } };
    const onShow = () => { if (!S.done && document.visibilityState !== "hidden") unpause(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onHide);
    window.addEventListener("pageshow", onShow);
    /* Làm đề bằng bàn phím (Phiên UX21, X60; khung Z1) ở màn câu hỏi (render): câu nhiều lựa chọn (mc, tf) phím 1–9 hoặc A–J chọn lựa
       chọn theo thứ tự đang hiện (chữ A, B… trên ô), rồi focus ô đó; Enter bấm nút chính #qzGo (Kiểm tra, Trả lời, Câu tiếp, Xem gợi ý…)
       ở mọi dạng câu. Enter trên một nút, link đang focus thì giữ việc của trình duyệt (bấm nút đó), trừ ô lựa chọn của câu nhiều lựa chọn
       đã chọn (hay câu đã Kiểm tra): khi đó Enter là nút chính. Giữ phím Enter (lặp) không đi tiếp. Không bắt phím: khi đang gõ trong ô
       nhập (ô điền, ô số, ô tự luận, ô ghi chú báo câu sai: Enter trong ô điền, ô số vẫn là nút chính như trước), có phím Ctrl, Alt, Meta,
       hộp hỏi lại đang mở (#qzFb .confirm, hộp rời trang #leaveBox của app), hộp báo câu sai đang mở, ở màn "Xem lại bài làm", trang cả đề
       (UX18), màn kết quả. Lần gõ phím đầu tiên (trừ phím gõ trong ô nhập) bật kbUsed: câu nhiều lựa chọn có dòng nhỏ #qzKeys "Phím 1–4
       chọn đáp án, Enter để tiếp" (keyHint) dưới các lựa chọn, từ câu đó đến hết lần mở trang; máy cảm ứng không thấy (css/app.css). */
    function keyFor(e) {
      if (S.done || S.recap || S.all || !el.isConnected || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const t = e.target && e.target.closest ? e.target : null;
      if (t && t.closest("input, textarea, select, [contenteditable]")) return;
      const q = qs[S.i], go = el.querySelector("#qzGo");
      if (!q || !go || /^(Shift|Control|Alt|Meta|CapsLock|Dead|Unidentified)$/.test(e.key)) return;
      if (!kbUsed) { kbUsed = true; const hint = el.querySelector("#qzKeys"); if (hint) hint.hidden = false; }
      if (document.querySelector("#leaveBox, [aria-modal='true']") || el.querySelector("#qzFb .confirm, .report-box")) return;
      const choice = q.type === "mc" || q.type === "tf";
      if (e.key === "Enter") {
        const b = t && t.closest("button, a, summary");
        if (b && !(choice && b.matches(".opts .opt") && (S.checked || b.classList.contains("sel")))) return;
        e.preventDefault();
        if (!e.repeat) go.click();
        return;
      }
      if (!choice || S.checked || e.key.length !== 1) return;
      const k = /[1-9]/.test(e.key) ? +e.key - 1 : LET.indexOf(e.key.toUpperCase()), ops = el.querySelectorAll(".opts .opt");
      if (k < 0 || k >= ops.length) return;
      e.preventDefault();
      ops[k].click(); ops[k].focus();
    }
    document.addEventListener("keydown", keyFor);
    function quiet() {
      clearInterval(S.timer); clearInterval(S.autosave);
      document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pagehide", onHide); window.removeEventListener("pageshow", onShow);
      document.removeEventListener("keydown", keyFor);
    }

    function passageHtml(id) {
      const p = passages[id], open = S.psgOpen[id] !== false, n = qs.filter((x) => x.p === id).length;
      return `<details class="psg" data-p="${esc(id)}"${open ? " open" : ""}><summary><span class="grow"><b>${nbNum(esc(p.title || L.psgTitle))}</b><span class="small muted">${L.psgFor(n)}</span></span><span class="psg-t small">${open ? L.psgHide : L.psgShow}</span></summary>
        <div class="psg-body">${p.text ? `<div class="psg-text">${nbNum(esc(p.text))}</div>` : ""}${fig(p.svg)}</div></details>`;
    }
    function body(q) {
      const qcls = "qtext" + (String(q.q).length > 160 ? " long" : ""); // đoạn văn đọc hiểu dài: chữ thường, dễ đọc hơn
      const stem = `<div class="${qcls}">${nbNum(esc(q.q))}</div>${fig(q.svg)}`;
      switch (q.type) {
        case "fill": {
          const parts = nbNum(esc(q.q)).split("___");
          // mọi đáp án là số không âm: mở bàn phím số trên điện thoại (UX1). Có đáp án âm (L30): bàn phím số thập phân của iPhone
          // không có dấu trừ, nên dùng bàn phím thường và nhắc cách gõ dưới câu, như bài ôn dạng trang.
          const neg = (q.ans || []).some(isNeg), numeric = (q.ans || []).length && q.ans.every(isNum) && !neg;
          // Ô rộng theo chữ con đã gõ (Phiên UX31, X110; css/app.css .blank, growBlank): câu trả lời dài hơn một hàng (viết lại câu tiếng Anh, tới 36
          // kí tự) thì xuống dòng trong ô nên thấy đủ để soát lại; textarea một hàng, Enter vẫn là nút chính (enterkeyhint: bàn phím điện thoại hiện phím "Đi"
          // như ô một dòng, không phải phím xuống dòng).
          return `<div class="${qcls}">${parts[0]}<textarea class="blank" id="qzFill" rows="1" enterkeyhint="go" autocomplete="off" spellcheck="false" aria-label="${L.fillAria}"${numeric ? ' inputmode="decimal"' : ""}></textarea>${parts.slice(1).join("___")}</div>${fig(q.svg)}${neg ? `<p class="small muted">${L.negHint}</p>` : ""}`;
        }
        case "num":
          // bàn phím số thập phân của iPhone không có "-" và "/": nút ± và nút "/" (L29) cạnh ô; nút "/" có ở mọi câu, để không lộ đáp án là phân số
          return `${stem}
            <div class="num-row"><button type="button" class="btn ghost" id="qzSign" aria-label="${L.numSign}">±</button><button type="button" class="btn ghost" id="qzSlash" aria-label="${L.numSlash}">/</button><input class="num-in" id="qzNum" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="${L.numAria}">${q.unit ? `<span class="num-unit">${esc(q.unit)}</span>` : ""}</div>
            <p class="small muted">${L.numHint}</p>`;
        case "tf4":
          return `${stem}
            <div class="tf4">${q.o.map((s, i) => `<div class="tf4-row" data-i="${i}"><div class="tf4-s"><b>${ABCD[i]})</b> ${nbNum(esc(s))}</div>
              <div class="tf4-b" role="group" aria-label="${L.tf4Group(ABCD[i])}"><button type="button" class="opt" data-i="${i}" data-v="1" aria-pressed="false">${L.tfYes}</button><button type="button" class="opt" data-i="${i}" data-v="0" aria-pressed="false">${L.tfNo}</button></div></div>`).join("")}</div>`;
        case "match": // hai cột xếp trên dưới ở mọi cỡ màn: nhãn "Cột trái", "Cột phải" để câu hỏi "ở cột trái…" đọc được (Phiên 9af, L65)
          return `${stem}
            <div class="mt-l" role="group" aria-labelledby="qzColL"><div class="small muted" id="qzColL">${L.mtCols[0]}</div>${q.l.map((s, i) => `<button type="button" class="mt-li" data-i="${i}"><span class="k">${i + 1}</span><span class="grow"><span>${nbNum(esc(s))}</span><span class="mt-to small"></span></span></button>`).join("")}</div>
            <div class="label" id="qzHint" aria-live="polite"></div>
            <div class="mt-r" role="group" aria-labelledby="qzColR"><div class="small muted" id="qzColR">${L.mtCols[1]}</div>${q.rOrder.map((ri, k) => `<button type="button" class="opt mt-ri" data-r="${ri}"><span class="k">${LET[k]}</span><span class="grow"><span>${nbNum(esc(q.r[ri]))}</span></span><span class="mt-n"></span></button>`).join("")}</div>`;
        case "order":
          return `${stem}
            <div class="label">${L.orderYours}</div><ol class="ord-seq" id="qzSeq"></ol>
            <div class="label" id="qzHint" aria-live="polite"></div>
            <div class="ord-pool">${q.pOrder.map((k) => `<button type="button" class="opt ord-p" data-k="${k}"><span>${nbNum(esc(q.o[k]))}</span></button>`).join("")}</div>`;
        case "essay":
          return `${stem}
            <textarea class="essay-in" id="qzEssay" aria-label="${L.essayAria}" placeholder="${L.essayPh}"></textarea>
            <p class="small muted">${L.essayNote} ${exam ? L.essayExam : L.essayPractice}</p>`;
        default: {
          const wide = q.o.some((o) => String(o).length > 22);
          return `${stem}
            <div class="opts${wide ? " wide" : ""}">${q.order.map((oi, k) => `<button class="opt" data-o="${oi}"><span class="k">${LET[k]}</span><span>${nbNum(esc(q.o[oi]))}</span></button>`).join("")}</div>`;
        }
      }
    }
    /* Ô điền ở trình duyệt chưa có field-sizing: content (Safari trước 26.2, Firefox): đo chữ bằng canvas rồi đặt chiều rộng (css giữ ít nhất 9.2rem,
       nhiều nhất hết hàng) và chiều cao theo số dòng. Không theo đáp án, nên không lộ độ dài. */
    function growBlank(t) {
      if (!t || t.tagName !== "TEXTAREA" || (window.CSS && CSS.supports && CSS.supports("field-sizing", "content"))) return;
      const cs = getComputedStyle(t), c = document.createElement("canvas").getContext("2d");
      c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      t.style.width = Math.ceil(c.measureText(t.value).width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) + 4 + "px"; // 4: chỗ cho con trỏ
      t.style.height = "auto"; t.style.height = t.scrollHeight + t.offsetHeight - t.clientHeight + "px";
    }
    const blank = (q) => (q.type === "tf4" ? [null, null, null, null] : q.type === "match" ? q.l.map(() => null) : q.type === "order" ? [] : q.type === "fill" || q.type === "num" || q.type === "essay" ? "" : null);
    const filled = (q, c) => (q.type === "tf4" || q.type === "match" ? c.every((v) => v != null) : q.type === "order" ? c.length === q.o.length : q.type === "essay" ? true : c != null && String(c).trim() !== "");
    const NEED = { tf4: L.needTf4, match: L.needMatch, order: L.needOrder };
    function rubricHtml(i) {
      const q = qs[i], picks = S.self[i] || (S.self[i] = q.rubric.map(() => null));
      return `<div class="rubric" data-q="${i}"><div class="label">${L.rubricHead(N(rubricMax(q)), rubricMax(q))}</div>
        ${q.rubric.map((c, j) => `<div class="rb-row"><div>${nbNum(esc(c.c))} <span class="small muted">${L.rubricPts(N(c.p), c.p)}</span></div>
          <div class="rb-b" role="group" aria-label="${esc(c.c)}">${levels(c.p, L).map(([v, nm]) => `<button type="button" class="opt" data-j="${j}" data-v="${v}" aria-pressed="${picks[j] === v}"><span>${nm}</span><b>${N(v)}</b></button>`).join("")}</div></div>`).join("")}
        <div class="rb-sum" aria-live="polite">${sumText(i)}</div></div>`;
    }
    function selfSum(i) { const p = S.self[i]; return p && p.every((v) => v != null) ? { got: p.reduce((a, v) => a + v, 0), max: rubricMax(qs[i]) } : null; }
    function sumText(i) { const s = selfSum(i); return s ? L.selfSum(N(s.got), N(s.max), s.max) : L.selfPick; }
    /* Câu tự luận trong lịch sử câu (onMarks): 0 (sai) khi đã tự chấm đủ các ý mà được dưới một nửa số điểm, còn lại 1; chưa tự chấm
       thì không biết đúng sai nên không tính là sai. Ngưỡng là một nửa, không phải đủ điểm như câu chấm tự động: tự chấm "Một phần" ở
       một ý là thường gặp, lấy đủ điểm thì câu tự luận hay bị rút lại. */
    const essayMark = (i) => { const s = selfSum(i); return s && s.got * 2 < s.max ? 0 : 1; };
    function wireRubric(root, onPick) {
      root.querySelectorAll(".rubric .opt").forEach((b) => (b.onclick = () => {
        const box = b.closest(".rubric"), i = +box.dataset.q, j = +b.dataset.j;
        S.self[i][j] = +b.dataset.v;
        box.querySelectorAll(`.opt[data-j="${j}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b));
        box.querySelector(".rb-sum").innerHTML = sumText(i);
        if (onPick) onPick();
      }));
    }
    /* Lời giải của câu tự luận kèm nhãn "Gợi ý:" (Phiên 9ai, L68): sau Xem gợi ý khi ôn luyện (reveal), câu xem lại ở màn kết quả (revBody), khối
       tự chấm sau khi nộp (essayPanel). Lời giải đã tự có nhãn (ownLabel) thì không in nhãn của app. Khối chấm từng bài #qzMark không có nhãn:
       lời giải nằm trong details "Xem gợi ý". */
    const guideHtml = (q) => `<div class="expl pre">${ownLabel(q.x) ? "" : `<b>${L.guide}</b> `}${nbNum(esc(q.x || L.noGuide))}</div>`;
    /* Link "Báo câu này sai" dưới lời giải và hộp chọn lí do mở ngay bên dưới (xem đầu file). Chỉ có khi app đưa opts.onReport.
       h.reported: mã các câu đã báo trong lần mở đề này (giữ qua "Làm lại"); opts.reported: đã báo từ trước (kho dữ liệu). */
    const canReport = typeof opts.onReport === "function";
    const reportedQ = (q) => h.reported.has(q.key) || !!(opts.reported && opts.reported(q));
    const reportHtml = (q) => (!canReport ? "" : `<div class="rp"><button type="button" class="linkbtn rp-link" data-k="${esc(q.key)}" aria-expanded="false"${reportedQ(q) ? " disabled" : ""}>${FLAG}<span>${reportedQ(q) ? L.rpDone : L.rpLink}</span></button><div class="rp-area"></div></div>`);
    function wireReport(root) {
      if (!canReport) return;
      root.querySelectorAll(".rp-link").forEach((btn) => (btn.onclick = () => {
        const q = qs.find((x) => x.key === btn.dataset.k), area = btn.nextElementSibling;
        if (!q || btn.disabled) return;
        const close = () => { area.innerHTML = ""; btn.setAttribute("aria-expanded", "false"); };
        if (area.firstChild) { close(); return; }
        btn.setAttribute("aria-expanded", "true");
        area.innerHTML = `<form class="report-box" autocomplete="off"><b>${L.rpHead}</b>
          <div class="rsn" role="group" aria-label="${L.rpReason}">${REASONS.map(([k]) => `<button type="button" class="opt" data-r="${k}" aria-pressed="false"><span>${L.reasons[k]}</span></button>`).join("")}</div>
          <label class="field"><span>${L.rpNote} <span class="opt-note">${L.rpNoteOpt}</span></span><textarea class="report-note" maxlength="200" rows="3" placeholder="${L.rpNotePh}"></textarea></label>
          <div class="rp-err" aria-live="assertive"></div>
          <div class="row"><button type="submit" class="btn main sm">${L.rpSend}</button><button type="button" class="btn ghost sm rp-no">${L.rpCancel}</button></div></form>`;
        const form = area.firstElementChild, err = form.querySelector(".rp-err"), btns = () => form.querySelectorAll("button");
        let reason = "";
        form.querySelectorAll(".rsn .opt").forEach((b) => (b.onclick = () => { reason = b.dataset.r; form.querySelectorAll(".rsn .opt").forEach((x) => x.setAttribute("aria-pressed", x === b)); err.innerHTML = ""; }));
        form.querySelector(".rp-no").onclick = close;
        form.onsubmit = async (ev) => {
          ev.preventDefault();
          if (!reason) { err.innerHTML = `<div class="fb bad">${L.rpNeed}</div>`; return; }
          const note = form.querySelector(".report-note").value.trim().slice(0, 200);
          btns().forEach((b) => (b.disabled = true));
          try {
            await opts.onReport(q, { reason, note });
            h.reported.add(q.key);
            area.innerHTML = `<div class="fb ok rp-done">${opts.reportLocal ? L.rpThanksLocal : L.rpThanks}</div>`;
            btn.disabled = true; btn.setAttribute("aria-expanded", "false"); btn.querySelector("span").textContent = L.rpDone;
            // câu tự luận ở màn kết quả có link ở cả hộp #qzPeek (UX11) và mục tự chấm: báo xong thì tắt cả hai
            el.querySelectorAll(".rp-link").forEach((x) => { if (x !== btn && x.dataset.k === q.key) { x.disabled = true; x.querySelector("span").textContent = L.rpDone; } });
          } catch (e) {
            if (!form.isConnected) return;
            // đề Tiếng Anh: lỗi do kho trả về là tiếng Việt, thay bằng một câu chung tiếng Anh
            err.innerHTML = `<div class="fb bad">${esc((lang === "vi" && e && e.message) || L.rpFail)}</div>`;
            btns().forEach((b) => (b.disabled = false));
          }
        };
        form.querySelector(".rsn .opt").focus({ preventScroll: true });
        area.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }));
    }

    /* Bảng số câu (L39): mỗi câu một ô (số câu và dấu trạng thái), ô đang làm có vòng ngoài và aria-current; dưới bảng là dòng chú thích
       chỉ ghi các trạng thái đang có: mục 0 câu không ghi, kể cả "Chưa làm" (X29); "Đang làm" khi bảng mở trên một câu. Mẫu ô ở chú thích
       có dấu trong một thẻ <i> như ô thật (X28), nên dấu đứng và cùng màu với dấu trong ô. Bấm ô thì tới câu đó (goTo). */
    const timerHtml = () => (S.limit ? `<span class="chip timer${remain() < 120 ? " warn" : ""}" id="qzTimer" role="timer" aria-label="${L.timeAria}">${CLOCK}<span>${L.timeLeft(fmtTime(remain()))}</span></span>` : "");
    const cellsHtml = (cur) => `<div class="qz-cells" role="group" aria-label="${L.gridAria}">${qs.map((q, i) => { const st = stOf(i), on = i === cur;
      return `<button type="button" class="qz-cell st-${st}${on ? " cur" : ""}" data-i="${i}" aria-label="${L.cellAria(i + 1, L.stAria[st], on)}"${on ? ' aria-current="step"' : ""}><b>${i + 1}</b><i aria-hidden="true">${MARK[st] || ""}</i></button>`; }).join("")}</div>`;
    const keyHtml = (cur) => {
      const cnt = {}; qs.forEach((q, i) => { const st = stOf(i); cnt[st] = (cnt[st] || 0) + 1; });
      const items = ["blank", "skip", "ans", "done", "ok", "bad"].filter((st) => cnt[st]).map((st) => `<span><i class="qz-cell st-${st}" aria-hidden="true"><i>${MARK[st] || ""}</i></i>${L.stKey[st]} (${cnt[st]})</span>`);
      if (cur >= 0) items.push(`<span><i class="qz-cell cur" aria-hidden="true"></i>${L.stKey.cur}</span>`);
      return `<p class="qz-key small muted">${items.join("")}</p>`;
    };
    const wireCells = (root, onSame) => root.querySelectorAll(".qz-cell[data-i]").forEach((b) => (b.onclick = () => { const i = +b.dataset.i; if (!S.recap && i === S.i) { if (onSame) onSame(); return; } goTo(i); }));
    // câu sẽ tới khi đi tiếp từ câu đang mở ("Trả lời", "Câu tiếp", "Bỏ qua"); -1: về màn "Xem lại bài làm" hoặc ra kết quả
    const nextIdx = () => {
      if (S.from === "recap") return -1;
      if (S.from === "round") { const j = S.round.find((k) => k > S.i && isBlank(k)); return j == null ? -1 : j; }
      return S.i + 1 < qs.length ? S.i + 1 : -1;
    };
    // nút đi tiếp sau Kiểm tra ghi tên màn sẽ tới (X25): "Câu tiếp", "Xem lại bài làm" (còn câu trống) hoặc "Xem kết quả"
    const nextLabel = () => (nextIdx() >= 0 ? L.next : blanks().length ? L.backRecap : L.seeResults);
    // ghi câu trả lời của câu đang mở theo lựa chọn hiện có (làm như thi: "Trả lời", rời câu bằng bảng, nộp bài; ôn luyện: Kiểm tra)
    function record(q) {
      if (q.type === "essay") { S.ans[S.i] = { q, g: String(S.cur).trim(), done: true }; return; }
      const g = Array.isArray(S.cur) ? S.cur.slice() : S.cur, pts = score(q, g);
      S.ans[S.i] = { q, g, pts, ok: pts === 1 };
    }
    // rời câu đang mở không qua nút (bảng số câu, nộp bài, hết giờ; X23): làm như thi ghi lựa chọn đã đủ như bấm "Trả lời", chưa đủ thì giữ
    // câu trả lời cũ; ôn luyện bỏ lựa chọn chưa Kiểm tra (câu giữ trạng thái cũ)
    function leaveCur() { if (exam && !S.recap && !S.all && !S.checked && curFilled()) record(qs[S.i]); }
    function goTo(i) { leaveCur(); S.i = i; render(); }

    function render() {
      const q = qs[S.i], prev = S.ans[S.i], st = stOf(S.i);
      // câu đã trả lời (làm như thi) hoặc đã Kiểm tra (ôn luyện) mở lại từ bảng số câu: vẽ sẵn câu trả lời cũ; làm như thi sửa được,
      // ôn luyện chỉ xem lại (như ngay sau Kiểm tra); không có nút "Bỏ qua"
      const reopen = st !== "blank" && st !== "skip";
      S.cur = reopen ? (Array.isArray(prev.g) ? prev.g.slice() : prev.g) : blank(q); S.checked = false; S.recap = false; S.all = false;
      const inRound = S.from === "round" && S.round.includes(S.i) && !reopen;
      // nhãn trên câu (môn · chủ đề · cách làm) là chữ lấy từ dữ liệu: .label.as-is giữ đúng chữ hoa, chữ thường ("y = ax²"; Phiên UX17, X55),
      // như nhãn đầu màn kết quả (tên đề · cách làm); từ Phiên UX26 (X81) mọi .label viết thường, lớp as-is không còn kiểu riêng.
      // Đề tính điểm, làm như thi (Phiên UX31, X116): phần và điểm của câu thay môn và chủ đề ("Phần II · 1 điểm · Đúng hay sai? …"): đề thật không ghi
      // chủ đề (gợi ý cách làm), con cần biết câu thuộc phần nào, mấy điểm để chia thời gian. Ôn luyện, "Ôn lại câu sai", đề khác giữ môn, chủ đề.
      const tag = exam && scored ? [partShort(q.part), ptOf(q) ? L.ptLabel(N(ptOf(q)), ptOf(q)) : ""] : [subj, q.topic];
      el.innerHTML = `<div class="stack"${LANG}>
        <div class="row between qz-top">${exam ? "" : `<button class="linkbtn" id="qzExit">${L.exit}</button>`}
          <div class="row">${timerHtml()}<button type="button" class="btn ghost sm qz-prog" id="qzProg" aria-expanded="false" aria-controls="qzGrid"><span>${L.progress(S.i + 1, qs.length)}</span>${CHEV}</button></div>
          ${exam ? `<button class="btn ghost sm" id="qzSubmit">${L.submit}</button>` : ""}</div>
        <section class="panel qz-grid" id="qzGrid" hidden></section>
        <div class="bar" aria-hidden="true"><i style="width:${((qs.length - blanks().length) / qs.length) * 100}%"></i></div>
        ${q.p && passages[q.p] ? passageHtml(q.p) : ""}
        <section class="qcard">
          ${inRound ? `<span class="tag warn qz-left">${L.leftTag(S.round.indexOf(S.i) + 1, S.round.length)}</span>` : ""}
          <div class="label as-is">${nb(nbNum(esc(tag.concat(INSTR[q.type]).filter(Boolean).join(" · "))))}</div>
          ${body(q)}
          ${q.type === "mc" || q.type === "tf" ? `<p class="small muted key-hint" id="qzKeys"${kbUsed ? "" : " hidden"}>${L.keyHint(q.o.length)}</p>` : ""}
          ${exam && reopen ? `<p class="small muted" id="qzEditNote">${L.editNote}</p>` : ""}
          <div id="qzFb" aria-live="polite"></div>
        </section>
        <div class="row between qz-nav">${reopen ? "" : `<button class="btn ghost" id="qzSkip">${L.skip}</button>`}<button class="btn main" id="qzGo">${exam ? L.answer : q.type === "essay" ? L.seeGuide : L.check}</button></div>
      </div>`;
      const $ = (s) => el.querySelector(s), $$ = (s) => el.querySelectorAll(s), go = $("#qzGo"), fb = $("#qzFb");
      // nút "Câu 9/25" mở, đóng bảng số câu ngay dưới hàng trên cùng; mỗi lần mở vẽ lại bảng theo trạng thái hiện tại. Đề tính điểm có câu
      // tự luận, làm như thi (UX18): cuối bảng có link #qzAll "Xem cả đề" (lựa chọn đã đủ của câu đang mở được ghi như khi rời câu bằng bảng)
      const grid = $("#qzGrid"), prog = $("#qzProg");
      const showGrid = (open) => {
        if (open) {
          grid.innerHTML = cellsHtml(S.i) + keyHtml(S.i) + (allOn ? `<button type="button" class="linkbtn" id="qzAll">${L.allBtn}</button>` : "");
          wireCells(grid, () => showGrid(false));
          if (allOn) grid.querySelector("#qzAll").onclick = () => { leaveCur(); renderAll(); };
        }
        grid.hidden = !open; prog.setAttribute("aria-expanded", open);
      };
      prog.onclick = () => showGrid(grid.hidden);
      const ps = $(".psg");
      if (ps) ps.addEventListener("toggle", () => { S.psgOpen[ps.dataset.p] = ps.open; ps.querySelector(".psg-t").textContent = ps.open ? L.psgHide : L.psgShow; });
      if (q.type === "mc" || q.type === "tf") $$(".opt").forEach((b) => (b.onclick = () => { if (S.checked) return; $$(".opt").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); S.cur = +b.dataset.o; }));
      const inp = $("#qzFill") || $("#qzNum");
      if (inp) {
        // chữ dán có xuống dòng thì nối thành một dòng; Enter không xuống dòng mà bấm nút chính, như ô một dòng
        inp.oninput = () => { if (/\n/.test(inp.value)) inp.value = inp.value.replace(/\s*\n\s*/g, " "); S.cur = inp.value; growBlank(inp); };
        inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); go.click(); } };
        setTimeout(() => inp.focus({ preventScroll: true }), 50);
      }
      if ($("#qzSign")) $("#qzSign").onclick = () => { if (S.checked) return; const v = inp.value.trim(); inp.value = /^[-−–]/.test(v) ? v.replace(/^[-−–]\s*/, "") : "-" + v; S.cur = inp.value; inp.focus({ preventScroll: true }); };
      // nút "/" (L29): thêm "/" vào chỗ con trỏ (ô đã có "/" thì thôi), rồi trả focus về ô như nút ±
      if ($("#qzSlash")) $("#qzSlash").onclick = () => {
        if (S.checked) return;
        const v = inp.value, a = inp.selectionStart == null ? v.length : inp.selectionStart, b = inp.selectionEnd == null ? a : inp.selectionEnd;
        inp.focus({ preventScroll: true });
        if (v.includes("/")) return;
        inp.value = v.slice(0, a) + "/" + v.slice(b); inp.setSelectionRange(a + 1, a + 1); S.cur = inp.value;
      };
      if ($("#qzEssay")) $("#qzEssay").oninput = (e) => (S.cur = e.target.value);
      if (q.type === "tf4") $$(".tf4 .opt").forEach((b) => (b.onclick = () => {
        if (S.checked) return;
        const i = +b.dataset.i; S.cur[i] = b.dataset.v === "1";
        $$(`.tf4 .opt[data-i="${i}"]`).forEach((x) => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); });
      }));
      /* Nối cột: chạm một ô bên trái (đang chọn), rồi chạm ô bên phải để nối. Chạm lại ô bên phải đang nối thì bỏ nối.
         Một ô bên phải chỉ nối với một ô bên trái: nối sang ô khác thì bỏ nối cũ. Nối xong tự chuyển sang ô chưa nối tiếp theo. */
      let act = q.type === "match" && reopen ? (S.cur.includes(null) ? S.cur.indexOf(null) : null) : 0;
      const paintMatch = () => {
        $$(".mt-li").forEach((b) => {
          const i = +b.dataset.i, ri = S.cur[i], k = ri == null ? -1 : q.rOrder.indexOf(ri);
          b.classList.toggle("on", i === act && !S.checked); b.setAttribute("aria-pressed", i === act && !S.checked);
          if (!S.checked) b.querySelector(".mt-to").innerHTML = k < 0 ? L.mtNone : `→ ${LET[k]}. ${nbNum(esc(q.r[ri]))}`;
        });
        $$(".mt-ri").forEach((b) => { const i = S.cur.indexOf(+b.dataset.r); b.classList.toggle("sel", i >= 0); b.querySelector(".mt-n").textContent = i >= 0 ? L.mtItem(i + 1) : ""; });
        if (!S.checked) $("#qzHint").textContent = act == null ? L.mtDone : L.mtPick(act + 1);
      };
      if (q.type === "match") {
        $$(".mt-li").forEach((b) => (b.onclick = () => { if (S.checked) return; act = +b.dataset.i; paintMatch(); }));
        $$(".mt-ri").forEach((b) => (b.onclick = () => {
          if (S.checked || act == null) return;
          const ri = +b.dataset.r;
          if (S.cur[act] === ri) S.cur[act] = null;
          else { const o = S.cur.indexOf(ri); if (o >= 0) S.cur[o] = null; S.cur[act] = ri; const n = q.l.length; act = [...range(n).slice(act + 1), ...range(act + 1)].find((i) => S.cur[i] == null); if (act === undefined) act = null; }
          paintMatch();
        }));
        paintMatch();
      }
      /* Sắp xếp: chạm lần lượt các ô bên dưới theo thứ tự đúng; chạm một ô đã xếp thì ô đó trở lại bên dưới. */
      const paintOrder = () => {
        $("#qzSeq").innerHTML = S.cur.map((k, n) => `<li><button type="button" class="opt ord-s" data-k="${k}"${S.checked ? " disabled" : ` aria-label="${L.ordRemove(n + 1, esc(q.o[k]))}"`}><span class="k">${n + 1}</span><span class="grow"><span>${nbNum(esc(q.o[k]))}</span></span>${S.checked ? "" : `<span aria-hidden="true">✕</span>`}</button></li>`).join("")
          + (S.cur.length < q.o.length ? `<li class="ord-empty">${S.cur.length + 1}</li>` : "");
        $$(".ord-p").forEach((b) => (b.hidden = S.cur.includes(+b.dataset.k)));
        $("#qzHint").textContent = S.cur.length < q.o.length ? L.ordTap(S.cur.length + 1) : L.ordDone;
        $$(".ord-s").forEach((b) => (b.onclick = () => { if (S.checked) return; S.cur = S.cur.filter((k) => k !== +b.dataset.k); paintOrder(); }));
      };
      if (q.type === "order") { $$(".ord-p").forEach((b) => (b.onclick = () => { if (S.checked) return; S.cur.push(+b.dataset.k); paintOrder(); })); paintOrder(); }

      $(exam ? "#qzSubmit" : "#qzExit").onclick = confirmExit; // làm như thi: nút "Nộp bài" (X6), vẫn hỏi lại như "← Thoát"
      if ($("#qzSkip")) $("#qzSkip").onclick = () => { S.ans[S.i] = { q, g: null, ok: false, pts: 0 }; next(); };
      go.onclick = () => {
        if (S.checked) { next(); return; }
        // câu đã trả lời mở lại (làm như thi) không có "Bỏ qua": lỗi không kèm đuôi "hoặc bấm Bỏ qua nhé."
        if (!filled(q, S.cur)) { fb.innerHTML = `<div class="fb bad">${NEED[q.type] || L.needAnswer}${reopen ? "." : L.needTail}</div>`; return; }
        record(q);
        if (exam) { next(); return; }
        reveal(); save();
      };
      /* Phần sau Kiểm tra (ôn luyện), theo câu trả lời đã ghi ở S.ans[S.i]: ẩn hẳn "Bỏ qua" (X8), nút đi tiếp ghi tên màn sẽ tới (X25),
         đánh dấu ô đúng, sai, khóa ô, đáp án, lời giải, link báo câu sai. Dùng cho câu vừa Kiểm tra và câu đã Kiểm tra mở lại từ bảng số câu. */
      function reveal() {
        const a = S.ans[S.i], g = a.g, pts = a.pts;
        S.checked = true; go.textContent = nextLabel(); if ($("#qzSkip")) $("#qzSkip").hidden = true;
        // sau Kiểm tra không có dòng phím (Phiên UX18b, X91): phím số không đổi được đáp án nữa; Enter vẫn sang câu tiếp như nút chính
        if ($("#qzKeys")) $("#qzKeys").remove();
        if (q.type === "essay") {
          $("#qzEssay").readOnly = true;
          fb.innerHTML = `${guideHtml(q)}${rubricHtml(S.i)}${reportHtml(q)}`;
          wireRubric(fb, save); wireReport(fb);
          return;
        }
        let msg = "";
        if (q.type === "mc" || q.type === "tf") $$(".opt").forEach((b) => { const o = +b.dataset.o; if (o === q.a) b.classList.add("right"); else if (b.classList.contains("sel")) b.classList.add("wrong"); });
        if (q.type === "tf4") {
          $$(".tf4 .opt").forEach((b) => { const i = +b.dataset.i, v = b.dataset.v === "1"; if (v === q.a[i]) b.classList.add("right"); else if (g[i] === v) b.classList.add("wrong"); b.disabled = true; });
          const k = hits(q, g);
          msg = k === 4 ? L.tf4All : L.tf4Part(k, ...ptsOf(q, pts)) + ".";
        }
        if (q.type === "match") {
          paintMatch();
          $$(".mt-li").forEach((b) => { const i = +b.dataset.i, ok = g[i] === i; b.classList.add(ok ? "right" : "wrong"); b.disabled = true;
            b.querySelector(".mt-to").innerHTML = nbNum(esc((ok ? "→ " : L.mtWrong(q.r[g[i]])) + q.r[i])); });
          $$(".mt-ri").forEach((b) => (b.disabled = true));
          $("#qzHint").textContent = "";
          const k = hits(q, g);
          msg = k === q.l.length ? L.mtAll : L.mtPart(k, q.l.length, ...ptsOf(q, pts)) + ".";
        }
        if (q.type === "order") {
          paintOrder();
          $$(".ord-s").forEach((b, n) => b.classList.add(+b.dataset.k === n ? "right" : "wrong"));
          $("#qzHint").textContent = "";
        }
        if (inp) inp.readOnly = true;
        const ans = q.type === "order" ? `<ol class="ord-ans">${q.o.map((s) => `<li>${nbNum(esc(s))}</li>`).join("")}</ol>` : q.type === "tf4" || q.type === "match" ? "" : `<span>${L.ansLabel} <b>${nbNum(esc(correctText(q, L)))}</b></span>`;
        fb.innerHTML = (pts === 1 ? `<div class="fb ok">${msg || L.right}</div>` : `<div class="fb bad">${msg || L.wrong}${ans ? ` ${q.type === "order" ? `<span>${L.ordRight}</span>` : ""}${ans}` : ""}</div>`) + (q.x ? `<div class="expl">${nbNum(esc(q.x))}</div>` : "") + reportHtml(q);
        wireReport(fb);
      }
      if (reopen) { // vẽ sẵn câu trả lời cũ (nối cột, sắp xếp đã vẽ theo S.cur ở trên)
        if (q.type === "mc" || q.type === "tf") $$(".opt").forEach((b) => b.classList.toggle("sel", +b.dataset.o === S.cur));
        if (inp) { inp.value = S.cur == null ? "" : S.cur; growBlank(inp); }
        if ($("#qzEssay")) $("#qzEssay").value = S.cur || "";
        if (q.type === "tf4") $$(".tf4 .opt").forEach((b) => { const on = S.cur[+b.dataset.i] === (b.dataset.v === "1"); b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
        if (!exam) reveal();
      }
      window.scrollTo(0, 0);
      save();
    }
    /* Màn "Xem lại bài làm" (#qzRecap, L38; X21: không dùng #qzReview, id của mục "Câu cần xem lại" ở màn kết quả) vẫn thuộc lượt đang
       làm: đồng hồ chạy tiếp, chế độ tập trung giữ nguyên, rời trang vẫn hỏi. Hiện khi đi qua câu cuối mà còn câu trống (làm như thi: cả
       khi đã làm hết, trước khi nộp). Bảng số câu hiện sẵn, bấm ô thì tới câu đó (xong câu thì về lại đây). Dòng dưới tiêu đề: ôn luyện
       "Bạn còn 5 câu chưa làm."; làm như thi đếm riêng câu tự luận như leftAsk (Phiên UX29, X95): "Bạn còn 3 câu chưa làm. 2 câu tự luận:
       bạn chấm ngay sau khi nộp, …", chỉ còn câu tự luận thì chỉ có câu sau; "Làm tiếp N câu" vẫn là mọi câu còn trống. Nút cuối màn là lối ra duy
       nhất (X24): còn câu trống thì "Nộp bài"/"Xem kết quả" hỏi lại "Còn N câu chưa làm, sẽ tính là sai." (ôn luyện ghi các câu đó như
       câu bỏ qua rồi finish()); chưa trả lời câu nào thì hỏi "Thoát đề?" như confirmExit; làm như thi đã làm hết thì "Nộp bài" nộp ngay. */
    function recap() {
      S.recap = true; S.all = false; S.from = "recap";
      const left = blanks(), n = left.length, [a, e] = exam ? leftCount() : [n, 0];
      const line = n ? [a ? L.recapLeft(a) : "", e ? L.essayLeft(e) : ""].filter(Boolean).join(" ") : L.recapAll(qs.length);
      el.innerHTML = `<div class="stack"${LANG}>
        ${S.limit ? `<div class="row between qz-top"><div class="row">${timerHtml()}</div></div>` : ""}
        <section class="panel qz-grid qz-recap" id="qzRecap">
          <h2>${L.recapHead}</h2>
          <p>${line}</p>
          ${cellsHtml(-1)}${keyHtml(-1)}
        </section>
        <div class="row between qz-nav">${n ? `<button class="btn ghost" id="qzEnd">${exam ? L.submit : L.seeResults}</button><button class="btn main" id="qzMore">${L.doLeft(n)}</button>` : `<button class="btn main" id="qzEnd">${L.submit}</button>`}</div>
        <div id="qzFb" aria-live="polite"></div>
      </div>`;
      wireCells(el);
      // vòng làm tiếp: chỉ các câu còn trống lúc này, theo số câu; bỏ qua lần nữa thì câu vẫn còn trống; hết vòng thì về lại màn này
      if (n) el.querySelector("#qzMore").onclick = () => { S.round = blanks(); S.from = "round"; S.i = S.round[0]; render(); };
      el.querySelector("#qzEnd").onclick = () => {
        if (!answered()) { confirmExit(); return; }
        if (!n) { finish(); return; }
        const fb = el.querySelector("#qzFb");
        fb.innerHTML = `<div class="confirm"><div>${exam ? leftAsk() : L.leftWarn(n)}</div><div class="row"><button class="btn danger" id="qzYes">${exam ? L.submit : L.seeResults}</button><button class="btn ghost" id="qzNo">${L.keepGoing}</button></div></div>`;
        fb.querySelector("#qzYes").onclick = () => { if (!exam) left.forEach((i) => { if (isBlank(i)) S.ans[i] = { q: qs[i], g: null, ok: false, pts: 0 }; }); finish(); };
        fb.querySelector("#qzNo").onclick = () => (fb.innerHTML = "");
        fb.querySelector("#qzNo").focus({ preventScroll: true });
        fb.firstElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      window.scrollTo(0, 0);
      save();
    }
    /* Lời hỏi khi nộp bài (làm như thi; Phiên UX18, X56, khung W2): câu còn trống đếm riêng hai loại, không tính câu đang mở có lựa chọn đã
       đủ (nộp thì ghi): câu chấm tự động "Còn 1 câu chưa làm, sẽ tính là sai." (leftWarn), câu tự luận "4 câu tự luận: bạn chấm ngay sau khi
       nộp, theo thang điểm của từng ý." (essayLeft; tự chấm ở màn kết quả, không tính là sai). Đề không có câu tự luận: như trước UX18. */
    // [số câu chấm tự động còn trống, số câu tự luận còn trống]; cũng là h.left() cho hộp rời trang của app (Phiên UX18b, X78)
    function leftCount() {
      const b = blanks().filter((i) => !(i === S.i && pending())), e = b.filter((i) => qs[i].type === "essay").length;
      return [b.length - e, e];
    }
    function leftAsk() {
      const [a, e] = leftCount();
      return [a ? L.leftWarn(a) : "", e ? L.essayLeft(e) : ""].filter(Boolean).join(" ");
    }
    /* Trang cả đề (Phiên UX18, X56; khung W1): đọc cả đề theo thứ tự, không có ô trả lời. Đầu trang .all-head: tên đề (.label.as-is) và dòng
       "7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài." (đề có câu chấm tự động: chỉ câu đầu; số bài đếm theo phần). Câu
       cùng phần đứng liền nhau, cùng đoạn chung (hay cùng không có) là một thẻ section.all-part (allCards). Mọi thẻ cùng kiểu tiêu đề (Phiên UX31,
       X111; cardHead): h3 là tên phần, "(2 điểm)" chữ mờ là điểm cả phần; phần nối sang thẻ sau thì thẻ đó ghi "(tiếp)"; dòng dưới p.all-src là tên
       văn bản của đoạn chung (srcOf; "Bài 1 (1,5 điểm)" chỉ nhắc lại số bài thì bỏ). Rồi đoạn chung, hình. Mỗi câu .all-q: đề bài kèm điểm của câu
       (chữ nhỏ muted), hình, các phương án (trắc nghiệm, đúng/sai 4 ý, nối cột, sắp xếp: theo thứ tự đã xáo của lượt). Câu chưa tự có số ("1)", "a)",
       "Câu 5.": OWN_NO) thì mở đầu bằng "Câu 7.", đúng số ở bảng câu, để con biết ghi câu mấy vào giấy; bài chỉ có một câu ("Bài 6. Toán thực tế")
       thì số bài ở tiêu đề đã là số của câu.
       Hàng trên cùng: đồng hồ, "Nộp bài" (#qzSubmit, hỏi lại như confirmExit). Cuối trang: đề làm ra giấy nút chính #qzAllDone "Làm xong,
       chấm bài" (cùng việc với "Nộp bài"); đề có câu chấm tự động (mở từ #qzAll trong bảng số câu) #qzAllBack "Về câu đang làm". Vẫn thuộc
       lượt đang làm: đồng hồ chạy, chế độ tập trung giữ nguyên, lượt dở lưu kèm all: true (làm tiếp thì mở lại trang này). */
    const allCards = () => qs.reduce((out, q, i) => {
      const last = out[out.length - 1], p = q.p && passages[q.p] ? q.p : null, part = q.part || "";
      if (last && last.p === p && last.part === part && (p || part)) last.list.push(i);
      else out.push({ p, part, list: [i], more: !!part && out.some((c) => c.part === part) });
      return out;
    }, []);
    const inPart = (part) => qs.filter((q) => (q.part || "") === part), sumPt = (list) => r2(list.reduce((a, q) => a + ptOf(q), 0));
    // tên văn bản của đoạn chung p ở dòng dưới tên phần: bỏ tên phần đứng đầu ("Phần I. Đọc hiểu: «Giao thừa…»"); chỉ là số bài và điểm thì rỗng
    const srcOf = (p, part) => { const t = String(p.title || "").trim(), base = t.replace(PT_TAIL, ""); return base === part || base === partShort(part) ? "" : t.startsWith(part + ":") ? t.slice(part.length + 1).trim() : t; };
    function cardHead(c) {
      const p = c.p ? passages[c.p] : null, pts = sumPt(c.part ? inPart(c.part) : c.list.map((i) => qs[i])), src = p && c.part ? srcOf(p, c.part) : "";
      return `<h3>${nbNum(esc(c.part || (p && p.title) || L.qN(c.list[0] + 1)))} <span class="all-tot">${c.more ? L.allCont : L.rubricPts(N(pts), pts)}</span></h3>${src ? `<p class="all-src">${nbNum(esc(src))}</p>` : ""}`;
    }
    const OWN_NO = /^\s*(?:(?:Câu|Question)\s+\d|(?:\d+\p{L}?|\p{L})\))/u, BAI = /^(?:Bài|Exercise)\s+(?:\d+|[IVXLC]+)(?![\p{L}\p{N}])/u;
    const noOf = (q, i) => (OWN_NO.test(q.q) || (BAI.test(q.part || "") && inPart(q.part).length === 1) ? "" : `<b>${L.qN(i + 1)}.</b> `);
    function allQ(i) {
      const q = qs[i], pt = ptOf(q), T = (s) => nbNum(esc(s)), list = (xs) => `<ul class="all-opts">${xs.join("")}</ul>`, col = (n) => `<div class="small muted">${L.mtCols[n]}</div>`;
      const opts = q.type === "mc" ? list(q.order.map((oi, k) => `<li><b>${LET[k]}.</b> ${T(q.o[oi])}</li>`))
        : q.type === "tf4" ? list(q.o.map((s, k) => `<li><b>${ABCD[k]})</b> ${T(s)}</li>`))
        : q.type === "match" ? col(0) + list(q.l.map((s, k) => `<li><b>${k + 1}.</b> ${T(s)}</li>`)) + col(1) + list(q.rOrder.map((ri, k) => `<li><b>${LET[k]}.</b> ${T(q.r[ri])}</li>`))
        : q.type === "order" ? list(q.pOrder.map((k) => `<li>${T(q.o[k])}</li>`)) : "";
      return `<div class="all-q"><p>${noOf(q, i)}${T(q.q)}${pt ? ` <span class="small muted all-pt">${L.rubricPts(N(pt), pt)}</span>` : ""}</p>${fig(q.svg)}${opts}</div>`;
    }
    function renderAll() {
      S.all = true; S.recap = false;
      const cards = allCards();
      el.innerHTML = `<div class="stack"${LANG}>
        <div class="row between qz-top"><div class="row">${timerHtml()}</div><button class="btn ghost sm" id="qzSubmit">${L.submit}</button></div>
        <div class="panel all-head"><div class="label as-is">${nb(nbNum(esc(ttl)))}</div><p>${L.allIntro(cards.filter((c) => !c.more).length, N(PTS), PTS, paper)}</p></div>
        ${cards.map((c) => { const p = c.p ? passages[c.p] : null;
          return `<section class="panel all-part">${cardHead(c)}
            ${p && p.text ? `<div class="psg-text">${nbNum(esc(p.text))}</div>` : ""}${p ? fig(p.svg) : ""}${c.list.map(allQ).join("")}</section>`; }).join("")}
        <button class="btn main all-end" id="${paper ? "qzAllDone" : "qzAllBack"}">${paper ? L.allDone : L.allBack}</button>
        <div id="qzFb" aria-live="polite"></div>
      </div>`;
      el.querySelector("#qzSubmit").onclick = confirmExit;
      el.querySelector(paper ? "#qzAllDone" : "#qzAllBack").onclick = paper ? confirmExit : () => render();
      window.scrollTo(0, 0);
      save();
    }
    /* Hộp hỏi khi bấm "← Thoát" (ôn luyện) hay "Nộp bài" (làm như thi). Ôn luyện đã trả lời câu nào thì câu hỏi ghi số câu đã làm ("Bạn đã
       làm 5/25 câu.") và dưới hàng nút có link thứ ba #qzLater "Để sau, lần tới làm tiếp →" (Phiên UX24, X71; khung Q1): giữ lượt dở như khi
       đóng app (h.stop() lưu rồi dừng), không lưu kết quả, bỏ chế độ tập trung (onEnd) rồi onExit (về Hôm nay; Hôm nay có #todayResume, màn
       mở đề có #qResume). Không có link khi: chưa trả lời câu nào ("Thoát đề?"), "Ôn lại câu sai" (lượt không lưu), làm như thi (nút "Nộp
       bài": con muốn nộp), không lưu được lượt dở (canSave: phụ huynh xem thử). "Dừng" vẫn lưu kết quả "part" như trước. */
    function confirmExit() {
      // làm như thi: lựa chọn đã đủ của câu đang mở tính là đã trả lời (nộp thì ghi, X23); lời hỏi lại ghi số câu còn trống (leftAsk)
      const fb = el.querySelector("#qzFb"), none = !answeredNow(), left = exam ? leftAsk() : "";
      const [ask0, yes] = none ? L.exNone : h.retry ? L.exRetry : exam ? L.exExam : L.exPractice;
      const ask = typeof ask0 === "function" ? ask0(answeredNow(), qs.length) : !none && left ? `${ask0} ${left}` : ask0;
      const later = canSave && !none && !exam;
      fb.innerHTML = `<div class="confirm"><div>${ask}</div><div class="row"><button class="btn danger" id="qzYes">${yes}</button><button class="btn ghost" id="qzNo">${L.keepGoing}</button></div>${later ? `<button type="button" class="linkbtn" id="qzLater">${L.later}</button>` : ""}</div>`;
      fb.querySelector("#qzYes").onclick = none ? () => { h.stop(); drop(); ended(); if (opts.onExit) opts.onExit(); } : finish;
      if (later) fb.querySelector("#qzLater").onclick = () => { h.stop(); ended(); if (opts.onExit) opts.onExit(); };
      fb.querySelector("#qzNo").onclick = () => (fb.innerHTML = "");
      // hộp hỏi nằm cuối thẻ câu hỏi: câu dài (đoạn đọc, nối cột…) thì cuộn tới để thấy ngay sau khi bấm nút trên cùng (X6)
      fb.querySelector("#qzNo").focus({ preventScroll: true });
      fb.firstElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    // đi tiếp: câu kế tiếp theo nextIdx; hết thì về màn "Xem lại bài làm", ôn luyện không còn câu trống thì ra kết quả như trước
    function next() {
      const j = nextIdx();
      if (j >= 0) { S.i = j; render(); return; }
      if (!exam && !blanks().length) { finish(); return; }
      recap();
    }
    // lượt làm đã xong (X5): app bỏ chế độ tập trung, thanh trên có lại đủ
    function ended() { if (opts.onEnd) opts.onEnd(); }
    // Làm lại: cả đề (h.full), cùng bộ câu (xáo lại); đề ngẫu nhiên (redraw) thì rút bộ câu mới. Sau lượt ôn lại câu sai: về đề đầy đủ, cùng cách làm.
    const againTxt = h.opts0.redraw ? L.newTest : L.again;
    const again = () => start(el, h.opts0.redraw ? Object.assign({}, h.full, h.opts0.redraw()) : h.full, h.opts0, h);
    /* Nút "Làm lại" ở màn kết quả (#qzAgain). Còn lượt đang chấm chưa lưu điểm tự chấm (h.marking; cả ở màn kết quả của lượt "Ôn lại câu sai")
       thì hỏi lại một lần ngay dưới hàng nút (.confirm#qzAgainAsk; Phiên 9af, L60): đồng ý thì bỏ lượt đang chấm rồi làm lại. */
    const goAgain = () => {
      if (!h.marking) { again(); return; }
      let box = el.querySelector("#qzAgainAsk");
      if (!box) {
        const btn = el.querySelector("#qzAgain");
        btn.closest(".row").insertAdjacentHTML("afterend", `<div class="confirm" id="qzAgainAsk"><div>${L.againAsk}</div><div class="row"><button class="btn danger" id="qzAgainYes">${L.again}</button><button class="btn ghost" id="qzAgainNo">${L.appRestart.no}</button></div></div>`);
        box = el.querySelector("#qzAgainAsk");
        box.querySelector("#qzAgainYes").onclick = () => { dropMark(); again(); };
        box.querySelector("#qzAgainNo").onclick = () => { box.remove(); btn.focus({ preventScroll: true }); };
      }
      box.querySelector("#qzAgainNo").focus({ preventScroll: true });
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    // bỏ lượt đang chấm máy này đang giữ (đã lưu điểm tự chấm, hay con chọn làm lại cả đề); lượt "Ôn lại câu sai" cũng bỏ được nên không qua drop()
    const dropMark = () => { h.marking = false; if (typeof opts.onSave === "function") try { opts.onSave(null); } catch (e) { /* như drop */ } };
    // Ôn lại câu sai (UX1): lượt ôn luyện chỉ gồm các câu gốc của các câu sai, không lưu điểm.
    const retryWith = (list) => () => start(el, Object.assign({}, h.full, { questions: list.map((a) => a.q.orig || a.q) }), Object.assign({}, h.opts0, { mode: "practice" }), h, true);
    // Lưu điểm tự chấm các câu tự luận đã chấm đủ (một kết quả cho cả lượt). Trả về {got, max} hoặc null. s: số giây đã làm, chỉ đề tính điểm
    // không có câu app chấm (Toán vào 10: không có kết quả nào khác giữ số giây; Phiên 9af, L60); đề khác để 0 như trước.
    function saveSelf(list, s = 0) {
      const sums = list.map(selfSum).filter(Boolean);
      if (!sums.length) return null;
      const got = sums.reduce((a, x) => a + x.got, 0), max = sums.reduce((a, x) => a + x.max, 0);
      if (opts.onFinish) opts.onFinish({ mode: "self", r: Math.round(got * 4), t: Math.round(max * 4), s });
      return { got, max };
    }
    function finish() {
      if (S.done) return;
      leaveCur(); // làm như thi: lựa chọn đã đủ của câu đang mở được ghi trước khi chấm (nút Nộp bài, hết giờ, rời trang; X23)
      S.cur = null; S.all = S.recap = false;
      pause(); // đồng hồ dừng lúc nộp bài: thời gian tự chấm không tính vào số giây đã làm (Phiên 9af)
      const secs = (T.used = Math.min(T.used, S.limit || Infinity));
      S.done = true; quiet();
      // đề làm ra giấy (UX18): nộp lúc nào cũng ra màn chấm bài; mở lại lượt đang chấm (atMark, Phiên 9af): lượt đã nộp từ trước
      const none = !answered() && !paper && !atMark;
      // lượt kết thúc: bỏ lượt dở đã lưu (Phiên UX16); đề có khối chấm từng bài thì lượt dở thành lượt đang chấm (keepMark), không bỏ
      if (none || !allOn) drop();
      if (!atMark) ended();
      if (none) {
        el.innerHTML = `<div class="stack"${LANG}>
          <section class="panel"><div class="label as-is">${nb(nbNum(`${esc(ttl)} · ${h.retry ? L.retryHead : exam ? L.modeExam : L.modePractice}`))}</div><p>${L.noneDone}</p></section>
          <div class="row"><button class="btn main" id="qzAgain">${againTxt}</button><button class="btn ghost" id="qzHome">${L.home}</button></div></div>`;
        el.querySelector("#qzAgain").onclick = goAgain;
        el.querySelector("#qzHome").onclick = () => opts.onExit && opts.onExit();
        window.scrollTo(0, 0);
        return;
      }
      if (exam) for (let i = 0; i < qs.length; i++) if (!S.ans[i]) S.ans[i] = { q: qs[i], g: null, ok: false, pts: 0 };
      const idx = range(qs.length).filter((i) => S.ans[i]);
      const auto = idx.filter((i) => qs[i].type !== "essay").map((i) => Object.assign({ n: i + 1 }, S.ans[i])); // n: số thứ tự câu trong lượt này
      // Tự luận: ôn luyện thì các câu đã xem gợi ý; làm như thi thì mọi câu (có thể đã viết ra giấy).
      const essays = idx.filter((i) => qs[i].type === "essay" && (exam || S.ans[i].done));
      const right = r2(auto.reduce((a, x) => a + (x.pts || 0), 0)), total = auto.length;
      const wrong = auto.filter((a) => (a.pts || 0) < 1);
      const byTopic = {}, byLv = {};
      // gom theo tên chủ đề hiện ra (opts.topicName, Phiên K8: chủ đề đã vào một nhóm mang tên của nhóm); wrongTopics lưu chữ topic của câu
      auto.forEach((a) => { const k = a.q.topic ? (typeof opts.topicName === "function" ? opts.topicName(a.q.topic) : a.q.topic) : "Chung"; byTopic[k] = byTopic[k] || [0, 0]; byTopic[k][1]++; byTopic[k][0] += a.pts || 0; });
      auto.forEach((a) => { if (LV[a.q.lv]) { byLv[a.q.lv] = byLv[a.q.lv] || [0, 0]; byLv[a.q.lv][1]++; byLv[a.q.lv][0] += a.pts || 0; } });
      // Lần trước cùng đề (UX1): đọc trước khi lưu lượt này. Lượt ôn lại câu sai không so, không lưu. Mở lại lượt đang chấm (Phiên 9af): lấy
      // lần trước đã ghi lúc nộp bài (R.prev), vì kết quả gần nhất nay là của chính lượt này.
      const prev = atMark ? R.prev || null : !h.retry && typeof opts.previous === "function" ? opts.previous() : null;
      const saved = !exam && !h.retry ? saveSelf(essays) : null; // ôn luyện: chấm ngay sau từng câu, lưu luôn
      // Đề tính điểm (Phiên K5): điểm của cả đề theo grade (câu chưa làm 0 điểm); lưu r = điểm phần chấm tự động, t = thang điểm của đề
      const G = scored ? grade(qs, qs.map((_, i) => (S.ans[i] ? S.ans[i].g : null))) : null;
      /* Đề có cả câu chấm tự động và câu tự luận (Phiên 9u, L47; Ngữ văn thi thử: app chấm 3 trong 10 điểm): điểm to, lời khen và so với
         lần trước theo phần app chấm (G.got trên G.auto: "3/3", đúng hết thì "Xuất sắc"), không theo thang của đề; dòng tổng tạm tính vẫn
         theo thang của đề. Điểm lưu không đổi (K5): r = G.got, t = PTS; app quy phần app chấm về thang của đề khi tính điểm trung bình. */
      const AUTO = G && G.auto > 0 && G.auto < G.max ? G.auto : 0, SC = AUTO || PTS;
      // lượt ôn luyện kết thúc trước câu cuối của lượt (còn câu chưa tới: "← Thoát" rồi "Dừng"; Phiên UX16, X52) lưu mode "part"
      const stopped = !exam && qs.some((_, i) => !S.ans[i]);
      if (total && !h.retry && !atMark && opts.onFinish) opts.onFinish({ r: G ? G.got : right, t: G ? PTS : total, s: Math.round(secs), mode: exam ? "exam" : stopped ? "part" : "practice", wrongTopics: wrong.map((a) => a.q.topic || "Chung") });
      // lịch sử câu: câu chấm tự động và câu tự luận đã làm (ôn luyện: đã xem gợi ý; làm như thi: đã trả lời), kể cả lượt chỉ có câu
      // tự luận (không có phần chấm tự động để lưu)
      if (!h.retry && !atMark && opts.onMarks) opts.onMarks(auto.map((a) => [a.q.key, a.pts || 0]).concat(essays.filter((i) => S.ans[i].done).map((i) => [qs[i].key, essayMark(i)])));
      const d10n = G ? (G.got / SC) * 10 : total ? Math.round((right / total) * 40) / 4 : 0, d10 = N(d10n);
      const bars = (o, name) => `<div class="ubreak">${Object.entries(o).map(([k, [r, t]]) => `<span>${nbNum(esc(name(k)))}</span><div class="bar"><i style="width:${(r / t) * 100}%"></i></div><span>${N(r)}/${t}</span>`).join("")}</div>`;
      const part = auto.some((a) => a.pts > 0 && a.pts < 1);
      // lời khen theo điểm (opts.name: tên học sinh; xem thử thì không có tên) và so với lần trước
      const praise = total ? L.praise(d10n, opts.name ? ", " + esc(opts.name) : "") : "";
      let cmp = "";
      if (prev && prev.t > 0 && total) {
        // đề tính điểm: so theo điểm ("Hơn lần trước 1,25 điểm (5,1/10)"); đề có tự luận: theo phần app chấm ("Kém lần trước 0,5 điểm phần
        // app chấm (3/3)": lần trước lưu r trên thang t = PTS, r là điểm phần app chấm); đề thường: theo số câu đúng
        const same = prev.t === (G ? PTS : total), ps = `${N(prev.r)}/${N(AUTO && same ? AUTO : prev.t)}`, d = r2((G ? G.got : right) - prev.r);
        const more = AUTO ? L.cmpMoreAuto : G ? L.cmpMorePts : L.cmpMore, less = AUTO ? L.cmpLessAuto : G ? L.cmpLessPts : L.cmpLess;
        cmp = !same ? `<span class="tag">${L.cmpPrev(ps)}</span>` : d > 0 ? `<span class="tag ioe">${more(N(d), ps)}</span>` : d < 0 ? `<span class="tag warn">${less(N(-d), ps)}</span>` : `<span class="tag">${L.cmpSame(ps)}</span>`;
      }
      /* Đề tính điểm: bảng theo phần (#qzParts: điểm từng phần, phần có câu tự luận cộng điểm tự chấm khi đã chấm đủ các câu của phần)
         và dòng tổng tạm tính (#qzTotal) khi đề có tự luận. Phần có câu tự luận có dòng nhỏ "gồm phần tự luận tự chấm"; đề mà mọi câu là tự
         luận thì phần nào cũng vậy nên không ghi (Phiên UX31, X111). Điểm tự chấm quy về pt của câu: được 1,5/2 ý thang chấm, câu pt 3 thì 2,25. */
      const essAll = G ? range(qs.length).filter((i) => qs[i].type === "essay") : [];
      const selfPt = (i) => { const s = selfSum(i); return s && s.max ? (s.got / s.max) * ptOf(qs[i]) : null; };
      const selfIn = (list) => { const v = list.map(selfPt); return v.every((x) => x != null) ? r2(v.reduce((a, x) => a + x, 0)) : null; };
      const partsHtml = () => G.parts.map((p) => {
        const ess = essAll.filter((i) => (qs[i].part || "") === p.part), self = selfIn(ess), got = r2(p.got + (self || 0));
        return `<div class="qz-part"><div class="row between"><b>${nbNum(esc(p.part || L.partNone))}</b><b class="qz-pv">${N(got)}/${N(p.max)}</b></div>
          <div class="bar"><i style="width:${p.max ? (got / p.max) * 100 : 0}%"></i></div>${ess.length && G.auto ? `<span class="small muted">${self == null ? L.partWait : L.partSelf}</span>` : ""}</div>`;
      }).join("");
      const totalTxt = () => { const s = selfIn(essAll), part2 = r2(essAll.reduce((a, i) => a + (selfPt(i) || 0), 0)); return s == null ? L.totalWait(N(r2(G.got + part2)), N(PTS)) : L.totalTmp(N(r2(G.got + s)), N(PTS)); };
      // đề toàn tự luận (Toán vào 10: 7 câu tự luận) không có điểm chấm tự động, vẫn có dòng tổng tạm tính
      const totalLine = () => (essAll.length ? `<p class="small" id="qzTotal">${totalTxt()}</p>` : "");
      const partsPanel = !G ? "" : `<section class="panel" id="qzParts"><div class="label">${L.byPart}</div><div class="qz-parts">${partsHtml()}</div></section>`;
      // theo chủ đề: chỉ hiện chủ đề cần ôn thêm, cả bảng thu gọn trong "Xem cả N chủ đề"
      const topicName = (k) => (k === "Chung" ? L.topicGeneral : k), topics = Object.entries(byTopic), need = topics.filter(([, [r, t]]) => r < t), full = topics.length - need.length;
      // chủ đề cần ôn thêm có nút "Ôn 10 câu: <chủ đề>" (Phiên UX14, X48): opts.topicHref(chủ đề) → địa chỉ đề "Ôn chủ đề" ("" thì không có
      // nút: đề tự soạn, xem thử), opts.topicN(chủ đề) → số câu của đề đó (Phiên UX29: "Ôn 3 câu: …"); tối đa 3 nút, chủ đề sai nhiều câu nhất trước
      const goes = typeof opts.topicHref !== "function" ? [] : need.slice().sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]))
        .map(([k]) => [k, k === "Chung" ? "" : opts.topicHref(k)]).filter(([, href]) => href).slice(0, 3);
      const topicPanel = topics.length < 2 ? "" : `<section class="panel" id="qzTopics"><div class="label">${L.byTopic}</div>
          ${full ? `<p class="small">${need.length ? L.topicsOk(full, topics.length) : L.topicsAll(topics.length)}</p>` : ""}
          ${need.length ? bars(Object.fromEntries(need), topicName) : ""}
          ${goes.length ? `<div class="qz-go">${goes.map(([k, href]) => `<a class="btn sm" href="${esc(href)}">${nbNum(esc(L.topicGo(topicName(k), opts.topicN(k))))}</a>`).join("")}</div>` : ""}
          ${full ? `<details class="small"><summary>${L.topicsShow(topics.length)}</summary>${bars(byTopic, topicName)}</details>` : ""}</section>`;
      /* Xem lại một câu ở màn kết quả (Phiên 9af, L64): revBody là thân chung của câu sai ở "Câu cần xem lại" (.rv-body) và hộp #qzPeek, để làm
         như thi xong vẫn đọc được trọn câu: đoạn đọc (details.psg đóng sẵn, có tên đoạn), hình, đáp án (ansHtml), lời giải, link báo câu sai;
         câu tự luận: bài đã viết, gợi ý. ansHtml: đúng/sai 4 ý bốn dòng có chữ của ý, "Đáp án: Đúng"; nối cột từng cặp đúng "trái → phải";
         hai dạng này có dấu ✓, ✗ (rvMk) trước mỗi ý, mỗi cặp, chỗ sai ghi thêm "bạn chọn Sai", "bạn nối: …"; sắp xếp là danh sách đánh số
         theo thứ tự đúng, làm sai thì dưới là thứ tự của bạn có ✓, ✗ ở từng ô; dạng khác "Đáp án: …" như trước. Câu bỏ trống không có dấu.
         rvLine: dòng nhỏ của summary; ba dạng trên ghi số ý đúng và điểm, không chép và gạch cả câu trả lời; câu bỏ trống ghi "(bỏ trống)" chữ mờ,
         không gạch như câu trả lời sai (Phiên UX31, X112). */
      const html = (s) => nbNum(esc(s));
      const rvMk = (ok) => `<i class="rv-mk ${ok ? "ok" : "bad"}" role="img" aria-label="${L.rvMark[ok ? "ok" : "bad"]}">${MARK[ok ? "ok" : "bad"]}</i>`;
      const psgShut = (p) => `<details class="psg"><summary><span class="grow"><b>${html(passages[p].title || L.psgTitle)}</b></span><span class="psg-t small">${L.psgShow}</span></summary><div class="psg-body">${psgInner(p)}</div></details>`;
      const psgInner = (p) => `${passages[p].text ? `<div class="psg-text">${html(passages[p].text)}</div>` : ""}${fig(passages[p].svg)}`;
      const wirePsg = (root) => root.querySelectorAll(".psg").forEach((ps) => ps.addEventListener("toggle", () => (ps.querySelector(".psg-t").textContent = ps.open ? L.psgHide : L.psgShow)));
      const ansHtml = (q, g) => {
        const did = Array.isArray(g), li = (ok, main, sub) => `<li>${did ? rvMk(ok) : ""}<span>${main}${sub ? `<span class="small">${sub}</span>` : ""}</span></li>`;
        const head = (t) => `<div class="small">${t}</div>`, list = (rows) => `<ul class="rv-its">${rows.join("")}</ul>`;
        switch (q.type) {
          case "tf4": return list(q.o.map((s, i) => { const ok = did && g[i] === q.a[i];
            return li(ok, `<b>${ABCD[i]})</b> ${html(s)}`, `${L.ansLabel} <b class="ans">${yn(q.a[i], L)}</b>${did && !ok ? `\u00a0· ${L.rvPicked(yn(g[i], L))}` : ""}`); }));
          case "match": return head(L.ansLabel) + list(q.l.map((s, i) => { const ok = did && g[i] === i;
            return li(ok, `${html(s)} → <b class="ans">${html(q.r[i])}</b>`, did && !ok ? L.rvMatched(html(g[i] == null ? "?" : q.r[g[i]])) : ""); }));
          case "order": return head(L.ordRight) + `<ol class="ord-ans">${q.o.map((s) => `<li>${html(s)}</li>`).join("")}</ol>`
            + (did && g.length && !isRight(q, g) ? head(L.orderYours + ":") + list(g.map((k, n) => li(k === n, `${n + 1}. ${html(q.o[k])}`))) : "");
          default: return `<div class="small">${L.ansLabel} <b class="ans">${html(correctText(q, L))}</b></div>`;
        }
      };
      const revBody = (i) => {
        const q = qs[i], g = S.ans[i] ? S.ans[i].g : null;
        return `${q.p && passages[q.p] ? psgShut(q.p) : ""}${fig(q.svg)}${q.type === "essay" ? `${g ? `<div class="essay-done">${html(g)}</div>` : ""}${guideHtml(q)}`
          : ansHtml(q, g) + (q.x ? `<div class="expl">${html(q.x)}</div>` : "")}${reportHtml(q)}`;
      };
      const rvLine = ({ q, g, pts }) => {
        const parts = q.type === "tf4" || q.type === "match" || q.type === "order", none = parts ? !Array.isArray(g) || !g.length : g == null || g === "";
        if (none) return `${L.yourAns}<span class="muted">${L.blank}</span>\u00a0· ${parts ? L.rvSee : L.rvTap}`;
        if (!parts) return `${L.yourAns}<s>${html(givenText(q, g, L))}</s>\u00a0· ${L.rvTap}`;
        return `${q.type === "order" ? L.rvOrd : q.type === "tf4" ? L.tf4Part(hits(q, g), ...ptsOf(q, pts)) : L.mtPart(hits(q, g), q.l.length, ...ptsOf(q, pts))}\u00a0· ${L.rvSee}`;
      };
      // câu cần xem lại, thu gọn: bấm mới xem đáp án và lời giải (UX1)
      const reviewPanel = !wrong.length ? "" : `<section class="panel" id="qzReview"><div class="label">${L.review(wrong.length)}</div><div class="review">${wrong.map((a) => `<details class="rv" id="qzRv${a.n}"><summary><span class="grow"><span><span class="rv-n">${L.qN(a.n)}</span>\u00a0· <span class="q-txt">${html(a.q.q).replace("___", "…")}</span>${LV[a.q.lv] ? ` <span class="tag">${L.lv[a.q.lv]}</span>` : ""}</span><span class="small">${rvLine(a)}</span></span></summary>
          <div class="rv-body">${revBody(a.n - 1)}</div></details>`).join("")}</div></section>`;
      /* Bảng câu (Phiên UX11, X42): mỗi câu của lượt một ô như bảng số câu (9n; lượt "Ôn lại câu sai": các câu của lượt đó). Câu chấm tự
         động đúng hết điểm ✓ (st-ok), còn lại ✗ (st-bad: cả câu chưa làm của bài làm như thi, câu đúng/sai 4 ý đúng một phần), câu tự luận
         st-done (không dấu), câu ôn luyện chưa tới (bấm "← Thoát" giữa chừng) st-blank. Chú thích chỉ ghi mục có câu. Chạm ô câu sai thì mở
         câu đó ở "Câu cần xem lại" (#qzRv<N>), cuộn tới, đặt focus vào dòng tóm tắt; chạm ô khác thì hộp #qzPeek mở ngay dưới lưới (câu
         hỏi rồi thân revBody như câu sai); chạm ô khác thì thay nội dung, chạm lại ô đó hoặc "Đóng" thì đóng. */
      const sts = qs.map((q, i) => (!S.ans[i] ? "blank" : q.type === "essay" ? "done" : (S.ans[i].pts || 0) >= 1 ? "ok" : "bad")), stN = {};
      sts.forEach((st) => (stN[st] = (stN[st] || 0) + 1));
      const sheetPanel = `<section class="panel qz-sheet" id="qzSheet"><div class="label">${L.sheet}</div>
          <div class="qz-cells" role="group" aria-label="${L.sheetAria}">${sts.map((st, i) => `<button type="button" class="qz-cell st-${st}" data-i="${i}" aria-label="${L.cellAria(i + 1, L.sheetSt[st])}"${st === "bad" ? "" : ' aria-expanded="false" aria-controls="qzPeek"'}><b>${i + 1}</b><i aria-hidden="true">${MARK[st] || ""}</i></button>`).join("")}</div>
          <div class="report-box qz-peek" id="qzPeek" aria-live="polite" hidden></div>
          <p class="qz-key small muted">${["ok", "bad", "done", "blank"].filter((st) => stN[st]).map((st) => `<span><i class="qz-cell st-${st}" aria-hidden="true"><i>${MARK[st] || ""}</i></i>${L.sheetKey[st]} (${stN[st]})</span>`).join("")}</p>
          <p class="small muted">${L.sheetTap}</p></section>`;
      const peekHtml = (i) => `<div class="row between"><b>${nb(`${L.qN(i + 1)} · ${L.sheetKey[sts[i]]}`)}</b><button type="button" class="btn ghost sm" id="qzPeekClose">${L.peekClose}</button></div>
          <div class="q-txt">${html(qs[i].q).replace("___", "…")}</div>${revBody(i)}`;
      const againAllTxt = h.opts0.redraw ? L.newTest : L.againAll;
      // chỗ trống để app ghi bài đã gửi cho bố mẹ chưa (bản đám mây, UX6); lượt không lưu điểm (ôn lại câu sai, xem thử) để trống
      const saved0 = `<p class="saved" id="qzSaved" hidden></p>`;
      /* Chấm từng bài (Phiên UX18, X56; khung W3): đề tính điểm có câu tự luận, làm như thi (marking): màn kết quả mở đầu bằng khối
         section.panel#qzMark, mỗi lần một bài: tiêu đề h2#qzMarkHead "Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài", thanh tiến độ, dòng nhắc, các ý
         (.self-q: câu hỏi, bài đã viết trong app, gợi ý thu gọn details.mk-guide "Xem gợi ý" kèm link báo câu sai, thang tự chấm như trước), đoạn
         chung (dài hơn 300 kí tự thì thu gọn trong details.psg) ngay trên câu đầu tiên dùng nó (Phiên UX31, X111: câu 7 của Ngữ văn tốt nghiệp
         không đứng dưới bài thơ của câu 8), nút chính #qzMarkNext "Bài 2 →" (tên ngắn của bài sau). Từ bài thứ hai có nút viền #qzMarkPrev
         "← Bài I" bên trái để về sửa bài trước, mức đã chọn còn nguyên. Bài cuối có nút #qzSelfSave "Lưu điểm tự chấm" thay cho nút chính: lưu như trước (saveMarks: saveSelf, onMarks). Lưu xong khối thu thành
         dòng "Đã chấm 7/7 bài" (số bài đã chấm đủ mọi ý trên số bài) và lời báo đã lưu (#qzSelfArea); đã chấm đủ mọi câu tự luận thì điểm to
         là điểm cả đề (phần app chấm cộng phần tự chấm quy về điểm của câu, trên thang của đề; lời khen theo điểm đó). Không có mục #qzSelf:
         thang tự chấm chỉ ở khối này. Bài (groups): các câu tự luận cùng part; câu không ghi part thì theo đoạn chung p, rồi từng câu; xếp theo
         câu đầu tiên của bài. Tên bài: tiêu đề của đoạn chung (cả bài một đoạn chung) bỏ phần điểm trong ngoặc khi tiêu đề có phần đó ("Bài 1
         (1,5 điểm)" → "Bài 1"); còn lại tên phần (không có: tiêu đề đoạn chung, rồi "Câu N"). Điểm của bài: tổng pt các câu tự luận của bài. */
      const marking = !!(exam && G && essays.length);
      const groups = !marking ? [] : essays.reduce((out, i) => {
        const q = qs[i], k = q.part ? "t:" + q.part : q.p && passages[q.p] ? "p:" + q.p : "q:" + i, g = out.find((x) => x.k === k);
        if (g) g.list.push(i); else out.push({ k, list: [i] });
        return out;
      }, []).map(({ list }) => {
        const ps = [...new Set(list.map((i) => qs[i].p).filter((p) => p && passages[p]))], p = ps.length === 1 ? ps[0] : null;
        const t = p ? String(passages[p].title || "").trim() : "", m = PT_TAIL.exec(t);
        return { list, p, name: m && m.index > 0 ? t.slice(0, m.index) : qs[list[0]].part || t || L.qN(list[0] + 1), pts: r2(list.reduce((a, i) => a + ptOf(qs[i]), 0)) };
      });
      const groupDone = (g) => g.list.every((i) => selfSum(i));
      const markedN = () => groups.filter(groupDone).length;
      let mk = atMark ? Math.min(R.mark, groups.length - 1) : 0, mkSaved = null; // bài đang chấm; điểm tự chấm đã lưu ({got, max})
      // mở lại mà từ bài đó trở đi đã chấm hết, chỉ còn bài bỏ qua ở trước: mở bài bỏ qua đầu tiên, để "Chấm tiếp còn 2 bài" mở đúng bài còn
      // phải chấm, không bắt con lùi từng bài
      const skipped = groups.findIndex((g) => !groupDone(g));
      if (atMark && skipped >= 0 && groups.slice(mk).every(groupDone)) mk = skipped;
      /* Giữ lượt đang chấm (Phiên 9af, L60): nộp bài rồi thì lượt dở thành lượt đang chấm: state như snap() (used: số giây lúc nộp) thêm mark
         (bài đang chấm, đếm từ 0), marks [số bài đã chấm đủ mọi ý, số bài] (cho thẻ "Chấm tiếp" của app, không phải tải câu hỏi), prev (lần
         trước cùng đề). Lưu khi vẽ mỗi bài (nộp bài, sang bài, mở lại) và mỗi lần chọn mức; "Lưu điểm tự chấm" xong thì bỏ (dropMark). Nên
         Back, về trang chính, tải lại, đóng app lúc đang chấm đều không mất gì, app không phải hỏi lại. Xem thử (canSave sai): không giữ. */
      const keepMark = () => { if (canSave) try { opts.onSave(Object.assign(snap(), { mark: mk, marks: [markedN(), groups.length], prev })); } catch (e) { /* như save */ } };
      if (marking) h.marking = canSave;
      const mkItem = (i) => {
        const q = qs[i], g = S.ans[i] && S.ans[i].g;
        return `<div class="self-q"><b>${nbNum(esc(q.q))}</b>${fig(q.svg)}${g ? `<div class="essay-done">${nbNum(esc(g))}</div>` : ""}
          <details class="small mk-guide"><summary>${L.seeGuide}</summary><div class="expl pre">${nbNum(esc(q.x || L.noGuide))}</div>${reportHtml(q)}</details>${rubricHtml(i)}</div>`;
      };
      const mkPsg = (p) => (String(passages[p].text || "").length > 300 ? psgShut(p) : psgInner(p));
      const markHtml = () => {
        if (mkSaved) return `<p><b>${L.markDone(markedN(), groups.length)}</b></p><div id="qzSelfArea"><div class="fb ok">${L.selfSaved(N(mkSaved.got), N(mkSaved.max), mkSaved.max)}</div></div>`;
        const g = groups[mk], nx = groups[mk + 1], pv = groups[mk - 1], shown = new Set();
        const psg = (p) => { if (!p || !passages[p] || shown.has(p)) return ""; shown.add(p); return `<div class="mk-psg">${mkPsg(p)}</div>`; }; // đoạn chung: một lần, ngay trên câu đầu tiên dùng nó
        return `<h2 id="qzMarkHead" tabindex="-1">${nb(nbNum(L.markHead(`${esc(g.name)} ${L.rubricPts(N(g.pts), g.pts)}`, mk + 1, groups.length)))}</h2>
          <div class="bar" aria-hidden="true"><i style="width:${((mk + 1) / groups.length) * 100}%"></i></div>
          <p class="small muted">${L.markHint}</p>
          ${g.list.map((i) => psg(qs[i].p) + mkItem(i)).join("")}
          <div class="row mk-nav">${pv ? `<button class="btn ghost" id="qzMarkPrev">${nbNum(esc(L.markPrev(partShort(pv.name))))}</button>` : ""}${nx ? `<button class="btn main" id="qzMarkNext">${nbNum(esc(L.markNext(partShort(nx.name))))}</button>` : `<button class="btn main" id="qzSelfSave">${L.saveSelf}</button>`}</div>
          ${canSave ? `<p class="small muted" id="qzMarkLater">${L.markLater(opts.keepDays || 7)}</p>` : ""}
          <div id="qzSelfMsg" aria-live="polite"></div>`;
      };
      const essayPanel = !essays.length || marking ? "" : exam
        ? `<section class="panel" id="qzSelf"><div class="label">${L.essayHead(essays.length)}</div>
            <p class="small muted">${L.essayExamNote}</p>
            ${essays.map((i) => `<div class="self-q"><b>${nbNum(esc(qs[i].q))}</b>${S.ans[i].g ? `<div class="essay-done">${nbNum(esc(S.ans[i].g))}</div>` : ""}${guideHtml(qs[i])}${rubricHtml(i)}${reportHtml(qs[i])}</div>`).join("")}
            <div id="qzSelfArea"><div class="row"><button class="btn main" id="qzSelfSave">${L.saveSelf}</button></div><div id="qzSelfMsg" aria-live="polite"></div></div></section>`
        : `<section class="panel" id="qzSelf"><div class="label">${L.essayLabel}</div>
            <div class="ubreak">${essays.map((i) => { const s = selfSum(i); return `<span>${nbNum(esc(String(qs[i].q).slice(0, 60)))}${String(qs[i].q).length > 60 ? "…" : ""}</span><span></span><span>${s ? N(s.got) + "/" + N(s.max) : L.notMarked}</span>`; }).join("")}</div>
            <p class="small muted">${saved ? L.selfSaved(N(saved.got), N(saved.max), saved.max) + " " : ""}${L.selfNoAvg}</p></section>`;
      /* Ô điểm (#qzScore): điểm to là phần chấm tự động (đề tính điểm: G.got trên SC; đề thường: thang 10, kèm số câu đúng); lượt chỉ có câu
         tự luận thì một dòng thời gian. w: điểm cả đề khi đã chấm đủ mọi câu tự luận ở khối chấm từng bài (UX18): lời khen theo điểm đó,
         không còn dòng tổng tạm tính. */
      const scoreInner = (w) => `<div class="label as-is">${nb(nbNum(`${esc(ttl)} · ${h.retry ? L.retryHead : exam ? L.modeExam : L.modePractice}`))}</div>
          ${total || w != null ? `<h2 class="praise">${w != null ? L.praise((w / PTS) * 10, opts.name ? ", " + esc(opts.name) : "") : praise}</h2>
          <div class="row" style="gap:18px;align-items:flex-end"><div class="score">${w != null ? N(w) : G ? N(G.got) : d10}<span class="score-sub">/${w != null ? N(PTS) : G ? N(SC) : 10}</span></div>
          <div class="stack tight"><b>${w != null ? L.scoredHow : G ? (AUTO ? L.scoredAuto : L.scoredHow) : L.scoreLine(N(right), total)}</b><span class="muted small">${L.time}${fmtTime(secs)}</span></div></div>
          ${cmp ? `<div class="tags" id="qzCmp">${cmp}</div>` : ""}
          ${w != null ? "" : totalLine()}
          ${saved0}
          ${h.retry ? `<p class="small muted">${L.retryNote}</p>` : ""}
          ${part ? `<p class="small muted">${L.partNote}</p>` : ""}` : `<p>${L.onlyEssay} ${L.time}${fmtTime(secs)}</p>${totalLine()}${saved0}`}`;
      /* Hàng nút dưới ô điểm (btns). Khối chấm từng bài có nút chính của màn (UX18): "Ôn lại N câu sai" thành nút thường, "Làm lại cả đề" nút viền.
         Lượt "Ôn chủ đề" làm hết của học sinh (Phiên UX30, X100; opts.nextTopic() → { href, t, lang? }: chủ đề kế tiếp, gọi sau khi đã lưu lượt
         vừa làm): đúng hết thì nút chính a#qzNext "Ôn tiếp: Nguyên tử", link #qzAgain "10 câu khác của chủ đề này" (kho chỉ có từng ấy câu: "Làm
         lại"); có câu sai thì nút chính #qzRetry, nút phụ #qzNext, link #qzAgain. Lượt "Ôn lại câu sai" của lượt đó cũng vậy (h.whole: số câu
         của lượt gốc đã làm hết). Lượt dừng giữa chừng, đề khác, không còn chủ đề nào (null): các nút như trước. */
      if (!h.retry) h.whole = stopped ? 0 : qs.length;
      const nt = h.whole && !stopped && !marking && typeof opts.nextTopic === "function" ? opts.nextTopic() : null, bad = wrong.length;
      const ntName = !nt ? "" : nt.lang && nt.lang !== L.lang ? `<span lang="${nt.lang}">${nb(nbNum(esc(nt.t)))}</span>` : nb(nbNum(esc(nt.t)));
      const btns = (bad ? `<button class="btn${marking ? "" : " main"}" id="qzRetry">${L.retry(bad)}</button>` : "")
        + (nt ? `<a class="btn${bad ? "" : " main"}" id="qzNext" href="${esc(nt.href)}"><span>${L.nextTopic(ntName)}</span></a><button class="linkbtn" id="qzAgain">${h.opts0.redraw ? L.moreTopic(h.whole) : L.again}</button>`
          : `<button class="btn ${bad || marking ? "ghost" : "main"}" id="qzAgain">${bad || h.retry || marking ? againAllTxt : againTxt}</button>`);
      el.innerHTML = `<div class="stack"${LANG}>
        ${marking ? `<section class="panel qz-mark" id="qzMark"></section>` : ""}
        <section class="panel" id="qzScore">
          ${scoreInner(null)}
        </section>
        <div class="row">${btns}</div>
        ${sheetPanel}
        ${partsPanel}
        ${reviewPanel}
        ${topicPanel}
        ${Object.keys(byLv).length ? `<section class="panel" id="qzLv"><div class="label">${L.byLv}</div>${bars(byLv, (k) => L.lv[k])}</section>` : ""}
        ${essayPanel}
        <div class="row"><button class="btn ghost" id="qzHome">${L.home}</button></div>
      </div>`;
      el.querySelector("#qzAgain").onclick = goAgain;
      if (bad) el.querySelector("#qzRetry").onclick = retryWith(wrong);
      // sang chủ đề kế tiếp thì thay mục lịch sử: Back về màn trước lượt đầu tiên (tab Bài ôn, Hôm nay), không về màn mở đề của chủ đề vừa làm
      if (nt) el.querySelector("#qzNext").onclick = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); location.replace(nt.href); };
      el.querySelector("#qzHome").onclick = () => opts.onExit && opts.onExit();
      wireReport(el); wirePsg(el);
      // bảng câu (X42): ô câu sai mở câu đó ở "Câu cần xem lại", ô khác mở hộp #qzPeek ngay dưới lưới
      const peek = el.querySelector("#qzPeek"), cellOf = (i) => el.querySelector(`#qzSheet .qz-cell[data-i="${i}"]`);
      let peekI = -1;
      const closePeek = (focus) => { const b = peekI >= 0 ? cellOf(peekI) : null; peek.hidden = true; peek.innerHTML = ""; peekI = -1; if (b) { b.setAttribute("aria-expanded", "false"); if (focus) b.focus(); } };
      el.querySelectorAll("#qzSheet .qz-cell[data-i]").forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i;
        if (sts[i] === "bad") {
          closePeek();
          const d = el.querySelector("#qzRv" + (i + 1));
          if (d) { d.open = true; d.scrollIntoView({ block: "start" }); d.querySelector("summary").focus({ preventScroll: true }); }
          return;
        }
        if (peekI === i) { closePeek(); return; }
        closePeek(); peekI = i;
        peek.innerHTML = peekHtml(i); peek.hidden = false; b.setAttribute("aria-expanded", "true");
        peek.querySelector("#qzPeekClose").onclick = () => closePeek(true);
        wireReport(peek); wirePsg(peek);
        peek.scrollIntoView({ block: "nearest" });
      }));
      // "Lưu điểm tự chấm" (làm như thi): một kết quả "self" cho các câu đã chấm đủ mọi ý (saveSelf) và lịch sử câu (onMarks); chưa chấm
      // đủ câu nào thì nhắc trong #qzSelfMsg. Trả về {got, max} hoặc null.
      const saveMarks = () => {
        const s = saveSelf(essays, marking && !total ? Math.round(secs) : 0);
        if (!s) { el.querySelector("#qzSelfMsg").innerHTML = `<div class="fb bad">${L.selfNeed}</div>`; return null; }
        // lịch sử câu: câu đã trả lời có lần làm ghi lúc nộp bài, nay chỉ thêm lần sai nếu tự chấm dưới một nửa số điểm (late); câu bỏ
        // qua hoặc chưa tới mà nay tự chấm (có thể đã làm ra giấy) thì ghi một lần làm
        if (opts.onMarks) {
          const marked = essays.filter((i) => selfSum(i)), mark = (i) => [qs[i].key, essayMark(i)];
          const fresh = marked.filter((i) => !S.ans[i].done).map(mark), late = marked.filter((i) => S.ans[i].done && !essayMark(i)).map(mark);
          if (fresh.length) opts.onMarks(fresh);
          if (late.length) opts.onMarks(late, true);
        }
        return s;
      };
      // chọn mức tự chấm: bỏ lời nhắc; đề tính điểm thì bảng theo phần và tổng tạm tính tính lại ngay
      const onRubric = () => { el.querySelector("#qzSelfMsg").innerHTML = ""; if (G) { el.querySelector("#qzParts .qz-parts").innerHTML = partsHtml(); el.querySelector("#qzTotal").textContent = totalTxt(); } };
      const save = !marking && el.querySelector("#qzSelfSave");
      if (save) {
        wireRubric(el, onRubric);
        save.onclick = () => {
          const s = saveMarks();
          if (!s) return;
          el.querySelectorAll("#qzSelf .rubric .opt").forEach((b) => (b.disabled = true));
          el.querySelector("#qzSelfArea").innerHTML = `<div class="fb ok">${L.selfSaved(N(s.got), N(s.max), s.max)}</div>`;
        };
      }
      if (marking) {
        const box = el.querySelector("#qzMark");
        const draw = () => {
          box.innerHTML = markHtml();
          if (mkSaved) return;
          keepMark();
          wireRubric(box, () => { onRubric(); keepMark(); }); wireReport(box);
          wirePsg(box);
          const nx = box.querySelector("#qzMarkNext"), pv = box.querySelector("#qzMarkPrev"), sv = box.querySelector("#qzSelfSave");
          const go = (d) => () => { mk += d; draw(); box.scrollIntoView({ block: "start" }); box.querySelector("#qzMarkHead").focus({ preventScroll: true }); };
          if (nx) nx.onclick = go(1);
          if (pv) pv.onclick = go(-1);
          if (sv) sv.onclick = () => {
            const s = saveMarks();
            if (!s) return;
            dropMark();
            mkSaved = s; draw();
            // chấm đủ mọi câu tự luận: điểm to là điểm cả đề; giữ nguyên phần tử #qzSaved (app ghi bài đã gửi cho bố mẹ chưa vào đó)
            const all = selfIn(essAll), top = el.querySelector("#qzScore"), keep = top.querySelector("#qzSaved");
            if (all != null) { top.innerHTML = scoreInner(r2(G.got + all)); top.querySelector("#qzSaved").replaceWith(keep); }
            box.scrollIntoView({ block: "start" });
          };
        };
        draw();
      }
      window.scrollTo(0, 0);
    }
    h.reported = h.reported || new Set();
    // app dừng lượt chưa xong mà không nộp (rời màn hình không qua chốt rời trang; "Để sau" của hộp rời trang, Phiên UX24): lưu lượt dở
    // trước khi dừng (Phiên UX16), đồng hồ thôi chạy (quiet)
    h.stop = () => { if (!S.done) save(); quiet(); S.done = true; };
    h.busy = () => !S.done && (exam || S.ans.some(Boolean));
    h.count = () => qs.length;
    h.answered = answeredNow;
    h.left = leftCount;
    h.submit = finish;
    if (!qs.length) { h.stop(); el.innerHTML = `<div class="panel"${LANG}>${L.emptyBank}</div>`; return h; }
    // mở lại lượt đang chấm (Phiên 9af, L60): thẳng màn kết quả, không bật chế độ tập trung, không lưu lại phần app chấm
    if (atMark) { finish(); return h; }
    if (opts.onStart) opts.onStart();
    if (atAll) renderAll(); else if (atRecap) recap(); else render();
    return h;
  }

  /* ================ đề dán từ Word (Phiên K7, X101) ================
     Bước chạy trước parse, đọc đề trình bày như trong Word ("Câu 1. … A. … B. … Đáp án: B"). Cách đọc: docs/TINH-NANG.md, mục 9.12; mẫu thử: tests/nhap-word.js.
     fromWord(text) → null khi chữ không có dấu hiệu của đề Word, hoặc mọi câu viết theo mẫu của app (kể cả có "Câu 1." ở đầu): parse đọc như cũ. Còn lại →
       { lines, qs, psgs, skipped }
       lines    chữ cho parse: khối viết theo mẫu của app giữ nguyên; câu kiểu Word là một dòng "\u0002<k>" (qs[k]); đoạn đọc chung "\u0003<k>" (psgs[k]); hết đoạn "\u0001"
       qs[k]    { q } câu đã dựng; { ask: "mc" | "tf4" | "text", q } câu chưa có đáp án; { drop: lời báo } không thành câu được. Kèm at (dòng cuối của đề bài, chỗ chèn
                "Đáp án: …"), order (thứ tự lựa chọn của đề gốc, xem preview), warn (lời báo của câu vẫn lưu), text (chữ đã dán)
       skipped  các dòng không thuộc câu nào (tên trường, tên phần, lời dặn…), app liệt kê cho người nhập xem
     Không đoán đáp án: chỉ lấy ở dòng "Đáp án: …", "=> Chọn B", dấu * trước nhãn, "Chọn C" trong lời giải, bảng đáp án. Không thấy, hoặc không khớp lựa chọn nào, thì hỏi.
     Thứ tự: linesW (chia dòng) → appW (khối theo mẫu của app) → headsW (đầu câu) → kindsW (loại từng dòng) → gatherW (gom thành câu, đoạn đọc, mục đáp án; readW đọc từng câu)
     → keyW (ghép mục đáp án) → buildW, psgW (dựng câu, đoạn đọc). */

  /* ---- một dòng, một cụm chữ ---- */
  // xuống dòng của Windows, xuống dòng mềm (Shift+Enter) và ngắt trang của Word đều thành "\n"; gạch nối không ngắt của Word thành "-"; bỏ các mã điều khiển khác (parse dùng
  // \u0001 – \u0003 để đánh dấu). at của câu chưa có đáp án tính theo chữ này
  const plain = (text) => String(text == null ? "" : text).replace(/\r\n?|[\v\f\u2028\u2029]/g, "\n").replace(/\u001e/g, "-").replace(/[\u0000-\u0008\u000e-\u001f]/g, "");
  // chữ để nhận dạng: ghép dấu rời, bỏ kí tự không có bề rộng, khoảng trắng lạ, chữ Ð của bộ gõ cũ
  const tidy = (s) => s.normalize("NFC").replace(/[\u00ad\u200b-\u200f\u2060\ufeff]/g, "").replace(/[\u00a0\u2000-\u200a\u202f\u3000]/g, " ").replace(/Ð/g, "Đ").trim();
  const caps = (s) => /\p{Lu}{2}/u.test(s) && !/\p{Ll}/u.test(s.replace(/\([^)]*\)/g, "")); // viết hoa cả dòng (trừ chữ trong ngoặc)
  const ROMAN = { I: 1, V: 5, X: 10 };
  const toNum = (s) => (/^\d/.test(s) ? +s : [...s].reduce((a, c, i, r) => a + (ROMAN[c] < (ROMAN[r[i + 1]] || 0) ? -ROMAN[c] : ROMAN[c]), 0));

  // đầu câu: "Câu 1.", "Câu 1 (0,5 điểm)", "Bài II:", "Question 3." → { w, n, rest }
  const HEAD_W = /^[*•]?\s*(Câu hỏi|CÂU HỎI|[Cc]âu|CÂU|Bài tập|BÀI TẬP|[Bb]ài|BÀI|[Qq]uestion|QUESTION|Q)\s*\.?\s*(?:số\s+)?(\d{1,3}|[IVX]{1,5})(?![\p{L}\d])(?:\s*[.:)\/–-]+\s*|\s*\t\s*|\s*(?=[([“"\d\p{Lu}]|$))(.*)$/u;
  // "Câu 1–5: Đọc …", "Từ câu 1 đến câu 4", "Questions 1 to 5": lời dặn cho nhiều câu, không phải đầu câu
  const RANGE_W = /^[*•(]?\s*(?:từ\s+)?(?:các\s+)?(?:câu(?:\s+hỏi)?|questions?|bài)\s*(?:số\s+)?\d{1,3}\s*(?:[–—,&-]\s*(?:câu\s+)?\d{1,3}\s*(?:[:.)]|$)|(?:đến|tới|to|and|và)\s+(?:câu\s+|question\s+)?\d{1,3}(?!\d))/i;
  function headOf(t) {
    t = t.replace(/^([*•]?\s*(?:Câu|CÂU|Bài|Question)\s+\d{1,3})\s*\[(?:ID\s*:?\s*)?\d{4,8}\](?=\s*[.:])/, "$1"); // mã câu của trang ôn thi: "Câu 1 [654321]: …"
    const two = /^[*•]?\s*(Câu|CÂU|Bài|BÀI|Question)\s+\d{1,2}\.(\d{1,3})\s*[.:)]\s*(.*)$/.exec(t); // "Câu 1.12. …"
    if (two) return { w: two[1].toLowerCase(), n: +two[2], rest: two[3] };
    const m = HEAD_W.exec(t);
    return m && !RANGE_W.test(t) ? { w: m[1].toLowerCase(), n: toNum(m[2]), rest: m[3] } : null;
  }
  // "1. …", "2) …", "3/ …" → { n, d (dấu), rest }; "1.200 kg", "1/2 + 1/4", "10:30" thì không
  function numHead(t) {
    const m = /^[*•]?\s*(\d{1,3})\s*([.):/])(\s*)(\S.*)$/.exec(t);
    return m && !(/^\d/.test(m[4]) && !m[3]) ? { n: +m[1], d: m[2], rest: m[4] } : null;
  }

  // đầu một mục ở phần đáp án: như đầu câu, thêm "7-don't go"
  function keyHead(t) {
    const m = /^(\d{1,3})\s*[–-]\s*(\D.*)$/.exec(t);
    return headOf(t) || numHead(t) || (m && { n: +m[1], rest: m[2] });
  }

  // "(0,5 điểm)", "[NB]", "(M1 – 0,5đ)" ở đầu, cuối đề bài: điểm (g.pts) và mức độ (g.lv) của câu, không in trong đề bài; chữ khác trong ngoặc thì để nguyên
  const PTS_W = /(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:điểm|đ|points?|pts?|marks?)(?![\p{L}\d])/iu;
  const LV_W = [[1, /^(?:m(?:ức)?(?: độ)? ?1|nb|nhận biết|biết)$/], [2, /^(?:m(?:ức)?(?: độ)? ?2|th|thông hiểu|hiểu)$/], [3, /^(?:m(?:ức)?(?: độ)? ?[34]|vdc?|vdt|vận dụng(?: thấp| cao)?)$/]];
  const ptsW = (m) => (m ? vnNum(m[1].replace(".", ",")) : null);
  function tagOf(t, g) {
    if (/^\d[A-Z]\d[A-Z\d.-]{0,9}$/.test(t)) return true; // mã dạng bài "[2D1Y1-1]": bỏ
    const p = PTS_W.exec(t), rest = (p ? t.replace(p[0], " ") : t).replace(/[\s,;:|/–-]+/g, " ").trim().toLowerCase(), lv = LV_W.find(([, re]) => re.test(rest));
    if ((rest && !lv) || (!p && !lv)) return false;
    if (p) g.pts = ptsW(p);
    if (lv) g.lv = lv[0];
    return true;
  }
  function headTags(s, g) {
    for (let m; (m = /^\s*[([]\s*([^()[\]]{1,40})[)\]]\s*[.:]?\s*/.exec(s)) && tagOf(m[1], g);) s = s.slice(m[0].length);
    return s;
  }
  function endTags(s, g) {
    const m = /\s*[([]\s*([^()[\]]{1,40})[)\]]\s*([.:]?)\s*$/.exec(s);
    return m && m.index && tagOf(m[1], g) ? s.slice(0, m.index) + m[2] : s;
  }

  // nhãn lời giải ở đầu dòng: "Lời giải:", "Bài giải", "Giải thích: …", "Hướng dẫn giải"; "Giải phương trình …" là đề bài
  const SOL_W = /^[*•–-]?\s*(?:(?:hướng dẫn|lời|bài|cách|phương pháp)\s+giải(?:\s+(?:chi tiết|tham khảo))?|phương pháp|hdg?(?=\s*:)|hướng dẫn(?:\s+(?:trả lời|làm bài))?|giải(?:\s+(?:thích|chi tiết))?(?:\s+chi tiết)?|gợi ý(?:\s+(?:trả lời|làm bài|đáp án))?|explanations?|solutions?)\s*(?::\s*|\.\s+|$)/i;
  const ARROW_W = "(?:[=–-]*>|[⇒→➔➜])";
  /* dòng đáp án → chữ sau nhãn ("" khi đáp án ở dòng sau), không phải dòng đáp án → null: "Đáp án: B", "Đáp án đúng là B. 15", "Đáp án B", "=> Chọn B", "Vậy chọn đáp án B.",
     "Key: B", "ĐA: B", "Phương án đúng là B", "Trả lời: 205", "Đáp số: 40 cm". "Đáp án A sai vì …", "Chọn A, B, C hoặc D", "Chọn từ thích hợp" không phải */
  function ansLine(t) {
    const s = t.replace(new RegExp("^(?:" + ARROW_W + "|[•*–-])+\\s*"), "").replace(/^[([]\s*(?=đáp)/i, "").replace(/^(?:vậy|do đó|nên)[\s,]+/i, "");
    let m = /^(?:(?:đáp\s*án|phương\s*án|câu\s*trả\s*lời)(?:\s+(?:đúng|cần chọn|chính xác))*(?:\s+là)?|đ\/\s*[aá]|(?:the\s+)?(?:correct\s+)?answers?(?:\s+is)?|key|ans|trả\s*lời|đáp\s*số)\s*[:=]\s*(.*)$/i.exec(s)
      || /^(?:ĐA|Đ\.A)\s*[:.]\s*(.*)$/.exec(s) || /^(?:(?:đáp\s*án|phương\s*án|câu\s*trả\s*lời)(?:\s+(?:đúng|cần chọn|chính xác))+\s+là|(?:the\s+)?correct\s+answer\s+is)\s+(.+)$/i.exec(s)
      || /^(?:đáp\s*án|key|answer)(?:\s+là)?(?:\s*[.–-]?\s*(?=\(?[A-H])|\s+(?=[-−–\d]))(\(?[A-H]\)?\s*(?:$|[.)–-](?!\s*(?:sai|loại|không đúng)).*)|[-−–]?\d[\d.,/]*(?:\s?\p{L}{1,3}[²³23]?)?)$/iu.exec(s);
    if (m) return (/^[^([]*[)\]]$/.test(m[1]) ? m[1].slice(0, -1) : m[1]).trim(); // "(Đáp án: B)"
    m = /^(?:ta\s+)?chọn(?:\s+(?:đáp\s*án|phương\s*án|câu|ý)(?:\s+đúng)?(?:\s+là)?)?\s*:?\s*(\(?[A-H]\)?(?![\p{L}\d]))(?!\s*(?:[,;/]|và|hoặc|hay)\s*[A-H](?![\p{L}\d]))(.*)$/iu.exec(s);
    if (m) return (m[1] + m[2]).trim();
    m = /^chọn\s*:?\s*((?:[ĐS][\s,;–-]*){2,8}|[-−–]?\d[\d\s.,/]*(?:\s\S{1,6})?)$/.exec(s.replace(/^chọn/i, "chọn")); // "=> Chọn Đ S S Đ", "=> Chọn 3,46"
    return m ? m[1] : null;
  }
  // đáp án ở cuối dòng: "D. 36 => Chọn B", "D. 36. Đáp án: C", "(Đáp án: B)"; câu không có lựa chọn: "… kg. Đáp án: 5030"
  const INL_W = new RegExp("(?:^|[\\s.;,([]+)(?:" + ARROW_W + "\\s*(?:[Đđ]áp\\s*án(?:\\s+đúng)?(?:\\s+là)?|[Cc]họn(?:\\s+(?:đáp\\s*án|phương\\s*án|câu|ý))?)\\s*:?|(?:Đáp\\s*án(?:\\s+đúng)?(?:\\s+là)?|ĐÁP\\s*ÁN|ĐA|Key|KEY|Answer|ANSWER)\\s*:)\\s*(\\(?[A-H]\\)?|(?:Đúng|Sai|[ĐS])(?:[\\s,;–-]*(?:Đúng|Sai|[ĐS])){0,7})\\s*[.)\\]]*$");
  const INLT_W = /^(.*?\S)[\s.;,([]+(?:Đáp\s*(?:án|số)|ĐÁP\s*(?:ÁN|SỐ)|Key|Answer)\s*:\s*(\S.*?)\s*[)\]]?$/;
  // "… 12 + 12 = 24. Chọn C", "Vậy đáp án đúng là B." ở cuối một dòng của lời giải
  const SOLA_W = /(?:^|[\s.,;:(]+)(?:(?:[=–-]*>|[⇒→➔])\s*)?(?:(?:vậy|nên|do đó|suy ra)[\s,]+)?(?:ta\s+)?(?:chọn(?:\s+(?:đáp\s*án|phương\s*án|câu|ý))?|đáp\s*án(?:\s+(?:đúng|cần chọn|chính xác))+(?:\s+là)?|(?:[=–-]*>|[⇒→➔])\s*đáp\s*án(?:\s+là)?)\s*:?\s*([A-H])(?!\p{L})\s*[.)]*$/iu;

  const isT = (x) => /^(?:đ|t)/i.test(x); // "Đ", "Đúng", "T", "True"
  // "Đ S Đ S", "ĐSĐS", "Đúng, Sai, …", "a) Đ b) S c) S d) Đ", "T F T F" → [true, false, …]; không phải → null
  function tfList(s) {
    const t = s.replace(/(^|[\s,;|([–-])([a-dA-D])\s*[).:–-]\s*/g, "$1").trim();
    const w = /^[ĐS]{2,8}$/.test(t) ? [...t] : t.split(/[\s,;|./()[\]–-]+/).filter((x) => x && !/^[a-d]$/.test(x));
    return w.length && w.every((x) => /^(?:đúng|sai|true|false)$/i.test(x) || /^[ĐSđsTF]$/.test(x)) ? w.map(isT) : null;
  }
  // chữ cái đáp án đứng đầu v: "B", "(B)", "b)", "B. 15" → { k, rest }; hai chữ trở lên ("A, C") → { many }; "a) B; b) C", "a cat" → null
  function letterW(v) {
    const m = /^["“(]?\s*([A-Ha-h])\s*["”)]?(?=$|[\s.,:;)/–&+-])/.exec(v);
    if (!m) return null;
    if (/^["“(]?\s*[A-H]\)?(?:\s*(?:[,;/&+]|và|hoặc|and)\s*\(?[A-H](?![\p{L}\d]))+/iu.test(v)) return { many: true };
    if (/^[a-h]\s+\p{L}|^[a-h]\s*[.):]\s*(?:[A-H](?!\p{L})|.*[\s;,][b-h]\s*[).])/u.test(v)) return null;
    return { k: LET.indexOf(m[1].toUpperCase()), rest: v.slice(m[0].length).replace(/^[\s.,:;)–-]+/, "") };
  }
  // "40 cm²", "1.200 đồng", "2.5", "3/4", "2,5 ± 0,1 kg" → { ans, tol, unit }; không phải một số kèm đơn vị → null. "cm2" (Word mất chữ nhỏ trên cao) → "cm²"
  function numW(v) {
    const s = v.replace(/(mm|cm|dm|dam|hm|km|m)([23])(?![\p{L}\d])/gu, (x, u, k) => u + (k === "2" ? "²" : "³")).replace(/\s*[.;]$/, "");
    const m = /^([-−–+]?)\s*(\d[\d\s.,]*?(?:\s*\/\s*\d+)?)\s*(?:(?:±|\+\/?-)\s*(\d+(?:[.,]\d+)?)\s*)?(?:\(\s*(\D{1,25}?)\s*\)|(\D{0,25}(?:\/\s?\d+\s\D{1,12})?))$/.exec(s);
    if (!m) return null;
    // dấu chấm trước đúng ba chữ số là ngăn hàng nghìn ("1.200"), còn lại là dấu thập phân ("2.5")
    const val = (t) => (/^[1-9]\d{0,2}(?:[ .]\d{3})+(?:,\d+)?$/.test(t) ? +t.replace(/[ .]/g, "").replace(",", ".") : /^\d+(?:[.,]\d+)?$/.test(t) ? +t.replace(",", ".") : NaN);
    const neg = /[-−–]/.test(m[1]), f = /^(\d+)\s*\/\s*(\d+)$/.exec(m[2]), unit = (m[4] || m[5] || "").trim();
    const ans = f ? (+f[2] ? `${neg ? "-" : ""}${+f[1]}/${+f[2]}` : NaN) : (neg ? -1 : 1) * val(m[2].trim());
    if (Number.isNaN(ans) || (unit && !/^[\p{L}°%‰$€Å][^=<>;:,?!()]*$/u.test(unit))) return null;
    return Object.assign({ ans }, m[3] ? { tol: val(m[3]) } : {}, unit ? { unit } : {});
  }
  /* Chỗ trống của câu điền: "……", "....", "____", "…" đứng riêng ("= … kg"), ô vuông "□" → [[đầu, cuối], …]. Dấu ba chấm của dãy số ("2; 4; 6; …"), chỗ lược của đoạn
     trích ("[…]", "(...)"), dấu ngập ngừng liền sau chữ ở giữa câu thì không */
  function blanksW(s) {
    const out = [], re = /…[ \t]?(?:[.…]+[ \t]?)*|\.{3,}(?:[ \t]?[.…]+)*|(?:\.[ \t]){3,}\.?|_{2,}(?:[ \t]?_+)*|[□☐▢◻⬜]/g;
    for (let m; (m = re.exec(s));) {
      const t = m[0].trimEnd().replace(/…\.$/, "…"), a = m.index, b = a + t.length, pre = s.slice(0, a), post = s.slice(b);
      const loose = /^(?:…|\.{3})$/.test(t) && (/[,;]\s*$/.test(pre) || (/[[(]\s*$/.test(pre) && /^\s*[\])]/.test(post)) || (/[\p{L}\d”"!?]$/u.test(pre) && /\S/.test(post)));
      if (!loose) out.push([a, b]);
    }
    return out;
  }
  /* "[5030]": chỗ trống kèm đáp án của mẫu app → kết quả của biểu thức, không phải → null ("[…]", "[NB]", "trên đoạn [0; 2]"). strict (trong đề Word, câu không có đáp án): cả
     "a[0]", "[Ag(NH3)2]OH", "= [1, 2, 3]", "góc [S, BC, A]", "[(14 − 4) · 5] : 10 = ……" cũng không */
  function keyBlank(S, strict) {
    const b = /\[([^\]]+)\]/.exec(S), pre = b && S.slice(0, b.index), post = b && S.slice(b.index + b[0].length);
    if (!b || /^[\s.…_]*$/.test(b[1]) || tagOf(b[1], {}) || (/^[^;|]+;[^;|]+$/.test(b[1]) && /(?:đoạn|khoảng|trên|thuộc|tập|∈|interval|on)\s*$/i.test(pre))) return null;
    const odd = strict && (!/(?:^|[\s=(:“"])$/.test(pre) || !/^(?:$|[\s.,;:!?)”"°%])/.test(post) || /^\s*[·:×*+−/-]\s*[\d([]/.test(post) || /[,;()"']/.test(b[1].replace(/\d,\d/g, "")) || blanksW(S).length);
    return odd ? null : b;
  }

  /* ---- tên phần, lời dặn, mục đáp án ---- */
  const SEC_W = /^[*•]?\s*(?:PHẦN|Phần|PART|Part|SECTION|Section)\s*(?:[IVX]{1,4}|\d{1,2}|[A-H])(?![\p{L}\d])/u; // "PHẦN I", "Part B"
  const TITLE_W = /^[*•]?\s*(?:(?:[IVX]{1,4}|[A-H]|\d{1,2})\s*[.:)/–-]\s*)?(?:PHẦN\s+|Phần\s+)?(?:(?:TRẮC NGHIỆM|TỰ LUẬN|ĐỌC|VIẾT|LÀM VĂN|TẬP LÀM VĂN|CHÍNH TẢ|LUYỆN TỪ|KIỂM TRA|TIẾNG VIỆT|LISTENING|SPEAKING|READING|WRITING|PHONETICS|PRONUNCIATION|VOCABULARY|GRAMMAR|LANGUAGE|USE OF ENGLISH)(?!\p{L}).*|(?:[Tt]rắc nghiệm|[Tt]ự luận|[Đđ]ọc hiểu|[Ll]àm văn|[Tt]ập làm văn|[Kk]iểm tra (?:đọc|viết))(?:\s+khách quan)?\s*[:.]?\s*(?:\([^()]*\)\s*[:.]?)?)$/u; // "II. TỰ LUẬN (6 điểm)", "Trắc nghiệm"
  const isTitle = (t) => SEC_W.test(t) || TITLE_W.test(t);
  const ROMAN_W = /^[IVX]{1,4}\s*[.:)/–-]\s*\S/; // "I. Choose …": tên phần, hay phát biểu I, II, III của một câu (kindsW xét)
  // lời dẫn đoạn đọc chung: "Đọc đoạn văn sau và trả lời câu hỏi", "Dùng thông tin sau cho Câu 1 và Câu 2: …", "Read the passage and choose …"
  const LEAD_W = /^(?:[*•–-]\s*)?(?:(?:[IVX]{1,4}|\d{1,2}|[A-H])\s*[.:)/–-]\s*|(?:từ\s+)?(?:câu|questions?|bài)\s*\d{1,3}\s*(?:[–-]|đến|to|and|và)\s*(?:câu\s*)?\d{1,3}\s*[:.)]\s*)?(?:(?:em\s+)?hãy\s+)?(?:đọc\s+(?:(?:thầm|kĩ|kỹ|hiểu|lại|và\s+\S+)\s+)*(?:các\s+|những\s+|một\s+)?(?:đoạn|bài|văn bản|câu chuyện|truyện|thông tin|mẩu|ngữ liệu|khổ|phần|bảng|tư liệu|tài liệu)|dựa vào\s+(?:các\s+)?(?:đoạn|thông tin|bài|văn bản|tư liệu|bảng|dữ kiện)|(?:cho|sử dụng|dùng)\s.{3,80}(?:trả lời|làm|cho)\s+(?:các\s+)?câu|read\s+(?:the|this|these|an?)\s+(?:[\w-]+\s+){0,4}?(?:passage|text|paragraph|story|letter|e-?mail|article|advertisement|notice|sign|conversation|dialogue|extract|information|announcement|leaflet|poster|poem|entry|lines|sentences|blog|diary|recipe|menu|timetable|schedule)s?)(?=.*(?:sau|dưới đây|trả lời|thực hiện|hoàn thành|following|below|answer|choose|mark|complete|fill|decide|:))/i;
  const TELL_W = /^(?:[*•–-]\s*)?(?:(?:em\s+)?hãy\s+)?(?:khoanh|chọn|điền|nối|đánh dấu|đúng ghi|ghi đúng|trả lời|thí sinh|học sinh|choose|circle|mark|fill|complete|match|listen|look|put|find|rewrite|reorder|rearrange|give|supply|underline|odd one out|write)(?!\p{L})/iu; // lời dặn làm bài
  const END_W = /^[\s*=_–—.-]*(?:hết|the end|end)[\s*=_–—.!-]*$/i;
  const FOOT_W = /^\(?\s*(?:cán bộ coi thi|giám thị|thí sinh không|học sinh không được|họ,? (?:và )?tên|họ tên|số báo danh|sbd\s*:|chữ k[íý]|mã đề|đề\s+(?:thi\s+|kiểm tra\s+|này\s+)?(?:gồm|có)\s+\d+\s+(?:trang|câu)|trang\s+\d+\s*(?:$|[/–-]))/i;
  const KEY_W = /^[\s*•=_–—-]*(?:[IVX]{1,4}\s*[.)]\s*)?(?:(?:bảng|phần)\s+)?(?:đáp\s*án|answers?\s*keys?|keys?|hướng\s*dẫn\s*(?:chấm|giải)|lời\s*giải)(?:\s+(?:và|chi tiết|tham khảo|đề)(?!\p{L}).*)?[\s:.=_*–—-]*$/iu; // tên mục đáp án đứng riêng một dòng
  const DOTS_W = /^[\s.…_–—=*-]*$/; // dòng chấm, dòng kẻ để viết bài
  const secId = (t) => { const m = /^[*•]?\s*(?:(?:phần|part|section)\s*)?([IVX]{1,4}|\d{1,2}|[A-H])(?![\p{L}\d])/iu.exec(t); return m ? (/^(?:[IVX]+|\d+)$/.test(m[1]) ? toNum(m[1]) : m[1].toUpperCase()) : null; }; // "PHẦN II" → 2, "B. VIẾT" → "B"
  // tên phần → { id, phần tự luận (essay), đúng/sai (tf), trắc nghiệm (mc), điểm của cả phần (pts) }
  const secOf = (t) => ({
    id: secId(t), essay: /tự luận|làm văn|(?:^|[\s.])viết(?!\p{L}| chính tả)|writing|write\s+(?:a|an|about|\d+)(?!\p{L})|essay/iu.test(t) && !/trắc nghiệm/i.test(t),
    tf: /đúng\s*(?:[/,-]|hoặc|hay)?\s*sai|true\W.{0,12}\Wfalse/i.test(t), mc: /trắc nghiệm|lựa chọn|khoanh|chọn|choose/i.test(t),
    pts: ptsW((t.match(/\([^()]*\)/g) || []).map((x) => PTS_W.exec(x)).find(Boolean))
  });
  // "a) B; b) C": đáp án của một bài có n câu con → ["B", "C"]
  const subAns = (t, n) => { const m = []; t.replace(/(?:^|[\s,;])[a-h]\s*[).:–-]?\s*([A-H])(?!\p{L})/gu, (x, c) => m.push(c)); return m.length === n ? m : null; };
  // cả dòng khớp các cụm one nối nhau → danh sách các nhóm của từng cụm, không → null. Trong one, hai chỗ kề nhau không được cùng nhận khoảng trắng (dòng dài mà không khớp thì chạy rất lâu)
  const allOf = (t, one, f) => {
    if (!new RegExp("^\\s*(?:" + one + ")+$", "iu").test(t)) return null;
    const out = [];
    t.replace(new RegExp(one, "giu"), (x, ...a) => { out.push(f(a)); return ""; });
    return out;
  };
  // "1B 2C 3B", "1.B; 2.C", "Câu 1: B  Câu 2: C", "1. ĐSĐS 2. SĐĐS" → [[số câu, chữ], …]
  const pairsOf = (t) => {
    const p = /[A-HĐS]/.test(t) && allOf(t.replace(/(?:câu|question|bài)\s*(?=\d)/gi, ""), "(\\d{1,3})\\s*(?:[.):/–-]\\s*)?(\\(?[A-H]\\)?|[ĐS](?:[\\s,;–-]*[ĐS]){1,7})(?!\\p{L})[\\s.,;|/–-]*", (a) => [+a[0], a[1]]);
    return p && p.every((x) => !/[a-z]/.test(x[1])) ? p : null;
  };
  // "6. is singing <tab> 7. don't go", "1.dương, 2-Sai, 3.A": số tăng từng câu một → [[6, "is singing"], …], không → null. Chỉ cách nhau một dấu cách thì mỗi đáp án phải ngắn
  const manyOf = (t) => {
    const re = /(^|\t|[,;|]|\s)\s*(?:(?:[Cc]âu|CÂU|Question)\s*)?(\d{1,3})(?:\s*(?:[./](?:\s+|(?!\d))|[):–-]\s*)(?=\S)|(?=[A-HĐS](?!\p{Ll})))/gu, at = [];
    for (let m; (m = re.exec(t));) if (at.length ? +m[2] === at[at.length - 1].n + 1 : !m.index) at.push({ n: +m[2], a: m.index, b: re.lastIndex, wide: m[1] !== " " || /\s{2}/.test(m[0].slice(0, 2)) });
    const out = at.map((x, i) => [x.n, t.slice(x.b, (at[i + 1] || { a: t.length }).a).replace(/[\s,;|]+$/, "").trim()]);
    return at.length > 1 && out.every(([, v]) => v && v.length <= 60) && (at.slice(1).every((x) => x.wide) || out.every(([, v]) => v.split(" ").length < 5 && !/=/.test(v))) ? out : null;
  };
  // chữ của một mục đáp án còn lẫn mục khác, chưa tách được: "ozone, 3A, 4.B", "29, 8.15 cm", "57 2.13"
  const mixedW = (t) => !numW(t) && /(?:^|[\s,;])\d{1,3}\s*[.):–-]?\s*[A-HĐS](?!\p{L})|[,;\t]\s*\d{1,3}\s*[.):–-]\s*\S|^[\d.,/]+\s+\d{1,3}\.\d/u.test(t);
  // "a) Đ", "1b S", "2c-Đúng" → [[số câu hay "", ý, chữ], …]: ô của bảng đáp án đúng/sai
  const cellsOf = (t) => allOf(t, "(?:(\\d{1,2})\\s*)?([a-d])\\s*(?:[).:–-]\\s*)?(đúng|sai|đ|s)(?!\\p{L})[\\s,;|.]*", (a) => [a[0] || "", a[1].toLowerCase(), a[2]]);
  // "Câu 1 2 3", "Câu 1 <tab> Câu 2": hàng số câu của bảng đáp án → [1, 2, 3]
  const numRow = (t) => { const m = /^câu(?:\s+(?:hỏi|số))?\s*[:.]?\t\s*(\d{1,3})$/i.exec(t) || /^(?:câu(?:\s+(?:hỏi|số))?|question|bài|stt)?\s*[:.|]?\s*((?:\d{1,3}(?:[\s|,;]+|$)){2,})$/i.exec(t.replace(/([\s|])(?:câu|question)\s*(?=\d)/gi, "$1")); return m && m[1].match(/\d+/g).map(Number); };

  /* ---- lựa chọn của một câu ---- */
  const LB_W = /^(?:\*\s?)?(?:\(([A-Ha-h])\)|([A-H])\s?(?:[.)]|\/(?=\s))|([a-h])\s?(?:[.)]|\/(?=\s)))/; // nhãn ở đầu dòng
  const lbOf = (t) => { const m = LB_W.exec(t); return m ? m[1] || m[2] || m[3] : ""; };
  /* Nhãn lựa chọn trong S: "A." "B)" "*C." "(D)", chữ thường "a)" (hay "a." ở đầu dòng, sau tab). Trả về dãy nhãn đủ A, B, C… dài nhất: { items: [{ star, t }] theo thứ tự
     A, B, C, start (chỗ hết đề bài), up (chữ hoa), own (nhãn nào cũng ở đầu dòng), any (có dãy chữ hoa), top (nhãn đứng cuối) }, không có thì null. Nhãn ở đầu dòng, sau tab
     hay hai dấu cách được tin trước (cả khi xếp hai cột A C / B D); nhãn chỉ cách một dấu cách thì phải đủ bốn chữ, hoặc nhãn A ở đầu dòng, hoặc đứng sau dấu câu, để
     "vuông tại A. Gọi M là …" không thành lựa chọn. */
  function labelsOf(S) {
    const all = [], re = /(^|\s)(\*\s?)?(\(?)([A-Ha-h])(\s?[.)/])/g;
    for (let m; (m = re.exec(S));) {
      const at = m.index + m[1].length, up = m[4] < "a", d = m[5].trim(), line = !at || S[at - 1] === "\n", wide = line || /\t$|\s\s$/.test(S.slice(Math.max(0, at - 2), at));
      if ((m[3] && d !== ")") || (d === "/" && /\S/.test(S[re.lastIndex] || " ")) || (!up && d !== ")" && !wide)) continue;
      all.push({ k: LET.indexOf(m[4].toUpperCase()), up, star: !!m[2], paren: !!m[3], at, end: re.lastIndex, line, wide });
    }
    const pick = (T) => {
      let best = null;
      const take = (r) => { const v = r.length * 4 + (r[0].line ? 2 : r[0].wide ? 1 : 0); if (!best || v >= best.v) best = { v, r }; };
      T.forEach((a, i) => {
        if (a.k) return;
        const stop = T.findIndex((t, x) => x > i && !t.k && t.line), R = T.slice(i, stop < 0 ? T.length : stop), W = R.filter((t) => t.wide), ks = W.map((t) => t.k).sort((x, y) => x - y);
        if (a.wide && W.length > 1 && ks.every((k, x) => k === x)) { take(W); return; }
        const r = [a];
        for (let e = 1, from = 1; e < 8; e++) {
          const c = R.slice(from).filter((t) => t.k === e), had = (t) => S.slice(r[r.length - 1].end, t.at).trim(); // "B. C. Mác": chữ C. ngay sau nhãn B. là tên người
          const n = c.find((t) => t.line) || c.find((t) => t.wide) || c.find(had) || c[0];
          if (!n) break;
          r.push(n); from = R.indexOf(n) + 1;
        }
        if (r.length > 1 && (a.wide || r.length > 3 || (!a.up && (!a.paren || r.length > 2)) || /[?:=…_.)]\s*$/.test(S.slice(0, a.at)))) take(r);
      });
      return best && best.r;
    };
    const U = pick(all.filter((t) => t.up)), low = pick(all.filter((t) => !t.up)), r = U && (U.every((t) => t.wide) || !low || !low.every((t) => t.line)) ? U : low;
    if (!r) return null;
    const by = r.slice().sort((a, b) => a.at - b.at), txt = (t) => S.slice(t.end, (by[by.indexOf(t) + 1] || { at: S.length }).at).replace(/\s+/g, " ").trim();
    if (by.slice(0, -1).some((t) => /^[,;]\s*(?:và|hoặc|or|and)?$/i.test(txt(t)))) return null; // "trong mỗi ý a), b), c), d)"
    if (by.filter((t) => !t.line && /(?:^|\n)\s*\d{1,2}\s*[.)][^\n]*$/.test(S.slice(0, t.at))).length > 1) return null; // hai cột để nối: "1. 12 × 3 <tab> a. 45"
    return { items: r.slice().sort((a, b) => a.k - b.k).map((t) => ({ star: t.star, t: txt(t) })), start: by[0].at, up: r[0].up, own: r.every((t) => t.line), any: !!U, top: by[by.length - 1].k };
  }

  /* ---- đọc, dựng một câu ---- */
  const BOX_W = /^[□☐▢◻⬜]\s*|\s*[□☐▢◻⬜]$/;
  /* readW(g): các dòng của một câu g.ls → { tags (điểm, mức), S (đề bài kèm lựa chọn), lab (labelsOf(S)), ans (chữ của các dòng đáp án), sol (các dòng lời giải), solAns (chữ cái
     ở lời giải), svg, at }. Đi từng dòng: đề bài và lựa chọn, đến dòng đáp án hay "Lời giải:" thì phần sau là lời giải */
  function readW(g) {
    const r = { tags: {}, ans: [], sol: [], solAns: [], svg: [], at: g.ls[0].i }, main = [];
    let st = "main", pad = 0, lost = false; // lost: trong lời giải có dòng hỏi "…?" rồi "A. …", tức là một câu khác bị dính vào; từ đó không lấy đáp án nữa
    g.ls.forEach((l, k) => {
      let t = k ? l.t : headTags(l.t, r.tags);
      if (!main.length) t = t.replace(/^đề\s*bài\s*:\s*/i, "");
      if (!t || DOTS_W.test(t)) return;
      if (t[0] === ">") { r.sol.push(t.replace(/^>\s*/, "")); return; }
      if (/^<svg/i.test(t)) { r.svg.push(t); return; }
      const lv = /^Mức(?:\s+độ)?\s*:\s*(.+)$/i.exec(t), f = lv && LV_WORDS.find(([, re]) => re.test(lv[1].trim().toLowerCase().replace(/\.$/, "")));
      if (f) { r.tags.lv = f[0]; return; }
      if (st === "sol" && /^\(?a/i.test(lbOf(t)) && /\?["”]?$/.test(r.sol[r.sol.length - 1] || "")) lost = true;
      if (lost) { r.sol.push(t.replace(SOLA_W, "")); return; }
      const s = !(g.key && !k && /^(?:explanation|solution)s?$/i.test(t)) && SOL_W.exec(t); // "24. explanation" ở mục đáp án là đáp án
      if (s) { st = "sol"; t = t.slice(s[0].length); if (!t) return; }
      const a = /^đáp\s*số/i.test(t) && (st === "sol" || (g.key && main.length)) ? null : ansLine(t); // "Đáp số" cuối bài giải là lời giải
      if (a != null) { if (a && !DOTS_W.test(a)) r.ans.push(a); st = a ? "sol" : "wait"; return; }
      if (st === "wait") { st = "sol"; if (t.length <= 60 && !LB_W.test(t) && !labelsOf(t)) { r.ans.push(t); return; } }
      if (st === "sol") { r.sol.push(t); return; }
      const i = INL_W.exec(t);
      if (i) { r.ans.push(i[1]); t = t.slice(0, i.index); }
      if (!main.length && r.tags.pts == null) t = endTags(t, r.tags);
      r.at = l.i;
      if (!t) return;
      pad = l.pad > 1 && (pad || /^(?:for|while|if|elif|else|def|class|try|except|with)(?!\w).*:$/.test((main[main.length - 1] || "").trim())) ? l.pad : 0; // lệnh thụt vào của Python: giữ
      main.push("\u00a0".repeat(pad) + t);
    });
    if (r.tags.pts == null && main.length) main.push(endTags(main.pop(), r.tags));
    // đoạn chữ bị ngắt dòng giữa câu (dán từ PDF, tin nhắn): dòng trước dài mà dòng sau bắt đầu bằng chữ thường thì nối lại
    r.S = main.reduce((a, t) => (a ? a + (/^\p{Ll}(?!\s?[.)])/u.test(t) && a.length - a.lastIndexOf("\n") > 45 && !/[.:;?!]$/.test(a) ? " " : "\n") + t : t), "");
    r.lab = labelsOf(r.S);
    const da = main.findIndex((t) => /^[*-]\s+\S/.test(t)), dash = da > 0 ? main.slice(da) : []; // lựa chọn viết theo mẫu của app: "* đúng", "- sai"
    if (!r.lab && dash.length > 1 && dash.every((t) => /^[*-]\s+\S/.test(t)) && dash.some((t) => t[0] === "*")) {
      r.S = main.join("\n");
      r.lab = { items: dash.map((t) => ({ star: t[0] === "*", t: t.replace(/^[*-]\s+/, "") })), start: main.slice(0, da).join("\n").length, up: true, own: true };
    }
    const box = main.slice(-4); // "Đúng ghi Đ, sai ghi S:" rồi bốn dòng có ô vuông ở đầu hay cuối dòng, không ghi a), b), c), d)
    if (!r.lab && main.length > 4 && YESNO_W.test(main[0]) && box.every((t) => BOX_W.test(t)) && !main.slice(0, -4).some((t) => BOX_W.test(t))) {
      r.S = main.join("\n");
      r.lab = { items: box.map((t) => ({ t: t.replace(BOX_W, "") })), start: main.slice(0, -4).join("\n").length, up: false, own: true };
    }
    const x = r.S.lastIndexOf("\n") + 1, i = !r.lab && !r.ans.length && INLT_W.exec(r.S.slice(x));
    if (i) { r.ans.push(i[2]); r.S = r.S.slice(0, x) + i[1]; }
    // bỏ "Chọn C" khỏi lời giải: khi làm bài app xáo các lựa chọn nên chữ C không còn đúng
    r.sol = r.sol.map((t) => {
      const m = SOLA_W.exec(t);
      if (!m || /(?:không|đừng|loại)\s*$/i.test(t.slice(0, m.index + 1))) return t;
      r.solAns.push(m[1]);
      return t.slice(0, m.index) + (/[.;]/.test(m[0].slice(0, 3)) ? "." : "");
    }).filter(Boolean);
    return r;
  }

  const VN_W = /[À-ỹĐđ]/;
  const PICK_W = /khoanh|chọn\s+(?:một\s+)?(?:đáp\s*án|phương\s*án|câu|ý|chữ|từ|số|kết quả)|đáp\s*án\s*(?:đúng|nào)|câu\s*trả\s*lời\s*(?:đúng|nào)|choose|circle/i; // lời dặn chọn một đáp án
  // đề bài mở ("Kể tên …", "Vì sao …", "Đặt câu …"): đáp án viết bằng lời là gợi ý để con tự chấm, app không so chữ được
  const OPEN_W = /(?:^|[.:;?!\n]\s*)(?:(?:theo em|em hãy|bạn hãy|hãy)[\s,]+)*(?:kể|nêu|giải thích|trình bày|đặt\s+(?:một\s+|hai\s+|\d+\s+)?câu|viết\s+(?:một\s+|\d+\s+)?(?:đoạn|bài|câu(?!\s+trả))|vì sao|tại sao|so sánh|mô tả|tả|chứng minh|why|explain|describe|compare)(?!\p{L})/iu;
  const YESNO_W = /đúng(?:\s+\S+){0,3}\s+(?:hay|hoặc)\s+sai|đúng\s*[/,-]\s*sai|nào(?:\s+\S+){0,2}\s+đúng[^.?!]*nào(?:\s+\S+){0,2}\s+sai|có\s+đúng\s+không|sai\s*ghi\s*s|ghi\s*(?:chữ\s*)?đ(?!\p{L})|đ\s*\/\s*s(?!\p{L})|true\s*(?:or|\/)\s*false|correct\s*\?/iu; // "đúng hay sai", "Đúng ghi Đ"
  /* Khi làm bài, app xáo các lựa chọn, nên chữ cái của đề gốc không còn đúng chỗ (Phiên K7).
     refsW(o, en): các lựa chọn o, lựa chọn nhắc tới lựa chọn khác viết lại cho đúng dù xáo: nhắc mọi lựa chọn kia ("Cả A, B, C đều đúng", "Cả ba đáp án trên") thì ghi "… còn
     lại …"; nhắc vài lựa chọn ("Cả A và B đều đúng") thì chép nội dung của chúng. Có lựa chọn nhắc chữ của chính nó ("A. A và B") thì đó là tên điểm, tên chất: để nguyên.
     Trả về { o, bad: nhãn của lựa chọn không viết lại được (nội dung phải chép quá dài) }.
     XREF_W: lời giải nhắc tới chữ của lựa chọn ("A sai vì …", "Loại đáp án C"): buildW thêm một dòng ghi thứ tự trong đề gốc. */
  const REFS_W = /^(?:(?:cả|tất cả|both|all(?:\s+of)?)\s+)?(?:(?:hai|ba|các|[23])\s+)?(?:(?:đáp án|phương án|câu|ý)\s+)?([A-H](?:\s*(?:[,;&+]|và|hoặc|hay|and|or)\s*[A-H])+)((?:\s+(?:đều|là|are|is))*(?:\s+(?:đúng|sai|không đúng|correct|right|wrong|true|false))?)\s*\.?$/i;
  const ABOVE_W = /^((?:cả|tất cả)(?:\s+(?:các|những|hai|ba|bốn|[234]))*(?:\s+(?:đáp án|phương án|câu|ý kiến|ý|trường hợp|nội dung))?)\s+(?:(?:ở|nêu|kể)\s+)?trên(?!\p{L})/iu;
  const XREF_W = /(?:[Đđ]áp án|[Pp]hương án|[Ll]ựa chọn|[Ll]oại|[Oo]ptions?|[Aa]nswers?|[Cc]hoices?)\s+[A-H](?!\p{L})|(?:^|[\s(,;–-])[A-H](?:\s*(?:,|và|and|&)\s*[A-H])*\s+(?:đều\s+)?(?:đúng|sai|không đúng|loại|correct|wrong|incorrect)(?!\p{L})|^[-•+–]?\s*[A-H]\s*[.:)]\s+\S/u;
  function refsW(o, en) {
    const L1 = /(^|[\s,;&+])([A-H])(?=$|[\s,;&+])/gi, bad = [], ref = o.map((t) => { const m = REFS_W.exec(t), l = []; if (m) m[1].replace(L1, (x, a, c) => l.push(LET.indexOf(c.toUpperCase()))); return m && { l, list: m[1], tail: m[2].trim() }; });
    if (ref.some((r, i) => r && (r.l.includes(i) || r.l.some((k) => k >= o.length)))) return { o, bad };
    return { bad, o: o.map((t, i) => {
      const r = ref[i], last = i === o.length - 1 && i > 1;
      if (last && ABOVE_W.test(t)) return t.replace(ABOVE_W, "$1 còn lại");
      if (last && /^(all|none)\s+(?:of\s+)?(?:the\s+)?above(?!\w)/i.test(t)) return t.replace(/^(all|none)\s+(?:of\s+)?(?:the\s+)?above/i, "$1 of the other answers");
      if (!r) return t;
      const e = en || /^(?:both|all)/i.test(t), say = r.tail ? " " + (/^(?:đúng|sai|không đúng)$/i.test(r.tail) ? "đều " : "") + r.tail : "";
      if (r.l.length === o.length - 1 && !/hoặc|hay|or/i.test(r.list)) return (e ? "All of the other answers" : "Tất cả các đáp án còn lại") + say;
      if (r.l.some((k) => o[k].length > 60)) { bad.push(LET[i]); return t; }
      return (/^(?:cả|both)/i.test(t) ? (e ? "Both " : "Cả ") : "") + r.list.replace(L1, (x, a, c) => `${a}“${o[LET.indexOf(c.toUpperCase())].replace(/[.;,]$/, "")}”`) + say;
    }) };
  }
  /* buildW(g, en): dựng câu từ phần đã đọc (g.r) và mục đáp án (g.key) → { q, order } | { ask, q } | { drop }, kèm at, warn, text. en: chữ app thêm vào bằng tiếng Anh */
  function buildW(g, en) {
    const r = g.r, k = g.key, lab = r.lab, n = lab ? lab.items.length : 0, pts = r.tags.pts != null ? r.tags.pts : g.pts, lv = r.tags.lv || (k && k.tags.lv), warn = [];
    const bai = /^bài/.test(g.h.w), hard = g.sec.essay || (bai && !g.sec.mc), loose = hard || pts != null; // hard: ở phần tự luận, "Bài N" (ở phần trắc nghiệm thì không); loose: cả câu có ghi điểm
    const tell = String(g.tell || ""), flat = (s) => s.replace(/ *\t\s*| {3,}/g, "\u2003").replace(/ +/g, " ").trim(); // "36 + 45 <tab> 80 − 27": giữ khoảng rộng (HTML gộp tab, dấu cách thành một)
    let xs = r.sol.length ? r.sol : k ? k.sol : [];
    const out = (o) => Object.assign({ at: r.at, warn, text: g.o.map((x) => x.trim()).filter(Boolean).join("\n") }, o);
    const full = (q) => Object.assign(q, { x: flat(xs.join("\n")) }, lv ? { lv } : {}, r.svg.length ? { svg: r.svg.join(" ") } : {});
    if (!r.S) return out({ drop: "chưa có nội dung câu hỏi" });

    if (lab) {
      const S = flat(r.S.slice(0, lab.start)), its = lab.items.map((x) => x.t), yesno = g.sec.tf || YESNO_W.test(S);
      // a) đúng/sai từng ý: đáp án là dãy Đ S, "a) Đúng …" ở từng dòng lời giải, hay (Đ), (S) cuối mỗi ý
      const each = (ls) => { // các dòng "a) Đúng …", "b) Sai …", đủ n ý
        const a = Array(n).fill(null);
        ls.forEach((t) => { const m = /^\(?([a-h])\s*[).:–-]?\s*(đúng|sai|đ|s|true|false)(?!\p{L})/iu.exec(t), i = m ? LET.indexOf(m[1].toUpperCase()) : -1; if (i >= 0 && i < n) a[i] = isT(m[2]); });
        return a.every((v) => v != null) ? a : null;
      };
      const mark = lab.up ? [] : its.map((t) => /[([]\s*(Đúng|đúng|Sai|sai|Đ|S)\s*[)\]]\s*\.?$/.exec(t));
      let tf = r.ans.concat(k ? k.ans.concat(k.S) : []).map(tfList).find((a) => a && a.length === n) || each(r.sol) || (k && each(k.S.split("\n").concat(k.sol)));
      if (!tf && mark.length && mark.every(Boolean)) { tf = mark.map((m) => isT(m[1])); mark.forEach((m, i) => (its[i] = its[i].slice(0, m.index).trim())); }
      const four = (more) => (n === 4 ? Object.assign({ q: full(Object.assign({ type: "tf4", q: S || "Mỗi ý sau đúng hay sai?", o: its.map((t) => t.replace(BOX_W, "").replace(/\s*(?:…|\.{3,}|_{2,})+$/, "")) }, more)) }, more ? {} : { ask: "tf4" })
        : { drop: `câu đúng/sai nhiều ý cần đúng 4 ý (đang có ${n})` });
      if (tf) return out(four({ a: tf }));

      // b) một đáp án đúng. own: đáp án ghi ở câu, inSol: ở lời giải, inKey: ở mục đáp án; -2: ghi nhiều đáp án
      const sep = its.slice(0, -1).every((t) => /[;,]$/.test(t)) && !/[;,]$/.test(its[n - 1]);
      let o = sep ? its.map((t) => t.replace(/\s*[;,.]$/, "")) : its, names = o.map(normT), more = [];
      const at = (v) => {
        const a = letterW(v), t = normT(v), i = names.indexOf(t);
        if (a && a.many) return -2;
        if (a && a.k < n) { if (a.rest && normT(a.rest) !== names[a.k]) more.push(a.rest); return a.k; }
        return i >= 0 && names.indexOf(t, i + 1) < 0 ? i : -1; // đáp án ghi bằng chữ của lựa chọn
      };
      const only = (l) => { const a = l.map((c) => LET.indexOf(c.toUpperCase())).filter((i) => i < n); return new Set(a).size === 1 ? a.slice(0, 1) : []; }; // lời giải nhắc hai chữ khác nhau thì không lấy
      const own = r.ans.map(at).filter((i) => i !== -1), stars = its.map((t, i) => (lab.items[i].star ? i : -1)).filter((i) => i >= 0), inSol = only(r.solAns);
      const inKey = k ? k.ans.concat(k.lab ? [] : k.S.split("\n")[0]).map(at).filter((i) => i !== -1).concat(only(k.solAns)) : [];
      // chữ thường a), b), c), d) mà không có đáp án: lời dặn chọn, đề bài là câu hỏi thì là trắc nghiệm; bốn ý là bốn câu trọn vẹn thì là đúng/sai; câu có ghi điểm thì là các phần của bài tự luận
      const whole = n === 4 && lab.own && its.every((t) => /[.!]["”]?$/.test(t));
      const pick = PICK_W.test(S) || (!whole && !/\.$/.test(S) && (PICK_W.test(tell) || g.sec.mc)) || (!loose && ((!lab.own && n > 2) || (/\?$/.test(S) && !whole)));
      if (lab.up || own.length || inKey.length || (!yesno && (stars.length || pick))) {
        const right = own.concat(own.length ? [] : stars, own.length + stars.length ? [] : inSol, own.length + stars.length + inSol.length ? [] : inKey)[0], empty = o.map((t, i) => (t ? "" : LET[i])).filter(Boolean);
        if (empty.length) return out({ drop: `lựa chọn ${empty.join(", ")} đang trống (hình, công thức trong Word không dán theo được): gõ thêm chữ cho lựa chọn` });
        if (right === -2 || (!own.length && stars.length > 1)) return out({ drop: "câu ghi nhiều đáp án đúng; app chỉ chấm câu có một đáp án đúng" });
        const names0 = o, re = refsW(o, en); o = re.o;
        if (re.bad.length) warn.push(`lựa chọn ${re.bad.join(", ")} nhắc tới chữ của lựa chọn khác. Khi làm bài app xáo các lựa chọn, nên thay các chữ A, B… đó bằng nội dung của lựa chọn`);
        if (xs.some((t) => XREF_W.test(t))) xs = xs.concat(`(${en ? "Order in the original test" : "Thứ tự trong đề gốc"}: ${names0.map((t, i) => `${LET[i]}. ${t.replace(/[.;,]$/, "")}`).join("; ")})`);
        const told = !S && !g.psg && tell; // câu chỉ có lựa chọn: lời dặn đứng trên ("Choose the word whose …") là đề bài
        const q = { type: "mc", q: S || (told ? tell.replace(/\s*:$/, ".") : g.psg ? `${en ? "Question" : "Câu"} ${g.h.n}` : en ? "Choose the correct answer." : "Chọn đáp án đúng."), o };
        if (right == null) return out({ ask: "mc", told, q: full(q) });
        const said = [...new Set(own.concat(stars, inSol, inKey))].filter((i) => i >= 0).sort();
        if (said.length > 1) warn.push(`đáp án ghi ở hai chỗ khác nhau (${said.map((i) => LET[i]).join(", ")}): app lấy ${LET[right]}`);
        if (more.length) xs = [more[0]].concat(xs);
        q.o = [o[right]].concat(o.filter((t, i) => i !== right));
        return out({ told, q: full(q), order: o.map((t, i) => (i === right ? 0 : i < right ? i + 1 : i)) });
      }
      if (yesno || (lab.own && n === 4 && !loose)) return out(four());
    }

    // c) không có lựa chọn: có đáp án ngắn thì là câu điền, trả lời bằng số; không thì là tự luận hoặc hỏi
    const S = flat(r.S.replace(/^[→⇒]\s*/, "")), B = blanksW(S), tf1 = TF_APP.exec(S), kb = keyBlank(S, true);
    if (!S) return out({ drop: "chưa có nội dung câu hỏi" });
    // mục đáp án: số, hay chữ ngắn của câu không ghi điểm, là đáp án; câu tự luận, câu ghi điểm thì chữ ở đó là gợi ý để tự chấm
    const kv = !k || k.lab || mixedW(k.S) ? [] : k.ans.length ? k.ans : k.S && !/\n/.test(k.S) && !k.sol.length && (numW(k.S) || B.length || (!loose && k.S.length <= 40)) ? [k.S] : [];
    if (k && k.S && !kv.length && !r.sol.length && !mixedW(k.S)) xs = k.S.split("\n").concat(k.sol);
    const v0 = r.ans[0] || kv[0] || "", eq = /^(?:[a-zA-Z]\s*=|[A-H]\s*[.):])\s*(\S.*)$/.exec(v0), v = eq && numW(eq[1]) ? eq[1] : v0; // "x = 25": đáp án là 25; "B. 56" mà không thấy lựa chọn: 56
    const num = numW(v), one = tfList(v), isEssay = /^\(?tự luận\)?$/i.test(v) || (!num && OPEN_W.test(S) && v.split(" ").length > 2);
    const essay = () => {
      if (v && !/^\(?tự luận\)?$/i.test(v)) xs = [v].concat(r.ans.slice(1), xs);
      const c = en ? "Correct and complete" + (xs.length ? ", like the guide" : "") : "Bài làm đúng, đủ ý" + (xs.length ? " như gợi ý" : "");
      return out({ q: full({ type: "essay", q: S, rubric: [{ c, p: pts ? Math.max(0.25, Math.round(pts * 4) / 4) : 1 }] }) });
    };
    if (!v && tf1) return out({ q: full({ type: "tf", q: tf1[2], a: isT(tf1[1]) }) }); // mẫu của app: "Đúng: …"
    if (!v && kb) return out({ q: full({ type: "fill", q: S.replace(kb[0], "___"), ans: alts(kb[1]) }) }); // mẫu của app: "= [5030] kg"
    if (!v) { // "Bài N", câu ghi điểm, câu có lời giải là tự luận; ở phần trắc nghiệm thì chỉ câu có nhiều chỗ trống (app không chấm được); còn lại thì hỏi
      const self = g.sec.mc ? B.length > 1 && (bai || pts != null) : hard || (pts != null && B.length !== 1) || (xs.length > 0 && !B.length);
      return self ? essay() : out({ ask: "text", q: full({ type: "text", q: S }) });
    }
    const short = num || (v.length <= (B.length ? 120 : loose ? 30 : 40) && !/(?:^|\s)[a-d]\)\s/.test(v));
    if (isEssay || !short || B.length > 1) return essay(); // câu có nhiều chỗ trống: app chỉ chấm được một chỗ, nên con tự chấm theo đáp án
    if (one && one.length === 1 && !lab && ((!B.length && (v.length > 1 || /[.!]["”]?$/.test(S))) || g.sec.tf || /đúng|sai|true|false/i.test(S + " " + tell))) return out({ q: full({ type: "tf", q: flat(B.length ? S.slice(0, B[0][0]) + S.slice(B[0][1]) : S), a: one[0] }) });
    if (!B.length) {
      // đáp án chỉ có chữ "C" mà không thấy lựa chọn nào (lựa chọn là hình, danh sách mất nhãn khi dán, nhãn viết "A:"): vẫn nhận, vì có khi đúng là chữ ("điểm B"), nhưng báo ở thẻ
      if (!lab && /^\(?[A-H]\)?(?:\s*(?:[,;/&+]|và|hoặc|and)\s*\(?[A-H]\)?)*$/.test(v)) warn.push(`đáp án là chữ ${v.replace(/[()]/g, "")} mà không thấy lựa chọn nào: ghi các lựa chọn thành dòng A., B., C. trong ô chữ (hình trong Word không dán theo được)`);
      return out({ q: full(num ? Object.assign({ type: "num", q: S }, num) : { type: "fill", q: S + " ___", ans: alts(v) }) });
    }
    return out({ q: full(blankW(S, B[0], v, num)) });
  }
  // các đáp án của câu điền: "a|b" như mẫu của app; "Năm 1954", "C. Mác" thì con gõ "1954", "Mác" cũng đúng
  const alts = (s) => { const l = s.split("|").map((x) => x.trim()).filter(Boolean), m = l.length === 1 && (/^(?:năm|ngày|tháng|thứ|số|lớp|bài|khổ|câu|đoạn)\s+(\d[\d\s/.–-]*?)\.?$/i.exec(l[0]) || /^[A-H]\s*[.)]\s*(\S.*)$/.exec(l[0])); return m ? l.concat(m[1]) : l; };
  // câu điền có đúng một chỗ trống S.slice(a, b), đáp án v (num: numW(v))
  function blankW(S, [a, b], v, num) {
    const low = (x) => x.toLowerCase(), end = (x) => x.replace(/[.,;:!?]+$/, "");
    const pre = S.slice(S.lastIndexOf("\n", a - 1) + 1, a).replace(/^\s*(?:[=–-]*>|[⇒→➔•*–-])\s*/, "").trim(), post = end(S.slice(b).split("\n")[0].trim());
    if (num && /^-/.test(String(num.ans))) { // số âm: câu điền làm lộ dấu của đáp án (bàn phím, lời nhắc), nên là câu trả lời bằng số
      if (num.unit && low(post).startsWith(low(num.unit))) delete num.unit;
      return Object.assign({ type: "num", q: S.slice(0, a) + "……" + S.slice(b) }, num);
    }
    let unit = "";
    const ans = alts(v).map((x) => {
      if (pre && low(x).startsWith(low(pre) + " ")) x = x.slice(pre.length).trim(); // "I am ……" với đáp án "I am shorter than her."
      const y = end(x), u = numW(x);
      if (post && y.length > post.length && low(y).endsWith(low(post)) && /[\s\d]$/.test(y.slice(0, -post.length))) return y.slice(0, -post.length).trim(); // đơn vị đã in sau chỗ trống
      if (u && u.unit && !post && x.length > u.unit.length) { unit = " " + u.unit; return x.slice(0, x.length - u.unit.length).replace(/[\s(]+$/, ""); } // "Đổi: … = ……", "5030 kg": in đơn vị sau chỗ trống
      return x;
    });
    return { type: "fill", q: S.slice(0, a) + "___" + unit + S.slice(b), ans };
  }
  // đoạn đọc chung: các dòng từ "Đọc đoạn văn sau …" đến câu đầu tiên; bỏ khoảng số câu (app xáo thứ tự câu); dòng ngắn đứng riêng trước đoạn văn là tên đoạn
  function psgW(g) {
    const ls = g.ls.slice(), p = {};
    if (!g.d) ls[0] = ls[0].replace(/^(?:(?:[IVX]{1,4}|\d{1,2})\s*[.:)/–-]|(?:từ\s+)?(?:câu|questions?|bài)\s*\d{1,3}\s*(?:[–-]|đến|to|and|và)\s*(?:câu\s*)?\d{1,3}\s*[:.)])\s*/i, "")
      .replace(/(câu hỏi|questions)\s+(?:từ\s+|from\s+)?(?:câu\s+)?\d+\s*(?:đến|tới|to|[–-]|và|and|,)\s*(?:câu\s+)?\d+/i, "$1").replace(/(trả lời|làm)\s+(?:các\s+)?(?:từ\s+)?câu\s+\d+\s*(?:đến|tới|[–-]|và|,)\s*(?:câu\s+)?\d+(?:\s*(?:,|và)\s*\d+)*/i, "$1 câu hỏi");
    if (ls.length === 1 && !g.d) ls[0] = ls[0].replace(/^[^:]{1,160}:\s*(?=\S.{15,}$)/, ""); // "Dùng thông tin sau cho Câu 1 và Câu 2: …": chỉ giữ phần sau dấu hai chấm
    if (ls.length > 2 && ls[1].length <= 60 && !/[.,:;!?…]["”]?$/.test(ls[1]) && (caps(ls[1]) || ls[2].length > 60)) p.title = ls.splice(1, 1)[0];
    p.text = ls.join("\n");
    return p;
  }

  /* ---- cả đề ---- */
  const TF_APP = /^(?:[a-dA-D][).]\s*)?(Đúng|Sai)\s*:\s*(.+)$/i;
  // linesW: các dòng { o (chữ gốc), t (chữ để nhận dạng), i (dòng thứ mấy trong ô chữ), pad (số cách thụt vào), h (đầu câu), an ("a" dòng đáp án, "s" nhãn lời giải), ab (lựa chọn viết trên một dòng) }
  function linesW(text) {
    const O = plain(text).split("\n"), L = [];
    for (let i = 0; i < O.length; i++) {
      let o = O[i];
      const j = /<svg/i.test(o) && !/<\/svg>/i.test(o) ? O.findIndex((x, k) => k > i && /<\/svg>/i.test(x)) : -1;
      if (j > 0) { o = O.slice(i, j + 1).map((x) => x.trim()).join(" "); i = j; } // hình viết trên nhiều dòng gộp thành một
      const t = tidy(o), h = numRow(t) ? null : headOf(t), an = h || !t ? "" : SOL_W.test(t) ? "s" : ansLine(t) != null ? "a" : "";
      L.push({ o, t, i, pad: /^\s*/.exec(o)[0].replace(/\t/g, "    ").length, h, an, ab: !an && !SEC_W.test(t) && /[A-Ha-h]\s?[.)/].*\s\*?\(?[B-Hb-h]\s?[.)/]/.test(t) ? labelsOf(t) : null });
    }
    return L;
  }
  const near = (L, j, d) => { for (let x = j + d; L[x]; x += d) if (L[x].t) return L[x].t; return ""; }; // dòng có chữ gần nhất phía sau (d = 1), phía trước (-1)
  const gapN = (l) => numHead(l.t) && blanksW(l.t).length > 0; // "1. 5 tấn = …… kg"

  // khối (các dòng liền nhau) viết theo mẫu của app → 1; chỉ có dòng "Đáp số:" của mẫu app → 2; không phải → 0. strict: khối nằm trong đề Word
  function appish(ls, strict) {
    const h = headOf(ls[0]), g = {}, S = [headTags(h ? h.rest : ls[0], g)].concat(ls.slice(1)).join("\n"), opt = ls.filter((t) => /^[*-]\s+/.test(t));
    if (ls.slice(1).some((t) => headOf(t))) return 0; // nhiều câu liền nhau, không có dòng trống: tách ở "Câu 2."
    if (/^Tự luận\s*:\s*\S/i.test(ls[0]) || (opt.length > 1 && opt.some((t) => t[0] === "*") && !ls.some((t) => /^[A-H]\s?[.)]/.test(t)))) return 1;
    if (ls.some((t) => SOL_W.test(t) || isTitle(t) || (ansLine(t) != null && !/^đáp\s*số/i.test(t)))) return 0;
    const lab = labelsOf(S);
    if (lab && lab.any) return 0;
    const tf = ls.filter((t) => TF_APP.test(t)); // "a) Đúng: …" lẫn với "b) Chưa đúng: …", hay đứng một mình trong đề Word: là lựa chọn của một câu
    if ((tf.length && ls.every((t) => !LB_W.test(t) || TF_APP.test(t)) && !(strict && tf.length === 1 && LB_W.test(tf[0]))) || keyBlank(S, strict)) return 1;
    if (ls.some((t) => /^Đáp số\s*:/i.test(t))) return 2;
    if (h && (/^bài/.test(h.w) || g.pts != null)) return 0;
    // nối cột, sắp xếp; trong đề Word thì đề bài phải bảo nối, sắp xếp ("Fe + HCl → …", "Trả lời các câu hỏi: 1) … 2) …" không phải)
    const no = ls.filter((t) => /^\d+[).]\s+\S/.test(t)), ask = (re) => !strict || re.test(S);
    return (ls.filter((t) => /(?:->|→)\s*\S/.test(t)).length > 1 && ask(/nối|ghép|match/i)) || (no.length > 2 && no[0] !== ls[0] && !blanksW(S).length && ask(/sắp xếp|thứ tự|order|arrange/i)) ? 1 : 0;
  }
  /* appW: đánh dấu l.app các dòng để parse đọc như cũ (khối theo mẫu của app, "# chủ đề", "Đoạn đọc: … Hết đoạn"); false khi mọi khối có dấu hiệu đề Word đều theo mẫu của app */
  function appW(L) {
    const has = (re) => L.some((l) => re.test(l.t));
    const tagged = (l) => { const h = numHead(l.t), g = {}; return !!h && (headTags(h.rest, g), g.pts != null || !!g.lv); }; // "1. (1 điểm) …"
    if (!L.some((l) => l.h || l.ab || (l.an && !/^đáp\s*số/i.test(l.t)) || isTitle(l.t) || tagged(l)) && L.filter(gapN).length < 2 && !(has(/^\*?\s*\(?a\s?[.)/]/i) && has(/^\*?\s*\(?b\s?[.)/]/i))) return false;
    for (let j = 0; j < L.length; j++) if (/^Đoạn đọc\s*:/i.test(L[j].t)) {
      const k = Math.max(j, L.findIndex((l, x) => x > j && /^Hết đoạn(\s+đọc)?\s*\.?$/i.test(l.t)));
      for (; j <= k; j++) L[j].app = 1;
    }
    const blocks = [];
    let b = null;
    L.forEach((l) => {
      if (l.t && !l.app && /^#(?!include|define)/.test(l.t)) l.app = 1;
      if (!l.t || l.app) { b = null; return; }
      if (!b) blocks.push((b = []));
      b.push(l);
    });
    const kind = (ls, strict) => appish(ls.map((x) => x.t), strict);
    if (!blocks.some((ls) => !kind(ls) && ls.some((x) => x.h || x.ab || x.an || LB_W.test(x.t) || isTitle(x.t) || gapN(x) || tagged(x)))) return false;
    blocks.forEach((ls) => {
      const k = kind(ls, true); if (!k || (k === 2 && (ls[0].h || numHead(ls[0].t)))) return; // câu có số thứ tự mà ghi "Đáp số:": đọc như dòng đáp án
      ls.forEach((l) => { l.app = 1; if (l.h) l.o = l.h.rest; }); // bỏ "Câu 3." ở đầu, như các câu khác của đề
    });
    L.forEach((l) => { if (l.app) { l.h = l.ab = null; l.an = ""; } });
    return true;
  }
  /* headsW: các dòng "1. …", "2) …" đánh số liên tiếp (run) là đầu câu (l.h) khi câu đầu, hay ít nhất hai câu, có nội dung của một câu trước số kế tiếp (full): lựa chọn, dòng
     đáp án, lời giải, chỗ trống, điểm. Chỉ dòng cuối có lựa chọn đứng sau thì là các phát biểu 1, 2, 3 của một câu */
  function headsW(L) {
    const cau = L.some((l) => l.h); // đề có "Câu 1.": dãy "1. … 2. …" có khi chỉ là các phát biểu, các ý của một câu
    L.forEach((l) => { l.nm = !l.app && !l.h && l.t ? numHead(l.t) : null; });
    [".", ")", "/", ":"].forEach((d) => {
      const full = (j, e) => {
        const ls = [], g = {};
        headTags(L[j].nm.rest, g);
        for (let x = j; x < (e == null ? L.length : e); x++) {
          const l = L[x];
          if (x > j && (l.app || l.h || isTitle(l.t) || (l.nm && l.nm.d === d))) break;
          if (l.t) ls.push(x === j ? l.nm.rest : l.t);
        }
        const lab = labelsOf(ls.join("\n"));
        return lab && lab.items.length > (lab.up ? 2 : 3) ? 2 : g.pts != null || !!g.lv || !!lab || ls.some((t) => blanksW(t).length > 0) || ls.slice(1).some((t) => ansLine(t) != null || SOL_W.test(t));
      };
      let run = []; // các dòng đánh số liên tiếp
      const done = () => {
        const ok = run.filter((j, k) => full(j, run[k + 1]));
        if (ok.length && (ok[0] === run[0] || (ok.length > 1 && (!cau || ok.length * 2 >= run.length))) && (run.length > 1 || full(run[0]) === 2 || !L.some((l, x) => l.h && x < run[0]))) run.forEach((j) => (L[j].h = Object.assign({ w: "" }, L[j].nm)));
        run = [];
      };
      L.forEach((l, j) => {
        if (!l.nm || l.nm.d !== d || l.h) return;
        if (run.length && l.nm.n !== L[run[run.length - 1]].nm.n + 1) done();
        if (run.length || l.nm.n === 1 || full(j)) run.push(j);
      });
      done();
    });
  }
  /* kindsW: l.lb (có nhãn lựa chọn ở đầu dòng), l.sec (tên phần), l.h của câu không đánh số, l.nx (phía sau gặp gì trước: "h" đầu câu, tên phần; "o" lựa chọn; "a" đáp án;
     "s" lời giải; "" hết đề) */
  function kindsW(L) {
    const first = (l) => lbOf(l.t) || (l.ab ? (l.ab.up ? "A" : "a") : ""), idx = (c) => LET.indexOf(c.toUpperCase());
    let top = -1; // nhãn cuối của lựa chọn vừa gặp: "B. TỰ LUẬN" sau "D. …" là tên phần, sau "A. …" là lựa chọn B
    L.forEach((l, j) => {
      if (l.app || !l.t) return;
      if (l.h) { top = l.ab ? l.ab.top : -1; return; }
      const c = lbOf(l.t), k = c ? idx(c) : -1, title = TITLE_W.test(l.t);
      if (c && !l.ab && (title || caps(l.t.replace(LB_W, ""))) && (!k || k !== top + 1)) {
        const x = L.find((y, z) => z > j && !y.app && y.t && (y.h || lbOf(y.t)));
        if (k || title ? k || !x || x.h || !/^b$/i.test(lbOf(x.t)) : x && x.h) { l.sec = true; return; }
      }
      if (c) l.lb = true;
      if (c || l.ab) top = l.ab ? l.ab.top : k;
    });

    /* câu không đánh số ("Con vật nào biết bay?" rồi A, B, C, D; "Thủ đô của Pháp là gì?" rồi "Đáp án: Pa-ri"), hay câu con của một bài ("Bài 3. Cho hình vuông … a) Chu vi là:
       A. … B. … b) Diện tích là: A. … B. …"): đề bài là các dòng ngay trước dãy lựa chọn, trước dòng đáp án. Trong đề có đánh số thì "A. Sai vì …" ở lời giải không phải câu mới */
    const k0 = L.findIndex((l) => KEY_W.test(l.t)), opt = (j) => { const n = L.slice(j + 1).find((x) => x.t); return !!L[j].ab || (!!n && !!first(n)); };
    const numbered = L.some((l, j) => l.h && !pairsOf(l.t) && (k0 < 0 || j < k0 || opt(j))); // "Câu 1: B" ở mục đáp án không tính
    const text = (x) => x && x.t && !x.app && !x.h && !x.sec && !x.lb && !x.ab && !x.an && !isTitle(x.t) && !(caps(x.t) && !numbered) && !TELL_W.test(x.t) && !FOOT_W.test(x.t);
    const opens = (l, j) => { // dòng j mở đầu một dãy lựa chọn: "A. …"; "a) …" mà nhãn kế tiếp là "A." thì là câu con a)
      const c = first(l), n = c === "a" && L.find((x, i) => i > j && !x.app && (x.h || x.lb || x.ab));
      return c === "A" || (c === "a" && !numbered && (!!l.ab || !n || !!n.h || !/^[A-H]$/.test(first(n)) || /\?["”]?$/.test(near(L, j, -1))));
    };
    // wait: câu đánh số đang mở chưa có lựa chọn; sol: đang ở lời giải; led: đang ở đoạn đọc; free: câu không đánh số đang mở chưa có đáp án
    let wait = false, sol = false, led = false, free = false, no = 0;
    L.forEach((l, j) => {
      if (l.app || l.sec) { wait = sol = free = false; return; }
      if (l.h) { wait = !l.ab; sol = led = free = false; no = l.h.n; return; }
      if (!l.t) return;
      if (!l.an && !l.lb && LEAD_W.test(l.t)) led = true;
      let i = j;
      if (l.an) {
        sol = true;
        while (text(L[i - 1])) i--;
        if (numbered || l.an !== "a" || i === j || (free && L[i - 1] && L[i - 1].t)) { free = false; return; }
      } else {
        if (!opens(l, j)) return;
        if (wait || (sol && (numbered || /^\(?a\s*[).:–-]?\s*(?:[Đđ]úng|[Ss]ai|Đ|S)(?!\p{L})/u.test(l.t)))) { wait = false; return; } // "a) Đúng: … b) Sai: …" ở lời giải
        if (l.lb && i && !L[i - 1].t && text(L[i - 2])) i--; // một dòng trống giữa đề bài và lựa chọn
        while (text(L[i - 1]) && !(led && i < j)) i--;
        if (numbered && L[i - 1] && /^[a-h]\s?[.)]/.test(L[i - 1].t)) i--; // "b) Diện tích là:"
      }
      while (!L[i].t) i++;
      L[i].h = { w: "", n: numbered ? 0 : ++no, rest: L[i].t, auto: !numbered, sub: numbered && no > 0 }; L[i].lb = false;
      free = !l.an; led = sol = wait = false;
    });

    let nx = "";
    for (let j = L.length - 1; j >= 0; j--) {
      const l = L[j];
      l.nx = nx;
      if (l.t) nx = l.app || l.h || l.sec || (!l.lb && isTitle(l.t)) ? "h" : l.lb ? "o" : l.an || nx;
    }
    // "I. …" là tên phần khi sau nó là đầu câu; các phát biểu I, II, III liền nhau của một câu thì không
    L.forEach((l, j) => {
      if (l.app || !l.t || l.h || l.lb || l.sec) return;
      l.sec = isTitle(l.t) || (ROMAN_W.test(l.t) && (l.nx === "h" || !l.nx) && !ROMAN_W.test(near(L, j, 1)) && !ROMAN_W.test(near(L, j, -1)));
    });
  }

  /* gatherW: đi từ đầu đến cuối đề, gom các dòng thành items: { q: câu g }, { psg: đoạn đọc chung }, { end } (hết đoạn đọc), { app: một dòng theo mẫu của app }. Câu
     g = { h, ls (các dòng), sec (phần), tell (lời dặn đứng trên), o (chữ gốc), pts, r (readW) }. keys: các mục đáp án { ls, from, to } (câu thứ from đến to đứng trước nó) */
  function gatherW(L) {
    const items = [], skipped = [], qs = [], keys = [], lessons = new Set(); // lessons: số của các tên bài học ("BÀI 5: …") đứng trên các câu
    const airy = L.filter((l, j) => l.t && L[j + 1] && !L[j + 1].t).length > 0.6 * L.filter((l) => l.t).length; // đoạn nào cũng cách một dòng trống
    let cur = null, sec = {}, psg = null, tell = "", key = null;
    const skip = (t) => skipped.push(t);
    const close = () => {
      if (!cur) return;
      cur.r = readW(cur); qs.push(cur); items.push({ q: cur });
      const a = cur.sib && subAns(cur.r.ans[0] || "", cur.sib.length); // "Đáp án: a) B; b) C" ở cuối bài có câu con
      if (a) cur.sib.forEach((g, i) => (g.r.ans = [a[i]]));
      cur = null;
    };
    const endPsg = () => { if (psg && psg.open) psg.ls.forEach(skip); else if (psg) items.push({ end: true }); psg = null; };
    const start = (h, t, i, more) => { cur = Object.assign({ h, ls: [{ t, i }], sec, tell, o: [] }, more); };
    // "Bài 2. Cho hình vuông …" rồi "1. …", "2. …" có lựa chọn riêng: câu bao ngoài là đoạn đọc chung; lời dặn, tên bài học thì bỏ qua
    const wrap = (h) => {
      const ls = cur.ls.map((x, i) => (i ? x.t : headTags(x.t, {}))).filter(Boolean);
      endPsg();
      if (h.d && ls.length && (ls.length > 2 || !TELL_W.test(ls[0]))) psg = { ls, open: true, d: h.d };
      else { cur.o.forEach((o) => skip(tidy(o))); tell = h.d ? ls.join(" ") : ""; }
      if (!h.d) { lessons.add(cur.h.n); sec = Object.assign({}, sec, { id: "bài " + cur.h.n }); }
      cur = null;
    };
    // câu con b): chép phần chung của bài, đứng trước "a)" của câu con đầu
    const share = (pre) => {
      const SUB = /^(?:[a-h]|\d{1,2})\s?[.)]\s*(?=\S)/, bare = (x) => Object.assign({}, x, { t: x.t.replace(SUB, "") }), s = pre.ctx ? 0 : pre.ls.findIndex((x) => SUB.test(x.t));
      if (s < 0) return;
      if (!pre.ctx) {
        pre.ctx = pre.ls.slice(0, s); pre.sib = [pre];
        const t = headTags(pre.ctx.map((x) => x.t).join("\n"), {});
        if (TELL_W.test(t) && !/\n/.test(t)) { pre.ctx = []; pre.tell = t; skip(t); } // "Khoanh vào chữ đặt trước câu trả lời đúng:" là lời dặn, không chép vào từng câu
        pre.ls = pre.ctx.concat(bare(pre.ls[s]), pre.ls.slice(s + 1)); pre.r = readW(pre);
      }
      cur.tell = pre.tell; cur.ctx = pre.ctx; cur.sib = pre.sib; cur.sib.push(cur);
      cur.ls = pre.ctx.map((x) => ({ t: x.t, i: cur.ls[0].i })).concat(bare(cur.ls[0]));
    };
    const open = (h, l) => {
      if (cur && !cur.opt && !cur.sol && !cur.h.d && h.n === 1 && (h.d || (h.w !== cur.h.w && /^bài/.test(cur.h.w)))) wrap(h); else close();
      if (psg && psg.open) {
        const e = psg.ls[psg.ls.length - 1];
        if (psg.ls.length > 1 && !psg.d && (/^(?:thực hiện|trả lời)\s+(?:các\s+)?(?:yêu cầu|câu hỏi)[^.]*$/i.test(e) || (TELL_W.test(e) && /:$/.test(e)))) skip(psg.ls.pop()); // "Khoanh vào … :" ngay trên câu đầu tiên
        if (psg.ls.length > 1 || psg.d || /:\s*\S.{15,}$/.test(psg.ls[0])) { psg.open = false; items.push({ psg }); } else { tell = psg.ls[0]; endPsg(); }
      }
      if (psg && ((psg.to && (h.n > psg.to || h.n < psg.from)) || (psg.d && psg.d !== h.d))) endPsg();
      start(h, h.rest, l.i, { o: [l.o], opt: !!l.ab });
      if (h.sub && qs.length) share(qs[qs.length - 1]);
    };
    /* mục đáp án bắt đầu ở dòng j → chữ của dòng đó thuộc bảng ("" khi chỉ có tên mục), không phải → null: "ĐÁP ÁN", "BẢNG ĐÁP ÁN 1B 2C", "HƯỚNG DẪN CHẤM"; không có tên mục thì
       "1B 2C 3B", "Câu 1: B", hàng số câu của bảng, đứng sau câu cuối */
    const keyAt = (j) => {
      const t = L[j].t, s = t.replace(/^[\s*•=_–—-]+|[\s*=_–—-]+$/g, "").replace(/^[IVX]{1,4}\s*[.)]\s*/, ""), nt = near(L, j, 1), nh = keyHead(nt), g = cur || qs[qs.length - 1], last = g ? g.h.n : 0;
      const cells = (x) => (cellsOf(x) || [""])[0][0], m = /^((?:bảng|phần)\s+)?(?:đáp\s*án|answers?(?:\s*keys?)?|keys?)(?!\p{L})\s*(.*)$/iu.exec(s);
      if (m) {
        const r = m[2].replace(/^[:.\s]+/, ""), p = pairsOf(r);
        if ((p && (p.length > 1 || m[1])) || cells(r)) return r;
        if (m[1] || (!r && /^(?:answers?\s*keys?|keys)/i.test(s)) || /^(?:và|[(+&]|[–-](?!\s*\d)|đề|môn|phần|chi tiết|tham khảo|kiểm tra|mã|trắc nghiệm|tự luận|biểu điểm|thang điểm|chấm)/i.test(m[2])) return "";
        // "Đáp án" đứng một mình: dòng sau là bảng, là câu khác thì là tên mục; là "B" thì là đáp án của câu đang mở
        return !r && (!nt || pairsOf(nt) || numRow(nt) || cells(nt) || headOf(nt) || (nh && nh.n <= last) || isTitle(nt) || ROMAN_W.test(nt) || /^câu\s*[:|]?$/i.test(nt)) ? "" : null;
      }
      if (/^(?:hướng\s*dẫn\s*chấm|biểu\s*điểm|thang\s*điểm)/i.test(s)) return "";
      if (/^(?:hướng\s*dẫn\s*giải|lời\s*giải|giải)(?:\s*chi\s*tiết)?(?:\s+(?:đề|và)(?!\p{L}).*)?$/iu.test(s)) return nh && nh.n <= last ? "" : null;
      if (!last) return null;
      const p = pairsOf(t), h = L[j].h || headOf(t) || numHead(t);
      if (p && ((p.length > 1 && p.every((x, i) => !i || x[0] > p[i - 1][0])) || (h && h.n <= last))) return t;
      if (/^(?:câu(?:\s+(?:hỏi|số))?|question|stt)\s*[:.|]?$/i.test(t) && (/^\d{1,3}$/.test(nt) || /^đáp\s*án$/i.test(nt))) return ""; // bảng dán ra mỗi ô một dòng
      return numRow(t) && (/^(?:đáp\s*án|ĐA|trả lời)/i.test(nt) || /^(?:[A-H](?:[\s|,;]+|$))+$/.test(nt)) ? t : null;
    };
    const lesson = (t) => { const h = headOf(t); return h && /^bài/.test(h.w) && lessons.has(h.n) ? "bài " + h.n : null; };
    // dòng j còn thuộc mục đáp án không: câu có lựa chọn mà đề bài lạ, câu số lạ có chữ dài, "ĐỀ SỐ 2" là phần tiếp theo của đề
    const inKey = (j) => {
      const l = L[j], h = l.h || headOf(l.t) || numHead(l.t);
      if (l.app || /^[\s*•=–-]*đề\s*(?:số|thi số|kiểm tra số)?\s*\d+[\s:.)–-]*$/i.test(l.t)) return false;
      const p = pairsOf(l.t);
      if (p) key.n = p[p.length - 1][0];
      if (!h || p || lesson(l.t)) return true;
      const ls = [h.rest];
      for (let x = j + 1; L[x] && !L[x].app && !L[x].h && !L[x].sec && !headOf(L[x].t) && !(h.d && (numHead(L[x].t) || {}).d === h.d); x++) if (L[x].t) ls.push(L[x].t);
      const S = headTags(ls.join("\n"), {}), lab = labelsOf(S), id = (s) => normT(s).slice(0, 40), stem = (r) => id(r.S.slice(0, r.lab ? r.lab.start : r.S.length));
      if (lab && lab.up) return qs.some((q) => stem(q.r) === id(S.slice(0, lab.start))); // lời giải chép lại cả câu
      if (/\?["”]?$/.test(ls[0]) && !qs.some((q) => stem(q.r).slice(0, 25) === id(ls[0]).slice(0, 25))) return false;
      if (key.qs.some((q) => q.h.n === h.n) || !!pairsOf("1 " + h.rest) || !!tfList(h.rest)) { key.n = h.n; return true; }
      // đáp án của câu app không đọc được: ngắn, số câu ngay sau mục trước (đề không đánh số: số lớn hơn mục trước)
      if (!(h.n === key.n + 1 || (h.n > key.n && key.qs.some((q) => q.h.auto))) || h.rest.length > 40 || /[?:]$/.test(h.rest) || lab) return false;
      key.n = h.n; return true;
    };
    // phần tự luận không có đầu câu "Câu N", "Bài N": đánh số "1.", "2." thì mỗi số một câu; không đánh số thì cả phần là một câu; đề bài có khi ghi luôn ở tên phần
    const essaySec = (j) => {
      let e = j + 1;
      while (L[e] && !L[e].sec && !L[e].app && !END_W.test(L[e].t) && keyAt(e) == null) e++;
      const P = L.slice(j + 1, e).filter((x) => x.t && !DOTS_W.test(x.t)), one = { w: "", n: 0, rest: "" };
      if (P.some((x) => x.h || LEAD_W.test(x.t))) return;
      if (!P.length) { if (tell.split(" ").length > 3) { skipped.pop(); start(one, tell, L[j].i, { tell: "", o: [L[j].o], pts: sec.pts }); } return; }
      if (!P[0].nm) { start(one, "", L[j].i, { pts: sec.pts }); return; }
      let n = 0;
      P.forEach((x) => { if (x.nm && x.nm.d === P[0].nm.d && (!n || x.nm.n === n + 1)) { n = x.nm.n; x.h = Object.assign({ w: "" }, x.nm); } });
    };

    for (let j = 0; j < L.length; j++) {
      const l = L[j], t = l.t;
      if (key) {
        if (!t) continue;
        if (inKey(j)) { if (!l.sec) key.sec = null; else if (!key.sec) key.sec = [j, key.ls.length]; key.ls.push(t); continue; }
        const s = key.sec; key.sec = null; // tên phần ngay trước câu mới là của đề
        if (s) { j = s[0] - 1; key.ls.length = s[1]; }
        key = null;
        if (s) continue;
      }
      if (l.app) { close(); items.push({ app: l.o }); continue; }
      if (!t || DOTS_W.test(t)) { if (!t && items.length && items[items.length - 1].app) items.push({ app: "" }); continue; }
      const k = keyAt(j);
      if (k != null) {
        close(); endPsg();
        const from = keys.length ? keys[keys.length - 1].to : 0;
        keys.push((key = { ls: k ? [k] : [], from, to: qs.length, qs: qs.slice(from), sec: null, n: 0 }));
        continue;
      }
      if (END_W.test(t)) { close(); endPsg(); skip(t); continue; }
      if (FOOT_W.test(t)) { skip(t); continue; }
      if (l.h) { open(l.h, l); continue; }
      if (LEAD_W.test(t) && !l.lb && (l.nx === "h" || ((!cur || cur.opt || cur.sol) && L.some((x, i) => i > j && x.h)))) { // đoạn đọc có thể có các dòng a., b., c. (sắp xếp câu)
        close(); endPsg();
        const r = /(?:từ\s+)?(?:câu\s*(?:hỏi\s+)?|questions?\s+(?:from\s+)?|from\s+)(\d{1,3})\s*(?:đến|tới|to|[,–-]|và|and)\s*(?:câu\s+|question\s+)?(\d{1,3})(?!\d)/i.exec(t); // đoạn dùng cho câu nào
        psg = { ls: [t], open: true, from: r ? +r[1] : 0, to: r && +r[2] > +r[1] ? +r[2] : 0 };
        if (l.sec) sec = secOf(t);
        continue;
      }
      if (l.sec) {
        close(); endPsg(); skip(t);
        sec = secOf(t); tell = t.replace(/^[^.:)]{1,12}[.:)]\s*/, ""); tell = caps(tell) ? "" : endTags(tell, {});
        if (sec.essay) essaySec(j);
        continue;
      }
      if (psg && psg.open) { psg.ls.push(t); continue; }
      if (!cur) { if (TELL_W.test(t)) tell = t; skip(t); continue; }
      // lời dặn cho các câu sau, đứng sau lựa chọn cuối hay lời giải của câu đang mở; dòng khác thì nối vào lựa chọn, lời giải đó
      const o = l.lb || l.ab, after = (cur.opt || cur.sol) && !o && !l.an && !/^[oas]$/.test(l.nx);
      if (RANGE_W.test(t) || (after && ((TELL_W.test(t) && (!cur.sol || /:$/.test(t))) || (!cur.sol && !airy && !L[j - 1].t && /^[\p{Lu}(]/u.test(t))))) { close(); tell = t; skip(t); continue; }
      if (o && !cur.sol) cur.opt = true;
      if (l.an) cur.sol = true;
      cur.ls.push({ t, i: l.i, pad: l.pad }); cur.o.push(l.o);
    }
    close(); endPsg();
    return { items, qs, keys, skipped, lesson };
  }

  /* keyW: đọc một mục đáp án K thành { số câu n, phần part, tên phần id, chữ ls }, ghép vào câu (g.key = readW của chữ đó). Số câu lặp lại là sang phần mới. Ghép theo tên phần
     ("PHẦN II" với "PHẦN II"), không có thì theo thứ tự khi mục đáp án có đủ số phần như đề, không nữa thì chỉ khi có đúng một câu cùng số, hợp dạng đáp án; còn lại không ghép
     (app sẽ hỏi). Đề không đánh số thì chỉ ghép khi mục đáp án có đủ 1, 2, 3… cho từng câu và câu nào cũng hợp dạng: thiếu một câu là lệch cả bảng. Trả về các dòng không dùng được */
  function keyW(K, qs, lesson) {
    const E = [], left = [];
    let nums = [], cells = [], last = null, id = null, lossy = false; // nums: hàng số câu đang chờ hàng đáp án; cells: các ô "a) Đ" đã đọc của hàng đó; lossy: có dòng nhiều đáp án không tách được
    const put = (n, v) => E.push((last = { n, id, ls: v ? [v] : [] }));
    const grid = (byRow) => { // đủ 4 ô cho mỗi câu: chia theo ý (a của mọi câu, rồi b…) hay theo câu (a, b, c, d của từng câu)
      if (cells.length !== 4 * nums.length) return;
      nums.forEach((n, i) => put(n, [0, 1, 2, 3].map((x) => cells[byRow ? x * nums.length + i : i * 4 + x][1]).join(" ")));
      nums = []; cells = [];
    };
    const line = (t) => { // trả về true khi dòng tiếp theo có thể nối vào mục vừa đọc
      const row = numRow(t), s = t.replace(/^(?:đáp\s*án|ĐA|trả lời|kết quả|key|answers?)(?!\p{L})\s*[:.|]?\s*/iu, "");
      if (row || /^\d{1,3}$/.test(t)) { nums = nums.concat(row || +t); return false; }
      if (!s || /^(?:câu(?:\s+(?:hỏi|số))?|question|stt|ý|lệnh hỏi)\s*[:.|]?$/i.test(t)) return false;
      const y = cellsOf(s), all = /^([a-d])\s*[).]?\s+((?:(?:đúng|sai|đ|s)(?:[\s|,;]+|$))+)$/iu.exec(s), w4 = all ? all[2].split(/[\s|,;]+/).filter(Boolean) : [];
      if (y && y.every((m) => m[0])) { const by = new Map(); y.forEach((m) => by.set(m[0], (by.get(m[0]) || []).concat(m[2]))); by.forEach((v, n) => put(+n, v.join(" "))); return false; } // "1a Đ, 1b S"
      if (y && nums.length) { cells.push(...y.map((m) => [m[1], m[2]])); grid(nums.length > 1 && cells[1] && cells[1][0] === "a"); return false; } // mỗi ô bốn ý
      if (nums.length > 1 && w4.length === nums.length) { w4.forEach((v) => cells.push([all[1], v])); grid(true); return false; } // "a) Đ S Đ S": một ý của mọi câu
      if (nums.length) {
        const w = (nums.length < 2 ? [s] : /\t/.test(s) ? s.split("\t") : s.split(/[\s|]+/)).map((x) => x.trim()).filter(Boolean);
        if ((s !== t || w.every((x) => /^(?:[A-H]|[ĐS]{2,8})\.?$/.test(x))) && (w.length === nums.length || w.length === 1)) { w.forEach((x) => put(nums.shift(), x)); return false; }
        if (w.length > 1 || s !== t) { nums = []; lossy = true; left.push(t); return false; } // thiếu ô: không biết ô nào của câu nào
      }
      const p = pairsOf(s), h = keyHead(t);
      if (lesson(t)) { id = lesson(t); return false; }
      if (p || manyOf(s)) { (p || manyOf(s)).forEach(([n, v]) => put(n, v)); return false; }
      if (h) {
        if (mixedW(h.rest) && (h.rest.length < 60 || /^\(?[A-HĐS]\)?(?!\p{L})/u.test(h.rest))) lossy = true; // "1-A 2-C 3.50 km 4.B"
        put(h.n, h.rest); return true;
      }
      if (isTitle(t) || ROMAN_W.test(t)) { id = secId(t); return false; }
      if (last) { last.ls.push(t); return true; }
      if (/^\d/.test(t)) lossy = true;
      left.push(t); return false;
    };
    K.ls.forEach((t) => { if (!line(t)) last = null; });

    // số câu lặp lại, hay nhỏ đi khi có số lặp lại, là sang phần mới ("1B 6C" rồi "2A 7D" của bảng xếp theo cột vẫn là một phần)
    const dup = new Set(E.map((e) => e.n)).size < E.length;
    let part = 0, seen = new Set(), prev = 0;
    E.forEach((e) => { if (seen.has(e.n) || (dup && e.n < prev)) { part++; seen = new Set(); } seen.add(e.n); prev = e.n; e.part = part; });
    const Q = K.to > K.from ? qs.slice(K.from, K.to) : qs.slice(K.to), parts = [new Map()]; // mục đáp án đứng đầu đề thì là của các câu phía sau
    Q.forEach((g) => { if (!g.h.n) return; let m = parts[parts.length - 1]; if (m.has(g.h.n)) parts.push((m = new Map())); m.set(g.h.n, g); });
    const tf = E.some((e) => /^T(?:rue)?\.?$/i.test(e.ls[0] || "")); // "1. T 2. F": chữ F là False, không phải lựa chọn F
    const fits = (g, v) => {
      const n = g.r.lab ? g.r.lab.items.length : 0, l = tfList(v);
      return l && l.length > 1 ? n === l.length : /^\(?[A-H]\)?(?:$|[\s.,:;)–-])/.test(v) && !(/^F\.?$/.test(v) && (tf || g.sec.tf)) ? n > 0 : !n;
    };
    const auto = Q.some((g) => g.h.auto), same = auto && E.length === Q.length && E.every((e, i) => e.n === i + 1 && fits(Q[i], e.ls[0] || ""));
    E.forEach((e, i) => {
      const all = parts.map((m, k) => ({ g: m.get(e.n), k })).filter((x) => x.g);
      const c = auto ? same && [{ g: Q[i] }] : [all.filter((x) => e.id != null && x.g.sec.id === e.id), all.filter((x) => !lossy && part + 1 === parts.length && x.k === e.part), all.filter((x) => !lossy && fits(x.g, e.ls[0] || "") && E.filter((y) => y.n === e.n && fits(x.g, y.ls[0] || "")).length === 1)].find((x) => x.length === 1);
      if (!c || c[0].g.key || (/^\(?[A-H]\)?\.?$/.test(e.ls.join(" ")) && !fits(c[0].g, e.ls[0]))) { left.push(`Đáp án câu ${e.n}: ${e.ls.join(" ")}`); return; }
      const read = (ls) => readW({ h: { n: e.n }, ls: ls.map((t) => ({ t, i: 0 })), key: true }), sib = c[0].g.sib, a = sib && subAns(e.ls.join(" "), sib.length);
      if (a) sib.forEach((g, i) => (g.key = read([a[i]]))); else c[0].g.key = read(e.ls.length ? e.ls : [""]);
    });
    return left;
  }

  function fromWord(text) {
    const L = linesW(text);
    if (!appW(L)) return null;
    headsW(L);
    kindsW(L);
    const { items, qs, keys, skipped, lesson } = gatherW(L), lines = [], out = [], psgs = [];
    keys.forEach((K) => skipped.push(...keyW(K, qs, lesson)));
    const vn = VN_W.test(qs.map((g) => g.r.S).join("")); // đề không ghi "Câu", "Question": đề nào không có chữ tiếng Việt là đề Tiếng Anh
    let inPsg = false;
    items.forEach((x) => {
      if (x.app != null) { lines.push(x.app); return; }
      if (x.q) {
        x.q.psg = inPsg;
        const q = buildW(x.q, /^q/.test(x.q.h.w) || (!x.q.h.w && !vn)), i = q.told ? skipped.findIndex((t) => t.includes(q.told)) : -1;
        out.push(q); if (i >= 0) skipped.splice(i, 1); // lời dặn đã thành đề bài thì không còn là dòng bỏ qua
      } else inPsg = !!x.psg;
      if (x.psg) psgs.push(psgW(x.psg));
      lines.push("", x.q ? "\u0002" + (out.length - 1) : x.psg ? "\u0003" + (psgs.length - 1) : "\u0001", "");
    });
    return { lines, qs: out, psgs, skipped };
  }

  /* Cú pháp nhập câu hỏi theo mẫu của app (mỗi câu cách nhau một dòng trống; đề kiểu Word xem "đề dán từ Word" ở trên):
     # Phép cộng                 → đặt chủ đề cho các câu bên dưới
     345 + 255 = ?               → trắc nghiệm: * đáp án đúng, - đáp án sai
     * 600
     - 590
     > Giải thích (không bắt buộc)
     5 tấn 30 kg = [5030] kg     → điền vào chỗ trống; nhiều đáp án: [5030|5 030]
     Đúng: Hình vuông có 4 góc vuông.   → câu đúng/sai (hoặc "Sai: ...")
     Câu hỏi + 4 dòng "a) Đúng: …", "b) Sai: …"   → đúng/sai 4 ý
     Câu hỏi + dòng "Đáp số: 2,5 ± 0,1 kg"       → trả lời ngắn bằng số (sai số, đơn vị không bắt buộc)
     Câu hỏi + dòng "Đáp số: 3/4" (hoặc -3/4)    → trả lời ngắn bằng số, đáp án là phân số (ans "3/4")
     Câu hỏi + các dòng "trái -> phải"           → nối cột; dòng "-> ô thừa" là ô bên phải không nối với ô nào
     Câu hỏi + các dòng "1) …", "2) …", "3) …"   → sắp xếp (viết theo thứ tự đúng, app tự xáo)
     Tự luận: đề bài + các dòng "+ ý cần có (0,5)" (thang tự chấm) + "> gợi ý"   → tự luận tự chấm
     Mức: Biết | Hiểu | Vận dụng  → mức độ của câu (dòng trong câu, không bắt buộc)
     <svg viewBox="…">…</svg>    → hình của câu (được lọc, màu dùng tên token: ink, acc, ok…)
     Đoạn đọc: Tiêu đề … Hết đoạn → đoạn văn dùng chung (có thể nhiều dòng, dòng trống) cho các câu sau nó,
                                    đến chủ đề mới (#) hoặc đoạn đọc mới.
     Lỗi: errors (chữ) và issues (gắn với câu, đoạn đọc; Phiên UX7). Lỗi ở dòng mức độ, hình, ý chấm chỉ bỏ phần sai, câu vẫn lưu
     (dropped: false); lỗi khác bỏ hẳn câu (dropped: true). */
  const LV_WORDS = [[1, /^(biết|nhận biết|nb|1)$/], [2, /^(hiểu|thông hiểu|th|2)$/], [3, /^(vận dụng|vận dụng cao|vd|vdc|3)$/]];
  const quarter = (p) => p > 0 && Math.abs(p * 4 - Math.round(p * 4)) < 1e-9;
  const vnNum = (s) => +String(s).replace(/[−–]/g, "-").replace(/[\s.]/g, "").replace(",", ".");
  function parse(text) {
    const questions = [], errors = [], passages = {}, issues = [], asks = [], orders = [], word = fromWord(text);
    let topic = "", psg = "", used = false, np = 0, nq = 0;
    // Hình viết trên nhiều dòng: gộp thành một dòng. Đoạn đọc (giữ dòng trống bên trong): thay bằng một dòng đánh dấu.
    const lines = (word ? word.lines.join("\n") : plain(text)).replace(/<svg[\s\S]*?<\/svg>/gi, (m) => m.replace(/\s*\n\s*/g, " ")).split("\n"), kept = [];
    for (let i = 0; i < lines.length; i++) {
      if (lines[i][0] === "\u0003") { passages["d" + ++np] = word.psgs[+lines[i].slice(1)]; kept.push("", "\u0001d" + np, ""); continue; } // đoạn đọc của đề dán từ Word
      const m = /^\s*Đoạn đọc\s*:\s*(.*)$/i.exec(lines[i]); // cần dấu hai chấm: câu hỏi "Đoạn đọc trên nói về…" không phải đoạn đọc
      if (!m) { kept.push(lines[i]); continue; }
      let j = i + 1;
      while (j < lines.length && !/^\s*Hết đoạn(\s+đọc)?\s*\.?\s*$/i.test(lines[j])) j++;
      np++;
      if (j >= lines.length) { errors.push(`Đoạn đọc ${np}: thiếu dòng “Hết đoạn” ở cuối đoạn`); issues.push({ p: np, msg: "thiếu dòng “Hết đoạn” ở cuối đoạn", dropped: true }); continue; }
      const inner = lines.slice(i + 1, j), isSvg = (l) => /^\s*<svg/i.test(l);
      const txt = inner.filter((l) => !isSvg(l)).join("\n").replace(/\n\s*\n(\s*\n)+/g, "\n\n").trim(), pic = inner.filter(isSvg).map((l) => l.trim()).join(" ");
      const id = "d" + np, p = {};
      if (m[1].trim()) p.title = m[1].trim();
      if (txt) p.text = txt;
      if (pic) { const c = svg(pic); if (c.svg) p.svg = pic; if (c.problems.length) { errors.push(`Đoạn đọc ${np}, hình: ${c.problems.join("; ")}`); issues.push({ p: np, msg: "hình: " + c.problems.join("; ") }); } }
      if (!p.text && !p.svg) { errors.push(`Đoạn đọc ${np}: chưa có nội dung`); issues.push({ p: np, msg: "chưa có nội dung" }); }
      passages[id] = p;
      kept.push("", "\u0001" + id, "");
      i = j;
    }
    kept.join("\n").split(/\n\s*\n/).forEach((blk) => {
      let ls = blk.split("\n").map((l) => l.trim()).filter(Boolean);
      while (ls.length && (ls[0].startsWith("#") || ls[0][0] === "\u0001")) {
        if (ls[0][0] === "\u0001") { psg = ls[0].slice(1); used = false; }
        else { topic = ls[0].replace(/^#+\s*/, "").replace(/^chủ đề\s*:?\s*/i, ""); if (used) psg = ""; }
        ls.shift();
      }
      if (!ls.length) return;
      // err: lỗi còn giữ câu (bỏ phần sai: mức độ, hình, ý chấm); drop: câu bị bỏ hẳn (issues ghi kèm chữ đã dán để app hiện lại)
      const wq = ls[0][0] === "\u0002" ? word.qs[+ls[0].slice(1)] : null; // câu của đề dán từ Word, đã đọc xong
      const n = ++nq, raw = wq ? wq.text : ls.join("\n"), issue = (msg, dropped) => { errors.push(`Câu ${n}: ${msg}`); issues.push(dropped ? { n, msg, dropped, topic, text: raw } : { n, msg, dropped }); };
      const err = (msg) => issue(msg, false), drop = (msg) => issue(msg, true);
      if (wq) {
        const q = wq.q ? Object.assign({ topic }, wq.q) : null;
        if (q && psg) { q.p = psg; used = true; }
        if (q && q.svg) { const c = svg(q.svg); if (!c.svg) delete q.svg; if (c.problems.length) err("hình: " + c.problems.join("; ")); }
        wq.warn.forEach(err);
        if (wq.drop) drop(wq.drop);
        else if (wq.ask) { asks.push({ n, type: wq.ask, at: wq.at, q }); drop("chưa có đáp án"); }
        else { orders[questions.length] = wq.order; questions.push(q); }
        return;
      }
      const x = ls.filter((l) => l.startsWith(">")).map((l) => l.replace(/^>\s*/, "")).join(" ");
      const extra = {}, pics = [];
      ls = ls.filter((l) => {
        if (l.startsWith(">")) return false;
        const m = /^Mức(?:\s+độ)?\s*:\s*(.+)$/i.exec(l);
        if (m) { const w = m[1].trim().toLowerCase().replace(/\.$/, ""), f = LV_WORDS.find(([, re]) => re.test(w)); if (f) extra.lv = f[0]; else err(`mức độ “${m[1]}” chưa đúng (Biết, Hiểu hoặc Vận dụng)`); return false; }
        if (/^<svg/i.test(l)) { pics.push(l); return false; }
        return true;
      });
      if (psg) { extra.p = psg; used = true; }
      if (pics.length) { const s = pics.join(" "), c = svg(s); if (c.svg) extra.svg = s; if (c.problems.length) err("hình: " + c.problems.join("; ")); }
      const add = (q) => questions.push(Object.assign(q, { x }, extra));
      if (!ls.length) { drop("chưa có nội dung câu hỏi"); return; }
      const essay = /^Tự luận\s*:\s*(.*)$/i.exec(ls[0]);
      if (essay) {
        const rubric = [];
        ls.slice(1).filter((l) => l.startsWith("+")).forEach((l) => {
          const m = /^\+\s*(.+?)\s*\(\s*(\d+(?:[.,]\d+)?)\s*(?:điểm|đ)?\s*\)\s*\.?$/i.exec(l), p = m && vnNum(m[2]);
          if (!m || !quarter(p)) err(`ý chấm “${l.slice(0, 40)}” cần điểm ở cuối, chia hết cho 0,25, ví dụ (0,5)`); else rubric.push({ c: m[1], p });
        });
        const stem = [essay[1]].concat(ls.slice(1).filter((l) => !l.startsWith("+"))).join(" ").trim();
        if (!stem) { drop("thiếu đề bài tự luận"); return; }
        add({ topic, type: "essay", q: stem, rubric: rubric.length ? rubric : [{ c: "Bài làm đúng, đủ ý như gợi ý", p: 1 }] });
        return;
      }
      const isOpt = (l) => /^[*-]\s+/.test(l), opts = ls.filter(isOpt);
      if (opts.length) {
        const right = opts.filter((l) => l.startsWith("*"));
        if (right.length !== 1) { drop("cần đúng một đáp án đánh dấu *"); return; }
        if (opts.length < 2) { drop("cần ít nhất 2 lựa chọn"); return; }
        const o = [right[0]].concat(opts.filter((l) => !l.startsWith("*"))).map((l) => l.replace(/^[*-]\s+/, ""));
        const at = opts.indexOf(right[0]); orders[questions.length] = opts.map((l, k) => (k === at ? 0 : k < at ? k + 1 : k)); // thứ tự các dòng đã viết
        add({ topic, type: "mc", q: ls.filter((l) => !isOpt(l)).join(" ") || "Chọn đáp án đúng.", o });
        return;
      }
      const tfRe = /^(?:[a-dA-D][).]\s*)?(Đúng|Sai)\s*:\s*(.+)$/i, tfl = ls.filter((l) => tfRe.test(l)), rest = ls.filter((l) => !tfRe.test(l));
      if (tfl.length === 1 && !rest.length) { const m = tfRe.exec(tfl[0]); add({ topic, type: "tf", q: m[2], a: /^đúng$/i.test(m[1]) }); return; }
      if (tfl.length > 1) {
        if (tfl.length !== 4) { drop(`câu đúng/sai nhiều ý cần đúng 4 ý (đang có ${tfl.length})`); return; }
        const it = tfl.map((l) => tfRe.exec(l));
        add({ topic, type: "tf4", q: rest.join(" ") || "Mỗi ý sau đúng hay sai?", o: it.map((m) => m[2].trim()), a: it.map((m) => /^đúng$/i.test(m[1])) });
        return;
      }
      const dap = ls.find((l) => /^Đáp số\s*:/i.test(l));
      if (dap) {
        // số ("2,5", "1 250", "-3") hoặc phân số a/b ("3/4", "-3/4"; L29), rồi sai số và đơn vị nếu có
        const m = /^([-−–]?\s*\d+\s*\/\s*\d+(?![\d,]|\.\d)|[-−–]?\s*\d[\d\s.]*(?:,\d+)?)(?:\s*(?:±|\+\/?-)\s*(\d[\d.]*(?:,\d+)?))?\s*(.*)$/.exec(dap.replace(/^Đáp số\s*:\s*/i, ""));
        const f = m && /^([-−–]?)\s*(\d+)\s*\/\s*(\d+)$/.exec(m[1]), unit = m ? m[3].trim().replace(/\.$/, "") : "";
        if (!m || (!f && !Number.isFinite(vnNum(m[1])))) { drop("dòng “Đáp số:” cần một số, ví dụ Đáp số: 2,5, Đáp số: 3/4 hoặc Đáp số: 2,5 ± 0,1 kg"); return; }
        if (f && !+f[3]) { drop("phân số cần mẫu số khác 0, ví dụ Đáp số: 3/4"); return; }
        // hỗn số "1 1/2", "3/4,5": phần sau số bắt đầu bằng "/" và chữ số thì không phải đơn vị
        if (/^\/\s*\d/.test(unit)) { drop("phân số viết a/b, ví dụ Đáp số: 3/4 (hỗn số 1 1/2 viết thành 3/2)"); return; }
        // phân số: đáp án là chuỗi "3/4" (chấm theo giá trị, hiện đúng "3/4"), không còn đọc thành 3 với đơn vị "/4"
        const q = { topic, type: "num", q: ls.filter((l) => l !== dap).join(" "), ans: f ? `${f[1] ? "-" : ""}${+f[2]}/${+f[3]}` : vnNum(m[1]) };
        if (m[2]) q.tol = vnNum(m[2]);
        if (unit) q.unit = unit;
        if (!q.q) { drop("thiếu câu hỏi trước dòng “Đáp số:”"); return; }
        add(q);
        return;
      }
      const arrow = /^(.*?)\s*(?:->|→)\s*(.+)$/, ml = ls.filter((l) => arrow.test(l));
      if (ml.length >= 2) {
        const pr = ml.map((l) => arrow.exec(l)), l = pr.filter((p) => p[1].trim());
        if (l.length < 2) { drop("nối cột cần ít nhất 2 cặp “trái -> phải”"); return; }
        add({ topic, type: "match", q: ls.filter((x2) => !arrow.test(x2)).join(" ") || "Nối mỗi ô bên trái với một ô bên phải.",
          l: l.map((p) => p[1].trim()), r: l.map((p) => p[2].trim()).concat(pr.filter((p) => !p[1].trim()).map((p) => p[2].trim())) });
        return;
      }
      const stem = ls.join(" "), fm = stem.match(/\[([^\]]+)\]/), key1 = fm ? fm[1].split("|").map((s) => s.trim()).filter(Boolean) : []; // "[ ]": chưa có đáp án thì không thành câu điền
      if (key1.length) { add({ topic, type: "fill", q: stem.replace(fm[0], "___"), ans: key1 }); return; }
      const ordRe = /^(\d+)[).]\s+(.+)$/, ol = ls.filter((l) => ordRe.test(l));
      if (ol.length >= 3 && ol.every((l, k) => +ordRe.exec(l)[1] === k + 1)) {
        add({ topic, type: "order", q: ls.filter((l) => !ordRe.test(l)).join(" ") || "Sắp xếp theo thứ tự đúng.", o: ol.map((l) => ordRe.exec(l)[2].trim()) });
        return;
      }
      drop(`chưa nhận ra dạng câu ("${stem.slice(0, 40)}…")`);
    });
    Object.keys(passages).forEach((id) => {
      if (questions.some((q) => q.p === id) || asks.some((a) => a.q.p === id)) return;
      errors.push(`Đoạn đọc ${id.slice(1)}: chưa có câu hỏi nào bên dưới`); issues.push({ p: +id.slice(1), msg: "chưa có câu hỏi nào bên dưới" });
    });
    return { questions, passages, errors, issues, asks, orders: questions.map((x, i) => orders[i] || null), skipped: word ? word.skipped : [] };
  }
  // chèn dòng "Đáp án: …" cho câu chưa có đáp án (một mục của asks) vào chữ đã dán, ngay sau dòng cuối của câu đó
  function putAnswer(text, ask, v) { const ls = plain(text).split("\n"); ls.splice(ask.at + 1, 0, "Đáp án: " + v); return ls.join("\n"); }

  window.Quiz = { run, canResume, parse, putAnswer, preview, isRight, score, grade, svg, draw, topicBank, topicGroup, TOPIC_N, TOPIC_MIN, key, text, REASONS, LV, fmtN, nbNum, ownLabel, TXT, lang: langOf, title, deptOf, PLACES };
})();
