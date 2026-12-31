// Kiểm tra ngân hàng Tiếng Việt 4 cuối năm (data/banks/4-tv.js, tv4-ck2-*; câu của Phiên N15, BS4-toan-tv, rà soát ở Phiên RS4-1): tập hai, trọng tâm Bài 17–30.
// Luật chung ở tests/luat-kho.js, phần của môn ở tests/doc-tv4.js, như tests/tv4-gk2.js; thêm: công dụng của dấu ngoặc kép đọc từ chữ đứng trước dấu, tên cơ quan, tổ chức viết
// hoa theo bộ phận, từ loại của các từ trong câu, kiểu câu. Dò lộ cả với câu cùng chủ đề của các kì trước. DO_LO=1, DO_KHO=1, DO_SACH=1 như tests/luat-kho.js.
// Chạy: node tests/tv4-ck2.js → in TV4 CK2 OK.
"use strict";
const assert = require("assert");
const L = require("./luat-kho.js"), T = require("./doc-tv4.js"), N = require("./nap-de.js"), K = L.moKho(T.tachDoan(N.napDe(), "4-tv.js"), "tv4-ck2");

const r = T.soatTV(K, {
  cau: [
    // Chủ ngữ, Vị ngữ
    "Những chiếc lá vàng / xoay tròn rồi rơi xuống mặt hồ.", "Bầy chim sâu / lích chích trên giàn mướp.", "Cơn gió lạnh / lùa qua khe cửa.", "[T Sáng nay], tấm gỗ / đã được bào nhẵn.", "Bác thợ mộc / bào nhẵn tấm gỗ.",
    "[N Trên tấm gỗ], chú thợ / vẽ một bông hoa.", "Anh Tư / cưa tấm gỗ làm đôi.", "Chị Linh / đang tưới mấy chậu lan.", "Chị Linh / rất dịu dàng và hiền hậu.", "Chị Linh / là y tá của trạm y tế.",
    "Chị Linh / cao và gầy hơn mẹ em.", "Bạn Nam / gấp chiếc thuyền giấy.",
    // Trạng ngữ chỉ phương tiện
    "[B Bằng đôi bàn tay khéo léo], chị Hoa / đã đan xong chiếc khăn len tặng mẹ.", "[B Với chiếc kính lúp nhỏ], Khôi / quan sát rõ từng đường gân trên chiếc lá.", "[B Bằng chiếc xe đạp cũ], ông Sáu / chở rau ra chợ mỗi sáng.",
    "[B Bằng những viên gạch đỏ], các chú thợ xây / đã dựng xong bức tường rào mới.", "[B Bằng những mảnh vải vụn], mẹ / khâu cho em một chiếc gối nhỏ.", "[B Bằng chiếc thuyền nan], người dân / chở lúa qua sông.",
    "[B Bằng chiếc thuyền nan], người dân / gặt lúa trên đồi.", "[B Bằng chiếc liềm nhỏ], người dân / chở lúa qua sông.", "[B Bằng chiếc cuốc nhỏ], người dân / tuốt lúa ngoài sân.",
    "[B Với chiếc máy tính bảng của bố], Lan / học tiếng Anh mỗi tối.", "[T Mỗi tối], Lan / mượn chiếc máy tính bảng của bố.", "[D Để học tiếng Anh], tối nào Lan / cũng mượn máy tính bảng của bố.",
    "[V Vì có máy tính bảng], Lan / học tiếng Anh mỗi tối."
  ],
  // trái nghĩa với câu: trời nóng không quàng khăn; lợp mái không làm sạch sân; giỏ không quét được sân; thuyền không gặt lúa, liềm không chở lúa, cuốc không tuốt lúa; gà con không tìm mồi trên ngọn cau, giữa sông
  khongHop: ["Những buổi trưa hè oi ả", "Vì trời nắng gắt cả tuần", "Để khỏi bị ướt mưa", "Bằng chiếc giỏ tre", "Để sân trước nhà sạch lá rụng", "Bằng chiếc thuyền nan, người dân gặt lúa trên đồi.", "Bằng chiếc liềm nhỏ, người dân chở lúa qua sông.",
    "Bằng chiếc cuốc nhỏ, người dân tuốt lúa ngoài sân.", "Trên ngọn cau", "Giữa dòng sông"],
  the: ["rất dịu dàng và hiền hậu", "cao và gầy hơn mẹ em"],
  tu: {
    danh: ["mẹ", "bố", "hạt", "rau", "ngôi nhà", "hàng dừa", "cơm", "cánh đồng", "buổi trưa", "chị Lan", "chú mèo mướp", "bộ lông", "ngọn núi", "bé Na", "bạn nhỏ", "bóng", "bãi cỏ"],
    "động": ["gieo", "tưới", "nép", "mang", "ra", "cho", "liếm", "đá", "quét"], "tính": ["nhỏ", "xanh mát", "mượt", "ngoan", "ngay ngắn", "cao vút"]
  },
  chinhTa: ["xâu", "giòn tan", "nấu", "nhảy dây", "ra chơi", "bạn nữ"],
  ten: ["Viện|Hải dương học", "Hội|Nông dân|Việt Nam", "Nhà hát|Múa rối|Thăng Long", "Đoàn|Thanh niên|Cộng sản|Hồ Chí Minh", "Liên đoàn|Bóng đá|Việt Nam", "Đại học|Bách khoa|Hà Nội", "Ngân hàng|Nhà nước|Việt Nam", "Bộ|Y tế", "Tập đoàn|Điện lực|Việt Nam",
    "Tổng công ty|Đường sắt|Việt Nam"],
  doc: [
    ["Cây xoài trổ hoa vào thời gian nào", "Đầu mùa xuân", "Đầu mùa xuân, xoài trổ hoa"],
    ["Sắp xếp những điều bài đọc tả về cây xoài", ["Những chùm hoa li ti toả hương thơm dịu", "Từng chùm quả non đung đưa trên cành", "Quả lớn dần, vỏ chuyển sang vàng ươm", "Bà Hai hái những quả chín đầu mùa"]],
    ["Vì sao bà Hai mang những quả xoài chín đầu mùa", "Vì bà quý hàng xóm và muốn chia quả ngon cho họ", "mang sang tặng mấy nhà hàng xóm, rồi mới để dành cho các cháu", "bà Hai ở căn nhà đầu ngõ vẫn chăm cây"], ["Bạn nên làm gì trước khi viết", "Quan sát cây nhiều lần và ghi lại điều đặc biệt"],
    ["chạy giữa hai hàng cây gì", "Hàng cau", "Chạy giữa hai hàng cau"], ["cho thấy điều gì về người dân trong làng", "Họ chăm chỉ làm việc từ lúc sáng sớm", "Kìa bác Ba ra ruộng", "Kìa cô Tư đi chợ", "Sớm mai em đi học"],
    ["khi gặp bác hàng xóm trên đường đi học", "Vui vẻ chào bác rồi mới đi học tiếp", "Gặp bao người chào nhau", "Nhớ lời chào rộn ràng"], ["Rùa mẹ thường bò lên bãi cát để đẻ trứng vào lúc nào", "Ban đêm", "Đêm xuống, rùa lặng lẽ bò lên bãi"],
    ["Đọc lại bài “Rùa biển về Côn Đảo”", [true, false, false, true], "dùng chân đào một cái hố sâu", "khoảng một trăm quả trứng tròn, trắng", "rùa lấp cát kín hố rồi trở về biển"],
    ["chuyển trứng rùa vào khu ấp an toàn", "Để nhiều trứng nở được thành rùa con", "Để bảo vệ rùa, các cán bộ vườn quốc gia chuyển trứng vào những khu ấp an toàn"],
    ["Nếu được đi xem rùa lên bờ đẻ trứng", "Đứng xa, giữ yên lặng và không bật đèn", "chỉ cần ánh đèn hay tiếng ồn là rùa có thể bỏ về biển"], ["Bà cụ người nước ngoài đang tìm đường đến đâu", "Một khách sạn bên hồ", "mảnh giấy ghi tên một khách sạn bên hồ"],
    ["Vì sao bà cụ tặng Bảo tấm bưu thiếp", "Vì bà biết ơn mẹ con Bảo đã giúp bà", "dẫn bà đến tận cửa khách sạn", "nói “Cảm ơn” bằng tiếng Việt"], ["Nếu gặp một du khách nước ngoài cần giúp đỡ", "Nhờ bố mẹ hoặc người lớn cùng giúp họ"],
    ["mở hội Lồng Tồng vào tháng nào", "Tháng Giêng", "Hội thường mở vào tháng Giêng"], ["Quả còn là một quả bóng nhựa", false, "Quả còn được khâu bằng vải nhiều màu, bên trong nhồi hạt bông hoặc hạt thóc"],
    ["được coi là người khéo tay nhất hội", "Vì vòng tròn nhỏ, treo rất cao nên khó ném lọt", "một cây tre thật cao, trên ngọn treo một vòng tròn nhỏ"], ["Dựa vào cách viết của bài “Lễ hội Lồng Tồng”", "Tên, thời gian, ý nghĩa, trò chơi của lễ hội"],
    ["Lớp của bạn nhỏ trồng hàng cây vào thời gian nào", "Đầu xuân", "Đầu xuân lớp em trồng"], ["Hai câu thơ “Chim về đây làm tổ / Hót vang khúc yêu thương”", "Cây lớn lên thì chim sẽ đến ở và vui hót", "Mai đây cây sẽ lớn", "Chim về đây làm tổ", "Hót vang khúc yêu thương"],
    ["Nếu làm giống bạn nhỏ trong bài thơ", "Cùng các bạn trồng cây rồi thay nhau tưới", "Chúng em thay nhau tưới", "Ai cũng trồng cây xanh"], ["nước từ thượng nguồn sông ___", "Mê Công", "thượng nguồn sông Mê Công đổ về"],
    ["Đọc lại bài “Mùa nước nổi”", [false, true, true, false], "chỉ còn một màu nước bạc", "Sáng sớm, ông ngoại chống xuồng ra đồng thăm lưới", "ngồi trước mũi xuồng, ngắm những bông súng tím nở giữa đồng"],
    ["vẫn vui vẻ đón mùa nước nổi", "Vì nước nổi bồi phù sa, mùa sau lúa tốt hơn", "đem phù sa về bồi cho ruộng, mùa sau lúa mới tốt"], ["Những hình ảnh nào trong bài giúp bạn ấy hình dung rõ nhất", "Đồng nước bạc, bông điên điển vàng, xuồng đầy cá linh", "màu nước bạc", "trổ bông vàng rực", "khoang xuồng đầy những con cá linh"],
    ["Chú chim sẻ bay lạc vào đâu", "Phòng khách nhà Ngọc", "bay lạc vào phòng khách nhà Ngọc"], ["Lời Ngọc nói với em trai", "Thương loài vật, muốn chim được sống tự do", "Nhốt trong lồng, nó sẽ buồn lắm"],
    ["Nếu thấy một chú chim non", "Nhờ người lớn giúp đặt chim về lại tổ"]
  ],
  khac: [
    // Câu, Vị ngữ, Trạng ngữ
    ["Bạn cho mình mượn chiếc thước kẻ nhé!” dùng để làm gì", "Đề nghị người nghe làm một việc giúp mình", "câu khiến"], ["“Bác Năm cao lớn, vạm vỡ.” dùng để làm gì", "Tả hình dáng của bác Năm", "Bác Năm thế nào"],
    ["“Cánh đồng lúa quê em là niềm tự hào của cả làng.”, vị ngữ giới thiệu, nhận xét", true, "là gì"], ["Câu nào dưới đây có trạng ngữ không hợp với nghĩa", "Vì trời sáng rõ, bố bật đèn pin lên.", "không cần bật đèn pin"],
    ["Bằng chiếc bút chì, em cắt tờ giấy màu", "Bằng chiếc kéo nhỏ", "dùng kéo"], ["“Với …, tối nào bà cũng trò chuyện cùng cháu ở xa.”", "chiếc điện thoại nhỏ"],
    // Dấu ngoặc kép, ngoặc đơn, dấu câu
    ["cụm từ Cây tre trăm đốt cần được đặt trong dấu ngoặc kép", "Vì đó là tên một câu chuyện", "tên một truyện cổ tích"], ["Hội An (một đô thị cổ bên sông Thu Bồn)", "Hội An là nơi như thế nào", "Một đô thị cổ bên sông Thu Bồn"],
    ["quả bòn bon (một loại quả", true, "bòn bon"], ["Chè lam (một món bánh", "Chè lam được làm từ những gì", "bột gạo nếp, mật mía và gừng"], ["Cô bé Hà Mi (học sinh lớp 4B)", false, "học sinh lớp 4B"], ["một yến gạo (10 ki-lô-gam)", "Một yến gạo nặng bao nhiêu", "10 ki-lô-gam"],
    ["Câu lạc bộ Cờ vua (viết tắt: CLB Cờ vua)", true, "CLB"], ["để người đọc biết tuổi của bà", "năm nay đã tám mươi", "năm nay đã tám mươi"], ["cái cối xay thóc (đồ dùng để tách vỏ trấu khỏi hạt gạo)", "Cối xay thóc dùng để làm gì", "tách vỏ trấu khỏi hạt gạo"],
    ["phần trong dấu ngoặc đơn cho biết thời gian", "Giỗ Tổ Hùng Vương (mùng 10 tháng Ba âm lịch) là ngày lễ lớn.", "Mùng 10 tháng Ba âm lịch"], ["Văn Miếu (ở Hà Nội)", false, "Ở Hà Nội"],
    ["đặt dấu gạch ngang đúng chỗ", "Trận đá cầu 4A – 4C diễn ra vào chiều thứ Sáu.", "4A – 4C"], ["chuẩn bị ba tiết mục", "Dấu gạch ngang, vì đây là các ý liệt kê", "ba ý được liệt kê"],
    ["đặt dấu ngoặc đơn đúng chỗ", "Mỗi sáng, ông em tập dưỡng sinh (một môn thể dục nhẹ nhàng cho người cao tuổi).", "ngay sau từ “dưỡng sinh”"], ["quả chôm chôm (…) ở chợ", "vỏ có nhiều lông mềm, vị ngọt"],
    ["dùng đúng cả dấu ngoặc kép và dấu ngoặc đơn", "Bài hát “Cháu yêu bà” (nhạc sĩ Xuân Giao sáng tác) rất quen thuộc.", "“Cháu yêu bà”"], ["Mỗi câu sau dùng dấu ngoặc đơn đúng hay sai?", [true, false, true, true]],
    ["nhiều loại cây ăn quả … nhãn", "Dấu hai chấm", "cây ăn quả: nhãn"], ["bài thơ (Mùa thu trên phố em)", "Thay cặp dấu ngoặc đơn bằng cặp dấu ngoặc kép", "bài thơ “Mùa thu trên phố em”"],
    // Lựa chọn từ ngữ, từ loại
    ["tiếng “đồng” đều có nghĩa là “cùng”", "đồng đội, đồng lòng, đồng hành", "cùng đội, cùng lòng, cùng đi"], ["cả xóm nhỏ …, chỉ còn tiếng dế", "yên ắng"], ["“Cháu biếu bà gói chè này ạ.”", "Vì “biếu” thể hiện sự kính trọng với người lớn tuổi"],
    ["Mấy luống rau cải bà trồng sau nhà …", "xanh mướt"], ["thay cho từ “mênh mông”", "bát ngát"], ["Từ “lấp ló” trong câu", "Mặt trời lúc ẩn, lúc hiện", "lúc ẩn, lúc hiện"], ["em vẫn … giữ gìn trong ngăn bàn", "nâng niu"], ["đàn kiến … tha mồi về tổ", "hối hả"],
    ["Thay từ “dũng cảm”", "gan dạ"], ["“Mưa rơi … trên mái tôn suốt đêm.”", "lộp độp"], ["Từ “cuốc” trong câu nào dưới đây là danh từ", "Bác Tư dựng chiếc cuốc bên bờ rào.", "tên một đồ vật"],
    ["chỉ độ ngọt cao nhất", "ngọt lịm"], ["Nối mỗi danh từ trong câu", ["Danh từ chỉ thời gian", "Danh từ chỉ hiện tượng tự nhiên", "Danh từ chỉ người", "Danh từ chỉ vật"]], ["toàn danh từ chỉ người", "ngư dân, dược sĩ, kĩ sư"],
    ["chỉ tình cảm, cảm xúc", "quý mến"], ["tính từ “lung linh” tả đặc điểm gì", "Ánh sáng của những ngôi sao", "ánh sáng"]
  ]
});
assert.deepEqual(r.loi, [], "tv4-ck2: tính lại đáp án");
const v = T.soatVi(K);
assert.deepEqual(v.loi, [], "tv4-ck2: câu Viết");
assert.deepEqual(L.loHinhThuc(K).concat(L.loiViTri(K)), [], "tv4-ck2: dấu phẩy, chữ hoa chỉ có ở đáp án đúng; lời giải trỏ vị trí của lựa chọn");

L.soatKho(K, {
  boQua: T.BO_QUA.concat(["Đoàn Thanh niên Cộng sản Hồ Chí Minh"]),
  // “em” ở các câu này là người nói trong câu ví dụ, trong thư mẫu, không phải người làm bài
  emDaXem: ["de1#14", "de1#24", "de2#15", "de2#16", "de2#20", "nn#13", "nn#29", "nn#30", "nn#31", "nn#37", "nn#39", "nn#52", "nn#55", "nn#59", "nn#60", "nn#61", "nn#65", "nn#67", "nn#69"],
  // đáp án một tiếng, một chữ cái của câu điền: có ở nhiều câu, nhiều đoạn đọc khác, không chỉ ra đáp án
  cumChung: ["s", "x", "l", "n", "gi", "tr", "ba", "vàng", "tay", "cười", "rùa", "chim", "đuôi", "rất", "nhẹ", "nhảy", "câu hỏi", "dấu ngoặc kép", "dấu gạch ngang", "lời nói của", "cùng các bạn"],
  // đã xem (Phiên RS4-1): chỉ chung cách nói, câu kia không nói đáp án
  daXem: ["de1#25 → de1#10: tả hình dáng", "de2#4 → tv4-ck1-nn#6: không chạm vào", "de2#6 → tv4-gk2-de1#4: đã giúp bà", "tv4-gk2-de1#4 → de2#6: đã giúp bà", "nn#10 → tv4-gk1-de1#6: trên mặt nước", "nn#11 → tv4-gk1-de1#6: trên mặt nước",
    "nn#31 → nn#60: dùng để làm", "nn#5 → tv4-ck1-nn#20: của bạn nhỏ", "nn#8 → tv4-ck1-nn#20: của bạn nhỏ", "nn#8 → tv4-gk1-de1#6: trên mặt nước", "nn#9 → tv4-gk1-de1#6: trên mặt nước",
    "tv4-ck1-de2#16 → de2#23: ngọt lịm", "tv4-gk2-de1#5 → nn#5: đầu xuân", "tv4-gk2-de1#6 → nn#5: đầu xuân", "tv4-gk2-de1#7 → nn#5: đầu xuân", "tv4-gk2-nn#16 → de1#6: làm việc từ", "tv4-gk2-nn#16 → de1#6: việc từ lúc"]
});
console.log(`${r.n} câu tính lại đáp án, ${v.n} câu Viết đã soát thang chấm và bài ví dụ.`);
console.log("TV4 CK2 OK");
