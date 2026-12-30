/* Câu hỏi các đề Tiếng Anh lớp 6 có sẵn. Danh mục (tên, khối, môn, số phút, số câu): data/banks/index.js.
   App chỉ tải file này khi mở một đề trong đó. Dạng câu hỏi: xem đầu data/banks/index.js.
   Đề Tiếng Anh viết 100% tiếng Anh (CLAUDE.md, docs/KE-HOACH-NOI-DUNG.md mục 3): note, topic, lời dặn, câu hỏi, lựa chọn,
   đáp án, lời giải, đoạn đọc. tests/kiem-tra-de.js báo lỗi khi có chữ cái tiếng Việt. */
window.ONTAP_SEED_QUESTIONS = Object.assign(window.ONTAP_SEED_QUESTIONS || {}, {
  /* ---------- Tiếng Anh 6 · Kiểm tra cuối học kì I (Global Success 6, Unit 1–6) ----------
     Không có câu nghe. Câu tự soạn. Hai đề cùng các câu riêng của "ta6-ck1-ngau-nhien" bên dưới là kho của đề ngẫu nhiên
     (Phiên N5); mã đoạn đọc không trùng nhau trong cả kho. */
  "ta6-ck1-de1": {
    note: "Global Success 6, Units 1–6: My New School, My House, My Friends, My Neighbourhood, Natural Wonders of Viet Nam, Our Tet Holiday. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading.",
    passages: {
      "nam": {
        title: "Read the text. Then answer the questions.",
        text: "Hi! I'm Nam and I'm in grade 6. I live in a small village near a big river. My house isn't very big, but it has a nice garden with lots of flowers. My neighbourhood is quiet and the air is fresh. There are no big shops here, so we often go to the town to buy things. Every day, I ride my bike to school with my best friend, Hung. Every Tet, we go to Ha Long to visit my grandparents."
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the ending -s pronounced /s/?", o: ["desks", "rooms", "beds", "chairs"], x: "Desks ends in /ks/: /desks/. Rooms, beds and chairs end in the sound /z/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /ʌ/?", o: ["Monday", "art", "class", "father"], x: "Monday /ˈmʌndeɪ/ has the sound /ʌ/, like bus and study. Art, class and father have the sound /ɑː/.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "We often ___ football in the schoolyard at break time.", o: ["play", "do", "have", "study"], x: "We use play with ball sports: play football, play basketball. We do homework, have lessons and study subjects.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "fill", q: "Write the correct form of the verb in brackets. My sister ___ (not like) Maths, but she loves English.", ans: ["doesn't like", "does not like"], x: "Present simple, My sister = she. The negative is doesn't + verb: My sister doesn't like Maths.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "We use a ___ to draw circles in Maths lessons.", o: ["compass", "calculator", "pencil sharpener", "rubber"], x: "A compass is a tool for drawing circles. A calculator does sums, a pencil sharpener makes a pencil sharp and a rubber removes pencil marks.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "The bathroom is ___ the bedroom and the kitchen.", o: ["between", "next", "behind of", "in front"], x: "Between A and B means in the middle of A and B. Next needs to (next to), in front needs of (in front of), and behind has no of.", lv: 2 },
      { topic: "Unit 2 · My House", type: "mc", q: "There ___ two sofas and a TV in our living room.", o: ["are", "is", "am", "be"], x: "The noun after there is plural (two sofas), so we use There are.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "This is ___ bedroom. It's small but very tidy.", o: ["my sister's", "my sisters", "my sister", "sister's my"], x: "To show that something belongs to a person, add 's to the noun: my sister's bedroom = the bedroom of my sister.", lv: 2 },
      { topic: "Unit 2 · My House", type: "mc", q: "We wash the dishes in the ___ in the kitchen.", o: ["sink", "sofa", "wardrobe", "bed"], x: "A sink has a tap, and we wash dishes in it. We sit on a sofa, keep clothes in a wardrobe and sleep in a bed.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Lan gives her new pencils to a girl in her class who doesn't have any. She is very ___.", o: ["kind", "shy", "funny", "active"], x: "A kind person is nice to other people and helps them.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Minh makes toys from old boxes and paints beautiful pictures. He is ___.", o: ["creative", "shy", "funny", "active"], x: "A creative person makes new and beautiful things, like toys and pictures.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "– What ___ your brother ___ at the moment? – He's feeding the cat in the kitchen.", o: ["is / doing", "does / do", "did / do", "are / doing"], x: "At the moment shows an action happening now, so we use the present continuous. Your brother = he: What is he doing?", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "fill", q: "Write the correct form of the verb in brackets. Look! The children ___ (play) in the schoolyard.", ans: ["are playing", "'re playing"], x: "Look! means it is happening now, so we use the present continuous: are + V-ing → are playing.", lv: 2 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "My aunt's town is small and green, and the streets are quiet. It is ___ than Ha Noi.", o: ["more peaceful", "peacefuler", "peaceful", "most peaceful"], x: "Peaceful is a long adjective, so the comparative is more + adjective + than: more peaceful than.", lv: 2 },
      { topic: "Unit 4 · My Neighbourhood", type: "fill", q: "Write the comparative form of the adjective in brackets. Our classroom is next to the playground, so it is ___ (noisy) than the library.", ans: ["noisier"], x: "Noisy ends in -y: change y to i and add -er: noisier.", lv: 3 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "You can see a lot of paintings at the ___.", o: ["art gallery", "railway station", "square", "temple"], x: "An art gallery is a place that shows paintings. You take a train at a railway station, a square is an open place in a town, and people pray at a temple.", lv: 1 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "mc", q: "You ___ swim in this river. The water is very deep and fast.", o: ["mustn't", "must", "can", "should"], x: "Mustn't means it is not allowed because it is dangerous. The water is deep and fast, so you mustn't swim here.", lv: 3 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "mc", q: "We are going to spend all day on a sunny beach, so we must bring some ___.", o: ["suncream", "plaster", "sleeping bag", "scissors"], x: "Suncream protects your skin from the hot sun.", lv: 1 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "mc", q: "How ___ water do we need for our trip?", o: ["much", "many", "a", "any"], x: "Water is uncountable, so we ask How much water…? How many goes with plural nouns: How many bottles…?", lv: 2 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "It's New Year's Eve, but you ___ stay up too late. You need to get up early on the first morning of Tet.", o: ["shouldn't", "should", "must", "aren't"], x: "Shouldn't gives advice not to do something. You need to get up early, so staying up too late is not a good idea.", lv: 2 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "There aren't ___ peach flowers at the market today.", o: ["any", "some", "a", "an"], x: "In a negative sentence with a plural noun, we use any. Some is for positive sentences; a and an go with singular nouns.", lv: 2 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "At Tet, all the family members come home and have a big family ___.", o: ["gathering", "firework", "wish", "furniture"], x: "A family gathering is a time when all the family members meet and spend time together.", lv: 1 },
      { topic: "Reading", type: "mc", q: "Where does Nam live?", o: ["In a small village", "In a big city", "In a flat in the town", "In Ha Long"], x: "The text says: I live in a small village near a big river. Ha Long is where Nam's grandparents live.", lv: 1, p: "nam" },
      { topic: "Reading", type: "tf", q: "There are many big shops in Nam's neighbourhood.", a: false, x: "False. The text says: There are no big shops here. That is why Nam's family often goes to the town to buy things.", lv: 2, p: "nam" },
      { topic: "Reading", type: "mc", q: "What does Nam's family do every Tet?", o: ["They go to Ha Long to visit Nam's grandparents.", "They stay at home in the village.", "They go shopping in the town.", "They ride bikes with Hung."], x: "The last sentence says: Every Tet, we go to Ha Long to visit my grandparents.", lv: 2, p: "nam" },
    ]
  },

  /* Đề 2 (Phiên N5): cùng phạm vi và cấu trúc như đề 1 (Pronunciation, các Unit, Reading), chia đúng theo ma trận của đề ngẫu
     nhiên: 10 Biết, 8 Hiểu, 7 Vận dụng (đề 1 có 10 – 12 – 3, nên đề 2 có câu Vận dụng ở mọi Unit và Reading: sắp xếp câu, chia
     động từ, so sánh hơn, must/mustn't, should/shouldn't, suy luận từ đoạn đọc). */
  "ta6-ck1-de2": {
    note: "Global Success 6, Units 1–6: My New School, My House, My Friends, My Neighbourhood, Natural Wonders of Viet Nam, Our Tet Holiday. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading.",
    passages: {
      "phuong": {
        title: "Read the text. Then answer the questions.",
        text: "My name is Phuong. I live in a small town near Trang An. Trang An is famous for its mountains, rivers and caves. My uncle has a small boat. Every day, he takes tourists along the river and through the caves. Some caves are long and narrow, so the boat moves very slowly. Tourists love the trip because the air is fresh and the views are beautiful. My best friend Linh wants to come on the boat with me on Sunday. She is very excited because it's her first boat trip!"
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /iː/?", o: ["street", "village", "building", "historic"], x: "Street /striːt/ has the long sound /iː/, like sea and meet. Village, building and historic only have the short sound /ɪ/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the ending -s pronounced /z/?", o: ["sofas", "carpets", "clocks", "cups"], x: "After a vowel sound, the ending -s is pronounced /z/: sofas /ˈsəʊfəz/. Carpets, clocks and cups end in the sounds /t/, /k/ and /p/, so their -s is pronounced /s/.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "A ___ is a person in the same class as you.", o: ["classmate", "teacher", "neighbour", "pen friend"], x: "A classmate is a person in your class. A teacher teaches the class, a neighbour lives near you and a pen friend is a friend you write to.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "fill", q: "Write the correct form of the verb in brackets. My cousin ___ (study) at a boarding school in Ha Noi.", ans: ["studies"], x: "Present simple, my cousin = he or she. Study ends in a consonant + y, so we change y to i and add -es: studies.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "order", q: "Put the words in the correct order.", o: ["Lan", "never", "eats", "sweets", "before dinner."], x: "Adverbs of frequency (always, usually, often, never…) go before the main verb: Lan never eats sweets before dinner.", lv: 3 },
      { topic: "Unit 2 · My House", type: "mc", q: "My shoes are ___ the bed. They are on the floor, below the bed.", o: ["under", "on", "behind", "between"], x: "Under means below something. My shoes are on the floor below the bed, so they are under the bed.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "Choose the odd one out.", o: ["lamp", "hall", "kitchen", "living room"], x: "A hall, a kitchen and a living room are rooms in a house. A lamp is a thing in a room.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "My uncle has a new car. The red car in front of our house is ___ car.", o: ["my uncle's", "my uncles", "my uncle", "uncle's my"], x: "To show that something belongs to a person, add 's to the noun: my uncle's car = the car of my uncle.", lv: 2 },
      { topic: "Unit 2 · My House", type: "order", q: "Put the words in the correct order.", o: ["Is", "there", "a TV", "in", "your bedroom?"], x: "A question with there and a singular noun: Is there a + noun …? → Is there a TV in your bedroom?", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Choose the odd one out.", o: ["friendly", "foot", "shoulder", "cheek"], x: "A foot, a shoulder and a cheek are parts of the body. Friendly describes what a person is like.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Be quiet! The baby ___ in the next room.", o: ["is sleeping", "sleeps", "are sleeping", "sleep"], x: "Be quiet! shows that it is happening now, so we use the present continuous. The baby = it, so we use is: is sleeping.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "match", q: "Match the words with their meanings.", l: ["careful", "hard-working", "confident"], r: ["checking your work so you don't make mistakes", "spending a lot of time and effort on your work", "not afraid to speak in front of people", "making people laugh"], x: "A careful person checks things and doesn't make mistakes. A hard-working person puts a lot of time and effort into work. A confident person isn't afraid to speak in front of people. Making people laugh means funny.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "fill", q: "Write the correct form of the verb in brackets. Duc and Minh ___ (not watch) TV now. They are doing their homework in their room.", ans: ["aren't watching", "are not watching", "'re not watching"], x: "Now shows an action happening at the moment, so we use the present continuous. Duc and Minh = they: aren't + V-ing → aren't watching.", lv: 3 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "The market is very ___ at the weekend. There are lots of people there.", o: ["crowded", "quiet", "peaceful", "boring"], x: "Crowded means full of people. Quiet and peaceful are the opposite, and boring means not interesting.", lv: 1 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "The new road is ___ than the old one. Now two buses can go side by side.", o: ["wider", "more wide", "widder", "widest"], x: "Wide is a short adjective ending in -e, so we just add -r: wider than.", lv: 2 },
      { topic: "Unit 4 · My Neighbourhood", type: "fill", q: "Write the comparative form of the adjective in brackets. The buildings in my city are ___ (modern) than the buildings in my grandparents' village.", ans: ["more modern"], x: "Modern has two syllables and doesn't end in -y, so we use more + adjective + than: more modern than.", lv: 3 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "mc", q: "There are lots of tall trees, birds and monkeys in this ___.", o: ["forest", "desert", "beach", "bay"], x: "A forest is a large area with lots of trees, and many animals live there. Deserts, beaches and bays don't have lots of trees.", lv: 1 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "mc", q: "There ___ much fresh water on the small island, so visitors must bring their own.", o: ["isn't", "aren't", "is", "are"], x: "Water is uncountable, so we use there is or there isn't. Visitors must bring their own water, so the sentence is negative: There isn't much fresh water.", lv: 2 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "fill", q: "Fill in the blank with must or mustn't. This cave is very dark and the path is wet. You ___ go inside without a guide.", ans: ["mustn't", "must not"], x: "Mustn't means it is not allowed. Going into a dark cave alone is dangerous, so you mustn't go inside without a guide.", lv: 3 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "On New Year's Eve, we watch ___ in the sky at midnight.", o: ["fireworks", "peach flowers", "lucky money", "banh chung"], x: "Fireworks are colourful lights in the night sky. People watch fireworks at midnight on New Year's Eve.", lv: 1 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "Tet is a time for family. You ___ visit your grandparents and wish them a happy new year.", o: ["should", "shouldn't", "mustn't", "don't"], x: "Should gives advice to do a good thing. Visiting your grandparents at Tet is a good thing, so you should visit them.", lv: 2 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "Ngoc's grandma says: “Don't sweep the floor on the first day of Tet.” What does she mean?", o: ["Ngoc shouldn't sweep the floor on the first day of Tet.", "Ngoc should sweep the floor on the first day of Tet.", "Ngoc must clean the floor every day at Tet.", "Ngoc can sweep the floor on the first day of Tet."], x: "Don't … tells us not to do something. We can give the same advice with shouldn't: Ngoc shouldn't sweep the floor on the first day of Tet.", lv: 3 },
      { topic: "Reading", type: "mc", q: "What does Phuong's uncle do every day?", o: ["He takes tourists along the river and through the caves.", "He teaches at Phuong's school.", "He sells fish at the market.", "He climbs the mountains with tourists."], x: "The text says: Every day, he takes tourists along the river and through the caves.", lv: 1, p: "phuong" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Phuong lives in a big city.", "Trang An is famous for its mountains, rivers and caves.", "Tourists enjoy the fresh air and the beautiful views.", "Linh often goes on boat trips."], a: [false, true, true, false], x: "a) False: Phuong lives in a small town. b) True: the text says so. c) True: tourists love the trip because the air is fresh and the views are beautiful. d) False: it's her first boat trip.", lv: 2, p: "phuong" },
      { topic: "Reading", type: "mc", q: "Today is Friday. When is Linh's first boat trip?", o: ["In two days", "Tomorrow", "Today", "In three days"], x: "Linh's first boat trip is on Sunday. Friday → Saturday → Sunday, so it is in two days.", lv: 3, p: "phuong" }
    ]
  },

  /* ---------- Tiếng Anh 6 · Đề ngẫu nhiên cuối học kì I: câu riêng của ngân hàng (Phiên N5) ----------
     Kho câu của đề ngẫu nhiên = 29 câu dưới đây (Phiên BS4-9-hk1-ta thêm 3 câu cuối để Unit 4, 5, 6 mỗi Unit có 10 câu chấm tự động cho
     đề “Ôn chủ đề”) + 50 câu của hai đề cố định ở trên (mọi câu có lv). Ma trận trong
     data/banks/index.js: mỗi lần rút 25 câu, 10 Biết, 8 Hiểu, 7 Vận dụng; mỗi Unit 3–4 câu như đề 1, Pronunciation 2 câu,
     Reading 3 câu; ô (chủ đề, mức) nào cũng có ít nhất gấp đôi số câu ô đó rút. Câu riêng chỉ nằm ở ô ma trận có rút câu: thêm
     câu Vận dụng (sắp xếp câu, so sánh hơn, should/shouldn't), câu Biết của Unit 3, cùng hai đoạn đọc, mỗi đoạn 3 câu đủ ba mức.
     Câu ở hai ô khác nhau có thể cùng được rút vào một đề, nên đề bài, đoạn đọc, lời giải không ghi sẵn đáp án của câu khác trong
     kho. Câu và đoạn văn tự soạn. */
  "ta6-ck1-ngau-nhien": {
    note: "Global Success 6, Units 1–6, like Test 1 and Test 2. No listening (practise listening in IOE 6).",
    passages: {
      "tom": {
        title: "Read the text. Then answer the questions.",
        text: "Hi, I'm Tom. I'm from Australia, but now my family lives in Hoi An. Our house is old and beautiful. It has yellow walls and a small garden with a lemon tree. In the evening, I often walk along the river with my sister. The streets here are narrow, and there aren't many cars, so my new neighbourhood is quieter than my old one in Sydney. My new school is ten minutes away by bike. I go to school with Khoa. He's in my class. He is very nice to me, and he helps me with my Vietnamese."
      },
      "mai": {
        title: "Read the text. Then answer the questions.",
        text: "It's two days before Tet, and Mai's family is very busy. Her father is at the flower market. He is buying peach flowers. Her mother is cooking in the kitchen. Mai and her brother are cleaning the living room. Mai's best friend, Hoa, is at Mai's house, too. She is helping them decorate it. Hoa is very good with her hands. She can make beautiful paper flowers. On the first day of Tet, Mai's family always visits their grandparents in the countryside."
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /d/?", o: ["island", "boat", "mountain", "waterfall"], x: "Island /ˈaɪlənd/ ends with the sound /d/. Boat, mountain and waterfall have the sound /t/, not /d/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /ʃ/?", o: ["sugar", "sweets", "celebrate", "rice"], x: "The letter s in sugar is pronounced /ʃ/, like sh in shop. Sweets, celebrate and rice have the sound /s/.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Choose the odd one out.", o: ["exercise", "football", "basketball", "the piano"], x: "We play football, basketball and the piano, but we do exercise.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "match", q: "Match the questions with the answers.", l: ["What subjects do you have today?", "Who do you sit next to in class?", "Do you like your new school?"], r: ["We have Maths, English and Science.", "My best friend, Duong.", "Yes, I do. It's great!", "It's on the second floor."], x: "What subjects…? → a list of subjects. Who…? → a person: My best friend, Duong. Do you like…? → Yes, I do. It's on the second floor answers a Where question.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "order", q: "Put the words in the correct order.", o: ["What time", "does", "your school", "start", "in the morning?"], x: "A question in the present simple: What time + does + your school (= it) + verb …? → What time does your school start in the morning?", lv: 3 },
      { topic: "Unit 2 · My House", type: "mc", q: "We keep clothes and small things in a ___. It's a piece of furniture with drawers.", o: ["chest of drawers", "sofa", "dishwasher", "lamp"], x: "A chest of drawers has drawers for clothes and small things. We sit on a sofa, a dishwasher washes dishes and a lamp gives light.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "In my house, the living room is next to the kitchen, and the kitchen is next to the bathroom. So the kitchen is ___ the living room and the bathroom.", o: ["between", "behind", "under", "in front of"], x: "The kitchen is in the middle: the living room is on one side and the bathroom is on the other side. So the kitchen is between them.", lv: 2 },
      { topic: "Unit 2 · My House", type: "order", q: "Put the words in the correct order.", o: ["The bookshelf", "is", "next to", "the window", "in my bedroom."], x: "Thing + is + place: The bookshelf is next to the window in my bedroom.", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Which word can describe hair?", o: ["curly", "round", "tall", "shy"], x: "We say curly hair. We use round for a face, tall for a person and shy for personality.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Thu plays badminton every afternoon and swims at the weekend. She is very ___.", o: ["sporty", "shy", "funny", "caring"], x: "Thu plays badminton and swims a lot, so she likes doing sports: she is sporty.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "order", q: "Put the words in the correct order.", o: ["What", "does", "your best friend", "look like?"], x: "To ask about appearance, we say What does + he or she + look like? → What does your best friend look like?", lv: 3 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "A ___ is a very big and important church. Many tourists visit the old one in the centre of Ha Noi.", o: ["cathedral", "workshop", "suburb", "railway station"], x: "A cathedral is a very big and important church.", lv: 1 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "– Excuse me. Where is the museum, please? – ___", o: ["Cross the road and turn left. It's next to the park.", "It's very old and interesting.", "Yes, there is a museum here.", "I go there by bus every day."], x: "Where is…? asks for the way to a place, so the answer gives directions: Cross the road and turn left. It's next to the park.", lv: 2 },
      { topic: "Unit 4 · My Neighbourhood", type: "mc", q: "My street has a lot of cars, motorbikes and buses. Minh's street only has a few bikes. Choose the correct sentence.", o: ["My street is busier than Minh's street.", "Minh's street is busier than my street.", "My street is quieter than Minh's street.", "Minh's street is more busy than my street."], x: "My street has more traffic, so it is busier. Busy ends in -y: change y to i and add -er → busier. Minh's street is quieter.", lv: 3 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "fill", q: "Fill in the blank with one word. When you go hiking, you carry your food and water in a ___ on your back.", ans: ["backpack", "rucksack"], x: "A backpack is a bag that you carry on your back when you go hiking or camping.", lv: 1 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "mc", q: "Which noun is uncountable?", o: ["sand", "beach", "island", "cave"], x: "We can't count sand: we say some sand, not a sand or two sands. Beach, island and cave are countable: a beach, two islands, three caves.", lv: 2 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "order", q: "Put the words in the correct order.", o: ["We", "must", "stay", "with our group", "in the cave."], x: "Must means it is necessary. The cave is big and dark, so we must stay with our group in the cave.", lv: 3 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "At Tet, people often eat ___. It is a square cake made of sticky rice, pork and green beans.", o: ["banh chung", "spring rolls", "noodles", "bread"], x: "Banh chung is the square sticky rice cake of Tet. Many families make it before Tet. Spring rolls, noodles and bread are not square cakes.", lv: 1 },
      { topic: "Unit 6 · Our Tet Holiday", type: "match", q: "Match the words with their meanings.", l: ["relatives", "furniture", "peach flowers"], r: ["people in your family, like aunts, uncles and cousins", "things like tables, chairs and beds in a house", "pink flowers that many families put in their homes at Tet", "the first day of the week"], x: "Relatives are people in your family. Furniture is things like tables, chairs and beds. Many families put peach flowers in their homes at Tet.", lv: 2 },
      { topic: "Unit 6 · Our Tet Holiday", type: "fill", q: "Fill in the blank with should or shouldn't. Tet is a happy time. Children ___ cry or say bad words at Tet.", ans: ["shouldn't", "should not"], x: "Shouldn't gives advice not to do something. People want a happy new year, so children shouldn't cry or say bad words at Tet.", lv: 3 },
      { topic: "Reading", type: "mc", q: "Where is Tom from?", o: ["Australia", "Viet Nam", "Hoi An", "America"], x: "The text says: I'm from Australia. Now his family lives in Hoi An, in Viet Nam.", lv: 1, p: "tom" },
      { topic: "Reading", type: "tf", q: "There are a lot of cars in the streets near Tom's house.", a: false, x: "False. The text says: The streets here are narrow, and there aren't many cars.", lv: 2, p: "tom" },
      { topic: "Reading", type: "mc", q: "What is the best title for the text?", o: ["My new life in Hoi An", "A trip to Australia", "My favourite school subject", "Shopping in Sydney"], x: "The text is about Tom's new house, neighbourhood and school in Hoi An. So the best title is My new life in Hoi An.", lv: 3, p: "tom" },
      { topic: "Reading", type: "mc", q: "Where is Mai's father now?", o: ["At the flower market", "In the kitchen", "In the living room", "At Hoa's house"], x: "The text says: Her father is at the flower market. He is buying peach flowers.", lv: 1, p: "mai" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Mai's family is getting ready for Tet.", "Mai's mother is at the flower market.", "Mai and her brother are cleaning the kitchen.", "Mai's family visits their grandparents on the first day of Tet."], a: [true, false, false, true], x: "a) True: it's two days before Tet, and the family is very busy. b) False: her father is at the flower market; her mother is in the kitchen. c) False: they are cleaning the living room. d) True: the text says so.", lv: 2, p: "mai" },
      { topic: "Reading", type: "mc", q: "How can Hoa help Mai's family decorate the house?", o: ["She can make paper flowers for it.", "She can buy peach flowers.", "She can cook in the kitchen.", "She can clean the living room."], x: "Hoa is helping them decorate the house, and she can make beautiful paper flowers. So she can make paper flowers to decorate the house.", lv: 3, p: "mai" },
      { topic: "Unit 4 · My Neighbourhood", type: "order", q: "Put the sentences in the correct order.",
        o: ["Nick: Excuse me. Is the old temple in this street?", "Linh: No, it isn't. It's in Rose Street.", "Nick: How can I get to Rose Street?", "Linh: Go straight and take the second turning on the left.", "Nick: OK, the second turning on the left. Thanks a lot!"],
        x: "Nick asks about the temple, and then he asks the way to Rose Street. Linh tells him the way, and he says Thanks a lot!", lv: 2 },
      { topic: "Unit 5 · Natural Wonders of Viet Nam", type: "tf4", q: "Read the sign at Blue Cave: “1. Be quiet. 2. Don't touch the rocks. 3. Wear strong shoes. 4. No food or drink in the cave.” Is each sentence true or false?",
        o: ["Visitors must be quiet.", "Visitors mustn't touch the rocks.", "Visitors must take off their shoes.", "Visitors can have lunch in the cave."],
        a: [true, true, false, false],
        x: "a) True: Be quiet = you must be quiet. b) True: Don't touch = you mustn't touch. c) False: visitors must wear strong shoes. d) False: visitors mustn't eat or drink in the cave.", lv: 3 },
      { topic: "Unit 6 · Our Tet Holiday", type: "mc", q: "Tom is from Britain. He is going to visit a Vietnamese family at Tet. Which is good advice for him?",
        o: ["You should bring some fruit for the family.", "You should ask the children for lucky money.", "You shouldn't talk to the grandparents.", "You should break something for good luck."],
        x: "A small present makes the family happy. Asking for lucky money and breaking things are not good at Tet, so Tom shouldn't do them.", lv: 3 }
    ]
  },

  /* ---------- Tiếng Anh 6 · Kiểm tra giữa học kì I (Global Success 6, Unit 1–3) ----------
     Phạm vi ghi ở note. Không có câu nghe. Câu và đoạn văn tự soạn. Đề 1 có mức độ từ Phiên TA1 (12 – 10 – 3); hai đề cùng các
     câu riêng của "ta6-gk1-ngau-nhien" bên dưới là kho của đề ngẫu nhiên (Phiên N25b); mã đoạn đọc không trùng nhau trong cả kho. */
  "ta6-gk1-de1": {
    note: "Global Success 6, Units 1–3: My New School, My House, My Friends. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading.",
    passages: {
      "linh": {
        title: "Read the text. Then answer the questions.",
        text: "My name is Linh. I'm in grade 6 at Hoa Binh School. My school is big. It has a library, a computer room and a swimming pool. I have lessons from Monday to Friday. My favourite subject is Science. My best friend, Ha, sits next to me in class. She is tall and has short black hair. She is clever and very kind. This Sunday, we are going to the library together."
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /ɑː/?", o: ["smart", "lunch", "lamp", "table"], x: "Smart /smɑːt/ has the sound /ɑː/. Lunch has /ʌ/, lamp has /æ/ and table has /eɪ/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the ending -s pronounced /s/?", o: ["desks", "rooms", "sofas", "kitchens"], x: "After the sound /k/, the ending -s is pronounced /s/: desks. Rooms, sofas and kitchens end in /z/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the letter u pronounced /ʌ/?", o: ["study", "pupil", "put", "busy"], x: "Study /ˈstʌdi/ has the sound /ʌ/. The letter u is /juː/ in pupil, /ʊ/ in put and /ɪ/ in busy.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "My brother ___ exercise in the park every morning.", o: ["does", "plays", "has", "studies"], x: "We say do exercise. We play sports and music (play football, play the piano), have lessons and study subjects. My brother = he, so do → does.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "fill", q: "Write the correct form of the verb in brackets. Mai usually ___ (go) to school by bike.", ans: ["goes"], x: "Present simple, Mai = she, so go → goes: Mai usually goes to school by bike.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "fill", q: "Write the correct form of the verb in brackets. Phong and Duy ___ (not have) lessons on Saturday.", ans: ["don't have", "do not have"], x: "Phong and Duy = they. The negative in the present simple is don't + verb: don't have.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Choose the correct sentence.", o: ["Nam never goes to school late.", "Nam goes never to school late.", "Nam goes to never school late.", "Never Nam goes to school late."], x: "Adverbs of frequency (always, usually, often, sometimes, never) go before the main verb: Nam never goes to school late.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "I need a ___ to draw a straight line.", o: ["ruler", "rubber", "calculator", "pencil case"], x: "A ruler is a long flat tool for drawing straight lines. A rubber removes pencil marks, a calculator does sums and a pencil case holds pens and pencils.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "My cousin goes to a ___. She sleeps at school with her classmates and only comes home in the holidays.", o: ["boarding school", "primary school", "swimming pool", "school garden"], x: "At a boarding school, students study and live at school. A primary school is for younger children, and a swimming pool and a school garden are places at a school, not schools.", lv: 1 },
      { topic: "Unit 2 · My House", type: "fill", q: "Write the correct form of the verb in brackets. There ___ (not be) any posters in my bedroom.", ans: ["aren't", "are not"], x: "Any posters is plural, so we use there are. The negative is there aren't.", lv: 2 },
      { topic: "Unit 2 · My House", type: "mc", q: "The clock is ___ the wall, above the TV.", o: ["on", "in", "under", "between"], x: "A clock or a picture hangs on the wall. On means touching the surface.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "We take a shower and brush our teeth in the ___.", o: ["bathroom", "kitchen", "hall", "living room"], x: "We take a shower and wash in the bathroom. We cook in the kitchen and watch TV in the living room.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "We keep food and drinks cold in the ___.", o: ["fridge", "dishwasher", "wardrobe", "chest of drawers"], x: "A fridge keeps food and drinks cold. A dishwasher washes dishes, a wardrobe is for clothes and a chest of drawers has drawers for small things.", lv: 1 },
      { topic: "Unit 2 · My House", type: "fill", q: "Write the possessive form of the noun in brackets. This is ___ (Nam) bedroom. It's next to his parents' bedroom.", ans: ["Nam's"], x: "To show that something belongs to a person, add 's to the name: Nam's bedroom.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "Mr Long's family lives in a ___ near the rice fields. It has a big garden with mango trees and a fish pond.", o: ["country house", "town house", "flat", "living room"], x: "A country house is a house in the countryside, often with a big garden. A town house is in a town, a flat is in a tall building, and a living room is a room, not a house.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "My best friend has ___ hair and big black eyes.", o: ["long black", "black long", "longs black", "black longs"], x: "Length (long) comes before colour (black). Adjectives never take -s: long black hair.", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Lan ___ a round face and short hair.", o: ["has", "is", "have", "are"], x: "To describe a face or hair, we use have/has + noun. Lan = she, so we use has.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "My uncle tells jokes all the time. We love him because he's so ___.", o: ["funny", "shy", "careful", "hard-working"], x: "A funny person tells jokes and makes people laugh.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Phong is ___. He isn't afraid to speak in front of the class.", o: ["confident", "shy", "careful", "active"], x: "A confident person isn't afraid to speak in front of people. Shy is the opposite.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "fill", q: "Write the correct form of the verb in brackets. Lan usually plays badminton after school, but at the moment she ___ (help) her mum in the kitchen.", ans: ["is helping", "'s helping"], x: "At the moment shows an action happening now, so we use the present continuous. Lan = she: is + V-ing → is helping. Usually … after school is something that often happens, so it uses the present simple.", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "– What does your sister look like? – ___", o: ["She's tall and has long hair.", "She likes reading books.", "She's fine, thank you.", "She's in the library."], x: "What does … look like? asks about appearance, so the answer describes her: She's tall and has long hair.", lv: 2 },
      { topic: "Reading", type: "mc", q: "What is Linh's favourite subject?", o: ["Science", "Maths", "English", "Art"], x: "The text says: My favourite subject is Science.", lv: 1, p: "linh" },
      { topic: "Reading", type: "tf", q: "Linh's school doesn't have a swimming pool.", a: false, x: "False. The text says: It has a library, a computer room and a swimming pool. So Linh's school has a swimming pool.", lv: 2, p: "linh" },
      { topic: "Reading", type: "mc", q: "What does Ha look like?", o: ["She is tall and has short black hair.", "She is short and has curly hair.", "She is clever and very kind.", "She sits next to Linh in class."], x: "What does Ha look like? asks about appearance. The text says: She is tall and has short black hair. She is clever and very kind describes her character, not her appearance.", lv: 3, p: "linh" },
      { topic: "Reading", type: "mc", q: "What are Linh and Ha doing this Sunday?", o: ["Going to the library together", "Having lessons at school", "Swimming in the school pool", "Visiting Linh's grandparents"], x: "The last sentence says: This Sunday, we are going to the library together.", lv: 2, p: "linh" }
    ]
  },
  /* Đề 2 (Phiên N25b): cùng Unit 1–3, cấu trúc như đề 1 (Pronunciation 3, mỗi Unit 6, Reading 4 với một đoạn đọc), chia đúng
     theo ma trận của đề ngẫu nhiên (10 Biết, 8 Hiểu, 7 Vận dụng; ma trận ở data/banks/index.js). Đề 1 ít câu Vận dụng (12 – 10 – 3)
     nên Đề 2 và câu riêng bù các ô Vận dụng (Rút ra N5). Câu ở hai ô khác nhau của ma trận có thể cùng được rút vào một đề, nên
     đề bài, các lựa chọn, lời giải không ghi sẵn đáp án của câu khác trong kho (fridge, bathroom, ruler, funny, confident, long
     black… là đáp án của đề 1). Cách xếp mức như đề 1: từ vựng, dạng động từ đơn giản là Biết; chọn từ, dạng đúng theo ngữ cảnh,
     hỏi – đáp, nghĩa của từ là Hiểu; sắp xếp từ thành câu, tìm lỗi, chọn hiện tại đơn hay hiện tại tiếp diễn, câu đúng theo tình
     huống, suy luận từ bài đọc là Vận dụng. */
  "ta6-gk1-de2": {
    note: "Global Success 6, Units 1–3: My New School, My House, My Friends. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading.",
    passages: {
      "duc": {
        title: "Read the text. Then answer the questions.",
        text: "Hi, I'm Duc. I live with my parents and my little sister in a town house in Da Nang. Our house has two floors. Downstairs, there is a living room, a kitchen and a bathroom. My bedroom is upstairs, next to my sister's room. There is a big window in my bedroom, so it's very bright. My desk is under the window and my bookshelf is behind the door. I love my room because I can see the sea from the window. Every afternoon, my friend Khoa comes to my house and we do our homework together."
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /ʌ/?", o: ["brother", "farm", "class", "park"], x: "Brother /ˈbrʌðə/ has the sound /ʌ/, like lunch and Sunday. Farm, class and park have the sound /ɑː/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the ending -s pronounced /z/?", o: ["chairs", "books", "cats", "maps"], x: "After a voiced sound like /r/, the ending -s is pronounced /z/: chairs. Books, cats and maps end in /k/, /t/ and /p/, so their -s is /s/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the letter a pronounced /ɑː/?", o: ["bath", "cat", "cake", "many"], x: "Bath /bɑːθ/ has the sound /ɑː/, like father and class. The letter a is /æ/ in cat, /eɪ/ in cake and /e/ in many.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "In ___ lessons, we draw and paint pictures.", o: ["Art", "History", "Geography", "Maths"], x: "In Art lessons, students draw and paint. History is about the past, Geography is about countries and places, and Maths is about numbers.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "I write new words in my ___ to learn them at home.", o: ["notebook", "lunch box", "school bag", "pencil case"], x: "A notebook is a book with empty pages for writing. A lunch box holds food, a school bag holds books and a pencil case holds pens and pencils.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "___ your father ___ to work by car?", o: ["Does / go", "Do / goes", "Does / goes", "Is / go"], x: "Your father = he. A present simple question with he uses Does + the base verb: Does your father go to work by car?", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Hoa ___ goes to school by bus. She goes by bike every day.", o: ["never", "always", "usually", "often"], x: "She goes by bike every day, so she doesn't go by bus at all: never.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "order", q: "Put the words in the correct order.", o: ["Do", "you", "have", "Maths", "today?"], x: "A present simple question: Do + subject + verb + object + time: Do you have Maths today?", lv: 3 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Which part of the sentence is wrong? “My brother usually play football after school.”", o: ["play", "usually", "after school", "My brother"], x: "My brother = he, so the verb needs -s in the present simple: My brother usually plays football after school.", lv: 3 },
      { topic: "Unit 2 · My House", type: "mc", q: "Mum is cooking dinner on the ___ in the kitchen.", o: ["cooker", "sofa", "shower", "wardrobe"], x: "We cook food on a cooker. We sit on a sofa, wash under a shower and keep clothes in a wardrobe.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "We keep bowls, plates and chopsticks in the ___ in the kitchen.", o: ["cupboard", "shower", "sofa", "bed"], x: "A cupboard has shelves and doors, and we keep bowls and plates in it. We wash under a shower, sit on a sofa and sleep in a bed.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "The cat is sleeping ___ the table, so you can't see it.", o: ["under", "on", "in", "next"], x: "Under means below something. The cat is under the table, so it is hidden. Next needs to: next to.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "Choose the correct sentence.", o: ["There are some books on the bookshelf.", "There is some books on the bookshelf.", "There are a book on the bookshelf.", "There is a books on the bookshelf."], x: "Books is plural, so we use There are. With a singular noun we say There is a book.", lv: 2 },
      { topic: "Unit 2 · My House", type: "order", q: "Put the words in the correct order.", o: ["There are", "four chairs", "around", "the table."], x: "There are + plural noun + place: There are four chairs around the table.", lv: 3 },
      { topic: "Unit 2 · My House", type: "mc", q: "Minh's house has three bedrooms and two bathrooms. Which sentence is correct?", o: ["There are three bedrooms in Minh's house.", "There is three bedrooms in Minh's house.", "Minh's house has two bathroom.", "There are two bathroom in Minh's house."], x: "Three bedrooms is plural, so we use There are. Plural nouns need -s: two bathrooms.", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Mai has a small nose and a big ___. She smiles a lot.", o: ["mouth", "arm", "leg", "foot"], x: "We smile with our mouth. Arms, legs and feet are not on the face.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "When my little brother is ill, my sister stays with him and looks after him. She's very ___.", o: ["caring", "shy", "active", "clever"], x: "A caring person looks after other people and thinks about their feelings.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Look at Phong! He ___ a kite in the park.", o: ["is flying", "flies", "fly", "are flying"], x: "Look! means it is happening now, so we use the present continuous. Phong = he, so we use is + V-ing: is flying.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "– ___ – He's friendly and clever.", o: ["What is your brother like?", "What does your brother look like?", "How old is your brother?", "What does your brother like?"], x: "What is he like? asks about personality, so the answer is friendly and clever. What does he look like? asks about appearance, and What does he like? asks about things he enjoys.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "fill", q: "Write the correct form of the verb in brackets. Mai and I can't play with you now. We ___ (wash) the dishes.", ans: ["are washing", "'re washing"], x: "Now shows the action is happening at the moment, so we use the present continuous. Mai and I = we, so we use are + V-ing: are washing.", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "order", q: "Put the words in the correct order.", o: ["Is", "Minh", "doing", "his homework", "now?"], x: "A present continuous question: Is + subject + V-ing + object + now: Is Minh doing his homework now?", lv: 3 },
      { topic: "Reading", type: "mc", q: "Where does Duc live?", o: ["In a town house in Da Nang", "In a flat in Ha Noi", "In a small house near a river", "In a village in the mountains"], x: "The text says: I live with my parents and my little sister in a town house in Da Nang.", lv: 1, p: "duc" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Duc lives in Da Nang with his family.", "Duc's bedroom is downstairs, next to the kitchen.", "There is a big window in Duc's bedroom.", "Khoa is Duc's little brother."], a: [true, false, true, false], x: "Duc lives with his parents and his little sister in Da Nang, so a) is true. His bedroom is upstairs, so b) is false. There is a big window in his bedroom, so c) is true. Khoa is Duc's friend, not his brother, so d) is false.", lv: 2, p: "duc" },
      { topic: "Reading", type: "mc", q: "Where is Duc's desk?", o: ["Under the window", "Behind the door", "Next to his sister's room", "In the living room"], x: "The text says: My desk is under the window and my bookshelf is behind the door.", lv: 2, p: "duc" },
      { topic: "Reading", type: "mc", q: "Why does Duc love his room?", o: ["Because he can see the sea from the window", "Because it is downstairs", "Because his sister's room is big", "Because Khoa lives there"], x: "The text says: I love my room because I can see the sea from the window. Khoa only comes to the house in the afternoon; he doesn't live there.", lv: 3, p: "duc" }
    ]
  },
  /* ---------- Tiếng Anh 6 · Đề ngẫu nhiên giữa học kì I: câu riêng của ngân hàng (Phiên N25b) ----------
     Kho câu của đề ngẫu nhiên = 28 câu dưới đây + 50 câu của hai đề cố định ở trên (mọi câu có lv). Mỗi lần rút 25 câu: 10 Biết,
     8 Hiểu, 7 Vận dụng, số câu từng chủ đề như đề 1 (Pronunciation 3, mỗi Unit 6, Reading 4); ô (chủ đề, mức) nào cũng có ít nhất
     gấp đôi số câu ô đó rút, câu riêng bù các ô Vận dụng đề 1 còn thiếu. Reading rút theo đoạn (K4): bốn đoạn của kho (linh, duc,
     quang, hoa) đều 4 câu mức 1-2-2-3 đúng ô [1, 2, 1], nên lần rút nào cũng lấy trọn một đoạn; mã đoạn đọc không trùng nhau
     trong cả kho. */
  "ta6-gk1-ngau-nhien": {
    note: "Global Success 6, Units 1–3, like Test 1 and Test 2. No listening (practise listening in IOE 6).",
    passages: {
      "quang": {
        title: "Read the text. Then answer the questions.",
        text: "My name is Quang. I'm a new student at Nguyen Du Secondary School. My school is in the centre of the town, so I walk to school every day. It has two big buildings, a computer room and a large playground. We have lessons from 7 a.m. to 11.30 a.m. My favourite subjects are Maths and Physical Education. After school, I often play basketball with my classmates. My new friend, Bao, is in my class. He's very clever and he helps me with my homework. I like my new school very much."
      },
      "hoa": {
        title: "Read the text. Then answer the questions.",
        text: "Hi, I'm Hoa. I have two close friends, Trang and Vy. Trang is tall and she has long hair. She is very creative: she draws beautiful pictures and makes cards for her friends. Vy is short and slim. She has curly hair and a big smile. Vy is sporty and she plays badminton every afternoon. Today is Sunday. Trang is drawing a picture of our school and Vy is practising for a badminton match next week. I'm writing this email to tell my cousin in Hue about them. Next Saturday, we are going to the cinema together."
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /p/?", o: ["pretty", "big", "black", "beautiful"], x: "Pretty /ˈprɪti/ begins with the sound /p/. Big, black and beautiful begin with the sound /b/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the ending -s pronounced differently from the others?", o: ["clocks", "beds", "doors", "pillows"], x: "After the sound /k/, the ending -s is pronounced /s/: clocks /klɒks/. Beds, doors and pillows end in /z/.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "We learn about kings, wars and life in the past in ___ lessons.", o: ["History", "Geography", "Music", "Maths"], x: "History is the subject about the past. Geography is about places, Music is about songs and instruments, and Maths is about numbers.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Choose the odd one out.", o: ["classroom", "rubber", "calculator", "compass"], x: "A rubber, a calculator and a compass are school things you put in your bag. A classroom is a room at school where you have lessons.", lv: 1 },
      { topic: "Unit 1 · My New School", type: "mc", q: "– ___ do you have English? – On Mondays and Thursdays.", o: ["When", "What", "Where", "Who"], x: "The answer gives days, so the question asks about time: When do you have English?", lv: 2 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Nam ___ to school at 6.30 and ___ home at 11.30.", o: ["goes / comes", "go / come", "goes / come", "going / coming"], x: "Nam = he, so both verbs need -s in the present simple: goes and comes.", lv: 2 },
      { topic: "Unit 1 · My New School", type: "order", q: "Put the words in the correct order.", o: ["Mai", "always", "does", "her homework", "after dinner."], x: "The adverb of frequency goes before the main verb: Mai always does her homework after dinner.", lv: 3 },
      { topic: "Unit 1 · My New School", type: "mc", q: "Choose the correct sentence.", o: ["How often does your class have Art?", "How often do your class has Art?", "How often does your class has Art?", "How often your class does have Art?"], x: "Your class = it, so the question uses does + the base verb: How often does your class have Art?", lv: 3 },
      { topic: "Unit 2 · My House", type: "mc", q: "I need a ___ on my desk to read at night. It gives light.", o: ["lamp", "sink", "shower", "wardrobe"], x: "A lamp gives light. A sink and a shower are for water, and a wardrobe is for clothes.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "Before we go into the house, we take off our shoes in the ___.", o: ["hall", "bathroom", "garden", "kitchen"], x: "The hall is the small room just inside the front door. We take off our shoes and coats there.", lv: 1 },
      { topic: "Unit 2 · My House", type: "mc", q: "Mai lives ___ a flat. Her bedroom is ___ the living room and the kitchen.", o: ["in / between", "on / between", "in / next", "at / under"], x: "We live in a flat. Between A and B means in the middle of A and B. Next needs to: next to.", lv: 2 },
      { topic: "Unit 2 · My House", type: "order", q: "Put the words in the correct order.", o: ["There", "isn't", "a garden", "behind", "my house."], x: "There isn't + singular noun + place: There isn't a garden behind my house.", lv: 3 },
      { topic: "Unit 2 · My House", type: "fill", q: "Write the correct form of the words in brackets. ___ (there / be) any pictures on the wall in your room?", ans: ["Are there"], x: "Any pictures is plural, so we use are. In a question, are goes first: Are there any pictures on the wall?", lv: 3 },
      { topic: "Unit 2 · My House", type: "mc", q: "Lan's room is small and her books are everywhere. Which thing does she need?", o: ["A bookshelf", "A sink", "A shower", "A sofa"], x: "A bookshelf holds books, so her room will be tidy. A sink and a shower are for water, and a sofa is for sitting on.", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Which word describes a person who checks their work so they don't make mistakes?", o: ["careful", "shy", "active", "friendly"], x: "A careful person pays attention to what they are doing and checks it, so they don't make mistakes.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Nam is tall and he has long ___. He can run very fast.", o: ["legs", "ears", "cheeks", "lips"], x: "Long legs help Nam run fast. Ears, cheeks and lips are parts of the face.", lv: 1 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Listen! Someone ___ at the door.", o: ["is knocking", "knocks", "knock", "are knocking"], x: "Listen! means it is happening now, so we use the present continuous. Someone = he or she, so we use is + V-ing: is knocking.", lv: 2 },
      { topic: "Unit 3 · My Friends", type: "order", q: "Put the words in the correct order.", o: ["What", "is", "your new friend", "like?"], x: "To ask about personality: What + is + person + like?: What is your new friend like?", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "fill", q: "Write the correct form of the words in brackets. – ___ (you / listen) to music now? – No, I'm not. I'm watching TV.", ans: ["Are you listening"], x: "Now shows an action happening at the moment, so we use the present continuous. In a question, are goes before you: Are you listening to music now?", lv: 3 },
      { topic: "Unit 3 · My Friends", type: "mc", q: "Which part of the sentence is wrong? “My sister have short hair and big eyes.”", o: ["have", "short hair", "big eyes", "My sister"], x: "My sister = she, so we use has: My sister has short hair and big eyes.", lv: 3 },
      { topic: "Reading", type: "mc", q: "Where is Quang's school?", o: ["In the centre of the town", "Near a river in the countryside", "Next to his house", "Far from the town"], x: "The text says: My school is in the centre of the town.", lv: 1, p: "quang" },
      { topic: "Reading", type: "mc", q: "How does Quang go to school?", o: ["On foot", "By bike", "By bus", "By car"], x: "The text says: I walk to school every day. Walking means going on foot.", lv: 2, p: "quang" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Quang's school is far from the town centre.", "There is a large playground at Quang's school.", "Quang has lessons in the morning.", "Bao is Quang's cousin."], a: [false, true, true, false], x: "The school is in the centre of the town, so a) is false. It has a large playground, and lessons are from 7 a.m. to 11.30 a.m., so b) and c) are true. Bao is Quang's new friend, not his cousin, so d) is false.", lv: 2, p: "quang" },
      { topic: "Reading", type: "mc", q: "Which sentence is NOT true about Bao?", o: ["He is a new student at a school in another town.", "He is in Quang's class.", "He is clever.", "He helps Quang with his homework."], x: "The text says Bao is in Quang's class, he's very clever and he helps Quang with his homework. It doesn't say he goes to a school in another town.", lv: 3, p: "quang" },
      { topic: "Reading", type: "mc", q: "Who plays badminton every afternoon?", o: ["Vy", "Trang", "Hoa", "Hoa's cousin"], x: "The text says: Vy is sporty and she plays badminton every afternoon.", lv: 1, p: "hoa" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Hoa has two close friends.", "Trang has curly hair.", "Vy is short.", "Hoa's cousin lives in Hue."], a: [true, false, true, true], x: "Hoa has two close friends, Trang and Vy, so a) is true. Trang has long hair; Vy has curly hair, so b) is false. Vy is short, so c) is true. Hoa is writing to her cousin in Hue, so d) is true.", lv: 2, p: "hoa" },
      { topic: "Reading", type: "mc", q: "What is Trang doing now?", o: ["She is drawing a picture of the school.", "She is making cards for her friends.", "She is playing badminton.", "She is writing an email."], x: "The text says: Today is Sunday. Trang is drawing a picture of our school. Hoa, not Trang, is writing the email.", lv: 2, p: "hoa" },
      { topic: "Reading", type: "mc", q: "Which sentence about Vy is true?", o: ["She is sporty and has curly hair.", "She is tall and creative.", "She is drawing a picture now.", "She is going to Hue next Saturday."], x: "Vy has curly hair and she is sporty. Trang is tall and creative, and Trang is drawing now. Next Saturday the three friends are going to the cinema, not to Hue.", lv: 3, p: "hoa" }
    ]
  },
  /* ---------- Tiếng Anh 6 · Kiểm tra giữa học kì II (Global Success 6, Unit 7–9, Review 3; Phiên N10) ----------
     Phạm vi: Unit 7 Television (Wh-questions; liên từ and, but, so trong câu ghép, because đi với câu hỏi Why), Unit 8 Sports and
     Games (thì quá khứ đơn, câu mệnh lệnh), Unit 9 Cities of the World (tính từ sở hữu, đại từ sở hữu); phát âm /θ/ – /ð/,
     /e/ – /æ/, /əʊ/ – /aʊ/. Sách Global Success 6 hiện hành chỉ dạy and, but, so ở A Closer Look 2 của Unit 7 (lời giao việc
     ghi thêm because, although theo sách thí điểm cũ), nên kho không có câu về although. Không có câu nghe. Câu và đoạn văn tự
     soạn. Hai đề cùng các câu riêng của "ta6-gk2-ngau-nhien" bên dưới là kho của đề ngẫu nhiên; mã đoạn đọc không trùng nhau
     trong cả kho. Cách xếp mức như kho giữa kì I: từ vựng, dạng động từ đơn giản là Biết; chọn từ, liên từ, dạng đúng theo
     ngữ cảnh, hỏi – đáp, nghĩa của từ là Hiểu; sắp xếp từ thành câu, tìm lỗi, câu đúng theo tình huống, suy luận từ bài đọc là
     Vận dụng. Cả hai đề chia đúng ma trận 10 Biết, 8 Hiểu, 7 Vận dụng (Pronunciation 3, mỗi Unit 6, Reading 4; ma trận ở
     data/banks/index.js). Câu ở hai ô khác nhau của ma trận có thể cùng được rút vào một đề, nên đề bài, các lựa chọn, lời giải,
     đoạn đọc không ghi sẵn đáp án của câu khác trong kho (đoạn đọc không dùng because, so; không nêu nghĩa của từ là đáp án
     câu khác); mỗi câu phát âm dùng một bộ từ riêng, không từ nào lặp lại ở câu phát âm khác của kho. */
  "ta6-gk2-de1": {
    note: "Global Success 6, Units 7–9 (Review 3): Television, Sports and Games, Cities of the World. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading.",
    passages: {
      "ngoc": { title: "Read the text. Then answer the questions.", text: "My name is Ngoc. I'm in grade 6, and I love watching TV in the evening. My favourite programme is Wild Planet. It is a nature programme about animals around the world. It is on VTV2 at 8 p.m. every Tuesday and Friday. Each week, it shows a different animal, like elephants in Africa or penguins in Antarctica. I like the programme a lot: the animals are beautiful and the pictures are amazing. My little brother Minh doesn't like it. He only watches cartoons, and he always wants to watch something else at 8 p.m. Then our mother says, “Take turns, children!”" }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /θ/?", o: ["birthday", "there", "that", "weather"], x: "Birthday /ˈbɜːθdeɪ/ has the sound /θ/, like maths and thirty. There, that and weather have the sound /ð/, like this and those.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /æ/?", o: ["badminton", "tennis", "chess", "red"], x: "Badminton /ˈbædmɪntən/ has the sound /æ/, like bat and cat. Tennis, chess and red have the sound /e/, like bed and ten.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the letters ow pronounced differently from the others?",
        o: ["grow", "town", "down", "cow"],
        x: "In grow /ɡrəʊ/, the letters ow are pronounced /əʊ/, like in know and show. In town, down and cow, they are pronounced /aʊ/, like in how and now.", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "Over two million ___ watch this game show every Saturday night.",
        o: ["viewers", "films", "channels", "comedies"],
        x: "Viewers are the people who watch a TV programme.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "Choose the odd one out.", o: ["channel", "comedy", "cartoon", "game show"], x: "Comedy, cartoon and game show are kinds of TV programmes. A channel is a TV station that shows the programmes, like VTV3.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "– ___ does your family watch films together? – Once a week.", o: ["How often", "How many", "Who", "Where"], x: "Once a week tells us how often, so the question is How often does your family watch films together?", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "My baby brother is sleeping, ___ please don't turn on the TV.",
        o: ["so", "but", "because", "or"],
        x: "So gives the result: my baby brother is sleeping, so please don't turn on the TV.", lv: 2 },
      { topic: "Unit 7 · Television", type: "order", q: "Put the words in the correct order.", o: ["What", "is", "your brother's", "favourite", "cartoon?"], x: "A Wh-question with be: What + is + your brother's favourite cartoon? → What is your brother's favourite cartoon?", lv: 3 },
      { topic: "Unit 7 · Television", type: "mc", q: "Which part of the sentence is wrong? “What time does your grandparents usually turn off the TV?”",
        o: ["does", "What time", "usually", "turn off"],
        x: "Your grandparents = they, so the question needs do, not does: What time do your grandparents usually turn off the TV?", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "In tennis, players hit the ball over the net with a ___.",
        o: ["racket", "boat", "bicycle", "skateboard"],
        x: "Tennis players hold a racket and hit the ball with it.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Lan ___ aerobics with her mother every morning.", o: ["does", "plays", "goes", "makes"], x: "We say do aerobics, like do karate. Lan = she, so do → does.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Choose the odd one out.",
        o: ["chess", "badminton", "volleyball", "table tennis"],
        x: "Badminton, volleyball and table tennis are sports: players move and hit something over a net. Chess is a game: you sit at a table and move pieces on a board.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "fill", q: "Write the correct form of the verb in brackets. Last Sunday, our team ___ (win) the match 3–0.", ans: ["won"], x: "Last Sunday is in the past, so we use the past simple. Win is an irregular verb: win → won.", lv: 2 },
      { topic: "Unit 8 · Sports and Games", type: "order", q: "Put the words in the correct order.", o: ["Please", "don't", "run", "near", "the swimming pool."], x: "A negative imperative is Don't + verb. Please makes it polite: Please don't run near the swimming pool.", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "– ___ you ___ to the gym yesterday? – No, I didn't. I stayed at home.", o: ["Did / go", "Do / go", "Did / went", "Were / go"], x: "Yesterday is in the past. A past simple question is Did + subject + the base verb: Did you go to the gym yesterday? The answer No, I didn't shows this too.", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "My aunt has a small ___ at the night market. She sells hats and T-shirts there.",
        o: ["stall", "palace", "tower", "museum"],
        x: "A stall is a small shop or a table at a market where people sell things.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "We don't know the way to the museum. Let's look at the ___.",
        o: ["map", "clock", "photo", "postcard"],
        x: "A city map shows the streets and the important places in a city, so it helps us find the way.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "This isn't my camera. ___ is in my bag.", o: ["Mine", "My", "Me", "I"], x: "Mine means my camera. There is no noun after it, so we use a possessive pronoun, not my: Mine is in my bag.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Singapore is a very ___ city: nobody litters in the streets.",
        o: ["clean", "crowded", "noisy", "expensive"],
        x: "Clean means not dirty. Nobody litters in the streets, so the city is clean.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Which part of the sentence is wrong? “Ours classroom is on the second floor, next to the library.”", o: ["Ours", "on the second floor", "next to", "the library"], x: "There is a noun (classroom) after it, so we need the possessive adjective our, not ours: Our classroom is on the second floor.", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "order", q: "Put the words in the correct order.",
        o: ["What", "a beautiful", "view", "from", "this tower!"],
        x: "We can start an exclamation with What + a + adjective + noun: What a beautiful view from this tower!", lv: 3 },
      { topic: "Reading", type: "mc", p: "ngoc", q: "Which channel is Wild Planet on?",
        o: ["VTV2", "VTV1", "VTV3", "VTV7"],
        x: "The text says: It is on VTV2.", lv: 1 },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Ngoc watches Wild Planet in the morning.", "Wild Planet is on twice a week.", "Ngoc thinks the animals in the programme are beautiful.", "Minh loves Wild Planet too."], a: [false, true, true, false], x: "a) False: the programme is on at 8 p.m., in the evening. b) True: it is on every Tuesday and Friday, so twice a week. c) True: she says the animals are beautiful. d) False: Minh doesn't like it; he only watches cartoons.", lv: 2, p: "ngoc" },
      { topic: "Reading", type: "mc", q: "Which animals does the text mention?", o: ["Elephants and penguins", "Tigers and monkeys", "Elephants and dolphins", "Penguins and lions"], x: "The text says: like elephants in Africa or penguins in Antarctica.", lv: 2, p: "ngoc" },
      { topic: "Reading", type: "mc", p: "ngoc", q: "What does Ngoc's mother mean when she says “Take turns, children!”?",
        o: ["One of you goes first, and then the other.", "Turn off the TV and do your homework now.", "Choose one film and watch it with me.", "Sit down and don't make so much noise, please."],
        x: "Take turns means one person goes first, and then the other. So Ngoc and Minh should watch their programmes one after the other.", lv: 3 }
    ]
  },
  /* Đề 2 (Phiên N10): cùng Unit 7–9, cấu trúc như Đề 1 và chia đúng ma trận. */
  "ta6-gk2-de2": {
    note: "Global Success 6, Units 7–9 (Review 3): Television, Sports and Games, Cities of the World. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading.",
    passages: {
      "khang": {
        title: "Read the text. Then answer the questions.",
        text: "My name is Khang. Last Saturday was Sports Day at my school. In the morning, I ran in the 100-metre race. I wasn't first. I came second, and my friends cheered for me. After that, my class had a football match against class 6B. The match was exciting. Our goalkeeper, Phuc, was great, and we scored two goals. In the afternoon, there was a table tennis competition in the gym. My sister Lan took part, and she got a medal. We were tired in the evening. It was a wonderful day!"
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /ð/?", o: ["mother", "think", "thank", "three"], x: "Mother /ˈmʌðə/ has the sound /ð/, like father and brother. Think, thank and three have the sound /θ/, like thing and tooth.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /əʊ/?",
        o: ["notebook", "cloud", "mountain", "flower"],
        x: "Notebook /ˈnəʊtbʊk/ has the sound /əʊ/, like home and coat. Cloud, mountain and flower have the sound /aʊ/, like out and about.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the letters th pronounced differently from the others?",
        o: ["north", "these", "together", "they"],
        x: "In north /nɔːθ/, the letters th are pronounced /θ/, like in month and healthy. In the other three words, th is pronounced /ð/, like in then and than.", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "This ___ is about two very bad cooks. My family laughed from beginning to end.",
        o: ["comedy", "wildlife programme", "sports programme", "TV guide"],
        x: "A comedy is a funny film or programme, so people laugh when they watch it.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "Choose the odd one out.",
        o: ["clip", "clever", "cute", "funny"],
        x: "Clever, cute and funny are adjectives: they describe people and animals. A clip is a short film.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "– ___ do you usually watch TV with? – My little sister.", o: ["Who", "What", "Where", "How"], x: "The answer is a person (my little sister), so the question word is Who: Who do you usually watch TV with?", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "My favourite programme starts at 9 p.m., ___ I must go to bed at 8.30.",
        o: ["but", "so", "because", "or"],
        x: "But joins two different ideas: I want to watch the programme, but I must go to bed before it starts.", lv: 2 },
      { topic: "Unit 7 · Television", type: "order", q: "Put the words in the correct order.", o: ["The film", "was boring,", "so", "we", "turned it off."], x: "So gives the result: The film was boring, so we turned it off.", lv: 3 },
      { topic: "Unit 7 · Television", type: "mc", q: "– Why don't you watch this game show? – ___",
        o: ["The questions are too hard for me.", "It starts at eight o'clock on Fridays.", "Ten students take part in each show.", "My grandpa loves it more than films."],
        x: "Why don't you …? asks for a reason. The questions are too hard is a reason not to watch the show; the other answers are not.", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Swimmers wear ___ to keep the water out of their eyes.",
        o: ["goggles", "raincoats", "uniforms", "sports shoes"],
        x: "Goggles are special glasses for swimming. They keep the water out of your eyes.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "We ___ volleyball on the beach every summer.", o: ["play", "do", "go", "make"], x: "We use play with ball games: play volleyball, play football, play tennis.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Choose the odd one out.",
        o: ["champion", "ball", "bicycle", "skateboard"],
        x: "A ball, a bicycle and a skateboard are things we use in sports. A champion is a person: the best player.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "fill", q: "Write the correct form of the verb in brackets. Yesterday it rained, so they ___ (stop) the football match.", ans: ["stopped"],
        x: "Yesterday tells us to use the past simple. Stop ends in one vowel and one consonant, so we double the p and add -ed: stopped.", lv: 2 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Which part of the sentence is wrong? “Our team didn't had a good goalkeeper last year, so we lost many matches.”",
        o: ["didn't had", "last year", "so", "many matches"],
        x: "Didn't goes with the base verb: didn't had → didn't have. Our team didn't have a good goalkeeper last year, so we lost many matches.", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Your friend is standing in front of the TV, and you can't see the match. What do you say?", o: ["Please sit down!", "Please stand up!", "Don't sit down!", "Let's turn off the TV!"], x: "You want your friend to sit so that you can see the TV. An imperative with please is polite: Please sit down!", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "The ___ in this city is cheap and delicious. We tried banh mi, fried rice and ice cream.",
        o: ["street food", "night market", "floating market", "weather"],
        x: "Street food is food that people cook and sell in the street.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Choose the odd one out.",
        o: ["tower", "beach", "coast", "river bank"],
        x: "A beach, the coast and a river bank are places next to water. A tower is a tall building.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Those are my parents' bikes. ___ bikes are new.", o: ["Their", "Theirs", "They", "Them"], x: "There is a noun (bikes) after the gap, so we need the possessive adjective their: Their bikes are new.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Buses and motorbikes go past my house all night, so I can't sleep. My street is very ___.",
        o: ["noisy", "quiet", "clean", "empty"],
        x: "Noisy means full of loud sounds. Buses and motorbikes go past all night, so the street is noisy.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Choose the correct sentence.", o: ["Is this umbrella yours or your brother's?", "Is this umbrella your or your brother's?", "Is this umbrella yours or your brother?", "Is this umbrella your's or your brother's?"], x: "There is no noun after it, so we use the possessive pronoun yours (= your umbrella). Your brother's means your brother's umbrella.", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "order", q: "Put the words in the correct order.", o: ["Which", "city", "do you", "want to visit", "next summer?"], x: "A Wh-question in the present simple: Which city + do you + want to visit + next summer? → Which city do you want to visit next summer?", lv: 3 },
      { topic: "Reading", type: "mc", p: "khang", q: "Where was the table tennis competition?",
        o: ["In the gym", "In the schoolyard", "At a sports club", "In class 6B"],
        x: "The text says: there was a table tennis competition in the gym.", lv: 1 },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Sports Day was last Saturday.", "Khang came first in the 100-metre race.", "Khang's class scored two goals in the football match.", "Lan got a medal for table tennis."], a: [true, false, true, true], x: "a) True: Last Saturday was Sports Day. b) False: he wasn't first; he came second. c) True: the text says we scored two goals. d) True: Lan took part in the table tennis competition and got a medal.", lv: 2, p: "khang" },
      { topic: "Reading", type: "mc", q: "Who was the goalkeeper of Khang's class?", o: ["Phuc", "Lan", "Khang", "A boy from class 6B"], x: "The text says: Our goalkeeper, Phuc, was great.", lv: 2, p: "khang" },
      { topic: "Reading", type: "mc", p: "khang", q: "How did Khang feel at the end of Sports Day?",
        o: ["Tired but very happy", "Sad after the 100-metre race", "Bored with the games", "Angry with his team"],
        x: "He says We were tired in the evening. It was a wonderful day! So he was tired, but he was very happy.", lv: 3 }
    ]
  },
  /* ---------- Tiếng Anh 6 · Đề ngẫu nhiên giữa học kì II: câu riêng của ngân hàng (Phiên N10) ----------
     Kho câu của đề ngẫu nhiên = 25 câu dưới đây + 50 câu của hai đề cố định ở trên (mọi câu có lv). Mỗi lần rút 25 câu: 10 Biết,
     8 Hiểu, 7 Vận dụng, số câu từng chủ đề như hai đề (Pronunciation 3, mỗi Unit 6, Reading 4); hai đề cố định chia đúng ma trận
     nên ô (chủ đề, mức) nào cũng có ít nhất gấp đôi số câu ô đó rút, câu riêng chỉ ở ô có rút câu (Pronunciation không có câu mức
     Vận dụng). Reading rút theo đoạn (K4): bốn đoạn của kho (ngoc, khang, london, sydney) đều 4 câu mức 1-2-2-3 đúng ô [1, 2, 1],
     nên lần rút nào cũng lấy trọn một đoạn; mã đoạn đọc không trùng nhau trong cả kho. */
  "ta6-gk2-ngau-nhien": {
    note: "Global Success 6, Units 7–9, like Test 1 and Test 2. No listening (practise listening in IOE 6).",
    passages: {
      "london": { title: "Read the text. Then answer the questions.", text: "Dear Nam,\nGreetings from London! We got here three days ago, and it's raining again today. Mum says we need our umbrellas every day here! This morning, we visited a big museum. We didn't pay any money, and we saw the bones of a dinosaur. It was longer than two buses! My brother wanted to watch a football match, but the tickets were too expensive. In the afternoon, he played football with some children in a park. He loved it! I bought you a small red bus, like the real buses here. See you next week!\nLove,\nHoa" },
      "sydney": { title: "Read the text. Then answer the questions.", text: "Hi! I'm Nick, and I live in Sydney, the biggest city in Australia. Sydney is a modern city with a lot of tall buildings. It also has long beaches and big parks. The most famous building here is the Opera House. It looks like white sails on the water. Near it there is a very long bridge over the water. Every Sunday, my family goes to Bondi Beach. We swim and build sandcastles. The city is busy, and the streets are crowded at the weekend. I love living here. My cousin Lisa lives in Melbourne. Her city is smaller and quieter than Sydney." }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /e/?", o: ["head", "hat", "cap", "match"], x: "Head /hed/ has the sound /e/, like egg and leg. Hat, cap and match have the sound /æ/, like bag and map.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /aʊ/?",
        o: ["mouth", "nose", "road", "yellow"],
        x: "Mouth /maʊθ/ has the sound /aʊ/, like loud and round. Nose, road and yellow have the sound /əʊ/, like go and old.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Which word has the letters ea pronounced differently from the others?",
        o: ["ready", "team", "beach", "clean"],
        x: "In ready /ˈredi/, the letters ea are pronounced /e/. In team, beach and clean, they are pronounced /iː/, like in eat and teacher.", lv: 2 },
      { topic: "Unit 7 · Television", type: "fill", q: "Fill in the blank with one word. The word starts with c. Doraemon and Nobita are the two main ___ in this cartoon.", ans: ["characters"],
        x: "The people and animals in a film or a cartoon are its characters. There are two here, so we add -s.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "Read about four programmes. Which one is educational?",
        o: ["Children learn how plants grow.", "Two cats run after a mouse.", "Singers try to win a prize.", "A dog plays football with a boy."],
        x: "An educational programme teaches you something. Here, children learn about plants. The other programmes are just for fun.", lv: 2 },
      { topic: "Unit 7 · Television", type: "match", q: "Match the questions with the answers.", l: ["What time does the cartoon start?", "Why do you like game shows?", "How many TV channels do you have at home?"], r: ["At half past five.", "They are exciting and funny.", "About fifty.", "In the living room."], x: "What time …? → a time: At half past five. Why …? → a reason: They are exciting and funny. How many …? → a number: About fifty. In the living room answers a Where question.", lv: 2 },
      { topic: "Unit 7 · Television", type: "order", q: "Put the words in the correct order.",
        o: ["My dad", "watches football,", "and", "my mum", "watches game shows."],
        x: "And joins two ideas of the same kind: My dad watches football, and my mum watches game shows.", lv: 3 },
      { topic: "Unit 7 · Television", type: "mc", q: "Choose the correct sentence.", o: ["How many cartoons does your sister watch every week?", "How many cartoons your sister watches every week?", "How many cartoons do your sister watch every week?", "How many cartoons does your sister watches every week?"], x: "Your sister = she, so the question uses does + the base verb: How many cartoons does your sister watch every week?", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "A ___ is a running race. It is about 42 kilometres long.",
        o: ["marathon", "match", "champion", "tournament"],
        x: "A marathon is a very long race: runners run about 42 kilometres.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "I do exercise every day to keep ___.",
        o: ["fit", "tired", "hungry", "wet"],
        x: "Keep fit means stay healthy and strong. Doing exercise every day helps you keep fit.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "fill", q: "Write the correct form of the verb in brackets. Did your sister ___ (swim) in the sea last summer?", ans: ["swim"], x: "After Did, we use the base form of the verb: Did your sister swim in the sea last summer? We don't say Did she swam.", lv: 2 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Choose the correct sentence.", o: ["Last year, my family went to Da Nang to watch a football match.", "Last year, my family go to Da Nang to watch a football match.", "Last year, my family goes to Da Nang to watch a football match.", "Last year, my family were go to Da Nang to watch a football match."], x: "Last year is in the past, so we use the past simple. Go is an irregular verb: go → went.", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "fill", q: "Fill in the blank with one word. The Eiffel Tower is in Paris, the capital of ___.", ans: ["France"], x: "Paris is the capital city of France, and the Eiffel Tower is the most famous place in Paris.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "match", q: "Match the words with their meanings.", l: ["landmark", "postcard", "palace"], r: ["a famous building or place that many people know", "a card with a picture on it that you send from your holiday", "a very big house where a king or queen lives", "a long street with lots of shops"], x: "A landmark is a famous place, like a tower or a bridge. You send a postcard from your holiday. A king or queen lives in a palace. A long street with lots of shops is a shopping street.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "– Is this Lan's hat? – Yes, it's ___.", o: ["hers", "her", "she", "him"], x: "Hers means her hat. There is no noun after it, so we use the possessive pronoun hers, not her.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Choose the correct sentence.", o: ["Hoi An is beautiful, and its streets are narrow.", "Hoi An is beautiful, and it's streets are narrow.", "Hoi An is beautiful, and their streets are narrow.", "Hoi An is beautiful, and her streets are narrow."], x: "Hoi An is a town (it), so we use the possessive adjective its: its streets. It's means it is.", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "– What's Seoul like? – ___",
        o: ["It's cold in winter, but the food is great.", "I'd like to go there with my family one day.", "It's about four hours from Ha Noi by plane.", "I like it more than any other big city."],
        x: "What's … like? asks us to describe a place: its weather, its food or its people. The other answers don't describe Seoul.", lv: 3 },
      { topic: "Reading", type: "mc", p: "london", q: "What did Hoa buy for Nam?",
        o: ["A small red bus", "A football", "A blue umbrella", "Two museum tickets"],
        x: "The postcard says: I bought you a small red bus.", lv: 1 },
      { topic: "Reading", type: "tf4", p: "london", q: "Read the text again. Is each sentence true or false?",
        o: ["The weather in London is hot and dry.", "Hoa's family paid a lot of money at the museum.", "The dinosaur in the museum was very long.", "Hoa's brother played football in a park."],
        a: [false, false, true, true],
        x: "a) False: it is raining again. b) False: they didn't pay any money. c) True: it was longer than two buses. d) True: he played with some children in a park.", lv: 2 },
      { topic: "Reading", type: "tf", p: "london", q: "Hoa arrived in London yesterday.", a: false,
        x: "False. The postcard says: We got here three days ago.", lv: 2 },
      { topic: "Reading", type: "mc", p: "london", q: "Why didn't Hoa's brother watch a football match?",
        o: ["The tickets cost too much money.", "There was too much rain that day.", "There was no match that week.", "He doesn't like football at all."],
        x: "The tickets were too expensive. That means they cost too much money.", lv: 3 },
      { topic: "Reading", type: "mc", p: "sydney", q: "What does Nick's family do at Bondi Beach?",
        o: ["They swim and build sandcastles.", "They play volleyball in the sand.", "They have a picnic by the sea.", "They take photos of the bridge."],
        x: "The text says: We swim and build sandcastles.", lv: 1 },
      { topic: "Reading", type: "tf4", p: "sydney", q: "Read the text again. Is each sentence true or false?",
        o: ["There is a long bridge near the Opera House.", "Nick's family goes to the beach once a month.", "Nick's cousin Lisa lives in Sydney, too.", "Melbourne is smaller than Sydney."],
        a: [true, false, false, true],
        x: "a) True: the bridge is near the Opera House. b) False: they go there every Sunday. c) False: Lisa lives in Melbourne. d) True: Lisa's city is smaller and quieter than Sydney.", lv: 2 },
      { topic: "Reading", type: "mc", p: "sydney", q: "What does the Opera House look like?",
        o: ["White sails", "A tall tower", "A long bridge", "A big ship"],
        x: "The text says: It looks like white sails on the water.", lv: 2 },
      { topic: "Reading", type: "mc", q: "What is the best title for the text?", o: ["My city, Sydney", "A holiday in Melbourne", "Sports on the beach", "The capital of Australia"], x: "Nick talks about his city: its buildings, the Opera House, the beach and the streets. So the best title is My city, Sydney. Sydney is not the capital of Australia.", lv: 3, p: "sydney" }
    ]
  },
  /* ---------- Tiếng Anh 6 · Kiểm tra cuối năm (Global Success 6, Unit 7–12, Review 3, 4; Phiên N20) ----------
     Phạm vi theo scope của ck2-l6 (Unit 7–12), trọng tâm Unit 10–12: Unit 10 will, won't, might, nhà và đồ dùng trong nhà, trọng
     âm từ hai âm tiết; Unit 11 mạo từ a, an, the, câu điều kiện loại 1, reduce, reuse, recycle; Unit 12 so sánh nhất của tính từ
     ngắn, việc robot làm được. Unit 7–9 cùng phạm vi kho giữa kì II (Phiên N10) nhưng không hỏi lại câu, bối cảnh của kho đó. Từ,
     mẫu câu theo Book map và các mục Vocabulary, Grammar, Glossary của sách in năm 2026 (OnUp-Book lop-6/tieng-anh-6-tap-2). Âm
     của Unit 11 (rhythm), Unit 12 (falling tone) không hỏi được bằng chữ, nên Pronunciation chỉ có âm của Unit 7–9 và trọng âm
     của Unit 10. Không có câu nghe. Câu và đoạn văn tự soạn. Mỗi đề 25 câu chia đúng ma trận 10 Biết, 8 Hiểu, 7 Vận dụng
     (Pronunciation 2, Unit 7–9 mỗi Unit 3, Unit 10, 11 mỗi Unit 4, Unit 12 3, Reading 3 câu một đoạn mức 1-2-3; ma trận ở
     data/banks/index.js). Cách xếp mức như kho giữa kì II. Câu ở hai ô khác nhau có thể cùng ra một đề, nên đề bài, các lựa
     chọn, lời giải, đoạn đọc không ghi sẵn đáp án của câu khác trong kho; mỗi câu phát âm dùng một bộ từ riêng. */
  "ta6-ck2-de1": {
    note: "Global Success 6, Units 7–12 (Review 3, 4), with more questions on Units 10–12: Our Houses in the Future, Our Greener World, Robots. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading. Some schools only test up to Unit 11.",
    passages: {
      "lan-house": { title: "Read the text. Then answer the questions.", text: "Hi, I'm Lan. I often think about my house in the future. It will be a wooden house in the countryside, near a small river. There will be a big garden with fruit trees around it. The house will use solar energy. There will be a smart clock in my bedroom. It will wake me up and tell me the weather every morning. I will also have a robot. It will make breakfast for us and play chess with my dad. My parents will live in the house with me, and we will have two cats." }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /ð/?", o: ["clothes", "thin", "earth", "thirsty"], x: "Clothes /kləʊðz/ has the sound /ð/. Thin, earth and thirsty have the sound /θ/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Choose the word with a different stress pattern.", o: ["machine", "garden", "kitchen", "window"], x: "Machine /məˈʃiːn/ has the stress on the second syllable. Garden, kitchen and window have the stress on the first syllable.", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "On Saturday nights, children sing and dance on TV, and people vote for the best one. This programme is a ___.", o: ["talent show", "cartoon", "sports programme", "channel"], x: "In a talent show, people show what they can do, like singing or dancing, and the best one wins.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "– ___ is your favourite TV programme on? – On Sunday evenings.", o: ["When", "Where", "Who", "How many"], x: "On Sunday evenings is a time, so the question word is When: When is your favourite TV programme on?", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "Choose the best way to join the two sentences: “The cartoon was very funny. My little sister laughed a lot.”", o: ["The cartoon was very funny, so my little sister laughed a lot.", "The cartoon was very funny, but my little sister laughed a lot.", "The cartoon was very funny, so my little sister didn't laugh.", "The cartoon was very funny, but so my little sister laughed a lot."], x: "The second sentence is the result of the first one, so we join them with so: The cartoon was very funny, so my little sister laughed a lot.", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Fifty students took part in the chess ___ at our school last week.",
        o: ["competition", "champion", "equipment", "player"],
        x: "A competition is an event where people try to win, like a chess competition.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "– Where ___ you last weekend? – I was at the sports club.", o: ["were", "was", "did", "are"], x: "Last weekend is in the past, and the subject is you, so we use were: Where were you last weekend?", lv: 2 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Your little brother wants to swim in a deep river alone. What do you say?", o: ["Don't swim there alone!", "Swim there alone!", "Doesn't swim there alone!", "Not swim there alone!"], x: "To tell someone not to do something, we use a negative imperative: Don't + verb. Swimming alone in a deep river is dangerous, so: Don't swim there alone!", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "At a floating market, people sell fruit and vegetables from their ___.",
        o: ["boats", "cars", "bikes", "houses"],
        x: "A floating market is on a river, so people sell things from boats.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "I took these photos in Ha Noi. My brother took some photos, too, but ___ are of Hoi An.",
        o: ["his", "he", "him", "he's"],
        x: "His means his photos. There is no noun after the gap, so we need a possessive pronoun, not he or him.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "order", q: "Put the words in the correct order.",
        o: ["The weather in London", "is", "colder", "than", "in Bangkok."],
        x: "We compare two cities, so we use colder than: The weather in London is colder than in Bangkok.", lv: 3 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "Dad puts the dirty plates and cups in the ___ after every meal.",
        o: ["dishwasher", "washing machine", "fridge", "electric cooker"],
        x: "A dishwasher is a machine that washes plates, cups and bowls.", lv: 1 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "Choose the odd one out.", o: ["palace", "fridge", "electric cooker", "wireless TV"], x: "Fridge, electric cooker and wireless TV are appliances: machines that help us at home. A palace is a type of house.", lv: 1 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "Your friend says, “My new robot can cook dinner in ten minutes!” You are surprised. What do you say?",
        o: ["Wow! That's amazing!", "Oh no! I'm so sorry!", "Yes, please. Thank you!", "Goodbye! See you soon!"],
        x: "We say Wow! That's amazing! to show that we are surprised at something good.", lv: 2 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "Choose the correct sentence.",
        o: ["Will cars fly in the sky in the future?", "Will cars flies in the sky in the future?", "Do cars will fly in the sky in the future?", "Will cars to fly in the sky in the future?"],
        x: "A question in the future simple is Will + subject + the base verb: Will cars fly in the sky in the future?", lv: 3 },
      { topic: "Unit 11 · Our Greener World", type: "mc", q: "Don't throw away these plastic bottles. We can ___ them: a factory will make chairs from them.",
        o: ["recycle", "reduce", "plant", "waste"],
        x: "Recycle means make new things from old, used things.", lv: 1 },
      { topic: "Unit 11 · Our Greener World", type: "fill", q: "Fill in the blank with a, an or the. I eat ___ apple every day.", ans: ["an"], x: "Apple begins with a vowel sound, so we use an: an apple.", lv: 1 },
      { topic: "Unit 11 · Our Greener World", type: "mc", q: "On sunny days, my dad cycles to work ___ driving his car. It keeps the air clean.",
        o: ["instead of", "in front of", "because of", "next to"],
        x: "Instead of shows what we don't do: Dad cycles, and he doesn't drive his car.", lv: 2 },
      { topic: "Unit 11 · Our Greener World", type: "mc", q: "Choose the correct sentence.",
        o: ["If fish eat plastic bags, they will get sick.", "If fish will eat plastic bags, they get sick.", "If fish eat plastic bags, they getting sick.", "If fish eating plastic bags, they will get sick."],
        x: "First conditional: If + present simple (fish eat), will + verb (they will get): If fish eat plastic bags, they will get sick.", lv: 3 },
      { topic: "Unit 12 · Robots", type: "mc", q: "After dinner, our robot ___ the dishes, so my mum can rest.", o: ["does", "makes", "plays", "goes"], x: "We say do the dishes. Our robot = it, so do → does.", lv: 1 },
      { topic: "Unit 12 · Robots", type: "mc", q: "My grandfather is 85. He is the ___ person in my family.", o: ["oldest", "older", "most old", "old"], x: "We compare him with all the people in the family, so we use the superlative: old → the oldest.", lv: 2 },
      { topic: "Unit 12 · Robots", type: "mc", q: "Mr Nam is often sick, and he can't cook. Which robot is the best for him?",
        o: ["A robot that can make soup and look after people", "A robot that can teach children English and maths", "A robot that can move heavy boxes in a factory", "A robot that can build houses and long bridges"],
        x: "Mr Nam needs someone to cook for him and look after him, so he needs a robot that can make soup and look after people.", lv: 3 },
      { topic: "Reading", type: "mc", q: "Where will Lan's house be?", o: ["In the countryside", "In the city", "On the Moon", "By the sea"], x: "The text says: It will be a wooden house in the countryside, near a small river.", lv: 1, p: "lan-house" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["There will be fruit trees around Lan's house.", "The house will get energy from the sun.", "Lan will live in the house alone.", "The smart clock will be in the kitchen."], a: [true, true, false, false], x: "a) True: There will be a big garden with fruit trees around it. b) True: solar energy is energy from the sun. c) False: her parents will live with her. d) False: the smart clock will be in her bedroom.", lv: 2, p: "lan-house" },
      { topic: "Reading", type: "mc", p: "lan-house", q: "What can we guess about Lan?",
        o: ["She likes nature and animals.", "She doesn't like cats at all.", "She loves noisy, busy streets.", "She doesn't want any robots."],
        x: "Lan wants to live near a river, with a big garden and two cats, so she likes nature and animals.", lv: 3 }
    ]
  },
  /* Đề 2 (Phiên N20): cùng Unit 7–12, cấu trúc như Đề 1 và chia đúng ma trận. */
  "ta6-ck2-de2": {
    note: "Global Success 6, Units 7–12 (Review 3, 4), with more questions on Units 10–12: Our Houses in the Future, Our Greener World, Robots. No listening (practise listening in IOE 6): the questions cover pronunciation, vocabulary, grammar and reading. Some schools only test up to Unit 11.",
    passages: {
      "thu-club": { title: "Read the text. Then answer the questions.", text: "My name is Thu. I'm a member of the Green Club at my school. Every Friday afternoon, we collect old paper from the classrooms and sell it to a paper factory. Last month we collected 200 kilograms! We also have two no-plastic days every month. On those days, nobody brings plastic bags or bottles to school. My favourite activity is making flower pots from old plastic bottles. We sell the pots at the school gate and give the money to charity. Next year, we want to grow vegetables in the school garden." }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /æ/?", o: ["camera", "letter", "medal", "lesson"], x: "Camera /ˈkæmərə/ has the sound /æ/. Letter, medal and lesson have the sound /e/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Choose the word with a different stress pattern.", o: ["protect", "island", "river", "forest"], x: "Protect /prəˈtekt/ has the stress on the second syllable. Island, river and forest have the stress on the first syllable.", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "Millions of children watch this cartoon every week. It is very ___.",
        o: ["popular", "boring", "difficult", "empty"],
        x: "Popular means many people like it. Millions of children watch the cartoon, so it is popular.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "– ___ is your favourite TV channel? – VTV7. It has many programmes for students.", o: ["What", "Who", "When", "How often"], x: "The answer is the name of a channel (a thing), so the question word is What: What is your favourite TV channel?", lv: 2 },
      { topic: "Unit 7 · Television", type: "order", q: "Put the words in the correct order.", o: ["My grandma", "watches talent shows", "every night,", "but", "she", "never watches cartoons."], x: "But joins two different ideas: My grandma watches talent shows every night, but she never watches cartoons.", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Our team ___ two goals in the last five minutes of the match.",
        o: ["scored", "took", "threw", "caught"],
        x: "We say score a goal or score a point: our team scored two goals.", lv: 1 },
      { topic: "Unit 8 · Sports and Games", type: "fill", q: "Write the correct form of the verb in brackets. Last month, our school ___ (buy) new equipment for the gym.", ans: ["bought"],
        x: "Last month shows that we need the past simple. Buy is an irregular verb: buy → bought.", lv: 2 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "Your friend is going to play football in the hot sun. What do you tell him?", o: ["Take a bottle of water with you.", "Takes a bottle of water with you.", "Taking a bottle of water with you.", "To take a bottle of water with you."], x: "To give advice or an order, we use an imperative: the base verb at the beginning. → Take a bottle of water with you.", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Choose the odd one out.", o: ["tasty", "rainy", "sunny", "windy"], x: "Rainy, sunny and windy describe the weather. Tasty describes food.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "There are too many people at the night market on Sundays. We can never find a table there. It's very ___.",
        o: ["crowded", "quiet", "modern", "cheap"],
        x: "Crowded means full of people. There are too many people and no free table, so the market is crowded.", lv: 2 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "Choose the correct sentence.",
        o: ["Our hotel is small, and theirs is big.", "Our hotel is small, and their is big.", "Ours hotel is small, and theirs is big.", "Our hotel is small, and theirs hotel is big."],
        x: "Our goes before a noun: our hotel. Theirs stands alone, without a noun: theirs = their hotel.", lv: 3 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "My mum puts our dirty clothes in the ___.", o: ["washing machine", "electric cooker", "fridge", "smart clock"], x: "A washing machine washes clothes.", lv: 1 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "Our home is on the tenth floor of a very tall building. We live in a ___.",
        o: ["flat", "cottage", "palace", "UFO"],
        x: "A flat is a home on one floor of a big building.", lv: 1 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "I have a test tomorrow morning, so I ___ watch TV late tonight.", o: ["won't", "will", "am", "did"], x: "I have a test tomorrow, so I will not watch TV late tonight. Will not = won't.", lv: 2 },
      { topic: "Unit 10 · Our Houses in the Future", type: "order", q: "Put the words in the correct order.",
        o: ["Students", "might", "learn at home", "with", "robot teachers."],
        x: "Might + the base verb shows that something is possible in the future: Students might learn at home with robot teachers.", lv: 3 },
      { topic: "Unit 11 · Our Greener World", type: "mc", q: "Students bring ___ cups to our school canteen. They wash them after lunch and bring them again the next day.",
        o: ["reusable", "broken", "paper", "dirty"],
        x: "Reusable means you can use it again and again.", lv: 1 },
      { topic: "Unit 11 · Our Greener World", type: "fill", q: "Fill in the blank with a, an or the. Look at ___ sky! It's full of stars tonight.", ans: ["the"], x: "There is only one sky, so we use the: the sky.", lv: 1 },
      { topic: "Unit 11 · Our Greener World", type: "fill", q: "Write the correct form of the word in brackets. Cloth bags are ___ (strong) than paper bags, so we can use them for years.", ans: ["stronger"],
        x: "Than shows that we compare two things. Strong is a short adjective, so we add -er: stronger than paper bags.", lv: 2 },
      { topic: "Unit 11 · Our Greener World", type: "match", q: "Match the two halves of the sentences.", l: ["If we use both sides of the paper,", "If you turn off the lights,", "If people throw bags into the lake,"], r: ["we will cut down fewer trees.", "you will save electricity.", "the water will get dirty.", "the streets will be noisier."], x: "Using both sides of the paper → we use less paper → we cut down fewer trees. Turning off the lights → you save electricity. Throwing bags into the lake → the water gets dirty. The streets will be noisier goes with an idea like If more people drive cars.", lv: 3 },
      { topic: "Unit 12 · Robots", type: "mc", q: "Our garden robot can ___ fruit from the trees.",
        o: ["pick", "water", "repair", "iron"],
        x: "We say pick fruit: take fruit from a tree.", lv: 1 },
      { topic: "Unit 12 · Robots", type: "mc", q: "Max is 50 kilograms, Rex is 80 kilograms and Zed is 65 kilograms. Rex is the ___ of the three robots.",
        o: ["heaviest", "heavier", "most heavy", "heavyest"],
        x: "We compare three robots, so we use the superlative. Heavy ends in -y: y becomes i before -est, so heavy → the heaviest.", lv: 2 },
      { topic: "Unit 12 · Robots", type: "mc", q: "Mrs Lan needs a robot to iron clothes and water plants. She has only 300 dollars. Which robot should she buy?",
        o: ["Timi: irons clothes, waters plants, 280 dollars", "Kiko: irons clothes, waters plants, 350 dollars", "Bobo: irons clothes, cooks meals, 250 dollars", "Roro: cooks meals, waters plants, 200 dollars"],
        x: "Timi does both jobs, and its price is under 300 dollars. Kiko is too expensive, and Bobo and Roro can do only one of the two jobs.", lv: 3 },
      { topic: "Reading", type: "mc", p: "thu-club", q: "How often does the Green Club collect old paper?",
        o: ["Once a week", "Twice a month", "Every day", "Once a month"],
        x: "The text says: Every Friday afternoon, we collect old paper from the classrooms. Every Friday = once a week.", lv: 1 },
      { topic: "Reading", type: "tf4", p: "thu-club", q: "Read the text again. Is each sentence true or false?",
        o: ["The club collected 20 kilograms of paper last month.", "Students don't bring plastic bottles to school on no-plastic days.", "The club gives money to charity.", "Thu's favourite activity is growing vegetables."],
        a: [false, true, true, false],
        x: "a) False: last month they collected 200 kilograms. b) True: on those days, nobody brings plastic bags or bottles. c) True: they sell the flower pots and give the money to charity. d) False: her favourite activity is making flower pots.", lv: 2 },
      { topic: "Reading", type: "mc", p: "thu-club", q: "What is the text mainly about?",
        o: ["A green club and its activities", "How to make flower pots at home", "A visit to a paper factory", "How to grow your own vegetables"],
        x: "Thu tells us about her club: collecting paper, no-plastic days, making flower pots and giving money to charity. So the text is mainly about a green club and its activities.", lv: 3 }
    ]
  },
  /* ---------- Tiếng Anh 6 · Đề ngẫu nhiên cuối năm: câu riêng của ngân hàng (Phiên N20) ----------
     Kho câu của đề ngẫu nhiên = 25 câu dưới đây + 50 câu của hai đề cố định ở trên (mọi câu có lv). Hai đề cố định chia đúng ma
     trận nên ô (chủ đề, mức) nào cũng có ít nhất gấp đôi số câu ô đó rút; câu riêng chỉ ở ô có rút câu. Reading rút theo đoạn
     (K4): bốn đoạn của kho (lan-house, thu-club, vy-robots, long-family) đều 3 câu mức 1-2-3, đúng ô [1, 1, 1], nên lần rút nào
     cũng lấy trọn một đoạn. */
  "ta6-ck2-ngau-nhien": {
    note: "Global Success 6, Units 7–12, like Test 1 and Test 2. No listening (practise listening in IOE 6). Some schools only test up to Unit 11.",
    passages: {
      "vy-robots": { title: "Read the text. Then answer the questions.", text: "My name is Vy. Last week, my grandma was in hospital, and I visited her every afternoon. There I met Bibo, a small white robot. Bibo took food and medicine to the sick people in twenty rooms. It could say “Good morning” in five languages! The children there loved Bibo because it told them funny stories. My grandma can't see very well, so Bibo read her letters to her. A nurse told me that Bibo works day and night and never feels tired. In the future, I want to make a robot like Bibo." },
      "long-family": {
        title: "Read the text. Then answer the questions.",
        text: "Hi, I'm Long. My family tries to go green. We say no to plastic bags: we take cloth bags with us to the market. My mum keeps old glass bottles and puts sugar, salt and beans in them. My sister and I go to school by bike, not by motorbike. On Sundays, my dad and I clean up the park near our house. My grandparents have a small garden, and they grow their own vegetables. We also give our old clothes to people in need."
      }
    },
    questions: [
      { topic: "Pronunciation", type: "mc", q: "Which word has the sound /aʊ/?", o: ["towel", "phone", "slow", "toast"], x: "Towel /ˈtaʊəl/ has the sound /aʊ/. Phone, slow and toast have the sound /əʊ/.", lv: 1 },
      { topic: "Pronunciation", type: "mc", q: "Choose the word with a different stress pattern.", o: ["hotel", "picnic", "market", "pencil"], x: "Hotel /həʊˈtel/ has the stress on the second syllable. Picnic, market and pencil have the stress on the first syllable.", lv: 2 },
      { topic: "Unit 7 · Television", type: "mc", q: "Nobody in my family likes this programme. It is too long and ___.", o: ["boring", "popular", "exciting", "funny"], x: "Boring means not interesting. Nobody likes the programme, so it is boring.", lv: 1 },
      { topic: "Unit 7 · Television", type: "mc", q: "Choose the best ending: “There was a good film on TV last night, but ___”", o: ["I was too tired to watch it.", "I watched it with my family.", "it was very interesting.", "so I watched it."], x: "But joins two different ideas: the film was good, but I didn't watch it because I was too tired.", lv: 3 },
      { topic: "Unit 8 · Sports and Games", type: "mc", q: "– Did you enjoy the match? – ___", o: ["Yes, I did. It was great.", "Yes, I do. It is great.", "Yes, I was. It was great.", "No, I don't."], x: "The question starts with Did, so the short answer uses did: Yes, I did.", lv: 2 },
      { topic: "Unit 8 · Sports and Games", type: "order", q: "Put the words in the correct order.", o: ["Where", "did", "you", "play", "badminton", "yesterday?"], x: "A past simple Wh-question: Where + did + you + the base verb: Where did you play badminton yesterday?", lv: 3 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "The streets in this city are wet nearly every day. The weather is very ___.",
        o: ["rainy", "sunny", "dry", "hot"],
        x: "Rainy means there is a lot of rain, so the streets are wet.", lv: 1 },
      { topic: "Unit 9 · Cities of the World", type: "mc", q: "At the station, a young man carried my grandma's bags, and a girl showed us the way. The people here are very ___.",
        o: ["helpful", "noisy", "crowded", "shy"],
        x: "Helpful people like to help others. The young man and the girl both helped the family.", lv: 2 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "A ___ is a small, simple old house in a village.", o: ["cottage", "tower", "UFO", "flat"], x: "A cottage is a small, simple house, often in a village.", lv: 1 },
      { topic: "Unit 10 · Our Houses in the Future", type: "fill", q: "Fill in the blank with one word. It's very hot in here. Please turn on the electric ___.", ans: ["fan"], x: "An electric fan moves the air and makes the room cooler.", lv: 1 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "– Will there be robots in your future house? – ___ I want to do the housework myself.", o: ["No, there won't.", "Yes, there will.", "No, they won't.", "No, it isn't."], x: "The question is Will there be…? and the person wants to do the housework without robots, so the answer is No, there won't.", lv: 2 },
      { topic: "Unit 10 · Our Houses in the Future", type: "mc", q: "Choose the correct sentence.", o: ["Our school might not use paper books in the future.", "Our school might not to use paper books in the future.", "Our school not might use paper books in the future.", "Our school might not using paper books in the future."], x: "Might not + the base verb: Our school might not use paper books in the future.", lv: 3 },
      { topic: "Unit 11 · Our Greener World", type: "mc", q: "Please don't drop ___ in the schoolyard. Put it in the bin.", o: ["rubbish", "water", "flowers", "noise"], x: "Rubbish is things we don't want any more, like old paper and empty boxes. We put it in the bin.", lv: 1 },
      { topic: "Unit 11 · Our Greener World", type: "fill", q: "Write the correct form of the verb in brackets. If Nam ___ (not bring) his own bag tomorrow, the shop will give him a plastic one.", ans: ["doesn't bring", "does not bring"],
        x: "First conditional: If + present simple. Nam = he, so the negative is doesn't + the base verb: If Nam doesn't bring his own bag tomorrow, the shop will give him a plastic one.", lv: 2 },
      { topic: "Unit 11 · Our Greener World", type: "mc", q: "Mai's mum says: “Turn off the tap, or you will waste water.” Which sentence has the same meaning?",
        o: ["If you don't turn off the tap, you will waste water.", "If you turn off the tap, you will waste water.", "If you don't turn off the tap, you wasted water.", "If you didn't turn off the tap, you will waste water."],
        x: "The word or shows what happens if you don't do it: If you don't turn off the tap, you will waste water.", lv: 3 },
      { topic: "Unit 11 · Our Greener World", type: "order", q: "Put the words in the correct order.",
        o: ["If we", "pick up", "these bottles,", "the beach", "will be clean."],
        x: "The part with If comes first and ends with a comma. Then comes the result: If we pick up these bottles, the beach will be clean.", lv: 3 },
      { topic: "Unit 12 · Robots", type: "mc", q: "My old bike doesn't work any more. Our robot can ___ it for me.",
        o: ["repair", "iron", "pick", "water"],
        x: "Repair means make something work again.", lv: 1 },
      { topic: "Unit 12 · Robots", type: "mc", q: "This robot travels to other planets and sends photos back to the Earth. It is a ___ robot.",
        o: ["space", "home", "doctor", "teacher"],
        x: "A space robot works far from the Earth, for example on the Moon or on other planets.", lv: 2 },
      { topic: "Unit 12 · Robots", type: "mc", q: "Which part of the sentence is wrong? “Ha is the tallest than her two brothers.”", o: ["the tallest than", "is", "her", "two brothers"], x: "With than we use the comparative: taller than. Ha is taller than her two brothers. (Or: Ha is the tallest of the three children.)", lv: 3 },
      { topic: "Reading", type: "tf", p: "vy-robots", q: "Vy visited her grandma in hospital every afternoon.", a: true,
        x: "True. The text says: my grandma was in hospital, and I visited her every afternoon.", lv: 1 },
      { topic: "Reading", type: "tf4", p: "vy-robots", q: "Read the text again. Is each sentence true or false?",
        o: ["Bibo worked in only one room.", "The children liked Bibo's stories.", "Vy's grandma read letters to Bibo.", "Bibo doesn't feel tired at night."],
        a: [false, true, false, true],
        x: "a) False: it took food and medicine to people in twenty rooms. b) True: they loved Bibo because it told them funny stories. c) False: Bibo read the letters to Vy's grandma. d) True: it works day and night and never feels tired.", lv: 2 },
      { topic: "Reading", type: "mc", p: "vy-robots", q: "What can we guess about Vy?",
        o: ["She is very interested in robots.", "She was bored with her hospital visits.", "She wants to work as a nurse.", "She has a robot at home."],
        x: "Vy wants to make a robot like Bibo in the future, so she is very interested in robots.", lv: 3 },
      { topic: "Reading", type: "mc", q: "What does Long's family take to the market?", o: ["Cloth bags", "Plastic bags", "Glass bottles", "Paper boxes"], x: "The text says: we take cloth bags with us to the market.", lv: 1, p: "long-family" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Long and his sister go to school by bike.", "Long's mum throws away old glass bottles.", "Long's grandparents grow vegetables.", "Long cleans up the park every day."], a: [true, false, true, false], x: "a) True: My sister and I go to school by bike. b) False: she keeps old glass bottles and puts sugar, salt and beans in them. c) True: they grow their own vegetables. d) False: Long and his dad clean up the park on Sundays.", lv: 2, p: "long-family" },
      { topic: "Reading", type: "mc", q: "Which of these things would Long's family probably do?", o: ["Plant trees around their house.", "Buy a new plastic bag every day.", "Throw their old clothes into the bin.", "Go to the park near their house by motorbike."], x: "Long's family tries to go green, so they would probably plant trees too. The other things are bad for the environment.", lv: 3, p: "long-family" },
      { topic: "Unit 12 · Robots", type: "mc", q: "Your friend says, “A robot can be a good friend for old people.” You think the same. What do you say?",
        o: ["I agree with you.", "I don't agree with you.", "No, it can't.", "You're welcome."],
        x: "You think the same as your friend, so you agree: I agree with you. If you think differently, you say: I don't agree with you.", lv: 2 }
    ]
  }
});
