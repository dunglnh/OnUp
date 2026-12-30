// Kiểm tra ngân hàng Tiếng Anh 6 giữa kì II (data/banks/6-ta.js, ta6-gk2-*; câu của Phiên N10, rà soát ở Phiên RS6-2): Pronunciation, Unit 7–9, Reading.
// Luật chung ở tests/luat-kho.js (ma trận, lựa chọn, kiểu Đ/S, chữ, dò lộ, so với sách và kho khác); phần của môn ở tests/doc-ta.js: câu phát âm tính lại từ phiên âm Anh –
// Anh, mỗi điểm ngữ pháp chỉ hỏi một lần trong một đề cố định, đáp án câu từ vựng không trùng câu cùng Unit, dạng đúng của động từ, chữ “The text says: …” có trong đoạn.
// DO_LO=1 in đáp án có ở câu hiện cùng lúc, DO_KHO=1, DO_SACH=1 in chuỗi 6 từ trùng kho khác, trùng sách. Chạy: node tests/ta6-gk2.js → in TA6 GK2 OK.
"use strict";
const BANKS = require("./nap-de.js").napDe();
const L = require("./luat-kho.js"), T = require("./doc-ta.js"), K = L.moKho(BANKS, "ta6-gk2");

const IPA = { birthday: "ˈbɜːθdeɪ", there: "ðeə", that: "ðæt", weather: "ˈweðə", maths: "mæθs", thirty: "ˈθɜːti", this: "ðɪs", those: "ðəʊz", badminton: "ˈbædmɪntən", tennis: "ˈtenɪs", chess: "tʃes", red: "red",
  bat: "bæt", cat: "kæt", bed: "bed", ten: "ten", grow: "ɡrəʊ", town: "taʊn", down: "daʊn", cow: "kaʊ", know: "nəʊ", show: "ʃəʊ", how: "haʊ", now: "naʊ", mother: "ˈmʌðə", think: "θɪŋk", thank: "θæŋk", three: "θriː",
  father: "ˈfɑːðə", brother: "ˈbrʌðə", thing: "θɪŋ", tooth: "tuːθ", notebook: "ˈnəʊtbʊk", cloud: "klaʊd", mountain: "ˈmaʊntən", flower: "ˈflaʊə", home: "həʊm", coat: "kəʊt", out: "aʊt", about: "əˈbaʊt",
  north: "nɔːθ", these: "ðiːz", together: "təˈɡeðə", they: "ðeɪ", month: "mʌnθ", healthy: "ˈhelθi", then: "ðen", than: "ðæn", head: "hed", hat: "hæt", cap: "kæp", match: "mætʃ", egg: "eɡ", leg: "leɡ", bag: "bæɡ", map: "mæp",
  mouth: "maʊθ", nose: "nəʊz", road: "rəʊd", yellow: "ˈjeləʊ", loud: "laʊd", round: "raʊnd", go: "ɡəʊ", old: "əʊld", ready: "ˈredi", team: "tiːm", beach: "biːtʃ", clean: "kliːn", eat: "iːt", teacher: "ˈtiːtʃə" };
const am = T.soatPhatAm(K, IPA);

// điểm ngữ pháp, mẫu câu của từng câu ở hai đề cố định; câu không ghi là câu từ vựng
const diem = T.soatDiem(K, {
  de1: { 6: "how often", 7: "so", 8: "câu hỏi What is …?", 9: "do hay does", 11: "do + môn thể thao", 13: "quá khứ bất quy tắc", 14: "câu mệnh lệnh phủ định", 15: "câu hỏi quá khứ với Did", 18: "đại từ sở hữu", 20: "tính từ sở hữu", 21: "câu cảm thán với What" },
  de2: { 6: "who", 7: "but", 8: "so", 9: "hỏi và nêu lí do", 11: "play + môn thể thao", 13: "quá khứ thêm -ed", 14: "didn't + động từ", 15: "câu mệnh lệnh lịch sự", 18: "tính từ sở hữu", 20: "đại từ sở hữu", 21: "câu hỏi Which …?" }
});
const dang = T.soatDang(K), trich = T.soatTrichDoc(K);

L.soatKho(K, {
  anh: true,
  // từ chức năng có ở mọi câu (đáp án câu ngữ pháp); tên nước ở hai đoạn đọc khác nhau
  cumChung: ["so", "but", "who", "does", "play", "their", "australia"],
  boQua: ["Write the correct form of the verb in brackets", "Fill in the blank with one word", "Which part of the sentence is wrong", "Read the text again. Is each sentence true or false?", "What is the best title for the text?",
    "so the question uses does + the base verb"],
  gop: ["last Sunday"],
  // đã xem (Phiên RS6-2): từ ở câu kia chỉ là lựa chọn sai, là tên riêng, hay ở câu hỏi phát âm; không nói đáp án của câu này
  daXem: ["de1#12 → de1#2: badminton", "de1#2 → de1#12: chess", "de1#16 → de2#17: tower", "de1#21 → de2#17: tower", "nn#13 → de2#17: tower", "nn#14 → de2#17: tower", "de1#19 → de2#19: noisy", "de2#19 → de1#19: clean",
    "de1#22 → de1#5: channel", "de1#5 → de2#4: comedy", "nn#9 → de2#12: champion", "de2#1 → ta6-gk1-de2#1: brother"]
});
console.log(`${am} câu phát âm, ${dang} câu dạng của từ tính lại; ${diem} câu ngữ pháp của hai đề cố định không lặp điểm; ${trich} chỗ trích đoạn đọc.`);
console.log("TA6 GK2 OK");
