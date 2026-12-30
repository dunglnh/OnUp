/* Nạp đề có sẵn trong node, không cần trình duyệt: danh mục data/banks/index.js và mọi file câu hỏi data/banks/<file>.
   napDe() → danh sách đề như app thấy sau khi tải câu hỏi: {id, title, grade, subject, minutes, n, file, note, questions};
   đề ngẫu nhiên (có pool) có questions là cả kho câu đã gộp (mỗi câu kèm src), như Store.loadBank trong js/store.js.
   napDe(nhap): thêm các đề nháp (docNhap của tests/de-chung.js) như đã ghép, chỉ trong bộ nhớ (Phiên 9am): mã đã có thì thay tại chỗ, mã mới
   đứng sau đề ghi ở sau, không ghi thì sau đề cuối cùng của file đó; đề ngẫu nhiên lấy câu từ đề nháp cũng đổi theo.
   Dùng ở tests/toan4-gk2.js, tests/so-bo-cham.js, supabase/banks-to-sql.js.
   Danh mục chủ đề (Phiên UX23a): chuDe(kho, Quiz) đếm, khoiChuDe(o) viết khối window.ONTAP_SEED_TOPICS cuối data/banks/index.js
   (tests/ghep-de.js ghi, tests/kiem-tra-de.js kiểm; xem chú thích của khối).
   Nhóm chủ đề (Phiên K8): napNhom() đọc bảng viết tay window.ONTAP_TOPIC_GROUPS của data/banks/index.js; khoChuDe(kho, Quiz, nhom, file, chủ đề)
   dựng kho câu của đề "Ôn chủ đề" như app (Quiz.topicBank, chủ đề là một nhóm thì cả câu của file lớp dưới). */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
function napDe(nhap) {
  const ctx = vm.createContext({ window: {}, localStorage: null, sessionStorage: null, document: null });
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  run("data/banks/index.js"); run("js/store.js");
  const banks = ctx.window.ONTAP_SEED_BANKS.map((b) => Object.assign({}, b));
  const files = [...new Set(banks.map((b) => b.file))];
  files.forEach((f) => run("data/banks/" + f));
  (nhap || []).forEach(({ muc, de, sau }) => {
    const vt = (dk) => banks.map(dk).lastIndexOf(true), cu = vt((b) => b.id === muc.id), cho = sau ? vt((b) => b.id === sau) : vt((b) => b.file === muc.file);
    if (cu >= 0) banks[cu] = Object.assign({}, muc); else banks.splice(cho < 0 ? banks.length : cho + 1, 0, Object.assign({}, muc));
    ctx.window.ONTAP_SEED_QUESTIONS[muc.id] = JSON.parse(JSON.stringify(de));
    if (!files.includes(muc.file)) files.push(muc.file);
  });
  files.forEach((f) => ctx.window.Store._fillSeedFile(f, banks, ctx.window.ONTAP_SEED_QUESTIONS || {}));
  return banks;
}
// js/quiz.js chạy trong node (như tests/kiem-tra-de.js): Quiz.topicBank, Quiz.key… của chính app
function napQuiz() {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js/quiz.js"), "utf8"), ctx, { filename: "js/quiz.js" });
  return ctx.window.Quiz;
}

// bảng nhóm chủ đề viết tay (Phiên K8, X114): { "<file>": [{ t, from: [["<file>", "<chủ đề>"], …] }, …] }
function napNhom() {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data/banks/index.js"), "utf8"), ctx, { filename: "data/banks/index.js" });
  return JSON.parse(JSON.stringify(ctx.window.ONTAP_TOPIC_GROUPS || {}));
}
/* Kho câu của đề "Ôn chủ đề" như renderTopic của js/app.js: { bank, nhom, de } (bank: Quiz.topicBank, topic là tên hiện ra; nhom: nhóm của chủ
   đề, null khi đứng riêng; de: các đề góp câu, đề cùng file trước). */
function khoChuDe(kho, Quiz, nhom, file, chuDe, meta) {
  const g = Quiz.topicGroup(nhom, file, chuDe), files = new Set([file].concat(g ? g.from.map((y) => y[0]) : []));
  const de = kho.filter((b) => files.has(b.file)).sort((a, b) => (a.file !== file) - (b.file !== file));
  return { bank: Quiz.topicBank(de, g ? g.t : chuDe, meta || { id: "chu-de" }, g), nhom: g, de };
}

/* ---------- danh mục chủ đề (Phiên UX23a) ----------
   chuDe(kho, Quiz, nhom) → { "<file>": [[chủ đề, số câu, "mã kì"], …] }, file theo khối rồi tên file (nhom: bảng nhóm chủ đề, không ghi thì
   đọc ở data/banks/index.js):
   - chủ đề theo thứ tự gặp (đề theo thứ tự danh mục, câu theo thứ tự trong đề; đề ngẫu nhiên chỉ câu riêng), đã gộp khoảng trắng như
     topicKey của js/app.js; chỉ chủ đề có câu chấm tự động (chủ đề toàn câu tự luận không có);
   - số câu: số câu đề "Ôn chủ đề" rút được (Quiz.topicBank với mọi đề của file: bỏ tự luận, câu trùng theo Quiz.key, đề ngẫu nhiên chỉ
     góp câu riêng), như renderTopic của js/app.js;
   - mã kì: các kì có câu (không phải tự luận) của chủ đề, lấy từ mã đề (gk1, ck1, gk2, ck2, vao10, tn; theo thứ tự đó, ngăn bằng dấu
     cách); đề không có mã kì (đề thử nghiệm) không góp mã;
   - chủ đề đã vào một nhóm (Phiên K8) không có mục riêng: mục của nhóm mang tên của nhóm, số câu là của mọi nguồn (cả file lớp dưới), mã kì chỉ
     lấy ở đề của chính file;
   - thứ tự của các nhóm (Phiên K8b, X117): chỗ gặp đầu tiên của các nhóm là các chỗ dành cho nhóm, xếp nhóm vào các chỗ đó theo thứ tự của bảng
     nhóm (theo lớp, theo chương của sách); chủ đề khác giữ chỗ của mình. */
const KI_CHU_DE = ["gk1", "ck1", "gk2", "ck2", "vao10", "tn"];
const kiCuaDe = (id) => { const m = /-(gk1|ck1|gk2|ck2|vao10|tn)-/.exec(String(id) + "-"); return m ? m[1] : ""; };
const gopChuDe = (t) => String(t == null ? "" : t).normalize("NFC").replace(/\s+/g, " ").trim();
function chuDe(kho, Quiz, nhom) {
  Quiz = Quiz || napQuiz(); nhom = nhom || napNhom();
  const files = [...new Set(kho.map((b) => b.file))].sort((a, b) => parseInt(a, 10) - parseInt(b, 10) || (a < b ? -1 : a > b ? 1 : 0));
  const ra = {};
  files.forEach((f) => {
    const srcs = kho.filter((b) => b.file === f), thuTu = [], ki = new Map(), tenCua = new Map();
    srcs.forEach((b) => (b.questions || []).forEach((q) => {
      if (!q || q.type === "essay" || (b.pool && (q.src || b.id) !== b.id)) return;
      const t0 = gopChuDe(q.topic);
      if (!t0) return;
      if (!tenCua.has(t0)) { const g = Quiz.topicGroup(nhom, f, t0); tenCua.set(t0, g ? g.t : t0); }
      const t = tenCua.get(t0);
      if (!ki.has(t)) { ki.set(t, new Set()); thuTu.push(t); }
      const k = kiCuaDe(b.id);
      if (k) ki.get(t).add(k);
    }));
    // các nhóm có trong file, theo thứ tự của bảng: lần lượt vào các chỗ của nhóm (Phiên K8b)
    const cacNhom = [...new Set((nhom[f] || []).map((g) => gopChuDe(g.t)))].filter((t) => ki.has(t)), cho = cacNhom.slice();
    ra[f] = thuTu.map((t) => (cacNhom.includes(t) ? cho.shift() : t)).map((t) => [t, khoChuDe(kho, Quiz, nhom, f, t).bank.questions.length, KI_CHU_DE.filter((k) => ki.get(t).has(k)).join(" ")]);
  });
  return ra;
}
// đầu khối: dòng chú thích đầu tiên là dấu để tests/ghep-de.js tìm khối mà ghi lại (từ dấu đó đến hết file)
const DAU_KHOI = "/* Danh mục chủ đề (Phiên UX23a), do tests/ghep-de.js ghi, không sửa tay.";
function khoiChuDe(o) {
  const tep = Object.entries(o).map(([f, l]) => {
    const muc = l.map(([t, n, k]) => "[" + JSON.stringify(t) + ", " + n + ", " + JSON.stringify(k) + "]"), dong = [];
    let cur = "";
    muc.forEach((x, i) => { const s = x + (i < muc.length - 1 ? "," : ""); if (cur && (cur + " " + s).length > 140) { dong.push(cur); cur = s; } else cur += (cur ? " " : "") + s; });
    if (cur) dong.push(cur);
    return "  " + JSON.stringify(f) + ": [" + (dong.length ? "\n    " + dong.join("\n    ") + "\n  " : "") + "]";
  });
  return `${DAU_KHOI} Ghép đề (node tests/ghep-de.js <nháp>) thì công cụ ghi lại khối này; chỉ
   ghi lại khối: node tests/ghep-de.js --chu-de. Tab Bài ôn (bên “Ôn theo chủ đề”, js/app.js) đọc khối này để biết chủ đề, số câu của
   mỗi kì mà không phải tải file câu hỏi. Mỗi file câu hỏi một danh sách [chủ đề, số câu, mã kì], theo thứ tự gặp (đề theo danh mục, câu
   trong đề; đề ngẫu nhiên chỉ câu riêng): chủ đề đã gộp khoảng trắng; số câu chấm tự động không trùng mà đề “Ôn chủ đề” rút được
   (Quiz.topicBank: bỏ tự luận, đề ngẫu nhiên chỉ góp câu riêng); mã các kì có câu của chủ đề (gk1, ck1, gk2, ck2, vao10, tn, lấy từ
   mã đề). Chủ đề toàn câu tự luận không có. Chủ đề đã vào một nhóm (bảng ONTAP_TOPIC_GROUPS ở trên, Phiên K8) đếm chung ở mục của nhóm, cả
   câu của file lớp dưới. Các nhóm đứng theo thứ tự của bảng đó, ở các chỗ của chủ đề nhóm; chủ đề khác giữ chỗ (Phiên K8b).
   tests/kiem-tra-de.js đếm lại và báo lỗi khi khối khác số đếm (tests/nap-de.js, chuDe) hay nhóm không theo thứ tự của bảng. */
window.ONTAP_SEED_TOPICS = {
${tep.join(",\n")}
};
`;
}
// chữ mới của data/banks/index.js: thay khối danh mục chủ đề (từ dấu đầu khối đến hết file), chưa có thì thêm vào cuối
function ghiKhoiChuDe(chu, o) {
  const i = chu.indexOf(DAU_KHOI), dau = i >= 0 ? chu.slice(0, i) : chu.replace(/\s*$/, "\n\n");
  return dau + khoiChuDe(o);
}
module.exports = { napDe, napQuiz, napNhom, khoChuDe, chuDe, khoiChuDe, ghiKhoiChuDe, kiCuaDe, gopChuDe, KI_CHU_DE, DAU_KHOI };
