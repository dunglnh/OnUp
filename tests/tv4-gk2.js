// Kiểm tra ngân hàng Tiếng Việt 4 giữa kì II (data/banks/4-tv.js, tv4-gk2-*; câu của các phiên đầu, Phiên N6, rà soát ở Phiên RS4-1): tập hai, Bài 1–16.
// Luật chung ở tests/luat-kho.js (lựa chọn, kiểu Đ/S, chữ, đoạn đọc, dò lộ, so với sách và kho khác); phần của môn ở tests/doc-tv4.js: tính lại đáp án từng câu từ bảng phân tích
// câu (chủ ngữ, vị ngữ, loại trạng ngữ), bảng từ viết đúng, chữ của đoạn đọc; câu Viết: thang chấm, số câu của bài ví dụ.
// Hai đề cố định viết trước khi có ma trận (Đề 1, Đề 2 không có câu Viết) nên không so với ma trận (deCu); 14 câu đọc hiểu của chúng chép đoạn văn trong từng câu (tachDoan).
// Dò lộ cả với câu cùng chủ đề của học kì I (đề “Ôn chủ đề” rút chung). DO_LO=1, DO_KHO=1, DO_SACH=1 như tests/luat-kho.js.
// Chạy: node tests/tv4-gk2.js → in TV4 GK2 OK.
"use strict";
const assert = require("assert");
const L = require("./luat-kho.js"), T = require("./doc-tv4.js"), N = require("./nap-de.js"), K = L.moKho(T.tachDoan(N.napDe(), "4-tv.js"), "tv4-gk2");

const r = T.soatTV(K, {
  cau: [
    // Câu, Chủ ngữ
    "Đàn chim sẻ / ríu rít trên mái nhà.", "[T Chiều nay], lớp em / trồng cây.", "Ai / cũng vui.", "Bạn Thư / chia nửa chiếc bánh cho bạn cùng bàn.",
    "Những bông hoa phượng / đỏ rực cả góc sân.", "Chú thợ / đang sơn cửa.", "Mẹ em / là giáo viên.", "Đàn cò trắng / bay về phía đồng lúa.", "Bé Na / cho đàn gà ăn thóc.", "Chiếc chuồng chim / treo trên cây.",
    "Cơn mưa / làm ướt mấy chú vịt con.", "Chiếc diều giấy / bay cao trên bầu trời.", "Em và Lan / cùng làm bài tập.", "Cô thủ thư / xếp sách lên giá rất ngay ngắn.", "Cô y tá / tiêm thuốc cho em bé.",
    "Chiếc đồng hồ treo tường / kêu tích tắc.", "Chú gà trống / gáy vang.", "Sương sớm / đọng trên lá cỏ.", "[T Sau giờ tan học], tổ em / đã cùng nhau quét lớp.",
    // Vị ngữ
    "Chú mèo mướp / nằm sưởi nắng bên hiên nhà.", "Mặt trời / từ từ nhô lên sau dãy núi.", "Bầu trời mùa thu / xanh trong và cao vút.", "Cánh đồng lúa / đã chín vàng.", "Cô Thu / là người trông thư viện.",
    "Cô Thu / đang dán nhãn cho sách mới.", "Cô Thu / rất dịu dàng với học sinh.", "Cô Thu / đến trường từ lúc bảy giờ sáng.", "Mấy chú vịt con / đang lạch bạch theo mẹ ra ao.", "Anh trai em / đang đá bóng.",
    "Dòng sông quê em / rất hiền hoà.", "Chú Ba / là thợ mộc.", "Chú chó Mực nhà em / rất khôn.",
    // Trạng ngữ
    "[N Ngoài vườn], mấy luống cải / đã trổ hoa.", "[T Sáng mai], tổ em / đi xem xiếc.", "[T Hằng năm], làng em / mở hội đua thuyền.", "Bé Bông / đang chơi xếp hình.", "Con mèo / đang ngủ say.",
    "[N Cạnh bàn cô giáo], chậu cây vạn tuế / xanh tốt.", "[T Sau cơn mưa], bầu trời / trong vắt.", "[T Mỗi buổi tối], cả nhà em / quây quần xem ti vi.",
    "[T Tối qua], [N tại nhà văn hoá thôn], đội văn nghệ / biểu diễn mấy tiết mục múa.", "[T Sáng sớm], bà em / ra vườn tưới rau.", "[N Dưới bến sông], mấy bác lái đò / đang dỡ hàng.",
    "[T Chiều muộn], cô Tư / mới đi chợ bán rau về.", "[D Để kịp chuyến đò], cả nhà / dậy từ lúc gà gáy.", "[V Vì nước sông dâng cao], đò / không chạy được.", "[N Ngoài sân], các bạn / đang chơi nhảy dây.",
    "[N Cuối ngõ], mấy bà cụ / ngồi hóng mát.", "[T Cuối tháng], mấy bà cụ / đi xem hội làng.", "[T Đầu năm], mấy bà cụ / đi lễ chùa.", "Mấy bà cụ / ngồi hóng mát rất lâu.", "[N Dưới bếp], mẹ em / đang nấu canh.",
    "[N Dưới gốc đa], mấy cụ già / ngồi đánh cờ.", "[N Trên sân thượng], bố / phơi mấy tấm chăn.", "[T Đêm qua], trời / đổ mưa rào.", "[N Bên bờ ao], mấy khóm chuối / xanh mướt.", "[T Tháng trước], lớp em / đi thăm vườn thú.",
    "[T Lúc tan học], trời / bỗng đổ mưa rất to.", "[N Trước cổng chợ], bác Năm / mở một hiệu sách nhỏ.", "[N Sau đình làng], người ta / vừa xây một cây cầu.", "Buổi sáng / là lúc vườn rau đẹp nhất.",
    "[N Giữa sân trường], cây bàng già / xoè tán lá rộng.", "[T Tối thứ Sáu], cả lớp em / đi xem múa rối nước.", "[N Trên ban công], chị Na / treo mấy giỏ hoa lan.", "[V Nhờ chăm chỉ luyện tập], Nam / đã bơi rất giỏi.",
    "[D Để đón Tết], cả nhà em / cùng gói bánh chưng.", "[V Vì mải chơi], Tí / quên làm bài tập về nhà.", "[N Ngoài đồng], các bác nông dân / đang gặt lúa.", "[T Tối qua], em / đọc xong cuốn truyện dày.",
    "[V Vì bị ốm], Lan / phải nghỉ học.", "[D Để mau khỏi ốm], Lan / uống thuốc đúng giờ.", "[D Để ngắm mặt trời mọc], các bạn / dậy thật sớm.", "[V Vì trời nóng quá], các bạn / dậy thật sớm.",
    "[T Từ lúc bốn giờ sáng], các bạn / đã dậy rồi.", "[N Ở khu cắm trại], các bạn / đều dậy thật sớm.", "[V Do mưa lớn suốt đêm], con đường làng / bị ngập.", "[D Để kịp giờ vào lớp], Huy / dậy từ sớm.",
    "[D Nhằm bảo vệ đôi mắt], em / ngồi học đúng tư thế.", "[V Vì mải xem hoạt hình], bé Na / đi ngủ muộn.", "[V Nhờ có chiếc ô], hai bạn / không bị ướt.", "[V Nhờ trời mưa to], cả nhà / không đi chơi được.",
    "[D Để có chiếc ô], hai bạn / không bị ướt.", "[D Để trời mưa to], hai bạn / mang theo ô.", "[V Vì đã trả lại chiếc ví nhặt được], Phúc / được cô giáo khen.", "[D Để trả lại chiếc ví nhặt được], Phúc / được cô giáo khen.",
    "[V Vì được cô giáo khen], Phúc / trả lại chiếc ví nhặt được.", "[T Sáng nay], Phúc / nhặt được ví, trả lại rồi được cô giáo khen.", "[D Để đọc được nhiều truyện hay], Minh / làm thẻ thư viện của trường.",
    "[D Để làm thẻ thư viện của trường], Minh / đọc được nhiều truyện hay.", "[N Trong thư viện của trường], Minh / đọc được rất nhiều truyện hay mỗi tuần.", "[V Nhờ làm thẻ thư viện], Minh / muốn đọc được nhiều truyện hay."
  ],
  thieu: ["Tiếng kêu của đàn chim sẻ trên mái nhà", "Ríu rít suốt buổi sáng trên mái nhà", "Khi đàn chim sẻ đậu trên mái nhà", "Sau giờ tan học, đã cùng nhau quét lớp sạch sẽ.", "Đã cùng nhau quét lớp sau giờ tan học.",
    "Sau giờ tan học, đã cùng nhau quét lớp, quét sân.", "Hôm qua, chú chó Mực của nhà em.", "Chú chó Mực và chú mèo nhà em.", "Chú chó Mực to lớn của nhà em.", "và chú hươu cao cổ bên cạnh."],
  // “Nhờ” đi với kết quả tốt; trồng cây thì thêm bóng mát; được tưới nước thì cây không héo; trả ví rồi mới được khen, làm thẻ để đọc truyện
  khongHop: ["Vì được cô giáo khen, Phúc trả lại chiếc ví nhặt được.", "Để làm thẻ thư viện của trường, Minh đọc được nhiều truyện hay.", "Nhờ trời mưa to, cả nhà không đi chơi được.", "Để sân trường bớt bóng mát", "Nhờ được tưới nước đều"],
  chu: { "người": ["Bé Na", "Cô y tá"], "con vật": ["Đàn cò trắng", "Chú gà trống"], "đồ vật": ["Chiếc chuồng chim", "Chiếc đồng hồ treo tường"], "hiện tượng tự nhiên": ["Cơn mưa", "Sương sớm"] },
  the: ["rất tốt bụng", "xanh trong và cao vút", "đã chín vàng", "rất dịu dàng với học sinh", "rất hiền hoà", "rất khôn", "rất nghịch ngợm và háu ăn", "xanh tốt", "trong vắt", "xanh mướt"],
  chinhTa: ["sẵn sàng", "sen", "hỏi han", "vỗ về", "nhường nhịn", "dặn", "lên", "giản dị"],
  doc: [
    ["Minh thường đọc truyện cho bà nghe vào lúc nào", "Vào mỗi buổi tối", "Tối nào Minh cũng ngồi bên bà, đọc truyện cho bà nghe"], ["Vì sao Minh đọc truyện cho bà nghe", "Vì bà khó tự đọc được truyện", "mắt bà không còn nhìn rõ nữa"],
    ["Hôm bà bị cảm, Minh pha sữa nóng", false, "Minh rót nước ấm mời bà uống"], ["Minh thấy “lòng ấm áp lạ thường”", "Vì đã giúp bà vui và đỡ mệt", "bảo có cháu ở bên, bà thấy khoẻ hẳn ra", "lòng ấm áp lạ thường"],
    ["các bạn lớp 4B chia nhau làm gì", "Quét lá, nhổ cỏ quanh các ngôi mộ", "Các bạn chia nhau quét lá, nhổ cỏ quanh những ngôi mộ"], ["Lan cẩn thận đặt một bó hoa cúc ___", "vàng", "một bó hoa cúc vàng"],
    ["cũng thể hiện lòng biết ơn như việc làm của lớp 4B", "Giúp một bác thương binh dọn vườn"], ["bị mất nhiều sách vở", "Vì bị nước lũ cuốn trôi", "Trận lũ cuối thu cuốn trôi nhiều sách vở"],
    ["một trăm quyển ___ mới", "vở", "một trăm quyển vở mới"], ["Hoa chúc các bạn vùng cao sớm được đi học trở lại", true, "chúc các bạn sớm được trở lại trường"], ["Cô giáo khen lớp 4C vì điều gì", "Biết giúp bạn lúc khó khăn", "đã biết sẻ chia với các bạn gặp khó khăn"],
    ["Theo đoạn văn, đền Thượng nằm ở đâu", "Trên đỉnh núi Nghĩa Lĩnh", "lên đền Thượng trên đỉnh núi Nghĩa Lĩnh"], ["diễn ra vào mùng mười tháng ___", "ba", "Mùng mười tháng Ba âm lịch"],
    ["Tuấn thầm hứa sẽ học thật giỏi", "Tuấn biết ơn và tự hào về cha ông", "để xứng đáng với cha ông"], ["mẹ bảo Hà mang gì sang biếu ông Tư", "Mấy chiếc bánh chưng", "nồi bánh chưng vừa chín, mẹ chọn mấy chiếc nhỏ xinh"],
    ["Con cháu ông Tư không ở gần", true, "Con cháu ông đều làm ăn ở xa, mỗi năm chỉ về thăm ông được một lần"], ["Vì sao Hà muốn mời ông Tư", "Vì Hà thương ông đón Tết một mình", "Căn nhà nhỏ vắng lặng", "Ông Tư ở cuối ngõ sống một mình"],
    ["Nếu làm giống bạn Hà trong bài", "Xin bố mẹ mời cụ sang ăn cơm cùng cả nhà", "nhà mình mời ông sang đón giao thừa cùng được không ạ"], ["Đọc lại bài thơ “Xe đạp của bố”", [false, true, true, false], "Nước sơn đã bạc màu", "Hôm mưa phùn gió buốt", "Đưa con đến cổng trường", "Bố nghe mà vui lây"],
    ["Vì sao bị ướt mà bố vẫn cười", "Để con yên tâm và không lo cho bố", "Áo mưa bố nhường con", "Ướt vai, bố cười giòn"], ["ngay hôm nay bạn làm được việc nào để bố mẹ mình đỡ vất vả", "Tự gấp quần áo, soạn sách vở đi học"],
    ["Qua mấy lớp cổng cổ kính, các bạn đến đâu", "Một khu vườn rợp bóng cây", "chúng em đến một khu vườn rợp bóng cây"], ["mỗi tấm bia đá được đặt trên lưng một con ___ đá", "rùa", "trên lưng một con rùa đá"],
    ["ai cũng ngoái nhìn hàng bia đá", "Vì cảm phục người học giỏi ngày xưa", "những người đỗ tiến sĩ", "ai cũng ngoái nhìn hàng bia đá dưới mái ngói"], ["Bạn nào hiểu đúng điều cô giáo trả lời Khôi", "Hà: “Muốn giỏi thì năm nào cũng phải chăm.”", "Phải chăm chỉ, kiên trì suốt nhiều năm"],
    ["Ai đã dạy bà nội của bạn nhỏ làm nón", "Mẹ của bà", "chính mẹ của bà đã dạy bà từng mũi kim"],
    ["Sắp xếp các bước làm nón lá", ["Chọn những tàu lá non", "Phơi lá cho khô", "Là (ủi) lá cho thật phẳng", "Xếp lá đều lên khung nón", "Khâu lá vào từng vòng vành tre"], "chọn những tàu lá non. Lá được phơi cho khô, rồi là (ủi) cho thật phẳng. Sau đó, bà xếp lá đều lên khung nón. Cuối cùng, bà dùng kim và sợi cước khâu lá vào từng vòng vành tre"],
    ["Lời bà nói ở cuối bài khuyên con cháu điều gì", "Chịu khó học để giữ nghề của ông bà", "Cháu học được thì nghề sẽ không mất đi"], ["Gia biết cô Hạnh đã làm gì từ lúc trời còn tối", "Nhặt rau, vo gạo", "Gia mới biết cô Hạnh ở nhà bếp đã nhặt rau, vo gạo từ lúc trời còn tối"],
    ["Vì sao cả lớp muốn làm thiệp tặng cô Hạnh", "Vì hiểu cô vất vả nấu cơm cho mình", "ai cũng viết vào đó một lời cảm ơn"], ["nếu làm giống các bạn trong bài thì bạn sẽ làm gì", "Xếp bát đũa gọn gàng rồi mới ra chơi", "xếp bát đũa gọn gàng để cô bớt vất vả"]
  ],
  khac: [
    ["Hai câu “Mẹ nhìn bé.” và “Bé nhìn mẹ.” có nghĩa giống nhau", false, "người nhìn là mẹ", "người nhìn là bé"],
    ["Bạn Duy viết: “chiều qua, em cùng mẹ đi chợ hoa", [false, true, false, true], "ba câu", "“Chợ”"], ["Vị ngữ trong câu “Bạn Hoa rất tốt bụng.” cho biết điều gì", "Đặc điểm, tính nết của Hoa", "Hoa thế nào?"],
    ["Chọn chủ ngữ hợp với cả câu: “… vừa chạy theo đoàn rước đèn", "Chú chó nhà bác Ba", "sủa"], ["Chọn vị ngữ hợp với cả câu: “Đêm rằm, mặt trăng …”", "tròn vành vạnh, sáng cả sân.", "Đêm rằm, trăng tròn"],
    // Mở rộng vốn từ: nghĩa của từ, của câu tục ngữ
    ["nói về việc thương yêu, giúp đỡ nhau", "đùm bọc, sẻ chia, quan tâm"], ["“lá rách” chỉ ai", "Người đang gặp cảnh khó khăn"], ["trái nghĩa với “đoàn kết”", "chia rẽ"], ["Câu tục ngữ nào nói về lòng biết ơn", "Uống nước nhớ nguồn."],
    ["Bầu ơi thương lấy bí cùng, Tuy rằng khác giống nhưng chung một ___", "giàn", "chung một giàn"], ["trái nghĩa với “biết ơn”", "vô ơn"],
    ["Nối mỗi câu tục ngữ với ý nghĩa của nó", ["Coi nỗi khổ của người khác như của mình", "Người trong một nhà đỡ đần nhau lúc khó khăn", "Người thân gặp chuyện không may, cả nhà cùng đau xót", "Muốn làm nên việc lớn phải kiên trì"]],
    ["“Bán anh em xa, mua láng giềng gần.” khuyên chúng ta điều gì", "Quý mến và giúp đỡ hàng xóm của mình", "hàng xóm"], ["Chúng ta luôn … công ơn ấy", "ghi nhớ"], ["nói đúng tình cảm của cả lớp", "Một con ngựa đau, cả tàu bỏ cỏ."]
  ]
});
assert.deepEqual(r.loi, [], "tv4-gk2: tính lại đáp án");
const v = T.soatVi(K);
assert.deepEqual(v.loi, [], "tv4-gk2: câu Viết");
assert.deepEqual(L.loHinhThuc(K).concat(L.loiViTri(K)), [], "tv4-gk2: dấu phẩy, chữ hoa chỉ có ở đáp án đúng; lời giải trỏ vị trí của lựa chọn");

L.soatKho(K, {
  deCu: true, khoRut: L.moKho(N.napDe(), "tv4-gk2"),
  khongRut: ["de1", "de2"].flatMap((d) => [1, 2, 3, 4, 5, 6, 7].map((i) => `${d}#${i}`)), // 14 câu đọc hiểu chép đoạn văn: ô Đọc hiểu luôn đủ câu có đoạn đọc chung
  // “em” ở các câu này là nhân vật (người nói trong câu ví dụ, bạn nhỏ của đoạn đọc), không phải người làm bài
  emDaXem: ["de1#21", "de2#8", "de2#12", "de2#18", "de2#25", "nn#24", "nn#28", "nn#34", "nn#43", "nn#47", "nn#51", "nn#54"],
  boQua: T.BO_QUA.concat(["Bầu ơi thương lấy bí cùng, Tuy rằng khác giống nhưng chung một giàn", "Một con ngựa đau, cả tàu bỏ cỏ"]), // ca dao, tục ngữ
  // đáp án một tiếng, một chữ cái của câu điền: có ở nhiều câu, nhiều đoạn đọc khác, không chỉ ra đáp án
  cumChung: ["s", "x", "l", "n", "d", "gi", "ba", "vàng", "vở", "tay", "cười", "câu hỏi", "cùng cả nhà", "nào cũng phải"],
  // đã xem (Phiên RS4-1): chỉ chung cách nói, câu kia không nói đáp án
  daXem: ["de2#1 → tv4-ck1-nn#2: vì các bạn", "nn#10 → tv4-ck1-nn#2: các bạn thấy", "nn#12 → tv4-ck1-nn#20: của bạn nhỏ", "nn#7 → tv4-ck1-de1#3: làm được việc", "tv4-ck1-de1#5 → de1#1: vào mỗi buổi", "tv4-ck1-nn#21 → nn#7: gấp quần áo"]
});
console.log(`${r.n} câu tính lại đáp án, ${v.n} câu Viết đã soát thang chấm và bài ví dụ.`);
console.log("TV4 GK2 OK");
