// Kiểm tra ngân hàng Tiếng Anh 4 cuối năm (data/banks/4-ta.js, ta4-ck2-*; câu của Phiên N17, BS4-5-ta, rà soát ở Phiên RS4-2): Global Success 4 tập hai, Unit 11–20, Reading.
// Luật chung ở tests/luat-kho.js, phần của môn ở tests/doc-ta.js, như tests/ta6-gk2.js; câu phát âm nằm trong từng Unit. Tính lại thêm: số tiền, số viết bằng chữ, vị trí cửa
// hàng trong dãy, thời tiết trong bảng, thứ tự biển chỉ đường, bên trái và bên phải khi đi ngược lại, số ngày làm việc trong tuần; thì hiện tại tiếp diễn sau Look!, now.
// Dò lộ cả với câu cùng chủ đề của kho (đề “Ôn chủ đề” luôn hiện đủ 10 câu của một Unit). DO_LO=1, DO_KHO=1, DO_SACH=1 như tests/luat-kho.js.
// Chạy: node tests/ta4-ck2.js → in TA4 CK2 OK.
"use strict";
const assert = require("assert");
const BANKS = require("./nap-de.js").napDe();
const L = require("./luat-kho.js"), T = require("./doc-ta.js"), K = L.moKho(BANKS, "ta4-ck2");

const IPA = { three: "θriː", sister: "ˈsɪstə", fish: "fɪʃ", listen: "ˈlɪsn", girl: "ɡɜːl", nurse: "nɜːs", car: "kɑː", garden: "ˈɡɑːdn", party: "ˈpɑːti", farmer: "ˈfɑːmə", shop: "ʃɒp", beach: "biːtʃ", chicken: "ˈtʃɪkɪn", lunch: "lʌntʃ",
  today: "təˈdeɪ", cloudy: "ˈklaʊdi", windy: "ˈwɪndi", weather: "ˈweðə", giraffe: "dʒəˈrɑːf", sunny: "ˈsʌni", father: "ˈfɑːðə", water: "ˈwɔːtə", hotel: "həʊˈtel", bookshop: "ˈbʊkʃɒp", campsite: "ˈkæmpsaɪt", village: "ˈvɪlɪdʒ",
  behind: "bɪˈhaɪnd", office: "ˈɒfɪs", hippo: "ˈhɪpəʊ", tennis: "ˈtenɪs", guitar: "ɡɪˈtɑː", visit: "ˈvɪzɪt", email: "ˈiːmeɪl", photo: "ˈfəʊtəʊ" };
const am = T.soatPhatAm(K, IPA, (q) => /^(Which word has the (sound|letters?) |Choose the word with a different stress pattern)/.test(q.q));
assert.equal(am, 8, "ba câu âm, năm câu trọng âm");

const diem = T.soatDiem(K, {
  de1: { 1: "in với tên phố", 3: "What does she do?", 4: "a, an", 5: "What does she look like?", 6: "câu ghép với and", 7: "When…? At noon", 10: "động từ thêm -s", 11: "was, hỏi thời tiết đã qua", 14: "It says", 16: "between", 17: "can't",
    18: "They're với danh từ số nhiều", 19: "lí do với because", 22: "are và V-ing" },
  de2: { 1: "Where do you live?", 6: "has", 8: "What do you do…?", 10: "Where do … go?", 12: "Sorry, I can't", 14: "thứ tự hai biển", 16: "How much is", 17: "wants to buy", 19: "singing merrily", 21: "What are … doing?" }
});
// “(play)” sau chủ ngữ ngôi thứ ba số ít ở câu nói thói quen (On Saturdays) thêm -s; tính từ sau động từ dance, run thêm -ly thành trạng từ
const dang = T.soatDang(K, (c, m) => (/^On \w+s, my (brother|sister|father|mother) ___/.test(c) ? m[2] + (/(s|sh|ch|x|o)$/.test(m[2]) ? "es" : "s") : /^\w+ (dance|run|sing|roar) ___ \(/.test(c) ? m[2] + "ly" : undefined));
const trich = T.soatTrichDoc(K);

/* ---------- câu có số liệu, vị trí, ngày: tính lại đáp án từ đề bài ---------- */
const tien = (s) => [...s.matchAll(/(\d+(?: \d{3})+) dong/g)].map((m) => +m[1].replace(/ /g, "")), DEM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const mot = (q, dung) => { assert.deepEqual(q.o.map(dung), q.o.map((o, i) => i === 0), `${K.ten(q)}: chỉ lựa chọn đầu đúng: ${q.o.join(" | ")}`); };
let n = 0; const tinh = (has, f) => { f(K.tim(has)); n++; };
tinh("Seventy thousand dong is", (q) => { const chuc = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 }; mot(q, (o) => (/^\d+ dong$/.test(o) ? +o.split(" ")[0] : tien(o)[0]) === chuc[q.q.split(" ")[0].toLowerCase()] * 1000); });
tinh("Mi wants to buy the pen and the notebook", (q) => { const [a, b, co] = tien(q.q); assert.ok(a + b > co && q.x.includes("25 000") && a + b === 25000); assert.equal(q.o[0], "No, she can't."); });
tinh("what can Phong buy?", (q) => {
  const gia = Object.fromEntries([...q.q.matchAll(/(?:^|, |and )[Aa] (\w+) is (\d+ \d{3}) dong/g)].map((m) => [m[1], +m[2].replace(" ", "")])), co = +/With (\d+ \d{3}) dong/.exec(q.q)[1].replace(" ", "");
  assert.equal(Object.keys(gia).length, 3); mot(q, (o) => o.split(" and ").reduce((s, x) => s + gia[x.replace(/^a /, "")], 0) <= co); });
tinh("Look: gift shop, toy shop", (q) => {
  const day = /Look: ([^.]+)\./.exec(q.q)[1].split(", "), cho = /Where's the ([^?]+)\?/.exec(q.q)[1], i = day.indexOf(cho);
  assert.ok(i > 0 && i < day.length - 1); assert.equal(q.o[0], `It's between the ${day[i - 1]} and the ${day[i + 1]}.`); });
tinh("What was the weather like on Saturday?", (q) => { const bang = Object.fromEntries([...q.q.matchAll(/(Saturday|Sunday) – (\w+)/g)].map((m) => [m[1], m[2]])); mot(q, (o) => o === `It was ${bang.Saturday}.`); });
tinh("She sees two road signs", (q) => { const [a, b] = [...q.q.matchAll(/sign is '([^']+)'/g)].map((m) => m[1].replace(/^(turn|go) /, (x, v) => ({ turn: "turns", go: "goes" }[v] + " "))); mot(q, (o) => o === `She ${a} and then ${b}.`); });
tinh("Then he walks home on that road", (q) => { const doi = { right: "left", left: "right" }; mot(q, (o) => o === `It's on his ${doi[/library is on his (\w+)/.exec(q.q)[1]]}.`); });
tinh("The food stall is on the left", (q) => mot(q, (o) => o === `Turn ${/is on the (left|right)/.exec(q.q)[1]}.`));
tinh("Where does Phong's sister go today?", (q) => { const nay = /Today is (\w+)/.exec(q.q)[1]; assert.ok(new RegExp(`His sister swims at the sports centre every ${nay}`).test(q.q)); assert.equal(q.o[0], "To the sports centre."); });
tinh("How many days does Nga's grandfather work", (q) => { assert.ok(/every day, but not at the weekend/.test(K.doan(q).text)); assert.equal(q.o[0], DEM[7 - 2] + " days"); });
// Look!, Listen!, now: động từ ở thì hiện tại tiếp diễn; chủ ngữ số nhiều đi với are, số ít đi với is
K.cau.filter((q) => q.type === "order" && /\b(am|is|are) (?!going)\w+ing\b/.test(q.o.join(" "))).forEach((q) => {
  const c = q.o.join(" "), m = /^(I|My \w+|These \w+|\w+ and \w+) (am|is|are) (\w+ing)/.exec(c); assert.ok(m, K.ten(q) + ": " + c);
  assert.equal(m[2], m[1] === "I" ? "am" : / and |^These /.test(m[1]) ? "are" : "is", K.ten(q)); n++;
});
// câu sắp xếp: ô đầu viết hoa, ô cuối có dấu kết thúc câu, các ô khác không; lời giải ghi cả câu
K.cau.filter((q) => q.type === "order").forEach((q) => {
  assert.ok(/^[A-Z]/.test(q.o[0]) && /[.?]$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?]$/.test(o)), K.ten(q) + ": ô đầu, ô cuối"); assert.ok(q.x.includes(q.o.join(" ")), K.ten(q) + ": lời giải ghi cả câu"); });

L.soatKho(K, {
  anh: true,
  // từ chức năng, tên nơi có ở nhiều Unit
  cumChung: ["in", "is", "has", "three", "shop", "behind", "cinema", "bookshop", "street", "wash", "turn left", "turn round", "in the morning", "in the evening", "at noon", "the sports centre", "the gift shop"],
  boQua: ["Fill in the blank with one word. The word starts with s", "Fill in the blank with one word", "Put the words in the correct order", "Match the questions with the answers", "Choose the word with a different stress pattern",
    "Read the text. Then answer the questions", "Read the text again. Is each sentence true or false?", "Write the correct form of the verb in brackets", "Write the correct form of the word in brackets"],
  // đã xem (Phiên RS4-2): từ ở câu kia chỉ là lựa chọn sai, hay nói nghĩa khác (short: thấp, ngắn)
  daXem: ["de1#2 → nn#25: noisy", "de1#20 → nn#20: telling", "de1#5 → nn#7: short", "de2#4 → nn#29: a farmer", "de2#5 → nn#7: short", "nn#13 → nn#45: rainy", "nn#32 → de2#5: tall", "nn#32 → nn#7: short"]
});
assert.deepEqual(L.loHinhThuc(K).concat(L.loiViTri(K)), [], "đáp án lộ vì hình thức");
console.log(`${am} câu phát âm, ${dang} câu dạng của từ, ${n} câu tính lại từ đề bài; ${diem} câu ngữ pháp của hai đề cố định không lặp điểm; ${trich} chỗ trích đoạn đọc.`);
console.log("TA4 CK2 OK");
