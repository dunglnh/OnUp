/* App chính: đăng nhập, trang chủ theo vai trò, lịch thi cả năm, mở bài ôn, quản trị.
   Định tuyến bằng hash: #/home, #/practice (học sinh: tab Bài ôn), #/results (học sinh: tab Kết quả), #/calendar,
   #/play/<mã bài>, #/quiz/<mã ngân hàng>, #/child/<mã học sinh> (= #/report/<mã>: báo cáo tuần của con), #/child/<mã>/practice,
   #/admin/<tab>, #/admin/event/<mã|new>, #/admin/user/<mã|new>, #/admin/bank/<mã|new>, #/account.
   Học sinh có thanh tab dưới màn hình (Hôm nay · Bài ôn · Lịch thi · Kết quả, Phiên UX1; drawTabs).
   Bản đám mây (Store.cloud, xem js/store-supabase.js): đăng nhập tên đăng nhập + mật khẩu → "Ai đang học?" (hồ sơ con
   hoặc Phụ huynh). Phụ huynh là người dùng vai trò "admin" của app nên dùng chung các màn hình quản trị, gọi là "Khu phụ huynh":
   ba mục Các con · Lịch thi · Cài đặt (PARENT_TABS, Phiên UX2); bản lưu trên máy giữ năm tab quản trị của thầy cô (ADMIN_TABS). */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Chữ có " · " (tên đề, tên kì thi, dòng tóm tắt): khoảng trắng ngay trước dấu "·" thành khoảng trắng không ngắt (U+00A0, &nbsp;),
     để khi xuống dòng dấu "·" ở cuối dòng trên chứ không mở đầu dòng dưới (L26). Dùng sau esc() cho chữ hiện ở tiêu đề và thẻ;
     không dùng cho aria-label, dữ liệu lưu. js/quiz.js có bản giống hệt cho nhãn tên đề khi làm bài. Tên hiển thị "Đề N", "Đề trộn"
     (tiếng Anh "Test N", "Mixed test"; Quiz.title, Phiên UX23a) cũng không tách dòng. Bốn tên kì kiểm tra định kì "Giữa kì I", "Giữa kì
     II", "Cuối kì I", "Cuối năm" và bản tiếng Anh "Mid-term 1", "Mid-term 2", "End-of-term 1", "End-of-year" (TERMS của js/quiz.js) giữ
     liền (Phiên UX24, X74): khoảng trắng thành U+00A0, gạch nối thành U+2011 (gạch nối không ngắt), nên tên đề ngắt ở "·" ("Toán 4 · /
     Cuối kì I · Đề 1"). Tên đề thi thử ("Thi thử tốt nghiệp", "Mock …") giữ như cũ. "Unit N" của chủ đề Tiếng Anh ("Unit 1 · My
     Friends") giữ liền như "Đề N" (Phiên UX26, X87). "Bài N", "Lớp N" cũng giữ liền; khoảng số "1–37" có U+2060 (kí tự nối, không có
     bề rộng) sau gạch nối đứng giữa hai số, nên "(Bài 1–37)" ở lời dặn của đề, dòng "Phạm vi:" không tách ra hai dòng (Phiên UX29).
     Tên riêng (mọi tiếng viết hoa) đứng ngay trước năm giữ liền với năm, cả cụm tối đa 16 kí tự: "Hà Nội 2026", "TP.HCM 2026" của đề theo
     đề của Sở (Phiên K6); dài hơn thì ngắt trước năm ("Ho Chi Minh City" / "2027 format"). "Theo đề" đứng trước tên nơi cũng giữ liền.
     Mũi tên "→" liền với chữ trước nó, để link dài ("Ôn chủ đề: … →") xuống dòng không để mũi tên đứng một mình (Phiên UX31, X112).
     Kiểm thử đọc chữ thì đổi U+2011 về "-", bỏ U+2060. */
  const nb = (s) => String(s).replace(/ (?=[·→])/g, "\u00a0").replace(/(?:Đề|Bài|Lớp|Test|Unit) (?=\d)|Đề trộn|Theo đề|Mixed test|Giữa kì II?|Cuối kì I|Cuối năm|Mid-term [12]|End-of-term 1|End-of-year/g, (x) => x.replace(/ /g, "\u00a0").replace(/-/g, "\u2011")).replace(/(?:\p{Lu}[\p{L}.]* )+(?=\d{4}(?!\d))/gu, (x) => (x.length > 17 ? x : x.trim().replace(/ /g, "\u00a0") + (x.length > 12 ? " " : "\u00a0"))).replace(/(\d[–-])(?=\d)/g, "$1\u2060");
  const view = $("#view"), who = $("#who"), foot = $(".foot");
  /* Màn chờ hải cẩu (chủ app yêu cầu 11/12/2026, PD; css/app.css .seal-load): hình lấy từ #bootLoad của index.html (một chỗ vẽ), trước
     khi app vẽ màn hình đầu. sealLoad(chữ, id, lớp) cho lúc tải dữ liệu (bản đám mây), tải đề (#qLoad), mở bài ôn (#playLoad, lớp over).
     Chỉ hiện khi chờ quá 0,3 giây (CSS). */
  const SEAL = (($("#bootLoad .sl") || {}).outerHTML) || "";
  const sealLoad = (text, id, cls) => `<div class="seal-load${cls ? " " + cls : ""}"${id ? ` id="${id}"` : ""} role="status">${SEAL}<p>${text}</p></div>`;
  const MODULES = window.ONTAP_MODULES || [];
  const modById = (id) => MODULES.find((m) => m.id === id) || null;
  const qCount = (b) => (b.pool ? b.n || 0 : b.questions ? b.questions.length : b.n || 0); // đề có sẵn chưa tải câu hỏi: số câu ghi ở danh mục; đề ngẫu nhiên: số câu rút mỗi lần
  /* Tên hiển thị (Phiên UX23a; UX22 gọi "Bài ôn N", "Ôn tổng hợp"): đề có sẵn gọi "Đề N", đề ngẫu nhiên "Đề trộn"; đề thi thử giữ "Đề N"
     (Quiz.title, tiếng Việt). Dữ liệu (tên trong danh mục, label của kết quả đã lưu, mã đề) không đổi. Mọi chỗ hiện tên một đề (bankName)
     hoặc label của một kết quả (resName) đi qua đây; chữ hiện ra qua nb(), aria-label giữ khoảng trắng thường. */
  const bankName = (b) => Quiz.title(b, "vi");
  const resName = (r) => Quiz.title({ title: r.label || "" }, "vi");
  /* Hình đại diện (trường avatar của người dùng): một emoji, hoặc mã của hình vẽ riêng trong ART (file icons/avatars/<mã>.svg, giống nhau
     trên mọi máy; mã ≤ 16 kí tự như cột profiles.avatar của bản đám mây). Chủ app yêu cầu 22/10/2026: thêm hải cẩu (emoji chỉ có một 🦭,
     máy cũ không hiện được). Thêm hình vẽ: thêm file SVG, thêm mã và tên đọc vào ART, thêm file vào FILES của sw.js và tăng VERSION. */
  const ART = { "hai-cau-xam": "Hải cẩu xám", "hai-cau-con": "Hải cẩu con", "hai-cau-dom": "Hải cẩu đốm", "hai-cau-mu": "Hải cẩu đội mũ tốt nghiệp",
    "hai-cau-bong": "Hải cẩu tung bóng", "hai-cau-kinh": "Hải cẩu đeo kính đọc sách" };
  const isArt = (a) => Object.prototype.hasOwnProperty.call(ART, a);
  const AVATARS = ["🐣", "🦊", "🐼", "🐯", "🐨", "🐸", "🦄", "🐙", "🐬", "🚀", "⚽", "🎨", "🌻", "🧭", "📚", "🌟"].concat(Object.keys(ART));
  const KIND = { "dinh-ki": "Kiểm tra định kì", ioe: "IOE", "thi-khac": "Thi khác", moc: "Mốc năm học" };
  const DAY = 864e5;
  const WD = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const WDL = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const GOAL = 5; // mục tiêu số ngày ôn mỗi tuần (thẻ "Hôm nay", Phiên UX1)
  const TITLE = document.title;
  /* Khối lớp (data/grades.js): chỉ hiện khối đang có nội dung, cộng thêm các khối trong keep (dữ liệu đang có) để sửa không mất khối.
     Lịch mặc định có kì thi của mọi khối 4–12 (mốc năm học: 1–12), nhưng kì thi của khối chưa bật không hiện ở đâu (Phiên Lịch các khối mới):
     shownGrades() = khối đang bật + khối đang có học sinh; lịch thi "Mọi khối", danh sách kì thi của quản trị, form kì thi và chữ "Lớp …"
     trên thẻ kì thi (gradesTxt) chỉ dùng các khối đó; khối ẩn của một kì thi vẫn giữ trong dữ liệu (form lưu lại nguyên). */
  const GRADES = window.ONTAP_GRADES || [];
  const gradeList = (keep) => GRADES.filter((g) => g.active || (keep || []).includes(g.grade)).map((g) => g.grade);
  const gradeName = (g) => (GRADES.find((x) => x.grade === +g) || { name: "Lớp " + g }).name;
  const gradeOptions = (sel) => gradeList([+sel]).map((g) => `<option value="${g}" ${+sel === g ? "selected" : ""}>${esc(gradeName(g))}</option>`).join("");
  const gradesOf = (users) => [...new Set(users.map((u) => +u.grade))].sort((a, b) => a - b);
  const shownGrades = () => gradeList(gradesOf(Store.users("student")));
  const shownEvents = (evs, gl) => { const s = gl || shownGrades(); return evs.filter((e) => (e.grades || []).some((g) => s.includes(+g))); };
  /* Khối của một kì thi, tăng dần (Phiên 9x, L50): máy, tài khoản có lịch cũ có grades không tăng dần (Store._mergeSeedEvents nối khối
     mới vào cuối: [4, 6, 1, 2, 3, 5, …]; form kì thi nối khối ẩn sau khối đang hiện), nên chữ "Lớp …" (gradesTxt, cả khi kì thi không có
     khối nào đang hiện) và nút "Thêm vào lịch · Lớp N" (icsGrades) xếp theo khối, không theo thứ tự đã lưu; dữ liệu giữ nguyên. */
  const evGrades = (e) => (e.grades || []).map(Number).sort((a, b) => a - b);
  const gradesTxt = (e) => { const s = shownGrades(), all = evGrades(e), v = all.filter((g) => s.includes(g)); return (v.length ? v : all).join(", "); };

  /* ---------------- ngày tháng ---------------- */
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const pd = (s) => (s ? new Date(s + "T00:00:00") : null);
  const dm = (s) => { const d = pd(s); return d ? d.getDate() + "/" + (d.getMonth() + 1) : ""; };
  const dmy = (s) => { const d = pd(s); return d ? d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() : ""; };
  const range = (e) => (!e.start ? "Chưa có lịch" : e.end && e.end !== e.start ? dm(e.start) + " – " + dmy(e.end) : WD[pd(e.start).getDay()] + ", " + dmy(e.start));
  function status(e) {
    if (!e.start) return "nodate";
    const t = today0(), s = pd(e.start), en = pd(e.end || e.start);
    return en < t ? "past" : s <= t ? "now" : "future";
  }
  const isPast = (e) => status(e) === "past";
  const daysTo = (e) => Math.round((pd(e.start) - today0()) / DAY);
  // "Hôm nay 12:43", "Hôm qua 12:43", "2/11 12:43". L: bảng chữ của js/quiz.js (đề Tiếng Anh: "Today 12:43", "2 Nov 12:43")
  const ago = (iso, L) => {
    const d = new Date(iso), t = today0(), diff = Math.floor((t - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / DAY);
    const hm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    return (L || Quiz.TXT.vi).appWhen(diff, hm, d.getDate(), d.getMonth() + 1);
  };
  const pct = (r, t) => (t ? Math.round((r / t) * 100) : 0);
  const nf = (x) => Quiz.fmtN(+x || 0); // 23,35 (số câu đúng có thể lẻ: câu đúng/sai 4 ý, nối cột chấm từng ý)
  const d10 = (r, t) => (t ? String(Math.round((r / t) * 40) / 4).replace(".", ",") : "–");
  const isoDay = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  /* ---------------- tiện ích giao diện ---------------- */
  let toastTimer;
  function toast(msg, ms) { // ms: thời gian hiện (mặc định 2,6 giây; câu dài như "Sẽ gửi cho bố mẹ khi có mạng" cần lâu hơn)
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), ms || 2600);
  }
  const go = (h) => { if (guardOn()) { askLeave(h, false); return; } if (location.hash === h) route(); else location.hash = h; };
  const back = (h, txt) => `<button class="linkbtn" data-go="${h}">← ${esc(txt || "Quay lại")}</button>`;
  function wireGo(root) { $$("[data-go]", root || view).forEach((b) => (b.onclick = () => go(b.dataset.go))); }
  // chỗ duy nhất vẽ hình đại diện: emoji là chữ, hình vẽ là <img class="art"> (to bằng emoji cùng cỡ chữ, css/app.css)
  const avIn = (a) => (isArt(a) ? `<img class="art" src="icons/avatars/${a}.svg" alt="">` : esc(a || "🙂"));
  const avatar = (u, lg) => `<span class="av${lg ? " lg" : ""}" aria-hidden="true">${avIn(u.avatar)}</span>`;
  const gradeTxt = (u) => (u.role === "student" ? "Lớp " + u.grade + (u.className ? " · " + u.className : "") : Store.ROLES[u.role]);
  /* Tên vai của người lớn ở bản đám mây (Phiên UX27, X83): tên của người dùng ảo vai "admin" ("Phụ huynh", js/store-supabase.js), không
     viết cứng ở từng màn, để sau này thêm vai khác (ví dụ "Giáo viên") cùng kiểu; chưa đăng nhập thì Store.ROLES.admin. areaName: tên khu
     của vai ("Khu phụ huynh"; low: viết thường giữa câu). Câu nói với con vẫn gọi "bố mẹ"; câu nói với người lớn xưng "bạn", không gọi tên vai. */
  const adultName = () => (Store.users("admin")[0] || {}).name || Store.ROLES.admin;
  const areaName = (low) => (low ? "khu " : "Khu ") + adultName().toLocaleLowerCase("vi");
  // Năm học ghi ở Lịch thi: bản đám mây theo lịch mặc định (data/calendar-2026-2027.js, UX27), không đọc families.school_year;
  // bản lưu trên máy theo Thông tin chung của quản trị.
  const yearTxt = () => (Store.cloud ? "" : Store.settings().schoolYear) || window.ONTAP_SCHOOL_YEAR || "";
  function emojiPicker(sel) {
    return `<div class="emojis" role="group" aria-label="Chọn hình đại diện">${AVATARS.map((a) => `<button type="button" data-emo="${a}" aria-pressed="${a === sel}"${isArt(a) ? ` aria-label="${ART[a]}"` : ""}>${avIn(a)}</button>`).join("")}</div>`;
  }
  function wireEmoji(root, cb) {
    $$("[data-emo]", root).forEach((b) => (b.onclick = () => { $$("[data-emo]", root).forEach((x) => x.setAttribute("aria-pressed", x === b)); cb(b.dataset.emo); }));
  }
  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: type || "application/json" }));
    a.download = name; document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  /* Chép chữ vào bảng tạm (như copy trong admin.html): clipboard API, không được thì cách cũ. Trả về true khi chép được. */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* thử cách cũ */ }
    try {
      const t = document.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.append(t); t.select();
      const ok = document.execCommand("copy"); t.remove(); return ok;
    } catch (e) { return false; }
  }

  /* ---------------- nút xem mật khẩu, mã PIN ----------------
     wireReveal(root): mọi ô type="password" trong root có nút hình con mắt sát cạnh phải; bấm thì hiện chữ đã gõ
     (type="text"), bấm lại thì ẩn. Gọi sau khi vẽ màn hình có ô mật khẩu; ô đã có nút thì bỏ qua.
     - Ô có inputmode="numeric" là ô mã PIN. Chỉ đổi type: giá trị, inputmode, autocomplete giữ nguyên; ô đang gõ giữ focus
       và vị trí con trỏ (bàn phím điện thoại không đóng), ô không focus thì vẫn không focus (không bật bàn phím).
     - Tự ẩn lại khi gửi form, khi xóa hết ô (gõ xóa); xóa ô bằng code hoặc gửi không qua form thì gọi conceal(ô).
       Chuyển màn hình là vẽ ô mới (đang ẩn). Mỗi lần đổi, ô báo sự kiện "reveal" (bàn phím PIN vẽ lại hàng chấm).
     - Nút nằm trong <label> của ô nên ô lấy tên từ chữ nhãn (aria-labelledby), không đọc kèm tên nút.
     - Ô có data-reveal="<id>" dùng nút chữ đặt sẵn ở chỗ khác thay cho nút mắt trong ô (bàn phím PIN: "Hiện số" dưới hàng chấm,
       UX4): không bọc ô, không đặt aria-label; nút ghi mắt + "Hiện số", đang hiện thì "Giấu số" (hai <span> on/off, CSS ẩn một).
     - Không lưu trạng thái hiện/ẩn ở đâu cả. admin.html có bản riêng cùng cách làm, cùng lớp CSS .reveal. */
  const EYE = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="off" d="M4 4l16 16"/></svg>`;
  const revealers = new WeakMap(); // ô → hàm đặt hiện (true) / ẩn (false)
  let revealN = 0;
  function wireReveal(root) {
    $$('input[type="password"]', root || view).forEach((inp) => {
      if (revealers.has(inp)) return;
      // Tên trong aria-label của nút: data-what của ô (ví dụ "mã mở nhanh"), không có thì theo loại ô; ô đổi tên thì báo sự kiện "relabel".
      const what = () => inp.dataset.what || (inp.getAttribute("inputmode") === "numeric" ? "mã PIN" : "mật khẩu");
      const cap = inp.closest("label") && inp.closest("label").querySelector(":scope > span");
      if (cap) { cap.id = cap.id || "revealCap" + ++revealN; inp.setAttribute("aria-labelledby", cap.id); }
      const pre = inp.dataset.reveal ? document.getElementById(inp.dataset.reveal) : null; // nút chữ đặt sẵn (bàn phím PIN, UX4)
      const btn = pre || document.createElement("button");
      btn.type = "button"; btn.classList.add("reveal-btn");
      if (inp.id) btn.setAttribute("aria-controls", inp.id);
      if (pre) btn.innerHTML = `${EYE}<span class="on">Hiện số</span><span class="off">Giấu số</span>`;
      else {
        const box = document.createElement("span");
        box.className = "reveal"; inp.before(box); box.append(inp, btn);
        btn.innerHTML = EYE; // vẽ một lần: thay nút giữa lúc bấm thì <label> tưởng bấm vào nhãn và đặt focus vào ô
      }
      const draw = (show) => { btn.setAttribute("aria-pressed", show); if (!pre) btn.setAttribute("aria-label", (show ? "Ẩn " : "Hiện ") + what()); };
      inp.addEventListener("relabel", () => draw(inp.type === "text"));
      const set = (show, keep) => {
        if ((inp.type === "text") === show) return;
        const s = inp.selectionStart, e = inp.selectionEnd;
        inp.type = show ? "text" : "password"; draw(show);
        // Đổi type thì trình duyệt dựng lại ô ở lần tính bố cục sau và đặt lại con trỏ: tính bố cục ngay (offsetWidth) rồi mới đặt.
        if (keep) { void inp.offsetWidth; inp.focus({ preventScroll: true }); try { inp.setSelectionRange(s, e); } catch (er) { /* ô không chọn được chữ */ } }
        inp.dispatchEvent(new Event("reveal"));
      };
      draw(false);
      // Bấm nút không lấy focus của ô (mousedown); nếu trình duyệt vẫn bỏ focus thì click trả lại.
      let had = false;
      btn.addEventListener("pointerdown", () => (had = document.activeElement === inp));
      btn.addEventListener("mousedown", (e) => e.preventDefault());
      btn.addEventListener("click", () => { const keep = had || document.activeElement === inp; had = false; set(inp.type === "password", keep); });
      inp.addEventListener("input", () => { if (!inp.value) set(false); });
      if (inp.form) inp.form.addEventListener("submit", () => set(false), true); // trước onsubmit của màn hình
      revealers.set(inp, set);
    });
  }
  const conceal = (inp) => { const set = inp && revealers.get(inp); if (set) set(false); };

  /* ---------------- sao lưu ----------------
     Bản lưu trên máy ghi lúc sao lưu xong (settings.lastBackupAt). Quá 7 ngày chưa sao lưu, hoặc chưa sao lưu lần nào
     mà đã có kết quả làm bài, thì trang chủ của quản trị và phụ huynh hiện thẻ nhắc. Bản đám mây không nhắc.
     backupNow() → Promise: "share" | "download" khi đã sao lưu, false khi người dùng bấm hủy.
     - Bản lưu trên máy, máy cảm ứng chia sẻ được file (iPhone, iPad): mở bảng chia sẻ (lưu vào Tệp, gửi Zalo…), vì app mở từ
       Màn hình chính trên iOS có thể không lưu được file tải bằng <a download>. Chỉ ghi lastBackupAt khi chia sẻ xong; hủy thì
       không ghi, không báo. Máy tính bỏ qua bảng chia sẻ (trên Mac bảng này không có chỗ lưu file); Chrome trên Android không
       chia sẻ được file .json.
     - Còn lại (cả bản đám mây): tải file như thường và ghi lastBackupAt ngay.
     Trình duyệt chỉ cho chia sẻ trong lúc người dùng đang bấm, nên gọi backupNow() ngay trong sự kiện bấm nút.
     Bảng chia sẻ đang mở thì bỏ qua lần bấm sau (bấm hai lần liền), để lần đó không bị coi là đã sao lưu. */
  let sharing = false;
  function backupNow() {
    if (sharing) return Promise.resolve(false);
    const d = new Date(), name = `on-thi-sao-luu-${isoDay(d)}.json`, text = Store.exportJSON();
    const done = (how) => { if (!Store.cloud) Store.setSettings({ lastBackupAt: d.toISOString() }); return how; };
    const save = () => { download(name, text); return done("download"); };
    let file = null;
    if (!Store.cloud) try {
      const f = new File([text], name, { type: "application/json" });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia("(any-pointer: coarse)").matches) file = f;
    } catch (e) { /* trình duyệt cũ: tải file như thường */ }
    if (!file) return Promise.resolve(save());
    sharing = true;
    return navigator.share({ files: [file], title: "File sao lưu OnUp" })
      .then(() => done("share"), (e) => (e && e.name === "AbortError" ? false : save()))
      .finally(() => (sharing = false));
  }
  function backupDue() {
    if (Store.cloud) return null;
    const last = Date.parse(Store.settings().lastBackupAt || "");
    if (!last) return Store.data().results.length ? "Chưa sao lưu lần nào" : null;
    return Date.now() - last > 7 * DAY ? `Đã ${Math.floor((Date.now() - last) / DAY)} ngày chưa sao lưu` : null;
  }
  function backupCard() {
    const due = backupDue();
    return due ? `<section class="panel remind" id="backupRemind"><b>${esc(due)}</b>
      <span class="small">Dữ liệu chỉ nằm trên trình duyệt của máy này, có thể mất khi xóa lịch sử duyệt web hoặc lâu không mở app (iPhone, iPad). Tải file sao lưu rồi cất vào Zalo, Google Drive hoặc email.</span>
      <div class="row"><button class="btn main sm" id="backupNow">Tải file sao lưu</button></div></section>` : "";
  }
  const lastBackupTxt = () => { const s = Store.settings().lastBackupAt; return s ? "Lần sao lưu gần nhất: " + ago(s) + "." : "Máy này chưa sao lưu lần nào."; };
  /* Đang mở app từ Màn hình chính (không phải từ trình duyệt). */
  const standalone = () => { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } };
  function wireBackupCard() {
    const b = $("#backupNow");
    if (b) b.onclick = () => backupNow().then((how) => {
      if (!how) return;
      const c = $("#backupRemind"); if (c) c.remove();
      toast(how === "share" ? "Đã lưu file sao lưu" : "Đã tải file sao lưu");
    });
  }

  /* ---------------- chốt rời trang ----------------
     Đang làm bài (đề ngân hàng chưa nộp, bài ôn trong khung đang làm một lượt) thì rời màn hình phải qua hộp hỏi lại:
     - link và nút trong app (go(), thẻ <a href="#…">, kể cả logo và nút tài khoản trên thanh đầu): hỏi trước khi đổi hash;
     - nút Back/Forward, gõ địa chỉ: hashchange không hủy được, nên thêm lại địa chỉ cũ vào lịch sử (không vẽ lại màn hình)
       rồi hỏi; đồng ý thì lùi về đúng địa chỉ đích;
     - tải lại, đóng tab: hộp hỏi của trình duyệt (beforeunload). Đề ngân hàng không nộp bài ở đây: lượt đã có câu trả lời còn trên máy
       để làm tiếp (Quiz.run lưu khi trang ẩn, pagehide; Phiên UX16, Resume).
     guard = {busy(): còn bài làm dở?, ask, note, yes, no: chữ trên hộp, leave(): việc làm trước khi rời (nộp bài),
              later(): rời mà không nộp, giữ lượt dở (đề ngân hàng, Phiên UX24, X71)}.
              Chữ đổi theo bài đang làm thì thêm text() trả về {ask, note, yes, no, later?}, đọc lúc mở hộp. Có later() và chữ later thì
              dưới hàng nút có link thứ ba button.linkbtn#leaveLater (khung Q2; id khác #qzLater của hộp "← Thoát" vì hai hộp có thể cùng
              mở): chạm thì gọi later() rồi đi tới chỗ con vừa chạm, như "Nộp bài".
              route() bỏ chốt; màn hình nào cần thì đặt lại. */
  let guard = null, shownHash = location.hash, leaving = null;
  const guardOn = () => !!(guard && guard.busy());
  /* viaHistory: trình duyệt đã đổi hash và app vừa thêm lại địa chỉ cũ, nên đồng ý thì chỉ cần lùi một bước. */
  function askLeave(to, viaHistory) {
    leaving = { to, viaHistory };
    if ($("#leaveBox")) return;
    const g = guard, t = g.text ? g.text() : g, lt = !!g.later && !!t.later, box = document.createElement("div");
    box.id = "leaveBox"; box.className = "leave";
    box.innerHTML = `<div class="confirm" role="alertdialog" aria-modal="true" aria-labelledby="leaveQ"${t.note ? ` aria-describedby="leaveNote"` : ""}>
      <b id="leaveQ">${esc(t.ask)}</b>${t.note ? `<span id="leaveNote">${esc(t.note)}</span>` : ""}
      <div class="row"><button class="btn danger" id="leaveYes">${esc(t.yes)}</button><button class="btn main" id="leaveNo">${esc(t.no)}</button></div>
      ${lt ? `<button type="button" class="linkbtn" id="leaveLater">${esc(t.later)}</button>` : ""}</div>`;
    document.body.append(box);
    const stay = $("#leaveNo");
    stay.onclick = closeLeave;
    box.onkeydown = (e) => { if (e.key === "Escape") closeLeave(); };
    // rời: việc của nút (nộp bài, hay giữ lượt dở) rồi bỏ chốt và đi tới địa chỉ đích
    const out = (fn) => () => {
      const { to, viaHistory } = leaving; closeLeave();
      if (fn) fn();
      guard = null;
      if (viaHistory) history.back(); else go(to);
    };
    $("#leaveYes").onclick = out(g.leave);
    if (lt) $("#leaveLater").onclick = out(g.later);
    stay.focus();
  }
  function closeLeave() { const b = $("#leaveBox"); if (b) b.remove(); leaving = null; }
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !guardOn() || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); askLeave(a.getAttribute("href"), false);
  }, true);
  window.addEventListener("beforeunload", (e) => { if (guardOn()) { e.preventDefault(); e.returnValue = "leave"; } });

  /* ---------------- số liệu học tập ---------------- */
  /* Kết quả mode "self": điểm tự chấm phần tự luận (js/quiz.js), r và t tính bằng phần tư điểm. Không tính vào điểm
     trung bình, độ sẵn sàng: các màn hình lọc bằng graded() rồi mới tính; báo cáo tuần ghi riêng. Số bài, ngày ôn, số phút đếm bằng
     counted() (Phiên UX29, X96; dưới scaleOf). */
  const isSelf = (r) => r.mode === "self";
  const graded = (list) => list.filter((r) => !isSelf(r));
  /* Kết quả mode "part": lượt ôn luyện dừng giữa chừng (js/quiz.js; Ôn chủ đề từ Phiên UX23a, mọi đề từ Phiên UX16, X52). Vẫn tính vào số
     bài, chuỗi ngày, điểm; không tính là đã làm bài đó: dấu ✓, tiến độ kì (doneMap, progressOf; chủ đề: topicState), huy hiệu "Hết bài
     ôn", bài chính của Hôm nay (ux22Pick, nearPick), "Bài ôn chưa làm" của báo cáo tuần, thẻ "Hôm nay đã ôn" (renderToday). */
  const isPart = (r) => r.mode === "part";
  /* Đề tính điểm (Phiên K5): đề có pts trong danh mục (đề thi thử, thang 10) chấm theo điểm từng câu, từng phần (Quiz.grade);
     kết quả lưu r = điểm phần chấm tự động, t = pts. Chỗ ghi số câu đúng thì ghi “điểm”.
     Đề có cả câu chấm tự động và câu tự luận (Phiên 9u, L47; Ngữ văn thi thử) ghi thêm auto trong danh mục: điểm tối đa của phần app chấm
     (3 hoặc 3,5 của 10 điểm). Kết quả của đề đó vẫn lưu r = điểm phần app chấm, t = pts (cột t của máy chủ là số nguyên), nên:
     - khi cộng (điểm trung bình, tỉ lệ đúng, gợi ý): rtOf quy phần app chấm về thang của đề, r × t / auto (3/3 → 10/10), t giữ nguyên
       (một đề thi thử vẫn nặng như 10 câu, như K5);
     - chỗ ghi điểm của một lần làm (dòng bài ptsTxt, thẻ “Lần trước”, dòng “… đề tính điểm” của báo cáo tuần) ghi phần app chấm trên thang
       của phần đó và nói rõ: “3/3 điểm phần app chấm”, không ghi “3/10 điểm”. */
  const scoredBank = (b) => !!(b && b.pts > 0 && !b.pool);
  const autoOf = (b) => (scoredBank(b) && b.auto > 0 && b.auto < b.pts ? +b.auto : 0);
  /* Đề tính điểm có hai loại: đề thi thử vào 10, tốt nghiệp (mockBank), và đề soạn theo đề kiểm tra chung của Sở ("Toán 9 · Cuối kì I · Theo
     đề Hà Nội 2026"; Phiên K6; deptOf: { term, at, place, year … } của Quiz.deptOf, đề khác null), là đề của một kì kiểm tra định kì nên
     không chỗ nào gọi là "đề thi thử": dòng riêng ở mỗi kì (bankRows), "đề theo đề của Sở" ở Hôm nay (renderToday), báo cáo tuần (weekTips). */
  const deptOf = (b) => (scoredBank(b) ? Quiz.deptOf(b) : null);
  const mockBank = (b) => scoredBank(b) && !deptOf(b);
  // [pts, auto, là đề theo đề của Sở] của đề tính điểm theo mã đề, null với đề khác; nhớ theo mã (danh mục đề có sẵn không đổi khi app chạy,
  // đề tự soạn không có pts), để các chỗ cộng điểm không dựng lại cả danh mục (Store.bank) cho từng kết quả
  const SCALE = new Map();
  const scaleOf = (id) => { if (!SCALE.has(id)) { const b = Store.bank(id); SCALE.set(id, scoredBank(b) ? [+b.pts, autoOf(b), !!deptOf(b)] : null); } return SCALE.get(id); };
  const deptId = (id) => !!(scaleOf(id) || [])[2];
  const scoredRes = (r) => !!r && r.source === "bank" && !isSelf(r) && !!scaleOf(r.refId);
  const autoRes = (r) => (scoredRes(r) ? scaleOf(r.refId)[1] : 0); // phần app chấm của kết quả đề có tự luận, 0 với kết quả khác
  /* Các bài đã làm để đếm số bài, ngày ôn (chuỗi ngày, hàng T2–CN), số phút (Phiên UX29, X96): kết quả app chấm, và kết quả tự chấm của đề
     mà mọi câu là tự luận (Toán thi thử vào 10: cả lần làm chỉ có kết quả đó). Kết quả tự chấm của đề có cả câu app chấm thì không, vì lần
     làm đó đã có một kết quả rồi. Điểm trung bình, tỉ lệ đúng vẫn tính trên graded(). */
  const essayOnly = (id) => {
    const sc = scaleOf(id);
    if (sc) return !sc[1]; // đề thi thử không có phần app chấm (đề thi thử mọi câu app chấm không có kết quả tự chấm)
    const qs = (Store.bank(id) || {}).questions || []; // đề tự soạn: câu hỏi có sẵn trong kho; đề có sẵn không tính điểm nào cũng có câu app chấm
    return qs.length > 0 && qs.every((q) => q.type === "essay");
  };
  const counted = (list) => list.filter((r) => !isSelf(r) || essayOnly(r.refId));
  // điểm để cộng của một kết quả: [điểm, thang]; mọi chỗ cộng r, t đi qua đây (sumRT, bySubject…)
  const rtOf = (r) => { const a = autoRes(r); return a ? [Math.min(r.r / a, 1) * r.t, r.t] : [r.r, r.t]; };
  function within(results, days) { const lim = Date.now() - days * DAY; return results.filter((r) => new Date(r.at).getTime() >= lim); }
  function sumRT(list) { return list.reduce((a, r) => { const [x, y] = rtOf(r); return [a[0] + x, a[1] + y]; }, [0, 0]); }
  /* Điểm của một lần làm (dòng bài ở tab Kết quả, Hôm nay, báo cáo tuần): tự chấm "7/7 điểm" (phần tư điểm), đề có tự luận "3/3 điểm"
     (phần app chấm; dòng dưới tên ghi "phần app chấm", resultsList), đề tính điểm "6,35/10 điểm", đề thường "21/25". */
  const ptsTxt = (r) => (isSelf(r) ? nf(r.r / 4) + "/" + nf(r.t / 4) + " điểm" : autoRes(r) ? nf(r.r) + "/" + nf(autoRes(r)) + " điểm" : scoredRes(r) ? nf(r.r) + "/" + nf(r.t) + " điểm" : nf(r.r) + "/" + r.t);
  function streak(results) {
    const days = new Set(results.map((r) => { const d = new Date(r.at); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); }));
    let n = 0; const d = today0();
    const key = (x) => x.getFullYear() + "-" + x.getMonth() + "-" + x.getDate();
    if (!days.has(key(d))) d.setDate(d.getDate() - 1);
    while (days.has(key(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  /* Chuỗi ngày ôn dài nhất từ trước đến nay (huy hiệu chuỗi 3, 7, 14 ngày, Phiên UX1). */
  function bestStreak(results) {
    const days = [...new Set(results.map((r) => { const d = new Date(r.at); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / DAY); }))].sort((a, b) => a - b);
    let best = 0, run = 0;
    days.forEach((d, i) => { run = i && days[i - 1] === d - 1 ? run + 1 : 1; if (run > best) best = run; });
    return best;
  }
  /* Tuần này (T2–CN): ngày nào có làm bài, ngày nào là hôm nay, ngày nào chưa tới. */
  function weekRow(results) {
    const t = today0(), mon = addDays(t, -((t.getDay() + 6) % 7));
    const done = new Set(results.map((r) => isoDay(new Date(r.at))));
    return Array.from({ length: 7 }, (_, i) => { const d = addDays(mon, i), k = isoDay(d); return { name: WD[d.getDay()], on: done.has(k), today: k === isoDay(t), future: d > t }; });
  }
  /* Bài đã làm của một học sinh (Phiên UX9, X38). Khóa "m:<mã bài ôn dạng trang>" hay "b:<mã đề>" (itemKey của bài, resKey của kết quả);
     n[khóa]: số kết quả, mọi lần, cả kết quả tự chấm (đề toàn tự luận chỉ có kết quả tự chấm); last[khóa]: kết quả chấm tự động gần nhất.
     Lượt dừng giữa chừng (isPart, Phiên UX16) không tính. */
  const itemKey = (x) => (x.path ? "m:" : "b:") + x.id, resKey = (r) => (r.source === "module" ? "m:" : "b:") + r.refId;
  function doneMap(results) {
    const n = {}, last = {};
    (results || []).forEach((r) => { if (isPart(r)) return; const k = resKey(r); n[k] = (n[k] || 0) + 1; if (!isSelf(r) && (!last[k] || new Date(r.at) > new Date(last[k].at))) last[k] = r; });
    return { n, last };
  }
  /* Tiến độ của một kì thi với một học sinh (X38): { done, total, p }. total: bài ôn dạng trang và đề cố định của kì cho khối của con
     (như practiceCount, đề ngẫu nhiên không tính; ở kì thường không tính bài ôn IOE, phần tự chọn: practiceFor, Phiên 9aa, L54; kì IOE tính
     bài ôn IOE của nó); done: số bài trong đó đã có kết quả (doneMap.n); p: tỉ lệ câu đúng của lần làm gần nhất
     của mỗi bài đã làm, cả đề ngẫu nhiên, chỉ kết quả chấm tự động; chưa có thì null. results: mọi kết quả của con (Store.resultsFor,
     chưa lọc graded). Một hàm cho ba chỗ, nên cùng chữ, cùng số: tóm tắt nhóm kì thi ở tab Bài ôn (progBox), thẻ kì thi (.ready) và huy
     hiệu "Hết bài ôn" (badges, badgePanel). unit: "đề" khi mọi bài của kì là đề tính điểm (scoredOnly; kì chỉ có đề thi thử, Phiên UX22: "Đã
     làm 2/16 đề"), còn lại "bài". Đề theo đề của Sở (Phiên K6) đếm như đề cố định.
     de (Phiên UX23a): chỉ đếm đề (bên "Làm đề như thi" của tab Bài ôn, chi tiết kì thi của học sinh), unit "đề". it: { mods, bks } của nhóm
     (examGroups): đếm đúng các đề đang hiện ở nhóm, vì nhóm của kì đã qua không có đề đã ở nhóm khác (Phiên UX32). */
  function progressOf(e, s, results, de, it) {
    const p = it || practiceFor(e, s.grade, s), mods = de ? [] : p.mods, bks = p.bks, items = mods.concat(bks.filter((b) => !b.pool)), dn = doneMap(results);
    const [r, t] = sumRT(mods.concat(bks).map((x) => dn.last[itemKey(x)]).filter(Boolean));
    return { done: items.filter((x) => dn.n[itemKey(x)]).length, total: items.length, p: t ? pct(r, t) : null, unit: de || scoredOnly({ mods, bks }) ? "đề" : "bài" };
  }
  const allDone = (pr) => pr.total > 0 && pr.done >= pr.total;
  /* "Đã làm 3/5 bài · đúng 82%", làm hết: "Đã làm hết 5 bài · đúng 85%"; kì chỉ có đề thi thử: "Đã làm 2/16 đề" (HTML, số in đậm); chủ đề
     (topicProgress, verb "Đã ôn"; Phiên UX23a): "Đã ôn 3/55 chủ đề · đúng 77%" */
  const progTxt = (pr) => { const v = pr.verb || "Đã làm", u = pr.unit || "bài";
    return (allDone(pr) ? `${v} hết <b>${pr.total}</b> ${u}` : `${v} <b>${pr.done}/${pr.total}</b> ${u}`) + (pr.p != null ? ` · đúng ${pr.p}%` : ""); };
  const progBar = (done, total, label) => `<span class="bar${total && done >= total ? " good" : ""}" role="img" aria-label="${label}"><i style="width:${pct(Math.min(done, total), total)}%"></i></span>`;
  // dưới dòng ngày của nhóm kì thi (tab Bài ôn, Bài ôn của con): dòng tiến độ và thanh 6px; chưa làm bài nào thì không có
  const progBox = (pr) => (pr.done ? `<span class="grp-prog"><span class="prog-txt">${progTxt(pr)}</span>${progBar(pr.done, pr.total, `${pr.verb || "Đã làm"} ${pr.done} trên ${pr.total} ${pr.unit || "bài"}`)}</span>` : "");
  /* Bài ôn, đề của một kì thi cho một khối (grade null: mọi khối): { mods, bks, ioe }, theo thứ tự ghi trong kì. IOE là phần tự chọn
     (chủ app chốt 27/11/2026; Phiên 9aa, L54): ở kì thường, bài ôn IOE (isIoeMod) nằm riêng ở ioe, nên chỗ đếm (practiceCount: "13 bài ôn",
     progressOf: tiến độ, huy hiệu "Hết bài ôn", practiceEvent) chỉ đọc mods, bks; ở kì IOE (kind "ioe") bài ôn IOE là bài ôn thường của kì
     (ioe rỗng), nên kì IOE vẫn có số bài ôn, tiến độ, huy hiệu của nó. s: học sinh (Phiên UX20): đề môn con không học ở other (byStudy). */
  function practiceFor(e, grade, s) {
    const all = (e.modules || []).map(modById).filter((m) => m && (grade == null || m.grade === +grade));
    const bks = (e.banks || []).map((id) => Store.bank(id)).filter((b) => b && (grade == null || +b.grade === +grade));
    const ioe = e.kind === "ioe" ? [] : all.filter((m) => isIoeMod(m, grade));
    return byStudy({ mods: all.filter((m) => !ioe.includes(m)), bks, ioe }, s, e);
  }
  /* ================= MÔN HỌC CỦA CON, KHỐI 10–12 (Phiên UX20, X59) =================
     Thông tư 13/2022: con học 4 môn bắt buộc có điểm (SUBJ_MUST) và chọn 4 môn lựa chọn (SUBJ_MAX); SUBJ_OPT là 7 môn lựa chọn có đề trong
     app (con học Âm nhạc, Mĩ thuật thì chọn ít hơn). Thi tốt nghiệp: Toán, Ngữ văn (TN_MUST) và TN_MAX môn tự chọn trong Tiếng Anh, Lịch sử
     và các môn lựa chọn đã chọn (tnOptions). Lưu ở học sinh: subjects, tnSubjects (Store.updateUser). Store.subjectsReady() false (bản đám
     mây, máy chủ chưa chạy supabase/cap-nhat-ux20.sql) thì không chọn được, app như chưa chọn.
     studySet(s, e): Set tên môn con học với kì e, null khi không lọc (s không phải học sinh khối 10–12, chưa chọn môn): kì thi tốt nghiệp
     (isTnEv: kì có đề thi thử tốt nghiệp) mà con đã chọn môn thi thì Toán, Ngữ văn và môn thi tự chọn; còn lại môn bắt buộc và môn lựa chọn.
     evSubjs(e, s): môn thi của kì ghi ở thẻ kì thi (eventRow, Phiên 9af, L65), chi tiết kì thi, thẻ kì thi lớn: có con thì chỉ môn của con.
     byStudy: đề có sẵn của môn con không học ra khỏi bks, vào other (đề tự soạn luôn ở bks). Mọi chỗ đếm, tiến độ, huy hiệu, bài chính, gợi
     ý chỉ đọc bks; tab Bài ôn gom other vào "Môn khác" (moreHTML). */
  const SUBJ_MUST = ["Toán", "Ngữ văn", "Tiếng Anh", "Lịch sử"], SUBJ_OPT = ["Vật lí", "Hóa học", "Sinh học", "Địa lí", "GDKT&PL", "Tin học", "Công nghệ"];
  const SUBJ_MAX = 4, TN_MAX = 2, TN_MUST = ["Toán", "Ngữ văn"];
  const subjGrade = (g) => +g >= 10 && +g <= 12;
  const canPickSubj = (s) => !!s && s.role === "student" && subjGrade(s.grade) && Store.subjectsReady();
  const tnOptions = (opt) => ["Tiếng Anh", "Lịch sử"].concat(SUBJ_OPT.filter((x) => opt.includes(x)));
  const cleanOpt = (list) => SUBJ_OPT.filter((x) => (list || []).includes(x)).slice(0, SUBJ_MAX); // theo thứ tự SUBJ_OPT
  const cleanTn = (opt, list) => tnOptions(opt).filter((x) => (list || []).includes(x)).slice(0, TN_MAX);
  const optSubj = (s) => (canPickSubj(s) ? cleanOpt(s.subjects) : []);
  const tnSubj = (s) => (canPickSubj(s) && +s.grade === 12 ? cleanTn(optSubj(s), s.tnSubjects) : []);
  const isTnEv = (e) => !!e && (e.banks || []).some((id) => kiOf(id) === "tn");
  function studySet(s, e) {
    const tn = isTnEv(e) ? tnSubj(s) : [], o = optSubj(s);
    return tn.length ? new Set(TN_MUST.concat(tn)) : o.length ? new Set(SUBJ_MUST.concat(o)) : null;
  }
  function evSubjs(e, s) { const st = studySet(s, e); return (e.subjects || []).filter((x) => !st || st.has(x)); }
  function byStudy(p, s, e) {
    const st = s ? studySet(s, e) : null, mine = (b) => !b.seed || st.has(b.subject);
    return Object.assign({}, p, st ? { bks: p.bks.filter(mine), other: (p.other || []).concat(p.bks.filter((b) => !mine(b))) } : { other: p.other || [] });
  }
  /* Thứ tự bài ôn của một kì thi (Phiên UX15, X50, X51): { mods, bks, ioe }.
     - mods: bài ôn dạng trang thường, theo thứ tự trong modules của kì;
     - bks: đề (cố định và ngẫu nhiên) gom theo môn, môn theo ô "Môn thi" của kì rồi lịch thi của khối (subjOrder, bySubj; X34), môn không
       có trong lịch đứng cuối theo thứ tự gặp; trong một môn theo bankOrder (kì, Đề 1, Đề 2… rồi Đề trộn, đề theo đề của Sở, đề tự soạn cuối);
     - ioe: bài ôn IOE (lang: "en" trong data/modules.js, hoặc gắn vào một kì thi IOE của khối), đứng sau các môn, dòng có nhãn "Tự chọn"
       (practiceList). IOE là phần tự chọn (Phiên 9aa, L54): bài ôn IOE không bao giờ là bài chính, bài "Làm thêm" (todayPick), không tính
       vào số bài ôn, tiến độ, môn chưa ôn, bài ôn chưa làm của kì (practiceCount, progressOf, examSubjects, weekTips). Ở kì thi IOE (kind
       "ioe") mọi bài ôn là bài ôn thường (practiceFor).
     e null (nhóm "Đề khác", hoặc khối không có kì thi nào có bài ôn): from là các bài ôn, đề đó (không có thì mọi bài ôn, đề
     của khối); môn theo subjOrder([], [khối]); trong một môn đề cố định trước rồi đề ngẫu nhiên (Đề trộn cuối hàng, Phiên UX22), mỗi loại
     theo tên (nút ghi kèm tên kì, L18, L24), rồi đề theo đề của Sở theo bankOrder (kì, năm mới trước; Phiên K6). Một thứ tự cho tab Bài ôn,
     chi tiết kì thi, "Bài ôn của <tên>" (practiceList), bài chính của
     Hôm nay (todayPick), "Bài ôn chưa làm" của báo cáo tuần (weekTips) và môn chưa ôn của thẻ con (kidCard, examSubjects). Chỗ chỉ đếm
     (progressOf, practiceCount) dùng practiceFor. s: học sinh (Phiên UX20): đề có sẵn của môn con không học ở other, cùng thứ tự (tab Bài
     ôn: "Môn khác"); from cũng được tách như vậy. */
  const isIoeMod = (m, grade) => m.lang === "en" || Store.events(grade != null ? grade : m.grade).some((x) => x.kind === "ioe" && (x.modules || []).includes(m.id));
  const subjOf = (b) => b.subject || "Khác";
  function examItems(e, grade, from, s) {
    const p = from ? byStudy(from, s, e) : e ? practiceFor(e, grade, s) : byStudy({ mods: MODULES.filter((m) => grade == null || m.grade === +grade), bks: Store.banks(grade) }, s, e);
    const ioe = p.ioe || p.mods.filter((m) => isIoeMod(m, grade)); // practiceFor đã tách sẵn (kì IOE: rỗng)
    const gs = grade != null ? [+grade] : e ? (e.grades || []).map(Number) : [];
    const subs = [...new Set(p.bks.concat(p.other).map(subjOf))].sort(bySubj(subjOrder(e ? e.subjects || [] : [], gs)));
    const key = (b) => ({ title: b.title, pool: !!b.pool, own: !b.seed }); // bankOrder đọc own: đề tự soạn
    const byTitle = (a, b) => a.title.localeCompare(b.title, "vi", { numeric: true }), inKi = (a, b) => bankOrder(key(a), key(b));
    const loai = (b) => (deptOf(b) ? 2 : b.pool ? 1 : 0);
    const inSubj = e ? inKi : (a, b) => loai(a) - loai(b) || (deptOf(a) ? inKi : byTitle)(a, b);
    const sortB = (list) => list.slice().sort((a, b) => subs.indexOf(subjOf(a)) - subs.indexOf(subjOf(b)) || inSubj(a, b));
    return { mods: p.mods.filter((m) => !ioe.includes(m)), bks: sortB(p.bks), ioe, other: sortB(p.other) };
  }
  /* các môn của một kì theo thứ tự của examItems (bài ôn dạng trang thường, đề), xếp theo ô "Môn thi" của kì như các dòng đề; không
     tính bài ôn IOE (phần tự chọn, Phiên 9aa, L54): "chưa ôn …" của thẻ con, gợi ý tuần */
  const modSubjects = (list) => list.flatMap((m) => Object.values(m.subjects || {}));
  const examSubjects = (e, grade, it) => [...new Set(modSubjects(it.mods).concat(it.bks.map((b) => b.subject)).filter(Boolean))]
    .sort(bySubj(subjOrder(e ? e.subjects || [] : [], grade != null ? [+grade] : [])));
  /* Kì thi tiếp theo (đang diễn ra hoặc sắp tới) của một khối: thẻ của con, báo cáo tuần, tin nhắn, "Kì thi tiếp theo" của trang quản
     trị. Không tính mốc năm học và kì IOE (phần tự chọn, chủ app chốt 27/11/2026; Phiên 9aa, L54). */
  function nextEvent(grade) {
    return Store.events(grade).find((e) => e.kind !== "moc" && e.kind !== "ioe" && (status(e) === "now" || status(e) === "future")) || null;
  }
  /* Kì thi lớn (Phiên UX19, X57): kì "thi-khac" đầu tiên đang diễn ra hoặc sắp tới của khối con (thi vào 10, thi tốt nghiệp) mà mọi đề cố
     định của kì cho con là đề thi thử (đề tính điểm, mockOnly; sau UX20 chỉ môn con học với kì đó: practiceFor, studySet). Trả
     { e, pr, last, short, mock }: pr: progressOf chỉ đếm đề ("Đề thi thử đã làm 2/16"); last: chữ điểm của lần làm gần nhất các đề đó
     (bigLast: "6,5/10", "7,5/10 (tự chấm)"…; không tính lượt dừng giữa chừng), null khi chưa có; short, mock: tên ngắn theo mã kì của đề
     (kiOf): "Thi vào 10", "Thi thử vào 10"; "Thi tốt nghiệp", "Thi thử tốt nghiệp"; kì khác: tên kì. Không có thì null. Dùng ở Hôm nay (#bigExam, bigExamCard), thẻ của con (kidCard) và tin nhắn tuần
     (reportMsg). results: mọi kết quả của con (Store.resultsFor, chưa lọc graded). */
  const BIG_KI = { vao10: ["Thi vào 10", "Thi thử vào 10"], tn: ["Thi tốt nghiệp", "Thi thử tốt nghiệp"] };
  function bigExam(s, results) {
    for (const e of Store.events(s.grade)) {
      if (e.kind !== "thi-khac" || (status(e) !== "now" && status(e) !== "future")) continue;
      const bks = practiceFor(e, s.grade, s).bks.filter((b) => !b.pool);
      if (!mockOnly({ mods: [], bks })) continue;
      const last = bigLast(results, new Set(bks.map((b) => b.id)));
      const [short, mock] = BIG_KI[bks.map((b) => kiOf(b.id)).find((k) => BIG_KI[k])] || [e.title, e.title];
      return { e, pr: progressOf(e, s, results, true), last, short, mock };
    }
    return null;
  }
  /* Điểm của lần làm gần nhất các đề thi thử của kì thi lớn (ids: mã đề), chữ để ghi sau "gần nhất " (Phiên UX19; UX18b, X79), lượt dừng
     giữa chừng không tính; null khi chưa có:
     - đề chỉ chấm tự động (Vật lí 12 thi thử tốt nghiệp): "6,5/10";
     - đề có cả câu chấm tự động và câu tự luận (Ngữ văn thi thử, autoRes): cộng như màn kết quả, kết quả chấm tự động (r: điểm phần app
       chấm, t: thang của đề) cộng điểm tự chấm của cùng lượt (kết quả "self" cùng mã đề, lưu sau nó khi làm như thi, ngay trước nó khi ôn
       luyện: từ PAIR_MS trước trở đi): "10/10"; chưa tự chấm thì như thẻ "Lần trước": "2,5/3 điểm phần app chấm";
     - đề chỉ có tự luận (Toán 9 thi thử vào 10, làm ra giấy; chỉ có kết quả "self", r, t tính bằng phần tư điểm): "7,5/10 (tự chấm)".
     Lượt nào lưu sau cùng (lượt có hai phần: lần lưu sau của hai kết quả) thì là gần nhất. lastScored: { at, id: mã đề, txt, p: tỉ lệ điểm 0–100 }
     của lần làm đó, dùng cả cho điểm đề tính điểm hôm nay ở thẻ đã ôn (renderToday), đề theo đề của Sở khi gần thi (examRows) và ở tin nhắn tuần
     (deptDone). */
  const PAIR_MS = 60 * 1000;
  const bigLast = (results, ids) => (lastScored(results, ids) || { txt: null }).txt;
  function lastScored(results, ids) {
    const at = (r) => new Date(r.at).getTime();
    const mine = results.filter((r) => r.source === "bank" && ids.has(r.refId) && !isPart(r)).sort((a, b) => at(b) - at(a));
    const A = mine.find((r) => !isSelf(r)), S = mine.find((r) => isSelf(r) && !(scaleOf(r.refId) || [])[1]);
    const SA = A && autoRes(A) ? mine.find((r) => isSelf(r) && r.refId === A.refId && at(r) >= at(A) - PAIR_MS) : null;
    const a = A ? { at: Math.max(at(A), SA ? at(SA) : 0), id: A.refId, p: SA ? ((A.r + SA.r / 4) / A.t) * 100 : pctR(A), txt: SA ? `${nf(A.r + SA.r / 4)}/${nf(A.t)}` : autoRes(A) ? `${nf(A.r)}/${nf(autoRes(A))} điểm phần app chấm` : `${nf(A.r)}/${nf(A.t)}` } : null;
    const s = S ? { at: at(S), id: S.refId, p: pctR(S), txt: `${nf(S.r / 4)}/${nf(S.t / 4)} (tự chấm)` } : null;
    return a && (!s || a.at >= s.at) ? a : s;
  }
  const whenTxt = (e) => (status(e) === "now" ? "đang diễn ra" : "còn " + daysTo(e) + " ngày");
  function bySubject(list) {
    const m = {};
    list.forEach((x) => { const k = x.subject || "Khác", o = (m[k] = m[k] || { name: k, n: 0, r: 0, t: 0 }), [r, t] = rtOf(x); o.n++; o.r += r; o.t += t; });
    return Object.values(m).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, "vi"));
  }
  /* Đề "Ôn chủ đề" (Phiên UX14, X48; renderTopic): địa chỉ #/chu-de/<khối>/<mã môn>/<chủ đề>, mã đề (refId của kết quả)
     "chu-de:<khối>:<mã môn>:<chủ đề>", cắt ở 80 kí tự như cột ref_id của bản đám mây, để hai kho giữ cùng một mã. Mã môn là phần
     giữa tên file câu hỏi data/banks/<khối>-<mã môn>.js. */
  const fileCode = (file) => String(file || "").replace(/^\d+-/, "").replace(/\.js$/, "");
  const topicKey = (t) => String(t == null ? "" : t).normalize("NFC").replace(/\s+/g, " ").trim();
  /* Nhóm chủ đề (Phiên K8, X114; bảng window.ONTAP_TOPIC_GROUPS của data/banks/index.js): một dòng chủ đề lấy câu của nhiều chủ đề, kể cả ở
     file của lớp dưới. topicName: tên hiện ra của một chủ đề (chủ đề đã vào một nhóm mang tên của nhóm). Mọi mã đề, địa chỉ, tên chủ đề của
     app đi qua hàm này, nên tên cũ (kết quả đã lưu, chủ đề sai của đề thi thử, địa chỉ cũ) tính vào nhóm. rawRef: mã đề theo đúng chữ của
     chủ đề. OLD_REFS: mã đề của nhóm → mã đề cũ của các chủ đề đã vào nhóm (từng có đề "Ôn chủ đề" riêng). topicGrades: các khối góp câu. */
  const GROUPS = window.ONTAP_TOPIC_GROUPS || {}, groupOf = (g, code, t) => Quiz.topicGroup(GROUPS, +g + "-" + code + ".js", t);
  const topicName = (g, code, t) => { const x = groupOf(g, code, t); return x ? x.t : topicKey(t); };
  const topicGrades = (g, code, t) => { const x = groupOf(g, code, t); return [...new Set([+g].concat(x ? x.from.map((y) => parseInt(y[0], 10)) : []))].sort((a, b) => a - b); };
  const gradesAnd = (gs) => gs.join(", ").replace(/, (\d+)$/, " và $1"); // "10, 11 và 12"
  const rawRef = (g, code, t) => ("chu-de:" + +g + ":" + code + ":" + topicKey(t)).slice(0, 80);
  const topicRef = (g, code, t) => rawRef(g, code, topicName(g, code, t));
  const topicHref = (g, code, t) => `#/chu-de/${+g}/${code}/${encodeURIComponent(topicName(g, code, t))}`;
  const OLD_REFS = new Map(Object.entries(GROUPS).flatMap(([file, l]) => { const ref = (t) => rawRef(parseInt(file, 10), fileCode(file), t);
    return l.map((x) => [ref(x.t), (x.from || []).filter((y) => y[0] === file).map((y) => ref(y[1]))]).filter((x) => x[1].length); }));
  // kết quả r có phải của đề "Ôn chủ đề" ref không, kể cả lượt làm khi chủ đề chưa vào nhóm
  const isRef = (r, ref, olds = OLD_REFS.get(ref)) => r.refId === ref || (!!olds && olds.includes(r.refId));
  // khối và mã môn của đề có sẵn mà một kết quả đến từ (đề cố định, đề ngẫu nhiên, đề "Ôn chủ đề"); đề tự soạn: null. Đề "Ôn chủ đề"
  // chỉ khi khối đó còn đề có sẵn của mã môn đó (mã môn đã bỏ, như tincn của lớp 4, 5 từ Phiên 9ad, L58: null, chủ đề không có link
  // tới trang "Không tìm thấy")
  const TOPIC_SRC = new Map(); // nhớ theo mã đề: đề có sẵn không đổi khi app đang chạy, đề tự soạn luôn là null
  const topicSrc = (r) => {
    const k = r.source + "|" + r.refId;
    if (TOPIC_SRC.has(k)) return TOPIC_SRC.get(k);
    const m = /^chu-de:(\d+):([a-z]+):/.exec(r.refId || ""), b = !m && r.source === "bank" ? Store.bank(r.refId) : null;
    const src = m ? (Store.banks(+m[1]).some((x) => x.seed && fileCode(x.file) === m[2]) ? { g: +m[1], code: m[2] } : null) : b && b.seed ? { g: +b.grade, code: fileCode(b.file) } : null;
    TOPIC_SRC.set(k, src);
    return src;
  };
  /* Chủ đề hay sai (X48; Phiên UX30, X98): [{ topic, subject, n, href, ref, count, grades, redone }], gom theo (môn, chủ đề) từ wrongTopics của list
     (kết quả app chấm, đã lọc theo thời gian: 30 ngày ở tab Kết quả, 7 ngày ở báo cáo tuần, gợi ý và tin nhắn). Chỉ ngân hàng câu hỏi ghi
     chủ đề của câu sai; bài ôn dạng trang chỉ gửi điểm tổng. Chủ đề đã vào một nhóm tính cho nhóm (topicName, Phiên K8).
     - Hay sai: từ WEAK_MIN (2) câu sai; sai một câu thì chưa nói lên gì. Lượt đạt là lượt "Ôn chủ đề" làm hết của chủ đề đó (không phải
       "part"), đúng từ 80%, làm sau lần sai đầu tiên, lấy lượt gần nhất: chỉ đếm các câu sai sau lượt đó (n), các câu sai trước đó không
       tính nữa. Câu sai trong chính lượt đạt không tính (8/10 là đạt).
     - redone (nhãn "Đã ôn lại ✓" ở tab Kết quả, xếp cuối): không còn hay sai, trước lượt đạt đã sai từ WEAK_MIN câu (n) và lượt đạt trong 7
       ngày qua. Báo cáo tuần, gợi ý, tin nhắn chỉ lấy chủ đề hay sai (weakNow). Còn lại không có trong danh sách.
     Thứ tự: nhiều câu sai nhất trước. Chủ đề ôn được khi một kết quả của đề có sẵn cùng khối con ghi sai chủ đề đó (href: địa chỉ đề "Ôn chủ
     đề", ref: mã đề đó, count: số câu của đề đó, topicN; grades: các khối góp câu); chỉ có ở đề tự soạn thì href, ref rỗng, không có lượt đạt. */
  const WEAK_MIN = 2;
  function weakTopicsOf(s, list) {
    const m = {}, at = (r) => new Date(r.at).getTime();
    list.forEach((r) => { const src = (r.wrongTopics || []).length ? topicSrc(r) : null; (r.wrongTopics || []).forEach((t0) => {
      const t = src ? topicName(src.g, src.code, t0) : topicKey(t0), k = (r.subject || "") + "\n" + t, o = (m[k] = m[k] || { bad: [], x: { topic: t, subject: r.subject || "", n: 0, href: "", ref: "", count: 0, grades: [], redone: false } }), x = o.x;
      o.bad.push(at(r));
      const count = !x.href && src && src.g === +s.grade ? topicN(src.g, src.code, t) : 0;
      if (count) Object.assign(x, { href: topicHref(src.g, src.code, t), ref: topicRef(src.g, src.code, t), count, grades: topicGrades(src.g, src.code, t) });
    }); });
    return Object.values(m).map(({ bad, x }) => {
      const first = Math.min(...bad), pass = x.ref ? list.filter((r) => isRef(r, x.ref) && !isPart(r) && pctR(r) >= 80 && at(r) > first).sort((a, b) => at(b) - at(a))[0] : null;
      const after = bad.filter((d) => !pass || d > at(pass)).length, before = pass ? bad.filter((d) => d < at(pass)).length : 0;
      if (after >= WEAK_MIN) return Object.assign(x, { n: after });
      return before >= WEAK_MIN && within([pass], 7).length ? Object.assign(x, { n: before, redone: true }) : null;
    }).filter(Boolean).sort((a, b) => a.redone - b.redone || b.n - a.n || a.topic.localeCompare(b.topic, "vi"));
  }
  // chủ đề hay sai của một tuần (báo cáo tuần, gợi ý, tin nhắn): cùng danh sách với tab Kết quả, không có chủ đề đã ôn lại
  const weakNow = (s, list) => weakTopicsOf(s, graded(list)).filter((x) => !x.redone);

  /* ---------------- thanh người dùng ---------------- */
  /* Thanh trên chỉ có logo (khẩu hiệu sau logo chỉ ở màn chưa chọn người học, CSS .tagline) và nút tài khoản (hình đại diện). Lịch thi có một lối vào cố định ở mỗi vai trò: tab Lịch thi ở thanh
     dưới (học sinh, UX1), tab Lịch thi của khu phụ huynh (bản đám mây, UX2) và của quản trị; phụ huynh bản lưu trên máy (không có tab)
     có link ở trang chủ. Báo cáo của con có link "Xem cả năm" ngay ở mục Kì thi sắp tới (calHref: bản đám mây là tab Lịch thi). */
  const calHref = (u) => (Store.cloud && u.role === "admin" ? "#/admin/events" : "#/calendar");
  function drawWho(u) {
    if (!u) { who.innerHTML = ""; return; }
    who.innerHTML = `<button class="linkbtn row" id="whoBtn" aria-label="Tài khoản của ${esc(u.name)}" style="gap:6px">${avatar(u)}<span class="nm">${esc(u.name)}</span></button>`;
    $("#whoBtn").onclick = () => go("#/account");
  }
  /* ---------------- thanh tab dưới màn hình (học sinh, Phiên UX1) ----------------
     Hôm nay (#/home) · Bài ôn (#/practice) · Lịch thi (#/calendar) · Kết quả (#/results). Chỉ hiện ở bốn màn hình đó của học sinh;
     màn mở đề, làm bài, bài ôn trong khung, tài khoản không có (ít lối ra khi đang làm bài). body.tabbed chừa chỗ ở dưới cho thanh. */
  const ICO = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const TABS = [
    ["home", "Hôm nay", ICO('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')],
    ["practice", "Bài ôn", ICO('<path d="M4 5a2 2 0 0 1 2-2h6v16H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2z"/>')],
    ["calendar", "Lịch thi", ICO('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')],
    ["results", "Kết quả", ICO('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>')]
  ];
  function drawTabs(u, name) {
    const show = !!u && u.role === "student" && TABS.some(([k]) => k === name);
    document.body.classList.toggle("tabbed", show);
    let bar = $("#tabbar");
    if (!show) { if (bar) bar.remove(); return; }
    if (!bar) { bar = document.createElement("nav"); bar.id = "tabbar"; bar.className = "tabbar"; bar.setAttribute("aria-label", "Mục chính"); document.body.append(bar); }
    bar.innerHTML = `<div class="tabbar-in">${TABS.map(([k, t, ic]) => `<a href="#/${k}"${k === name ? ' aria-current="page"' : ""}>${ic}<span>${t}</span></a>`).join("")}</div>`;
  }

  /* ================= THIẾT LẬP LẦN ĐẦU ================= */
  function renderSetup() {
    drawWho(null);
    let emo = "🧭";
    view.innerHTML = `<div class="stack">
      <section class="hero"><span class="label">Chào mừng</span><h1>Thiết lập app ôn thi</h1>
        <p>Tạo tài khoản quản trị trước. Sau đó bạn thêm tài khoản học sinh, phụ huynh và chỉnh lịch thi của trường.</p></section>
      ${standalone() ? `<section class="panel remind" id="restoreTip"><b>Đã dùng OnUp trong Safari?</b>
        <span class="small">Dữ liệu ở đó không tự sang đây. Mở OnUp trong Safari → Quản trị → Dữ liệu → Tải file sao lưu, rồi quay lại đây chọn Khôi phục từ file sao lưu.</span>
        <div class="row"><label class="btn main" for="sImport">Khôi phục từ file sao lưu</label></div></section>` : ""}
      <form class="panel" id="setupForm" autocomplete="off">
        <div class="form">
          <label class="field"><span>Tên trường hoặc gia đình <span class="opt-note">· không bắt buộc</span></span><input id="sSchool" placeholder="Ví dụ: Lớp 4A Trường Tiểu học Kim Đồng"></label>
          <label class="field"><span>Tên người quản trị</span><input id="sName" placeholder="Ví dụ: Cô Lan, Bố Minh" required></label>
          <label class="field"><span>Mã PIN (4–6 chữ số)</span><input id="sPin" type="password" inputmode="numeric" maxlength="6" required></label>
          <label class="field"><span>Nhập lại mã PIN</span><input id="sPin2" type="password" inputmode="numeric" maxlength="6" required></label>
          <div class="field full"><span>Hình đại diện</span>${emojiPicker(emo)}</div>
        </div>
        <div id="sErr"></div>
        <div class="row"><button class="btn main" type="submit">Tạo và bắt đầu</button><label class="btn ghost" for="sImport">Khôi phục từ file sao lưu</label><input type="file" id="sImport" accept=".json,application/json" hidden></div>
        <p class="muted small">Dữ liệu được lưu trên trình duyệt của máy này. Nhớ sao lưu ra file trong mục Quản trị → Dữ liệu.</p>
      </form></div>`;
    wireEmoji(view, (e) => (emo = e)); wireReveal(view);
    $("#setupForm").onsubmit = async (ev) => {
      ev.preventDefault();
      const err = $("#sErr"), pin = $("#sPin").value.trim();
      if (pin !== $("#sPin2").value.trim()) { err.innerHTML = `<div class="fb bad">Hai mã PIN chưa khớp.</div>`; return; }
      try {
        Store.setup({ schoolName: $("#sSchool").value.trim() });
        const u = await Store.createUser({ role: "admin", name: $("#sName").value, pin, avatar: emo });
        Store.setSession(u.id); toast("Đã tạo tài khoản quản trị"); go("#/admin/users");
      } catch (e) { Store.wipe(); err.innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
    };
    $("#sImport").onchange = (e) => importFile(e.target.files[0], () => go("#/"));
  }
  function importFile(f, done) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { Store.importJSON(r.result); Store.setSession(null); toast("Đã khôi phục dữ liệu"); done && done(); } catch (e) { toast(e.message); } };
    r.readAsText(f, "utf-8");
  }

  /* ================= ĐĂNG NHẬP ================= */
  /* Bước nhập riêng (Phiên UX4, X1): hồ sơ có PIN, hoặc ô Phụ huynh của bản đám mây, chạm vào thì chuyển sang #/vao/<mã>:
     link "← Chọn hồ sơ khác", hình to, tên, lớp, hàng chấm và bàn phím ngay dưới (vừa một màn hình 360×740, không cuộn);
     nút Back của điện thoại quay về danh sách. Hồ sơ không có PIN thì chạm là vào như cũ.
     Số đã gõ chỉ hiện ở hàng chấm (X2): ô #pinIn vẫn có cho bàn phím máy tính và trình đọc màn hình nhưng ẩn khỏi mắt (lớp .sr,
     không display:none vì kiểm thử gõ bằng page.fill); nút xem là nút chữ "Hiện số" (#pinShow) đặt sẵn dưới hàng chấm,
     wireReveal nhận qua data-reveal="pinShow" của ô. Lỗi và đếm ngược (#pinErr) nằm ngay dưới hàng chấm (X3); đang phải đợi
     (PinLock) thì bàn phím, Vào, Hiện số disabled (box.lock), số gõ từ bàn phím máy tính bị bỏ, hết giờ tự bật lại. */
  const pinBoxHTML = () => `<section class="panel" id="pinBox" hidden>
        <p class="small muted" id="pinSub" style="text-align:center;margin:0">Nhập mã PIN của bạn</p>
        <div class="pin" id="pinDots" aria-hidden="true"></div>
        <label class="field sr"><span id="pinLabel">Mã PIN</span><input id="pinIn" type="password" inputmode="numeric" maxlength="6" autocomplete="off" data-reveal="pinShow"></label>
        <div id="pinErr" aria-live="assertive"></div>
        <button type="button" class="linkbtn pin-show" id="pinShow"></button>
        <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-k="${n}">${n}</button>`).join("")}<button type="button" data-k="del" aria-label="Xóa">⌫</button><button type="button" data-k="0">0</button><button type="button" class="ok" data-k="ok" aria-label="Vào">Vào</button></div>
        <div class="row" style="justify-content:center" id="pinAlt" hidden></div>
      </section>`;
  /* Bàn phím PIN dùng chung cho đăng nhập trên máy và trên đám mây. submit(pin) được gọi khi bấm Vào, Enter,
     hoặc gõ đủ độ dài PIN của người đã chọn (u.pinLen; chưa biết thì 6).
     probe(pin), không bắt buộc: chưa biết độ dài thì gọi khi gõ đủ 4 số, để thử lặng lẽ PIN 4 số.
     Nút xem (wireReveal) đang hiện thì hàng chấm hiện chữ số đã gõ; gửi PIN hoặc xóa hết thì ẩn lại.
     show(u, opts), opts không bắt buộc (mã mở nhanh của Phụ huynh, UX3): label là tên ô thay cho "Mã PIN", sub là dòng phụ trên hàng chấm
     (mặc định "Nhập mã PIN của bạn"), alt = {lead?, text, go} là link thay thế dưới bàn phím ("Quên mã?" + "Nhập mật khẩu", A5b); không truyền thì như bàn phím PIN của hồ sơ con. */
  function wirePinBox(submit, probe) {
    const inp = $("#pinIn"), dots = $("#pinDots");
    let pin = "", len = 0, locked = false; // locked: đang phải đợi (PinLock), bàn phím mờ, số gõ vào bị bỏ
    const draw = () => {
      const show = inp.type === "text";
      dots.classList.toggle("shown", show);
      dots.innerHTML = Array.from({ length: Math.max(len || 4, pin.length) }, (_, i) => `<span class="${i < pin.length ? "on" : ""}">${show && i < pin.length ? esc(pin[i]) : ""}</span>`).join("");
    };
    const set = (v) => { pin = v; inp.value = v; if (!v) conceal(inp); draw(); };
    const send = (v) => { conceal(inp); submit(v); };
    const typed = (v) => { set(v); if (pin.length === (len || 6)) send(pin); else if (!len && pin.length === 4 && probe) probe(pin); };
    $$(".pad button").forEach((b) => (b.onclick = () => {
      const k = b.dataset.k;
      if (locked) return;
      if (k === "ok") send(pin);
      else if (k === "del") set(pin.slice(0, -1));
      else if (pin.length < (len || 6)) typed(pin + k);
    }));
    inp.oninput = () => { if (locked) { set(""); return; } const v = inp.value.replace(/\D/g, "").slice(0, len || 6); if (v.length > pin.length) typed(v); else set(v); };
    inp.onkeydown = (e) => { if (e.key === "Enter" && !locked) send(pin); };
    inp.addEventListener("reveal", draw);
    return {
      clear: () => set(""),
      lock(on) { locked = !!on; if (locked) set(""); [...$$(".pad button"), $("#pinShow")].forEach((b) => { if (b) b.disabled = locked; }); },
      show(u, opts) {
        const { sub, alt, label } = opts || {};
        len = u.pinLen >= 4 && u.pinLen <= 6 ? u.pinLen : 0;
        set(""); $("#pinErr").innerHTML = "";
        $("#pinSub").textContent = sub || "Nhập mã PIN của bạn";
        $("#pinAlt").hidden = !alt; $("#pinAlt").innerHTML = alt ? `${alt.lead ? `<span class="small muted">${esc(alt.lead)}</span>` : ""}<button type="button" class="linkbtn" id="pinToPw">${esc(alt.text)}</button>` : "";
        if (alt) $("#pinToPw").onclick = alt.go;
        $("#pinLabel").textContent = label || "Mã PIN";
        if (label) inp.dataset.what = label.toLowerCase(); else delete inp.dataset.what;
        inp.dispatchEvent(new Event("relabel"));
        $("#pinBox").hidden = false; setTimeout(() => inp.focus({ preventScroll: true }), 30);
      }
    };
  }
  const pinError = (msg) => { $("#pinErr").innerHTML = `<div class="fb bad">${esc(msg)}</div>`; };

  /* Khóa tạm sau nhiều lần sai PIN, tính riêng từng người, lưu trong localStorage nên tải lại trang không xóa được.
     Mỗi 5 lần sai liên tiếp phải đợi: 30 giây, 1 phút, 5 phút, rồi 15 phút. Đăng nhập đúng thì xóa bộ đếm.
     Chỉ làm việc đoán mò PIN mất thời gian; không phải bảo mật thật (ai mở công cụ trình duyệt cũng xóa được). */
  const PinLock = (() => {
    const KEY = "ontap_pinlock_v1", EVERY = 5, WAITS = [30, 60, 300, 900];
    let mem = {};
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return mem; } };
    const write = (o) => { mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* chỉ giữ trong bộ nhớ */ } };
    const wait = (id) => { const x = read()[id]; return x && x.until > Date.now() ? Math.ceil((x.until - Date.now()) / 1000) : 0; };
    return {
      wait, // số giây còn phải đợi, 0 = nhập được
      left(id) { const x = read()[id]; return EVERY - ((x && x.fails) || 0) % EVERY; }, // còn mấy lần sai nữa thì bị khóa
      /* Lượt thử lặng lẽ khi chưa biết độ dài PIN (xem wirePinBox): không tính là lần sai, nhưng mỗi người chỉ có EVERY lượt
         cho tới khi đăng nhập đúng, để không thành cách đoán PIN 4 số không giới hạn. */
      probe(id) {
        const o = read(), x = (o[id] = o[id] || { fails: 0, until: 0 });
        if (wait(id) || (x.probes || 0) >= EVERY) return false;
        x.probes = (x.probes || 0) + 1; write(o); return true;
      },
      fail(id) {
        const o = read(), x = (o[id] = o[id] || { fails: 0, until: 0 });
        x.fails++;
        if (x.fails % EVERY === 0) x.until = Date.now() + WAITS[Math.min(x.fails / EVERY, WAITS.length) - 1] * 1000;
        write(o); return wait(id);
      },
      clear(id) { const o = read(); if (o[id]) { delete o[id]; write(o); } }
    };
  })();
  const waitTxt = (s) => (s < 60 ? s + " giây" : Math.floor(s / 60) + " phút" + (s % 60 ? " " + (s % 60) + " giây" : ""));

  /* Chọn hồ sơ rồi nhập PIN. Bản lưu trên máy: mọi tài khoản của máy, theo vai trò (ai cũng có PIN).
     Bản đám mây ("Ai đang học?", đã đăng nhập tài khoản gia đình): các hồ sơ con và ô Phụ huynh. Hồ sơ con không có PIN
     thì bấm là vào; Phụ huynh phải nhập lại mật khẩu (vừa nhập trong 5 phút thì không hỏi lại). Máy đã đặt mã mở nhanh
     (Store.quickCodeLen(), UX3) thì ô Phụ huynh mở bàn phím mã đó, có link "Nhập mật khẩu" (quên mã); sai mã cũng tính vào PinLock.
     Hồ sơ phải nhập thì chạm vào là sang #/vao/<mã> (renderEnter, UX4); hồ sơ chọn gần nhất chỉ được đánh dấu trên danh sách. */
  const loginCtx = () => { const cloud = !!Store.cloud, parent = cloud ? Store.users("admin")[0] : null; return { cloud, parent, quick: cloud ? Store.quickCodeLen() : 0, isParent: (id) => cloud && !!parent && id === parent.id }; };
  const needsEntry = (u, c) => !!u && (!c.cloud || c.isParent(u.id) || !!u.hasPin);
  const enterHash = (id) => "#/vao/" + encodeURIComponent(id);
  let loginTick = null; // đếm ngược khi phải đợi (showWait); vẽ lại màn hình đăng nhập thì dừng
  let enterFromList = false; // bước nhập mở từ danh sách trong lần tải trang này: "← Chọn hồ sơ khác" lùi lịch sử để không chồng thêm mục
  function loginEnter(id) { PinLock.clear(id); clearInterval(loginTick); Store.setSession(id); if (/^#\/vao\//.test(location.hash)) location.replace("#/home"); else go("#/home"); }
  function renderLogin() {
    drawWho(null); clearInterval(loginTick);
    const c = loginCtx(), { cloud, parent, quick } = c;
    // Bản đám mây, tài khoản chưa có hồ sơ con và bố mẹ vừa đăng nhập: vào thẳng khu phụ huynh để thêm hồ sơ.
    if (cloud && !Store.users("student").length && Store.parentUnlocked()) { Store.setSession(parent.id); go("#/home"); return; }
    window.scrollTo(0, 0);
    const m = /^#\/vao\/([^/?#]+)/.exec(location.hash || ""), target = m ? Store.user(decodeURIComponent(m[1])) : null;
    if (needsEntry(target, c)) { if (c.isParent(target.id) && Store.parentUnlocked()) { loginEnter(target.id); return; } renderEnter(target, c); return; } // Phụ huynh vừa nhập mật khẩu: vào thẳng như khi chạm ô
    if (m) { try { history.replaceState(null, "", "#/"); } catch (e) { /* vẫn hiện danh sách */ } } // mã lạ hoặc hồ sơ không có PIN: về danh sách
    // Bản đám mây (UX27, K1): nhóm "Con" có nhãn; ô Phụ huynh đứng riêng ở nhóm không nhãn bên dưới (cách nhóm Con 24px: .stack + .sec).
    const groups = cloud ? [["student", "Con"], ["admin", ""]] : [["student", "Học sinh"], ["parent", "Phụ huynh"], ["admin", "Quản trị"]];
    const sub = (u) => (cloud && u.role === "admin" ? (quick ? "Nhập mã mở nhanh" : "Nhập mật khẩu") : gradeTxt(u));
    const last = Store.user(Store.lastUserId()) ? Store.lastUserId() : null;
    view.innerHTML = `<div class="stack">
      <div><h1>${cloud ? "Ai đang học?" : "Xin chào!"}</h1><p class="muted">${esc(Store.settings().schoolName || (cloud ? "Chọn hồ sơ của bạn." : "Chọn tên của bạn để bắt đầu."))}</p></div>
      ${cloud && !Store.users("student").length ? `<div class="notice">Chưa có hồ sơ con. Chọn “${esc(adultName())}” để thêm hồ sơ cho con.</div>` : ""}
      ${groups.map(([role, name]) => { const us = Store.users(role); return us.length ? `<section class="sec">${name ? `<div class="label">${name}</div>` : ""}<div class="tiles">${us.map((u) => `<button class="tile" data-u="${esc(u.id)}" aria-pressed="${u.id === last}">${avatar(u, true)}<span class="nm">${esc(u.name)}</span><span class="small muted">${esc(sub(u))}</span></button>`).join("")}</div></section>` : ""; }).join("")}</div>`;
    $$(".tile").forEach((t) => (t.onclick = () => {
      const id = t.dataset.u, u = Store.user(id);
      if (!u) return;
      if (c.isParent(id) && Store.parentUnlocked()) { loginEnter(id); return; }
      if (!needsEntry(u, c)) { loginEnter(id); return; }
      enterFromList = true; location.hash = enterHash(id);
    }));
    if (!cloud && !Store.users().length) view.insertAdjacentHTML("afterbegin", `<div class="fb bad">Chưa có tài khoản nào.</div>`);
  }
  /* Bước nhập của một hồ sơ (#/vao/<mã>, UX4). Hồ sơ con, tài khoản của bản lưu trên máy: bàn phím PIN. Phụ huynh (bản đám mây):
     ô mật khẩu, nút "Vào khu phụ huynh", dòng "Quên mật khẩu?"; máy có mã mở nhanh thì bàn phím mã hiện trước, kèm link "Nhập mật khẩu". */
  function renderEnter(u, c) {
    const { cloud, quick } = c, parentIn = c.isParent(u.id), id = u.id;
    let usePw = false, busy = false; // usePw: Phụ huynh có mã mở nhanh nhưng chọn nhập mật khẩu
    // Phụ huynh bản đám mây (UX27, K2): dòng dưới tên chỉ là tên gia đình (trống thì không có dòng), không ghi tên đăng nhập
    const sub = u.role === "student" ? gradeTxt(u) : cloud ? Store.settings().schoolName || "" : Store.ROLES[u.role];
    view.innerHTML = `<div class="stack enter" id="enterBox">
      <button class="linkbtn" type="button" id="toList">← Chọn hồ sơ khác</button>
      <div class="enter-who" id="pinWho">${avatar(u, true)}<b>${esc(u.name)}</b>${sub ? `<span class="muted">${nb(esc(sub))}</span>` : ""}</div>
      ${pinBoxHTML()}
      ${parentIn ? `<form class="panel" id="pwBox" hidden autocomplete="on">
        <input type="text" name="username" autocomplete="username" value="${esc(Store.username())}" hidden>
        <label class="field"><span>Mật khẩu</span><input id="pwIn" type="password" autocomplete="current-password" maxlength="72"></label>
        <div class="captcha" id="pwCaptcha"></div>
        <div id="pwErr" aria-live="assertive"></div>
        <button class="btn main lg" type="submit" id="pwGo">Vào ${esc(areaName(true))}</button>
        ${contactLine("Quên mật khẩu?")}
        ${quick ? `<div class="row" style="justify-content:center"><button type="button" class="linkbtn" id="pwToPin">Dùng mã mở nhanh</button></div>` : ""}
      </form>` : ""}
      ${u.role === "admin" ? "" : `<p class="small muted enter-help" id="pinHelp">Quên mã PIN? ${cloud ? `Nhờ bố mẹ đặt lại trong ${esc(areaName())} → Cài đặt → Hồ sơ con.` : "Nhờ quản trị đặt lại trong Quản trị → Tài khoản."}</p>`}
    </div>`;
    const box = wirePinBox(submit, probe), here = $("#enterBox");
    wireReveal(view);
    $("#toList").onclick = () => { clearInterval(loginTick); if (enterFromList) history.back(); else location.replace("#/"); };
    const errBox = () => $(parentIn && !$("#pwBox").hidden ? "#pwErr" : "#pinErr");
    const err = (msg) => { errBox().innerHTML = `<div class="fb bad">${esc(msg)}</div>`; };
    // Đếm ngược trong #pinWait (aria-live="off" để trình đọc màn hình không đọc lại mỗi giây).
    // Đang đợi thì bàn phím, Vào, Hiện số (box.lock) và nút "Vào khu phụ huynh" mờ; hết giờ tự bật lại (X3).
    const lock = (on) => { box.lock(on); if (parentIn) $("#pwGo").disabled = on; };
    function showWait(lead) {
      clearInterval(loginTick); lock(true);
      const out = errBox();
      out.innerHTML = `<div class="fb bad">${esc(lead || "Sai nhiều lần.")} Đợi <b id="pinWait" aria-live="off">${waitTxt(PinLock.wait(id))}</b> rồi thử lại.</div>`;
      loginTick = setInterval(() => {
        const w = $("#pinWait"), s = PinLock.wait(id);
        if (!w || !here.isConnected) { clearInterval(loginTick); return; }
        if (!s) { clearInterval(loginTick); lock(false); out.innerHTML = `<div class="fb ok">Bạn nhập lại được rồi.</div>`; return; }
        w.textContent = waitTxt(s);
      }, 1000);
    }
    const showPin = () => {
      if (parentIn) $("#pwBox").hidden = true;
      if (parentIn) box.show(Object.assign({}, u, { pinLen: quick }), { label: "Mã mở nhanh", sub: "Nhập mã mở nhanh của máy này", alt: { lead: "Quên mã?", text: "Nhập mật khẩu", go: () => { usePw = true; showPw(); } } }); // A5b
      else box.show(u);
      if (PinLock.wait(id)) showWait(); else lock(false);
    };
    const showPw = () => {
      $("#pinBox").hidden = true; clearInterval(loginTick);
      $("#pwErr").innerHTML = ""; $("#pwIn").value = ""; conceal($("#pwIn")); $("#pwBox").hidden = false;
      setTimeout(() => $("#pwIn").focus({ preventScroll: true }), 30);
      if (PinLock.wait(id)) showWait(); else lock(false);
    };
    // busy: gõ đủ số rồi bấm Enter ngay (hoặc thử lặng lẽ chưa xong) thì không kiểm tra hai lần.
    async function submit(pin) {
      if (!pin || busy) return;
      if (PinLock.wait(id)) { box.clear(); showWait(); return; }
      busy = true;
      const ok = parentIn ? await Store.checkQuickCode(pin) : await Store.checkPin(id, pin); // Phụ huynh: mã mở nhanh của máy này (UX3)
      busy = false;
      if (!here.isConnected) return; // đã rời màn hình
      if (ok) { loginEnter(id); return; }
      box.clear();
      const what = parentIn ? "Mã mở nhanh" : "Mã PIN";
      if (PinLock.fail(id)) { showWait(what + " chưa đúng."); return; }
      const left = PinLock.left(id);
      pinError(left <= 2 ? `${what} chưa đúng. Sai thêm ${left} lần nữa thì phải đợi một lúc.` : `${what} chưa đúng. Thử lại nhé.`);
    }
    // Tài khoản cũ chưa biết độ dài PIN: gõ đủ 4 số thì thử lặng lẽ. Sai thì không báo, không tính là lần sai, chờ gõ tiếp.
    async function probe(pin) {
      if (busy || parentIn || !PinLock.probe(id)) return;
      busy = true;
      const ok = await Store.checkPin(id, pin);
      busy = false;
      if (ok && here.isConnected) loginEnter(id);
    }
    // Mật khẩu của bố mẹ (bản đám mây): sai cũng tính vào khóa tạm như PIN, để con không đoán mãi được.
    if (parentIn) {
      $("#pwBox").onsubmit = async (ev) => {
        ev.preventDefault();
        const pw = $("#pwIn").value;
        if (!pw || busy) return;
        if (PinLock.wait(id)) { showWait(); return; }
        busy = true; $("#pwGo").disabled = true;
        try {
          const ok = await Store.checkPassword(pw);
          if (!here.isConnected) return;
          if (ok) { loginEnter(id); return; }
          $("#pwIn").value = "";
          if (PinLock.fail(id)) { showWait("Mật khẩu chưa đúng."); return; }
          const left = PinLock.left(id);
          err(left <= 2 ? `Mật khẩu chưa đúng. Sai thêm ${left} lần nữa thì phải đợi một lúc.` : "Mật khẩu chưa đúng. Thử lại nhé.");
        } catch (e) { err(e.message); } finally { busy = false; if ($("#pwGo")) $("#pwGo").disabled = !!PinLock.wait(id); }
      };
      if ($("#pwToPin")) $("#pwToPin").onclick = () => { usePw = false; showPin(); };
      if (quick && !usePw) showPin(); else showPw();
    } else showPin();
  }

  /* ================= ĐĂNG NHẬP ĐÁM MÂY (khi js/config.js có Supabase) ================= */
  /* Đường liên hệ lấy từ js/config.js, chỉ nhận https:, tel:, sms:, mailto: (không có hoặc sai thì chỉ hiện chữ).
     kind "contact": contactText, contactUrl (quên mật khẩu, tài khoản bị khóa); "signup": signupText, signupUrl (xin tài khoản,
     thẻ “Chưa có tài khoản?”), khóa nào để trống thì dùng khóa contact tương ứng. */
  function contactLink(kind, cls) {
    const c = window.ONTAP_CONFIG || {}, s = (k) => String(c[k] || "").trim();
    const txt = (kind === "signup" && s("signupText")) || s("contactText") || "Liên hệ người cấp tài khoản.";
    const url = (kind === "signup" && s("signupUrl")) || s("contactUrl");
    return /^(https:|tel:|sms:|mailto:)/i.test(url)
      ? `<a class="linkbtn${cls ? " " + cls : ""}" href="${esc(url)}"${/^https:/i.test(url) ? ` target="_blank" rel="noopener"` : ""}>${esc(txt)}</a>`
      : `<span class="muted${cls ? " " + cls : ""}">${esc(txt)}</span>`;
  }
  /* Dòng liên hệ khi quên mật khẩu hoặc tài khoản bị khóa. */
  function contactLine(lead) {
    return `<div class="row contact" id="contact" style="gap:4px 8px"><span class="small muted">${esc(lead)}</span>${contactLink("contact", "small")}</div>`;
  }
  function renderCloudLogin() {
    drawWho(null);
    // Máy còn dữ liệu của bản lưu trên máy (có học sinh) mà chưa chuyển lên đám mây: nhắc ngay trên form (Phiên S1).
    const loc = Store.localData(), kids = loc ? loc.users.filter((x) => x.role === "student").length : 0;
    const oldData = kids && !Store.migratedAt() ? `<div class="notice" id="oldData">Máy này còn dữ liệu ôn tập cũ (${kids} học sinh, ${(loc.results || []).length} kết quả). Đăng nhập tài khoản gia đình, rồi vào ${esc(areaName())} → Cài đặt → Chuyển dữ liệu và sao lưu.</div>` : "";
    view.innerHTML = `<div class="stack">
      <div><h1>Xin chào!</h1><p class="muted">Đăng nhập bằng tài khoản OnUp cấp cho gia đình. Sau đó con chọn hồ sơ của mình để học.</p></div>
      ${oldData}
      <form class="panel" id="loginForm" autocomplete="on">
        <label class="field"><span>Tên đăng nhập</span><input id="lUser" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20" required></label>
        <label class="field"><span>Mật khẩu</span><input id="lPass" name="password" type="password" autocomplete="current-password" maxlength="72" required></label>
        <div class="checks"><label><input type="checkbox" id="lRemember" ${Store.rememberLogin() ? "checked" : ""}>Ghi nhớ trên máy này</label></div>
        <p class="small muted">Chọn ghi nhớ trên máy của gia đình để con mở app là học được. Không chọn thì đóng trang là phải đăng nhập lại.</p>
        <div class="captcha" id="loginCaptcha"></div>
        <div id="loginErr" aria-live="assertive"></div>
        <div class="row"><button class="btn main" type="submit" id="lGo">Đăng nhập</button></div>
        ${contactLine("Quên mật khẩu?")}
      </form>
      <section class="panel" id="signup"><b>Chưa có tài khoản?</b>
        <span class="small">OnUp đang dùng thử với các gia đình được mời, chưa tự đăng ký được.</span>
        ${contactLink("signup")}</section></div>`;
    wireReveal(view);
    $("#loginForm").onsubmit = async (ev) => {
      ev.preventDefault();
      const btn = $("#lGo"); if (btn.disabled) return;
      btn.disabled = true; $("#loginErr").innerHTML = "";
      try { await Store.signIn($("#lUser").value, $("#lPass").value, $("#lRemember").checked); go("#/"); }
      catch (e) { $("#lPass").value = ""; $("#loginErr").innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; btn.disabled = false; }
    };
  }
  /* Ô đổi mật khẩu (dùng chung cho bắt đổi mật khẩu tạm và trang Tài khoản). cur: hỏi mật khẩu hiện tại. */
  const pwFields = (cur) => `<input type="text" name="username" autocomplete="username" value="${esc(Store.username())}" hidden>
    ${cur ? `<label class="field"><span>Mật khẩu hiện tại</span><input id="pwOld" type="password" autocomplete="current-password" maxlength="72" required></label>` : ""}
    <label class="field"><span>Mật khẩu mới (ít nhất 8 kí tự)</span><input id="pwNew" type="password" autocomplete="new-password" maxlength="72" required></label>
    <label class="field"><span>Nhập lại mật khẩu mới</span><input id="pwNew2" type="password" autocomplete="new-password" maxlength="72" required></label>
    <div class="captcha" id="pwCaptcha"></div><div id="pwErr" aria-live="assertive"></div>`;
  function wirePwForm(form, cur, done) {
    form.onsubmit = async (ev) => {
      ev.preventDefault();
      const btn = $("[type=submit]", form), nw = $("#pwNew").value;
      const err = (m) => ($("#pwErr").innerHTML = m ? `<div class="fb bad">${esc(m)}</div>` : "");
      if (btn.disabled) return;
      if (nw !== $("#pwNew2").value) { err("Hai mật khẩu mới chưa khớp."); return; }
      btn.disabled = true; err("");
      try { await Store.changePassword(nw, cur ? $("#pwOld").value : undefined); done(); }
      catch (e) { err(e.message); btn.disabled = false; }
    };
  }
  /* Lần đầu đăng nhập (hoặc sau khi chủ app đặt lại mật khẩu): bắt đặt mật khẩu mới. */
  function renderNewPassword() {
    drawWho(null);
    view.innerHTML = `<div class="stack">
      <section class="hero"><span class="label">Mật khẩu tạm</span><h1>Đặt mật khẩu mới</h1><p>Mật khẩu bạn vừa dùng là mật khẩu tạm. Đặt mật khẩu của riêng bạn để dùng tiếp.</p></section>
      <form class="panel" id="npForm" autocomplete="on"><div class="form">${pwFields(false)}</div>
        <div class="row"><button class="btn main" type="submit">Lưu mật khẩu</button><button class="btn ghost" type="button" id="npOut">Đăng xuất</button></div></form></div>`;
    wireReveal(view);
    wirePwForm($("#npForm"), false, () => { toast("Đã đặt mật khẩu mới"); go("#/"); });
    $("#npOut").onclick = async () => { await Store.signOut(); go("#/"); };
  }
  /* Tài khoản bị khóa, hoặc tài khoản không có dữ liệu gia đình (ví dụ tài khoản của chủ app). */
  function renderCloudBlocked(st) {
    drawWho(null);
    const locked = st === "locked";
    view.innerHTML = `<div class="stack"><section class="panel" id="blocked"><h1>${locked ? "Tài khoản đang bị khóa" : "Tài khoản này không dùng để học"}</h1>
      <p>${locked ? "Tài khoản này tạm thời không dùng được. Dữ liệu của gia đình vẫn được giữ nguyên." : "Tài khoản này chưa có dữ liệu gia đình (có thể là tài khoản quản lý của chủ app). Đăng nhập bằng tài khoản gia đình để học."}</p>
      ${contactLine(locked ? "Cần mở khóa?" : "Cần tài khoản gia đình?")}
      <div class="row"><button class="btn main" id="bOut">Đăng xuất</button></div></section></div>`;
    $("#bOut").onclick = async () => { await Store.signOut(); go("#/"); };
  }

  /* ================= TRANG CHỦ ================= */
  function renderHome(u) {
    if (u.role === "student") return renderToday(u);
    if (u.role === "parent") return renderParent(u);
    return renderAdmin(u, "overview");
  }

  /* Số "bài ôn" của một kì khi không biết khối (danh sách kì thi ở quản trị, thẻ của kì chung nhiều khối ở tab "Mọi khối" của Lịch thi;
     biết khối thì thẻ kì thi đếm chủ đề và đề như tab Bài ôn: evCountTxt, Phiên UX23c): bài ôn dạng trang và đề cố định, không đếm đề ngẫu
     nhiên (Đề trộn: chỉ là cách làm lại các đề cố định; L25). Không đếm bài ôn IOE của kì thường (ioe của practiceFor, examItems; phần tự
     chọn, Phiên 9aa, L54): cuối kì I lớp 4 "13 bài ôn", lớp 6 "16 bài ôn". */
  const practiceCount = ({ mods, bks }) => mods.length + bks.filter((b) => !b.pool).length;
  /* Nhóm (kì thi) chỉ có đề thi thử (mockOnly): mọi đề cố định là đề thi thử (mockBank, Phiên K5), không có bài ôn dạng trang (bài ôn IOE tự
     chọn không tính). Nhóm đó ghi "16 đề thi thử", tiến độ "Đã làm 2/16 đề" (Phiên UX22, X65); nhóm khác "16 bài ôn". scoredOnly: mọi đề cố
     định là đề tính điểm, tính cả đề theo đề của Sở (kì bố mẹ tự thêm chỉ gắn các đề đó; Phiên K6): không có chữ "đề thi thử", bài chính gần
     thi và đơn vị "đề" như kì chỉ có đề thi thử. */
  const onlyOf = ({ mods, bks }, f) => { const l = bks.filter((b) => !b.pool); return !mods.length && l.length > 0 && l.every(f); };
  const mockOnly = (it) => onlyOf(it, mockBank), scoredOnly = (it) => onlyOf(it, scoredBank);
  // nhóm, kì thường chỉ có bài ôn IOE (bố mẹ chỉ gắn bài ôn IOE): "1 bộ ôn tự chọn" thay cho "0 bài ôn" (một bài ôn dạng trang trên màn hình
  // là "bộ ôn", Phiên UX29, X89; bảng từ ở docs/CAI-TIEN-UX-4X.md mục 2; "13 bài ôn" là số đếm chung)
  const countTxt = (it) => { const n = practiceCount(it), o = (it.ioe || []).length;
    return !n && o && !it.mods.length && !it.bks.length ? o + " bộ ôn tự chọn" : n + (mockOnly(it) ? " đề thi thử" : " bài ôn"); };
  /* Số đề của một nhóm, một kì (dòng ngày của nhóm ở bên "Làm đề như thi" của tab Bài ôn, thẻ kì thi; Phiên UX23a, UX23c): đề cố định, "13
     đề"; mọi đề cố định là đề thi thử: "16 đề thi thử"; chỉ có đề ngẫu nhiên thì đếm đề ngẫu nhiên. */
  const deTxt = (bks) => { const n = bks.filter((b) => !b.pool).length || bks.length; return n + (mockOnly({ mods: [], bks }) ? " đề thi thử" : " đề"); };
  /* Nhãn số bài trên thẻ kì thi (eventRow; Phiên UX23c, X69). Biết khối: đếm như nhóm của kì ở tab Bài ôn, nối bằng " · ": bài ôn dạng
     trang thường ("1 bộ ôn"), chủ đề (topicRefs của topicsOf, như dòng ngày bên "Ôn theo chủ đề": "55 chủ đề"), đề (deTxt, như bên "Làm đề
     như thi"): cuối kì I lớp 4 "55 chủ đề · 15 đề", giữa kì I lớp 4 "1 bộ ôn · … chủ đề · … đề", thi vào 10 "5 chủ đề · 16 đề thi thử", kì
     không có chủ đề "13 đề", kì IOE "1 bộ ôn"; phần nào là 0 thì bỏ; bài ôn IOE của kì thường (phần tự chọn) không đếm, kì thường chỉ có bài
     ôn IOE không có nhãn (như trước). Tab "Mọi khối", "Cả hai khối" của Lịch thi không chọn khối: kì chỉ của một khối đếm theo khối đó (cùng
     chữ với tab của khối); kì chung nhiều khối (IOE) thì không biết khối: countTxt ("2 bài ôn") như trước. s: học sinh (thẻ kì thi của con;
     Phiên UX20): chỉ đếm môn con học, như tiến độ trên cùng thẻ. */
  function evCountTxt(e, g, s) {
    if (g == null && (e.grades || []).length === 1) g = e.grades[0];
    if (g == null) { const p = practiceFor(e, null), it = { mods: p.mods, bks: p.bks }; return practiceCount(it) ? countTxt(it) : ""; }
    const it = examItems(e, g, null, s), nT = topicRefs(topicsOf(e, g, it)).length;
    return [it.mods.length ? it.mods.length + " bộ ôn" : "", nT ? nT + " chủ đề" : "", it.bks.length ? deTxt(it.bks) : ""].filter(Boolean).join(" · ");
  }
  function eventRow(e, opts) {
    const st = status(e), g = opts && opts.grade, cnt = evCountTxt(e, g, opts && (opts.student || opts.countFor)); // con khối 10–12 đã chọn môn: chỉ môn của con (UX20; countFor: kì chưa có lịch, không có tiến độ)
    // tiến độ của con (examProg, Phiên UX23b): "Đã ôn 3/55 chủ đề · làm 1/15 đề"; opts.results: mọi kết quả của con (cả tự chấm)
    const extra = opts && opts.student && e.kind !== "moc" ? examProg(e, opts.student, opts.results || []) : null;
    const subs = evSubjs(e, opts && (opts.student || opts.countFor));
    const dd = !e.start ? `<span class="d">?<small>chưa có</small></span>` : `<span class="d">${dm(e.start)}<small>${e.end && e.end !== e.start ? "đến " + dm(e.end) : WD[pd(e.start).getDay()]}</small></span>`;
    return `<button class="ev ${esc(e.kind)} ${st}" data-ev="${esc(e.id)}">
      ${dd}
      <span class="t"><b>${nb(esc(e.title) + (g == null && e.grades ? ` · Lớp ${gradesTxt(e)}` : ""))}</b>
        <span class="tags">${e.kind !== "moc" ? `<span class="tag ${e.kind === "ioe" ? "ioe" : ""}">${esc(KIND[e.kind] || e.kind)}</span>` : `<span class="tag moc">Mốc năm học</span>`}
          ${e.tentative && e.start && st !== "past" ? `<span class="tag warn">Dự kiến</span>` : ""}
          ${st === "now" ? `<span class="tag warn">Đang diễn ra</span>` : st === "future" && e.kind !== "moc" ? `<span class="tag">Còn ${daysTo(e)} ngày</span>` : ""}
          ${cnt ? `<span class="tag">${nb(cnt)}</span>` : ""}</span>
        ${extra && extra.txt ? `<span class="small ready${extra.done ? " good" : ""}">${extra.txt}</span>` : ""}
        ${subs.length ? `<span class="small muted">${esc(subs.join(", "))}</span>` : ""}</span>
    </button>`;
  }
  function wireEvents(root, grade, student) {
    $$("[data-ev]", root).forEach((b) => (b.onclick = () => openEvent(b.dataset.ev, grade, student)));
  }

  /* Chữ trên nút đề trong một hàng (cùng môn), lấy từ tên hiển thị (bankName, Phiên UX22) của tên đề dạng "<môn> <khối> · <kì> · Đề N"
     (data/banks/index.js; đề ngẫu nhiên: "… · Đề ngẫu nhiên"; đề theo đề của Sở, Phiên K6: "… · Theo đề Hà Nội 2026"):
     - mọi đề cùng một kì: phần cuối của tên: "Đề N", đề ngẫu nhiên "Đề trộn" (Phiên UX23a; UX22: "Bài ôn N", "Ôn tổng hợp"), "Theo đề Hà
       Nội 2026" (hàng riêng của bankRows bỏ chữ "Theo đề", vì tên hàng đã ghi "theo đề của Sở");
     - nhiều kì khác nhau, hoặc full (nhóm "Đề khác": đề chưa gắn kì, đề của kì bố mẹ tự thêm đã qua; L24, UX32): tên bỏ phần môn và khối,
       ví dụ "Cuối kì I · Đề 1", "Giữa kì I · Đề trộn", để trẻ biết đề của kì nào;
     - tên tự đặt không bắt đầu bằng môn và khối (ngân hàng quản trị viên nhập): nguyên tên đề.
     Hai nút trùng chữ thì ghi dài như nhóm nhiều kì, vẫn trùng thì ghi nguyên tên đề. */
  const LAST_PART = /^(?:Đề(?:\s*\d+|\s+ngẫu nhiên|\s+trộn)?|Theo đề .+ \d{4})$/i;
  function bankLabels(list, full) {
    const norm = (x) => String(x).normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
    const info = list.map((b) => {
      const title = bankName(b).normalize("NFC"), parts = title.split(/\s*·\s*/), head = norm(parts[0]);
      const rest = parts.length > 1 && [b.subject + " " + b.grade, b.subject + " lớp " + b.grade].some((h) => norm(h) === head) ? parts.slice(1) : null;
      const last = rest && LAST_PART.test(rest[rest.length - 1]) ? rest[rest.length - 1] : "";
      return { rest, term: rest && (last ? rest.slice(0, -1) : rest).join(" · "), short: last || "Đề", title };
    });
    const uniq = (a) => new Set(a).size === a.length;
    const short = info.map((x) => x.short), long = info.map((x) => (x.rest ? x.rest.join(" · ") : x.title));
    if (!full && info.every((x) => x.rest && x.term === info[0].term) && uniq(short)) return short;
    return uniq(long) ? long : info.map((x) => x.title);
  }
  /* Trang rỗng (Phiên UX9, X40): một thẻ căn giữa, hình hải cẩu 96px (icons/avatars/<art>.svg), tên, một dòng, không quá một nút. Dùng ở
     tab Kết quả chưa có bài, Hôm nay và Bài ôn khi khối chưa có đề, Lịch thi của con khi không còn kì thi. title, line là HTML đã esc. */
  const emptyBox = (id, art, title, line, btn) => `<section class="panel empty"${id ? ` id="${id}"` : ""}><img src="icons/avatars/${art}.svg" alt="" width="96" height="96"><h3>${title}</h3><p class="small muted">${line}</p>${btn || ""}</section>`;
  /* Khối chưa có đề: lời theo vai (X40). Con và phụ huynh bản lưu trên máy nhờ thầy cô (mục Quản trị); con bản đám mây nhờ bố mẹ (Khu phụ
     huynh); Phụ huynh bản đám mây tự nhập ở Cài đặt → Đề tự soạn, quản trị bản lưu trên máy ở tab Ngân hàng đề (kèm nút tới đó). */
  function noBanks() {
    const u = Store.sessionUser() || {};
    if (u.role === "admin") return Store.cloud ? { t: "Bạn có thể nhập đề ở Cài đặt → Đề tự soạn.", btn: `<a class="btn main" id="toMyBanks" href="#/admin/banks">Mở Đề tự soạn</a>` }
      : { t: "Bạn có thể nhập đề ở tab Ngân hàng đề.", btn: `<a class="btn main" id="toMyBanks" href="#/admin/banks">Mở Ngân hàng đề</a>` };
    return { t: Store.cloud && u.role === "student" ? `Bố mẹ có thể nhập đề trong ${areaName()}.` : "Nhờ thầy cô nhập đề trong mục Quản trị." };
  }
  const noBanksBox = (id, grade) => { const x = noBanks(); return emptyBox(id, "hai-cau-xam", `Chưa có bài ôn cho lớp ${+grade}`, esc(x.t), x.btn); };
  // Câu s đứng sau đoạn chữ t: t chưa kết thúc bằng dấu chấm (hay ? ! …) thì thêm dấu chấm trước s; t trống thì chỉ có s (Phiên UX9b, X49).
  const addSentence = (t, s) => { t = String(t == null ? "" : t).trim(); return t ? t + (/[.?!…]$/.test(t) ? " " : ". ") + s : s; };
  /* Nhãn "Tự chọn" (Phiên 9aa, L54: IOE là phần tự chọn, chủ app chốt 27/11/2026): đầu dòng mô tả của dòng bài ôn IOE ở kì thường
     (practiceList) và đầu dòng ngày của nhóm kì IOE (practiceGroups); span.tag.ioe trong dòng chữ nhỏ, cùng màu với nhãn "IOE" ở Lịch thi. */
  const OPT_TAG = `<span class="tag ioe">Tự chọn</span> `;
  /* Danh sách bài ôn của một kì (chi tiết kì thi của bố mẹ, quản trị; openEvent) theo thứ tự của examItems (Phiên UX15, X50, X51): mỗi bài
     ôn dạng trang thường một dòng (modRow); rồi đề gom theo môn, mỗi môn một dòng có các nút "Đề 1 · Đề 2 · … · Đề trộn" (bankRows); rồi
     mỗi bài ôn IOE một dòng, cuối danh sách, dòng mô tả bắt đầu bằng nhãn "Tự chọn" (OPT_TAG, Phiên 9aa, L54). res: mọi kết quả của một học
     sinh (dấu ✓; Phiên UX9, X38). pick: mã bài chính của Hôm nay (nút vàng, Phiên UX22, X64), chỉ khi học sinh xem. Tab Bài ôn của học
     sinh và "Bài ôn của <tên>" chia hai bên (practiceGroups, Phiên UX23a): chủ đề (topicGroups) và đề (examGroups). */
  function practiceList(items, canPlay, full, res, pick) {
    const { mods, bks, ioe } = items;
    if (!mods.length && !bks.length && !ioe.length) return `<div class="panel muted">Chưa có bài ôn cho mục này. ${esc(noBanks().t)}</div>`; // chi tiết kì thi chưa gắn bài ôn
    const dn = doneMap(res);
    return `<div class="list">${mods.map((m) => modRow(m, canPlay, dn, pick)).join("")}${bankRows(bks, canPlay, full, dn, pick)}${ioe.map((m) => modRow(m, canPlay, dn, pick, true)).join("")}</div>`;
  }
  /* Nút một bài (đề, bài ôn dạng trang): bài chính của Hôm nay (pick) là nút vàng (btn main sm, aria-label thêm ", nên làm trước"; không có
     ✓ dù đã làm); bài đã làm (doneMap) là nút viền có dấu ✓ (btn sm done, span.done-ic; aria-label thêm ", đã làm, lần gần nhất đúng 76%");
     bài chưa làm, Đề trộn là btn sm (nền acc-soft). Không đặt lớp .ck (lớp của dòng ô đánh dấu). */
  const CK = `<span class="done-ic" aria-hidden="true">✓</span>`;
  const PART_IC = `<span class="part-ic" aria-hidden="true">◐</span>`; // đề đang làm dở (Phiên UX16, X52): thay ✓, cả trên nút vàng
  const pickCls = (x, done, pick) => ["btn", pick === x.id ? "main" : done ? "done" : "", "sm"].filter(Boolean).join(" ");
  const pickTail = (dn, x, done, pick) => { const l = dn.last[itemKey(x)];
    return (done ? ", đã làm" + (l && l.t ? `, lần gần nhất đúng ${pct(...rtOf(l))}%` : "") : "") + (pick === x.id ? ", nên làm trước" : ""); };
  /* Dòng bài ôn dạng trang: tên, mô tả (đã ôn thì thêm câu "Đã ôn 3 lần.": addSentence, Phiên UX9b, X49), nút "Vào ôn" ("Xem thử" khi bố mẹ
     xem). opt: bài ôn IOE ở kì thường (nhãn "Tự chọn" đầu dòng mô tả, Phiên 9aa). */
  function modRow(m, canPlay, dn, pick, opt) {
    const n = dn.n[itemKey(m)] || 0, go = canPlay ? "Vào ôn" : "Xem thử";
    return `<div class="item"><span class="grow"><b>${esc(m.title)}</b><span class="small muted">${opt ? OPT_TAG : ""}${esc(n ? addSentence(m.desc, `Đã ôn ${n} lần.`) : m.desc)}</span></span><a class="${pickCls(m, n, pick)}" href="#/play/${esc(m.id)}"${n || pick === m.id ? ` aria-label="${go}${pickTail(dn, m, n, pick)}"` : ""}>${n && pick !== m.id ? CK : ""}${go}</a></div>`;
  }
  /* Các dòng môn của đề: mỗi môn một dòng (.item.subj), nút theo thứ tự của bks (examItems: Đề 1, Đề 2… rồi Đề trộn cuối hàng), chữ trên nút
     theo bankLabels (full: luôn ghi kèm tên kì, "Giữa kì I · Đề 1"); aria-label là tên hiển thị đầy đủ. Dòng môn (Phiên UX23a): "Mỗi đề 25
     câu, 40 phút", đã làm "Đã làm 1/3 đề · mỗi đề 25 câu, 40 phút"; số câu, số phút của các đề trong dòng (cả Đề trộn) khác nhau thì ghi
     khoảng: "Mỗi đề 25 câu, 35–40 phút", "Mỗi đề 25–30 câu, 40 phút" (rangeTxt, Phiên UX24, X76); có đề không ghi số phút thì chỉ ghi số
     câu. Đề thi thử chỉ ghi số phút của các đề: "Mỗi đề 120 phút", "Đã làm 2/10 đề · mỗi đề 90–120 phút" (UX22, UX24); có đề thi thử không
     ghi số phút thì "10 đề", "Đã làm 2/10 đề". exam (bên "Làm đề như thi"): học sinh chạm đề có số phút, không phải đề
     thi thử là vào thẳng lượt làm như thi (#/quiz/<mã>?cach=thi, UX22); đề thi thử, đề không có số phút, bố mẹ xem thử: tới màn mở đề.
     live: lượt dở của con (todayPick, Phiên UX16): nút đề có lượt dở có span.part-ic "◐" thay ✓, aria-label thêm ", đang làm dở 6 trên 25
     câu" (lượt đã nộp, đang tự chấm: ", đã nộp bài, mới chấm 5 trên 7 bài"; Phiên 9af, L60); ?cach=thi không bắt đầu lượt mới mà ra màn mở
     đề có #qResume (quizScreen).
     Đề theo đề kiểm tra chung của Sở (deptOf, Phiên K6): một dòng riêng "Toán · theo đề của Sở" ngay dưới dòng của môn, nút "Hà Nội 2026",
     "TP.HCM 2026" (full, nhiều kì: "Cuối kì I · Hà Nội 2026"), aria-label là tên đầy đủ, dòng nhỏ như đề thi thử ("Mỗi đề 90 phút", "Đã làm
     1/2 đề · mỗi đề 90 phút"), chạm vào ra màn mở đề. Dòng của môn giữ đúng chữ, số như khi chưa có các đề này. */
  const rangeTxt = (xs) => { const lo = Math.min(...xs), hi = Math.max(...xs); return lo === hi ? String(lo) : `${lo}–${hi}`; }; // 35, 40 → "35–40"
  function bankRows(bks, canPlay, full, dn, pick, exam, live) {
    const subs = new Map();
    bks.forEach((b) => { const k = subjOf(b); subs.set(k, (subs.get(k) || []).concat(b)); });
    const rows = [...subs].flatMap(([sub, l]) => [[sub, l.filter((b) => !deptOf(b))], [sub + " · theo đề của Sở", l.filter(deptOf), true]]).filter(([, l]) => l.length);
    return rows.map(([name, list, dept]) => {
      const fixed = list.filter((b) => !b.pool), nDone = fixed.filter((b) => dn.n[itemKey(b)]).length, mock = fixed.length && fixed.every(scoredBank);
      const mins = (mock ? fixed : list).map((b) => +b.minutes || 0), allMin = mins.every((x) => x > 0);
      const each = mock ? (allMin ? `mỗi đề ${rangeTxt(mins)} phút` : "") : `mỗi đề ${rangeTxt(list.map(qCount))} câu${allMin ? `, ${rangeTxt(mins)} phút` : ""}`;
      const n = (fixed.length || list.length) + " đề";
      const info = nDone ? `Đã làm ${nDone}/${fixed.length} đề` + (each ? " · " + each : "") : each ? "M" + each.slice(1) : n;
      return `<div class="item subj"><span class="grow"><b>${nb(esc(name))}</b><span class="small muted">${info}</span></span>
          <span class="des">${bankLabels(list, full).map((x, i) => { const b = list[i], done = !b.pool && dn.n[itemKey(b)], nm = bankName(b), lb = dept ? x.replace("Theo đề ", "") : x;
            const href = "#/quiz/" + esc(b.id) + (exam && canPlay && b.minutes && !scoredBank(b) ? "?cach=thi" : "");
            const lv = live && live[b.id], ic = lv ? PART_IC : done && pick !== b.id ? CK : "", lvTxt = !lv ? "" : lv.mark ? `, đã nộp bài, mới chấm ${lv.k} trên ${lv.n} bài` : `, đang làm dở ${lv.k} trên ${lv.n} câu`;
            return `<a class="${pickCls(b, done, pick)}${b.pool ? " rnd" : ""}" href="${href}" aria-label="${canPlay ? "" : "Xem thử "}${esc(dept || nm.includes(lb) ? nm : lb + " · " + nm)}${lvTxt}${pickTail(dn, b, done, pick)}">${ic}${nb(esc(lb))}</a>`; }).join("")}</span></div>`;
    }).join("");
  }

  /* ================= TAB BÀI ÔN: ÔN THEO CHỦ ĐỀ HAY LÀM ĐỀ NHƯ THI (Phiên UX23a, X66–X68) =================
     Danh mục chủ đề: window.ONTAP_SEED_TOPICS cuối data/banks/index.js (tests/ghep-de.js ghi, tests/kiem-tra-de.js kiểm): { "<file câu hỏi>":
     [[chủ đề, số câu chấm tự động, "mã kì"], …] }, nên biết chủ đề, số câu của mỗi kì mà không tải file câu hỏi (vẽ được cả khi mất mạng).
     Các chủ đề đã vào một nhóm (ONTAP_TOPIC_GROUPS, Phiên K8) có chung một mục mang tên của nhóm, số câu tính cả câu của file lớp dưới. */
  const SEED_TOPICS = window.ONTAP_SEED_TOPICS || {};
  // mã kì của một đề có sẵn (toan4-ck1-de1 → "ck1"; vao10, tn: đề thi thử), như tests/nap-de.js (kiCuaDe)
  const kiOf = (id) => { const m = /-(gk1|ck1|gk2|ck2|vao10|tn)-/.exec(String(id) + "-"); return m ? m[1] : ""; };
  /* Các mục của danh mục ([chủ đề, số câu chấm tự động, …], của file "<khối g>-<mã môn code>.js") thành dòng { t, n, ref, href }: n =
     min(Quiz.TOPIC_N, số câu); ref: topicRef (mã đề "Ôn chủ đề", refId của kết quả); href: topicHref. Chủ đề ít câu (Phiên UX29, X85): dưới
     Quiz.TOPIC_MIN (5) câu thì vào few, chỉ ghi tên ở dòng .t-few cuối môn (fewNote); từ 5 câu vào list, có dòng riêng. Mọi chỗ đếm, gợi ý
     chỉ đọc list. Số câu là của cả file câu hỏi (mọi kì), bằng số câu của đề "Ôn chủ đề". Đề đó của chủ đề ít câu vẫn mở được (nút "Ôn 3
     câu" ở tab Kết quả, màn kết quả đề; địa chỉ đã lưu). topicN: số câu của một lượt theo địa chỉ, 0 khi danh mục không có chủ đề đó. */
  function topicRows(rows, g, code) {
    const all = rows.map((x) => ({ t: x[0], n: Math.min(Quiz.TOPIC_N, x[1]), ref: topicRef(g, code, x[0]), href: topicHref(g, code, x[0]) }));
    return { list: all.filter((y) => y.n >= Quiz.TOPIC_MIN), few: all.filter((y) => y.n < Quiz.TOPIC_MIN) };
  }
  const topicN = (g, code, t) => { const nm = topicName(g, code, t), x = (SEED_TOPICS[+g + "-" + code + ".js"] || []).find((y) => topicKey(y[0]) === nm); return x ? Math.min(Quiz.TOPIC_N, x[1]) : 0; };
  /* Chủ đề của một kì cho một khối: mỗi môn của kì (thứ tự của examItems: ô "Môn thi" của kì, rồi lịch thi của khối) một mục { subject,
     file, code, list, few } (topicRows; few theo thứ tự danh mục). Môn có đề ngẫu nhiên trong kì: chủ đề theo thứ tự ma trận (pool.matrix), chỉ chủ đề có trong
     danh mục (chủ đề toàn câu tự luận như "Viết" không có). Môn không có đề ngẫu nhiên: chủ đề trong danh mục của file có mã kì của các đề của
     môn đó trong kì, theo thứ tự danh mục. Môn chỉ có đề tự soạn, không có chủ đề nào (Toán 9 thi vào 10: toàn câu tự luận) hay chỉ có
     chủ đề ít câu (Công nghệ 4 cuối kì I) có list rỗng. it: examItems(e, grade). */
  function topicsOf(e, grade, it) {
    it = it || examItems(e, grade);
    const bySub = new Map(), g = +grade;
    it.bks.forEach((b) => { const k = subjOf(b); bySub.set(k, (bySub.get(k) || []).concat(b)); });
    return [...bySub].map(([subject, list]) => {
      const seed = list.filter((b) => b.seed && b.file), file = seed.length ? seed[0].file : "", cat = SEED_TOPICS[file] || [], code = fileCode(file);
      const byT = new Map(cat.map((x) => [x[0], x])), pools = seed.filter((b) => b.pool);
      const ks = new Set(seed.map((b) => kiOf(b.id)).filter(Boolean));
      const rows = pools.length ? [...new Set(pools.flatMap((p) => Object.keys(p.pool.matrix || {}).map((t) => topicName(g, code, t))))].filter((t) => byT.has(t)).map((t) => byT.get(t))
        : cat.filter((x) => String(x[2]).split(" ").some((k) => ks.has(k)));
      return { subject, file, code, list: topicRows(rows, g, code).list, few: topicRows(cat.filter((x) => rows.includes(x)), g, code).few };
    });
  }
  /* Mã đề "Ôn chủ đề" của các chủ đề có dòng riêng (list của topicsOf), mỗi mã một lần: một cách đếm cho dòng ngày của nhóm kì ở bên "Ôn
     theo chủ đề" ("55 chủ đề"), nhãn trên thẻ kì thi (evCountTxt, Phiên UX23c) và tiến độ chủ đề (topicProgress: "Đã ôn 3/55 chủ đề"), nên ba
     chỗ luôn cùng số; chủ đề ít câu không đếm (Phiên UX29, X85). */
  const topicRefs = (tp) => [...new Set(tp.flatMap((x) => x.list.map((y) => y.ref)))];
  /* Trạng thái một chủ đề với một học sinh: full là kết quả gần nhất của đề "Ôn chủ đề" đó (refId) mà mode không phải "part" (lượt dừng giữa
     chừng) hay "self"; part là kết quả "part" gần nhất, chỉ khi nó mới hơn full. Đã ôn = có full (lúc nào trong năm học cũng được; chủ đề ở
     hai kì cùng refId nên tính cho cả hai). Kết quả lưu trước UX23a không phân biệt lượt dừng giữa chừng nên tính là đã ôn. Chủ đề là một nhóm
     (Phiên K8): tính cả lượt đã làm với từng chủ đề cũ của nhóm (isRef). */
  function topicState(results, ref) {
    let full = null, part = null;
    const olds = OLD_REFS.get(ref);
    (results || []).forEach((r) => {
      if (!isRef(r, ref, olds) || isSelf(r)) return;
      if (r.mode === "part") { if (!part || new Date(r.at) > new Date(part.at)) part = r; } else if (!full || new Date(r.at) > new Date(full.at)) full = r;
    });
    return { full, part: part && (!full || new Date(part.at) > new Date(full.at)) ? part : null };
  }
  /* Tiến độ chủ đề của một kì: { done, total, p, unit: "chủ đề", verb: "Đã ôn" } (progTxt: "Đã ôn 3/55 chủ đề · đúng 77%"); p: tỉ lệ câu
     đúng của lượt làm hết gần nhất của mỗi chủ đề đã ôn. tp: topicsOf(e, grade) đã có. */
  function topicProgress(e, grade, results, tp) {
    const refs = topicRefs(tp || topicsOf(e, grade));
    let done = 0, r = 0, t = 0;
    refs.forEach((ref) => { const f = topicState(results, ref).full; if (f) { done++; const [a, b] = rtOf(f); r += a; t += b; } });
    return { done, total: refs.length, p: t ? pct(r, t) : null, unit: "chủ đề", verb: "Đã ôn" };
  }
  /* Một dòng cho cả hai bên: "Đã ôn 3/55 chủ đề · làm 1/15 đề" (HTML, số in đậm; t: topicProgress, x: progressOf chỉ đếm đề). Bên nào là 0
     thì bỏ bên đó ("Đã làm 1/15 đề"); cả hai là 0 thì chuỗi rỗng. */
  function progBoth(t, x) {
    const a = t.done ? `Đã ôn <b>${t.done}/${t.total}</b> chủ đề` : "", b = x.done ? `${a ? "làm" : "Đã làm"} <b>${x.done}/${x.total}</b> đề` : "";
    return [a, b].filter(Boolean).join(" · ");
  }
  /* Tiến độ của một kì với một học sinh cho thẻ kì thi (.ready ở Lịch thi của con, báo cáo tuần), chi tiết kì thi của học sinh (#evProg) và
     huy hiệu "Hết bài ôn" (badges, badgePanel; Phiên UX23b, X67): { both, t, x, old, done, txt }.
     - Kì có chủ đề (topicProgress, total > 0): both; txt là progBoth ("Đã ôn 3/55 chủ đề · làm 1/15 đề"); done (chữ màu ok, huy hiệu) khi ôn
       hết chủ đề hoặc làm hết đề của kì (x: progressOf chỉ đếm đề cố định), hoặc làm hết bài ôn như trước UX23b (old), để con đã có huy hiệu
       vẫn giữ.
     - Kì không có chủ đề (kì chỉ có bài ôn dạng trang, đề tự soạn; Toán 9 thi vào 10 không có câu chấm tự động nhưng kì đó có Ngữ văn; kì
       chỉ có chủ đề ít câu, Phiên UX29): như trước, progTxt(progressOf) ("Đã làm 3/5 bài · đúng 83%", kì chỉ có đề thi thử "Đã làm 2/16 đề
       …"); chưa làm bài nào thì txt rỗng. Con đã ôn hết chủ đề ít câu của kì như vậy trước UX29 vẫn giữ huy hiệu. */
  function examProg(e, s, results) {
    const tp = topicsOf(e, s.grade, examItems(e, s.grade, null, s)), t = topicProgress(e, s.grade, results, tp), old = progressOf(e, s, results); // môn của con (UX20)
    if (!t.total) {
      const few = tp.flatMap((x) => x.few);
      return { both: false, t, x: old, old, done: allDone(old) || (few.length > 0 && few.every((y) => topicState(results, y.ref).full)), txt: old.done ? progTxt(old) : "" };
    }
    const x = progressOf(e, s, results, true);
    return { both: true, t, x, old, done: allDone(t) || allDone(x) || allDone(old), txt: progBoth(t, x) };
  }
  // bên đang chọn của tab Bài ôn (theo mã học sinh; bố mẹ xem "Bài ôn của <tên>" thì theo mã của con), localStorage ontap_cach_v1
  const CACH = { "chu-de": "Ôn theo chủ đề", thi: "Làm đề như thi" };
  const Cach = (() => {
    const KEY = "ontap_cach_v1";
    let mem = {};
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : mem; } catch (e) { return mem; } };
    return {
      get: (uid) => { const v = read()[uid]; return CACH[v] ? v : null; },
      set(uid, v) { const o = read(); o[uid] = v; mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* chỉ giữ trong bộ nhớ */ } }
    };
  })();
  /* Dòng chủ đề (a.item.trow, cả dòng là link, lề trái 28px, cao ≥ 56px): tên đậm; dòng nhỏ "Đã ôn · đúng 9/10" (theo full, kể cả khi có
     lượt dừng mới hơn), chỉ có lượt dừng: "10 câu · lần trước dừng ở câu 4" (số câu đã làm, part.t), chưa ôn: "10 câu" (chủ đề ít câu ghi
     số thật: "5 câu"); có lượt dở (lv: { k, n } của todayPick, Phiên UX16): "Đang làm dở 3/10 câu"; bên phải (ô 44px): ✓ khi đã ôn, "›" khi
     chưa; chủ đề gợi ý (pickRef, UX23b) là nút vàng nhỏ "Ôn". Học sinh: tới href?cach=on-luyen (vào thẳng câu 1, renderTopic; có lượt dở thì
     ra màn mở đề có #qResume); bố mẹ: tới href (màn mở đề, xem thử). aria-label mở đầu bằng đúng chữ đang hiện (WCAG 2.5.3, Phiên UX32: người
     điều khiển bằng giọng nói đọc chữ trên màn), cả chữ "Ôn" trên nút vàng: "Làm tròn số, 10 câu · lần trước dừng ở câu 4, Ôn, nên ôn trước". */
  function trowHTML(y, st, canPlay, pickRef, lv) {
    const f = st.full, p = st.part, hint = !!pickRef && pickRef === y.ref;
    const line = lv ? `Đang làm dở ${lv.k}/${lv.n} câu` : f ? `Đã ôn · đúng ${nf(f.r)}/${nf(f.t)}` : p ? `${y.n} câu · lần trước dừng ở câu ${p.t}` : `${y.n} câu`;
    const aria = `${y.t}, ${line}${hint ? ", Ôn, nên ôn trước" : ""}`;
    const end = hint ? `<span class="btn main sm" aria-hidden="true">Ôn</span>` : f ? `<span class="done-ic" aria-hidden="true">✓</span>` : `<span class="chev" aria-hidden="true">›</span>`;
    return `<a class="item trow" href="${esc(y.href + (canPlay ? "?cach=on-luyen" : ""))}" aria-label="${esc(aria)}"><span class="grow"><b>${esc(y.t)}</b> <span class="small muted">${nb(esc(line))}</span></span> <span class="t-end">${end}</span></a>`;
  }
  /* Dòng nhỏ cuối môn cho các chủ đề ít câu (few của topicRows; Phiên UX29, X85, khung H1b): "3 chủ đề ít câu, ôn trong đề: Ô nhiễm không
     khí; Động vật cần gì để sống; Chăm sóc cây trồng, vật nuôi." (p.t-few, không bấm được); quá 3 tên thì 3 tên đầu "và 3 chủ đề khác".
     Tên ngăn bằng "; " vì tên chủ đề có thể có dấu phẩy. */
  const fewNote = (few) => (few.length ? `<p class="small muted t-few">${nb(esc(`${few.length} chủ đề ít câu, ôn trong đề: ${few.slice(0, 3).map((y) => y.t).join("; ")}${few.length > 3 ? ` và ${few.length - 3} chủ đề khác` : ""}.`))}</p>` : "");
  /* Một môn ở bên chủ đề (details.tsub): summary có tên môn đậm và "13 chủ đề" hoặc "Đã ôn 1/13 chủ đề" (cao ≥ 52px, chữ V xoay như
     .grp>summary); chỉ môn có chủ đề gợi ý (UX23b) mở sẵn; sau dòng chủ đề cuối là dòng chủ đề ít câu (fewNote). */
  function tsubHTML(x, res, canPlay, pickRef, live) {
    const st = x.list.map((y) => topicState(res, y.ref)), done = st.filter((z) => z.full).length, open = !!pickRef && x.list.some((y) => y.ref === pickRef);
    return `<details class="tsub"${open ? " open" : ""}><summary><span class="grow"><b>${esc(x.subject)}</b><span class="small muted">${done ? `Đã ôn ${done}/${x.list.length} chủ đề` : `${x.list.length} chủ đề`}</span></span></summary>${x.list.map((y, i) => trowHTML(y, st[i], canPlay, pickRef, live && live[y.ref])).join("")}${fewNote(x.few)}</details>`;
  }
  // môn của một nhóm không có chủ đề nào có dòng riêng (Toán 9 thi vào 10, môn chỉ có đề tự soạn, Công nghệ 4 cuối kì I chỉ có chủ đề ít
  // câu: Phiên UX29): "Toán chỉ có ở Làm đề như thi."
  const noTopicNote = (tp) => { const l = tp.filter((x) => !x.list.length).map((x) => x.subject); return l.length ? `<p class="small muted t-note">${esc(l.join(", "))} chỉ có ở Làm đề như thi.</p>` : ""; };
  /* Hai bên của tab Bài ôn (renderPractice) và "Bài ôn của <tên>" (renderChildPractice): cach "chu-de" (topicGroups) hay "thi" (examGroups).
     Thứ tự nhóm: các kì thi chưa qua (evs, theo ngày), nhóm của kì đã qua, đề hay chủ đề không thuộc kì nào, cuối cùng là IOE. pk: bài chính
     của Hôm nay ({ ev, main, topic } của todayPick; chỉ khi học sinh xem): nút vàng duy nhất. Nhóm mở sẵn: còn kì sắp tới có bài ôn
     (practiceEvent; biến left) thì nhóm đầu, là kì gần nhất (UX22, Phiên 9aa); hết kì thì nhóm có nút vàng, bên không có nút vàng thì nhóm đầu (Phiên UX32).
     Nhóm tự chọn (optGrp; Phiên 9aa, L54): kì IOE (kind "ioe"), kì chỉ có bài ôn IOE, bài ôn IOE khi không còn kì nào có nó (opt, UX32);
     đứng sau mọi nhóm khác, theo ngày; luôn thu gọn, trừ khi là nhóm duy nhất (mở bằng ?ki=<mã kì> thì practiceView mở); dòng ngày bắt đầu
     bằng nhãn "Tự chọn" (OPT_TAG). */
  function practiceGroups(s, canPlay, res, pk, cach) {
    const evs = Store.events(s.grade).filter((e) => e.kind !== "moc" && status(e) !== "past").map((e) => Object.assign({ e }, examItems(e, s.grade, null, s)));
    return cach === "thi" ? examGroups(s, canPlay, res, pk, evs) : topicGroups(s, canPlay, res, pk, evs);
  }
  const optGrp = (g) => !!g.opt || (!!g.e && (g.e.kind === "ioe" || (!g.mods.length && !g.bks.length && !(g.other || []).length)));
  /* ---------------- nhóm của kì đã qua (Phiên UX32, X113) ----------------
     Trước đó mọi đề, chủ đề của kì đã qua dồn vào "Đề khác", "Chủ đề khác". Mỗi đề, mỗi chủ đề của khối vẫn ở đúng một nhóm (không kể một chủ
     đề có ở hai kì chưa qua): có ở kì chưa qua thì ở nhóm của kì đó.
     - Bên đề (examGroups): mỗi kì định kì, kì thi lớn đã qua của lịch mặc định (seedEv) là một nhóm như kì chưa qua, dòng ngày "Đã thi 28/12 –
       8/1/2027 · 15 đề". Kì bố mẹ tự thêm đã qua không có nhóm: đề chỉ gắn kì đó ở "Đề khác", cùng đề không gắn kì nào.
     - Bên chủ đề (topicGroups, restGroups): theo mã kì trong danh mục chủ đề (KI; hkOf): "Học kì I", "Học kì II", "Đề thi thử", "Chủ đề khác"
       (HK; mã nhóm ở data-grp).
     kiAt(ks): vị trí của kì đầu tiên trong các mã kì ks, theo thứ tự trong năm (không có mã nào: KI.length); evKis: mã kì của các đề gắn với kì. */
  const KI = ["gk1", "ck1", "gk2", "ck2", "vao10", "tn"], HK = [["hk1", "Học kì I"], ["hk2", "Học kì II"], ["thi-thu", "Đề thi thử"], ["", "Chủ đề khác"]];
  const kiAt = (ks) => { const i = KI.findIndex((k) => ks.includes(k)); return i < 0 ? KI.length : i; }, hkOf = (ks) => Math.floor(kiAt(ks) / 2);
  const SEED_EVS = window.ONTAP_SEED_EVENTS || [], seedEv = (e) => SEED_EVS.some((x) => x.id === e.id), evKis = (e) => (e.banks || []).map(kiOf).filter(Boolean);
  const pastEvs = (grade) => Store.events(grade).filter((e) => (e.kind === "dinh-ki" || e.kind === "thi-khac") && isPast(e));
  /* "Môn khác" (Phiên UX20, X59): cuối mỗi nhóm kì của tab Bài ôn, cả hai bên, các môn con không học (other của examItems): details.tsub.more,
     summary "Môn khác · 3 môn" và dòng nhỏ tên các môn; thu gọn sẵn, mở sẵn khi có bài chính, chủ đề gợi ý của Hôm nay. subs: tên môn. */
  const moreHTML = (subs, inner, open) => (subs.length ? `<details class="tsub more"${open ? " open" : ""}><summary><span class="grow"><b>${nb(`Môn khác · ${subs.length} môn`)}</b><span class="small muted">${esc(subs.join(", "))}</span></span></summary>${inner}</details>` : "");
  // data-grp: mã kì, hay mã nhóm học kì (HK; "Đề khác", "Chủ đề khác" không có); data-kis: các kì đã qua của nhóm học kì (?ki=<mã kì>)
  const grpHTML = (g, open, title, head, prog, body) => `<details class="grp"${g.e || g.id ? ` data-grp="${esc(g.e ? g.e.id : g.id)}"` : ""}${g.kis && g.kis.length ? ` data-kis="${esc(g.kis.join(" "))}"` : ""}${open ? " open" : ""}>
      <summary><span class="grow"><b>${title}</b><span class="small muted">${optGrp(g) ? OPT_TAG : ""}${nb(head)}</span>${prog}</span></summary>
      ${body}</details>`;
  /* Bên "Ôn theo chủ đề": mỗi kì chưa qua một nhóm (kì có bài ôn dạng trang, đề hay bài ôn IOE), dòng tóm tắt "28/12 – 8/1/2027 · 55 chủ đề"
     (kì có bài ôn dạng trang: "· 1 bộ ôn" trước) rồi tiến độ "Đã ôn 3/55 chủ đề · đúng 77%" (topicProgress, progBox). Trong nhóm: bài ôn dạng
     trang thường (modRow), mỗi môn một details.tsub, bài ôn IOE cuối (Phiên 9aa), rồi dòng "Toán chỉ có ở Làm đề như thi." cho môn không có
     chủ đề có dòng riêng. Sau các kì đó là chủ đề, bài ôn dạng trang không thuộc kì nào đang hiện, chia theo học kì (restGroups).
     Nút vàng: bài ôn dạng trang là bài chính của Hôm nay (kì không có chủ đề); chủ đề gợi ý của Hôm nay (pk.topic, Phiên UX23b; cả khi gần
     thi, lúc đó là nút phụ "Ôn chủ đề" của thẻ) là nút vàng nhỏ "Ôn" và môn của nó mở sẵn, chỉ trong nhóm của kì đó (pk.ev; không có kì: nhóm
     học kì có chủ đề đó): một chủ đề có ở nhiều kì (giữa kì I, cuối kì I…) vẫn chỉ có một nút vàng. */
  function topicGroups(s, canPlay, res, pk, evs) {
    const grade = s.grade, dn = doneMap(res), left = !!practiceEvent(s), ev = pk && pk.ev, topic = pk && pk.topic, mod = pk && pk.main && pk.main.kind === "mod" ? pk.main : null;
    const groups = evs.filter((g) => g.mods.length || g.bks.length || g.other.length || g.ioe.length).map((g) => Object.assign({ tp: topicsOf(g.e, grade, g), tpo: topicsOf(g.e, grade, { bks: g.other }) }, g));
    const rest = restGroups(s, groups, left);
    const all = groups.filter((g) => !optGrp(g)).concat(rest.filter((g) => !g.opt), groups.filter(optGrp), rest.filter((g) => g.opt));
    if (!all.length) return noBanksBox("noBanks", grade);
    const goldIn = (has) => all.find((g) => (ev ? !!g.e && g.e.id === ev.id : !g.e && has(g)));
    const gT = topic && goldIn((g) => g.tp.concat(g.tpo).some((x) => x.list.some((y) => y.ref === topic.ref))), gM = mod && goldIn((g) => g.mods.some((m) => m.id === mod.id)), first = (!left && (gT || gM)) || all[0];
    return all.map((g) => {
      const nT = topicRefs(g.tp).length, pick = g === gM ? mod.id : null, ref = g === gT ? topic.ref : null;
      const head = [g.e ? esc(range(g.e)) : g.past ? "Đã thi" : "", g.mods.length ? `${g.mods.length} bộ ôn` : "", nT ? `${nT} chủ đề` : ""].filter(Boolean).join(" · ");
      const tsubs = (tp) => tp.filter((x) => x.list.length).map((x) => tsubHTML(x, res, canPlay, ref, pk && pk.live)).join("");
      const more = moreHTML(g.tpo.map((x) => x.subject), tsubs(g.tpo) + noTopicNote(g.tpo), !!ref && g.tpo.some((x) => x.list.some((y) => y.ref === ref)));
      const body = `<div class="list">${g.mods.map((m) => modRow(m, canPlay, dn, pick)).join("")}${tsubs(g.tp)}${g.ioe.map((m) => modRow(m, canPlay, dn, pick, true)).join("")}${noTopicNote(g.tp)}${more}</div>`;
      return grpHTML(g, optGrp(g) ? all.length === 1 : g === first, g.e ? nb(esc(g.e.title)) : g.t, head, g.e && res && nT ? progBox(topicProgress(g.e, grade, res, g.tp)) : "", body);
    }).join("");
  }
  /* Các nhóm sau kì chưa qua ở bên chủ đề (Phiên UX32): chủ đề trong danh mục (mọi file câu hỏi của khối, môn theo subjOrder của khối), bài ôn
     dạng trang chưa có ở nhóm nào của groups. Mỗi nhóm của HK: { id, t, mods, tp, tpo, past, kis }:
     - chủ đề có mã gk1 hay ck1 vào "Học kì I", không thì gk2, ck2 vào "Học kì II", chỉ có vao10, tn vào "Đề thi thử", không có mã nào vào "Chủ
       đề khác"; trong một môn xếp theo kì đầu tiên rồi theo danh mục. Bài ôn dạng trang theo kì của nó trong lịch mặc định;
     - past: đầu nhóm ghi "Đã thi" khi còn kì sắp tới (left) và mọi chủ đề, bài ôn của nhóm có kì đã qua; kis: mã các kì đã qua của học kì đó;
     - môn con khối 10–12 không học ở "Môn khác" (tpo; UX20): "Đề thi thử" theo môn thi tốt nghiệp của con, nhóm khác theo môn học;
     - nhóm chỉ có chủ đề ít câu thì không hiện. Bài ôn IOE (phần tự chọn) thành nhóm "IOE" cuối cùng (opt), khi không còn kì nào có nó. */
  function restGroups(s, groups, left) {
    const g0 = +s.grade, order = bySubj(subjOrder([], [g0])), seed = Store.banks(g0).filter((b) => b.seed && b.file), past = pastEvs(g0), done = new Set(past.flatMap(evKis));
    const seenMod = new Set(groups.flatMap((g) => g.mods.concat(g.ioe).map((m) => m.id))), seenRef = new Set(groups.flatMap((g) => g.tp.concat(g.tpo).flatMap((x) => x.list.concat(x.few).map((y) => y.ref))));
    const kis = (x) => String(x[2] || "").split(" "), modKis = (m) => SEED_EVS.filter((e) => (e.modules || []).includes(m.id)).flatMap(evKis);
    const mods = MODULES.filter((m) => m.grade === g0 && !seenMod.has(m.id)), ioe = mods.filter((m) => isIoeMod(m, g0));
    const files = [...new Set(seed.map((b) => b.file))].map((f) => { const code = fileCode(f);
      return { subject: seed.find((b) => b.file === f).subject, file: f, code, rows: (SEED_TOPICS[f] || []).filter((x) => !seenRef.has(topicRef(g0, code, x[0]))).sort((a, b) => kiAt(kis(a)) - kiAt(kis(b))) }; }).sort((a, b) => order(a.subject, b.subject));
    const none = { mods: [], ioe: [], bks: [], other: [], tp: [], tpo: [] };
    return HK.map(([id, t], h) => {
      const st = studySet(s, h === 2 ? Store.events(g0).find(isTnEv) : null), mine = (x) => !st || st.has(x.subject), inHk = (ks) => hkOf(ks) === h, ms = mods.filter((m) => !ioe.includes(m) && inHk(modKis(m)));
      const tp = files.map(({ subject, file, code, rows }) => { const l = rows.filter((x) => inHk(kis(x))); return Object.assign({ subject, file, code, all: l.map(kis) }, topicRows(l, g0, code)); }).filter((x) => x.all.length);
      return Object.assign({}, none, { id, t, mods: ms, tp: tp.filter(mine), tpo: tp.filter((x) => !mine(x)), kis: past.filter((e) => inHk(evKis(e))).map((e) => e.id),
        past: left && tp.flatMap((x) => x.all).concat(ms.map(modKis)).every((ks) => ks.some((k) => done.has(k))) });
    }).filter((g) => g.mods.length || g.tp.concat(g.tpo).some((x) => x.list.length)).concat(ioe.length ? [Object.assign({}, none, { id: "ioe", t: "IOE", opt: true, mods: ioe })] : []);
  }
  /* Bên "Làm đề như thi": mỗi kì có đề một nhóm (không có bài ôn dạng trang, IOE), dòng tóm tắt "28/12 – 8/1/2027 · 15 đề" (kì chỉ có đề thi
     thử: "16 đề thi thử") rồi tiến độ "Đã làm 1/15 đề · đúng 80%" (progressOf chỉ đếm đề cố định của nhóm); dòng môn, nút như bankRows (exam).
     Kì đã qua (Phiên UX32): nhóm như vậy, dòng tóm tắt "Đã thi 28/12 – 8/1/2027 · 15 đề"; còn kì sắp tới thì kì mới qua đứng trước, hết kì thì
     theo thứ tự trong năm. Nhóm "Đề khác": đề không gắn kì nào, đề của kì bố mẹ tự thêm đã qua (nút ghi kèm tên kì, "Giữa kì I · Đề 1").
     Nút vàng: bài chính của Hôm nay khi bài đó là đề (gần thi: đề trộn làm như thi, Phiên UX23b; đề thi thử; lượt dở của một đề, Phiên UX16),
     ở nhóm kì của nó (lượt dở: main.ev; không thuộc kì chưa qua nào thì nhóm có đề đó). Nút đề có lượt dở có "◐" (pk.live, bankRows). */
  function examGroups(s, canPlay, res, pk, evs) {
    const grade = s.grade, dn = doneMap(res), left = !!practiceEvent(s), live = pk && pk.live, idsOf = (g) => g.bks.concat(g.other).map((b) => b.id);
    const m = pk && pk.main, isBank = m && (m.kind === "bank" || m.kind === "mock" || (m.kind === "resume" && !m.ref)), ev = m && m.kind === "resume" ? m.ev : pk && pk.ev;
    const groups = evs.filter((g) => idsOf(g).length), seen = new Set(groups.flatMap(idsOf)), fresh = (l) => l.filter((b) => !seen.has(b.id));
    const past = pastEvs(grade).filter(seedEv).map((e) => {
      const it = examItems(e, grade, null, s), g = { e, past: true, mods: [], ioe: [], bks: fresh(it.bks), other: fresh(it.other) };
      idsOf(g).forEach((id) => seen.add(id));
      return g;
    }).filter((g) => idsOf(g).length);
    const rest = examItems(null, grade, { mods: [], bks: fresh(Store.banks(grade)) }, s);
    const all = groups.filter((g) => !optGrp(g)).concat(left ? past.reverse() : past, idsOf(rest).length ? [rest] : [], groups.filter(optGrp));
    if (!all.length) return noBanksBox("noBanks", grade);
    const gold = isBank ? all.find((g) => (ev ? !!g.e && g.e.id === ev.id : idsOf(g).includes(m.id))) : null, first = (!left && gold) || all[0];
    return all.map((g) => {
      const head = [g.e ? (g.past ? "Đã thi " : "") + esc(range(g.e)) : "", g.bks.length ? deTxt(g.bks) : ""].filter(Boolean).join(" · "), pick = g === gold ? m.id : null;
      const more = moreHTML([...new Set(g.other.map(subjOf))], bankRows(g.other, canPlay, !g.e, dn, pick, true, live), g.other.some((b) => b.id === pick));
      return grpHTML(g, optGrp(g) ? all.length === 1 : g === first, g.e ? nb(esc(g.e.title)) : "Đề khác", head, g.e && res ? progBox(progressOf(g.e, s, res, true, g)) : "",
        `<div class="list">${bankRows(g.bks, canPlay, !g.e, dn, pick, true, live)}${more}</div>`);
    }).join("");
  }

  /* Ba ô số liệu của một học sinh (tab Kết quả). results: counted(mọi kết quả), để đề chỉ có tự luận tính vào số bài, chuỗi ngày (Phiên
     UX29, X96); điểm trung bình chỉ tính trên kết quả app chấm. */
  function statsRow(results) {
    const w7 = within(results, 7), [r30, t30] = sumRT(graded(within(results, 30)));
    return `<div class="stats">
        <div class="stat"><b>${w7.length}</b><span>bài trong 7 ngày</span></div>
        <div class="stat"><b>${t30 ? d10(r30, t30) : "–"}</b><span>Điểm trung bình tháng</span></div>
        <div class="stat"><b>${streak(results)}</b><span>ngày ôn liên tiếp</span></div>
      </div>`;
  }
  const subjectPanel = (results) => { const subs = bySubject(within(results, 30)); return subs.length ? `<section class="panel" id="bySubject"><div class="label">Theo môn · 30 ngày</div><div class="ubreak">${subs.map(({ name, r, t }) => `<span>${esc(name)}</span><div class="bar ${pct(r, t) >= 80 ? "good" : ""}"><i style="width:${pct(r, t)}%"></i></div><span>${pct(r, t)}%</span>`).join("")}</div></section>` : ""; };
  /* Chủ đề hay sai · 30 ngày (tab Kết quả; Phiên UX14, X48; từ 2 câu sai: Phiên UX30, X98, weakTopicsOf): tối đa 3 dòng .topic-row (tên đậm,
     "<môn> · N câu sai", nhãn "Đã ôn lại ✓" cho chủ đề đã ôn lại, đứng cuối; nút "Ôn 10 câu" khi chủ đề có trong đề có sẵn; chủ đề ít câu ghi
     số câu thật, "Ôn 3 câu": Phiên UX29), các chủ đề hay sai còn lại ghi tên ở dòng cuối ("Thêm: …", tối đa 5 tên, ngăn bằng "; " vì tên chủ
     đề có thể có dấu phẩy; dòng này không có nhãn nên không ghi chủ đề đã ôn lại). results: kết quả chấm tự động. */
  const weakPanel = (s, results) => {
    const list = weakTopicsOf(s, within(results, 30));
    if (!list.length) return "";
    const top = list.slice(0, 3), rest = list.slice(3).filter((x) => !x.redone), more = rest.slice(0, 5).map((x) => x.topic);
    const tail = [top.some((x) => x.href) ? `Mỗi lần tối đa ${Quiz.TOPIC_N} câu của chủ đề đó, lấy từ các đề lớp ${gradesAnd([...new Set(top.flatMap((x) => x.grades))].sort((a, b) => a - b))}, câu bạn hay sai đứng trước.` : "",
      more.length ? `Thêm: ${more.join("; ")}${rest.length > more.length ? ` và ${rest.length - more.length} chủ đề khác` : ""}.` : ""].filter(Boolean).join(" ");
    return `<section class="panel" id="weakTopics"><div class="label">Chủ đề hay sai · 30 ngày</div>
      <div class="list">${top.map((x) => `<div class="item topic-row"><span class="grow"><b>${esc(x.topic)}</b><span class="small muted">${nb(esc(`${x.subject} · ${x.n} câu sai`))}</span>${x.redone ? `<span class="tag ok">Đã ôn lại ✓</span>` : ""}</span>${x.href ? `<a class="btn sm" href="${esc(x.href)}" aria-label="Ôn ${x.count} câu: ${esc(x.topic)}">Ôn ${x.count} câu</a>` : ""}</div>`).join("")}</div>
      ${tail ? `<p class="small muted" id="weakMore">${esc(tail)}</p>` : ""}</section>`;
  };

  /* Hồ sơ của con (#/child/<mã>, phụ huynh và quản trị mở từ thẻ của con) là báo cáo tuần (renderReport, Phiên UX2); danh sách bài ôn
     của con để xem thử ở #/child/<mã>/practice (renderChildPractice). Trang chủ của chính học sinh là renderToday (Phiên UX1). */
  /* "Bài ôn của <tên>" (Phiên UX23a): cùng #pMode và hai bên như tab Bài ôn của con (practiceView), không có nút vàng, chạm là xem thử (màn
     mở đề; link chủ đề không có ?cach). Bên đang chọn nhớ theo mã của con (ontap_cach_v1). */
  function renderChildPractice(s, viewer, query) {
    practiceView(s, false, query, `${back("#/child/" + esc(s.id), "Báo cáo của " + s.name)}
      <div><h1 class="as-h2">Bài ôn lớp ${s.grade} của ${esc(s.name)}</h1><span class="muted">${viewer.role === "student" ? "Gom theo kì thi." : "Bạn xem thử được mọi bài, điểm không được lưu."}</span></div>`);
  }
  /* Màn bài ôn của một học sinh (tab Bài ôn: canPlay; "Bài ôn của <tên>": xem thử). Dưới tiêu đề là nhóm nút bật div.tabs#pMode (role group,
     "Cách ôn"): "Ôn theo chủ đề" (data-cach "chu-de", mặc định) | "Làm đề như thi" ("thi"), aria-pressed theo bên đang chọn; dòng p#pModeTxt
     theo bên; rồi #allPractice (practiceGroups). Bên mở sẵn: ?cach=chu-de|thi, không có thì lựa chọn gần nhất (Cach, ontap_cach_v1), chưa có
     thì "chu-de"; ?ki=<mã kì thi> mở sẵn và cuộn tới nhóm đó (kì chỉ có ở một bên, như kì IOE chỉ có bài ôn dạng trang: mở bên đó). Đổi bên
     thì vẽ lại #allPractice, giữ nhóm kì thi đang mở, không đổi địa chỉ. Khối chưa có bài ôn nào: chỉ có trang rỗng (noBanksBox).
     ?ki= của kì đã qua (Phiên UX32): bên đề có nhóm của kì đó; bên chủ đề (?cach=chu-de) mở nhóm học kì của nó (data-kis).
     Môn vừa ôn (Phiên UX30, X100): con chạm một dòng chủ đề thì practiceAt nhớ nhóm (grp: mã kì hay mã nhóm học kì, "" là "Chủ đề khác") và
     địa chỉ của chủ đề đó, theo mã học sinh, chỉ trong bộ nhớ đến khi đóng app; ôn tiếp chủ đề khác thì nhớ chủ đề mới (renderTopic). Về lại
     tab Bài ôn (nút Back ở màn kết quả, thanh tab): môn đó mở sẵn, trang cuộn tới tên môn (scroll-margin-top của .tsub chừa thanh trên). Có
     ?ki= thì theo ?ki=. */
  let practiceAt = null;
  function practiceView(s, canPlay, query, head) {
    const all = Store.resultsFor(s.id), pk = canPlay ? todayPick(s, all) : null, q = query || {};
    if (!Store.banks(s.grade).length && !MODULES.some((m) => m.grade === +s.grade)) {
      view.innerHTML = `<div class="stack">${head}<section class="sec" id="allPractice">${noBanksBox("noBanks", s.grade)}</section></div>`;
      wireGo();
      return;
    }
    let cach = CACH[q.cach] ? q.cach : Cach.get(s.id) || "chu-de";
    if (CACH[q.cach]) Cach.set(s.id, cach);
    const groupsOf = (c) => practiceGroups(s, canPlay, all, pk, c);
    const txt = (c) => (c === "thi" ? "Mỗi đề tính giờ, chấm điểm khi nộp bài như đề thi thật." : `Mỗi chủ đề ${Quiz.TOPIC_MIN}–${Quiz.TOPIC_N} câu, xem đáp án sau mỗi câu.` + (pk && pk.topic ? " Chủ đề màu vàng nên ôn trước." : ""));
    let html = groupsOf(cach);
    const hasKi = (h) => h.includes(`data-grp="${esc(q.ki)}"`);
    if (q.ki && !CACH[q.cach] && !hasKi(html)) { const o = cach === "thi" ? "chu-de" : "thi", h2 = groupsOf(o); if (hasKi(h2)) { cach = o; html = h2; } }
    view.innerHTML = `<div class="stack">${head}
      <div class="tabs" id="pMode" role="group" aria-label="Cách ôn">${Object.entries(CACH).map(([k, t]) => `<button type="button" data-cach="${k}" aria-pressed="${k === cach}">${t}</button>`).join("")}</div>
      <p class="muted" id="pModeTxt">${txt(cach)}</p>
      <section class="sec" id="allPractice">${html}</section></div>`;
    wireGo();
    $$("#pMode [data-cach]").forEach((b) => (b.onclick = () => {
      const c = b.dataset.cach;
      if (c === cach) return;
      const open = $$("#allPractice details.grp[open]").map((d) => d.dataset.grp || "");
      cach = c; Cach.set(s.id, c);
      $$("#pMode [data-cach]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cach === c)));
      $("#pModeTxt").textContent = txt(c);
      $("#allPractice").innerHTML = groupsOf(c);
      const grps = $$("#allPractice details.grp");
      if (open.length && grps.some((d) => open.includes(d.dataset.grp || ""))) grps.forEach((d) => (d.open = open.includes(d.dataset.grp || "")));
      openLast(); wireGo();
    }));
    const inGrp = (a) => a.closest(".grp").dataset.grp || "", hrefOf = (a) => a.getAttribute("href").split("?")[0];
    if (canPlay) $("#allPractice").addEventListener("click", (e) => { const a = e.target.closest("a.trow"); if (a) practiceAt = { uid: s.id, grp: inGrp(a), href: hrefOf(a) }; });
    // mở môn vừa ôn, trả về details của môn đó
    function openLast() {
      const at = canPlay && practiceAt && practiceAt.uid === s.id ? practiceAt : null, rows = at ? $$("#allPractice a.trow").filter((a) => hrefOf(a) === at.href) : [];
      const row = rows.find((a) => inGrp(a) === at.grp) || rows[0];
      for (let d = row && row.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
      return row ? row.closest(".tsub") : null;
    }
    const g = q.ki ? $(`#allPractice [data-grp="${CSS.escape(q.ki)}"]`) || $(`#allPractice [data-kis~="${CSS.escape(q.ki)}"]`) : null, last = g ? null : openLast();
    if (g) { g.open = true; g.scrollIntoView({ behavior: "smooth", block: "start" }); }
    if (last) last.scrollIntoView({ block: "start" });
  }

  /* ================= TRANG "HÔM NAY" CỦA HỌC SINH (Phiên UX1; UX22; UX23b) =================
     Bốn tab dưới màn hình: Hôm nay (đây) · Bài ôn (renderPractice) · Lịch thi (renderCalendar) · Kết quả (renderResults).
     Thẻ bài chính (todayPick, goModes): xa thi là một chủ đề (10 câu), gần thi là một đề làm như thi (Phiên UX23b, X66, X67); bắt đầu ngay
     trên thẻ (UX22); chuỗi ngày ôn và mục tiêu GOAL ngày mỗi tuần (streakPanel); huy hiệu (badges). Không có bài phụ, kết quả gần đây, kì
     thi tiếp theo (trùng tab Kết quả, Lịch thi ngay dưới; chủ đề hay sai có lối "Ôn 10 câu" ở tab Kết quả và màn kết quả đề). Mỗi màn tối đa
     một hành động chính, một phụ, một thứ ba (CLAUDE.md). */
  /* Bài chính của Hôm nay (Phiên UX23b, X66–X68; trước đó UX22, UX15): { ev, main, topic }.
     - ev: kì thi thường gần nhất (chưa qua) có bài ôn của khối (practiceEvent; không bao giờ là kì IOE, Phiên 9aa, L54); không có kì nào thì
       mọi bài ôn của khối (ev null; đã qua hết các kì thi thì lí do ghi "Đã hết các kì thi năm nay. …": yearOver, Phiên UX32).
     - topic: chủ đề gợi ý, đầu hàng topicQueue (chủ đề từ 10 câu trước; lượt dừng giữa chừng trong 7 ngày, rồi môn lâu chưa ôn chủ đề
       nhất, …); null khi kì không có chủ đề nào có dòng riêng (topicsOf: khối chỉ có đề tự soạn, kì chỉ có bài ôn dạng trang, kì chỉ có chủ
       đề dưới 5 câu).
     - main: xa thi là topic (kind "topic"); gần thi (isNear: kì đang diễn ra hoặc còn ≤ NEAR ngày) là một đề làm như thi (nearPick: kind
       "bank", near true), kì chỉ có đề tính điểm (scoredOnly) thì như UX22 (kind "mock": một nút "Mở đề thi thử"). Kì không có chủ đề: như
       UX22 (ux22Pick: kind "bank" có nút Ôn luyện, Làm như thi; "mod": bài ôn dạng trang, chỉ khi kì không có chủ đề). null khi không còn bài nào (khối chỉ có
       bài ôn IOE): thẻ là trang rỗng.
     main, topic: { kind, id, href, title, why, tip, n, minutes, near? }:
     - title: "<môn> · <chủ đề>" ("Toán · Làm tròn số"); đề: tên ngắn (shortName: "Toán · Đề trộn", "Toán · Đề 2", "Toán · Đề thi thử 1");
     - why: "<kì thi> còn N ngày." (đang diễn ra: "<kì thi> đang diễn ra.") rồi một lí do (topicItem, nearPick, ux22Pick);
     - tip: ghi chú của dòng "Làm thêm: <title> (<tip>)." ở thẻ "Hôm nay đã ôn" (X40);
     - href: địa chỉ không có ?cach (màn mở đề; nút "Làm bài đầu tiên" của tab Kết quả); chủ đề: topicHref (ref: topicRef, n: số câu của lượt).
     results: mọi kết quả của con (bài có kết quả tự chấm cũng là bài đã làm, như progressOf; lượt dừng giữa chừng thì không, isPart). Tab Bài
     ôn tô vàng đúng các bài này (topicGroups: pk.topic; examGroups: main là đề; X64).
     Lượt dở (Phiên UX16, X52): có lượt dở còn hạn (Resume) thì main là lượt lưu gần nhất (resumePick, kind "resume"), trước mọi bài khác;
     lượt của một chủ đề thì topic là chủ đề đó và ev là kì của nó. live: { <mã đề>: { k, n } } mọi lượt dở của con (◐ ở tab Bài ôn). */
  /* kì thi gần nhất (chưa qua) có bài ôn của khối: bài chính của Hôm nay, mục tiêu "Hết bài ôn" của huy hiệu (X39), nhóm mở sẵn ở tab Bài
     ôn. Không tính kì IOE và bài ôn IOE của kì thường (practiceFor; IOE là phần tự chọn, Phiên 9aa, L54). */
  const practiceEvent = (s) => Store.events(s.grade).filter((e) => e.kind !== "moc" && e.kind !== "ioe" && status(e) !== "past").find((e) => { const p = practiceFor(e, s.grade, s); return p.mods.length + p.bks.length; }) || null;
  /* Gần thi (Phiên UX23b): từ NEAR ngày trước ngày đầu kì đến hết kì, trùng mốc "Sắp thi" của báo cáo tuần (weekTips). */
  const NEAR = 14;
  const isNear = (e) => !!e && (status(e) === "now" || (status(e) === "future" && daysTo(e) <= NEAR));
  const evNote = (ev) => (ev ? `${ev.title} ${status(ev) === "now" ? "đang diễn ra" : "còn " + daysTo(ev) + " ngày"}. ` : "");
  // mọi kì thi của khối (cả kì IOE, không tính mốc năm học) đã qua: Hôm nay ghi "Đã hết các kì thi năm nay." (Phiên UX32)
  const yearOver = (grade) => { const l = Store.events(grade).filter((e) => e.kind !== "moc"); return l.length > 0 && l.every(isPast); };
  const pctR = (r) => { const [a, b] = rtOf(r); return b ? (a / b) * 100 : 0; }; // tỉ lệ đúng (0–100, chưa làm tròn) của một kết quả
  /* Tên ngắn (Phiên UX22): "<môn> · <chữ trên nút của bài đó ở tab Bài ôn>" (bankLabels); đề thi thử "<môn> · Đề thi thử N"; đề theo đề của
     Sở "Toán · Theo đề Hà Nội 2026" (Phiên K6); bài ôn dạng trang và tên tự đặt (không bắt đầu bằng môn và khối): nguyên tên. bks: các đề
     của nhóm (examItems), full: mọi đề của khối, đề không thuộc kì chưa qua nào ("Toán · Cuối kì I · Đề 1"). */
  function shortName(x, bks, full) {
    if (x.path) return x.title;
    const row = bks.filter((b) => subjOf(b) === subjOf(x) && !deptOf(b) === !deptOf(x)), lb = bankLabels(row, full)[row.indexOf(x)], nm = bankName(x); // hai dòng của bankRows
    if (!lb || lb === nm || !x.subject) return nm;
    return x.subject + " · " + (scoredBank(x) ? lb.replace(/^Đề (\d+)$/, "Đề thi thử $1") : lb);
  }
  /* Hàng chủ đề của một kì theo thứ tự gợi ý của Hôm nay (Phiên UX23b; tp: topicsOf): [{ y, k, subject, st }] (y: dòng của topicsOf, st:
     topicState), mỗi chủ đề một lần:
     1. chủ đề có lượt dừng giữa chừng trong 7 ngày (st.part: lượt gần nhất là lượt dừng), mới nhất trước;
     2. rồi xoay vòng các môn: môn lâu chưa ôn chủ đề nhất trước (lượt "Ôn chủ đề" gần nhất của môn đó, mọi kì, cả lượt dừng; môn chưa ôn lần
        nào đứng đầu theo thứ tự môn của kì), mỗi lượt lấy một chủ đề của mỗi môn. Trong một môn: chủ đề chưa ôn (không có lượt làm hết) theo
        thứ tự sách (thứ tự của topicsOf: ma trận đề trộn, danh mục), rồi chủ đề có lượt làm hết gần nhất đúng dưới 80% (thấp nhất trước),
        rồi chủ đề lâu chưa ôn nhất.
     Chủ đề từ Quiz.TOPIC_N (10) câu đứng trước mọi chủ đề 5–9 câu, thứ tự trong mỗi nhóm như trên (Phiên UX29, X85): kì không có chủ đề nào
     từ 10 câu thì đầu hàng mới là chủ đề 5–9 câu; chủ đề dưới 5 câu không vào hàng (topicsOf).
     Đầu hàng là chủ đề gợi ý (todayPick), ba chủ đề đầu là "Chủ đề nên ôn tiếp: …" của báo cáo tuần (weekTips), và là chủ đề của nút "Ôn
     tiếp" khi môn vừa ôn đã hết chủ đề chưa ôn (nextTopicOf; Phiên UX30). */
  function topicQueue(s, results, tp) {
    const now = Date.now(), seen = new Set(), out = [], at = (r) => new Date(r.at).getTime();
    const subs = tp.filter((x) => x.list.length).map((x, i) => {
      const pre = "chu-de:" + +s.grade + ":" + x.code + ":";
      const last = results.reduce((m, r) => (!isSelf(r) && String(r.refId || "").startsWith(pre) ? Math.max(m, at(r)) : m), -Infinity);
      const sts = x.list.map((y, k) => ({ y, k, subject: x.subject, st: topicState(results, y.ref) })), f = (z) => z.st.full;
      const cand = sts.filter((z) => !f(z)).concat(
        sts.filter((z) => f(z) && pctR(f(z)) < 80).sort((a, b) => pctR(f(a)) - pctR(f(b)) || a.k - b.k),
        sts.filter((z) => f(z) && pctR(f(z)) >= 80).sort((a, b) => at(f(a)) - at(f(b)) || a.k - b.k));
      return { i, last, sts, cand };
    }).sort((a, b) => (a.last === b.last ? a.i - b.i : a.last - b.last));
    const push = (z) => { if (!seen.has(z.y.ref)) { seen.add(z.y.ref); out.push(z); } };
    subs.flatMap((x) => x.sts).filter((z) => z.st.part && now - at(z.st.part) <= 7 * DAY).sort((a, b) => at(b.st.part) - at(a.st.part)).forEach(push);
    for (let k = 0, more = true; more; k++) { more = false; subs.forEach((x) => { if (x.cand[k]) { more = true; push(x.cand[k]); } }); }
    const big = (z) => z.y.n >= Quiz.TOPIC_N;
    return out.filter(big).concat(out.filter((z) => !big(z)));
  }
  /* Chủ đề kế tiếp sau một lượt "Ôn chủ đề" làm hết (Phiên UX30, X100; opts.nextTopic của Quiz.run, gọi sau khi đã lưu lượt đó): { href, t,
     lang? } cho nút "Ôn tiếp: <chủ đề>" (#qzNext) ở màn kết quả, null khi không còn chủ đề nào khác. ref: mã đề của chủ đề vừa ôn.
     - Cùng môn: chủ đề chưa ôn (không có lượt làm hết) đầu tiên đứng sau chủ đề vừa ôn trong kì, hết thì quay lại từ đầu môn. Kì: kì của bài
       chính Hôm nay nếu có chủ đề này, không thì kì chưa qua đầu tiên có nó (không tính kì IOE), không kì nào có (nhóm học kì ở tab Bài
       ôn) thì mọi đề của khối. Tính cả môn con không học ("Môn khác") và chủ đề ít câu (mở từ tab Kết quả).
     - Môn đã ôn hết: đầu hàng topicQueue của kì đó như Hôm nay, tên kèm môn ("Toán · Làm tròn số"; lang "vi": ở màn kết quả tiếng Anh thì tên
       vẫn là tiếng Việt). */
  function nextTopicOf(s, ref) {
    const g = s.grade, res = Store.resultsFor(s.id), ev = todayPick(s, res).ev, go = (y, t, more) => Object.assign({ href: y.href + "?cach=on-luyen", t }, more);
    const evs = Store.events(g).filter((e) => e.kind !== "moc" && e.kind !== "ioe" && !isPast(e));
    for (const e of [ev].concat(evs.filter((x) => !ev || x.id !== ev.id), null)) {
      const it = examItems(e, g, null, s), x = topicsOf(e, g, { bks: it.bks.concat(it.other) }).find((z) => z.list.concat(z.few).some((y) => y.ref === ref));
      if (!x) continue;
      const i = x.list.findIndex((y) => y.ref === ref), y = x.list.slice(i + 1).concat(x.list.slice(0, Math.max(i, 0))).find((z) => !topicState(res, z.ref).full);
      if (y) return go(y, y.t);
      break;
    }
    const z = topicQueue(s, res, topicsOf(ev, g, examItems(ev, g, null, s))).find((q) => q.y.ref !== ref);
    return z ? go(z.y, z.subject + " · " + z.y.t, { lang: "vi" }) : null;
  }
  /* Chủ đề gợi ý (một mục của topicQueue) thành bài của thẻ Hôm nay: lí do và ghi chú theo lượt gần nhất của chủ đề đó: dừng giữa chừng ("Lần
     trước bạn dừng ở câu 4. Ôn lại 10 câu, xem đáp án sau mỗi câu." · "lần trước dừng ở câu 4"), chưa ôn ("10 câu, bạn chưa ôn chủ đề này."
     · "bạn chưa ôn"), đúng dưới 80% ("Lần trước bạn đúng 6/10, ôn lại để chắc hơn." · "lần trước đúng 6/10"), còn lại ("Bạn ôn chủ đề này
     lâu nhất rồi, ôn lại để nhớ lâu." · "ôn lâu nhất rồi"). Chủ đề ít câu ghi số câu thật ("5 câu", y.n). over (yearOver, Phiên UX32): evTxt là
     "Đã hết các kì thi năm nay. ", chủ đề chưa ôn ghi "Ôn lại 10 câu để khỏi quên.". */
  function topicItem(z, evTxt, over) {
    const { y, st } = z, f = st.full, p = st.part, low = !!f && pctR(f) < 80, sc = f ? `${nf(f.r)}/${nf(f.t)}` : "";
    return { kind: "topic", id: y.ref, ref: y.ref, href: y.href, title: z.subject + " · " + y.t, subject: z.subject, t: y.t, n: y.n, minutes: 0,
      why: evTxt + (p ? `Lần trước bạn dừng ở câu ${p.t}. Ôn lại ${y.n} câu, xem đáp án sau mỗi câu.` : !f ? (over ? `Ôn lại ${y.n} câu để khỏi quên.` : `${y.n} câu, bạn chưa ôn chủ đề này.`)
        : low ? `Lần trước bạn đúng ${sc}, ôn lại để chắc hơn.` : "Bạn ôn chủ đề này lâu nhất rồi, ôn lại để nhớ lâu."),
      tip: p ? `lần trước dừng ở câu ${p.t}` : !f ? "bạn chưa ôn" : low ? `lần trước đúng ${sc}` : "ôn lâu nhất rồi" };
  }
  /* Các môn của một kì có đề làm như thi (đề có số phút, không phải đề tính điểm: đề thi thử, đề theo đề của Sở), theo thứ tự môn của
     examItems (ô "Môn thi" của kì, rồi lịch thi của khối): [{ subject, test, last, due }]. test: đề trộn của môn, không có thì đề cố định
     chưa làm đầu tiên (làm hết thì đề làm lâu nhất); last: { at, p, txt } của lượt gần nhất của môn trong kì (p: tỉ lệ đúng 0–100, txt: chữ sau
     "lần gần nhất "), null khi chưa có: lượt làm như thi (mode "exam") một đề không tính điểm ("đúng 64%"), hoặc lượt làm đề theo đề của Sở của
     môn đó, kể cả chỉ có điểm tự chấm, trừ lượt dừng giữa chừng (lastScored: "9,5/10 (tự chấm)"; Phiên UX31, X108); due: chưa có lượt nào trong
     NEAR ngày. Kì chỉ có đề tính điểm: rỗng. Đề nên làm (examNext): môn due đầu tiên, môn nào cũng đã làm thì môn có lượt gần nhất đúng thấp
     nhất. Dùng chung cho bài chính, dòng "Làm thêm" của Hôm nay (nearPick) và gợi ý "Sắp thi: …" của báo cáo tuần (weekTips; Phiên UX30, X97). */
  function examRows(it, results) {
    const now = Date.now(), subs = new Map(), so = new Map(), at = (r) => new Date(r.at).getTime(), put = (m, b) => { const k = subjOf(b); m.set(k, (m.get(k) || []).concat(b)); };
    it.bks.forEach((b) => { if (deptOf(b)) put(so, b); else if (+b.minutes > 0 && !scoredBank(b)) put(subs, b); });
    const latest = (f) => results.filter(f).sort((a, b) => at(b) - at(a))[0] || null;
    return [...subs].map(([subject, list]) => {
      const ids = new Set(list.map((b) => b.id)), fixed = list.filter((b) => !b.pool), did = (b) => latest((r) => r.refId === b.id && !isPart(r));
      const test = list.find((b) => b.pool) || fixed.find((b) => !did(b)) || fixed.slice().sort((a, b) => at(did(a)) - at(did(b)))[0];
      const exam = latest((r) => r.mode === "exam" && ids.has(r.refId)), dept = lastScored(results, new Set((so.get(subject) || []).map((b) => b.id)));
      const last = exam && (!dept || at(exam) >= dept.at) ? { at: at(exam), p: pctR(exam), txt: `đúng ${Math.round(pctR(exam))}%` } : dept;
      return { subject, test, last, due: !last || now - last.at > NEAR * DAY };
    });
  }
  const examNext = (rows) => rows.find((x) => x.due) || rows.slice().sort((a, b) => a.last.p - b.last.p)[0] || null;
  /* Đề làm như thi khi gần thi (Phiên UX23b): đề của môn examNext; kì không có đề nào như vậy thì null (thẻ là chủ đề). Lí do: "Gần thi rồi:
     làm một đề như thi, 25 câu, 40 phút. Câu bạn chưa gặp được hỏi trước." (đề cố định bỏ câu cuối; kì đang diễn ra: "Làm một đề như thi, …"). */
  function nearPick(ev, it, results, evTxt) {
    const row = examNext(examRows(it, results));
    if (!row) return null;
    const b = row.test;
    return { kind: "bank", near: true, id: b.id, href: "#/quiz/" + b.id, title: shortName(b, it.bks, false), n: qCount(b), minutes: +b.minutes, tip: "gần thi",
      why: evTxt + `${status(ev) === "now" ? "Làm" : "Gần thi rồi: làm"} một đề như thi, ${qCount(b)} câu, ${b.minutes} phút.` + (b.pool ? " Câu bạn chưa gặp được hỏi trước." : "") };
  }
  /* Bài chính như Phiên UX22 (kì không có chủ đề; gần kì chỉ có đề thi thử), theo thứ tự của examItems (Phiên UX15, X50: bài ôn dạng trang
     thường, rồi đề cố định theo môn thi của kì; không lấy bài ôn IOE: L54): bài chưa làm đầu tiên, rồi bài có tỉ lệ đúng thấp nhất (dưới 90%),
     rồi Đề trộn, rồi bài đầu. Lí do (chữ theo bảng từ, Phiên UX29, X89): "Đề này 25 câu, bạn chưa làm." (bài ôn dạng trang "Bộ ôn này bạn
     chưa làm." và intro của bài trong data/modules.js), "Lần trước bạn đúng 64%, làm lại để lên điểm.", "Mỗi lần 25 câu khác, câu bạn hay sai
     được hỏi lại.", "Bạn đã làm tốt cả kì này, làm lại một bài để nhớ lâu hơn.". kind: "bank" (thẻ có Ôn luyện, Làm như thi), "mock" (đề tính
     điểm; dept: đề theo đề của Sở, nút "Mở đề"), "mod". */
  function ux22Pick(it, results, evTxt, full) {
    const did = (x) => results.filter((r) => r.refId === x.id && !isPart(r)); // lượt dừng giữa chừng: coi như chưa làm (Phiên UX16)
    const pctOf = (x) => { const [r, t] = sumRT(graded(did(x))); return t ? pct(r, t) : null; };
    const fixed = it.bks.filter((b) => !b.pool), pools = it.bks.filter((b) => b.pool), list = it.mods.concat(fixed); // không lấy it.ioe (L54)
    const item = (x, why, tip) => ({ id: x.id, href: (x.path ? "#/play/" : "#/quiz/") + x.id, title: shortName(x, it.bks, full), why: evTxt + why, tip: tip || "",
      n: x.path ? 0 : qCount(x), minutes: x.path ? 0 : +x.minutes || 0, kind: x.path ? "mod" : scoredBank(x) ? "mock" : "bank", dept: !!deptOf(x) });
    const undone = list.find((x) => !did(x).length);
    if (undone) return item(undone, undone.path ? "Bộ ôn này bạn chưa làm." + (undone.intro ? " " + undone.intro : "") : `Đề này ${qCount(undone)} câu, bạn chưa làm.`, "bạn chưa làm");
    if (!list.length && !pools.length) return null;
    const low = list.map((x) => [x, pctOf(x)]).filter(([, p]) => p != null).sort((a, b) => a[1] - b[1])[0];
    if (low && low[1] < 90) return item(low[0], `Lần trước bạn đúng ${low[1]}%, làm lại để lên điểm.`, `lần trước đúng ${low[1]}%`);
    if (pools.length) return item(pools[0], `Mỗi lần ${qCount(pools[0])} câu khác, câu bạn hay sai được hỏi lại.`, `mỗi lần ${qCount(pools[0])} câu khác`);
    return item(list[0], "Bạn đã làm tốt cả kì này, làm lại một bài để nhớ lâu hơn.");
  }
  function todayPick(s, results) {
    const ev = practiceEvent(s), it = examItems(ev, s.grade, null, s), over = !ev && yearOver(s.grade), evTxt = over ? "Đã hết các kì thi năm nay. " : evNote(ev), list = Resume.list(s.id); // chỉ môn của con (UX20)
    const live = Object.fromEntries(list.map(([id, x]) => { const mk = marksOf(x); return [id, mk ? Object.assign({ mark: true }, mk) : { k: resumeDone(x), n: x.keys.length }]; }));
    const r = resumePick(s, list);
    const q = topicQueue(s, results, topicsOf(ev, s.grade, it)), topic = q.length ? topicItem(q[0], evTxt, over) : null;
    if (r) return r.topic ? { ev: r.ev, main: r, topic: r.topic, live } : { ev, main: r, topic, live };
    if (!topic) return { ev, main: ux22Pick(it, results, evTxt, !ev), topic: null, live };
    const main = isNear(ev) ? (scoredOnly(it) ? ux22Pick(it, results, evTxt, false) : nearPick(ev, it, results, evTxt)) : null;
    return { ev, main: main || topic, topic, live };
  }
  /* Lượt dở thành bài chính của Hôm nay (Phiên UX16, X52; khung U3): lượt lưu gần nhất (list: Resume.list) của một đề của khối con (đề có
     sẵn, đề tự soạn, đề trộn) hay một chủ đề trong danh mục (SEED_TOPICS); lượt của đề, chủ đề không còn thì bỏ qua. { kind: "resume", id,
     ref?, href, go, title, k, n, paper, minutes, why, tip, ev, topic? }: title là tên ngắn ("Toán · Đề 3", "Tiếng Việt · Danh từ"); k/n: số câu đã
     làm trên số câu của lượt; minutes: số phút còn lại khi làm như thi (0: ôn luyện); go: vào thẳng câu đang mở (?cach=tiep); why: "Bạn đang
     làm dở: 6/25 câu, còn 38 phút." (ôn luyện: "… 3/10 câu."; paper, lượt ở trang cả đề: "Bạn đang làm đề ra giấy, còn 120 phút.";
     mark, lượt đã nộp đang tự chấm: "Bạn đã nộp bài, còn 2/7 bài chưa chấm.", nút "Chấm tiếp"; Phiên 9af, L60);
     ev: kì của nhóm có nút vàng ở tab Bài ôn (kì thường chưa qua đầu tiên có đề, chủ đề đó; không có thì null: nhóm kì đã qua, học kì, "Đề
     khác" có đề, chủ đề đó; Phiên UX32); lượt của chủ đề có thêm ref và topic (dòng chủ đề tô vàng, như topicItem); chủ đề ít câu không có
     dòng riêng nên không có topic, tab Bài ôn vẫn tô vàng chủ đề đầu hàng (Phiên UX29, X85). */
  function resumePick(s, list) {
    const g = +s.grade, evs = Store.events(g).filter((e) => e.kind !== "moc" && status(e) !== "past");
    const evOf = (has) => evs.find((e) => e.kind !== "ioe" && has(e)) || evs.find(has) || null;
    for (const [id, x] of list) {
      const k = resumeDone(x), n = x.keys.length, m = /^chu-de:(\d+):([a-z]+):/.exec(id);
      let it = null;
      if (m) {
        const code = m[2], f = +m[1] === g ? Store.banks(g).find((b) => b.seed && b.file && fileCode(b.file) === code) : null;
        const row = f && (SEED_TOPICS[f.file] || []).find((y) => topicRef(g, code, y[0]) === id);
        if (!row) continue;
        const href = topicHref(g, code, row[0]), title = f.subject + " · " + row[0];
        it = { ref: id, href, title, minutes: 0, ev: evOf((e) => topicsOf(e, g).some((z) => z.list.concat(z.few).some((y) => y.ref === id))),
          topic: row[1] < Quiz.TOPIC_MIN ? null : { kind: "topic", id, ref: id, href, title, subject: f.subject, t: row[0], n: Math.min(Quiz.TOPIC_N, row[1]), minutes: 0, why: "", tip: "" } };
      } else {
        const b = Store.bank(id);
        if (!b || +b.grade !== g) continue;
        // shortName tìm đề trong danh sách theo đối tượng (Store.banks dựng đối tượng mới mỗi lần gọi): lấy đề từ chính danh sách đó
        const ev = evOf((e) => examItems(e, g).bks.some((y) => y.id === id)), bks = ev ? examItems(ev, g).bks : Store.banks(g);
        it = { href: "#/quiz/" + id, title: shortName(bks.find((y) => y.id === id) || b, bks, !ev), minutes: resumeMin(x, b), ev };
      }
      // lượt đã nộp, đang tự chấm (Phiên 9af, L60): "Bạn đã nộp bài, còn 2/7 bài chưa chấm."; k/n là số bài đã chấm trên số bài
      const mk = marksOf(x);
      if (mk) return Object.assign(it, { kind: "resume", id, go: it.href + "?cach=tiep", mark: true, k: mk.k, n: mk.n, paper: false, minutes: 0, tip: "đang chấm dở", why: Quiz.TXT.vi.appMarkNote(mk.k, mk.n) });
      // lượt ở trang cả đề (all: true; đề làm ra giấy, Phiên UX18b, X77): "Bạn đang làm đề ra giấy, còn 120 phút." (không đếm câu; Hôm nay
      // là chữ tiếng Việt: cột vi của Quiz.TXT, như thẻ #qResume)
      const paper = x.all === true;
      return Object.assign(it, { kind: "resume", id, go: it.href + "?cach=tiep", k, n, paper, tip: "đang làm dở",
        why: paper ? Quiz.TXT.vi.appResumePaper(it.minutes) : `Bạn đang làm dở: ${k}/${n} câu${it.minutes ? `, còn ${it.minutes} phút` : ""}.` });
    }
    return null;
  }
  /* Huy hiệu (phần thưởng nhẹ, không có bảng xếp hạng): chuỗi 3, 7, 14 ngày ôn (chuỗi dài nhất từ trước đến nay, tính từ kết quả
     đã lưu, nên không mất khi chuỗi đứt) và "Hết bài ôn" của một kì thi (Phiên UX22, X65; trước đó "Hết đề"; mã exam:<mã kì thi> giữ
     nguyên): kì có chủ đề thì ôn hết chủ đề hoặc làm hết đề của kì (Phiên UX23b, X67; examProg), kì không có chủ đề thì mọi bài ôn dạng
     trang và đề cố định của kì, của khối học sinh, đã làm ít nhất một lần (progressOf); con đã có huy hiệu theo cách cũ vẫn giữ. Huy hiệu chưa ghi ở
     localStorage ontap_badges_v1 (theo mã học sinh) thì hiện dòng chúc mừng một lần. all: mọi kết quả của con (chuỗi ngày tính như
     thẻ chuỗi ngày ôn: counted). icon: tên biểu tượng nét (BADGE_ICO; Phiên UX26, X80: thay emoji 🏅, 🏆, 🎯): "award" huy chương ở
     huy hiệu chuỗi, "target" đích ở "Hết bài ôn". */
  const STREAKS = [3, 7, 14];
  function badges(s, all) {
    const best = bestStreak(counted(all));
    const out = STREAKS.map((n) => ({ id: "streak" + n, name: `Chuỗi ${n} ngày`, icon: "award", got: best >= n, n }));
    Store.events(s.grade).filter((e) => e.kind !== "moc").forEach((e) => {
      if (examProg(e, s, all).done) out.push({ id: "exam:" + e.id, name: `Hết bài ôn · ${e.title}`, icon: "target", got: true });
    });
    return out;
  }
  const Badges = (() => {
    const KEY = "ontap_badges_v1";
    let mem = {};
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : mem; } catch (e) { return mem; } };
    return {
      seen: (uid) => new Set(read()[uid] || []),
      mark(uid, ids) { const o = read(); o[uid] = ids; mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* chỉ giữ trong bộ nhớ */ } }
    };
  })();
  /* who: "bạn" ở trang của học sinh, "con" khi phụ huynh, quản trị xem hồ sơ của con.
     Chuỗi 0 ngày (Phiên UX24, X73; khung Q3): không có ngọn lửa (.fire) và số 0; dòng đậm cỡ thường (<b>, không .big) "Chưa có chuỗi ngày ôn"
     (con đã có kết quả: "Bắt đầu lại chuỗi ngày ôn"), dòng nhỏ "Ôn hôm nay là có chuỗi 1 ngày."; #goalTxt chỉ còn câu đầu (dòng nhỏ đã nhắc
     ôn hôm nay). Chuỗi từ 1 ngày: ngọn lửa, "3 ngày liền" như trước. Ngọn lửa (.fire) là biểu tượng nét P_FLAME 24px màu --sun (Phiên UX26, X80;
     trước đó emoji 🔥). */
  function streakPanel(results, who) {
    const st = streak(results), wk = weekRow(results), n = wk.filter((d) => d.on).length, today = wk.some((d) => d.today && d.on), w = who || "bạn";
    const goalTxt = n >= GOAL ? `Tuần này ${w} đã ôn đủ ${GOAL} ngày. Giỏi lắm!` : `Tuần này ${w} ôn ${n}/${GOAL} ngày.${today || !st ? "" : " Hôm nay làm một bài là thêm một ngày."}`;
    const head = st ? `<span class="fire" aria-hidden="true">${ICO(P_FLAME)}</span><div class="stack tight"><b class="big">${st} ngày liền</b><span class="small muted">Chuỗi ngày ôn</span></div>`
      : `<div class="stack tight"><b>${results.length ? "Bắt đầu lại chuỗi ngày ôn" : "Chưa có chuỗi ngày ôn"}</b><span class="small muted">Ôn hôm nay là có chuỗi 1 ngày.</span></div>`;
    return `<section class="panel streak" id="streak">
      <div class="row between"><div class="row" style="gap:8px">${head}</div>
        <span class="tag${n >= GOAL ? " ioe" : ""}">${n >= GOAL ? "Đạt mục tiêu tuần" : `Mục tiêu ${GOAL} ngày/tuần`}</span></div>
      <div class="week" role="list" aria-label="Các ngày trong tuần">${wk.map((d) => `<span class="wd${d.on ? " on" : ""}${d.today ? " now" : ""}${d.future ? " later" : ""}" role="listitem" aria-label="${d.name}: ${d.on ? "có ôn" : d.future ? "chưa tới" : "chưa ôn"}">${d.name}</span>`).join("")}</div>
      <p class="small" id="goalTxt">${goalTxt}</p></section>`;
  }
  /* Thẻ Huy hiệu (Phiên UX9, X39): tối đa hai mục tiêu kế tiếp (.bdg-list, mỗi mục .bdg: biểu tượng, tên, số hoặc dòng nhỏ, thanh 6px):
     1. "Hết bài ôn · <kì thi gần nhất có bài ôn>" (practiceEvent: không bao giờ là kì IOE, Phiên 9aa, L54; examProg), khi chưa đạt. Kì có chủ
        đề (Phiên UX23b, X67): không có số bên phải, dòng nhỏ span.small.muted.bdg-sub "Ôn 3/55 chủ đề hoặc làm 1/15 đề" (cùng số với tab Bài
        ôn), thanh theo phần lớn hơn của hai tỉ lệ. Kì không có chủ đề: số "3/5 bài" (progressOf; kì chỉ có đề thi thử "2/16 đề") như trước;
     2. huy hiệu chuỗi đầu tiên chưa có · "2/3 ngày" (chuỗi hiện tại trên số ngày của huy hiệu).
     Huy hiệu đã có ở hàng "Đã có:" (.bdg-got, span.badge.on); #badgeHint ghi cách đạt cả hai mục tiêu ("Ôn hết chủ đề hoặc làm hết đề của kì
     này là có “Hết bài ôn”."; kì không có chủ đề: "Làm thêm 2 bài của kì này là có “Hết bài ôn”.").
     Biểu tượng (Phiên UX26, X80; khung P1b): nét vẽ bằng ICO(), không emoji; mục tiêu 24px màu muted (.bdg-ic), chip "Đã có" 16px theo màu
     chữ, lời chúc mừng #newBadge mở đầu bằng huy chương 20px (không 🎉). */
  function badgePanel(s, all) {
    const results = counted(all), list = badges(s, all), cur = streak(results), today = weekRow(results).some((d) => d.today && d.on);
    const got = list.filter((b) => b.got), seen = Badges.seen(s.id), fresh = got.filter((b) => !seen.has(b.id));
    Badges.mark(s.id, got.map((b) => b.id));
    const goals = [], hints = [], ev = practiceEvent(s), ep = ev ? examProg(ev, s, all) : null;
    if (ep && ep.both && !ep.done) {
      const { t, x } = ep, side = x.total && x.done / x.total > t.done / t.total ? x : t, de = x.total ? ` hoặc làm ${x.done}/${x.total} đề` : "";
      goals.push({ icon: "target", name: `Hết bài ôn · ${ev.title}`, sub: `Ôn ${t.done}/${t.total} chủ đề${de}`,
        bar: progBar(side.done, side.total, `Đã ôn ${t.done} trên ${t.total} chủ đề` + (x.total ? `, đã làm ${x.done} trên ${x.total} đề` : "")) });
      hints.push(`Ôn hết chủ đề${x.total ? " hoặc làm hết đề" : ""} của kì này là có “Hết bài ôn”.`);
    } else if (ep && !ep.both && ep.old.total && !ep.done) {
      const pr = ep.old;
      goals.push({ icon: "target", name: `Hết bài ôn · ${ev.title}`, n: `${pr.done}/${pr.total} ${pr.unit}`, bar: progBar(pr.done, pr.total, `Đã làm ${pr.done} trên ${pr.total} ${pr.unit}`) });
      hints.push(`Làm thêm ${pr.total - pr.done} ${pr.unit} của kì này là có “Hết bài ôn”.`);
    }
    const nx = list.find((b) => b.n && !b.got);
    if (nx) {
      const left = nx.n - cur;
      goals.push({ icon: nx.icon, name: nx.name, n: `${cur}/${nx.n} ngày`, bar: progBar(cur, nx.n, `Đã ôn ${cur} trên ${nx.n} ngày liền`) });
      hints.unshift(left === 1 ? `Ôn ${today ? "thêm ngày mai" : "hôm nay"} là có “${nx.name}”.` : `Ôn ${left} ngày liền nữa là có “${nx.name}”.`);
    }
    return `<section class="panel" id="badges"><div class="label">Huy hiệu</div>
      ${fresh.length ? `<div class="fb ok" id="newBadge">${ICO(P_AWARD)}Bạn vừa nhận huy hiệu ${fresh.map((b) => `“${esc(b.name)}”`).join(", ")}!</div>` : ""}
      ${goals.length ? `<div class="bdg-list">${goals.map((g) => `<div class="bdg"><span class="bdg-ic" aria-hidden="true">${ICO(BADGE_ICO[g.icon])}</span><span class="grow"><span class="bdg-top"><b>${nb(esc(g.name))}</b>${g.n ? `<span class="bdg-n">${g.n}</span>` : ""}</span>${g.sub ? `<span class="small muted bdg-sub">${g.sub}</span>` : ""}${g.bar}</span></div>`).join("")}</div>` : ""}
      ${got.length ? `<div class="bdg-got"><span class="small muted">Đã có:</span>${got.map((b) => `<span class="badge on" aria-label="${esc(b.name)}: đã đạt">${ICO(BADGE_ICO[b.icon])}${nb(esc(b.name))}</span>`).join("")}</div>` : ""}
      ${hints.length ? `<p class="small muted" id="badgeHint">${hints.join(" ")}</p>` : ""}</section>`;
  }
  /* Thẻ bài chính (Phiên UX22, X62, X63; UX23b, X66, X67): nhãn "Hôm nay ôn gì?", tên ngắn (h1), một dòng lí do (why), rồi các nút ngay trên
     thẻ (goModes, div.go-modes; một chính, một phụ, một thứ ba); chạm là vào câu 1 (?cach=on-luyen|thi, quizScreen):
     - chủ đề (xa thi): nút chính a.btn.main.go#todayTopic (biểu tượng sách) "Ôn 10 câu" (chủ đề ít câu: "Ôn 5 câu"), dòng nhỏ "Xem đáp án sau
       mỗi câu", tới #/chu-de/…?cach=on-luyen; link thứ ba a.linkbtn#todayOther "Chọn chủ đề khác →" tới #/practice?cach=chu-de (trong thẻ
       xanh chữ màu on-acc). Nhóm "Bắt đầu ôn";
     - gần thi (main.near): nút chính a.btn.main.go#todayExam (đồng hồ) "Làm như thi · 40 phút", "Tính giờ, chấm điểm khi nộp bài", tới
       #/quiz/<mã>?cach=thi; nút phụ a.btn.ghost.go#todayTopic (sách) "Ôn chủ đề", dòng nhỏ "<môn> · <chủ đề>" (chủ đề gợi ý). Nhóm "Bắt đầu ôn";
     - đề thi thử: một nút chính "Mở đề thi thử" (#todayGo; đề theo đề của Sở: "Mở đề") tới màn mở đề (lời dặn dài, làm 90–120 phút: con đọc
       cấu trúc đề trước khi bấm giờ); bài ôn dạng trang (kì không có chủ đề): "Vào ôn" (#todayGo);
     - kì không có chủ đề (như UX22): nút chính "Ôn luyện" (#todayPractice), nút phụ "Làm như thi · N phút" (#todayExam; đề không có số phút
       thì không có). Nhóm "Chọn cách làm".
     - lượt dở (Phiên UX16, X52; khung U3): nút chính a.btn.main.go#todayResume (biểu tượng play) "Làm tiếp", dòng nhỏ "còn 38 phút" (làm như
       thi) hay "còn 7 câu" (ôn luyện), tới #/quiz/<mã>?cach=tiep (chủ đề: #/chu-de/…?cach=tiep); link thứ ba #todayOther như chủ đề. Nhóm
       "Làm tiếp". Thẻ lượt dở đứng trước cả thẻ đã ôn. Lượt đã nộp, đang tự chấm (Phiên 9af, L60): cùng nút đó, "Chấm tiếp", dòng nhỏ
       "còn 2 bài" (đã chấm đủ mọi bài: "chưa lưu điểm"), mở màn kết quả ở bài đang chấm.
     Hôm nay con đã làm bài (counted, không phải lượt dừng giữa chừng; từ 0:00; Phiên UX9, X40; UX16, X52; đề chỉ có tự luận đã tự chấm cũng
     tính: Phiên UX29, X96) thì thẻ là "Hôm nay bạn đã ôn xong." (#today.done: nền ok-soft, hình đại diện của chính con 64px, avatar(s, true);
     X61): số bài, số phút (như báo cáo tuần, weekStats), số câu đúng hôm nay (mọi kết quả hôm nay, cả lượt dừng giữa chừng); hôm nay có đề
     tính điểm thì thay bằng điểm của đề đó như thẻ kì thi lớn (lastScored): "đề thi thử 7/10", "đề thi thử 7,5/10 (tự chấm)", chưa tự chấm "đề
     thi thử 2,5/3 điểm phần app chấm"; đề theo đề của Sở (Phiên K6): "đề theo đề của Sở 7/10"; "Làm thêm: <tên ngắn> (<ghi chú>)."
     (gần thi: "Làm thêm: Toán · Đề trộn (gần thi)."); nút chính trên thành nút phụ (nút viền nền surface), nút phụ thành link (gần thi:
     a.linkbtn#todayTopic "Ôn chủ đề: Toán · Làm tròn số →"; như UX22: "Làm như thi · N phút →"); #todayOther vẫn là link; #todayGo là nút
     viền. Khối chưa có đề thì thẻ đầu là trang rỗng (noBanksBox). */
  const P_BOOK = '<path d="M4 5a2 2 0 0 1 2-2h6v16H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2z"/>', P_CLOCK = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
  const P_PLAY = '<path d="M7 5v14l11-7z"/>'; // "Làm tiếp" lượt dở (Phiên UX16): thẻ #qResume, nút #todayResume
  const P_TARGET = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'; // icon/target: kì thi lớn (UX19), "Hết bài ôn" (UX26)
  /* biểu tượng nét thay emoji (Phiên UX26, X80; đường vẽ của icon/flame, icon/award ở Figma): ngọn lửa của chuỗi ngày ôn, huy chương của
     huy hiệu chuỗi. BADGE_ICO: tên trong trường icon của huy hiệu (badges) → đường vẽ. */
  const P_FLAME = '<path d="M12 21a6 6 0 0 0 6-6c0-3.5-2.5-5.5-3.5-8.5-1.5 2-2.5 3-3.5 3 .5-2.5-.5-4.5-2-6.5 0 4-3 6.5-3 12a6 6 0 0 0 6 6z"/>';
  const P_AWARD = '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>';
  const BADGE_ICO = { award: P_AWARD, target: P_TARGET };
  /* Thẻ kì thi lớn (Phiên UX19, X57; khung Y1): section.panel.big-ex#bigExam ngay sau thẻ bài chính, chỉ để xem (không có nút, link: thẻ bài
     chính đã có một nút chính, một phụ, một thứ ba; đề thi thử ở tab Bài ôn, bên "Làm đề như thi"). Dòng đầu biểu tượng icon/target và
     "Thi tuyển sinh vào lớp 10 · còn 175 ngày" (đậm); dòng nhỏ "1/6/2027 (dự kiến) · Toán, Ngữ văn, Tiếng Anh" (ngày đầu kì; môn: môn thi
     của kì mà con học, studySet; thi tốt nghiệp khi con chưa chọn môn thi: "Toán, Ngữ văn và 2 môn tự chọn"; quá 4 môn: "A, B, C và N môn
     khác"); "Đề thi thử đã làm 0/16" (bigExam.pr), có điểm thì " · gần nhất 6,5/10" (bigExam.last, bigLast); thanh .bar 8px. big: bigExam(s, …). */
  function bigExamCard(s, big) {
    const { e, pr, last } = big, subs = evSubjs(e, s);
    const subTxt = isTnEv(e) && !tnSubj(s).length ? `${TN_MUST.join(", ")} và ${TN_MAX} môn tự chọn`
      : subs.length > 4 ? `${subs.slice(0, 3).join(", ")} và ${subs.length - 3} môn khác` : subs.join(", ");
    return `<section class="panel big-ex" id="bigExam" aria-labelledby="bigExamH">
      <div class="big-ex-head">${ICO(P_TARGET)}<b id="bigExamH">${nb(esc(e.title) + " · " + whenTxt(e))}</b></div>
      <span class="small muted">${nb(esc(dmy(e.start) + (e.tentative ? " (dự kiến)" : "") + (subTxt ? " · " + subTxt : "")))}</span>
      <span class="small" id="bigExamProg">${nb(`Đề thi thử đã làm ${pr.done}/${pr.total}` + (last ? " · gần nhất " + esc(last) : ""))}</span>
      ${progBar(pr.done, pr.total, `Đã làm ${pr.done} trên ${pr.total} đề thi thử`)}</section>`;
  }
  function goModes(pk, done) {
    const m = pk.main, tp = pk.topic;
    if (m.kind === "mod" || m.kind === "mock") return `<a class="btn ${done ? "ghost" : "main lg"}" id="todayGo" href="${esc(m.href)}">${m.kind === "mod" ? "Vào ôn" : m.dept ? "Mở đề" : "Mở đề thi thử"}</a>`;
    const btn = (id, cls, href, ic, head, note) => `<a class="btn ${cls} go" id="${id}" href="${esc(href)}">${ICO(ic)}<span class="grow"><b>${head}</b> <small>${note}</small></span></a>`;
    const group = (label, html) => `<div class="go-modes" role="group" aria-label="${label}">${html}</div>`;
    const on = (x) => x.href + "?cach=on-luyen", href = (c) => `#/quiz/${m.id}?cach=${c}`, exam = nb(`Làm như thi · ${m.minutes} phút`);
    const goOn = m.mark ? Quiz.TXT.vi.appMark : "Làm tiếp"; // lượt đã nộp, đang tự chấm: "Chấm tiếp" (Phiên 9af, L60)
    if (m.kind === "resume") return group(goOn, btn("todayResume", "main", m.go, P_PLAY, goOn, m.mark ? (m.k < m.n ? `còn ${m.n - m.k} bài` : "chưa lưu điểm") : m.minutes ? `còn ${m.minutes} phút` : m.paper ? "làm ra giấy" : `còn ${m.n - m.k} câu`)
      + `<a class="linkbtn" id="todayOther" href="#/practice?cach=chu-de">Chọn chủ đề khác →</a>`);
    if (m.kind === "topic") return group("Bắt đầu ôn", btn("todayTopic", done ? "ghost" : "main", on(m), P_BOOK, `Ôn ${m.n} câu`, "Xem đáp án sau mỗi câu")
      + `<a class="linkbtn" id="todayOther" href="#/practice?cach=chu-de">Chọn chủ đề khác →</a>`);
    if (m.near) return group("Bắt đầu ôn", btn("todayExam", done ? "ghost" : "main", href("thi"), P_CLOCK, exam, "Tính giờ, chấm điểm khi nộp bài")
      + (!tp ? "" : done ? `<a class="linkbtn" id="todayTopic" href="${esc(on(tp))}">${nb(esc("Ôn chủ đề: " + tp.title + " →"))}</a>` : btn("todayTopic", "ghost", on(tp), P_BOOK, "Ôn chủ đề", nb(esc(tp.title)))));
    return group("Chọn cách làm", btn("todayPractice", done ? "ghost" : "main", href("on-luyen"), P_BOOK, "Ôn luyện", "Xem đáp án sau mỗi câu") + (!m.minutes ? ""
      : done ? `<a class="linkbtn" id="todayExam" href="${esc(href("thi"))}">${nb(exam + " →")}</a>` : btn("todayExam", "ghost", href("thi"), P_CLOCK, exam, "Tính giờ, chấm điểm khi nộp bài")));
  }
  function renderToday(s) {
    const all = Store.resultsFor(s.id), results = counted(all), t = today0(), pk = todayPick(s, all), main = pk.main;
    const todayAll = all.filter((r) => new Date(r.at) >= t), today = counted(todayAll), st = weekStats(today);
    const sc = lastScored(todayAll, new Set(todayAll.map((r) => r.refId).filter(scaleOf))); // điểm đề tính điểm hôm nay (Phiên UX29, X96)
    const score = sc ? ` · ${deptId(sc.id) ? "đề theo đề của Sở" : "đề thi thử"} ${sc.txt}` : !st.t ? "" : today.some(scoredRes) ? ` · đúng ${pct(st.r, st.t)}%` : ` · đúng ${nf(st.r)}/${nf(st.t)} câu`;
    const did = main && main.kind !== "resume" && today.some((r) => !isPart(r)); // lượt dở, lượt dừng giữa chừng: chưa ôn xong (UX16)
    const card = !main ? noBanksBox("today", s.grade)
      : did ? `<section class="hero today done" id="today">
        <div class="done-head">${avatar(s, true)}<div class="stack tight"><span class="label">Hôm nay</span><h1>Hôm nay bạn đã ôn xong.</h1></div></div>
        <p id="todayDone">Hôm nay: ${st.n} bài${st.mins ? ` · ${st.mins} phút` : ""}${score}. Nghỉ một chút, hoặc làm thêm một bài nếu muốn.</p>
        <p class="small done-tip">${nb(`Làm thêm: ${esc(main.title)}${main.tip ? ` (${esc(main.tip)})` : ""}.`)}</p>
        ${goModes(pk, true)}</section>`
      : `<section class="hero today" id="today"><span class="label">Hôm nay ôn gì?</span>
        <h1>${nb(esc(main.title))}</h1><p>${esc(main.why)}</p>
        ${goModes(pk, false)}</section>`;
    // kì thi lớn (Phiên UX19, X57): không có thẻ khi kì đó là kì của bài chính (lượt dở của một đề: kì của đề đó, resumePick)
    const big = main ? bigExam(s, all) : null, mainEv = main && main.kind === "resume" ? main.ev : pk.ev;
    view.innerHTML = `<div class="stack">
      <div><h2>Chào ${esc(s.name)}! ${avIn(s.avatar)}</h2><span class="muted">${WDL[t.getDay()]} ${dm(isoDay(t))} · ${esc(gradeTxt(s))}</span></div>
      ${fixedNote(s)}
      ${unsentBar(s.id)}
      ${s.locked ? `<div class="notice">Hồ sơ này đang khóa vì tài khoản có nhiều hồ sơ con hơn gói hiện tại cho phép. Vẫn xem được kết quả cũ, bài làm mới chưa được lưu.</div>` : ""}
      ${card}
      ${big && !(mainEv && mainEv.id === big.e.id) ? bigExamCard(s, big) : ""}
      ${streakPanel(results)}
      ${badgePanel(s, all)}
    </div>`;
    wireGo(); wireUnsent(s.id);
  }
  /* Câu con báo đã được sửa (bản đám mây, Phiên UX28, X84; khung M4): sau lời chào của Hôm nay, div.fb.ok#fixedNote "Câu bạn báo ở <tên
     đề> đã được sửa. Cảm ơn bạn!" (nhiều câu: "N câu bạn báo đã được sửa. Cảm ơn bạn!") cho các câu con báo có status fixed, có statusAt
     (máy chủ chưa chạy supabase/cap-nhat-ux28.sql thì không có) mà máy này chưa báo. Hiện một lần mỗi máy: lần vẽ đầu ghi các câu vào
     FixedSeen (localStorage ontap_fixed_seen_v1: { <mã con>: [mã báo cáo] }); vẽ lại khi trang Hôm nay đang có dòng này (dữ liệu đổi) thì
     vẫn hiện, rời trang hay mở lại app thì thôi. Câu "Giữ nguyên" không báo cho con. */
  const FixedSeen = (() => {
    const KEY = "ontap_fixed_seen_v1";
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
    return {
      has: (uid, id) => { const l = read()[uid]; return Array.isArray(l) && l.includes(id); },
      add: (uid, ids) => { try { const o = read(), l = Array.isArray(o[uid]) ? o[uid] : []; o[uid] = l.concat(ids.filter((x) => !l.includes(x))).slice(-500); localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* không ghi được: lần sau báo lại */ } }
    };
  })();
  let fixedNow = null; // { uid, ids }: câu đang báo ở trang Hôm nay đang mở
  function fixedNote(s) {
    if (!Store.cloud) return "";
    const keep = fixedNow && fixedNow.uid === s.id && $("#fixedNote") ? fixedNow.ids : [];
    const fresh = Store.reports().filter((r) => r.userId === s.id && r.status === "fixed" && r.statusAt && !keep.includes(r.id) && !FixedSeen.has(s.id, r.id)).map((r) => r.id);
    if (fresh.length) FixedSeen.add(s.id, fresh);
    const list = Store.reports().filter((r) => r.status === "fixed" && (keep.includes(r.id) || fresh.includes(r.id)));
    fixedNow = list.length ? { uid: s.id, ids: list.map((r) => r.id) } : null;
    if (!list.length) return "";
    const b = list.length === 1 && Store.bank(list[0].bankId);
    return `<div class="fb ok" id="fixedNote">${list.length > 1 ? `${list.length} câu bạn báo đã được sửa.` : b ? `Câu bạn báo ở ${nb(esc(bankName(b)))} đã được sửa.` : "Câu bạn báo đã được sửa."} Cảm ơn bạn!</div>`;
  }
  /* Tab Bài ôn: hai cách ôn (Phiên UX23a): ôn theo chủ đề hay làm đề như thi (practiceView); một nút vàng là bài chính của Hôm nay
     (todayPick, X64). ?cach=chu-de|thi: mở sẵn bên đó; ?ki=<mã kì thi>: mở sẵn và cuộn tới nhóm đó. */
  function renderPractice(s, query) {
    practiceView(s, true, query, `${subjHint(s)}<div><h1 class="as-h2">Bài ôn lớp ${s.grade}</h1></div>`);
    const no = $("#subjHintNo");
    if (no) no.onclick = () => {
      SubjHint.hide(s.id); $("#subjHint").remove();
      const f = $("#pMode [aria-pressed='true']"); if (f) f.focus();
    };
  }
  /* Dòng nhắc chọn môn (Phiên UX20, X59; khung V3): đầu tab Bài ôn của con khối 10–12 chưa chọn môn lựa chọn (canPickSubj, optSubj).
     div.notice#subjHint: "Bạn học 8 môn? …", link a.linkbtn "Chọn môn →" tới #/account?muc=mon (trang Tài khoản cuộn tới #subjBox), nút
     button.linkbtn.muted#subjHintNo "Thôi" ẩn dòng trên máy này, theo mã học sinh (localStorage ontap_subj_hint_v1: { <mã>: 1 }). */
  const SubjHint = (() => {
    const KEY = "ontap_subj_hint_v1";
    let mem = {};
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : mem; } catch (e) { return mem; } };
    return {
      off: (uid) => !!read()[uid],
      hide(uid) { const o = read(); o[uid] = 1; mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* chỉ giữ trong bộ nhớ */ } }
    };
  })();
  const subjHint = (s) => (canPickSubj(s) && !optSubj(s).length && !SubjHint.off(s.id) ? `<div class="notice" id="subjHint"><p>Bạn học 8 môn? Chọn môn để danh sách gọn hơn.</p>
      <div class="row"><a class="linkbtn" href="#/account?muc=mon">Chọn môn →</a><button type="button" class="linkbtn muted" id="subjHintNo" aria-label="Thôi, ẩn lời nhắc chọn môn">Thôi</button></div></div>` : "");
  /* Tab Kết quả: ba ô số liệu, theo môn, chủ đề hay sai, 30 bài gần nhất. Chưa có bài nào thì chỉ có trang rỗng (X40) với nút
     "Làm bài đầu tiên" tới bài chính của Hôm nay (khối chưa có đề thì không có nút). */
  function renderResults(s) {
    const all = Store.resultsFor(s.id), results = graded(all);
    if (!all.length) {
      const main = todayPick(s, all).main;
      view.innerHTML = `<div class="stack"><div><h1 class="as-h2">Kết quả của bạn</h1></div>
        ${emptyBox("noResults", "hai-cau-kinh", "Chưa có bài nào", "Làm bài đầu tiên nhé. Điểm, môn và chủ đề hay sai sẽ hiện ở đây.", main ? `<a class="btn main" id="firstGo" href="${main.href}">Làm bài đầu tiên</a>` : "")}</div>`;
      return;
    }
    view.innerHTML = `<div class="stack"><div><h1 class="as-h2">Kết quả của bạn</h1><span class="muted">${all.length} bài đã làm</span></div>
      ${statsRow(counted(all))}
      ${subjectPanel(results)}
      ${weakPanel(s, results)}
      <section class="sec" id="allResults"><h2>Bài đã làm</h2>${resultsList(all.slice(0, 30))}${all.length > 30 ? `<p class="small muted">Chỉ hiện 30 bài gần nhất.</p>` : ""}</section></div>`;
    wireGo();
  }
  function resultsList(list) {
    if (!list.length) return `<div class="panel muted">Chưa có kết quả. Làm một bài ôn để bắt đầu.</div>`;
    // đề có tự luận (Phiên 9u, L47): dòng dưới tên ghi "phần app chấm", điểm "3/3 điểm", như phần tự chấm ghi "tự luận tự chấm", "7/7 điểm"
    return `<div class="list">${list.map((r) => `<div class="item"><div class="grow"><b>${nb(esc(resName(r) || "Bài ôn"))}</b><span class="small muted">${esc(ago(r.at))}${r.subject ? " · " + esc(r.subject) : ""}${r.mode === "exam" ? " · làm như thi" : r.mode === "part" ? " · dừng giữa chừng" : ""}${isSelf(r) ? " · tự luận tự chấm" : autoRes(r) ? " · phần app chấm" : ""}</span></div><b style="font-variant-numeric:tabular-nums">${ptsTxt(r)}</b></div>`).join("")}</div>`;
  }

  /* ================= BÁO CÁO TUẦN = HỒ SƠ CỦA CON =================
     Phụ huynh, quản trị mở từ thẻ của con (#/child/<mã>; #/report/<mã> là cùng trang, Phiên UX2). Tóm tắt 7 ngày gần nhất
     (hôm nay và 6 ngày trước), in được (@media print trong css/app.css). Đầu trang chỉ có hình, bên cạnh là tên con và dòng lớp
     (.rp-who; nhãn "OnUp · Báo cáo tuần · <tên gia đình>" chỉ hiện khi in). Ngay dưới là thanh chọn tuần (#rpWeek, Phiên UX12, X43):
     nút ‹ "Tuần trước", › "Tuần sau", ở giữa "Báo cáo <ngày> – <ngày>" và "7 ngày gần nhất" / "Tuần trước" / "3 tuần trước"; khi in
     chỉ còn chữ. Lịch thi của khối con là link "Xem cả năm" ở mục
     Kì thi sắp tới (#rpCal; mục này, gợi ý, tin nhắn không có kì IOE: Phiên 9aa, L54), danh sách bài ôn của con là link cuối mục
     Gợi ý ôn tuần sau (#rpPractice); bài làm trước tuần này thu gọn ở cuối (#rpOlder, không in; chỉ ở tuần này). Rồi khối "Tin nhắn sẽ gửi" (#rpMsg, không in; Phiên UX8): xem trước tin nhắn
     chữ thuần (reportMsg), nút chính "Gửi báo cáo" (#rpSend) và "Chép tin nhắn" (#rpCopy); nút phụ "In" (#rpPrint) ở hàng trên cùng.
     Chỉ đọc qua Store nên chạy như nhau ở bản trên máy và bản đám mây. */
  const MAX_SECS = 5400; // một lần làm quá 90 phút thường là quên đóng bài: chỉ tính 90 phút
  // số giây tính cho một lần làm; đề có giờ dài hơn 90 phút (đề thi thử 120 phút) thì tính tối đa bằng số phút của đề (Phiên UX29, X96)
  const secsOf = (x) => { const s = +x.s || 0, b = s > MAX_SECS && x.source === "bank" ? Store.bank(x.refId) : null; return Math.min(s, Math.max(MAX_SECS, b ? (+b.minutes || 0) * 60 : 0)); };
  /* Số liệu của các bài đã làm (list: counted): n số bài, days số ngày ôn, mins số phút; r, t (điểm trung bình, số câu đúng) chỉ của kết quả
     app chấm. */
  function weekStats(list) {
    const [r, t] = sumRT(graded(list));
    return { n: list.length, r, t, days: new Set(list.map((x) => isoDay(new Date(x.at)))).size, mins: Math.round(list.reduce((a, x) => a + secsOf(x), 0) / 60) };
  }
  /* Gợi ý dạng câu thường (chưa esc), tối đa 5 câu, việc cần làm trước đứng trước. Mỗi gợi ý { k, t, m }: t là câu ở mục Gợi ý ôn
     tuần sau; k là loại ("days" ngày ôn, "exam" kì thi gần nhất, "weak" môn đúng dưới 70%, "topics" chủ đề hay sai, "later" môn chưa ôn,
     làm như thi), để tin nhắn gửi báo cáo (reportMsg) bỏ gợi ý trùng với dòng đã có; m là câu dùng trong tin nhắn khi khác t
     (gợi ý ngày ôn bỏ câu đầu: số ngày ôn đã có ở dòng số bài); ms: các câu dùng trong tin nhắn, dài trước, tin nhắn lấy câu đầu tiên còn vừa
     MSG_MAX. Tuần không ôn: "Tuần sau bắt đầu lại nhẹ nhàng: …", con chưa có kết quả nào thì không có chữ "lại" (Phiên 9af, L65); gần thi
     (isNear) mà cả tuần chưa làm bài nào thì chỉ một câu khuyên "Mỗi ngày làm một đề của môn thi trước.", không có câu "Sắp thi: …", "Chủ đề
     nên ôn tiếp: …" ngay sau (Phiên UX31, X108).
     Kì thi là kì thường gần nhất (nextEvent). "Bài ôn chưa làm" chỉ có ở kì không còn chủ đề chưa ôn; "Bài ôn chưa làm", "Ôn tiếp", môn chưa
     ôn không tính bài ôn IOE (phần tự chọn, Phiên 9aa, L54). week, all: các bài đã làm (counted, có cả đề chỉ có tự luận: Phiên UX29, X96);
     tỉ lệ đúng chỉ tính kết quả app chấm.
     Gợi ý ôn gì, k "later", ngay sau gợi ý về kì thi (Phiên UX30, X97), theo lúc và cùng cách chọn với Hôm nay của con (kì practiceEvent, mọi
     kết quả của con):
     - gần thi (isNear), kì có đề làm như thi (examRows): "Sắp thi: mỗi môn làm ít nhất một đề như thi. Môn chưa làm: Toán, Tiếng Anh, Lịch sử
       và Địa lí, còn 3 môn nữa." (tối đa 3 tên; kì đang diễn ra: "Đang thi: …"), môn nào cũng đã làm trong NEAR ngày: "Sắp thi: môn nào cũng
       đã làm đề như thi. Làm thêm một đề Tiếng Anh, lần gần nhất đúng 64%." (examNext; lượt gần nhất là đề theo đề của Sở: "… một đề Toán, lần
       gần nhất 9,5/10 (tự chấm)."; Phiên UX31, X108). Có câu này thì gợi ý ngày ôn không ghi số phút (một đề
       như thi dài hơn 30 phút), và không có "Tuần này chưa ôn …", "Sắp thi: làm ít nhất một đề ở chế độ “Làm như thi”…" (nói lại cùng ý);
     - xa thi, hay kì gần thi chỉ có đề thi thử: "Chủ đề nên ôn tiếp: Toán · Làm tròn số; Tiếng Anh · Unit 1 · My Friends; Khoa học · …" (ba chủ
       đề đầu của topicQueue, chủ đề đầu là chủ đề Hôm nay gợi ý; ngăn bằng "; " vì tên chủ đề có thể có dấu phẩy). Không ghi còn bao nhiêu chủ
       đề: số lớn (64 chủ đề) chỉ làm bố mẹ lo.
     Tin nhắn bớt tên môn, tên chủ đề khi quá dài (ms). */
  function weekTips(s, week, all) {
    const tips = [], st = weekStats(week), nm = s.name, nx = nextEvent(s.grade), later = [];
    const ev = practiceEvent(s), evIt = ev && examItems(ev, s.grade, null, s), mine = Store.resultsFor(s.id); // như todayPick
    const rows = isNear(ev) ? examRows(evIt, mine) : [], idle = !st.n && isNear(ev) && evIt.bks.length > 0; // idle: gần thi mà cả tuần chưa làm bài nào
    const days = (fact, adv) => tips.push({ k: "days", t: fact + " " + adv, m: adv });
    if (!st.n) days(`${nm} chưa làm bài nào trong 7 ngày qua.`, idle ? "Mỗi ngày làm một đề của môn thi trước." : `Tuần sau bắt đầu ${mine.length ? "lại " : ""}nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu.`);
    else if (st.days < 5) days(`${nm} ôn ${st.days}/7 ngày.`, rows.length ? "Cố gắng ôn ít nhất 5 ngày một tuần, thay vì làm dồn một buổi." : "Tuần sau cố gắng ôn ít nhất 5 ngày, mỗi ngày 20–30 phút, thay vì làm dồn một buổi.");
    else days(`${nm} ôn đều ${st.days}/7 ngày.`, "Giữ nhịp này cho tuần sau.");
    if (nx) {
      const it = examItems(nx, s.grade, null, s), items = it.mods.concat(it.bks); // thứ tự của Hôm nay, tab Bài ôn (Phiên UX15); không có bài ôn IOE (L54), môn con không học (UX20)
      const did = (x) => all.some((r) => r.refId === x.id && !isPart(r)), done = items.filter(did); // lượt dừng giữa chừng: chưa làm (UX16)
      const todo = items.filter((x) => !x.pool && !did(x)).map(bankName); // đề ngẫu nhiên không tính là bài chưa làm; tên hiển thị (UX22)
      const newT = topicsOf(nx, s.grade, it).some((x) => x.list.some((y) => !topicState(all, y.ref).full)); // còn chủ đề chưa ôn (UX23b)
      let t = `${nx.title}: ${status(nx) === "now" ? "đang diễn ra" : "còn " + daysTo(nx) + " ngày"}.`;
      if (todo.length && !newT) t += ` Bài ôn chưa làm: ${todo.slice(0, 3).join("; ")}${todo.length > 3 ? " và " + (todo.length - 3) + " bài khác" : ""}.`;
      else if (!todo.length && done.length) {
        const low = done.map((x) => { const [r, n] = sumRT(graded(all).filter((y) => y.refId === x.id)); return { title: bankName(x), n, p: pct(r, n) }; }).filter((x) => x.n).sort((a, b) => a.p - b.p)[0];
        if (low) t += low.p < 90 ? ` Ôn tiếp “${low.title}”: đang đúng ${low.p}%.` : ` Các bài ôn của kì này đang đúng từ ${low.p}% trở lên.`;
      }
      tips.push({ k: "exam", t });
      // gợi ý ôn gì: line(n) là câu có tối đa n tên; bớt tên cho vừa tin nhắn
      const head = rows.length && status(ev) === "now" ? "Đang thi: " : "Sắp thi: ", due = rows.filter((x) => x.due).map((x) => x.subject), again = due.length ? null : examNext(rows);
      const tq = ev && !rows.length ? topicQueue(s, mine, topicsOf(ev, s.grade, evIt)).slice(0, 3).map((z) => z.subject + " · " + z.y.t) : [];
      const line = due.length ? (n) => `${head}mỗi môn làm ít nhất một đề như thi. Môn chưa làm: ${due.slice(0, n).join(", ")}${due.length > n ? `, còn ${due.length - n} môn nữa` : ""}.`
        : again ? () => `${head}môn nào cũng đã làm đề như thi. Làm thêm một đề ${again.subject}, lần gần nhất ${again.last.txt}.`
        : tq.length ? (n) => `Chủ đề nên ôn tiếp: ${tq.slice(0, n).join("; ")}.` : null;
      if (line && !idle) tips.push({ k: "later", t: line(3), ms: [3, 2, 1].map(line) });
      const miss = rows.length ? [] : examSubjects(nx, s.grade, it).filter((x) => !week.some((r) => r.subject === x));
      if (st.n && miss.length) later.push({ k: "later", t: `Tuần này chưa ôn ${miss.join(", ")} cho kì thi sắp tới.` });
      // đề chỉ có tự luận làm như thi: kết quả tự chấm có số giây (js/quiz.js)
      if (st.n && !rows.length && items.length && status(nx) === "future" && daysTo(nx) <= 14 && !week.some((r) => r.mode === "exam" || (isSelf(r) && r.s > 0))) later.push({ k: "later", t: "Sắp thi: làm ít nhất một đề ở chế độ “Làm như thi” (có tính giờ) để quen với thời gian làm bài." });
    }
    /* môn đúng dưới 70%. Môn mà mọi bài trong 7 ngày là đề tính điểm chấm cả đề (scoredRes, không phải đề có tự luận: autoRes) ghi theo
       điểm (X58, Phiên UX19): "Vật lí thi thử 6,5/10 điểm: xem lại các câu sai rồi làm một đề thi thử khác." (nhiều lần: "Vật lí thi thử 2 lần,
       trung bình 6,5/10 điểm"); bài đó là đề theo đề của Sở (Phiên K6): "Toán, đề theo đề của Sở 6/10 điểm: xem lại các câu sai rồi làm lại đề
       đó.", tuần có cả hai loại: "Toán, đề tính điểm 2 lần, trung bình 6/10 điểm: …"; môn khác như trước: "Toán mới đúng 60%: xem lại lời giải
       các câu sai rồi làm lại đề đó.". Có nhiều loại thì mỗi loại một câu trong một gợi ý, câu có môn thấp nhất trước. */
    const wkG = graded(week), weak = bySubject(wkG).filter((x) => x.t >= 5 && pct(x.r, x.t) < 70);
    const resOf = (x) => wkG.filter((r) => (r.subject || "Khác") === x.name), byPts = (x) => resOf(x).every((r) => scoredRes(r) && !autoRes(r));
    const deptName = (x) => { const n = byPts(x) ? resOf(x).filter((r) => deptId(r.refId)).length : 0; return !n ? "" : n === x.n ? "đề theo đề của Sở" : "đề tính điểm"; };
    const ten = (x) => `${x.n > 1 ? x.n + " lần, trung bình " : ""}${nf(Math.round((x.r / x.t) * 1000) / 100)}/10 điểm`;
    const ws = [[(x) => byPts(x) && !deptName(x), (x) => `${x.name} thi thử ${ten(x)}`, ", ", "xem lại các câu sai rồi làm một đề thi thử khác."],
      [deptName, (x) => `${x.name}, ${deptName(x)} ${ten(x)}`, "; ", "xem lại các câu sai rồi làm lại đề đó."],
      [(x) => !byPts(x), (x) => `${x.name} mới đúng ${pct(x.r, x.t)}%`, ", ", "xem lại lời giải các câu sai rồi làm lại đề đó."]]
      .map(([f, txt, sep, adv]) => { const l = weak.filter(f); return l.length ? { lo: Math.min(...l.map((x) => x.r / x.t)), t: `${l.map(txt).join(sep)}: ${adv}` } : null; }).filter(Boolean);
    if (ws.length) tips.push({ k: "weak", t: ws.sort((a, b) => a.lo - b.lo).map((x) => x.t).join(" ") });
    const tp = weakNow(s, week).slice(0, 3).map((x) => x.topic);
    if (tp.length) tips.push({ k: "topics", t: `Ôn lại chủ đề hay sai: ${tp.join("; ")}.` }); // "; " như tin nhắn (reportMsg): tên chủ đề có thể có dấu phẩy (X37)
    return tips.concat(later).slice(0, 5);
  }
  /* Tin nhắn gửi báo cáo tuần (Phiên UX8, X14): chữ thuần để bố mẹ gửi ông bà, cô giáo hay người kia trong nhà qua Zalo, khoảng
     600 chữ cái trở xuống (MSG_MAX). Từng dòng: tên con và khoảng ngày (span, như đầu trang); số bài, số ngày ôn, số phút; điểm trung bình so với tuần trước;
     tối đa 3 chủ đề hay sai (ngăn bằng dấu chấm phẩy); kì thi gần nhất (ngày, còn N ngày); đề theo đề của Sở đã làm trong tuần đang xem
     (deptDone, Phiên UX31, X108); đề thi thử của kì thi lớn khi đã làm ít nhất một
     đề (bigExam, Phiên UX19); 1–2 gợi ý của weekTips, bỏ gợi ý về kì thi và về chủ đề hay sai (trùng
     hai dòng trên), gợi ý thứ hai chỉ thêm khi tin nhắn chưa quá MSG_MAX (gợi ý có ms, như "Chủ đề nên ôn tiếp: …": câu dài nhất còn vừa,
     Phiên UX23b; gợi ý đầu luôn có, không câu nào vừa thì câu ngắn nhất, Phiên UX19); dòng cuối "Gửi từ OnUp.". Không có tên đăng nhập, tên gia
     đình hay đường dẫn nào. */
  const MSG_MAX = 600;
  /* Số phút là 0 (đề chỉ có tự luận lưu trước Phiên 9af không có số giây) thì không ghi; tuần trước có bài mà không có điểm trung bình thì
     không ghi "tuần trước …" (Phiên UX29, X96). */
  /* Đề theo đề của Sở đã làm (Phiên UX31, X108): ["Toán 9,5/10 (tự chấm)", "Ngữ văn 7/10 (tự chấm)"], lượt gần nhất của mỗi môn trong list (mọi
     kết quả của tuần đang xem, cả tự chấm; lượt dừng giữa chừng không tính), môn vừa làm trước, tối đa ba môn. Điểm chữ như lastScored. */
  function deptDone(list) {
    const subs = new Map();
    list.filter((r) => r.source === "bank" && deptId(r.refId)).forEach((r) => { const k = r.subject || "Khác"; subs.set(k, (subs.get(k) || new Set()).add(r.refId)); });
    return [...subs].map(([k, ids]) => [k, lastScored(list, ids)]).filter(([, x]) => x).sort((a, b) => b[1].at - a[1].at).slice(0, 3).map(([k, x]) => `${k} ${x.txt}`);
  }
  /* past: tuần đã chọn ở thanh chọn tuần không phải 7 ngày gần nhất (X43): span, week, st, pv của tuần đó; kì thi, gợi ý vẫn theo hôm nay.
     weekAll: mọi kết quả của tuần đó, cả tự chấm (week chỉ có counted). Dòng "Đề theo đề của Sở: …" bớt môn cho đến khi tin còn chỗ cho gợi ý đầu. */
  function reportMsg(s, span, week, st, pv, tips, past, weekAll) {
    const out = [`Báo cáo tuần của ${s.name} (${span})`], end = "Gửi từ OnUp.";
    out.push(st.n ? `• Làm ${st.n} bài, ôn ${st.days}/7 ngày${st.mins ? `, ${st.mins} phút` : ""}.` : `• Chưa làm bài nào trong ${past ? "tuần này" : "7 ngày qua"}.`);
    if (st.t) out.push(`• Điểm trung bình ${d10(st.r, st.t)}/10${pv.t ? ` (tuần trước ${d10(pv.r, pv.t)})` : pv.n ? "" : " (tuần trước chưa làm bài)"}.`);
    const tp = weakNow(s, week).slice(0, 3).map((x) => x.topic); // từ 2 câu sai, như mục Chủ đề hay sai (X98)
    if (tp.length) out.push(`• Chủ đề hay sai: ${tp.join("; ")}.`); // "; ": tên chủ đề có thể có dấu phẩy ("Phép cộng, phép trừ")
    const nx = nextEvent(s.grade);
    if (nx) {
      const when = nx.end && nx.end !== nx.start ? dm(nx.start) + " – " + dmy(nx.end) : dmy(nx.start);
      out.push(status(nx) === "now" ? `• Đang diễn ra: ${nx.title}, ${when}.` : `• Sắp tới: ${nx.title}, ${when} (${nx.tentative ? "dự kiến, " : ""}còn ${daysTo(nx)} ngày).`);
    }
    const atDept = out.length;
    // kì thi lớn (Phiên UX19, X57): đã làm ít nhất một đề thi thử thì "• Thi thử vào 10: 2/16 đề, gần nhất 6,5/10." (theo hôm nay, như dòng trên)
    const big = bigExam(s, Store.resultsFor(s.id));
    if (big && big.pr.done) out.push(`• ${big.mock}: ${big.pr.done}/${big.pr.total} đề${big.last ? ", gần nhất " + big.last : ""}.`);
    const hints = tips.filter((x) => x.k !== "exam" && x.k !== "topics").slice(0, 2).map((x) => (x.ms || [x.m || x.t]).map((t) => "• Gợi ý: " + t));
    const fits = (...more) => out.concat(more, end).join("\n").length <= MSG_MAX;
    const dept = deptDone(weekAll || []), dLine = [3, 2, 1].filter((n) => n <= dept.length).map((n) => `• Đề theo đề của Sở: ${dept.slice(0, n).join("; ")}.`).find((l) => fits(l, ...(hints[0] || []).slice(-1)));
    if (dLine) out.splice(atDept, 0, dLine);
    hints.forEach((lines, i) => {
      const line = lines.find((l) => fits(l)) || (i ? null : lines[lines.length - 1]);
      if (line) out.push(line);
    });
    return out.concat(end).join("\n");
  }
  /* Gửi tin nhắn (UX8): máy có bảng chia sẻ thì navigator.share({ title, text }) (người dùng hủy thì thôi, không báo gì; bảng chia sẻ
     đang mở thì lần bấm sau bị trình duyệt từ chối, cũng bỏ qua); không có, hoặc chia sẻ lỗi khác, thì chép tin nhắn (copyMsg). Chép
     không được thì chọn sẵn chữ trong khối xem trước để bố mẹ bấm giữ mà chép. Trình duyệt chỉ cho chia sẻ, chép trong lúc người dùng
     đang bấm: gọi ngay trong sự kiện bấm nút. */
  async function copyMsg(text, box) {
    if (await copyText(text)) { toast("Đã chép tin nhắn. Dán vào Zalo hoặc tin nhắn để gửi.", 4000); return; }
    try { getSelection().selectAllChildren(box); } catch (e) { /* không chọn được: bố mẹ tự bấm giữ */ }
    toast("Chưa chép được. Tin nhắn đã được chọn sẵn, bấm giữ để chép.", 4000);
  }
  async function sendMsg(title, text, box) {
    if (typeof navigator.share !== "function") return copyMsg(text, box);
    try { await navigator.share({ title, text }); }
    catch (e) { if (!e || (e.name !== "AbortError" && e.name !== "InvalidStateError")) await copyMsg(text, box); } // InvalidStateError: bảng chia sẻ đang mở (bấm hai lần)
  }
  /* Dòng dưới mỗi môn ở mục Điểm theo môn: “3 bài · 18/25 câu đúng”; đề tính điểm ghi riêng theo điểm (“1 đề tính điểm: 6,35/10 điểm”);
     đề có tự luận (Phiên 9u, L47) ghi phần app chấm trên thang của phần đó, không cộng điểm đã quy đổi (“1 đề tính điểm: 3/3 điểm phần app
     chấm”). */
  function subLine(name, week) {
    const mine = week.filter((r) => (r.subject || "Khác") === name), sc = mine.filter((x) => scoredRes(x) && !autoRes(x)), au = mine.filter(autoRes);
    const [r, t] = sumRT(mine.filter((x) => !scoredRes(x))), add = (list, f) => list.reduce((a, x) => a + f(x), 0);
    return [`${mine.length} bài`, t ? `${nf(r)}/${t} câu đúng` : "", sc.length ? `${sc.length} đề tính điểm: ${nf(add(sc, (x) => x.r))}/${nf(add(sc, (x) => x.t))} điểm` : "",
      au.length ? `${au.length} đề tính điểm: ${nf(add(au, (x) => x.r))}/${nf(add(au, autoRes))} điểm phần app chấm` : ""].filter(Boolean).join(" · ");
  }
  /* Chọn tuần (X43): ?tuan=<n> lùi n tuần, mỗi tuần 7 ngày tính như tuần này. Theo tuần đang chọn: tin nhắn, bốn ô số liệu ("Tuần
     trước:" là tuần ngay trước tuần đang chọn), số bài từng ngày, điểm theo môn, chủ đề hay sai, tự luận tự chấm, bài đã làm, tên file
     khi in. Theo hôm nay: kì thi sắp tới, gợi ý (cả hai dòng đó trong tin nhắn). Không lùi quá tuần có kết quả đầu tiên (n lớn hơn thì
     về tuần đó); ‹ tắt ở tuần đó, › tắt ở tuần này. Bấm ‹ › thì thay địa chỉ (location.replace: nút Back của điện thoại vẫn về trang
     trước báo cáo) rồi đưa focus về nút vừa bấm, nút đó tắt thì sang nút kia.
     Số bài, ngày ôn, số phút, số bài từng ngày, "Bài đã làm trong tuần" tính cả đề chỉ có tự luận (counted; Phiên UX29, X96); điểm trung
     bình, điểm theo môn, chủ đề hay sai chỉ từ kết quả app chấm (weekG): tuần chỉ có đề như vậy thì không có hai mục đó. */
  let weekFocus = null;
  function renderReport(s, viewer, query) {
    const mine = Store.resultsFor(s.id), all = counted(mine), t0 = today0(), from0 = addDays(t0, -6);
    const first = mine.reduce((m, r) => Math.min(m, new Date(r.at).getTime()), Infinity);
    const fd = isFinite(first) ? new Date(first) : null, back0 = fd ? Math.round((from0 - new Date(fd.getFullYear(), fd.getMonth(), fd.getDate())) / DAY) : 0;
    const maxW = back0 > 0 ? Math.ceil(back0 / 7) : 0, w = Math.max(0, Math.min(maxW, parseInt(query && query.tuan, 10) || 0));
    const from = addDays(from0, -7 * w), to = addDays(from, 7);
    const span = (a, b, list) => (list || all).filter((r) => { const d = new Date(r.at); return d >= a && d < b; });
    const week = span(from, to), st = weekStats(week), pv = weekStats(span(addDays(from, -7), from));
    const now7 = w ? span(from0, addDays(t0, 1)) : week; // 7 ngày gần nhất: gợi ý tính theo hôm nay
    const selfWeek = span(from, to, mine.filter(isSelf));
    const older = w ? [] : mine.filter((r) => new Date(r.at) < from), olderN = older.length;
    const perDay = {}; week.forEach((r) => { const k = isoDay(new Date(r.at)); perDay[k] = (perDay[k] || 0) + 1; });
    const weekG = graded(week), subs = bySubject(weekG), topics = weakNow(s, week).slice(0, 6), school = Store.settings().schoolName;
    // Kì thi sắp tới: ba kì thường gần nhất; kì IOE (phần tự chọn, Phiên 9aa, L54) chỉ ở Lịch thi ("Xem cả năm", #rpCal)
    const evs = Store.events(s.grade).filter((e) => e.kind !== "moc" && e.kind !== "ioe" && e.start && status(e) !== "past").slice(0, 3);
    const a = isoDay(from), b = isoDay(addDays(to, -1)), tips = weekTips(s, now7, all), msg = reportMsg(s, `${dm(a)} – ${dmy(b)}`, week, st, pv, tips, w > 0, span(from, to, mine));
    const teacher = viewer.role === "admin" && !Store.cloud; // quản trị bản lưu trên máy: về danh sách học sinh ở tab Tổng quan
    const none = w ? "tuần này" : "7 ngày qua", wkAgo = !w ? "7 ngày gần nhất" : w === 1 ? "Tuần trước" : w + " tuần trước";
    document.title = `Báo cáo tuần · ${s.name} · ${dm(a)}–${dmy(b)}`; // tên file gợi ý khi lưu PDF: tuần đang chọn
    view.innerHTML = `<div class="stack report">
      <div class="row between noprint">${back(teacher ? "#/admin/overview" : "#/home", teacher ? "Danh sách học sinh" : "Các con")}
        <span class="row">${viewer.role === "student" ? "" : `<a class="btn ghost sm" href="#/admin/user/${esc(s.id)}">Sửa hồ sơ</a>`}<button class="btn ghost sm rp-print" id="rpPrint" aria-label="In báo cáo">In</button></span></div>
      <header class="stack tight" id="rpHead">
        <span class="label onlyprint">${nb("OnUp · Báo cáo tuần" + (school ? " · " + esc(school) : ""))}</span>
        <div class="rp-who">${avatar(s, true)}<div><h1>${esc(s.name)}</h1><span class="muted">${nb(esc(gradeTxt(s)) + esc(lockTag(s)))}</span></div></div>
      </header>
      <nav class="wk-nav" id="rpWeek" aria-label="Chọn tuần">
        <button class="btn ghost noprint" id="rpPrev" aria-label="Tuần trước" aria-describedby="rpWeekTxt"${w >= maxW ? " disabled" : ""}>${ICO('<path d="m15 6-6 6 6 6"/>')}</button>
        <span class="wk-txt" id="rpWeekTxt"><b>Báo cáo <span class="d">${dm(a)} – ${dmy(b)}</span></b> <span class="small muted">${wkAgo}</span></span>
        <button class="btn ghost noprint" id="rpNext" aria-label="Tuần sau" aria-describedby="rpWeekTxt"${w ? "" : " disabled"}>${ICO('<path d="m9 6 6 6-6 6"/>')}</button></nav>
      ${s.locked ? `<div class="notice">Hồ sơ này đang khóa vì tài khoản có nhiều hồ sơ con hơn gói hiện tại cho phép. Vẫn xem được kết quả cũ, bài làm mới chưa được lưu.</div>` : ""}
      <section class="panel rp-msg noprint" id="rpMsg" aria-labelledby="rpMsgH"><div class="label" id="rpMsgH">Tin nhắn sẽ gửi</div>
        <div class="share-msg" id="rpMsgText">${esc(msg)}</div>
        <div class="row"><button class="btn main" id="rpSend">${ICO('<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>')}Gửi báo cáo</button><button class="btn ghost" id="rpCopy">Chép tin nhắn</button></div>
        <p class="small muted">Mở bảng chia sẻ của máy (Zalo, Messenger, tin nhắn…). Máy không có bảng chia sẻ thì app chép tin nhắn để bạn dán.</p></section>
      <div class="stats four">
        <div class="stat"><b id="rpCount">${st.n}</b><span>bài đã làm</span><small>Tuần trước: ${pv.n}</small></div>
        <div class="stat"><b id="rpDays">${st.days}/7</b><span>ngày có ôn</span><small>Tuần trước: ${pv.days}/7</small></div>
        <div class="stat"><b id="rpAvg">${d10(st.r, st.t)}</b><span>điểm TB (/10)</span><small>Tuần trước: ${d10(pv.r, pv.t)}</small></div>
        <div class="stat"><b id="rpMins">${st.mins}</b><span>phút làm bài</span><small>Tuần trước: ${pv.mins}</small></div>
      </div>
      <section class="panel"><div class="label">Số bài từng ngày</div><div class="rp-days">${Array.from({ length: 7 }, (_, i) => {
        const d = addDays(from, i), n = perDay[isoDay(d)] || 0;
        return `<div class="rp-day${n ? " on" : ""}"><span>${WD[d.getDay()]}</span><b>${n || "–"}</b><small>${d.getDate()}/${d.getMonth() + 1}</small></div>`;
      }).join("")}</div></section>
      ${weekG.length ? `<section class="panel" id="rpSubjects"><div class="label">Điểm theo môn</div>${subs.map((x) => `<div class="rp-sub"><div class="row between"><b>${esc(x.name)}</b><b>${d10(x.r, x.t)}<span class="small muted">/10</span></b></div>
          <div class="bar ${pct(x.r, x.t) >= 80 ? "good" : ""}"><i style="width:${pct(x.r, x.t)}%"></i></div><span class="small muted">${subLine(x.name, weekG)}</span></div>`).join("")}</section>
        <section class="panel" id="rpTopics"><div class="label">Chủ đề hay sai</div>${topics.length ? `<div class="list">${topics.map((x) => `<div class="item"><span class="grow">${esc(x.topic)}</span><b class="small">${x.n} câu sai</b></div>`).join("")}</div>`
          : `<p class="small muted">Không có chủ đề nào sai từ ${WEAK_MIN} câu trở lên.${MODULES.some((m) => m.grade === +s.grade) ? " Bộ ôn IOE và bộ ôn giữa kì I chỉ gửi về điểm tổng." : ""}</p>`}</section>`
        : st.n ? "" : `<div class="panel muted">Chưa có bài làm nào trong ${none}.</div>`}
      ${selfWeek.length ? `<section class="panel" id="rpSelf"><div class="label">Tự luận tự chấm</div>
        <p class="small muted">Điểm tự chấm theo thang gợi ý của đề, không tính vào điểm trung bình ở trên.</p>${resultsList(selfWeek)}</section>` : ""}
      <section class="sec" id="rpEvents"><div class="row between"><h2>Kì thi sắp tới</h2><a class="linkbtn noprint" id="rpCal" href="${calHref(viewer)}?g=${s.grade}">Xem cả năm →</a></div>${evs.length ? `<div class="timeline">${evs.map((e) => eventRow(e, { grade: s.grade, student: s, results: mine })).join("")}</div>` : `<div class="panel muted">Không còn kì thi nào có lịch trong năm học.</div>`}</section>
      <section class="panel" id="rpTips"><h2>Gợi ý ôn tuần sau</h2><ol class="tips">${tips.map((x) => `<li>${nb(esc(x.t))}</li>`).join("")}</ol>
        <a class="linkbtn noprint" id="rpPractice" href="#/child/${esc(s.id)}/practice">${nb(`Bài ôn của ${esc(s.name)} →`)}</a></section>
      ${kidReports(s)}
      ${st.n ? `<section class="sec"><h2>Bài đã làm trong tuần</h2>${resultsList(week)}</section>` : ""}
      ${olderN ? `<details class="grp noprint" id="rpOlder"><summary><span class="grow"><b>Bài làm trước tuần này</b><span class="small muted">${olderN} bài${olderN > 30 ? " · hiện 30 bài gần nhất" : ""}</span></span></summary>${resultsList(older.slice(0, 30))}</details>` : ""}
      <p class="small muted">Lập ngày ${dmy(isoDay(t0))}. Điểm quy về thang 10 theo số câu đúng${week.some(scoredRes) ? "; đề tính điểm lấy điểm của đề" : ""}${week.some(autoRes) ? "; đề có tự luận chỉ tính phần app chấm, đúng hết phần đó là 10 điểm" : ""}.</p>
    </div>`;
    wireGo(); wireEvents(view, s.grade, s);
    const toWeek = (n, id) => { const h = "#" + (location.hash || "#/").slice(1).split("?")[0] + (n ? "?tuan=" + n : ""); weekFocus = { id, h }; location.replace(h); };
    $("#rpPrev").onclick = () => toWeek(w + 1, "rpPrev");
    $("#rpNext").onclick = () => toWeek(w - 1, "rpNext");
    if (weekFocus && weekFocus.h === location.hash) { const f = $("#" + weekFocus.id), o = $(weekFocus.id === "rpPrev" ? "#rpNext" : "#rpPrev"); (f.disabled ? o : f).focus({ preventScroll: true }); }
    weekFocus = null;
    $("#rpPrint").onclick = () => window.print();
    $("#rpSend").onclick = () => sendMsg(`Báo cáo tuần của ${s.name}`, msg, $("#rpMsgText"));
    $("#rpCopy").onclick = () => copyMsg(msg, $("#rpMsgText"));
  }

  /* Câu con đã báo sai ở hồ sơ của con (bản đám mây, Phiên UX28, X84; khung M3): section.panel#rpReports (không in) sau Gợi ý ôn tuần
     sau, mới nhất trước, tối đa 10 câu: tên đề, câu (tối đa hai dòng), lí do và ngày báo, nhãn rpTag; dòng cuối nói OnUp xử lí thế nào.
     Con chưa báo câu nào thì không có mục. */
  function kidReports(s) {
    const list = Store.cloud ? Store.reports().filter((r) => r.userId === s.id) : [];
    if (!list.length) return "";
    return `<section class="panel noprint" id="rpReports" aria-labelledby="rpReportsH"><div class="label" id="rpReportsH">Câu ${esc(s.name)} báo sai</div>
      <div class="list">${list.slice(0, 10).map((r) => rpItem(r, s.name + " báo", true)).join("")}</div>${list.length > 10 ? `<p class="small muted">Hiện 10 câu gần nhất.</p>` : ""}
      <p class="small muted">OnUp xem từng câu. Câu sửa xong thì ${esc(s.name)} thấy lời cảm ơn khi mở app. Câu đúng rồi thì ghi “Giữ nguyên”.</p></section>`;
  }
  /* Bản đám mây: hồ sơ vượt số hồ sơ của gói (máy chủ đặt profiles.locked) không ghi được kết quả mới. */
  const lockTag = (u) => (u.locked ? " · đang khóa theo gói" : "");
  /* Dòng học sinh ở tab Tổng quan của quản trị bản lưu trên máy (giữ nguyên ở Phiên UX2). */
  function childCard(c) {
    const res = counted(Store.resultsFor(c.id)), nx = nextEvent(c.grade), [r, t] = sumRT(graded(within(res, 30)));
    return `<button class="item" data-child="${esc(c.id)}">${avatar(c)}<span class="grow"><b>${esc(c.name)}</b>
      <span class="small muted">${esc(gradeTxt(c))}${esc(lockTag(c))} · ${res.length ? "Lần cuối: " + esc(ago(res[0].at)) : "Chưa làm bài nào"}${t ? " · Điểm trung bình tháng " + d10(r, t) + "/10" : ""}</span>
      ${nx ? `<span class="small">${status(nx) === "now" ? "Đang diễn ra" : "Sắp tới"}: ${esc(nx.title)} · ${esc(range(nx))}</span>` : ""}</span><span aria-hidden="true">›</span></button>`;
  }
  /* Thẻ của một con ở mục "Các con" (trang chủ phụ huynh bản lưu trên máy, tab Các con của khu phụ huynh; Phiên UX2):
     ba ô (số bài hôm nay, chưa làm thì "0 bài" như ô của con khác, không đặt chữ vào chỗ của số: Phiên UX12, X44; điểm hôm nay, chưa
     làm hôm nay thì điểm trung bình tuần; chuỗi ngày ôn) và dòng kì thi gần nhất của khối con
     ("còn N ngày") kèm "tuần này chưa ôn …": môn chưa ôn trong 7 ngày (môn của bài ôn gắn với kì đó, như weekTips; theo ô "Môn thi" của
     kì, examSubjects, Phiên UX15); khối có kì thi lớn (bigExam, Phiên UX19) thì thêm dòng .kid-ev.big của kì đó. Bấm cả thẻ thì mở báo
     cáo (#/child/<mã>). Số bài, chuỗi ngày, môn chưa ôn tính cả đề chỉ có tự luận (counted; Phiên UX29, X96), điểm thì không. Thẻ không có
     aria-label (Phiên UX32): tên đọc là mọi chữ đang hiện trên thẻ, rồi chữ ẩn .sr "mở báo cáo tuần". */
  const CAL_ICO = ICO('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>');
  function kidCard(c) {
    const mine = Store.resultsFor(c.id), res = counted(mine), t0 = today0();
    const todayL = res.filter((r) => new Date(r.at) >= t0), week = within(res, 7), [rT, tT] = sumRT(graded(todayL)), [rW, tW] = sumRT(graded(week));
    const nx = nextEvent(c.grade);
    let ev = "";
    if (nx) {
      const miss = examSubjects(nx, c.grade, examItems(nx, c.grade, null, c)).filter((x) => !week.some((r) => r.subject === x)); // môn theo ô "Môn thi" (Phiên UX15), chỉ môn của con (UX20)
      const missTxt = miss.length > 3 ? miss.slice(0, 3).join(", ") + ` và ${miss.length - 3} môn khác` : miss.join(", ");
      ev = `<span class="kid-ev">${CAL_ICO}<span>${nb(esc(nx.title) + " " + whenTxt(nx) + (miss.length ? " · tuần này chưa ôn " + esc(missTxt) : ""))}</span></span>`;
    }
    /* dòng thứ hai: kì thi lớn (Phiên UX19, X57; khung Y2): "Thi vào 10 còn 175 ngày · đề thi thử 2/16 · gần nhất 6,5/10"; kì thi lớn đã là
       kì ở dòng trên thì không ghi lại số ngày ("Thi vào 10 · đề thi thử 2/16") */
    const big = bigExam(c, mine);
    if (big) ev += `<span class="kid-ev big">${ICO(P_TARGET)}<span>${nb(esc(big.short) + (nx && nx.id === big.e.id ? "" : " " + whenTxt(big.e))
      + ` · đề thi thử ${big.pr.done}/${big.pr.total}` + (big.last ? " · gần nhất " + esc(big.last) : ""))}</span></span>`;
    ev += kidRpLine(c);
    return `<a class="panel kid" href="#/child/${esc(c.id)}" data-child="${esc(c.id)}">
      <span class="row between"><span class="row" style="gap:10px">${avatar(c)}<span class="stack tight"><b>${esc(c.name)}</b><span class="small muted">${esc(gradeTxt(c))}${esc(lockTag(c))}</span></span></span><span class="chev" aria-hidden="true">›</span></span>
      <span class="stats">
        <span class="stat"><b>${todayL.length} bài</b><span>hôm nay</span></span>
        <span class="stat"><b>${tT ? d10(rT, tT) : tW ? d10(rW, tW) : "–"}</b><span>${tT ? "điểm hôm nay" : "điểm TB tuần"}</span></span>
        <span class="stat"><b>${streak(res)}</b><span>chuỗi ngày</span></span>
      </span>${ev}<span class="sr">mở báo cáo tuần</span></a>`;
  }
  /* Dòng câu con đã báo sai trên thẻ của con (bản đám mây, Phiên UX28, X84; khung M2): span.kid-rp có lá cờ, chữ muted, chỉ để xem (chạm
     thẻ vẫn mở hồ sơ của con). Tính trên các câu con báo còn "Mới" hoặc đổi trạng thái trong RP_DAYS (14) ngày: "An báo 2 câu sai · OnUp
     đã sửa 1"; chưa sửa câu nào "· OnUp đang xem"; sửa hết (từ 2 câu) "· OnUp đã sửa cả 2"; chỉ còn câu "Giữ nguyên" "· OnUp đã xem".
     Không có câu nào như vậy thì không có dòng. */
  const RP_DAYS = 14, FLAG_ICO = ICO('<path d="M5 21V4h12l-2.5 4.5L17 13H5"/>');
  function kidRpLine(c) {
    if (!Store.cloud) return "";
    const since = Date.now() - RP_DAYS * DAY;
    const list = Store.reports().filter((r) => r.userId === c.id && (r.status === "new" || (r.statusAt && new Date(r.statusAt).getTime() >= since)));
    if (!list.length) return "";
    const n = list.length, fixed = list.filter((r) => r.status === "fixed").length, open = list.some((r) => r.status === "new");
    const how = fixed ? (fixed === n && n > 1 ? `OnUp đã sửa cả ${n}` : `OnUp đã sửa ${fixed}`) : open ? "OnUp đang xem" : "OnUp đã xem";
    return `<span class="kid-rp">${FLAG_ICO}<span>${esc(c.name)} báo ${n} câu sai · ${how}</span></span>`;
  }
  const kidsHint = `<p class="small muted">Bấm vào thẻ của con để xem báo cáo tuần, chủ đề hay sai và bài đã làm.</p>`;
  /* Thẻ "Bắt đầu trong 3 bước" ở đầu mục Các con (bản đám mây, Phiên UX3): thêm hồ sơ con → đặt mã PIN (không bắt buộc) → đưa máy
     cho con. Hiện đến khi một con đã học: có kết quả (máy nào cũng thấy) hoặc đã chọn hồ sơ con trên máy này (Store.lastUserId()).
     Nút to "Cho con học" (#letStudy) mở màn hình "Ai đang học?" như nút "Chọn hồ sơ khác" ở góc trên; mờ khi chưa có hồ sơ con. */
  const startDone = (studs) => studs.some((c) => c.id === Store.lastUserId() || Store.resultsFor(c.id).length > 0);
  function startCard(studs) {
    const has = studs.length > 0, pinned = studs.filter((c) => c.hasPin), noPin = studs.filter((c) => !c.hasPin), names = (list) => esc(list.map((c) => c.name).join(", "));
    const step = (n, done, now, title, body) => `<li class="step${done ? " done" : now ? " now" : ""}"><span class="n" aria-hidden="true">${done ? "✓" : n}</span><span class="grow"><b>${title}</b>${body}</span></li>`;
    // Bước 2 (Phiên UX3b, X19): ✓ khi mọi con đã có mã PIN. Còn con chưa có thì ghi tên con đó và link "Đặt mã PIN cho <tên>" mở thẳng
    // hồ sơ của con đầu tiên chưa có mã, kể cả khi nhà nhiều con (?tu=batdau: ô Mã PIN được focus, lưu xong về Các con, X18).
    const pinNote = pinned.length ? `${names(pinned)} đã có mã PIN.${noPin.length ? ` ${names(noPin)} chưa có.` : ""}` : "Để anh chị em không vào nhầm hồ sơ của nhau.";
    const pinLink = noPin.length ? `<a class="linkbtn small" href="#/admin/user/${esc(noPin[0].id)}?tu=batdau">Đặt mã PIN cho ${esc(noPin[0].name)}</a>` : "";
    return `<section class="panel start" id="start"><h3>Bắt đầu trong 3 bước</h3><ol class="steps">
      ${step(1, has, !has, "Thêm hồ sơ con", has ? `<span class="small muted">Đã có ${studs.length} hồ sơ: ${names(studs)}.</span>`
        : `<span class="small muted">Tên, khối, lớp và hình đại diện. App không hỏi ngày sinh hay ảnh của con.</span>${Store.can("addChild") ? `<a class="btn main sm" href="#/admin/user/new?role=student">+ Thêm hồ sơ con</a>` : ""}`)}
      ${step(2, has && !noPin.length, false, "Đặt mã PIN (không bắt buộc)", `<span class="small muted">${pinNote}</span>${pinLink}`)}
      ${step(3, false, has, "Đưa máy cho con", `<span class="small muted">Bấm “Cho con học”, con chọn hồ sơ của mình rồi bắt đầu ôn.</span>`)}</ol>
      <button class="btn main lg" id="letStudy" ${has ? "" : "disabled"}>Cho con học</button>
      <p class="small muted" style="text-align:center;margin:0">${has ? "Nút này mở màn hình “Ai đang học?”. Lúc khác, bấm “Chọn hồ sơ khác” ở góc trên." : "Nút này mở màn hình “Ai đang học?” khi đã có hồ sơ con."}</p></section>`;
  }
  function renderParent(p) {
    const kids = Store.childrenOf(p.id);
    view.innerHTML = `<div class="stack">
      <div><h2>Chào ${esc(p.name)}</h2><span class="muted">Theo dõi việc ôn thi của con.</span></div>
      ${backupCard()}
      <section class="sec" id="kids"><div class="row between"><h2>Các con</h2><button class="btn sm" id="addKid">+ Thêm con</button></div>
        ${kids.length ? kids.map(kidCard).join("") + kidsHint : `<div class="panel muted">Chưa có tài khoản con. Bấm “Thêm con” để tạo, hoặc nhờ quản trị viên gắn tài khoản của con vào.</div>`}</section>
      ${kids.length ? studyRemindCard() : ""}
      <a class="linkbtn" id="calLink" href="#/calendar">Lịch thi cả năm →</a>
    </div>`;
    $("#addKid").onclick = () => go("#/admin/user/new?role=student");
    wireBackupCard(); wireStudyRemind();
  }

  /* ================= LỊCH CỦA ĐIỆN THOẠI (Phiên UX10, X41) =================
     File lịch (.ics) tạo ngay trên máy, không gửi gì lên mạng: chữ UTF-8, xuống dòng CRLF, dòng dài quá 75 byte gập lại (RFC 5545).
     - Kì thi (openEvent, #evIcs): một sự kiện cả ngày từ ngày đầu đến hết ngày cuối (DTEND là ngày cuối cộng 1), UID cố định theo kì thi
       và khối (thêm lại thì ứng dụng Lịch có thể cập nhật sự kiện cũ), hai lời nhắc lúc 19:00 trước 7 ngày và trước 1 ngày (tính từ 0:00
       của ngày đầu: -P6DT5H, -PT5H). Mở từ trang của con đã chọn môn (khối 10–12) thì ghi chú chỉ có môn, phạm vi của các môn con học (Phiên
       UX31, X109); còn lại ghi nguyên ô Môn thi, Phạm vi của kì.
     - Nhắc con ôn bài (#studyRemind): lặp theo tuần vào các ngày đã chọn, đúng giờ đã chọn theo giờ Việt Nam, 20 phút, nhắc đúng giờ. UID
       theo ngày và giờ đã chọn: thêm lại đúng lựa chọn cũ thì không thành hai lời nhắc ở ứng dụng Lịch nào nhận ra UID.
     giveIcs đưa file cho máy như backupNow: máy cảm ứng chia sẻ được file thì mở bảng chia sẻ, còn lại tải về; hủy chia sẻ thì thôi. */
  const CAL_ADD = ICO('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>');
  const ICS_FAIL = "Chưa tạo được lời nhắc. Thử lại nhé.";
  const icsText = (s) => String(s).replace(/[;,\\]/g, (c) => "\\" + c).replace(/\r?\n/g, "\\n");
  function icsFold(line) {
    const enc = new TextEncoder(), parts = [];
    let cur = "", n = 0, max = 75;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      if (n + b > max) { parts.push(cur); cur = ""; n = 0; max = 74; } // dòng gập bắt đầu bằng một dấu cách
      cur += ch; n += b;
    }
    return parts.concat(cur).join("\r\n ");
  }
  const icsDoc = (lines) => ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OnUp//On Luyen Moi Ngay//VI", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"]
    .concat(lines, "END:VCALENDAR").map(icsFold).join("\r\n") + "\r\n";
  const icsDay = (s) => s.replace(/-/g, "");
  const icsStamp = () => new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const appUrl = () => location.origin + location.pathname;
  const icsAlarm = (trigger, text) => ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(text), "TRIGGER:" + trigger, "END:VALARM"];
  function examIcs(e, g, s) {
    const end = pd(e.end || e.start); end.setDate(end.getDate() + 1);
    const subs = evSubjs(e, s), part = studySet(s, e) ? scopeParts(e, s) : null, scope = part ? [part.lead].concat(part.rows.map((r) => `${r.name}: ${r.text}.`)).filter(Boolean).join(" ") : e.scope;
    const title = `${e.title} · Lớp ${g}${e.tentative ? " (dự kiến)" : ""}`;
    const desc = [subs.length ? "Môn: " + subs.join(", ") : "", scope ? "Phạm vi: " + scope : "", "Ôn bài trên OnUp: " + appUrl()].filter(Boolean).join("\n");
    return icsDoc(["BEGIN:VEVENT", `UID:${e.id}-l${g}@onup`, "DTSTAMP:" + icsStamp(), "DTSTART;VALUE=DATE:" + icsDay(e.start), "DTEND;VALUE=DATE:" + icsDay(isoDay(end)),
      "SUMMARY:" + icsText(title), "DESCRIPTION:" + icsText(desc), "TRANSP:TRANSPARENT"]
      .concat(icsAlarm("-P6DT5H", title + ": còn 7 ngày"), icsAlarm("-PT5H", title + ": bắt đầu từ ngày mai"), "END:VEVENT"));
  }
  /* Khối của file lịch: khối đang xem (tab khối ở lịch thi, khối của con) nếu kì thi có khối đó; không thì mỗi khối đang hiện của
     kì thi một nút "Thêm vào lịch · Lớp N", khối tăng dần (evGrades; kì IOE của lớp 4 và 6 ở tab "Mọi khối"; chữ ngắn để nút vừa một dòng ở 360px). */
  function icsGrades(e, g) {
    const eg = evGrades(e);
    if (g && eg.includes(+g)) return [+g];
    const s = shownGrades(), v = eg.filter((x) => s.includes(x));
    return v.length ? v : eg;
  }
  function giveIcs(name, text) {
    if (sharing) return Promise.resolve(false);
    const save = () => { download(name, text, "text/calendar;charset=utf-8"); toast("Mở file vừa tải để thêm vào Lịch.", 4000); return "download"; };
    let file = null;
    try {
      const f = new File([text], name, { type: "text/calendar" });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia("(any-pointer: coarse)").matches) file = f;
    } catch (e) { /* trình duyệt cũ: tải file như thường */ }
    if (!file) return Promise.resolve(save());
    sharing = true;
    return navigator.share({ files: [file], title: "Thêm vào Lịch" })
      .then(() => "share", (e) => (e && (e.name === "AbortError" || e.name === "InvalidStateError") ? false : save()))
      .finally(() => (sharing = false));
  }
  /* Gọi ngay trong sự kiện bấm: trình duyệt chỉ cho chia sẻ khi người dùng đang bấm. */
  const icsClick = (name, make) => () => { try { giveIcs(name, make()).catch(() => toast(ICS_FAIL)); } catch (e) { toast(ICS_FAIL); } };
  function icsBox(e, g) {
    if (e.kind === "moc" || !e.start || status(e) === "past") return "";
    const gs = icsGrades(e, g); if (!gs.length) return "";
    return `<div class="cal-add" id="evIcs">${gs.map((x) => `<button class="btn" data-ics="${x}">${CAL_ADD}${gs.length > 1 ? nb("Thêm vào lịch · Lớp " + x) : "Thêm vào lịch điện thoại"}</button>`).join("")}
      <p class="small muted">Máy nhắc trước 7 ngày và 1 ngày, lúc 19:00.${e.tentative ? " Ngày còn dự kiến: trường báo lịch thì sửa ngày, rồi thêm lại." : ""}</p></div>`;
  }
  const REMIND_KEY = "ontap_remind_v1";
  const REMIND_DAYS = [["T2", "MO", "Thứ hai"], ["T3", "TU", "Thứ ba"], ["T4", "WE", "Thứ tư"], ["T5", "TH", "Thứ năm"], ["T6", "FR", "Thứ sáu"], ["T7", "SA", "Thứ bảy"], ["CN", "SU", "Chủ nhật"]];
  /* Lựa chọn gần nhất của thẻ "Nhắc con ôn bài" (chỉ trên máy này): { days: [0–6, T2 = 0], time: "19:30" }; mặc định T2–T6, 19:30. */
  function remindPrefs() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem(REMIND_KEY) || "null"); } catch (e) { /* bỏ qua */ }
    const days = v && Array.isArray(v.days) ? v.days.filter((i) => Number.isInteger(i) && i >= 0 && i < 7) : [];
    return { days: days.length ? days : [0, 1, 2, 3, 4], time: v && /^\d\d:\d\d$/.test(v.time) ? v.time : "19:30" };
  }
  function studyIcs(days, time) {
    const d = new Date(), by = days.slice().sort().map((i) => REMIND_DAYS[i][1]).join(","), hm = time.replace(":", "");
    while (!days.includes((d.getDay() + 6) % 7)) d.setDate(d.getDate() + 1); // ngày đầu tiên đã chọn, kể từ hôm nay
    return icsDoc(["BEGIN:VTIMEZONE", "TZID:Asia/Ho_Chi_Minh", "BEGIN:STANDARD", "DTSTART:19700101T000000", "TZOFFSETFROM:+0700", "TZOFFSETTO:+0700", "TZNAME:+07", "END:STANDARD", "END:VTIMEZONE",
      "BEGIN:VEVENT", `UID:nhac-on-bai-${by.replace(/,/g, "")}-${hm}@onup`, "DTSTAMP:" + icsStamp(), `DTSTART;TZID=Asia/Ho_Chi_Minh:${icsDay(isoDay(d))}T${hm}00`, "DURATION:PT20M",
      "RRULE:FREQ=WEEKLY;BYDAY=" + by, "SUMMARY:" + icsText("OnUp: ôn bài 20 phút"), "DESCRIPTION:" + icsText("Mở OnUp để ôn bài: " + appUrl())]
      .concat(icsAlarm("PT0M", "OnUp: ôn bài 20 phút"), "END:VEVENT"));
  }
  function studyRemindCard() {
    const p = remindPrefs();
    return `<section class="panel" id="studyRemind"><h3>Nhắc con ôn bài</h3>
      <p class="small muted">Thêm lời nhắc vào lịch điện thoại. Máy nhắc vào giờ đã chọn, kể cả khi không mở app.</p>
      <div class="field"><span id="rmDaysL">Ngày nhắc</span><div class="day-pick" role="group" aria-labelledby="rmDaysL">${REMIND_DAYS.map(([t, , name], i) => `<button type="button" data-day="${i}" aria-pressed="${p.days.includes(i)}" aria-label="${name}">${t}</button>`).join("")}</div></div>
      <label class="field"><span>Giờ nhắc</span><input type="time" id="rmTime" value="${p.time}"></label>
      <button class="btn" id="rmAdd">${CAL_ADD}Thêm vào lịch điện thoại</button>
      <p class="small muted">Muốn đổi giờ: xóa lời nhắc cũ trong ứng dụng Lịch rồi thêm lại.</p></section>`;
  }
  function wireStudyRemind() {
    const box = $("#studyRemind"); if (!box) return;
    const days = () => $$("[data-day]", box).filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => +b.dataset.day);
    const time = () => ($("#rmTime").value || "").slice(0, 5);
    const save = () => { try { localStorage.setItem(REMIND_KEY, JSON.stringify({ days: days(), time: time() })); } catch (e) { /* bỏ qua */ } };
    $$("[data-day]", box).forEach((b) => (b.onclick = () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); save(); }));
    $("#rmTime").onchange = save;
    const add = icsClick("onup-nhac-on-bai.ics", () => studyIcs(days(), time()));
    $("#rmAdd").onclick = () => {
      if (!days().length) { toast("Chọn ít nhất một ngày nhắc."); return; }
      if (!/^\d\d:\d\d$/.test(time())) { toast("Chọn giờ nhắc."); $("#rmTime").focus(); return; }
      save(); add();
    };
  }

  /* ================= CHI TIẾT KÌ THI =================
     Học sinh xem kì thi của mình (Lịch thi; Phiên UX23a): thay danh sách bài ôn bằng dòng tiến độ "Đã ôn 3/55 chủ đề · làm 1/15 đề"
     (#evProg, examProg như thẻ kì thi; chưa ôn, chưa làm gì thì không có) và ngay dưới là link a.linkbtn#evPractice "Ôn cho kì này →" tới
     #/practice?ki=<mã kì thi> (tab Bài ôn mở nhóm của kì đó). Link là hành động thứ ba (Phiên UX23c, X70): nút "Thêm vào lịch điện thoại"
     (icsBox, nền nhạt) là nút phụ duy nhất của hộp. Phiên 9af: hai dòng đó ngay dưới dòng ngày thi, trên nút lịch điện thoại (L63); link chỉ
     có khi kì có bài cho con (practiceFor: cùng điều kiện với nhóm của kì ở tab Bài ôn, cả bài ôn IOE và "Môn khác"), không có bài thì dòng
     p.small.muted#evNone "Chưa có bài ôn cho kì này." (L62). Bố mẹ, quản trị: danh sách bài ôn, đề như trước (practiceList, tên "Đề N",
     "Đề trộn").
     Mở hộp thì cuộn tới (L63): scroll-margin của #evDetail (css/app.css) chừa thanh trên dính và, khi có thanh tab, thanh tab; hộp vừa phần
     nhìn thấy còn lại thì hiện trọn, cao hơn thì hiện từ đầu hộp. */
  /* Phạm vi thi theo môn (Phiên UX31, X109). scopeParts(e, s) tách chữ của ô Phạm vi (e.scope) ở mỗi "<tên môn>:" → { lead, rows: [{ key, name,
     text }] }: lead là câu đứng trước môn đầu tiên ("Học kì II."), rows theo thứ tự trong chữ; con khối 10–12 đã chọn môn thì chỉ môn của con
     (studySet). null khi tách được dưới hai môn (bố mẹ tự gõ, kì IOE, thi vào 10), hoặc không có môn nào của con: chỗ gọi ghi cả chữ như cũ.
     - Tên môn so không phân biệt hoa thường, dấu (findKey: "Hoá học" là "Hóa học"), hiện theo ô Môn thi của kì; môn không có trong ô đó (lịch cũ
       ghi một môn "Tin học và Công nghệ") thì theo tên trong danh mục đề.
     - Vài môn đứng trước một dấu hai chấm ("Toán, Ngữ văn: Bài 1–5.") thì mỗi môn một dòng cùng chữ. Tên môn không có dấu hai chấm ngay sau
       ("Lịch sử và Địa lí: Lịch sử Bài 1–10, Địa lí Bài 1–15") không phải chỗ tách. Bỏ câu "Sách Kết nối tri thức với cuộc sống.".
     scopeBox(e, s): khối "Phạm vi" của #evDetail: dl#evScope, mỗi môn một dòng: tên môn đậm bên trái, bài bên phải; "trọng tâm …" xuống dòng dưới,
     chữ mờ; lời dặn dài trong ngoặc ở cuối ("(trường kiểm tra cả Bài 5 thì xem đề cương của trường)") là dòng chữ nhỏ mờ, để đọc lướt thấy ngay các
     bài; phần ngăn bằng dấu chấm phẩy (ngoài ngoặc) là dòng riêng. Dòng "Môn: …" chỉ còn khi danh sách thiếu một môn thi của kì. */
  const SCOPE_BOOK = /\s*Sách Kết nối tri thức với cuộc sống\.?/u;
  function scopeParts(e, s) {
    const t = String(e.scope || "").normalize("NFC").replace(SCOPE_BOOK, "").trim(), names = new Map(), heads = [];
    (window.ONTAP_SEED_BANKS || []).map((b) => b.subject).concat(e.subjects || []).forEach((n) => { if (n) names.set(findKey(n), n); });
    const keysOf = (w) => { const k = findKey(w), ks = names.has(k) ? [k] : k.split(" va "); return ks.every((x) => names.has(x)) ? ks : null; };
    for (let k = t.indexOf(":"), from = 0; k >= 0; k = t.indexOf(":", k + 1)) { // lùi từ dấu hai chấm: cụm ngay trước là tên môn, trước dấu phẩy có thể còn tên môn khác
      let keys = [], start = -1, end = k;
      for (let more = true; more;) {
        const seg = t.slice(from, end), cut = Math.max(...[",", ".", ";", "\n"].map((c) => seg.lastIndexOf(c))) + 1, ks = keysOf(seg.slice(cut));
        if (ks) { keys = ks.concat(keys); start = from + cut; }
        more = !!ks && seg[cut - 1] === ",";
        end = start - 1;
      }
      if (start >= 0) { heads.push({ start, keys, end: k + 1 }); from = k + 1; }
    }
    const rows = heads.flatMap((h, i) => { const text = t.slice(h.end, i + 1 < heads.length ? heads[i + 1].start : undefined).replace(/[\s,;.]+$/, "").trim(); return text ? h.keys.map((key) => ({ key, name: names.get(key), text })) : []; });
    if (new Set(rows.map((r) => r.key)).size < 2) return null;
    const st = studySet(s, e), mine = st && new Set([...st].map(findKey)), out = mine ? rows.filter((r) => mine.has(r.key)) : rows;
    return out.length ? { lead: t.slice(0, heads[0].start).trim(), rows: out } : null;
  }
  function scopeBox(e, s) {
    const p = scopeParts(e, s), subs = evSubjs(e, s), T = (x) => nb(esc(x)); // evSubjs: con khối 10–12 đã chọn môn thì chỉ môn của con (UX20)
    const mon = (list) => (list.length ? `<p>Môn: ${esc(subs.join(", "))}</p>` : "");
    if (!p) return mon(subs) + (e.scope ? `<p class="small">Phạm vi: ${T(e.scope)}</p>` : "");
    const have = new Set(p.rows.map((r) => r.key)), cap = (x) => x.charAt(0).toLocaleUpperCase("vi") + x.slice(1);
    const line = (x) => {
      const d = /^(.+?)\s*\(([^()]{30,})\)$/u.exec(x) || [x, x, ""], m = /^(.*?),?\s*(trọng tâm\s.+)$/iu.exec(d[1]) || [x, d[1], ""];
      return [[m[1], ""], [m[2], "muted"], [d[2] && d[2] + ".", "small muted"]].filter(([t]) => t).map(([t, c]) => `<span${c ? ` class="${c}"` : ""}>${T(cap(t))}</span>`).join("");
    };
    return mon(subs.filter((x) => { const k = findKey(x); return !have.has(k) && !k.split(" va ").every((y) => have.has(y)); }))
      + `<div class="label" id="evScopeH">Phạm vi</div>${p.lead ? `<p class="small">${T(p.lead)}</p>` : ""}<dl class="ev-scope" id="evScope" aria-labelledby="evScopeH">${p.rows.map((r) =>
        `<div><dt>${esc(r.name)}</dt><dd>${r.text.split(/;\s+(?![^(]*\))/).map(line).join("")}</dd></div>`).join("")}</dl>`;
  }
  function openEvent(id, grade, student) {
    const e = Store.event(id); if (!e) return;
    const u = Store.sessionUser();
    const g = grade != null ? grade : null;
    const canPlay = u.role === "student";
    const res = student ? Store.resultsFor(student.id) : null, mine = canPlay && !!student;
    const prog = mine && e.kind !== "moc" ? examProg(e, student, res).txt : "";
    const own = mine && e.kind !== "moc" ? practiceFor(e, student.grade, student) : null;
    const toDo = !own ? "" : [own.mods, own.bks, own.ioe, own.other].some((x) => x.length)
      ? `${prog ? `<p class="small prog-txt" id="evProg">${prog}</p>` : ""}<a class="linkbtn" id="evPractice" href="#/practice?ki=${encodeURIComponent(e.id)}">Ôn cho kì này →</a>`
      : `<p class="small muted" id="evNone">Chưa có bài ôn cho kì này.</p>`;
    const box = document.createElement("div");
    box.className = "panel"; box.id = "evDetail";
    box.innerHTML = `<div class="row between"><span class="label">${esc(KIND[e.kind] || "")}${e.tentative && e.start && !isPast(e) ? " · Dự kiến" : ""}</span><button class="linkbtn" id="evClose">Đóng ✕</button></div>
      <h2>${nb(esc(e.title))}</h2>
      <p>${nb(`<b>${esc(range(e))}</b> · Lớp ${esc(gradesTxt(e))}`)}</p>
      ${toDo}
      ${icsBox(e, g)}
      ${scopeBox(e, student)}
      ${e.note ? `<p class="small muted">${esc(e.note)}</p>` : ""}
      ${e.kind === "moc" || mine ? "" : `<div class="label">Bài ôn cho kì này</div>${practiceList(examItems(e, g, null, student), canPlay, false, res, null)}`}
      ${u.role === "admin" ? `<div class="row"><a class="btn sm" href="#/admin/event/${esc(e.id)}">Sửa kì thi</a></div>` : ""}`;
    const old = $("#evDetail"); if (old) old.remove();
    let anchor = $(`[data-ev="${CSS.escape(id)}"]`);
    if (anchor && anchor.nextElementSibling && anchor.nextElementSibling.classList.contains("ev-act")) anchor = anchor.nextElementSibling; // tab Lịch thi của khu phụ huynh: hàng nút dưới thẻ
    if (anchor) anchor.after(box); else view.prepend(box);
    $("#evClose").onclick = () => box.remove();
    $$("[data-ics]", box).forEach((b) => (b.onclick = icsClick(`onup-${e.id}.ics`, () => examIcs(e, +b.dataset.ics, student))));
    const cs = getComputedStyle(box), room = window.innerHeight - parseFloat(cs.scrollMarginTop) - parseFloat(cs.scrollMarginBottom);
    box.scrollIntoView({ behavior: "smooth", block: box.offsetHeight > room ? "start" : "nearest" });
  }

  /* ================= LỊCH THI CẢ NĂM ================= */
  let calGrade = null;
  /* Gom kì thi theo tháng: { months: { yyyymm: [...] }, undated: [...] }. */
  function byMonth(evs) {
    const months = {};
    evs.filter((e) => e.start).forEach((e) => { const d = pd(e.start), k = d.getFullYear() * 100 + d.getMonth(); (months[k] = months[k] || []).push(e); });
    return { months, undated: evs.filter((e) => !e.start) };
  }
  /* Kì đã qua gom một dòng, đứng đầu lịch (Phiên UX30, X99): details.grp#pastEv thu gọn sẵn, "Đã qua · 5 mục" (kì thi và mốc năm học), để kì
     chưa qua đầu tiên nằm trong màn đầu cả khi năm học đã đi quá nửa. Có ở Lịch thi của khu phụ huynh (parentCalendar), lịch cả năm của phụ
     huynh, quản trị bản lưu trên máy (renderCalendar) và danh sách ở tab Lịch thi của quản trị (renderAdmin); Lịch thi của con không có kì đã
     qua. list: các kì đã qua, theo ngày; inner: HTML các thẻ. Kì đã qua chữ màu muted, không có nhãn "Dự kiến" (eventRow, openEvent). */
  const pastBox = (list, inner) => (list.length ? `<details class="grp" id="pastEv"><summary><span class="grow"><b>${nb(`Đã qua · ${list.length} mục`)}</b></span></summary>${inner}</details>` : "");
  const pastRows = (list, row) => pastBox(list, `<div class="past-ev">${list.map(row).join("")}</div>`);
  const monthsHTML = (months, row) => Object.keys(months).sort().map((k) => `<div class="month">Tháng ${(k % 100) + 1}/${Math.floor(k / 100)}</div>${months[k].map(row).join("")}`).join("");
  /* ?g=<khối> (link "Xem cả năm" ở mục Kì thi sắp tới của báo cáo con) chọn sẵn tab khối. */
  function renderCalendar(u, query) {
    const fixed = u.role === "student" ? u.grade : null;
    const kidGrades = u.role === "parent" || (Store.cloud && u.role === "admin") ? gradesOf(Store.childrenOf(u.id)) : [];
    const gl = gradeList(kidGrades);
    if (fixed) calGrade = fixed;
    else if (query && gl.includes(+query.g)) calGrade = +query.g;
    else if (calGrade == null) calGrade = kidGrades.length === 1 ? kidGrades[0] : 0;
    // Học sinh (tab Lịch thi, UX1): chỉ kì thi chưa qua của khối mình, không có mốc năm học; mỗi kì có "Còn N ngày" (eventRow).
    // Tab "Mọi khối": chỉ kì thi của các khối đang hiện (gl), không có kì thi của khối chưa bật.
    const evs = (calGrade ? Store.events(calGrade) : shownEvents(Store.events(), gl)).filter((e) => !fixed || (e.kind !== "moc" && status(e) !== "past"));
    const { months, undated } = byMonth(evs.filter((e) => !isPast(e)));
    const student = u.role === "student" ? u : null, results = student ? Store.resultsFor(u.id) : []; // mọi kết quả, cả tự chấm (progressOf)
    const row = (e) => eventRow(e, { grade: calGrade || null, student, results });
    const year = esc(yearTxt()); // bản đám mây: năm học của lịch mặc định (UX27)
    view.innerHTML = `<div class="stack">
      ${fixed ? "" : `<div class="row between">${back("#/home", "Trang chính")}${u.role === "admin" ? `<a class="btn sm" href="#/admin/event/new">+ Thêm kì thi</a>` : ""}</div>`}
      ${fixed ? `<div><h1>Lịch thi lớp ${fixed}</h1><p class="muted small">Năm học ${year}. Ngày dự kiến sẽ đổi khi trường báo lịch.</p></div>`
        : `<div><h1>Lịch thi năm học ${year}</h1><p class="muted small">Kiểm tra định kì, IOE và các mốc năm học. Mục “Dự kiến” sẽ được cập nhật khi trường thông báo.</p></div>`}
      ${fixed ? "" : `<div class="tabs" role="group" aria-label="Chọn khối">${[[0, gl.length === 2 ? "Cả hai khối" : "Mọi khối"]].concat(gl.map((g) => [g, gradeName(g)])).map(([g, t]) => `<button data-g="${g}" aria-pressed="${calGrade === g}">${t}</button>`).join("")}</div>`}
      <div class="timeline">
        ${pastRows(evs.filter(isPast), row)}${monthsHTML(months, row)}
        ${undated.length ? `<div class="month">Chưa có lịch</div>${undated.map((e) => eventRow(e, { grade: calGrade || null, countFor: student })).join("")}` : ""}
        ${fixed && !evs.length ? emptyBox("noEvents", "hai-cau-mu", "Không còn kì thi nào", "Năm học này đã hết các kì thi. Bạn vẫn ôn lại được ở tab Bài ôn.") : ""}
      </div></div>`;
    $$("[data-g]").forEach((b) => (b.onclick = () => { calGrade = +b.dataset.g; renderCalendar(u); }));
    wireEvents(view, calGrade || null, student); wireGo();
  }

  /* ================= KHÔNG TÌM THẤY, SAI KHỐI ================= */
  function renderMissing(title, msg) {
    view.innerHTML = `<div class="stack"><section class="panel" id="missing"><h1>${esc(title)}</h1><p>${esc(msg)}</p>
      <div class="row"><button class="btn main" data-go="#/home">Về trang chính</button></div></section></div>`;
    wireGo();
  }
  const notFound = () => renderMissing("Không tìm thấy trang", "Trang này không có trong app. Có thể bạn gõ nhầm, hoặc trang đã được bỏ đi.");
  /* Học sinh chỉ làm bài của khối mình (điểm lưu vào hồ sơ). Phụ huynh, quản trị vẫn xem thử mọi khối. */
  function wrongGrade(u, g) {
    if (u.role !== "student" || +g === +u.grade) return false;
    renderMissing(`Bài này dành cho lớp ${g}`, `Bạn đang học lớp ${u.grade}. Về trang chính để chọn bài của lớp ${u.grade} nhé.`);
    return true;
  }

  /* ================= BÀI ĐÃ GỬI CHO BỐ MẸ CHƯA (bản đám mây, Phiên UX6, X10) =================
     Bản đám mây đưa kết quả vào hộp gửi trên máy rồi mới gửi lên máy chủ (js/store-supabase.js). Sau khi lưu, whenSent chờ lượt
     gửi xong (tối đa SEND_WAIT) rồi gọi cb(true) khi hồ sơ không còn bài chờ gửi, cb(false) khi còn; quá giờ thì báo chưa gửi,
     gửi xong muộn hơn thì báo lại. Phiên đăng nhập đã hết (bài nằm lại trong hộp gửi, kho đã báo "Bố mẹ đăng nhập lại…"): cb(false, true),
     nơi gọi không hiện thông báo của mình để khỏi che lời nhắc đó. Màn kết quả đề ghi một dòng (#qzSaved, savedLine), bài ôn trong khung ghi trong thông báo.
     Còn bài chưa gửi thì trang chính của con và mục Các con của khu phụ huynh có dòng "N bài chưa gửi" với nút "Gửi lại"
     (unsentBar); số bài đổi thì Store.onChange vẽ lại trang. Bản lưu trên máy không có hộp gửi: whenSent trả false, không có dòng. */
  const SEND_WAIT = 4000;
  const CLOCK = ICO('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
  function whenSent(u, cb) {
    const me = Store.user(u.id);
    if (!Store.cloud || (me && me.locked)) return false; // hồ sơ bị khóa theo gói: máy chủ không nhận bài mới, kho báo lỗi riêng
    let last = null;
    const tell = (ok) => { if (ok !== last) { last = ok; cb(ok, Store.authState() !== "ready"); } };
    const timer = setTimeout(() => tell(false), SEND_WAIT);
    Store.sendPending().then(() => { clearTimeout(timer); tell(Store.authState() === "ready" && !Store.pendingResults(u.id)); });
    return true;
  }
  // el: chỗ trống #qzSaved của màn kết quả lượt vừa lưu (đã rời màn đó thì dòng không hiện ở đâu cả)
  function savedLine(el, ok, L) {
    if (!el) return;
    el.className = "saved " + (ok ? "ok" : "wait");
    el.innerHTML = (ok ? ICO('<path d="m5 12 5 5 9-10"/>') : CLOCK) + `<span>${ok ? L.appSent : L.appPending}</span>`;
    el.hidden = false;
  }
  // userId: trang chính của con (bài của con); null: khu phụ huynh (mọi hồ sơ con của tài khoản, làm trên máy này)
  function unsentBar(userId) {
    const n = Store.pendingResults(userId);
    if (!n) return "";
    return `<div class="unsent" id="unsent" data-n="${n}">${CLOCK}<span class="grow">${userId ? `${n} bài chưa gửi cho bố mẹ` : `${n} bài làm trên máy này chưa gửi đi`}</span><button class="linkbtn" id="sendNow">Gửi lại</button></div>`;
  }
  function wireUnsent(userId) {
    const b = $("#sendNow");
    if (!b) return;
    b.onclick = async () => {
      b.disabled = true; b.textContent = "Đang gửi…";
      await Store.sendPending();
      b.disabled = false; b.textContent = "Gửi lại";
      // Phiên đăng nhập đã hết (bài vẫn nằm trên máy): không báo gì thêm, để lời nhắc "Bố mẹ đăng nhập lại…" của kho còn hiện
      if (Store.authState() !== "ready") return;
      const n = Store.pendingResults(userId);
      toast(n ? "Chưa gửi được. App sẽ thử lại khi có mạng." : "Đã gửi", 4000);
      // Lượt gửi làm đổi số bài thì kho đã vẽ lại trang (Store.onChange). Tab khác trên cùng máy gửi trước thì số bài đã đổi mà lượt
      // này không đổi gì: vẽ lại để dòng khớp số thật (sau lượt vẽ lại của kho, nếu có)
      setTimeout(() => { const bar = $("#unsent"); if (bar && bar.contains(b) && +bar.dataset.n !== n) route(); }, 0);
    };
  }

  /* ================= MỞ BÀI ÔN ================= */
  /* Ngôn ngữ của bài ôn dạng trang (TA2): lang trong data/modules.js ("en": bài IOE); không ghi thì bài chỉ có môn Tiếng Anh (ta)
     là tiếng Anh. Phần app bọc ngoài (nút quay lại, dòng ghi chú, hộp hỏi khi rời bài, thông báo lưu điểm) lấy chữ ở Quiz.TXT;
     dòng chỉ phụ huynh thấy ("Xem thử, không lưu điểm") giữ tiếng Việt. */
  const modLang = (m) => (Quiz.TXT[m.lang] ? m.lang : Object.keys(m.subjects || {}).join() === "ta" ? "en" : "vi");
  function renderPlay(u, id) {
    const m = modById(id);
    if (!m) { renderMissing("Không tìm thấy bộ ôn", "Bộ ôn này không có trong app, hoặc đã được bỏ đi."); return; }
    if (wrongGrade(u, m.grade)) return;
    const src = m.path + "?u=" + encodeURIComponent(u.id) + "&m=" + encodeURIComponent(m.id);
    const lang = modLang(m), L = Quiz.TXT[lang], en = lang === "en" ? ' lang="en"' : "";
    const note = u.role === "student" ? L.appScoreSaved : ["Xem thử, không lưu điểm", "Chế độ xem thử: điểm không được lưu."];
    view.innerHTML = `<div class="player"${en}>
      <div class="row between">${back("#/home", L.appHome)}<span class="small muted note"${u.role === "student" ? "" : ' lang="vi"'} title="${note[1]}">${note[0]}</span></div>
      <div class="pframe"><iframe id="playerFrame" title="${esc(m.title)}" src="${esc(src)}"></iframe>${sealLoad(L.appOpening, "playLoad", "over")}</div></div>`;
    $("#playerFrame").addEventListener("load", () => { const s = $("#playLoad"); if (s) s.remove(); }, { once: true }); // màn chờ hải cẩu phủ khung tới khi bài ôn tải xong
    document.body.classList.add("playing");
    wireGo();
    if (u.role !== "student") return;
    // Bài ôn đang làm một lượt thì có nút #endBtn ("Nộp bài sớm", "Dừng luyện"…), hoặc hộp hỏi lại #yesEnd của nút đó;
    // trang đầu và trang kết quả không có (hợp đồng với bài ôn, xem CLAUDE.md). Khung cùng origin nên app đọc được, không ghi gì.
    // Mở bằng file:// hoặc không đọc được khung thì không hỏi.
    const fr = $("#playerFrame");
    const busy = () => { try { const d = fr.contentDocument; return !!(d && d.querySelector("#endBtn, #yesEnd")); } catch (e) { return false; } };
    guard = Object.assign({ busy }, L.appLeavePlay);
  }
  window.addEventListener("message", (e) => {
    const fr = $("#playerFrame");
    if (!fr || e.source !== fr.contentWindow) return;
    if (location.origin !== "null" && e.origin !== location.origin) return;
    const d = e.data; if (!d || d.type !== "ontap:result") return;
    const u = Store.sessionUser(); if (!u || u.role !== "student") return;
    const m = modById(d.module); if (!m || m.grade !== u.grade) return;
    if (!(+d.t > 0)) return;
    Store.addResult({ userId: u.id, source: "module", refId: m.id, subject: (m.subjects && m.subjects[d.subject]) || "", label: d.label, mode: d.mode, r: d.r, t: d.t, s: d.s });
    const L = Quiz.TXT[modLang(m)];
    // bản đám mây (UX6): "18/20 câu đúng. Đã lưu và gửi cho bố mẹ." hoặc "… Sẽ gửi cho bố mẹ khi có mạng."
    if (!whenSent(u, (ok, expired) => expired || toast(L.appModScore(+d.r, +d.t) + " " + (ok ? L.appSent : L.appPending), ok ? 3500 : 5000))) toast(L.appSavedModule(+d.r, +d.t));
  });

  /* ================= LÀM BÀI TỪ NGÂN HÀNG ================= */
  let quizRun = null;
  /* Chế độ tập trung (Phiên UX5, X5): body.quizzing ẩn hình đại diện (nút tài khoản) của thanh trên và thanh tab dưới, chỉ còn
     logo (vẫn qua chốt rời trang). Bật khi một lượt bắt đầu, tắt khi lượt xong (opts.onStart, onEnd của Quiz.run); route() cũng tắt. */
  const focusMode = (on) => document.body.classList.toggle("quizzing", on);
  const essayN = (qs) => (qs || []).filter((q) => q.type === "essay").length;
  /* Đề ngẫu nhiên (đề có pool, xem đầu data/banks/index.js): mỗi lần mở là rút một bộ câu mới theo ma trận (Quiz.draw),
     ưu tiên câu học sinh chưa làm hoặc hay sai. Lịch sử từng câu của mỗi học sinh với mỗi đề ngẫu nhiên ghi ở localStorage
     (ontap_pool_v1: "<mã học sinh>|<mã đề>" → { <Quiz.key(câu)>: [số lần làm, số lần sai] }), chỉ trên máy này, từ opts.onMarks
     của Quiz.run: cả câu tự luận đã làm (tự chấm dưới một nửa số điểm là sai); cộng với kết quả đã lưu (dùng chung mọi máy):
     đã làm đề cố định nào trong pool.from thì câu của đề đó tính là đã làm, chủ đề nằm trong wrongTopics của kết quả (đề cố định
     đó hoặc chính đề ngẫu nhiên) thì tính là hay sai. Đề trộn còn đọc lịch sử câu của các lượt "Ôn chủ đề" cùng khối, môn (Phiên UX23a,
     X68: PoolHist.ids), nên câu con đã gặp khi ôn chủ đề đứng sau câu chưa gặp. */
  const PoolHist = (() => {
    const KEY = "ontap_pool_v1", MAX = 600;
    let mem = {};
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : mem; } catch (e) { return mem; } };
    const write = (o) => { mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* chỉ giữ trong bộ nhớ */ } };
    return {
      get: (uid, pid) => read()[uid + "|" + pid] || {},
      // mã các đề có lịch sử câu của một học sinh, bắt đầu bằng prefix (đề "Ôn chủ đề" của một khối, môn: "chu-de:<khối>:<mã môn>:")
      ids: (uid, prefix) => Object.keys(read()).filter((k) => k.startsWith(uid + "|" + prefix)).map((k) => k.slice(uid.length + 1)),
      // marks: [[mã câu, điểm 0–1]] của một lượt làm xong: mỗi câu thêm một lần làm, điểm dưới 1 thêm một lần sai.
      // late: điểm tự chấm câu tự luận sau khi nộp bài (làm như thi), lần làm đã ghi lúc nộp nên chỉ thêm lần sai.
      mark(uid, pid, marks, late) {
        const o = read(), k = uid + "|" + pid, h = (o[k] = o[k] || {});
        (marks || []).forEach(([key, pts]) => { const x = (h[key] = h[key] || [0, 0]); if (!late) x[0]++; if (pts < 1) x[1]++; });
        const keys = Object.keys(h);
        if (keys.length > MAX) keys.slice(0, keys.length - MAX).forEach((key) => delete h[key]);
        write(o);
      }
    };
  })();
  function poolHist(u, b) {
    // lịch sử câu của chính đề này cộng của mọi lượt "Ôn chủ đề" cùng khối, môn (X68), cùng mã câu Quiz.key
    const topics = b.seed ? PoolHist.ids(u.id, "chu-de:" + +b.grade + ":" + fileCode(b.file) + ":") : [];
    const locals = [PoolHist.get(u.id, b.id)].concat(topics.map((id) => PoolHist.get(u.id, id))), byRef = {};
    graded(Store.resultsFor(u.id)).filter((r) => r.source === "bank").forEach((r) => (byRef[r.refId] = byRef[r.refId] || []).push(r));
    const wrongIn = (list, topic) => list.filter((r) => (r.wrongTopics || []).includes(topic)).length;
    return (q) => {
      const k = Quiz.key(q), h = locals.reduce((a, l) => (l[k] ? [a[0] + l[k][0], a[1] + l[k][1]] : a), [0, 0]), fixed = q.src && q.src !== b.id ? byRef[q.src] || [] : [];
      return { done: h[0] + fixed.length, wrong: h[1] + wrongIn(fixed, q.topic) + (wrongIn(byRef[b.id] || [], q.topic) ? 1 : 0) };
    };
  }
  /* Lượt dở (Phiên UX16, X52): lượt đang làm của một đề (đề có sẵn, đề tự soạn, đề trộn, đề "Ôn chủ đề"; không có lượt "Ôn lại câu sai")
     giữ trên máy này để làm tiếp sau khi bị ngắt (đóng app, tải lại trang, máy tắt), localStorage ontap_resume_v1:
     { <mã học sinh>: { <mã đề>: { mode, keys, order, ans, idx, used, at } } } (state của Quiz.run, opts.onSave; mã đề "Ôn chủ đề" là topicRef).
     Chỉ có trên máy đang làm, cả ở bản đám mây (không gửi lên máy chủ). Giữ RESUME_DAYS ngày kể từ lần lưu gần nhất (at): quá hạn thì bỏ khi
     đọc; lượt có câu không còn trong đề (Quiz.canResume) thì bỏ khi mở đề (quizScreen). Lượt kết thúc (nộp bài, dừng, thoát khi chưa làm câu
     nào) thì Quiz.run gọi onSave(null); bấm "Bắt đầu lại" (#qRestartYes) thì app bỏ.
     Lượt đang chấm (Phiên 9af, L60): đề thi thử có câu tự luận, con nộp bài rồi đang tự chấm (khối #qzMark) thì lượt vẫn giữ ở đây, state
     có thêm mark (bài đang chấm), marks [số bài đã chấm, số bài], đến khi con bấm "Lưu điểm tự chấm". Hôm nay, màn mở đề ghi "Chấm tiếp". */
  const RESUME_DAYS = 7;
  const Resume = (() => {
    const KEY = "ontap_resume_v1";
    let mem = {};
    const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : mem; } catch (e) { return mem; } };
    const write = (o) => { mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* chỉ giữ trong bộ nhớ */ } };
    const live = (x) => !!x && typeof x === "object" && Array.isArray(x.keys) && x.keys.length > 0 && Array.isArray(x.ans) && Date.now() - Date.parse(x.at) <= RESUME_DAYS * DAY;
    // các lượt còn hạn của một học sinh ({ <mã đề>: lượt }); lượt quá hạn, hỏng thì xóa luôn
    const mine = (uid) => {
      const o = read(), m = o[uid];
      if (!m || typeof m !== "object") return {};
      const old = Object.keys(m).filter((id) => !live(m[id])), moved = [...OLD_REFS].flatMap(([ref, l]) => l.filter((id) => live(m[id])).map((id) => [id, ref]));
      moved.forEach(([id, ref]) => { if (!live(m[ref])) m[ref] = m[id]; delete m[id]; }); // chủ đề đã vào một nhóm (Phiên K8): lượt dở theo mã đề của nhóm
      if (old.length || moved.length) { old.forEach((id) => { if (!live(m[id])) delete m[id]; }); if (!Object.keys(m).length) delete o[uid]; write(o); }
      return o[uid] || {};
    };
    return {
      get: (uid, id) => mine(uid)[id] || null,
      // mọi lượt dở của một học sinh: [[mã đề, lượt]], lưu gần nhất trước
      list: (uid) => Object.entries(mine(uid)).sort((a, b) => Date.parse(b[1].at) - Date.parse(a[1].at)),
      set(uid, id, x) { const o = read(); o[uid] = Object.assign(o[uid] && typeof o[uid] === "object" ? o[uid] : {}, { [id]: x }); write(o); },
      drop(uid, id) { const o = read(); if (o[uid] && o[uid][id]) { delete o[uid][id]; if (!Object.keys(o[uid]).length) delete o[uid]; write(o); } }
    };
  })();
  // lượt đang chấm: { k, n } số bài đã chấm đủ mọi ý trên số bài; lượt còn đang làm: null (Phiên 9af, L60)
  const marksOf = (x) => (x.mark == null ? null : { k: Array.isArray(x.marks) ? +x.marks[0] || 0 : 0, n: Array.isArray(x.marks) ? +x.marks[1] || 1 : 1 });
  // số câu đã làm của một lượt dở (câu đã trả lời, câu đã Kiểm tra; không tính câu bỏ qua) và số phút còn lại khi làm như thi (0: ôn luyện)
  const resumeDone = (x) => x.ans.filter((a) => a && (a.done || (a.g != null && a.g !== ""))).length;
  const resumeMin = (x, b) => (x.mode === "exam" && b && +b.minutes > 0 ? Math.max(1, Math.round((b.minutes * 60 - (+x.used || 0)) / 60)) : 0);
  /* cach (Phiên UX22, X62; #/quiz/<mã>?cach=on-luyen|thi, nút chọn cách làm ở thẻ Hôm nay): vẽ màn mở đề rồi bắt đầu ngay lượt theo cách
     đó, như bấm thẻ cách làm (cach=thi mà đề không có số phút thì chỉ vẽ màn mở đề). Đề chưa tải câu hỏi: màn tải đề, tải xong thì bắt đầu.
     Lượt dở (Phiên UX16): cach=tiep vào thẳng câu đang mở của lượt dở; đề đang có lượt dở thì cach=on-luyen, thi không bắt đầu lượt mới mà
     chỉ vẽ màn mở đề có thẻ "Làm tiếp" (#qResume), để một chạm ở tab Bài ôn không làm mất lượt dở. */
  function renderQuiz(u, id, cach) {
    const b = Store.bank(id);
    if (!b || b.topicOnly) { renderMissing("Không tìm thấy đề", "Đề này không có trong app, hoặc đã được bỏ đi."); return; } // topicOnly: chỉ góp câu cho "Ôn chủ đề" (Phiên K8)
    if (wrongGrade(u, b.grade)) return;
    if (!b.questions) { loadQuiz(u, b, () => Store.loadBank(b.id).then((x) => !!(x && x.questions)), () => renderQuiz(u, id, cach)); return; }
    quizScreen(u, b, cach);
  }
  /* Lời dặn của đề dài hơn NOTE_WORDS chữ (đếm theo khoảng trắng) hoặc hơn NOTE_CHARS kí tự thu gọn trong #qNote của màn mở đề (Phiên
     UX17, X54). Ngưỡng kí tự cho đề Tiếng Anh: từ tiếng Anh dài hơn chữ tiếng Việt (lời dặn tiếng Việt đến 40 chữ dài tối đa 165 kí tự,
     lời dặn tiếng Anh đến 40 từ dài tới 262 kí tự, 6–7 dòng ở 360px, đẩy thẻ "Làm như thi" ra khỏi màn đầu). */
  const NOTE_WORDS = 40, NOTE_CHARS = 170, wordsOf = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;
  const longNote = (s) => wordsOf(s) > NOTE_WORDS || String(s || "").trim().length > NOTE_CHARS;
  /* Màn mở đề và các lượt làm của một đề đã có câu hỏi: đề trong kho (renderQuiz) hoặc đề "Ôn chủ đề" dựng trên máy (renderTopic,
     Phiên UX14: b.topic; rút như đề ngẫu nhiên, chỉ có Ôn luyện vì không có số phút). cach: xem renderQuiz. */
  function quizScreen(u, b, cach) {
    // Đề Tiếng Anh (TA2): mọi chữ quanh đề bằng tiếng Anh, lấy từ bảng chữ của js/quiz.js (Quiz.lang, Quiz.TXT, Quiz.title);
    // dòng chỉ phụ huynh thấy ("Chế độ xem thử") giữ tiếng Việt. Tên đề trong kết quả (label) vẫn là tên trong danh mục.
    const lang = Quiz.lang(b), L = Quiz.TXT[lang], en = lang === "en";
    // lượt dở của học sinh với đề này (Phiên UX16, X52): còn hạn (Resume) và mọi câu của lượt còn trong đề (đề trộn, "Ôn chủ đề": trong kho)
    let R = u.role === "student" ? Resume.get(u.id, b.id) : null;
    if (R && !Quiz.canResume(b, R)) { Resume.drop(u.id, b.id); R = null; }
    // lượt đã nộp, đang tự chấm (Phiên 9af, L60): thẻ #qResume "Chấm tiếp", mở ra là màn kết quả ở bài đang chấm
    const markR = R ? marksOf(R) : null;
    const kR = R ? resumeDone(R) : 0, nR = R ? R.keys.length : 0, modeR = R && R.mode === "exam" && (b.minutes || markR) ? "exam" : "practice";
    // lượt dở ở trang cả đề (all: true; đề làm ra giấy, Phiên UX18b, X77): thẻ #qResume, hộp #qRestart không đếm câu
    const paperR = !!R && R.all === true;
    const minR = R ? resumeMin(R, b) : 0;
    const headR = !R ? "" : markR ? L.appMark : L.appResume(minR, nR - kR);
    const noteR = !R ? "" : markR ? L.appMarkNote(markR.k, markR.n) : paperR ? L.appResumePaper(minR) : L.appResumeNote(kR, nR);
    // hist đọc lại mỗi lần rút: "Làm đề khác" tính cả lượt vừa làm xong
    const hist = () => (b.topic != null ? topicHist(u, b) : b.pool && u.role === "student" ? poolHist(u, b) : null);
    let drawn = b.pool ? Quiz.draw(b, hist(), lang) : null;
    const qs = drawn ? drawn.questions : b.questions;
    // Lần trước cùng đề: kết quả gần nhất của học sinh với đề này, lọc bằng graded() (kết quả tự chấm cùng refId tính bằng phần tư điểm).
    // Màn mở đề có thẻ "Lần trước" (UX5, X9); màn kết quả so sánh (UX1, previous) đọc lúc kết thúc lượt, trước khi lưu.
    const last = () => (u.role === "student" ? graded(Store.resultsFor(u.id)).find((x) => x.source === "bank" && x.refId === b.id) || null : null);
    const previous = () => { const r = last(); return r ? { r: r.r, t: r.t } : null; };
    /* Màn mở đề (UX5, X9): thẻ "Lần trước: 21/25 câu đúng" (lúc làm · cách làm · thời gian; chưa làm lần nào thì không có), rồi hai thẻ
       chọn cách làm, mỗi thẻ có biểu tượng và một dòng giải thích. Đề không có số phút thì chỉ có thẻ Ôn luyện. */
    const pr = last();
    const prevCard = !pr ? "" : `<section class="panel prev" id="qPrev">${ICO('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>')}<span class="grow">
        <b>${autoRes(pr) ? L.appPrevAuto(Quiz.fmtN(pr.r, lang), Quiz.fmtN(autoRes(pr), lang)) : scoredBank(b) ? L.appPrevPts(Quiz.fmtN(pr.r, lang), Quiz.fmtN(pr.t, lang)) : L.appPrev(Quiz.fmtN(pr.r, lang), pr.t)}</b><span class="small muted">${nb(esc([ago(pr.at, L), L.appPrevMode[pr.mode], pr.s > 0 ? L.appDur(pr.s) : ""].filter(Boolean).join(" · ")))}</span></span></section>`;
    const modeCard = (id, ic, head, note, main) => `<button class="mode${main ? " main" : ""}" id="${id}">${ICO(ic)}<span class="grow"><b>${head}</b><span class="small muted">${note}</span></span>${ICO('<path d="m9 6 6 6-6 6"/>')}</button>`;
    /* Dòng tóm tắt và lời dặn (Phiên UX17, X54): .hero p chỉ một dòng app dựng, ngăn bằng " · ": số câu (kèm "(N câu tự luận tự chấm)"; đề mà
       mọi câu là tự luận: "12 câu tự luận tự chấm", Phiên UX31, X111), số phút (số và "phút" không tách dòng: nbNum), cách chấm: đề tính điểm "chấm thang 10 điểm như đề thật", đề khác "có lời giải từng câu" khi mọi câu có lời giải (x). Đề trộn,
       đề "Ôn chủ đề" giữ dòng giới thiệu của chúng. Lời dặn của đề (b.note) dài (longNote) thu gọn trong details#qNote ngay sau
       hai thẻ cách làm (Linh mở đề thi thử thấy ngay "Làm như thi"); lời dặn ngắn là đoạn thứ hai của .hero. Lời dặn qua nb(): "(Bài 1–37)"
       không tách ra hai dòng (Phiên UX29). */
    const ess = essayN(qs) ? L.appEssayN(essayN(qs)) : "", allEss = qs.length > 0 && essayN(qs) === qs.length;
    const line = b.topic != null ? L.appTopicIntro(qs.length, b.questions.length, b.grades || [b.grade]) + ess
      : b.pool ? L.appPoolIntro(qs.length, b.questions.length) + ess
      : [allEss ? L.appEssayAll(qs.length) : L.appCount(qs.length) + ess, b.minutes ? L.appMin(b.minutes) : "",
        scoredBank(b) ? L.appScoredLine(Quiz.fmtN(b.pts, lang)) : qs.length && qs.every((q) => String(q.x || "").trim()) ? L.appSol : ""].filter(Boolean).join(" · ");
    const note = String(b.note || "").trim(), noteMore = longNote(note);
    view.innerHTML = `<div class="stack"${en ? ' lang="en"' : ""}>${back("#/home", L.appHome)}
      <section class="hero"><span class="label">${nb(`${L.appGrade(b.grade)} · ${en ? L.english : esc(b.subject)}${b.topic != null ? " · " + L.appTopic : b.pool ? " · " + L.appRandom : ""}`)}</span><h1>${nb(esc(Quiz.title(b, lang)))}</h1>
        <p>${nb(Quiz.nbNum(esc(line)))}.</p>${note && !noteMore ? `<p>${nb(esc(note))}</p>` : ""}
        ${drawn && drawn.notes.length ? `<p class="small" id="qNotes">${L.appNotes(esc(drawn.notes.join("; ")))}</p>` : ""}</section>
      ${prevCard}
      <div class="label" id="qModes">${L.appChoose}</div>
      <div class="modes" role="group" aria-labelledby="qModes">${R ? modeCard("qResume", P_PLAY, nb(esc(headR)), esc(noteR), true) : ""}${modeCard("qPractice", P_BOOK, L.appPractice, L.appPracticeNote, !R)}${b.minutes ? modeCard("qExam", P_CLOCK, nb(esc(L.appExam(b.minutes))), L.appExamNote) : ""}</div>
      ${noteMore ? `<details class="panel note-more" id="qNote"><summary><span class="grow"><b>${L.appNoteHead}</b><span class="small muted">${scoredBank(b) ? L.appNoteSub : L.appNoteTerm}</span></span></summary><p>${nb(esc(note))}</p></details>` : ""}
      ${u.role !== "student" ? `<div class="notice" lang="vi">Chế độ xem thử: điểm không được lưu.</div>` : ""}</div>`;
    wireGo();
    // Báo câu sai (Phiên R1): ai cũng báo được, kể cả phụ huynh, quản trị đang xem thử. Câu của đề ngẫu nhiên ghi mã đề gốc (q.src)
    // để người làm đề tìm đúng file; mỗi người chỉ báo một câu một lần (link thành "Đã báo câu này").
    const bankOf = (q) => q.src || b.id;
    /* resume: lượt dở làm tiếp (Phiên UX16): Quiz.run nhận cả đề (đề trộn, "Ôn chủ đề": cả kho) và tự lấy đúng các câu của lượt. onSave: giữ
       lượt đang làm của học sinh trên máy này (Resume; xem thử thì không giữ). */
    const start = (mode, resume) => {
      const run = (quizRun = Quiz.run(view, !resume && drawn ? Object.assign({}, b, { questions: drawn.questions }) : b, {
        mode, lang, onExit: () => go("#/home"), resume: resume || null,
        onSave: u.role === "student" ? (state) => (state ? Resume.set(u.id, b.id, state) : Resume.drop(u.id, b.id)) : undefined, keepDays: RESUME_DAYS,
        // Chế độ tập trung (UX5, X5): trong lúc làm một lượt (cả "Làm lại", "Ôn lại câu sai"), thanh trên chỉ còn logo
        onStart: () => focusMode(true), onEnd: () => focusMode(false),
        name: u.role === "student" ? u.name : "", previous: u.role === "student" ? previous : undefined,
        // "Làm đề khác" ở trang kết quả: rút bộ câu mới (đã tính cả lượt vừa làm); kho chỉ có từng ấy câu thì là "Làm lại"
        redraw: b.pool && b.questions.length > qs.length ? () => { drawn = Quiz.draw(b, hist(), lang); if (drawn.notes.length) toast(L.appNotesToast(drawn.notes.join("; "))); return { questions: drawn.questions }; } : undefined,
        // lịch sử câu của đề ngẫu nhiên (cả đề "Ôn chủ đề"), chỉ của học sinh (xem PoolHist)
        onMarks: b.pool && u.role === "student" ? (marks, late) => PoolHist.mark(u.id, b.id, marks, late) : undefined,
        // chủ đề cần ôn thêm ở màn kết quả có nút "Ôn 10 câu: …" (UX14, X48): chỉ đề có sẵn, của học sinh; đề "Ôn chủ đề" không có nút.
        // topicN: số câu của lượt đó, để chủ đề ít câu ghi "Ôn 3 câu: …" (Phiên UX29); danh mục không có chủ đề đó thì không có nút
        topicHref: u.role === "student" && b.seed ? (t) => (topicN(b.grade, fileCode(b.file), t) ? topicHref(b.grade, fileCode(b.file), t) : "") : undefined,
        topicN: (t) => topicN(b.grade, fileCode(b.file), t),
        topicName: b.seed ? (t) => topicName(b.grade, fileCode(b.file), t) : undefined, // chủ đề đã vào một nhóm ghi tên của nhóm (Phiên K8)
        nextTopic: u.role === "student" && b.topic != null ? () => nextTopicOf(u, b.id) : undefined, // nút "Ôn tiếp: <chủ đề>" (UX30, X100)
        reported: (q) => Store.reports().some((r) => r.userId === u.id && r.bankId === bankOf(q) && r.qKey === q.key),
        onReport: (q, { reason, note }) => Store.addReport({ userId: u.id, bankId: bankOf(q), qKey: q.key, qText: Quiz.text(q), reason, note }),
        reportLocal: !Store.cloud, // lời cảm ơn khi gửi xong (UX28): bản lưu trên máy nhờ bố mẹ, thầy cô gửi câu cho OnUp
        onFinish: (res) => {
          if (u.role !== "student") return;
          // lượt ôn luyện dừng giữa chừng (Ôn chủ đề: Phiên UX23a; mọi đề: Phiên UX16, X52): Quiz.run trả mode "part" khi lượt kết thúc trước
          // câu cuối; vẫn tính điểm, số bài, chuỗi ngày, không tính là đã làm bài đó (isPart); dòng kết quả ghi "· dừng giữa chừng"
          Store.addResult(Object.assign({ userId: u.id, source: "bank", refId: b.id, subject: b.subject, label: b.title }, res));
          // bản đám mây (UX6): dòng #qzSaved ở màn kết quả và thông báo ghi bài đã gửi cho bố mẹ chưa; bản lưu trên máy giữ "Đã lưu kết quả"
          // Quiz.run gọi onFinish ngay trước khi vẽ màn kết quả (lưu điểm tự chấm khi làm như thi: màn đó đã có): lấy chỗ trống của đúng màn
          // này ở microtask kế tiếp, xếp trước mọi lần whenSent gọi lại. Gửi xong muộn mà đã sang lượt khác thì không ghi (chỗ đó đã bị gỡ).
          let line = null;
          Promise.resolve().then(() => (line = $("#qzSaved")));
          if (!whenSent(u, (ok, expired) => { if (line && line.isConnected) savedLine(line, ok, L); if (!expired) toast(ok ? L.appSent : L.appPending, ok ? 3000 : 5000); })) toast(res.mode === "self" ? L.appSavedSelf : L.appSaved);
        }
      }));
      // Xem thử (phụ huynh, quản trị) không lưu điểm nên không cần hỏi.
      // Gọi qua run: "Làm lại" thay busy/answered/submit của lượt mới vào cùng đối tượng.
      // Chưa trả lời câu nào thì rời là thoát đề, không nộp (nộp cũng không lưu điểm).
      // "Để sau" (Phiên UX24, X71; khung Q2): đã trả lời ít nhất một câu, không phải "Ôn lại câu sai", cả ôn luyện lẫn làm như thi, hộp có
      // link #leaveLater (chữ L.later); later() lưu lượt dở và dừng đồng hồ (run.stop), không nộp, không lưu kết quả.
      if (u.role === "student") guard = {
        busy: () => run.busy(),
        leave: () => (run.answered() ? run.submit() : run.stop()),
        later: () => run.stop(),
        text: () => (!run.answered() ? L.appLeaveNone : run.retry ? L.appLeaveRetry : Object.assign({ later: L.later }, run.exam ? leaveExam() : L.appLeavePractice))
      };
      // làm như thi (Phiên UX18b, X78): câu còn trống chỉ là câu tự luận (đề làm ra giấy: mọi câu) thì "Bạn chấm 15 câu tự luận ngay sau khi
      // nộp." (đếm như lời hỏi khi nộp bài, run.left); còn câu chấm tự động trống (hay không còn câu trống) thì giữ "Câu chưa làm tính là sai."
      const leaveExam = () => { const [a, e] = run.left(); return !a && e ? Object.assign({}, L.appLeaveExam, { note: L.appLeaveEssay(e) }) : L.appLeaveExam; };
    };
    /* Đề có lượt dở (Phiên UX16, khung U1, U2): thẻ #qResume là thẻ chính; bấm "Ôn luyện" hay "Làm như thi" thì hỏi lại ngay dưới .modes
       (.confirm#qRestart: "Bắt đầu lại" bỏ lượt dở rồi bắt đầu lượt mới theo thẻ vừa bấm, "Thôi" đóng hộp, giữ lượt dở). */
    const restart = (mode) => {
      let box = $("#qRestart");
      if (!box) {
        $(".modes").insertAdjacentHTML("afterend", `<div class="confirm" id="qRestart"><div>${esc(markR ? L.appRestart.askMark : paperR ? L.appRestart.askPaper : L.appRestart.ask(kR, nR))}</div><div class="row"><button class="btn danger" id="qRestartYes">${L.appRestart.yes}</button><button class="btn ghost" id="qRestartNo">${L.appRestart.no}</button></div></div>`);
        box = $("#qRestart");
        $("#qRestartNo").onclick = () => box.remove();
      }
      $("#qRestartYes").onclick = () => { Resume.drop(u.id, b.id); start(mode); };
      $("#qRestartNo").focus({ preventScroll: true });
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    if (R) $("#qResume").onclick = () => start(modeR, R);
    $("#qPractice").onclick = () => (R ? restart("practice") : start("practice"));
    if ($("#qExam")) $("#qExam").onclick = () => (R ? restart("exam") : start("exam"));
    if (cach) {
      // Vào thẳng câu 1 (UX22): địa chỉ bỏ ?cach (#/quiz/<mã>; đề "Ôn chủ đề": #/chu-de/<khối>/<mã môn>/<chủ đề>, Phiên UX23a; replaceState,
      // không có hashchange) và shownHash theo, nên tải lại trang thì về màn mở đề, không tự làm lại; nút Back về trang trước (Hôm nay, tab
      // Bài ôn), đang làm thì hỏi như khi bấm thẻ cách làm (chốt rời trang). Có lượt dở (UX16): chỉ cach=tiep bắt đầu, vào câu đang mở.
      try { history.replaceState(history.state, "", (location.hash || "").split("?")[0] || "#/quiz/" + b.id); } catch (e) { /* trình duyệt chặn: giữ địa chỉ cũ */ }
      shownHash = location.hash;
      if (R) { if (cach === "tiep") start(modeR, R); return; }
      const mode = cach === "on-luyen" ? "practice" : cach === "thi" && b.minutes ? "exam" : null;
      if (mode) start(mode);
    }
  }
  /* Câu hỏi của đề có sẵn chỉ tải khi mở đề (Store.loadBank). Tải xong mà đã sang màn hình khác thì thôi. Mất mạng mà
     chưa mở đề nào của môn này lần nào (chưa có trong đệm của sw.js) thì báo và cho thử lại. load() → Promise<true khi đã có câu hỏi>;
     again(): vẽ lại màn hình của đề (tải xong, bấm Thử lại). Đề "Ôn chủ đề" (UX14) tải mọi file câu hỏi của khối, môn. */
  function loadQuiz(u, b, load, again) {
    const lang = Quiz.lang(b), L = Quiz.TXT[lang]; // đề Tiếng Anh: màn tải đề cũng bằng tiếng Anh (TA2)
    view.innerHTML = `<div class="stack"${lang === "en" ? ' lang="en"' : ""}>${back("#/home", L.appHome)}
      <section id="qLoad">${sealLoad(L.appLoading)}</section></div>`;
    wireGo();
    const box = $("#qLoad");
    const failed = () => {
      if (!box.isConnected) return;
      box.className = "panel";
      box.innerHTML = `<h1>${nb(esc(Quiz.title(b, lang)))}</h1><p>${L.appLoadFail}</p>
        <p class="small muted">${L.appLoadTip}</p>
        <div class="row"><button class="btn main" id="qRetry">${L.appRetry}</button></div>`;
      $("#qRetry").onclick = again;
    };
    load().then((ok) => { if (box.isConnected) { if (ok) again(); else failed(); } }, failed);
  }

  /* ================= ÔN CHỦ ĐỀ (Phiên UX14, X48) =================
     #/chu-de/<khối>/<mã môn>/<chủ đề> (chủ đề mã hóa bằng encodeURIComponent; lối vào: tab Kết quả, bài phụ ở Hôm nay, nút ở #qzTopics
     của màn kết quả): 10 câu của một chủ đề, rút từ mọi đề có sẵn của khối, môn (Quiz.topicBank; đề tự soạn không rút; chủ đề là một nhóm
     thì cả đề của lớp dưới ghi trong ONTAP_TOPIC_GROUPS: Phiên K8) bằng Quiz.draw với ma trận một chủ đề, câu cùng đoạn đọc rút cả đoạn như K4. Ưu tiên câu chưa làm, hay sai (topicHist), bằng điểm thì câu của kì gần
     nhất trước (termRank). Chạy ở quizScreen như đề ngẫu nhiên: chỉ có Ôn luyện, "Làm đề khác" khi kho có hơn 10 câu, lịch sử câu ở
     PoolHist theo mã đề. Lưu như đề: source "bank", refId topicRef(…) = "chu-de:<khối>:<mã môn>:<chủ đề>", label "<môn> <khối> · Ôn
     chủ đề · <chủ đề>", wrongTopics như đề, nên báo cáo tuần, chủ đề hay sai tính như đề thường; không phải bài ôn của kì thi nào nên
     tiến độ kì thi (progressOf) và gợi ý bài ôn chưa làm (weekTips) không tính; tiến độ chủ đề của tab Bài ôn (topicProgress, Phiên UX23a) tính
     theo refId. cach (Phiên UX23a): #/chu-de/…?cach=on-luyen (dòng chủ đề ở tab Bài ôn) vẽ màn mở đề rồi bắt đầu ngay lượt ôn luyện, như ?cach
     của UX22 (quizScreen); chưa tải câu hỏi thì màn tải đề, tải xong thì bắt đầu. Lượt dừng giữa chừng lưu mode "part" (quizScreen, onFinish).
     Lượt làm hết: màn kết quả có nút "Ôn tiếp: <chủ đề kế tiếp>" (nextTopicOf; Phiên UX30, X100). */
  /* Đề góp câu của một chủ đề: mọi đề có sẵn của khối, môn (cả đề topicOnly: chỉ góp câu, Phiên K8), chủ đề là một nhóm (grp: groupOf) thì
     thêm đề của các file khác trong nhóm (lớp dưới). Đề của file khác không gắn kì thi nào của khối nên câu của khối con đứng trước (termRank). */
  const seedOf = (g, code, grp) => { const own = +g + "-" + code + ".js", files = new Set([own].concat(grp ? grp.from.map((y) => y[0]) : []));
    return Store.banks(null, true).filter((x) => x.seed && files.has(x.file)).sort((a, b) => (a.file !== own) - (b.file !== own)); };
  /* thứ tự kì của đề nguồn: kì thi sắp tới (hoặc đang diễn ra) gần nhất, rồi các kì đã qua (gần nhất trước), rồi các kì sau; đề không gắn
     kì nào cuối. Kì sắp tới là kì thường như nextEvent (kì IOE là phần tự chọn, Phiên 9aa, L54: ngày 10/1–6/3/2027 kì gần nhất của lớp 4, 6
     là IOE cấp tỉnh, đề giữa kì II vẫn đứng trước đề các kì đã qua) */
  function termRank(grade) {
    const evs = Store.events(grade).filter((e) => e.kind !== "moc" && e.start), k = evs.findIndex((e) => e.kind !== "ioe" && status(e) !== "past");
    const order = k < 0 ? evs.slice().reverse() : [evs[k]].concat(evs.slice(0, k).reverse(), evs.slice(k + 1)), rank = {};
    order.forEach((e, i) => (e.banks || []).forEach((id) => { if (!(id in rank)) rank[id] = i; }));
    return (id) => (id in rank ? rank[id] : order.length);
  }
  /* Lịch sử câu của đề "Ôn chủ đề": PoolHist của chính đề này và của các đề ngẫu nhiên cùng khối, môn (cùng mã câu Quiz.key), cộng kết
     quả đã lưu của đề cố định gốc (như poolHist: đã làm đề đó thì câu tính là đã làm, chủ đề nằm trong wrongTopics thì tính là sai).
     Cộng thêm b.rank[mã đề gốc] / 1000 vào số lần làm: chỉ phân thứ tự các câu bằng điểm (kì gần nhất trước), kể cả khi xem thử.
     Chủ đề là một nhóm (Phiên K8): thêm lịch sử câu của đề "Ôn chủ đề" từng chủ đề góp câu (b.olds: lượt làm trước khi gộp, hay từ lớp
     dưới); chủ đề sai của đề gốc so theo tên cũ của câu (topic0). */
  function topicHist(u, b) {
    const me = u.role === "student", locals = me ? [b.id].concat(b.pools || [], b.olds || []).map((pid) => PoolHist.get(u.id, pid)) : [], byRef = {};
    if (me) graded(Store.resultsFor(u.id)).filter((r) => r.source === "bank").forEach((r) => (byRef[r.refId] = byRef[r.refId] || []).push(r));
    const memo = new Map(), fixed = (id) => { if (!memo.has(id)) { const x = Store.bank(id); memo.set(id, x && !x.pool ? byRef[id] || [] : []); } return memo.get(id); };
    const wrongIn = (list, topic) => list.filter((r) => (r.wrongTopics || []).some((t) => topicKey(t) === topic)).length;
    return (q) => {
      const k = Quiz.key(q), h = locals.reduce((a, l) => (l[k] ? [a[0] + l[k][0], a[1] + l[k][1]] : a), [0, 0]), f = fixed(q.src);
      return { done: h[0] + f.length + ((b.rank && b.rank[q.src]) || 0) / 1000, wrong: h[1] + wrongIn(f, q.topic0 || b.topic) };
    };
  }
  function renderTopic(u, g, code, enc, cach) {
    let topic = "";
    try { topic = decodeURIComponent(enc || ""); } catch (e) { topic = enc || ""; }
    const grp = groupOf(g, code, topic), file = +g + "-" + code + ".js";
    topic = topicName(g, code, topic); // địa chỉ của chủ đề đã vào một nhóm mở đề của nhóm (Phiên K8)
    const srcs = seedOf(g, code, grp);
    if (!topic || !srcs.some((x) => x.file === file)) return notFound();
    if (wrongGrade(u, g)) return;
    const subject = srcs[0].subject, meta = { id: topicRef(g, code, topic), title: `${subject} ${+g} · Ôn chủ đề · ${topic}`, grade: +g, subject };
    // đã tải mọi file câu hỏi của khối, môn (nhóm: cả file của lớp dưới): đề nào cũng có câu hỏi (đề ngẫu nhiên thiếu đề gốc thì thôi, khi
    // file của nó đã tải)
    const ready = () => { const l = seedOf(g, code, grp); return l.every((x) => x.questions || (x.pool && l.some((y) => y.file === x.file && y.questions))); };
    const again = () => renderTopic(u, g, code, enc, cach);
    if (!ready()) {
      const files = [...new Set(srcs.filter((x) => !x.questions).map((x) => x.file))];
      loadQuiz(u, meta, () => Promise.all(files.map((f) => Store.loadBank(srcs.find((x) => x.file === f).id))).then(ready), again);
      return;
    }
    if (practiceAt && practiceAt.uid === u.id && topicN(g, code, topic) >= Quiz.TOPIC_MIN) practiceAt.href = topicHref(g, code, topic); // "Ôn tiếp": tab Bài ôn mở môn vừa ôn (UX30)
    const rank = termRank(+g), sorted = srcs.slice().sort((a, b) => rank(a.id) - rank(b.id));
    const b = Object.assign(Quiz.topicBank(sorted, topic, meta, grp), { rank: Object.fromEntries(sorted.map((x) => [x.id, rank(x.id)])), pools: sorted.filter((x) => x.pool).map((x) => x.id),
      grades: topicGrades(g, code, topic), olds: grp ? grp.from.map((y) => rawRef(parseInt(y[0], 10), fileCode(y[0]), y[1])) : [] });
    if (!b.questions.length) {
      const lang = Quiz.lang(b), L = Quiz.TXT[lang];
      view.innerHTML = `<div class="stack"${lang === "en" ? ' lang="en"' : ""}>${back("#/home", L.appHome)}${emptyBox("noTopic", "hai-cau-xam", esc(L.appTopicEmpty), L.appTopicNone(esc(topic), +g), "")}</div>`;
      wireGo();
      return;
    }
    quizScreen(u, b, cach);
  }

  /* ---------------- câu bị báo sai (Phiên R1; có người nhận, có hồi âm: Phiên UX28, X84) ----------------
     Bản lưu trên máy (Quản trị → Dữ liệu, khung M6): mọi câu đã báo trên máy, nút "Chép để gửi" chép văn bản gọn (reportText) để
     gửi cho OnUp theo cách liên hệ của js/config.js (contactOf: contactUrl https:, tel:, sms:, mailto:; link chữ contactText, văn bản
     chép có dòng "Gửi cho OnUp: …"); không có thì "Chép rồi gửi cho người làm đề (Zalo, tin nhắn)". Bản đám mây: báo cáo đã lên máy
     chủ, chủ app xử lí ở trang admin; câu của con ở thẻ của con (kidRpLine, M2), hồ sơ của con (#rpReports, M3), Hôm nay của con
     (#fixedNote, M4); Cài đặt → Chuyển dữ liệu và sao lưu chỉ còn câu Phụ huynh tự báo khi xem thử (không có câu nào thì không có mục).
     Nhãn trạng thái (rpTag): "Chờ xem" / "Đã sửa 11/12" (ngày từ statusAt; máy chủ chưa có cột thì "Đã sửa") / "Giữ nguyên". */
  const REASON = Object.fromEntries(Quiz.REASONS);
  const bankTitle = (id) => { const b = Store.bank(id); return b ? bankName(b) : id; }; // tên hiển thị (UX22); văn bản chép vẫn kèm mã đề
  const whoName = (id) => { const w = Store.user(id); return w ? w.name : "?"; };
  const dmAt = (iso) => dm(isoDay(new Date(iso))); // "2/12" từ thời điểm ISO
  const ownRp = (r) => { const w = Store.user(r.userId); return !w || w.role !== "student"; }; // câu Phụ huynh báo khi xem thử
  const contactOf = () => {
    const c = window.ONTAP_CONFIG || {}, url = String(c.contactUrl || "").trim();
    return /^(https:|tel:|sms:|mailto:)/i.test(url) ? { txt: String(c.contactText || "").trim() || "Nhắn cho OnUp", url } : null;
  };
  function reportText(list) {
    const school = Store.settings().schoolName, ct = contactOf();
    return [`Báo câu sai · OnUp${school ? " · " + school : ""} · ${list.length} câu`].concat(list.map((r, i) =>
      [`${i + 1}) ${bankTitle(r.bankId)} · ${REASON[r.reason] || r.reason}`, `Câu: ${r.qText}`, r.note ? `Ghi chú: ${r.note}` : "",
        `${whoName(r.userId)} · ${ago(r.at)} · ${r.bankId} · ${r.qKey}`].filter(Boolean).join("\n")), ct ? [`Gửi cho OnUp: ${ct.txt} · ${ct.url}`] : []).join("\n\n");
  }
  const rpTag = (r) => (r.status === "fixed" ? `<span class="tag ok">Đã sửa${r.statusAt ? " " + dmAt(r.statusAt) : ""}</span>`
    : r.status === "rejected" ? `<span class="tag keep">Giữ nguyên</span>` : `<span class="tag">Chờ xem</span>`);
  /* một câu đã báo: tên đề, câu (tối đa hai dòng), "<lí do> · <ai báo> <ngày>". cloud: có nhãn trạng thái, không có ghi chú (khung M3);
     bản lưu trên máy: thêm ghi chú sau lí do như trước Phiên UX28 (văn bản chép luôn có ghi chú) */
  const rpItem = (r, who, cloud) => `<div class="item rp-item"><span class="grow"><span class="rp-top"><b>${nb(esc(bankTitle(r.bankId)))}</b>${cloud ? rpTag(r) : ""}</span>
    <span class="small rp-q2">${Quiz.nbNum(esc(r.qText))}</span><span class="small muted">${esc(REASON[r.reason] || r.reason)}${!cloud && r.note ? " · “" + esc(r.note) + "”" : ""} · ${esc(who)} ${dmAt(r.at)}</span></span></div>`;
  function reportsPanel(cloud) {
    const list = cloud ? Store.reports().filter(ownRp) : Store.reports(), more = list.length > 50 ? `<p class="small muted">Chỉ hiện 50 câu mới nhất.</p>` : "";
    if (cloud) return !list.length ? "" : `<section class="panel" id="reportsBox"><h3>Câu bạn báo sai (${list.length})</h3>
      <p class="small">Câu bạn báo khi xem thử đề. OnUp xem từng câu; câu con báo ghi ở hồ sơ của từng con.</p>
      <div class="list">${list.slice(0, 50).map((r) => rpItem(r, "bạn báo", true)).join("")}</div>${more}</section>`;
    const ct = contactOf();
    return `<section class="panel" id="reportsBox"><h3>Câu bị báo sai${list.length ? ` (${list.length})` : ""}</h3>
      ${list.length ? `<p class="small" id="rpHow">Các câu học sinh đã báo trên máy này. ${ct ? "Chép rồi gửi cho OnUp:" : "Chép rồi gửi cho người làm đề (Zalo, tin nhắn)."}</p>
        ${ct ? `<a class="linkbtn rp-contact" id="rpContact" href="${esc(ct.url)}"${/^https:/i.test(ct.url) ? ` target="_blank" rel="noopener"` : ""}>${esc(ct.txt)}</a>` : ""}
        <div class="row"><button class="btn sm" id="copyReports">Chép để gửi</button></div>
        <div class="list">${list.slice(0, 50).map((r) => rpItem(r, whoName(r.userId) + " ·")).join("")}</div>${more}`
        : `<p class="small muted">Chưa có câu nào bị báo. Khi làm bài, dưới lời giải có link “Báo câu này sai”.</p>`}</section>`;
  }

  /* ================= QUẢN TRỊ ================= */
  /* Bản lưu trên máy: năm tab quản trị của thầy cô (ADMIN_TABS). Bản đám mây gọi phần này là "Khu phụ huynh" (areaName, UX27) với ba mục
     (PARENT_TABS, Phiên UX2): Các con (mặc định; thẻ từng con, kidCard) · Lịch thi (xem và sửa ngày ở cùng một chỗ, parentCalendar) · Cài đặt
     (hồ sơ con, nhắc con ôn bài, đề tự soạn, rồi hai trang con: Chuyển dữ liệu và sao lưu #/admin/data, Tài khoản #/account; tên gia đình sửa
     ở trang Tài khoản, #famBox, UX27). #/admin/users (địa chỉ cũ)
     về Cài đặt; #/admin/banks là trang "Đề tự soạn" (đề tự nhập trước, đề có sẵn thu gọn) với tab Cài đặt đang chọn. */
  const ADMIN_TABS = [["overview", "Tổng quan"], ["users", "Tài khoản"], ["events", "Lịch thi"], ["banks", "Ngân hàng đề"], ["data", "Dữ liệu"]];
  const PARENT_TABS = [["overview", "Các con"], ["events", "Lịch thi"], ["settings", "Cài đặt"]];
  const SETTINGS_SUB = { users: "settings", banks: "settings", data: "settings" }; // bản đám mây: trang con của Cài đặt
  const adminKeys = () => (Store.cloud ? PARENT_TABS.map(([k]) => k).concat(Object.keys(SETTINGS_SUB)) : ADMIN_TABS.map(([k]) => k));
  function adminTabs(cur) {
    const tabs = Store.cloud ? PARENT_TABS : ADMIN_TABS, on = Store.cloud ? SETTINGS_SUB[cur] || cur : cur;
    return `<div class="tabs" role="group" aria-label="${Store.cloud ? "Mục trong " + esc(areaName(true)) : "Mục quản trị"}">${tabs.map(([k, t]) => `<button data-go="#/admin/${k}" aria-pressed="${k === on}">${t}</button>`).join("")}</div>`;
  }
  const fullMsg = () => `Tài khoản đã có đủ ${(Store.plan() || {}).maxChildren || 0} hồ sơ con theo gói hiện tại.`;
  const itemLink = (href, title, sub, lead) => `<a class="item" href="${href}" style="color:inherit;text-decoration:none">${lead || ""}<span class="grow"><b>${title}</b><span class="small muted">${sub}</span></span><span aria-hidden="true">›</span></a>`;
  /* Tab Lịch thi của khu phụ huynh (bản đám mây, Phiên UX2): cả năm học, gom theo tháng như renderCalendar, chỉ kì thi của các khối
     con đang học (chưa có hồ sơ con thì mọi khối đang mở), chọn khối bằng tab "Lớp 4 · Bin"; ?g=<khối> chọn sẵn. Dưới mỗi kì thi
     dự kiến (hoặc chưa có ngày) có nút "Trường đã báo lịch? Sửa ngày": hộp sửa ngày mở ngay dưới thẻ (openFix, #fixBox), Lưu thì bỏ
     cờ dự kiến; kì thi khác có link "Sửa ngày, bài ôn" sang form đầy đủ. Kì đã qua ở #pastEv (pastBox, Phiên UX30), dưới thẻ chỉ có link "Sửa"
     như mốc năm học. Bấm thẻ vẫn mở chi tiết kì thi (openEvent). #/calendar của phụ huynh và link "Xem cả năm" ở báo cáo của con đều về
     đây: lịch thi chỉ có một chỗ. */
  function parentCalendar(query) {
    const kids = Store.users("student"), kg = gradesOf(kids), gl = kg.length ? kg : gradeList();
    if (query && gl.includes(+query.g)) calGrade = +query.g;
    else if (calGrade == null || (calGrade && !gl.includes(calGrade))) calGrade = gl.length === 1 ? gl[0] : 0;
    const evs = calGrade ? Store.events(calGrade) : Store.events().filter((e) => (e.grades || []).some((g) => gl.includes(g)));
    const { months, undated } = byMonth(evs.filter((e) => !isPast(e)));
    const tabLabel = (g) => { const n = kids.filter((k) => +k.grade === g).map((k) => k.name).join(", "); return gradeName(g) + (n ? " · " + n : ""); };
    const act = (e) => `<div class="ev-act">${e.kind !== "moc" && !isPast(e) && (e.tentative || !e.start) ? `<button class="linkbtn" data-fix="${esc(e.id)}">Trường đã báo lịch? ${e.start ? "Sửa" : "Thêm"} ngày</button>`
      : `<a class="linkbtn" href="#/admin/event/${esc(e.id)}">${e.kind === "moc" || isPast(e) ? "Sửa" : "Sửa ngày, bài ôn"}</a>`}</div>`;
    const row = (e) => eventRow(e, { grade: calGrade || null }) + act(e);
    return `<div class="row between"><p class="muted small" style="flex:1">Năm học ${esc(yearTxt())}. Kì thi “Dự kiến” sẽ được cập nhật khi trường thông báo: bấm “Trường đã báo lịch? Sửa ngày” ngay dưới kì thi đó.</p><a class="btn main sm" href="#/admin/event/new">+ Thêm kì thi</a></div>
      ${gl.length > 1 ? `<div class="tabs" role="group" aria-label="Chọn khối">${[[0, gl.length === 2 ? "Cả hai khối" : "Mọi khối"]].concat(gl.map((g) => [g, tabLabel(g)])).map(([g, t]) => `<button data-g="${g}" aria-pressed="${calGrade === g}">${nb(esc(t))}</button>`).join("")}</div>` : ""}
      <div class="timeline" id="parentCal">${pastRows(evs.filter(isPast), row)}${monthsHTML(months, row)}
        ${undated.length ? `<div class="month">Chưa có lịch</div>${undated.map(row).join("")}` : ""}
        ${evs.length ? "" : `<div class="panel muted">Chưa có kì thi nào. Bấm “Thêm kì thi”.</div>`}</div>
      <div class="row"><button class="btn ghost sm" id="resetEv">Khôi phục lịch mặc định</button></div><div id="resetArea"></div>`;
  }
  function openFix(u, id) {
    const e = Store.event(id), btn = $(`[data-fix="${CSS.escape(id)}"]`); if (!e || !btn) return;
    const old = $("#fixBox"); if (old) old.remove();
    const f = document.createElement("form");
    f.className = "panel fix"; f.id = "fixBox"; f.autocomplete = "off"; f.setAttribute("aria-label", "Sửa ngày thi");
    f.innerHTML = `<b>Trường đã báo lịch? Sửa ngày cho đúng.</b><span class="small muted">${nb(esc(e.title))}</span>
      <div class="form"><label class="field"><span>Từ ngày</span><input type="date" id="fxStart" value="${esc(e.start || "")}"></label>
        <label class="field"><span>Đến ngày (để trống nếu thi một ngày)</span><input type="date" id="fxEnd" value="${esc(e.end && e.end !== e.start ? e.end : "")}"></label></div>
      <div class="checks"><label><input type="checkbox" id="fxOfficial" checked>Đây là lịch chính thức của trường</label></div>
      <div id="fxErr"></div>
      <div class="row"><button class="btn main sm" type="submit">Lưu</button><button class="btn ghost sm" type="button" id="fxNo">Thôi</button></div>`;
    btn.closest(".ev-act").after(f);
    $("#fxNo").onclick = () => f.remove();
    f.onsubmit = (ev) => {
      ev.preventDefault();
      const start = $("#fxStart").value, end = $("#fxEnd").value;
      try {
        if (!start) throw new Error("Chọn ngày thi (từ ngày).");
        Store.upsertEvent(Object.assign({}, e, { start, end: end || null, tentative: !$("#fxOfficial").checked }));
        toast("Đã lưu ngày thi"); renderAdmin(u, "events");
      } catch (err) { $("#fxErr").innerHTML = `<div class="fb bad">${esc(err.message)}</div>`; }
    };
    f.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function renderAdmin(u, tab, query) {
    if (u.role !== "admin") { go("#/home"); return; }
    tab = adminKeys().includes(tab) ? tab : "overview";
    const cloud = !!Store.cloud;
    if (cloud && tab === "users") tab = "settings"; // địa chỉ cũ của tab Hồ sơ con
    let body = "";
    const kidRow = (x) => itemLink("#/admin/user/" + esc(x.id), esc(x.name), `${esc(gradeTxt(x))} · ${x.hasPin ? "có mã PIN" : "không có mã PIN"}${esc(lockTag(x))}`, avatar(x));
    if (tab === "overview" && cloud) {
      // Thẻ "Bắt đầu trong 3 bước" (UX3) đứng đầu đến khi một con đã học; chưa có hồ sơ con thì chỉ có thẻ này (nút thêm nằm trong thẻ).
      const studs = Store.users("student"), max = (Store.plan() || {}).maxChildren || 0;
      body = `${unsentBar(null)}<section class="sec" id="kids">${startDone(studs) ? "" : startCard(studs)}${studs.map(kidCard).join("")}
        ${studs.length ? `<div class="row">${Store.can("addChild") ? `<a class="btn sm" href="#/admin/user/new?role=student">+ Thêm hồ sơ con</a>` : ""}<span class="small muted">${studs.length}/${max} hồ sơ${Store.can("addChild") ? "" : " · " + esc(fullMsg())}</span></div>${kidsHint}` : ""}</section>`;
    } else if (tab === "overview") {
      const studs = Store.users("student"), w7 = within(counted(Store.data().results), 7);
      body = `<div class="stats"><div class="stat"><b>${studs.length}</b><span>học sinh</span></div><div class="stat"><b>${Store.users("parent").length}</b><span>phụ huynh</span></div><div class="stat"><b>${w7.length}</b><span>bài làm 7 ngày qua</span></div></div>
        ${!Store.persistent() ? `<div class="fb bad">Trình duyệt đang chặn lưu dữ liệu. Dữ liệu sẽ mất khi tải lại trang.</div>` : ""}
        ${backupCard()}
        <section class="sec"><h2>Học sinh</h2>${studs.length ? `<div class="list">${studs.map(childCard).join("")}</div>` : `<div class="panel">Chưa có học sinh. <div class="row"><a class="btn main" href="#/admin/user/new?role=student">Thêm học sinh</a></div></div>`}</section>`
        + shownGrades().map((g) => { const n = nextEvent(g); return n ? `<section class="sec"><h2>${nb("Kì thi tiếp theo · " + esc(gradeName(g)))}</h2><div class="timeline">${eventRow(n, { grade: g })}</div></section>` : ""; }).join("");
    } else if (tab === "settings") {
      const us = Store.users("student"), full = !Store.can("addChild"), mine = Store.banks().filter((b) => !b.seed);
      body = `<section class="panel" id="kidsBox"><div class="row between"><h3>Hồ sơ con (${us.length}/${(Store.plan() || {}).maxChildren || 0})</h3>${full ? "" : `<a class="btn sm" href="#/admin/user/new?role=student">+ Thêm</a>`}</div>
          ${us.length ? `<div class="list">${us.map(kidRow).join("")}</div>` : `<p class="small muted">Chưa có hồ sơ con.</p>`}
          ${full ? `<p class="small muted">${esc(fullMsg())} Xóa bớt hồ sơ không dùng nữa để thêm hồ sơ mới.</p>` : ""}
          <p class="small muted">Mã PIN 4 số giúp anh em không vào nhầm hồ sơ của nhau. Đây không phải mật khẩu: muốn giữ dữ liệu an toàn thì giữ kín mật khẩu đăng nhập.</p></section>
        ${us.length ? studyRemindCard() : ""}
        <section class="panel" id="banksBox"><h3>Đề tự soạn</h3>
          <p class="small">${mine.length ? `Bạn đã nhập ${mine.length} đề.` : "Bạn chưa nhập đề nào."} ${BANK_HOW} Đề có sẵn của app xem ở cùng chỗ.</p>
          <div class="row"><a class="btn sm" href="#/admin/banks">Xem đề tự soạn</a><a class="btn sm" href="#/admin/bank/new">+ Nhập đề</a></div></section>
        <div class="list" id="moreBox">${itemLink("#/admin/data", "Chuyển dữ liệu và sao lưu", "Chuyển dữ liệu của bản lưu trên máy lên đám mây, tải file sao lưu" + (Store.reports().some(ownRp) ? ", xem câu đã báo sai" : ""))}
          ${itemLink("#/account", "Tài khoản", "Tên gia đình, mật khẩu, mã mở nhanh, đăng xuất khỏi máy này")}</div>`;
    } else if (tab === "users") {
      const sect = (role, name) => { const us = Store.users(role); return `<section class="sec"><div class="row between"><h2>${name} (${us.length})</h2><a class="btn sm" href="#/admin/user/new?role=${role}">+ Thêm</a></div>${us.length ? `<div class="list">${us.map((x) => `<a class="item" href="#/admin/user/${esc(x.id)}" style="color:inherit;text-decoration:none">${avatar(x)}<span class="grow"><b>${esc(x.name)}</b><span class="small muted">${esc(gradeTxt(x))}${role === "student" ? " · Phụ huynh: " + esc((x.parentIds || []).map((p) => (Store.user(p) || {}).name).filter(Boolean).join(", ") || "chưa gắn") : role === "parent" ? " · Con: " + esc(Store.childrenOf(x.id).map((c) => c.name).join(", ") || "chưa gắn") : ""}</span></span><span aria-hidden="true">›</span></a>`).join("")}</div>` : `<div class="panel muted">Chưa có.</div>`}</section>`; };
      body = sect("student", "Học sinh") + sect("parent", "Phụ huynh") + sect("admin", "Quản trị");
    } else if (tab === "events" && cloud) {
      body = parentCalendar(query);
    } else if (tab === "events") {
      const evs = shownEvents(Store.events()), past = evs.filter(isPast);
      const list = (l) => !l.length ? "" : `<div class="list">${l.map((e) => `<a class="item" href="#/admin/event/${esc(e.id)}" style="color:inherit;text-decoration:none"><span class="grow"><b>${nb(`${esc(e.title)} · Lớp ${esc(gradesTxt(e))}`)}</b><span class="small muted">${esc(range(e))}${e.tentative && e.start && !isPast(e) ? " · dự kiến" : ""} · ${countTxt(practiceFor(e, null))}</span></span><span aria-hidden="true">›</span></a>`).join("")}</div>`;
      body = `<div class="row between"><p class="muted small" style="flex:1">Sửa ngày khi trường thông báo, gắn bài ôn vào từng kì thi.</p><a class="btn main sm" href="#/admin/event/new">+ Thêm kì thi</a></div>
        <a class="linkbtn" id="calLink" href="#/calendar">Xem theo tháng →</a>
        ${pastBox(past, list(past))}${list(evs.filter((e) => !isPast(e)))}
        <div class="row"><button class="btn ghost sm" id="resetEv">Khôi phục lịch mặc định</button></div><div id="resetArea"></div>`;
    } else if (tab === "banks") {
      body = (cloud ? back("#/admin/settings", "Cài đặt") : "") + banksHTML(cloud);
    } else if (tab === "data" && cloud) {
      const loc = Store.localData(), mig = Store.migratedAt();
      const kids = loc ? loc.users.filter((x) => x.role === "student").length : 0;
      body = `${back("#/admin/settings", "Cài đặt")}<h2>Chuyển dữ liệu và sao lưu</h2>
        <section class="panel" id="migBox"><h3>Chuyển dữ liệu máy này lên đám mây</h3>
          ${loc ? `<p class="small">Trình duyệt này còn dữ liệu của bản lưu trên máy: ${kids} học sinh, ${(loc.results || []).length} kết quả.${mig ? ` Đã chuyển lần gần nhất: ${esc(ago(mig))}.` : ""}</p>`
            : `<p class="small">Trình duyệt này không có dữ liệu cũ. Nếu dữ liệu nằm ở máy khác: đăng nhập tài khoản này trên máy đó rồi bấm nút chuyển ở đó; hoặc chọn file sao lưu đã tải từ bản lưu trên máy.</p>`}
          <p class="small">Trên iPhone, iPad: hãy chuyển trong Safari, nơi đang có dữ liệu, trước khi dùng app ở Màn hình chính.</p>
          <p class="small muted">Mỗi học sinh thành một hồ sơ con, giữ mã PIN cũ, kết quả và tiến độ bài ôn; lịch thi và ngân hàng đề tự nhập cũng được chuyển. Tài khoản quản trị, phụ huynh của bản trên máy không cần chuyển. Chuyển lại nhiều lần không bị trùng.</p>
          <div class="row"><button class="btn main sm" id="dMigrate" ${loc ? "" : "disabled"}>Chuyển dữ liệu máy này lên đám mây</button><label class="btn ghost sm" for="dMigFile">Chuyển từ file sao lưu</label><input type="file" id="dMigFile" accept=".json,application/json" hidden></div>
          <div id="migRes" aria-live="polite"></div></section>
        ${reportsPanel(true)}
        <section class="panel"><h3>Sao lưu</h3><p class="small">Tải bản sao dữ liệu trên đám mây về máy (không chứa mã PIN).</p>
          <div class="row"><button class="btn sm" id="dExport">Tải file sao lưu</button></div></section>`;
    } else if (tab === "data") {
      const st = Store.settings();
      body = `<section class="panel"><h3>Thông tin chung</h3><div class="form">
          <label class="field"><span>Tên trường hoặc gia đình</span><input id="dSchool" value="${esc(st.schoolName || "")}"></label>
          <label class="field"><span>Năm học</span><input id="dYear" value="${esc(st.schoolYear || "")}"></label></div>
          <div class="row"><button class="btn sm" id="dSave">Lưu</button></div></section>
        <section class="panel"><h3>Sao lưu và chuyển máy</h3>
          <p class="small">Dữ liệu đang nằm trên trình duyệt của máy này. Tải file sao lưu mỗi tuần; muốn dùng trên máy khác thì mở app ở máy đó và chọn “Khôi phục từ file”.</p>
          <p class="small" id="dLast">${lastBackupTxt()}</p>
          <div class="row"><button class="btn main sm" id="dExport">Tải file sao lưu</button><label class="btn ghost sm" for="dImport">Khôi phục từ file</label><input type="file" id="dImport" accept=".json,application/json" hidden></div></section>
        ${reportsPanel(false)}
        <section class="panel" id="homeScreen"><h3>Thêm vào Màn hình chính</h3>
          ${standalone() ? `<div class="fb ok">Máy này đang mở app từ Màn hình chính.</div>` : ""}
          <p class="small">App có biểu tượng riêng như một ứng dụng, mở được cả khi mất mạng. Trên iPhone, iPad, Safari có thể xóa dữ liệu của trang không được mở trong 7 ngày; app đã thêm vào Màn hình chính thì không bị xóa.</p>
          <p class="small"><b>Trên iPhone, iPad, app ở Màn hình chính không dùng chung dữ liệu với Safari.</b> Đã dùng trong Safari thì chuyển sang như sau:</p>
          <ol class="tips small"><li>Trong Safari, bấm “Tải file sao lưu” ở trên, cất file vào Tệp hoặc Zalo.</li>
            <li>Bấm nút Chia sẻ (ô vuông có mũi tên lên) → “Thêm vào MH chính”.</li>
            <li>Mở app từ biểu tượng mới, chọn “Khôi phục từ file sao lưu”.</li>
            <li>Từ đó chỉ dùng app ở Màn hình chính.</li></ol>
          <p class="small"><b>Android (Chrome):</b> menu ⋮ → “Thêm vào màn hình chính” (có máy ghi “Cài đặt ứng dụng”). Dùng chung dữ liệu với Chrome, không cần chuyển.</p></section>
        <section class="panel"><h3>Xóa toàn bộ dữ liệu</h3><p class="small">Xóa mọi tài khoản, kết quả và lịch đã sửa trên máy này. Không hoàn tác được.</p>
          <div class="row"><button class="btn danger sm" id="dWipe">Xóa toàn bộ…</button></div><div id="wipeArea"></div></section>`;
    }
    view.innerHTML = `<div class="stack"><div class="row between"><div><h2>${cloud ? esc(areaName()) : "Quản trị"}</h2><span class="muted">${esc(Store.settings().schoolName || "")}</span></div>${cloud ? `<button class="btn ghost sm" id="switchWho">Chọn hồ sơ khác</button>` : ""}</div>${adminTabs(tab)}${body}</div>`;
    wireGo();
    wireBackupCard(); wireStudyRemind(); // thẻ "Nhắc con ôn bài" ở Cài đặt (UX10)
    $$("button[data-child]").forEach((b) => (b.onclick = () => go("#/child/" + b.dataset.child))); // dòng học sinh của quản trị bản lưu trên máy (thẻ của con là link)
    wireEvents(view, tab === "events" && cloud ? calGrade || null : null, null); // tab Lịch thi của khu phụ huynh: chi tiết kì thi theo khối đang chọn
    if ($("#switchWho")) $("#switchWho").onclick = switchWho;
    if ($("#letStudy")) $("#letStudy").onclick = switchWho; // thẻ Bắt đầu (UX3)
    wireUnsent(null); // dòng "N bài làm trên máy này chưa gửi đi" ở mục Các con (UX6)
    if (tab === "banks") wireSeedBanks();
    if (tab === "events") $("#resetEv").onclick = () => {
      $("#resetArea").innerHTML = `<div class="confirm"><div>Chép lại lịch thi gốc? Các kì thi bạn đã thêm hoặc sửa sẽ bị thay thế.</div><div class="row"><button class="btn danger sm" id="rsYes">Khôi phục</button><button class="btn ghost sm" id="rsNo">Thôi</button></div></div>`;
      $("#rsYes").onclick = () => { Store.resetEvents(); toast("Đã khôi phục lịch mặc định"); renderAdmin(u, "events"); };
      $("#rsNo").onclick = () => ($("#resetArea").innerHTML = "");
    };
    if (tab === "events" && cloud) {
      $$("[data-g]").forEach((b) => (b.onclick = () => { calGrade = +b.dataset.g; renderAdmin(u, "events"); }));
      $$("[data-fix]").forEach((b) => (b.onclick = () => openFix(u, b.dataset.fix)));
    }
    if ($("#dSave")) $("#dSave").onclick = () => { Store.setSettings({ schoolName: $("#dSchool").value.trim(), schoolYear: $("#dYear").value.trim() }); toast("Đã lưu"); };
    if (tab === "data") {
      $("#dExport").onclick = () => backupNow().then((how) => { if (how && $("#dLast")) $("#dLast").textContent = lastBackupTxt(); });
      if ($("#dImport")) $("#dImport").onchange = (e) => importFile(e.target.files[0], () => go("#/"));
      if ($("#copyReports")) $("#copyReports").onclick = async () => {
        const list = Store.reports();
        toast((await copyText(reportText(list))) ? `Đã chép ${list.length} câu. ${contactOf() ? "Dán vào tin nhắn gửi cho OnUp nhé." : "Dán vào Zalo gửi người làm đề nhé."}` : "Chưa chép được. Bấm giữ vào danh sách để chép.");
      };
      if (cloud) wireCloudData();
      if ($("#dWipe")) $("#dWipe").onclick = () => {
        $("#wipeArea").innerHTML = `<div class="confirm"><label class="field"><span>Gõ XOA để xác nhận</span><input id="wipeTxt" autocomplete="off"></label><div class="row"><button class="btn danger sm" id="wipeYes">Xóa hết</button><button class="btn ghost sm" id="wipeNo">Thôi</button></div></div>`;
        $("#wipeYes").onclick = () => { if ($("#wipeTxt").value.trim().toUpperCase() !== "XOA") { toast("Gõ đúng chữ XOA"); return; } Store.wipe(); go("#/"); };
        $("#wipeNo").onclick = () => ($("#wipeArea").innerHTML = "");
      };
    }
  }

  /* Danh sách đề (Phiên UX7, X12): trang "Đề tự soạn" của bản đám mây, tab "Ngân hàng đề" của bản lưu trên máy. Đề tự soạn (#myBanks)
     lên đầu, mỗi đề ghi kì thi đã gắn hoặc "chưa gắn vào kì thi nào". Đề có sẵn (#seedBanks) chọn theo khối: tab khối lấy từ gradeList(),
     ghi số đề (đang tìm thì số đề khớp), mặc định khối của các con; trong mỗi khối đề nhóm theo môn bằng <details> thu gọn (đang tìm thì
     nhóm có đề khớp mở ra), môn theo thứ tự môn của lịch thi của khối, đề theo kì, đề ngẫu nhiên (Đề trộn) cuối mỗi kì (X34; UX22). Mỗi
     dòng ghi tên hiển thị (bankName, như con thấy); ô tìm như ô tìm của màn Sửa kì thi (findHit), nhận cả tên trong danh mục, tìm ở mọi khối.
     Mọi khối vẽ sẵn, tab chỉ ẩn, hiện; bankGrade nhớ khối đang chọn. */
  let bankGrade = null;
  // cách nhập đề (Quiz.parse), ở trang này và mục Đề tự soạn của Cài đặt: chỉ hứa điều app làm được (Phiên K7, X101; trước đó Phiên 9af, L65)
  const BANK_HOW = "Dán đề từ Word: trắc nghiệm A, B, C, D, đúng/sai, điền, tự luận. Câu nào chưa có đáp án thì bạn chạm để chọn.";
  function banksHTML(cloud) {
    const all = Store.banks(), mine = all.filter((b) => !b.seed), seed = all.filter((b) => b.seed), gl = gradeList();
    const linked = (b) => { const ev = Store.events().filter((e) => (e.banks || []).includes(b.id)).map((e) => e.title); return ev.length ? "gắn vào " + ev.join(", ") : "chưa gắn vào kì thi nào"; };
    if (!gl.includes(bankGrade)) bankGrade = gradesOf(Store.users("student")).find((g) => gl.includes(g)) || gl[0];
    const row = (b) => `<a class="item" href="#/quiz/${esc(b.id)}" data-k="${esc(bankKeys(b))}" style="color:inherit;text-decoration:none"><span class="grow"><b>${nb(esc(bankName(b)))}</b><span class="small muted">${qCount(b)} câu${b.pool ? " rút ngẫu nhiên" : ""}${b.minutes ? ` · ${b.minutes} phút` : ""} · xem thử</span></span><span aria-hidden="true">›</span></a>`;
    const pane = (g) => { // môn theo lịch thi của khối (subjOrder), đề theo kì, đề ngẫu nhiên cuối mỗi kì (bankOrder; X34, UX22)
      const subs = new Map(), bs = bySubj(subjOrder([], [g]));
      seed.filter((b) => +b.grade === g).forEach((b) => subs.set(b.subject || "Khác", (subs.get(b.subject || "Khác") || []).concat(b)));
      return `<div class="sb-g" data-sg="${g}"${g === bankGrade ? "" : " hidden"}>${[...subs].sort((a, b) => bs(a[0], b[0])).map(([sub, l]) => `<details class="grp"><summary><span class="grow"><b>${esc(sub)}</b><span class="small muted sb-n">${l.length} đề</span></span></summary><div class="list">${l.sort(bankOrder).map(row).join("")}</div></details>`).join("")
        || `<div class="panel muted">Chưa có đề có sẵn cho ${esc(gradeName(g))}.</div>`}</div>`;
    };
    const what = cloud ? "đề tự soạn" : "ngân hàng tự nhập", add = cloud ? "Nhập đề" : "Nhập ngân hàng";
    return `<div class="row between"><h2>${cloud ? "Đề tự soạn" : "Ngân hàng tự nhập"}${mine.length ? ` (${mine.length})` : ""}</h2><a class="btn main sm" href="#/admin/bank/new">+ ${add}</a></div>
      <p class="muted small">${BANK_HOW}</p>
      ${mine.length ? `<div class="list" id="myBanks">${mine.map((b) => itemLink("#/admin/bank/" + esc(b.id), nb(esc(bankName(b))), `Lớp ${b.grade} · ${esc(b.subject)} · ${qCount(b)} câu · ${esc(linked(b))}`)).join("")}</div>`
        : `<div class="panel muted" id="myBanks">Chưa có ${what}. Bấm “${add}” để thêm.</div>`}
      <section class="sec" id="seedBanks"><h2>Đề có sẵn của app</h2>
        ${findBox("seedFind", "Tìm đề có sẵn", "Tìm đề có sẵn, ví dụ “Toán Đề 2”")}
        <div class="tabs" role="group" aria-label="Chọn khối">${gl.map((g) => `<button type="button" data-sg="${g}" aria-pressed="${g === bankGrade}">${esc(gradeName(g))} · <span class="sb-c">${seed.filter((b) => +b.grade === g).length}</span> đề</button>`).join("")}</div>
        ${gl.map(pane).join("")}<p class="muted small" id="seedNone" hidden></p></section>`;
  }
  function wireSeedBanks() {
    const box = $("#seedBanks"), find = $("#seedFind");
    let was = "";
    const sync = () => {
      const q = find.value.trim();
      $$(".tabs [data-sg]", box).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.sg === bankGrade));
      let cur = 0, other = 0;
      $$(".sb-g", box).forEach((p) => {
        let n = 0;
        p.hidden = +p.dataset.sg !== bankGrade;
        $$(".grp", p).forEach((d) => {
          const rows = $$("a.item", d);
          rows.forEach((r) => (r.hidden = !findHit(q, r.dataset.k)));
          const k = rows.filter((r) => !r.hidden).length;
          n += k; d.hidden = !k; $(".sb-n", d).textContent = k + " đề";
          if (q && k) d.open = true; else if (!q && was) d.open = false; // xóa chữ tìm thì thu gọn lại như lúc mở trang
        });
        $(`.tabs [data-sg="${p.dataset.sg}"] .sb-c`, box).textContent = n;
        if (p.hidden) other += n; else cur = n;
      });
      $("#seedNone").hidden = !q || cur > 0;
      $("#seedNone").textContent = `Không có đề nào của ${gradeName(bankGrade)} khớp “${q}”.${other ? " Xem tab khối khác." : ""}`;
      was = q;
    };
    $$(".tabs [data-sg]", box).forEach((b) => (b.onclick = () => { bankGrade = +b.dataset.sg; sync(); }));
    find.addEventListener("input", sync);
  }

  /* Bản đám mây: "Chọn hồ sơ khác", "Cho con học": về màn hình "Ai đang học?" (không đăng xuất tài khoản gia đình). */
  function switchWho() {
    if (!Store.users("student").length) { toast("Chưa có hồ sơ con. Thêm hồ sơ con trước nhé."); return; }
    Store.setSession(null); go("#/");
  }
  function wireCloudData() {
    const doMig = async (data) => {
      const btn = $("#dMigrate"); btn.disabled = true;
      $("#migRes").innerHTML = `<p class="muted small">Đang chuyển…</p>`;
      try {
        const res = await Store.migrate(data);
        $("#migRes").innerHTML = `<div class="fb ok">Đã chuyển lên đám mây: ${+res.profiles || 0} hồ sơ con mới, ${+res.results || 0} kết quả.</div>`;
        toast("Đã chuyển dữ liệu lên đám mây");
      } catch (e) { $("#migRes").innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
      btn.disabled = !Store.localData();
    };
    $("#dMigrate").onclick = () => doMig(Store.localData());
    $("#dMigFile").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { let d; try { d = JSON.parse(r.result); } catch (er) { toast("File không đúng định dạng JSON."); return; } doMig(d); };
      r.readAsText(f, "utf-8"); e.target.value = "";
    };
  }

  /* -------- sửa tài khoản -------- */
  function renderUserForm(viewer, id, query) {
    const isAdmin = viewer.role === "admin", cloud = !!Store.cloud;
    const editing = id !== "new" ? Store.user(id) : null;
    if (id !== "new" && !editing) { go("#/home"); return; }
    if (!isAdmin) {
      const ok = viewer.role === "parent" && (id === "new" ? query.role === "student" : editing.role === "student" && (editing.parentIds || []).includes(viewer.id));
      if (!ok) { go("#/home"); return; }
    }
    // Bản đám mây chỉ có hồ sơ con; tài khoản của bố mẹ do chủ app quản lý (đổi mật khẩu ở trang Tài khoản).
    if (cloud && editing && editing.role !== "student") { go("#/account"); return; }
    const role = cloud ? "student" : editing ? editing.role : (Store.ROLES[query.role] ? query.role : "student");
    // Hồ sơ mới chọn sẵn hình chưa có ai dùng (UX1): hình quen của vai trò nếu còn trống, không thì hình trống đầu tiên trong danh sách.
    const used = new Set(Store.users().map((x) => x.avatar)), fav = role === "student" ? "🐣" : role === "parent" ? "🌻" : "🧭";
    let emo = editing ? editing.avatar : !used.has(fav) ? fav : AVATARS.find((a) => !used.has(a)) || fav;
    const parents = Store.users("parent"), studs = Store.users("student");
    // Bản đám mây (UX2): thêm hồ sơ thì về tab Các con (thấy thẻ mới), sửa thì về Cài đặt → Hồ sơ con. Mở từ link "Đặt mã PIN cho <tên>"
    // của thẻ "Bắt đầu" (?tu=batdau, Phiên UX3b, X18): ô Mã PIN được focus; lưu xong và nút quay lại về Các con để làm tiếp bước 3.
    const fromStart = cloud && !!editing && query.tu === "batdau";
    const backTo = cloud ? (editing && !fromStart ? "#/admin/settings" : "#/admin/overview") : isAdmin ? "#/admin/users" : editing ? "#/child/" + editing.id : "#/home";
    const full = cloud && !editing && !Store.can("addChild");
    const title = cloud ? (editing ? "Sửa hồ sơ con" : "Thêm hồ sơ con") : editing ? "Sửa tài khoản" : "Thêm " + Store.ROLES[role].toLowerCase();
    const pinLabel = cloud ? (editing && editing.hasPin ? "Mã PIN mới, 4 số (để trống nếu giữ nguyên)" : "Mã PIN 4 số (không bắt buộc)")
      : editing ? "Mã PIN mới (để trống nếu giữ nguyên)" : "Mã PIN (4–6 chữ số)";
    view.innerHTML = `<div class="stack">${back(backTo)}
      <h2>${title}</h2>
      ${full ? `<div class="fb bad">${esc(fullMsg())}</div>` : ""}
      <form class="panel" id="uForm" autocomplete="off"><div class="form">
        <label class="field"><span>Tên hiển thị</span><input id="uName" value="${esc(editing ? editing.name : "")}" required maxlength="40" placeholder="${role === "student" ? "Ví dụ: Bin, Minh Anh" : "Ví dụ: Mẹ Bin"}"></label>
        <label class="field"><span>${pinLabel}</span><input id="uPin" type="password" inputmode="numeric" maxlength="${cloud ? 4 : 6}" ${editing || cloud ? "" : "required"}></label>
        ${role === "student" ? `<label class="field"><span>Khối</span><select id="uGrade" required>${editing ? "" : `<option value="" selected disabled>Chọn khối</option>`}${gradeOptions(editing ? editing.grade : null)}</select></label>
          <label class="field"><span>Lớp (không bắt buộc)</span><input id="uClass" value="${esc(editing ? editing.className || "" : "")}" placeholder="Ví dụ: 4A"></label>` : ""}
        ${cloud && editing && editing.hasPin ? `<div class="field full"><div class="checks"><label><input type="checkbox" id="uNoPin">Bỏ mã PIN (con bấm vào hồ sơ là vào)</label></div></div>` : ""}
        ${role === "student" && Store.subjectsReady() ? `<div class="field full" id="subjBox" hidden><span>Môn học</span><div class="subj-body"></div></div>` : ""}
        <div class="field full"><span>Hình đại diện</span>${emojiPicker(emo)}</div>
        ${isAdmin && !cloud && role === "student" ? `<div class="field full"><span>Phụ huynh</span>${parents.length ? `<div class="checks">${parents.map((p) => `<label><input type="checkbox" name="par" value="${esc(p.id)}" ${editing && (editing.parentIds || []).includes(p.id) ? "checked" : ""}>${esc(p.name)}</label>`).join("")}</div>` : `<span class="small muted">Chưa có tài khoản phụ huynh.</span>`}</div>` : ""}
        ${isAdmin && role === "parent" ? `<div class="field full"><span>Con</span>${studs.length ? `<div class="checks">${studs.map((s) => `<label><input type="checkbox" name="kid" value="${esc(s.id)}" ${editing && (s.parentIds || []).includes(editing.id) ? "checked" : ""}>${esc(s.name)} (lớp ${s.grade})</label>`).join("")}</div>` : `<span class="small muted">Chưa có tài khoản học sinh.</span>`}</div>` : ""}
      </div>${cloud ? `<p class="small muted">Mã PIN chỉ để anh em không vào nhầm hồ sơ của nhau, không phải mật khẩu.</p>` : ""}<div id="uErr"></div>
      <div class="row"><button class="btn main" type="submit" ${full ? "disabled" : ""}>${editing ? "Lưu" : cloud ? "Tạo hồ sơ" : "Tạo tài khoản"}</button>${editing && (isAdmin || role === "student") && editing.id !== viewer.id ? `<button class="btn danger" type="button" id="uDel">${cloud ? "Xóa hồ sơ" : "Xóa tài khoản"}</button>` : ""}</div>
      <div id="uDelArea"></div></form></div>`;
    wireGo(); wireEmoji(view, (e) => (emo = e)); wireReveal(view);
    if (fromStart) { const pin = $("#uPin"); pin.scrollIntoView({ block: "center" }); pin.focus({ preventScroll: true }); }
    // Hồ sơ mới mở ở "Chọn khối" (Phiên UX30, X104; trước đó chọn sẵn khối đầu tiên nên con lớp 6 dễ thành lớp 4): required, chưa chọn thì
    // trình duyệt không cho gửi form.
    // Môn học của con khối 10–12 (Phiên UX20): hiện theo ô Khối, lưu cùng nút Lưu (khối 10, 11 không có môn thi tốt nghiệp)
    const sb = $("#subjBox"), gNow = () => +$("#uGrade").value;
    const sst = { opt: cleanOpt(editing && editing.subjects), tn: [] };
    sst.tn = cleanTn(sst.opt, editing && editing.tnSubjects);
    if (sb) {
      const draw = wireSubjPick(sb, gNow, sst, () => {});
      sb.hidden = !subjGrade(gNow());
      $("#uGrade").addEventListener("change", () => { sb.hidden = !subjGrade(gNow()); draw(); });
    }
    $("#uForm").onsubmit = async (ev) => {
      ev.preventDefault();
      const data = { name: $("#uName").value, pin: $("#uPin").value.trim(), avatar: emo, noPin: !!($("#uNoPin") && $("#uNoPin").checked) };
      if (role === "student") { data.grade = +$("#uGrade").value; data.className = $("#uClass").value; }
      if (sb && !sb.hidden) { data.subjects = sst.opt.slice(); data.tnSubjects = gNow() === 12 ? sst.tn.slice() : []; }
      if (isAdmin && !cloud && role === "student") data.parentIds = $$("input[name=par]:checked").map((x) => x.value);
      try {
        let saved;
        if (editing) {
          saved = await Store.updateUser(editing.id, data);
          if (data.pin || data.noPin) PinLock.clear(editing.id); // đặt PIN mới thì không phải đợi nữa
        } else {
          if (!isAdmin) data.parentIds = [viewer.id];
          saved = await Store.createUser(Object.assign({ role }, data));
        }
        if (isAdmin && role === "parent") {
          const kids = new Set($$("input[name=kid]:checked").map((x) => x.value));
          for (const s of Store.users("student")) {
            const has = (s.parentIds || []).includes(saved.id);
            if (kids.has(s.id) && !has) await Store.updateUser(s.id, { parentIds: (s.parentIds || []).concat(saved.id) });
            if (!kids.has(s.id) && has) await Store.updateUser(s.id, { parentIds: s.parentIds.filter((p) => p !== saved.id) });
          }
        }
        toast(editing ? (fromStart && data.pin ? "Đã đặt mã PIN cho " + saved.name : "Đã lưu") : (cloud ? "Đã tạo hồ sơ " : "Đã tạo tài khoản ") + saved.name);
        go(cloud ? backTo : isAdmin ? "#/admin/users" : "#/home");
      } catch (e) { $("#uErr").innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
    };
    if ($("#uDel")) $("#uDel").onclick = () => {
      $("#uDelArea").innerHTML = `<div class="confirm"><div>Xóa ${cloud ? "hồ sơ" : "tài khoản"} ${esc(editing.name)}? Mọi kết quả của ${cloud ? "hồ sơ" : "tài khoản"} này cũng bị xóa.</div><div class="row"><button class="btn danger sm" type="button" id="dYes">Xóa</button><button class="btn ghost sm" type="button" id="dNo">Thôi</button></div></div>`;
      $("#dYes").onclick = () => { try { Store.removeUser(editing.id); toast("Đã xóa"); go(cloud ? "#/admin/settings" : isAdmin ? "#/admin/users" : "#/home"); } catch (e) { toast(e.message); } };
      $("#dNo").onclick = () => ($("#uDelArea").innerHTML = "");
    };
  }

  /* -------- sửa kì thi -------- */
  /* ---------------- ô tìm đề (Phiên UX7) ----------------
     Tìm không phân biệt dấu, theo từng từ: mọi từ gõ vào phải là đầu một từ của tên ("toan de 2" khớp "Toán 4 · Cuối kì I · Đề 2";
     "2" không khớp "Đề 12"). Số một chữ số không khớp năm: "toan de 2" không ra "Toán 9 · Cuối kì I · Theo đề Hà Nội 2026" (Phiên K6).
     findKey(chữ): các từ đã bỏ dấu, ghi vào data-k của dòng; findHit(chữ gõ, data-k). */
  const fold = (s) => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const findWords = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
  const findKey = (s) => findWords(s).join(" ");
  // dòng một đề: tên trong danh mục và tên hiển thị (UX22: "toan de 2" và "toan bai on 2" đều tìm được), cùng môn
  const bankKeys = (b) => findKey([b.title, bankName(b), b.subject].join(" "));
  const findHit = (q, k) => { const h = String(k || "").split(" "); return findWords(q).every((w) => h.some((x) => x.startsWith(w) && !(w.length < 2 && /^\d{4}$/.test(x)))); };
  const findBox = (id, label, ph) => `<label class="find"><span class="sr">${label}</span>${ICO('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input type="search" id="${id}" placeholder="${esc(ph)}" autocomplete="off" enterkeyhint="search"></label>`;

  /* ---------------- thứ tự môn, thứ tự đề (Phiên UX7b, X34) ----------------
     Sửa kì thi và danh sách đề có sẵn nhóm đề theo môn, xếp theo thứ tự môn của lịch thi. subjOrder(head, gs): các môn trong head (Sửa kì
     thi: ô "Môn thi" của kì đang sửa, theo thứ tự đã ghi), rồi môn trong subjects của các kì thi của từng khối trong gs (kì thi theo
     ngày), rồi của các khối còn lại (data/grades.js); bySubj(thứ tự) so hai tên môn theo thứ tự đó (không phân biệt hoa thường, dấu), môn
     không có trong lịch đứng cuối, giữ thứ tự danh mục (sort ổn định). Trong một nhóm (bankOrder): đề có sẵn theo kì (TERMS, tên chuẩn
     của đề có sẵn), trong một kì Đề 1, Đề 2… rồi đề ngẫu nhiên (Đề trộn), như tab Bài ôn và thứ tự
     gợi ý của Hôm nay (Phiên UX22; trước đó đề ngẫu nhiên đứng đầu, K3, X51), rồi đề theo đề kiểm tra chung của Sở (Phiên K6; năm mới trước,
     cùng năm theo thứ tự khai báo nơi ở Quiz.PLACES); đề tự soạn (own) sau đề có sẵn, theo tên; bài ôn dạng trang theo tên. Đọc tên trong
     danh mục (title), không đọc tên hiển thị. */
  const TERMS = ["Giữa kì I", "Cuối kì I", "Giữa kì II", "Cuối năm"];
  const subjOrder = (head, gs) => [...new Set(head.concat(gs.concat(GRADES.map((g) => g.grade).filter((g) => !gs.includes(g)))
    .flatMap((g) => Store.events(g).flatMap((e) => e.subjects || []))).map(findKey))];
  const bySubj = (order) => { const at = (s) => { const i = order.indexOf(findKey(s)); return i < 0 ? order.length : i; }; return (a, b) => at(a) - at(b); };
  const bankKey = (x) => {
    const title = String(x.title).normalize("NFC"), t = TERMS.indexOf(title.split(/\s*·\s*/).find((p) => TERMS.includes(p))), d = Quiz.deptOf(x);
    if (x.own) return [1, 0, 0, 0, 0];
    return [0, t < 0 ? TERMS.length : t].concat(d ? [2, -d.year, d.at] : [x.pool ? 1 : 0, +((/Đề\s*(\d+)/.exec(title) || [])[1] || 0), 0]);
  };
  const bankOrder = (a, b) => { const ka = bankKey(a), kb = bankKey(b), i = ka.findIndex((v, j) => v !== kb[j]); return i >= 0 ? ka[i] - kb[i] : a.title.localeCompare(b.title, "vi", { numeric: true }); };

  /* Khối "Bộ ôn và đề cho kì này" của màn Sửa kì thi (Phiên UX7, X11; "bộ ôn" là bài ôn dạng trang, Phiên UX29, X89): bài ôn dạng trang và đề (có sẵn, tự soạn) trong một danh sách,
     nhóm theo môn bằng <details class="grp"> (bài ôn dạng trang một nhóm, đứng đầu; nhóm có mục đã chọn mở sẵn), nhãn "N đã chọn"
     ở đầu khối, mỗi nhóm "x/y đã chọn". Mặc định chỉ hiện mục có khối nằm trong các ô Khối đang chọn (cộng khối ẩn của kì thi): đổi
     ô Khối thì danh sách đổi theo; link "Hiện cả đề của khối khác" hiện mọi khối; dòng #ePickScope ghi đang hiện khối nào (X33: không
     dùng id eScope, đó là ô Phạm vi kiến thức). Mục đã chọn (lúc mở form hoặc vừa chọn, data-keep)
     luôn hiện dù khác khối. Ô tìm lọc theo tên và môn (findHit). Mọi ô đánh dấu luôn nằm trong form (chỉ ẩn bằng hidden), nên Lưu
     giữ đủ lựa chọn cũ, kể cả mục đang ẩn. Dòng ô đánh dấu cao ≥ 44px. Thứ tự (X34): nhóm Bộ ôn, rồi các môn trong ô "Môn thi"
     của kì đang sửa, rồi theo lịch thi của khối kì thi, của các khối khác (subjOrder); trong nhóm, mục của khối kì thi trước mục khối
     khác, trong một khối theo bankOrder (kì, đề cố định rồi đề ngẫu nhiên, đề tự soạn cuối). Mỗi dòng ghi tên hiển thị (bankName, UX22); ô
     tìm nhận cả tên trong danh mục (bankKeys). */
  function pickBoxHTML(e) {
    const on = new Set((e.modules || []).map((x) => "em:" + x).concat((e.banks || []).map((x) => "eb:" + x))), eg = (e.grades || []).map(Number);
    const groups = new Map([["Bộ ôn", []]]), add = (g, it) => groups.set(g, (groups.get(g) || []).concat(it));
    MODULES.forEach((m) => add("Bộ ôn", { n: "em", id: m.id, title: m.title, name: m.title, k: findKey(m.title), grade: m.grade }));
    Store.banks().forEach((b) => add(b.subject || "Khác", { n: "eb", id: b.id, title: b.title, name: bankName(b), k: bankKeys(b), grade: +b.grade, own: !b.seed, pool: !!b.pool, subj: b.subject }));
    const sort = (a, b) => !eg.includes(a.grade) - !eg.includes(b.grade) || a.grade - b.grade || bankOrder(a, b);
    const [mods, ...subs] = [...groups], bs = bySubj(subjOrder(e.subjects || [], eg));
    const isOn = (it) => on.has(it.n + ":" + it.id);
    const row = (it) => `<label class="ck" data-g="${it.grade}" data-k="${esc(it.k)}"${it.own ? " data-own" : ""}${isOn(it) ? " data-keep" : ""}><input type="checkbox" name="${it.n}" value="${esc(it.id)}"${isOn(it) ? " checked" : ""}><span>${nb(esc(it.name))}${it.own ? `<span class="muted"> · tự soạn</span>` : ""}</span></label>`;
    const grps = [mods].concat(subs.sort((a, b) => bs(a[0], b[0]))).filter(([, l]) => l.length).map(([name, l]) => `<details class="grp pk-g"${l.some(isOn) ? " open" : ""}><summary><span class="grow"><b>${esc(name)}</b><span class="small muted pk-n"></span></span></summary><div class="pk-list">${l.sort(sort).map(row).join("")}</div></details>`).join("");
    return `<section class="full pk" id="ePick" aria-labelledby="ePickH"><div class="row between"><h3 id="ePickH">Bộ ôn và đề cho kì này</h3><span class="tag" id="ePickN"></span></div>
      ${findBox("eFind", "Tìm bộ ôn, đề", "Tìm đề, ví dụ “Toán Đề 2”")}
      <p class="small muted" id="ePickScope"></p>${grps}<p class="small muted" id="eNone" hidden></p>
      <button type="button" class="linkbtn" id="eAll" aria-pressed="false">Hiện cả đề của khối khác</button></section>`;
  }
  function wirePickBox(hiddenGrades) {
    const box = $("#ePick"), find = $("#eFind"), rows = $$(".ck", box);
    let all = false;
    const count = () => {
      $("#ePickN").textContent = $$("input:checked", box).length + " đã chọn";
      $$(".pk-g", box).forEach((d) => {
        const vis = $$(".ck:not([hidden])", d), own = vis.filter((r) => r.hasAttribute("data-own")).length;
        $(".pk-n", d).textContent = `${vis.filter((r) => r.firstChild.checked).length}/${vis.length} đã chọn${own ? ` · ${own} đề tự soạn` : ""}`;
      });
    };
    const filter = () => {
      const shown = $$("input[name=eg]:checked").map((x) => +x.value), gs = shown.concat(hiddenGrades), q = find.value.trim();
      rows.forEach((r) => (r.hidden = !((all || gs.includes(+r.dataset.g) || r.hasAttribute("data-keep")) && findHit(q, r.dataset.k))));
      $$(".pk-g", box).forEach((d) => { const n = $$(".ck:not([hidden])", d).length; d.hidden = !n; if (q && n) d.open = true; });
      const none = rows.every((r) => r.hidden);
      $("#ePickScope").textContent = all ? "Đang hiện bộ ôn và đề của mọi khối." : shown.length ? `Đang hiện bộ ôn và đề của Lớp ${shown.join(", ")}, khối của kì thi này.` : "Chọn khối ở trên để thấy bộ ôn và đề của khối đó.";
      $("#eNone").hidden = !none || (!q && !all && !shown.length);
      $("#eNone").textContent = q ? `Không có bộ ôn hay đề nào khớp “${q}”.` : "Chưa có bộ ôn hay đề nào cho khối này.";
      $("#eAll").textContent = all ? "Chỉ hiện đề của khối kì thi" : "Hiện cả đề của khối khác";
      $("#eAll").setAttribute("aria-pressed", all);
      count();
    };
    rows.forEach((r) => r.firstChild.addEventListener("change", () => { if (r.firstChild.checked) r.setAttribute("data-keep", ""); count(); }));
    find.addEventListener("input", filter);
    find.addEventListener("keydown", (ev) => { if (ev.key === "Enter") ev.preventDefault(); }); // Enter trong ô tìm không gửi form
    $$("input[name=eg]").forEach((x) => x.addEventListener("change", filter));
    $("#eAll").onclick = () => { all = !all; filter(); };
    filter();
  }
  function renderEventForm(u, id) {
    if (u.role !== "admin") { go("#/home"); return; }
    const e = id === "new" ? { id: "", title: "", kind: "dinh-ki", grades: gradeList().slice(0, 1), start: "", end: "", tentative: true, subjects: [], scope: "", note: "", modules: [], banks: [] } : Store.event(id);
    if (!e) { go("#/admin/events"); return; }
    // Ô chọn khối: khối đang hiện (đang bật, đang có học sinh); khối ẩn của kì thi (mốc năm học cho cả 12 khối) không hiện nhưng được giữ khi lưu
    const shown = shownGrades(), hiddenGrades = (e.grades || []).map(Number).filter((g) => !shown.includes(g));
    view.innerHTML = `<div class="stack">${back("#/admin/events", "Lịch thi")}
      <div><h2>${id === "new" ? "Thêm kì thi" : "Sửa kì thi"}</h2>${id === "new" ? "" : `<p class="muted small">${nb(esc(`${e.title} · Lớp ${gradesTxt(e)} · ${range(e)}`))}</p>`}</div>
      <form class="panel" id="eForm" autocomplete="off"><div class="form">
        <label class="field full"><span>Tên kì thi</span><input id="eTitle" value="${esc(e.title)}" required placeholder="Ví dụ: Kiểm tra cuối học kì I"></label>
        <label class="field"><span>Loại</span><select id="eKind">${Object.entries(KIND).map(([k, t]) => `<option value="${k}" ${e.kind === k ? "selected" : ""}>${t}</option>`).join("")}</select></label>
        <div class="field"><span>Khối</span><div class="checks">${shown.map((g) => `<label><input type="checkbox" name="eg" value="${g}" ${(e.grades || []).map(Number).includes(g) ? "checked" : ""}>${esc(gradeName(g))}</label>`).join("")}</div></div>
        <label class="field"><span>Từ ngày (để trống nếu chưa có lịch)</span><input type="date" id="eStart" value="${esc(e.start || "")}"></label>
        <label class="field"><span>Đến ngày</span><input type="date" id="eEnd" value="${esc(e.end || "")}"></label>
        <div class="field full"><div class="checks"><label><input type="checkbox" id="eTent" ${e.tentative ? "checked" : ""}>Ngày dự kiến (chưa có thông báo chính thức)</label></div></div>
        <label class="field full"><span>Môn thi (cách nhau bằng dấu phẩy)</span><input id="eSubj" value="${esc((e.subjects || []).join(", "))}"></label>
        <label class="field full"><span>Phạm vi kiến thức</span><input id="eScope" value="${esc(e.scope || "")}"></label>
        <label class="field full"><span>Ghi chú</span><input id="eNote" value="${esc(e.note || "")}"></label>
        ${pickBoxHTML(e)}
      </div><div id="eErr"></div>
      <div class="row"><button class="btn main" type="submit">Lưu</button>${id !== "new" ? `<button class="btn danger" type="button" id="eDel">Xóa kì thi</button>` : ""}</div><div id="eDelArea"></div></form></div>`;
    wireGo();
    wirePickBox(hiddenGrades);
    $("#eForm").onsubmit = (ev) => {
      ev.preventDefault();
      try {
        Store.upsertEvent({
          id: e.id, title: $("#eTitle").value, kind: $("#eKind").value, grades: $$("input[name=eg]:checked").map((x) => +x.value).concat(hiddenGrades),
          start: $("#eStart").value || null, end: $("#eEnd").value || null, tentative: $("#eTent").checked,
          subjects: $("#eSubj").value.split(",").map((s) => s.trim()).filter(Boolean), scope: $("#eScope").value.trim(), note: $("#eNote").value.trim(),
          modules: $$("input[name=em]:checked").map((x) => x.value), banks: $$("input[name=eb]:checked").map((x) => x.value)
        });
        toast("Đã lưu kì thi"); go("#/admin/events");
      } catch (err) { $("#eErr").innerHTML = `<div class="fb bad">${esc(err.message)}</div>`; }
    };
    if ($("#eDel")) $("#eDel").onclick = () => {
      $("#eDelArea").innerHTML = `<div class="confirm"><div>Xóa “${esc(e.title)}” khỏi lịch?</div><div class="row"><button class="btn danger sm" type="button" id="edYes">Xóa</button><button class="btn ghost sm" type="button" id="edNo">Thôi</button></div></div>`;
      $("#edYes").onclick = () => { Store.removeEvent(e.id); toast("Đã xóa"); go("#/admin/events"); };
      $("#edNo").onclick = () => ($("#eDelArea").innerHTML = "");
    };
  }

  /* -------- nhập ngân hàng câu hỏi --------
     WORD_SAMPLE ("Xem ví dụ"): đề như dán từ Word, bốn dạng hay dùng (Phiên K7). BANK_SAMPLE (link trong "Các dạng khác"): mẫu riêng của app, đủ các dạng câu. */
  const WORD_SAMPLE = `Câu 1. 25 × 4 bằng bao nhiêu?
A. 90
B. 100
C. 110
D. 120
Đáp án: B

Câu 2. Cho hình vuông cạnh 4 cm.
a) Chu vi là 16 cm.
b) Diện tích là 8 cm².
c) Hình có 4 góc vuông.
d) Hai đường chéo dài 4 cm.
Đáp án: Đ S Đ S

Câu 3. 5 tấn 30 kg = …… kg
Đáp án: 5030
Lời giải: 5 tấn = 5 000 kg; 5 000 + 30 = 5 030 (kg).

Bài 4 (2 điểm). Lớp 4A có 32 học sinh, một nửa là học sinh nữ. Hỏi lớp 4A có bao nhiêu học sinh nam?
Lời giải:
Số học sinh nữ là: 32 : 2 = 16 (học sinh)
Số học sinh nam là: 32 − 16 = 16 (học sinh)`;
  const BANK_SAMPLE = `# Phép cộng
345 678 + 254 322 = ?
* 600 000
- 590 000
- 599 990
> Cộng từ phải sang trái, nhớ sang hàng bên trái.

1 000 000 − 456 789 = [543211|543 211]

# Hình học
Đúng: Hai đường thẳng song song thì không bao giờ cắt nhau.

Sai: Hình thoi có bốn góc vuông.

Cho hình chữ nhật dài 6 cm, rộng 4 cm. Mỗi ý sau đúng hay sai?
a) Đúng: Chu vi hình chữ nhật là 20 cm.
b) Sai: Diện tích hình chữ nhật là 20 cm².
c) Đúng: Hình chữ nhật có 4 góc vuông.
d) Sai: Hai cạnh dài và rộng bằng nhau.
Mức: Hiểu

# Đọc hiểu
Đoạn đọc: Chú mèo con
Nhà Bin có một chú mèo con lông trắng muốt.
Mỗi sáng, chú nằm sưởi nắng bên cửa sổ.
Hết đoạn

Chú mèo con có bộ lông màu gì?
* Trắng
- Đen
- Vàng

Chú mèo nằm sưởi nắng ở đâu?
* Bên cửa sổ
- Trên mái nhà
- Dưới gầm bàn

# Đo lường
Một sợi dây dài 2 m, cắt đi 0,75 m. Đoạn còn lại dài bao nhiêu mét?
Đáp số: 1,25 m

Nối dụng cụ với đại lượng đo được.
Thước -> Chiều dài
Cân -> Khối lượng
Đồng hồ -> Thời gian
-> Nhiệt độ

Sắp xếp các số đo theo thứ tự từ bé đến lớn.
1) 5 mm
2) 3 cm
3) 1 dm
4) 2 m

# Viết
Tự luận: Viết 3 đến 5 câu kể về một việc tốt bạn đã làm.
+ Viết đủ 3 đến 5 câu, đúng chủ đề (1)
+ Kể rõ việc làm và cảm nghĩ của bạn (1)
+ Viết đúng chính tả (0,5)
> Gợi ý: Nói bạn đã làm việc gì, ở đâu, giúp ai; kết thúc bằng cảm nghĩ của bạn.`;
  /* -------- nhập đề: xem trước, lỗi gắn vào câu (Phiên UX7, X13) --------
     Sau "Kiểm tra" (cả Xem ví dụ, Mở file .txt) có dòng tóm tắt (#bRes) và danh sách xem trước (#bPrev): mỗi câu một thẻ (số câu như
     trong lỗi "Câu N", chủ đề, dạng câu, mức độ, rồi Quiz.preview: câu hỏi, hình, đáp án được chấm đúng, lời giải); đoạn đọc một thẻ thu
     gọn đứng trước câu đầu tiên dùng nó (đoạn không có câu nào thì đứng đầu). Lỗi (issues của Quiz.parse) gắn vào thẻ của câu, đoạn đọc
     bị lỗi (viền đỏ, data-bad); câu bị bỏ hẳn ghi "Chưa lưu được" và chữ đã dán. Có lỗi thì có bộ lọc "Tất cả · Cần sửa".
     bankProblems: các mức lỗi để báo ("1 câu sẽ không được lưu", "1 câu thiếu phần bị lỗi", "1 đoạn đọc có lỗi"), dùng cho dòng tóm
     tắt và hộp hỏi lại khi bấm Lưu.
     Câu dán từ Word chưa có đáp án (res.asks, Phiên K7, X101): thẻ viền đỏ ghi "Chưa có đáp án", chạm để chọn ngay trong thẻ (askHTML): trắc nghiệm chạm một
     lựa chọn; đúng/sai 4 ý chọn Đúng, Sai cho từng ý; câu khác gõ đáp án rồi "Thêm đáp án", hoặc "Đây là câu tự luận". Chọn xong thì app chèn dòng "Đáp án: …"
     vào đúng câu đó trong ô chữ #bSrc (Quiz.putAnswer) rồi đọc lại (renderBankForm, answer), nên văn bản gốc (src) luôn khớp với câu được lưu. Dòng không phải
     câu hỏi (res.skipped) liệt kê ở details#bSkip dưới dòng tóm tắt. */
  const QTYPE = { mc: "Trắc nghiệm", fill: "Điền khuyết", tf: "Đúng/sai", tf4: "Đúng/sai 4 ý", num: "Trả lời bằng số", match: "Nối cột", order: "Sắp xếp", essay: "Tự luận" };
  function bankProblems(res) {
    const ask = new Set(res.asks.map((x) => x.n)), drop = new Set(res.issues.filter((x) => x.n && x.dropped && !ask.has(x.n)).map((x) => x.n));
    const part = new Set(res.issues.filter((x) => x.n && !drop.has(x.n) && !ask.has(x.n)).map((x) => x.n)), psg = new Set(res.issues.filter((x) => x.p).map((x) => x.p));
    return [drop.size ? `${drop.size} câu sẽ không được lưu` : "", part.size ? `${part.size} câu thiếu phần bị lỗi` : "", psg.size ? `${psg.size} đoạn đọc có lỗi` : ""].filter(Boolean);
  }
  // phần chạm để chọn đáp án của một câu trong res.asks; half: các ý đúng/sai đã chọn mà chưa đủ bốn ý
  function askHTML(a, half) {
    const T = (s) => Quiz.nbNum(esc(s)), o = a.q.o || [];
    if (a.type === "mc") return `<p class="ask-h">Chạm vào đáp án đúng.</p><div class="pv-ask" role="group" aria-label="Chọn đáp án đúng của câu ${a.n}">${o.map((t, i) => `<button type="button" class="opt" data-ask="${a.n}" data-v="${"ABCDEFGH"[i]}"><span class="k">${"ABCDEFGH"[i]}</span><span class="grow"><span>${T(t)}</span></span></button>`).join("")}</div>`;
    if (a.type === "tf4") return `<p class="ask-h">Chọn Đúng hay Sai cho từng ý.</p><div class="tf4">${o.map((t, i) => `<div class="tf4-row"><div class="tf4-s"><b>${"abcd"[i]})</b> ${T(t)}</div>
      <div class="tf4-b" role="group" aria-label="Ý ${"abcd"[i]}">${[["Đ", "Đúng"], ["S", "Sai"]].map(([v, nm]) => `<button type="button" class="opt${half && half[i] === v ? " sel" : ""}" data-ask="${a.n}" data-i="${i}" data-v="${v}" aria-pressed="${!!half && half[i] === v}">${nm}</button>`).join("")}</div></div>`).join("")}</div>`;
    return `<label class="field"><span>Đáp án</span><input type="text" data-askin="${a.n}" autocomplete="off" enterkeyhint="done"></label>
      <div class="row"><button type="button" class="btn sm" data-askadd="${a.n}">Thêm đáp án</button></div><button type="button" class="linkbtn" data-askessay="${a.n}">Đây là câu tự luận</button>`;
  }
  function bankPreview(res, half) {
    const { questions, passages, issues, asks, orders } = res, T = (s) => Quiz.nbNum(esc(s));
    const drop = new Set(issues.filter((x) => x.n && x.dropped).map((x) => x.n)), total = questions.length + drop.size;
    const errs = (list) => (list.length ? `<div class="fb bad pv-err">${list.map((x) => T(x.msg.charAt(0).toUpperCase() + x.msg.slice(1))).join("<br>")}</div>` : "");
    const head = (lbl, tags) => `<div class="pv-head"><span class="label">${nb(T(lbl))}</span><span class="tags">${tags.map(([t, c]) => `<span class="tag${c ? " " + c : ""}">${esc(t)}</span>`).join("")}</span></div>`;
    let bad = 0;
    const card = (b, id, inner) => { if (b) bad++; return `<article class="pv-card${b ? " bad" : ""}" id="${id}" tabindex="-1"${b ? " data-bad" : ""}>${inner}</article>`; };
    const psgCard = (p) => {
      const ps = passages["d" + p], iss = issues.filter((x) => x.p === p), n = questions.concat(asks.map((a) => a.q)).filter((q) => q.p === "d" + p).length;
      return card(iss.length, "pvd" + p, head(`Đoạn đọc ${p}${ps && ps.title ? " · " + ps.title : ""}`, ps ? [[n ? `Dùng cho ${n} câu` : "Chưa có câu nào"]] : [["Chưa lưu được", "bad"]])
        + (ps ? `<details class="pv-psg"><summary>Xem đoạn đọc</summary>${ps.text ? `<div class="psg-text">${T(ps.text)}</div>` : ""}${ps.svg ? `<div class="qfig">${Quiz.svg(ps.svg).svg}</div>` : ""}</details>` : "") + errs(iss));
    };
    const pNums = [...new Set(Object.keys(passages).map((k) => +k.slice(1)).concat(issues.filter((x) => x.p).map((x) => x.p)))].sort((a, b) => a - b);
    const placed = new Set(pNums.filter((p) => !questions.some((q) => q.p === "d" + p) && !asks.some((a) => a.q.p === "d" + p))), out = [...placed].map(psgCard);
    const psgOf = (q) => { const p = q.p ? +q.p.slice(1) : 0; if (p && !placed.has(p)) { placed.add(p); out.push(psgCard(p)); } }; // thẻ đoạn đọc đứng trước câu đầu tiên dùng nó
    for (let n = 1, qi = 0; n <= total; n++) {
      const iss = issues.filter((x) => x.n === n);
      const a = asks.find((x) => x.n === n);
      if (a) {
        psgOf(a.q);
        out.push(card(true, "pv" + n, head(`Câu ${n}${a.q.topic ? " · " + a.q.topic : ""}`, (a.q.lv ? [[Quiz.LV[a.q.lv]]] : []).concat([["Chưa có đáp án", "bad"]])) + Quiz.preview(Object.assign({}, a.q, { type: "", x: "" })) + askHTML(a, half && half[n]) + errs(iss.filter((x) => !x.dropped))));
        continue;
      }
      if (drop.has(n)) {
        const d = iss.find((x) => x.dropped);
        out.push(card(true, "pv" + n, head(`Câu ${n}${d.topic ? " · " + d.topic : ""}`, [["Chưa lưu được", "bad"]]) + `<pre class="pv-src">${T(d.text)}</pre>` + errs(iss)));
        continue;
      }
      const q = questions[qi]; psgOf(q);
      out.push(card(iss.length, "pv" + n, head(`Câu ${n}${q.topic ? " · " + q.topic : ""}`, [[QTYPE[q.type]]].concat(q.lv ? [[Quiz.LV[q.lv]]] : [])) + Quiz.preview(q, orders[qi++]) + errs(iss)));
    }
    return (bad ? `<div class="tabs" role="group" aria-label="Lọc câu"><button type="button" data-pf="all" aria-pressed="true">Tất cả · ${out.length}</button><button type="button" data-pf="bad" aria-pressed="false">Cần sửa · ${bad}</button></div>` : "")
      + `<p class="small muted">Đáp án được chấm đúng có dấu ✓ hoặc chữ đậm. Khi làm bài, app tự xáo các lựa chọn.</p>` + out.join("");
  }
  function renderBankForm(u, id) {
    if (u.role !== "admin") { go("#/home"); return; }
    const b = id === "new" ? { id: "", title: "", grade: gradeList()[0], subject: "", minutes: 20, note: "", src: "" } : Store.bank(id);
    if (!b || b.seed) { go("#/admin/banks"); return; }
    const cloud = !!Store.cloud; // bản đám mây gọi là "đề tự soạn" (UX2)
    const linkedEvs = b.id ? Store.events().filter((e) => (e.banks || []).includes(b.id)) : [];
    view.innerHTML = `<div class="stack">${back("#/admin/banks", cloud ? "Đề tự soạn" : "Ngân hàng đề")}
      <h2>${id === "new" ? (cloud ? "Nhập đề" : "Nhập ngân hàng câu hỏi") : cloud ? "Sửa đề" : "Sửa ngân hàng câu hỏi"}</h2>
      <form class="panel" id="bForm" autocomplete="off"><div class="form">
        <label class="field full"><span>Tên</span><input id="bTitle" value="${esc(b.title)}" required placeholder="Ví dụ: Toán 4 · Đề ôn cuối kì I số 1"></label>
        <label class="field"><span>Khối</span><select id="bGrade">${gradeOptions(b.grade)}</select></label>
        <label class="field"><span>Môn</span><input id="bSubj" value="${esc(b.subject)}" placeholder="Toán, Tiếng Việt, Tiếng Anh…"></label>
        <label class="field full"><span>Gắn vào kì thi <span class="opt-note">(không bắt buộc)</span></span><select id="bEvent"></select></label>
        ${linkedEvs.length ? `<p class="full small muted" id="bLinked">${nb(esc("Đang gắn vào: " + linkedEvs.map((e) => e.title).join(", ")))}. Bỏ gắn ở Lịch thi → Sửa kì thi.</p>` : ""}
        <label class="field"><span>Thời gian khi làm như thi (phút, 0 = không tính giờ)</span><input id="bMin" type="number" min="0" max="180" value="${+b.minutes || 0}"></label>
        <label class="field full"><span>Ghi chú</span><input id="bNote" value="${esc(b.note || "")}"></label>
      </div>
      <details class="small how" id="bHow"><summary><b>Cách viết câu hỏi</b></summary>
        <p>Chép đề trong Word rồi dán vào ô bên dưới. App nhận số câu, các lựa chọn và dòng đáp án:</p>
        <pre>Câu 1. 25 × 4 bằng bao nhiêu?
A. 90
B. 100
C. 110
D. 120
Đáp án: B</pre>
        <p>Chữ đậm, gạch chân, màu trong Word không dán theo được: ghi “Đáp án: B”, hoặc chạm để chọn.</p>
        <ul class="tips"><li>Bảng đáp án ở cuối đề (“1B&nbsp;2C&nbsp;3A”) cũng đọc được.</li><li>Đúng/sai bốn ý a, b, c, d: “Đáp&nbsp;án: Đ&nbsp;S&nbsp;Đ&nbsp;S”.</li><li>Điền: “5&nbsp;tấn 30&nbsp;kg = ……&nbsp;kg”, rồi “Đáp&nbsp;án:&nbsp;5030”.</li><li>Tự luận: “Bài 4 (2&nbsp;điểm). …”, có “Lời&nbsp;giải:&nbsp;…” thì con xem được sau khi làm.</li></ul>
        <details class="small how" id="bHowMore"><summary><b>Các dạng khác</b></summary>
          <p>Mẫu viết riêng của app, có thêm nối cột, sắp xếp, đoạn đọc, hình vẽ. Mỗi câu cách nhau một dòng trống.</p>
          <button type="button" class="linkbtn" id="bSampleAll">Xem ví dụ đủ các dạng</button>
          <ul class="tips">
            <li><code># Tên chủ đề</code>: các câu bên dưới thuộc chủ đề này.</li>
            <li><code>* đáp án đúng</code> <code>- đáp án sai</code>: trắc nghiệm.</li>
            <li><code>Câu có [đáp án]</code>: điền vào chỗ trống. Nhiều đáp án: <code>[a|b]</code></li>
            <li><code>Đúng: …</code> hoặc <code>Sai: …</code>: câu đúng/sai.</li>
            <li>Câu hỏi, rồi bốn dòng <code>a) Đúng: …</code> <code>b) Sai: …</code>: đúng/sai 4 ý, chấm từng ý.</li>
            <li>Câu hỏi, rồi <code>Đáp số: 2,5 ± 0,1 kg</code>: trả lời bằng số (sai số, đơn vị không bắt buộc). Phân số: <code>Đáp số: 3/4</code></li>
            <li>Câu hỏi, rồi các dòng <code>trái -&gt; phải</code>: nối cột. <code>-&gt; ô thừa</code> là ô bên phải không nối.</li>
            <li>Câu hỏi, rồi <code>1) …</code> <code>2) …</code> <code>3) …</code>: sắp xếp, viết theo thứ tự đúng.</li>
            <li><code>Tự luận: đề bài</code>, rồi các dòng <code>+ ý cần có (0,5)</code>: tự luận tự chấm.</li>
            <li><code>Mức: Biết</code>, Hiểu hoặc Vận dụng: mức độ của câu.</li>
            <li><code>Đoạn đọc: tiêu đề</code>, đoạn văn, rồi <code>Hết đoạn</code>: đoạn dùng chung cho các câu bên dưới.</li>
            <li><code>&gt; giải thích</code>: hiện sau khi trả lời (tự luận: đáp án gợi ý).</li>
            <li><code>&lt;svg viewBox="…"&gt;…&lt;/svg&gt;</code>: hình vẽ của câu (màu: ink, acc, ok, bad…).</li>
          </ul></details></details>
      <textarea id="bSrc" spellcheck="false" aria-label="Câu hỏi" placeholder="Dán câu hỏi vào đây…">${esc(b.src || "")}</textarea>
      <div class="row"><button class="btn ghost sm" type="button" id="bSample">Xem ví dụ</button><label class="btn ghost sm" for="bFile">Mở file .txt</label><input type="file" id="bFile" accept=".txt,text/plain" hidden><button class="btn sm" type="button" id="bCheck">Kiểm tra</button></div>
      <div id="bRes" aria-live="polite"></div><section class="pv" id="bPrev" aria-label="Xem trước các câu" hidden></section>
      <div class="row"><button class="btn main" type="submit">${cloud ? "Lưu đề" : "Lưu ngân hàng"}</button>${id !== "new" ? `<button class="btn danger" type="button" id="bDel">Xóa</button>` : ""}</div><div id="bAsk"></div><div id="bDelArea"></div></form></div>`;
    wireGo();
    // "Gắn vào kì thi": kì thi chưa qua của khối đang chọn (không có mốc năm học, kì thi đã gắn đề này); đổi khối thì đổi danh sách
    const evOpts = () => {
      const g = +$("#bGrade").value, cur = $("#bEvent").value;
      const evs = Store.events(g).filter((e) => e.kind !== "moc" && status(e) !== "past" && !(b.id && (e.banks || []).includes(b.id)));
      $("#bEvent").innerHTML = `<option value="">${linkedEvs.length ? "Không gắn thêm" : "Chưa gắn"}</option>`
        + evs.map((e) => `<option value="${esc(e.id)}"${e.id === cur ? " selected" : ""}>${esc(`${e.title} (${e.start ? dm(e.start) : "chưa có lịch"})`)}</option>`).join(""); // khối đã ghi ở ô Khối; tên ngắn để vừa ô ở 360px
    };
    $("#bGrade").onchange = evOpts; evOpts();
    const KINDS = [["mc", "trắc nghiệm"], ["fill", "điền khuyết"], ["tf", "đúng/sai"], ["tf4", "đúng/sai 4 ý"], ["num", "trả lời bằng số"], ["match", "nối cột"], ["order", "sắp xếp"], ["essay", "tự luận"]];
    // last: chữ vừa đọc và kết quả (chỗ chèn đáp án tính theo chữ đó); half: ý đúng/sai đã chọn của câu chưa đủ bốn ý; onlyBad: đang lọc "Cần sửa"; done: câu vừa chọn xong
    // đáp án khi đang lọc, để nguyên trên màn cho thấy dấu ✓
    let last = { src: null, res: null }, half = {}, onlyBad = false, done = new Set();
    const showBad = (only, stay) => {
      onlyBad = only; if (!stay) done = new Set();
      $$("[data-pf]").forEach((x) => x.setAttribute("aria-pressed", (x.dataset.pf === "bad") === only));
      $$(".pv-card:not([data-bad])", $("#bPrev")).forEach((c) => (c.hidden = only && !done.has(c.id)));
      const first = $(".pv-card[data-bad]", $("#bPrev"));
      if (only && first && !stay) first.scrollIntoView({ block: "start" });
    };
    const check = () => {
      const src = $("#bSrc").value, res = Quiz.parse(src), { questions, passages, asks, skipped } = res, c = (t) => questions.filter((q) => q.type === t).length;
      const kinds = KINDS.filter(([t]) => c(t)).map(([t, nm]) => c(t) + " " + nm), np = Object.keys(passages).length, pr = bankProblems(res), na = asks.length; // chỉ dạng có câu, không ghi "0 đúng/sai" (X36)
      if (src !== last.src) half = {};
      last = { src, res };
      const seeSkip = !!$("#bSkip") && $("#bSkip").open;
      $("#bRes").innerHTML = `<div class="${pr.length || na ? "notice" : "fb ok"}">${questions.length || !na ? `Nhận được ${questions.length} câu${kinds.length ? ": " + kinds.join(", ") : ""}${np ? `; ${np} đoạn đọc` : ""}.` : ""}${na ? ` ${na} câu chưa có đáp án: chạm để chọn ở các thẻ viền đỏ.` : ""}${pr.length ? ` Cần sửa: ${esc(pr.join(", "))}. Xem các thẻ viền đỏ bên dưới.` : ""}</div>`
        + (skipped.length ? `<details class="small pv-skip" id="bSkip"${seeSkip ? " open" : ""}><summary>Bỏ qua ${skipped.length} dòng không phải câu hỏi</summary><ul>${skipped.map((t) => `<li>${Quiz.nbNum(esc(t))}</li>`).join("")}</ul></details>` : "");
      $("#bPrev").innerHTML = bankPreview(res, half); $("#bPrev").hidden = false;
      onlyBad = false; done = new Set();
      $$("[data-pf]").forEach((x) => (x.onclick = () => showBad(x.dataset.pf === "bad")));
      wireAsks();
      $("#bCheck").textContent = "Kiểm tra lại"; $("#bAsk").innerHTML = "";
      return res;
    };
    // chọn xong đáp án của câu n: chèn dòng "Đáp án: …" vào ô chữ, đọc lại, giữ thẻ vừa chạm ở nguyên chỗ trên màn hình
    const answer = (n, v) => {
      const a = last.res.asks.find((x) => x.n === n), ta = $("#bSrc");
      if (ta.value !== last.src || !a) { check(); toast("Chữ trong ô vừa đổi, app đã đọc lại. Bạn chọn lại nhé.", 3600); return; }
      const top = $("#pv" + n).getBoundingClientRect().top, only = onlyBad, keep = done;
      half[n] = null;
      ta.value = Quiz.putAnswer(ta.value, a, v);
      last.src = ta.value; check(); // các câu khác giữ số thứ tự, giữ ý đang chọn dở
      if (only && $("[data-pf]")) { done = keep.add("pv" + n); showBad(true, true); } // hết câu cần sửa thì hiện lại mọi thẻ
      const c = $("#pv" + n); window.scrollBy({ top: c.getBoundingClientRect().top - top, behavior: "instant" }); c.focus({ preventScroll: true });
    };
    const wireAsks = () => {
      const box = $("#bPrev");
      $$("[data-ask]", box).forEach((b) => (b.onclick = () => {
        const n = +b.dataset.ask, i = b.dataset.i;
        if (i == null) { answer(n, b.dataset.v); return; }
        const h = half[n] || (half[n] = [null, null, null, null]); h[+i] = b.dataset.v;
        $$(`[data-ask="${n}"][data-i="${i}"]`, box).forEach((x) => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); });
        if (h.every(Boolean)) answer(n, h.join(" "));
      }));
      const add = (n) => { const t = $(`[data-askin="${n}"]`, box), v = t.value.replace(/\s+/g, " ").trim(); if (v) answer(n, v); else t.focus(); };
      $$("[data-askadd]", box).forEach((b) => (b.onclick = () => add(+b.dataset.askadd)));
      $$("[data-askin]", box).forEach((t) => (t.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); add(+t.dataset.askin); } })); // Enter thêm đáp án, không lưu đề
      $$("[data-askessay]", box).forEach((b) => (b.onclick = () => answer(+b.dataset.askessay, "Tự luận")));
    };
    $("#bSample").onclick = () => { $("#bSrc").value = WORD_SAMPLE; check(); };
    $("#bSampleAll").onclick = () => { $("#bSrc").value = BANK_SAMPLE; check(); $("#bRes").scrollIntoView({ block: "start" }); };
    $("#bCheck").onclick = check;
    $("#bFile").onchange = (ev) => { const f = ev.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { $("#bSrc").value = r.result; check(); }; r.readAsText(f, "utf-8"); };
    const save = ({ questions, passages }) => {
      try {
        const saved = Store.upsertBank({ id: b.id, title: $("#bTitle").value, grade: +$("#bGrade").value, subject: $("#bSubj").value.trim(), minutes: +$("#bMin").value || 0, note: $("#bNote").value.trim(), questions, passages, src: $("#bSrc").value });
        const ev = $("#bEvent").value && Store.event($("#bEvent").value);
        if (ev) Store.upsertEvent(Object.assign({}, ev, { banks: [saved.id].concat((ev.banks || []).filter((x) => x !== saved.id)) })); // đề mới đứng đầu, như đề có sẵn mới
        toast((cloud ? "Đã lưu đề" : "Đã lưu") + (ev ? `, gắn vào “${ev.title}”.` : "."), ev ? 3600 : 0); go("#/admin/banks");
      } catch (err) { $("#bAsk").innerHTML = ""; $("#bRes").innerHTML = `<div class="fb bad">${esc(err.message)}</div>`; }
    };
    $("#bForm").onsubmit = (ev) => {
      ev.preventDefault();
      const res = check(), na = res.asks.length, bad = bankProblems(res).map((x) => (na ? x.replace(/câu sẽ không được lưu$/, "câu bị lỗi cũng không được lưu") : x));
      const pr = (na ? [`${na} câu chưa có đáp án sẽ không được lưu`] : []).concat(bad);
      if (na && !res.questions.length) { showBad(true); return; } // chưa câu nào có đáp án: đưa tới thẻ đầu tiên cần chọn
      if (!pr.length || !res.questions.length) { save(res); return; } // không câu nào lưu được: kho tự báo "cần ít nhất một câu hỏi"
      // có lỗi: hỏi lại ngay dưới nút Lưu, nói rõ bao nhiêu câu sẽ không được lưu, bao nhiêu câu thiếu phần bị lỗi
      $("#bAsk").innerHTML = `<div class="confirm" id="bAskBox"><div>${esc(pr.join(", "))}. Vẫn lưu?</div><div class="row"><button class="btn sm" type="button" id="bAskYes">Vẫn lưu</button><button class="btn ghost sm" type="button" id="bAskNo">Sửa tiếp</button></div></div>`;
      $("#bAskYes").onclick = () => save(check()); // đọc lại chữ đang có: câu lưu và văn bản gốc (src) luôn khớp nhau
      $("#bAskNo").onclick = () => { $("#bAsk").innerHTML = ""; showBad(true); };
      $("#bAskBox").scrollIntoView({ block: "nearest" });
    };
    if ($("#bDel")) $("#bDel").onclick = () => {
      $("#bDelArea").innerHTML = `<div class="confirm"><div>Xóa ${cloud ? "đề" : "ngân hàng"} “${esc(b.title)}”?</div><div class="row"><button class="btn danger sm" type="button" id="bdYes">Xóa</button><button class="btn ghost sm" type="button" id="bdNo">Thôi</button></div></div>`;
      $("#bdYes").onclick = () => { Store.removeBank(b.id); toast("Đã xóa"); go("#/admin/banks"); };
      $("#bdNo").onclick = () => ($("#bDelArea").innerHTML = "");
    };
  }

  /* -------- tài khoản của tôi -------- */
  /* Giao diện (chủ app chọn 11/12/2026): sáng là mặc định; tối, theo máy chọn ở thẻ "Giao diện" của trang Tài khoản (themeCard), chạm là
     đổi ngay. Lưu ở localStorage ontap_theme_v1 ("light" | "dark" | "auto"), chung cho mọi hồ sơ trên máy này; đặt data-theme trên <html>
     ("auto": bỏ data-theme, theo prefers-color-scheme). index.html đặt trước khi vẽ (cùng cách đọc), js/bridge.js đặt trong khung bài ôn;
     màu thanh trình duyệt (<meta name="theme-color">, sáng rồi tối) chép từ --bg của css/app.css. */
  const Theme = {
    KEY: "ontap_theme_v1", BG: { light: "#f4f1ea", dark: "#0f1516" },
    get() { let t = null; try { t = localStorage.getItem(this.KEY); } catch (e) {} return t === "dark" || t === "auto" ? t : "light"; },
    set(t) {
      try { localStorage.setItem(this.KEY, t); } catch (e) {}
      const r = document.documentElement;
      if (t === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", t);
      $$('meta[name="theme-color"]').forEach((x, i) => x.setAttribute("content", t === "auto" ? (i ? this.BG.dark : this.BG.light) : this.BG[t]));
    }
  };
  const THEMES = [["light", "Sáng"], ["dark", "Tối"], ["auto", "Theo máy"]];
  // Thẻ "Giao diện": ba nút kiểu .tabs (một nhóm, nút đang chọn aria-pressed), dòng nhỏ nói rõ đổi cho cả máy
  const themeCard = () => `<section class="panel" id="thBox"><h3 id="thL">Giao diện</h3>
    <div class="tabs" role="group" aria-labelledby="thL">${THEMES.map(([k, t]) => `<button type="button" data-th="${k}" aria-pressed="${Theme.get() === k}">${t}</button>`).join("")}</div>
    <p class="small muted" style="margin:0">Đổi cho mọi hồ sơ trên máy này. “Theo máy”: sáng, tối theo cài đặt của điện thoại.</p></section>`;
  function wireThemeCard() {
    const box = $("#thBox");
    if (box) $$("[data-th]", box).forEach((b) => (b.onclick = () => {
      Theme.set(b.dataset.th);
      $$("[data-th]", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
    }));
  }
  /* Thẻ "Hình đại diện" (UX4, X4): chạm một hình là Store.updateUser ngay, toast "Đã đổi hình đại diện", đổi luôn hình ở đầu trang
     và thanh trên; không có nút Lưu. Dùng ở trang Tài khoản của cả hai bản. */
  const avatarCard = (u) => `<section class="panel" id="avBox"><h3>Hình đại diện</h3><p class="small muted" style="margin:0">Chạm vào hình là đổi ngay.</p>${emojiPicker(u.avatar)}<div id="avErr"></div></section>`;
  function wireAvatarCard(u) {
    wireEmoji($("#avBox"), async (e) => {
      try {
        await Store.updateUser(u.id, { avatar: e });
        const nu = Store.user(u.id);
        $("#acAv").innerHTML = avIn(nu.avatar); drawWho(nu); toast("Đã đổi hình đại diện"); $("#avErr").innerHTML = "";
      } catch (er) { // không lưu được (bản đám mây): báo lỗi, trả khung chọn về hình đang có
        $("#avErr").innerHTML = `<div class="fb bad">${esc(er.message)}</div>`;
        $$("[data-emo]", $("#avBox")).forEach((x) => x.setAttribute("aria-pressed", x.dataset.emo === Store.user(u.id).avatar));
      }
    });
  }
  /* Thẻ "Môn học" của con khối 10–12 (Phiên UX20, X59; khung V1), chỉ khi canPickSubj (khối 10–12, Store.subjectsReady()): dòng "Môn bắt
     buộc: …"; nhóm "Môn lựa chọn · tối đa 4" (SUBJ_OPT); lớp 12 thêm nhóm "Môn thi tốt nghiệp tự chọn · 2 môn" (tnOptions: Tiếng Anh, Lịch
     sử và các môn lựa chọn đã chọn). Mỗi nhóm div.subj-pick (role group, aria-labelledby tên nhóm, data-pick "opt" hay "tn"), mỗi môn một
     button[aria-pressed] (data-subj; đã chọn có "✓ " aria-hidden). Đủ số môn thì nút chưa chọn tắt và có dòng "Đã chọn đủ 4 môn. Bỏ một môn
     để chọn môn khác."; bỏ một môn lựa chọn thì môn đó ra khỏi môn thi. Hai chỗ: trang Tài khoản của con (subjCard: section.panel#subjBox,
     chạm là lưu, toast "Đã lưu môn học"), form hồ sơ của bố mẹ (renderUserForm: div.field.full#subjBox, lưu cùng nút Lưu, ẩn khi ô Khối
     không phải 10–12). */
  function subjPickHTML(grade, opt, tn) {
    const grp = (k, id, title, list, on, max) => {
      const full = on.length >= max;
      return `<div class="label" id="${id}">${title}</div>
        <div class="subj-pick" role="group" aria-labelledby="${id}" data-pick="${k}">${list.map((x) => { const p = on.includes(x);
          return `<button type="button" data-subj="${esc(x)}" aria-pressed="${p}"${!p && full ? " disabled" : ""}>${p ? `<span aria-hidden="true">✓ </span>` : ""}${esc(x)}</button>`; }).join("")}</div>
        ${full ? `<p class="small muted">Đã chọn đủ ${max} môn. Bỏ một môn để chọn môn khác.</p>` : ""}`;
    };
    return `<p class="small">Môn bắt buộc: ${esc(SUBJ_MUST.join(", "))}.</p>${grp("opt", "subjOptL", `Môn lựa chọn · tối đa ${SUBJ_MAX}`, SUBJ_OPT, opt, SUBJ_MAX)}`
      + (+grade === 12 ? grp("tn", "subjTnL", `Môn thi tốt nghiệp tự chọn · ${TN_MAX} môn`, tnOptions(opt), tn, TN_MAX) : "");
  }
  /* Vẽ phần chọn môn trong box (.subj-body); chạm một môn thì đổi st ({ opt, tn }), vẽ lại (focus về nút vừa chạm) rồi gọi onPick(st).
     grade: hàm trả khối đang chọn. Trả về hàm vẽ lại. */
  function wireSubjPick(box, grade, st, onPick) {
    const body = $(".subj-body", box);
    const draw = (focus) => {
      body.innerHTML = subjPickHTML(grade(), st.opt, st.tn);
      $$("[data-subj]", body).forEach((b) => (b.onclick = () => {
        const k = b.closest("[data-pick]").dataset.pick, x = b.dataset.subj, on = st[k].includes(x);
        if (k === "opt") { st.opt = SUBJ_OPT.filter((y) => (y === x ? !on : st.opt.includes(y))); st.tn = cleanTn(st.opt, st.tn); }
        else st.tn = tnOptions(st.opt).filter((y) => (y === x ? !on : st.tn.includes(y)));
        draw([k, x]); onPick(st);
      }));
      const f = focus && $(`[data-pick="${focus[0]}"] [data-subj="${CSS.escape(focus[1])}"]`, body);
      if (f) f.focus();
    };
    draw();
    return draw;
  }
  const subjCard = (u) => (canPickSubj(u) ? `<section class="panel" id="subjBox"><h3>Môn học</h3><div class="subj-body"></div><div id="subjErr"></div></section>` : "");
  // Trang Tài khoản: chạm là lưu (như hình đại diện); các lần lưu nối nhau theo thứ tự chạm, lỗi thì báo và vẽ lại theo môn đang lưu.
  function wireSubjCard(u, query) {
    const box = $("#subjBox");
    if (!box) return;
    const st = { opt: optSubj(u), tn: tnSubj(u) };
    let chain = Promise.resolve();
    const draw = wireSubjPick(box, () => u.grade, st, (cur) => {
      const want = { subjects: cur.opt.slice(), tnSubjects: cur.tn.slice() };
      chain = chain.then(() => Store.updateUser(u.id, want)).then(() => { toast("Đã lưu môn học"); if ($("#subjErr")) $("#subjErr").innerHTML = ""; }, (er) => {
        if (!$("#subjErr")) return;
        $("#subjErr").innerHTML = `<div class="fb bad">${esc(er.message)}</div>`;
        const nu = Store.user(u.id) || u; st.opt = optSubj(nu); st.tn = tnSubj(nu); draw();
      });
    });
    if (query && query.muc === "mon") box.scrollIntoView({ block: "start" });
  }
  // sub: HTML đã esc; trống thì ẩn dòng (#acSub; Phụ huynh bản đám mây chưa có tên gia đình, UX27)
  const acHead = (u, sub) => `<div class="row"><span class="av lg" id="acAv" aria-hidden="true">${avIn(u.avatar)}</span><div><h2>${esc(u.name)}</h2><span class="muted" id="acSub"${sub ? "" : " hidden"}>${sub}</span></div></div>`;
  /* Bản lưu trên máy, mọi vai trò: hình đại diện (chạm là đổi), môn học của con khối 10–12 (subjCard, UX20) và form đổi mã PIN riêng, nút
     "Đổi mã PIN". */
  function renderAccount(u, query) {
    if (Store.cloud) return renderCloudAccount(u, query);
    view.innerHTML = `<div class="stack"><div class="row between">${back("#/home", "Trang chính")}<button class="btn ghost sm" id="logout">Đăng xuất</button></div>
      ${acHead(u, esc(gradeTxt(u)))}
      ${avatarCard(u)}${subjCard(u)}
      <form class="panel" id="aForm" autocomplete="off"><h3>Đổi mã PIN</h3>
        <div class="form"><label class="field"><span>Mã PIN hiện tại</span><input id="aOld" type="password" inputmode="numeric" maxlength="6"></label>
        <label class="field"><span>Mã PIN mới (4–6 số)</span><input id="aNew" type="password" inputmode="numeric" maxlength="6"></label></div>
        <div id="aErr"></div><div class="row"><button class="btn sm" type="submit">Đổi mã PIN</button></div></form>${themeCard()}</div>`;
    wireGo(); wireReveal(view); wireAvatarCard(u); wireSubjCard(u, query); wireThemeCard();
    $("#aForm").onsubmit = async (ev) => {
      ev.preventDefault();
      const nw = $("#aNew").value.trim(), old = $("#aOld").value.trim();
      try {
        if (!nw) throw new Error("Nhập mã PIN mới (4–6 số).");
        if (!(await Store.checkPin(u.id, old))) throw new Error("Mã PIN hiện tại chưa đúng.");
        await Store.updateUser(u.id, { pin: nw });
        toast("Đã đổi mã PIN"); renderAccount(Store.user(u.id));
      } catch (e) { $("#aErr").innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
    };
    $("#logout").onclick = () => { Store.setSession(null); go("#/"); };
  }
  /* Ô mã mở nhanh khu phụ huynh ở trang Tài khoản (bản đám mây, Phiên UX3): mã 4–6 số băm và lưu trên máy này (Store.setQuickCode),
     chỉ đặt được khi máy đã ghi nhớ đăng nhập (Store.rememberLogin()); đã có mã thì đổi hoặc bỏ. Đổi mật khẩu, đăng xuất vẫn cần mật khẩu. */
  function quickBox() {
    const len = Store.quickCodeLen(), area = esc(areaName(true)); // "khu phụ huynh" (UX27)
    // Máy chưa ghi nhớ đăng nhập (X20): nói rõ phải đăng xuất rồi đăng nhập lại và chọn "Ghi nhớ trên máy này" (bố mẹ đang đăng nhập rồi).
    if (!Store.rememberLogin()) return `<section class="panel" id="qcBox"><h3>Mã mở nhanh ${area}</h3>
      <p class="small">Mã 4–6 số để vào ${area} mà không phải gõ mật khẩu, chỉ đặt được trên máy đã ghi nhớ đăng nhập. Máy này chưa ghi nhớ đăng nhập. Muốn đặt mã: bấm “Đăng xuất khỏi máy này”, rồi đăng nhập lại và chọn “Ghi nhớ trên máy này”.</p></section>`;
    return `<form class="panel" id="qcBox" autocomplete="off"><h3>Mã mở nhanh ${area}</h3>
      <p class="small">Trên máy này, bạn gõ mã ${len ? len + " số" : "4–6 số"} ở màn hình “Ai đang học?” là vào ${area}, không phải gõ mật khẩu. Quên mã thì nhập mật khẩu như cũ. Đổi mật khẩu và đăng xuất vẫn cần mật khẩu.</p>
      ${len ? `<div class="fb ok" id="qcState">Máy này đã có mã mở nhanh.</div>` : ""}
      <label class="field" style="max-width:300px"><span>${len ? "Mã mới (4–6 số)" : "Mã mở nhanh (4–6 số)"}</span><input id="qcNew" type="password" inputmode="numeric" maxlength="6" autocomplete="off" data-what="mã mở nhanh"></label>
      <div id="qcErr" aria-live="assertive"></div>
      <div class="row"><button class="btn sm" type="submit" id="qcSave">${len ? "Đổi mã" : "Lưu mã"}</button>${len ? `<button class="btn ghost sm" type="button" id="qcDrop">Bỏ mã</button>` : ""}</div>
      <p class="small muted">Mã chỉ lưu trên máy này, không gửi đi đâu; máy khác muốn dùng thì đặt riêng. Đăng xuất thì mã bị xóa.</p></form>`;
  }
  /* Bản đám mây. Phụ huynh: dòng dưới tên là tên gia đình (UX27), thẻ tài khoản gia đình (#famBox, famBox: tên đăng nhập chỉ để xem, sửa
     tên gia đình), đổi mật khẩu, mã mở nhanh (UX3), chọn hồ sơ khác, đăng xuất khỏi máy này (hỏi mật khẩu trước, openSignOut). Hồ sơ con:
     hình đại diện (chạm là đổi, X4), môn học của con khối 10–12 (subjCard, UX20), chọn hồ sơ khác (PIN do bố mẹ đặt trong khu phụ huynh;
     con không đăng xuất được tài khoản). */
  /* Thẻ "Tài khoản gia đình" (Phiên UX27, X83, khung K3), ngay sau đầu trang Tài khoản của Phụ huynh: tên đăng nhập chỉ để xem
     (Store.username(); OnUp tạo khi mời gia đình, không đổi được) và ô tên gia đình #famName (families.display_name, tối đa 80 kí tự),
     nút thường #famSave "Lưu" (Store.setSettings({ schoolName }), toast "Đã lưu"). Tên gia đình hiện ở "Ai đang học?", bước nhập của
     Phụ huynh, đầu Khu phụ huynh và dưới tên ở trang này (#acSub, đổi ngay khi lưu). Năm học (school_year) không sửa ở app nữa. */
  const famBox = () => `<section class="panel" id="famBox"><h3>Tài khoản gia đình</h3>
      <div class="ro"><span class="k">Tên đăng nhập</span><span class="v" id="famUser">${esc(Store.username())}</span><span class="small muted">OnUp tạo khi mời gia đình, không đổi được.</span></div>
      <label class="field"><span>Tên gia đình</span><input id="famName" value="${esc(Store.settings().schoolName || "")}" maxlength="80" placeholder="Ví dụ: Nhà Bin" autocomplete="off"></label>
      <p class="small muted">Hiện ở “Ai đang học?” và đầu ${esc(areaName())}.</p>
      <div class="row"><button class="btn sm" type="button" id="famSave">Lưu</button></div></section>`;
  function wireFamBox() {
    const inp = $("#famName"), save = () => {
      const v = inp.value.trim().slice(0, 80), sub = $("#acSub");
      inp.value = v; Store.setSettings({ schoolName: v }); toast("Đã lưu");
      if (sub) { sub.textContent = v; sub.hidden = !v; }
    };
    $("#famSave").onclick = save;
    inp.onkeydown = (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); save(); } };
  }
  function renderCloudAccount(u, query) {
    const adult = u.role !== "student";
    // "Chọn hồ sơ khác" ở hàng trên cùng, ngang link quay lại (chủ app 26/11/2026): để dưới thẻ hình đại diện thì trông như nút lưu của thẻ đó
    view.innerHTML = `<div class="stack"><div class="row between">${back(adult ? "#/admin/settings" : "#/home", adult ? "Cài đặt" : "Trang chính")}<button class="btn ghost sm" id="switchWho">Chọn hồ sơ khác</button></div>
      ${acHead(u, esc(adult ? Store.settings().schoolName || "" : gradeTxt(u)))}
      ${adult ? `${famBox()}<form class="panel" id="pwForm" autocomplete="on"><h3>Đổi mật khẩu</h3><div class="form">${pwFields(true)}</div>
          <div class="row"><button class="btn sm" type="submit">Đổi mật khẩu</button></div></form>${quickBox()}${themeCard()}`
        : avatarCard(u) + subjCard(u) + themeCard()}
      ${adult ? `<div class="row"><button class="btn ghost" id="signOut">Đăng xuất khỏi máy này</button></div>` : ""}
      ${adult ? `<div id="outArea"></div><p class="small muted">Con dùng máy này hằng ngày thì chỉ cần “Chọn hồ sơ khác”. Đăng xuất thì lần sau phải nhập lại tên đăng nhập và mật khẩu.</p>` : ""}</div>`;
    wireGo(); wireReveal(view); wireThemeCard();
    $("#switchWho").onclick = switchWho;
    if (adult) {
      wireFamBox();
      wirePwForm($("#pwForm"), true, () => { toast("Đã đổi mật khẩu"); renderCloudAccount(u); });
      $("#signOut").onclick = () => openSignOut(u);
      if ($("#qcSave")) {
        const qcErr = (m) => ($("#qcErr").innerHTML = m ? `<div class="fb bad">${esc(m)}</div>` : "");
        $("#qcBox").onsubmit = async (ev) => {
          ev.preventDefault(); qcErr("");
          const code = $("#qcNew").value.trim();
          if (!code) { qcErr("Mã mở nhanh gồm 4–6 chữ số."); return; } // ô trống không phải là bỏ mã (có nút Bỏ mã riêng)
          try { await Store.setQuickCode(code); toast("Đã lưu mã mở nhanh"); renderCloudAccount(u); }
          catch (e) { qcErr(e.message); }
        };
        if ($("#qcDrop")) $("#qcDrop").onclick = async () => { try { await Store.setQuickCode(null); toast("Đã bỏ mã mở nhanh"); renderCloudAccount(u); } catch (e) { qcErr(e.message); } };
      }
      return;
    }
    wireAvatarCard(u); wireSubjCard(u, query);
  }
  /* Hộp hỏi mật khẩu trước khi đăng xuất khỏi máy này (Phiên UX3b, X17, màn E4): mở ngay dưới nút #signOut (trong #outArea), kiểu
     .confirm, không phải hộp nổi. Lúc nào cũng hỏi, kể cả khi vừa nhập mật khẩu; mã mở nhanh không dùng được (ai biết mã, ví dụ con,
     cũng không đăng xuất được tài khoản gia đình). Kiểm bằng Store.checkPassword với ô CAPTCHA #outCaptcha trong hộp; sai thì báo trong
     hộp và tính vào PinLock của Phụ huynh như ở bước nhập (đang phải đợi thì nút Đăng xuất mờ, đếm ngược trong hộp); đúng thì
     Store.signOut() (xóa cả mã mở nhanh) rồi về màn đăng nhập. Nút Đăng xuất ở màn đổi mật khẩu tạm (#npOut) và màn tài khoản bị khóa
     (#bOut) không qua hộp này: ở đó chưa vào khu phụ huynh. */
  let outTick = null; // đếm ngược khi phải đợi; đóng hộp hoặc rời trang thì dừng
  function openSignOut(u) {
    clearInterval(outTick);
    const area = $("#outArea"), id = u.id;
    area.innerHTML = `<form class="confirm" id="outBox" autocomplete="on"><b>Đăng xuất khỏi máy này?</b>
      <span class="small">Nhập mật khẩu để xác nhận. Mã mở nhanh không dùng được ở đây.</span>
      <input type="text" name="username" autocomplete="username" value="${esc(Store.username())}" hidden>
      <label class="field"><span>Mật khẩu</span><input id="outPw" type="password" autocomplete="current-password" maxlength="72"></label>
      <div class="captcha" id="outCaptcha"></div>
      <div id="outErr" aria-live="assertive"></div>
      <div class="row"><button class="btn main sm" type="submit" id="outYes">Đăng xuất</button><button class="btn ghost sm" type="button" id="outNo">Thôi</button></div>
      ${contactLine("Quên mật khẩu?")}</form>`;
    wireReveal(area);
    const box = $("#outBox"), err = (m) => ($("#outErr").innerHTML = m ? `<div class="fb bad">${esc(m)}</div>` : "");
    let busy = false;
    function showWait(lead) {
      clearInterval(outTick); $("#outYes").disabled = true;
      $("#outErr").innerHTML = `<div class="fb bad">${esc(lead || "Sai nhiều lần.")} Đợi <b id="outWait" aria-live="off">${waitTxt(PinLock.wait(id))}</b> rồi thử lại.</div>`;
      outTick = setInterval(() => {
        const w = $("#outWait"), s = PinLock.wait(id);
        if (!w || !box.isConnected) { clearInterval(outTick); return; }
        if (!s) { clearInterval(outTick); $("#outYes").disabled = false; $("#outErr").innerHTML = `<div class="fb ok">Bạn nhập lại được rồi.</div>`; return; }
        w.textContent = waitTxt(s);
      }, 1000);
    }
    $("#outNo").onclick = () => { clearInterval(outTick); area.innerHTML = ""; $("#signOut").focus({ preventScroll: true }); };
    box.onsubmit = async (ev) => {
      ev.preventDefault();
      const pw = $("#outPw").value;
      if (!pw || busy) return;
      if (PinLock.wait(id)) { showWait(); return; }
      busy = true; $("#outYes").disabled = true; err("");
      try {
        const ok = await Store.checkPassword(pw, "#outCaptcha");
        if (!box.isConnected) return; // đã rời trang
        if (ok) { PinLock.clear(id); await Store.signOut(); go("#/"); return; }
        $("#outPw").value = ""; conceal($("#outPw"));
        if (PinLock.fail(id)) { showWait("Mật khẩu chưa đúng."); return; }
        const left = PinLock.left(id);
        err(left <= 2 ? `Mật khẩu chưa đúng. Sai thêm ${left} lần nữa thì phải đợi một lúc.` : "Mật khẩu chưa đúng. Thử lại nhé.");
      } catch (e) { err(e.message); } finally { busy = false; if ($("#outYes")) $("#outYes").disabled = !!PinLock.wait(id); }
    };
    if (PinLock.wait(id)) showWait();
    setTimeout(() => { if ($("#outPw")) $("#outPw").focus({ preventScroll: true }); }, 30);
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ================= ĐỊNH TUYẾN ================= */
  function route() {
    if (quizRun) { quizRun.stop(); quizRun = null; }
    guard = null; closeLeave(); shownHash = location.hash;
    document.body.classList.remove("playing", "quizzing");
    foot.hidden = true;
    const old = $("#evDetail"); if (old) old.remove();
    document.title = TITLE;
    if (Store.cloud) {
      const st = Store.authState();
      if (st !== "ready") drawTabs(null);
      if (st === "signed-out") { renderCloudLogin(); return; }
      if (st === "change-password") { renderNewPassword(); return; }
      if (st !== "ready") { renderCloudBlocked(st); return; }
    } else if (!Store.isReady() && !Store.load()) { drawTabs(null); renderSetup(); return; }
    const u = Store.sessionUser();
    if (!u) { drawTabs(null); renderLogin(); return; }
    drawWho(u);
    const raw = (location.hash || "#/").slice(1), [path, qs] = raw.split("?");
    const query = {}; (qs || "").split("&").filter(Boolean).forEach((p) => { const [k, v] = p.split("="); query[decodeURIComponent(k)] = decodeURIComponent(v || ""); });
    const parts = path.split("/").filter(Boolean);
    const [name, a, b] = parts;
    window.scrollTo(0, 0);
    drawTabs(u, name === undefined ? "home" : name); // thanh tab dưới màn hình của học sinh (UX1)
    // Chú thích lịch thi cuối trang chỉ ở trang chủ (của quản trị là tab Tổng quan) và trang Lịch thi.
    foot.hidden = !(name === undefined || name === "home" || name === "calendar" || (name === "admin" && (!a || a === "overview" || (Store.cloud && a === "events"))));
    switch (name) {
      case "calendar": if (Store.cloud && u.role === "admin") { go("#/admin/events" + (qs ? "?" + qs : "")); return; } return renderCalendar(u, query); // phụ huynh bản đám mây: một nơi xem và sửa lịch (UX2)
      case "practice": if (u.role !== "student") { go("#/home"); return; } return renderPractice(u, query);
      case "results": if (u.role !== "student") { go("#/home"); return; } return renderResults(u);
      case "play": return renderPlay(u, a);
      case "quiz": return renderQuiz(u, a, query.cach); // ?cach=on-luyen|thi: bắt đầu ngay (thẻ Hôm nay, UX22); ?cach=tiep: làm tiếp lượt dở (UX16)
      case "chu-de": return renderTopic(u, a, b, parts.slice(3).join("/"), query.cach); // đề "Ôn chủ đề" (UX14, X48): #/chu-de/<khối>/<mã môn>/<chủ đề>; ?cach=on-luyen: bắt đầu ngay (UX23a); ?cach=tiep: làm tiếp (UX16)
      case "account": return renderAccount(u, query); // ?muc=mon: cuộn tới thẻ Môn học (link "Chọn môn →" của #subjHint, Phiên UX20)
      case "vao": location.replace("#/home"); return; // đã đăng nhập mà còn ở bước nhập PIN (UX4): về trang chính
      case "child":
      case "report": {
        const c = Store.user(a);
        const allowed = c && c.role === "student" && (u.role === "admin" || (u.role === "parent" && (c.parentIds || []).includes(u.id)));
        if (!allowed) { go("#/home"); return; }
        if (b === "practice") return renderChildPractice(c, u, query); // ?cach=, ?ki= như tab Bài ôn (Phiên UX23a)
        if (b) return notFound();
        return renderReport(c, u, query); // hồ sơ của con = báo cáo tuần (UX2); ?tuan=<n>: tuần đã qua (UX12, X43)
      }
      case "admin":
        if (a === "user") return renderUserForm(u, b || "new", query);
        if (u.role !== "admin") { go("#/home"); return; }
        if (a === "event") return renderEventForm(u, b || "new");
        if (a === "bank") return renderBankForm(u, b || "new");
        if (a && !adminKeys().includes(a)) return notFound();
        return renderAdmin(u, a, query);
      case undefined:
      case "home": return renderHome(u);
      default: return notFound();
    }
  }
  let booted = false;
  window.addEventListener("hashchange", () => {
    if (!booted) return;
    if (guardOn()) {
      const to = location.hash;
      if (to === shownHash) return;
      let pushed = true;
      try { history.pushState(null, "", shownHash); } catch (e) { pushed = false; }
      askLeave(to, pushed);
      return;
    }
    route();
  });
  if (Store.cloud) {
    // Đang nhập liệu thì không vẽ lại màn hình khi dữ liệu trên máy chủ thay đổi.
    const calm = () => !/^\/(play|quiz|chu-de|account|vao)|^\/admin\/(user|event|bank|data|settings)/.test((location.hash || "#/").slice(1)) && !$("#fixBox"); // #fixBox: đang sửa ngày thi tại chỗ (UX2); /vao: đang nhập PIN (UX4); /chu-de: đề "Ôn chủ đề" (UX14)
    Store.onError = toast;
    Store.onChange = () => { if (booted && calm()) route(); };
    view.innerHTML = sealLoad("Đang tải dữ liệu…");
    Store.init().then(() => { booted = true; route(); }, (e) => {
      view.innerHTML = `<div class="stack"><div class="fb bad">${esc((e && e.message) || "Không kết nối được máy chủ.")}</div><div class="row"><button class="btn main" id="retry">Tải lại trang</button></div></div>`;
      $("#retry").onclick = () => location.reload();
    });
    let lastRefresh = Date.now();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible" || !booted || Date.now() - lastRefresh < 60000) return;
      lastRefresh = Date.now();
      Store.refresh().then((ok) => { if (ok && calm()) route(); }, () => {});
    });
  } else {
    booted = true;
    Store.load();
    route();
  }
  /* Service worker (sw.js): đệm sẵn các file để mở lại được app khi mất mạng. Chỉ chạy trên https hoặc localhost;
     mở bằng file:// thì bỏ qua. Đăng kí sau khi trang tải xong để không tranh mạng với lần mở đầu. */
  try {
    if (location.protocol !== "file:" && "serviceWorker" in navigator) {
      window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
    }
  } catch (e) { /* trình duyệt chặn service worker: app vẫn chạy khi có mạng */ }
})();
