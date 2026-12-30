// Kiểm tra ngân hàng Tiếng Anh 6 cuối năm (data/banks/6-ta.js, ta6-ck2-*; câu của Phiên N20, BS6-nho, rà soát ở Phiên RS6-2): Pronunciation, Unit 7–12, Reading.
// Luật chung ở tests/luat-kho.js, phần của môn ở tests/doc-ta.js, như tests/ta6-gk2.js; thêm: câu trọng âm, câu so sánh nhất tính lại từ cân nặng ghi trong đề, câu chọn robot theo
// việc làm và giá tiền. Dò lộ cả với câu cùng chủ đề của các kì trước (đề “Ôn chủ đề” rút chung). DO_LO=1, DO_KHO=1, DO_SACH=1 như tests/ta6-gk2.js.
// Chạy: node tests/ta6-ck2.js → in TA6 CK2 OK.
"use strict";
const assert = require("assert");
const BANKS = require("./nap-de.js").napDe();
const L = require("./luat-kho.js"), T = require("./doc-ta.js"), K = L.moKho(BANKS, "ta6-ck2");

const IPA = { clothes: "kləʊðz", thin: "θɪn", earth: "ɜːθ", thirsty: "ˈθɜːsti", machine: "məˈʃiːn", garden: "ˈɡɑːdn", kitchen: "ˈkɪtʃɪn", window: "ˈwɪndəʊ", camera: "ˈkæmərə", letter: "ˈletə", medal: "ˈmedl", lesson: "ˈlesn",
  protect: "prəˈtekt", island: "ˈaɪlənd", river: "ˈrɪvə", forest: "ˈfɒrɪst", towel: "ˈtaʊəl", phone: "fəʊn", slow: "sləʊ", toast: "təʊst", hotel: "həʊˈtel", picnic: "ˈpɪknɪk", market: "ˈmɑːkɪt", pencil: "ˈpensl" };
const am = T.soatPhatAm(K, IPA);

const diem = T.soatDiem(K, {
  de1: { 4: "when", 5: "so", 7: "was, were", 8: "câu mệnh lệnh phủ định", 10: "đại từ sở hữu", 11: "so sánh hơn", 14: "tỏ ý ngạc nhiên", 15: "câu hỏi với Will", 17: "mạo từ an", 18: "instead of", 19: "câu điều kiện loại 1", 20: "do the dishes", 21: "so sánh nhất" },
  de2: { 4: "what", 5: "but", 7: "quá khứ bất quy tắc", 8: "câu mệnh lệnh", 11: "sở hữu our, theirs", 14: "won't", 15: "might", 17: "mạo từ the", 18: "so sánh hơn", 19: "câu điều kiện loại 1", 21: "so sánh nhất, đổi y thành i" }
});
const dang = T.soatDang(K), trich = T.soatTrichDoc(K);

// so sánh nhất: con robot được hỏi nặng nhất trong các robot của đề
{
  const q = K.tim("Rex is the ___ of the three robots"), nang = Object.fromEntries([...q.q.matchAll(/(\w+) is (\d+) kilograms/g)].map((m) => [m[1], +m[2]])), ten = /(\w+) is the ___/.exec(q.q)[1];
  assert.ok(Object.keys(nang).length === 3 && Object.entries(nang).every(([k, v]) => k === ten || v < nang[ten]), "robot được hỏi nặng nhất");
  assert.equal(q.o[0], T.soSanh("heavy", "est")); assert.ok(q.o.includes(T.soSanh("heavy", "er")), "có lựa chọn so sánh hơn");
}
// chọn robot: làm được cả hai việc, giá không quá số tiền
{
  const q = K.tim("Which robot should she buy?"), viec = /needs a robot to (.+?) and (.+?)\./.exec(q.q).slice(1).map((v) => v.replace(/^(\w+)/, "$1s")), tien = +/only (\d+) dollars/.exec(q.q)[1];
  const hop = q.o.filter((o) => { const [, lam, gia] = /^\w+: (.+), (\d+) dollars$/.exec(o); return viec.every((v) => lam.split(", ").includes(v)) && +gia <= tien; });
  assert.deepEqual(hop, [q.o[0]], "đúng một robot làm được hai việc và đủ tiền mua");
}

L.soatKho(K, {
  anh: true,
  // từ chức năng có ở mọi câu; tên người, cụm từ ở các đoạn đọc khác nhau
  cumChung: ["the", "an", "so", "but", "who", "what", "when", "does", "were", "his", "her", "hers", "ours", "their", "play", "swim", "how often", "won't", "vy", "she is very", "in the countryside"],
  boQua: ["Write the correct form of the verb in brackets", "Write the correct form of the word in brackets", "Choose the word with a different stress pattern", "Fill in the blank with one word", "Read the text again. Is each sentence true or false?"],
  gop: ["If Nam"],
  // đã xem (Phiên RS6-2): từ ở câu kia chỉ là lựa chọn sai hay ở câu hỏi phát âm; không nói đáp án của câu này
  daXem: ["de1#12 → de1#2: machine", "de1#12 → de2#12: washing machine", "de1#3 → ta6-gk2-de1#5: channel", "de1#6 → ta6-gk2-de1#12: chess", "de1#6 → ta6-gk2-de2#12: champion", "de2#13 → de1#13: palace", "de2#13 → nn#9: cottage",
    "nn#9 → de2#13: flat", "de2#2 → ta6-ck1-nn#1: island", "de2#20 → nn#17: repair", "nn#17 → de2#20: pick", "de2#3 → nn#3: boring", "nn#3 → de2#3: popular", "de2#4 → ta6-gk2-de1#5: channel", "de2#9 → nn#7: rainy",
    "nn#8 → de2#10: crowded", "nn#8 → ta6-gk2-de2#19: noisy", "ta6-gk2-de1#19 → de2#10: crowded", "ta6-gk2-de2#8 → nn#3: boring"]
});
console.log(`${am} câu phát âm, ${dang} câu dạng của từ, 2 câu có số liệu tính lại; ${diem} câu ngữ pháp của hai đề cố định không lặp điểm; ${trich} chỗ trích đoạn đọc.`);
console.log("TA6 CK2 OK");
