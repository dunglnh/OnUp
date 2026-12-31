/* Câu hỏi các đề Tiếng Anh lớp 4 có sẵn. Danh mục (tên, khối, môn, số phút, số câu): data/banks/index.js.
   App chỉ tải file này khi mở một đề trong đó. Dạng câu hỏi: xem đầu data/banks/index.js.
   Đề Tiếng Anh viết 100% tiếng Anh (CLAUDE.md, docs/KE-HOACH-NOI-DUNG.md mục 3): note, topic, lời dặn, câu hỏi, lựa chọn,
   đáp án, lời giải, đoạn đọc. tests/kiem-tra-de.js báo lỗi khi có chữ cái tiếng Việt. */
window.ONTAP_SEED_QUESTIONS = Object.assign(window.ONTAP_SEED_QUESTIONS || {}, {
  /* ---------- Tiếng Anh 4 · Kiểm tra cuối học kì I (Global Success 4, Unit 1–10) ----------
     Dạng đề kiểm tra ở trường (không phải IOE): chọn đáp án, điền từ, chọn từ khác loại, sắp xếp câu, nối câu hỏi với
     câu trả lời, đọc hiểu. Không có câu nghe. Câu và đoạn văn tự soạn, khác câu của bài ôn IOE 4. Hai đề cùng các câu riêng
     của "ta4-ck1-ngau-nhien" bên dưới là kho của đề ngẫu nhiên (Phiên N3b); mã đoạn đọc không trùng nhau trong cả kho. */
  "ta4-ck1-de1": {
    note: "Global Success 4, Units 1–10: My Friends, Time and Daily Routines, My Week, My Birthday Party, Things We Can Do, Our School Facilities, Our Timetables, My Favourite Subjects, Our Sports Day, Our Summer Holidays. No listening (practise listening in IOE 4).",
    passages: {
      "lan": {
        title: "Read the text. Then answer the questions.",
        text: "Hello! My name is Lan. I'm from Viet Nam. I'm in class 4A at Sao Mai Primary School. My new friend is Anna. She's from Australia. Our school is in the town. It has two buildings and a big garden. We have English on Mondays and Thursdays. Anna's favourite subject is art because she likes drawing. I can swim, but Anna can't. Last summer, I was in the mountains with my family."
      }
    },
    questions: [
      { topic: "Unit 1 · My Friends", type: "mc", q: "– Where are you from? – ___", o: ["I'm from Thailand.", "I'm Thailand from.", "I from Thailand.", "I'm nine years old."], x: "Where are you from? asks about your country: I'm from + country. I'm nine years old answers How old are you?", lv: 1 },
      { topic: "Unit 1 · My Friends", type: "fill", q: "Fill in the blank with one word. Linh and I are nine years old. ___ are from Viet Nam.", ans: ["We"], x: "Linh and I = we: We are from Viet Nam.", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "mc", q: "Look at the time: 8:45. What time is it?", o: ["It's eight forty-five.", "It's eight forty.", "It's seven forty-five.", "It's forty-five eight."], x: "Say the hour first, then the minutes: 8:45 is eight forty-five.", lv: 1 },
      { topic: "Unit 2 · Time and Daily Routines", type: "mc", q: "Choose the correct sentence.", o: ["I have breakfast at seven fifteen.", "I have breakfast on seven fifteen.", "I have breakfast in seven fifteen.", "I at seven fifteen have breakfast."], x: "We use at with a time: at seven fifteen. The time comes after have breakfast: I have breakfast at seven fifteen.", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "mc", q: "Put the words in the correct order. you / What time / have lunch / do / ?", o: ["What time do you have lunch?", "What time you do have lunch?", "What time do have you lunch?", "Do you what time have lunch?"], x: "A question about time: What time + do + you + verb? → What time do you have lunch?", lv: 3 },
      { topic: "Unit 3 · My Week", type: "fill", q: "Fill in the blank with one word. Saturday and Sunday are the ___.", ans: ["weekend"], x: "Saturday and Sunday are the two days at the end of the week: the weekend.", lv: 1 },
      { topic: "Unit 3 · My Week", type: "mc", q: "– What do you do on Saturdays? – I ___ housework with my mum and dad.", o: ["do", "listen", "study", "play"], x: "We say do housework. We listen to music, study at school and play games.", lv: 1 },
      { topic: "Unit 4 · My Birthday Party", type: "mc", q: "Choose the odd one out.", o: ["grapes", "lemonade", "juice", "water"], x: "Lemonade, juice and water are drinks. Grapes are fruit, not a drink.", lv: 2 },
      { topic: "Unit 4 · My Birthday Party", type: "mc", q: "– When's your birthday, Mai? – ___", o: ["It's in March.", "It's March in.", "I'm nine years old.", "Yes, it is."], x: "When's your birthday? asks about the month: It's in March. I'm nine years old answers How old are you?", lv: 1 },
      { topic: "Unit 4 · My Birthday Party", type: "fill", q: "Fill in the blank with one word. The first month of the year is ___.", ans: ["January"], x: "The year starts with January, then February, March and April. January is the first month.", lv: 1 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "Choose the correct sentence.", o: ["She can swim very well.", "She can swims very well.", "She cans swim very well.", "She can to swim very well."], x: "After can, we use the verb without -s and without to. We never add -s to can: She can swim very well.", lv: 2 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "– Can your brother roller skate? – ___, he can't. But he can play the guitar.", o: ["No", "Yes", "Not", "Don't"], x: "He can't means no, so the answer starts with No: No, he can't.", lv: 1 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "– ___ is your school? – It's in the town.", o: ["Where", "What", "When", "How many"], x: "It's in the town tells us a place, so the question starts with Where: Where's your school?", lv: 1 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "We run and play football in the school ___.", o: ["playground", "computer room", "building", "village"], x: "We run and play games outside, in the playground. We use computers in the computer room.", lv: 1 },
      { topic: "Unit 7 · Our Timetables", type: "mc", q: "Read the timetable: Monday – maths, Vietnamese, English. Choose the correct sentence.", o: ["On Mondays, I have maths, Vietnamese and English.", "On Mondays, I have music, art and science.", "On Mondays, I have science and English.", "On Mondays, I don't have maths."], x: "On Monday, the timetable has maths, Vietnamese and English.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "fill", q: "Fill in the blank with one word. – When do you have history and geography? – I have ___ on Tuesdays.", ans: ["it"], x: "History and geography is one subject, so we use it: I have it on Tuesdays.", lv: 2 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "I like ___ stories, so my favourite subject is Vietnamese.", o: ["reading", "singing", "running", "counting"], x: "We read stories in Vietnamese lessons, so I like reading stories.", lv: 1 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "My favourite subjects ___ maths and English.", o: ["are", "is", "am", "be"], x: "Maths and English are two subjects, so we use are: My favourite subjects are maths and English.", lv: 2 },
      { topic: "Unit 9 · Our Sports Day", type: "fill", q: "Fill in the blank with one word. Our sports day is in the month after November. It's in ___.", ans: ["December"], x: "December comes after November. It is the last month of the year.", lv: 3 },
      { topic: "Unit 9 · Our Sports Day", type: "mc", q: "Choose the odd one out.", o: ["maths", "football", "badminton", "volleyball"], x: "Football, badminton and volleyball are sports. Maths is a school subject.", lv: 2 },
      { topic: "Unit 10 · Our Summer Holidays", type: "mc", q: "Last summer, I was in the ___. It was quiet, with many trees and fields.", o: ["countryside", "city", "beach", "computer room"], x: "The countryside is quiet and has many trees and fields. A city is busy, with many tall buildings.", lv: 2 },
      { topic: "Unit 10 · Our Summer Holidays", type: "fill", q: "Fill in the blank with one word. – Were you in Tokyo last summer? – No, I ___. I was in Sydney.", ans: ["wasn't", "was not"], x: "We answer Were you…? with Yes, I was or No, I wasn't. I was in Sydney, not Tokyo, so: No, I wasn't.", lv: 3 },
      { topic: "Reading", type: "mc", q: "Where is Anna from?", o: ["She's from Australia.", "She's from Viet Nam.", "She's from America.", "She's from Japan."], x: "The text says: My new friend is Anna. She's from Australia. Lan is from Viet Nam.", lv: 1, p: "lan" },
      { topic: "Reading", type: "tf", q: "Lan and Anna have English on Mondays and Thursdays.", a: true, x: "True. The text says: We have English on Mondays and Thursdays. We means Lan and Anna.", lv: 2, p: "lan" },
      { topic: "Reading", type: "tf", q: "Anna can swim.", a: false, x: "False. The text says: I can swim, but Anna can't. Lan can swim. Anna can't.", lv: 2, p: "lan" }
    ]
  },

  /* Đề 2 (Phiên N3b): cùng phạm vi, mỗi Unit 2–3 câu và một đoạn đọc 3 câu như đề 1; 10 câu Biết, 8 Hiểu, 7 Vận dụng, chia
     theo đúng ma trận của đề ngẫu nhiên (đề 1 có 11 – 11 – 3, nên đề 2 thêm câu Vận dụng: sắp xếp câu, điền từ theo mẫu câu, đọc thời
     khoá biểu, suy luận từ lời mời và từ đoạn đọc). */
  "ta4-ck1-de2": {
    note: "Global Success 4, Units 1–10: My Friends, Time and Daily Routines, My Week, My Birthday Party, Things We Can Do, Our School Facilities, Our Timetables, My Favourite Subjects, Our Sports Day, Our Summer Holidays. No listening (practise listening in IOE 4).",
    passages: {
      "mary": {
        title: "Read the text. Then answer the questions.",
        text: "Hello! My name is Mary. I'm from America. My family and I are in Ha Noi now. I'm in class 4B. My birthday is in July. Every morning, I get up at six thirty and go to school at seven o'clock. I have English on Tuesdays and Fridays. My favourite subject is science because I like animals. I can play the piano, but I can't sing well. Last summer, I was in Da Nang with my family. It was great!"
      }
    },
    questions: [
      { topic: "Unit 1 · My Friends", type: "mc", q: "– Where's he from? – He's from ___.", o: ["Thailand", "thank you", "thirty", "three"], x: "Thailand is a country. Thirty and three are numbers. Thank you is not a place.", lv: 1 },
      { topic: "Unit 1 · My Friends", type: "mc", q: "– Where's your new friend from? – ___ from Malaysia. Her name is Siti.", o: ["She's", "He's", "I'm", "It's"], x: "Her name is Siti, so the friend is a girl. We use she: She's from Malaysia.", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "mc", q: "Nine fifteen is ___.", o: ["9:15", "9:50", "5:15", "9:05"], x: "Say the hour first, then the minutes: nine fifteen is 9:15. Nine fifty is 9:50.", lv: 1 },
      { topic: "Unit 2 · Time and Daily Routines", type: "mc", q: "– What time do you have breakfast? – ___", o: ["At six forty-five.", "In the kitchen.", "It's Monday.", "With my family."], x: "What time asks about the time, so the answer is a time: At six forty-five.", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "order", q: "Put the words in the correct order.", o: ["My sister and I", "get up", "at", "five forty-five", "every day."], x: "Start with the people, then the activity, then at + the time: My sister and I get up at five forty-five every day.", lv: 3 },
      { topic: "Unit 3 · My Week", type: "mc", q: "The day after Wednesday is ___.", o: ["Thursday", "Tuesday", "Sunday", "Monday"], x: "The days of the week are Monday, Tuesday, Wednesday, Thursday… Thursday comes after Wednesday.", lv: 1 },
      { topic: "Unit 3 · My Week", type: "order", q: "Put the words in the correct order.", o: ["We", "don't go", "to school", "on", "Sundays."], x: "Start with We, then don't go to school, then on + the day: We don't go to school on Sundays.", lv: 3 },
      { topic: "Unit 4 · My Birthday Party", type: "fill", q: "Fill in the blank with one word. The month after January is ___.", ans: ["February"], x: "The year starts with January, February, March… February comes after January.", lv: 1 },
      { topic: "Unit 4 · My Birthday Party", type: "mc", q: "Choose the odd one out.", o: ["party", "chips", "jam", "grapes"], x: "Chips, jam and grapes are things we eat. A party is not food.", lv: 2 },
      { topic: "Unit 4 · My Birthday Party", type: "mc", q: "Mai says to Lucy: “My birthday party is on the day after Saturday. Please come at three o'clock.” Choose the correct sentence.", o: ["Mai's party is on Sunday.", "Mai's party is on Saturday.", "Lucy's party is on Sunday.", "Mai's party is at three thirty."], x: "The day after Saturday is Sunday, so Mai's party is on Sunday at three o'clock. It is Mai's party, not Lucy's.", lv: 3 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "I can ___ a horse and a bike.", o: ["ride", "play", "swim", "sing"], x: "We ride a horse and ride a bike. We play games, swim in the water and sing songs.", lv: 1 },
      { topic: "Unit 5 · Things We Can Do", type: "match", q: "Match the questions with the answers.", l: ["Can you play the piano?", "Can your sister dance?", "Can your brothers swim?"], r: ["Yes, I can.", "Yes, she can.", "No, they can't.", "Yes, it is."], x: "Can you…? → Yes, I can. Your sister = she: Yes, she can. Your brothers = they: No, they can't. Yes, it is answers an Is it…? question.", lv: 2 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "My school is in the ___. There are many tall buildings and a lot of people.", o: ["city", "village", "mountains", "garden"], x: "A city has many tall buildings and a lot of people. A village is small.", lv: 1 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "Choose the odd one out.", o: ["teacher", "building", "garden", "playground"], x: "A building, a garden and a playground are places at school. A teacher is a person.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "mc", q: "– Do you have art today? – No, ___. I have it on Fridays.", o: ["I don't", "I'm not", "it isn't", "I can't"], x: "Do you have…? asks about you. You don't have art today, so the answer is No, I don't.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "fill", q: "Read the timetable: Tuesday – science, maths, art; Wednesday – English, Vietnamese, music. Fill in the blank with one word. – When do you have music? – On ___.", ans: ["Wednesday", "Wednesdays"], x: "Music is on the timetable for Wednesday: I have it on Wednesday.", lv: 3 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "– What's your favourite subject? – ___", o: ["It's maths.", "It's Monday.", "It's seven o'clock.", "It's in May."], x: "The question asks about a school subject. Maths is a subject. Monday is a day and May is a month.", lv: 1 },
      { topic: "Unit 8 · My Favourite Subjects", type: "fill", q: "Fill in the blank with one word. – ___ do you like art? – Because I like drawing.", ans: ["Why"], x: "The answer starts with Because, so the question starts with Why: Why do you like art?", lv: 2 },
      { topic: "Unit 9 · Our Sports Day", type: "mc", q: "The month after April is ___.", o: ["May", "March", "June", "August"], x: "The months go March, April, May, June… May comes after April.", lv: 1 },
      { topic: "Unit 9 · Our Sports Day", type: "order", q: "Put the words in the correct order.", o: ["Our", "sports day", "is", "in", "June."], x: "Start with Our sports day, then is, then in + the month: Our sports day is in June.", lv: 3 },
      { topic: "Unit 10 · Our Summer Holidays", type: "mc", q: "Last summer, I was ___ the beach with my family.", o: ["on", "of", "to", "under"], x: "We say on the beach, in the mountains and at the campsite: I was on the beach.", lv: 1 },
      { topic: "Unit 10 · Our Summer Holidays", type: "fill", q: "Fill in the blank with one word. – ___ you in the school garden yesterday? – Yes, I was. It was fun!", ans: ["Were"], x: "The answer is Yes, I was, so the question is Were you…?: Were you in the school garden yesterday?", lv: 3 },
      { topic: "Reading", type: "mc", q: "When is Mary's birthday?", o: ["It's in July.", "It's in June.", "It's on Tuesday.", "It's at seven o'clock."], x: "The text says: My birthday is in July.", lv: 1, p: "mary" },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Mary is from America.", "Mary has English on Mondays and Fridays.", "Mary likes science because she likes animals.", "Mary can sing well."], a: [true, false, true, false], x: "a) True: I'm from America. b) False: Mary has English on Tuesdays and Fridays. c) True: My favourite subject is science because I like animals. d) False: I can't sing well.", lv: 2, p: "mary" },
      { topic: "Reading", type: "order", q: "Put the words in the correct order to answer the question: Where was Mary last summer?", o: ["She", "was", "in Da Nang", "last summer."], x: "Mary says: Last summer, I was in Da Nang. We talk about Mary with she: She was in Da Nang last summer.", lv: 3, p: "mary" }
    ]
  },

  /* ---------- Tiếng Anh 4 · Đề ngẫu nhiên cuối học kì I: câu riêng của ngân hàng (26 câu đầu: Phiên N3b; 36 câu sau: Phiên BS4-9-hk1-ta) ----------
     Kho câu của đề ngẫu nhiên = 62 câu dưới đây + 50 câu của hai đề cố định ở trên (mọi câu có lv). 36 câu sau thêm ở các ô có rút câu, để
     mỗi Unit có 10 câu chấm tự động cho đề “Ôn chủ đề” (bốn hình tự vẽ: đồng hồ, trường ở vùng núi, áp phích, khu cắm trại). Ma trận trong
     data/banks/index.js: mỗi lần rút 25 câu, 10 Biết, 8 Hiểu, 7 Vận dụng; mỗi Unit 2–3 câu, Reading 3 câu; ô (chủ đề, mức) nào
     cũng có ít nhất gấp đôi số câu ô đó rút. Câu riêng chỉ nằm ở ô ma trận có rút câu, phần nhiều là câu Vận dụng (sắp xếp
     câu, điền từ theo mẫu câu, đọc thời khoá biểu), cùng hai đoạn đọc, mỗi đoạn 3 câu đủ ba mức. Câu và đoạn văn tự soạn. */
  "ta4-ck1-ngau-nhien": {
    note: "Global Success 4, Units 1–10, like Test 1 and Test 2. No listening (practise listening in IOE 4).",
    passages: {
      "phong": {
        title: "Read the text. Then answer the questions.",
        text: "My name is Phong. I'm ten years old and I'm in class 4C. My school is big and beautiful. It has three buildings, a garden and two computer rooms. I have English on Mondays, Wednesdays and Fridays. My favourite subject is PE because I like playing football. My friend Akio is from Japan. He can draw very well, but he can't play football."
      },
      "lucy": {
        title: "Read the text. Then answer the questions.",
        text: "Hi, I'm Lucy. I'm from Britain. Last summer, I was in Viet Nam. First, I was in Phu Quoc with my parents. Then I was in Ha Noi with my friend Mai. Mai's birthday is in August, and I was at her birthday party. It was great!"
      }
    },
    questions: [
      { topic: "Unit 1 · My Friends", type: "mc", q: "Choose the correct question. – ___ – I'm from Britain.", o: ["Where are you from?", "Where is you from?", "What are you from?", "How old are you?"], x: "I'm from Britain answers a question about your country: Where are you from?", lv: 1 },
      { topic: "Unit 1 · My Friends", type: "match", q: "Match the questions with the answers.", l: ["Where are you from?", "Where's he from?", "Where's she from?"], r: ["I'm from Malaysia.", "He's from Japan.", "She's from Singapore.", "It's Tuesday."], x: "Where are you from? → I'm from Malaysia. Where's he from? → He's from Japan. Where's she from? → She's from Singapore. It's Tuesday answers What day is it today?", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "tf4", q: "Look at Linh's day: get up – 6:15, have breakfast – 6:30, go to school – 6:45, have lunch – 11:15. Linh says these sentences. Is each sentence true or false?", o: ["I get up at six fifteen.", "I have breakfast at six thirty.", "I go to school at seven forty-five.", "I have lunch at eleven fifteen."], a: [true, true, false, true], x: "a) True: 6:15 is six fifteen. b) True: 6:30 is six thirty. c) False: Linh goes to school at 6:45, six forty-five. d) True: 11:15 is eleven fifteen.", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "fill", q: "Fill in the blank with one word. – What time do you go to ___? – At nine thirty. Good night, Mum!", ans: ["bed"], x: "We say Good night when we go to bed: What time do you go to bed?", lv: 3 },
      { topic: "Unit 3 · My Week", type: "fill", q: "Fill in the blank with one word. – What day is it today? – It's ___. It's the last school day of the week.", ans: ["Friday"], x: "We go to school five days a week. The last school day is Friday.", lv: 3 },
      { topic: "Unit 3 · My Week", type: "order", q: "Put the words in the correct order.", o: ["My friends and I", "play", "football", "on", "Saturdays."], x: "A sentence starts with the person, then the verb: My friends and I play football. The day comes last: on Saturdays.", lv: 3 },
      { topic: "Unit 4 · My Birthday Party", type: "mc", q: "Choose the correct question for the answer: I want some lemonade.", o: ["What do you want to drink?", "When's your birthday?", "What day is it today?", "What time is it?"], x: "Lemonade is a drink, so the question is: What do you want to drink?", lv: 2 },
      { topic: "Unit 4 · My Birthday Party", type: "order", q: "Put the words in the correct order.", o: ["When", "is", "your", "birthday", "party?"], x: "A question about the time of an event starts with When: When is your birthday party?", lv: 3 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "I can play the ___.", o: ["guitar", "bike", "horse", "swim"], x: "We play the guitar. We ride a bike and ride a horse. Swim is a verb: I can swim.", lv: 1 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "Choose the odd one out.", o: ["piano", "sing", "swim", "draw"], x: "Sing, swim and draw are things we can do. A piano is a thing we play.", lv: 2 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "– How many computer rooms are there at your school? – ___", o: ["There is one.", "There are one.", "It's one.", "There is two."], x: "For one thing, we say There is one. For more than one, we use There are.", lv: 2 },
      { topic: "Unit 6 · Our School Facilities", type: "fill", q: "Fill in the blank with one word. There ___ four buildings at my school.", ans: ["are"], x: "Four buildings is more than one, so we use There are.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "order", q: "Put the words in the correct order.", o: ["What", "subjects", "do you have", "on Fridays?"], x: "Start with the question words What subjects, then do you have, then the day: What subjects do you have on Fridays?", lv: 3 },
      { topic: "Unit 7 · Our Timetables", type: "tf4", q: "Read Nam's timetable: Monday – maths, English, music; Tuesday – Vietnamese, science, art; Wednesday – maths, Vietnamese, English. Is each sentence true or false?", o: ["Nam has maths on Mondays and Wednesdays.", "Nam has art on Wednesdays.", "Nam has three subjects on Tuesdays.", "Nam has English on Tuesdays."], a: [true, false, true, false], x: "a) True: maths is on Monday and Wednesday. b) False: art is on Tuesday. c) True: Vietnamese, science and art. d) False: English is on Monday and Wednesday.", lv: 3 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "We use computers in ___ lessons.", o: ["IT", "music", "art", "PE"], x: "In IT lessons, we use computers. We sing in music, draw in art and run and play sports in PE.", lv: 1 },
      { topic: "Unit 8 · My Favourite Subjects", type: "match", q: "Match the questions with the answers.", l: ["Why do you like maths?", "Do you like music?", "Is music your favourite subject?"], r: ["Because I want to be a maths teacher.", "Yes, I do.", "No, it isn't.", "I have it on Tuesdays."], x: "Why…? → Because I want to be a maths teacher. Do you like…? → Yes, I do. Is…? → No, it isn't. I have it on Tuesdays answers When do you have…?", lv: 2 },
      { topic: "Unit 9 · Our Sports Day", type: "mc", q: "– When's your sports day? – It's in ___.", o: ["September", "Sunday", "sports", "seven"], x: "When's your sports day? asks about a month. September is a month. Sunday is a day and seven is a number.", lv: 1 },
      { topic: "Unit 9 · Our Sports Day", type: "fill", q: "Fill in the blank with one word. Our sports day is in the last month of the year. It's in ___.", ans: ["December"], x: "The year ends with October, November and December. December is the last month.", lv: 3 },
      { topic: "Unit 10 · Our Summer Holidays", type: "mc", q: "Last summer, I was on the ___. The sea was blue and beautiful.", o: ["beach", "campsite", "countryside", "village"], x: "The sea is next to the beach, so I was on the beach.", lv: 1 },
      { topic: "Unit 10 · Our Summer Holidays", type: "order", q: "Put the words in the correct order.", o: ["Were", "you", "in Sydney", "last", "summer?"], x: "A yes/no question about the past starts with Were: Were you in Sydney last summer?", lv: 3 },
      { topic: "Reading", type: "mc", q: "How many computer rooms are there at Phong's school?", o: ["There are two.", "There is one.", "There are three.", "It's in the town."], x: "The text says: It has three buildings, a garden and two computer rooms.", lv: 1, p: "phong" },
      { topic: "Reading", type: "tf", q: "Akio can play football very well.", a: false, x: "False. The text says: He can draw very well, but he can't play football.", lv: 2, p: "phong" },
      { topic: "Reading", type: "mc", q: "Today is Wednesday. Choose the correct sentence.", o: ["Phong has English today.", "Phong doesn't have English today.", "Phong has English on Tuesdays.", "Phong doesn't go to school today."], x: "Phong has English on Mondays, Wednesdays and Fridays. Today is Wednesday, so Phong has English today.", lv: 3, p: "phong" },
      { topic: "Reading", type: "mc", q: "Where was Lucy first?", o: ["In Phu Quoc", "In Ha Noi", "In Britain", "At Mai's birthday party"], x: "The text says: First, I was in Phu Quoc with my parents. Then Lucy was in Ha Noi.", lv: 1, p: "lucy" },
      { topic: "Reading", type: "tf", q: "Lucy was at Mai's birthday party in Ha Noi.", a: true, x: "True. Lucy visited Mai in Ha Noi and was at her birthday party.", lv: 2, p: "lucy" },
      { topic: "Reading", type: "mc", q: "When was Lucy in Ha Noi?", o: ["In August", "In May", "In July", "In March"], x: "Lucy was at Mai's birthday party in Ha Noi, and Mai's birthday is in August. So Lucy was in Ha Noi in August.", lv: 3, p: "lucy" },
      { topic: "Unit 1 · My Friends", type: "mc", q: "Read the pupil card: Name – Emma; Age – ten; Country – America. Choose the correct sentence.",
        o: ["Emma is from America.", "Emma is from Viet Nam.", "Emma is nine years old.", "Emma is a teacher."],
        x: "The card says Country – America: Emma is from America. She is ten years old.", lv: 1 },
      { topic: "Unit 1 · My Friends", type: "mc", q: "Hana is from Japan, and Yuki is from Japan, ___.",
        o: ["too", "two", "to", "and"],
        x: "Hana and Yuki are from Japan: Yuki is from Japan, too. Two is a number.", lv: 1 },
      { topic: "Unit 1 · My Friends", type: "order", q: "Put the sentences in the correct order.",
        o: ["Tom: Hi, Mai. Who's that?", "Mai: That's Ben, my new friend.", "Tom: Oh, where's Ben from?", "Mai: He's from Australia."],
        x: "Who's that? goes with That's Ben. Where's Ben from? goes with He's from Australia.", lv: 2 },
      { topic: "Unit 1 · My Friends", type: "mc", q: "Choose the correct sentence.",
        o: ["My friend Sam is from Britain.", "My friend sam is from Britain.", "My friend Sam is from britain.", "my friend Sam is from Britain."],
        x: "Use a big M in My, a big S in Sam and a big B in Britain. Sam is a name, and Britain is a country.", lv: 2 },
      { topic: "Unit 2 · Time and Daily Routines", type: "mc", q: "Look at the clock. What time is it?",
        o: ["It's four thirty.", "It's five thirty.", "It's six twenty.", "It's four fifteen."],
        svg: "<svg viewBox=\"0 0 320 168\" width=\"320\"><title>A clock. The small hand is between 4 and 5. The big hand is at 6.</title><circle cx=\"160\" cy=\"84\" r=\"76\" fill=\"surface\" stroke-width=\"3\"/><line x1=\"160\" y1=\"10\" x2=\"160\" y2=\"17\" stroke=\"muted\" stroke-width=\"3\"/><line x1=\"197\" y1=\"19.9\" x2=\"193.5\" y2=\"26\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"224.1\" y1=\"47\" x2=\"218\" y2=\"50.5\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"234\" y1=\"84\" x2=\"227\" y2=\"84\" stroke=\"muted\" stroke-width=\"3\"/><line x1=\"224.1\" y1=\"121\" x2=\"218\" y2=\"117.5\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"197\" y1=\"148.1\" x2=\"193.5\" y2=\"142\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"158\" x2=\"160\" y2=\"151\" stroke=\"muted\" stroke-width=\"3\"/><line x1=\"123\" y1=\"148.1\" x2=\"126.5\" y2=\"142\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"95.9\" y1=\"121\" x2=\"102\" y2=\"117.5\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"86\" y1=\"84\" x2=\"93\" y2=\"84\" stroke=\"muted\" stroke-width=\"3\"/><line x1=\"95.9\" y1=\"47\" x2=\"102\" y2=\"50.5\" stroke=\"muted\" stroke-width=\"1.5\"/><line x1=\"123\" y1=\"19.9\" x2=\"126.5\" y2=\"26\" stroke=\"muted\" stroke-width=\"1.5\"/><text x=\"188\" y=\"41\" text-anchor=\"middle\">1</text><text x=\"208.5\" y=\"61.5\" text-anchor=\"middle\">2</text><text x=\"216\" y=\"89.5\" text-anchor=\"middle\">3</text><text x=\"208.5\" y=\"117.5\" text-anchor=\"middle\">4</text><text x=\"188\" y=\"138\" text-anchor=\"middle\">5</text><text x=\"160\" y=\"145.5\" text-anchor=\"middle\">6</text><text x=\"132\" y=\"138\" text-anchor=\"middle\">7</text><text x=\"111.5\" y=\"117.5\" text-anchor=\"middle\">8</text><text x=\"104\" y=\"89.5\" text-anchor=\"middle\">9</text><text x=\"111.5\" y=\"61.5\" text-anchor=\"middle\">10</text><text x=\"132\" y=\"41\" text-anchor=\"middle\">11</text><text x=\"160\" y=\"33.5\" text-anchor=\"middle\">12</text><line x1=\"160\" y1=\"84\" x2=\"160\" y2=\"126\" stroke-width=\"3\"/><line x1=\"160\" y1=\"84\" x2=\"179.1\" y2=\"103.1\" stroke-width=\"6\"/><circle cx=\"160\" cy=\"84\" r=\"5\" fill=\"ink\" stroke=\"none\"/></svg>",
        x: "The small hand goes from 4 to 5: we say four. The big hand is at 6: we say thirty.", lv: 1 },
      { topic: "Unit 2 · Time and Daily Routines", type: "order", q: "This is Hung's school day. Put the sentences in the correct order.",
        o: ["At five thirty, I get up and wash my face.", "I have breakfast with my mum at six o'clock.", "Then I go to school with my sister at seven o'clock.", "At three thirty, I chat with my friends at school.", "At seven fifteen, I have dinner at home."],
        x: "Hung's day: get up, have breakfast, go to school, chat with friends at school, then have dinner at home.", lv: 3 },
      { topic: "Unit 3 · My Week", type: "mc", q: "Look at Hoa's week: Mon – football; Tue – chess; Thu – music. Hoa says: “I play chess on ___.”",
        o: ["Tuesdays", "Thursdays", "Mondays", "Saturdays"],
        x: "Mon is Monday, and Tue is Tuesday. Hoa plays chess on Tuesdays.", lv: 1 },
      { topic: "Unit 3 · My Week", type: "match", q: "Match to make sentences.",
        l: ["On Saturdays, I watch", "On Sundays, we stay", "On Mondays, I go"],
        r: ["TV with my dad.", "at home with Mum.", "to the library with Linh.", "housework with my sister."],
        x: "We say watch TV, stay at home and go to the library.", lv: 1 },
      { topic: "Unit 3 · My Week", type: "mc", q: "Nam: “I play badminton on Mondays and Fridays.” Linh: “I play badminton on Mondays and Wednesdays.” Today, Nam and Linh play badminton at school. What day is it today?",
        o: ["It's Monday.", "It's Friday.", "It's Wednesday.", "It's Sunday."],
        x: "Nam plays badminton on Mondays, and Linh plays badminton on Mondays: It's Monday.", lv: 3 },
      { topic: "Unit 3 · My Week", type: "mc", q: "– Let's play basketball on Saturday, Nam. – Sorry! ___ – OK. Let's play on Sunday.",
        o: ["I study English on Saturdays.", "I study English on Sundays.", "I don't study English on Saturdays.", "My friend is from Japan."],
        x: "Nam can't play on Saturday: he studies English on Saturdays. He can play on Sunday.", lv: 3 },
      { topic: "Unit 4 · My Birthday Party", type: "mc", q: "Choose the correct sentence.",
        o: ["I want some chips and some juice.", "I want some chip and some juice.", "I want chips some and juice some.", "I wants some chips and some juice."],
        x: "One chip, two chips: we say some chips. With I, we say I want.", lv: 2 },
      { topic: "Unit 4 · My Birthday Party", type: "order", q: "Put the sentences in the correct order.",
        o: ["Nam: Happy birthday, Lucy! This hat is for you.", "Lucy: Thank you, Nam. It's nice! Would you like some lemonade?", "Nam: No, thanks. I'd like some water, please.", "Lucy: OK. Here's your water."],
        x: "Thank you goes with Happy birthday! No, thanks goes with Would you like some lemonade?", lv: 3 },
      { topic: "Unit 5 · Things We Can Do", type: "match", q: "Match to make sentences.",
        l: ["My mum can cook", "Nam can fly", "We can play"],
        r: ["rice and fish.", "a kite.", "badminton.", "a horse."],
        x: "We say cook rice, fly a kite and play badminton.", lv: 1 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "A horse can ___ fast.",
        o: ["run", "ride", "fly", "cook"],
        x: "A horse has four legs. It can run fast.", lv: 1 },
      { topic: "Unit 5 · Things We Can Do", type: "fill", q: "Fill in the blank with one word. – Can you and your brother cook, Mai? – Yes, ___ can.", ans: ["we"],
        x: "You and your brother = Mai and her brother. Mai says we: Yes, we can.", lv: 2 },
      { topic: "Unit 5 · Things We Can Do", type: "mc", q: "Linh can run, swim and play football. She can't sing, and she can't draw. Which school club is good for Linh?",
        o: ["the sports club", "the music club", "the art club", "the English club"],
        x: "Running, swimming and football are sports: The sports club is good for Linh.", lv: 2 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "Look at the picture. This school is in the ___.",
        o: ["mountains", "city", "town", "garden"],
        svg: "<svg viewBox=\"0 0 320 180\" width=\"320\"><title>A small school. There are big mountains and trees near it.</title><path d=\"M2 150L78 34L152 150Z\" fill=\"ok-soft\" stroke-width=\"2\"/><path d=\"M78 34L59.7 62L70 57L78 66L87 57L95.9 62Z\" fill=\"surface\" stroke-width=\"2\"/><path d=\"M168 150L246 22L318 150Z\" fill=\"ok-soft\" stroke-width=\"2\"/><path d=\"M246 22L225.7 55.4L236 50L246 60L256 50L264.8 55.4Z\" fill=\"surface\" stroke-width=\"2\"/><path d=\"M84 150L160 52L236 150Z\" fill=\"ok-soft\" stroke-width=\"2\"/><line x1=\"2\" y1=\"172\" x2=\"318\" y2=\"172\" stroke=\"muted\" stroke-width=\"2\"/><rect x=\"112\" y=\"112\" width=\"96\" height=\"60\" fill=\"sun-soft\" stroke-width=\"2\"/><path d=\"M104 112L160 88L216 112Z\" fill=\"bad-soft\" stroke-width=\"2\"/><text x=\"160\" y=\"131\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\">SCHOOL</text><rect x=\"150\" y=\"146\" width=\"20\" height=\"26\" fill=\"surface\" stroke-width=\"2\"/><rect x=\"121\" y=\"144\" width=\"18\" height=\"14\" fill=\"acc-soft\" stroke-width=\"2\"/><rect x=\"181\" y=\"144\" width=\"18\" height=\"14\" fill=\"acc-soft\" stroke-width=\"2\"/><path d=\"M40 172V152M280 172V152\" stroke-width=\"4\"/><path d=\"M40 122L26 154H54ZM280 122L266 154H294Z\" fill=\"ok\" fill-opacity=\"0.45\" stroke-width=\"2\"/></svg>",
        x: "We can see big mountains in the picture: This school is in the mountains.", lv: 1 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "Our school has one big ___. We have a library, a gym and ten classrooms in it.",
        o: ["building", "garden", "playground", "village"],
        x: "We have rooms in a building: a library, a gym and classrooms.", lv: 1 },
      { topic: "Unit 6 · Our School Facilities", type: "tf4", q: "Read about Minh's school: “My school is in a small town. It has two buildings and one garden. We have a library, but we don't have a gym.” Is each sentence true or false?",
        o: ["Minh's school is in a village.", "Minh's school has two buildings.", "Minh's school has two gardens.", "Minh's school doesn't have a gym."],
        a: [false, true, false, true],
        x: "a) False: the school is in a town. b) True: it has two buildings. c) False: it has one garden. d) True: it doesn't have a gym.", lv: 2 },
      { topic: "Unit 6 · Our School Facilities", type: "mc", q: "My school has a nice garden. We play chess ___ at break time.",
        o: ["there", "it", "they", "this"],
        x: "We play chess there = we play chess in the garden.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "mc", q: "We go to school five days a week, and we have maths on all five days. We have maths ___ school day.",
        o: ["every", "today", "on", "many"],
        x: "Maths on all five school days = maths every school day. With on, we say on school days.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "match", q: "Match the subjects with the sentences.",
        l: ["maths", "art", "music"],
        r: ["“Five and six is eleven.”", "“I have red, blue and green pencils.”", "“Listen to this song.”", "“Can you swim, Nam?”"],
        x: "We have numbers in maths, colours in art and songs in music.", lv: 2 },
      { topic: "Unit 7 · Our Timetables", type: "tf4", q: "Look at the timetables for Monday: Class 4A – maths, art, English, music; Class 4B – English, science, maths, Vietnamese. Is each sentence true or false?",
        o: ["Class 4B has art on Monday.", "The two classes have maths on Monday.", "The two classes have English on Monday.", "Class 4A has science on Monday."],
        a: [false, true, true, false],
        x: "a) False: Class 4A has art. b) True: maths is on the two timetables. c) True: English is on the two timetables. d) False: Class 4B has science.", lv: 3 },
      { topic: "Unit 7 · Our Timetables", type: "mc", q: "Look at Lan's school day: maths – 8:00; English – 8:45; art – 9:45. It's nine o'clock now. What subject does Lan have now?",
        o: ["English", "maths", "art", "Vietnamese"],
        x: "English is at 8:45, and art is at 9:45. It's nine o'clock: Lan has English now.", lv: 3 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "Mr Nam makes nice pictures of trees and flowers. He's a ___.",
        o: ["painter", "singer", "driver", "maths teacher"],
        x: "A painter makes pictures. A singer sings songs.", lv: 1 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "I like English. I can ___ a letter to my friend in Britain.",
        o: ["write", "sing", "cook", "listen"],
        x: "We write letters. We sing songs and cook rice.", lv: 1 },
      { topic: "Unit 8 · My Favourite Subjects", type: "order", q: "Put the words in the correct order.",
        o: ["My brother's", "favourite", "subject", "is", "maths."],
        x: "We say favourite subject, not subject favourite: My brother's favourite subject is maths.", lv: 2 },
      { topic: "Unit 8 · My Favourite Subjects", type: "mc", q: "Linh says to Tom: “My favourite subject is music. What about you?” What does Linh ask Tom?",
        o: ["What's your favourite subject?", "Do you have music on Mondays, Tom?", "Where are you from?", "Can you sing?"],
        x: "What about you? goes with My favourite subject is music. Linh asks: What's your favourite subject?", lv: 2 },
      { topic: "Unit 9 · Our Sports Day", type: "mc", q: "Look at the poster. When's the sports day?",
        o: ["It's in October.", "It's in August.", "It's in July.", "It's on Saturday."],
        svg: "<svg viewBox=\"0 0 320 190\" width=\"320\"><title>A poster. It says: School sports day, 15 OCT, in the playground.</title><rect x=\"8\" y=\"8\" width=\"304\" height=\"174\" rx=\"10\" fill=\"sun-soft\" stroke-width=\"3\"/><text x=\"160\" y=\"48\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\">SCHOOL SPORTS DAY</text><text x=\"160\" y=\"102\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\">15 OCT</text><text x=\"160\" y=\"134\" text-anchor=\"middle\" font-size=\"18\">in the playground</text><circle cx=\"52\" cy=\"96\" r=\"21\" fill=\"surface\" stroke-width=\"2.5\"/><path d=\"M52 87L60.6 93.2L57.3 103.3H46.7L43.4 93.2Z\" fill=\"ink\" stroke=\"none\"/><path d=\"M52 87V75.4M60.6 93.2L71.6 89.6M57.3 103.3L64.1 112.7M46.7 103.3L39.9 112.7M43.4 93.2L32.4 89.6\" stroke-width=\"2\"/><circle cx=\"267\" cy=\"96\" r=\"24\" fill=\"sun\" fill-opacity=\"0.45\" stroke-width=\"2.5\"/><path d=\"M267 72V120M243 96H291M250 79.1Q262 96 250 112.9M284 79.1Q272 96 284 112.9\" stroke-width=\"2\"/><path d=\"M24 160H296\" stroke=\"muted\" stroke-width=\"2\" stroke-dasharray=\"10 6\"/></svg>",
        x: "On the poster, OCT is October: It's in October.", lv: 1 },
      { topic: "Unit 9 · Our Sports Day", type: "mc", q: "We don't play ___ with a ball.",
        o: ["badminton", "football", "volleyball", "basketball"],
        x: "We play football, volleyball and basketball with a ball, but we don't play badminton with a ball.", lv: 1 },
      { topic: "Unit 9 · Our Sports Day", type: "tf4", q: "Look at Class 4C's sports day: 7:30 – running (Lan, Nam); 8:15 – badminton (Lan, Hoa); 9:00 – football (Nam, Minh). Is each sentence true or false?",
        o: ["Lan plays badminton with Hoa.", "The football game is at nine o'clock.", "Nam and Lan play football.", "Hoa runs at seven thirty."],
        a: [true, true, false, false],
        x: "a) True: badminton – Lan, Hoa. b) True: 9:00 is nine o'clock. c) False: Nam plays football with Minh. d) False: Lan and Nam run at seven thirty.", lv: 3 },
      { topic: "Unit 9 · Our Sports Day", type: "order", q: "Put the words in the correct order.",
        o: ["On sports day,", "the girls", "play", "volleyball", "in the gym."],
        x: "Say the day, then the girls and the sport, then the place: On sports day, the girls play volleyball in the gym.", lv: 3 },
      { topic: "Unit 10 · Our Summer Holidays", type: "mc", q: "Look at the picture. Ben was at this place last summer. It's a ___.",
        o: ["campsite", "beach", "playground", "gym"],
        svg: "<svg viewBox=\"0 0 320 176\" width=\"320\"><title>Two tents near some trees. There is a small fire.</title><path d=\"M34 146V126M292 146V122\" stroke-width=\"5\"/><path d=\"M34 60L12 128H56ZM292 48L268 126H316Z\" fill=\"ok-soft\" stroke-width=\"2\"/><path d=\"M66 148L112 70L158 148Z\" fill=\"sun-soft\" stroke-width=\"2.5\"/><path d=\"M112 70L96 148H128Z\" fill=\"surface\" stroke-width=\"2.5\"/><path d=\"M176 148L218 78L260 148Z\" fill=\"acc-soft\" stroke-width=\"2.5\"/><path d=\"M218 78L203 148H233Z\" fill=\"surface\" stroke-width=\"2.5\"/><path d=\"M4 148H316\" stroke=\"muted\" stroke-width=\"2\"/><path d=\"M150 170L186 160M150 160L186 170\" stroke-width=\"5\"/><path d=\"M168 128Q156 144 160 154Q168 162 176 154Q180 144 168 128Z\" fill=\"sun\" fill-opacity=\"0.45\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"30\" r=\"15\" fill=\"sun-soft\" stroke-width=\"2\"/></svg>",
        x: "The small houses in the picture are tents. People stay in tents at a campsite.", lv: 1 },
      { topic: "Unit 10 · Our Summer Holidays", type: "fill", q: "Fill in the blank with one word. Today is Tuesday. ___ was Monday.", ans: ["Yesterday"],
        x: "Monday, Tuesday: yesterday was Monday, and today is Tuesday.", lv: 1 },
      { topic: "Unit 10 · Our Summer Holidays", type: "mc", q: "Last summer, Hoa was in Australia, Quan was in Japan, Linh was in Britain and Tam was in Singapore. Who was in Tokyo?",
        o: ["Quan", "Hoa", "Linh", "Tam"],
        x: "Tokyo is in Japan, and Quan was in Japan last summer.", lv: 3 },
      { topic: "Unit 10 · Our Summer Holidays", type: "order", q: "Put the words in the correct order.",
        o: ["Last summer,", "my holiday", "in London", "was", "great!"],
        x: "In London goes with my holiday, and great goes with was: Last summer, my holiday in London was great!", lv: 3 }
    ]
  },

  /* ---------- Tiếng Anh 4 · Kiểm tra cuối năm học (Global Success 4 tập hai, Unit 11–20, Review 3, 4; Phiên N15) ----------
     Dạng đề kiểm tra ở trường như cuối kì I: chọn đáp án, phát âm (âm trong từ của Unit 11–15), trọng âm từ hai âm tiết (Unit
     16–20, lời dặn "Choose the word with a different stress pattern."), chọn từ khác loại, điền từ, sắp xếp câu, nối câu hỏi với câu
     trả lời, đọc hiểu. Không có câu nghe, không có câu tự luận. Từ, mẫu câu theo Book map (trang in 4–5) và các trang của từng Unit
     trong sách in năm 2026: ngôi thứ ba thêm -s, -es từ Unit 12; quá khứ chỉ có was, were (Unit 10) và "What was the weather
     like…?" (Unit 16); thì hiện tại tiếp diễn ở Unit 20. Câu và đoạn văn tự soạn, khác câu, bài đọc, bài hát của sách và câu của bài
     ôn IOE 4. Mỗi đề 25 câu, mỗi Unit 2–3 câu, Reading 3 câu một đoạn đọc (mức 1-2-3); 10 Biết, 8 Hiểu, 7 Vận dụng, chia đúng theo
     ma trận của đề ngẫu nhiên. Hai đề cùng các câu riêng của "ta4-ck2-ngau-nhien" bên dưới là kho của đề ngẫu nhiên; mã đoạn đọc
     không trùng nhau trong cả kho. */
  "ta4-ck2-de1": {
    note: "Global Success 4, Units 11–20: My Home, Jobs, Appearance, Daily Activities, My Family's Weekends, Weather, In the City, At the Shopping Centre, The Animal World, At Summer Camp. No listening (practise listening in IOE 4).",
    passages: {
      "vy": {
        title: "Read the text. Then answer the questions.",
        text: "Hi, I'm Vy. My home is in a town near Ha Noi. My father is a doctor. He works in the city. My mother works at my school. She is a music teacher. On Saturdays, my father does yoga, and my mother and I go to the bookshop. On Sundays, we visit my grandparents in the countryside."
      }
    },
    questions: [
      { topic: "Unit 11 · My Home", type: "mc", q: "My grandmother lives ___ Hung Vuong Road.", o: ["in", "of", "to", "from"], x: "We use in with the name of a road: My grandmother lives in Hung Vuong Road.", lv: 1 },
      { topic: "Unit 11 · My Home", type: "mc", q: "Choose the odd one out.", o: ["pupil", "quiet", "noisy", "big"], x: "A pupil is a person. Quiet, noisy and big are not people.", lv: 2 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "– What does Thu's mother do? – ___", o: ["She's a nurse.", "He's a cook.", "She's at the zoo.", "She's forty."], x: "What does Thu's mother do? asks about a job. Thu's mother = she, so we say: She's a nurse.", lv: 1 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "My father is ___ office worker, and my brother is ___ actor.", o: ["an / an", "a / an", "an / a", "a / a"], x: "Office starts with o, and actor starts with a, so we say an: an office worker, an actor.", lv: 2 },
      { topic: "Unit 13 · Appearance", type: "mc", q: "– What does Lan's mother look like? – ___", o: ["She's short and slim.", "She's a cook.", "She's at the cinema.", "She likes tennis."], x: "What does she look like? asks how a person looks. Short and slim tell us how she looks.", lv: 1 },
      { topic: "Unit 13 · Appearance", type: "order", q: "Put the words in the correct order.", o: ["My mother", "has long hair,", "and", "my father", "has a round face."], x: "We say what each person has: My mother has long hair, and my father has a round face.", lv: 3 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "Nam has lunch at twelve o'clock. He has lunch ___.", o: ["at noon", "in the morning", "in the evening", "at six o'clock"], x: "Twelve o'clock in the day is noon, so Nam has lunch at noon.", lv: 1 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "Which word has the sound /ʃ/?", o: ["shop", "lunch", "school", "skirt"], x: "The letters sh in shop have the sound /ʃ/. The letters ch in lunch have the sound /tʃ/.", lv: 2 },
      { topic: "Unit 15 · My Family's Weekends", type: "mc", q: "On Sundays, Ngoc and her mother buy food and clothes. Where do they go?", o: ["To the shopping centre.", "To the swimming pool.", "To the bookshop.", "To the zoo."], x: "We can buy food and clothes at the shopping centre.", lv: 1 },
      { topic: "Unit 15 · My Family's Weekends", type: "fill", q: "Write the correct form of the verb in brackets. On Saturdays, my brother ___ (play) badminton at the sports centre.", ans: ["plays"], x: "We say play badminton. My brother = he, so play → plays: My brother plays badminton.", lv: 3 },
      { topic: "Unit 16 · Weather", type: "mc", q: "– What was the weather like on your birthday? – ___", o: ["It was sunny.", "It's sunny now.", "I was at home.", "Yes, it was."], x: "What was the weather like…? asks about the weather in the past, so we use was, not is: It was sunny.", lv: 1 },
      { topic: "Unit 16 · Weather", type: "mc", q: "Choose the word with a different stress pattern.", o: ["today", "rainy", "city", "mother"], x: "In today /təˈdeɪ/, the stress is on the second syllable. In rainy, city and mother, it is on the first syllable.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "mc", q: "– Where's the cinema? – It's behind you. ___", o: ["Turn round.", "Turn left.", "Go straight.", "Stop."], x: "The cinema is behind you, so you turn round to see it.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "fill", q: "Fill in the blank with one word. The word starts with s and has four letters. Look at the road sign near the zoo. It ___ 'stop'. Let's stop here.", ans: ["says"], x: "A road sign says something: It says 'stop'.", lv: 3 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "Seventy thousand dong is ___.", o: ["70 000 dong", "17 000 dong", "7 000 dong", "700 dong"], x: "Seventy is 70, and thousand is 1 000, so seventy thousand is 70 000.", lv: 1 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "Look at this road: gift shop – toy shop – food stall – bookshop. Choose the correct sentence.", o: ["The toy shop is between the gift shop and the food stall.", "The toy shop is between the food stall and the bookshop.", "The toy shop is opposite the bookshop.", "The toy shop is behind the gift shop."], x: "The toy shop comes after the gift shop and before the food stall, so it's between the gift shop and the food stall.", lv: 2 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "A pen is 10 000 dong, and a notebook is 15 000 dong. Mi wants to buy the pen and the notebook with 20 000 dong. Can she buy them?", o: ["No, she can't.", "Yes, she can.", "Yes, she does.", "No, she isn't."], x: "The pen and the notebook are 25 000 dong. That is more than 20 000 dong, so Mi can't buy them.", lv: 3 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "– What are these animals? – ___", o: ["They're crocodiles.", "It's a crocodile.", "They're crocodile.", "This is crocodiles."], x: "These animals means two or more animals, so we say They're, and crocodiles with -s.", lv: 1 },
      { topic: "Unit 19 · The Animal World", type: "order", q: "Put the words in the correct order.", o: ["My father", "likes horses", "because", "they are", "strong."], x: "We give the reason with because: My father likes horses because they are strong.", lv: 3 },
      { topic: "Unit 20 · At Summer Camp", type: "mc", q: "– What's she doing? – She's ___ a tent.", o: ["putting up", "playing", "telling", "singing"], x: "We say put up a tent: She's putting up a tent.", lv: 1 },
      { topic: "Unit 20 · At Summer Camp", type: "mc", q: "Choose the word with a different stress pattern.", o: ["guitar", "visit", "email", "photo"], x: "In guitar /ɡɪˈtɑː/, the stress is on the second syllable. In visit, email and photo, it is on the first syllable.", lv: 2 },
      { topic: "Unit 20 · At Summer Camp", type: "order", q: "Put the words in the correct order.", o: ["Tuan and Long", "are", "playing", "tug of war", "now."], x: "Tuan and Long = they, so we use are + playing: Tuan and Long are playing tug of war now.", lv: 3 },
      { topic: "Reading", type: "mc", p: "vy", q: "Where does Vy's father work?", o: ["In the city.", "In the countryside.", "At a school.", "At a bookshop."], x: "In the text: He works in the city. Vy's mother works at a school.", lv: 1 },
      { topic: "Reading", type: "tf4", q: "Read the text again. Is each sentence true or false?", o: ["Vy's home is in a big city.", "Vy's mother is a maths teacher.", "Vy goes to the bookshop on Saturdays.", "Vy visits her grandparents on Sundays."], a: [false, false, true, true], x: "a) False: Vy's home is in a town near Ha Noi. b) False: Vy's mother is a music teacher. c) True: on Saturdays, Vy and her mother go to the bookshop. d) True: on Sundays, Vy's family visits her grandparents in the countryside.", lv: 2, p: "vy" },
      { topic: "Reading", type: "order", q: "Put the words in the correct order to answer the question: What does Vy's father do on Saturdays?", o: ["He", "does", "yoga", "on", "Saturdays."], x: "In the text: On Saturdays, my father does yoga. We talk about Vy's father with he: He does yoga on Saturdays.", lv: 3, p: "vy" }
    ]
  },

  /* Đề 2 (Phiên N15): cùng phạm vi, cùng ma trận với đề 1, câu và đoạn đọc khác. */
  "ta4-ck2-de2": {
    note: "Global Success 4, Units 11–20: My Home, Jobs, Appearance, Daily Activities, My Family's Weekends, Weather, In the City, At the Shopping Centre, The Animal World, At Summer Camp. No listening (practise listening in IOE 4).",
    passages: {
      "tim": {
        title: "Read the text. Then answer the questions.",
        text: "Dear Mum, I'm at a summer camp in Viet Nam with my friends. The campsite is near the beach. It's eight o'clock now. Bao is playing the guitar, and Daisy and Sophie are dancing. Our teacher is reading a story to the boys. I'm writing this email to you in my tent. Love, Tim"
      }
    },
    questions: [
      { topic: "Unit 11 · My Home", type: "mc", q: "Choose the correct question. – ___ – Near the zoo, with my parents.", o: ["Where do you live?", "What do you do?", "What's your home like?", "When do you visit the zoo?"], x: "Near the zoo tells us a place, so we ask with Where: Where do you live?", lv: 1 },
      { topic: "Unit 11 · My Home", type: "mc", q: "Which word has the sound /iː/?", o: ["three", "sister", "eight", "bread"], x: "The letters ee in three have the sound /iː/. The letter i in sister has the sound /ɪ/.", lv: 2 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "– Where does Minh's father work? – He works at a ___. He's a doctor.", o: ["hospital", "cinema", "bookshop", "zoo"], x: "A doctor works at a hospital.", lv: 1 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "Choose the odd one out.", o: ["factory", "driver", "singer", "worker"], x: "A driver, a singer and a worker are people. A factory is a place.", lv: 2 },
      { topic: "Unit 13 · Appearance", type: "mc", q: "My brother is not short. He is ___.", o: ["tall", "long", "noisy", "new"], x: "A person can be tall or short. Not short means tall, and we don't say long for a person: He is tall.", lv: 1 },
      { topic: "Unit 13 · Appearance", type: "fill", q: "Fill in the blank with one word. The word starts with h. Look at my sisters. They ___ round faces and long hair.", ans: ["have"], x: "We use have or has with face and hair. With they, we use have: They have round faces and long hair.", lv: 3 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "On Sundays, I ___ the dishes with my brother.", o: ["wash", "draw", "play", "read"], x: "We wash the dishes: I wash the dishes with my brother.", lv: 1 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "– What do you do in the afternoon? – ___", o: ["I clean the floor.", "In the afternoon.", "At three o'clock.", "Yes, I do."], x: "What do you do…? asks about an activity, not a time. I clean the floor tells us an activity.", lv: 2 },
      { topic: "Unit 15 · My Family's Weekends", type: "mc", q: "My dad ___ films on TV on Sunday evenings.", o: ["watches", "cooks", "goes", "stays"], x: "We say watch films: My dad watches films on TV.", lv: 1 },
      { topic: "Unit 15 · My Family's Weekends", type: "order", q: "Put the words in the correct order.", o: ["On Sundays,", "my dad cooks meals", "and", "my mum", "cleans the floor."], x: "We start with the time, and then we say what each person does: On Sundays, my dad cooks meals and my mum cleans the floor.", lv: 3 },
      { topic: "Unit 16 · Weather", type: "mc", q: "We can swim and have fun at the ___.", o: ["water park", "gift shop", "bookshop", "food stall"], x: "At a water park, we can swim and play in the water.", lv: 1 },
      { topic: "Unit 16 · Weather", type: "mc", q: "– Do you want to go to the food stall with me? – ___ I'm helping my mum with the cooking now.", o: ["Sorry, I can't.", "Great! Let's go.", "Yes, it is.", "They're at home."], x: "I'm helping my mum now, so I can't go. We say: Sorry, I can't.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "mc", q: "Choose the word with a different stress pattern.", o: ["hotel", "bookshop", "campsite", "village"], x: "In hotel /həʊˈtel/, the stress is on the second syllable. In bookshop, campsite and village, it is on the first syllable.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "mc", q: "Hoa is on her bike. The zoo is on her left, the park is on her right, and the school is behind her. She sees the road sign 'turn right'. Where does she go?", o: ["To the park.", "To the zoo.", "To the school.", "To the cinema."], x: "The sign is 'turn right', and the park is on her right. So she goes to the park.", lv: 3 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "We buy bread at the ___.", o: ["bakery", "bookshop", "gift shop", "zoo"], x: "We can buy bread and cakes at a bakery.", lv: 1 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "– How much ___ the ball? – It's thirty thousand dong.", o: ["is", "are", "do", "does"], x: "The ball is one thing, so we ask: How much is the ball?", lv: 2 },
      { topic: "Unit 18 · At the Shopping Centre", type: "order", q: "Put the words in the correct order.", o: ["My mum", "wants to buy", "a skirt", "at the", "clothes shop."], x: "Start with the person, then wants to buy and the thing, then the place: My mum wants to buy a skirt at the clothes shop.", lv: 3 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "Lions ___ loudly.", o: ["roar", "dance", "swim", "read"], x: "We say lions roar loudly.", lv: 1 },
      { topic: "Unit 19 · The Animal World", type: "order", q: "Put the words in the correct order.", o: ["These birds are", "singing merrily", "in my", "grandfather's", "garden."], x: "These birds = they, so we use are + singing: These birds are singing merrily in my grandfather's garden.", lv: 3 },
      { topic: "Unit 20 · At Summer Camp", type: "mc", q: "In the evening, my friends and I sing songs and dance around the ___.", o: ["campfire", "photo", "story", "email"], x: "At a summer camp, we dance around the campfire.", lv: 1 },
      { topic: "Unit 20 · At Summer Camp", type: "mc", q: "– ___ – They're playing card games with their friends.", o: ["What are your brothers doing?", "What is your brother doing?", "What are you doing?", "What is your sister doing?"], x: "They = your brothers, so we ask: What are your brothers doing?", lv: 2 },
      { topic: "Unit 20 · At Summer Camp", type: "fill", q: "Fill in the blank with one word. The word starts with t. Look! My father is ___ a photo of us.", ans: ["taking"], x: "We say take a photo. He is + V-ing: My father is taking a photo of us.", lv: 3 },
      { topic: "Reading", type: "mc", p: "tim", q: "Where is Tim writing the email?", o: ["In his tent.", "On the beach.", "In his classroom.", "At his house."], x: "In the text: I'm writing this email to you in my tent.", lv: 1 },
      { topic: "Reading", type: "tf", q: "Bao is dancing.", a: false, x: "False. Daisy and Sophie are dancing. Bao is playing the guitar.", lv: 2, p: "tim" },
      { topic: "Reading", type: "mc", q: "Who is NOT at the summer camp?", o: ["Tim's mum", "Tim's teacher", "Daisy and Sophie", "Bao"], x: "Tim is writing an email to his mum, so she is not at the camp. The teacher, Daisy, Sophie and Bao are at the camp with Tim.", lv: 3, p: "tim" }
    ]
  },

  /* ---------- Tiếng Anh 4 · Đề ngẫu nhiên cuối năm: câu riêng của ngân hàng (Phiên N15) ----------
     Kho câu của đề ngẫu nhiên = 24 câu dưới đây + 50 câu của hai đề cố định ở trên (mọi câu có lv). Ma trận trong
     data/banks/index.js: mỗi lần rút 25 câu, 10 Biết, 8 Hiểu, 7 Vận dụng; mỗi Unit 2–3 câu, Reading 3 câu (một đoạn 3 câu mức
     1-2-3); ô (chủ đề, mức) nào cũng có ít nhất gấp đôi số câu ô đó rút. Câu riêng chỉ nằm ở ô ma trận có rút câu, cùng một đoạn
     đọc 3 câu đủ ba mức. Câu và đoạn văn tự soạn. */
  "ta4-ck2-ngau-nhien": {
    note: "Global Success 4, Units 11–20, like Test 1 and Test 2. No listening (practise listening in IOE 4).",
    passages: {
      "nga": { title: "Read the text. Then answer the questions.", text: "Hi, I'm Nga. My grandfather is a cook at a nursing home. He works there every day, but not at the weekend. Every Saturday, my friends and I go to the nursing home. We sing songs and dance for the old people there, and my friend Hung tells a story. The old people like our songs very much." }
    },
    questions: [
      { topic: "Unit 11 · My Home", type: "mc", q: "My grandmother's house is at 18 Ly Thuong Kiet ___.", o: ["Street", "City", "Village", "Town"], x: "A house number goes with a street: at 18 Ly Thuong Kiet Street.", lv: 1 },
      { topic: "Unit 11 · My Home", type: "mc", q: "– What's your village like, Khoa? – ___", o: ["It's small and quiet.", "I like Ha Long Bay.", "I'm from Viet Nam.", "Yes, it is."], x: "What's your village like? means: Tell me about your village. So we say: It's small and quiet.", lv: 2 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "– Where does your grandfather work? – He works ___ a big farm.", o: ["on", "to", "of", "with"], x: "We use on with a farm: on a farm.", lv: 1 },
      { topic: "Unit 12 · Jobs", type: "match", q: "Match the questions with the answers.", l: ["How old is Duc's sister?", "Where does she work?", "Is she nice?"], r: ["She's twenty-six.", "At a nursing home.", "Yes, she is.", "Yes, it is."], x: "How old…? asks about age: She's twenty-six. Where does she work? asks about a place: At a nursing home. Is she…? → Yes, she is.", lv: 2 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "Which word has the sound /ɜː/, like ur in nurse?", o: ["girl", "garden", "doctor", "teacher"], x: "The letters ir in girl sound like ur in nurse: /ɜː/. The letters er in teacher and or in doctor have the sound /ə/.", lv: 2 },
      { topic: "Unit 13 · Appearance", type: "mc", q: "We see with our ___.", o: ["eyes", "hands", "legs", "hair"], x: "We see with our eyes.", lv: 1 },
      { topic: "Unit 13 · Appearance", type: "fill", q: "Fill in the blank with one word. The word starts with s and means 'not long'. Mai's hair is very ___.", ans: ["short"], x: "Hair can be long or short. Not long means short: Mai's hair is very short.", lv: 3 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "– When do you go to the swimming pool, Lan? – ___", o: ["In the evening.", "At home.", "With my friends.", "Yes, I do."], x: "When asks about the time, so we answer with a time: In the evening.", lv: 1 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "Which one is housework?", o: ["cook meals", "read books", "do yoga", "play the piano"], x: "Housework is not homework. It's work in the house: we cook meals for the family at home.", lv: 2 },
      { topic: "Unit 15 · My Family's Weekends", type: "mc", q: "– What does Quan's brother do on Saturdays? – ___", o: ["He helps with the cooking.", "He's twelve years old.", "In a flat in Hue.", "Yes, he does."], x: "What does he do on Saturdays? asks about an activity: He helps with the cooking.", lv: 1 },
      { topic: "Unit 15 · My Family's Weekends", type: "mc", q: "Phong reads books at home on Saturdays. His sister swims at the sports centre every Sunday. Today is Sunday. Where is Phong's sister today?", o: ["At the sports centre.", "At the bookshop.", "At the cinema.", "At home."], x: "Phong's sister swims at the sports centre every Sunday, and today is Sunday. So she is at the sports centre today.", lv: 3 },
      { topic: "Unit 16 · Weather", type: "mc", q: "Look! The trees are moving a lot. It's ___.", o: ["windy", "sunny", "cloudy", "quiet"], x: "When it's windy, the trees move a lot.", lv: 1 },
      { topic: "Unit 16 · Weather", type: "mc", q: "Choose the odd one out.", o: ["noisy", "windy", "rainy", "cloudy"], x: "Windy, rainy and cloudy tell us about the weather. Noisy means not quiet.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "mc", q: "– How can I get to the zoo? – ___", o: ["Go straight and turn right.", "I go to the zoo on Sundays.", "It's a big zoo.", "Yes, you can."], x: "How…? asks about the way, so we don't answer Yes or No. We say: Go straight and turn right.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "order", q: "Put the words in the correct order.", o: ["We", "stop here", "because", "the light is red."], x: "We say what we do, and then we give the reason with because: We stop here because the light is red.", lv: 3 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "Choose the word with a different stress pattern.", o: ["office", "behind", "between", "around"], x: "In office /ˈɒfɪs/, the stress is on the first syllable. In behind, between and around, it is on the second syllable.", lv: 2 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "A pen is 12 000 dong, a ruler is 5 000 dong and a book is 25 000 dong. With 10 000 dong, what can Phong buy?", o: ["a ruler", "a book", "a pen and a ruler", "a book and a ruler"], x: "The ruler is 5 000 dong. The pen is 12 000 dong and the book is 25 000 dong, so they are more than 10 000 dong. A pen and a ruler are 17 000 dong. So Phong can buy the ruler.", lv: 3 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "Choose the correct question. – ___ – Because they are small and nice.", o: ["Why do you like these birds?", "Do you like these birds?", "What birds do you like?", "What are these birds like?"], x: "Because gives a reason, so we ask with Why: Why do you like these birds?", lv: 1 },
      { topic: "Unit 19 · The Animal World", type: "fill", q: "Write the correct form of the word in brackets. Peacocks dance ___ (beautiful).", ans: ["beautifully"], x: "We add -ly to beautiful to say how they dance: They dance beautifully.", lv: 3 },
      { topic: "Unit 20 · At Summer Camp", type: "mc", q: "Listen! Our teacher is ___ a story to the class.", o: ["telling", "building", "putting", "singing"], x: "We say tell a story: Our teacher is telling a story to the class.", lv: 1 },
      { topic: "Unit 20 · At Summer Camp", type: "order", q: "Put the words in the correct order.", o: ["Is", "your brother", "in", "the tent", "with his friends?"], x: "We ask with Is + the person: Is your brother in the tent with his friends?", lv: 3 },
      { topic: "Reading", type: "mc", q: "Where does Nga's grandfather work?", o: ["At a nursing home.", "At a school.", "At a cinema.", "At a bookshop."], x: "In the text: My grandfather is a cook at a nursing home.", lv: 1, p: "nga" },
      { topic: "Reading", type: "tf", p: "nga", q: "The old people listen to a story on Saturdays.", a: true, x: "True. Nga and her friends go to see the old people every Saturday, and Hung tells a story.", lv: 2 },
      { topic: "Reading", type: "mc", p: "nga", q: "How many days a week does Nga's grandfather work?", o: ["five days", "two days", "six days", "seven days"], x: "He doesn't work at the weekend. There are seven days in a week and two days at the weekend: 7 − 2 = 5, so he works five days.", lv: 3 },
      { topic: "Unit 11 · My Home", type: "mc", q: "Which word means 'not quiet'?",
        o: ["noisy", "small", "new", "beautiful"],
        x: "Noisy is not quiet: a noisy road has a lot of cars and people.", lv: 1 },
      { topic: "Unit 11 · My Home", type: "mc", q: "Choose the correct sentence.",
        o: ["It's a busy city.", "It's a city busy.", "It's busy a city.", "It's a city is busy."],
        x: "We say a busy city: It's a busy city.", lv: 1 },
      { topic: "Unit 11 · My Home", type: "mc", q: "Hoa's road isn't busy, and it isn't new. Choose the correct sentence.",
        o: ["Hoa's road is quiet and old.", "Hoa's road is busy and old.", "Hoa's road is quiet and new.", "Hoa's road is busy and new."],
        x: "Not busy means quiet, and not new means old: Hoa's road is quiet and old.", lv: 2 },
      { topic: "Unit 11 · My Home", type: "match", q: "Match the questions with the answers.", l: ["Is Khang's house new?", "What colour is it?", "Do you like it?"], r: ["Yes, it is.", "It's white and blue.", "Yes, I do.", "It's at 5 Tran Phu Road."], x: "Is it…? → Yes, it is. What colour…? asks about a colour: white and blue. Do you…? → Yes, I do.", lv: 2 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "My grandfather has a lot of horses and chickens, and he works with them every day. He's ___.", o: ["a farmer", "a nurse", "a teacher", "a policeman"], x: "A person who has a lot of farm animals and works with them is a farmer.", lv: 1 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "– How many people are there in Lan's family? – ___", o: ["There are five.", "They're nice people.", "I'm five years old.", "They're at home."], x: "How many asks about a number of people, so we answer: There are five.", lv: 1 },
      { topic: "Unit 12 · Jobs", type: "mc", q: "– Is your brother a cook? – ___ He's a policeman.", o: ["No, he isn't.", "Yes, he is.", "No, he doesn't.", "No, she isn't."], x: "He's a policeman, so he isn't a cook. Is he…? → No, he isn't.", lv: 2 },
      { topic: "Unit 13 · Appearance", type: "mc", q: "Which word means 'not slim'?", o: ["big", "old", "small", "nice"], x: "A person can be slim or big. Not slim means big.", lv: 1 },
      { topic: "Unit 13 · Appearance", type: "mc", q: "My sister is slim, and ___ hair is long.", o: ["her", "his", "she", "he"], x: "My sister = she, so we say her hair.", lv: 1 },
      { topic: "Unit 13 · Appearance", type: "order", q: "Put the words in the correct order.",
        o: ["My grandfather's hair", "is", "white", "because", "he is", "old."],
        x: "We say what the hair is like, then we give the reason with because: My grandfather's hair is white because he is old.", lv: 3 },
      { topic: "Unit 13 · Appearance", type: "order", q: "Put the words in the correct order.",
        o: ["Who", "is", "the slim boy", "in the photo?"],
        x: "We ask about a person with Who: Who is the slim boy in the photo?", lv: 3 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "Lan gets up at six thirty, and then she goes to school. She gets up ___.", o: ["in the morning", "in the afternoon", "in the evening", "at noon"], x: "Six thirty can be in the morning or in the evening. Lan goes to school after that, so she gets up in the morning.", lv: 1 },
      { topic: "Unit 14 · Daily Activities", type: "mc", q: "We eat ___ at seven o'clock in the evening.",
        o: ["dinner", "breakfast", "lunch", "homework"],
        x: "We eat dinner in the evening.", lv: 1 },
      { topic: "Unit 14 · Daily Activities", type: "match", q: "Match the questions with the answers.", l: ["Who do you help with the cooking?", "What time is it now?", "Does your dad help you?"], r: ["My mum.", "It's six o'clock.", "Yes, he does.", "At home."], x: "Who…? asks about a person: My mum. What time…? asks about the time: It's six o'clock. Does he…? → Yes, he does.", lv: 2 },
      { topic: "Unit 14 · Daily Activities", type: "order", q: "Put the words in the correct order.", o: ["My mum", "makes", "breakfast", "for me", "every day."], x: "We start with the person and end with the time: My mum makes breakfast for me every day.", lv: 2 },
      { topic: "Unit 15 · My Family's Weekends", type: "mc", q: "My sister likes films. On Saturdays, she goes to the ___.",
        o: ["cinema", "swimming pool", "sports centre", "farm"],
        x: "A cinema is a place for films.", lv: 1 },
      { topic: "Unit 15 · My Family's Weekends", type: "mc", q: "My dad and I play ___ on Sunday mornings.",
        o: ["tennis", "yoga", "meals", "films"],
        x: "We say play tennis: My dad and I play tennis.", lv: 1 },
      { topic: "Unit 15 · My Family's Weekends", type: "order", q: "Put the words in the correct order.",
        o: ["My parents", "go", "to the farm", "on", "Sunday mornings."],
        x: "My parents = they, so we use go: My parents go to the farm on Sunday mornings.", lv: 3 },
      { topic: "Unit 15 · My Family's Weekends", type: "order", q: "Put the words in the correct order.",
        o: ["Does", "your brother", "go", "to the beach", "on Saturdays?"],
        x: "Your brother = he, so we ask with Does … go: Does your brother go to the beach on Saturdays?", lv: 3 },
      { topic: "Unit 16 · Weather", type: "mc", q: "We can buy pens and rulers at the ___.", o: ["bookshop", "swimming pool", "food stall", "library"], x: "We can buy pens, rulers and books at a bookshop. We read books at a library, but we don't buy things there.", lv: 1 },
      { topic: "Unit 16 · Weather", type: "mc", q: "We can't play football in the yard. There's a lot of water there. It's ___.", o: ["rainy", "sunny", "cloudy", "noisy"], x: "When it's rainy, there's a lot of water in the yard, so we can't play football there.", lv: 1 },
      { topic: "Unit 16 · Weather", type: "mc", q: "Choose the word with a different stress pattern.", o: ["giraffe", "sunny", "father", "water"], x: "Giraffe /dʒəˈrɑːf/ has the stress on its second syllable. Sunny, father and water have it on the first syllable.", lv: 2 },
      { topic: "Unit 16 · Weather", type: "mc", q: "Look at the weather last weekend: Saturday – cloudy; Sunday – windy. Choose the correct sentence.", o: ["Saturday was cloudy.", "Saturday was windy.", "Sunday was cloudy.", "Sunday was sunny."], x: "The word next to Saturday is cloudy, so Saturday was cloudy. Sunday was windy.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "mc", q: "You are at school. The library is on your right, and the food stall is on your left. You want to go to the food stall. ___", o: ["Turn left.", "Turn right.", "Turn round.", "Stop."], x: "The food stall is on your left, so you turn left.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "mc", q: "– Look! The light is green. Can we go now? – ___",
        o: ["Yes, we can.", "No, we can't.", "Yes, it is.", "No, it isn't."],
        x: "A green light means go, so we can go now: Yes, we can.", lv: 2 },
      { topic: "Unit 17 · In the City", type: "order", q: "Put the words in the correct order.",
        o: ["Turn right", "and", "you can see", "the library."],
        x: "We tell the way, and then we say what you can see: Turn right and you can see the library.", lv: 3 },
      { topic: "Unit 17 · In the City", type: "mc", q: "Ben's home, his school and the library are in Green Street. When he walks to school, the library is on his right. Where is the library when he walks home?", o: ["It's on his left.", "It's on his right.", "It's at home.", "It's very nice."], x: "Ben walks home the other way. The library is on his right when he walks to school, so it is on his left when he walks home.", lv: 3 },
      { topic: "Unit 18 · At the Shopping Centre", type: "mc", q: "– Where's the gift shop? – ___",
        o: ["It's near the school.", "It's 30 000 dong.", "It's a nice gift.", "I like the gift shop."],
        x: "Where's…? asks about a place, so we answer: It's near the school.", lv: 1 },
      { topic: "Unit 18 · At the Shopping Centre", type: "order", q: "Put the words in the correct order.",
        o: ["Is there", "a gift shop", "opposite", "your school?"],
        x: "We ask with Is there + a place: Is there a gift shop opposite your school?", lv: 3 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "Giraffes have very long ___.",
        o: ["necks", "noses", "ears", "mouths"],
        x: "Giraffes have very long necks and legs.", lv: 1 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "Which animals have big mouths and love water?", o: ["hippos", "lions", "peacocks", "horses"], x: "Hippos have big mouths, and they love water. Lions have big mouths, too, but they don't love water.", lv: 1 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "Look! The lion ___ quickly.", o: ["is running", "are running", "run", "running"], x: "Look! means now, and the lion = it, so we use is + running: The lion is running quickly.", lv: 3 },
      { topic: "Unit 19 · The Animal World", type: "mc", q: "Elephants are very big. I like ___ very much.", o: ["them", "it", "they", "their"], x: "Elephants = they, and after like we say them: I like them very much.", lv: 3 },
      { topic: "Unit 20 · At Summer Camp", type: "mc", q: "My sister is at the campsite, and she has some pencils in her hand. What's she doing?", o: ["She's drawing a picture.", "She's playing card games.", "She's cooking meals.", "She's swimming."], x: "She has some pencils in her hand, so she's drawing a picture.", lv: 2 },
      { topic: "Unit 20 · At Summer Camp", type: "order", q: "Put the words in the correct order.", o: ["I", "am", "emailing", "my friend", "from the campsite."], x: "With I, we use am + V-ing: I am emailing my friend from the campsite.", lv: 3 }
    ]
  }
});
