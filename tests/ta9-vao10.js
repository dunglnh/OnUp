"use strict";
// (đang viết) lời dặn chuẩn của đề: không so với sách, kho khác
const LOI_DAN = ["Write the correct form of the word in brackets.", "Read the text. Then answer the questions.", "Read the notice. Then answer the questions.",
  "Read the text. Choose the best option for each numbered blank.", "Choose the best option for blank", "Read the dictionary entry. Then complete the sentences.",
  "Complete the sentence with two or three words from the dictionary entry. Change the form if necessary.",
  "Complete the second sentence with two to seven words. Keep the same meaning.", "Choose the word with a different stress pattern.",
  "Which word has a different sound for the letters", "Which word has a different sound for the letter", "Which word has a different sound for the ending",
  "This mock exam follows the format of the 2026 Grade 10 entrance exam in Ho Chi Minh City: 40 questions in 90 minutes."];
const boLoiDan = (s) => LOI_DAN.reduce((a, l) => a.split(l).join(" | "), String(s));
const DA_XEM = [];
