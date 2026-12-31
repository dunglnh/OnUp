// Kiểm tra các đề Tiếng Anh thi thử vào 10 (data/banks/9-ta.js, ta9-vao10-de<N>; Phiên N9-vao10-ta: Đề 1–2, -b: Đề 3–4, -c: Đề 5–6). Đề tính điểm (Phiên K5), khung
// đề của TP.HCM năm 2026 (docs/KE-HOACH-NOI-DUNG.md, mục 7, nhóm “Lớp 9, đề thi thử vào 10”, đoạn “Khung đề Tiếng Anh”). Số đề lấy từ danh mục.
// Phiên thêm đề thì thêm khoá của đề vào các bảng RIENG, DOC, TU_GOC, TU_DIEN, VIET_LAI, LOAI_DOAN (và từ mới vào các bảng phía trên chúng).
// Kiểm tra từng đề (hàm kiem, chạy được trên đề đã sửa hỏng để tự thử):
// - khung: tên, 90 phút, pts 10, gắn vào vao10-2027; 40 câu × 0,25 điểm, bốn phần 4 – 12 – 12 – 12 đúng tên, từng khoảng câu đúng dạng, đúng chủ đề
//   (KHUNG); mức độ 16 Biết, 14 Hiểu, 10 Vận dụng; ba đoạn (điền từ, bài đọc 150–200 từ, mục từ điển); Quiz.grade đúng hết 10 (1 – 3 – 3 – 3),
//   sai hết 0; lời dặn theo khung;
// - câu 1–2: âm của chữ được hỏi ở từng từ (AM, phiên âm người soạn ghi, đã so với từ điển CMU), đúng một từ khác; câu 3–4: trọng âm (AM_TIET);
//   lời giải ghi đúng phiên âm, đúng chỗ dấu ˈ; không dùng lại từ của câu phát âm nào trong 9-ta.js;
// - câu 5–14, 17–22: mỗi câu một luật ở RIENG, chỉ đáp án đúng hợp luật: thì của động từ theo dấu hiệu trong câu và chủ ngữ (dongTu), động từ
//   sau fancy, suggest, finish, learn, start, be busy, my job was, look forward to, promise, make / let + người, sau một câu đủ để nói mục đích (MAU),
//   whose trước danh từ, danh từ số nhiều sau one of the + so sánh nhất, (the +) so sánh hơn, so sánh nhất, dạng của từ (TU_LOAI), động từ có hai tân ngữ, động từ đi với of (DI_VOI_OF), từ hỏi trước mệnh đề đủ, nghĩa hay vai của
//   từ, cụm từ, liên từ, giới từ, đại từ, từ chỉ lượng (NGHIA, kèm chữ làm dấu hiệu, chữ ngay trước, ngay sau chỗ trống), lời đáp (DAP);
// - câu 15–16: đọc chữ trong hình (chuHinh), đủ chữ làm căn cứ, chữ từ cỡ 16 (đọc được ở 360px), <title> đọc lại đủ chữ của biển;
// - câu 23–28: căn cứ trong bài đọc của từng câu đúng/sai, từng lựa chọn (DOC; trai: chữ trong bài làm từng lựa chọn sai thành sai); ngày trong tuần
//   của các ngày trong đoạn điền từ, bài đọc tính theo năm 2027;
// - câu 29–34: đáp án tính từ bảng họ từ (HO_TU) và loại từ chỗ trống cần, số nhiều theo dấu hiệu; câu 35–36: cụm có trong mục từ điển, đổi
//   dạng đúng theo câu (a mistake → mistakes khi câu nói chung), 2–3 từ;
// - câu 37–40: dựng lại câu gốc, câu thứ hai và mọi cách viết đúng từ các phần của câu (VIET_LAI: hàm của từng cấu trúc); ans phải đúng bằng tập đó,
//   mỗi cách viết 2–7 từ, cách viết đầu dài không quá 20 kí tự (ô nhập rộng cố định); Quiz.isRight nhận mọi cách viết, không nhận các lỗi hay gặp (sai).
// Cả các đề: loại văn bản, chủ đề của hai đoạn không lặp (LOAI_DOAN); từ gốc, cấu trúc viết lại câu lặp với các đề trước không quá một phần ba;
// đáp án là lựa chọn dài nhất hay ngắn nhất ở từ một phần sáu đến một phần ba số câu nhiều lựa chọn; đáp án không lặp chữ của nhãn chủ đề; dò lộ
// đáp án giữa mọi cặp câu của một đề, với lời dặn, với câu cùng chủ đề của các kho Tiếng Anh 9 (đề “Ôn chủ đề” rút chung; DO_LO=1 in ra, đã xem
// ở DA_XEM); đáp án không trùng câu cùng chủ đề; không chuỗi 8 từ nào trùng câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ), trùng giữa hai đề.
// Có sách ở ../OnUp-Book (repo riêng tư): từ được hỏi, cấu trúc viết lại câu có trong Tiếng Anh 6–9; mọi từ của đề có trong Tiếng Anh 4–9 (trừ
// NGOAI_SACH, kèm lí do); chủ đề đúng tên Unit; không chuỗi 8 từ nào trùng chữ OCR của mọi cuốn (DO_SACH=1 in chuỗi 6 từ).
// Tự thử: cài lỗi vào từng câu (đổi đáp án với từng lựa chọn sai, lật câu đúng/sai, đáp án điền sai dạng, thiếu, thừa một cách viết), vào khung, đoạn,
// hình rồi chạy lại hàm kiem: lỗi nào cũng phải bị báo; bộ dò lộ, dò trùng thử với câu cố ý viết sai.
// Chạy: node tests/ta9-vao10.js → in TA9 VAO10 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, EVENTS = ctx.window.ONTAP_SEED_EVENTS;
const so = (b) => +/de(\d+)$/.exec(b.id)[1];
const soTu = (s) => String(s).replace(/\(\d+\) ___/g, "x").split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ---------- khung đề ---------- */
const P = ["Part 1. Phonetics", "Part 2. Vocabulary, grammar and communication", "Part 3. Reading", "Part 4. Writing"];
const UNITS = { 1: "Local Community", 2: "City Life", 3: "Healthy Living for Teens", 4: "Remembering the Past", 5: "Our Experiences", 6: "Vietnamese Lifestyle: Then and Now",
  7: "Natural Wonders of the World", 8: "Tourism", 9: "World Englishes", 10: "Planet Earth", 11: "Electronic Devices", 12: "Career Choices" };
const TEN_UNIT = Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`);
const KHUNG = [ // khoảng câu: phần, chủ đề, dạng câu; doan: câu của khoảng này dùng chung một đoạn
  { tu: 1, den: 4, part: 0, topic: ["Pronunciation"], type: "mc" }, { tu: 5, den: 14, part: 1, topic: TEN_UNIT, type: "mc" },
  { tu: 15, den: 16, part: 1, topic: ["Signs and notices"], type: "mc", hinh: true }, { tu: 17, den: 22, part: 2, topic: ["Cloze"], type: "mc", doan: "dien" },
  { tu: 23, den: 26, part: 2, topic: ["Reading"], type: "tf", doan: "doc" }, { tu: 27, den: 28, part: 2, topic: ["Reading"], type: "mc", doan: "doc" },
  { tu: 29, den: 34, part: 3, topic: ["Word formation"], type: "fill" }, { tu: 35, den: 36, part: 3, topic: ["Dictionary entry"], type: "fill", doan: "tudien" },
  { tu: 37, den: 40, part: 3, topic: ["Sentence transformation"], type: "fill" }
];
const MUC = { 1: 16, 2: 14, 3: 10 }; // khoảng 40% Biết, 35% Hiểu, 25% Vận dụng (mặc định PO chọn)
const LD_DOAN = { dien: ["Read the text. Choose the best option for each numbered blank."], doc: ["Read the notice. Then answer the questions.", "Read the leaflet. Then answer the questions.", "Read the interview. Then answer the questions.", "Read the text. Then answer the questions."],
  tudien: ["Read the dictionary entry. Then complete the sentences."] };
const LD_DANG = "Write the correct form of the word in brackets. ", LD_CUM = "Complete the sentence with one of the phrases (•) in the entry. Write two or three words. Change the form if necessary.\n",
  LD_VIET = "Complete the second sentence with two to seven words. Keep the same meaning.\n";
// lời dặn chuẩn của đề: không so với sách, với câu của kho khác, giữa hai đề (tests/soat-nhap.js đọc danh sách này qua boLoiDan)
const LOI_DAN = ["Write the correct form of the word in brackets.", "Read the text. Then answer the questions.", "Read the notice. Then answer the questions.", "Read the leaflet. Then answer the questions.", "Read the interview. Then answer the questions.",
  "Read the text. Choose the best option for each numbered blank.", "Choose the best option for blank", "Read the dictionary entry. Then complete the sentences.",
  "Complete the sentence with one of the phrases (•) in the entry. Write two or three words. Change the form if necessary.",
  "Complete the second sentence with two to seven words. Keep the same meaning.", "Choose the word with a different stress pattern.",
  "Which word has a different sound for the letters", "Which word has a different sound for the letter", "Which word has a different sound for the ending",
  "This mock exam follows the format of the 2026 Grade 10 entrance exam in Ho Chi Minh City: 40 questions in 90 minutes."];
const boLoiDan = (s) => LOI_DAN.reduce((a, l) => a.split(l).join(" | "), String(s));
const NOTE = ["This mock exam follows the format of the 2026 Grade 10 entrance exam in Ho Chi Minh City: 40 questions in 90 minutes.",
  "four parts (phonetics; vocabulary, grammar and communication; reading; writing)", "no listening", "Other provinces may use a different format."];

/* ---------- câu 1–4: phiên âm, âm tiết ---------- */
// âm của chữ được hỏi trong từng từ, và phiên âm cả từ (Anh – Anh) khi từ là đáp án
const AM = {
  "-ed": { planted: ["ɪd", "ˈplɑːntɪd"], cleaned: ["d"], opened: ["d"], answered: ["d"] }, oo: { flood: ["ʌ", "flʌd"], school: ["uː"], cartoon: ["uː"], bamboo: ["uː"] },
  ch: { chemical: ["k", "ˈkemɪkl"], chocolate: ["tʃ"], chicken: ["tʃ"], teacher: ["tʃ"] }, i: { pilot: ["aɪ", "ˈpaɪlət"], finger: ["ɪ"], kitchen: ["ɪ"], dinner: ["ɪ"] },
  "-s": { laughs: ["s", "lɑːfs"], needs: ["z"], comes: ["z"], arrives: ["z"] }, th: { weather: ["ð", "ˈweðə"], thirsty: ["θ"], healthy: ["θ"], birthday: ["θ"] },
  ow: { borrow: ["əʊ", "ˈbɒrəʊ"], flower: ["aʊ"], crowded: ["aʊ"], tower: ["aʊ"] }, c: { special: ["ʃ", "ˈspeʃl"], recipe: ["s"], exercise: ["s"], medicine: ["s"] },
  ea: { sweater: ["e", "ˈswetə"], increase: ["iː"], reason: ["iː"], season: ["iː"] }, g: { giant: ["dʒ", "ˈdʒaɪənt"], garden: ["ɡ"], again: ["ɡ"], forget: ["ɡ"] },
  "-es": { goes: ["z", "ɡəʊz"], washes: ["ɪz"], catches: ["ɪz"], misses: ["ɪz"] }, x: { example: ["ɡz", "ɪɡˈzɑːmpl"], relax: ["ks"], taxi: ["ks"], expensive: ["ks"] }
};
// âm tiết của từ, ˈ trước âm tiết có trọng âm chính
const AM_TIET = { prevent: "pre-ˈvent", damage: "ˈdam-age", travel: "ˈtra-vel", practise: "ˈprac-tise", tomorrow: "to-ˈmor-row", hospital: "ˈhos-pi-tal", festival: "ˈfes-ti-val", calendar: "ˈcal-en-dar",
  polite: "po-ˈlite", friendly: "ˈfriend-ly", careful: "ˈcare-ful", modern: "ˈmod-ern", recommend: "re-com-ˈmend", remember: "re-ˈmem-ber", discover: "dis-ˈcov-er", encourage: "en-ˈcour-age",
  repair: "re-ˈpair", welcome: "ˈwel-come", enter: "ˈen-ter", listen: "ˈlis-ten", engineer: "en-gi-ˈneer", scientist: "ˈsci-en-tist", architect: "ˈar-chi-tect", visitor: "ˈvis-i-tor",
  event: "e-ˈvent", market: "ˈmar-ket", airport: "ˈair-port", village: "ˈvil-lage", energy: "ˈen-er-gy", adventure: "ad-ˈven-ture", computer: "com-ˈpu-ter", mechanic: "me-ˈchan-ic",
  protect: "pro-ˈtect", reduce: "re-ˈduce", believe: "be-ˈlieve", discuss: "dis-ˈcuss", include: "in-ˈclude", become: "be-ˈcome",
  prefer: "pre-ˈfer", gather: "ˈgath-er", offer: "ˈof-fer", suffer: "ˈsuf-fer", museum: "mu-ˈse-um", cinema: "ˈcin-e-ma", gallery: "ˈgal-ler-y", stadium: "ˈsta-di-um",
  balloon: "bal-ˈloon", poster: "ˈpos-ter", lantern: "ˈlan-tern", candle: "ˈcan-dle", supermarket: "ˈsu-per-mar-ket", experience: "ex-ˈpe-ri-ence", technology: "tech-ˈnol-o-gy", geography: "ge-ˈog-ra-phy" };
const trongAm = (w) => { const t = AM_TIET[w]; assert.ok(t && t.replace(/[-ˈ]/g, "") === w, `thêm “${w}” vào AM_TIET`); return t.split("-").findIndex((x) => x.startsWith("ˈ")) + 1; };

/* ---------- câu 5–14, 17–22: bảng để tính lại đáp án ---------- */
// nghĩa của từ, cụm từ, liên từ, giới từ trong câu hỏi (mọi lựa chọn đều phải có ở bảng; đúng một lựa chọn có nghĩa mà câu cần)
const NGHIA = {
  "looking around": "walk around a place and look at things", "running out": "have none left", "handing down": "give to younger people", "coming back": "return",
  access: "a way to get to a place", support: "help", attention: "careful listening", interest: "wanting to know more",
  estimate: "say about how much", translate: "change into another language", wander: "walk without a plan", explore: "travel to find out",
  virtual: "on a computer, not in the real place", portable: "easy to carry", wireless: "working without wires", durable: "strong and lasting for a long time",
  mechanic: "repairs cars", cashier: "takes money in a shop", gardener: "looks after gardens", hairdresser: "cuts hair",
  opportunity: "a chance to do something", generation: "people of the same age", transportation: "moving people and things", household: "the people in one house",
  anniversary: "the date of a past event", ceremony: "a formal event", preservation: "keeping something safe", tradition: "an old custom",
  "climate change": "the weather on Earth is changing", "noise pollution": "too much loud sound", "the food chain": "each living thing eats another one", "ecological balance": "plants and animals living well together",
  already: "done before now", never: "at no time", ago: "before now, with the past simple", soon: "in a short time from now",
  held: "organise (a party)", played: "do a game", took: "carry away", went: "move to a place",
  until: "up to the time when", while: "at the same time as", because: "for the reason that", unless: "if not", before: "earlier than", after: "later than", although: "in contrast to",
  through: "from one side to the other", between: "in the space separating two things", during: "at a time in a period", along: "following a line",
  dropped: "let something fall", fell: "go down", turned: "move round",
  surface: "the top or outside part", centre: "the middle point", orbit: "the path round the Sun", shape: "the form of something",
  "pick me up": "come and take someone by car", "wake me up": "stop someone sleeping", "look me up": "find information about someone", "give me up": "leave someone",
  decisive: "choosing quickly and surely", dependent: "needing other people's help", repetitive: "doing the same thing again and again", "well-paid": "getting a lot of money for the job",
  "handed down": "give or teach to younger people", "turned down": "say no to, make less loud", "cut down": "make a tree fall, use less", "slowed down": "move less fast",
  battery: "the part that keeps electricity", screen: "the part that shows pictures", keyboard: "the part to type on", camera: "the part that takes photos",
  anything: "any thing, after a negative verb", something: "some thing, in a positive sentence", nothing: "no thing, with a positive verb", none: "not one of them, with a positive verb",
  myself: "the same person as I, after a preposition", me: "another person's object", my: "before a noun", mine: "a thing that belongs to me",
  still: "going on until now", yet: "not until now, in questions and negatives", ever: "at any time", end: "the last part, after which there is nothing", side: "the left or right part", middle: "the part in the centre",
  floor: "the part we walk on", "look it up": "find a fact in a book or online", "give it up": "stop doing it", "put it on": "start wearing it", "hand it down": "give or teach it to younger people",
  hesitate: "wait because you are not sure", agree: "say yes", promise: "say you will certainly do it", learn: "get to know",
  "turn off": "stop a machine working", "turn on": "start a machine", "take off": "stop wearing", "put on": "start wearing",
  minimise: "make as small as possible", memorise: "learn by heart", organise: "plan and arrange", apologise: "say sorry",
  recognise: "know who someone is when you see them", remind: "help someone remember", preserve: "keep as it is", promote: "help something to grow",
  recommend: "say that something is good to try", repair: "make a broken thing work", replace: "put a new thing in the place of an old one", refuse: "say no",
  "concrete jungle": "a place full of tall buildings, with little green", "craft village": "a place where people make things by hand", "public amenity": "a thing or place built for everyone to use", "tourist attraction": "a place that visitors want to see",
  hardly: "almost no, before any", almost: "not completely", nearly: "not completely, but close", mostly: "in most cases", under: "below", over: "above", across: "from one side to the other", behind: "at the back of",
  less: "a smaller amount, before an uncountable noun", fewer: "a smaller number, before a plural noun", little: "a small amount, no comparison", least: "the smallest amount",
  another: "one more, before a singular noun", other: "different ones, before a plural noun", others: "other people or things, no noun after", "each other": "both ways between two people",
  famous: "known by many people (for)", interested: "wanting to know more (in)", similar: "nearly the same (to)", afraid: "feeling fear (of)", worried: "thinking about problems (about)",
  touching: "making you feel sad or full of love", relaxing: "helping you to rest", peaceful: "quiet and calm", colourful: "having many colours",
  founded: "start a school, a company", found: "the past of find", invented: "make a new kind of thing first", discovered: "find a place or a fact first",
  improved: "get better", increased: "become bigger in number", repaired: "make a broken thing work", produced: "make or grow",
  manage: "use well", waste: "use badly", tell: "say to someone", share: "give a part to others", appreciate: "be thankful for", observe: "watch carefully", harm: "hurt",
  delayed: "made late", packed: "put in a bag", booked: "arranged before", landed: "come down to the ground",
  within: "before a length of time has passed", since: "from a point in the past until now", among: "in a group of", able: "can (be … to)", possible: "can happen", ready: "prepared", easy: "not difficult",
  down: "on paper, after write", off: "not on", away: "to another place",
  save: "keep work on a computer", spend: "use money or time", win: "be first", hide: "put where nobody can see",
  knowledgeable: "knowing a lot", curious: "wanting to ask and learn", creative: "having many new ideas", talkative: "talking a lot", surrounded: "having something on every side", covered: "having something on top", connected: "having a road or a line between two things", joined: "put together", followed: "go behind",
  flexible: "easy to change", final: "last, never to be changed", annual: "once a year", express: "show in words", expect: "think that something will happen", attend: "go to an event",
  affect: "change something, a verb", effect: "a change, a noun", accept: "say yes to", attract: "make people come",
  whenever: "every time that", whatever: "any thing that", however: "but, with a comma after it", front: "the part that you face", corner: "the place where two walls meet",
  someone: "a person, no name", sometimes: "not always", somewhere: "a place, no name"
};
const DAP = { // lời đáp trong hội thoại: việc mà lời đó làm
  "Good luck! I'm sure you'll do well.": "chúc may mắn", "Congratulations on your good mark!": "chúc mừng", "You're welcome. See you later.": "đáp lời cảm ơn", "Never mind. It was only a small mistake.": "an ủi",
  "Would you like me to carry one?": "đề nghị giúp", "Could you carry this one for me?": "nhờ giúp", "Where did you buy these bags?": "hỏi nơi mua", "Shall we buy some more bags?": "rủ mua thêm",
  "Yes, I'm afraid you do.": "xác nhận phải làm", "No, thank you. I'm fine.": "từ chối lời mời", "Yes, please. I'd love to.": "nhận lời mời", "Never mind. It's all right.": "đáp lời xin lỗi",
  "Not at all.": "không phiền", "Yes, I do.": "có phiền", "No, thanks.": "từ chối lời mời", "You're welcome.": "đáp lời cảm ơn",
  "That's all right.": "đáp lời xin lỗi", "You're very welcome.": "đáp lời cảm ơn", "Yes, please.": "nhận lời mời", "Well done!": "khen", "Sure, you can.": "cho phép", "I'm afraid not.": "không cho phép", "Yes, you did.": "xác nhận việc đã làm", "No, thank you.": "từ chối lời mời",
  "I hope you'll get it!": "mong được nhận việc", "I hope you'll get well!": "mong khỏi bệnh", "Better luck next time!": "an ủi khi không được", "What a pity!": "tiếc",
  "I promise I'll be back by nine.": "hứa về sớm", "I promised Mai a nice present.": "kể lời hứa tặng quà", "Have a good time there!": "chúc người đi chơi", "I'm sorry I was late.": "xin lỗi vì đã muộn",
  "She's a shop assistant.": "nói nghề", "She's repairing my computer.": "nói việc đang làm", "She's very kind to everyone.": "nói tính cách", "She did it last weekend.": "kể việc đã làm",
  "Go along this road and turn left.": "chỉ đường", "It opens at eight in the morning.": "nói giờ mở cửa", "It's famous for its conical hats.": "nói nơi đó có gì", "I bought a beautiful hat there.": "kể việc đã làm",
  "Certainly. I'll speak more slowly.": "đồng ý nói lại", "Well done! You ran very fast today.": "khen", "No, thanks. I'm not thirsty.": "từ chối lời mời", "That's all right. Don't worry.": "đáp lời xin lỗi",
  "Of course. I'm not busy now.": "nhận lời giúp", "Yes, please. Thank you.": "nhận lời mời", "Never mind. I'll do it later.": "để làm sau", "You're welcome. See you soon.": "đáp lời cảm ơn"
};
const TU_LOAI = { excited: "adj-ed", exciting: "adj-ing", excitedly: "adv", excite: "verb", clearly: "adv", clear: "adj", clearer: "adj-er", clearing: "ving", strange: "adj", strangely: "adv", stranger: "adj-er", "more strangely": "adv-er" };
const MAU = { fancy: "ving", "how about": "ving", "my job was": "to", "looking forward": "to-ving", "has promised": "to", "made everyone": "nguyen", "play it after dark": "to",
  "is learning": "to", "it is busy": "ving", "are planning": "to", "it starts": "ving", "let your thoughts": "nguyen" }; // dạng động từ sau từ, cụm này (câu đủ + to + động từ: mục đích)
const DI_VOI_OF = { consists: true, includes: false, contains: false, has: false }; // động từ + of (gồm)
const SS_HON = { hot: "hotter", soon: "sooner", good: "better", happy: "happier", early: "earlier", funny: "funnier" };
const HAI_TAN_NGU = { taught: true, learnt: false, said: false, explained: false }; // động từ + người + vật, không có to
// dạng động từ của một lựa chọn: { loai, tro: trợ động từ }
const dongTu = (o) => {
  const m = [["qk-tiep-dien", /^(was|were) \w+ing$/], ["ht-tiep-dien", /^(am|is|are) \w+ing$/], ["ht-hoan-thanh", /^(has|have)(?: just)? \w+$/], ["ht-phu-dinh", /^(don't|doesn't) \w+$/],
    ["qk-phu-dinh", /^(didn't) \w+$/], ["tl-phu-dinh", /^(won't) \w+$/], ["tl", /^(will) \w+$/], ["tl-qk", /^(would) \w+$/], ["to-ving", /^(to) \w+ing$/], ["to", /^(to) \w+$/], ["for-ving", /^(for) \w+ing$/], ["ving", /^()\w+ing$/], ["qk", /^()(?:\w+ed|went|caught)$/], ["nguyen", /^()\w+$/]].find(([, r]) => r.test(o));
  return m ? { loai: m[0], tro: m[1].exec(o)[1] } : { loai: "khac", tro: "" };
};
const TRO = { I: ["was", "am", "have", "don't", "didn't"], she: ["was", "is", "has", "doesn't"], you: ["were", "are", "have", "don't", "will", "would"], he: ["was", "is", "has", "doesn't"] }; // trợ động từ hợp chủ ngữ
// mỗi câu một luật; tin: chữ làm dấu hiệu phải có trong câu (câu 17–22: trong đoạn); truoc, tiep: chữ ngay trước, ngay sau chỗ trống
const RIENG = {
  1: {
    5: { k: "thi", can: "qk-tiep-dien", S: "I", tin: "at eight last night" }, 6: { k: "mau", sau: "fancy" }, 7: { k: "whose", nguoi: "Mr Hai", vat: "garden" },
    8: { k: "thi", can: "ht-hoan-thanh", S: "she", tin: "so she can't get into the house" }, 9: { k: "nghia", y: "walk around a place and look at things", tin: "No, thanks. We're just" },
    10: { k: "nghia", y: "a way to get to a place", tin: "it only takes ten minutes to get there" }, 11: { k: "nghia", y: "say about how much", tin: "about six million dong, I think" },
    12: { k: "nghia", y: "on a computer, not in the real place", tin: "on its website" }, 13: { k: "dap", can: "chúc may mắn", tin: "test in ten minutes" }, 14: { k: "dap", can: "đề nghị giúp", tin: "Oh, thank you! You're so kind." },
    17: { k: "nghia", y: "organise (a party)", tin: "___ a surprise party" }, 18: { k: "mau", sau: "my job was" }, 19: { k: "nghia", y: "up to the time when", tin: "They didn't come back" },
    20: { k: "tuloai", can: "adj-ed", truoc: "Grandpa was very " }, 21: { k: "ssnhat", goc: "happy", tin: "day of his life" }, 22: { k: "mau", sau: "looking forward" }
  },
  2: {
    5: { k: "sshon", goc: "soon", tin: "The earlier we leave, ___" }, 6: { k: "mau", sau: "how about" }, 7: { k: "thi", can: "ht-phu-dinh", S: "you", tin: "you'll get a headache", truoc: "If you " },
    8: { k: "nghia", y: "done before now", tin: "Don't worry, Mum. I've ___ fed her." }, 9: { k: "nghia", y: "repairs cars", tin: "My car makes a strange noise" }, 10: { k: "nghia", y: "a chance to do something", tin: "to learn about another culture" },
    11: { k: "nghia", y: "the date of a past event", tin: "They got married fifty years ago today." }, 12: { k: "nghia", y: "the weather on Earth is changing", tin: "Summers are getting hotter, and the sea is slowly rising." },
    13: { k: "dap", can: "xác nhận phải làm", tin: "It's the rule" }, 14: { k: "dap", can: "không phiền", tin: "I'll do it every morning." },
    17: { k: "how", tin: "got back to its family" }, 18: { k: "nghia", y: "from one side to the other", tin: "flew out (18) ___ an open window" }, 19: { k: "tuloai", can: "adv", truoc: "said very " },
    20: { k: "nghia", y: "let something fall", tin: "___ his cup of tea" }, 21: { k: "haitanngu", tin: "___ Coco our address" }, 22: { k: "nghia", y: "earlier than", tin: "the windows are closed (22) ___ Coco flies" }
  },
  3: {
    5: { k: "thi", can: "qk-phu-dinh", S: "I", tin: "but I'm too busy tonight", truoc: "I wish I " }, 6: { k: "nghia", y: "the top or outside part", tin: "The other 30% is land." }, 7: { k: "nghia", y: "come and take someone by car", tin: "How will you get home", tiep: " in his car" },
    8: { k: "nghia", y: "choosing quickly and surely", tin: "She looked at both plans for one minute and chose the second one." }, 9: { k: "of" }, 10: { k: "nghia", y: "give or teach to younger people", tin: "and she taught it to me", tiep: " from my grandmother to my mum" },
    11: { k: "nghia", y: "the part that keeps electricity", tin: "Can I use your charger", tiep: " is almost empty" }, 12: { k: "mau", sau: "has promised" }, 13: { k: "dap", can: "đáp lời xin lỗi", tin: "I don't need it until Thursday" }, 14: { k: "dap", can: "cho phép", tin: "But don't swim too far out" },
    17: { k: "nghia", y: "any thing, after a negative verb", truoc: "and couldn't eat " }, 18: { k: "mau", sau: "made everyone" }, 19: { k: "nghia", y: "the same person as I, after a preposition", truoc: "I was angry with " },
    20: { k: "hon", goc: "funny", truoc: "much ", tiep: " than the one we had practised" }, 21: { k: "nghia", y: "going on until now", tin: "It is almost midnight now, but my heart is", tiep: " beating fast" },
    22: { k: "nghia", y: "the last part, after which there is nothing", tin: "Sometimes it is the start of something better!", tiep: " of the world" }
  },
  4: {
    5: { k: "thi", can: "qk", S: "he", tin: "two years ago" }, 6: { k: "nghia", y: "find a fact in a book or online", tin: "How do people say “hello” in French?", tiep: " online" }, 7: { k: "nghia", y: "wait because you are not sure", tin: "If you have any questions", tiep: " to ask me" },
    8: { k: "nghia", y: "stop a machine working", tin: "Nobody is watching it.", tiep: " the TV" }, 9: { k: "nghia", y: "make as small as possible", tin: "sleep well and take short breaks", tiep: " stress before an exam" },
    10: { k: "nghia", y: "know who someone is when you see them", tin: "Is this really you in the photo", tiep: " you with such short hair" }, 11: { k: "nghia", y: "say that something is good to try", tin: "Try the noodle shop on the corner.", tiep: " a good place to eat" },
    12: { k: "nghia", y: "a place full of tall buildings, with little green", tin: "so many tall buildings and so few trees" }, 13: { k: "dap", can: "mong được nhận việc", tin: "I had an interview for a summer job" }, 14: { k: "dap", can: "hứa về sớm", tin: "I don't want you to come home late" },
    17: { k: "nghia", y: "almost no, before any", tin: "Visitors often think that it is empty", tiep: " any houses" }, 18: { k: "nghia", y: "below", tin: "The answer is below your feet!", tiep: " the ground" },
    19: { k: "nghia", y: "a smaller amount, before an uncountable noun", truoc: "much ", tiep: " electricity than" }, 20: { k: "nghia", y: "one more, before a singular noun", truoc: "a family needs ", tiep: " bedroom" },
    21: { k: "nghia", y: "known by many people (for)", tiep: " for opals" }, 22: { k: "mau", sau: "play it after dark" }
  },
  5: {
    5: { k: "nghia", y: "making you feel sad or full of love", tin: "Everyone in the cinema was crying at the end." }, 6: { k: "mau", sau: "is learning" }, 7: { k: "mottrong", dt: "island" },
    8: { k: "nghia", y: "start a school, a company", tin: "Our school is very old.", tiep: " it in 1925" }, 9: { k: "nghia", y: "get better", tin: "I speak it every day at the English club." },
    10: { k: "nghia", y: "use well", tin: "I always do my homework after midnight.", tiep: " my time better" }, 11: { k: "nghia", y: "be thankful for", tin: "Thank you for picking up all this rubbish.", tiep: " your help" },
    12: { k: "nghia", y: "made late", tin: "There was a big storm", tiep: " for three hours" }, 13: { k: "dap", can: "nói nghề", tin: "What does your mother do?" }, 14: { k: "dap", can: "chỉ đường", tin: "I can't find the craft village." },
    17: { k: "nghia", y: "before a length of time has passed", truoc: "most dreams disappear ", tiep: " a few minutes of waking up" }, 18: { k: "mau", sau: "it is busy" }, 19: { k: "tuloai", can: "adj", truoc: "often look so " },
    20: { k: "nghia", y: "can (be … to)", truoc: "never been ", tiep: " to see" }, 21: { k: "nghia", y: "on paper, after write", truoc: "write everything " }, 22: { k: "thi", can: "tl", S: "you", tin: "If you wait until breakfast" }
  },
  6: {
    5: { k: "nghia", y: "at a time in a period", tiep: " my bus journey" }, 6: { k: "nghia", y: "keep work on a computer", tin: "I lost everything last time!", tiep: " your work" }, 7: { k: "nghia", y: "knowing a lot", tin: "She can answer almost any question about the past." },
    8: { k: "mau", sau: "are planning" }, 9: { k: "nghia", y: "having something on every side", tiep: " by high mountains" }, 10: { k: "nghia", y: "easy to change", tin: "We could change them at any time." },
    11: { k: "nghia", y: "show in words", tiep: " my feelings in it" }, 12: { k: "nghia", y: "change something, a verb", truoc: "can ", tiep: " the weather of the whole area" }, 13: { k: "dap", can: "đồng ý nói lại", tin: "Sorry, could you say that again, please?" },
    14: { k: "dap", can: "nhận lời giúp", tin: "Could you do me a favour" },
    17: { k: "nghia", y: "every time that", tiep: " we have a free minute" }, 18: { k: "nghia", y: "feeling fear (of)", tiep: " of doing nothing" }, 19: { k: "mau", sau: "it starts" }, 20: { k: "nghia", y: "the part that you face", truoc: "in ", tiep: " of a screen" },
    21: { k: "nghia", y: "a person, no name", tiep: " else's adventures" }, 22: { k: "mau", sau: "let your thoughts" }
  }
};

/* ---------- câu 15–16: chữ trong hình; câu 23–28: căn cứ trong bài đọc ---------- */
const chuHinh = (svg) => [...String(svg).matchAll(/<text[^>]*?(?:font-size="([\d.]+)")?[^>]*>([^<]*)<\/text>/g)].map((m) => ({ co: +(/font-size="([\d.]+)"/.exec(m[0]) || [0, 15])[1], chu: m[2] }));
const BIEN = { // chữ trong hình làm căn cứ; dung: chữ của đáp án; sai: chữ của lần lượt ba lựa chọn sai mà biển không nói tới
  1: { 15: { co: ["NO DIVING", "1 metre deep"], dung: /mustn't jump into the water head first/, sai: [/clean/, /children|adult/i, /very good swimmers/] },
    16: { co: ["FOUND!", "glasses", "school office"], dung: /glasses are yours, go to the school office/, sai: [/selling/, /buy/, /can't find your glasses/] } },
  2: { 15: { co: ["WET PAINT"], dung: /sit here, your clothes may get dirty/, sai: [/buy/, /paint a picture/, /rain/] },
    16: { co: ["STUDENT TUESDAY", "2 tickets", "for the price of 1"], dung: /Two students can see a film but pay for only one ticket/, sai: [/two different films/, /free student card/, /one day earlier/] } },
  3: { 15: { co: ["OUT OF ORDER", "use the stairs"], dung: /lift isn't working/, sai: [/closed/, /pay/, /children/] },
    16: { co: ["You can keep a book", "for 10 days", "Late? Pay"], dung: /must pay if you keep a book for two weeks/, sai: [/ten books/, /to borrow a book/, /can't borrow/], tinh: () => 2 * 7 > 10 } },
  4: { 15: { co: ["QUIET, PLEASE!", "Put your phone", "on silent."], dung: /phones don't ring/, sai: [/front desk/, /Speak clearly/, /Take photos/] },
    16: { co: ["We'll be", "BACK IN", "15 MINUTES"], dung: /shop assistant will return soon/, sai: [/close/, /back door/, /moved/] } },
  5: { 15: { co: ["GLASS!", "HANDLE", "WITH CARE"], dung: /things inside can break easily/, sai: [/cold/, /empty/, /heavy/] },
    16: { co: ["Take 10 ml", "three times a day,", "after meals.", "Not for children", "under 6."], dung: /eat something before you take this medicine/, sai: [/whole bottle in one day/, /Children of five should take less/, /only at bedtime/], tinh: () => 5 < 6 } },
  6: { 15: { co: ["STAFF", "ONLY"], dung: /Only people who work here/, sai: [/Only one person/, /knock/, /door closed/] },
    16: { co: ["This week only:", "THURSDAY,", "not Friday!", "Same time, same room."], dung: /This week's meeting is a day earlier than usual/, sai: [/two meetings/, /different room/, /never meets/],
      tinh: () => new Date("2027-01-07T00:00:00Z").getUTCDay() === 4 && new Date("2027-01-08T00:00:00Z").getUTCDay() === 5 } }
};
// câu đúng/sai: co (câu đúng) hay nguoc (câu sai) là chữ trong bài đọc làm căn cứ, hoi là chữ của câu cần xét; tinh: phép tính kèm theo
const NGAY = (s) => { const m = /^(\w+) (\d+) (\w+)$/.exec(s), d = new Date(`${m[2]} ${m[3]} 2027 UTC`); return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).replace(",", "") === s; };
const DOC = {
  1: {
    23: { hoi: /rains on 11 April.*a week later/, co: "If it rains that day, we will paint on Sunday 18 April.", tinh: () => 18 - 11 === 7 },
    24: { hoi: /buy their own paint and brushes/, nguoc: "The club will give you paint and brushes." },
    25: { hoi: /nine-year-old child cannot/, nguoc: "Younger children can paint too, but an adult must stay with them.", tinh: () => 9 < 10 },
    26: { hoi: /show how the street has changed/, co: "“Our street: then and now”" },
    27: { hoi: /Why did the Youth Club write/, co: ["invites everyone to help paint it"], dung: /help decorate a wall/, vang: [/opposite the market/, /find an artist/, /new noodle shop/], khong: [/park (your|their) motorbikes opposite/, /looking for an artist/, /noodle shop (has|will) open/] },
    28: { hoi: /leaves his motorbike next to the wall at night\. What does the notice ask him to do/, co: ["do not park any motorbikes near the wall after 6 p.m. on Saturday 10 April"], dung: /somewhere else on Saturday evening/, vang: [/all Saturday night/, /at 7 a\.m\. on Sunday/, /only if it rains/], khong: [/can park/i, /move (it|them|your)/i, /park [^.]* if it rains/i] },
    ngay: ["Sunday 11 April", "Sunday 18 April", "Thursday 8 April", "Saturday 10 April"]
  },
  2: {
    23: { hoi: /many different countries/, nguoc: "It lives only in the forests along the border between Viet Nam and Laos." },
    24: { hoi: /Part of the saola's face is white/, co: "white marks on its face" },
    25: { hoi: /half a metre long/, co: "The two horns on its head can grow up to fifty centimetres long.", tinh: () => 50 === 100 / 2 },
    26: { hoi: /In 1992, scientists saw saola horns in people's homes/, co: "Nobody outside the area knew about it until 1992. That year, some scientists went to Vu Quang and saw long, straight horns in hunters' houses." },
    27: { hoi: /best title/, co: ["one of the rarest animals", "It lives only in the forests"], dung: /rare animal of our forests/, vang: [/trip/, /popular animal in our zoos/, /hunters go to Vu Quang/], khong: [/\btrip\b/, /saolas in (many|our) zoos/, /hunters went to Vu Quang/] },
    28: { hoi: /photo in 2013 wonderful news/, co: ["nobody was sure that it still lived in Viet Nam", "in 2013, a hidden camera took a photo of a saola there"], dung: /still saolas in the wild/, vang: [/other countries/, /hunters to find/, /first photo from a hidden camera/], khong: [/other countries/, /helped hunters/, /first photo/] },
    ngay: []
  },
  3: {
    23: { hoi: /adult in each team can tell the students what the clues mean/, nguoc: "one adult who walks with them but doesn't help with the clues" },
    24: { hoi: /Half of the clues are in English/, co: "each team gets a map and ten clues. Five of the clues are in English.", tinh: () => 2 * 5 === 10 },
    25: { hoi: /Three friends and one parent/, nguoc: "Four or five students aged 12 to 16, and one adult", tinh: () => 3 < 4 },
    26: { hoi: /has taken only six photos must also be back at the gate by 11\.30/, co: "Come back to the gate by 11.30 a.m., even if you haven't found every place.", tinh: () => 6 < 10 },
    27: { hoi: /What will happen to the money/, co: ["We will use the money to buy books for small schools in the mountains."], dung: /help schools that need books/, vang: [/pay for the winners' weekend/, /new maps/, /craft shops and noodle stalls/], khong: [/money (will|to) pay/, /money to (buy|make|print) [^.]*maps/, /money [^.]*(shops|stalls)/] },
    28: { hoi: /Which team can win/, co: ["Four or five students", "one adult who walks with them", "The first team to bring back ten correct photos wins!"], dung: /Five students who walk to all ten places with a teacher/, vang: [/Six students/, /take a bus/, /without an adult/],
      trai: ["Four or five students", "Teams that use a bus, a taxi or a bike can't win.", "and one adult who walks with them"], khong: [] },
    ngay: ["Friday 12 March", "Sunday 21 March", "Wednesday 17 March"]
  },
  4: {
    23: { hoi: /heard the writer say hello/, nguoc: "When I said hello, she smiled and pointed to her ears. She couldn't hear me." },
    24: { hoi: /from a teacher at school/, nguoc: "Every evening, I watched a video lesson and practised for an hour." },
    25: { hoi: /always finished their stories/, nguoc: "It was slow, and we often gave up in the middle of a good story." },
    26: { hoi: /without making any noise/, co: "The room was completely silent" },
    27: { hoi: /laugh until they cried/, co: ["I wanted to say that I was hungry, but I used the wrong sign and told Vy that I was a duck! We laughed until we cried."], dung: /writer made a funny mistake/, vang: [/funny story/, /saw a duck/, /terrible dinner/], khong: [/funny story/, /saw a duck/, /dinner/] },
    28: { hoi: /opened a door to a new world for me/, co: ["So I decided to learn sign language", "one day I want to teach sign language"], dung: /discover something new/, vang: [/visit her new flat/, /travel abroad/, /foreign language/], khong: [/invited/, /travel|abroad/, /foreign language/] },
    ngay: []
  },
  5: {
    23: { hoi: /uses her ears to find out if a tree is ill/, co: "If it sounds like an empty box, the tree is ill inside." },
    24: { hoi: /because of insects/, nguoc: "Mrs Kim: Because of people, most of the time." },
    25: { hoi: /was afraid of heights in the past/, co: "Reporter: Are you afraid of heights?\nMrs Kim: Not any more." },
    26: { hoi: /when the streets are busiest/, nguoc: "We start at five, before the streets are full of motorbikes." },
    27: { hoi: /What happened to Mrs Kim last month/, co: ["Last month, hundreds of them got inside my jacket"], dung: /Insects got into her clothes/, vang: [/fell from/, /hit her head/, /hurt her hand/], khong: [/\bf[ae]ll\b/, /\bhit\b/, /\bhurt (my|her)\b/] },
    28: { hoi: /help an old city tree most/, co: ["They put concrete over the roots, so the trees can't get enough water."], dung: /Taking away the concrete/, vang: [/Watering its leaves/, /Hanging signs on it with smaller nails/, /Knocking on it/],
      trai: ["They put concrete over the roots, so the trees can't get enough water.", "They also put nails in trees to hang up signs.", "I knock on the tree with a piece of wood."], khong: [] },
    ngay: []
  },
  6: {
    23: { hoi: /over forty when he first tried to make instant noodles/, co: "He was forty-seven, but he didn't give up.", tinh: () => 1957 - 1910 === 47 && 47 > 40 }, // Ando sinh năm 1910
    24: { hoi: /wife's cooking helped Ando to solve his biggest problem/, co: "he watched his wife cook vegetables in hot oil and saw the water come out of them. He tried it with his noodles, and it worked!" },
    25: { hoi: /cheaper than fresh noodles/, nguoc: "They cost about six times as much as fresh ones" },
    26: { hoi: /noodles in a cup came to Ando in Japan/, nguoc: "On a trip to America in 1966, Ando saw people break his noodles into pieces, put them in a paper cup, add hot water and eat them with a fork. This gave him an idea" },
    27: { hoi: /Why did Ando decide to make instant noodles/, co: ["he wanted to make noodles that anyone could cook at home in a few minutes"], dung: /help people make a hot meal quickly/, vang: [/sell his wife's vegetables/, /trip to America/, /taste of fresh noodles/], khong: [/\bsell (his wife's |the )?vegetables/, /food for (his|the|a) (long )?trip/, /didn't like|\btaste\b/] },
    28: { hoi: /learn from Ando's story/, co: ["lost his business and almost all his money. He was forty-seven, but he didn't give up.", "five years later he was selling noodles in a cup"], dung: /never too late to start again/, vang: [/easy to succeed when you are young/, /need a lot of money/, /never take much time/],
      trai: ["He was forty-seven, but he didn't give up.", "lost his business and almost all his money", "every day for a year"], khong: [] },
    ngay: []
  }
};

/* ---------- câu 29–34: họ từ; câu 35–36: mục từ điển ---------- */
const HO_TU = { danger: { adj: "dangerous" }, invite: { noun: "invitation" }, care: { adj: "careful", adv: "carefully" }, music: { nguoi: "musician" }, possible: { trai: "impossible" }, choose: { noun: "choice" },
  environment: { adj: "environmental" }, collect: { noun: "collection" }, perform: { noun: "performance" }, heavy: { adv: "heavily" }, health: { adj: "healthy", trai: "unhealthy" }, solve: { noun: "solution" },
  peace: { adj: "peaceful" }, explain: { noun: "explanation" }, polite: { adv: "politely", trai: "impolite" }, compete: { noun: "competition", nguoi: "competitor" }, usual: { adv: "usually", trai: "unusual" }, strong: { adv: "strongly", noun: "strength" },
  tradition: { adj: "traditional" }, invent: { noun: "invention", nguoi: "inventor" }, luck: { adj: "lucky", adv: "luckily" }, art: { nguoi: "artist" }, depend: { adj: "dependent", trai: "independent" }, friend: { adj: "friendly", noun: "friendship" },
  protect: { noun: "protection" }, act: { adj: "active" }, quiet: { adv: "quietly" }, village: { nguoi: "villager" }, please: { adj: "pleasant", trai: "unpleasant" }, speak: { noun: "speech" },
  success: { adj: "successful" }, decide: { noun: "decision" }, beauty: { adj: "beautiful", adv: "beautifully" }, agree: { trai: "disagree" }, employ: { nguoi: "employee" }, lose: { noun: "loss" } };
const TU_GOC = { // từ gốc, loại từ chỗ trống cần, chữ ngay trước, ngay sau chỗ trống làm căn cứ; nhieu: danh từ số nhiều; tin: dấu hiệu nghĩa trái; them: từ khác cũng đúng
  1: { 29: { goc: "invite", can: "noun", truoc: "got an ", sau: "to Ms Hoa's wedding" }, 30: { goc: "care", can: "adv", truoc: "checks his answers ", sau: ", so he rarely makes mistakes" }, 31: { goc: "danger", can: "adj", truoc: "It is ", sau: "to ride" },
    32: { goc: "music", can: "nguoi", nhieu: true, truoc: "Two famous ", sau: "from Hue will play" }, 33: { goc: "choose", can: "noun", nhieu: true, truoc: "There are many delicious ", sau: "on the new menu" }, 34: { goc: "possible", can: "trai", truoc: "It is ", sau: "to read", tin: "nine hundred pages" } },
  2: { 29: { goc: "perform", can: "noun", truoc: "dance ", sau: "was the best part" }, 30: { goc: "environment", can: "adj", truoc: "one of the biggest ", sau: "problems" }, 31: { goc: "heavy", can: "adv", truoc: "It was raining so ", sau: "that" },
    32: { goc: "collect", can: "noun", truoc: "has a ", sau: "of stamps" }, 33: { goc: "health", can: "trai", truoc: "but it is ", sau: "to eat it", tin: "tastes good, but" }, 34: { goc: "solve", can: "noun", nhieu: true, truoc: "is still looking for new ", sau: "to its traffic problems" } },
  3: { 29: { goc: "polite", can: "adv", truoc: "answered every question ", sau: ", so the customers liked her" }, 30: { goc: "explain", can: "noun", truoc: "gave us a clear ", sau: "of the new rule" }, 31: { goc: "compete", can: "nguoi", nhieu: true, truoc: "ten of the fifty ", sau: "finished the race" },
    32: { goc: "peace", can: "adj", truoc: "live in a quiet, ", sau: "village" }, 33: { goc: "strong", can: "noun", truoc: "a lot of ", sau: "to carry" }, 34: { goc: "usual", can: "trai", truoc: "It is ", sau: "for Phuc to be late", tin: "He always comes to school before everyone else." } },
  4: { 29: { goc: "tradition", can: "adj", truoc: "sells ", sau: "hats" }, 30: { goc: "art", can: "nguoi", nhieu: true, truoc: "Three young ", sau: "from Hue are showing" }, 31: { goc: "friend", can: "noun", truoc: "Their ", sau: "began in Grade 1 and has lasted" },
    32: { goc: "depend", can: "trai", truoc: "is very ", sau: ". She", tin: "She lives alone and pays for everything herself." }, 33: { goc: "invent", can: "noun", truoc: "is the most useful ", sau: "of all time" }, 34: { goc: "luck", can: "adv", truoc: "We missed the last bus, but ", sau: ", a friend gave us a ride home" } },
  5: { 29: { goc: "act", can: "adj", truoc: "he is still very ", sau: ". He swims every morning" }, 30: { goc: "protect", can: "noun", truoc: "give my hands good ", sau: "from the cold" }, 31: { goc: "please", can: "trai", truoc: "The smell from the river was so ", sau: "that", tin: "we closed all the windows", them: ["displeasing", "unpleasing"] },
    32: { goc: "quiet", can: "adv", truoc: "please close the door ", sau: "." }, 33: { goc: "village", can: "nguoi", nhieu: true, truoc: "Two kind ", sau: "showed us the way" }, 34: { goc: "speak", can: "noun", truoc: "had to give a ", sau: "in front of the whole school" } },
  6: { 29: { goc: "success", can: "adj", truoc: "Our school concert was very ", sau: ". All the tickets were sold" }, 30: { goc: "decide", can: "noun", nhieu: true, truoc: "make many important ", sau: "before we moved" }, 31: { goc: "beauty", can: "adv", truoc: "plays the piano so ", sau: "that everyone stops to listen" },
    32: { goc: "agree", can: "trai", truoc: "Jack and his brother often ", sau: "about music", tin: "One loves rock, and the other hates it." }, 33: { goc: "employ", can: "nguoi", nhieu: true, truoc: "more than two hundred ", sau: ", and most of them are women" }, 34: { goc: "lose", can: "noun", truoc: "The ", sau: "of forests is a serious problem" } }
};
const TU_DIEN = { // mục từ, cụm của từng câu, cách đổi dạng (nguyen: giữ nguyên; s: ngôi thứ ba số ít; ing: sau be; qk: quá khứ), nhieu: câu nói chung nên a + danh từ đổi thành số nhiều cũng đúng, so: từ thay cho your, them: cách viết khác cũng đúng, chữ ngay trước và ngay sau chỗ trống
  1: { muc: "advice", 35: { cum: "piece of advice", doi: "nguyen", truoc: "Here is a ", sau: "for new cyclists" }, 36: { cum: "ask for advice", doi: "s", truoc: "she usually ", sau: "from her best friend" } },
  2: { muc: "attention", 35: { cum: "pay attention", doi: "ing", them: ["paying close attention", "paying full attention", "paying careful attention", "paying enough attention"], truoc: "because he was ", sau: "to the road." }, 36: { cum: "centre of attention", doi: "nguyen", truoc: "Linh was the ", sau: "." } },
  3: { muc: "turn", 35: { cum: "take turns", doi: "nguyen", them: ["take turns in"], truoc: "My brother and I always ", sau: "washing the dishes." }, 36: { cum: "wait your turn", doi: "qk", so: "her", truoc: "but Mrs Lan stood quietly in the queue and ", sau: "." } },
  4: { muc: "touch", 35: { cum: "keep in touch", doi: "nguyen", truoc: "but we ", sau: "with her by video call every weekend." }, 36: { cum: "lose touch", doi: "qk", truoc: "and we soon ", sau: "." } },
  5: { muc: "mistake", 35: { cum: "by mistake", doi: "nguyen", truoc: "sent the message to our teacher ", sau: "." }, 36: { cum: "make a mistake", doi: "ing", nhieu: true, truoc: "People who are afraid of ", sau: "never speak English well" } },
  6: { muc: "mind", 35: { cum: "peace of mind", doi: "nguyen", truoc: "It gives the whole family ", sau: "." }, 36: { cum: "slip your mind", doi: "qk", so: ["his", "Dad's"], truoc: "Mum asked Dad to buy some eggs, but it ", sau: "." } }
};
const QK = { wait: "waited", lose: "lost", slip: "slipped" }; // quá khứ của động từ trong cụm
const doiDang = (cum, doi, so) => { const [v, ...r] = cum.split(" "); return [doi === "s" ? v + "s" : doi === "ing" ? v.replace(/e$/, "") + "ing" : doi === "qk" ? QK[v] : v, ...r.map((w) => (w === "your" && so ? so : w))].join(" "); };
const soNhieu = (cum) => ["$1s", "a $1", "any $1s", "any $1"].map((m) => cum.replace(/\ba (\w+)$/, m)); // make a mistake → make mistakes, make any mistakes, make any mistake
const kieuMi = (s) => s.replace(/\bcentre\b/g, "center"); // cách viết của tiếng Anh – Mỹ cũng đúng

/* ---------- câu 37–40: mỗi cấu trúc một hàm dựng { goc: câu gốc, hai: câu thứ hai, ans: mọi cách viết đúng } từ các phần của câu ---------- */
const mao = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
const SAU_WISH = ["were", "was", "could be"]; // sau wish, nói về hiện tại: were (mọi ngôi), was (I, he, she, it), could + động từ
const SO = { two: "2" }, DONG_NGHIA = { difficult: ["hard", "tough"], hard: ["difficult", "tough", "challenging"], bicycle: ["bike"], bought: ["got"], film: ["movie"] }, TRAI_NGHIA = { young: "old" };
const hoa = (s) => s.replace(/^\w/, (c) => c.toUpperCase());
const CAU_TRUC = {
  "không bằng": (x) => ({ goc: `${x.A} was ${SS_HON[x.adj]} than ${x.b}.`, hai: `${x.B} isn't ___ ${x.a}.`, ans: ["as", "so"].map((t) => `${t} ${x.adj} as`).concat(`as ${x.adj} ${mao(x.vat)} as`) }),
  "wish": (x) => ({ goc: `I'm not ${x.adj} enough to ${x.vp}. What a pity!`, hai: `I wish I ___ enough to ${x.vp}.`, ans: SAU_WISH.map((b) => `${b} ${x.adj}`) }),
  "such … that": (x) => ({ goc: `The ${x.dt} was very ${x.adj}, so ${x.kq}.`, hai: `It was ___ ${x.dt} that ${x.kq}.`, ans: [x.adj].concat(DONG_NGHIA[x.adj] || []).flatMap((a) => [`such ${mao(a)}`, `so ${a} a`]) }),
  "the … the": (x) => ({ goc: `If ${x.S} gets ${SS_HON[x.adj]}, ${x.S2} ${x.v} more ${x.dt}.`, hai: `The ${SS_HON[x.adj]} ${x.S} gets, ___ ${x.S2} ${x.v}.`, ans: [`the more ${x.dt}`] }),
  "it takes": (x) => ({ goc: `I spend ${x.t} ${x.ving} ${x.o}.`, hai: `It takes me ___ ${x.v} ${x.o}.`, ans: [x.t, x.t.replace(/^\w+/, (w) => SO[w])].map((t) => `${t} to`) }),
  "tường thuật": (x) => ({ goc: `“I will ${x.v} you ${x.o} tomorrow,” ${x.ten} said to me.`, hai: `${x.ten} told me that ___ me ${x.o} the next day.`, ans: ["would", "'d", "was going to"].map((w) => `${x.dai}${w === "'d" ? "" : " "}${w} ${x.v}`) }),
  "mệnh đề quan hệ": (x) => ({ goc: `The ${x.ng} ${x.vp}. ${x.dai} is ${x.la}.`, hai: `The ${x.ng} ___ is ${x.la}.`, ans: ["who", "that"].map((q) => `${q} ${x.vp}`) }),
  "advise that": (x) => ({ goc: `“You should ${x.v} ${x.o}, ${x.ten},” said ${x.ai}.`, hai: `${x.ai.replace(/^t/, "T")} advised that ___ ${x.o}.`, ans: [`${x.ten} should ${x.v}`, `${x.dai} should ${x.v}`, `${x.ten} ${x.v}`, `${x.dai} ${x.v}`] }),
  "so sánh trạng từ": (x) => ({ goc: `${x.A} is a more ${x.adj} ${x.ng} than ${x.b}.`, hai: `${x.A} ${x.v} ___ ${x.b}.`, ans: [`more ${x.adj}ly than`, `with more ${x.dt} than`, `with greater ${x.dt} than`, `in a more ${x.adj} way than`, `in a more ${x.adj} manner than`] }),
  "hiện tại hoàn thành": (x) => ({ goc: `The last time ${x.S} ${x.v} ${x.o} was in ${x.t}.`, hai: `${x.S.replace(/^w/, "W")} ___ ${x.o} since ${x.t}.`, ans: ["", " any", " a game of", " any games of"].map((a) => x.v + a).concat("had a game of").flatMap((v) => ["haven't", "have not"].map((h) => `${h} ${v}`)) }), // x.o là tên trò chơi
  "tường thuật câu hỏi": (x) => ({ goc: `“Do you have to ${x.v} tonight?” ${x.ai} asked ${x.ten}.`, hai: `${x.ai} asked ${x.ten} ___ ${x.v} that night.`, ans: ["had to", "needed to"].flatMap((h) => ["if", "whether", "whether or not"].map((w) => `${w} ${x.dai} ${h}`)) }),
  "so … that": (x) => ({ goc: `The ${x.dt} was too ${x.adj} for me to ${x.v}.`, hai: `The ${x.dt} was so ___ ${x.v} it.`, ans: [`${x.adj} that I`, `${x.adj} I`].flatMap((d) => ["couldn't", "could not", "wasn't able to", "was not able to", "was unable to"].map((k) => `${d} ${k}`)) }),
  "the first time": (x) => ({ goc: `I have never ${x.v} ${x.o} before.`, hai: `This is the ___ ${x.v} ${x.o}.`, ans: ["", "that "].flatMap((t) => ["", " ever"].flatMap((e) => ["I have", "I've"].map((h) => `first time ${t}${h}${e}`))) }),
  "mind + V-ing": (x) => ({ goc: `“Could you ${x.v} ${x.o}, please?” ${x.ai} said to me.`, hai: `“Would you mind ___, please?” ${x.ai} said to me.`, ans: [`${x.ving} ${x.o}`] }),
  "used to": (x) => ({ goc: `${x.A} lived in ${x.noi} when ${x.dai} was ${x.adj}, but ${x.dai} doesn't live there now.`, hai: `${x.A} used ___ when ${x.dai} was ${x.adj}.`, ans: [`to live in ${x.noi}`] }),
  "whose": (x) => ({ goc: `That is the ${x.ng}. ${x.S} ${x.v} ${x.so} ${x.vat} ${x.t}.`, hai: `That is the ${x.ng} whose ___ ${x.t}.`, ans: [`${x.vat} ${x.S} ${x.v}`, `${x.vat} was ${x.v} by me`] }),
  "enough to": (x) => ({ goc: `${x.S} is too ${x.adj} to ${x.v} ${x.o}.`, hai: `${x.S} isn't ___ ${x.o}.`, ans: ["", "yet "].map((y) => `${y}${TRAI_NGHIA[x.adj]} enough to ${x.v}`).concat(`${TRAI_NGHIA[x.adj]} enough yet to ${x.v}`) }),
  "belong to": (x) => ({ goc: `Whose ${x.vat} is that?`, hai: "Who does that ___?", ans: [x.vat].concat(DONG_NGHIA[x.vat] || [], "one").map((v) => `${v} belong to`).concat("belong to") }),
  "tường thuật câu hỏi Wh": (x) => ({ goc: `“Where did you ${x.v} this ${x.vat}?” ${x.ai} asked me.`, hai: `${x.ai} asked me ___ that ${x.vat}.`, ans: [x.qk].concat(DONG_NGHIA[x.qk] || []).flatMap((v) => ["I had ", "I'd ", "I "].map((s) => `where ${s}${v}`)) }),
  "find it": (x) => ({ goc: `${hoa(x.ving)} ${x.o} is ${x.adj} for ${x.ai}.`, hai: `${hoa(x.ai)} finds ___ ${x.o}.`, // hai tính từ đầu nhận cả very, really, so, quite
    ans: [x.adj].concat(DONG_NGHIA[x.adj] || []).flatMap((a, k) => ["", "very ", "really ", "so ", "quite "].slice(0, k < 2 ? 5 : 1).map((m) => `it ${m}${a} to ${x.v}`)
      .concat(`it ${a} ${x.ving}`, ["it is", "it's", "that it is", "that it's"].flatMap((i) => ["", "very ", "really ", "so "].slice(0, k < 2 ? 4 : 1).map((m) => `${i} ${m}${a} to ${x.v}`))))
      .concat(["it not", "it isn't", "it is not", "it's not", "that it isn't", "that it is not", "that it's not"].map((i) => `${i} easy to ${x.v}`), `difficulty in ${x.ving}`, `difficulty ${x.ving}`) }),
  "mệnh đề có giới từ": (x) => { const md = (v) => x.gt.flatMap((g) => ["", "that ", "which "].map((q) => `${q}we ${v} ${g}`).concat(`${g} which we ${v}`)).concat(`where we ${v}`);
    return { goc: `We ${x.v} ${x.gt[0]} a ${x.adj} ${x.dt}. It was ${x.vt}.`, hai: `The ${x.adj} ${x.dt} ___ ${x.vt}.`,
      ans: ["was", "is"].flatMap((be) => md(x.v).map((m) => `${m} ${be}`)).concat(md(x.tiepDien).map((m) => `${m} was`), ["was", "is"].flatMap((be) => ["located", "situated", "right"].flatMap((w) => md(x.v).map((m) => `${m} ${be} ${w}`)))) }; },
  "because of": (x) => ({ goc: `${x.S} because of the ${x.dt} in ${x.o}.`, hai: `${x.S} because ${x.o} ___.`,
    ans: ["", "too ", "so ", "very ", "really ", "extremely ", "quite ", "terribly ", "incredibly ", "unbearably ", "awfully ", "pretty ", "super ", "much too ", "far too ", "way too "].map((m) => `was ${m}${x.adj}`)
      .concat(["got", "felt", "became"].flatMap((v) => ["", "too ", "so ", "very ", "really ", "extremely "].map((m) => `${v} ${m}${x.adj}`)), `was getting ${x.adj}`, `was getting too ${x.adj}`, x.them || []) }),
  "stop … from": (x) => ({ goc: `We couldn't go ${x.ving} because of the ${x.dt}.`, hai: `The ${x.dt} stopped ___ ${x.ving}.`, ans: ["us from going", "us from", "us going", "our going"] }),
  "never … than": (x) => ({ goc: `This is the best ${x.dt} I have ever ${x.v}.`, hai: "I have never ___ than this one.",
    ans: [x.v, x.v2].flatMap((v) => [x.dt].concat(DONG_NGHIA[x.dt] || []).flatMap((d) => [`a better ${d}`, `a ${d} better`, `any better ${d}`, `any ${d} better`, ...["a", "any"].flatMap((t) => ["that is", "that's", "which is", "that was", "which was"].map((m) => `${t} ${d} ${m} better`)), `better ${d}s`, `any better ${d}s`, `${d}s better`, `any ${d}s better`, `${d}s that are better`, `any ${d}s that are better`]).concat("anything better", "a better one").map((a) => `${v} ${a}`))
      .concat([x.v, x.v2].flatMap((v) => [x.dt].concat(DONG_NGHIA[x.dt] || []).flatMap((d) => [`ever ${v} a better ${d}`, `ever ${v} any better ${d}`]))) }) // câu gốc có “ever seen”: never ever cũng đúng
};
const VIET_LAI = { // ct: cấu trúc; x: các phần của câu; sai: lỗi hay gặp, app không được chấm đúng
  1: {
    37: { ct: "không bằng", x: { A: "My old phone", adj: "good", vat: "phone", b: "this new one", B: "This new phone", a: "my old one" }, sai: ["as better as", "good as", "as good than", "better than"] },
    38: { ct: "wish", x: { adj: "tall", vp: "play in the school volleyball team" }, sai: ["am tall", "were not tall", "will be tall", "were taller"] },
    39: { ct: "such … that", x: { dt: "question", adj: "difficult", kq: "only two students could answer it" }, sai: ["so a difficult", "such difficult", "so difficult", "such a difficulty"] },
    40: { ct: "the … the", x: { S: "the weather", adj: "hot", S2: "we", v: "use", dt: "electricity" }, sai: ["more electricity", "the more", "the most electricity", "the electricity more"] }
  },
  2: {
    37: { ct: "it takes", x: { t: "two hours", ving: "doing", v: "do", o: "my homework every evening" }, sai: ["two hours for", "two hours", "to two hours", "two hour to"] },
    38: { ct: "tường thuật", x: { v: "send", o: "the photos", ten: "Mai", dai: "she" }, sai: ["she will send", "I would send", "she would sent", "would she send"] },
    39: { ct: "mệnh đề quan hệ", x: { ng: "girl", la: "my best friend", dai: "She", vp: "won the race" }, sai: ["she won the race", "which won the race", "who she won the race", "whose won the race"] },
    40: { ct: "advise that", x: { v: "wear", o: "a helmet", ten: "Nam", dai: "he", ai: "the cycling coach" }, sai: ["Nam to wear", "Nam wore", "Nam should to wear", "you should wear"] }
  },
  3: {
    37: { ct: "so sánh trạng từ", x: { A: "Tuan", adj: "careful", dt: "care", ng: "worker", v: "works", b: "his brother" }, sai: ["more careful than", "carefully than", "carefuller than", "as carefully as"] },
    38: { ct: "hiện tại hoàn thành", x: { S: "we", v: "played", o: "chess", t: "June" }, sai: ["didn't play", "haven't play", "hasn't played", "don't play"] },
    39: { ct: "tường thuật câu hỏi", x: { v: "work", ai: "Ben", ten: "his mum", dai: "she" }, sai: ["did she have to", "if she has to", "if did she have to", "if you had to"] },
    40: { ct: "so … that", x: { dt: "milk", adj: "cold", v: "drink" }, sai: ["cold that I can't", "cold that I didn't", "cold that I could", "cold so I couldn't"] }
  },
  4: {
    37: { ct: "the first time", x: { v: "eaten", o: "Korean food" }, sai: ["first time", "first time I", "first time I had", "last time I have"] },
    38: { ct: "mind + V-ing", x: { v: "move", ving: "moving", o: "your bag", ai: "the woman" }, sai: ["to move your bag", "move your bag", "moveing your bag", "moving my bag"] },
    39: { ct: "used to", x: { A: "Mai", dai: "she", noi: "Hue", adj: "small" }, sai: ["to living in Hue", "to lived in Hue", "living in Hue", "live in Hue"] },
    40: { ct: "whose", x: { ng: "boy", S: "I", v: "borrowed", so: "his", vat: "umbrella", t: "yesterday" }, sai: ["his umbrella I borrowed", "I borrowed umbrella", "umbrella borrowed", "I borrowed his umbrella"] }
  },
  5: {
    37: { ct: "enough to", x: { S: "My cousin", adj: "young", v: "drive", o: "a car" }, sai: ["enough old to drive", "old enough drive", "too old to drive", "young enough to drive"] },
    38: { ct: "belong to", x: { vat: "bicycle" }, sai: ["bicycle belongs to", "bicycle belong", "belong to bicycle", "bicycle is belong to"] },
    39: { ct: "tường thuật câu hỏi Wh", x: { v: "buy", qk: "bought", vat: "lamp", ai: "Kate" }, sai: ["where did I buy", "where I buy", "where had I bought", "where you bought"] },
    40: { ct: "because of", x: { S: "I couldn't sleep", dt: "heat", adj: "hot", o: "my room", them: ["was boiling", "was boiling hot", "was too hot to sleep in", "was too hot for me", "was too warm", "was so warm", "was very warm", "was really warm"] }, sai: ["was heat", "is hot", "the heat", "was hotly"] }
  },
  6: {
    37: { ct: "find it", x: { v: "learn", ving: "learning", o: "new words", adj: "hard", ai: "my grandmother" }, sai: ["hard to learn", "it hard learn", "it hardly to learn", "that hard to learn"] },
    38: { ct: "mệnh đề có giới từ", x: { v: "stayed", tiepDien: "were staying", gt: ["at", "in"], adj: "small", dt: "hotel", vt: "next to the beach" }, sai: ["we stayed was", "we stayed at", "we stayed at it was", "where we stayed at was"] },
    39: { ct: "stop … from", x: { ving: "swimming", dt: "storm" }, sai: ["us to go", "us from go", "we from going", "us not going"] },
    40: { ct: "never … than", x: { dt: "film", v: "seen", v2: "watched" }, sai: ["seen a best film", "seen a good film", "see a better film", "seen a more good film"] }
  }
};
// loại văn bản, chủ đề của đoạn điền từ và bài đọc (lời giao việc từng phiên), kèm chữ có trong đoạn làm căn cứ
const LOAI_DOAN = {
  1: { dien: ["email", "surprise party for Grandpa", /^Hi [A-Z][a-z]+,\n[\s\S]*\nBest wishes,\n[A-Z][a-z]+$/], doc: ["notice", "painting a wall", /^TO ALL RESIDENTS[\s\S]*Who can join\?[\s\S]*How can you join\?/] },
  2: { dien: ["news article", "a lost parrot", /^[A-Z ]+\n[\s\S]*last week\.\n[\s\S]*she said/], doc: ["introduction", "the saola", /^The saola is one of the rarest animals in the world\./] },
  3: { dien: ["diary page", "a class play", /^Friday 12 March\n[\s\S]*\nIt is almost midnight now[\s\S]*Tonight I learnt/], doc: ["leaflet", "a treasure hunt", /^TREASURE HUNT[\s\S]*The teams:[\s\S]*The rules:[\s\S]*Sign up at/] },
  4: { dien: ["description of a place", "a town under the ground", /^LIFE IN COOBER PEDY\nCoober Pedy is a small town/], doc: ["personal story", "learning sign language", /^Last September,[\s\S]*When I said hello[\s\S]*one day I want to/] },
  5: { dien: ["science article", "dreams", /^WHAT HAPPENS WHEN WE DREAM\?\nNearly everybody has dreams/], doc: ["interview", "a tree doctor", /^OUR CITY'S TREE DOCTOR\n[\s\S]*talked to our school magazine\.\n(Reporter: [^\n]*\?\nMrs Kim: [^\n]*(\n|$)){4}$/] },
  6: { dien: ["opinion article", "being bored", /^IT'S OK TO BE BORED\n[\s\S]*\nSo try this today\./], doc: ["history of a food", "instant noodles", /^THE STORY OF INSTANT NOODLES\nIn 1957, Momofuku Ando[\s\S]*went on sale in 1958/] }
};

/* ---------- kiểm tra một đề (ném lỗi ở chỗ sai đầu tiên) ---------- */
const motDung = (q, at, hop, vi) => { // đúng một lựa chọn hợp luật, và đó là đáp án (đứng đầu)
  const kq = q.o.map(hop);
  assert.ok(kq[0], `${at}: đáp án “${q.o[0]}” không ${vi}`);
  q.o.slice(1).forEach((o, i) => assert.ok(!kq[i + 1], `${at}: lựa chọn sai “${o}” cũng ${vi}`));
};
function kiemRieng(q, k, at, c, doan) {
  assert.ok(c, at + ": thêm một luật vào RIENG");
  const t = doan ? doan.text.replace(new RegExp(`\\(${k}\\) ___`), `(${k}) ___`) : q.q, cho = doan ? `(${k}) ___` : "___", i = t.indexOf(cho);
  assert.ok(i >= 0, at + ": có chỗ trống");
  const truoc = t.slice(0, i).replace(/\s+/g, " "), sau = t.slice(i + cho.length).replace(/\s+/g, " ");
  if (c.tin) assert.ok(t.replace(/\s+/g, " ").includes(c.tin) || t.replace(/\(\d+\) ___/g, "___").replace(/\s+/g, " ").includes(c.tin), `${at}: câu có dấu hiệu “${c.tin}”`);
  if (c.truoc) assert.ok(truoc.endsWith(c.truoc), `${at}: ngay trước chỗ trống là “${c.truoc}”`);
  if (c.tiep) assert.ok(sau.startsWith(c.tiep), `${at}: ngay sau chỗ trống là “${c.tiep}”`);
  const bang = (B, ten) => (o) => { assert.ok(Object.prototype.hasOwnProperty.call(B, o), `${at}: thêm “${o}” vào ${ten}`); return B[o]; };
  switch (c.k) {
    case "thi": motDung(q, at, (o) => { const d = dongTu(o); return d.loai === c.can && (!d.tro || TRO[c.S].includes(d.tro)); }, `đúng dạng ${c.can} hợp chủ ngữ ${c.S}`); break;
    case "mau": assert.ok(truoc.trimEnd().toLowerCase().endsWith(c.sau), `${at}: chỗ trống đứng ngay sau “${c.sau}”`); motDung(q, at, (o) => dongTu(o).loai === MAU[c.sau], `đúng dạng ${MAU[c.sau]} sau ${c.sau}`); break;
    case "mottrong": assert.ok(/ one of the most \w+ $/.test(truoc) && sau.startsWith(" I have ever "), at + ": sau one of the + so sánh nhất, trước I have ever"); motDung(q, at, (o) => o === c.dt + "s", "là danh từ số nhiều, không có mạo từ"); break;
    case "whose": assert.ok(truoc.endsWith(c.nguoi + ", ") && sau.startsWith(" " + c.vat + " "), `${at}: người, dấu phẩy, chỗ trống, danh từ “${c.vat}”`); motDung(q, at, (o) => o === "whose", "đứng được trước danh từ (của người đó)"); break;
    case "of": assert.ok(sau.startsWith(" of "), at + ": ngay sau chỗ trống là of"); motDung(q, at, (o) => bang(DI_VOI_OF, "DI_VOI_OF")(o), "đi với of"); break;
    case "hon": assert.ok(sau.startsWith(" than "), at + ": ngay sau chỗ trống là than"); motDung(q, at, (o) => o === SS_HON[c.goc], "là so sánh hơn, không có the"); break;
    case "sshon": motDung(q, at, (o) => o === "the " + SS_HON[c.goc], "là the + so sánh hơn"); break;
    case "ssnhat": motDung(q, at, (o) => o === "the " + SS_HON[c.goc].replace(/er$/, "est"), "là the + so sánh nhất"); break;
    case "nghia": motDung(q, at, (o) => bang(NGHIA, "NGHIA")(o) === c.y, `có nghĩa “${c.y}”`); break;
    case "dap": motDung(q, at, (o) => bang(DAP, "DAP")(o) === c.can, `là lời ${c.can}`); break;
    case "tuloai": motDung(q, at, (o) => bang(TU_LOAI, "TU_LOAI")(o) === c.can, `đúng loại từ ${c.can}`); break;
    case "haitanngu": motDung(q, at, (o) => bang(HAI_TAN_NGU, "HAI_TAN_NGU")(o), "đi với hai tân ngữ"); break;
    case "how": motDung(q, at, (o) => o === "how", "đứng trước một mệnh đề đủ chủ ngữ, động từ, tân ngữ"); break;
    default: throw new Error(at + ": không rõ luật " + c.k);
  }
}
function kiem(b, ev) {
  const N = so(b), qs = b.questions, at = (k) => `${b.id}#${k}`;
  assert.equal(b.title, `Tiếng Anh 9 · Thi thử vào 10 · Đề ${N}`, b.id + ": tên đề");
  assert.equal(Quiz.title(b, "en"), `English 9 · Mock Entrance Exam · Test ${N}`, b.id + ": tên tiếng Anh trên màn làm đề");
  assert.deepEqual([b.grade, b.subject, b.file, b.minutes, b.pts, b.auto, !!b.pool], [9, "Tiếng Anh", "9-ta.js", 90, 10, undefined, false], b.id + ": khối, môn, file, 90 phút, thang 10, đề cố định, không ghi auto");
  assert.ok(ev && ev.grades.join() === "9" && ev.subjects.includes("Tiếng Anh") && ev.banks.includes(b.id), b.id + ": gắn vào vao10-2027");
  assert.equal(qs.length, 40, b.id + ": 40 câu"); assert.equal(b.n, 40, b.id + ": n trong danh mục");
  NOTE.forEach((c) => assert.ok(b.note.includes(c), `${b.id}: lời dặn có “${c}”`));
  // khung: phần, chủ đề, dạng câu, đoạn, mức độ, điểm
  const doan = {};
  KHUNG.forEach((g) => { for (let k = g.tu; k <= g.den; k++) {
    const q = qs[k - 1];
    assert.equal(q.part, P[g.part], at(k) + ": part"); assert.ok(g.topic.includes(q.topic), `${at(k)}: chủ đề “${q.topic}”`); assert.equal(q.type, g.type, at(k) + ": dạng câu");
    assert.equal(q.pt, 0.25, at(k) + ": 0,25 điểm"); assert.ok(q.x && q.x.length >= 20, at(k) + ": có lời giải"); assert.equal(!!q.svg, !!g.hinh, at(k) + (g.hinh ? ": có hình" : ": không có hình"));
    if (q.type === "mc") { assert.equal(q.o.length, 4, at(k) + ": 4 lựa chọn"); assert.equal(new Set(q.o).size, 4, at(k) + ": lựa chọn khác nhau"); }
    if (g.doan) { assert.ok(q.p && b.passages[q.p], at(k) + ": có đoạn"); doan[g.doan] = doan[g.doan] || q.p; assert.equal(q.p, doan[g.doan], at(k) + ": câu cùng khoảng dùng chung một đoạn"); } else assert.ok(!q.p, at(k) + ": không có đoạn");
  } });
  [1, 2, 3].forEach((l) => assert.equal(qs.filter((q) => q.lv === l).length, MUC[l], `${b.id}: ${MUC[l]} câu mức ${Quiz.LV[l]}`));
  assert.equal(new Set(Object.values(doan)).size, 3, b.id + ": ba đoạn khác nhau"); assert.equal(Object.keys(b.passages).length, 3, b.id + ": ba đoạn ở passages");
  Object.entries(doan).forEach(([d, p]) => assert.ok(LD_DOAN[d].includes(b.passages[p].title), `${b.id}: lời dặn của đoạn ${p}`));
  assert.equal(new Set(qs.slice(4, 14).map((q) => q.topic)).size, 10, b.id + ": câu 5–14 của mười Unit khác nhau");
  const G = Quiz.grade(qs, qs.map((q) => (q.type === "mc" ? 0 : q.type === "tf" ? q.a : q.ans[0]))), H = Quiz.grade(qs, qs.map((q) => (q.type === "mc" ? 1 : q.type === "tf" ? !q.a : "zzz")));
  assert.deepEqual([G.got, G.max, G.auto, H.got], [10, 10, 10, 0], b.id + ": đúng hết 10 điểm, sai hết 0"); assert.deepEqual(G.parts.map((x) => [x.part, x.max]), P.map((p, i) => [p, [1, 3, 3, 3][i]]), b.id + ": điểm từng phần 1 – 3 – 3 – 3");
  const T = Object.fromEntries(Object.entries(doan).map(([d, p]) => [d, b.passages[p]]));
  // loại văn bản, độ dài của hai đoạn
  ["dien", "doc"].forEach((d) => { const L = LOAI_DOAN[N] && LOAI_DOAN[N][d]; assert.ok(L, `${b.id}: thêm loại văn bản, chủ đề vào LOAI_DOAN`); assert.ok(L[2].test(T[d].text), `${b.id}: đoạn ${doan[d]} là ${L[0]} về ${L[1]}`); });
  const w1 = soTu(T.dien.text), w2 = soTu(T.doc.text);
  assert.ok(w1 >= 90 && w1 <= 150, `${b.id}: đoạn điền từ ${w1} từ (90–150)`); assert.ok(w2 >= 150 && w2 <= 200, `${b.id}: bài đọc ${w2} từ (150–200)`);
  assert.ok(T.doc.text.split(/\s+/).length <= 200, `${b.id}: bài đọc kể cả dấu “•” không quá 200 chữ (các script Tiếng Anh 10–12 đòi bài đọc của kho mình dài hơn mọi bài đọc lớp 9)`);
  // câu 1–2: âm của chữ được hỏi
  [1, 2].forEach((k) => {
    const q = qs[k - 1], m = /^Which word has a different sound for the (letters?|ending) (-?[a-z]+)\?$/.exec(q.q);
    assert.ok(m && AM[m[2]], at(k) + ": câu hỏi âm của một nhóm chữ có trong AM");
    const am = q.o.map((w) => { const a = AM[m[2]][w]; assert.ok(a, `${at(k)}: thêm “${w}” vào AM`); assert.ok(m[2][0] === "-" ? w.endsWith(m[2].slice(1)) : w.split(m[2]).length === 2, `${at(k)}: “${w}” có đúng một nhóm chữ ${m[2]}`); return a[0]; });
    assert.ok(am.slice(1).every((a) => a === am[1]) && am[0] !== am[1], `${at(k)}: chỉ đáp án đọc khác (${am.join(", ")})`);
    assert.ok(q.x.includes(`${q.o[0]} /${AM[m[2]][q.o[0]][1]}/`) && q.x.includes(`/${am[0]}/`) && q.x.includes(`/${am[1]}/`) && q.o.slice(1).every((w) => q.x.includes(w)), at(k) + ": lời giải ghi phiên âm của đáp án, hai âm và ba từ còn lại");
  });
  // câu 3–4: trọng âm
  [3, 4].forEach((k) => {
    const q = qs[k - 1], ta = q.o.map(trongAm);
    assert.equal(q.q, "Choose the word with a different stress pattern.", at(k) + ": đề bài");
    assert.ok(ta.slice(1).every((v) => v === ta[1]) && ta[0] !== ta[1], `${at(k)}: chỉ đáp án có trọng âm khác (${ta.join(", ")})`);
    assert.equal(new Set(q.o.map((w) => AM_TIET[w].split("-").length)).size, 1, at(k) + ": bốn từ cùng số âm tiết");
    q.o.forEach((w) => assert.ok(q.x.toLowerCase().includes(AM_TIET[w].replace(/-/g, "")), `${at(k)}: lời giải ghi chỗ trọng âm của ${w}`));
  });
  // câu 5–14, 17–22: mỗi câu một luật
  const R = RIENG[N]; assert.ok(R, b.id + ": thêm khoá của đề vào RIENG");
  for (let k = 5; k <= 14; k++) kiemRieng(qs[k - 1], k, at(k), R[k]);
  assert.deepEqual(T.dien.text.match(/\(\d+\) ___/g), [17, 18, 19, 20, 21, 22].map((k) => `(${k}) ___`), b.id + ": chỗ trống (17)–(22) theo thứ tự");
  for (let k = 17; k <= 22; k++) { assert.equal(qs[k - 1].q, `Choose the best option for blank (${k}).`, at(k) + ": hỏi đúng chỗ trống"); kiemRieng(qs[k - 1], k, at(k), R[k], T.dien); }
  // câu 15–16: chữ trong hình
  [15, 16].forEach((k) => {
    const q = qs[k - 1], c = BIEN[N][k], ch = chuHinh(q.svg), ca = ch.map((x) => x.chu).join(" "), tua = (/<title>([^<]*)<\/title>/.exec(q.svg) || [])[1] || "";
    assert.ok(ch.length && ch.every((x) => x.co >= 16), at(k) + ": chữ trong hình từ cỡ 16");
    c.co.forEach((s) => assert.ok(ca.includes(s), `${at(k)}: hình có chữ “${s}”`)); assert.ok(c.dung.test(q.o[0]), at(k) + ": đáp án khớp biển");
    c.sai.forEach((r, i) => { assert.ok(r.test(q.o[i + 1]), `${at(k)}: lựa chọn sai “${q.o[i + 1]}” khớp ${r}`); assert.ok(!r.test(ca) && !r.test(q.o[0]), `${at(k)}: biển không nói tới ${r}`); }); if (c.tinh) assert.ok(c.tinh(), at(k) + ": phép tính kèm theo");
    const chu = (s) => s.toLowerCase().replace(/\b1\b/g, "one").replace(/\b2\b/g, "two").replace(/[^a-z]+/g, " ").trim().split(" ");
    chu(ca).filter((w) => !["1", "2"].includes(w)).forEach((w) => assert.ok(chu(tua).includes(w), `${at(k)}: <title> của hình đọc cả chữ “${w}”`));
  });
  // câu 23–28: căn cứ trong bài đọc
  const D = DOC[N], van = T.doc.text, haiDoan = T.dien.text + "\n" + van;
  D.ngay.forEach((n) => { assert.ok(haiDoan.includes(n), `${b.id}: đoạn có ${n}`); assert.ok(NGAY(n), `${n} đúng thứ trong năm 2027`); });
  assert.deepEqual([...new Set(haiDoan.match(/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day \d+ [A-Z][a-z]+/g) || [])].sort(), D.ngay.slice().sort(), b.id + ": mọi ngày trong đoạn điền từ, bài đọc ghi ở DOC");
  for (let k = 23; k <= 26; k++) {
    const q = qs[k - 1], c = D[k]; assert.ok(c.hoi.test(q.q), at(k) + ": đúng câu cần xét"); assert.equal(q.a, !!c.co, at(k) + ": đáp án theo căn cứ trong bài"); assert.ok(van.includes(c.co || c.nguoc), `${at(k)}: bài đọc có “${c.co || c.nguoc}”`);
    if (c.tinh) assert.ok(c.tinh(), at(k) + ": phép tính kèm theo"); assert.ok(q.x.startsWith(q.a ? "True: " : "False: "), at(k) + ": lời giải mở bằng True / False");
  }
  assert.ok([1, 2, 3].includes(qs.slice(22, 26).filter((q) => q.a).length), b.id + ": bốn câu đúng/sai có cả câu đúng và câu sai");
  [27, 28].forEach((k) => {
    const q = qs[k - 1], c = D[k]; assert.ok(c.hoi.test(q.q), at(k) + ": đúng câu hỏi"); c.co.forEach((s) => assert.ok(van.includes(s), `${at(k)}: bài đọc có “${s}”`)); assert.ok(c.dung.test(q.o[0]), at(k) + ": đáp án khớp bài đọc");
    c.vang.forEach((r, i) => assert.ok(r.test(q.o[i + 1]), `${at(k)}: lựa chọn sai “${q.o[i + 1]}” khớp ${r}`)); c.khong.forEach((r) => assert.ok(!r.test(van), `${at(k)}: bài đọc không có ${r}`));
    if (c.trai) { assert.equal(c.trai.length, 3, at(k) + ": căn cứ cho cả ba lựa chọn sai"); c.trai.forEach((s, i) => assert.ok(van.includes(s), `${at(k)}: bài đọc có “${s}” trái với “${q.o[i + 1]}”`)); } else assert.equal(c.khong.length, 3, at(k) + ": ba điều bài đọc không nói tới");
  });
  // câu 29–34: dạng của từ
  for (let k = 29; k <= 34; k++) {
    const q = qs[k - 1], c = TU_GOC[N][k], cho = `${c.truoc}___ (${c.goc})${/^[,.]/.test(c.sau) ? "" : " "}${c.sau}`, dang = HO_TU[c.goc] && HO_TU[c.goc][c.can];
    assert.ok(q.q.startsWith(LD_DANG), at(k) + ": lời dặn"); assert.ok(q.q.includes(cho), `${at(k)}: câu có “${cho}”`); assert.ok(dang, `${at(k)}: HO_TU có dạng ${c.can} của ${c.goc}`);
    if (c.tin) assert.ok(q.q.includes(c.tin), `${at(k)}: câu có dấu hiệu nghĩa trái “${c.tin}”`); assert.equal(c.can === "trai", !!c.tin, at(k) + ": từ trái nghĩa cần dấu hiệu trong câu");
    assert.deepEqual(q.ans, [dang + (c.nhieu ? "s" : "")].concat(c.them || []), at(k) + ": đáp án theo họ từ"); assert.ok(!Quiz.isRight(q, c.goc), at(k) + ": gõ lại từ gốc là sai"); assert.ok(q.x.includes(c.goc) && q.x.includes(q.ans[0]), at(k) + ": lời giải ghi từ gốc và đáp án");
  }
  // câu 35–36: cụm trong mục từ điển
  const W = TU_DIEN[N], muc = T.tudien.text.split("\n"), cums = muc.slice(1).map((l) => (/^• ([a-z' ]+?)(?: \([^)]*\))?: /.exec(l) || [])[1]);
  assert.ok(muc[0].startsWith(W.muc + " (noun") && cums.length >= 3 && cums.every((c) => c && c.includes(W.muc)), b.id + ": mục từ điển có nghĩa và từ ba cụm chứa từ đó (nhiều cụm hơn số chỗ trống)");
  [35, 36].forEach((k) => {
    const q = qs[k - 1], c = W[k], dungs = (c.nhieu ? soNhieu(c.cum) : [c.cum]).flatMap((cum) => [].concat(c.so || "").map((so) => doiDang(cum, c.doi, so))).flatMap((a) => [a, kieuMi(a)]);
    assert.ok(cums.includes(c.cum), `${at(k)}: cụm “${c.cum}” có trong mục từ điển`); assert.ok(q.q.startsWith(LD_CUM) && q.q.includes(`${c.truoc}___${/^[,.]/.test(c.sau) ? "" : " "}${c.sau}`), at(k) + ": lời dặn, chữ hai bên chỗ trống");
    assert.deepEqual(q.ans, [...new Set(dungs)].concat(c.them || []), at(k) + ": đáp án là cụm đã đổi dạng"); q.ans.forEach((a, i) => assert.ok(soTu(a) >= 2 && soTu(a) <= 3 && a.length <= (i ? 24 : 20), at(k) + ": 2–3 từ"));
    if (c.doi !== "nguyen") assert.ok(!Quiz.isRight(q, c.cum), at(k) + ": chưa đổi dạng là sai");
  });
  // câu 37–40: dựng lại câu gốc, câu thứ hai, mọi cách viết đúng
  for (let k = 37; k <= 40; k++) {
    const q = qs[k - 1], c = VIET_LAI[N][k], r = CAU_TRUC[c.ct](c.x);
    assert.equal(q.q, `${LD_VIET}${r.goc}\n→ ${r.hai}`, at(k) + ": câu gốc và câu thứ hai dựng lại từ các phần của câu"); assert.deepEqual(q.ans, r.ans, at(k) + ": ans là mọi cách viết đúng, không thiếu, không thừa");
    q.ans.forEach((a) => { assert.ok(soTu(a) >= 2 && soTu(a) <= 7, `${at(k)}: “${a}” có 2–7 từ`); assert.ok(a.length <= (a === q.ans[0] ? 20 : 40), `${at(k)}: “${a}” dài không quá 20 kí tự (cách viết khác: 40)`); [a, a.toUpperCase(), a.replace(/'/g, "’"), a + "."].forEach((g) => assert.ok(Quiz.isRight(q, g), `${at(k)}: gõ “${g}” là đúng`)); });
    c.sai.forEach((g) => assert.ok(!Quiz.isRight(q, g), `${at(k)}: gõ “${g}” là sai`));
  }
}

/* ---------- các đề ---------- */
const DE = BANKS.filter((b) => /^ta9-vao10-de\d+$/.test(b.id)).sort((a, b) => so(a) - so(b)), ev = EVENTS.find((e) => e.id === "vao10-2027");
assert.ok(DE.length >= 2, "có ít nhất hai đề Tiếng Anh thi thử vào 10");
DE.forEach((b, i) => assert.equal(so(b), i + 1, "số đề liền nhau từ Đề 1: " + b.id));
DE.forEach((b) => kiem(b, ev));
const ten = new Map(), deOf = new Map();
DE.forEach((b) => b.questions.forEach((q, i) => { ten.set(q, "vao10-de" + so(b) + "#" + (i + 1)); deOf.set(q, b); }));
const ALL = DE.flatMap((b) => b.questions), doanCua = (q) => (q.p ? deOf.get(q).passages[q.p] : null);
const soCau = (q) => deOf.get(q).questions.indexOf(q) + 1;

/* ---------- giữa các đề: loại văn bản, chủ đề, từ gốc, cấu trúc viết lại câu ---------- */
["dien", "doc"].forEach((d) => [0, 1].forEach((i) => { const ds = DE.map((b) => LOAI_DOAN[so(b)][d][i]); assert.equal(new Set(ds).size, ds.length, "hai đề cùng loại văn bản hay chủ đề: " + ds.join("; ")); }));
DE.forEach((b, i) => {
  const truoc = DE.slice(0, i).map(so), goc = Object.values(TU_GOC[so(b)]).map((c) => c.goc), ct = Object.values(VIET_LAI[so(b)]).map((c) => c.ct);
  const cu = (B, f) => new Set(truoc.flatMap((n) => Object.values(B[n]).map(f)));
  const g = goc.filter((x) => cu(TU_GOC, (c) => c.goc).has(x)), c = ct.filter((x) => cu(VIET_LAI, (y) => y.ct).has(x));
  assert.ok(3 * g.length <= goc.length, `${b.id}: ${g.length}/6 từ gốc đã có ở đề trước (${g.join(", ")})`); assert.ok(3 * c.length <= ct.length, `${b.id}: ${c.length}/4 cấu trúc viết lại câu đã có ở đề trước (${c.join(", ")})`);
  assert.equal(new Set(goc).size, 6, b.id + ": sáu từ gốc khác nhau"); assert.equal(new Set(ct).size, 4, b.id + ": bốn cấu trúc khác nhau");
});

/* ---------- kiểu đáp án giữa các đề (Phiên RS9-2): con làm hết các đề không đoán được theo lối quen ----------
   Trước đó đề nào cũng hai câu đúng, hai câu sai (biết hai câu là đoán được hai câu kia), câu 3 đề nào cũng chọn từ nhấn âm tiết thứ hai, câu 33 hầu
   như luôn là từ trái nghĩa, câu 35–36 hay là cụm thứ nhất rồi cụm thứ hai của mục từ điển, chữ “if” ở câu biển báo chỉ có trong đáp án đúng. */
{
  const ds = DE.map((b) => b.questions.slice(22, 26).map((q) => (q.a ? "Đ" : "S")).join("")), am3 = DE.map((b) => trongAm(b.questions[2].o[0])), nhieu = (a) => Math.max(...[...new Set(a)].map((x) => a.filter((y) => y === x).length));
  assert.equal(new Set(ds).size, ds.length, "hai đề cùng kiểu đúng/sai ở câu 23–26: " + ds.join(", "));
  assert.ok(new Set(ds.map((x) => x.replace(/S/g, "").length)).size >= 2, "đề nào cũng có số câu đúng như nhau ở câu 23–26: " + ds.join(", "));
  assert.ok(3 * nhieu(am3) <= 2 * am3.length, "câu 3: từ có trọng âm khác hay rơi vào cùng một âm tiết: " + am3.join(", "));
  [29, 30, 31, 32, 33, 34].forEach((k) => { const l = DE.map((b) => TU_GOC[so(b)][k].can); assert.ok(2 * nhieu(l) <= l.length, `câu ${k}: quá nửa số đề hỏi cùng một loại từ: ${l.join(", ")}`); });
  const cum = DE.map((b) => { const m = b.passages[b.questions[34].p].text.split("\n").slice(1); return [35, 36].map((k) => m.findIndex((l) => l.startsWith("• " + TU_DIEN[so(b)][k].cum)) + 1).join("–"); });
  assert.ok(new Set(cum).size >= Math.min(cum.length, 6), "hai đề cùng thứ tự cụm của câu 35–36 trong mục từ điển: " + cum.join(", ")); // ba cụm, hai câu: sáu thứ tự
  const bien = DE.flatMap((b) => b.questions.slice(14, 16)), coIf = (o) => /^if\b| if\b/i.test(o); assert.ok(bien.filter((q) => coIf(q.o[0])).length <= bien.filter((q) => q.o.slice(1).some(coIf)).length, "câu biển báo: chữ “if” hay ở đáp án đúng hơn ở lựa chọn sai");
}

/* ---------- độ dài đáp án, nhãn chủ đề, lời giải ---------- */
let dai = 0, ngan = 0;
DE.forEach((b) => {
  const mc = b.questions.filter((q) => q.type === "mc"), tinh = mc.filter((q) => new Set(q.o.map((o) => o.length)).size > 1), L = (q) => q.o.slice(1).map((o) => o.length);
  mc.forEach((q) => { const m = Math.max(...L(q)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q)); });
  const d = tinh.filter((q) => q.o[0].length >= Math.max(...L(q))).length, n = tinh.filter((q) => q.o[0].length <= Math.min(...L(q))).length;
  assert.ok(3 * d <= tinh.length && 6 * d >= tinh.length, `${b.id}: đáp án là lựa chọn dài nhất ở ${d}/${tinh.length} câu (từ một phần sáu đến một phần ba)`);
  assert.ok(3 * n <= tinh.length && 6 * n >= tinh.length, `${b.id}: đáp án là lựa chọn ngắn nhất ở ${n}/${tinh.length} câu (từ một phần sáu đến một phần ba)`);
  dai += d; ngan += n;
});
const nhan = (t) => t.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3 && w !== "unit");
ALL.forEach((q) => {
  if (q.type === "mc") nhan(q.topic).filter((w) => q.o[0].toLowerCase().includes(w)).forEach((w) => assert.ok(q.o.every((o) => o.toLowerCase().includes(w)), `đáp án lặp chữ “${w}” của nhãn chủ đề: ` + ten.get(q)));
  assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|one)\b/i.test(q.x), "lời giải nhắc vị trí lựa chọn: " + ten.get(q));
});

/* ---------- dò lộ đáp án (như tests/ta12-tn.js) ----------
   Trong một đề mọi câu, mọi đoạn cùng hiện: đáp án của câu này có ở đề bài, đáp án, lời giải của câu khác, ở đoạn của nhóm khác không. Đáp án một
   từ thì dò từ đó (so theo gốc từ; từ ngữ pháp chỉ dò trong cùng đoạn, cùng chủ đề), 2–3 từ thì cả cụm, từ 4 từ thì các chuỗi 3 từ không có ở lựa
   chọn sai nào. Đề “Ôn chủ đề” rút chung câu cùng chủ đề trong 9-ta.js: dò mọi cặp câu cùng chủ đề có ít nhất một câu của các đề thi thử. */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after until unless although is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who whose how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over through whether like much").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noi = (s) => " " + tu(s).map(goc1).join(" ") + " ", noiDung = (s) => " " + tu(s).join(" ") + " ";
// câu hỏi dạng của từ (mọi lựa chọn cùng một từ gốc: playing, to play, play, played): chỉ đúng dạng đó mới là lộ, nên so nguyên chữ
const TRO_TU = new Set("to for am is are was were have has had just don't doesn't didn't won't the more most as".split(" "));
const cungGoc = (q) => q.type === "mc" && new Set(q.o.map((o) => tu(o).filter((w) => !TRO_TU.has(w)).map((w) => goc1(w).replace(/(ly|er|est|i)$/, "").slice(0, 4)).join(" "))).size === 1;
const canDo = (q) => {
  const a = q.type === "fill" ? q.ans[0] : q.o[0], dung = cungGoc(q), raw = tu(a), w = dung ? raw : raw.map(goc1), sai = q.type === "mc" ? q.o.slice(1).map(dung ? noiDung : noi) : [];
  return { chuan: dung ? noiDung : noi, can: w.length >= 4 ? [...new Set(w.slice(0, -2).map((_, i) => w.slice(i, i + 3).join(" ")))].filter((c) => !sai.some((s) => s.includes(" " + c + " "))) : [w.join(" ")], nguPhap: raw.length === 1 && NGU_PHAP.has(raw[0]) };
};
const KHO9 = BANKS.filter((b) => b.file === "9-ta.js" && !/^ta9-vao10-/.test(b.id)), tenKho = new Map(), doanKho = new Map();
KHO9.forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q, i) => { tenKho.set(q, b.id.replace("ta9-", "").replace("ngau-nhien", "nn") + "#" + (i + 1)); if (q.p) doanKho.set(q, b.passages[q.p]); }));
const tenCau = (q) => ten.get(q) || tenKho.get(q), doanCuaCau = (q) => (ten.has(q) ? doanCua(q) : doanKho.get(q));
const chuCua = (q, doan) => [boLoiDan(q.q), q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.ans || [], doan ? [doan.text] : []);
const doLo = (qs) => {
  const ra = [];
  qs.forEach((q) => {
    if ((q.type !== "mc" && q.type !== "fill") || q.topic === "Pronunciation") return;
    const { can, nguPhap, chuan } = canDo(q);
    qs.forEach((p2) => {
      if (q === p2 || (!ten.has(q) && !ten.has(p2)) || (deOf.get(q) !== deOf.get(p2) && q.topic !== p2.topic) || (nguPhap && (q.topic !== p2.topic || (q.p && p2.p && q.p !== p2.p)))) return;
      const T = chuCua(p2, p2.p && p2.p !== q.p ? doanCuaCau(p2) : null).map(chuan).join("|");
      can.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const CHU_DE = [...new Set(ALL.map((q) => q.topic))], cungCD = [...tenKho.keys()].filter((q) => CHU_DE.includes(q.topic));
const lo = [...new Set(DE.flatMap((b) => doLo(b.questions)).concat(CHU_DE.flatMap((t) => doLo(ALL.concat(cungCD).filter((q) => q.topic === t)))))];
if (process.env.DO_LO) console.log("Đáp án có ở câu khác cùng đề, cùng chủ đề (xem tay):\n" + lo.join("\n"));
// đã xem: chữ của đáp án có ở câu khác nhưng không gợi đáp án
const DA_XEM = [];
assert.deepEqual(lo, DA_XEM, "đáp án có ở câu khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đáp án câu điền từ không có ở chỗ khác của chính đoạn đó (trừ từ ngữ pháp); lời dặn không có đáp án câu nào
ALL.filter((q) => q.topic === "Cloze").forEach((q) => { const { can, nguPhap, chuan } = canDo(q), T = chuan(doanCua(q).text.replace(/\(\d+\) ___/g, " ")); if (!nguPhap) can.forEach((c) => assert.ok(!T.includes(" " + c + " "), `${ten.get(q)}: đáp án “${c}” có ở chỗ khác của đoạn`)); });
DE.forEach((b) => { const T = noi(b.note); b.questions.filter((q) => q.type !== "tf" && q.topic !== "Pronunciation").forEach((q) => { const { can, nguPhap } = canDo(q); if (!nguPhap) can.forEach((c) => assert.ok(!T.includes(" " + c + " "), `lời dặn có đáp án của ${ten.get(q)}: ${c}`)); }); });
// đáp án không trùng câu cùng chủ đề trong 9-ta.js; từ của câu phát âm không dùng lại
{
  const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ""), daAn = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(goc);
  ALL.forEach((q) => ALL.concat(cungCD).filter((o) => o !== q && o.topic === q.topic && daAn(q).some((a) => daAn(o).includes(a))).forEach((o) => assert.fail(`${ten.get(q)} trùng đáp án với ${tenCau(o)}`)));
  const am = ALL.concat(cungCD).filter((q) => q.topic === "Pronunciation");
  ALL.filter((q) => q.topic === "Pronunciation").forEach((q) => am.filter((o) => o !== q).forEach((o) => o.o.filter((w) => q.o.includes(w)).forEach((w) => assert.fail(`${ten.get(q)}: từ “${w}” đã có ở ${tenCau(o)}`))));
}

/* ---------- trùng câu của kho khác, giữa các đề; sách ---------- */
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9|]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.some((x) => x.includes("|"))) ra.push(c.join(" ")); } return ra; };
const chuSvg = (q) => (q.svg ? [chuHinh(q.svg).map((x) => x.chu).join(" "), (/<title>([^<]*)/.exec(q.svg) || [])[1] || ""] : []);
const TRUONG = new Map();
DE.forEach((b) => { const da = new Set(); b.questions.forEach((q) => { const ra = [boLoiDan(q.q), q.x].concat(q.o || [], q.ans || [], chuSvg(q)); if (q.p && !da.has(q.p)) { da.add(q.p); ra.push(b.passages[q.p].text); } TRUONG.set(q, ra); }); });
const khacChung = (nguon, k, ds) => { // chuỗi k từ của các câu ds có trong nguồn [{ id, s: [trường chữ] }]
  const can = new Set(ds.flatMap((q) => TRUONG.get(q).flatMap((s) => chuoi(s, k)))), co = new Map();
  nguon.forEach((o) => o.s.forEach((s) => chuoi(s, k).filter((c) => can.has(c)).forEach((c) => (co.get(c) || co.set(c, new Set()).get(c)).add(o.id))));
  return ds.flatMap((q) => [...new Set(TRUONG.get(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => [...(co.get(c) || [])].map((id) => `${ten.get(q)} ~ ${id}: ${c}`)));
};
const KHAC = BANKS.filter((b) => !/^ta9-vao10-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: [boLoiDan(q.q), q.x || ""].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(String) })));
if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + khacChung(KHAC, 5, ALL).join("\n"));
assert.deepEqual(khacChung(KHAC, 8, ALL), [], "chuỗi 8 từ trùng câu của kho khác");
DE.forEach((b, i) => DE.slice(i + 1).forEach((b2) => assert.deepEqual(khacChung(b2.questions.map((q) => ({ id: b2.id, s: TRUONG.get(q) })), 8, b.questions), [], `chuỗi 8 từ trùng giữa ${b.id} và ${b2.id}`)));

const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// từ không có trong chữ OCR của Tiếng Anh 4–9, vẫn dùng: tên riêng; chữ của lời dặn PO viết; từ đoán được nhờ câu, hình quanh nó
const NGOAI_SACH = { oliver: "tên người", mock: "lời dặn", format: "lời dặn", phonetics: "lời dặn", parrot: "tên đoạn ghi TALKING BIRD, đoạn kể con chim biết nói", horns: "đoạn ghi on its head, dài đến fifty centimetres", centimetres: "đơn vị đo, học từ tiểu học",
  polite: "politely có trong sách", fiftieth: "số thứ tự của fifty", spoke: "quá khứ của speak",
  treasure: "tên trò chơi (treasure hunt), cách chơi tả ngay trong tờ rơi", opals: "giải thích ngay sau: beautiful stones of many colours", peace: "từ gốc của peaceful, có trong sách",
  momofuku: "tên người", ando: "tên người", "ando's": "tên người", osaka: "tên thành phố ở Nhật Bản", instant: "tên món ăn (instant noodles, mì ăn liền), bài đọc ghi anyone could cook at home in a few minutes",
  employ: "từ gốc của employee, có trong sách", employer: "nghĩa ghi ngay trong lời giải", slip: "cụm của mục từ điển, nghĩa ghi ngay trong mục", slips: "cụm của mục từ điển, nghĩa ghi ngay trong mục" };
const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", got: "get", grew: "grow", taught: "teach", said: "say", won: "win", felt: "feel", told: "tell", met: "meet", left: "leave", kept: "keep", brought: "bring", fell: "fall", bought: "buy",
  held: "hold", lost: "lose", learnt: "learn", sang: "sing", found: "find", flew: "fly", drawn: "draw", hidden: "hide", fed: "feed", began: "begin", known: "know" };
const tuSach = (s) => new Set(String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/ˈ/g, "").replace(/\/[^/\s]+\//g, " ").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter((w) => w.length > 1));
const bien = (w) => { // các dạng gốc có thể có trong sách
  const r = [w];
  if (/n't$/.test(w)) r.push(w === "can't" ? "can" : w === "won't" ? "will" : w.replace(/n't$/, "")); if (/'(s|m|re|d|ll|ve)$/.test(w)) r.push(w.replace(/'\w+$/, "")); if (/s'$/.test(w)) r.push(w.slice(0, -2));
  [["ies", "y"], ["ied", "y"], ["ier", "y"], ["iest", "y"], ["est", ""], ["est", "e"], ["es", ""], ["s", ""], ["ed", ""], ["d", ""], ["ing", ""], ["ing", "e"], ["ly", ""], ["er", ""], ["r", ""]].forEach(([d, t]) => { if (w.endsWith(d) && w.length - d.length >= 2) { const g = w.slice(0, -d.length) + t; r.push(g); if (/(.)\1$/.test(g)) r.push(g.slice(0, -1)); } });
  r.slice().forEach((g) => { ["s", "es", "d", "ed", "ing"].forEach((d) => r.push(g + d)); if (/e$/.test(g)) r.push(g.slice(0, -1) + "ing"); if (/[^aeiou]y$/.test(g)) r.push(g.slice(0, -1) + "ies"); });
  if (BQT[w]) r.push(BQT[w]); return r;
};
if (SACH.length) {
  const doc = (f) => fs.readFileSync(f, "utf8").replace(/-\n/g, "").replace(/\|/g, "I").replace(/[’‘]/g, "'"), ta = (re) => SACH.filter((f) => re.test(f)).map(doc).join(" | ");
  const S69 = " " + ta(/lop-[6789][\\/]tieng-anh-/).replace(/\s+/g, " ").toLowerCase() + " ", hoc = tuSach(ta(/lop-[456789][\\/]tieng-anh-/));
  const mucLuc = fs.readFileSync(path.join(BOOK, "lop-9/tieng-anh-9/README.md"), "utf8");
  Object.entries(UNITS).forEach(([u, t]) => assert.ok(mucLuc.includes(`| Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}`));
  // từ được hỏi (đáp án câu từ vựng, dạng của từ, mục từ điển) có trong sách Tiếng Anh 6–9
  const coTu = (w) => [w, w.replace(/s$/, ""), w.replace(/ing\b/, ""), w.replace(/ed$/, ""), w.replace(/^(\w+) (me|it) (\w+)$/, "$1 $3"), w.replace(/^(\w+) (me|it) (\w+)$/, "$1ed $2 $3")].some((x) => new RegExp("\\b" + esc(x.toLowerCase()) + "\\b").test(S69));
  const tuHoi = DE.flatMap((b) => { const N = so(b); return Object.entries(RIENG[N]).filter(([k, c]) => c.k === "nghia" && k < 17).map(([k]) => b.questions[k - 1].o[0]).concat(Object.entries(TU_GOC[N]).map(([k]) => b.questions[k - 1].ans[0]), [TU_DIEN[N].muc]); });
  tuHoi.forEach((w) => assert.ok(coTu(w.replace(/^a /, "")), `“${w}” không có trong sách Tiếng Anh 6–9`));
  // cấu trúc viết lại câu có trong sách Tiếng Anh 6–9 (tên điểm ngữ pháp ở Book map, hay mẫu câu)
  const CT_SACH = { "không bằng": /\bas \w+ as\b/, wish: /wish \+ past simple/, "such … that": /\bsuch an? \w+ [\w ]+ that\b/, "the … the": /double comparatives/, "it takes": /\bit (takes|took)\b/, "tường thuật": /reported speech \(statements\)/,
    "mệnh đề quan hệ": /defining relative clauses/, "advise that": /suggest \/ advise \/ recommend/,
    "so sánh trạng từ": /comparative forms of adverbs/, "hiện tại hoàn thành": /present perfect/, "tường thuật câu hỏi": /reported speech \(yes \/ no questions\)/, "so … that": /\bso \w+ that\b/,
    "the first time": /\bthe first time i\b/, "mind + V-ing": /\bwould you mind \w+ing\b/, "used to": /\bused to \w+/, "whose": /which, who,? and whose/,
    "enough to": /\b\w+ enough to \w+/, "belong to": /\bbelongs? to\b/, "tường thuật câu hỏi Wh": /reported speech \(questions\)/, "find it": /\bfind it (easy|difficult) to\b/,
    "mệnh đề có giới từ": /defining relative clauses/, "because of": /\bbecause of\b/, "stop … from": /\bstop you from \w+ing\b/, "never … than": /\bthe best \w+ i've ever\b/ };
  Object.values(VIET_LAI).flatMap((v) => Object.values(v).map((c) => c.ct)).forEach((c) => { assert.ok(CT_SACH[c], `thêm cấu trúc “${c}” vào CT_SACH`); assert.ok(CT_SACH[c].test(S69), `cấu trúc “${c}” có trong sách Tiếng Anh 6–9`); });
  // từ ngoài sách Tiếng Anh 4–9 (câu gõ đáp án: chỉ cách viết đầu, cách con thấy ở lời chữa)
  const ngoai = new Set(DE.flatMap((b) => [...tuSach([b.note].concat(b.questions.flatMap((q) => [q.q, q.x].concat(q.o || [], q.ans ? [q.ans[0]] : [], chuSvg(q))), Object.values(b.passages).map((p) => p.text)).join(" | "))].filter((w) => !bien(w).some((x) => hoc.has(x)))));
  if (process.env.DO_HOC) console.log("Từ ngoài sách Tiếng Anh 4–9: " + [...ngoai].join(", "));
  [...ngoai].forEach((w) => assert.ok(NGOAI_SACH[w], `từ “${w}” không có trong sách Tiếng Anh 4–9 (đổi từ khác, hoặc ghi lí do ở NGOAI_SACH)`));
  Object.keys(NGOAI_SACH).forEach((w) => assert.ok(ngoai.has(w), `NGOAI_SACH ghi thừa “${w}”`));
  // không chép sách: chuỗi 8 từ không trùng chữ OCR của mọi cuốn
  const trang = SACH.map((f) => ({ id: path.basename(path.dirname(f)), s: [fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ").replace(/\|/g, "I")] }));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + khacChung(trang, 6, ALL).join("\n"));
  assert.deepEqual(khacChung(trang, 8, ALL), [], "chuỗi 8 từ trùng chữ của sách");
  console.log(`Đã so với chữ OCR của ${SACH.length} cuốn sách (OnUp-Book); ${tuHoi.length} từ được hỏi, ${Object.keys(CT_SACH).length} cấu trúc viết lại câu có trong sách Tiếng Anh 6–9; ${ngoai.size} từ ngoài sách Tiếng Anh 4–9 đã ghi lí do.`);
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: đề hỏng phải bị báo ---------- */
{
  const chep = (b) => JSON.parse(JSON.stringify(b)), LOI = [];
  const hong = (b, ten1, sua) => { const c = chep(b), e = chep(ev); sua(c.questions, c, e); LOI.push([`${b.id}: ${ten1}`, c, e]); };
  DE.forEach((b) => {
    b.questions.forEach((q, i) => {
      const k = i + 1;
      if (q.type === "mc") [1, 2, 3].forEach((j) => hong(b, `câu ${k} đổi đáp án với lựa chọn ${j}`, (qs) => { [qs[i].o[0], qs[i].o[j]] = [qs[i].o[j], qs[i].o[0]]; }));
      if (q.type === "tf") hong(b, `câu ${k} lật đáp án`, (qs) => { qs[i].a = !qs[i].a; });
      if (q.type === "fill") {
        hong(b, `câu ${k} đáp án sai chữ`, (qs) => { qs[i].ans[0] += "x"; }); hong(b, `câu ${k} thừa một cách viết`, (qs) => { qs[i].ans.push("is too long"); });
        if (q.ans.length > 1) hong(b, `câu ${k} thiếu một cách viết`, (qs) => { qs[i].ans.pop(); });
      }
      hong(b, `câu ${k} đổi mức`, (qs) => { qs[i].lv = (qs[i].lv % 3) + 1; }); hong(b, `câu ${k} đổi điểm`, (qs) => { qs[i].pt = 0.5; }); hong(b, `câu ${k} đổi chủ đề`, (qs) => { qs[i].topic = "Grammar"; });
      if (k < 40 && b.questions[i + 1].topic !== q.topic) hong(b, `đổi chỗ câu ${k} và câu ${k + 1}`, (qs) => { [qs[i], qs[i + 1]] = [qs[i + 1], qs[i]]; });
    });
    hong(b, "thiếu một câu", (qs) => qs.pop()); hong(b, "sai số phút", (qs, c) => { c.minutes = 60; }); hong(b, "không gắn kì thi", (qs, c, e) => { e.banks = e.banks.filter((x) => x !== b.id); });
    hong(b, "lời dặn thiếu câu", (qs, c) => { c.note = c.note.replace("Other provinces", "Some provinces"); }); hong(b, "đoạn thiếu chỗ trống", (qs, c) => { const p = qs[16].p; c.passages[p].text = c.passages[p].text.replace("(20) ___", "something"); });
    hong(b, "bài đọc đổi căn cứ", (qs, c) => { const p = qs[22].p, D = DOC[so(b)][24]; c.passages[p].text = c.passages[p].text.replace(D.co || D.nguoc, "Nothing here."); });
    hong(b, "hình đổi chữ", (qs) => { qs[14].svg = qs[14].svg.replace(/>[A-Z][A-Z ,!]+<\/text>/, ">OPEN</text>"); }); hong(b, "chữ trong hình quá nhỏ", (qs) => { qs[15].svg = qs[15].svg.replace(/font-size="\d+"/, 'font-size="12"'); });
    hong(b, "mục từ điển thiếu cụm", (qs, c) => { const p = qs[34].p; c.passages[p].text = c.passages[p].text.split("\n").slice(0, 2).join("\n"); });
    hong(b, "câu viết lại đổi câu gốc", (qs) => { qs[36].q = qs[36].q.replace(/\n(\w+)/, "\nNot $1"); }); hong(b, "hai câu cùng Unit", (qs) => { qs[5].topic = qs[4].topic; });
  });
  const lot = LOI.filter(([, c, e]) => { try { kiem(c, e); return true; } catch (x) { return false; } }).map(([t]) => t);
  assert.deepEqual(lot, [], "lỗi cài vào đề mà script không báo");
  // bộ dò lộ, dò trùng: câu cố ý viết sai phải bị bắt
  const a = DE[0].questions[28], b2 = Object.assign({}, DE[0].questions[5], { x: `This is ${a.ans[0]} for him.` }); ten.set(b2, "câu thử"); deOf.set(b2, DE[0]);
  assert.ok(doLo([a, b2]).length === 1, "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
  TRUONG.set(b2, [KHO9[0].questions[0].x + " " + KHO9[0].questions[1].x]); assert.ok(khacChung(KHAC, 8, [b2]).length > 0, "bộ dò phải bắt được chuỗi 8 từ chép của kho khác");
  ten.delete(b2); deOf.delete(b2);
  console.log(`Tự thử: ${LOI.length} lỗi cài vào các đề, script báo đủ.`);
}
console.log(`${DE.length} đề, ${ALL.length} câu; mỗi đề 16 Biết, 14 Hiểu, 10 Vận dụng; đáp án là lựa chọn dài nhất ở ${dai}, ngắn nhất ở ${ngan} câu trong ${ALL.filter((q) => q.type === "mc").length} câu nhiều lựa chọn.`);
console.log("TA9 VAO10 OK");
