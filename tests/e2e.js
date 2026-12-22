/* Kiểm thử toàn luồng bằng Playwright. Chạy: python3 -m http.server 8000 & node tests/e2e.js
   (cần cài playwright: npm i -D playwright). Ảnh chụp lưu ở tests/screenshots/. */
/* Cho Playwright thấy request của service worker (sw.js): chế độ offline và danh sách request ra ngoài áp dụng cả cho nó.
   Bước offline kiểm tra lại là cờ này còn tác dụng. */
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = "1";
const { chromium } = require("playwright");
const fs = require("fs");
const OUT = __dirname + "/screenshots/"; fs.mkdirSync(OUT, { recursive: true });
const ROOT = __dirname + "/../";
const BASE = process.env.BASE_URL || "http://localhost:8000";
/* Khối đang bật (active: true trong data/grades.js; lớp 9 bật ở Phiên RS9, lớp 12 ở Phiên RS12, lớp 5 ở Phiên RS5, lớp 7 ở Phiên RS7, lớp 8 ở Phiên RS8, lớp 10 ở Phiên RS10, lớp 11 ở Phiên RS11). Bật thêm khối thì thêm vào đây cùng lúc: bước "grades from
   data/grades.js" so danh sách này với data/grades.js; các bước về ô chọn khối, tab khối, lịch thi "Mọi khối" tính chữ mong đợi từ đây. */
const ON = [4, 5, 6, 7, 8, 9, 10, 11, 12];
const ALL_TAB = ON.length === 2 ? "Cả hai khối" : "Mọi khối"; // tab đầu của lịch thi (renderCalendar)
/* Đây là kiểm thử bản lưu trên máy. js/config.js thật có thể đã điền Supabase (trang đang chạy bản đám mây), nên trả về
   bản để trống hai giá trị đó cho mọi request tới js/config.js. Bản đám mây kiểm thử riêng ở tests/supabase/. */
const LOCAL_CONFIG = fs.readFileSync(ROOT + "js/config.js", "utf8").replace(/(supabaseUrl|supabaseAnonKey):\s*"[^"]*"/g, '$1: ""');
const localConfig = (c) => c.route("**/js/config.js", (r) => r.fulfill({ contentType: "text/javascript", body: LOCAL_CONFIG }));
/* Cả lần chạy dùng một ngày "hôm nay" cố định, không theo ngày chạy (L28). Mọi context của app tạo bằng newContext(): đồng hồ giả lập
   của Playwright bắt đầu ở TODAY lúc script chạy rồi đi như thường; context tạo sau ở TODAY cộng thời gian đã chạy, để dữ liệu bước trước
   ghi (state) không nằm ở "tương lai" của bước sau. Chữ mong đợi theo kì thi gần nhất (k3.hero, lịch thi của học sinh…) ghi theo ngày này.
   Bước cần ngày khác thì tự cài đồng hồ (page.clock.install, setSystemTime), đè lên TODAY; TODAY sớm hơn giờ của các bước đó (sớm nhất là
   21/10/2026 8:00 của UX1). Giờ so ở node thì lấy giờ trong trang (nowIn). Tua giờ khi trang đang chạy cũng dùng setSystemTime rồi chờ
   trang tự cập nhật, không dùng clock.fastForward, runFor, pauseAt (giờ có thể lùi lại ngay sau lần tua, xem bước UX5).
   Thử như chạy vào ngày khác: tests/chay-theo-ngay.js. */
const TODAY = "2026-10-21T07:00:00", T0 = Date.now();
(async () => {
  const browser = await chromium.launch();
  // chỗ duy nhất tạo context (L28); trang ghép ảnh (browser.newPage) không mở app nên không cần
  /* Giao diện: app mặc định sáng (ontap_theme_v1, UI3); kiểm thử đặt "Theo máy" cho mọi context để colorScheme "dark" vẫn ra giao diện tối như
     trước. Bước UI3 tạo context với rawTheme: true để thử giao diện mặc định. */
  const newContext = async (opts) => {
    const { rawTheme, ...o } = opts || {};
    const c = await browser.newContext(o); await c.clock.install({ time: new Date(Date.parse(TODAY) + Date.now() - T0) });
    if (!rawTheme) await c.addInitScript(() => { try { if (!localStorage.getItem("ontap_theme_v1")) localStorage.setItem("ontap_theme_v1", "auto"); } catch (e) {} });
    return c;
  };
  const ctx = await newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
  /* Bản lưu trên máy (js/config.js để trống) không gọi ra ngoài máy chủ của app: không Supabase, CDN, Google Fonts.
     Ghi mọi request (kể cả của khung bài ôn và service worker) tới host khác host của BASE. */
  const outReqs = [], HOST = new URL(BASE).host;
  const watchOut = (c) => c.on("request", (r) => { const u = new URL(r.url()); if (/^https?:$/.test(u.protocol) && u.host !== HOST) outReqs.push(r.url()); });
  watchOut(ctx);
  await localConfig(ctx);
  /* Đề có sẵn: lúc mở app chỉ tải danh mục data/banks/index.js; file câu hỏi của một khối, một môn chỉ tải khi mở đề
     của file đó (Store.loadBank). Ghi tên các file trong data/banks/ đã được tải (kể cả do service worker tải). */
  const bankFiles = new Set(), bankList = () => [...bankFiles].sort().join();
  ctx.on("request", (r) => { const m = /\/data\/banks\/([^/?#]+)/.exec(r.url()); if (m) bankFiles.add(m[1]); });
  const shot = (n) => page.screenshot({ path: OUT + n + ".png", fullPage: true });
  const editDb = (fn) => page.evaluate((src) => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")); new Function("d", src)(d); localStorage.setItem("ontap_db_v1", JSON.stringify(d)); }, fn);
  const who = () => page.evaluate(() => (Store.sessionUser() || {}).name || "");
  // độ dài PIN đã lưu và số lần sai PIN của từng người, theo tên
  const pinLog = () => page.evaluate(() => { const o = JSON.parse(localStorage.getItem("ontap_pinlock_v1") || "{}"), d = JSON.parse(localStorage.getItem("ontap_db_v1")); return Object.fromEntries(d.users.map((u) => [u.name, { len: u.pinLen, fails: (o[u.id] || {}).fails || 0 }])); });
  const step = (s) => console.log("STEP", s);
  /* Màn "Xem lại bài làm" (#qzRecap, Phiên 9n): đi hết đề mà còn câu bỏ qua, hoặc làm như thi, thì tới màn này trước màn kết quả.
     Các bước đi hết đề gọi endRecap(pg) để nộp (hỏi lại khi còn câu trống thì xác nhận). */
  const endRecap = async (pg) => { if (await pg.$("#qzRecap")) { await pg.click("#qzEnd"); if (await pg.$("#qzYes")) await pg.click("#qzYes"); } };
  // bài ôn dạng trang (Phiên 9o): màn "Xem lại bài làm" #recap trong khung, #endBtn là nút nộp của màn đó (hỏi lại bằng #yesEnd khi còn câu trống)
  const endRecapMod = async (fr) => { if (await fr.$("#recap")) { await fr.click("#endBtn"); if (await fr.$("#yesEnd")) await fr.click("#yesEnd"); } };
  /* Câu điền chữ cái (dạng l) của bài ôn IOE (L46): mỗi lần vẽ câu, wireQ của trang đặt con trỏ vào ô đầu sau 50 ms, một lần (câu ôn luyện mở
     lại thì không). fill đặt con trỏ vào ô rồi mới gõ chữ; lần đặt con trỏ đó mà chạy chen vào giữa ở ô sau thì chữ vào ô đầu (đã có chữ,
     maxlength 1) và mất, câu bị coi là chưa trả lời. fillLetters gõ các ô của câu đang hiện trong khung fr, ô data-m=j nhận vals[j]: đợi con trỏ
     ở ô đầu (tối đa khoảng 1 giây), gõ từng ô bằng fill, đọc lại mọi ô; sai thì gõ lại một lần; vẫn sai thì ghi vào problems (danh sách lỗi của
     bước, đầu dòng là pre, kèm bài, mã câu) và trả false. Dùng ở bước L27, 9o, 9s, N-IOE. */
  const fillLetters = async (fr, vals, problems, pre) => {
    const atFirst = () => fr.evaluate(() => { const a = document.querySelector('input.letter[data-m="0"]'); return !!a && document.activeElement === a; });
    for (let k = 0; k < 40 && !(await atFirst()); k++) await fr.waitForTimeout(25);
    const read = () => fr.$$eval("input.letter", (ins) => ins.map((i) => i.value));
    let got = [];
    for (let k = 0; k < 2; k++) {
      for (let j = 0; j < vals.length; j++) await fr.fill(`input.letter[data-m="${j}"]`, vals[j]);
      if ((got = await read()).join("|") === vals.join("|")) return true;
    }
    const at = await fr.evaluate(() => `${location.pathname.split("/").slice(-2, -1)[0]} · câu ${S.qs[S.i].id} (${S.i + 1}/${S.qs.length})`).catch(() => "?");
    problems.push(`${pre} · ${at}: ô chữ cái ghi "${got.join("|")}", cần "${vals.join("|")}" (đã gõ lại một lần)`);
    return false;
  };
  const nowIn = (pg) => pg.evaluate(() => Date.now()); // giờ trong trang (đồng hồ giả lập): node so giờ với giờ này, không với Date.now() của node (L28)
  /* Chủ đề đầu tiên của một đề trộn (theo ma trận, chỉ chủ đề có trong danh mục ONTAP_SEED_TOPICS) { t, n, href }: chủ đề gợi ý của Hôm nay khi
     con chưa ôn chủ đề nào của môn đó và chủ đề đó có từ 10 câu (Phiên UX23b, UX29); n: số câu của lượt Ôn chủ đề (tối đa 10); href: địa chỉ đề Ôn chủ đề (không có ?cach).
     Các bước tính chữ mong đợi từ dữ liệu, để thêm đề, đổi ma trận không phải sửa bước. */
  const firstTopic = (pg, pool) => pg.evaluate((id) => { const b = window.ONTAP_SEED_BANKS.find((x) => x.id === id), cat = new Map((window.ONTAP_SEED_TOPICS[b.file] || []).map((x) => [x[0], x[1]]));
    const t = Object.keys(b.pool.matrix).find((x) => cat.has(x)), code = b.file.replace(/^\d+-/, "").replace(/\.js$/, "");
    return t ? { t, n: Math.min(10, cat.get(t)), href: `#/chu-de/${b.grade}/${code}/${encodeURIComponent(t)}` } : null; }, pool);
  /* Chủ đề gợi ý khi con chưa ôn chủ đề nào của các đề trộn pools (mã, theo thứ tự xoay vòng các môn): mỗi vòng một chủ đề của mỗi môn,
     chủ đề đầu tiên có từ 10 câu (Phiên UX29, X85) { subject, t, n, href }; không có thì null. */
  const firstBig = (pg, pools) => pg.evaluate((pools) => { const l = pools.map((id) => { const b = window.ONTAP_SEED_BANKS.find((x) => x.id === id), cat = new Map((window.ONTAP_SEED_TOPICS[b.file] || []).map((x) => [x[0], x[1]]));
      return { b, code: b.file.replace(/^\d+-/, "").replace(/\.js$/, ""), ts: Object.keys(b.pool.matrix).filter((t) => (cat.get(t) || 0) >= Quiz.TOPIC_MIN).map((t) => [t, cat.get(t)]) }; });
    for (let k = 0; l.some((x) => x.ts[k]); k++) { const x = l.find((x) => x.ts[k] && x.ts[k][1] >= 10); if (x) { const t = x.ts[k][0]; return { subject: x.b.subject, t, n: 10, href: `#/chu-de/${x.b.grade}/${x.code}/${encodeURIComponent(t)}` }; } }
    return null; }, pools);
  /* Nút xem mật khẩu, mã PIN (U1). revealTry: ô (đã có chữ) có nút ngay sau nó; bấm thì hiện chữ (type="text",
     aria-pressed="true", aria-label "Ẩn …"), bấm lại thì ẩn; giá trị, focus, vị trí con trỏ, inputmode, autocomplete giữ nguyên.
     Ngoại lệ (UX4, X2): ô có data-reveal="<id>" (bàn phím PIN, #pinIn) dùng nút chữ đặt sẵn ở chỗ khác, không có aria-label: chữ đang
     hiện là "Hiện số", đang hiện số thì "Giấu số" (hai <span>, CSS ẩn một); ô đó phải ẩn khỏi mắt (rộng ≤ 1px) ở cả hai trạng thái.
     Chỗ sai ghi vào rv. eye(sel): bấm nút của ô; types(...sel): type của các ô. */
  const rv = [];
  const eyeOf = (pg, sel) => pg.$eval(sel, (i) => (i.dataset.reveal ? "#" + i.dataset.reveal : null)).then((x) => x || sel + " + .reveal-btn");
  const eye = async (pg, sel) => pg.click(await eyeOf(pg, sel));
  const types = (pg, ...sels) => Promise.all(sels.map((x) => pg.$eval(x, (i) => i.type))).then((t) => t.join());
  async function revealTry(pg, sel, what) {
    const st = () => pg.$eval(sel, (i) => { const pre = !!i.dataset.reveal, b = pre ? document.getElementById(i.dataset.reveal) : i.nextElementSibling;
      const shown = (el) => el.offsetParent !== null;
      return { pre, type: i.type, btn: !!b && b.matches("button.reveal-btn[type=button]") && !!b.querySelector("svg"), pressed: b && b.getAttribute("aria-pressed"), label: b && (pre ? [...b.querySelectorAll("span")].filter(shown).map((x) => x.textContent).join() : b.getAttribute("aria-label")),
        hidden: !pre || i.getBoundingClientRect().width <= 1, value: i.value, focus: document.activeElement === i, caret: i.selectionStart, mode: i.getAttribute("inputmode"), ac: i.getAttribute("autocomplete") }; });
    await pg.focus(sel); await pg.$eval(sel, (i) => i.setSelectionRange(1, 1));
    const a = await st(); await eye(pg, sel);
    const b = await st(); await eye(pg, sel);
    const c = await st();
    const good = (x, type, pressed, verb) => x.btn && x.type === type && x.pressed === pressed && x.label === (x.pre ? (verb === "Hiện" ? "Hiện số" : "Giấu số") : verb + " " + what) && x.hidden && x.value === a.value && x.focus && x.caret === 1 && x.mode === a.mode && x.ac === a.ac;
    if (!a.value || !good(a, "password", "false", "Hiện") || !good(b, "text", "true", "Ẩn") || !good(c, "password", "false", "Hiện")) rv.push(sel + ": " + JSON.stringify([a, b, c]));
  }
  const rvIs = (ok, msg) => { if (!ok) rv.push(msg); };

  await page.goto(BASE + "/");
  step("setup"); await shot("01-setup");
  const tipInBrowser = !!(await page.$("#restoreTip")); // mở trong trình duyệt: không có thẻ hướng dẫn của app ở Màn hình chính (L17)
  await page.fill("#sSchool", "Nhà Bin");
  await page.fill("#sName", "Bố Minh");
  await page.fill("#sPin", "1234"); await page.fill("#sPin2", "1239");
  for (const x of ["#sPin", "#sPin2"]) await revealTry(page, x, "mã PIN");
  await eye(page, "#sPin"); await eye(page, "#sPin2"); await page.click("button[type=submit]"); // gửi sai (chưa khớp): ẩn lại
  rvIs(/chưa khớp/.test(await page.textContent("#sErr")) && (await types(page, "#sPin", "#sPin2")) === "password,password", "thiết lập: gửi sai vẫn hiện");
  await eye(page, "#sPin2"); await page.fill("#sPin2", ""); // xóa hết ô: ẩn lại
  rvIs((await types(page, "#sPin2")) === "password", "thiết lập: xóa hết ô vẫn hiện");
  await page.fill("#sPin2", "1234"); await eye(page, "#sPin");
  await page.evaluate(() => document.addEventListener("submit", () => (window.__sent = [...document.querySelectorAll(".reveal>input")].map((i) => i.type).join()), { once: true }));
  await page.click("button[type=submit]"); // gửi đúng: ẩn lại trước khi chuyển màn hình
  await page.waitForSelector("text=Quản trị");
  rvIs((await page.evaluate(() => window.__sent)) === "password,password", "thiết lập: gửi đúng vẫn hiện");
  step("add parent");
  await page.goto(BASE + "/#/admin/user/new?role=parent");
  await page.fill("#uName", "Mẹ Bin"); await page.fill("#uPin", "22");
  await revealTry(page, "#uPin", "mã PIN");
  await eye(page, "#uPin"); await page.click("button[type=submit]"); await page.waitForSelector("#uErr .fb"); // PIN 2 số: báo sai, ẩn lại
  rvIs(/4 đến 6 chữ số/.test(await page.textContent("#uErr")) && (await types(page, "#uPin")) === "password", "form tài khoản: gửi sai vẫn hiện");
  await page.fill("#uPin", "2222");
  await page.click("button[type=submit]"); await page.waitForTimeout(300);
  step("add student 4");
  await page.goto(BASE + "/#/admin/user/new?role=student");
  await page.fill("#uName", "Bin"); await page.fill("#uPin", "1111");
  await page.selectOption("#uGrade", "4"); await page.fill("#uClass", "4A");
  await page.check("input[name=par]");
  await page.click("button[type=submit]"); await page.waitForTimeout(300);
  step("add student 6");
  await page.goto(BASE + "/#/admin/user/new?role=student");
  await page.fill("#uName", "Na"); await page.fill("#uPin", "3333");
  await page.selectOption("#uGrade", "6");
  await page.click("button[type=submit]"); await page.waitForTimeout(300);
  await shot("02-admin-users");
  step("grades from data/grades.js");
  // Khối lớp lấy từ data/grades.js: chỉ các khối active (ON: lớp 4–12) hiện ở form học sinh, kì thi, ngân hàng đề, lịch thi.
  // Kho từ chối khối chưa bật (lớp 3; trước Phiên RS5 thử với lớp 5, trước Phiên RS7 với lớp 7, trước Phiên RS8 với lớp 8, trước Phiên RS10 với lớp 10, trước Phiên RS11 với lớp 11).
  const opts = (sel) => page.$$eval(sel, (o) => o.map((x) => x.value + (x.tagName === "OPTION" ? ":" + x.textContent : x.checked ? "*" : "")).join());
  const gradeUI = {};
  await page.goto(BASE + "/#/admin/user/new?role=student"); await page.waitForTimeout(150); gradeUI.student = await opts("#uGrade option");
  await page.goto(BASE + "/#/admin/event/new"); await page.waitForTimeout(150); gradeUI.event = await opts("input[name=eg]");
  await page.goto(BASE + "/#/admin/bank/new"); await page.waitForTimeout(150); gradeUI.bank = await opts("#bGrade option");
  await page.goto(BASE + "/#/calendar"); await page.waitForTimeout(150); gradeUI.cal = await page.$$eval(".tabs button", (b) => b.map((x) => x.textContent).join());
  gradeUI.store = await page.evaluate(async () => {
    let msg = "";
    try { await Store.createUser({ role: "student", name: "Lớp ba", pin: "1234", grade: 3 }); } catch (e) { msg = e.message; }
    return { msg, can: Store.can("addChild") && Store.can("bank:toan4-ck1-de1"), n: Store.users("student").length, all: window.ONTAP_GRADES.length,
      on: window.ONTAP_GRADES.filter((g) => g.active).map((g) => g.grade).join() };
  });
  console.log("grades:", gradeUI);
  const gOpts = ON.map((g) => `${g}:Lớp ${g}`).join();
  const gradesOK = gradeUI.store.on === ON.join() && gradeUI.student === gOpts && gradeUI.event === ON.map((g, i) => g + (i ? "" : "*")).join() && gradeUI.bank === gOpts
    && gradeUI.cal === [ALL_TAB].concat(ON.map((g) => "Lớp " + g)).join()
    && gradeUI.store.msg === `Chọn khối lớp ${ON.slice(0, -1).join(", ")} hoặc ${ON[ON.length - 1]}.` && gradeUI.store.can && gradeUI.store.n === 2 && gradeUI.store.all === 12;
  await page.goto(BASE + "/#/admin/events"); await page.waitForTimeout(200); await shot("03-admin-events");

  step("account page: show PIN (U1)");
  await page.goto(BASE + "/#/account"); await page.waitForSelector("#aForm");
  await page.fill("#aOld", "0000"); await page.fill("#aNew", "4321");
  for (const x of ["#aOld", "#aNew"]) await revealTry(page, x, "mã PIN");
  await eye(page, "#aOld"); await eye(page, "#aNew"); await page.click("#aForm [type=submit]"); await page.waitForSelector("#aErr .fb"); // PIN hiện tại sai: ẩn lại
  rvIs(/hiện tại chưa đúng/.test(await page.textContent("#aErr")) && (await types(page, "#aOld", "#aNew")) === "password,password", "tài khoản: gửi sai vẫn hiện");
  await eye(page, "#aNew"); await page.goto(BASE + "/#/home"); await page.goto(BASE + "/#/account"); await page.waitForSelector("#aForm"); // chuyển màn hình: ẩn
  rvIs((await types(page, "#aNew")) === "password" && !(await page.inputValue("#aNew")), "tài khoản: chuyển màn hình vẫn hiện");
  step("logout + login student");
  await page.click("#logout"); await page.waitForTimeout(200);
  await shot("04-login");
  await page.click(".tile:has-text('Bin')"); await page.waitForSelector("#pinBox:not([hidden])"); // UX4: bước nhập riêng (#/vao/<mã>)
  await shot("04b-nhap-pin");
  // bàn phím PIN: nút chữ "Hiện số" (UX4), hàng chấm hiện chữ số; gửi PIN (sai) hoặc xóa hết thì ẩn lại
  const dotsTxt = () => page.$eval("#pinDots", (d) => (d.classList.contains("shown") ? "shown:" : "") + d.textContent);
  await page.click('.pad button[data-k="1"]'); await revealTry(page, "#pinIn", "mã PIN");
  await page.click('.pad button[data-k="2"]'); await eye(page, "#pinIn"); // ô không focus (vừa bấm bàn phím số): nút xem không đặt focus vào ô
  const pinShown = await dotsTxt() + (await page.evaluate(() => (document.activeElement.id === "pinIn" ? " focus" : "")));
  await page.click('.pad button[data-k="del"]'); await page.click('.pad button[data-k="del"]');
  const pinCleared = (await types(page, "#pinIn")) + " " + (await dotsTxt());
  await eye(page, "#pinIn");
  for (const k of "1234") await page.click(`.pad button[data-k="${k}"]`); // sai PIN của Bin
  await page.waitForSelector("#pinErr .fb");
  const pinWrong = (await types(page, "#pinIn")) + " " + (await dotsTxt());
  console.log("pin reveal:", pinShown, "|", pinCleared, "|", pinWrong);
  rvIs(pinShown === "shown:12" && pinCleared === "password " && pinWrong === "password ", "bàn phím PIN: " + [pinShown, pinCleared, pinWrong].join(" | "));
  for (const k of "1111") await page.click(`.pad button[data-k="${k}"]`);
  await page.waitForTimeout(400);
  const autoIn = await who(); // PIN 4 số: gõ đủ 4 số là vào, không cần bấm "Vào" (L10)
  await shot("05-student-home");
  console.log("hero:", (await page.textContent(".hero")).replace(/\s+/g, " ").slice(0, 200));

  step("open module ioe-4");
  await page.goto(BASE + "/#/play/ioe-4"); await page.waitForTimeout(1500);
  const frame = page.frames().find(f => /modules\/ioe-4/.test(f.url()));
  console.log("NS:", await frame.evaluate(() => window.ONTAP_NS));
  console.log("frame title:", await frame.evaluate(() => document.title));
  await frame.evaluate(() => ontapReport({ label: "School Level · Test 1", mode: "exam", subject: "ta", r: 24, t: 30, s: 900 }));
  await page.waitForTimeout(300);
  await shot("06-play");
  step("leave guard: module in frame (L1, L16)");
  const nRes = () => page.evaluate(() => JSON.parse(localStorage.getItem("ontap_db_v1")).results.length);
  const modBack = async () => { await page.click(".player [data-go]"); await page.waitForTimeout(200); return { hash: await page.evaluate(() => location.hash), box: !!(await page.$("#leaveBox")) }; };
  await frame.click("h1.page-h"); // chạm vào trang đầu của bài, không phải nút bắt đầu
  const modIdle = await modBack(); // chưa làm lượt nào: đi luôn, không hỏi
  await page.goto(BASE + "/#/play/ioe-4"); await page.waitForTimeout(1200);
  const fr4 = page.frames().find((f) => /modules\/ioe-4/.test(f.url()));
  await fr4.click(".unit >> nth=0"); await fr4.waitForSelector("#endBtn"); // bắt đầu ôn Unit 1: bài ôn hiện #endBtn
  await page.click(".player [data-go]"); await page.waitForTimeout(150);
  const modAsk = await page.$("#leaveBox") ? await page.textContent("#leaveBox") : "";
  await page.click("#leaveNo"); await page.waitForTimeout(100);
  const modStay = await page.evaluate(() => location.hash);
  await fr4.click("#endBtn"); // bài ôn đang hỏi "End practice?" (#yesEnd): vẫn là đang làm dở
  const modConfirm = await modBack();
  if (modConfirm.box) { await page.click("#leaveNo"); await page.waitForTimeout(100); }
  await fr4.evaluate(() => ontapReport({ label: "School Level · Test 2", mode: "exam", subject: "ta", r: 20, t: 30, s: 800 }));
  await fr4.click("#yesEnd"); await page.waitForTimeout(200); // xong lượt: bài ôn bỏ #endBtn
  const modLeft = await modBack(); // xong lượt: đi luôn, không hỏi
  console.log("module guard:", modIdle, modAsk.replace(/\s+/g, " "), modStay, modConfirm, modLeft);
  // ioe-4 là bài ôn Tiếng Anh nên hộp hỏi bằng tiếng Anh (TA2); bản tiếng Việt "Rời bộ ôn?" thử với bài ôn lớp 4 ở bước sau
  const modGuardOK = modIdle.hash === "#/home" && !modIdle.box && /Leave this practice set\?/.test(modAsk) && modStay === "#/play/ioe-4"
    && modConfirm.box && modConfirm.hash === "#/play/ioe-4" && modLeft.hash === "#/home" && !modLeft.box;
  step("open module l4");
  await page.goto(BASE + "/#/play/l4-giua-ki-1"); await page.waitForTimeout(1200);
  const f2 = page.frames().find(f => /modules\/l4-giua-ki-1/.test(f.url()));
  await f2.evaluate(() => ontapReport({ label: "Toán · Đề 1", mode: "exam", subject: "toan", r: 18, t: 20, s: 1500 }));
  await page.waitForTimeout(200);
  // bài ôn tiếng Việt: dòng ghi chú, thông báo lưu điểm, nút quay lại và hộp hỏi khi rời bài đang làm vẫn tiếng Việt (TA2 chỉ đổi bài Tiếng Anh)
  const l4 = { toast: await page.textContent("#toast"), note: await page.textContent(".player .note"), back: await page.textContent(".player .linkbtn"), lang: await page.$eval("#view > .player", (e) => e.getAttribute("lang")) };
  await f2.click(".tb >> nth=0"); await f2.waitForSelector("#endBtn"); // bắt đầu một đề của bài ôn: bài ôn hiện #endBtn
  await page.click(".player [data-go]"); await page.waitForSelector("#leaveBox");
  l4.ask = (await page.textContent("#leaveBox")).replace(/\s+/g, " ").trim();
  await page.click("#leaveYes"); await page.waitForTimeout(300);
  l4.left = await page.evaluate(() => location.hash);
  console.log("module l4 (vi):", l4);
  const modViOK = l4.toast === "Đã lưu kết quả: 18/20 câu đúng" && l4.note === "Điểm được lưu" && l4.back === "← Trang chính" && l4.lang === null
    && l4.ask === "Rời bộ ôn?Bài đang làm dở sẽ không được lưu. Rời bàiỞ lại" && l4.left === "#/home";

  step("quiz bank practice");
  const lazy = { home: bankList() }; // đã qua thiết lập, đăng nhập, trang chủ, bài ôn trong khung
  await page.goto(BASE + "/#/quiz/toan4-ck1-de1"); await page.waitForSelector("#qPractice");
  lazy.quiz = bankList();
  await page.click("#qPractice");
  for (let i = 0; i < 40 && !(await page.$(".score")); i++) {
    if (await page.$("#qzFill")) await page.fill("#qzFill", "400"); else await page.click(".opt >> nth=0");
    await page.click("#qzGo"); // check
    if (i === 3) await shot("07-quiz-feedback");
    await page.click("#qzGo"); // next
  }
  await page.waitForTimeout(200);
  // UX6: bản lưu trên máy không có hộp gửi: màn kết quả không ghi "Đã lưu và gửi cho bố mẹ" (chỗ trống #qzSaved ẩn), thông báo vẫn
  // "Đã lưu kết quả"; trang chính của con không có dòng "N bài chưa gửi"
  const ux6Local = { saved: await page.$eval("#qzSaved", (e) => e.hidden && !e.textContent).catch(() => false), toast: await page.textContent("#toast").catch(() => "") };
  await shot("08-quiz-result");
  await page.goto(BASE + "/#/home"); await page.waitForSelector("#today");
  ux6Local.bar = !(await page.$("#unsent, .unsent, #sendNow"));
  console.log("UX6 local:", ux6Local);
  const ux6LocalOK = ux6Local.saved && ux6Local.toast === "Đã lưu kết quả" && ux6Local.bar;

  step("open bank from practice tab");
  // UX1: mọi bài ôn ở tab Bài ôn; đề ở bên "Làm đề như thi" (Phiên UX23a): học sinh chạm đề có số phút là vào thẳng lượt làm như thi
  await page.goto(BASE + "/#/practice"); await page.waitForSelector("#allPractice"); await page.click('#pMode [data-cach="thi"]');
  await page.evaluate(() => (document.querySelector("a[href='#/quiz/toan4-ck1-de1?cach=thi']").closest("details").open = true)); // đề nằm trong nhóm kì thi đang thu gọn
  const nBefore = await nRes();
  step("exam left before any answer is not saved (L15)");
  await page.click("a[href='#/quiz/toan4-ck1-de1?cach=thi']"); await page.waitForSelector("#qzTimer");
  await page.evaluate(() => history.back()); await page.waitForSelector("#leaveBox");
  const ex0 = { ask: (await page.textContent("#leaveBox")).replace(/\s+/g, " ") };
  await page.click("#leaveYes"); await page.waitForTimeout(300);
  ex0.back = { hash: await page.evaluate(() => location.hash), n: await nRes() };
  await page.goto(BASE + "/#/quiz/toan4-ck1-de1"); await page.waitForTimeout(200);
  await page.click("#qExam"); await page.click("#qzSkip"); // bỏ qua không tính là đã trả lời
  await page.click("#qzSubmit"); ex0.exit = (await page.textContent("#qzFb")).replace(/\s+/g, " ");
  await page.click("#qzYes"); await page.waitForTimeout(300);
  ex0.exitLeft = { hash: await page.evaluate(() => location.hash), n: await nRes() };
  ex0.timeUp = await page.evaluate(() => new Promise((ok) => { // hết giờ mà chưa trả lời câu nào: không lưu
    const el = document.createElement("div"); let saved = 0;
    Quiz.run(el, { title: "Thử", minutes: 0.01, questions: [{ type: "tf", q: "1 + 1 = 2", a: true }] }, { mode: "exam", onFinish: () => saved++ });
    setTimeout(() => ok({ saved, text: el.textContent.replace(/\s+/g, " ").trim() }), 1500);
  }));
  console.log("L15:", ex0);
  await page.evaluate(() => localStorage.removeItem("ontap_cach_v1")); // các bước sau mở tab Bài ôn ở bên mặc định (Ôn theo chủ đề)
  const noAnswerOK = /Thoát đề\?/.test(ex0.ask) && /chưa làm câu nào/.test(ex0.ask) && ex0.back.hash === "#/practice" && ex0.back.n === nBefore // nút Back về tab Bài ôn (đề được mở từ đó)
    && /Thoát đề\?/.test(ex0.exit) && ex0.exitLeft.hash === "#/home" && ex0.exitLeft.n === nBefore
    && ex0.timeUp.saved === 0 && /chưa làm câu nào nên không lưu điểm/.test(ex0.timeUp.text);
  step("leave guard: bank exam, one answer (L1)");
  await page.goto(BASE + "/#/quiz/toan4-ck1-de1"); await page.waitForTimeout(200);
  await page.click("#qExam");
  if (await page.$("#qzFill")) await page.fill("#qzFill", "400"); else await page.click(".opt >> nth=0");
  await page.click("#qzGo");
  const exQ = await page.textContent(".qcard");
  await page.evaluate(() => history.back()); await page.waitForSelector("#leaveBox");
  const exAsk = await page.textContent("#leaveBox");
  await shot("08b-leave-ask");
  await page.click("#leaveNo"); await page.waitForTimeout(150);
  const exStay = { hash: await page.evaluate(() => location.hash), same: (await page.textContent(".qcard")) === exQ, n: await nRes(), box: !!(await page.$("#leaveBox")) };
  let unloadAsk = "";
  page.once("dialog", (d) => { unloadAsk = d.type(); d.dismiss(); }); // tải lại trang: trình duyệt hỏi, chọn ở lại
  await page.evaluate(() => setTimeout(() => location.reload())); await page.waitForTimeout(400);
  const exReload = { ask: unloadAsk, same: (await page.textContent(".qcard")) === exQ };
  await page.click(".top a.brand"); await page.waitForTimeout(150); // link trên thanh đầu cũng phải hỏi (học sinh không còn nút Lịch thi ở đó, UX1)
  const exTop = { box: !!(await page.$("#leaveBox")), hash: await page.evaluate(() => location.hash) };
  await page.click("#leaveNo"); await page.waitForTimeout(100);
  await page.evaluate(() => history.back()); await page.waitForSelector("#leaveBox");
  await page.click("#leaveYes"); await page.waitForTimeout(400);
  const exLeft = { hash: await page.evaluate(() => location.hash), n: await nRes(), last: await page.evaluate(() => { const r = JSON.parse(localStorage.getItem("ontap_db_v1")).results; return r[r.length - 1]; }) };
  console.log("exam guard:", exAsk.replace(/\s+/g, " "), exStay, exReload, exTop, exLeft.hash, exLeft.n - nBefore, exLeft.last.mode, exLeft.last.r + "/" + exLeft.last.t);
  const examGuardOK = /Nộp bài và rời trang/.test(exAsk) && exStay.hash === "#/quiz/toan4-ck1-de1" && exStay.same && exStay.n === nBefore && !exStay.box && exReload.ask === "beforeunload" && exReload.same
    && exTop.box && exTop.hash === "#/quiz/toan4-ck1-de1" && exLeft.hash === "#/home" && exLeft.n === nBefore + 1 && exLeft.last.mode === "exam" && exLeft.last.refId === "toan4-ck1-de1";
  await page.goto(BASE + "/#/home"); await page.waitForTimeout(300); await shot("09-student-home-after");
  const remindStudent = !!(await page.$("#backupRemind")); // học sinh không thấy thẻ nhắc sao lưu
  await page.goto(BASE + "/#/calendar"); await page.waitForTimeout(300);
  await page.click("[data-ev='ck1-l4']"); await page.waitForTimeout(300); await shot("10-calendar");

  step("parent");
  await page.goto(BASE + "/#/account"); await page.click("#logout"); await page.waitForTimeout(200);
  await page.click(".tile:has-text('Mẹ Bin')");
  await page.fill("#pinIn", "2222"); await page.waitForTimeout(400);
  const remindParent = await page.$eval("#view", (v) => { const c = v.querySelector("#backupRemind"); return !!c && /Chưa sao lưu lần nào/.test(c.textContent) && !!c.querySelector("#backupNow"); }); // L14
  await shot("11-parent-home");
  await page.click("[data-child]"); await page.waitForSelector(".report"); await shot("12-child"); // UX2: bấm thẻ của con là mở báo cáo tuần

  step("weekly report");
  const rep = await page.evaluate(() => ({
    links: [...document.querySelectorAll("#rpCal, #rpPractice")].map((a) => a.getAttribute("href")).join(), oldLinks: !!document.querySelector("#rpLinks"),
    head: [...document.querySelectorAll("#rpHead h1, #rpHead .rp-who .muted")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).join(" | "), headAll: document.querySelector("#rpHead").innerText,
    week: document.querySelector("#rpWeekTxt").textContent.replace(/\s+/g, " ").trim(), // thanh chọn tuần (UX12, X43)
    side: (() => { const a = document.querySelector("#rpHead .av").getBoundingClientRect(), h = document.querySelector("#rpHead h1").getBoundingClientRect(); return h.left >= a.right && h.top < a.bottom; })(), // tên đứng cạnh hình
    label: getComputedStyle(document.querySelector("#rpHead .onlyprint")).display,
    printMain: document.querySelector("#rpPrint").classList.contains("main"), topCal: !!document.querySelector(".who a"),
    count: document.querySelector("#rpCount").textContent,
    subjects: [...document.querySelectorAll("#rpSubjects .rp-sub b:first-child")].map((b) => b.textContent),
    topics: document.querySelectorAll("#rpTopics .item").length,
    tips: document.querySelectorAll("#rpTips li").length,
    days: document.querySelectorAll(".rp-day.on").length,
    title: document.title, wide: document.documentElement.scrollWidth
  }));
  console.log("report:", rep);
  await shot("12b-report");
  await page.emulateMedia({ media: "print", colorScheme: "dark" });
  const printHidden = await page.evaluate(() => [".top", ".noprint", ".foot", "#rpCal", "#rpPractice"].every((s) => getComputedStyle(document.querySelector(s)).display === "none")
    && getComputedStyle(document.body).backgroundColor === "rgb(255, 255, 255)" && getComputedStyle(document.querySelector("#rpHead .onlyprint")).display !== "none"); // in: có nhãn OnUp · Báo cáo tuần, không có hai link
  await page.pdf({ path: OUT + "12c-bao-cao-tuan.pdf", format: "A4", printBackground: false });
  await page.emulateMedia({ media: "screen", colorScheme: "light" });
  await page.goto(BASE + "/#/report/" + (await page.evaluate(() => Store.users("student").find((u) => u.name === "Na").id)));
  await page.waitForTimeout(200);
  const otherKid = await page.evaluate(() => location.hash); // Na không phải con của Mẹ Bin: về trang chính
  const reportOK = rep.count === "5" && rep.subjects.join() === "Toán,Tiếng Anh" && rep.topics > 0 && rep.tips >= 2 && rep.days === 1
    && /Bin/.test(rep.title) && rep.wide <= 390 && printHidden && otherKid === "#/home" && /^#\/calendar\?g=4,#\/child\/[^,]+\/practice$/.test(rep.links)
    && !rep.oldLinks && rep.head === "Bin | Lớp 4 · 4A" && /^Báo cáo \d+\/\d+ – \d+\/\d+\/\d{4} 7 ngày gần nhất$/.test(rep.week) && !/OnUp/.test(rep.headAll) && rep.side && rep.label === "none" && !rep.printMain && !rep.topCal;
  console.log("report print:", printHidden, "other kid:", otherKid);

  step("pin lock per user survives reload (L2); waiting disables the keypad (UX4 X3)");
  await page.goto(BASE + "/#/account"); await page.click("#logout"); await page.waitForTimeout(200);
  await page.click(".tile:has-text('Na')"); await page.waitForSelector("#pinBox:not([hidden])");
  for (let i = 0; i < 5; i++) { await page.fill("#pinIn", "0000"); await page.press("#pinIn", "Enter"); await page.waitForTimeout(120); } // tự kiểm tra khi đủ 4 số, Enter ngay sau đó không tính thêm lần sai
  const lockMsg = await page.textContent("#pinErr"), naFails = (await pinLog()).Na.fails;
  // UX4 X3: lỗi và đếm ngược ngay dưới hàng chấm, trên nút Hiện số và bàn phím; đang đợi thì 12 nút bàn phím và nút Hiện số disabled
  const lockUI = () => page.evaluate(() => { const top = (s) => document.querySelector(s).getBoundingClientRect().top; return { dis: [...document.querySelectorAll(".pad button")].filter((b) => b.disabled).length, show: document.querySelector("#pinShow").disabled,
    order: top("#pinDots") < top("#pinErr") && top("#pinErr") < top("#pinShow") && top("#pinShow") < top(".pad"), hash: /^#\/vao\//.test(location.hash), who: document.querySelector("#pinWho b").textContent }; });
  const lockedUI = await lockUI();
  await page.reload(); await page.waitForSelector("#pinBox:not([hidden])"); await page.waitForTimeout(150); // tải lại: vẫn ở bước nhập của Na (#/vao/<mã>), vẫn phải đợi
  const lockAfter = await page.textContent("#pinErr"), lockedUI2 = await lockUI();
  await page.fill("#pinIn", "3333"); await page.press("#pinIn", "Enter"); await page.waitForTimeout(300); // PIN đúng cũng phải đợi; số gõ vào bị bỏ
  const lockedOut = await page.evaluate(() => !Store.sessionUser() && !!document.querySelector("#pinBox") && !document.querySelector("#pinIn").value && !document.querySelector("#pinDots .on"));
  await shot("12d-pin-locked");
  // hết giờ (rút ngắn còn 1,2 giây) thì tự bật lại bàn phím và báo "Bạn nhập lại được rồi."
  await page.evaluate(() => { const o = JSON.parse(localStorage.getItem("ontap_pinlock_v1")); for (const k in o) if (o[k].until) o[k].until = Date.now() + 1200; localStorage.setItem("ontap_pinlock_v1", JSON.stringify(o)); });
  await page.waitForSelector("#pinErr .fb.ok", { timeout: 5000 });
  const unlockedUI = Object.assign(await lockUI(), { msg: (await page.textContent("#pinErr")).trim() });
  await page.click("#toList"); await page.waitForSelector(".tile"); // "← Chọn hồ sơ khác" về danh sách
  const backHash = await page.evaluate(() => location.hash);

  step("bank import as admin");
  await page.click(".tile:has-text('Bố Minh')"); await page.fill("#pinIn", "9999"); await page.press("#pinIn", "Enter"); await page.waitForTimeout(300);
  const wrongMsg = await page.textContent("#pinErr");
  console.log("wrong pin msg:", wrongMsg);
  await page.fill("#pinIn", "1234"); await page.waitForTimeout(400);
  const otherIn = await who();
  const pinLockOK = /Đợi 30 giây/.test(lockMsg) && naFails === 5 && /Đợi (29|30) giây/.test(lockAfter) && lockedOut && /chưa đúng/.test(wrongMsg) && otherIn === "Bố Minh"
    && [lockedUI, lockedUI2].every((x) => x.dis === 12 && x.show && x.order && x.hash && x.who === "Na") && unlockedUI.dis === 0 && !unlockedUI.show && unlockedUI.order && unlockedUI.msg === "Bạn nhập lại được rồi." && backHash === "#/";
  console.log("pin lock:", { lockMsg, naFails, lockAfter, lockedOut, otherIn, lockedUI, lockedUI2, unlockedUI, backHash });
  await page.goto(BASE + "/#/admin/bank/new"); await page.waitForTimeout(200);
  await page.fill("#bTitle", "Tiếng Việt 4 · thử"); await page.fill("#bSubj", "Tiếng Việt");
  await page.click("#bSample"); const bankCheck = await page.textContent("#bRes"); console.log("check:", bankCheck);
  await page.click("button[type=submit]"); await page.waitForTimeout(300); await shot("13-banks");
  await page.goto(BASE + "/#/admin/overview"); await page.waitForTimeout(300); await shot("14-admin-overview");

  step("backup reminder (L14)");
  const lastBackup = () => page.evaluate(() => JSON.parse(localStorage.getItem("ontap_db_v1")).settings.lastBackupAt);
  const remind = async () => { await page.goto(BASE + "/#/admin/overview"); await page.reload(); await page.waitForTimeout(250); const c = await page.$("#backupRemind"); return c ? (await c.textContent()).replace(/\s+/g, " ").trim() : ""; };
  const daysAgo = (n) => `d.settings.lastBackupAt = new Date(Date.now() - ${n} * 864e5).toISOString();`;
  const bk = { first: await remind() }; // chưa sao lưu lần nào, đã có kết quả
  let dl = page.waitForEvent("download");
  await page.click("#backupNow");
  const dl1 = await dl; bk.file = dl1.suggestedFilename();
  const backupPath = await dl1.path(); // dùng lại ở bước L17: khôi phục trên app ở Màn hình chính
  bk.gone = !(await page.$("#backupRemind")); bk.at = await lastBackup();
  bk.after = await remind();
  await editDb(daysAgo(8)); bk.d8 = await remind();
  await editDb(daysAgo(6)); bk.d6 = await remind();
  await page.goto(BASE + "/#/admin/data"); await page.waitForTimeout(200);
  bk.dataTab = { last: await page.textContent("#dLast"), home: (await page.textContent("#homeScreen")).replace(/\s+/g, " ") };
  dl = page.waitForEvent("download");
  await page.click("#dExport"); await dl;
  bk.dataAt = await lastBackup(); bk.dataLast = await page.textContent("#dLast");
  await editDb(`delete d.settings.lastBackupAt;`); // như dữ liệu trước khi có lastBackupAt
  bk.oldDefault = await page.evaluate(() => { Store.load(); return Store.settings().lastBackupAt; });
  bk.old = await remind();
  await shot("14b-backup-remind");
  console.log("L14:", bk, "parent:", remindParent, "student:", remindStudent);
  const fresh = (iso, now) => !!iso && Math.abs(now - Date.parse(iso)) < 60000, bkNow = await nowIn(page);
  const backupOK = /Chưa sao lưu lần nào/.test(bk.first) && /^on-thi-sao-luu-\d{4}-\d\d-\d\d\.json$/.test(bk.file) && bk.gone && fresh(bk.at, bkNow) && bk.after === ""
    && /Đã 8 ngày chưa sao lưu/.test(bk.d8) && bk.d6 === "" && /Lần sao lưu gần nhất: \d+\/\d+ \d\d:\d\d/.test(bk.dataTab.last) && /Thêm vào MH chính/.test(bk.dataTab.home) && /⋮/.test(bk.dataTab.home)
    && fresh(bk.dataAt, bkNow) && /Hôm nay/.test(bk.dataLast) && bk.oldDefault === null && /Chưa sao lưu lần nào/.test(bk.old) && remindParent && !remindStudent;

  step("iPhone home screen: restore tip, backup via share sheet (L17)");
  // App mở từ Màn hình chính trên iPhone (navigator.standalone), máy chưa có dữ liệu: màn hình thiết lập có thẻ hướng dẫn khôi phục.
  const tipCtx = await newContext({ viewport: { width: 390, height: 844 } });
  await localConfig(tipCtx); watchOut(tipCtx);
  await tipCtx.addInitScript(() => Object.defineProperty(navigator, "standalone", { get: () => true }));
  const tp = await tipCtx.newPage(); tp.on("pageerror", (e) => errs.push("pageerror L17: " + e.message));
  await tp.goto(BASE + "/"); await tp.waitForSelector("#setupForm");
  const hs = { tip: await tp.evaluate(() => { const t = document.querySelector("#restoreTip"), f = document.querySelector("#setupForm");
    return t && { text: t.textContent.replace(/\s+/g, " ").trim(), btn: !!t.querySelector("label.btn.main[for=sImport]"), above: !!(t.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING) }; }) };
  await tp.screenshot({ path: OUT + "14c-setup-home-screen.png", fullPage: true });
  await tp.setInputFiles("#sImport", backupPath); await tp.waitForSelector(".tile"); // chọn file sao lưu đã tải trong Safari
  hs.restored = await tp.$$eval(".tile", (t) => t.map((x) => x.textContent.trim()).join("|"));
  hs.results = await tp.evaluate(() => JSON.parse(localStorage.getItem("ontap_db_v1")).results.length);
  await tipCtx.close();
  // Máy cảm ứng có bảng chia sẻ (giả lập navigator.share): hủy thì không ghi lastBackupAt, chia sẻ xong thì ghi.
  const shareCtx = await newContext({ storageState: await ctx.storageState(), viewport: { width: 390, height: 844 }, hasTouch: true });
  await localConfig(shareCtx); watchOut(shareCtx);
  await shareCtx.addInitScript(() => {
    window.__share = { mode: "abort", calls: [] };
    Object.defineProperty(navigator, "canShare", { configurable: true, value: (d) => !!(d && d.files && d.files.length) });
    const cancel = () => new DOMException("Share canceled", "AbortError"), busy = () => new DOMException("A share is already in progress", "InvalidStateError");
    Object.defineProperty(navigator, "share", { configurable: true, value: (d) => {
      __share.calls.push(d.files[0].name);
      if (__share.open) return Promise.reject(busy()); // như Safari: bảng chia sẻ đang mở
      if (__share.mode === "abort") return Promise.reject(cancel());
      if (__share.mode === "slow-abort") { __share.open = true; return new Promise((_, no) => setTimeout(() => { __share.open = false; no(cancel()); }, 400)); }
      return Promise.resolve();
    } });
  });
  const sp = await shareCtx.newPage(); sp.on("pageerror", (e) => errs.push("pageerror L17: " + e.message));
  let spDownloads = 0; sp.on("download", () => spDownloads++);
  const spAt = () => sp.evaluate(() => JSON.parse(localStorage.getItem("ontap_db_v1")).settings.lastBackupAt);
  await sp.goto(BASE + "/"); await sp.click(".tile:has-text('Bố Minh')"); await sp.fill("#pinIn", "1234"); await sp.waitForTimeout(400);
  const sh = { before: await spAt() };
  await sp.goto(BASE + "/#/admin/overview"); await sp.waitForSelector("#backupNow");
  await sp.click("#backupNow"); await sp.waitForTimeout(300); // bấm hủy trên bảng chia sẻ
  sh.abort = { at: await spAt(), card: !!(await sp.$("#backupRemind")) };
  await sp.goto(BASE + "/#/admin/data"); await sp.waitForTimeout(200);
  await sp.click("#dExport"); await sp.waitForTimeout(300);
  sh.abortData = { at: await spAt(), last: await sp.textContent("#dLast") };
  await sp.evaluate(() => (__share.mode = "slow-abort"));
  await sp.dblclick("#dExport"); await sp.waitForTimeout(700); // bấm hai lần liền, rồi hủy bảng chia sẻ
  sh.double = { at: await spAt(), calls: await sp.evaluate(() => __share.calls.length) };
  await sp.evaluate(() => (__share.mode = "ok"));
  await sp.click("#dExport"); await sp.waitForTimeout(300);
  sh.okData = { at: await spAt(), last: await sp.textContent("#dLast") };
  sh.calls = await sp.evaluate(() => __share.calls);
  sh.home = (await sp.textContent("#homeScreen")).replace(/\s+/g, " ");
  await sp.evaluate(() => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")); delete d.settings.lastBackupAt; localStorage.setItem("ontap_db_v1", JSON.stringify(d)); });
  await sp.goto(BASE + "/#/admin/overview"); await sp.reload(); await sp.waitForSelector("#backupNow");
  await sp.evaluate(() => (__share.mode = "ok"));
  await sp.click("#backupNow"); await sp.waitForTimeout(300); // thẻ nhắc trên trang chủ, chia sẻ xong
  sh.ok = { at: await spAt(), card: !!(await sp.$("#backupRemind")), toast: await sp.textContent("#toast"), calls: await sp.evaluate(() => __share.calls.length) };
  sh.downloads = spDownloads;
  const spNow = await nowIn(sp);
  await shareCtx.close();
  console.log("L17:", hs, sh, "tip in browser:", tipInBrowser);
  const homeScreenOK = !tipInBrowser && hs.tip && /Đã dùng OnUp trong Safari/.test(hs.tip.text) && hs.tip.btn && hs.tip.above && /Bố Minh/.test(hs.restored) && /Bin/.test(hs.restored) && hs.results === 5
    && /không dùng chung dữ liệu/.test(sh.home) && /Khôi phục từ file sao lưu/.test(sh.home) && /Android.*không cần chuyển/.test(sh.home)
    && sh.before == null && sh.abort.at == null && sh.abort.card && sh.abortData.at == null && /chưa sao lưu lần nào/.test(sh.abortData.last)
    && sh.double.at == null && sh.double.calls === 3
    && fresh(sh.okData.at, spNow) && /Hôm nay/.test(sh.okData.last) && sh.calls.length === 4 && sh.calls.every((n) => /^on-thi-sao-luu-\d{4}-\d\d-\d\d\.json$/.test(n))
    && fresh(sh.ok.at, spNow) && !sh.ok.card && /Đã lưu file sao lưu/.test(sh.ok.toast) && sh.ok.calls === 1 && sh.downloads === 0;

  step("not found + wrong grade (L3)");
  const view = async (h) => { await page.goto(BASE + "/" + h); await page.waitForTimeout(200); await page.waitForSelector("#missing, #qPractice, #playerFrame", { timeout: 5000 }).catch(() => {}); return { text: (await page.textContent("#view")).replace(/\s+/g, " ").trim(), missing: !!(await page.$("#missing")), quiz: !!(await page.$("#qPractice")), frame: !!(await page.$("#playerFrame")) }; };
  const nf = await view("#/khongcotrang"); await shot("15-not-found");
  const nfAdmin = await view("#/admin/khongco");
  const adminPeek = [await view("#/quiz/toan4-ck1-de1"), await view("#/quiz/khtn6-ck1-de1"), await view("#/play/ioe-6")]; // quản trị xem thử mọi khối
  const naId = await page.evaluate(() => Store.users("student").find((u) => u.name === "Na").id);
  await page.goto(BASE + "/#/admin/user/" + naId); await page.waitForTimeout(200);
  await page.fill("#uPin", "4444"); await page.click("button[type=submit]"); await page.waitForTimeout(300); // đặt PIN mới cũng mở khóa
  await page.goto(BASE + "/#/account"); await page.click("#logout"); await page.waitForTimeout(200);
  await page.click(".tile:has-text('Na')"); await page.fill("#pinIn", "4444"); await page.waitForTimeout(400);
  const naIn = await page.evaluate(() => (Store.sessionUser() || {}).name);
  const g4quiz = await view("#/quiz/toan4-ck1-de1"); await shot("16-wrong-grade");
  const g4play = await view("#/play/l4-giua-ki-1");
  const g6quiz = await view("#/quiz/khtn6-ck1-de1"), g6play = await view("#/play/ioe-6");
  const noBank = await view("#/quiz/khongco");
  console.log("L3:", { nf: nf.text.slice(0, 60), nfAdmin: nfAdmin.missing, adminPeek: adminPeek.map((x) => x.quiz || x.frame), naIn, g4quiz: g4quiz.text.slice(0, 60), g4play: g4play.missing && !g4play.frame, g6: g6quiz.quiz && g6play.frame, noBank: noBank.text.slice(0, 40) });
  const routeOK = nf.missing && /Không tìm thấy trang/.test(nf.text) && nfAdmin.missing && adminPeek.every((x) => !x.missing && (x.quiz || x.frame))
    && naIn === "Na" && g4quiz.missing && !g4quiz.quiz && /dành cho lớp 4/.test(g4quiz.text) && g4play.missing && !g4play.frame && /dành cho lớp 4/.test(g4play.text)
    && g6quiz.quiz && g6play.frame && noBank.missing;

  step("PIN auto submit by length (L10)");
  const logout = async () => { await page.goto(BASE + "/#/account"); await page.click("#logout"); await page.waitForTimeout(200); };
  const tile = async (n) => page.click(`.tile[data-u="${await page.evaluate((x) => Store.users().find((u) => u.name === x).id, n)}"]`);
  const tap = async (digits) => { for (const k of digits) await page.click(`.pad button[data-k="${k}"]`); await page.waitForTimeout(250); };
  await page.evaluate(() => Store.updateUser(Store.users().find((u) => u.name === "Bin").id, { pin: "123456" }));
  const lenNew = (await pinLog()).Bin.len; // đổi PIN thì lưu độ dài mới
  await editDb(`d.users.forEach((u) => { if (u.name === "Bin" || u.name === "Mẹ Bin") delete u.pinLen; });`); // như dữ liệu trước khi có pinLen
  await logout(); await page.reload(); await page.waitForTimeout(300);
  const lenOld = await page.evaluate(() => Store.users().filter((u) => /Bin/.test(u.name)).map((u) => u.pinLen)); // giá trị mặc định: 0 = chưa biết
  await tile("Mẹ Bin"); await tap("2222"); // tài khoản cũ, PIN 4 số: đủ 4 số thì thử lặng lẽ và vào được
  const oldFour = { who: await who(), len: (await pinLog())["Mẹ Bin"].len };
  await logout(); await tile("Bin"); await tap("9999"); // tài khoản cũ, PIN 6 số: thử lặng lẽ sai thì không báo, không tính
  const partial = { who: await who(), err: (await page.textContent("#pinErr")).trim(), fails: (await pinLog()).Bin.fails };
  await tap("99"); // đủ 6 số: kiểm tra thật, sai tính 1 lần
  const wrong6 = { err: await page.textContent("#pinErr"), fails: (await pinLog()).Bin.fails };
  await tap("123456");
  const sixIn = { who: await who(), len: (await pinLog()).Bin.len };
  console.log("L10:", { autoIn, lenNew, lenOld, oldFour, partial, wrong6, sixIn });
  const pinAutoOK = autoIn === "Bin" && lenNew === 6 && lenOld.join() === "0,0" && oldFour.who === "Mẹ Bin" && oldFour.len === 4
    && partial.who === "" && partial.err === "" && partial.fails === 0 && /chưa đúng/.test(wrong6.err) && wrong6.fails === 1 && sixIn.who === "Bin" && sixIn.len === 6;
  const db = await page.evaluate(() => JSON.parse(localStorage.getItem("ontap_db_v1")));
  console.log("results:", db.results.map((r) => [r.source, r.refId, r.subject, r.r, r.t, r.userId === db.users.find(u=>u.name==="Bin").id]));
  console.log("banks:", db.banks.map((b) => [b.title, b.questions.length, b.src.length > 0, Object.keys(b.passages || {}).join()]));
  const bankImportOK = /Nhận được 11 câu: 3 trắc nghiệm, 1 điền khuyết, 2 đúng\/sai, 1 đúng\/sai 4 ý, 1 trả lời bằng số, 1 nối cột, 1 sắp xếp, 1 tự luận; 1 đoạn đọc\.$/.test(bankCheck.trim())
    && db.banks.length === 1 && db.banks[0].passages.d1.title === "Chú mèo con" && db.banks[0].questions.filter((q) => q.p === "d1").length === 2;
  console.log("keys:", await page.evaluate(() => Object.keys(localStorage)));

  step("seed banks load on demand");
  /* Nội dung đề (mã, khối, chủ đề, lời giải, đáp án, gắn kì thi…) do tests/kiem-tra-de.js kiểm tra. Ở đây: trước khi mở đề
     chỉ có danh mục; mở đề Toán 4 thì tải 4-toan.js; đến giờ mới mở thêm đề KHTN 6 (quản trị xem thử, L3) nên chỉ thêm 6-khtn.js.
     Số câu trên nút đề ở trang chủ lấy từ danh mục (n), nên trang chủ không cần tải câu hỏi. Trang vừa tải lại (L10, Bin đang
     đăng nhập): chưa có câu hỏi nào; mở một đề Toán 4 thì mọi đề của file 4-toan.js có đủ câu (cùng file). Số mong đợi tính từ
     danh mục (ONTAP_SEED_BANKS) và file đã tải, không ghi cứng (Phiên N23), nên thêm đề Toán 4 không phải sửa bước này: đề cố định
     nào cũng đủ n câu; đề ngẫu nhiên (K3) có kho = câu riêng của pool trong file (nếu có) + câu của các đề trong from; file chỉ ghi
     mã đề của chính nó (không có mã của file khác) và có đủ các đề cố định danh mục ghi cho nó. */
  lazy.now = bankList();
  const seedState = () => page.evaluate(() => {
    const cat = window.ONTAP_SEED_BANKS.filter((b) => b.file === "4-toan.js"), Q = window.ONTAP_SEED_QUESTIONS || {}, loaded = Object.keys(Q);
    const n = (id) => cat.find((b) => b.id === id).n, want = (b) => (!loaded.length ? 0 : b.pool ? ((Q[b.id] || {}).questions || []).length + b.pool.from.map(n).reduce((a, x) => a + x, 0) : b.n);
    return { loaded: loaded.length, banks: cat.length, pools: cat.filter((b) => b.pool).length, foreign: loaded.filter((id) => !cat.some((b) => b.id === id)),
      missing: cat.filter((b) => !b.pool && !Q[b.id]).map((b) => b.id), bad: cat.filter((b) => (Store.bank(b.id).questions || []).length !== want(b)).map((b) => b.id + ": " + (Store.bank(b.id).questions || []).length + "/" + want(b)) };
  });
  await page.goto(BASE + "/#/home"); await page.waitForTimeout(200);
  lazy.home2 = await seedState();
  await page.goto(BASE + "/#/quiz/toan4-ck1-de2"); await page.waitForSelector("#qPractice");
  lazy.quiz2 = await seedState();
  console.log("bank files:", lazy);
  const dataErrs = [];
  if (lazy.home !== "index.js" || lazy.quiz !== "4-toan.js,index.js" || lazy.now !== "4-toan.js,6-khtn.js,index.js") dataErrs.push("file đề tải về: " + JSON.stringify(lazy));
  const seedOK = (s, open) => s.banks > s.pools && s.pools > 0 && !s.foreign.length && !s.bad.length && (open ? s.loaded > 0 && !s.missing.length : s.loaded === 0);
  if (!seedOK(lazy.home2, false) || !seedOK(lazy.quiz2, true)) dataErrs.push("đề đã tải: " + JSON.stringify([lazy.home2, lazy.quiz2]));

  step("new seed banks reach old data");
  const ck1 = () => page.evaluate(() => JSON.parse(localStorage.getItem("ontap_db_v1")).events.find((e) => e.id === "ck1-l4").banks);
  await editDb(`d.events.find((e) => e.id === "ck1-l4").banks = ["mau-toan4-ck1"]; delete d.seedBanksSeen;`); // như máy cài trước khi có đề mới
  await page.reload(); await page.waitForTimeout(300);
  const seedCk1 = await page.evaluate(() => window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l4").banks);
  const linked = await ck1();
  await editDb(`const e = d.events.find((x) => x.id === "ck1-l4"); e.banks = e.banks.filter((id) => id !== "toan4-ck1-de3");`); // quản trị bỏ gắn một đề
  await page.reload(); await page.waitForTimeout(300);
  const kept = await ck1();
  const migOK = JSON.stringify(linked) === JSON.stringify(seedCk1) && !kept.includes("toan4-ck1-de3") && kept.length === seedCk1.length - 1;
  console.log("ck1-l4 after reload:", linked, "after admin unlink:", kept);

  step("restore cloud backup refused");
  const cloudBackup = await page.evaluate(() => {
    const before = JSON.stringify(Store.data());
    const file = JSON.stringify({ app: "on-thi-4-6", from: "cloud", users: Store.users().map((u) => ({ id: u.id, role: u.role, name: u.name })), events: Store.events(), results: [] });
    let msg = "";
    try { Store.importJSON(file); } catch (e) { msg = e.message; }
    return { msg, same: JSON.stringify(Store.data()) === before };
  });
  console.log("cloud backup:", cloudBackup);
  const cloudOK = /đám mây/.test(cloudBackup.msg) && cloudBackup.same;

  step("default calendar reaches old data; exams of inactive grades stay hidden (Lịch các khối mới)");
  /* Máy đã có lịch cũ (16 kì thi của khối 4, 6, chưa có seedEventsSeen; bố mẹ đã sửa ngày gk1-l4, xóa ioe-qg, bỏ khối 6 khỏi tet-2027, het-hk1
     còn ngày cũ 17/1 của lịch mặc định) mở bản mới: có thêm mọi kì thi của khối 5, 7–12 (kể cả thi vào 10, thi tốt nghiệp THPT), mốc năm học
     được thêm khối (tet-2027 không thêm lại khối 6), gk1-l4 giữ ngày đã sửa, ioe-qg không quay lại, het-hk1 sang 18/1; mở lại không chép lần hai;
     kì thi mới bố mẹ xóa không quay lại. Khối chưa bật (data/grades.js) không hiện: lịch thi "Mọi khối" (ALL_TAB), chi tiết kì thi, danh sách kì thi của
     quản trị, form kì thi (khối ẩn giữ nguyên khi lưu). Đề mới chỉ ghi là đã xét khi đã gắn được: thử hai hàm thuần (Store._linkSeedBanks,
     Store._mergeSeedEvents) với kì thi giả gắn đề giả thêm tạm vào lịch và danh mục. Chạy trong context riêng (bản sao dữ liệu), không đụng
     dữ liệu của các bước sau. */
  const calCtx = await newContext({ storageState: await ctx.storageState(), viewport: { width: 390, height: 844 } });
  await localConfig(calCtx); watchOut(calCtx);
  const cp = await calCtx.newPage(); cp.on("pageerror", (e) => errs.push("pageerror lịch: " + e.message)); cp.on("console", (m) => { if (m.type() === "error") errs.push("console lịch: " + m.text()); });
  await cp.goto(BASE + "/"); await cp.waitForTimeout(200);
  const cal = {};
  const V1 = { "khai-giang": [4, 6], "gk1-l4": [4], "gk1-l6": [6], "ioe-truong": [4, 6], "ck1-l6": [6], "ck1-l4": [4], "ioe-xa": [4, 6], "het-hk1": [4, 6], "tet-2027": [4, 6],
    "ioe-tinh": [4, 6], "gk2-l4": [4], "gk2-l6": [6], "ioe-qg": [4, 6], "ck2-l6": [6], "ck2-l4": [4], "het-nam": [4, 6] }; // lịch khối 4, 6 trước phiên này
  await cp.evaluate((V1) => {
    const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
    d.events = window.ONTAP_SEED_EVENTS.filter((e) => V1[e.id] && e.id !== "ioe-qg").map((e) => Object.assign(JSON.parse(JSON.stringify(e)), { grades: V1[e.id] })); // ioe-qg: bố mẹ đã xóa
    const gk = d.events.find((e) => e.id === "gk1-l4"); gk.start = "2026-11-04"; gk.end = "2026-11-06"; gk.tentative = false; // trường đã báo lịch
    d.events.find((e) => e.id === "tet-2027").grades = [4]; // bố mẹ bỏ khối 6
    const hk = d.events.find((e) => e.id === "het-hk1"); hk.start = hk.end = "2027-01-17"; // ngày cũ của lịch mặc định
    delete d.seedEventsSeen;
    localStorage.setItem("ontap_db_v1", JSON.stringify(d));
  }, V1);
  const calState = () => cp.evaluate(() => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")), ev = (id) => d.events.find((e) => e.id === id) || null, g = (id) => (ev(id) ? ev(id).grades.join() : null);
    return { n: d.events.length, seed: window.ONTAP_SEED_EVENTS.length, seen: (d.seedEventsSeen || []).length, keys: Store._seedEventKeys().length, ids: d.events.map((e) => e.id).sort().join(),
      gk1: ev("gk1-l4") && [ev("gk1-l4").start, ev("gk1-l4").end, ev("gk1-l4").tentative].join(), ioeQg: !!ev("ioe-qg"), tet: g("tet-2027"), kg: g("khai-giang"), hk1: ev("het-hk1") && ev("het-hk1").start + "/" + ev("het-hk1").end,
      vao10: ev("vao10-2027") && g("vao10-2027") + " " + ev("vao10-2027").start + " " + ev("vao10-2027").subjects.join("+"), l9: !!ev("ck1-l9") && g("ck1-l9") === "9" && /Thông tư 89/.test(ev("ck1-l9").note),
      banks: ev("gk1-l4").banks.length, bseen: d.seedBanksSeen.length }; });
  await cp.reload(); await cp.waitForTimeout(300);
  cal.first = await calState();
  await cp.reload(); await cp.waitForTimeout(300);
  cal.second = await calState(); // mở lại: không chép lần hai
  await cp.evaluate(() => Store.removeEvent("vao10-2027")); await cp.reload(); await cp.waitForTimeout(300);
  cal.removed = await calState(); // kì thi mới bố mẹ xóa không quay lại
  cal.link = await cp.evaluate(() => {
    const ev = { id: "thu-l9", title: "Thi thử", kind: "thi-khac", grades: [9], start: "2027-05-01", end: "2027-05-02", tentative: true, subjects: [], scope: "", modules: [], banks: ["thu9-de1"] };
    const bk = { id: "thu9-de1", title: "Thử 9 · Thi thử · Đề 1", grade: 9, subject: "Toán", minutes: 10, n: 1, file: "9-thu.js" };
    window.ONTAP_SEED_EVENTS.push(ev); window.ONTAP_SEED_BANKS.push(bk);
    try {
      const d = Store.data(), events = JSON.parse(JSON.stringify(d.events)), seenB = d.seedBanksSeen.slice(), seenE = d.seedEventsSeen.slice();
      const a = Store._linkSeedBanks(events, seenB, seenE); // kì thi máy chưa có, chưa xét: đề để lại
      const b = Store._linkSeedBanks(events, seenB, seenE.concat("thu-l9:9")); // kì thi bố mẹ đã xóa: đã xét, không gắn
      const m = Store._mergeSeedEvents(events, seenE), c = Store._linkSeedBanks(m.events, seenB, m.seen); // kì thi đến cùng lần mở: có đề, đã xét
      return { a: !a.seen.includes("thu9-de1") && a.changed.length === 0 && a.seen.length === seenB.length, b: b.seen.includes("thu9-de1") && b.changed.length === 0,
        m: m.added.length === 1 && m.added[0].id === "thu-l9" && m.added[0].banks.join() === "thu9-de1" && m.seen.includes("thu-l9:9") && m.changed.length === 0,
        c: c.seen.includes("thu9-de1") && c.changed.length === 0 && m.events.find((e) => e.id === "thu-l9").banks.join() === "thu9-de1" };
    } finally { window.ONTAP_SEED_EVENTS.pop(); window.ONTAP_SEED_BANKS.pop(); }
  });
  // context mới không có phiên đăng nhập (sessionStorage không chép theo): đang ở màn chọn hồ sơ, vào bằng Bố Minh (quản trị)
  await cp.goto(BASE + "/#/"); await cp.waitForSelector(".tile");
  await cp.click(`.tile[data-u="${await cp.evaluate(() => Store.users("admin")[0].id)}"]`); await cp.fill("#pinIn", "1234"); await cp.waitForTimeout(400);
  /* Từ Phiên RS11 (bật lớp 11) lịch mặc định không còn kì thi riêng của khối chưa bật (lớp 1–3 chỉ có trong mốc năm học): thêm một kì thi giả
     của lớp 3 (sau ngày TODAY, chưa có học sinh lớp 3) để thử kì thi của khối chưa bật không hiện ở tab "Mọi khối" và danh sách kì thi của quản trị. */
  await cp.evaluate(() => Store.upsertEvent({ id: "thu-l3", title: "Kiểm tra thử", kind: "thi-khac", grades: [3], start: "2027-03-10", end: "2027-03-10", tentative: true }));
  await cp.goto(BASE + "/#/calendar"); await cp.waitForSelector(".tabs [data-g]"); await cp.click('.tabs [data-g="0"]'); await cp.waitForTimeout(200);
  // "Lớp …" của khối chưa bật trên thẻ kì thi (ON: khối đang bật)
  const HIDDEN_GRADE = new RegExp(`Lớp (${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((g) => !ON.includes(g)).join("|")})(,|$)`);
  cal.ui = await cp.evaluate(([re, ON]) => { const evs = [...document.querySelectorAll("[data-ev]")], lbl = (id) => ((document.querySelector(`[data-ev="${id}"] .t b`) || {}).textContent || "").replace(/\u2060/g, "").replace(/\s+/g, " "); // U+2060: nb() giữ liền "2026–2027" (UX29)
    return { tabs: [...document.querySelectorAll(".tabs button")].map((b) => b.textContent).join(), n: evs.length, shown: Store.events().filter((e) => e.grades.some((g) => ON.includes(g))).length, all: Store.events().length,
      onlyOn: evs.every((b) => Store.event(b.dataset.ev).grades.some((g) => ON.includes(g))), kg: lbl("khai-giang"), tet: lbl("tet-2027"), hidden: evs.some((b) => new RegExp(re).test(b.querySelector(".t b").textContent)),
      fake: [!!Store.event("thu-l3"), !!document.querySelector('[data-ev="thu-l3"]')].join() }; }, [HIDDEN_GRADE.source, ON]);
  await cp.click('[data-ev="khai-giang"]'); await cp.waitForSelector("#evDetail");
  cal.ui.detail = (await cp.textContent("#evDetail p")).replace(/\s+/g, " ").trim();
  /* L50 (Phiên 9x): kì thi không phải mốc năm học mà khối không tăng dần (kì IOE như khi lịch mặc định sau này thêm khối 5: gộp lịch nối khối
     mới vào cuối, 4, 6, 5): dòng "Lớp …" của chi tiết và nút "Thêm vào lịch · Lớp N" (icsGrades) cũng xếp tăng dần; dữ liệu giữ nguyên thứ tự. */
  await cp.evaluate(() => Store.upsertEvent(Object.assign({}, Store.event("ioe-xa"), { grades: [4, 6, 5] })));
  await cp.click('.tabs [data-g="0"]'); await cp.click('[data-ev="ioe-xa"]'); await cp.waitForSelector("#evDetail #evIcs");
  cal.ui.ioe = { detail: (await cp.textContent("#evDetail p")).replace(/\s+/g, " ").trim(),
    ics: await cp.$$eval("#evDetail [data-ics]", (b) => b.map((x) => x.dataset.ics + ":" + x.textContent.replace(/\s+/g, " ").trim()).join("|")),
    data: await cp.evaluate(() => ["khai-giang", "tet-2027", "ioe-xa"].map((id) => Store.event(id).grades.join()).join(" / ")) };
  await cp.goto(BASE + "/#/admin/events"); await cp.waitForSelector("#calLink");
  cal.ui.adminList = await cp.evaluate((re) => ({ n: document.querySelectorAll("#view .list .item").length, hidden: [...document.querySelectorAll("#view .list .item b")].some((b) => new RegExp(re).test(b.textContent)),
    fake: !!document.querySelector('#view .list a[href="#/admin/event/thu-l3"]') }), HIDDEN_GRADE.source);
  await cp.goto(BASE + "/#/admin/event/khai-giang"); await cp.waitForSelector("#eForm");
  cal.ui.form = await cp.$$eval("input[name=eg]", (o) => o.map((x) => x.value + (x.checked ? "*" : "")).join());
  await cp.click("#eForm [type=submit]"); await cp.waitForTimeout(200);
  cal.ui.formSaved = await cp.evaluate(() => Store.event("khai-giang").grades.join()); // khối ẩn giữ nguyên khi lưu
  await cp.goto(BASE + "/#/admin/event/gk1-l4"); await cp.waitForSelector("#eForm");
  cal.ui.form4 = await cp.$$eval("input[name=eg]", (o) => o.map((x) => x.value + (x.checked ? "*" : "")).join());
  await calCtx.close();
  console.log("Lịch các khối mới:", JSON.stringify(cal));
  /* Nhãn khối "… · Lớp 4, 5, 6, 9, 12" (gradesTxt) so đúng chữ, khối tăng dần (L50, Phiên 9x): máy có lịch cũ vẫn có grades không tăng dần
     (khối mới nối vào cuối khi gộp lịch mặc định: cal.first.kg, cal.ui.ioe.data), trước Phiên 9x nhãn ghi "Lớp 4, 6, 5, 9, 12". */
  const ioeWant = [4, 5, 6].filter((g) => ON.includes(g));
  const calOK = cal.first.n === cal.first.seed - 1 && cal.first.seed > 40 && cal.first.seen === cal.first.keys && cal.first.gk1 === "2026-11-04,2026-11-06,false" && !cal.first.ioeQg
    && cal.first.tet === "4,1,2,3,5,7,8,9,10,11,12" && cal.first.kg === "4,6,1,2,3,5,7,8,9,10,11,12" && cal.first.hk1 === "2027-01-18/2027-01-18"
    && cal.first.vao10 === "9 2027-06-01 Toán+Ngữ văn+Tiếng Anh" && cal.first.l9 && cal.first.banks === 6
    && cal.second.n === cal.first.n && cal.second.seen === cal.first.keys && cal.second.ids === cal.first.ids && cal.second.hk1 === cal.first.hk1 && cal.second.bseen === cal.first.bseen
    && cal.removed.n === cal.first.n - 1 && !cal.removed.vao10 && cal.removed.seen === cal.first.keys
    && cal.link.a && cal.link.b && cal.link.m && cal.link.c
    && cal.ui.tabs === [ALL_TAB].concat(ON.map((g) => "Lớp " + g)).join() && cal.ui.n === cal.ui.shown && cal.ui.all > cal.ui.shown && cal.ui.onlyOn && !cal.ui.hidden && cal.ui.fake === "true,false"
    && cal.ui.kg === "Khai giảng năm học 2026–2027 · Lớp " + ON.join(", ") && cal.ui.tet === "Tết Nguyên đán Đinh Mùi (mùng 1) · Lớp " + ON.filter((g) => g !== 6).join(", ")
    && cal.ui.detail.endsWith("· Lớp " + ON.join(", "))
    && cal.ui.ioe.detail.endsWith("· Lớp " + ioeWant.join(", ")) && cal.ui.ioe.ics === ioeWant.map((g) => g + ":Thêm vào lịch · Lớp " + g).join("|")
    && cal.ui.ioe.data === [cal.first.kg, cal.first.tet, "4,6,5"].join(" / ")
    && cal.ui.adminList.n === cal.ui.shown && !cal.ui.adminList.hidden && !cal.ui.adminList.fake && cal.ui.form === ON.map((g) => g + "*").join()
    && cal.ui.formSaved.split(",").map(Number).sort((a, b) => a - b).join() === cal.first.kg.split(",").map(Number).sort((a, b) => a - b).join() // cùng tập khối (lưu form xếp khối đang hiện trước khối ẩn)
    && cal.ui.form4 === ON.map((g) => g + (g === 4 ? "*" : "")).join();

  step("360px light + dark (L4–L11)");
  /* Ở 360px: không tràn ngang; mọi button, a.btn, .linkbtn, summary (dòng mở/đóng của <details>, L23) đang hiện cao ≥ 44px; không chữ nào nhỏ hơn 13px.
     Phần tử bị ẩn (display:none, nằm trong <details> đang đóng) không tính. Trả về danh sách lỗi.
     Chữ không đè lên nhau (chủ app yêu cầu 22/10/2026; trước đây tên ngắn dài như “Từ đơn, từ phức” tràn khỏi cột số bài, đè lên tên bài ở
     bài ôn l4, l6). Mỗi đoạn chữ (text node) đang hiện đo bằng Range.getClientRects, cắt theo khung có overflow khác visible (phần cuộn
     khuất không tính); hai đoạn khác nhau cùng lớp (cùng phần tử position fixed/sticky gần nhất, hoặc cùng không có: thanh dính, thông báo
     nổi che nội dung là đúng thiết kế) chồng lên nhau quá 2px theo chiều ngang và quá 40% chiều cao dòng thấp hơn (hai dòng liền nhau của một
     đoạn, dòng sát nhau vì line-height nhỏ không tính); chữ không tràn ra ngoài ô chứa nó (phần tử không inline gần nhất) quá 1,5px theo chiều
     ngang; chữ không đè lên ô nhập, hình. Không có hai phần tử cùng id, kể cả phần tử đang ẩn (X33, Phiên UX7b: $("#…") chỉ thấy phần tử
     đầu; dòng khối đang hiện của Sửa kì thi từng trùng id với ô Phạm vi kiến thức nên không hiện). only === "chữ": chỉ kiểm tra chữ đè,
     chữ tràn, id trùng (bài ôn dạng trang giữ cỡ chữ, cỡ nút của bài gốc). */
  const audit = (only) => {
    const bad = [], shown = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; };
    const idN = new Map(); document.querySelectorAll("[id]").forEach((e) => { if (e.id) idN.set(e.id, (idN.get(e.id) || 0) + 1); });
    idN.forEach((n, id) => { if (n > 1) bad.push(`id trùng: #${id} (${n} phần tử)`); });
    {
      const cs = (e) => getComputedStyle(e), say = (s) => `"${s.slice(0, 32)}"`;
      /* ẩn: nằm trong <details> đang đóng (trừ dòng summary; getComputedStyle không ghi display:none), display:none, visibility, opacity 0,
         content-visibility:hidden. <details> đang đóng xét bằng DOM trước, không gọi getComputedStyle trong phần đang đóng: gọi rồi thì
         getBoundingClientRect của nút trong đó có lúc ra 0, kiểm tra cỡ nút bên dưới đo sai. */
      const closed = (el) => { for (let e = el; e; e = e.parentElement) { const d = e.parentElement; if ((e === el && e.tagName === "DETAILS" && !e.open) || (d && d.tagName === "DETAILS" && !d.open && e.tagName !== "SUMMARY")) return true; } return false; };
      const hid = (el) => { if (closed(el)) return true; for (let e = el; e; e = e.parentElement) { const s = cs(e); if (s.display === "none" || s.visibility !== "visible" || parseFloat(s.opacity) === 0 || s.contentVisibility === "hidden") return true; } return false; };
      const layer = (el) => { for (let e = el; e; e = e.parentElement) if (/^(fixed|sticky)$/.test(cs(e).position)) return e; return null; };
      const cut = (el, r) => { // phần đang thấy của ô chữ r: cắt theo các khung có overflow khác visible (không tính body, html: cuộn cả trang)
        let L = r.left, T = r.top, R = r.right, B = r.bottom;
        for (let e = el; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
          const s = cs(e), x = s.overflowX !== "visible", y = s.overflowY !== "visible";
          if (x || y) { const b = e.getBoundingClientRect(); if (x) { L = Math.max(L, b.left); R = Math.min(R, b.right); } if (y) { T = Math.max(T, b.top); B = Math.min(B, b.bottom); } }
          if (s.position === "fixed") break;
        }
        return R - L > 0.5 && B - T > 0.5 ? { left: L, top: T, right: R, bottom: B } : null;
      };
      const items = [], tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) {
        const t = n.textContent, a = t.search(/\S/), el = n.parentElement;
        if (a < 0 || !el || el.closest("script,style,template,noscript,option") || hid(el)) continue;
        const rg = document.createRange(); rg.setStart(n, a); rg.setEnd(n, t.trimEnd().length);
        for (const r of rg.getClientRects()) { const c = r.width >= 1 && r.height >= 1 && cut(el, r); if (c) items.push({ n, el, ly: layer(el), r: c, h: r.height, t: t.trim().replace(/\s+/g, " ") }); }
      }
      const over = (a, b) => [Math.min(a.right, b.right) - Math.max(a.left, b.left), Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)];
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = items[i], b = items[j], [w, h] = over(a.r, b.r);
        if (a.n !== b.n && a.ly === b.ly && w > 2 && h > 0.4 * Math.min(a.h, b.h)) bad.push(`chữ đè lên nhau: ${say(a.t)} và ${say(b.t)}`);
      }
      for (const it of items) {
        let box = it.el; while (box && /^(inline|contents)$/.test(cs(box).display)) box = box.parentElement;
        if (!box || box.closest("svg")) continue;
        const b = box.getBoundingClientRect(), d = Math.max(it.r.right - b.right, b.left - it.r.left);
        if (d > 1.5) bad.push(`chữ tràn khỏi ô: ${say(it.t)} ra ngoài ${Math.round(d)}px`);
      }
      const boxes = [...document.querySelectorAll("input:not([type=hidden]),textarea,select,img,canvas,video")].filter((e) => !hid(e)).map((e) => ({ e, ly: layer(e), r: e.getBoundingClientRect() }));
      for (const it of items) for (const x of boxes) {
        const [w, h] = over(it.r, x.r);
        if (x.ly === it.ly && x.r.width > 2 && x.r.height > 2 && w > 2 && h > 0.4 * it.h) bad.push(`chữ đè lên ô nhập, hình: ${say(it.t)} và <${x.e.tagName.toLowerCase()}>`);
      }
    }
    if (only === "chữ") return [...new Set(bad)];
    if (document.documentElement.scrollWidth > innerWidth) bad.push("tràn ngang: rộng " + document.documentElement.scrollWidth + "px");
    document.querySelectorAll("button, a.btn, .linkbtn, summary").forEach((el) => { const h = el.getBoundingClientRect().height; if (shown(el) && h < 44) bad.push(`nút "${el.textContent.trim().slice(0, 24)}" cao ${Math.round(h)}px`); });
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      const el = n.parentElement, fs = parseFloat(getComputedStyle(el).fontSize);
      if (n.textContent.trim() && shown(el) && fs < 13) bad.push(`chữ "${n.textContent.trim().slice(0, 24)}" ${fs}px`);
    }
    return [...new Set(bad)];
  };
  const OUT360 = OUT + "360/"; require("fs").mkdirSync(OUT360, { recursive: true });
  // Thanh tab dưới của học sinh (#tabbar, UX1) cố định ở mép màn hình; chụp cả trang thì ghim tạm xuống cuối trang (on = true), chụp xong trả lại.
  const pinTabs = (pg, on) => pg.evaluate((on) => { const b = document.querySelector("#tabbar"); if (!b) return; b.style.position = on ? "absolute" : ""; b.style.top = on ? document.documentElement.scrollHeight - b.offsetHeight + "px" : ""; }, on);
  const state = await ctx.storageState(); // dữ liệu của các bước trên (localStorage), chưa đăng nhập
  const ids = await page.evaluate(() => Object.fromEntries(Store.users().map((u) => [u.name, u.id])));
  const PINS = { "Bố Minh": "1234", "Mẹ Bin": "2222", Bin: "123456" };
  const m360 = [], c360 = {};
  for (const scheme of ["light", "dark"]) {
    const opts = { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme };
    const c = await newContext(Object.assign({ storageState: state }, opts)), fresh = await newContext(opts);
    for (const x of [c, fresh]) { await localConfig(x); watchOut(x); x.on("page", (pg) => pg.on("pageerror", (e) => errs.push("pageerror 360: " + e.message))); }
    let p = await fresh.newPage();
    const open = async (h, wait) => { await p.goto(BASE + "/" + h); await p.waitForTimeout(wait || 250); };
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => m360.push(`${scheme} · ${label}: ${x}`));
    // thanh đầu dính: chụp cả trang từ đầu trang. Thanh tab dưới (UX1) cố định ở mép màn hình: chụp cả trang thì ghim xuống cuối trang.
    const snap = async (n, full) => { if (full) { await p.evaluate(() => scrollTo(0, 0)); await pinTabs(p, true); } await p.screenshot({ path: `${OUT360}${n}-${scheme}.png`, fullPage: !!full }); if (full) await pinTabs(p, false); };
    const footShown = () => p.evaluate(() => getComputedStyle(document.querySelector(".foot")).display !== "none");
    const statsRow = () => p.evaluate(() => { const t = [...document.querySelector(".stats:not(.four)").children].map((x) => Math.round(x.getBoundingClientRect().top)); return t.length === 3 && new Set(t).size === 1; });
    const signIn = async (name) => {
      await open("#/account"); if (await p.$("#logout")) { await p.click("#logout"); await p.waitForTimeout(200); }
      await p.click(`.tile[data-u="${ids[name]}"]`); await p.fill("#pinIn", PINS[name]); await p.waitForTimeout(400);
    };
    const r = (c360[scheme] = {});
    await open("#/"); await check("thiết lập lần đầu");
    p = await c.newPage();
    await open("#/"); await p.waitForSelector(".tile");
    await check("đăng nhập"); await snap("dang-nhap", true);
    r.loginFoot = !(await footShown());
    // UX4 X1: chạm hồ sơ có PIN thì sang bước nhập riêng (#/vao/<mã>): trang không cuộn, tên và 12 nút bàn phím đều trong khung nhìn 740px,
    // không còn danh sách, có "← Chọn hồ sơ khác" và dòng quên PIN; ô #pinIn ẩn khỏi mắt (X2)
    await p.click(`.tile[data-u="${ids.Bin}"]`); await p.waitForSelector("#pinBox:not([hidden])"); await p.waitForTimeout(300);
    r.enter = await p.evaluate(() => { const pad = [...document.querySelectorAll(".pad button")].map((b) => b.getBoundingClientRect()), nm = document.querySelector("#pinWho b"), inp = document.querySelector("#pinIn").getBoundingClientRect();
      const vis = (x) => x.top >= 0 && x.bottom <= innerHeight;
      return /^#\/vao\//.test(location.hash) && scrollY === 0 && nm.textContent === "Bin" && vis(nm.getBoundingClientRect()) && pad.length === 12 && pad.every(vis) && !document.querySelector(".tile")
        && document.querySelector("#toList").textContent === "← Chọn hồ sơ khác" && inp.width <= 1 && inp.height <= 1 && /^Quên mã PIN\? Nhờ quản trị đặt lại trong Quản trị → Tài khoản\.$/.test(document.querySelector("#pinHelp").textContent); });
    await check("bước nhập PIN"); await snap("nhap-pin");
    // bàn phím PIN đang hiện số (U1, X2): gõ 3 số, bấm nút chữ "Hiện số" dưới hàng chấm; ô nhập vẫn ẩn
    for (const k of PINS.Bin.slice(0, 3)) await p.click(`.pad button[data-k="${k}"]`);
    await p.click("#pinShow");
    r.pinShown = await p.evaluate(() => { const d = document.querySelector("#pinDots"), b = document.querySelector("#pinShow"), bb = b.getBoundingClientRect(), inp = document.querySelector("#pinIn").getBoundingClientRect();
      return d.classList.contains("shown") && d.textContent === "123" && document.querySelector("#pinIn").type === "text" && bb.height >= 44 && b.getAttribute("aria-pressed") === "true" && inp.width <= 1; });
    await check("bàn phím PIN đang hiện số"); await snap("ban-phim-pin-hien-so");
    for (const k of PINS.Bin.slice(3)) await p.click(`.pad button[data-k="${k}"]`);
    await p.waitForTimeout(400);
    // học sinh lớp 4: trang chủ "Hôm nay" (UX1; UX22; UX23b): thẻ bài chính có nút bắt đầu (chủ đề: "Ôn 10 câu", gần thi: "Làm như thi"; bài ôn
    // dạng trang: "Vào ôn"), chuỗi ngày, huy hiệu,
    // không còn kết quả gần đây; thanh tab dưới 4 mục, tab đang mở là Hôm nay, mỗi tab cao ≥ 44px và nằm trong màn hình; thanh trên không còn nút Lịch thi.
    r.home = await p.evaluate(() => {
      const tabs = [...document.querySelectorAll("#tabbar a")], rects = tabs.map((a) => a.getBoundingClientRect());
      return !!document.querySelector("#today :is(#todayTopic, #todayExam, #todayGo, #todayPractice)") && !!document.querySelector("#streak .week") && !!document.querySelector("#badges") && !document.querySelector("#recent")
        && tabs.map((a) => a.textContent).join() === "Hôm nay,Bài ôn,Lịch thi,Kết quả" && tabs[0].getAttribute("aria-current") === "page" && rects.every((x) => x.height >= 44 && x.bottom <= innerHeight && x.left >= 0 && x.right <= innerWidth)
        && document.body.classList.contains("tabbed") && !document.querySelector(".who a[href='#/calendar']");
    });
    r.homeFoot = await footShown();
    await check("trang chủ học sinh"); await snap("trang-chu-hoc-sinh", true);
    /* tab Bài ôn: mọi bài ôn của khối gom theo kì thi, kì gần nhất mở sẵn; hai bên (Phiên UX23a): "Ôn theo chủ đề" (mặc định) có bài ôn
       dạng trang và chủ đề của mỗi môn; "Làm đề như thi" có mọi đề (học sinh chạm đề có số phút là vào thẳng lượt làm như thi: ?cach=thi) */
    await open("#/practice"); await p.waitForSelector("#allPractice");
    r.practice = await p.evaluate(() => {
      const g = Store.sessionUser().grade, box = document.querySelector("#allPractice");
      const want = window.ONTAP_MODULES.filter((m) => m.grade === g).map((m) => "#/play/" + m.id);
      const grps = [...box.querySelectorAll("details.grp")].map((d) => d.open);
      return grps.length > 1 && grps[0] && !grps.slice(1).some(Boolean) && want.every((h) => box.querySelector(`a[href="${h}"]`)) && box.querySelectorAll("details.tsub > a.trow").length > 0
        && document.querySelector('#pMode [aria-pressed="true"]').dataset.cach === "chu-de" && document.querySelector('#tabbar a[aria-current="page"]').getAttribute("href") === "#/practice";
    });
    await check("tab Bài ôn"); await snap("bai-on", true);
    await p.evaluate(() => document.querySelectorAll("details.grp, details.tsub").forEach((d) => (d.open = true)));
    await check("tab Bài ôn, mở mọi nhóm");
    await p.click('#pMode [data-cach="thi"]');
    r.practiceExam = await p.evaluate(() => {
      const g = Store.sessionUser().grade, box = document.querySelector("#allPractice"), hrefs = new Set([...box.querySelectorAll("a[href]")].map((a) => a.getAttribute("href").replace(/\?cach=thi$/, "")));
      return Store.banks(g).every((b) => hrefs.has("#/quiz/" + b.id)) && [...box.querySelectorAll(".subj")].some((x) => x.querySelectorAll(".des a").length > 1);
    });
    await p.evaluate(() => document.querySelectorAll("details.grp").forEach((d) => (d.open = true)));
    await check("tab Bài ôn, bên Làm đề như thi, mở mọi nhóm");
    await p.click('#pMode [data-cach="chu-de"]');
    // tab Kết quả: ba ô số liệu ("Điểm trung bình tháng"), theo môn, chủ đề hay sai, bài đã làm
    await open("#/results"); await p.waitForSelector("#allResults");
    r.results = await p.evaluate(() => document.querySelector(".stats .stat:nth-child(2) span").textContent === "Điểm trung bình tháng" && document.querySelectorAll("#allResults .item").length >= 3);
    r.homeStats = await statsRow();
    await check("tab Kết quả"); await snap("ket-qua", true);
    // tab Lịch thi của học sinh: chỉ kì thi chưa qua, không có mốc năm học, mỗi kì có "Còn N ngày" (hoặc đang diễn ra)
    await open("#/calendar"); await p.waitForSelector(".timeline");
    r.calendar = await p.evaluate(() => { const evs = [...document.querySelectorAll(".ev")]; return document.querySelector("h1").textContent === "Lịch thi lớp 4" && evs.length > 3 && !evs.some((e) => e.classList.contains("moc") || e.classList.contains("past"))
      && evs.every((e) => [...e.querySelectorAll(".tag")].some((t) => /^Còn \d+ ngày$/.test(t.textContent) || t.textContent === "Đang diễn ra")) && !document.querySelector("#view .linkbtn[data-go='#/home']"); });
    await snap("lich-thi-hoc-sinh", true);
    await p.click("[data-ev='ck1-l4']"); await p.waitForTimeout(300);
    await check("lịch thi + chi tiết kì thi"); r.calFoot = await footShown();
    await open("#/play/ioe-4", 1500);
    await check("bài ôn trong khung"); await snap("bai-on-trong-khung");
    r.play = await p.evaluate(() => { // chỉ cuộn trong khung: trang ngoài vừa màn hình, khung nằm trọn trong màn hình và dài hơn khung
      const f = document.querySelector("#playerFrame"), fr = f.getBoundingClientRect();
      return document.documentElement.scrollHeight <= innerHeight && fr.top > 0 && fr.bottom <= innerHeight && f.contentDocument.documentElement.scrollHeight > f.clientHeight;
    });
    r.playFoot = !(await footShown());
    for (const h of ["#/account", "#/khongco"]) { await open(h); await check(h); }
    // quản trị
    await signIn("Bố Minh");
    for (const t of ["overview", "users", "events", "banks", "data"]) {
      await open("#/admin/" + t); await check("quản trị " + t);
      if (t === "overview") {
        await snap("quan-tri"); r.adminStats = await statsRow(); r.adminFoot = await footShown();
        r.tabs = await p.evaluate(() => { const t = document.querySelector(".tabs"); return t.children.length === 5 && t.scrollWidth <= t.clientWidth && [...t.children].every((b) => { const x = b.getBoundingClientRect(); return x.left >= 0 && x.right <= innerWidth; }); });
      }
      if (t === "users") r.usersFoot = !(await footShown());
      if (t === "data") await snap("du-lieu", true);
    }
    for (const h of ["#/admin/user/new?role=student", "#/admin/event/ck1-l4", "#/admin/bank/new"]) { await open(h); await check(h); } // màn nhập đề: dòng "Cách viết câu hỏi" (summary) cũng phải cao ≥ 44px (L23)
    // đề chưa tải được (mất mạng mà chưa mở đề nào của môn này): báo và có nút Thử lại
    await c.route("**/data/banks/4-tv.js", (rt) => rt.abort("internetdisconnected"));
    await open("#/quiz/tv4-ck1-de1"); await p.waitForSelector("#qRetry"); await check("đề chưa tải được"); await snap("de-chua-tai-duoc");
    await c.unroute("**/data/banks/4-tv.js"); await p.click("#qRetry"); r.retry = !!(await p.waitForSelector("#qPractice").catch(() => null));
    await open("#/quiz/toan4-ck1-de1"); await p.waitForSelector("#qPractice"); await check("đề, màn đầu"); r.quizFoot = !(await footShown());
    // tiêu đề (X15): line-height tính ra của h1 ≥ 1,35 lần cỡ chữ, để chữ hoa hai dấu (Ố, Ẫ) của dòng dưới không chạm chân chữ g, y của dòng trên
    r.h1Line = await p.evaluate(() => { const cs = getComputedStyle(document.querySelector(".hero h1")); return parseFloat(cs.lineHeight) >= 1.35 * parseFloat(cs.fontSize) - 0.01; });
    await p.click("#qPractice"); await check("đề, câu hỏi");
    if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else await p.click(".opt >> nth=0");
    await p.click("#qzGo"); await check("đề, sau khi trả lời");
    // phụ huynh
    await signIn("Mẹ Bin"); await check("trang chủ phụ huynh");
    await open("#/child/" + ids.Bin); await check("hồ sơ của con (báo cáo tuần)");
    await open("#/child/" + ids.Bin + "/practice"); await check("bài ôn của con");
    await open("#/report/" + ids.Bin); await check("báo cáo tuần");
    await c.close(); await fresh.close();
  }
  const ok360 = !m360.length && Object.values(c360).every((r) => Object.values(r).every(Boolean));
  console.log("360:", c360, "problems:", m360);

  step("new question types (K2): 360px light + dark");
  /* Đề thử nghiệm thunghiem6-dang-cau-moi (lớp 6, không gắn kì thi): Na làm ôn luyện bằng chạm, mỗi câu trả lời theo
     KE_HOACH (có câu đúng hết, đúng một phần, sai), rồi so điểm: phần chấm tự động 8,75/13 câu; tự luận tự chấm 6/7 điểm,
     lưu riêng (mode "self", phần tư điểm: 24/28). Rồi làm như thi: tự chấm sau khi nộp. Phụ huynh xem báo cáo tuần:
     tự luận ghi riêng, không vào điểm trung bình. Mỗi màn hình kiểm tra 360px (audit), chụp ảnh sáng/tối ở
     tests/screenshots/dang-cau/ (bản ghép <tên>.jpg). Bộ lọc hình chạy với trình phân tích HTML thật của trình duyệt. */
  const OUTK2 = OUT + "dang-cau/"; fs.mkdirSync(OUTK2, { recursive: true });
  const BANK = "thunghiem6-dang-cau-moi";
  // [đầu câu hỏi, cách trả lời]. mc: chọn đúng/sai; tf4: số ý chọn đúng (các ý đầu); match: thứ tự ô phải cho từng ô trái;
  // order: thứ tự chạm; essay: mức chọn cho từng ý của thang (giá trị điểm).
  const KE_HOACH = [
    ["Theo đoạn văn, vào mùa nào", { mc: true }], ["Câu “Mùa hè", { mc: true }], ["Sắp xếp các hình ảnh", { order: [0, 1, 2, 3] }],
    ["How many days", { mc: true }], ["Read the text again", { tf4: 2 }], ["Match the words with their meanings", { match: [0, 1, 2, 3] }],
    ["Nối mỗi dụng cụ đo", { match: [1, 0, 2, 3] }], ["Quan sát hình. Chiếc bút chì", { num: "7,6 cm" }], ["Sắp xếp các số nguyên", { order: [1, 0, 2, 3] }],
    ["Cho hình chữ nhật ABCD", { tf4: 4 }], ["Một mảnh vườn", { num: "250" }], ["Hình vẽ dưới đây", { mc: false }], ["Số đối của", { fill: "7" }],
    ["Trình bày lời giải", { essay: [0.5, 0.5, 0.5, 0.5] }], ["Viết một đoạn văn", { essay: [1, 1, 1, 1], text: "Trước nhà em có cây khế. Lá khế nhỏ như cúc áo." }]
  ];
  const k2 = { problems: [] };
  for (const scheme of ["light", "dark"]) {
    const r = (k2[scheme] = {});
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror K2: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console K2: " + m.text()); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => k2.problems.push(`${scheme} · ${label}: ${x}`));
    const snap = async (n) => { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${OUTK2}${n}-${scheme}.png`, fullPage: true }); };
    // chỉ chụp một phần (trang dài): cắt từ ảnh cả trang để thanh đầu dính không đè lên; ẩn thông báo nổi
    const snapEl = async (sel, n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await p.screenshot({ path: `${OUTK2}${n}-${scheme}.png`, fullPage: true, clip: await p.locator(sel).boundingBox() });
    };
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Na}"]`); await p.fill("#pinIn", "4444"); await p.waitForTimeout(400);
    await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice"); // UX1: mọi bài ôn ở tab Bài ôn; đề ở bên "Làm đề như thi" (UX23a)
    r.home = await p.evaluate((id) => !!document.querySelector(`#allPractice details.grp:not([data-grp]) :is(a[href="#/quiz/${id}"], a[href="#/quiz/${id}?cach=thi"])`), BANK); // không gắn kì thi: nhóm "Đề khác"
    await p.goto(BASE + "/#/quiz/" + BANK); await p.waitForSelector("#qPractice");
    r.hero = /15 câu \(2 câu tự luận tự chấm\)/.test(await p.textContent(".hero"));
    const Q = await p.evaluate((id) => Store.bank(id).questions, BANK);
    await p.click("#qPractice");
    const seq = [], shots = new Set(), pk = [];
    for (let i = 0; i < 20 && !(await p.$(".score")); i++) {
      const head = (await p.textContent(".qcard .qtext")).trim();
      const plan = KE_HOACH.find(([h]) => head.startsWith(h)), q = plan && Q.find((x) => x.q.startsWith(plan[0]));
      if (!plan || !q) { k2.problems.push(scheme + ": không nhận ra câu " + head.slice(0, 40)); break; }
      const how = plan[1], kind = q.type; seq.push(q.p || "");
      if (q.p && seq.filter((x) => x === q.p).length === 2 && q.p === "bang") { // câu thứ hai của đoạn: thu gọn đoạn đọc
        await p.click(".psg > summary"); await p.waitForTimeout(100); // sự kiện toggle chạy sau cú chạm
        r.collapse = await p.evaluate(() => !document.querySelector(".psg").open && document.querySelector(".psg-t").textContent === "Mở ra");
        await check("đoạn đọc thu gọn"); await snap("doan-doc-thu-gon");
      }
      if (q.p && seq.filter((x) => x === q.p).length === 3) { r.stayClosed = await p.evaluate(() => !document.querySelector(".psg").open); await p.click(".psg > summary"); }
      if (kind === "mc") await p.click(`.opt:has-text("${how.mc ? q.o[0] : q.o[1]}")`);
      if (kind === "fill") await p.fill("#qzFill", how.fill);
      if (kind === "num") {
        await p.fill("#qzNum", how.num);
        if (how.num === "250") { await p.click("#qzSign"); const neg = await p.inputValue("#qzNum"); await p.click("#qzSign"); r.sign = neg === "-250" && (await p.inputValue("#qzNum")) === "250"; }
      }
      if (kind === "tf4") for (let k = 0; k < 4; k++) await p.click(`.tf4 .opt[data-i="${k}"][data-v="${(k < how.tf4 ? q.a[k] : !q.a[k]) ? 1 : 0}"]`);
      if (kind === "match") {
        for (let k = 0; k < how.match.length; k++) {
          await p.click(`.mt-li[data-i="${k}"]`); await p.click(`.mt-ri[data-r="${how.match[k]}"]`);
          if (k === 1 && how.match[0] === 1) { // chạm lại ô đang nối: bỏ nối; ô đã nối với ô khác: chuyển sang ô đang chọn
            await p.click(`.mt-li[data-i="1"]`); await p.click(`.mt-ri[data-r="0"]`);
            const off = await p.textContent('.mt-li[data-i="1"] .mt-to');
            await p.click(`.mt-ri[data-r="0"]`); await p.click('.mt-li[data-i="2"]'); await p.click('.mt-ri[data-r="1"]');
            const moved = await p.evaluate(() => [...document.querySelectorAll(".mt-li .mt-to")].map((x) => x.textContent));
            r.matchTap = off === "Chưa nối" && moved[0] === "Chưa nối" && /^→ [A-E]\. /.test(moved[2]);
            await snap("noi-cot"); await check("nối cột đang nối");
            await p.click('.mt-li[data-i="2"]'); await p.click('.mt-ri[data-r="1"]'); // bỏ nối thử, nối lại theo kế hoạch
            await p.click('.mt-li[data-i="0"]'); await p.click('.mt-ri[data-r="1"]');
          }
        }
      }
      if (kind === "order") {
        await p.click(`.ord-p[data-k="${how.order[1]}"]`);
        const placed = await p.evaluate((k) => document.querySelector(`.ord-p[data-k="${k}"]`).hidden && document.querySelectorAll(".ord-s").length === 1, how.order[1]);
        if (q.p) { await snap("sap-xep"); await check("sắp xếp đang xếp"); }
        await p.click(`.ord-s[data-k="${how.order[1]}"]`); // chạm ô đã xếp: trở lại bên dưới
        r.orderTap = placed && (await p.evaluate(() => !document.querySelectorAll(".ord-s").length)) && r.orderTap !== false;
        for (const k of how.order) await p.click(`.ord-p[data-k="${k}"]`);
      }
      if (kind === "essay" && how.text) await p.fill("#qzEssay", how.text);
      if (kind === "mc" && q.p === "bang" && !shots.has("doan-doc")) { shots.add("doan-doc"); await check("đoạn đọc"); await snap("doan-doc"); }
      await p.click("#qzGo");
      if (kind === "essay") { for (let j = 0; j < how.essay.length; j++) await p.click(`.rubric .opt[data-j="${j}"][data-v="${how.essay[j]}"]`); pk.push(await p.textContent(".rb-sum")); }
      const name = { tf4: q.svg ? "dung-sai-4-y" : "", num: q.svg ? "tra-loi-so" : "", match: "noi-cot-cham", order: q.p ? "sap-xep-cham" : "", essay: how.text ? "tu-luan" : "", mc: q.svg ? "hinh" : "" }[kind];
      await check("câu " + kind + " sau khi kiểm tra");
      if (name && !shots.has(name)) { shots.add(name); await snap(name); }
      if (name === "dung-sai-4-y") r.svgColor = await p.evaluate(() => { // màu hình theo token của chế độ đang dùng
        const t = document.createElement("i"); t.style.color = "var(--acc)"; document.body.append(t); const acc = getComputedStyle(t).color; t.remove();
        return getComputedStyle(document.querySelector(".qfig rect")).stroke === acc && document.querySelector(".qfig svg").getAttribute("role") === "img";
      });
      await p.click("#qzGo");
    }
    await p.waitForSelector(".score");
    // các câu cùng đoạn đọc đứng liền nhau, theo thứ tự trong đề
    const runs = seq.filter((x, i) => x && x !== seq[i - 1]);
    r.grouped = runs.length === 2 && new Set(runs).size === 2 && r.collapse && r.stayClosed;
    const res1 = await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).map((x) => ({ mode: x.mode, r: x.r, t: x.t, subject: x.subject })));
    r.practice = res1.length === 2 && res1.some((x) => x.mode === "practice" && x.r === 8.75 && x.t === 13 && x.subject === "Thử nghiệm") && res1.some((x) => x.mode === "self" && x.r === 24 && x.t === 28);
    r.rubric = pk.length === 2 && pk.every((t) => /Tự chấm: (2\/2|4\/5) điểm/.test(t));
    r.resultScreen = await p.evaluate(() => {
      const t = document.querySelector("#view").textContent.replace(/\s+/g, " ");
      return /8,75\/13 câu đúng/.test(t) && document.querySelector(".score").textContent.startsWith("6,75") && /Theo mức độ/.test(t)
        && [...document.querySelectorAll("#qzLv .ubreak > span:first-child, #qzLv .ubreak > span:nth-child(3n+1)")].map((x) => x.textContent).join() === "Biết,Hiểu,Vận dụng"
        && /Đã lưu điểm tự chấm: 6\/7 điểm/.test(t) && /được 0,25\/1 điểm/.test(t) && /được 0,5\/1 điểm/.test(t);
    });
    await check("kết quả ôn luyện"); await snap("ket-qua");
    // làm như thi: bỏ qua mọi câu trừ một câu đúng/sai 4 ý (đúng hết) và hai câu tự luận; tự chấm sau khi nộp
    await p.goto(BASE + "/#/home"); await p.goto(BASE + "/#/quiz/" + BANK); await p.waitForSelector("#qExam"); await p.click("#qExam");
    for (let i = 0; i < 20 && !(await p.$("#qzRecap, #qzSelf, .score")); i++) {
      const head = (await p.textContent(".qcard .qtext")).trim(), q = Q.find((x) => head.startsWith(x.q.slice(0, 12)));
      if (q.type === "essay") await p.click("#qzGo");
      else if (q.type === "tf4" && q.svg) { for (let k = 0; k < 4; k++) await p.click(`.tf4 .opt[data-i="${k}"][data-v="${q.a[k] ? 1 : 0}"]`); await p.click("#qzGo"); }
      else await p.click("#qzSkip");
    }
    await endRecap(p); await p.waitForSelector("#qzSelfSave");
    await p.click("#qzSelfSave"); r.needPick = /Chọn mức cho từng ý/.test(await p.textContent("#qzSelfMsg"));
    const rows = await p.$$eval("#qzSelf .rubric", (x) => x.map((b) => b.querySelectorAll(".rb-row").length));
    for (let k = 0; k < rows.length; k++) for (let j = 0; j < rows[k]; j++) await p.click(`#qzSelf .rubric >> nth=${k} >> .opt[data-j="${j}"] >> nth=-1`);
    await check("tự chấm sau khi nộp"); await snapEl("#qzSelf", "tu-cham-sau-khi-nop"); // trang dài (các câu bỏ qua): chụp phần tự chấm
    await p.click("#qzSelfSave");
    r.examSelf = /Đã lưu điểm tự chấm: 7\/7 điểm/.test(await p.textContent("#qzSelfArea")) && (await p.$$eval("#qzSelf .rubric .opt", (b) => b.every((x) => x.disabled)));
    const res2 = await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).map((x) => [x.mode, x.r, x.t].join(":")));
    r.exam = res2.length === 4 && res2.includes("exam:1:13") && res2.includes("self:28:28");
    await p.goto(BASE + "/#/results"); await p.waitForSelector(".stats"); // UX1: ba ô số liệu ở tab Kết quả
    // kết quả gần đây chỉ còn ở tab Kết quả (Phiên UX22 bỏ mục Kết quả gần đây ở Hôm nay)
    r.recent = await p.evaluate(() => /tự luận tự chấm/.test(document.querySelector("#allResults").textContent) && /7\/7 điểm/.test(document.querySelector("#allResults").textContent));
    r.avg = (await p.textContent(".stats .stat:nth-child(2) b")).trim() === "3,75"; // (8,75 + 1) / 26 câu, tự luận không tính
    // phụ huynh (quản trị) xem báo cáo tuần của Na: tự luận ghi riêng
    await p.goto(BASE + "/#/account"); await p.click("#logout"); await p.waitForTimeout(200);
    await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForTimeout(400);
    await p.goto(BASE + "/#/report/" + ids.Na); await p.waitForSelector(".report");
    r.report = await p.evaluate(() => {
      const t = (s) => (document.querySelector(s) || {}).textContent || "";
      return t("#rpCount") === "2" && /9,75\/26 câu đúng/.test(t("#rpSubjects")) && document.querySelectorAll("#rpSelf .item").length === 2
        && /6\/7 điểm/.test(t("#rpSelf")) && /7\/7 điểm/.test(t("#rpSelf")) && !/tự chấm/.test([...document.querySelectorAll(".sec")].find((x) => /Bài đã làm trong tuần/.test(x.textContent)).textContent);
    });
    await check("báo cáo tuần có tự luận"); await snapEl("#rpSelf", "bao-cao-tu-luan");
    // bộ lọc hình, chạy với trình phân tích HTML thật: không còn mã chạy, link ngoài; màu theo token
    if (scheme === "light") {
      r.svgSafe = await p.evaluate(async () => {
        const el = document.createElement("div"); document.body.append(el);
        Quiz.run(el, { title: "Thử", questions: [{ type: "mc", q: "Hình?", o: ["a", "b"], svg: '<svg viewBox="0 0 10 10" onload="window.__x=1"><script>window.__x=2</script><circle cx="5" cy="5" r="4" onmouseover="window.__x=3" fill="acc"/><image href="x" onerror="window.__x=4"/><foreignObject><img src="x" onerror="window.__x=5"/></foreignObject><a href="javascript:window.__x=6"><text x="1" y="5">A</text></a></svg>' }] }, { mode: "practice" });
        await new Promise((ok) => setTimeout(ok, 300));
        const nodes = [...el.querySelectorAll(".qfig *")], circle = el.querySelector(".qfig circle");
        const out = { x: window.__x, circle: !!circle, fill: circle && getComputedStyle(circle).fill, acc: getComputedStyle(document.documentElement).getPropertyValue("--acc").trim(),
          bad: nodes.filter((n) => [...n.attributes].some((a) => /^on|href/i.test(a.name)) || !/^(svg|circle|title)$/.test(n.tagName)).map((n) => n.tagName) };
        el.remove(); return out;
      });
      r.svgSafe = !r.svgSafe.x && r.svgSafe.circle && !r.svgSafe.bad.length && r.svgSafe.fill === "rgb(9, 76, 91)" && r.svgSafe.acc === "#094c5b" ? true : JSON.stringify(r.svgSafe);
    }
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau để xem nhanh (tests/screenshots/dang-cau/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    const names = [...new Set(fs.readdirSync(OUTK2).filter((f) => /-light\.png$/.test(f)).map((f) => f.replace("-light.png", "")))].sort();
    for (const n of names) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTK2}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTK2}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  const k2OK = !k2.problems.length && ["light", "dark"].every((sc) => Object.values(k2[sc]).every((v) => v === true)) && bankImportOK;
  console.log("K2:", k2.light, k2.dark, "problems:", k2.problems, "bank import:", bankImportOK);

  step("practice buttons named by exam (L18)");
  // 1/4/2027: giữa kì I, cuối kì I, giữa kì II đã qua nên đề lớp 4 dồn vào nhóm "Đề khác" (bên "Làm đề như thi", Phiên UX23a); kì cuối năm
  // chỉ gắn Đề 2, Đề 3 Toán cuối kì I; thêm một đề tên tự đặt dài (nút xuống dòng, không tràn ngang ở 360px). Hàng Toán của "Đề khác": nút
  // ghi kèm tên kì ("Cuối kì I · Đề 1"), mọi nút "… · Đề trộn" (đề ngẫu nhiên, K3; tên hiển thị của Phiên UX23a) đứng sau đề cố định (cuối
  // hàng, UX22), xếp theo tên, có đủ đề ngẫu nhiên cuối kì I và giữa kì II (đề Toán 4 thêm sau này cũng ở nhóm này).
  const lc = await newContext({ storageState: state, viewport: { width: 360, height: 740 } });
  await localConfig(lc); watchOut(lc);
  const lp = await lc.newPage(); lp.on("pageerror", (e) => errs.push("pageerror L18: " + e.message));
  await lp.clock.install({ time: new Date("2027-04-01T08:00:00") });
  await lp.goto(BASE + "/");
  await lp.evaluate(() => {
    const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
    d.events.find((e) => e.id === "ck2-l4").banks = ["toan4-ck1-de2", "toan4-ck1-de3"];
    d.banks.push(Object.assign(JSON.parse(JSON.stringify(d.banks[0])), { id: "b-dai", title: "Đề ôn tập tổng hợp cuối năm của cô Lan cho cả lớp 4A", subject: "Toán", grade: 4 }));
    localStorage.setItem("ontap_db_v1", JSON.stringify(d));
  });
  await lp.reload(); await lp.click(`.tile[data-u="${ids.Bin}"]`); await lp.fill("#pinIn", PINS.Bin); await lp.waitForTimeout(400);
  await lp.goto(BASE + "/#/practice?cach=thi"); await lp.waitForSelector("#allPractice"); // UX1: mọi bài ôn ở tab Bài ôn; đề ở bên "Làm đề như thi" (UX23a)
  await lp.evaluate(() => document.querySelectorAll("details.grp").forEach((d) => (d.open = true)));
  const l18 = await lp.evaluate(() => {
    const row = (g, sub) => { const r = g && [...g.querySelectorAll(".subj")].find((x) => x.querySelector("b").textContent === sub); return r ? [...r.querySelectorAll(".des a")].map((a) => a.textContent.replace(/^✓/, "").replace(/\s+/g, " ")) : []; }; // ✓: đề đã làm (UX9); "Đề 1" có khoảng trắng không ngắt (UX22, UX23a)
    const grps = [...document.querySelectorAll("#allPractice details.grp")], other = grps.find((g) => !g.dataset.grp), ck2 = grps.find((g) => g.dataset.grp === "ck2-l4");
    const btns = [...document.querySelectorAll("#allPractice .des a")];
    return { today: new Date().toLocaleDateString("vi"), toan: row(other, "Toán"), tv: row(other, "Tiếng Việt"), ck2: row(ck2, "Toán"),
      aria: btns.map((a) => a.getAttribute("aria-label")), wide: document.documentElement.scrollWidth,
      fits: btns.every((a) => { const r = a.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }) };
  });
  await lp.screenshot({ path: OUT + "18-de-theo-ki.png", fullPage: true });
  await lc.close();
  console.log("L18:", l18);
  const l18rnd = l18.toan.filter((x) => / · Đề trộn$/.test(x)); // Đề trộn (đề ngẫu nhiên, K3) cuối hàng (UX22), xếp theo tên, ghi kì khi nhiều kì
  const labelsOK = l18.today === "1/4/2027" && ["Cuối kì I · Đề 1", "Giữa kì II · Đề 1", "Giữa kì II · Đề 2", "Đề ôn tập tổng hợp cuối năm của cô Lan cho cả lớp 4A"].every((x) => l18.toan.includes(x))
    && l18rnd.length > 1 && l18.toan.slice(-l18rnd.length).join() === l18rnd.join() && l18rnd.join() === l18rnd.slice().sort((a, b) => a.localeCompare(b, "vi", { numeric: true })).join()
    && ["Cuối kì I · Đề trộn", "Giữa kì II · Đề trộn"].every((x) => l18rnd.includes(x))
    && !l18.toan.some((x) => /^Đề \d+$|^Đề trộn$|Đề ngẫu nhiên|Bài ôn|Ôn tổng hợp/.test(x)) && l18.tv.includes("Cuối kì I · Đề 2") && l18.tv.includes("Giữa kì II · Đề 1") && l18.ck2.join() === "Đề 2,Đề 3"
    && l18.aria.includes("Toán 4 · Giữa kì II · Đề 1") && l18.aria.includes("Toán 4 · Cuối kì I · Đề 3") && l18.wide <= 360 && l18.fits;

  step("after K3 review (9e): L22, L24, L25, L26");
  /* Ngày giả lập 21/12/2026: kì cuối kì I lớp 6 bắt đầu, giữa kì I lớp 6 đã qua; cuối kì I lớp 4 còn một tuần. Kì ck1-l4 gắn
     lại đủ đề như lịch mặc định (bước "new seed banks" đã bỏ gắn một đề).
     Tab Bài ôn đọc ở bên "Làm đề như thi" (Phiên UX23a).
     L22: học sinh lớp 4, hàng "Tin học" và hàng "Công nghệ" của kì cuối kì I (hai môn từ Phiên 9ad, L58; trước đó một hàng "Tin học và
     Công nghệ") đều có các nút "Đề 1", "Đề 2", "Đề trộn" (tên hiển thị "Đề N", đề ngẫu nhiên "Đề trộn" cuối hàng: Phiên UX23a; Đề 2 và đề
     ngẫu nhiên thêm ở Phiên N3b).
     L24: học sinh lớp 6, hàng Tiếng Anh của nhóm "Đề khác" (đề giữa kì I đã qua) ghi "Giữa kì I · Đề 1", "Giữa kì I · Đề 2",
     "Giữa kì I · Đề trộn" (Đề trộn cuối hàng; Đề 2 và đề ngẫu nhiên giữa kì I thêm ở Phiên N25b); nhóm cuối kì I vẫn ghi chữ ngắn "Đề 1",
     "Đề 2", "Đề trộn" (Đề 2 và đề ngẫu nhiên thêm ở Phiên N5); aria-label vẫn là tên đầy đủ; đề thử nghiệm (tên tự đặt) ghi nguyên tên.
     L25: kì cuối kì I lớp 4 (1 bài IOE, 15 đề cố định, 7 đề ngẫu nhiên; Phiên N3b thêm Đề 2 và đề ngẫu nhiên của Tiếng Anh,
     Tin học và Công nghệ; Phiên N3 thêm Đề 2 và đề ngẫu nhiên của Khoa học, Lịch sử và Địa lí; Phiên 9ad tách đề Tin học và Công nghệ
     thành đề Tin học, đề Công nghệ: 13 đề thành 15 đề) ghi "15 đề" ở đầu nhóm của bên "Làm đề như
     thi" (đề ngẫu nhiên không tính; Phiên UX23a) và "… chủ đề · 15 đề" ở nhãn thẻ kì thi ở trang Lịch thi (Phiên UX23c, X69: đếm như tab
     Bài ôn, trước đó "13 bài ôn"; bài ôn IOE là phần tự chọn, không tính từ Phiên 9aa, L54; thẻ kì thi và link "Tất cả bài ôn cho kì này" ở
     trang "Hôm nay" đã bỏ ở Phiên UX22).
     L26: tên đề ở màn mở đề toan6-ck1-ngau-nhien (h1 và dòng nhãn), nhãn trên thẻ câu hỏi, tên kì thi trên thẻ kì thi và đầu nhóm
     có khoảng trắng không ngắt (U+00A0) trước mỗi dấu "·"; aria-label của nút đề vẫn là khoảng trắng thường. */
  const nc = await newContext({ storageState: state, viewport: { width: 360, height: 740 } });
  await localConfig(nc); watchOut(nc);
  const np = await nc.newPage(); np.on("pageerror", (e) => errs.push("pageerror 9e: " + e.message));
  await np.clock.install({ time: new Date("2026-12-21T08:00:00") });
  await np.goto(BASE + "/");
  await np.evaluate(() => {
    const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
    d.events.find((e) => e.id === "ck1-l4").banks = window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l4").banks.slice();
    localStorage.setItem("ontap_db_v1", JSON.stringify(d));
  });
  const asStudent = async (name, pin) => { // vào trang chủ "Hôm nay" của một học sinh
    await np.evaluate(() => Store.setSession(null)); await np.goto(BASE + "/"); await np.reload();
    await np.click(`.tile[data-u="${ids[name]}"]`); await np.fill("#pinIn", pin); await np.waitForSelector("#today");
  };
  const toPractice = async () => { await np.goto(BASE + "/#/practice?cach=thi"); await np.waitForSelector("#allPractice"); await np.evaluate(() => document.querySelectorAll("details.grp").forEach((d) => (d.open = true))); }; // tab Bài ôn (UX1), mở mọi nhóm
  // chữ trên các nút đề của một hàng môn trong một nhóm (id kì thi; "" là nhóm "Đề khác")
  const rowOf = (id, sub) => np.evaluate(([id, sub]) => {
    const g = document.querySelector(id ? `#allPractice details.grp[data-grp="${id}"]` : "#allPractice details.grp:not([data-grp])");
    const r = g && [...g.querySelectorAll(".subj")].find((x) => x.querySelector("b").textContent === sub);
    return r ? [...r.querySelectorAll(".des a")].map((a) => a.textContent.replace(/^✓/, "").replace(/\s+/g, " ")) : []; // ✓: đề đã làm (UX9); "Đề 1" có khoảng trắng không ngắt (UX22, UX23a)
  }, [id, sub]);
  const f9e = {};
  await asStudent("Bin", PINS.Bin);
  const textOf = (sel) => np.evaluate((sel) => [...document.querySelectorAll(sel)].map((x) => x.textContent.replace(/\s+/g, " ").trim()).join("|"), sel);
  f9e.l4 = { today: await np.evaluate(() => new Date().toLocaleDateString("vi")) };
  await toPractice();
  Object.assign(f9e.l4, { tin: await rowOf("ck1-l4", "Tin học"), cn: await rowOf("ck1-l4", "Công nghệ"), tincn: await rowOf("ck1-l4", "Tin học và Công nghệ"), grpHead: await textOf('#allPractice details.grp[data-grp="ck1-l4"] summary .small') });
  await np.goto(BASE + "/#/calendar"); await np.waitForSelector(".timeline");
  f9e.l4.calTags = await textOf('.ev[data-ev="ck1-l4"] .tag');
  await toPractice();
  await np.screenshot({ path: OUT + "21-9e-lop4.png", fullPage: true });
  await asStudent("Na", "4444");
  const rawOf = (sel) => np.$eval(sel, (x) => x.textContent.replace(/[ \t\n]+/g, " ").trim()); // giữ U+00A0 (textOf gộp cả \s) để kiểm tra L26
  f9e.nb = { hero: await rawOf("#today h1") }; // tên bài gợi ý trên thẻ "Hôm nay" (có " · ")
  await toPractice();
  f9e.l6 = { taOther: await rowOf("", "Tiếng Anh"), taCk1: await rowOf("ck1-l6", "Tiếng Anh"), thu: await rowOf("", "Thử nghiệm"),
    aria: await np.$$eval('#allPractice details.grp:not([data-grp]) .des a', (a) => a.map((x) => x.getAttribute("aria-label"))) };
  f9e.nb.grp = await rawOf('#allPractice details.grp[data-grp="ck1-l6"] summary .small');
  await np.screenshot({ path: OUT + "21-9e-lop6.png", fullPage: true });
  await np.goto(BASE + "/#/quiz/toan6-ck1-ngau-nhien"); await np.waitForSelector("#qPractice");
  Object.assign(f9e.nb, { h1: await rawOf(".hero h1"), label: await rawOf(".hero .label") });
  await np.click("#qPractice"); f9e.nb.card = await rawOf(".qcard .label");
  await nc.close();
  console.log("9e:", JSON.stringify(f9e));
  const fix9eOK = f9e.l4.today === "21/12/2026" && f9e.l4.tin.join() === "Đề 1,Đề 2,Đề trộn" && f9e.l4.cn.join() === "Đề 1,Đề 2,Đề trộn" && !f9e.l4.tincn.length
    && / · 15 đề$/.test(f9e.l4.grpHead) && /\|\d+ chủ đề · 15 đề\|/.test("|" + f9e.l4.calTags + "|")
    && f9e.l6.taOther.join() === "Giữa kì I · Đề 1,Giữa kì I · Đề 2,Giữa kì I · Đề trộn" && f9e.l6.taCk1.join() === "Đề 1,Đề 2,Đề trộn" && f9e.l6.thu.join() === "Đề thử nghiệm · Các dạng câu mới"
    && f9e.l6.aria.some((x) => x.startsWith("Tiếng Anh 6 · Giữa kì I · Đề 1")) && !f9e.l6.aria.some((x) => /·.*·.*·/.test(x))
    && Object.values(f9e.nb).every((s) => /·/.test(s) && !/[^\u00a0]·/.test(s)) && f9e.nb.h1 === "Toán 6\u00a0· Cuối\u00a0kì\u00a0I\u00a0· Đề\u00a0trộn"; // tên kì giữ liền (Phiên UX24, X74)

  step("random exam by matrix (K3)");
  /* Đề ngẫu nhiên (mục có pool trong data/banks/index.js; tên hiển thị "Đề trộn", Phiên UX23a): hàng Toán của kì cuối kì I lớp 6 có
     nút "Đề trộn" sau Đề 1, Đề 2. Kho của toan6-ck1-ngau-nhien (Phiên N4) = câu riêng của pool + hai đề cố định, câu nào cũng có mức độ, ma trận
     [Biết, Hiểu, Vận dụng], đủ các dạng câu (có câu tự luận); số liệu mong đợi (số câu của kho, nguồn câu, ma trận, điểm, số câu
     chấm tự động) tính từ dữ liệu, không ghi cứng, nên thêm câu vào kho không phải sửa bước này. Na (chưa có kết quả) làm xong
     Đề 1 (đúng hết), rồi mở đề ngẫu nhiên (mở lại đến khi bộ rút có câu tự luận; mỗi lần mở là một lần rút, không ghi gì): màn
     đầu nói rõ số câu rút từ kho bao nhiêu câu (2 đề); kho gộp từ câu riêng và hai đề, mỗi câu ghi src, đề cố định không bị sửa;
     bộ rút đúng ma trận, không ghi chú; vì đã làm Đề 1 nên bộ rút chỉ lấy câu của Đề 1 ở ô (chủ đề, mức) không đủ câu khác. Làm
     ôn luyện, trả lời theo dữ liệu mọi dạng câu: câu chấm tự động đầu tiên sai hết (0 điểm), còn lại đúng hết (câu nào cũng được
     chấm đúng như dữ liệu), câu tự luận viết bài, xem gợi ý, không tự chấm → kết quả ghi refId là mã pool, môn Toán, (t − 1)/t
     với t là số câu chấm tự động (25 trừ số câu tự luận rút được), chủ đề sai; lịch sử câu (ontap_pool_v1) ghi cả 25 câu, câu
     sai đánh dấu, câu tự luận là đã làm, không sai. "Làm đề khác": bộ mới có câu vừa sai (hay sai) và ở mỗi ô của ma trận lấy
     câu chưa làm trước câu đã làm (câu tự luận vừa làm là câu đã làm: không được rút lại khi ô của nó còn câu chưa làm), không
     giống bộ cũ. Tab Kết quả: "Chủ đề hay sai", bài đã làm; báo cáo tuần tính đề ngẫu nhiên như đề thường; tab Ngân hàng đề
     ghi "rút ngẫu nhiên". Kho thiếu câu (pool giả thêm vào danh mục lúc chạy): màn đầu ghi chú lấy bù. Câu tự luận tự chấm trong
     lịch sử câu (một pool giả khác): xem chú thích ở chỗ đó. Mỗi màn hình kiểm tra 360px, cả từng câu của lượt đầu sau khi Kiểm tra. */
  const kc = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 });
  await localConfig(kc); watchOut(kc);
  const kp = await kc.newPage(); kp.on("pageerror", (e) => errs.push("pageerror K3: " + e.message)); kp.on("console", (m) => { if (m.type() === "error") errs.push("console K3: " + m.text()); });
  const k3 = { problems: [] }, POOL = "toan6-ck1-ngau-nhien", DE1 = "toan6-ck1-de1";
  const kcheck = async (label) => (await kp.evaluate(audit)).forEach((x) => k3.problems.push(`K3 · ${label}: ${x}`));
  const ksnap = async (n) => { await kp.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await kp.screenshot({ path: `${OUT}19-${n}.png`, fullPage: true }); };
  /* Câu đang hiện trên màn hình → câu trong kho: so chữ câu hỏi (bỏ chỗ trống và khoảng trắng); nhiều câu cùng lời dặn thì so thêm
     các ô (lựa chọn, ý, cột nối, ô sắp xếp) như bước TA1. Chữ trên màn hình gộp khoảng trắng trước khi so: khoảng trắng giữa các
     nhóm số là khoảng trắng không ngắt (nbNum, "4 512"). */
  const flatQ = (x) => String(x).replace(/___/g, "").replace(/\s+/g, "");
  const currentOn = async (pg, qs) => {
    const s = await pg.evaluate(() => ({ t: document.querySelector(".qcard .qtext").textContent, card: document.querySelector(".qcard").textContent }));
    const cands = qs.filter((q) => flatQ(q.q) === flatQ(s.t));
    return (cands.length > 1 ? cands.find((q) => [].concat(q.o || [], q.l || [], q.r || []).every((o) => flatQ(s.card).includes(flatQ(o)))) : cands[0]) || null;
  };
  const current = (qs) => currentOn(kp, qs);
  /* Trả lời câu đang hiện theo dữ liệu, mọi dạng câu, rồi bấm Kiểm tra (tự luận: Xem gợi ý). right = true: đúng hết; false: sai hết,
     0 điểm (trắc nghiệm, đúng/sai chọn ô sai; điền, số gõ số khác; đúng/sai 4 ý chọn ngược cả 4 ý; nối cột nối lệch mọi cặp; sắp xếp
     xếp ngược). Chữ trên nút so sau khi gộp khoảng trắng. Trả về false khi không tìm thấy ô cần chạm. */
  const answerOn = async (pg, q, right, go = true) => {
    const pick = (w) => pg.$$eval(".opts .opt", (bs, w) => { const b = bs.find((x) => x.lastElementChild.textContent.replace(/\s+/g, " ") === w); if (b) b.click(); return !!b; }, String(w).replace(/\s+/g, " "));
    const v = typeof q.ans === "number" ? q.ans : String(q.ans).split("/").reduce((a, b) => a / b);
    let ok = true;
    if (q.type === "mc") ok = await pick(right ? q.o[0] : q.o[1]);
    else if (q.type === "tf") ok = await pick(q.a === right ? "Đúng" : "Sai");
    else if (q.type === "fill") await pg.fill("#qzFill", right ? q.ans[0] : "không đúng");
    else if (q.type === "num") await pg.fill("#qzNum", right ? String(q.ans) : String(v + 1 + 2 * (q.tol || 0)));
    else if (q.type === "tf4") for (let k = 0; k < 4; k++) await pg.click(`.tf4 .opt[data-i="${k}"][data-v="${q.a[k] === right ? 1 : 0}"]`);
    else if (q.type === "match") for (let k = 0; k < q.l.length; k++) { await pg.click(`.mt-li[data-i="${k}"]`); await pg.click(`.mt-ri[data-r="${right ? k : (k + 1) % q.l.length}"]`); }
    else if (q.type === "order") for (let k = 0; k < q.o.length; k++) await pg.click(`.ord-p[data-k="${right ? k : q.o.length - 1 - k}"]`);
    else if (q.type === "essay") await pg.fill("#qzEssay", "Bài làm thử.");
    if (ok && go) await pg.click("#qzGo");
    return ok;
  };
  const answer = (q, right) => answerOn(kp, q, right);
  /* Bảng câu ở màn kết quả (#qzSheet, Phiên UX11, X42): nhãn; trạng thái từng ô (o: đúng, x: chưa đúng, d: tự luận, -: chưa làm); số ô
     mỗi hàng; chiều cao các ô; chú thích (bỏ dấu ✓ ✗); dòng nhắc; số câu ở "Câu cần xem lại"; bảng đứng ngay sau hàng nút "Ôn lại…" /
     "Làm lại…" (after). */
  const sheetOf = (pg) => pg.evaluate(() => {
    const s = document.querySelector("#qzSheet"); if (!s) return null;
    const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), cells = [...s.querySelectorAll(".qz-cells .qz-cell")], rows = {};
    cells.forEach((c) => { const t = Math.round(c.getBoundingClientRect().top); rows[t] = (rows[t] || 0) + 1; });
    const code = { ok: "o", bad: "x", done: "d", blank: "-" };
    return { label: f(s.querySelector(".label")), st: cells.map((c) => code[(c.className.match(/st-(\w+)/) || [])[1]] || "?").join(""), rows: Object.keys(rows).sort((a, b) => a - b).map((k) => rows[k]).join(),
      h: [...new Set(cells.map((c) => Math.round(c.getBoundingClientRect().height)))].join(), key: f(s.querySelector(".qz-key")).replace(/[✓✗]/g, ""), tap: f(s.querySelector(".qz-key + p")),
      review: document.querySelectorAll("#qzReview details.rv").length, after: !!(s.previousElementSibling && s.previousElementSibling.querySelector("#qzAgain")), peek: !!s.querySelector("#qzPeek[hidden]") };
  });
  /* Làm hết một lượt ôn luyện. wrong: câu chấm tự động đầu tiên (không lấy câu của Đề 1) trả lời sai, còn lại đúng; snap: chụp màn
     hình câu sai sau khi Kiểm tra; audit: kiểm tra 360px từng câu sau khi Kiểm tra. Ghi chỗ chấm khác dữ liệu. Trả về các câu đã gặp. */
  const playAll = async (qs, wrong, snap, audit360) => {
    const seen = [];
    let wrongQ = null;
    for (let i = 0; i < 40 && !(await kp.$(".score")); i++) {
      const q = await current(qs);
      if (!q) { k3.problems.push("K3: không nhận ra câu " + (await kp.textContent(".qcard .qtext")).slice(0, 50)); break; }
      seen.push(q);
      const bad = wrong && !wrongQ && q.type !== "essay" && q.src !== DE1;
      if (bad) wrongQ = q;
      if (!(await answer(q, !bad))) { k3.problems.push(`K3: không tìm thấy ô để trả lời câu ${q.q.slice(0, 50)}`); break; }
      if (q.type !== "essay" && !!(await kp.$("#qzFb .fb.ok")) !== !bad) k3.problems.push(`K3: câu ${q.q.slice(0, 50)} được chấm ${bad ? "đúng" : "sai"} khi trả lời ${bad ? "sai" : "đúng"} theo dữ liệu`);
      if (audit360) await kcheck(`câu ${q.type} ${q.topic}, sau khi Kiểm tra`);
      if (bad && snap) await ksnap(snap);
      await kp.click("#qzGo");
    }
    await kp.waitForSelector(".score"); return { seen, wrongQ };
  };
  await kp.goto(BASE + "/"); await kp.click(`.tile[data-u="${ids.Na}"]`); await kp.fill("#pinIn", "4444"); await kp.waitForSelector("#today");
  // tab Bài ôn, bên "Làm đề như thi": hàng Toán của kì cuối kì I lớp 6 ghi "Đề 1", "Đề 2", "Đề trộn" (Phiên UX23a): Đề trộn (đề ngẫu
  // nhiên) cuối hàng, nút nền nhạt (không phải nút vàng: chỉ bài chính của Hôm nay là nút vàng), vào thẳng lượt làm như thi (?cach=thi)
  await kp.goto(BASE + "/#/practice?cach=thi"); await kp.waitForSelector("#allPractice");
  k3.row = await kp.evaluate((id) => {
    const g = document.querySelector('#allPractice details.grp[data-grp="ck1-l6"]'), row = [...g.querySelectorAll(".subj")].find((x) => x.querySelector("b").textContent === "Toán"), a = [...row.querySelectorAll(".des a")], z = a[a.length - 1];
    return { labels: a.map((x) => x.textContent.replace(/^✓/, "").replace(/\s+/g, " ")).join(), last: z.getAttribute("href") === "#/quiz/" + id + "?cach=thi" && z.classList.contains("rnd") && !z.classList.contains("main"), aria: z.getAttribute("aria-label"), info: row.querySelector(".small").textContent };
  }, POOL);
  await kcheck("tab Bài ôn có nút Đề trộn");
  // Đề 1: làm đúng hết (có câu trả lời bằng số)
  await kp.goto(BASE + "/#/quiz/" + DE1); await kp.waitForSelector("#qPractice");
  const QS = await kp.evaluate((id) => Store.bank(id).questions, DE1);
  await kp.click("#qPractice"); await playAll(QS, false);
  k3.de1 = await kp.evaluate((id) => { const r = Store.resultsFor(Store.sessionUser().id); return r.length === 1 && r[0].refId === id && r[0].r === 25 && r[0].t === 25; }, DE1);
  // đề ngẫu nhiên: màn đầu, kho câu, ma trận (số mong đợi tính từ danh mục và file câu hỏi)
  await kp.goto(BASE + "/#/quiz/" + POOL); await kp.waitForSelector("#qPractice");
  // lượt 1 cần có câu tự luận (câu tự luận đã làm không được rút lại ở lượt 2): mở lại đề đến khi màn đầu ghi số câu tự luận
  const essayDrawn = async () => /\(\d+ câu tự luận tự chấm\)/.test(await kp.textContent(".hero"));
  for (let i = 0; i < 30 && !(await essayDrawn()); i++) { await kp.goto(BASE + "/#/home"); await kp.waitForSelector("#today"); await kp.goto(BASE + "/#/quiz/" + POOL); await kp.waitForSelector("#qPractice"); }
  k3.intro = (await kp.textContent(".hero")).replace(/\s+/g, " ");
  k3.noNotes = !(await kp.$("#qNotes"));
  await kcheck("đề ngẫu nhiên, màn đầu"); await ksnap("de-ngau-nhien");
  k3.kho = await kp.evaluate(({ POOL, DE1 }) => {
    const b = Store.bank(POOL), d = Quiz.draw(b), cnt = {}, own = (window.ONTAP_SEED_QUESTIONS[POOL] || { questions: [] }).questions.length;
    d.questions.forEach((q) => ((cnt[q.topic] = cnt[q.topic] || [0, 0, 0])[q.lv - 1]++));
    const keys = d.questions.map(Quiz.key), m = b.pool.matrix;
    return { n: d.questions.length, want: b.n, kho: b.questions.length, khoWant: own + b.pool.from.reduce((a, id) => a + Store.bank(id).questions.length, 0), own, from: b.pool.from.length,
      srcs: [...new Set(b.questions.map((q) => q.src))].join() === [POOL].concat(b.pool.from).join(), matrix: Object.keys(m).every((t) => JSON.stringify(cnt[t] || [0, 0, 0]) === JSON.stringify(m[t])) && Object.keys(cnt).every((t) => t in m),
      uniq: new Set(keys).size === keys.length, notes: d.notes.length, fixedN: Store.bank(DE1).questions.length, fixedClean: !("src" in Store.bank(DE1).questions[0]), label: document.querySelector(".hero .label").textContent.replace(/\s+/g, " ") };
  }, { POOL, DE1 });
  const PQ = await kp.evaluate((id) => Store.bank(id).questions, POOL), MATRIX = await kp.evaluate((id) => Store.bank(id).pool.matrix, POOL);
  const cellOf = (q) => q.topic + "|" + q.lv, CELLS = Object.entries(MATRIX).flatMap(([t, v]) => v.map((n, i) => [t + "|" + (i + 1), n]).filter(([, n]) => n > 0));
  const inCell = (c, list) => list.filter((q) => cellOf(q) === c);
  // lượt 1: câu chấm tự động đầu tiên sai, còn lại đúng; câu tự luận xem gợi ý, không tự chấm
  await kp.click("#qPractice");
  const { seen: run1, wrongQ } = await playAll(PQ, true, "de-ngau-nhien-cau-sai", true);
  const auto1 = run1.filter((q) => q.type !== "essay"), t1 = auto1.length, e1 = run1.length - t1, d10 = (r, t) => String(Math.round((r / t) * 40) / 4).replace(".", ",");
  k3.run1 = { n: run1.length, essays: e1, de1: run1.filter((q) => q.src === DE1).length, score: (await kp.textContent(".score")).trim(), again: (await kp.textContent("#qzAgain")).trim(),
    de1Want: CELLS.reduce((a, [c, n]) => a + Math.max(0, n - inCell(c, PQ).filter((q) => q.src !== DE1).length), 0), wrong: !!wrongQ };
  await kcheck("kết quả đề ngẫu nhiên");
  const ess1 = run1.filter((q) => q.type === "essay");
  k3.saved = !wrongQ ? {} : await kp.evaluate(({ POOL, key, ess1 }) => {
    const u = Store.sessionUser(), r = Store.resultsFor(u.id)[0], h = JSON.parse(localStorage.getItem("ontap_pool_v1"))[u.id + "|" + POOL] || {};
    return { refId: r.refId, subject: r.subject, label: r.label, r: r.r, t: r.t, wrong: (r.wrongTopics || []).length, histN: Object.keys(h).length, histWrong: JSON.stringify(h[key]), histRight: Object.values(h).filter((x) => x[0] === 1 && x[1] === 0).length,
      histEssays: ess1.map((q) => JSON.stringify(h[Quiz.key(q)])).join(" ") };
  }, { POOL, key: await kp.evaluate((q) => Quiz.key(q), wrongQ), ess1 });
  // lượt 2 ("Làm đề khác"): bộ mới, bỏ qua từng câu để xem đủ 25 câu
  await kp.click("#qzAgain"); await kp.waitForSelector(".qcard");
  const run2 = [];
  for (let i = 0; i < 25; i++) { const q = await current(PQ); if (!q) break; run2.push(q); if (i < 24) { await kp.click("#qzSkip"); } }
  /* Ở mỗi ô (chủ đề, mức) của ma trận, bộ rút lấy câu theo thứ tự: câu vừa sai; câu chưa làm (không có ở lượt 1, không phải câu của
     Đề 1); rồi mới tới câu đã làm (lượt 1, kể cả câu tự luận đã xem gợi ý; Đề 1). Ô nào cũng chỉ lấy câu đã làm khi hết câu chưa làm.
     Riêng câu tự luận của lượt 1: ô của câu đó còn đủ câu vừa sai và câu chưa làm cho số câu ô rút (roomy) thì không được rút lại. */
  const undone = (q) => q !== wrongQ && q.src !== DE1 && !run1.includes(q);
  const roomy = (q) => inCell(cellOf(q), PQ).filter((x) => x === wrongQ || undone(x)).length >= CELLS.find(([c]) => c === cellOf(q))[1];
  k3.run2 = { n: run2.length, hasWrong: run2.includes(wrongQ), differs: run2.some((q) => !run1.includes(q)), fresh: run2.filter(undone).length,
    cellsOK: CELLS.every(([c, n]) => inCell(c, run2).length === n && inCell(c, run2).filter((q) => q !== wrongQ && !undone(q)).length === Math.max(0, n - inCell(c, wrongQ ? [wrongQ] : []).length - inCell(c, PQ).filter(undone).length)),
    essays: { n: ess1.length, roomy: ess1.filter(roomy).length, again: ess1.filter((q) => roomy(q) && run2.includes(q)).length } };
  await kp.click("#qzExit"); k3.exitAsk = (await kp.textContent("#qzFb")).replace(/\s+/g, " "); // bỏ qua hết: chưa trả lời câu nào
  await kp.click("#qzYes"); await kp.waitForTimeout(300);
  k3.home = await kp.evaluate(() => ({ hash: location.hash, n: Store.resultsFor(Store.sessionUser().id).length }));
  await kp.goto(BASE + "/#/results"); await kp.waitForSelector("#allResults"); // chủ đề hay sai, bài đã làm ở tab Kết quả (UX1; UX22 bỏ kết quả gần đây ở Hôm nay)
  k3.home.recent = await kp.evaluate(() => document.querySelector("#allResults").textContent.replace(/\s+/g, " "));
  k3.home.weak = await kp.evaluate(() => [...document.querySelectorAll("#weakTopics .topic-row")].map((t) => [t.querySelector("b").textContent, t.querySelector(".muted").textContent.replace(/\s+/g, " "), t.querySelector("a.btn") ? t.querySelector("a.btn").textContent : ""].join(" · ")).join("|")); // dòng chủ đề hay sai (UX14)
  /* kho thiếu câu: pool giả rút số câu mức Vận dụng của chủ đề "Hình phẳng" nhiều hơn số câu chủ đề đó có trong kho (kho chỉ có câu
     mức Biết của chủ đề này) → màn đầu ghi chú lấy bù mức khác, rồi lấy từ chủ đề khác */
  const HP = PQ.filter((q) => q.topic === "Hình phẳng"), LVN = ["", "Biết", "Hiểu", "Vận dụng"];
  const hpLv = [...new Set(HP.map((q) => q.lv).sort((a, b) => Math.abs(3 - a) - Math.abs(3 - b)))].map((l) => "mức " + LVN[l]).join(", ");
  k3.shortWant = { notes: `Kho còn thiếu câu, lần này: Hình phẳng: thiếu ${HP.length} câu mức Vận dụng, lấy bù ${hpLv}; Hình phẳng: thiếu 1 câu, lấy từ chủ đề khác.`, n: `Câu 1/${HP.length + 1}`, noV: HP.length > 0 && !HP.some((q) => q.lv === 3) };
  k3.short = await kp.evaluate(([POOL, k]) => {
    const b = Store.bank(POOL);
    window.ONTAP_SEED_BANKS.push({ id: "thu-pool", title: "Toán 6 · Thử · Đề ngẫu nhiên", grade: 6, subject: "Toán", minutes: 10, n: k, file: "6-toan.js", pool: { matrix: { "Hình phẳng": [0, 0, k] } }, note: "", questions: b.questions });
    return true;
  }, [POOL, HP.length + 1]);
  await kp.goto(BASE + "/#/quiz/thu-pool"); await kp.waitForSelector("#qPractice");
  k3.notes = (await kp.textContent("#qNotes").catch(() => "")).replace(/\s+/g, " ");
  await kcheck("đề ngẫu nhiên, kho thiếu câu"); await ksnap("de-ngau-nhien-thieu-cau");
  await kp.click("#qPractice"); k3.shortN = await kp.$eval("#qzProg", (c) => c.textContent);
  await kp.evaluate(() => window.ONTAP_SEED_BANKS.pop());
  /* Câu tự luận tự chấm trong lịch sử câu: pool giả (thêm vào danh mục lúc chạy) gồm hai câu tự luận của kho, chép sang một chủ đề
     riêng. Ôn luyện, mỗi lần rút 1 câu (bộ rút chỉ chọn giữa hai câu): câu rút được (A) xem gợi ý, tự chấm đủ điểm → lịch sử [1, 0]
     (đã làm, không sai); "Làm đề khác" rút câu kia (B, chưa làm), không rút lại A. B tự chấm 0 điểm (dưới một nửa) → [1, 1] (sai);
     "Làm đề khác" rút lại B. Làm như thi, rút cả hai câu: trả lời B, bỏ qua A, nộp → B ghi một lần làm ngay lúc nộp, chưa tự chấm nên
     không sai ([2, 1]), A bỏ qua chưa ghi gì; tự chấm A đủ điểm (có thể đã làm ra giấy), B 0 điểm, bấm "Lưu điểm tự chấm" → A thêm
     một lần làm ([2, 0]), B chỉ thêm lần sai ([2, 2]). Lượt nào cũng chỉ có câu tự luận (không có phần chấm tự động để lưu); điểm tự
     chấm vẫn lưu như cũ (phần tư điểm). */
  const ES = PQ.filter((q) => q.type === "essay").slice(0, 2).map(({ src, ...q }) => Object.assign(q, { topic: "Thử tự luận", lv: 3 }));
  const fakeE = (k) => kp.evaluate(([qs, k]) => { const all = window.ONTAP_SEED_BANKS, i = all.findIndex((b) => b.id === "thu-tu-luan"); if (i >= 0) all.splice(i, 1); if (k) all.push({ id: "thu-tu-luan", title: "Toán 6 · Thử tự luận · Đề ngẫu nhiên", grade: 6, subject: "Toán", minutes: 10, n: k, file: "6-toan.js", pool: { matrix: { "Thử tự luận": [0, 0, k] } }, note: "", questions: qs }); }, [ES, k]);
  const eHist = (list) => kp.evaluate((list) => { const h = JSON.parse(localStorage.getItem("ontap_pool_v1") || "{}")[Store.sessionUser().id + "|thu-tu-luan"] || {}; return list.map((q) => JSON.stringify(h[Quiz.key(q)] || null)).join(" "); }, list);
  // tự chấm: đủ điểm (full) chọn mức cuối của mỗi ý, 0 điểm chọn "Chưa có"; ở màn kết quả khi làm như thi chọn theo từng câu (chữ câu hỏi)
  const selfMark = (full) => kp.$$eval("#qzFb .rubric .rb-b", (rows, full) => rows.forEach((r) => (full ? r.lastElementChild : r.firstElementChild).click()), full);
  const selfMarkEach = (fullQ) => kp.evaluate((fullQ) => document.querySelectorAll("#qzSelf .self-q").forEach((box) => {
    const full = box.querySelector("b").textContent.replace(/\s+/g, "") === fullQ;
    box.querySelectorAll(".rubric .rb-b").forEach((r) => (full ? r.lastElementChild : r.firstElementChild).click());
  }), fullQ.replace(/\s+/g, ""));
  const practiceOne = async (full) => { await kp.fill("#qzEssay", "Bài làm thử."); await kp.click("#qzGo"); await selfMark(full); await kp.click("#qzGo"); await kp.waitForSelector("#qzSelf"); };
  k3.essay = {};
  await fakeE(1); await kp.goto(BASE + "/#/quiz/thu-tu-luan"); await kp.click("#qPractice");
  const eA = await current(ES), eB = ES.find((q) => q !== eA), eMax = (q) => q.rubric.reduce((a, c) => a + c.p, 0) * 4;
  await practiceOne(true); k3.essay.a = await eHist([eA, eB]);
  await kp.click("#qzAgain"); await kp.waitForSelector("#qzEssay"); k3.essay.next = (await current(ES)) === eB;
  await practiceOne(false); k3.essay.b = await eHist([eA, eB]);
  await kp.click("#qzAgain"); await kp.waitForSelector("#qzEssay"); k3.essay.again = (await current(ES)) === eB;
  await kp.click("#qzExit"); await kp.click("#qzYes"); await kp.waitForSelector("#today");
  await fakeE(2); await kp.goto(BASE + "/#/quiz/thu-tu-luan"); await kp.click("#qExam");
  for (let i = 0; i < 2; i++) { if ((await current(ES)) === eB) { await kp.fill("#qzEssay", "Bài làm thử."); await kp.click("#qzGo"); } else await kp.click("#qzSkip"); }
  await endRecap(kp); await kp.waitForSelector("#qzSelfSave"); k3.essay.submit = await eHist([eA, eB]);
  await selfMarkEach(eA.q); await kp.click("#qzSelfSave"); await kp.waitForSelector("#qzSelfArea .fb.ok"); k3.essay.late = await eHist([eA, eB]);
  k3.essay.saved = await kp.evaluate(() => Store.resultsFor(Store.sessionUser().id).filter((r) => r.refId === "thu-tu-luan").map((r) => `${r.mode}:${r.r}/${r.t}`).sort().join(" "));
  k3.essayWant = [`self:${eMax(eA)}/${eMax(eA)}`, `self:0/${eMax(eB)}`, `self:${eMax(eA)}/${eMax(eA) + eMax(eB)}`].sort().join(" ");
  await fakeE(0);
  // phụ huynh (quản trị): báo cáo tuần của Na, tab Ngân hàng đề
  await kp.goto(BASE + "/#/account"); await kp.click("#switchWho, #logout"); await kp.waitForTimeout(200);
  await kp.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await kp.fill("#pinIn", PINS["Bố Minh"]); await kp.waitForTimeout(400);
  await kp.goto(BASE + "/#/report/" + ids.Na); await kp.waitForSelector(".report");
  k3.report = await kp.evaluate(() => ({ n: document.querySelector("#rpCount").textContent, subj: [...document.querySelectorAll("#rpSubjects .rp-sub")].map((x) => [...x.querySelectorAll(".row > b")].map((b) => b.textContent).join(" ") + " " + x.lastElementChild.textContent).join("|"),
    topics: document.querySelectorAll("#rpTopics .item").length, week: [...document.querySelectorAll(".sec")].find((x) => /Bài đã làm trong tuần/.test(x.textContent)).textContent.replace(/\s+/g, " ") }));
  await kcheck("báo cáo tuần có đề ngẫu nhiên");
  await kp.goto(BASE + "/#/admin/banks"); await kp.waitForTimeout(200);
  k3.adminRow = await kp.$eval(`a[href="#/quiz/${POOL}"] .small`, (x) => x.textContent); // tab Ngân hàng đề (UX7, X12): đề có sẵn theo tab khối, nhóm theo môn; dòng đề ghi số câu, số phút
  await kcheck("ngân hàng đề có đề ngẫu nhiên");
  await kc.close();
  console.log("K3:", k3);
  const k3Intro = new RegExp(`Mỗi lần một đề khác: ${k3.kho.want} câu rút từ ${k3.kho.khoWant} câu của các đề, câu bạn chưa gặp đứng trước${e1 ? ` \\(${e1} câu tự luận tự chấm\\)` : ""}\\.`);
  const k3OK = !k3.problems.length && k3.row.labels === "Đề 1,Đề 2,Đề trộn" && k3.row.last && k3.row.aria === "Toán 6 · Cuối kì I · Đề trộn" && k3.row.info === "Mỗi đề 25 câu, 45 phút"
    && k3.de1 && k3Intro.test(k3.intro) && k3.noNotes
    && k3.kho.n === k3.kho.want && k3.kho.kho === k3.kho.khoWant && k3.kho.own > 0 && k3.kho.srcs && k3.kho.matrix && k3.kho.uniq && k3.kho.notes === 0 && k3.kho.fixedN === 25 && k3.kho.fixedClean && k3.kho.label === "Lớp 6 · Toán · Đề trộn"
    && k3.run1.n === k3.kho.want && k3.run1.wrong && k3.run1.essays > 0 && k3.run1.de1 === k3.run1.de1Want && k3.run1.score === d10(t1 - 1, t1) + "/10" && k3.run1.again === "Làm đề khác"
    && k3.saved.refId === POOL && k3.saved.subject === "Toán" && k3.saved.label === "Toán 6 · Cuối kì I · Đề ngẫu nhiên" && k3.saved.r === t1 - 1 && k3.saved.t === t1 && k3.saved.wrong === 1
    && k3.saved.histN === k3.run1.n && k3.saved.histWrong === "[1,1]" && k3.saved.histRight === k3.run1.n - 1 && k3.saved.histEssays === ess1.map(() => "[1,0]").join(" ")
    && k3.run2.n === k3.kho.want && k3.run2.hasWrong && k3.run2.cellsOK && k3.run2.differs && /Thoát đề\?/.test(k3.exitAsk)
    && k3.run2.essays.roomy > 0 && k3.run2.essays.again === 0
    && k3.essay.a === "[1,0] null" && k3.essay.next && k3.essay.b === "[1,0] [1,1]" && k3.essay.again
    && k3.essay.submit === "[1,0] [2,1]" && k3.essay.late === "[2,0] [2,2]" && k3.essay.saved === k3.essayWant
    && k3.home.hash === "#/home" && k3.home.weak === wrongQ.topic + " · Toán · 1 câu sai · Ôn 10 câu" && /Toán 6 · Cuối kì I · Đề trộn/.test(k3.home.recent) && k3.home.recent.includes(`${t1 - 1}/${t1}`) && k3.home.n === 2
    && k3.short && k3.shortWant.noV && k3.notes === k3.shortWant.notes && k3.shortN === k3.shortWant.n
    && k3.report.n === "2" && k3.report.subj === `Toán ${d10(25 + t1 - 1, 25 + t1)}/10 2 bài · ${25 + t1 - 1}/${25 + t1} câu đúng` && k3.report.topics === 1 && /Toán 6 · Cuối kì I · Đề trộn/.test(k3.report.week)
    && k3.adminRow === "25 câu rút ngẫu nhiên · 45 phút · xem thử";
  step("random exams keep passages whole (K4)");
  /* Đề ngẫu nhiên có đoạn đọc (Phiên K4): câu dùng chung một đoạn đọc được rút theo đoạn (Quiz.draw, CLAUDE.md mục “Đề ngẫu nhiên”). Bốn đề
     ngẫu nhiên đang có đoạn đọc: Tiếng Việt 4, Tiếng Anh 4 (Bin), Ngữ văn 6, Tiếng Anh 6 cuối kì I (Na). Với mỗi đề: (1) rút 60 lần ngay
     trong trang (xen kẽ không lịch sử và lịch sử ngẫu nhiên): lần nào cũng đủ n câu không trùng, đúng số câu từng chủ đề, mức lệch ma trận
     không quá 1 câu, không ghi chú, mỗi chủ đề không quá ⌈k/3⌉ đoạn, nhiều nhất một đoạn lấy một phần, câu cùng đoạn liền nhau; rút lần 2
     sau khi đánh dấu cả bộ lần 1 đã làm thì chủ đề có đoạn không lấy lại câu nào của lần 1 và không lấy lại đoạn nào (trừ Ngữ văn 6: mỗi chủ
     đề chỉ có một đoạn); (2) mở ôn luyện, bỏ qua từng câu để xem đủ n câu trên màn làm bài: tiến độ "Câu 1/n" (đề Tiếng Anh "1 of n"), đúng
     số câu từng chủ đề (dòng nhãn "môn · chủ đề"), các câu cùng đoạn đứng liền nhau và hộp đoạn đọc ghi đúng "Dùng chung cho N câu", không
     quá ⌈k/3⌉ đoạn mỗi chủ đề; màn đầu không ghi chú. Tiếng Việt 4 (Bin) còn làm hết một lượt đúng theo dữ liệu (câu Viết xem gợi ý,
     24/24 câu chấm tự động → 10/10) rồi "Làm đề khác": bộ mới không có đoạn nào của lượt đầu (kho còn đoạn chưa làm) và câu Viết khác. Mỗi
     màn hình kiểm tra 360px; ảnh một câu đọc hiểu sau khi Kiểm tra ở tests/screenshots/19-k4-doan-doc.png. */
  const K4_POOLS = [["tv4-ck1-ngau-nhien", "Bin", PINS.Bin], ["ta4-ck1-ngau-nhien", "Bin", PINS.Bin], ["van6-ck1-ngau-nhien", "Na", "4444"], ["ta6-ck1-ngau-nhien", "Na", "4444"]];
  const k4 = { problems: [], pools: {} };
  const k4c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 });
  await localConfig(k4c); watchOut(k4c);
  const k4p = await k4c.newPage(); k4p.on("pageerror", (e) => errs.push("pageerror K4: " + e.message)); k4p.on("console", (m) => { if (m.type() === "error") errs.push("console K4: " + m.text()); });
  const k4check = async (label) => (await k4p.evaluate(audit)).forEach((x) => k4.problems.push(`K4 · ${label}: ${x}`));
  // câu đang hiện: dòng nhãn "môn · chủ đề[ · cách làm]", mã đoạn đọc và dòng "Dùng chung cho N câu" của hộp đoạn đọc, tiến độ, chữ câu hỏi
  const k4now = () => k4p.evaluate(() => { const ps = document.querySelector(".psg"); return { label: document.querySelector(".qcard .label").textContent.replace(/\s+/g, " "), p: ps ? ps.dataset.p : "", psgN: ps ? ps.querySelector("summary .small").textContent : "", prog: document.querySelector("#qzProg").textContent, text: document.querySelector(".qcard .qtext").textContent }; });
  // chủ đề của câu: chữ sau "môn · " khớp một chủ đề của ma trận (chủ đề có thể chứa " · ", sau chủ đề có thể còn " · cách làm")
  const k4topic = (label, m) => { const i = label.indexOf(" · "), rest = i < 0 ? label : label.slice(i + 3); return Object.keys(m).find((t) => rest === t || rest.startsWith(t + " · ")) || rest; };
  // xem hết n câu của lượt đang làm bằng "Bỏ qua" (không trả lời câu nào); mỗi câu ghi chủ đề theo ma trận m
  const k4walk = async (n, m) => { const seen = []; for (let i = 0; i < n; i++) { const x = await k4now(); x.topic = k4topic(x.label, m); seen.push(x); if (i < n - 1) await k4p.click("#qzSkip"); } return seen; };
  const k4login = async (who, pin) => { await k4p.goto(BASE + "/#/account"); await k4p.waitForTimeout(200); if (await k4p.$("#switchWho, #logout")) { await k4p.click("#switchWho, #logout"); await k4p.waitForTimeout(200); } await k4p.goto(BASE + "/"); await k4p.click(`.tile[data-u="${ids[who]}"]`); await k4p.fill("#pinIn", pin); await k4p.waitForTimeout(400); };
  const kOf = (m, t) => (Array.isArray(m[t]) ? m[t].reduce((a, x) => a + x, 0) : m[t]);
  const topicsOK = (list, m) => Object.keys(m).every((t) => list.filter((x) => x.topic === t).length === kOf(m, t)) && list.every((x) => x.topic in m);
  // câu cùng đoạn liền nhau, hộp ghi đúng số câu; mỗi chủ đề không quá ⌈k/3⌉ đoạn
  const psgOK = (list, m) => {
    const pids = [...new Set(list.map((x) => x.p).filter(Boolean))];
    const contiguous = pids.every((p) => { const at = list.map((x, k) => (x.p === p ? k : -1)).filter((k) => k >= 0); return at[at.length - 1] - at[0] === at.length - 1 && list.filter((x) => x.p === p).every((x) => [`Dùng chung cho ${at.length} câu`, `For ${at.length} question${at.length === 1 ? "" : "s"}`].includes(x.psgN)); });
    return contiguous && Object.keys(m).every((t) => new Set(list.filter((x) => x.topic === t && x.p).map((x) => x.p)).size <= Math.ceil(kOf(m, t) / 3));
  };
  for (const [id, who, pin] of K4_POOLS) {
    await k4login(who, pin);
    await k4p.goto(BASE + "/#/quiz/" + id); await k4p.waitForSelector("#qPractice");
    const r = { notes: !!(await k4p.$("#qNotes")) };
    // (1) rút nhiều lần ngay trong trang
    r.draws = await k4p.evaluate((id) => {
      const b = Store.bank(id), m = b.pool.matrix, ps = b.passages || {}, bad = [], kOf = (t) => (Array.isArray(m[t]) ? m[t].reduce((a, x) => a + x, 0) : m[t]);
      const chk = (d, label) => {
        const keys = d.questions.map(Quiz.key), cnt = {};
        if (d.questions.length !== b.n) bad.push(`${label}: ${d.questions.length} câu`);
        if (new Set(keys).size !== keys.length) bad.push(`${label}: câu trùng`);
        if (d.notes.length) bad.push(`${label}: ghi chú ${d.notes.join("; ")}`);
        d.questions.forEach((q) => (cnt[q.topic] = (cnt[q.topic] || 0) + 1));
        Object.keys(cnt).forEach((t) => { if (!(t in m)) bad.push(`${label}: chủ đề lạ ${t}`); });
        Object.keys(m).forEach((t) => {
          if ((cnt[t] || 0) !== kOf(t)) bad.push(`${label}: ${t} ${cnt[t] || 0}/${kOf(t)} câu`);
          if (Array.isArray(m[t])) [1, 2, 3].forEach((lv) => { const n = d.questions.filter((q) => q.topic === t && q.lv === lv).length; if (Math.abs(n - m[t][lv - 1]) > 1) bad.push(`${label}: ${t} mức ${lv} ${n}/${m[t][lv - 1]}`); });
          const inT = d.questions.filter((q) => q.topic === t), pids = [...new Set(inT.filter((q) => q.p && ps[q.p]).map((q) => q.p))];
          if (pids.length > Math.ceil(kOf(t) / 3)) bad.push(`${label}: ${t} lấy ${pids.length} đoạn`);
          if (pids.filter((p) => inT.filter((q) => q.p === p).length < b.questions.filter((q) => q.p === p && q.topic === t).length).length > 1) bad.push(`${label}: ${t} lấy một phần ở hơn một đoạn`);
          pids.forEach((p) => { const at = inT.map((q, k) => (q.p === p ? k : -1)).filter((k) => k >= 0); if (at[at.length - 1] - at[0] !== at.length - 1) bad.push(`${label}: đoạn ${p} không liền nhau`); });
        });
      };
      for (let i = 0; i < 60; i++) chk(Quiz.draw(b, i % 2 ? () => ({ done: Math.floor(Math.random() * 3), wrong: Math.random() < 0.2 ? 1 : 0 }) : null), "lần " + (i + 1));
      // lần 2 sau khi làm hết bộ lần 1: chủ đề có đoạn không lấy lại câu đã làm; chủ đề có từ 2 đoạn trở lên không lấy lại đoạn đã rút cho
      // chủ đề đó ở lần 1 (Ngữ văn 6: mỗi bài đọc chỉ có một đoạn, lần 2 lấy câu lẻ và câu còn lại của đoạn; câu Viết sang đoạn khác hoặc câu lẻ)
      const d1 = Quiz.draw(b), done = new Set(d1.questions.map(Quiz.key)), d2 = Quiz.draw(b, (q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 }));
      const pt = new Set(b.questions.filter((q) => q.p && ps[q.p]).map((q) => q.topic)), p1 = new Set(d1.questions.filter((q) => q.p && ps[q.p]).map((q) => q.topic + "|" + q.p));
      const multi = new Set([...pt].filter((t) => new Set(b.questions.filter((q) => q.topic === t && q.p && ps[q.p]).map((q) => q.p)).size >= 2));
      return { bad: bad.slice(0, 8), nBad: bad.length, reuseQ: d2.questions.filter((q) => pt.has(q.topic) && done.has(Quiz.key(q))).length, reuseP: d2.questions.filter((q) => q.p && ps[q.p] && multi.has(q.topic) && p1.has(q.topic + "|" + q.p)).length, n: b.n, matrix: m, nPsg: Object.keys(ps).length };
    }, id);
    // (2) trên màn làm bài: bỏ qua từng câu
    await k4check(id + " màn đầu");
    await k4p.click("#qPractice"); await k4p.waitForSelector(".qcard");
    const seen = await k4walk(r.draws.n, r.draws.matrix);
    r.walk = { n: seen.length, prog: seen[0].prog, topics: topicsOK(seen, r.draws.matrix), psg: psgOK(seen, r.draws.matrix), nPsg: new Set(seen.map((x) => x.p).filter(Boolean)).size };
    await k4check(id + " câu cuối");
    await k4p.click("#qzExit"); await k4p.click("#qzYes"); await k4p.waitForSelector("#today");
    k4.pools[id] = r;
  }
  // Tiếng Việt 4: làm hết một lượt đúng theo dữ liệu, rồi "Làm đề khác" ra đoạn khác, câu Viết khác
  const TV_ID = "tv4-ck1-ngau-nhien", TV_M = k4.pools[TV_ID].draws.matrix, tv = { run1: [] };
  await k4login("Bin", PINS.Bin);
  await k4p.goto(BASE + "/#/quiz/" + TV_ID); await k4p.waitForSelector("#qPractice");
  const TVQ = await k4p.evaluate((id) => Store.bank(id).questions, TV_ID);
  await k4p.click("#qPractice"); await k4p.waitForSelector(".qcard");
  let k4shot = false;
  for (let i = 0; i < 40 && !(await k4p.$(".score")); i++) {
    const q = await currentOn(k4p, TVQ);
    if (!q) { k4.problems.push("K4: không nhận ra câu " + (await k4p.textContent(".qcard .qtext")).slice(0, 50)); break; }
    tv.run1.push(q);
    if (!(await answerOn(k4p, q, true))) { k4.problems.push(`K4: không tìm thấy ô để trả lời câu ${q.q.slice(0, 50)}`); break; }
    if (q.type !== "essay" && !(await k4p.$("#qzFb .fb.ok"))) k4.problems.push(`K4: câu ${q.q.slice(0, 50)} bị chấm sai khi trả lời đúng theo dữ liệu`);
    if (q.p && !k4shot) { k4shot = true; await k4check("Tiếng Việt 4, câu đọc hiểu sau khi Kiểm tra"); await k4p.evaluate(() => scrollTo(0, 0)); await k4p.screenshot({ path: `${OUT}19-k4-doan-doc.png`, fullPage: true }); }
    await k4p.click("#qzGo");
  }
  await k4p.waitForSelector(".score");
  tv.score = (await k4p.textContent(".score")).trim(); tv.again = (await k4p.textContent("#qzAgain")).trim();
  await k4check("Tiếng Việt 4, kết quả");
  await k4p.click("#qzAgain"); await k4p.waitForSelector(".qcard");
  const tvRun2 = await k4walk(25, TV_M), tvP1 = new Set(tv.run1.filter((q) => q.p).map((q) => q.p)), essay2 = tvRun2.find((x) => x.topic === "Viết");
  tv.run2 = { n: tvRun2.length, samePsg: tvRun2.filter((x) => x.p && tvP1.has(x.p)).length, nPsg: new Set(tvRun2.map((x) => x.p).filter(Boolean)).size, psg: psgOK(tvRun2, TV_M), topics: topicsOK(tvRun2, TV_M),
    newEssay: !!essay2 && !tv.run1.some((q) => q.type === "essay" && flatQ(q.q) === flatQ(essay2.text)) };
  await k4p.click("#qzExit"); await k4p.click("#qzYes"); await k4p.waitForSelector("#today");
  await k4c.close();
  console.log("K4:", JSON.stringify(Object.fromEntries(Object.entries(k4.pools).map(([id, r]) => [id, { notes: r.notes, draws: Object.assign({}, r.draws, { matrix: undefined }), walk: r.walk }]))), "tv4:", tv.run1.length, tv.score, tv.again, JSON.stringify(tv.run2), "problems:", k4.problems);
  const k4OK = !k4.problems.length && K4_POOLS.every(([id]) => { const r = k4.pools[id]; return r && !r.notes && r.draws.nPsg > 0 && r.draws.nBad === 0 && r.draws.reuseQ === 0 && r.draws.reuseP === 0 && r.walk.n === r.draws.n && r.walk.nPsg > 0 && r.walk.topics && r.walk.psg && r.walk.prog === (id.startsWith("ta") ? `1 of ${r.draws.n}` : `Câu 1/${r.draws.n}`); })
    && tv.run1.length === 25 && tv.score === "10/10" && tv.again === "Làm đề khác" && tv.run2.n === 25 && tv.run2.samePsg === 0 && tv.run2.nPsg >= 2 && tv.run2.psg && tv.run2.topics && tv.run2.newEssay;

  step("report wrong question (R1)");
  /* Nút "Báo câu này sai" (js/quiz.js, opts.onReport). Bin ôn luyện Toán 4 Đề 1: làm như thi không có link trong lúc làm; ôn luyện
     thì sau khi Kiểm tra, dưới lời giải có link nhỏ (≥ 44px) có lá cờ; bấm mở hộp lí do ngay bên dưới (không phải hộp nổi), chưa chọn
     lí do thì báo, "Thôi" đóng hộp; gửi xong hiện cảm ơn, link thành "Đã báo câu này". Báo cáo lưu trong Store (userId, mã đề, mã
     câu = Quiz.key, bản chụp nội dung câu ≤ 500 kí tự, lí do, ghi chú cắt 200). Bin trả lời sai có chủ ý cả 3 câu, theo dữ liệu
     (ranswer): thứ tự câu, thứ tự lựa chọn do js/quiz.js xáo, nên chọn ô đầu tiên thì có lần đúng cả 3 câu, màn kết quả không có câu
     cần xem lại. Màn kết quả: mỗi câu cần xem lại có link, câu đã báo (câu 1, câu 2) thì link tắt, câu 3 báo ở đó. opts.reported (đã
     báo từ trước) và onReport bị từ chối (hiện lỗi, bấm lại được) thử bằng Quiz.run trực tiếp.
     Dữ liệu cũ chưa có trường reports: đọc vào là []. Quản trị → Dữ liệu: danh sách và nút "Chép để gửi" (văn bản dán Zalo).
     Phụ huynh xem thử cũng báo được (trả lời đúng: câu đúng cũng có link). Mỗi màn hình kiểm tra 360px, ảnh 20-*.png.
     Phiên UX28 (X84): lời cảm ơn của bản lưu trên máy nhờ bố mẹ, thầy cô gửi câu cho OnUp (M1); Dữ liệu (M6): js/config.js không có
     contactUrl thì dòng #rpHow ghi "Chép rồi gửi cho người làm đề (Zalo, tin nhắn).", không có link; có contactUrl (cấu hình giả) thì
     #rpHow "… Chép rồi gửi cho OnUp:", link #rpContact (contactText, mở tab mới), văn bản chép có dòng cuối "Gửi cho OnUp: …";
     360px sáng/tối, ảnh 20-du-lieu-lien-he-<light|dark>.png, bản ghép 20-du-lieu-lien-he.jpg. */
  const rc = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 });
  await localConfig(rc); watchOut(rc); await rc.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  const rp = await rc.newPage(); rp.on("pageerror", (e) => errs.push("pageerror R1: " + e.message)); rp.on("console", (m) => { if (m.type() === "error") errs.push("console R1: " + m.text()); });
  const r1 = { problems: [] };
  const rcheck = async (label) => (await rp.evaluate(audit)).forEach((x) => r1.problems.push(`R1 · ${label}: ${x}`));
  const rsnap = async (n) => { await rp.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await rp.screenshot({ path: `${OUT}20-${n}.png`, fullPage: true }); };
  const rtext = (sel) => rp.textContent(sel).then((t) => t.replace(/\s+/g, " ").trim(), () => "");
  // Trả lời câu đang hiện theo dữ liệu (currentOn, answerOn của bước K3) rồi bấm Kiểm tra; right = false: sai có chủ ý. Chấm khác ý muốn thì ghi lỗi.
  const ranswer = async (right) => {
    const q = await currentOn(rp, await rp.evaluate((id) => Store.bank(id).questions, "toan4-ck1-de1"));
    if (!q || !(await answerOn(rp, q, right))) throw new Error("R1: không trả lời được câu " + (await rtext(".qcard .qtext")).slice(0, 50));
    if (!!(await rp.$("#qzFb .fb.ok")) !== right) r1.problems.push(`R1: câu ${q.q.slice(0, 50)} được chấm ${right ? "sai" : "đúng"} khi trả lời ${right ? "đúng" : "sai"} theo dữ liệu`);
  };
  const curKey = () => rp.evaluate((id) => { const t = document.querySelector(".qcard .qtext").textContent.replace(/___/g, "").replace(/\s+/g, ""); const q = Store.bank(id).questions.find((x) => String(x.q).replace(/___/g, "").replace(/\s+/g, "") === t); return q ? [Quiz.key(q), Quiz.text(q)] : null; }, "toan4-ck1-de1");
  await rp.goto(BASE + "/");
  r1.oldDefault = await rp.evaluate(() => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")); delete d.reports; localStorage.setItem("ontap_db_v1", JSON.stringify(d)); Store.load(); return Array.isArray(Store.data().reports) && Store.reports().length === 0; });
  await rp.click(`.tile[data-u="${ids.Bin}"]`); await rp.fill("#pinIn", PINS.Bin); await rp.waitForTimeout(400);
  await rp.goto(BASE + "/#/quiz/toan4-ck1-de1"); await rp.waitForSelector("#qPractice");
  await rp.click("#qExam"); r1.examNoLink = !(await rp.$(".rp-link")); // làm như thi: không có lời giải, không có link
  await rp.click("#qzSubmit"); await rp.click("#qzYes"); await rp.waitForTimeout(300); // chưa làm câu nào: thoát
  await rp.goto(BASE + "/#/quiz/toan4-ck1-de1"); await rp.waitForSelector("#qPractice"); await rp.click("#qPractice");
  r1.beforeCheck = !(await rp.$(".rp-link")); // chưa kiểm tra: chưa có link
  const rk1 = await curKey(); await ranswer(false);
  r1.link = await rp.$eval(".rp-link", (b) => ({ h: Math.round(b.getBoundingClientRect().height), text: b.textContent.trim(), flag: !!b.querySelector("svg"), inFb: !!b.closest("#qzFb"), after: !!b.closest("#qzFb").querySelector(".fb") }));
  await rp.click(".rp-link"); await rp.waitForSelector(".report-box");
  r1.box = await rp.evaluate(() => { const b = document.querySelector(".report-box"); return { inline: !!b.closest("#qzFb") && getComputedStyle(b).position === "static" && !document.querySelector("#leaveBox"),
    reasons: [...b.querySelectorAll(".rsn .opt")].map((x) => x.textContent.trim()).join(), max: b.querySelector(".report-note").maxLength, btns: [...b.querySelectorAll(".row button")].map((x) => x.textContent).join() }; });
  await rp.click(".report-box [type=submit]"); r1.needReason = await rtext(".rp-err");
  await rcheck("hộp báo câu sai"); await rsnap("bao-cau-sai");
  await rp.click(".report-box .rp-no"); r1.closed = !(await rp.$(".report-box")); // Thôi: đóng hộp, link vẫn bấm được
  await rp.click(".rp-link"); await rp.click('.rsn .opt[data-r="typo"]'); await rp.fill(".report-note", "Thiếu dấu. " + "x".repeat(300));
  r1.pressed = await rp.$eval('.rsn .opt[data-r="typo"]', (b) => b.getAttribute("aria-pressed"));
  await rp.click(".report-box [type=submit]"); await rp.waitForSelector(".rp-done");
  r1.done = await rtext(".rp-done"); r1.after = await rp.$eval(".rp-link", (b) => b.disabled + " " + b.textContent.trim() + " " + b.getAttribute("aria-expanded"));
  await rcheck("đã báo"); await rsnap("bao-cau-sai-xong");
  await rp.evaluate(() => document.querySelector(".rp-link").click()); r1.noReopen = !(await rp.$(".report-box")); // link đã tắt: bấm không mở lại
  const saved = await rp.evaluate(() => Store.reports());
  r1.saved = saved.length === 1 && saved[0].userId === ids.Bin && saved[0].bankId === "toan4-ck1-de1" && !!rk1 && saved[0].qKey === rk1[0] && saved[0].qText === rk1[1] && saved[0].qText.length <= 500
    && saved[0].reason === "typo" && saved[0].note.length === 200 && saved[0].note.startsWith("Thiếu dấu. ") && /^\d{4}-/.test(saved[0].at);
  await rp.click("#qzGo"); // câu 2: báo "Khác" không ghi chú
  const rk2 = await curKey(); await ranswer(false);
  await rp.click(".rp-link"); await rp.click('.rsn .opt[data-r="other"]'); await rp.click(".report-box [type=submit]"); await rp.waitForSelector(".rp-done");
  await rp.click("#qzGo"); await ranswer(false); // câu 3: không báo (báo ở màn kết quả)
  await rp.click("#qzExit"); await rp.click("#qzYes"); await rp.waitForSelector(".score"); // dừng ôn: màn kết quả
  r1.resultLinks = await rp.evaluate((keys) => { const rows = [...document.querySelectorAll(".rv")]; const links = rows.map((r) => r.querySelector(".rp-link"));
    return { n: rows.length, all: links.every(Boolean), off: links.filter((b) => b.disabled).map((b) => b.dataset.k + ":" + b.textContent.trim()), on: links.filter((b) => !b.disabled).length, keys }; }, [rk1[0], rk2[0]]);
  if (r1.resultLinks.on) { // báo một câu ở màn kết quả (câu sai thu gọn, UX1: mở ra rồi mới thấy link)
    await rp.evaluate(() => document.querySelectorAll("details.rv").forEach((d) => (d.open = true)));
    await rp.click(".rv .rp-link:not([disabled]) >> nth=0"); await rp.click('.rsn .opt[data-r="wrong"]'); await rp.fill(".report-note", "Theo sách là 6 080.");
    await rcheck("báo ở màn kết quả"); await rp.click(".report-box [type=submit]"); await rp.waitForSelector(".rv .rp-done");
  }
  r1.n3 = await rp.evaluate(() => Store.reports().length);
  // opts.reported (đã báo từ trước) và onReport bị từ chối: thử Quiz.run trực tiếp
  r1.direct = await rp.evaluate(async () => {
    const mk = (opts) => { const el = document.createElement("div"); document.body.append(el); Quiz.run(el, { title: "Thử", questions: [{ type: "tf", q: "1 + 1 = 2", a: true, x: "Giải thích." }] }, Object.assign({ mode: "practice" }, opts)); el.querySelector(".opt").click(); el.querySelector("#qzGo").click(); return el; };
    const tick = () => new Promise((ok) => setTimeout(ok, 30));
    const a = mk({ onReport: () => Promise.resolve(), reported: () => true }), la = a.querySelector(".rp-link");
    const was = { disabled: la.disabled, text: la.textContent.trim() };
    const b = mk({ onReport: () => Promise.reject(new Error("Mất kết nối mạng.")) }), lb = b.querySelector(".rp-link");
    lb.click(); b.querySelector('.rsn .opt[data-r="wrong"]').click(); b.querySelector(".report-box [type=submit]").click(); await tick();
    const err = b.querySelector(".rp-err").textContent, again = !b.querySelector(".report-box [type=submit]").disabled && !lb.disabled;
    const c = mk({}), none = !c.querySelector(".rp-link");
    a.remove(); b.remove(); c.remove();
    return { was, err, again, none };
  });
  // quản trị: Dữ liệu → danh sách, chép để gửi
  await rp.goto(BASE + "/#/account"); await rp.click("#logout"); await rp.waitForTimeout(200);
  await rp.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await rp.fill("#pinIn", PINS["Bố Minh"]); await rp.waitForTimeout(400);
  await rp.goto(BASE + "/#/admin/data"); await rp.waitForSelector("#reportsBox");
  r1.list = await rp.evaluate(() => { const b = document.querySelector("#reportsBox"); return { head: b.querySelector("h3").textContent, n: b.querySelectorAll(".item").length, first: b.querySelector(".item").textContent.replace(/\s+/g, " ").trim(), copy: !!b.querySelector("#copyReports"), chips: b.querySelectorAll(".chip").length }; });
  r1.how = await rtext("#rpHow"); r1.noContact = !(await rp.$("#rpContact")); // M6: js/config.js không có contactUrl
  await rcheck("dữ liệu: câu bị báo"); await rsnap("du-lieu-cau-bi-bao");
  await rp.click("#copyReports"); await rp.waitForTimeout(300);
  r1.clip = await rp.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message);
  r1.toast = await rtext("#toast");
  // phụ huynh xem thử cũng báo được (ghi tên phụ huynh)
  await rp.goto(BASE + "/#/account"); await rp.click("#logout"); await rp.waitForTimeout(200);
  await rp.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await rp.fill("#pinIn", PINS["Mẹ Bin"]); await rp.waitForTimeout(400);
  await rp.goto(BASE + "/#/quiz/toan4-ck1-de1"); await rp.waitForSelector("#qPractice"); await rp.click("#qPractice"); await ranswer(true);
  await rp.click(".rp-link"); await rp.click('.rsn .opt[data-r="unclear"]'); await rp.click(".report-box [type=submit]"); await rp.waitForSelector(".rp-done");
  // số báo cáo = số trước đó + 1 (trước đó 3: câu 1, câu 2 báo lúc làm, câu 3 báo ở màn kết quả)
  r1.parent = await rp.evaluate(([id, n3]) => { const r = Store.reports()[0]; return r.userId === id && r.reason === "unclear" && Store.reports().length === n3 + 1; }, [ids["Mẹ Bin"], r1.n3]);
  const rstate = await rc.storageState();
  await rc.close();
  // M6 (UX28): js/config.js có cách liên hệ (contactUrl) thì Dữ liệu có link liên hệ, văn bản chép có dòng "Gửi cho OnUp: …"
  const CONTACT_CONFIG = LOCAL_CONFIG.replace(/contactText:\s*"[^"]*"/, 'contactText: "Nhắn Zalo cho OnUp"').replace(/contactUrl:\s*"[^"]*"/, 'contactUrl: "https://zalo.me/0912345678"');
  r1.m6 = {};
  for (const scheme of ["light", "dark"]) {
    const mc = await newContext({ storageState: rstate, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme, serviceWorkers: "block" });
    await mc.route("**/js/config.js", (r) => r.fulfill({ contentType: "text/javascript", body: CONTACT_CONFIG })); watchOut(mc);
    await mc.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
    const mp = await mc.newPage(); mp.on("pageerror", (e) => errs.push("pageerror R1 M6: " + e.message)); mp.on("console", (m) => { if (m.type() === "error") errs.push("console R1 M6: " + m.text()); });
    await mp.goto(BASE + "/"); await mp.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await mp.fill("#pinIn", PINS["Bố Minh"]); await mp.waitForTimeout(400);
    await mp.goto(BASE + "/#/admin/data"); await mp.waitForSelector("#rpContact");
    (await mp.evaluate(audit)).forEach((x) => r1.problems.push(`R1 · Dữ liệu có cách liên hệ (${scheme}): ${x}`));
    if (scheme === "light") {
      r1.m6.how = await mp.textContent("#rpHow").then((t) => t.replace(/\s+/g, " ").trim());
      r1.m6.link = await mp.$eval("#rpContact", (a) => ({ text: a.textContent.trim(), href: a.getAttribute("href"), blank: a.target === "_blank" && a.rel === "noopener", h: Math.round(a.getBoundingClientRect().height),
        afterHow: !!a.previousElementSibling && a.previousElementSibling.id === "rpHow", beforeCopy: !!a.nextElementSibling && !!a.nextElementSibling.querySelector("#copyReports") }));
      await mp.click("#copyReports"); await mp.waitForTimeout(300);
      r1.m6.clip = await mp.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message);
      r1.m6.toast = await mp.textContent("#toast").then((t) => t.replace(/\s+/g, " ").trim());
    }
    await mp.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; document.querySelector("#reportsBox").scrollIntoView({ block: "start" }); scrollBy(0, -72); });
    await mp.screenshot({ path: `${OUT}20-du-lieu-lien-he-${scheme}.png` });
    await mc.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/20-du-lieu-lien-he.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUT}20-du-lieu-lien-he-${sc}.png`).toString("base64");
    await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
    await gp.screenshot({ path: `${OUT}20-du-lieu-lien-he.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    await gp.close();
  }
  console.log("R1:", r1);
  const r1OK = !r1.problems.length && r1.oldDefault && r1.examNoLink && r1.beforeCheck && r1.link.h >= 44 && r1.link.text === "Báo câu này sai" && r1.link.flag && r1.link.inFb && r1.link.after
    && r1.box.inline && r1.box.reasons === "Đáp án sai,Câu hỏi khó hiểu,Lỗi chính tả,Khác" && r1.box.max === 200 && r1.box.btns === "Gửi,Thôi" && /chọn một lí do/.test(r1.needReason) && r1.closed
    && r1.pressed === "true" && r1.done === "Cảm ơn bạn! Nhờ bố mẹ hoặc thầy cô gửi câu này cho OnUp." && r1.after === "true Đã báo câu này false" && r1.noReopen && r1.saved
    && r1.resultLinks.n >= 1 && r1.resultLinks.all && r1.resultLinks.off.every((x) => /:Đã báo câu này$/.test(x) && [rk1[0], rk2[0]].includes(x.split(":")[0])) && r1.n3 === 2 + (r1.resultLinks.on ? 1 : 0)
    && r1.direct.was.disabled && r1.direct.was.text === "Đã báo câu này" && /Mất kết nối mạng/.test(r1.direct.err) && r1.direct.again && r1.direct.none
    && /^Câu bị báo sai \(\d\)$/.test(r1.list.head) && r1.list.n === r1.n3 && /Toán 4 · Cuối kì I · Đề 1/.test(r1.list.first) && /Bin · /.test(r1.list.first) && r1.list.copy && r1.list.chips === 0
    && r1.clip.startsWith(`Báo câu sai · OnUp · Nhà Bin · ${r1.n3} câu`) && /\n1\) Toán 4 · Cuối kì I · Đề 1 · /.test(r1.clip) && /· toan4-ck1-de1 · /.test(r1.clip) && /Lỗi chính tả\nCâu: /.test(r1.clip) && /Ghi chú: Thiếu dấu\. /.test(r1.clip)
    && /\nBin · /.test(r1.clip) && /toan4-ck1-de1 · /.test(r1.clip) && /^Đã chép \d câu\. Dán vào Zalo gửi người làm đề nhé\.$/.test(r1.toast) && r1.parent
    && r1.how === "Các câu học sinh đã báo trên máy này. Chép rồi gửi cho người làm đề (Zalo, tin nhắn)." && r1.noContact && !/Gửi cho OnUp/.test(r1.clip)
    && r1.m6.how === "Các câu học sinh đã báo trên máy này. Chép rồi gửi cho OnUp:" && r1.m6.link.text === "Nhắn Zalo cho OnUp" && r1.m6.link.href === "https://zalo.me/0912345678"
    && r1.m6.link.blank && r1.m6.link.h >= 44 && r1.m6.link.afterHow && r1.m6.link.beforeCopy
    && r1.m6.clip.startsWith(`Báo câu sai · OnUp · Nhà Bin · ${r1.n3 + 1} câu`) && r1.m6.clip.endsWith("\n\nGửi cho OnUp: Nhắn Zalo cho OnUp · https://zalo.me/0912345678")
    && /^Đã chép \d câu\. Dán vào tin nhắn gửi cho OnUp nhé\.$/.test(r1.m6.toast);

  step("English banks 100% English (TA1)");
  /* Ba đề Tiếng Anh có sẵn (ta6-gk1-de1, ta6-ck1-de1: Na lớp 6; ta4-ck1-de1: Bin lớp 4) viết 100% tiếng Anh, đoạn đọc dùng chung
     (passages). Làm ôn luyện bằng đáp án trong dữ liệu (như K3): câu nào cũng "Đúng rồi!", mỗi đề 10/10, kết quả lưu 25/25 môn
     Tiếng Anh; câu có đoạn đọc: hộp đoạn đọc mở sẵn, đúng tên và chữ của đoạn, các câu cùng đoạn đứng liền nhau, câu không có đoạn
     thì không có hộp; chữ câu hỏi và lời giải trên màn hình không có chữ cái tiếng Việt (giao diện làm đề bằng tiếng Anh từ Phiên
     TA2: nút đúng/sai là True/False, thử kĩ ở bước TA2). Mỗi màn hình kiểm tra 360px; ảnh sáng/tối một câu đọc hiểu và một câu điền sau khi Kiểm tra ở
     tests/screenshots/tieng-anh/ (bản ghép <tên>.jpg); chế độ tối chỉ làm đề giữa kì I lớp 6. */
  const OUTTA = OUT + "tieng-anh/"; fs.mkdirSync(OUTTA, { recursive: true });
  const TA_BANKS = [["ta6-gk1-de1", "Na", "4444"], ["ta6-ck1-de1", "Na", "4444"], ["ta4-ck1-de1", "Bin", PINS.Bin]];
  const CHU_VIET = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/iu;
  const ta1 = { problems: [], runs: [], shots: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror TA1: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console TA1: " + m.text()); });
    const tcheck = async (label) => (await p.evaluate(audit)).forEach((x) => ta1.problems.push(`TA1 · ${scheme} · ${label}: ${x}`));
    const tsnap = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTTA}${n}-${scheme}.png`, fullPage: true }); ta1.shots.push(`${n}-${scheme}`); };
    const snapped = (n) => ta1.shots.includes(`${n}-${scheme}`);
    for (const [id, who, pin] of scheme === "light" ? TA_BANKS : TA_BANKS.slice(0, 1)) {
      await p.goto(BASE + "/#/account"); await p.waitForTimeout(200);
      if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); }
      await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForTimeout(400);
      await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice");
      const bank = await p.evaluate((id) => { const b = Store.bank(id); return { questions: b.questions, passages: b.passages || {} }; }, id);
      await tcheck(id + " màn đầu");
      await p.click("#qPractice");
      const r = { id, scheme, n: 0, right: 0, vi: [], psgBad: [], seq: [] };
      for (let i = 0; i < 30 && !(await p.$(".score")); i++) {
        // câu trên màn hình → câu trong đề: so chữ câu hỏi; hai câu cùng lời dặn ("Choose the odd one out.") thì so thêm các lựa chọn
        const t = await p.$eval(".qcard .qtext", (e) => e.textContent), opts = await p.$$eval(".opts .opt", (bs) => bs.map((b) => b.lastElementChild.textContent));
        const cands = bank.questions.filter((x) => flatQ(x.q) === flatQ(t)), q = cands.length > 1 ? cands.find((x) => (x.o || []).every((o) => opts.includes(o))) : cands[0];
        if (!q) { ta1.problems.push(`TA1 ${id}: không nhận ra câu ` + t.slice(0, 50)); break; }
        r.n++; r.seq.push(q.p || "");
        const psg = await p.evaluate(() => { const e = document.querySelector(".psg"); return e ? { title: e.querySelector("summary b").textContent, text: (e.querySelector(".psg-text") || {}).textContent || "", open: e.open } : null; });
        const want = q.p ? bank.passages[q.p] : null;
        if (want ? !psg || psg.title !== want.title || psg.text !== want.text || !psg.open : psg) r.psgBad.push(i + 1);
        if (q.type === "fill") await p.fill("#qzFill", q.ans[0]);
        else { const w = q.type === "tf" ? (q.a ? "True" : "False") : q.o[0]; await p.$$eval(".opts .opt", (bs, w) => bs.find((b) => b.lastElementChild.textContent === w).click(), w); }
        await p.click("#qzGo");
        const fb = await p.evaluate(() => ({ ok: !!document.querySelector("#qzFb .fb.ok"), text: [document.querySelector(".qcard .qtext"), document.querySelector("#qzFb .expl")].map((e) => (e ? e.textContent : "")).join(" ") }));
        if (fb.ok) r.right++;
        if (CHU_VIET.test(fb.text)) r.vi.push(i + 1);
        if (q.p && !snapped("doc-hieu")) { await tcheck(id + " câu đọc hiểu"); await tsnap("doc-hieu"); }
        if (q.type === "fill" && !snapped("dien-tu")) { await tcheck(id + " câu điền sau Kiểm tra"); await tsnap("dien-tu"); }
        await p.click("#qzGo");
      }
      await p.waitForSelector(".score");
      r.score = (await p.textContent(".score")).trim();
      r.saved = await p.evaluate((id) => { const x = Store.resultsFor(Store.sessionUser().id)[0]; return !!x && x.refId === id && x.subject === "Tiếng Anh" && x.r === 25 && x.t === 25 && x.source === "bank"; }, id);
      // câu cùng đoạn đọc đứng liền nhau, đủ số câu của đoạn
      r.contiguous = Object.keys(bank.passages).every((pid) => { const at = r.seq.map((x, k) => (x === pid ? k : -1)).filter((k) => k >= 0); return at.length === bank.questions.filter((q) => q.p === pid).length && at[at.length - 1] - at[0] === at.length - 1; });
      await tcheck(id + " kết quả");
      ta1.runs.push(r);
    }
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/tieng-anh/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of ["doc-hieu", "dien-tu"]) {
      if (!ta1.shots.includes(n + "-light") || !ta1.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTTA}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTTA}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("TA1:", ta1.runs.map((r) => `${r.id} ${r.scheme}: ${r.right}/${r.n} đúng, ${r.score}, lưu ${r.saved}, đoạn đọc ${r.psgBad.length ? "sai ở câu " + r.psgBad : "đúng"}${r.contiguous ? "" : ", câu cùng đoạn không liền nhau"}${r.vi.length ? ", chữ Việt ở câu " + r.vi : ""}`), "problems:", ta1.problems);
  const ta1OK = !ta1.problems.length && ta1.runs.length === 4 && ta1.runs.every((r) => r.n === 25 && r.right === 25 && r.score === "10/10" && r.saved && !r.psgBad.length && !r.vi.length && r.contiguous)
    && ["doc-hieu-light", "doc-hieu-dark", "dien-tu-light", "dien-tu-dark"].every((x) => ta1.shots.includes(x));

  step("English test UI in English (TA2)");
  /* Đề Tiếng Anh (Quiz.lang(bank) → "en"): mọi chữ học sinh thấy từ màn mở đề đến hết màn kết quả, hộp hỏi khi rời đề (nút Back và
     "← Exit", "Finish test"; chưa trả lời, đã trả lời, làm như thi), link và hộp "Report a problem", thông báo lưu điểm lấy từ bảng chữ TXT của
     js/quiz.js: tên đề dựng lại ("English 4 · End-of-term 1 · Test 1", Phiên UX23a), mức độ Know/Understand/Apply, nút True/False, số thập phân
     dùng dấu chấm (9.25/10), khung có lang="en". Bin lớp 4 làm ta4-ck1-de1, Na lớp 6 làm ta6-gk1-de1: ôn luyện (câu trắc nghiệm đầu
     và câu điền đầu cố ý sai, báo câu sai ở câu điền) rồi làm như thi (2 câu rồi nộp sớm); mọi chữ trong #view, #leaveBox, #toast
     không có chữ cái tiếng Việt (CHU_VIET, như tests/kiem-tra-de.js). Bài ôn IOE 4 trong khung: nút quay lại, dòng ghi chú, hộp hỏi
     khi rời bài đang làm, thông báo lưu điểm bằng tiếng Anh. Phụ huynh xem thử đề Tiếng Anh: dòng "Chế độ xem thử" vẫn tiếng Việt,
     còn lại tiếng Anh. Đề Toán 4 vẫn tiếng Việt (các bước trên, và xem lại màn mở đề ở đây). Kết quả lưu vẫn ghi tên đề và môn trong
     danh mục (tiếng Việt). Mỗi màn hình kiểm tra 360px; ảnh sáng/tối ở tests/screenshots/tieng-anh/ta2-*.png (bản ghép ta2-<tên>.jpg). */
  const ta2 = { problems: [], vi: [], shots: [], runs: [] };
  const TA2_BANKS = [["ta4-ck1-de1", "Bin", PINS.Bin, "English 4 · End-of-term 1 · Test 1", "Grade 4 · English", 35], ["ta6-gk1-de1", "Na", "4444", "English 6 · Mid-term 1 · Test 1", "Grade 6 · English", 45]]; // tên hiển thị "Test N" (Phiên UX23a)
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror TA2: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console TA2: " + m.text()); });
    // chữ đang hiện, gộp khoảng trắng; gạch nối không ngắt (U+2011) của tên kì tiếng Anh đọc là "-" (nb, Phiên UX24, X74)
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").replace(/\u2011/g, "-").trim() : ""; }, sel);
    // chữ tiếng Việt đang hiện (màn hình, hộp rời trang, thông báo): ghi bước và vài từ đầu
    const noVi = async (label) => { const t = [await txt("#view"), await txt("#leaveBox"), await txt("#toast")].join(" "), m = t.split(/\s+/).filter((w) => CHU_VIET.test(w)); if (m.length) ta2.vi.push(`${scheme} · ${label}: ${m.slice(0, 5).join(" ")}`); return t; };
    const check = async (label) => { (await p.evaluate(audit)).forEach((x) => ta2.problems.push(`TA2 · ${scheme} · ${label}: ${x}`)); return noVi(label); };
    const snap = async (n, keepToast) => { await p.evaluate((k) => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t && !k) t.hidden = true; }, !!keepToast); await p.screenshot({ path: `${OUTTA}ta2-${n}-${scheme}.png`, fullPage: true }); ta2.shots.push(`ta2-${n}-${scheme}`); };
    const snapped = (n) => ta2.shots.includes(`ta2-${n}-${scheme}`);
    const signIn = async (who, pin) => { await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); } await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForTimeout(400); };
    const answer = async (q, right) => { // trả lời theo dữ liệu; right = false thì cố ý sai (chỉ trắc nghiệm, điền)
      if (q.type === "fill") await p.fill("#qzFill", right ? q.ans[0] : "zzz");
      else { const w = q.type === "tf" ? (q.a ? "True" : "False") : right ? q.o[0] : q.o[1]; await p.$$eval(".opts .opt", (bs, w) => bs.find((b) => b.lastElementChild.textContent === w).click(), w); }
    };
    for (const [id, who, pin, title, label, minutes] of TA2_BANKS) {
      const r = { id, scheme };
      await signIn(who, pin);
      await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice");
      const bank = await p.evaluate((id) => Store.bank(id).questions, id);
      const open = await check("màn mở đề");
      r.open = (await txt(".hero h1")) === title && (await txt(".hero .label")) === label && (await txt("#qPractice b")) === "Practice" && (await txt("#qExam b")) === `Test mode · ${minutes} minutes` && (await txt("#qModes")) === "Choose a mode"
        && (await txt("#view .linkbtn")) === "← Home" && (await p.$eval("#view > .stack", (e) => e.getAttribute("lang"))) === "en" && (await txt(".hero p")) === `25 questions · ${minutes} minutes · worked solutions for every question.`; // dòng tóm tắt (Phiên UX17)
      if (!snapped("mo-de")) await snap("mo-de");
      // làm như thi, rời khi chưa trả lời: nút Back hỏi "Exit the test?"; nút "Finish test" (X6) hỏi ngay trong trang
      await p.click("#qExam"); await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
      await check("hộp rời trang, chưa trả lời"); r.leave0 = (await txt("#leaveBox")) === "Exit the test?You haven't answered any questions, so no score is saved. ExitKeep going";
      if (!snapped("roi-trang-chua-lam")) await snap("roi-trang-chua-lam");
      await p.click("#leaveNo"); await p.click("#qzSubmit");
      await check("hộp Thoát, chưa trả lời"); r.exit0 = (await txt("#qzFb")) === "Exit the test? You haven't answered any questions, so no score is saved.ExitKeep going";
      if (!snapped("thoat-de")) await snap("thoat-de");
      await p.click("#qzYes"); await p.waitForTimeout(300);
      r.exit0Home = (await p.evaluate(() => location.hash)) === "#/home";
      // ôn luyện: câu trắc nghiệm đầu và câu điền đầu cố ý sai, còn lại đúng; báo câu sai ở câu điền sai; sau câu 3 thử rời trang
      await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice"); await p.click("#qPractice");
      const seen = {}; let wrongN = 0, n = 0;
      for (let i = 0; i < 30 && !(await p.$(".score")); i++) {
        const t = await p.$eval(".qcard .qtext", (e) => e.textContent), opts = await p.$$eval(".opts .opt", (bs) => bs.map((b) => b.lastElementChild.textContent));
        const cands = bank.filter((x) => flatQ(x.q) === flatQ(t)), q = cands.length > 1 ? cands.find((x) => (x.o || []).every((o) => opts.includes(o))) : cands[0];
        if (!q) { ta2.problems.push(`TA2 ${id}: không nhận ra câu ` + t.slice(0, 50)); break; }
        n++;
        // ảnh lần đầu gặp mỗi dạng (mc, fill, tf) và câu có đoạn đọc (doc-hieu; câu đúng/sai của đề Tiếng Anh đều thuộc đoạn đọc)
        const kinds = [q.type].concat(q.p ? ["doc-hieu"] : []).filter((k) => !seen[k]); kinds.forEach((k) => (seen[k] = true));
        for (const k of kinds) { await check(`câu ${k}`); if (!snapped(k)) await snap(k); }
        const wrong = (q.type === "mc" && !seen.wrongMc) || (q.type === "fill" && !seen.wrongFill);
        if (wrong) { seen[q.type === "mc" ? "wrongMc" : "wrongFill"] = true; wrongN++; }
        await answer(q, !wrong);
        await p.click("#qzGo");
        const fb = await txt("#qzFb");
        for (const k of kinds) { await check(`câu ${k} sau Kiểm tra`); if (!snapped(k + "-kiem-tra")) await snap(k + "-kiem-tra"); }
        if (wrong) r[q.type + "Wrong"] = /^Not quite\. Answer: /.test(fb) && /Report a problem$/.test(fb) && (await txt("#qzGo")) === "Next question";
        else if (!r.rightFb) r.rightFb = /^Correct!/.test(fb);
        if (wrong && q.type === "fill" && !seen.report) { // báo câu sai: hộp lí do tiếng Anh, phải chọn lí do, gửi xong
          seen.report = true;
          await p.click(".rp-link"); await p.waitForSelector(".report-box");
          r.rpBox = (await txt(".report-box")) === "What's wrong with this question? Wrong answerConfusing questionSpelling mistakeOther Note (optional, up to 200 characters) SendCancel"
            && (await p.$eval(".report-note", (e) => e.placeholder)) === "Write more if you like" && (await p.$eval(".rsn", (e) => e.getAttribute("aria-label"))) === "Reason";
          await p.click(".report-box [type=submit]"); r.rpNeed = (await txt(".rp-err")) === "Please choose a reason.";
          await check("hộp báo câu sai"); if (!snapped("bao-cau-sai")) await snap("bao-cau-sai");
          await p.click('.rsn .opt[data-r="typo"]'); await p.click(".report-box [type=submit]"); await p.waitForSelector(".rp-done");
          r.rpDone = (await txt(".rp-done")) === "Thanks! Ask your parents or teacher to send this question to OnUp." && (await txt(".rp-link")) === "Reported";
          await check("đã báo câu sai"); if (!snapped("bao-cau-sai-xong")) await snap("bao-cau-sai-xong");
        }
        if (n === 3) { // đã trả lời: nút Back hỏi "End practice and leave?"; "← Exit" hỏi "End practice and see your results? You've answered 3/25 questions."; cả hai có link "Save and finish later →" (UX24)
          await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
          await check("hộp rời trang, đã trả lời"); r.leave1 = (await txt("#leaveBox")) === "End practice and leave?Your answers so far will be saved. End practiceKeep practising Save and finish later →"; // link "Để sau" (Phiên UX24, X71)
          if (!snapped("roi-trang-da-lam")) await snap("roi-trang-da-lam");
          await p.click("#leaveNo"); await p.waitForTimeout(100);
          await p.click("#qzExit"); r.exit1 = (await txt("#qzFb .confirm")) === "End practice and see your results? You've answered 3/25 questions.End practiceKeep goingSave and finish later →";
          await check("hộp Dừng ôn, đã trả lời"); if (!snapped("dung-on")) await snap("dung-on");
          await p.click("#qzNo");
          r.stay = !(await p.$("#leaveBox")) && (await p.evaluate(() => location.hash)) === "#/quiz/" + id;
        }
        await p.click("#qzGo");
      }
      await p.waitForSelector(".score");
      const res = await check("màn kết quả"), d10 = String(Math.round(((25 - wrongN) / 25) * 40) / 4);
      r.n = n; r.wrongN = wrongN;
      // so chữ sau khi bỏ hết khoảng trắng (các khối liền nhau không có khoảng trắng giữa); UX1: lời khen, nút "Review N mistakes", câu sai thu gọn
      const flatRes = res.replace(/\s+/g, ""), flatHead = `${title} · Practice Excellent, ${who}! ${d10}/10 ${25 - wrongN}/25 correct Time:`.replace(/\s+/g, "");
      r.result = (await txt(".score")) === `${d10}/10` && flatRes.startsWith(flatHead) && /Bytopic/.test(flatRes) && /BylevelKnow/.test(flatRes)
        && flatRes.includes(`Reviewmistakes(${wrongN})`) && /Youranswer:/.test(flatRes) && /taptoseetheanswerandguide/.test(flatRes) && /Answer:/.test(flatRes) && /Reported/.test(flatRes) && /Reportaproblem/.test(flatRes)
        && (await txt("#qzRetry")) === `Review ${wrongN} mistakes` && (await txt("#qzAgain")) === "Try the whole test again" && (await txt("#qzHome")) === "Go to home" && (await txt("#toast")) === "Result saved"
        && (await p.$$eval("details.rv", (d) => d.length === 2 && d.every((x) => !x.open)));
      r.saved = await p.evaluate((id) => { const x = Store.resultsFor(Store.sessionUser().id)[0]; return !!x && x.refId === id && x.subject === "Tiếng Anh" && x.label === Store.bank(id).title && x.t === 25 && x.mode === "practice"; }, id);
      if (!snapped("ket-qua")) await snap("ket-qua", true);
      // UX14 (X48): chủ đề cần ôn thêm có nút "Practise N questions: <chủ đề>" tới đề "Ôn chủ đề" (#/chu-de/<khối>/ta/<chủ đề>)
      r.topicGo = await p.$$eval("#qzTopics .qz-go a.btn", (as) => as.map((a) => { // chữ nút|địa chỉ|số câu của đề Ôn chủ đề đó theo danh mục (tối đa 10; Phiên UX29: nút ghi số câu thật)
        const h = a.getAttribute("href"), [, , g, code, t] = h.split("/"), x = (window.ONTAP_SEED_TOPICS[`${g}-${code}.js`] || []).find((y) => y[0] === decodeURIComponent(t));
        return [a.textContent.replace(/\s+/g, " ").trim(), h, x ? Math.min(10, x[1]) : 0].join("|"); }));
      // bảng câu (UX11, X42) bằng tiếng Anh: nhãn, chú thích, dòng nhắc; chạm ô câu đúng đầu tiên mở hộp "Question N · Correct", "Close" đóng hộp
      { const sh = await sheetOf(p), i = sh ? sh.st.indexOf("o") : -1;
        r.sheet = !!sh && sh.label === "Answers" && sh.st.length === 25 && sh.st.split("x").length - 1 === wrongN && sh.review === wrongN && sh.key === `Correct (${25 - wrongN})Not correct (${wrongN})` && sh.tap === "Tap a number to review that question." && sh.after;
        if (i >= 0) {
          await p.click(`#qzSheet .qz-cell[data-i="${i}"]`); await p.waitForSelector("#qzPeek:not([hidden])");
          await check("bảng câu, xem câu đúng"); if (!snapped("bang-cau")) await snap("bang-cau");
          r.peek = new RegExp(`^Question ${i + 1} · Correct ?Close`).test(await txt("#qzPeek")) && /Answer: /.test(await txt("#qzPeek")) && (await p.$eval(`#qzSheet .qz-cell[data-i="${i}"]`, (b) => b.getAttribute("aria-label"))) === `Question ${i + 1}, correct`;
          await p.click("#qzPeekClose"); r.peek = r.peek && !!(await p.$("#qzPeek[hidden]"));
        }
      }
      // ôn lại câu sai (UX1) bằng tiếng Anh: lượt chỉ có 2 câu, dừng giữa chừng hỏi "Stop reviewing…", kết quả ghi "Reviewing mistakes", không lưu thêm kết quả
      const nSaved = await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).length);
      await p.click("#qzRetry"); await p.waitForSelector(".qcard");
      r.retryN = (await txt("#qzProg")) === "1 of 2";
      if (await p.$("#qzFill")) await p.fill("#qzFill", "zzz"); else await p.click(".opt >> nth=0");
      await p.click("#qzGo"); await check("ôn lại câu sai"); if (!snapped("on-lai-cau-sai")) await snap("on-lai-cau-sai");
      await p.click("#qzExit"); r.retryExit = (await txt("#qzFb .confirm")) === "Stop reviewing your mistakes? This round is not scored.StopKeep going";
      await p.click("#qzYes"); await p.waitForSelector(".score");
      const rr = await check("kết quả ôn lại câu sai");
      r.retryResult = (await txt("#view .panel .label")) === `${title} · Reviewing mistakes` && /Reviewing your mistakes is not scored\./.test(rr) && (await txt("#qzAgain")) === "Try the whole test again"
        && (await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).length)) === nSaved;
      if (!snapped("ket-qua-on-lai")) await snap("ket-qua-on-lai", true);
      // làm như thi: 2 câu rồi nộp sớm bằng nút "Finish test" (UX5, X6); nút Back hỏi "Finish the test and leave?"
      await p.goto(BASE + "/#/home"); await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qExam");
      // UX5: thẻ "Last time" (lượt ôn luyện vừa xong), chip đồng hồ "35:00 left" (aria-label "Time left"), tiến độ "1 of 25", nút "Finish test"
      r.prevEn = /^Last time: \d+\/25 correct$/.test(await txt("#qPrev b")) && /^Today \d\d:\d\d · practice( · \d+ (seconds?|minutes?))?$/.test(await txt("#qPrev .muted"));
      await p.click("#qExam");
      r.examTop = (await txt("#qzSubmit")) === "Finish test" && new RegExp(`^(${minutes}:00|${minutes - 1}:5\\d) left$`).test(await txt("#qzTimer")) && (await p.$eval("#qzTimer", (e) => e.getAttribute("aria-label"))) === "Time left"
        && (await txt("#qzProg")) === "1 of 25" && !(await p.$("#qzExit"));
      for (let k = 0; k < 2; k++) { if (await p.$("#qzFill")) await p.fill("#qzFill", "x"); else await p.click(".opt >> nth=0"); r.examBtn = (await txt("#qzGo")) === "Answer" && (await txt("#qzSkip")) === "Skip"; await p.click("#qzGo"); }
      await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
      await check("hộp rời trang, làm như thi"); r.leaveExam = (await txt("#leaveBox")) === "Finish the test and leave?Unanswered questions count as wrong. Finish testKeep going Save and finish later →"; // link "Để sau" (Phiên UX24, X71)
      await p.click("#leaveNo"); await p.click("#qzSubmit");
      r.exitExam = (await txt("#qzFb .confirm")) === "Finish test now? 23 questions are not done and will count as wrong.Finish testKeep going"; // 9n: ghi số câu còn trống
      if (!snapped("nop-bai")) await snap("nop-bai");
      await p.click("#qzYes"); await p.waitForSelector(".score");
      const ex = await check("kết quả làm như thi");
      r.examResult = (await txt("#view .panel .label")) === `${title} · Test mode` && /\/25 correct/.test(ex) && /\(no answer\)/.test(ex) && (await txt("#toast")) === "Result saved" && !/,\d/.test(await txt(".score"));
      /* đề "Ôn chủ đề" tiếng Anh (UX14, X48), mở từ nút đầu ở màn kết quả lượt ôn luyện: tên "English 4 · Topic practice · <chủ đề>", nhãn
         "Grade 4 · English · Topic practice", chỉ có Practice; làm đúng hết (câu nào cũng của chủ đề đó): màn kết quả tiếng Anh, kết quả lưu
         refId chu-de:<khối>:ta:<chủ đề>, môn và tên đề tiếng Việt như danh mục */
      const g = +/\d+/.exec(title)[0], go0 = (r.topicGo[0] || "|").split("|")[1], topic = go0 ? decodeURIComponent(go0.split("/").pop()) : "", enTitle = `English ${g} · Topic practice · ${topic}`;
      if (go0) {
        await p.goto(BASE + "/" + go0); await p.waitForSelector("#qPractice");
        const tOpen = await check("Ôn chủ đề, màn mở đề");
        r.topicOpen = (await txt(".hero h1")) === enTitle && (await txt(".hero .label")) === label + " · Topic practice" && !(await p.$("#qExam")) && (await txt("#qPractice b")) === "Practice"
          && (await txt("#view .linkbtn")) === "← Home" && (await p.$eval("#view > .stack", (e) => e.getAttribute("lang"))) === "en" && /(questions on this topic (from \d+ )?in the Grade|The only question on this topic)/.test(tOpen);
        if (!snapped("on-chu-de")) await snap("on-chu-de");
        const pool = await p.evaluate((g) => Store.banks(g).filter((b) => b.seed && b.file === g + "-ta.js").flatMap((b) => b.questions || []), g);
        await p.click("#qPractice");
        let tn = 0;
        for (let i = 0; i < 12 && !(await p.$(".score")); i++) {
          const q = await currentOn(p, pool); // so cả các ô của câu (nhiều câu sắp xếp cùng đề bài "Put the words in the correct order.")
          if (!q || q.topic !== topic) { ta2.problems.push(`TA2 Ôn chủ đề "${topic}": câu không thuộc chủ đề: ` + (await txt(".qcard .qtext")).slice(0, 50)); break; }
          tn++;
          if (["mc", "fill", "tf"].includes(q.type)) await answer(q, true); else await answerOn(p, q, true, false);
          await p.click("#qzGo"); await check("Ôn chủ đề, câu " + tn); await p.click("#qzGo");
        }
        await endRecap(p); await p.waitForSelector(".score");
        const tRes = await check("Ôn chủ đề, màn kết quả");
        r.topicResult = (await txt("#qzScore .label")) === `${enTitle} · Practice` && tn >= 1 && tn <= 10 && new RegExp(`^Excellent, ${who}!`).test(await txt(".praise")) && /Time:/.test(tRes);
        r.topicSaved = await p.evaluate(([ref, n]) => { const x = Store.resultsFor(Store.sessionUser().id)[0]; return !!x && x.refId === ref && x.source === "bank" && x.subject === "Tiếng Anh" && x.label === `Tiếng Anh ${ref.split(":")[1]} · Ôn chủ đề · ${ref.split(":").slice(3).join(":")}` && x.t === n && x.r === n; }, [`chu-de:${g}:ta:${topic}`, tn]);
        if (!snapped("ket-qua-on-chu-de")) await snap("ket-qua-on-chu-de", true);
      }
      ta2.runs.push(r);
    }
    // bài ôn IOE 4 trong khung (Bin): nút quay lại, dòng ghi chú, hộp hỏi khi rời bài đang làm, thông báo lưu điểm
    await signIn("Bin", PINS.Bin);
    await p.goto(BASE + "/#/play/ioe-4"); await p.waitForTimeout(1500);
    const io = { note: await txt(".player .note"), back: await txt(".player .linkbtn"), lang: await p.$eval("#view > .player", (e) => e.getAttribute("lang")), title: await p.$eval(".player .note", (e) => e.title) };
    const fr = p.frames().find((f) => /modules\/ioe-4/.test(f.url()));
    await fr.click(".unit >> nth=0"); await fr.waitForSelector("#endBtn");
    await p.click(".player [data-go]"); await p.waitForSelector("#leaveBox");
    io.leave = await txt("#leaveBox"); (await p.evaluate(audit)).forEach((x) => ta2.problems.push(`TA2 · ${scheme} · bài ôn IOE: ${x}`));
    if (!snapped("ioe-roi-bai")) await snap("ioe-roi-bai");
    await p.click("#leaveNo");
    await fr.evaluate(() => ontapReport({ label: "School Level · Test 1", mode: "exam", subject: "ta", r: 24, t: 30, s: 900 })); await p.waitForTimeout(200);
    io.toast = await txt("#toast");
    // rời bài đang làm dở qua hộp hỏi (chốt rời trang còn giữ cho đến khi đồng ý rời)
    await p.click(".player [data-go]"); await p.waitForSelector("#leaveBox"); await p.click("#leaveYes"); await p.waitForTimeout(300);
    io.left = await p.evaluate(() => location.hash);
    ta2["ioe-" + scheme] = io;
    // phụ huynh xem thử đề Tiếng Anh: dòng "Chế độ xem thử" vẫn tiếng Việt, còn lại tiếng Anh
    await signIn("Mẹ Bin", PINS["Mẹ Bin"]);
    await p.goto(BASE + "/#/quiz/ta4-ck1-de1"); await p.waitForSelector("#qPractice");
    ta2["parent-" + scheme] = { notice: await txt(".notice"), lang: await p.$eval(".notice", (e) => e.getAttribute("lang")), h1: await txt(".hero h1"), btn: await txt("#qPractice b") };
    (await p.evaluate(audit)).forEach((x) => ta2.problems.push(`TA2 · ${scheme} · xem thử: ${x}`));
    if (!snapped("xem-thu")) await snap("xem-thu");
    // đề Toán 4 vẫn tiếng Việt, không có lang="en"
    await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await p.waitForSelector("#qPractice");
    ta2["toan-" + scheme] = { h1: await txt(".hero h1"), btn: await txt("#qPractice b"), lang: await p.$eval("#view > .stack", (e) => e.getAttribute("lang")) };
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/tieng-anh/ta2-<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ta2.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ta2.shots.includes(n + "-light") || !ta2.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTTA}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTTA}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("TA2:", ta2.runs, { ioe: [ta2["ioe-light"], ta2["ioe-dark"]], parent: [ta2["parent-light"], ta2["parent-dark"]], toan: [ta2["toan-light"], ta2["toan-dark"]] }, "chữ Việt:", ta2.vi, "problems:", ta2.problems);
  const TA2_SHOTS = ["mo-de", "roi-trang-chua-lam", "thoat-de", "mc", "mc-kiem-tra", "fill", "fill-kiem-tra", "tf", "tf-kiem-tra", "doc-hieu", "doc-hieu-kiem-tra", "bao-cau-sai", "bao-cau-sai-xong", "roi-trang-da-lam", "dung-on", "ket-qua", "bang-cau", "on-lai-cau-sai", "ket-qua-on-lai", "nop-bai", "ioe-roi-bai", "xem-thu", "on-chu-de", "ket-qua-on-chu-de"];
  const ta2OK = !ta2.problems.length && !ta2.vi.length && ta2.runs.length === 4
    // UX14: nút "Practise N questions: …" ở màn kết quả (N: số câu thật, Phiên UX29), đề "Ôn chủ đề" tiếng Anh
    && ta2.runs.every((r) => r.topicGo.length >= 1 && r.topicGo.length <= 3 && r.topicGo.every((x) => { const [t, h, n] = x.split("|"); return +n > 0 && /^#\/chu-de\/(4|6)\/ta\/./.test(h) && t === `Practise ${n} ${n === "1" ? "question" : "questions"}: ${decodeURIComponent(h.split("/").pop())}`; })
      && r.topicOpen && r.topicResult && r.topicSaved)
    && ta2.runs.every((r) => r.sheet && r.peek && r.open && r.leave0 && r.exit0 && r.exit0Home && r.n === 25 && r.wrongN === 2 && r.mcWrong && r.fillWrong && r.rightFb && r.rpBox && r.rpNeed && r.rpDone && r.leave1 && r.exit1 && r.stay && r.result && r.saved && r.retryN && r.retryExit && r.retryResult && r.examBtn && r.prevEn && r.examTop && r.leaveExam && r.exitExam && r.examResult)
    && ["light", "dark"].every((sc) => { const io = ta2["ioe-" + sc], pa = ta2["parent-" + sc], to = ta2["toan-" + sc];
      return io.note === "Score saved" && io.back === "← Home" && io.lang === "en" && io.title === "Your score is saved to your profile each time you finish." && io.leave === "Leave this practice set?Your unfinished work won't be saved. LeaveStay" && io.toast === "Result saved: 24/30 correct" && io.left === "#/home"
        && pa.notice === "Chế độ xem thử: điểm không được lưu." && pa.lang === "vi" && pa.h1 === "English 4 · End-of-term 1 · Test 1" && pa.btn === "Practice"
        && to.h1 === "Toán 4 · Cuối kì I · Đề 1" && to.btn === "Ôn luyện" && to.lang === null; })
    && TA2_SHOTS.every((n) => ta2.shots.includes(`ta2-${n}-light`) && ta2.shots.includes(`ta2-${n}-dark`));

  step("module wrong list: a correct answer anywhere removes the question (L27)");
  /* Bài ôn dạng trang (Phiên 9f): làm đúng một câu ở bất kì chế độ nào (cả đề thi thử) thì câu ra khỏi danh sách "Ôn câu sai"
     (localStorage u_<mã học sinh>__<khóa bài>_wrong[_<môn>]); làm sai, Bỏ qua, nộp đề còn câu chưa làm thì vào danh sách như cũ.
     Na lớp 6 (l6-giua-ki-1, Ngữ văn) và Bin lớp 4 (l4-giua-ki-1, Tiếng Việt): Đề 1 chọn sai câu thứ 4 (câu vào danh sách), làm lại
     Đề 1 đúng hết (20/20, danh sách trống, không có nút "Ôn câu sai"); ghi sẵn một mã câu ngoài Đề 1 rồi làm Đề 1 đúng hết: trang
     đầu có chữ giải thích luật mới, màn kết quả có dòng "Lần này bạn không sai câu nào…" ngay trên nút "Ôn câu sai (1)" và qua
     kiểm tra 360px trong khung. Đáp án đọc bằng buildTest(môn, "all", 0) của khung (câu theo đúng thứ tự hàm trả về).
     IOE 4 (Bin), IOE 6 (Na): ghi sẵn mã câu trắc nghiệm đầu tiên của đề tiếp theo, Skip đến câu đó, trả lời đúng, Finish test now:
     câu đó ra khỏi danh sách, câu bỏ qua và chưa làm vào danh sách; rồi Review mistakes làm đúng một câu, End practice: dòng
     "No mistakes this time…" bằng tiếng Anh. Ảnh 360px sáng/tối ở tests/screenshots/l27/ (bản ghép <tên>.jpg). */
  const l27 = { problems: [], shots: [], runs: [] };
  const OUTL27 = OUT + "l27/"; fs.mkdirSync(OUTL27, { recursive: true });
  const L27_KEY = { "l6-giua-ki-1": "gk1-l6-v1", "l4-giua-ki-1": "gk1-l4-v1", "ioe-4": "ioe4v1", "ioe-6": "ioe6v2" };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L27: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console L27: " + m.text()); });
    const signIn = async (who, pin) => { await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); } await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForTimeout(400); };
    let fr = null; // khung bài ôn đang mở
    const openMod = async (m) => {
      await p.goto(BASE + "/#/home"); await p.waitForTimeout(150); await p.goto(BASE + "/#/play/" + m);
      for (let i = 0; i < 60 && !(fr = p.frames().find((f) => f.url().includes(`/modules/${m}/`))); i++) await p.waitForTimeout(100);
      await fr.waitForSelector(".stab, .unit"); await p.waitForTimeout(150);
    };
    const wrongKeyOf = (m, who, sid) => `u_${ids[who]}__${L27_KEY[m]}_wrong${sid ? "_" + sid : ""}`;
    const getWrong = (k) => p.evaluate((k) => JSON.parse(localStorage.getItem(k) || "[]"), k);
    const setWrong = (k, v) => p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [k, v]);
    const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
    const ftxt = (sel) => fr.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const resBtns = () => fr.$$eval("#resBtns button", (bs) => bs.map((b) => b.textContent.trim()).join("|"));
    const wrongPanel = () => fr.evaluate(() => { const s = [...document.querySelectorAll("section.sec")].find((x) => /^(Ôn câu sai|Review Mistakes)$/.test((x.querySelector("h2") || {}).textContent)); return s ? s.querySelector(".panel > div").textContent.replace(/\s+/g, " ").trim() : ""; });
    const noteAboveBtns = () => fr.$eval("#wrongNote", (e) => e.nextElementSibling && e.nextElementSibling.id === "resBtns");
    // kiểm tra 360px trong khung (màn kết quả của bài ôn) và trang app bọc ngoài
    const check = async (label) => { (await fr.evaluate(audit)).forEach((x) => l27.problems.push(`L27 · ${scheme} · ${label}: ${x}`)); (await p.evaluate(audit)).forEach((x) => l27.problems.push(`L27 · ${scheme} · ${label} (trang app): ${x}`)); };
    // chụp cả màn kết quả trong khung: khung cao theo màn hình (body.playing), nên tạm kéo màn hình cao bằng nội dung khung rồi trả lại 740px
    const snap = async (n) => {
      const h = await fr.evaluate(() => document.documentElement.scrollHeight), top = await p.$eval(".player iframe", (e) => Math.round(e.getBoundingClientRect().top));
      await p.setViewportSize({ width: 360, height: Math.min(1600, Math.max(740, top + h + 12)) }); await p.waitForTimeout(150);
      await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; }); // thông báo lưu điểm đè lên nút
      await p.screenshot({ path: `${OUTL27}${n}-${scheme}.png` });
      await p.setViewportSize({ width: 360, height: 740 }); await p.waitForTimeout(100);
      l27.shots.push(`${n}-${scheme}`);
    };
    // Bài ôn l4/l6: làm Đề k+1 của môn sid, câu thứ wrongAt (từ 0) cố ý sai; trả về các câu của đề (kind, a, ans, key)
    const doTest = async (sid, k, wrongAt) => {
      const qs = await fr.evaluate(([sid, k]) => buildTest(sid, "all", k).map((q) => ({ kind: q.kind, a: q.a, ans: q.ans, key: wkey(q) })), [sid, k]);
      await fr.click(`.tb[data-k="${k}"]`); await fr.waitForSelector("#endBtn");
      for (let i = 0; i < qs.length; i++) {
        const q = qs[i], prog = await ftxt("#gridBtn"); // Phiên 9o: số câu ở nút mở bảng số câu, không còn chip ở thanh trên
        if (prog !== `Câu ${i + 1}/${qs.length}`) { l27.problems.push(`L27 · ${scheme} · ${sid} Đề ${k + 1}: câu ${i + 1} mà khung ghi "${prog}"`); break; }
        if (q.kind === "mc") await fr.click(i === wrongAt ? `.opt:not([data-o="${q.a}"]) >> nth=0` : `.opt[data-o="${q.a}"]`);
        else await fr.fill("#fillIn", i === wrongAt ? "zzz" : q.ans[0]);
        await fr.click("#goBtn");
      }
      await endRecapMod(fr); // Phiên 9o: trả lời hết thì tới màn "Xem lại bài làm" trước khi nộp
      await fr.waitForSelector("#resBtns");
      return qs;
    };
    for (const [m, who, pin, sid] of [["l6-giua-ki-1", "Na", "4444", "van"], ["l4-giua-ki-1", "Bin", PINS.Bin, "tv"]]) {
      const r = { m, scheme }, key = wrongKeyOf(m, who, sid);
      await signIn(who, pin); await openMod(m);
      await fr.click(`.stab[data-sid="${sid}"]`); await fr.waitForSelector(`.stab[data-sid="${sid}"][aria-pressed="true"]`);
      const name = await fr.evaluate((sid) => SUBJ[sid].name, sid);
      r.empty = same(await getWrong(key), []);
      // Đề 1, sai câu thứ 4: câu đó vào danh sách
      const qs = await doTest(sid, 0, 3);
      r.wrong1 = same(await getWrong(key), [qs[3].key]) && (await ftxt(".score")).startsWith("9,5") && /Ôn câu sai \(1\)/.test(await resBtns()) && !(await fr.$("#wrongNote"));
      await fr.click("#resBtns .ghost"); await fr.waitForSelector(".tb");
      // làm lại Đề 1 đúng hết (làm như thi): câu được bỏ khỏi danh sách, không còn nút "Ôn câu sai"
      await doTest(sid, 0, -1);
      r.clean = same(await getWrong(key), []) && (await ftxt(".score")).startsWith("10") && !/Ôn câu sai/.test(await resBtns()) && !(await fr.$("#wrongNote")) && !(await fr.$(".review"));
      // ghi sẵn một câu ngoài Đề 1 (câu từ lần trước / bài khác), mở lại bài ôn: trang đầu ghi luật mới
      const extra = await fr.evaluate(([sid, keys]) => SUBJ[sid].items.find((it) => !it.rd && !it.g && !keys.includes(it.id)).id, [sid, qs.map((q) => q.key.split("#")[0])]);
      await setWrong(key, [extra]); await openMod(m);
      await fr.click(`.stab[data-sid="${sid}"]`); await fr.waitForSelector(`.stab[data-sid="${sid}"][aria-pressed="true"]`);
      r.home = (await wrongPanel()) === `Có 1 câu bạn từng làm sai ở môn ${name}. Làm đúng câu đó ở bất kì phần nào (ôn theo bài, đề thi thử hay ôn câu sai) thì câu được bỏ khỏi danh sách.` && (await ftxt("#wrongBtn")) === "Ôn 1 câu sai";
      await fr.evaluate(() => document.querySelector("#wrongBtn").scrollIntoView({ block: "center" })); await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.waitForTimeout(100);
      await p.screenshot({ path: `${OUTL27}trang-dau-${m}-${scheme}.png` }); l27.shots.push(`trang-dau-${m}-${scheme}`);
      // Đề 1 đúng hết: dòng "Lần này bạn không sai câu nào…" ngay trên nút "Ôn câu sai (1)"
      await doTest(sid, 0, -1);
      r.note = (await ftxt("#wrongNote")) === "Lần này bạn không sai câu nào. Danh sách Ôn câu sai còn 1 câu từ các lần làm trước." && (await noteAboveBtns())
        && (await resBtns()) === "Làm Đề 2|Ôn câu sai (1)|Trang chủ" && same(await getWrong(key), [extra]) && (await ftxt(".score")).startsWith("10");
      await check(`${m} kết quả`); await snap(`ket-qua-${m}`);
      l27.runs.push(r);
    }
    // Bài ôn IOE: trả lời đúng câu đang hiện theo dữ liệu trong khung (S.qs[S.i]; mọi dạng câu)
    const answerIoe = async () => {
      const q = await fr.evaluate(() => { const q = S.qs[S.i]; return { o: !!q.o, a: q.a, t: q.t, ans: q.ans, w: q.w, miss: q.miss, tiles: q.tiles, say: !!q.say }; });
      if (q.o || q.t === "e") await fr.click(`.opt[data-o="${q.a}"]`);
      else if (q.ans) await fr.fill("#fillIn", q.ans[0]);
      else if (q.t === "l") await fillLetters(fr, q.miss.map((x) => q.w[x]), l27.problems, `L27 · ${scheme}`); // L46: đọc lại, gõ lại một lần
      else for (let i = 0; i < q.tiles.length; i++) await fr.click(`#pool .tile[data-k="${q.tiles.findIndex((t) => t.i === i)}"]`); // xếp từ, xếp chữ: bấm theo thứ tự gốc
      return q.t + (q.say ? "+say" : "");
    };
    for (const [m, who, pin] of [["ioe-4", "Bin", PINS.Bin], ["ioe-6", "Na", "4444"]]) {
      const r = { m, scheme }, key = wrongKeyOf(m, who);
      await signIn(who, pin); await openMod(m);
      const before = await getWrong(key);
      // đề tiếp theo của bài (như nút Start Test), câu trắc nghiệm đầu tiên của đề
      const t = await fr.evaluate(async () => { await TTS.ready; const tk = defaultTrack(), k = nextTest(tk), qs = buildTest(tk, k, !canListen()), i = qs.findIndex((q) => q.o && !q.say); return { i, id: qs[i].id, a: qs[i].a, ids: qs.map((q) => q.id), label: `${TRACKS[tk].name} · Test ${k + 1}` }; });
      await setWrong(key, before.concat(t.id)); await openMod(m);
      const n0 = before.length + 1;
      r.home = (await wrongPanel()) === `You have ${n0} questions to review. Answer one correctly in any practice or test and it leaves the list.` && (await ftxt("#wrongBtn")) === `Review ${n0} questions`;
      await fr.click("#heroBtn"); await fr.waitForSelector("#endBtn");
      r.label = (await ftxt(".qhead .label")) === t.label;
      for (let j = 0; j < t.i; j++) await fr.click("#skipBtn");
      r.at = (await ftxt("#gridBtn")) === `${t.i + 1} of ${t.ids.length}`; // Phiên 9o: số câu ở nút mở bảng số câu
      await fr.click(`.opt[data-o="${t.a}"]`); await fr.click("#goBtn");
      await fr.click("#endBtn"); await fr.waitForSelector("#yesEnd"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns");
      // câu làm đúng ra khỏi danh sách; câu bỏ qua, chưa làm vào danh sách
      const want = [...new Set(before.concat(t.ids))].filter((x) => x !== t.id), after = await getWrong(key);
      r.list = same(after, want) && !after.includes(t.id);
      r.result = (await ftxt(".score")) === `1/${t.ids.length}` && /Questions to review \(/.test(await ftxt("#view")) && (await resBtns()).includes(`Review mistakes (${want.length})`) && !(await fr.$("#wrongNote"));
      // Review mistakes: làm đúng một câu rồi End practice: lượt không sai câu nào, danh sách còn câu từ trước
      await fr.click("#resBtns button:has-text('Review mistakes')"); await fr.waitForSelector("#endBtn");
      r.kind = await answerIoe();
      await fr.click("#goBtn"); r.fb = /^Correct!/.test(await ftxt("#fb"));
      await fr.click("#endBtn"); await fr.waitForSelector("#yesEnd"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns");
      const n1 = want.length - 1;
      r.note = (await ftxt("#wrongNote")) === `No mistakes this time. Your review list still has ${n1} question${n1 > 1 ? "s" : ""} from earlier.` && (await noteAboveBtns())
        && (await resBtns()) === `Review mistakes (${n1})|Home` && (await getWrong(key)).length === n1 && (await ftxt(".score")) === "1/1" && !(await fr.$(".review"));
      await check(`${m} kết quả`); await snap(`ket-qua-${m}`);
      l27.runs.push(r);
    }
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/l27/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(l27.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!l27.shots.includes(n + "-light") || !l27.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTL27}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTL27}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("L27:", l27.runs, "problems:", l27.problems);
  const l27OK = !l27.problems.length && l27.runs.length === 8 && l27.runs.every((r) => Object.keys(r).every((k) => ["m", "scheme", "kind"].includes(k) || r[k] === true))
    && Object.keys(L27_KEY).every((m) => ["light", "dark"].every((sc) => l27.shots.includes(`ket-qua-${m}-${sc}`)));

  step("lesson pages l4, l6: numbers with thousands spaces stay on one line, no overlapping text (360px, 720px)");
  /* Bài ôn dạng trang l4-giua-ki-1, l6-giua-ki-1 viết số kiểu Việt Nam, ngăn hàng nghìn bằng khoảng trắng thường ("20 000", "2 500 000"); khi hiện
     ra, nbNum của trang đổi khoảng trắng đó thành khoảng trắng không ngắt (hợp đồng với bài ôn, CLAUDE.md). Bố Minh (quản trị, xem thử, không lưu
     điểm) mở từng bài trong khung ở 360px; với mỗi môn: trang đầu (tên bài), phần Ghi nhớ của từng bài, ôn luyện từng bài (mỗi câu lúc mới hiện và
     sau Kiểm tra, rồi màn kết quả), Đề 1 bấm Bỏ qua đến hết rồi màn kết quả (mọi câu cần xem lại, kèm đáp án, lời giải). Trong #view của khung: không
     đoạn chữ (text node) nào còn khoảng trắng thường giữa hai nhóm số, không số nào nằm trên hai dòng (Range.getClientRects), khung không tràn ngang. Câu điền
     trong dữ liệu có đáp án là số từ 4 chữ số: gõ đáp án ngăn hàng nghìn bằng khoảng trắng không ngắt (như chép từ màn hình) vẫn được chấm đúng;
     câu khác trả lời sai (ô điền) hoặc chọn ô đầu tiên, để thấy đáp án và lời giải.
     Chữ đè (chủ app yêu cầu 22/10/2026): mỗi màn trên còn chạy audit(…, "chữ") trong khung (chữ không đè lên nhau, không tràn khỏi ô). Trang đầu: bài
     có số ("Bài 3", "Bài 22–23") có cột số bài đúng tên ngắn; bài có tên ngắn là chữ (Tiếng Việt 4: “DT chung, riêng”, “Tên cơ quan”; Ngữ văn 6:
     “Từ đơn, từ phức”, “Biện pháp tu từ”…) không có cột số (.lrow.plain), chỉ có tên bài; tiêu đề phần Ghi nhớ là “Bài 3. <tên bài>” hoặc chỉ tên bài
     (trước đây “Nghĩa của từ. Nghĩa của từ”). Ở 720px (máy tính bảng) mở lại trang đầu và phần Ghi nhớ của mọi bài; IOE 4, IOE 6 ở 360px và 720px:
     trang đầu, câu đầu của Unit 1 trước và sau Check, câu đầu của Test 1, màn kết quả.
     L36 (Phiên 9l): trang môn KHTN của l6 đánh số bài, tên chương theo mục lục sách KHTN 6 Kết nối tri thức (bài ôn gốc theo sách Chân trời
     sáng tạo): đúng tên chương, số bài và thứ tự bài; mỗi phạm vi đề thi thử ghi đúng các bài sách của các bài trong phạm vi (ở nút chọn phạm vi
     và dòng phạm vi đầu trang), bài cùng một bài sách thì cùng phạm vi; không còn "Bài 35", "Bài 36", "Thang nhiệt độ Celsius".
     L37 (Phiên 9m): phần Ngữ văn của l6 theo sách Ngữ văn 6 tập một in năm 2026: phần Ghi nhớ của Bài 1, Bài 2 hiện ý về «Tia nắng hạt mưa»
     (Lệ Bình), «Hương và Phai» (Nguyễn Minh Châu); không còn tên hai văn bản cũ, tác giả, nhân vật của chúng; tên tác giả, nhân vật của hai văn
     bản mới chỉ làm lựa chọn sai ở câu hỏi về chính văn bản đó; bài của từng câu trong items giữ như cũ (lres lưu theo id bài, “Ôn câu sai”
     theo số thứ tự câu).
     L40, L41 (Phiên 9p): phần Toán, Tiếng Việt của l4 theo sách Toán 4, Tiếng Việt 4 tập một in năm 2026: phần Ghi nhớ của bài Động từ (n4)
     không còn “đã, đang, sẽ”, có động từ chỉ hoạt động di chuyển; lớp triệu ở Ghi nhớ Bài 11, số một tỉ ở Bài 12; mục Viết “Viết đoạn văn nêu
     ý kiến” là ý kiến về một câu chuyện (Mở đầu – Triển khai – Kết thúc), dàn ý và bảng kiểm của “Viết báo cáo thảo luận nhóm” có quốc hiệu,
     tiêu ngữ, người nhận, chữ kí (trang Viết mở ra ở 360px, chạy audit); không còn “Tìm x”, “Tổng của hai số lẻ”, “Nam Định”; bài và dạng câu
     của từng câu trong items, tên và thứ tự 4 mục Viết giữ như cũ (lres theo id bài, “Ôn câu sai” theo số thứ tự câu, wdraft_, wchk_ theo số
     thứ tự mục).
     L42 (Phiên 9q): phần Toán của l6 theo sách Toán 6 tập một in năm 2026: Ghi nhớ Bài 2 viết số La Mã bằng năm thành phần, số bằng tổng giá trị
     các thành phần (không còn quy tắc trừ); Ghi nhớ Bài 5 có “0 ≤ r < b”, r = 0 là phép chia hết; số đối ở Ghi nhớ Bài 14, không ở Bài 13 (kể
     cả trang Ghi nhớ đang hiện); không còn “ước nguyên của”, “NHA TRANG”, “Các bội của 6 nhỏ hơn 30”; bài và dạng câu của từng câu trong items
     giữ như cũ (lres theo id bài, “Ôn câu sai” theo số thứ tự câu). */
  const L42 = {
    items: "b1×5 b2×4 b3×4 b4×3 b5×4 b6×5 b7×3 b8×3 b9×4 b10×4 b11×3 b12×3 b13×4 b14×3 b15×3 b16×3 b17×4",
    kinds: "oooggooggotggffgffggoogggoggoogtgggooggfggfggoogggggoggoggoogg",
    notes: { b2: /năm thành phần: I = 1, V = 5, X = 10, IV = 4, IX = 9/, b5: /0 ≤ r < b/, b14: /số đối/ },
    old: /thì trừ|0 < r|ước nguyên của|NHA TRANG|Các bội của 6 nhỏ hơn 30|tính chất đặc trưng/g,
  };
  const l42 = { data: null, screen: {} };
  const L40 = {
    items: { toan: "b1×5 b2×5 b3×5 b4×4 b5×3 b7×4 b8×5 b10×4 b11×3 b12×4 b13×3 b14×3 b15×4 b17×4 b18×4 b19×4", tv: "n1×14 n2×14 n3×10 n4×16 n5×10 d1×6" },
    // dạng từng câu: o trắc nghiệm 4 lựa chọn, t đúng/sai, f điền, g sinh ngẫu nhiên, r bài đọc 4 câu
    kinds: { toan: "ofoggfffggooftgffggfggoooooootgofggoggooggoggoggotfgooggofggofgg", tv: "ooooooooootoooooooottoffooofoooooffttoooooooooooottooooooooootoorrrrrr" },
    writing: "Viết đoạn văn nêu ý kiến|Viết báo cáo thảo luận nhóm|Viết bài văn thuật lại một sự việc|Viết bài văn kể lại một câu chuyện",
    notes: { "toan b11": /hàng triệu, hàng chục triệu, hàng trăm triệu/, "toan b12": /1 000 000 000, đọc là một tỉ/, "tv n4": /di chuyển/ },
    old: /Tìm x|Tổng của hai số lẻ|mười triệu viết là|Số liền sau hơn số liền trước|Nam Định/gi,
  };
  const l40 = { data: {}, screen: {}, writing: [] };
  const L37 = {
    notes: { v1: "“Tia nắng hạt mưa” (Lệ Bình)", v2: "“Hương và Phai” (trích, Nguyễn Minh Châu)" },
    items: "v1×13 v2×13 v3×11 t1×14 t2×10 t3×13 t4×10 d×6",
    old: /Bắt nạt|Bức tranh của em gái tôi|Nguyễn Thế Hoàng Linh|Tạ Duy Anh|Kiều Phương/g,
    names: [["Tia nắng hạt mưa", /Lệ Bình/], ["Hương và Phai", /Nguyễn Minh Châu|(^|[^\p{L}])(Hương|Phai|Định)(?!\p{L})/u]],
  };
  const l37 = { data: null, screen: {} };
  const L36 = {
    chapters: ["Chương I. Mở đầu về Khoa học tự nhiên", "Chương II. Chất quanh ta", "Chương III. Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng",
      "Chương IV. Hỗn hợp. Tách chất ra khỏi hỗn hợp", "Chương V. Tế bào", "Chương VI. Từ tế bào đến cơ thể", "Chương VIII. Lực trong đời sống"],
    lessons: "k1 Bài 1|k2 Bài 1|k3 Bài 2–4|k4 Bài 5|k5 Bài 6|k6 Bài 7|k7 Bài 8|k8 Bài 9–10|k9 Bài 11|k10 Bài 11|k11 Bài 12|k13 Bài 13|k12 Bài 14|k14 Bài 15|k15 Bài 16|k17 Bài 18–20|k18 Bài 21|k19 Bài 22–23|k36 Bài 40|k35 Bài 40–41",
    notes: ["Bài 1–16", "Bài 1–11, 18–23, 40–41"],
  };
  let l36 = null;
  const mn = { problems: [], seen: {}, screens: 0, typed: [], want: 0 };
  // chữ đè (22/10/2026): ov.problems ghi chỗ sai, ov.screens số màn đã xét, ov.plain số dòng bài không đánh số đã thấy
  const ov = { problems: [], screens: 0, plain: 0, titles: 0 };
  const chu = async (fr, label) => { (await fr.evaluate(audit, "chữ")).forEach((x) => ov.problems.push(`${label}: ${x}`)); ov.screens++; };
  // trang đầu của một môn: bài có số có cột số bài đúng tên ngắn; bài khác là .lrow.plain, không có cột số
  const lessonRows = async (fr, sid, label) => {
    const r = await fr.evaluate((sid) => ({ plain: document.querySelectorAll("#view .lrow.plain").length, bad: SUBJ[sid].lessons.filter((l) => {
      const b = document.querySelector(`#view .lrow[data-l="${l.id}"]`), n = b && b.querySelector(".lnum");
      return !(b && (/^Bài\s/.test(l.short) ? n && n.textContent === l.short && !b.classList.contains("plain") : !n && b.classList.contains("plain")));
    }).map((l) => l.id + " " + l.short) }), sid);
    ov.plain += r.plain; r.bad.forEach((x) => ov.problems.push(`${label}: dòng bài ${x}`));
  };
  // phần Ghi nhớ: tiêu đề "Bài 3. <tên bài>", bài không đánh số chỉ có tên bài (không "Nghĩa của từ. Nghĩa của từ")
  const lessonTitle = async (fr, sid, l, label) => {
    const got = await fr.evaluate(([sid, l]) => { const L = SUBJ[sid].L[l], t = document.querySelector("#view h2").textContent.replace(/\s+/g, " ");
      return t === ((/^Bài\s/.test(L.short) ? L.short + ". " : "") + L.name).replace(/\s+/g, " ") ? null : t; }, [sid, l]);
    ov.titles++; if (got) ov.problems.push(`${label}: tiêu đề "${got}"`);
  };
  {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror số bài ôn: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console số bài ôn: " + m.text()); });
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForTimeout(400);
    for (const m of ["l4-giua-ki-1", "l6-giua-ki-1"]) {
      let fr = null;
      await p.goto(BASE + "/#/home"); await p.waitForTimeout(150); await p.goto(BASE + "/#/play/" + m);
      for (let i = 0; i < 60 && !(fr = p.frames().find((f) => f.url().includes(`/modules/${m}/`))); i++) await p.waitForTimeout(100);
      await fr.waitForSelector(".stab");
      mn.seen[m] = 0;
      // số có nhóm hàng nghìn trong #view của khung: còn khoảng trắng thường (kể cả chữ đang ẩn), hoặc đang hiện mà nằm trên hai dòng (các ô chữ của Range lệch nhau quá nửa dòng)
      const check = async (label) => {
        const r = await fr.evaluate(() => {
          const bad = [], re = /\d+(?:[ \u00a0]\d{3})+(?!\d)/g;
          let seen = 0;
          if (document.documentElement.scrollWidth > innerWidth) bad.push("tràn ngang: rộng " + document.documentElement.scrollWidth + "px");
          const tw = document.createTreeWalker(document.querySelector("#view"), NodeFilter.SHOW_TEXT);
          for (let n; (n = tw.nextNode());) for (const x of n.textContent.matchAll(re)) {
            if (x[0].includes(" ")) bad.push(`khoảng trắng thường: "${x[0]}"`);
            const rg = document.createRange(); rg.setStart(n, x.index); rg.setEnd(n, x.index + x[0].length);
            const rs = [...rg.getClientRects()].filter((b) => b.width > 0 && b.height > 0), tops = rs.map((b) => b.top);
            if (!rs.length) continue;
            seen++;
            if (Math.max(...tops) - Math.min(...tops) > Math.min(...rs.map((b) => b.height)) / 2) bad.push(`hai dòng: "${x[0].replace(/\u00a0/g, " ")}"`);
          }
          return { bad, seen };
        });
        mn.seen[m] += r.seen; mn.screens++;
        r.bad.forEach((x) => mn.problems.push(`${m} · ${label}: ${x}`));
        await chu(fr, `360 · ${m} · ${label}`);
      };
      // câu điền đang hiện là câu trong dữ liệu có đáp án số từ 4 chữ số: đáp án ngăn hàng nghìn bằng khoảng trắng không ngắt ("50 000"); không thì null
      const nbAns = (sid) => fr.evaluate((sid) => {
        const flat = (s) => String(s).replace(/<[^>]+>/g, "").replace(/___/g, "").replace(/\s+/g, ""), t = flat(document.querySelector(".qtext").textContent);
        const it = document.querySelector("#fillIn") && SUBJ[sid].items.find((x) => x.q && x.ans != null && flat(x.q) === t), a = it && String(it.ans).split("|")[0];
        return a && /^\d{4,}$/.test(a) ? a.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : null;
      }, sid);
      for (const sid of await fr.$$eval(".stab", (bs) => bs.map((b) => b.dataset.sid))) {
        await fr.click(`.stab[data-sid="${sid}"]`); await fr.waitForSelector(`.stab[data-sid="${sid}"][aria-pressed="true"]`);
        await check(`${sid}, trang đầu`); await lessonRows(fr, sid, `360 · ${m} · ${sid}, trang đầu`);
        if (m === "l6-giua-ki-1" && sid === "khtn") l36 = await fr.evaluate(() => ({
          groups: [...document.querySelectorAll("#view .grp")].map((g) => [g.querySelector(".grp-h").textContent, [...g.querySelectorAll(".lrow")].map((b) => b.dataset.l + " " + b.querySelector(".lnum").textContent)]),
          seg: [...document.querySelectorAll("#view .seg button")].map((b) => b.textContent), scopeText: SUBJ.khtn.scopeText,
          scopes: SUBJ.khtn.test.scopes.map((x) => ({ note: x.note, lessons: x.lessons })), shorts: SUBJ.khtn.lessons.map((l) => [l.id, l.short]),
          text: JSON.stringify([SUBJ.khtn.lessons, SUBJ.khtn.test, SUBJ.khtn.scopeText, SUBJ.khtn.items]) + document.querySelector("#view").textContent,
        }));
        if (m === "l6-giua-ki-1" && sid === "van") l37.data = await fr.evaluate(() => ({
          notes: Object.fromEntries(SUBJ.van.lessons.map((l) => [l.id, l.notes])),
          items: SUBJ.van.items.reduce((a, it) => { const z = a[a.length - 1]; if (z && z[0] === it.l) z[1]++; else a.push([it.l, 1]); return a; }, []).map(([l, n]) => l + "×" + n).join(" "),
          qs: SUBJ.van.items.flatMap((it) => (it.qs || [it]).map((x) => [(it.qs ? it.t + " · " : "") + x.q, (x.o || []).filter((_, i) => i !== (x.a || 0))])),
          text: JSON.stringify([SUBJ.van.lessons, SUBJ.van.items, SUBJ.van.writing, SUBJ.van.scopeText]) + document.querySelector("#view").textContent,
        }));
        if (m === "l6-giua-ki-1" && sid === "toan") l42.data = await fr.evaluate(() => ({
          notes: Object.fromEntries(SUBJ.toan.lessons.map((l) => [l.id, l.notes])),
          items: SUBJ.toan.items.reduce((a, it) => { const z = a[a.length - 1]; if (z && z[0] === it.l) z[1]++; else a.push([it.l, 1]); return a; }, []).map(([l, n]) => l + "×" + n).join(" "),
          kinds: SUBJ.toan.items.map((it) => (it.g ? "g" : it.o ? (it.o.length === 4 ? "o" : "?") : it.tf !== undefined ? "t" : "f")).join(""),
          text: JSON.stringify([SUBJ.toan.lessons, SUBJ.toan.items]) + document.querySelector("#view").textContent,
        }));
        if (m === "l4-giua-ki-1") l40.data[sid] = await fr.evaluate((sid) => ({
          notes: Object.fromEntries(SUBJ[sid].lessons.map((l) => [l.id, l.notes])),
          items: SUBJ[sid].items.reduce((a, it) => { const z = a[a.length - 1]; if (z && z[0] === it.l) z[1]++; else a.push([it.l, 1]); return a; }, []).map(([l, n]) => l + "×" + n).join(" "),
          kinds: SUBJ[sid].items.map((it) => (it.rd ? (it.qs.length === 4 ? "r" : "?") : it.g ? "g" : it.o ? (it.o.length === 4 ? "o" : "?") : it.tf !== undefined ? "t" : "f")).join(""),
          writing: (SUBJ[sid].writing || []).map((w) => ({ title: w.title, prompt: w.prompt, outline: w.outline, checklist: w.checklist })),
          text: JSON.stringify([SUBJ[sid].lessons, SUBJ[sid].items, SUBJ[sid].writing || []]) + document.querySelector("#view").textContent,
        }), sid);
        mn.want += await fr.evaluate((sid) => SUBJ[sid].items.filter((x) => x.q && x.ans != null && /^\d{4,}$/.test(String(x.ans).split("|")[0])).length, sid);
        for (const l of await fr.$$eval(".lrow", (bs) => bs.map((b) => b.dataset.l))) {
          await fr.click(`.lrow[data-l="${l}"]`); await check(`${sid} ${l}, ghi nhớ`); await lessonTitle(fr, sid, l, `360 · ${m} · ${sid} ${l}, ghi nhớ`);
          if (m === "l6-giua-ki-1" && sid === "van" && L37.notes[l]) l37.screen[l] = await fr.$$eval("#view .notes li", (li) => li.map((x) => x.textContent.replace(/\s+/g, " ")));
          if (m === "l6-giua-ki-1" && sid === "toan") l42.screen[l] = await fr.$$eval("#view .notes li", (li) => li.map((x) => x.textContent.replace(/\s+/g, " ")));
          if (m === "l4-giua-ki-1") l40.screen[`${sid} ${l}`] = await fr.$$eval("#view .notes li", (li) => li.map((x) => x.textContent.replace(/\s+/g, " ")));
          await fr.click("#goBtn");
          for (let i = 1; i <= 80 && (await fr.$("#skipBtn")); i++) {
            await check(`${sid} ${l}, câu ${i}`);
            const typed = await nbAns(sid);
            if (typed) await fr.fill("#fillIn", typed); else if (await fr.$("#fillIn")) await fr.fill("#fillIn", "zz"); else await fr.click(".opt >> nth=0");
            await fr.click("#goBtn"); await check(`${sid} ${l}, câu ${i}, sau Kiểm tra`);
            if (typed) mn.typed.push(!!(await fr.$("#fb .fb.ok")));
            await fr.click("#goBtn");
          }
          await check(`${sid} ${l}, kết quả`); await fr.click("#homeBtn");
        }
        // L41: hai mục Viết đầu của l4 (đoạn văn nêu ý kiến, báo cáo thảo luận nhóm), mở cả phần gợi ý dàn ý
        if (m === "l4-giua-ki-1" && sid === "tv") for (const w of [0, 1]) {
          await fr.click(`.wrow[data-w="${w}"]`); await fr.click("#view details.outline summary");
          await check(`${sid} Viết ${w + 1}`);
          l40.writing[w] = await fr.evaluate(() => ({ title: document.querySelector("#view h2").textContent,
            outline: [...document.querySelectorAll("#view details.outline li")].map((x) => x.textContent.replace(/\s+/g, " ")),
            checklist: [...document.querySelectorAll("#view .check span")].map((x) => x.textContent.replace(/\s+/g, " ")) }));
          await fr.click("#backBtn"); await fr.waitForSelector(".stab");
        }
        await fr.click('.tb[data-k="0"]');
        for (let i = 1; i <= 60 && (await fr.$("#skipBtn")); i++) { await check(`${sid} Đề 1, câu ${i}`); await fr.click("#skipBtn"); }
        await check(`${sid} Đề 1, xem lại bài làm`); await endRecapMod(fr); // Phiên 9o: bỏ qua hết thì tới màn "Xem lại bài làm", nộp thì câu trống tính sai
        await check(`${sid} Đề 1, kết quả`); await fr.click("#homeBtn");
      }
    }
    await c.close();
  }
  // chữ đè: 720px (máy tính bảng) trang đầu và phần Ghi nhớ của mọi bài ở l4, l6; IOE 4, IOE 6 ở 360px và 720px
  for (const w of [360, 720]) {
    const c = await newContext({ storageState: state, viewport: { width: w, height: w === 360 ? 740 : 1000 } });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push(`pageerror chữ đè ${w}: ` + e.message));
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForTimeout(400);
    const frameOf = async (m) => {
      await p.goto(BASE + "/#/home"); await p.waitForTimeout(150); await p.goto(BASE + "/#/play/" + m);
      let fr = null; for (let i = 0; i < 60 && !(fr = p.frames().find((f) => f.url().includes(`/modules/${m}/`))); i++) await p.waitForTimeout(100);
      return fr;
    };
    for (const m of w === 720 ? ["l4-giua-ki-1", "l6-giua-ki-1"] : []) {
      const fr = await frameOf(m); await fr.waitForSelector(".stab");
      for (const sid of await fr.$$eval(".stab", (bs) => bs.map((b) => b.dataset.sid))) {
        await fr.click(`.stab[data-sid="${sid}"]`); await fr.waitForSelector(`.stab[data-sid="${sid}"][aria-pressed="true"]`);
        await chu(fr, `${w} · ${m} · ${sid}, trang đầu`); await lessonRows(fr, sid, `${w} · ${m} · ${sid}, trang đầu`);
        for (const l of await fr.$$eval(".lrow", (bs) => bs.map((b) => b.dataset.l))) {
          await fr.click(`.lrow[data-l="${l}"]`); await chu(fr, `${w} · ${m} · ${sid} ${l}, ghi nhớ`); await lessonTitle(fr, sid, l, `${w} · ${m} · ${sid} ${l}, ghi nhớ`);
          await fr.click("#backBtn"); await fr.waitForSelector(".stab");
        }
      }
    }
    for (const m of ["ioe-4", "ioe-6"]) {
      const fr = await frameOf(m); await fr.waitForSelector("#heroBtn");
      const at = (label) => chu(fr, `${w} · ${m} · ${label}`);
      // trả lời câu đang hiện, dạng nào cũng được: chọn ô đầu, gõ vào ô điền, chạm hết các ô chữ cần sắp xếp
      const answer = async () => {
        if (await fr.$(".opt")) return fr.click(".opt >> nth=0");
        for (const b of await fr.$$("input.blank.letter")) await b.fill("z");
        if (await fr.$("#fillIn")) return fr.fill("#fillIn", "zz");
        for (let k = 0; k < 20; k++) { const t = fr.locator("#pool .tile:visible:not([disabled])").first(); if (!(await t.count())) break; await t.click(); }
      };
      await at("trang đầu");
      await fr.click('.unit[data-u="1"]'); await fr.waitForSelector("#endBtn", { timeout: 15000 });
      await at("Unit 1, câu 1"); await answer(); await fr.click("#goBtn"); await at("Unit 1, câu 1, sau Check");
      await fr.click("#endBtn"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns"); await at("Unit 1, kết quả");
      await fr.click("#homeBtn"); await fr.click("#heroBtn"); await fr.waitForSelector("#endBtn", { timeout: 15000 }); await at("Test 1, câu 1");
      await fr.click("#endBtn"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns"); await at("Test 1, kết quả");
    }
    await c.close();
  }
  console.log("chữ đè (bài ôn dạng trang):", { screens: ov.screens, plain: ov.plain, titles: ov.titles }, "problems:", ov.problems.length, ov.problems.slice(0, 30));
  const overlapOK = !ov.problems.length && ov.screens > 500 && ov.plain > 0 && ov.titles > 0;
  console.log("số trong bài ôn dạng trang:", { screens: mn.screens, seen: mn.seen, typed: mn.typed, want: mn.want }, "problems:", mn.problems.length, mn.problems.slice(0, 30));
  const modNumOK = !mn.problems.length && mn.seen["l4-giua-ki-1"] > 200 && mn.seen["l6-giua-ki-1"] > 20 && mn.want > 0 && mn.typed.length === mn.want && mn.typed.every(Boolean);
  const l36Errs = [];
  if (!l36) l36Errs.push("không đọc được trang môn KHTN");
  else {
    const nums = (s) => { const x = /^Bài (\d+)(?:–(\d+))?$/.exec(s); return x ? Array.from({ length: +(x[2] || x[1]) - +x[1] + 1 }, (_, i) => +x[1] + i) : []; }; // "Bài 18–20" → 18, 19, 20
    const range = (ns) => "Bài " + ns.sort((a, b) => a - b).reduce((acc, n) => { const z = acc[acc.length - 1]; if (z && n === z[1] + 1) z[1] = n; else acc.push([n, n]); return acc; }, [])
      .map(([a, b]) => (a === b ? String(a) : a + "–" + b)).join(", ");
    if (l36.groups.map((g) => g[0]).join("|") !== L36.chapters.join("|")) l36Errs.push("chương: " + l36.groups.map((g) => g[0]).join(" | "));
    if (l36.groups.flatMap((g) => g[1]).join("|") !== L36.lessons) l36Errs.push("bài: " + l36.groups.flatMap((g) => g[1]).join(" | "));
    l36.scopes.forEach((sc, i) => {
      const cov = new Set(l36.shorts.filter(([id]) => sc.lessons.includes(id)).flatMap(([, s]) => nums(s)));
      const out = l36.shorts.filter(([id, s]) => !sc.lessons.includes(id) && nums(s).some((n) => cov.has(n))).map(([id]) => id);
      if (sc.note !== L36.notes[i] || range([...cov]) !== sc.note) l36Errs.push(`phạm vi ${i + 1}: ghi "${sc.note}", các bài ${range([...cov])}`);
      if (out.length) l36Errs.push(`phạm vi ${i + 1} thiếu ${out.join(", ")} (cùng bài sách với bài đã có)`);
    });
    if (l36.seg.join("|") !== `Cuốn chiếu${L36.notes[0]}|Song song${L36.notes[1]}`) l36Errs.push("nút phạm vi: " + l36.seg.join(" | "));
    if (!l36.scopeText.includes(`cuốn chiếu: ${L36.notes[0]}.`) || !l36.scopeText.includes(`song song: ${L36.notes[1]}.`)) l36Errs.push("dòng phạm vi: " + l36.scopeText);
    const old = l36.text.match(/Bài 3[56]\b|Thang nhiệt độ Celsius/g);
    if (old) l36Errs.push("còn chữ cũ: " + [...new Set(old)].join(", "));
  }
  console.log("L36 (KHTN 6 theo sách Kết nối tri thức):", l36Errs.length ? l36Errs : "OK");
  const l36OK = !l36Errs.length;
  const l37Errs = [];
  if (!l37.data) l37Errs.push("không đọc được trang môn Ngữ văn");
  else {
    Object.entries(L37.notes).forEach(([l, want]) => {
      if (!l37.data.notes[l].some((n) => n.startsWith(want))) l37Errs.push(`Ghi nhớ ${l} không có ${want}`);
      if (!(l37.screen[l] || []).some((n) => n.startsWith(want))) l37Errs.push(`trang Ghi nhớ ${l} không hiện ${want}`);
    });
    if (l37.data.items !== L37.items) l37Errs.push("bài của các câu: " + l37.data.items);
    const old = (l37.data.text + Object.values(l37.screen).flat().join(" ")).match(L37.old);
    if (old) l37Errs.push("còn chữ cũ: " + [...new Set(old)].join(", "));
    l37.data.qs.forEach(([q, wrong]) => L37.names.forEach(([title, re]) => {
      const bad = q.includes(title) ? [] : wrong.filter((x) => re.test(x));
      if (bad.length) l37Errs.push(`lựa chọn sai mang tên của «${title}»: ${q} → ${bad.join(", ")}`);
    }));
  }
  console.log("L37 (Ngữ văn 6 theo sách in năm 2026):", l37Errs.length ? l37Errs : "OK");
  const l37OK = !l37Errs.length;
  const l40Errs = [];
  if (!l40.data.toan || !l40.data.tv) l40Errs.push("không đọc được trang môn Toán, Tiếng Việt của l4");
  else {
    for (const sid of ["toan", "tv"]) {
      if (l40.data[sid].items !== L40.items[sid]) l40Errs.push(`${sid}: bài của các câu: ${l40.data[sid].items}`);
      if (l40.data[sid].kinds !== L40.kinds[sid]) l40Errs.push(`${sid}: dạng các câu: ${l40.data[sid].kinds}`);
    }
    Object.entries(L40.notes).forEach(([k, re]) => {
      const [sid, l] = k.split(" ");
      if (!l40.data[sid].notes[l].some((n) => re.test(n))) l40Errs.push(`Ghi nhớ ${k} không có ${re}`);
      if (!(l40.screen[k] || []).some((n) => re.test(n))) l40Errs.push(`trang Ghi nhớ ${k} không hiện ${re}`);
    });
    if (l40.data.toan.notes.b12.some((n) => /hàng chục triệu/.test(n))) l40Errs.push("lớp triệu còn ở Ghi nhớ Bài 12");
    const dds = /(^|[^\p{L}])(đã|đang|sẽ)(?!\p{L})/u;
    if (l40.data.tv.notes.n4.some((n) => dds.test(n)) || (l40.screen["tv n4"] || []).some((n) => dds.test(n))) l40Errs.push("Ghi nhớ bài Động từ còn “đã, đang, sẽ”");
    const old = (l40.data.toan.text + l40.data.tv.text + Object.values(l40.screen).flat().join(" ")).match(L40.old);
    if (old) l40Errs.push("còn chữ cũ: " + [...new Set(old)].join(", "));
    const W = l40.data.tv.writing;
    if (W.map((w) => w.title).join("|") !== L40.writing || W.some((w) => w.checklist.length !== 5)) l40Errs.push("mục Viết: " + W.map((w) => `${w.title} (${w.checklist.length})`).join(" | "));
    if (!/một câu chuyện/.test(W[0].prompt) || !/thích hay không thích/.test(W[0].prompt + W[0].outline.join(" ")) || W[0].outline.map((x) => x.split(":")[0]).join("|") !== "Mở đầu|Triển khai|Kết thúc") l40Errs.push("Viết đoạn văn nêu ý kiến: " + W[0].prompt);
    for (const word of ["quốc hiệu", "tiêu ngữ", "người nhận", "chữ kí"]) {
      if (!W[1].outline.some((x) => x.toLowerCase().includes(word)) || !W[1].checklist.some((x) => x.toLowerCase().includes(word))) l40Errs.push(`báo cáo thảo luận nhóm: dàn ý, bảng kiểm chưa có “${word}”`);
      if (!l40.writing[1] || !l40.writing[1].outline.some((x) => x.toLowerCase().includes(word)) || !l40.writing[1].checklist.some((x) => x.toLowerCase().includes(word))) l40Errs.push(`trang Viết báo cáo thảo luận nhóm không hiện “${word}”`);
    }
    if (!l40.writing[0] || l40.writing[0].title !== W[0].title || l40.writing[0].outline.length !== 3) l40Errs.push("trang Viết đoạn văn nêu ý kiến: " + JSON.stringify(l40.writing[0]));
  }
  console.log("L40, L41 (bài ôn lớp 4 theo sách in năm 2026):", l40Errs.length ? l40Errs : "OK");
  const l40OK = !l40Errs.length;
  const l42Errs = [];
  if (!l42.data) l42Errs.push("không đọc được trang môn Toán của l6");
  else {
    if (l42.data.items !== L42.items) l42Errs.push("bài của các câu: " + l42.data.items);
    if (l42.data.kinds !== L42.kinds) l42Errs.push("dạng các câu: " + l42.data.kinds);
    Object.entries(L42.notes).forEach(([l, re]) => {
      if (!l42.data.notes[l].some((n) => re.test(n))) l42Errs.push(`Ghi nhớ ${l} không có ${re}`);
      if (!(l42.screen[l] || []).some((n) => re.test(n))) l42Errs.push(`trang Ghi nhớ ${l} không hiện ${re}`);
    });
    if ([...l42.data.notes.b13, ...(l42.screen.b13 || [])].some((n) => /đối/.test(n))) l42Errs.push("số đối còn ở Ghi nhớ Bài 13");
    const old = (l42.data.text + Object.values(l42.screen).flat().join(" ")).match(L42.old);
    if (old) l42Errs.push("còn chữ cũ: " + [...new Set(old)].join(", "));
  }
  console.log("L42 (Toán 6 của bài ôn lớp 6 theo sách in năm 2026):", l42Errs.length ? l42Errs : "OK");
  const l42OK = !l42Errs.length;

  step("selected answer: one blue in every subject (lesson pages l4, l6, IOE)");
  /* Ô đang chọn (chưa kiểm tra) và ô điền đang gõ của 4 bài ôn dạng trang dùng một màu ở mọi môn (chủ app yêu cầu 21/10/2026): token --pick,
     --pick-soft của trang, cùng giá trị với .opt.sel của app (--acc, --acc-soft của css/app.css), cả sáng và tối. Trước đây ô đang chọn theo màu
     của môn: Tiếng Việt, Ngữ văn hồng (giống câu sai), KHTN xanh lá (giống câu đúng), IOE 4 xanh mòng két. Mở từng trang (không qua khung): ở mỗi
     môn của l4, l6, ôn luyện từ bài đầu tiên, chọn một ô ở câu trắc nghiệm đầu tiên và gõ vào ô điền đầu tiên (câu khác bấm Bỏ qua); IOE: Start
     Test, chọn một ô ở câu trắc nghiệm đầu tiên. Màu viền và nền phải bằng màu .opt.sel của app, màu đó khác màu câu đúng, câu sai. */
  const pick = { problems: [], seen: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ viewport: { width: 360, height: 740 }, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror ô đang chọn: " + e.message));
    await p.goto(BASE + "/");
    const [want, right, wrong] = await p.evaluate(() => ["opt sel", "opt right", "opt wrong"].map((cls) => {
      const b = document.createElement("button"); b.className = cls; document.body.append(b);
      const cs = getComputedStyle(b), v = cs.borderTopColor + " / " + cs.backgroundColor; b.remove(); return v;
    }));
    if (want === right || want === wrong) pick.problems.push(`${scheme} · app: ô đang chọn trùng màu câu đúng hoặc câu sai (${want})`);
    const colors = (sel, side) => p.evaluate(([sel, side]) => { const b = document.querySelector(sel); if (!b) return ""; const cs = getComputedStyle(b); return cs[side] + " / " + cs.backgroundColor; }, [sel, side]);
    const look = (what, got) => { pick.seen.push(`${scheme} ${what}`); if (got !== want) pick.problems.push(`${scheme} · ${what}: ${got || "không thấy"} (app: ${want})`); };
    for (const [m, sids] of [["l4-giua-ki-1", ["toan", "tv"]], ["l6-giua-ki-1", ["toan", "van", "khtn"]]]) {
      let fills = 0;
      for (const sid of sids) {
        let mc = false, fill = false;
        for (let l = 0; l < 6 && !(mc && fill); l++) {
          await p.goto(`${BASE}/modules/${m}/index.html?u=pick&m=${m}`); await p.waitForSelector(".stab");
          await p.click(`.stab[data-sid="${sid}"]`); await p.waitForSelector(`.stab[data-sid="${sid}"][aria-pressed="true"]`);
          const row = (await p.$$(".lrow[data-l]"))[l]; if (!row) break;
          await row.click(); await p.click("#goBtn"); await p.waitForSelector("#skipBtn");
          for (let i = 0; i < 40 && !(mc && fill) && (await p.$("#skipBtn")); i++) {
            if (!mc && (await p.$(".opt"))) { await p.click(".opt >> nth=-1"); look(`${m} ${sid} ô đang chọn`, await colors(".opt.sel", "borderTopColor")); mc = true; }
            else if (!fill && (await p.$("#fillIn"))) { await p.fill("#fillIn", "abc"); look(`${m} ${sid} ô điền`, await colors("#fillIn", "borderBottomColor")); fill = true; fills++; }
            await p.click("#skipBtn"); await p.waitForTimeout(50);
          }
        }
        if (!mc) pick.problems.push(`${scheme} · ${m} ${sid}: không gặp câu trắc nghiệm nào`);
      }
      if (!fills) pick.problems.push(`${scheme} · ${m}: không gặp câu điền nào`);
    }
    for (const m of ["ioe-4", "ioe-6"]) {
      await p.goto(`${BASE}/modules/${m}/index.html?u=pick&m=${m}`); await p.waitForSelector("#heroBtn");
      await p.click("#heroBtn"); await p.waitForSelector("#endBtn");
      for (let j = 0; j < 40 && !(await p.$(".opt")); j++) await p.click("#skipBtn");
      await p.click(".opt >> nth=-1"); look(`${m} ô đang chọn`, await colors(".opt.sel", "borderTopColor"));
    }
    await c.close();
  }
  console.log("ô đang chọn:", pick.seen.length, "chỗ", pick.problems.length ? pick.problems : "OK");
  const pickOK = !pick.problems.length && pick.seen.length >= 2 * 9;

  step("today page, tabs, badges, result screen (UX1)");
  /* Trang chủ học sinh là trang "Hôm nay" với thanh tab dưới (Hôm nay · Bài ôn · Lịch thi · Kết quả); thanh trên không còn nút Lịch thi.
     Ngày giả lập thứ tư 21/10/2026; Bin có 3 ngày ôn liền (Toán 4 Đề 1 21/25 sai "Góc và đo góc" hôm kia, bài ôn giữa kì I 18/20 hôm qua,
     Tiếng Anh 4 Đề 1 hôm nay). Hôm nay đã có bài nên thẻ đầu là "Hôm nay bạn đã ôn xong." (UX9, X40; UX16, X61), nút viền "Vào ôn" tới bài chính
     (bài ôn của kì giữa kì I, kì gần nhất có bài ôn); không có link tới tab Bài ôn, bài phụ, kết quả gần đây, kì thi tiếp theo (Phiên UX22;
     thẻ kì thi "Đã làm hết 1 bài · đúng 90%" ở tab Lịch thi). Chuỗi 3 ngày, tuần này 3/5 ngày (T2–T4), huy hiệu "Chuỗi 3 ngày" và "Hết bài
     ôn · Kiểm tra giữa học kì I" mới nhận (dòng chúc mừng chỉ một lần, hàng "Đã có"), mục tiêu kế tiếp "Chuỗi 7 ngày" (X39); kì giữa kì I ở
     đây không có đề nên không có chủ đề: thẻ như UX22 (Phiên UX23b). Sang 1/12 (cuối kì I còn 27 ngày, xa thi): chưa làm bài hôm nay nên thẻ
     "Hôm nay ôn gì?" gợi ý một chủ đề (Phiên UX23b): chủ đề đầu tiên của Toán (con chưa ôn chủ đề nào, môn đầu theo ô Môn thi), nút chính
     "Ôn 10 câu" cao ≥ 60px rộng hết thẻ, link "Chọn chủ đề khác →". Tab Bài ôn (?ki= mở sẵn nhóm), Lịch thi (chỉ kì
     thi, "Còn N ngày"), Kết quả ("Điểm trung bình tháng"); thanh tab không có ở màn đề, tài khoản. Màn kết quả: lời khen theo điểm, "Hơn lần
     trước 2 câu (21/25)", nút "Ôn lại 2 câu sai" (lượt chỉ có 2 câu, hộp rời trang riêng, không lưu điểm, "Làm lại cả đề" về đủ 25 câu),
     câu sai thu gọn (bấm mới thấy đáp án, lời giải), chủ đề chỉ hiện chỗ cần ôn thêm. Trên câu chỉ một dòng nhãn "Toán · chủ đề"; câu điền
     mà mọi đáp án là số có inputmode="decimal". Hồ sơ mới chọn sẵn hình chưa ai dùng. Hồ sơ của con (phụ huynh xem) và trang phụ huynh,
     quản trị giữ bố cục cũ với nhãn mới, không có thanh tab; thanh trên của quản trị cũng không có nút Lịch thi (20/10/2026: chỉ tab Lịch thi).
     Ảnh 360px sáng/tối ở tests/screenshots/ux1/ (bản ghép <tên>.jpg). */
  const OUTUX = OUT + "ux1/"; fs.mkdirSync(OUTUX, { recursive: true });
  const ux1 = { problems: [], shots: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX1: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX1: " + m.text()); });
    const r = (ux1[scheme] = {});
    const ucheck = async (label) => (await p.evaluate(audit)).forEach((x) => ux1.problems.push(`UX1 · ${scheme} · ${label}: ${x}`));
    const usnap = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await pinTabs(p, true); await p.screenshot({ path: `${OUTUX}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false); ux1.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const tabbar = () => p.evaluate(() => ({ tabs: [...document.querySelectorAll("#tabbar a")].map((a) => a.textContent + (a.getAttribute("aria-current") ? "*" : "")).join(), tabbed: document.body.classList.contains("tabbed"), cal: !!document.querySelector(".who a") })); // cal: nút Lịch thi ở thanh trên (đã bỏ ở mọi vai trò, 20/10/2026)
    await p.clock.install({ time: new Date("2026-10-21T08:00:00") });
    await p.goto(BASE + "/");
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin");
      /* Kịch bản của bước là kì giữa kì I lớp 4 chỉ có bài ôn l4-giua-ki-1 (Bin đã làm đúng 90%). Lịch mặc định gắn thêm đề Toán 4
         giữa kì I (Phiên N23) vào gk1-l4, nên bỏ các đề gắn vào kì đó ở đây, để bài chính, “1 bộ ôn”, huy hiệu “Hết bài ôn · Kiểm tra
         giữa học kì I”, “Đã làm hết 1 bài · đúng 90%” và hồ sơ của con vẫn như kịch bản. Tải lại
         không gắn lại: các mã đề đó đã có trong seedBanksSeen. */
      d.events.find((e) => e.id === "gk1-l4").banks = [];
      const at = (days, h) => { const x = new Date(); x.setDate(x.getDate() - days); x.setHours(h, 10, 0, 0); return x.toISOString(); };
      const mk = (o) => Object.assign({ id: "ux" + Math.random().toString(36).slice(2), userId: bin.id, s: 900 }, o);
      d.results = d.results.filter((x) => x.userId !== bin.id).concat([
        mk({ source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 21, t: 25, at: at(2, 9), wrongTopics: ["Góc và đo góc", "Góc và đo góc", "Đơn vị đo", "Số có nhiều chữ số"] }),
        mk({ source: "module", refId: "l4-giua-ki-1", subject: "Toán", label: "Toán · Đề 1", mode: "exam", r: 18, t: 20, at: at(1, 20) }),
        mk({ source: "bank", refId: "ta4-ck1-de1", subject: "Tiếng Anh", label: "Tiếng Anh 4 · Cuối kì I · Đề 1", mode: "exam", r: 22, t: 25, at: at(0, 9) })]);
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); localStorage.removeItem("ontap_badges_v1");
    });
    await p.reload(); await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    r.date = await p.evaluate(() => new Date().toLocaleDateString("vi"));
    r.head = await txt("#view > .stack > div:first-child");
    r.today = await p.evaluate(() => { const m = document.querySelector("#today"), go = document.querySelector("#todayGo");
      return { title: m.querySelector("h1").textContent.replace(/\s+/g, " "), why: m.querySelector("p").textContent, go: go.getAttribute("href") + "|" + go.textContent + "|" + [...go.classList].sort().join(" "), goH: Math.round(go.getBoundingClientRect().height),
        gone: ["#toBanks", "#todayMore", "#recent", "#nextEvent"].filter((s) => document.querySelector(s)).join() }; });
    r.streak = await txt("#streak"); r.week = await p.$$eval("#streak .wd", (w) => w.map((x) => x.className.replace("wd", "").trim()).join("|"));
    r.badges = await txt("#badges"); r.newBadge = await txt("#newBadge"); r.badgeOn = await p.$$eval(".badge.on", (b) => b.map((x) => x.textContent.replace(/\s+/g, " ").trim()).join("|"));
    r.tabHome = await tabbar();
    await ucheck("Hôm nay"); await usnap("hom-nay");
    await p.reload(); await p.waitForSelector("#today"); r.newBadgeAgain = !!(await p.$("#newBadge")); // chúc mừng chỉ hiện một lần
    // tab Bài ôn (?ki= mở sẵn nhóm), Lịch thi, Kết quả
    await p.goto(BASE + "/#/practice?ki=ck1-l4"); await p.waitForSelector("#allPractice");
    r.practice = await p.evaluate(() => { const g = [...document.querySelectorAll("#allPractice details.grp")]; return { tabs: document.querySelector('#tabbar a[aria-current="page"]').getAttribute("href"), open: g.filter((x) => x.open).map((x) => x.dataset.grp).join(), n: g.length }; });
    await ucheck("tab Bài ôn"); await usnap("bai-on");
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline");
    r.calendar = await p.evaluate(() => { const evs = [...document.querySelectorAll(".ev")]; return { h1: document.querySelector("h1").textContent, n: evs.length, moc: evs.filter((e) => e.classList.contains("moc")).length, past: evs.filter((e) => e.classList.contains("past")).length,
      days: evs.every((e) => [...e.querySelectorAll(".tag")].some((t) => /^Còn \d+ ngày$/.test(t.textContent))), back: !!document.querySelector("#view .linkbtn[data-go]"), tab: document.querySelector('#tabbar a[aria-current="page"]').getAttribute("href") }; });
    r.next = await txt('.ev[data-ev="gk1-l4"] .ready'); // thẻ kì thi gần nhất (trước Phiên UX22 ở Hôm nay)
    await ucheck("tab Lịch thi"); await usnap("lich-thi");
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#allResults");
    r.results = await p.evaluate(() => ({ stats: [...document.querySelectorAll(".stats .stat")].map((s) => s.querySelector("b").textContent + " " + s.querySelector("span").textContent).join("|"), subj: !!document.querySelector("#bySubject"), weak: [...document.querySelector("#weakTopics .topic-row").querySelectorAll("b, .muted, a.btn")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).join(" | "), n: document.querySelectorAll("#allResults .item").length, tab: document.querySelector('#tabbar a[aria-current="page"]').getAttribute("href") }));
    await ucheck("tab Kết quả"); await usnap("ket-qua");
    await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); r.tabAccount = await tabbar();
    // sang 1/12: kì cuối kì I lớp 4 còn 27 ngày (xa thi): bài chính là một chủ đề (Phiên UX23b): Bin chưa ôn chủ đề nào, môn đầu theo ô
    // Môn thi là Toán, chủ đề đầu tiên theo ma trận đề trộn; không phải bài ôn IOE (Phiên UX15, X50; L54); không còn bài phụ (UX22)
    await p.clock.setSystemTime(new Date("2026-12-01T08:00:00"));
    await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#today");
    const goOf = (a) => a.textContent.replace(/\s+/g, " ").trim() + ":" + a.classList.contains("main") + ":" + (a.getBoundingClientRect().height >= 60) + ":" + (a.getBoundingClientRect().width >= 280) + ":" + a.getAttribute("href");
    r.dec = { title: await txt("#today h1"), why: await txt("#today p"), more: !!(await p.$("#todayMore")), streak: await txt("#streak"), first: await firstTopic(p, "toan4-ck1-ngau-nhien"),
      go: await p.$eval("#todayTopic", goOf), other: await p.$eval("#todayOther", (a) => a.className + ":" + a.textContent.trim() + ":" + a.getAttribute("href")) }; // nút rộng hết thẻ (360 − 2×16 lề − 2×20 đệm thẻ = 288px)
    await ucheck("Hôm nay, kì có nhiều đề"); await usnap("hom-nay-thang-12");
    // màn làm bài và màn kết quả: Toán 4 Đề 1, ôn luyện, hai câu đầu cố ý sai (lần trước 21/25)
    await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await p.waitForSelector("#qPractice"); r.tabQuiz = await tabbar();
    const Q = await p.evaluate(() => Store.bank("toan4-ck1-de1").questions), nSaved0 = await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).length);
    // chữ trên nút gộp khoảng trắng trước khi so với dữ liệu: số có nhóm hàng nghìn hiện bằng khoảng trắng không ngắt (nbNum, "305 420")
    const answerQ = async (q, right) => {
      if (q.type === "fill") await p.fill("#qzFill", right ? q.ans[0] : "zzz");
      else { const w = q.type === "tf" ? (q.a === right ? "Đúng" : "Sai") : right ? q.o[0] : q.o[1]; await p.$$eval(".opts .opt", (bs, w) => bs.find((b) => b.lastElementChild.textContent.replace(/\s+/g, " ") === w).click(), w); }
    };
    const curQ = async () => { const t = await p.$eval(".qcard .qtext", (e) => e.textContent); return Q.find((x) => flatQ(x.q) === flatQ(t)); };
    await p.click("#qPractice");
    r.labels = await p.$$eval(".qcard .label", (l) => l.map((x) => x.textContent));
    r.tabRun = await tabbar();
    for (let i = 0; i < 40 && !(await p.$(".score")); i++) {
      const q = await curQ(); if (!q) { ux1.problems.push(`UX1 ${scheme}: không nhận ra câu`); break; }
      await answerQ(q, i >= 2); await p.click("#qzGo");
      if (i === 0) { await ucheck("câu sau khi kiểm tra"); await usnap("lam-bai"); }
      await p.click("#qzGo");
    }
    await p.waitForSelector(".score");
    r.result = await p.evaluate(() => ({ label: document.querySelector("#qzScore .label").textContent.replace(/\s+/g, " "), praise: document.querySelector("#qzScore .praise").textContent, score: document.querySelector(".score").textContent,
      cmp: (document.querySelector("#qzCmp") || {}).textContent || "", retry: (document.querySelector("#qzRetry") || {}).textContent || "", again: document.querySelector("#qzAgain").textContent, home: document.querySelector("#qzHome").textContent,
      rv: [...document.querySelectorAll("details.rv")].map((d) => (d.open ? "open" : "closed") + ":" + Math.round(d.querySelector("summary").getBoundingClientRect().height) + ":" + (d.querySelector(".rv-body").checkVisibility() ? "shown" : "hidden")).join("|"),
      rvHead: document.querySelector("details.rv summary").textContent.replace(/\s+/g, " ").trim(), topics: document.querySelector("#qzTopics").textContent.replace(/\s+/g, " ").trim(), order: [...document.querySelectorAll("#view > .stack > *")].map((x) => x.id || x.className).join() }));
    await ucheck("màn kết quả"); await usnap("ket-qua-de");
    await p.click("details.rv >> nth=0 >> summary"); await p.waitForTimeout(100);
    r.rvOpen = await p.evaluate(() => { const d = document.querySelector("details.rv"), b = d.querySelector(".rv-body"); return d.open && b.checkVisibility() && b.getBoundingClientRect().height > 0 && /^Đáp án: /.test(b.textContent.trim()) && !!b.querySelector(".rp-link") && (!d.querySelector(".expl") || !!b.querySelector(".expl")); });
    await p.evaluate(() => document.querySelectorAll("details.rv, #qzTopics details").forEach((d) => (d.open = true)));
    await ucheck("màn kết quả, mở câu sai"); await usnap("ket-qua-de-mo");
    // ôn lại câu sai: lượt 2 câu, rời trang hỏi riêng, không lưu điểm; "Làm lại cả đề" về đủ 25 câu
    await p.click("#qzRetry"); await p.waitForSelector(".qcard");
    r.retry = { chip: await txt("#qzProg") };
    await answerQ(await curQ(), true); await p.click("#qzGo");
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
    r.retry.leave = await txt("#leaveBox"); await p.click("#leaveNo"); await p.waitForTimeout(100);
    await p.click("#qzGo"); await answerQ(await curQ(), true); await p.click("#qzGo"); await p.click("#qzGo"); await p.waitForSelector(".score");
    r.retry.result = await txt("#qzScore"); r.retry.btns = (await txt("#qzRetry")) + "|" + (await txt("#qzAgain"));
    r.retry.saved = (await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).length)) - nSaved0; // chỉ lượt đầy đủ được lưu
    await ucheck("kết quả ôn lại câu sai"); await usnap("ket-qua-on-lai");
    await p.click("#qzAgain"); await p.waitForSelector(".qcard"); r.retry.full = (await txt("#qzProg")) + " " + (await txt("#qzExit"));
    await p.click("#qzExit"); await p.click("#qzYes"); await p.waitForTimeout(300);
    // câu điền: mọi đáp án là số → bàn phím số
    r.numeric = await p.evaluate(() => { const mk = (ans) => { const el = document.createElement("div"); document.body.append(el); Quiz.run(el, { title: "Thử", questions: [{ type: "fill", q: "2 + 2 = ___", ans }] }, { mode: "practice" }); const m = el.querySelector("#qzFill").getAttribute("inputmode"); el.remove(); return m; }; return mk(["4", "04"]) + "," + mk(["bốn", "4"]); });
    // quản trị (về lại 21/10): hồ sơ mới chọn sẵn hình chưa ai dùng; hồ sơ của con giữ bố cục cũ với nhãn mới; không có thanh tab
    await p.clock.setSystemTime(new Date("2026-10-21T09:00:00"));
    await p.goto(BASE + "/#/account"); await p.click("#logout"); await p.waitForTimeout(200);
    await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForTimeout(400);
    r.tabAdmin = await tabbar();
    const used = await p.evaluate(() => Store.users().map((u) => u.avatar));
    const picked = async (role) => { await p.goto(BASE + "/#/admin/user/new?role=" + role); await p.waitForSelector("#uForm"); return p.$eval('[data-emo][aria-pressed="true"]', (b) => b.dataset.emo); };
    r.avatar = { student: await picked("student"), parent: await picked("parent"), used: used.join("") };
    // hồ sơ của con là báo cáo tuần (UX2): quản trị bản lưu trên máy về "Danh sách học sinh"; thẻ kì thi có dòng tiến độ của kì (UX9, X38)
    await p.goto(BASE + "/#/child/" + ids.Bin); await p.waitForSelector(".report");
    r.child = await p.evaluate(() => ({ report: !!document.querySelector("#rpCount"), back: document.querySelector("#view .linkbtn[data-go]").textContent, ready: (document.querySelector(".ev .ready") || {}).textContent || "", links: document.querySelectorAll("#rpCal, #rpPractice").length, edit: !!document.querySelector(`a[href="#/admin/user/${Store.users("student").find((u) => u.name === "Bin").id}"]`) }));
    await ucheck("hồ sơ của con");
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux1/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux1.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux1.shots.includes(n + "-light") || !ux1.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX1:", JSON.stringify(ux1.light), "dark:", JSON.stringify(ux1.dark), "problems:", ux1.problems);
  const ux1OK = !ux1.problems.length && ["light", "dark"].every((sc) => { const r = ux1[sc];
    return r.date === "21/10/2026" && /^Chào Bin! .*Thứ tư 21\/10 · Lớp 4 · 4A$/.test(r.head)
      && r.today.title === "Hôm nay bạn đã ôn xong." && r.today.why === "Hôm nay: 1 bài · 15 phút · đúng 22/25 câu. Nghỉ một chút, hoặc làm thêm một bài nếu muốn." && r.today.go === "#/play/l4-giua-ki-1|Vào ôn|btn ghost" && r.today.goH >= 44
      && !r.today.gone
      && /3 ngày liền/.test(r.streak) && /Mục tiêu 5 ngày\/tuần/.test(r.streak) && /Tuần này bạn ôn 3\/5 ngày\.$/.test(r.streak) && r.week === "on|on|on now|later|later|later|later"
      && r.newBadge === "Bạn vừa nhận huy hiệu “Chuỗi 3 ngày”, “Hết bài ôn · Kiểm tra giữa học kì I”!" && r.badgeOn === "Chuỗi 3 ngày|Hết bài ôn · Kiểm tra giữa học kì I" /* biểu tượng nét thay 🎉, 🏅, 🎯 (UX26) */ && /Chuỗi 7 ngày ?3\/7 ngày ?Đã có:.*Ôn 4 ngày liền nữa là có “Chuỗi 7 ngày”\.$/.test(r.badges) && !r.newBadgeAgain
      && r.next === "Đã làm hết 1 bài · đúng 90%" && r.tabHome.tabs === "Hôm nay*,Bài ôn,Lịch thi,Kết quả" && r.tabHome.tabbed && !r.tabHome.cal
      && r.practice.tabs === "#/practice" && r.practice.open === "gk1-l4,ck1-l4" && r.practice.n > 2
      && r.calendar.h1 === "Lịch thi lớp 4" && r.calendar.n >= 7 && !r.calendar.moc && !r.calendar.past && r.calendar.days && !r.calendar.back && r.calendar.tab === "#/calendar"
      && r.results.stats === "3 bài trong 7 ngày|8,75 Điểm trung bình tháng|3 ngày ôn liên tiếp" && r.results.subj && r.results.weak === "Góc và đo góc | Toán · 2 câu sai | Ôn 10 câu" && r.results.n === 3 && r.results.tab === "#/results"
      && r.tabAccount.tabs === "" && !r.tabAccount.tabbed && r.tabQuiz.tabs === "" && !r.tabQuiz.tabbed && r.tabRun.tabs === "" && !r.tabRun.cal
      && !!r.dec.first && r.dec.title === "Toán · " + r.dec.first.t && r.dec.why === `Kiểm tra cuối học kì I còn 27 ngày. ${r.dec.first.n} câu, bạn chưa ôn chủ đề này.` && !r.dec.more && /Bắt đầu lại chuỗi ngày ôn ?Ôn hôm nay là có chuỗi 1 ngày\./.test(r.dec.streak) && /Tuần này bạn ôn 0\/5 ngày\.$/.test(r.dec.streak) && !/🔥|ngày liền/.test(r.dec.streak) // chuỗi 0 ngày (UX24, X73)
      && r.dec.go === `Ôn ${r.dec.first.n} câu Xem đáp án sau mỗi câu:true:true:true:${r.dec.first.href}?cach=on-luyen` && r.dec.other === "linkbtn:Chọn chủ đề khác →:#/practice?cach=chu-de"
      && r.labels.length === 1 && /^Toán · \S/.test(r.labels[0])
      && r.result.label === "Toán 4 · Cuối kì I · Đề 1 · Ôn luyện" && r.result.praise === "Xuất sắc, Bin!" && r.result.score === "9,25/10" && r.result.cmp === "Hơn lần trước 2 câu (21/25)" && r.result.retry === "Ôn lại 2 câu sai" && r.result.again === "Làm lại cả đề" && r.result.home === "Về trang chính"
      && /^closed:(4[4-9]|[5-9]\d|\d{3}):hidden\|closed:(4[4-9]|[5-9]\d|\d{3}):hidden$/.test(r.result.rv) && /^Câu [12] · .+Bạn trả lời: .+ · bấm để xem đáp án, lời giải$/.test(r.result.rvHead) && !/Đáp án:/.test(r.result.rvHead)
      && /^Theo chủ đề Đúng hết \d+\/\d+ chủ đề\. Cần ôn thêm: .+Xem cả \d+ chủ đề/.test(r.result.topics) && /^qzScore,row,qzSheet,qzReview,qzTopics,(qzLv,)?row$/.test(r.result.order) && r.rvOpen
      && r.retry.chip === "Câu 1/2" && r.retry.leave === "Dừng ôn lại và rời trang?Lượt ôn lại câu sai không lưu điểm. DừngÔn tiếp" && /^Toán 4 · Cuối kì I · Đề 1 · Ôn lại câu sai Xuất sắc, Bin! 10\/10 2\/2 câu đúng.*Lượt ôn lại câu sai không lưu điểm\.$/.test(r.retry.result)
      && r.retry.btns === "|Làm lại cả đề" && r.retry.saved === 1 && r.retry.full === "Câu 1/25 ← Thoát"
      && r.numeric === "decimal,null" && r.tabAdmin.tabs === "" && !r.tabAdmin.cal
      && !r.avatar.used.includes(r.avatar.student) && !r.avatar.used.includes(r.avatar.parent) && r.avatar.student === "🐼" && r.avatar.parent === "🐼" // 🐣 (Bin), 🦊 (Na, form đã chọn sẵn), 🌻, 🧭 đã có người dùng
      && r.child.report && r.child.back === "← Danh sách học sinh" && r.child.ready === "Đã làm hết 1 bài · đúng 90%" && r.child.links === 2 && r.child.edit; });

  step("parent area: child cards, report first (UX2)");
  /* Phụ huynh bản lưu trên máy (Mẹ Bin, có hai con): trang chủ là mục "Các con", mỗi con một thẻ (số bài hôm nay; điểm hôm nay, chưa làm
     hôm nay thì điểm trung bình tuần; chuỗi ngày; kì thi gần nhất của khối con còn N ngày · tuần này chưa ôn môn nào (7 ngày), tối đa 3 môn),
     không còn ba ô số liệu và các mục "Lịch thi lớp N" trùng ý; thanh trên không có nút Lịch thi, dưới thẻ có link "Lịch thi cả năm →".
     Bấm thẻ là mở báo cáo tuần (#/child/<mã>): có "← Các con", "Sửa hồ sơ", đầu trang chỉ hình, bên cạnh là tên con, dòng "Lớp 4 · 4A",
     dòng "Báo cáo <ngày> – <ngày>", link "Xem cả năm →" ở mục Kì thi sắp tới (#/calendar?g=4: chọn sẵn tab khối) và "Bài ôn của Bin →" cuối mục
     Gợi ý ôn tuần sau (#/child/<mã>/practice: mọi bài ôn của khối, Xem thử), bài làm trước tuần này thu gọn. Quản trị (thầy cô) giữ
     5 tab và dòng học sinh cũ, bấm vào cũng mở báo cáo; tab Lịch thi có link "Xem theo tháng →" (#/calendar).
     Ngày giả lập 21/10/2026 18:00. Ảnh 360px sáng/tối ở tests/screenshots/ux2/ (bản ghép <tên>.jpg). */
  const OUTUX2 = OUT + "ux2/"; fs.mkdirSync(OUTUX2, { recursive: true });
  const ux2 = { problems: [], shots: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX2: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX2: " + m.text()); });
    const r = (ux2[scheme] = {});
    const check2 = async (label) => (await p.evaluate(audit)).forEach((x) => ux2.problems.push(`UX2 · ${scheme} · ${label}: ${x}`));
    const snap2 = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTUX2}${n}-${scheme}.png`, fullPage: true }); ux2.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    await p.clock.install({ time: new Date("2026-10-21T18:00:00") });
    await p.goto(BASE + "/");
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin"), na = d.users.find((u) => u.name === "Na");
      na.parentIds = [d.users.find((u) => u.name === "Mẹ Bin").id]; // Na cũng là con của Mẹ Bin (chỉ trong ngữ cảnh này)
      const at = (days, h) => { const x = new Date(); x.setDate(x.getDate() - days); x.setHours(h, 10, 0, 0); return x.toISOString(); };
      const mk = (o) => Object.assign({ id: "ux2" + Math.random().toString(36).slice(2), s: 900 }, o);
      d.results = [
        mk({ userId: bin.id, source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 19, t: 25, at: at(10, 9), wrongTopics: ["Góc và đo góc"] }), // trước tuần này
        mk({ userId: bin.id, source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 21, t: 25, at: at(2, 9), wrongTopics: ["Góc và đo góc", "Góc và đo góc", "Đơn vị đo"] }),
        mk({ userId: bin.id, source: "module", refId: "l4-giua-ki-1", subject: "Toán", label: "Toán · Đề 1", mode: "exam", r: 18, t: 20, at: at(1, 20) }),
        mk({ userId: bin.id, source: "bank", refId: "ta4-ck1-de1", subject: "Tiếng Anh", label: "Tiếng Anh 4 · Cuối kì I · Đề 1", mode: "exam", r: 22, t: 25, at: at(0, 9) }),
        mk({ userId: bin.id, source: "bank", refId: "toan4-ck1-de2", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 2", mode: "practice", r: 20, t: 25, at: at(0, 17) }),
        mk({ userId: na.id, source: "bank", refId: "toan6-ck1-de1", subject: "Toán", label: "Toán 6 · Cuối kì I · Đề 1", mode: "practice", r: 15, t: 25, at: at(3, 9), wrongTopics: ["Phân số"] })];
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
    });
    await p.reload(); await p.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await p.fill("#pinIn", PINS["Mẹ Bin"]); await p.waitForSelector("#kids");
    r.home = await p.evaluate(() => ({
      cards: [...document.querySelectorAll("#kids a.kid")].map((k) => ({ href: k.getAttribute("href"), h: Math.round(k.getBoundingClientRect().height), stats: [...k.querySelectorAll(".stat")].map((s) => s.querySelector("b").textContent + " " + s.querySelector("span").textContent).join("|"), ev: (k.querySelector(".kid-ev") || {}).textContent || "" })),
      extraStats: !!document.querySelector("#view > .stack > .stats"), h2: [...document.querySelectorAll("#view h2")].map((h) => h.textContent).join(), hint: document.querySelector("#kids p.small").textContent,
      topCal: !!document.querySelector(".who a"), calLink: (() => { const a = document.querySelector("#calLink"); return a ? a.textContent + "=" + a.getAttribute("href") : ""; })(), tabbar: !!document.querySelector("#tabbar") }));
    await check2("trang chủ phụ huynh"); await snap2("phu-huynh");
    await p.click(`a.kid[href="#/child/${ids.Bin}"]`); await p.waitForSelector(".report");
    r.report = await p.evaluate((id) => ({ hash: location.hash, back: document.querySelector("#view .linkbtn[data-go]").textContent, edit: !!document.querySelector(`a[href="#/admin/user/${id}"]`), print: !!document.querySelector("#rpPrint"),
      links: [...document.querySelectorAll("#rpCal, #rpPractice")].map((a) => a.textContent + "=" + a.getAttribute("href")).join(), head: [...document.querySelectorAll("#rpHead h1, #rpHead .rp-who .muted")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).join(" | "), wk: document.querySelector("#rpWeekTxt").textContent.replace(/\s+/g, " ").trim(), count: document.querySelector("#rpCount").textContent, topics: document.querySelectorAll("#rpTopics .item").length,
      week: document.querySelectorAll(".report > .sec .item").length, older: { open: document.querySelector("#rpOlder").open, head: document.querySelector("#rpOlder summary").textContent.replace(/\s+/g, " ").trim(), n: document.querySelectorAll("#rpOlder .item").length } }), ids.Bin);
    await check2("báo cáo của con"); await snap2("bao-cao-con");
    await p.evaluate(() => (document.querySelector("#rpOlder").open = true)); await check2("báo cáo của con, mở bài trước");
    await p.click("#rpPractice"); await p.waitForSelector("#allPractice");
    r.practice = await p.evaluate(() => ({ hash: location.hash, back: document.querySelector("#view .linkbtn[data-go]").textContent, h2: document.querySelector("#view h2").textContent, groups: document.querySelectorAll("#allPractice details.grp").length,
      preview: [...document.querySelectorAll("#allPractice a.btn")].every((a) => /Xem thử/.test(a.getAttribute("aria-label") || a.textContent)) }));
    await check2("bài ôn của con"); await snap2("bai-on-cua-con");
    await p.click("#view .linkbtn[data-go]"); await p.waitForSelector(".report");
    await p.click("#rpCal"); await p.waitForSelector(".tabs [data-g]"); // (.timeline có cả ở báo cáo)
    r.cal = await p.evaluate(() => ({ hash: location.hash, tab: document.querySelector('.tabs [aria-pressed="true"]').textContent, h1: document.querySelector("h1").textContent }));
    // quản trị bản lưu trên máy (thầy cô): giữ nguyên 5 tab và dòng học sinh; bấm dòng cũng mở báo cáo, về "Danh sách học sinh"
    await p.goto(BASE + "/#/account"); await p.click("#logout"); await p.waitForTimeout(200);
    await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForSelector(".tabs");
    r.admin = await p.evaluate(() => ({ tabs: [...document.querySelectorAll(".tabs button")].map((b) => b.textContent).join(), topCal: !!document.querySelector(".who a"), stats: document.querySelectorAll("#view > .stack > .stats .stat").length, rows: document.querySelectorAll("button[data-child]").length, cards: document.querySelectorAll("a.kid").length }));
    await p.click("button[data-child] >> nth=0"); await p.waitForSelector(".report");
    r.admin.back = await txt("#view .linkbtn[data-go]");
    await p.goto(BASE + "/#/admin/events"); await p.waitForSelector("#calLink");
    r.admin.calLink = await p.evaluate(() => { const a = document.querySelector("#calLink"); return a.textContent + "=" + a.getAttribute("href"); });
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux2/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux2.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX2}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX2}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX2:", JSON.stringify(ux2.light), "dark:", JSON.stringify(ux2.dark), "problems:", ux2.problems);
  const ux2OK = !ux2.problems.length && ["light", "dark"].every((sc) => { const r = ux2[sc], bin = r.home.cards[0], na = r.home.cards[1];
    return r.home.cards.length === 2 && bin.href === "#/child/" + ids.Bin && bin.h >= 44 && bin.stats === "2 bài hôm nay|8,5 điểm hôm nay|3 chuỗi ngày" && bin.ev.replace(/\s+/g, " ").trim() === "Kiểm tra giữa học kì I còn 12 ngày · tuần này chưa ôn Tiếng Việt"
      && na.href === "#/child/" + ids.Na && na.stats === "0 bài hôm nay|6 điểm TB tuần|0 chuỗi ngày" && na.ev.replace(/\s+/g, " ").trim() === "Kiểm tra giữa học kì I còn 12 ngày · tuần này chưa ôn Ngữ văn, Tiếng Anh, KHTN và 4 môn khác"
      && !r.home.extraStats && r.home.h2 === "Chào Mẹ Bin,Các con" && /^Bấm vào thẻ của con để xem báo cáo tuần/.test(r.home.hint) && !r.home.topCal && r.home.calLink === "Lịch thi cả năm →=#/calendar" && !r.home.tabbar
      && r.report.hash === "#/child/" + ids.Bin && r.report.back === "← Các con" && r.report.edit && r.report.print && r.report.links === `Xem cả năm →=#/calendar?g=4,Bài ôn của Bin →=#/child/${ids.Bin}/practice` && r.report.head === "Bin | Lớp 4 · 4A" && r.report.wk === "Báo cáo 15/10 – 21/10/2026 7 ngày gần nhất"
      && r.report.count === "4" && r.report.topics === 2 && r.report.week === 4 && !r.report.older.open && /^Bài làm trước tuần này ?1 bài$/.test(r.report.older.head) && r.report.older.n === 1
      && r.practice.hash === `#/child/${ids.Bin}/practice` && r.practice.back === "← Báo cáo của Bin" && r.practice.h2 === "Bài ôn lớp 4 của Bin" && r.practice.groups >= 3 && r.practice.preview
      && r.cal.hash === "#/calendar?g=4" && r.cal.tab === "Lớp 4" && /^Lịch thi năm học/.test(r.cal.h1)
      && r.admin.tabs === "Tổng quan,Tài khoản,Lịch thi,Ngân hàng đề,Dữ liệu" && !r.admin.topCal && r.admin.calLink === "Xem theo tháng →=#/calendar" && r.admin.stats === 3 && r.admin.rows === 2 && r.admin.cards === 0 && r.admin.back === "← Danh sách học sinh"; });

  step("profile entry step, PIN lock UI, tap-to-change avatar (UX4)");
  /* Phiên UX4 (X1–X4), bản lưu trên máy: chạm hồ sơ có PIN thì sang bước nhập riêng #/vao/<mã> (không cuộn, tên và 12 nút bàn phím
     trong khung nhìn 740px, "← Chọn hồ sơ khác", hình to, tên, lớp, "Nhập mã PIN của bạn", hàng chấm, nút chữ "Hiện số", bàn phím, dòng
     quên PIN); số đã gõ chỉ hiện ở hàng chấm (ô #pinIn ẩn); sai 5 lần thì đếm ngược ngay dưới hàng chấm, bàn phím và Hiện số disabled
     (phím Vào nền line, chữ muted, không mờ; phím khác mờ .45; Phiên UI2, X32), hết giờ bật lại; trang Tài khoản: chạm hình là đổi ngay
     (Store.user(id).avatar đổi, toast, không có nút Lưu), form đổi mã PIN riêng.
     Ảnh 360px sáng/tối ở tests/screenshots/ux4/ (bản ghép <tên>.jpg): a3-nhap-pin, a3-hien-so, a4-dang-doi, a6-hinh-dai-dien, a6-da-doi. */
  const OUTUX4 = OUT + "ux4/"; fs.mkdirSync(OUTUX4, { recursive: true });
  const ux4 = { problems: [], shots: [] };
  /* Phiên UI2 (X32): màu đã vẽ của nút (nền, chữ, opacity) và màu đã tính của token line, muted, sun, sun-ink (bản giống trong
     tests/supabase/cloud-e2e.js). Phím Vào bị tắt khi phải đợi: nền line, chữ muted, opacity 1 (offTone); bật lại: nền sun, chữ sun-ink (onTone). */
  const btnTone = (sel) => { const b = document.querySelector(sel), s = getComputedStyle(b), tok = (v) => { const i = document.createElement("i"); i.style.color = `var(${v})`; document.body.appendChild(i); const c = getComputedStyle(i).color; i.remove(); return c; };
    return { dis: b.disabled, bg: s.backgroundColor, color: s.color, op: s.opacity, line: tok("--line"), muted: tok("--muted"), sun: tok("--sun"), sunInk: tok("--sun-ink") }; };
  const offTone = (t) => !!t && t.dis && t.bg === t.line && t.color === t.muted && t.op === "1";
  const onTone = (t) => !!t && !t.dis && t.bg === t.sun && t.color === t.sunInk && t.op === "1";
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX4: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX4: " + m.text()); });
    const r = (ux4[scheme] = {});
    const check4 = async (label) => (await p.evaluate(audit)).forEach((x) => ux4.problems.push(`UX4 · ${scheme} · ${label}: ${x}`));
    const snap4 = async (n, keepToast) => { await p.evaluate((k) => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t && !k) t.hidden = true; }, !!keepToast); await p.screenshot({ path: `${OUTUX4}${n}-${scheme}.png`, fullPage: true }); ux4.shots.push(`${n}-${scheme}`); };
    const lockUI4 = () => p.evaluate(() => { const top = (s) => document.querySelector(s).getBoundingClientRect().top; return { dis: [...document.querySelectorAll(".pad button")].filter((b) => b.disabled).length, show: document.querySelector("#pinShow").disabled,
      order: top("#pinDots") < top("#pinErr") && top("#pinErr") < top("#pinShow") && top("#pinShow") < top(".pad"), err: document.querySelector("#pinErr").textContent.replace(/\s+/g, " ").trim(), inputW: document.querySelector("#pinIn").getBoundingClientRect().width }; });
    await p.goto(BASE + "/"); await p.waitForSelector(".tile");
    await p.evaluate(() => scrollTo(0, 400)); // đang cuộn giữa danh sách thì chạm hồ sơ: bước nhập phải ở đầu trang
    await p.click(`.tile[data-u="${ids.Na}"]`); await p.waitForSelector("#pinBox:not([hidden])"); await p.waitForTimeout(300);
    r.enter = await p.evaluate(() => { const pad = [...document.querySelectorAll(".pad button")].map((b) => b.getBoundingClientRect()), nm = document.querySelector("#pinWho b"), vis = (x) => x.top >= 0 && x.bottom <= innerHeight;
      return { hash: /^#\/vao\//.test(location.hash), scroll: scrollY, name: nm.textContent, nameIn: vis(nm.getBoundingClientRect()), pad: pad.length === 12 && pad.every(vis), tiles: document.querySelectorAll(".tile").length, back: document.querySelector("#toList").textContent,
        whoOK: document.querySelector("#pinWho").textContent.replace(/\s+/g, " ").trim() === Store.users("student").find((u) => u.name === "Na").avatar + "NaLớp 6", sub: document.querySelector("#pinSub").textContent, show: document.querySelector("#pinShow").textContent, inputW: document.querySelector("#pinIn").getBoundingClientRect().width, help: document.querySelector("#pinHelp").textContent, dots: document.querySelectorAll("#pinDots span").length }; });
    await check4("bước nhập PIN"); await snap4("a3-nhap-pin");
    for (const k of "44") await p.click(`.pad button[data-k="${k}"]`);
    await p.click("#pinShow"); await p.waitForTimeout(100);
    r.shown = await p.evaluate(() => ({ dots: document.querySelector("#pinDots").textContent, cls: document.querySelector("#pinDots").className, show: document.querySelector("#pinShow").textContent, pressed: document.querySelector("#pinShow").getAttribute("aria-pressed"), inputW: document.querySelector("#pinIn").getBoundingClientRect().width, type: document.querySelector("#pinIn").type }));
    await check4("đang hiện số"); await snap4("a3-hien-so");
    await p.click('.pad button[data-k="del"]'); await p.click('.pad button[data-k="del"]');
    for (let i = 0; i < 5; i++) { for (const k of "0000") await p.click(`.pad button[data-k="${k}"]`); await p.waitForTimeout(250); } // sai 5 lần
    await p.waitForSelector("#pinWait");
    r.locked = await lockUI4();
    r.okOff = await p.evaluate(btnTone, ".pad .ok"); // UI2 (X32): phím Vào bị tắt; phím số, Hiện số vẫn mờ .45
    r.dim = await p.evaluate(() => [...document.querySelectorAll(".pad button:not(.ok)"), document.querySelector("#pinShow")].map((b) => getComputedStyle(b).opacity));
    await check4("đang phải đợi"); await snap4("a4-dang-doi");
    await p.evaluate(() => { const o = JSON.parse(localStorage.getItem("ontap_pinlock_v1")); for (const k in o) if (o[k].until) o[k].until = Date.now() + 1200; localStorage.setItem("ontap_pinlock_v1", JSON.stringify(o)); });
    await p.waitForSelector("#pinErr .fb.ok", { timeout: 5000 });
    r.unlocked = await lockUI4();
    r.okOn = await p.evaluate(btnTone, ".pad .ok");
    for (const k of "4444") await p.click(`.pad button[data-k="${k}"]`); await p.waitForSelector("#today"); // bật lại thì vào được
    r.in = await p.evaluate(() => (Store.sessionUser() || {}).name);
    // X4: trang Tài khoản: thẻ "Hình đại diện" chạm là đổi; form "Đổi mã PIN" riêng
    await p.goto(BASE + "/#/account"); await p.waitForSelector("#avBox");
    const before = await p.evaluate(() => Store.sessionUser().avatar);
    r.account = await p.evaluate(() => ({ hint: document.querySelector("#avBox p").textContent, save: !!document.querySelector("#avBox [type=submit]"), pinBtn: document.querySelector("#aForm [type=submit]").textContent, h3: [...document.querySelectorAll("#view h3")].map((h) => h.textContent).join() }));
    await check4("tài khoản"); await snap4("a6-hinh-dai-dien");
    const pick = before === "🐬" ? "🚀" : "🐬";
    await p.click(`#avBox [data-emo="${pick}"]`); await p.waitForSelector("#toast:not([hidden])");
    r.changed = await p.evaluate((pick) => ({ av: Store.sessionUser().avatar === pick, toast: document.querySelector("#toast").textContent, head: document.querySelector("#acAv").textContent === pick, top: document.querySelector("#who .av").textContent === pick, pressed: document.querySelector('#avBox [aria-pressed="true"]').dataset.emo === pick, saved: JSON.parse(localStorage.getItem("ontap_db_v1")).users.find((u) => u.id === Store.sessionUser().id).avatar === pick }), pick);
    await check4("đã đổi hình"); await snap4("a6-da-doi", true);
    await p.fill("#aOld", "4444"); await p.click("#aForm [type=submit]"); await p.waitForSelector("#aErr .fb");
    r.pinForm = await p.textContent("#aErr");
    await p.click(`#avBox [data-emo="${before}"]`); await p.waitForTimeout(200); // trả lại hình cũ
    await p.goto(BASE + "/#/account"); await p.click("#logout"); await p.waitForTimeout(200);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux4/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux4.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX4}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX4}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX4:", JSON.stringify(ux4.light), "dark:", JSON.stringify(ux4.dark), "problems:", ux4.problems);
  const ux4OK = !ux4.problems.length && ["light", "dark"].every((sc) => { const r = ux4[sc];
    return r.enter.hash && r.enter.scroll === 0 && r.enter.name === "Na" && r.enter.nameIn && r.enter.pad && r.enter.tiles === 0 && r.enter.back === "← Chọn hồ sơ khác" && r.enter.whoOK && r.enter.sub === "Nhập mã PIN của bạn"
      && r.enter.show === "Hiện sốGiấu số" && r.enter.inputW <= 1 && r.enter.help === "Quên mã PIN? Nhờ quản trị đặt lại trong Quản trị → Tài khoản." && r.enter.dots === 4
      && r.shown.dots === "44" && /shown/.test(r.shown.cls) && r.shown.pressed === "true" && r.shown.inputW <= 1 && r.shown.type === "text"
      && r.locked.dis === 12 && r.locked.show && r.locked.order && /^Mã PIN chưa đúng\. Đợi (30|29) giây rồi thử lại\.$/.test(r.locked.err) && r.locked.inputW <= 1
      && r.unlocked.dis === 0 && !r.unlocked.show && r.unlocked.order && r.unlocked.err === "Bạn nhập lại được rồi." && r.in === "Na"
      && offTone(r.okOff) && onTone(r.okOn) && r.dim.length === 12 && r.dim.every((o) => o === "0.45")
      && r.account.hint === "Chạm vào hình là đổi ngay." && !r.account.save && r.account.pinBtn === "Đổi mã PIN" && r.account.h3 === "Hình đại diện,Đổi mã PIN,Giao diện"
      && r.changed.av && r.changed.toast === "Đã đổi hình đại diện" && r.changed.head && r.changed.top && r.changed.pressed && r.changed.saved && /Nhập mã PIN mới/.test(r.pinForm); });

  step("seal avatars: drawn art in the avatar picker and everywhere the avatar shows");
  /* Hình đại diện vẽ riêng (chủ app yêu cầu 22/10/2026: thêm vài hình hải cẩu; emoji chỉ có một 🦭, máy cũ không hiện được). Mã hình
     (hai-cau-…, ≤ 16 kí tự như cột profiles.avatar) lưu ở trường avatar như emoji; app vẽ <img class="art" src="icons/avatars/<mã>.svg">.
     Ở 360px sáng/tối: bộ chọn hình có 16 emoji và 6 hải cẩu (mỗi ô có tên đọc, hình tải được, rộng gần bằng emoji); Bin chọn "Hải cẩu đội
     mũ tốt nghiệp": lưu ngay, hình ở đầu trang Tài khoản và thanh trên là hình vẽ; lời chào ở trang Hôm nay, ô hồ sơ ở "Xin chào!", thẻ
     của con ở trang chủ phụ huynh và đầu báo cáo tuần cũng vậy. Mỗi màn chạy audit (cả chữ đè). Ảnh ở tests/screenshots/hai-cau/
     (bản ghép <tên>.jpg; chép sang docs/hinh-hai-cau/). */
  const OUTART = OUT + "hai-cau/"; fs.mkdirSync(OUTART, { recursive: true });
  const art = { problems: [], shots: [] }, SEAL = "hai-cau-mu";
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror hải cẩu: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console hải cẩu: " + m.text()); });
    const r = (art[scheme] = {});
    const checkA = async (label) => (await p.evaluate(audit)).forEach((x) => art.problems.push(`hải cẩu · ${scheme} · ${label}: ${x}`));
    const snapA = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTART}${n}-${scheme}.png` }); art.shots.push(`${n}-${scheme}`); };
    // hình vẽ trong phần tử sel: đúng file, tải xong (rộng tự nhiên > 0); hình vừa chèn thì chờ tải xong
    const drawn = async (sel) => {
      await p.waitForFunction((sel) => { const i = document.querySelector(sel + " img.art"); return !i || i.complete; }, sel, { timeout: 5000 }).catch(() => {});
      return p.evaluate((sel) => { const i = document.querySelector(sel + " img.art"); return !!i && i.complete && i.naturalWidth > 0 && i.getAttribute("src") === "icons/avatars/hai-cau-mu.svg"; }, sel);
    };
    const signIn = async (name) => { await p.goto(BASE + "/#/account"); if (await p.$("#logout")) { await p.click("#logout"); await p.waitForTimeout(200); }
      await p.goto(BASE + "/#/"); await p.click(`.tile[data-u="${ids[name]}"]`); await p.fill("#pinIn", PINS[name]); await p.waitForTimeout(400); };
    await signIn("Bin");
    await p.goto(BASE + "/#/account"); await p.waitForSelector("#avBox"); await p.waitForFunction(() => [...document.querySelectorAll("#avBox img.art")].every((i) => i.complete));
    r.picker = await p.evaluate(() => {
      const bs = [...document.querySelectorAll("#avBox [data-emo]")], seals = bs.filter((b) => b.dataset.emo.startsWith("hai-cau-")), emo = bs.find((b) => b.dataset.emo === "🦊").getBoundingClientRect();
      return { n: bs.length, seals: seals.map((b) => b.dataset.emo).join(), names: seals.every((b) => /^Hải cẩu/.test(b.getAttribute("aria-label"))), short: seals.every((b) => b.dataset.emo.length <= 16),
        loaded: seals.every((b) => { const i = b.querySelector("img.art"); return i && i.complete && i.naturalWidth > 0 && i.alt === ""; }),
        size: seals.every((b) => { const i = b.querySelector("img.art").getBoundingClientRect(), x = b.getBoundingClientRect(); return i.width >= 26 && i.width <= 34 && i.left >= x.left && i.right <= x.right && i.top >= x.top && i.bottom <= x.bottom; }), emoW: emo.width };
    });
    await p.click(`#avBox [data-emo="${SEAL}"]`); await p.waitForFunction((s) => Store.sessionUser().avatar === s, SEAL);
    r.changed = { head: await drawn("#acAv"), top: await drawn("#who .av"), pressed: await p.$eval('#avBox [aria-pressed="true"]', (b) => b.dataset.emo) === SEAL,
      saved: await p.evaluate((s) => JSON.parse(localStorage.getItem("ontap_db_v1")).users.find((u) => u.name === "Bin").avatar === s, SEAL) };
    await checkA("tài khoản, đã chọn hải cẩu"); await snapA("chon-hinh");
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
    r.home = await drawn("#view h2") && (await p.$eval("#view h2", (h) => { const i = h.querySelector("img.art").getBoundingClientRect(), fs = parseFloat(getComputedStyle(h).fontSize); return h.textContent.trim() === "Chào Bin!" && i.height >= 1.2 * fs && i.height <= 1.6 * fs; }));
    await checkA("Hôm nay"); await snapA("hom-nay");
    await p.goto(BASE + "/#/account"); await p.click("#logout"); await p.waitForSelector(".tile");
    r.tile = await drawn(`.tile[data-u="${ids.Bin}"] .av`);
    await checkA("Xin chào!"); await snapA("xin-chao");
    await signIn("Mẹ Bin");
    r.kid = await drawn(`a.kid[href="#/child/${ids.Bin}"] .av`);
    await checkA("trang chủ phụ huynh");
    await p.goto(BASE + "/#/child/" + ids.Bin); await p.waitForSelector("#rpHead");
    r.report = await drawn("#rpHead .av");
    await checkA("báo cáo tuần"); await snapA("bao-cao");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/hai-cau/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(art.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTART}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTART}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("hải cẩu:", JSON.stringify({ light: art.light, dark: art.dark }), "problems:", art.problems);
  const artOK = !art.problems.length && ["light", "dark"].every((sc) => { const r = art[sc];
    return r.picker.n === 22 && r.picker.seals === "hai-cau-xam,hai-cau-con,hai-cau-dom,hai-cau-mu,hai-cau-bong,hai-cau-kinh" && r.picker.names && r.picker.short && r.picker.loaded && r.picker.size
      && r.changed.head && r.changed.top && r.changed.pressed && r.changed.saved && r.home && r.tile && r.kid && r.report; });

  step("focused test screen: top bar, Finish button, timer, Skip, open screen (UX5)");
  /* Phiên UX5 (X5–X9), bản lưu trên máy, ngày giả lập 14/12/2026 8:00. Bin (lớp 4) mở Toán 4 · Cuối kì I · Đề 3 (chưa làm lần nào):
     màn mở đề không có thẻ "Lần trước", có "Chọn cách làm" với hai thẻ (cao ≥ 64px, biểu tượng, một dòng giải thích). Làm như thi (X5–X7):
     thanh trên chỉ còn logo (không hình đại diện, không thanh tab, body.quizzing), nút "Nộp bài" thay "← Thoát", chip "Còn 40:00" có
     biểu tượng, role="timer", aria-label "Thời gian còn lại", tiến độ "Câu 1/25"; chưa trả lời mà bấm Nộp bài thì hỏi "Thoát đề?", thoát
     thì không lưu điểm. Trả lời 3 câu, tua đồng hồ còn dưới 2 phút (chip .warn), Nộp bài hỏi lại như cũ, nộp thì màn kết quả có lại hình
     đại diện. Mở lại đề (X9): thẻ "Lần trước: x/25 câu đúng" (Hôm nay … · làm như thi · N phút), không lấy kết quả tự chấm mới hơn
     (graded). Ôn luyện (X8): "← Thoát", không có đồng hồ; sau Kiểm tra không còn nút "Bỏ qua" nào hiện ra, "Câu tiếp" ở mép phải;
     "Làm lại" từ màn kết quả lại vào chế độ tập trung. Phụ huynh xem thử: trong lúc làm không có hình đại diện, màn kết quả có lại
     (thanh trên không có nút Lịch thi ở mọi màn); không có thẻ "Lần trước". Đề tự nhập không có số phút: chỉ thẻ Ôn luyện. Mỗi màn hình kiểm tra 360px (audit).
     Ảnh 360px sáng/tối ở tests/screenshots/ux5/ (bản ghép <tên>.jpg): c1-lam-nhu-thi, c1-nop-bai, c2-sau-kiem-tra, c4-mo-de. */
  const OUTUX5 = OUT + "ux5/"; fs.mkdirSync(OUTUX5, { recursive: true });
  const ux5 = { problems: [], shots: [] };
  const UX5_BANK = "toan4-ck1-de3";
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX5: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX5: " + m.text()); });
    await p.clock.install({ time: new Date("2026-12-14T08:00:00") });
    const r = (ux5[scheme] = {});
    const check5 = async (label) => (await p.evaluate(audit)).forEach((x) => ux5.problems.push(`UX5 · ${scheme} · ${label}: ${x}`));
    const snap5 = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTUX5}${n}-${scheme}.png`, fullPage: true }); ux5.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : null; }, sel);
    // thanh trên: hình đại diện, có link nào khác không (không còn nút Lịch thi); chế độ tập trung; thanh tab dưới
    const top = () => p.evaluate(() => { const vis = (e) => !!e && e.getBoundingClientRect().width > 0; return { av: vis(document.querySelector("#who .av")), cal: vis(document.querySelector("#who a")), brand: vis(document.querySelector(".top .brand")), quizzing: document.body.classList.contains("quizzing"), tabbar: vis(document.querySelector("#tabbar")) }; });
    const answer = async () => { if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else if (await p.$("#qzNum")) await p.fill("#qzNum", "1"); else await p.click(".opts .opt >> nth=0"); await p.click("#qzGo"); };
    const nRes = () => p.evaluate(() => Store.resultsFor(Store.sessionUser().id).length);
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    // X9: màn mở đề, chưa làm lần nào
    await p.goto(BASE + "/#/quiz/" + UX5_BANK); await p.waitForSelector("#qPractice");
    r.open0 = await p.evaluate(() => { const card = (id) => { const b = document.querySelector(id), x = b.getBoundingClientRect(); return { h: x.height >= 64, ic: b.querySelectorAll("svg").length === 2, head: b.querySelector("b").textContent.replace(/\s+/g, " "), note: b.querySelector(".muted").textContent }; }; // nb(): khoảng trắng không ngắt trước "·"
      return { prev: !!document.querySelector("#qPrev"), choose: document.querySelector("#qModes").textContent, group: document.querySelector(".modes").getAttribute("aria-labelledby"), practice: card("#qPractice"), exam: card("#qExam"), heroBtns: document.querySelectorAll(".hero button").length }; });
    r.top0 = await top();
    await check5("màn mở đề, chưa làm");
    // X6: làm như thi, chưa trả lời câu nào mà bấm "Nộp bài": hỏi "Thoát đề?", thoát thì không lưu điểm và bỏ chế độ tập trung
    const n0 = await nRes();
    await p.click("#qExam"); await p.click("#qzSubmit");
    r.exit0 = { ask: await txt("#qzFb .confirm") };
    await p.click("#qzYes"); await p.waitForTimeout(300);
    Object.assign(r.exit0, { hash: await p.evaluate(() => location.hash), same: (await nRes()) === n0, top: await top() });
    // X5–X7: làm như thi
    await p.goto(BASE + "/#/quiz/" + UX5_BANK); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzGo");
    r.exam = await p.evaluate(() => { const t = document.querySelector("#qzTimer"), s = document.querySelector("#qzSubmit"), row = document.querySelector(".qz-top").getBoundingClientRect(), sb = s.getBoundingClientRect();
      return { exit: !!document.querySelector("#qzExit"), thoat: /Thoát/.test(document.querySelector("#view").textContent), submit: s.textContent, cls: s.className, right: Math.round(row.right - sb.right), oneRow: Math.abs(sb.top - t.getBoundingClientRect().top) < 12,
        timer: t.textContent, role: t.getAttribute("role"), aria: t.getAttribute("aria-label"), icon: !!t.querySelector("svg"), warn: t.classList.contains("warn"), prog: document.querySelector("#qzProg").textContent }; });
    r.examTop = await top();
    await check5("làm như thi"); await snap5("c1-lam-nhu-thi");
    for (let k = 0; k < 3; k++) await answer();
    r.examProg = await txt("#qzProg");
    /* Tua đồng hồ 38:30, còn dưới 2 phút: lượt đếm giờ kế tiếp của trang (mỗi 500 ms) đổi màu chip. Đặt giờ bằng setSystemTime, không
       dùng clock.fastForward: đồng hồ giả lập của Playwright (1.56) đi theo giờ thật bằng một vòng gọi timer của trang; lần tua rơi vào
       lúc vòng đó đang gọi dở một timer thì xong lượt nó kéo giờ lùi về chỗ cũ, kết quả vừa nộp ghi "1 giây" (21/10/2026). */
    await p.clock.setSystemTime((await nowIn(p)) + (38 * 60 + 30) * 1000); await p.waitForSelector("#qzTimer.warn", { timeout: 5000 }).catch(() => {});
    r.warn = await p.evaluate(() => { const t = document.querySelector("#qzTimer"); return { warn: t.classList.contains("warn"), text: t.textContent }; });
    await p.click("#qzSubmit");
    r.submitAsk = await txt("#qzFb .confirm");
    await p.waitForTimeout(500); // hộp hỏi lại nằm trong màn hình (cuộn tới nếu câu dài), "Làm tiếp" được focus
    // sai lệch 1px: câu dài thì hộp được cuộn sát mép dưới, bottom có thể là 740,125 (L28, nguyên nhân 7)
    r.submitSeen = await p.evaluate(() => { const b = document.querySelector("#qzFb .confirm").getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight + 1 && document.activeElement.id === "qzNo"; });
    await check5("hỏi lại khi nộp bài"); await snap5("c1-nop-bai");
    await p.click("#qzYes"); await p.waitForSelector(".score");
    r.resultTop = await top();
    // kết quả vừa nộp: tìm theo đề và cách làm, không lấy kết quả mới nhất theo giờ (có thể là dữ liệu của bước trước; L28, nguyên nhân 6)
    const saved = (await p.evaluate((id) => Store.resultsFor(Store.sessionUser().id).find((x) => x.refId === id && x.mode === "exam"), UX5_BANK)) || {};
    // kết quả tự chấm mới hơn cùng đề không phải "Lần trước" (graded)
    await p.evaluate((id) => Store.addResult({ userId: Store.sessionUser().id, source: "bank", refId: id, subject: "Toán", label: "x", mode: "self", r: 4, t: 8, s: 0 }), UX5_BANK);
    // X9: mở lại đề: thẻ "Lần trước"
    await p.goto(BASE + "/#/home"); await p.goto(BASE + "/#/quiz/" + UX5_BANK); await p.waitForSelector("#qPrev");
    r.prev = { head: await txt("#qPrev b"), sub: await txt("#qPrev .muted"), want: `Lần trước: ${String(saved.r).replace(".", ",")}/${saved.t} câu đúng`, mode: saved.mode, icon: await p.$eval("#qPrev", (e) => !!e.querySelector("svg")) };
    await check5("màn mở đề, đã làm"); await snap5("c4-mo-de");
    // X8: ôn luyện: "← Thoát", không có đồng hồ; sau Kiểm tra không còn nút "Bỏ qua" nào hiện ra, "Câu tiếp" ở mép phải
    await p.click("#qPractice"); await p.waitForSelector("#qzGo");
    r.practice = { exit: await txt("#qzExit"), submit: !!(await p.$("#qzSubmit")), timer: !!(await p.$("#qzTimer")), prog: await txt("#qzProg"), top: await top(), skip: await p.$eval("#qzSkip", (b) => !b.hidden && b.getBoundingClientRect().width > 0) };
    await answer();
    r.checked = await p.evaluate(() => { const g = document.querySelector("#qzGo").getBoundingClientRect(), row = document.querySelector(".qz-nav").getBoundingClientRect();
      return { skips: [...document.querySelectorAll("button")].filter((b) => /Bỏ qua/.test(b.textContent) && b.getBoundingClientRect().width > 0).length, right: Math.round(row.right - g.right), go: document.querySelector("#qzGo").textContent }; });
    await check5("ôn luyện, sau Kiểm tra"); await snap5("c2-sau-kiem-tra");
    await p.click("#qzGo"); r.nextSkip = await p.$eval("#qzSkip", (b) => !b.hidden && b.getBoundingClientRect().width > 0); // câu sau: "Bỏ qua" hiện lại
    await p.click("#qzExit"); await p.click("#qzYes"); await p.waitForSelector(".score");
    r.practiceEnd = await top();
    await p.click("#qzAgain"); await p.waitForSelector("#qzGo"); r.again = await top(); // "Làm lại": lại vào chế độ tập trung
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); r.home = await top();
    // phụ huynh xem thử: trong lúc làm không có nút "Lịch thi" và hình đại diện, màn kết quả có lại; không có thẻ "Lần trước"
    await p.goto(BASE + "/#/account"); await p.click("#logout"); await p.waitForTimeout(200);
    await p.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await p.fill("#pinIn", PINS["Mẹ Bin"]); await p.waitForTimeout(400);
    await p.goto(BASE + "/#/quiz/" + UX5_BANK); await p.waitForSelector("#qPractice");
    r.parent = { prev: !!(await p.$("#qPrev")), notice: await txt(".notice"), open: await top() };
    await p.click("#qPractice"); await p.waitForSelector("#qzGo"); r.parent.run = await top();
    await answer(); await p.click("#qzExit"); await p.click("#qzYes"); await p.waitForSelector(".score");
    r.parent.result = await top();
    // đề tự nhập không có số phút: chỉ thẻ Ôn luyện
    await p.evaluate(() => Store.upsertBank({ id: "ux5-khong-gio", title: "Ôn nhanh phép nhân", grade: 4, subject: "Toán", minutes: 0, questions: [{ type: "mc", q: "6 × 7 = ?", o: ["42", "48"], topic: "Phép nhân" }] }));
    await p.goto(BASE + "/#/quiz/ux5-khong-gio"); await p.waitForSelector("#qPractice");
    r.noMinutes = await p.evaluate(() => document.querySelectorAll(".modes .mode").length === 1 && !document.querySelector("#qExam"));
    await check5("đề không có số phút");
    await p.evaluate(() => Store.removeBank("ux5-khong-gio"));
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux5/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux5.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX5}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX5}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX5:", JSON.stringify(ux5.light), "dark:", JSON.stringify(ux5.dark), "problems:", ux5.problems);
  const offTop = (t) => !t.av && !t.cal && t.brand && t.quizzing && !t.tabbar, fullTop = (t) => t.av && t.brand && !t.quizzing;
  const ux5OK = !ux5.problems.length && ["light", "dark"].every((sc) => { const r = ux5[sc];
    return !r.open0.prev && r.open0.choose === "Chọn cách làm" && r.open0.group === "qModes" && r.open0.heroBtns === 0 && fullTop(r.top0)
      && r.open0.practice.h && r.open0.practice.ic && r.open0.practice.head === "Ôn luyện" && r.open0.practice.note === "Xem đáp án và lời giải ngay sau mỗi câu. Không tính giờ."
      && r.open0.exam.h && r.open0.exam.ic && r.open0.exam.head === "Làm như thi · 40 phút" && r.open0.exam.note === "Tính giờ như ở trường, chấm điểm khi nộp bài."
      && r.exit0.ask === "Thoát đề? Bạn chưa làm câu nào nên không lưu điểm.ThoátLàm tiếp" && r.exit0.hash === "#/home" && r.exit0.same && fullTop(r.exit0.top)
      && !r.exam.exit && !r.exam.thoat && r.exam.submit === "Nộp bài" && r.exam.cls === "btn ghost sm" && r.exam.right === 0 && r.exam.oneRow
      && /^Còn (40:00|39:5\d)$/.test(r.exam.timer) && r.exam.role === "timer" && r.exam.aria === "Thời gian còn lại" && r.exam.icon && !r.exam.warn && r.exam.prog === "Câu 1/25"
      && offTop(r.examTop) && r.examProg === "Câu 4/25" && r.warn.warn && /^Còn 01:[23]\d$/.test(r.warn.text)
      && r.submitAsk === "Nộp bài ngay? Còn 22 câu chưa làm, sẽ tính là sai.Nộp bàiLàm tiếp" && r.submitSeen && fullTop(r.resultTop) // 9n: ghi số câu còn trống
      && r.prev.head === r.prev.want && r.prev.mode === "exam" && /^Hôm nay 08:\d\d · làm như thi · \d+ phút$/.test(r.prev.sub) && r.prev.icon
      && r.practice.exit === "← Thoát" && !r.practice.submit && !r.practice.timer && r.practice.prog === "Câu 1/25" && offTop(r.practice.top) && r.practice.skip
      && r.checked.skips === 0 && r.checked.right === 0 && r.checked.go === "Câu tiếp" && r.nextSkip
      && fullTop(r.practiceEnd) && offTop(r.again) && fullTop(r.home) && r.home.tabbar
      && !r.parent.prev && r.parent.notice === "Chế độ xem thử: điểm không được lưu." && fullTop(r.parent.open) && !r.parent.open.cal && offTop(r.parent.run) && fullTop(r.parent.result) && !r.parent.result.cal
      && r.noMinutes; })
    && ["c1-lam-nhu-thi", "c1-nop-bai", "c2-sau-kiem-tra", "c4-mo-de"].every((n) => ux5.shots.includes(n + "-light") && ux5.shots.includes(n + "-dark"));

  step("skip and come back, question board, review screen (L38, L39)");
  /* Phiên 9n (L38, L39), bản lưu trên máy, 360px sáng/tối. Ôn luyện (Bin, Tiếng Việt 4 · Cuối kì I · Đề 1, có đoạn đọc): "Câu 1/25" là nút
     mở bảng số câu #qzGrid (25 ô ≥ 44px, 5 ô một hàng, aria-label theo trạng thái, ô đang làm aria-current, chú thích); bỏ qua 2 câu, làm
     các câu còn lại thì sau câu cuối (nút ghi "Xem lại bài làm", X25) tới màn #qzRecap "Bạn còn 2 câu chưa làm." với bảng đúng trạng thái
     (–, ✓, ✗), không có "← Thoát", nút mở bảng, .bar, #qzReview (X21, X24); chú thích ở màn đó không ghi mục 0 câu (không có "Chưa làm",
     X29), mẫu ô ở chú thích có dấu trong một thẻ <i> như ô thật: chữ đứng, cùng màu với dấu trong ô cùng trạng thái (X28, Phiên 9nb);
     rời trang vẫn hỏi; mở lại câu đã Kiểm tra từ bảng thì chỉ xem lại (đáp án, lời giải, không "Bỏ qua") và xong về lại màn đó (X22);
     "Làm tiếp 2 câu": nhãn "Câu còn trống 1/2", làm một câu thì còn 1; "Xem kết quả" hỏi lại "Còn 1 câu chưa làm, sẽ tính là sai." rồi ra
     kết quả, câu trống tính sai. "← Thoát" giữa chừng vẫn không tính câu chưa tới. Làm như thi (Na, đề thử nghiệm đủ dạng câu): chọn rồi
     chạm ô khác thì câu thành "Đã trả lời" (X23); trả lời hết 15 câu (một câu trắc nghiệm cố ý sai) thì màn "Xem lại bài làm" ghi đã làm
     hết, chỉ có "Nộp bài", chú thích chỉ có "Đã trả lời (15)"; mở lại từng câu thấy đúng câu trả lời cũ (dòng #qzEditNote, không "Bỏ qua"),
     "Trả lời" về lại màn đó; sửa câu sai thành đúng rồi nộp: điểm theo câu trả lời cuối (đúng hết, không có #qzReview); đồng hồ chạy ở màn
     đó; hàng trên cùng một hàng ở câu 11; lượt khác chọn rồi để hết giờ thì câu đó được chấm. Đề Tiếng Anh (Bin, làm như thi): hàng trên
     cùng một hàng ở câu 11/25, bảng và màn "Xem lại bài làm" không có chữ cái tiếng Việt; bỏ qua cả 25 câu thì chú thích ở màn đó chỉ có
     "Skipped (25)", không có "Not done" (X29). Ảnh ở tests/screenshots/l38-l39/ (bản ghép <tên>.jpg: bang-so-cau, xem-lai-con-trong,
     lam-tiep, sua-cau, xem-lai-da-lam-het; chép sang docs/hinh-9n/). */
  const OUTL38 = OUT + "l38-l39/"; fs.mkdirSync(OUTL38, { recursive: true });
  const l38 = { problems: [], shots: [], runs: [] };
  const CHU_VIET38 = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/iu;
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L38: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console L38: " + m.text()); });
    const r = { scheme }; l38.runs.push(r);
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => l38.problems.push(`L38 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTL38}${n}-${scheme}.png`, fullPage: true }); l38.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : null; }, sel);
    const has = (sel) => p.evaluate((s) => !!document.querySelector(s), sel);
    // bảng số câu đang hiện (#qzGrid hay #qzRecap): số ô, cỡ ô, số ô ở hàng đầu, lớp và dấu của từng ô, aria-label, ô đang làm, chú thích, bảng đang mở
    const board = () => p.evaluate(() => { const cells = [...document.querySelectorAll(".qz-cells .qz-cell[data-i]")], b0 = cells[0] && cells[0].getBoundingClientRect();
      return { n: cells.length, h: b0 ? Math.round(b0.height) : 0, perRow: b0 ? cells.filter((e) => Math.abs(e.getBoundingClientRect().top - b0.top) < 1).length : 0,
        st: cells.map((e) => e.className.replace("qz-cell ", "") + ":" + e.querySelector("i").textContent), aria: cells.map((e) => e.getAttribute("aria-label")), cur: cells.findIndex((e) => e.getAttribute("aria-current") === "step"),
        key: (document.querySelector(".qz-key") || {}).textContent || "", open: !(document.querySelector("#qzGrid") || { hidden: true }).hidden, exp: document.querySelector("#qzProg") ? document.querySelector("#qzProg").getAttribute("aria-expanded") : null }; });
    // mẫu ô có dấu ở chú thích (X28): dấu có nằm trong một thẻ <i> bên trong mẫu như ô thật không; kiểu chữ, màu của dấu đó và của dấu trong
    // một ô thật cùng trạng thái
    const keyMarks = () => p.evaluate(() => [...document.querySelectorAll(".qz-key .qz-cell")].filter((e) => e.textContent).map((e) => {
      const st = (e.className.match(/\bst-(\w+)/) || [])[1], m = e.querySelector("i"), real = document.querySelector(`.qz-cells .qz-cell.st-${st} i`);
      return { st, mark: e.textContent, inner: !!m && m.textContent === e.textContent, style: m && getComputedStyle(m).fontStyle, color: m && getComputedStyle(m).color,
        want: real && getComputedStyle(real).color, wantMark: real && real.textContent };
    }));
    // hàng trên cùng của làm như thi: một hàng (đồng hồ, nút mở bảng, "Nộp bài" cùng mép trên), cao ≤ 48px (X26)
    const topRow = () => p.evaluate(() => { const row = document.querySelector(".qz-top").getBoundingClientRect(), bs = ["#qzTimer", "#qzProg", "#qzSubmit"].map((s) => document.querySelector(s).getBoundingClientRect());
      const mid = (b) => (b.top + b.bottom) / 2; // chip đồng hồ thấp hơn hai nút, canh giữa theo chiều dọc
      return { h: Math.round(row.height), oneRow: bs.every((b) => Math.abs(mid(b) - mid(bs[0])) < 2) && bs.slice(1).every((b) => b.height >= 44), used: Math.round(bs.reduce((a, b) => a + b.width, 0)), w: Math.round(row.width) }; });
    const login = async (who, pin) => { await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForSelector("#today"); };
    const guess = async () => { if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else if (await p.$("#qzNum")) await p.fill("#qzNum", "1"); else if (await p.$("#qzEssay")) await p.fill("#qzEssay", "Bài làm thử."); else await p.click(".opts .opt >> nth=0"); };
    const scoreLine = () => txt("#qzScore .stack b");
    // ---- ôn luyện: Bin, Tiếng Việt 4 · Cuối kì I · Đề 1
    await login("Bin", PINS.Bin);
    await p.goto(BASE + "/#/quiz/tv4-ck1-de1"); await p.waitForSelector("#qPractice");
    const TVQ = await p.evaluate(() => Store.bank("tv4-ck1-de1").questions), nEssay = TVQ.filter((q) => q.type === "essay").length;
    await p.click("#qPractice"); await p.waitForSelector("#qzGo");
    r.prog = await p.$eval("#qzProg", (b) => ({ tag: b.tagName, text: b.textContent.trim(), exp: b.getAttribute("aria-expanded"), ctl: b.getAttribute("aria-controls"), h: Math.round(b.getBoundingClientRect().height), svg: !!b.querySelector("svg") }));
    r.grid0 = await board();
    await p.click("#qzProg"); r.grid1 = await board(); await check("bảng số câu mở"); await snap("bang-so-cau");
    await p.click("#qzProg"); r.grid2 = await board();
    let ok = 0; r.goMid = null; r.goLast = null;
    for (let i = 0; i < 40 && !(await p.$("#qzRecap, .score")); i++) {
      if (i === 1 || i === 3) { await p.click("#qzSkip"); continue; }
      await guess(); await p.click("#qzGo");
      if (await p.$("#qzFb .fb.ok")) ok++;
      if (i === 5) r.goMid = await txt("#qzGo");
      if (i === 24) r.goLast = await txt("#qzGo");
      await p.click("#qzGo");
    }
    r.recap1 = { has: await has("#qzRecap"), h2: await txt("#qzRecap h2"), p: await txt("#qzRecap p"), end: await txt("#qzEnd"), more: await txt("#qzMore"), gone: await p.evaluate(() => ["#qzExit", "#qzProg", "#qzSubmit", ".bar", "#qzReview", "#qzTimer", "#qzSkip"].filter((s) => document.querySelector(s))),
      board: await board(), marks: await keyMarks(), quizzing: await p.evaluate(() => document.body.classList.contains("quizzing")) };
    await check("Xem lại bài làm, còn câu trống"); await snap("xem-lai-con-trong");
    // rời trang khi đang ở màn này: vẫn hỏi lại
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox"); r.leave = await txt("#leaveBox"); await p.click("#leaveNo"); await p.waitForTimeout(300); r.stay = await has("#qzRecap");
    // mở lại câu đã Kiểm tra (chấm tự động) từ bảng: chỉ xem lại; xong về lại màn này (X22)
    const okCell = await p.$eval(".qz-cells", (g) => { const x = [...g.querySelectorAll(".qz-cell")].find((e) => /st-(ok|bad)/.test(e.className)); return x ? +x.dataset.i : -1; });
    await p.click(`.qz-cells .qz-cell[data-i="${okCell}"]`); await p.waitForSelector("#qzGo");
    r.reopen = { prog: await txt("#qzProg"), want: `Câu ${okCell + 1}/25`, fb: await has("#qzFb .fb"), marked: await p.evaluate(() => !!document.querySelector(".opt.right, .opt.wrong, .mt-li.right, .mt-li.wrong, .ord-s.right, .ord-s.wrong, #qzFill[readonly], #qzNum[readonly]")),
      skip: await has("#qzSkip"), go: await txt("#qzGo"), report: await has(".rp-link") };
    await check("câu đã Kiểm tra mở lại"); await p.click("#qzGo"); r.reopen.back = await has("#qzRecap");
    // làm tiếp: chỉ các câu còn trống, theo số câu
    await p.click("#qzMore"); await p.waitForSelector("#qzGo");
    r.round = { tag: await txt(".qz-left"), prog: await txt("#qzProg"), skip: await has("#qzSkip") };
    await check("vòng làm tiếp"); await snap("lam-tiep");
    await guess(); await p.click("#qzGo"); if (await p.$("#qzFb .fb.ok")) ok++; r.round.go = await txt("#qzGo"); await p.click("#qzGo");
    r.round.tag2 = await txt(".qz-left"); r.round.prog2 = await txt("#qzProg"); await p.click("#qzSkip");
    r.recap2 = { p: await txt("#qzRecap p"), more: await txt("#qzMore") };
    await p.click("#qzEnd"); r.ask = await txt("#qzFb .confirm"); await check("hỏi lại khi xem kết quả"); await p.click("#qzNo"); r.askClosed = (await txt("#qzFb")) === "" && (await has("#qzRecap"));
    await p.click("#qzEnd"); await p.click("#qzYes"); await p.waitForSelector(".score");
    r.result = { line: await scoreLine(), want: `${ok}/${25 - nEssay} câu đúng`, review: await has("#qzReview") };
    // "← Thoát" giữa chừng (như trước): câu bỏ qua tính sai, câu chưa tới không tính
    await p.click("#qzAgain"); await p.waitForSelector("#qzGo");
    const q1 = await currentOn(p, TVQ); await guess(); await p.click("#qzGo"); const ok2 = (await p.$("#qzFb .fb.ok")) ? 1 : 0; await p.click("#qzGo"); await p.click("#qzSkip");
    await p.click("#qzExit"); r.exitAsk = await txt("#qzFb .confirm"); await p.click("#qzYes"); await p.waitForSelector(".score");
    r.exitResult = { line: await scoreLine(), want: `${ok2}/${q1 && q1.type === "essay" ? 1 : 2} câu đúng` };
    // ---- làm như thi: Na, đề thử nghiệm đủ dạng câu
    await p.goto(BASE + "/#/account"); await p.click("#switchWho, #logout"); await p.waitForTimeout(200);
    await login("Na", "4444");
    const EX = "thunghiem6-dang-cau-moi";
    await p.goto(BASE + "/#/quiz/" + EX); await p.waitForSelector("#qExam");
    const Q = await p.evaluate((id) => Store.bank(id).questions, EX), nAuto = Q.filter((q) => q.type !== "essay").length;
    await p.click("#qExam"); await p.waitForSelector("#qzGo");
    // chọn rồi chạm ô khác (X23): câu thành "Đã trả lời"; chạm ô đang làm thì chỉ đóng bảng
    const q0 = await currentOn(p, Q);
    if (!q0) l38.problems.push(`L38 · ${scheme}: không nhận ra câu đầu của đề thử nghiệm`);
    else {
      await answerOn(p, q0, true, false);
      await p.click("#qzProg"); await p.click('.qz-cells .qz-cell[data-i="1"]'); await p.waitForSelector("#qzGo");
      await p.click("#qzProg"); r.exJump = await board();
      await p.click('.qz-cells .qz-cell[data-i="1"]'); r.exSame = { open: (await board()).open, prog: await txt("#qzProg") };
      // trả lời hết theo dữ liệu, câu trắc nghiệm đầu tiên cố ý sai
      let wrongQ = null;
      for (let i = 0; i < 20 && !(await p.$("#qzRecap, .score")); i++) {
        const q = await currentOn(p, Q); if (!q) { l38.problems.push(`L38 · ${scheme}: không nhận ra câu ` + (await txt(".qcard .qtext"))); break; }
        const bad = !wrongQ && q.type === "mc"; if (bad) wrongQ = q;
        if (!(await answerOn(p, q, !bad))) { l38.problems.push(`L38 · ${scheme}: không trả lời được câu ${q.q.slice(0, 40)}`); break; }
      }
      r.exRecap = { p: await txt("#qzRecap p"), end: await p.$eval("#qzEnd", (b) => b.textContent + "|" + b.className).catch(() => null), more: await has("#qzMore"), timer: await txt("#qzTimer"), board: await board(), gone: await p.evaluate(() => ["#qzExit", "#qzProg", "#qzSubmit", ".bar", "#qzReview"].filter((s) => document.querySelector(s))) };
      await check("Xem lại bài làm, đã làm hết"); await snap("xem-lai-da-lam-het");
      // đồng hồ vẫn chạy: chờ chữ của chip đổi, tối đa 5 giây. Đồng hồ giả lập của Playwright có lúc gọi lượt đếm giờ 500 ms của trang trễ
      // gần 2 giây (giờ trong trang vẫn đúng), nên chờ cố định 1,2 giây có lúc chưa thấy đổi, cả trên main (Phiên N9-ck1-khtn)
      r.exRecap.ticks = await p.waitForFunction((t) => { const e = document.querySelector("#qzTimer"); return !!e && e.textContent.replace(/\s+/g, " ").trim() !== t; }, r.exRecap.timer, { timeout: 5000 }).then(() => true, () => false);
      // mở lại từng câu: đúng câu trả lời cũ; "Trả lời" về lại màn này; sửa câu sai thành đúng
      r.exReopen = []; let shotSua = false;
      for (let i = 0; i < Q.length; i++) {
        await p.click(`.qz-cells .qz-cell[data-i="${i}"]`); await p.waitForSelector("#qzGo");
        const q = await currentOn(p, Q); if (!q) { l38.problems.push(`L38 · ${scheme}: không nhận ra câu ${i + 1} mở lại`); break; }
        const right = q !== wrongQ;
        const got = await p.evaluate(([q, right]) => {
          const T = (s) => s.replace(/\s+/g, " ").trim(), sel = document.querySelector(".opts .opt.sel");
          switch (q.type) {
            case "mc": return !!sel && T(sel.lastElementChild.textContent) === T(right ? q.o[0] : q.o[1]);
            case "tf": return !!sel && T(sel.lastElementChild.textContent) === (q.a === right ? "Đúng" : "Sai");
            case "fill": return document.querySelector("#qzFill").value === q.ans[0];
            case "num": return document.querySelector("#qzNum").value === String(q.ans);
            case "tf4": return q.a.every((a, k) => { const b = document.querySelector(`.tf4 .opt[data-i="${k}"].sel`); return !!b && b.dataset.v === (a === right ? "1" : "0") && b.getAttribute("aria-pressed") === "true"; });
            case "match": return document.querySelectorAll(".mt-ri.sel").length === q.l.length && q.l.every((_, k) => T(document.querySelector(`.mt-li[data-i="${k}"] .mt-to`).textContent).endsWith(T(q.r[right ? k : (k + 1) % q.l.length])));
            case "order": return [...document.querySelectorAll(".ord-s")].map((b) => +b.dataset.k).join() === q.o.map((_, k) => (right ? k : q.o.length - 1 - k)).join();
            case "essay": return document.querySelector("#qzEssay").value === "Bài làm thử." && !document.querySelector("#qzEssay").readOnly;
          }
          return false;
        }, [q, right]);
        r.exReopen.push({ type: q.type, ok: got, note: await txt("#qzEditNote"), skip: await has("#qzSkip"), go: await txt("#qzGo") });
        if (i === 10) r.viTop = Object.assign(await topRow(), { prog: await txt("#qzProg") });
        if (!right) { if (!shotSua) { await check("câu đã trả lời mở lại"); await snap("sua-cau"); shotSua = true; } await answerOn(p, q, true); }
        else await p.click("#qzGo");
        if (!(await has("#qzRecap"))) { l38.problems.push(`L38 · ${scheme}: xong câu ${i + 1} mở lại không về màn Xem lại bài làm`); break; }
      }
      await p.click("#qzEnd"); await p.waitForSelector(".score");
      r.exResult = { line: await scoreLine(), want: `${nAuto}/${nAuto} câu đúng`, review: await has("#qzReview") };
      // chọn rồi để hết giờ: câu đó được chấm (X23)
      await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); await p.goto(BASE + "/#/quiz/" + EX); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzGo");
      const qt = await currentOn(p, Q);
      if (qt) { await answerOn(p, qt, true, false); await p.clock.setSystemTime((await nowIn(p)) + 31 * 60 * 1000); await p.waitForSelector(".score", { timeout: 5000 }).catch(() => {}); }
      r.timeout = { score: await has(".score"), line: await scoreLine(), want: qt ? `${qt.type === "essay" ? 0 : 1}/${nAuto} câu đúng` : null };
    }
    // ---- đề Tiếng Anh, làm như thi (Bin): hàng trên cùng một hàng ở câu 11/25; bảng và màn "Xem lại bài làm" bằng tiếng Anh
    await p.goto(BASE + "/#/account"); await p.click("#switchWho, #logout"); await p.waitForTimeout(200);
    await login("Bin", PINS.Bin);
    await p.goto(BASE + "/#/quiz/ta4-ck1-de1"); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzGo");
    for (let k = 0; k < 10; k++) await p.click("#qzSkip");
    r.en = { prog: await txt("#qzProg"), top: await topRow() };
    await check("đề Tiếng Anh, câu 11"); await p.click("#qzProg"); r.en.board = await board(); r.en.viGrid = CHU_VIET38.test(await txt("#qzGrid")); await check("đề Tiếng Anh, bảng số câu");
    await p.click("#qzProg");
    for (let k = 0; k < 20 && !(await p.$("#qzRecap")); k++) await p.click("#qzSkip");
    r.en.recap = { p: await txt("#qzRecap p"), end: await txt("#qzEnd"), more: await txt("#qzMore"), key: await txt(".qz-key"), vi: CHU_VIET38.test(await txt("#view")) };
    await check("đề Tiếng Anh, Xem lại bài làm");
    await p.click("#qzEnd"); r.en.ask = await txt("#qzFb .confirm"); await p.click("#qzYes"); await p.waitForTimeout(300); r.en.home = await p.evaluate(() => location.hash);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/l38-l39/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(l38.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTL38}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTL38}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("L38:", JSON.stringify(l38.runs), "problems:", l38.problems);
  const l38OK = !l38.problems.length && l38.runs.length === 2 && l38.runs.every((r) => { const g1 = r.grid1, rb = r.recap1.board, eb = r.exRecap && r.exRecap.board;
    return r.prog.tag === "BUTTON" && r.prog.text === "Câu 1/25" && r.prog.exp === "false" && r.prog.ctl === "qzGrid" && r.prog.h >= 44 && r.prog.svg && !r.grid0.open
      && g1.open && g1.exp === "true" && g1.n === 25 && g1.h >= 44 && g1.perRow === 5 && g1.cur === 0 && g1.aria[0] === "Câu 1, chưa làm, đang làm" && g1.aria[1] === "Câu 2, chưa làm" && g1.key === "Chưa làm (25)Đang làm" && g1.st.every((s) => s.startsWith("st-blank"))
      && !r.grid2.open && r.grid2.exp === "false" && r.goMid === "Câu tiếp" && r.goLast === "Xem lại bài làm"
      && r.recap1.has && r.recap1.h2 === "Xem lại bài làm" && r.recap1.p === "Bạn còn 2 câu chưa làm." && r.recap1.end === "Xem kết quả" && r.recap1.more === "Làm tiếp 2 câu" && !r.recap1.gone.length && r.recap1.quizzing
      && rb.n === 25 && rb.cur === -1 && rb.st.filter((s) => s === "st-skip:–").length === 2 && rb.st.filter((s) => s === "st-ok:✓" || s === "st-bad:✗" || s === "st-done:").length === 23 && /Bỏ qua \(2\)/.test(rb.key) && !/Đang làm/.test(rb.key) && rb.aria.filter((a) => / đã bỏ qua$/.test(a)).length === 2
      && !/Chưa làm/.test(rb.key) && ["skip", "ok", "bad"].every((st) => r.recap1.marks.some((k) => k.st === st)) && r.recap1.marks.every((k) => k.inner && k.style === "normal" && k.color === k.want && k.mark === k.wantMark) // X29, X28
      && /Dừng ôn và rời trang\?/.test(r.leave) && r.stay
      && r.reopen.prog === r.reopen.want && r.reopen.fb && r.reopen.marked && !r.reopen.skip && r.reopen.go === "Xem lại bài làm" && r.reopen.report && r.reopen.back
      && r.round.tag === "Câu còn trống 1/2" && r.round.prog === "Câu 2/25" && r.round.skip && r.round.go === "Câu tiếp" && r.round.tag2 === "Câu còn trống 2/2" && r.round.prog2 === "Câu 4/25"
      && r.recap2.p === "Bạn còn 1 câu chưa làm." && r.recap2.more === "Làm tiếp 1 câu" && r.ask === "Còn 1 câu chưa làm, sẽ tính là sai.Xem kết quảLàm tiếp" && r.askClosed
      && r.result.line === r.result.want && r.result.review && r.exitAsk === "Dừng ôn và xem kết quả? Bạn đã làm 1/25 câu.DừngLàm tiếpĐể sau, lần tới làm tiếp →" && r.exitResult.line === r.exitResult.want
      && r.exJump && r.exJump.st[0] === "st-ans:" && r.exJump.cur === 1 && /Đã trả lời \(1\)/.test(r.exJump.key) && !r.exSame.open && r.exSame.prog === "Câu 2/15"
      && r.exRecap.p === "Bạn đã làm hết 15 câu. Xem lại hoặc nộp bài." && r.exRecap.end === "Nộp bài|btn main" && !r.exRecap.more && /^Còn \d\d:\d\d$/.test(r.exRecap.timer) && r.exRecap.ticks && !r.exRecap.gone.length && eb.st.every((s) => s === "st-ans:") && eb.key === "Đã trả lời (15)"
      && r.exReopen.length === 15 && r.exReopen.every((x) => x.ok && x.note === "Bạn đã trả lời câu này. Muốn sửa thì chọn lại rồi bấm Trả lời." && !x.skip && x.go === "Trả lời") && ["mc", "fill", "tf4", "num", "match", "order", "essay"].every((t) => r.exReopen.some((x) => x.type === t))
      && r.viTop.oneRow && r.viTop.h <= 48 && r.viTop.prog === "Câu 11/15" && r.exResult.line === r.exResult.want && !r.exResult.review && r.timeout.score && r.timeout.line === r.timeout.want
      && r.en.prog === "11 of 25" && r.en.top.oneRow && r.en.top.h <= 48 && !r.en.viGrid && /^Not done \(15\)–Skipped \(10\)Current$/.test(r.en.board.key) && r.en.board.aria[0] === "Question 1, skipped" && r.en.board.aria[10] === "Question 11, not done, current"
      && r.en.recap.p === "You have 25 questions left." && r.en.recap.end === "Finish test" && r.en.recap.more === "Do the 25 left" && !r.en.recap.vi && r.en.recap.key === "–Skipped (25)" && r.en.ask === "Exit the test? You haven't answered any questions, so no score is saved.ExitKeep going" && r.en.home === "#/home"; })
    && ["bang-so-cau", "xem-lai-con-trong", "lam-tiep", "sua-cau", "xem-lai-da-lam-het"].every((n) => l38.shots.includes(n + "-light") && l38.shots.includes(n + "-dark"));

  step("lesson pages: skip and come back, question board, review screen (9o, L38, L39)");
  /* Phiên 9o (L38, L39): cùng flow với đề ngân hàng (Phiên 9n) trong 4 bài ôn dạng trang, chạy trong khung ở 360px sáng/tối. Chữ "9 / 20" rời
     thanh trên, thành nút #gridBtn "Câu 9/20" (IOE "9 of 30") cạnh thanh tiến độ, mở bảng #grid (ô .qz-cell như đề ngân hàng, ≥ 44px, 5 ô một
     hàng; chú thích không ghi mục 0 câu, mẫu ô có dấu đứng cùng màu với dấu trong ô, X28, X29). Mỗi bài: một lượt luyện tập (Bin: l4, IOE 4;
     Na: l6, IOE 6): bỏ qua câu 2 và 3, câu 4 sai, còn lại đúng → sau câu cuối (nút ghi "Xem lại bài làm") tới màn #recap "Bạn còn 2 câu chưa làm."
     (không có #gridBtn, #skipBtn, .bar; #endBtn là nút "Xem kết quả" nên app vẫn hỏi khi rời bài, kể cả khi bảng số câu đang mở); mở lại câu đã
     Kiểm tra chỉ xem lại rồi về màn đó; "Làm tiếp 2 câu" (nhãn "Câu còn trống 1/2", "Câu tiếp", "Câu còn trống 2/2"), bỏ qua lần nữa → còn 1
     câu; "Xem kết quả" hỏi lại trong #endArea (#yesEnd, #noEnd), câu trống tính sai: n−2 câu đúng, ontapReport gọi một lần, "Ôn câu sai" =
     câu sai + câu bỏ qua (câu bỏ qua rồi làm đúng ở vòng làm tiếp đã ra khỏi danh sách). Một lượt đề thi thử: câu 1 chọn rồi bấm "Nộp bài sớm"
     thì lời hỏi lại tính câu đó là đã trả lời (X23), "Làm tiếp" về câu; câu 2 cố ý sai, còn lại đúng → màn "Bạn đã làm hết N câu…" chỉ có
     "Nộp bài" (nút chính), đồng hồ ở thanh trên cùng hàng với tên bài (X26); mở lại câu 2 thấy câu trả lời cũ, dòng #editNote, không "Bỏ qua",
     sửa rồi "Trả lời" về lại màn đó; câu 3 chọn sai rồi chạm ô khác trên bảng là đã trả lời (X23), sửa lại; nộp: đúng hết, ontapReport một lần,
     các câu của đề ra khỏi "Ôn câu sai". IOE: mọi màn không có chữ cái tiếng Việt; X27: giả lập máy phát được tiếng (speak giả), đề thi thử có
     câu nghe: Play một lần còn "2 of 3 plays left", rời câu bằng bảng rồi quay lại vẫn 2; tiếng lỗi thì mọi câu nghe còn trống, kể cả câu đã bỏ
     qua trước đó, thành câu đọc, không bỏ câu khỏi S.qs. Phiên 9ob: màn "Xem lại bài làm" còn câu trống có #endBtn, #moreBtn một hàng, trong
     hàng, cao ≥ 44px, chữ một dòng; nút padding ngang 12px, cách nhau 8px (màn câu hỏi giữ 18px, 10px); đổi chữ thành "Làm tiếp 120 câu" ("Do
     the 120 left") vẫn một hàng (X30). Luyện theo bài, theo unit: mọi câu (cả câu mở lại, vòng làm tiếp) chỉ có một nhãn trên câu, là tên lượt;
     "Ôn câu sai" ("Mistake Review", dừng ngay, không làm câu nào) và đề thi thử có hai nhãn, nhãn phải là bài, unit của câu (X31). Ảnh ở
     tests/screenshots/9o/ (bản ghép <tên>.jpg, chép sang docs/hinh-9o/). */
  const OUT9O = OUT + "9o/"; fs.mkdirSync(OUT9O, { recursive: true });
  const mo = { problems: [], shots: [], runs: [] };
  // mẫu ô ở chú thích (X28): có đủ các trạng thái sts, dấu trong thẻ <i>, chữ đứng, cùng màu và cùng dấu với ô thật
  const marksOK = (ms, sts) => sts.every((st) => ms.some((k) => k.st === st)) && ms.every((k) => k.inner && k.style === "normal" && k.color === k.want && k.mark === k.wantMark);
  // chữ của hai loại bài (IOE tiếng Anh)
  const T = (m) => (m.startsWith("ioe") ? { prog: (i, n) => `${i} of ${n}`, go: "Next question", recap: "Back to review", res: "See results", head: "Review your answers", left: (n) => `You have ${n} question${n === 1 ? "" : "s"} left.`, all: (n) => `You have answered all ${n} questions. Review or finish the test.`, more: (n) => `Do the ${n} left`, submit: "Finish test", tag: (i, n) => `Left to do: ${i} of ${n}`, warn: (n) => (n === 1 ? "1 question is not done and will count as wrong." : `${n} questions are not done and will count as wrong.`), keep: "Keep going", answer: "Submit answer", note: "You have answered this question. To change it, choose again and tap Submit answer.", keyBlank: (n) => `Not done (${n})Current`, keySkip: "Skipped (2)", keyAns: (n) => `Answered (${n})`, notDone: /Not done/, endEarly: (n) => `Finish the test now? ${n} questions are not done and will count as wrong.`, line: (r, t) => `${Math.round(r / t * 100)}% correct`, score: (r, t) => `${r}/${t}` }
      : { prog: (i, n) => `Câu ${i}/${n}`, go: "Câu tiếp", recap: "Xem lại bài làm", res: "Xem kết quả", head: "Xem lại bài làm", left: (n) => `Bạn còn ${n} câu chưa làm.`, all: (n) => `Bạn đã làm hết ${n} câu. Xem lại hoặc nộp bài.`, more: (n) => `Làm tiếp ${n} câu`, submit: "Nộp bài", tag: (i, n) => `Câu còn trống ${i}/${n}`, warn: (n) => `Còn ${n} câu chưa làm, sẽ tính là sai.`, keep: "Làm tiếp", answer: "Trả lời", note: "Bạn đã trả lời câu này. Muốn sửa thì chọn lại rồi bấm Trả lời.", keyBlank: (n) => `Chưa làm (${n})Đang làm`, keySkip: "Bỏ qua (2)", keyAns: (n) => `Đã trả lời (${n})`, notDone: /Chưa làm/, endEarly: (n) => `Nộp bài ngay? Còn ${n} câu chưa làm, sẽ tính là sai.`, line: (r, t) => `${r}/${t} câu đúng`, score: null });
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror 9o: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console 9o: " + m.text()); });
    const signIn = async (who, pin) => { await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); } await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForTimeout(400); };
    let fr = null;
    const openMod = async (m) => {
      await p.goto(BASE + "/#/home"); await p.waitForTimeout(150); await p.goto(BASE + "/#/play/" + m);
      for (let i = 0; i < 60 && !(fr = p.frames().find((f) => f.url().includes(`/modules/${m}/`))); i++) await p.waitForTimeout(100);
      await fr.waitForSelector(".stab, .unit"); await p.waitForTimeout(150);
    };
    const wrongKeyOf = (m, who, sid) => `u_${ids[who]}__${L27_KEY[m]}_wrong${sid ? "_" + sid : ""}`;
    const getWrong = (k) => p.evaluate((k) => JSON.parse(localStorage.getItem(k) || "[]"), k);
    const setWrong = (k, v) => p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [k, v]);
    const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
    const ftxt = (sel) => fr.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : null; }, sel);
    const fhas = (sel) => fr.evaluate((s) => !!document.querySelector(s), sel);
    const check = async (label) => { (await fr.evaluate(audit)).forEach((x) => mo.problems.push(`9o · ${scheme} · ${label}: ${x}`)); (await p.evaluate(audit)).forEach((x) => mo.problems.push(`9o · ${scheme} · ${label} (trang app): ${x}`)); };
    const snap = async (n) => {
      const h = await fr.evaluate(() => document.documentElement.scrollHeight), top = await p.$eval(".player iframe", (e) => Math.round(e.getBoundingClientRect().top));
      await p.setViewportSize({ width: 360, height: Math.min(1600, Math.max(740, top + h + 12)) }); await p.waitForTimeout(150);
      await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await p.screenshot({ path: `${OUT9O}${n}-${scheme}.png` });
      await p.setViewportSize({ width: 360, height: 740 }); await p.waitForTimeout(100);
      mo.shots.push(`${n}-${scheme}`);
    };
    // bảng số câu đang hiện trong khung (#grid hay #recap): số ô, cỡ ô, số ô ở hàng đầu, lớp và dấu từng ô, aria-label, ô đang làm, chú thích, bảng mở
    const board = () => fr.evaluate(() => { const cells = [...document.querySelectorAll(".qz-cells .qz-cell[data-i]")], b0 = cells[0] && cells[0].getBoundingClientRect();
      return { n: cells.length, h: b0 ? Math.round(b0.height) : 0, perRow: b0 ? cells.filter((e) => Math.abs(e.getBoundingClientRect().top - b0.top) < 1).length : 0,
        st: cells.map((e) => e.className.replace("qz-cell ", "") + ":" + e.querySelector("i").textContent), aria: cells.map((e) => e.getAttribute("aria-label")), cur: cells.findIndex((e) => e.getAttribute("aria-current") === "step"),
        key: (document.querySelector(".qz-key") || {}).textContent || "", open: !(document.querySelector("#grid") || { hidden: true }).hidden, exp: document.querySelector("#gridBtn") ? document.querySelector("#gridBtn").getAttribute("aria-expanded") : null }; });
    // mẫu ô có dấu ở chú thích (X28): dấu trong thẻ <i> như ô thật, chữ đứng, cùng màu với dấu trong một ô thật cùng trạng thái
    const keyMarks = () => fr.evaluate(() => [...document.querySelectorAll(".qz-key .qz-cell")].filter((e) => e.textContent).map((e) => {
      const st = (e.className.match(/\bst-(\w+)/) || [])[1], m = e.querySelector("i"), real = document.querySelector(`.qz-cells .qz-cell.st-${st} i`);
      return { st, mark: e.textContent, inner: !!m && m.textContent === e.textContent, style: m && getComputedStyle(m).fontStyle, color: m && getComputedStyle(m).color, want: real && getComputedStyle(real).color, wantMark: real && real.textContent };
    }));
    // thanh trên của trang một hàng ở 360px (X26): tên bài và đồng hồ (đề thi thử) cùng mép; hàng đầu màn làm bài: thanh tiến độ và nút mở bảng cùng hàng, nút ≥ 44px, không tràn
    const topRow = () => fr.evaluate(() => { const mid = (e) => { const b = e.getBoundingClientRect(); return (b.top + b.bottom) / 2; }; const brand = document.querySelector(".brand"), chip = document.querySelector("#timer"), top = document.querySelector(".top").getBoundingClientRect(), bar = document.querySelector(".qtop .bar"), gb = document.querySelector("#gridBtn");
      return { chip: !!chip, oneRow: !chip || Math.abs(mid(brand) - mid(chip)) < 2, topH: Math.round(top.height), qtop: !!bar && !!gb && Math.abs(mid(bar) - mid(gb)) < 2 && gb.getBoundingClientRect().height >= 44 && gb.getBoundingClientRect().right <= innerWidth && bar.getBoundingClientRect().width > 100 }; });
    // nhãn trên câu đang hiện (X31): chữ của từng nhãn trong .qhead, nối bằng "|"
    const heads = () => fr.evaluate(() => [...document.querySelectorAll(".qcard .qhead .label")].map((e) => e.textContent.replace(/\s+/g, " ").trim()).join("|"));
    // hàng nút dưới màn "Xem lại bài làm" (X30): #endBtn, #moreBtn cùng hàng, trong hàng, hàng trong khung, nút cao ≥ 44px mà chữ một dòng (< 60px);
    // đo lại với chữ more (số câu có ba chữ số) rồi trả chữ cũ; padding ngang của hai nút và khoảng cách
    const recapRow = (more) => fr.evaluate((more) => {
      const a = document.querySelector("#endBtn"), b = document.querySelector("#moreBtn"), row = b.parentElement, ok = (r) => r.height >= 44 && r.height < 60;
      const m = () => { const x = a.getBoundingClientRect(), y = b.getBoundingClientRect(), w = row.getBoundingClientRect();
        return { same: Math.abs(x.top - y.top) < 1, fit: x.left >= w.left - 0.5 && y.right <= w.right + 0.5 && w.right <= innerWidth && ok(x) && ok(y), need: Math.round((x.width + y.width) * 10) / 10, rowW: Math.round(w.width) }; };
      const now = m(), old = b.textContent; b.textContent = more; const long = m(); b.textContent = old;
      const pa = getComputedStyle(a), pb = getComputedStyle(b);
      return { now, long, pad: [pa.paddingLeft, pa.paddingRight, pb.paddingLeft, pb.paddingRight].join(" "), gap: getComputedStyle(row).columnGap };
    }, more);
    // app vẫn hỏi khi rời bài (có #endBtn hoặc #yesEnd trong khung): bấm nút quay lại của app rồi "Ở lại"
    const leaveAsks = async () => { await p.click(".player [data-go]"); const box = await p.waitForSelector("#leaveBox", { timeout: 2000 }).catch(() => null); if (box) { await p.click("#leaveNo"); await p.waitForTimeout(100); } return !!box; };
    const countRep = () => fr.evaluate(() => { window.__rep = 0; if (!window.__repWrapped) { window.__repWrapped = true; const o = window.ontapReport; window.ontapReport = (x) => { window.__rep++; return o(x); }; } });
    const reps = () => fr.evaluate(() => window.__rep);
    // ---- bài ôn l4, l6: câu đang hiện so chữ câu hỏi với items của môn (S của trang nằm trong IIFE); đề thi thử đọc buildTest (cố định theo số đề)
    const curQ = (sid) => fr.evaluate((sid) => {
      const flat = (s) => String(s).replace(/<[^>]+>/g, "").replace(/___/g, "").replace(/\s+/g, ""), t = flat(document.querySelector(".qtext").textContent);
      for (const it of SUBJ[sid].items) { const list = it.rd ? it.qs : [it]; for (let k = 0; k < list.length; k++) { const x = list[k]; if (flat(x.q) !== t) continue;
        const key = it.id + (it.rd ? "#" + k : "");
        if (x.o) return { kind: "mc", a: x.a || 0, key }; if (x.tf !== undefined) return { kind: "mc", a: x.tf ? 0 : 1, key }; return { kind: "fill", ans: [String(x.ans).split("|")[0]], key }; } }
      return null;
    }, sid);
    const answerL = async (q, right) => { if (q.kind === "mc") await fr.click(right ? `.opt[data-o="${q.a}"]` : `.opt:not([data-o="${q.a}"]) >> nth=0`); else await fr.fill("#fillIn", right ? q.ans[0] : "zzz"); };
    const givenL = (q, right) => fr.evaluate(([q, right]) => { if (q.kind === "fill") return document.querySelector("#fillIn").value === (right ? q.ans[0] : "zzz"); const s = document.querySelector(".opt.sel"); return !!s && (right ? +s.dataset.o === q.a : +s.dataset.o !== q.a); }, [q, right]);
    // ---- IOE: S là biến toàn cục của trang; trả lời câu đang hiện theo dữ liệu (mọi dạng câu), đúng hoặc sai
    const ioeQ = () => fr.evaluate(() => { const q = S.qs[S.i]; return { id: q.id, o: !!q.o, a: q.a, t: q.t, ans: q.ans, w: q.w, miss: q.miss, tiles: q.tiles, say: !!q.say, n: S.qs.length, i: S.i }; });
    const answerI = async (q, right) => {
      if (q.o || q.t === "e") await fr.click(right ? `.opt[data-o="${q.a}"]` : `.opt:not([data-o="${q.a}"]) >> nth=0`);
      else if (q.ans) await fr.fill("#fillIn", right ? q.ans[0] : "zzz");
      else if (q.t === "l") await fillLetters(fr, q.miss.map((x) => (right ? q.w[x] : "z")), mo.problems, `9o · ${scheme}`); // L46: đọc lại, gõ lại một lần
      else { // xếp từ, xếp chữ: câu mở lại đã có ô trong khung trả lời thì bỏ hết ra trước (chạm ô trong khung), rồi chạm theo thứ tự gốc (sai: ngược lại)
        for (let k = 0; k < 30; k++) { const t = fr.locator("#slot .tile").first(); if (!(await t.count())) break; await t.click(); }
        const ord = q.tiles.map((t, k) => [t.i, k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); if (!right) ord.reverse(); for (const k of ord) await fr.click(`#pool .tile[data-k="${k}"]`); }
    };
    const givenI = (q, right) => fr.evaluate(([q, right]) => {
      if (q.o || q.t === "e") { const s = document.querySelector(".opt.sel"); return !!s && (right ? +s.dataset.o === q.a : +s.dataset.o !== q.a); }
      if (q.ans) return document.querySelector("#fillIn").value === (right ? q.ans[0] : "zzz");
      if (q.t === "l") return [...document.querySelectorAll("input.letter")].every((inp, j) => inp.value === (right ? q.w[q.miss[j]] : "z"));
      const got = [...document.querySelectorAll("#slot .tile")].map((t) => t.textContent), ord = q.tiles.map((t) => t).sort((a, b) => a.i - b.i).map((t) => t.c); if (!right) ord.reverse(); return got.join("|") === ord.join("|");
    }, [q, right]);
    const vi = async (label) => { if (CHU_VIET38.test(await ftxt("#view"))) mo.problems.push(`9o · ${scheme} · ${label}: có chữ cái tiếng Việt`); };
    for (const [m, who, pin] of [["l4-giua-ki-1", "Bin", PINS.Bin], ["ioe-4", "Bin", PINS.Bin], ["l6-giua-ki-1", "Na", "4444"], ["ioe-6", "Na", "4444"]]) {
      const ioe = m.startsWith("ioe"), t = T(m), r = { m, scheme }, pre = ioe ? "ioe-" : "bai-on-", shotIt = (ioe ? m === "ioe-4" : m === "l4-giua-ki-1");
      mo.runs.push(r);
      await signIn(who, pin); await openMod(m);
      // chọn môn, bài (l4, l6: bài ≥ 4 câu, không có câu sinh ngẫu nhiên, để nhận ra câu theo chữ; IOE: unit ít câu nhất, ≥ 4 câu)
      // own: nhãn trên câu mong đợi (X31): left tên lượt luyện theo bài, theo unit; side bài, unit của các câu đó; wrong tên lượt "Ôn câu sai"
      let sid = null, key, own;
      if (!ioe) {
        const pick = await fr.evaluate(() => { for (const s of APP.subjects) { const l = s.lessons.find((l) => l.count >= 4 && !l.hasGen); if (l) return { sid: s.id, lid: l.id }; } return null; });
        sid = pick.sid; key = wrongKeyOf(m, who, sid); await setWrong(key, []);
        own = await fr.evaluate(([sid, lid]) => { const s = SUBJ[sid]; return { left: s.name + " · " + s.L[lid].short, side: s.L[lid].short, wrong: s.name + " · Ôn câu sai" }; }, [sid, pick.lid]);
        await fr.click(`.stab[data-sid="${sid}"]`); await fr.waitForSelector(`.stab[data-sid="${sid}"][aria-pressed="true"]`);
        await fr.click(`.lrow[data-l="${pick.lid}"]`); await fr.click("#goBtn"); await fr.waitForSelector("#skipBtn");
      } else {
        key = wrongKeyOf(m, who); await setWrong(key, []);
        const u = await fr.evaluate(() => Object.keys(UNITS).map((u) => [u, allQ().filter((q) => q.u == u && !q.say).length]).filter((x) => x[1] >= 4).sort((a, b) => a[1] - b[1])[0][0]);
        own = { left: `Unit ${u} Practice`, side: `Unit ${u}`, wrong: "Mistake Review" };
        await fr.click(`.unit[data-u="${u}"]`); await fr.waitForSelector("#skipBtn", { timeout: 15000 });
      }
      await countRep();
      const cur = () => (ioe ? ioeQ() : curQ(sid)), answer = (q, right) => (ioe ? answerI(q, right) : answerL(q, right)), given = (q, right) => (ioe ? givenI(q, right) : givenL(q, right)), keyOf = (q) => (ioe ? q.id : q.key);
      const n = +(await ftxt("#gridBtn")).replace(/\D+/g, " ").trim().split(" ")[1];
      r.prog = await fr.$eval("#gridBtn", (b) => ({ tag: b.tagName, exp: b.getAttribute("aria-expanded"), ctl: b.getAttribute("aria-controls"), h: Math.round(b.getBoundingClientRect().height), svg: !!b.querySelector("svg") }));
      r.prog.text = (await ftxt("#gridBtn")) === t.prog(1, n) && n >= 4;
      r.grid0 = await board(); r.top0 = await topRow();
      r.qPad = await fr.evaluate(() => { const g = document.querySelector("#goBtn"); return getComputedStyle(g).paddingLeft + " " + getComputedStyle(g.parentElement).columnGap; }); // màn câu hỏi giữ 18px, 10px (X30)
      await fr.click("#gridBtn"); r.grid1 = await board(); r.grid1.endBtn = await fhas("#endBtn"); r.grid1.leave = await leaveAsks(); r.grid1.stillOpen = (await board()).open;
      await check("bảng số câu mở"); if (ioe) await vi("bảng số câu"); if (shotIt) await snap(pre + "bang-so-cau");
      await fr.click("#gridBtn"); r.grid2 = await board();
      // luyện tập: câu 2, 3 bỏ qua, câu 4 sai, còn lại đúng (bài ≥ 4 câu: câu cuối luôn được trả lời, để đọc nhãn nút đi tiếp)
      const qs = []; r.headP = []; // mỗi câu một nhãn trên câu, là tên lượt (X31)
      for (let i = 0; i < n; i++) {
        const q = await cur(); qs.push(q);
        if (!q) { mo.problems.push(`9o · ${scheme} · ${m}: không nhận ra câu ${i + 1}: ` + (await ftxt(".qtext"))); break; }
        r.headP.push((await heads()) === own.left);
        if (i === 1 || i === 2) { await fr.click("#skipBtn"); continue; }
        await answer(q, i !== 3); await fr.click("#goBtn");
        if (i === n - 1) r.lastGo = await ftxt("#goBtn");
        await fr.click("#goBtn");
      }
      r.recap1 = { has: await fhas("#recap"), h2: await ftxt("#recap h2"), p: await ftxt("#recap p"), end: await ftxt("#endBtn"), more: await ftxt("#moreBtn"), gone: await fr.evaluate(() => ["#gridBtn", "#skipBtn", ".bar", "#goBtn", "#timer"].filter((s) => document.querySelector(s))),
        board: await board(), marks: await keyMarks(), leave: await leaveAsks() };
      r.recapRow = await recapRow(t.more(120)); // X30: hai nút một hàng, cả khi số câu có ba chữ số
      await check("Xem lại bài làm, còn câu trống"); if (ioe) await vi("Xem lại bài làm"); if (shotIt) await snap(pre + "xem-lai");
      // mở lại câu đã Kiểm tra (câu 1, đúng) từ bảng: chỉ xem lại, không "Bỏ qua"; xong thì về lại màn đó (X22)
      await fr.click('.qz-cells .qz-cell[data-i="0"]'); await fr.waitForSelector("#goBtn");
      r.reopen = { prog: (await ftxt("#gridBtn")) === t.prog(1, n), fb: /^(Chính xác!|Correct!)/.test(await ftxt("#fb")), marked: await fr.evaluate(() => !!document.querySelector(".opt.right, #fillIn[readonly], input.letter[readonly]") || !!document.querySelector("#slot .tile")), skip: await fhas("#skipBtn"), go: (await ftxt("#goBtn")) === t.recap, endBtn: await fhas("#endBtn"), head: (await heads()) === own.left };
      await check("câu đã Kiểm tra mở lại"); await fr.click("#goBtn"); r.reopen.back = await fhas("#recap");
      // làm tiếp: chỉ các câu còn trống (câu 2, 3), theo số câu; câu 2 làm đúng, câu 3 bỏ qua lần nữa
      await fr.click("#moreBtn"); await fr.waitForSelector("#goBtn");
      r.round = { tag: (await ftxt(".qleft")) === t.tag(1, 2), prog: (await ftxt("#gridBtn")) === t.prog(2, n), skip: await fhas("#skipBtn"), head: (await heads()) === own.left };
      await check("vòng làm tiếp"); if (ioe) await vi("vòng làm tiếp"); if (shotIt) await snap(pre + "lam-tiep");
      await answer(qs[1], true); await fr.click("#goBtn"); r.round.go = (await ftxt("#goBtn")) === t.go; await fr.click("#goBtn");
      r.round.tag2 = (await ftxt(".qleft")) === t.tag(2, 2); r.round.prog2 = (await ftxt("#gridBtn")) === t.prog(3, n); await fr.click("#skipBtn");
      r.recap2 = { p: (await ftxt("#recap p")) === t.left(1), more: (await ftxt("#moreBtn")) === t.more(1) };
      await fr.click("#endBtn"); r.ask = (await ftxt("#endArea")) === t.warn(1) + t.res + t.keep; r.askYes = await fhas("#yesEnd"); await check("hỏi lại khi xem kết quả");
      await fr.click("#noEnd"); r.askClosed = (await ftxt("#endArea")) === "" && (await fhas("#recap"));
      await fr.click("#endBtn"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns");
      r.result = { line: ioe ? (await ftxt(".score")) === t.score(n - 2, n) : (await ftxt(".panel .stack b")) === t.line(n - 2, n), rep: await reps(), wrong: same(await getWrong(key), [keyOf(qs[3]), keyOf(qs[2])]) };
      await check("kết quả luyện tập");
      // "Ôn câu sai" ("Mistake Review"): câu của nhiều bài nên giữ nhãn bài, unit của câu bên phải (X31); dừng ngay, không làm câu nào
      // (danh sách câu sai không đổi, app không lưu lượt 0 câu)
      await fr.evaluate((w) => [...document.querySelectorAll("#resBtns button")].find((b) => b.textContent.startsWith(w)).click(), ioe ? "Review mistakes" : "Ôn câu sai");
      await fr.waitForSelector("#skipBtn", { timeout: 15000 });
      r.wrongHead = (await heads()) === own.wrong + "|" + own.side; await check("ôn câu sai");
      await fr.click("#endBtn"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns");
      // ---- đề thi thử: mọi câu có hai nhãn, nhãn phải là bài, unit của câu (X31)
      await fr.click("#resBtns .ghost"); await fr.waitForSelector(ioe ? "#heroBtn" : ".tb");
      let eq;
      if (!ioe) { eq = await fr.evaluate((sid) => buildTest(sid, "all", 0).map((q) => ({ kind: q.kind, a: q.a, ans: q.ans, key: wkey(q), side: (SUBJ[sid].L[q.l] || {}).short || "" })), sid); await fr.click('.tb[data-k="0"]'); }
      else { await fr.click("#heroBtn"); }
      await fr.waitForSelector("#skipBtn", { timeout: 15000 }); await countRep();
      if (ioe) eq = await fr.evaluate(() => S.qs.map((q) => ({ id: q.id, o: !!q.o, a: q.a, t: q.t, ans: q.ans, w: q.w, miss: q.miss, tiles: q.tiles, say: !!q.say, side: q.u ? "Unit " + q.u : "My Questions" })));
      const ne = eq.length;
      r.exTop = await topRow(); r.headE = [];
      for (let i = 0; i < ne; i++) {
        const h = (await heads()).split("|"); r.headE.push(h.length === 2 && h[1] === eq[i].side);
        await answer(eq[i], i !== 1);
        if (i === 0) { // chọn rồi bấm "Nộp bài sớm": lời hỏi lại tính câu này là đã trả lời (X23); "Làm tiếp" về câu
          await fr.click("#endBtn"); r.exEarly = (await ftxt("#endArea")).startsWith(t.endEarly(ne - 1)); await fr.click("#noEnd"); r.exEarlyBack = (await fhas("#endBtn")) && (await given(eq[0], true));
        }
        await fr.click("#goBtn");
      }
      r.exRecap = { p: (await ftxt("#recap p")) === t.all(ne), end: await fr.$eval("#endBtn", (b) => b.textContent + "|" + b.className), more: await fhas("#moreBtn"), timer: /^\d\d:\d\d$/.test((await ftxt("#timer")) || ""), top: await topRow(), board: await board(), leave: await leaveAsks(), gone: await fr.evaluate(() => ["#gridBtn", "#skipBtn", ".bar", "#goBtn", "#yesEnd"].filter((s) => document.querySelector(s))) };
      await check("Xem lại bài làm, đã làm hết"); if (ioe) await vi("Xem lại bài làm, đã làm hết"); if (shotIt) await snap(pre + "da-lam-het");
      // mở lại câu 2 (sai): thấy câu trả lời cũ, sửa rồi "Trả lời" về lại màn đó
      await fr.click('.qz-cells .qz-cell[data-i="1"]'); await fr.waitForSelector("#goBtn");
      r.exReopen = { prog: (await ftxt("#gridBtn")) === t.prog(2, ne), old: await given(eq[1], false), note: (await ftxt("#editNote")) === t.note, skip: await fhas("#skipBtn"), go: (await ftxt("#goBtn")) === t.answer, top: await topRow(), head: (await heads()).split("|")[1] === eq[1].side };
      await check("câu đã trả lời mở lại"); if (shotIt) await snap(pre + "sua-cau");
      await answer(eq[1], true); await fr.click("#goBtn"); r.exReopen.back = await fhas("#recap");
      // câu 3: chọn sai rồi chạm ô khác trên bảng → đã trả lời theo lựa chọn đó (X23); mở lại thấy lựa chọn sai, sửa lại
      await fr.click('.qz-cells .qz-cell[data-i="2"]'); await fr.waitForSelector("#goBtn"); await answer(eq[2], false);
      await fr.click("#gridBtn"); await fr.click('.qz-cells .qz-cell[data-i="3"]'); await fr.waitForSelector("#goBtn");
      await fr.click("#gridBtn"); r.x23 = { cell: (await board()).st[2], prog: (await ftxt("#gridBtn")) === t.prog(4, ne) };
      await fr.click('.qz-cells .qz-cell[data-i="2"]'); await fr.waitForSelector("#goBtn"); r.x23.old = await given(eq[2], false);
      await answer(eq[2], true); await fr.click("#goBtn"); r.x23.back = await fhas("#recap");
      await fr.click("#endBtn"); await fr.waitForSelector("#resBtns");
      const prev = [keyOf(qs[3]), keyOf(qs[2])].filter((k) => !eq.some((q) => keyOf(q) === k));
      r.exResult = { line: ioe ? (await ftxt(".score")) === t.score(ne, ne) : (await ftxt(".panel .stack b")) === t.line(ne, ne), rep: await reps(), wrong: same(await getWrong(key), prev), review: await fhas(".review") };
      await check("kết quả đề thi thử");
      // ---- IOE (X27): giả lập máy phát được tiếng; lượt nghe theo từng câu; tiếng lỗi thì thay mọi câu nghe còn trống, kể cả câu đã bỏ qua
      if (ioe) {
        await fr.click("#resBtns .ghost"); await fr.waitForSelector("#heroBtn");
        await fr.evaluate(() => { TTS.done = true; TTS.ok = true; TTS.off = false; store.set("listenOff", false); window.__speakErr = null; window.speak = (text, rate, cb) => setTimeout(() => cb(window.__speakErr), 20); });
        await fr.click("#heroBtn"); await fr.waitForSelector("#skipBtn", { timeout: 15000 });
        const li = await fr.evaluate(() => S.qs.map((q, i) => (q.say ? i : -1)).filter((i) => i >= 0));
        const x = { nSay: li.length };
        if (li.length >= 2) {
          for (let k = 0; k <= li[0]; k++) await fr.click("#skipBtn"); // bỏ qua tới câu nghe đầu tiên và bỏ qua nó
          for (let k = li[0] + 1; k < li[1]; k++) await fr.click("#skipBtn");
          x.at = (await ioeQ()).i === li[1] && (await ftxt("#plays")) === "3 of 3 plays left";
          await fr.click("#playBtn"); await fr.waitForFunction(() => document.querySelector("#plays").textContent === "2 of 3 plays left", null, { timeout: 3000 }).catch(() => {});
          x.played = (await ftxt("#plays")) === "2 of 3 plays left";
          await fr.click("#gridBtn"); await fr.click('.qz-cells .qz-cell[data-i="0"]'); await fr.waitForSelector("#goBtn"); // rời câu bằng bảng rồi quay lại: vẫn 2 lượt
          await fr.click("#gridBtn"); await fr.click(`.qz-cells .qz-cell[data-i="${li[1]}"]`); await fr.waitForSelector("#playBtn");
          x.kept = (await ftxt("#plays")) === "2 of 3 plays left";
          await fr.evaluate(() => { window.__speakErr = "error"; }); await fr.click("#playBtn"); await fr.waitForSelector(".notice", { timeout: 3000 }).catch(() => {});
          x.replaced = await fr.evaluate((li) => ({ notice: !!document.querySelector(".notice"), anySay: S.qs.some((q) => q.say), skippedNow: !S.qs[li[0]].say && !S.ans[li[0]], n: S.qs.length, i: S.i, off: TTS.off }), li);
          await check("câu nghe đã thay"); await vi("câu nghe đã thay");
        }
        r.x27 = x;
        await fr.click("#endBtn"); await fr.waitForSelector("#yesEnd"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns");
        await fr.evaluate(() => { TTS.ok = false; TTS.off = false; store.set("listenOff", false); });
      }
      console.log("9o", m, scheme, JSON.stringify(r));
    }
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/9o/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(mo.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!mo.shots.includes(n + "-light") || !mo.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUT9O}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUT9O}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("9o:", JSON.stringify(mo.runs), "problems:", mo.problems);
  const mod9oOK = !mo.problems.length && mo.runs.length === 8 && mo.runs.every((r) => { const ioe = r.m.startsWith("ioe"), t = T(r.m), g1 = r.grid1, rb = r.recap1.board, eb = r.exRecap.board, n = g1.n, ne = eb.n;
    return r.prog.tag === "BUTTON" && r.prog.text && r.prog.exp === "false" && r.prog.ctl === "grid" && r.prog.h >= 44 && r.prog.svg && !r.grid0.open && !r.top0.chip && r.top0.qtop
      && g1.open && g1.exp === "true" && g1.h >= 44 && g1.perRow === Math.min(5, n) && g1.cur === 0 && g1.key === t.keyBlank(n) && g1.st.every((s) => s.startsWith("st-blank")) && g1.endBtn && g1.leave && g1.stillOpen
      && !r.grid2.open && r.grid2.exp === "false" && r.lastGo === t.recap
      && r.recap1.has && r.recap1.h2 === t.head && r.recap1.p === t.left(2) && r.recap1.end === t.res && r.recap1.more === t.more(2) && !r.recap1.gone.length && r.recap1.leave
      && rb.n === n && rb.cur === -1 && rb.st.filter((s) => s === "st-skip:–").length === 2 && rb.st.filter((s) => s === "st-ok:✓").length === n - 3 && rb.st.filter((s) => s === "st-bad:✗").length === 1 && rb.key.includes(t.keySkip) && !t.notDone.test(rb.key) && !/Current|Đang làm/.test(rb.key) && marksOK(r.recap1.marks, ["skip", "ok", "bad"])
      && r.reopen.prog && r.reopen.fb && r.reopen.marked && !r.reopen.skip && r.reopen.go && r.reopen.endBtn && r.reopen.back
      && r.round.tag && r.round.prog && r.round.skip && r.round.go && r.round.tag2 && r.round.prog2 && r.recap2.p && r.recap2.more && r.ask && r.askYes && r.askClosed
      && r.result.line && r.result.rep === 1 && r.result.wrong
      && r.exTop.chip && r.exTop.oneRow && r.exTop.topH <= 72 && r.exTop.qtop && r.exEarly && r.exEarlyBack
      && r.exRecap.p && r.exRecap.end === t.submit + "|btn main" && !r.exRecap.more && r.exRecap.timer && r.exRecap.top.chip && r.exRecap.top.oneRow && r.exRecap.leave && !r.exRecap.gone.length && eb.cur === -1 && eb.st.every((s) => s === "st-ans:") && eb.key === t.keyAns(ne)
      && r.exReopen.prog && r.exReopen.old && r.exReopen.note && !r.exReopen.skip && r.exReopen.go && r.exReopen.top.qtop && r.exReopen.back
      && r.x23.cell === "st-ans:" && r.x23.prog && r.x23.old && r.x23.back && r.exResult.line && r.exResult.rep === 1 && r.exResult.wrong && !r.exResult.review
      && (!ioe || (r.x27.nSay >= 2 && r.x27.at && r.x27.played && r.x27.kept && r.x27.replaced.notice && !r.x27.replaced.anySay && r.x27.replaced.skippedNow && r.x27.replaced.n === ne && r.x27.replaced.off))
      // Phiên 9ob: hai nút một hàng ở màn "Xem lại bài làm", cả với số câu có ba chữ số; màn câu hỏi giữ padding, khoảng cách cũ (X30)
      && r.qPad === "18px 10px" && r.recapRow.pad === "12px 12px 12px 12px" && r.recapRow.gap === "8px" && r.recapRow.now.same && r.recapRow.now.fit && r.recapRow.long.same && r.recapRow.long.fit
      // một nhãn trên câu khi luyện theo bài, theo unit; hai nhãn ở "Ôn câu sai" và đề thi thử (X31)
      && r.headP.length === n && r.headP.every(Boolean) && r.reopen.head && r.round.head && r.wrongHead && r.headE.length === ne && r.headE.every(Boolean) && r.exReopen.head; })
    && ["bai-on-bang-so-cau", "bai-on-xem-lai", "bai-on-lam-tiep", "bai-on-da-lam-het", "bai-on-sua-cau", "ioe-bang-so-cau", "ioe-xem-lai", "ioe-lam-tiep", "ioe-da-lam-het", "ioe-sua-cau"].every((n) => mo.shots.includes(n + "-light") && mo.shots.includes(n + "-dark"));
  step("IOE 6 School Level track (9s, L44)");
  /* Phiên 9s (L44): bài ôn IOE 6 có thêm lộ trình School Level (Units 1–4, IOE cấp trường 26–28/11/2026), như School Level của ioe-4. Na mở IOE 6
     trong khung ở 360px sáng/tối, ngày TODAY (21/10/2026), máy chưa lưu khóa tab: hero "Up next · School Level · Units 1–4", "School Level exam:
     26–28 Nov 2026 · N days to go"; hàng chọn lộ trình (Phiên N-IOE: bốn nút, hai hàng hai cột) trong khung, cao ≥ 44px (School Level, Ward Level, City
     Level, National Level), School Level đang chọn, "Units 1–4 · 49 tests", 7 tuần, tuần này là tuần 2; Practise by Unit: Unit 1–4 có câu School Level, Unit 5–9 không. Làm đề
     School Level tiếp theo (Start Test; giả lập máy đọc được tiếng như bước 9o để đề có câu nghe): 30 câu, mọi câu mã S…, Unit ≤ 4, có câu nghe; trả
     lời đúng hết theo dữ liệu, nộp: 30/30, ontapReport gọi đúng một lần với label "School Level · Test N", app lưu kết quả đó (bài ôn ioe-6). Đề sau:
     tiếng lỗi thì câu nghe còn trống thành câu đọc của School Level (X27). Ở màu sáng còn mở lần lượt mọi câu của SCHOOL, SCHOOL_L trong khung
     (lượt luyện tập dựng từ BANKS.S) và chạy audit chữ đè ở từng câu. Cài đồng hồ trong bước sang 30/11/2026 thì hero là Ward Level, sang 11/1/2027
     là City Level, sang 8/3/2027 là National Level (Phiên N-IOE). Ảnh ở tests/screenshots/9s/ (bản ghép <tên>.jpg: trang-dau, cau-hoi, ket-qua; chép sang docs/hinh-9s/). */
  const OUT9S = OUT + "9s/"; fs.mkdirSync(OUT9S, { recursive: true });
  const s9 = { problems: [], shots: [], runs: [], sweep: 0 };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror 9s: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console 9s: " + m.text()); });
    const r = { scheme }; s9.runs.push(r);
    const signIn = async (who, pin) => { await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); } await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForTimeout(400); };
    let fr = null;
    const openMod = async () => {
      fr = null; await p.goto(BASE + "/#/home"); await p.waitForTimeout(150); await p.goto(BASE + "/#/play/ioe-6");
      for (let i = 0; i < 60 && !(fr = p.frames().find((f) => f.url().includes("/modules/ioe-6/"))); i++) await p.waitForTimeout(100);
      await fr.waitForSelector("#heroBtn"); await p.waitForTimeout(150);
    };
    const ftxt = (sel) => fr.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : null; }, sel);
    const check = async (label, only) => { (await fr.evaluate(audit, only)).forEach((x) => s9.problems.push(`9s · ${scheme} · ${label}: ${x}`)); (await p.evaluate(audit)).forEach((x) => s9.problems.push(`9s · ${scheme} · ${label} (trang app): ${x}`)); };
    const snap = async (n) => {
      const h = await fr.evaluate(() => document.documentElement.scrollHeight), top = await p.$eval(".player iframe", (e) => Math.round(e.getBoundingClientRect().top));
      await p.setViewportSize({ width: 360, height: Math.min(1600, Math.max(740, top + h + 12)) }); await p.waitForTimeout(150);
      await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await p.screenshot({ path: `${OUT9S}${n}-${scheme}.png` });
      await p.setViewportSize({ width: 360, height: 740 }); await p.waitForTimeout(100);
      s9.shots.push(`${n}-${scheme}`);
    };
    const hero = async () => ({ label: await ftxt(".hero .label"), exam: await ftxt(".hero p.small") });
    // giả lập máy đọc được tiếng (như bước 9o, X27): đề có câu nghe; window.__speakErr: lần phát sau báo lỗi. Chờ TTS.ready trước (TTS.done = true sớm hơn thì
    // lượt dò giọng đọc của trang không bao giờ xong, Start Test chờ mãi)
    const fakeVoice = () => fr.evaluate(async () => { await TTS.ready; TTS.done = true; TTS.ok = true; TTS.off = false; store.set("listenOff", false); window.__speakErr = null; window.speak = (text, rate, cb) => setTimeout(() => cb(window.__speakErr), 20); });
    // trả lời đúng câu đang hiện theo dữ liệu (mọi dạng câu của School Level)
    const answerRight = async () => {
      const q = await fr.evaluate(() => { const q = S.qs[S.i]; return { o: !!q.o, a: q.a, t: q.t, ans: q.ans, w: q.w, miss: q.miss, tiles: q.tiles }; });
      if (q.o) await fr.click(`.opt[data-o="${q.a}"]`);
      else if (q.ans) await fr.fill("#fillIn", q.ans[0]);
      else if (q.t === "l") await fillLetters(fr, q.miss.map((x) => q.w[x]), s9.problems, `9s · ${scheme}`); // L46: đọc lại, gõ lại một lần
      else for (const k of q.tiles.map((t, k) => [t.i, k]).sort((a, b) => a[0] - b[0]).map((x) => x[1])) await fr.click(`#pool .tile[data-k="${k}"]`);
    };

    await signIn("Na", "4444");
    await p.evaluate((k) => localStorage.removeItem(k), `u_${ids.Na}__ioe6v2_tab`); // máy chưa lưu khóa tab
    await openMod();
    r.hero = await hero();
    r.seg = await fr.evaluate(() => { const bs = [...document.querySelectorAll(".seg button")], t0 = bs.length ? bs[0].getBoundingClientRect().top : 0, seg = document.querySelector(".seg").getBoundingClientRect();
      const tops = [...new Set(bs.map((b) => Math.round(b.getBoundingClientRect().top)))], lefts = [...new Set(bs.map((b) => Math.round(b.getBoundingClientRect().left)))];
      return { txt: bs.map((b) => b.textContent.replace(/\s+/g, " ").trim() + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join("|"), grid: tops.length === 2 && lefts.length === 2 && Math.abs(bs[1].getBoundingClientRect().top - t0) < 1,
        fit: bs.every((b) => b.getBoundingClientRect().left >= seg.left && b.getBoundingClientRect().right <= seg.right + 0.5) && seg.right <= innerWidth, h: Math.round(Math.min(...bs.map((b) => b.getBoundingClientRect().height))),
        weeks: document.querySelectorAll("#weeks .week").length, now: (document.querySelector("#weeks .week.now") || {}).id || "", tests: document.querySelectorAll("#weeks .tb").length,
        units: [1, 2, 3, 4].every((u) => allQ().some((q) => q.u == u && q.lv === "S")) && [5, 6, 7, 8, 9].every((u) => !allQ().some((q) => q.u == u && q.lv === "S")) };
    });
    await check("trang đầu", "chữ"); await snap("trang-dau");
    // đề School Level tiếp theo (nút Start Test của hero), có câu nghe; trả lời đúng hết rồi nộp
    await fakeVoice();
    const t = await fr.evaluate(() => { window.__reps = []; const o = window.ontapReport; window.ontapReport = (x) => { window.__reps.push(x); return o(x); }; const k = nextTest("S"); return { k, label: `${TRACKS.S.name} · Test ${k + 1}`, btn: document.querySelector("#heroBtn").textContent }; });
    r.btn = t.btn === `Start Test ${t.k + 1}`;
    await fr.click("#heroBtn"); await fr.waitForSelector("#endBtn", { timeout: 15000 });
    r.test = await fr.evaluate(() => ({ n: S.qs.length, ids: S.qs.every((q) => /^S\d+$/.test(q.id)), units: S.qs.every((q) => q.u >= 1 && q.u <= 4), say: S.qs.filter((q) => q.say).length, label: S.label, head: document.querySelector(".qhead .label").textContent }));
    let shot = false;
    for (let i = 0; i < r.test.n; i++) {
      const q = await fr.evaluate(() => ({ t: S.qs[S.i].t, say: !!S.qs[S.i].say, i: S.i }));
      if (q.i !== i) { s9.problems.push(`9s · ${scheme}: câu ${i + 1} mà trang ở câu ${q.i + 1}`); break; }
      await check(`đề School Level, câu ${i + 1} (${q.t}${q.say ? ", nghe" : ""})`, q.say ? "chữ" : undefined);
      if (!shot && q.t === "m" && !q.say) { await snap("cau-hoi"); shot = true; }
      await answerRight(); await fr.click("#goBtn");
    }
    r.recap = (await ftxt("#recap p")) === `You have answered all ${r.test.n} questions. Review or finish the test.`;
    await fr.click("#endBtn"); await fr.waitForSelector("#resBtns");
    r.result = await fr.evaluate(() => ({ score: document.querySelector(".score").textContent, reps: window.__reps.map((x) => [x.label, x.mode, x.subject, x.r, x.t].join("|")) }));
    // app lưu điểm khi nhận tin nhắn của khung (postMessage), có lúc sau khi #resBtns đã hiện: chờ tối đa 5 giây, không đọc ngay (Phiên N12-tn-toan-b)
    r.saved = await p.waitForFunction(([id, label]) => { const rs = JSON.parse(localStorage.getItem("ontap_db_v1")).results.filter((x) => x.userId === id && x.refId === "ioe-6"); const z = rs[rs.length - 1]; return !!z && z.label === label && z.r === 30 && z.t === 30 && z.source === "module"; }, [ids.Na, t.label], { timeout: 5000 }).then(() => true, () => false);
    await check("kết quả"); await snap("ket-qua");
    // đề sau: tiếng lỗi thì mọi câu nghe còn trống thành câu đọc của School Level (X27)
    await fr.click("#resBtns .btn.main"); await fr.waitForSelector("#endBtn", { timeout: 15000 });
    const li = await fr.evaluate(() => S.qs.map((q, i) => (q.say ? i : -1)).filter((i) => i >= 0));
    for (let k = 0; k < li[0]; k++) await fr.click("#skipBtn");
    await fr.evaluate(() => { window.__speakErr = "error"; }); await fr.click("#playBtn"); await fr.waitForSelector(".notice", { timeout: 3000 }).catch(() => {});
    r.x27 = await fr.evaluate((li) => ({ nSay: li.length, anySay: S.qs.some((q) => q.say), school: li.every((i) => /^S\d+$/.test(S.qs[i].id) && S.qs[i].u <= 4), n: S.qs.length }), li);
    await fr.click("#endBtn"); await fr.waitForSelector("#yesEnd"); await fr.click("#yesEnd"); await fr.waitForSelector("#resBtns");
    await fr.evaluate(() => { TTS.ok = false; TTS.off = false; store.set("listenOff", false); });
    // màu sáng: mở lần lượt mọi câu của SCHOOL, SCHOOL_L (lượt luyện tập dựng từ BANKS.S, Skip từng câu), audit chữ đè ở từng câu
    if (scheme === "light") {
      await fr.click("#homeBtn"); await fr.waitForSelector("#heroBtn"); await fakeVoice();
      const n = await fr.evaluate(() => { startSession({ mode: "practice", qs: BANKS.S.map((q) => inst(q)), label: "School Level check" }); return S.qs.length; });
      for (let i = 0; i < n; i++) {
        await fr.waitForSelector("#skipBtn"); const id = await fr.evaluate(() => S.qs[S.i].id);
        (await fr.evaluate(audit, "chữ")).forEach((x) => s9.problems.push(`9s · câu ${id}: ${x}`)); s9.sweep++;
        await fr.click("#skipBtn");
      }
      r.sweep = (await fr.$("#recap")) !== null && s9.sweep === n;
      await fr.evaluate(() => renderHome()); // bỏ lượt kiểm tra này (không nộp, không gửi điểm về app), để rời bài không bị hỏi
    }
    // ngày khác: 30/11/2026 hero là Ward Level, 11/1/2027 là City Level
    await p.clock.setSystemTime(new Date("2026-11-30T08:00:00")); await signIn("Na", "4444"); await openMod(); r.ward = await hero();
    await p.clock.setSystemTime(new Date("2027-01-11T08:00:00")); await signIn("Na", "4444"); await openMod(); r.city = await hero();
    await p.clock.setSystemTime(new Date("2027-03-08T08:00:00")); await signIn("Na", "4444"); await openMod(); r.nat = await hero();
    console.log("9s", scheme, JSON.stringify(r));
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/9s/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(s9.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!s9.shots.includes(n + "-light") || !s9.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUT9S}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUT9S}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("9s problems:", s9.problems.length, s9.problems.slice(0, 30));
  const s9sOK = !s9.problems.length && s9.runs.length === 2 && s9.runs.every((r) => /^Up next · School Level · Units 1–4$/.test(r.hero.label) && /^School Level exam: 26–28 Nov 2026 · \d+ days to go$/.test(r.hero.exam)
      && r.seg.txt === "School LevelUnits 1–4 · 49 tests*|Ward LevelUnits 1–6 · 91 tests|City LevelUnits 1–9 · 56 tests|National LevelUnits 1–10 · 28 tests" && r.seg.grid && r.seg.fit && r.seg.h >= 44 && r.seg.weeks === 7 && r.seg.now === "Sw1" && r.seg.tests === 49 && r.seg.units
      && r.btn && r.test.n === 30 && r.test.ids && r.test.units && r.test.say >= 1 && r.test.label === r.test.head && /^School Level · Test \d+$/.test(r.test.label)
      && r.recap && r.result.score === "30/30" && r.result.reps.length === 1 && r.result.reps[0] === `${r.test.label}|exam|ta|30|30` && r.saved
      && r.x27.nSay >= 1 && !r.x27.anySay && r.x27.school && r.x27.n === 30
      && (r.scheme !== "light" || r.sweep)
      && /^Up next · Ward Level · Units 1–6$/.test(r.ward.label) && /^Ward Level exam: 7–9 Jan 2027/.test(r.ward.exam) && /^Up next · City Level · Units 1–9$/.test(r.city.label) && /^City Level exam: 4–6 Mar 2027/.test(r.city.exam)
      && /^Up next · National Level · Units 1–10$/.test(r.nat.label) && /^National Level exam: 1–2 Apr 2027 \(expected\) · 24 days to go$/.test(r.nat.exam))
    && s9.sweep > 150 && ["trang-dau", "cau-hoi", "ket-qua"].every((n) => s9.shots.includes(n + "-light") && s9.shots.includes(n + "-dark"));

  step("IOE National Level track (N-IOE)");
  /* Phiên N-IOE: ioe-4 và ioe-6 có thêm lộ trình National Level (IOE cấp quốc gia 1–2/4/2027, dự kiến): từ thứ hai 8/3/2027, 4 tuần × 7 đề 30 câu,
     20 phút; ioe-4 Units 1–15, mỗi đề 24 câu National + 6 câu Province; ioe-6 Units 1–10, 24 câu National + 6 câu City. Bin mở IOE 4, Na mở IOE 6
     trong khung ở 360px sáng/tối, đồng hồ đặt sang 8/3/2027 8:00, máy chưa lưu khóa tab: hero "Up next · National Level · Units 1–15" (ioe-6:
     Units 1–10), "National Level exam: 1–2 Apr 2027 (expected) · 24 days to go"; hàng chọn lộ trình bốn nút, hai hàng hai cột, trong khung, cao
     ≥ 44px, National Level đang chọn ("28 tests"), 4 tuần, tuần này là tuần 1; Practise by Unit: Unit 11–15 (ioe-6: Unit 10) ghi "· National
     Level" và chỉ có câu National, unit cũ không ghi. Làm đề National Level tiếp theo (Start Test; giả lập máy đọc được tiếng như bước 9o, 9s):
     30 câu (24 câu N…, 6 câu P… hay C…), Unit trong phạm vi, có câu nghe, có câu đọc (rd: đoạn đọc .read hiện đúng chữ, trong khung); trả lời
     đúng hết theo dữ liệu, nộp: 30/30, ontapReport gọi đúng một lần với label "National Level · Test N", app lưu kết quả đó. Ở màu sáng còn
     mở lần lượt mọi câu của NATIONAL, NATIONAL_L trong khung (lượt luyện tập dựng từ BANKS.N) và chạy audit chữ đè ở từng câu; Phiên DS-IOE:
     rồi mọi câu cũ đã đổi chữ cho khớp sách in năm 2026 (tests/ioe-sua.js, lượt luyện tập dựng từ mã câu S…, W…, P…, C… tính theo vị trí).
     Ảnh ở tests/screenshots/n-ioe/ (bản ghép <tên>.jpg: ioe4-trang-dau, ioe4-cau-doc, ioe4-ket-qua, ioe6-…; chép sang docs/hinh-n-ioe/). */
  const OUTNQ = OUT + "n-ioe/"; fs.mkdirSync(OUTNQ, { recursive: true });
  const nq = { problems: [], shots: [], runs: [], sweep: { "ioe-4": 0, "ioe-6": 0 }, sweepOld: { "ioe-4": 0, "ioe-6": 0 }, bank: {} };
  const SUA = require("./ioe-sua.js"); // Phiên DS-IOE: chỉ số các câu cũ đã đổi chữ, theo ngân hàng
  const NQ = [
    { m: "ioe-4", who: "Bin", pin: PINS.Bin, tabKey: "ioe4v1", pre: "ioe4", units: "Units 1–15", newU: [11, 12, 13, 14, 15], u: [1, 15], other: "P",
      seg: "School LevelUnits 1–6 · 49 tests|Ward LevelUnits 1–10 · 42 tests|Province LevelUnits 1–10 · 56 tests|National LevelUnits 1–15 · 28 tests*" },
    { m: "ioe-6", who: "Na", pin: "4444", tabKey: "ioe6v2", pre: "ioe6", units: "Units 1–10", newU: [10], u: [1, 10], other: "C",
      seg: "School LevelUnits 1–4 · 49 tests|Ward LevelUnits 1–6 · 91 tests|City LevelUnits 1–9 · 56 tests|National LevelUnits 1–10 · 28 tests*" },
  ];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror n-ioe: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console n-ioe: " + m.text()); });
    await p.clock.setSystemTime(new Date("2027-03-08T08:00:00")); // tuần đầu của National Level (sau TODAY: dữ liệu các bước trước không ở "tương lai")
    const signIn = async (who, pin) => { await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); } await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids[who]}"]`); await p.fill("#pinIn", pin); await p.waitForTimeout(400); };
    for (const M of NQ) {
      const r = { scheme, m: M.m }; nq.runs.push(r);
      let fr = null;
      const openMod = async () => {
        fr = null; await p.goto(BASE + "/#/home"); await p.waitForTimeout(150); await p.goto(BASE + "/#/play/" + M.m);
        for (let i = 0; i < 60 && !(fr = p.frames().find((f) => f.url().includes(`/modules/${M.m}/`))); i++) await p.waitForTimeout(100);
        await fr.waitForSelector("#heroBtn"); await p.waitForTimeout(150);
      };
      const ftxt = (sel) => fr.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : null; }, sel);
      const check = async (label, only) => { (await fr.evaluate(audit, only)).forEach((x) => nq.problems.push(`n-ioe · ${M.m} · ${scheme} · ${label}: ${x}`)); (await p.evaluate(audit)).forEach((x) => nq.problems.push(`n-ioe · ${M.m} · ${scheme} · ${label} (trang app): ${x}`)); };
      const snap = async (n, at) => { // at: phần tử cuộn lên đầu khung trước khi chụp (trang đầu của ioe-4: mục IOE Mock Tests nằm dưới Practise by Unit)
        const h = await fr.evaluate(() => document.documentElement.scrollHeight), top = await p.$eval(".player iframe", (e) => Math.round(e.getBoundingClientRect().top));
        await p.setViewportSize({ width: 360, height: Math.min(1600, Math.max(740, top + h + 12)) }); await p.waitForTimeout(150);
        if (at) { // cả mục chứa phần tử, ngay dưới thanh tiêu đề dính ở đầu trang bài ôn (header.top)
          await fr.evaluate((s) => { const e = document.querySelector(s), t = e.closest("section") || e, bar = document.querySelector("header.top"); scrollTo(0, t.getBoundingClientRect().top + scrollY - (bar ? bar.getBoundingClientRect().height : 0) - 8); }, at);
          await p.waitForTimeout(100);
        }
        await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
        await p.screenshot({ path: `${OUTNQ}${M.pre}-${n}-${scheme}.png` });
        await p.setViewportSize({ width: 360, height: 740 }); await p.waitForTimeout(100);
        nq.shots.push(`${M.pre}-${n}-${scheme}`);
      };
      // giả lập máy đọc được tiếng (như bước 9o, 9s): chờ TTS.ready trước, rồi đề có câu nghe
      const fakeVoice = () => fr.evaluate(async () => { await TTS.ready; TTS.done = true; TTS.ok = true; TTS.off = false; store.set("listenOff", false); window.__speakErr = null; window.speak = (text, rate, cb) => setTimeout(() => cb(window.__speakErr), 20); });
      // trả lời đúng câu đang hiện theo dữ liệu (mọi dạng câu của National Level: m, o, p, s, rd, h, hp chọn ô; e chọn phần sai; f, hf điền; l điền chữ; r, w xếp ô)
      const answerRight = async () => {
        const q = await fr.evaluate(() => { const q = S.qs[S.i]; return { o: !!q.o, a: q.a, t: q.t, ans: q.ans, w: q.w, miss: q.miss, tiles: q.tiles }; });
        if (q.o || q.t === "e") await fr.click(`.opt[data-o="${q.a}"]`);
        else if (q.ans) await fr.fill("#fillIn", q.ans[0]);
        else if (q.t === "l") await fillLetters(fr, q.miss.map((x) => q.w[x]), nq.problems, `n-ioe · ${scheme}`); // L46: đọc lại, gõ lại một lần
        else for (const k of q.tiles.map((t, k) => [t.i, k]).sort((a, b) => a[0] - b[0]).map((x) => x[1])) await fr.click(`#pool .tile[data-k="${k}"]`);
      };

      await signIn(M.who, M.pin);
      await p.evaluate((k) => localStorage.removeItem(k), `u_${ids[M.who]}__${M.tabKey}_tab`); // máy chưa lưu khóa tab
      await openMod();
      r.hero = { label: await ftxt(".hero .label"), exam: await ftxt(".hero p.small") };
      r.seg = await fr.evaluate((newU) => {
        const bs = [...document.querySelectorAll(".seg button")], seg = document.querySelector(".seg").getBoundingClientRect(), wk = [...document.querySelectorAll("#weeks .week")];
        const tops = [...new Set(bs.map((b) => Math.round(b.getBoundingClientRect().top)))], lefts = [...new Set(bs.map((b) => Math.round(b.getBoundingClientRect().left)))];
        return { txt: bs.map((b) => b.textContent.replace(/\s+/g, " ").trim() + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join("|"), grid: bs.length === 4 && tops.length === 2 && lefts.length === 2,
          fit: bs.every((b) => b.getBoundingClientRect().left >= seg.left && b.getBoundingClientRect().right <= seg.right + 0.5) && seg.right <= innerWidth, h: Math.round(Math.min(...bs.map((b) => b.getBoundingClientRect().height))),
          weeks: wk.length, now: wk.findIndex((w) => w.classList.contains("now")), tests: document.querySelectorAll("#weeks .tb").length,
          units: newU.every((u) => { const b = document.querySelector(`.unit[data-u="${u}"]`), qs = allQ().filter((q) => q.u == u); return !!b && / · National Level$/.test(b.querySelector(".small").textContent.trim()) && qs.length > 0 && qs.every((q) => q.lv === "N"); }),
          oldUnits: [...document.querySelectorAll(".unit")].filter((b) => !newU.includes(+b.dataset.u)).every((b) => !/National/.test(b.textContent)) };
      }, M.newU);
      nq.bank[M.m] = await fr.evaluate(() => ({ n: BANKS.N.length, say: BANKS.N.filter((q) => q.say).length, rd: BANKS.N.filter((q) => q.t === "rd").length }));
      await check("trang đầu", "chữ"); await snap("trang-dau", ".hero");
      // đề National Level tiếp theo (nút Start Test của hero), có câu nghe, câu đọc; trả lời đúng hết rồi nộp
      await fakeVoice();
      const t = await fr.evaluate(() => { window.__reps = []; const o = window.ontapReport; window.ontapReport = (x) => { window.__reps.push(x); return o(x); }; const k = nextTest("N"); return { k, label: `${TRACKS.N.name} · Test ${k + 1}`, btn: document.querySelector("#heroBtn").textContent }; });
      r.btn = t.btn === `Start Test ${t.k + 1}`;
      await fr.click("#heroBtn"); await fr.waitForSelector("#endBtn", { timeout: 15000 });
      r.test = await fr.evaluate(([other, u]) => ({ n: S.qs.length, nN: S.qs.filter((q) => /^N\d+$/.test(q.id)).length, nO: S.qs.filter((q) => new RegExp(`^${other}\\d+$`).test(q.id)).length,
        units: S.qs.every((q) => q.u >= u[0] && q.u <= u[1]), say: S.qs.filter((q) => q.say).length, rd: S.qs.filter((q) => q.t === "rd").length, label: S.label, head: document.querySelector(".qhead .label").textContent }), [M.other, M.u]);
      r.read = [];
      let shot = false;
      for (let i = 0; i < r.test.n; i++) {
        const q = await fr.evaluate(() => ({ t: S.qs[S.i].t, say: !!S.qs[S.i].say, i: S.i }));
        if (q.i !== i) { nq.problems.push(`n-ioe · ${M.m} · ${scheme}: câu ${i + 1} mà trang ở câu ${q.i + 1}`); break; }
        await check(`đề National Level, câu ${i + 1} (${q.t}${q.say ? ", nghe" : ""})`, q.say ? "chữ" : undefined);
        if (q.t === "rd") {
          r.read.push(await fr.evaluate(() => { const e = document.querySelector(".read"), b = e && e.getBoundingClientRect(); return !!e && e.textContent === S.qs[S.i].read && b.height > 20 && b.left >= 0 && b.right <= innerWidth; }));
          if (!shot) { await snap("cau-doc"); shot = true; }
        }
        await answerRight(); await fr.click("#goBtn");
      }
      r.recap = (await ftxt("#recap p")) === `You have answered all ${r.test.n} questions. Review or finish the test.`;
      await fr.click("#endBtn");
      /* L46: không ra màn kết quả (còn câu chưa ghi thì #endBtn chỉ mở lời hỏi lại) thì ghi vào nq.problems câu đang hiện và chữ của #endArea,
         không để TimeoutError dừng cả script; rồi nộp bằng #yesEnd để bước chạy tiếp (điểm không đủ 30/30, nIoeOK sai). Vẫn không có thì bỏ
         lượt này (renderHome: rời bài không bị hỏi), sang bài sau. */
      let res = await fr.waitForSelector("#resBtns", { timeout: 15000 }).catch(() => null);
      if (!res) {
        const at = await fr.evaluate(() => (document.querySelector("#recap") ? "màn Review your answers" : `câu ${S.i + 1}/${S.qs.length} (${S.qs[S.i].id}, dạng ${S.qs[S.i].t})`) + `, ${S.ans.filter(Boolean).length} câu đã ghi`).catch(() => "?");
        nq.problems.push(`n-ioe · ${M.m} · ${scheme}: không ra màn kết quả; trang ở ${at}; #endArea: "${await ftxt("#endArea")}"`);
        if (await fr.$("#yesEnd")) { await fr.click("#yesEnd"); res = await fr.waitForSelector("#resBtns", { timeout: 15000 }).catch(() => null); }
      }
      if (!res) { await fr.evaluate(() => renderHome()).catch(() => {}); console.log("n-ioe", scheme, M.m, JSON.stringify(r)); continue; }
      r.result = await fr.evaluate(() => ({ score: document.querySelector(".score").textContent, reps: window.__reps.map((x) => [x.label, x.mode, x.subject, x.r, x.t].join("|")) }));
      // như bước 9s: chờ app lưu điểm từ tin nhắn của khung, tối đa 5 giây
      r.saved = await p.waitForFunction(([id, m, label]) => { const rs = JSON.parse(localStorage.getItem("ontap_db_v1")).results.filter((x) => x.userId === id && x.refId === m); const z = rs[rs.length - 1]; return !!z && z.label === label && z.r === 30 && z.t === 30 && z.source === "module"; }, [ids[M.who], M.m, t.label], { timeout: 5000 }).then(() => true, () => false);
      r.label = t.label;
      await check("kết quả"); await snap("ket-qua");
      // màu sáng: mở lần lượt mọi câu của NATIONAL, NATIONAL_L (lượt luyện tập dựng từ BANKS.N, Skip từng câu), audit chữ đè ở từng câu
      if (scheme === "light") {
        await fr.click("#homeBtn"); await fr.waitForSelector("#heroBtn"); await fakeVoice();
        const n = await fr.evaluate(() => { startSession({ mode: "practice", qs: BANKS.N.map((q) => inst(q)), label: "National Level check" }); return S.qs.length; });
        for (let i = 0; i < n; i++) {
          await fr.waitForSelector("#skipBtn"); const id = await fr.evaluate(() => S.qs[S.i].id);
          (await fr.evaluate(audit, "chữ")).forEach((x) => nq.problems.push(`n-ioe · ${M.m} · câu ${id}: ${x}`)); nq.sweep[M.m]++;
          await fr.click("#skipBtn");
        }
        r.sweep = (await fr.$("#recap")) !== null && nq.sweep[M.m] === n;
        await fr.evaluate(() => renderHome()); // bỏ lượt kiểm tra này (không nộp, không gửi điểm về app), để rời bài không bị hỏi
        // Phiên DS-IOE: mọi câu cũ đã đổi chữ (mã câu theo vị trí; ngân hàng nghe nối sau ngân hàng đọc cùng cấp trong BANKS), audit chữ đè ở từng câu
        await fr.waitForSelector("#heroBtn");
        const old = await fr.evaluate((sua) => {
          const B = { SCHOOL: typeof SCHOOL !== "undefined" ? SCHOOL : null, WARD: typeof WARD !== "undefined" ? WARD : null, PROVINCE: typeof PROVINCE !== "undefined" ? PROVINCE : null, CITY: typeof CITY !== "undefined" ? CITY : null };
          const CAP = { SCHOOL: "S", WARD: "W", PROVINCE: "P", CITY: "C" };
          const ids = Object.entries(sua).flatMap(([n, idx]) => { const d = n.replace(/_L$/, ""); return idx.map((i) => CAP[d] + ((n === d ? 0 : B[d].length) + i)); });
          const qs = ids.map(byId).filter(Boolean);
          startSession({ mode: "practice", qs: qs.map((q) => inst(q)), label: "DS-IOE check" });
          return { want: ids.length, n: S.qs.length };
        }, SUA[M.m]);
        for (let i = 0; i < old.n; i++) {
          await fr.waitForSelector("#skipBtn"); const id = await fr.evaluate(() => S.qs[S.i].id);
          (await fr.evaluate(audit, "chữ")).forEach((x) => nq.problems.push(`n-ioe · ${M.m} · câu cũ đổi chữ ${id}: ${x}`)); nq.sweepOld[M.m]++;
          await fr.click("#skipBtn");
        }
        r.sweepOld = old.n === old.want && nq.sweepOld[M.m] === old.want && (await fr.$("#recap")) !== null;
        await fr.evaluate(() => renderHome());
      }
      console.log("n-ioe", scheme, M.m, JSON.stringify(r));
    }
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/n-ioe/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(nq.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!nq.shots.includes(n + "-light") || !nq.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTNQ}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTNQ}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("n-ioe problems:", nq.problems.length, nq.problems.slice(0, 30), "bank:", JSON.stringify(nq.bank), "câu cũ đổi chữ:", JSON.stringify(nq.sweepOld));
  const nIoeOK = !nq.problems.length && nq.runs.length === 4 && nq.runs.every((r) => { const M = NQ.find((x) => x.m === r.m);
      return r.hero.label === `Up next · National Level · ${M.units}` && r.hero.exam === "National Level exam: 1–2 Apr 2027 (expected) · 24 days to go"
        && r.seg.txt === M.seg && r.seg.grid && r.seg.fit && r.seg.h >= 44 && r.seg.weeks === 4 && r.seg.now === 0 && r.seg.tests === 28 && r.seg.units && r.seg.oldUnits
        && r.btn && r.test.n === 30 && r.test.nN === 24 && r.test.nO === 6 && r.test.units && r.test.say >= 1 && r.test.rd >= 1 && r.read.length === r.test.rd && r.read.every(Boolean)
        && r.test.label === r.test.head && r.test.label === r.label && /^National Level · Test \d+$/.test(r.label)
        && r.recap && r.result.score === "30/30" && r.result.reps.length === 1 && r.result.reps[0] === `${r.label}|exam|ta|30|30` && r.saved
        && (r.scheme !== "light" || (r.sweep && r.sweepOld)); })
    && NQ.every((M) => nq.sweepOld[M.m] === Object.values(SUA[M.m]).flat().length)
    && NQ.every((M) => nq.bank[M.m] && nq.sweep[M.m] === nq.bank[M.m].n && nq.bank[M.m].n >= 200 && nq.bank[M.m].say >= 30 && nq.bank[M.m].rd >= 15)
    && NQ.every((M) => ["trang-dau", "cau-doc", "ket-qua"].every((n) => nq.shots.includes(`${M.pre}-${n}-light`) && nq.shots.includes(`${M.pre}-${n}-dark`)));

  step("numbers with thousands spaces stay on one line (360px)");
  /* Số trong dữ liệu ngăn hàng nghìn bằng khoảng trắng ("1 200", "987 650", "2 450 − 1 800 = 650 (kg)"). Ở 360px, màn làm đề và màn
     kết quả hiện khoảng trắng đó là khoảng trắng không ngắt (nbNum trong js/quiz.js): trong #view không còn khoảng trắng thường giữa
     hai nhóm số, không số nào nằm trên hai dòng (đo bằng Range.getClientRects), trang không tràn ngang. Bin ôn luyện cả kho Toán 4 ·
     Cuối kì I: ba đề cố định và các câu riêng của đề ngẫu nhiên (Phiên N1, đủ dạng câu; rút ngẫu nhiên thì không chắc gặp hết nên làm
     thành một đề tự nhập), trả lời bất kì để thấy đáp án, lời giải; rồi một đề tự nhập có đủ dạng câu và đoạn đọc. Mỗi câu kiểm tra lúc
     mới hiện, khi đã trả lời và sau Kiểm tra, rồi màn kết quả với mọi câu cần xem lại mở ra. Đề tự nhập làm thêm một lượt như thi: bài
     tự luận có số, tự chấm sau khi nộp. Câu điền, câu trả lời bằng số gõ đáp án có khoảng trắng không ngắt vẫn được chấm đúng. Một câu
     bị báo sai: bản chụp lưu (Quiz.text) giữ khoảng trắng thường, danh sách ở Quản trị → Dữ liệu hiện khoảng trắng không ngắt. */
  const NUM_BANKS = ["toan4-ck1-de1", "toan4-ck1-de2", "toan4-ck1-de3"];
  const NB = { id: "so-nhieu-chu-so", title: "Số có nhiều chữ số", grade: 4, subject: "Toán", minutes: 15,
    passages: { d1: { title: "Thư viện trường", text: "Năm 2025, thư viện trường có 12 450 cuốn sách. Năm 2026, thư viện mua thêm 570 cuốn nên có 13 020 cuốn.\nMỗi tháng có khoảng 1 200 lượt mượn sách." } },
    questions: [
      { topic: "Số có nhiều chữ số", type: "mc", p: "d1", q: "Theo đoạn đọc, năm 2026 thư viện có bao nhiêu cuốn sách?", o: ["13 020", "12 450", "13 200", "1 302"], x: "Năm 2025 có 12 450 cuốn, mua thêm 570 cuốn: 12 450 + 570 = 13 020 (cuốn)." },
      { topic: "Nhân, chia với 10, 100, 1 000", type: "num", p: "d1", q: "Theo đoạn đọc, mỗi tháng có khoảng 1 200 lượt mượn sách. Hỏi 10 tháng có khoảng bao nhiêu lượt mượn sách?", ans: 12000, unit: "lượt", x: "1 200 × 10 = 12 000 (lượt)." },
      { topic: "Số có nhiều chữ số", type: "fill", q: "999 999 + 1 = ___", ans: ["1 000 000", "1000000"], x: "999 999 + 1 = 1 000 000 (một triệu)." },
      { topic: "Số có nhiều chữ số", type: "tf4", q: "Mỗi ý sau đúng hay sai?", o: ["987 650 < 1 020 304", "1 200 + 600 = 1 800", "2 450 − 1 800 = 560", "Làm tròn số 3 459 210 đến hàng trăm nghìn được 3 500 000"], a: [true, true, false, true],
        x: "987 650 có 6 chữ số, 1 020 304 có 7 chữ số nên 987 650 < 1 020 304. 1 200 + 600 = 1 800. 2 450 − 1 800 = 650, không phải 560. Chữ số hàng chục nghìn của 3 459 210 là 5 nên làm tròn lên: 3 500 000." },
      { topic: "Cộng, trừ các số đến 1 000 000", type: "match", q: "Nối mỗi phép tính với kết quả của nó.", l: ["1 200 + 600", "2 450 − 1 800", "125 × 8"], r: ["1 800", "650", "1 000", "1 080"], x: "1 200 + 600 = 1 800; 2 450 − 1 800 = 650; 125 × 8 = 1 000." },
      { topic: "Số có nhiều chữ số", type: "order", q: "Sắp xếp các số theo thứ tự từ bé đến lớn.", o: ["98 765", "987 650", "1 020 304", "1 200 000"], x: "98 765 < 987 650 < 1 020 304 < 1 200 000." },
      { topic: "Cộng, trừ các số đến 1 000 000", type: "essay", q: "Một cửa hàng có 2 450 kg khoai. Buổi sáng bán được 1 200 kg, buổi chiều bán được 600 kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam khoai?",
        rubric: [{ c: "Tính số khoai đã bán: 1 200 + 600 = 1 800 (kg)", p: 0.5 }, { c: "Tính số khoai còn lại: 2 450 − 1 800 = 650 (kg)", p: 0.5 }],
        x: "Số khoai đã bán: 1 200 + 600 = 1 800 (kg).\nSố khoai còn lại: 2 450 − 1 800 = 650 (kg).\nĐáp số: 650 kg." },
      { topic: "Số có nhiều chữ số", type: "mc", q: "So sánh 987 650 và 1 020 304.", o: ["987 650 < 1 020 304", "987 650 > 1 020 304", "987 650 = 1 020 304"], x: "987 650 có 6 chữ số, 1 020 304 có 7 chữ số. Số có ít chữ số hơn thì bé hơn. Vậy 987 650 < 1 020 304." }
    ] };
  // câu điền, câu trả lời bằng số của đề tự nhập: gõ đáp án có khoảng trắng không ngắt (chép từ chữ trên màn hình, bàn phím điện thoại)
  const NB_TYPED = { [flatQ(NB.questions[1].q)]: "12\u00a0000", [flatQ(NB.questions[2].q)]: "1\u00a0000\u00a0000" };
  const numc = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 });
  await localConfig(numc); watchOut(numc);
  const nump = await numc.newPage(); nump.on("pageerror", (e) => errs.push("pageerror số: " + e.message)); nump.on("console", (m) => { if (m.type() === "error") errs.push("console số: " + m.text()); });
  const nm = { problems: [], seen: 0, typed: [] };
  /* Số có nhóm hàng nghìn ("1 200", "1 020 304") đang hiện trong các phần tử root: còn khoảng trắng thường giữa hai nhóm, hoặc nằm trên
     hai dòng (các ô chữ của Range lệch nhau quá nửa dòng). Số trong <details> đang đóng không hiện nên không tính; chữ trong hình (svg)
     không xuống dòng và không qua nbNum nên bỏ qua. */
  const numCheck = async (label, root) => {
    const r = await nump.evaluate((root) => {
      const bad = [], re = /\d+(?:[ \u00a0]\d{3})+(?!\d)/g;
      let seen = 0;
      if (document.documentElement.scrollWidth > innerWidth) bad.push("tràn ngang: rộng " + document.documentElement.scrollWidth + "px");
      for (const el of document.querySelectorAll(root)) {
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n; (n = tw.nextNode());) if (!n.parentElement.closest("svg")) for (const m of n.textContent.matchAll(re)) {
          const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
          const rs = [...rg.getClientRects()].filter((x) => x.width > 0 && x.height > 0), tops = rs.map((x) => x.top);
          if (!rs.length) continue;
          seen++;
          if (m[0].includes(" ")) bad.push(`khoảng trắng thường: "${m[0]}"`);
          if (Math.max(...tops) - Math.min(...tops) > Math.min(...rs.map((x) => x.height)) / 2) bad.push(`hai dòng: "${m[0].replace(/\u00a0/g, " ")}"`);
        }
      }
      return { bad, seen };
    }, root || "#view");
    nm.seen += r.seen;
    r.bad.forEach((x) => nm.problems.push(`${label}: ${x}`));
  };
  // trả lời bất kì (thường là sai, để thấy đáp án và lời giải); typed: chữ gõ vào ô điền hoặc ô trả lời bằng số
  const answerAny = async (typed) => {
    if (await nump.$("#qzFill")) await nump.fill("#qzFill", typed || "1");
    else if (await nump.$("#qzNum")) await nump.fill("#qzNum", typed || "1");
    else if (await nump.$(".tf4")) { for (let k = 0; k < 4; k++) await nump.click(`.tf4 .opt[data-i="${k}"][data-v="1"]`); }
    else if (await nump.$(".mt-li")) { const n = (await nump.$$(".mt-li")).length; for (let k = 0; k < n; k++) { await nump.click(`.mt-li[data-i="${k}"]`); await nump.click(`.mt-ri >> nth=${k}`); } }
    else if (await nump.$(".ord-p")) { const n = (await nump.$$(".ord-p")).length; for (let k = 0; k < n; k++) await nump.click(".ord-p:not([hidden]) >> nth=0"); }
    else if (!(await nump.$("#qzEssay"))) await nump.click(".opts .opt >> nth=0");
  };
  const openAll = () => nump.evaluate(() => document.querySelectorAll("#view details").forEach((d) => (d.open = true)));
  // một lượt ôn luyện cả đề; câu đầu tiên có số lớn thì báo sai (Phiên R1)
  const playNum = async (id, typedFor) => {
    await nump.goto(BASE + "/#/home"); await nump.goto(BASE + "/#/quiz/" + id); await nump.waitForSelector("#qPractice"); await nump.click("#qPractice");
    for (let i = 1; i <= 40 && !(await nump.$(".score")); i++) {
      await numCheck(`${id}, câu ${i}`);
      const typed = typedFor && typedFor[flatQ(await nump.$eval(".qcard .qtext", (e) => e.textContent))];
      await answerAny(typed); await numCheck(`${id}, câu ${i}, đã trả lời`);
      await nump.click("#qzGo"); await numCheck(`${id}, câu ${i}, sau Kiểm tra`);
      if (typed) nm.typed.push(!!(await nump.$("#qzFb .fb.ok")));
      if (!nm.reported && (await nump.$eval(".qcard .qtext", (e) => /\d[ \u00a0]\d{3}/.test(e.textContent)))) {
        await nump.click(".rp-link"); await nump.click('.rsn .opt[data-r="wrong"]'); await nump.click(".report-box [type=submit]"); await nump.waitForSelector(".rp-done");
        nm.reported = id;
      }
      await nump.click("#qzGo");
    }
    await nump.waitForSelector(".score"); await openAll(); await numCheck(id + ", kết quả");
  };
  await nump.goto(BASE + "/"); await nump.click(`.tile[data-u="${ids.Bin}"]`); await nump.fill("#pinIn", PINS.Bin); await nump.waitForSelector("#today");
  await nump.evaluate((b) => Store.upsertBank(b), NB);
  // câu riêng của đề ngẫu nhiên Toán 4 cuối kì I (Phiên N1) thành một đề tự nhập
  const NUM_POOL = "toan4-ck1-ngau-nhien", NUM_POOL_OWN = "so-kho-ngau-nhien";
  nm.pool = await nump.evaluate(async ([pool, id]) => { await Store.loadBank(pool); const b = Store.bank(pool), qs = b.questions.filter((q) => q.src === pool);
    if (qs.length) Store.upsertBank({ id, title: "Câu riêng của " + b.title, grade: b.grade, subject: b.subject, questions: qs }); return qs.length; }, [NUM_POOL, NUM_POOL_OWN]);
  for (const id of NUM_BANKS.concat(nm.pool ? [NUM_POOL_OWN] : [])) await playNum(id);
  await playNum(NB.id, NB_TYPED);
  // đề tự nhập, làm như thi: bỏ qua mọi câu, trừ bài tự luận; màn kết quả có câu cần xem lại, bài làm, gợi ý và thang tự chấm
  await nump.goto(BASE + "/#/home"); await nump.goto(BASE + "/#/quiz/" + NB.id); await nump.waitForSelector("#qExam"); await nump.click("#qExam");
  for (let i = 0; i < 20 && !(await nump.$("#qzRecap, .score")); i++) {
    if (await nump.$("#qzEssay")) { await nump.fill("#qzEssay", "Số khoai đã bán: 1 200 + 600 = 1 800 (kg).\nSố khoai còn lại: 2 450 − 1 800 = 650 (kg)."); await nump.click("#qzGo"); }
    else await nump.click("#qzSkip");
  }
  await endRecap(nump); await nump.waitForSelector("#qzSelf .essay-done"); await openAll(); await numCheck(NB.id + ", kết quả làm như thi");
  nm.essay = await nump.$eval("#qzSelf .essay-done", (e) => e.textContent.includes("1\u00a0200 + 600 = 1\u00a0800"));
  // câu bị báo sai: bản chụp lưu giữ khoảng trắng thường; danh sách ở Quản trị → Dữ liệu hiện khoảng trắng không ngắt
  nm.saved = await nump.evaluate(() => { const r = Store.reports(); return r.length === 1 && /\d \d{3}/.test(r[0].qText) && !r[0].qText.includes("\u00a0"); });
  await nump.goto(BASE + "/#/account"); await nump.click("#logout"); await nump.waitForTimeout(200);
  await nump.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await nump.fill("#pinIn", PINS["Bố Minh"]); await nump.waitForTimeout(400);
  await nump.goto(BASE + "/#/admin/data"); await nump.waitForSelector("#reportsBox .rp-q2");
  const nSeen = nm.seen; await numCheck("Quản trị → Dữ liệu, câu bị báo", "#reportsBox .rp-q2"); nm.list = nm.seen - nSeen;
  await numc.close();
  console.log("số:", { seen: nm.seen, pool: nm.pool, typed: nm.typed, reported: nm.reported, essay: nm.essay, saved: nm.saved, list: nm.list }, "problems:", nm.problems.length, nm.problems.slice(0, 30));
  const numOK = !nm.problems.length && nm.seen > 600 && nm.pool > 0 && nm.typed.length === 2 && nm.typed.every(Boolean) && nm.reported === NUM_BANKS[0] && nm.essay && nm.saved && nm.list > 0;

  step("number inputs on phones: fraction button, negative and decimal fill answers (L29–L31)");
  /* Bàn phím số thập phân của iPhone không có "/" và "-" (Phiên 9h). Câu trả lời bằng số: nút "/" (#qzSlash, ≥ 44px) ngay sau nút ±
     ở mọi câu, ô vẫn inputmode="decimal"; đáp án phân số "a/b" chấm theo giá trị, phần đáp án hiện đúng "2/3" (L29). Câu điền có đáp
     án âm: ô không có inputmode="decimal", dưới câu có dòng nhắc số âm (L30). Câu điền số so theo giá trị: gõ dấu chấm hay dấu phẩy
     thập phân đều đúng, "2.5" không đúng với 25 (L31). Đề thử thêm vào danh mục lúc chạy (như pool giả ở bước K3); Na lớp 6 ôn luyện
     ở 360px sáng và tối. Lượt 1: câu "2/3" gõ 2, bấm "/", gõ 3 (dấu chỉ bằng nút; bấm "/" lần nữa không thêm), Kiểm tra: đúng; câu
     "-3/4" bấm ±, gõ 3, bấm "/", gõ 4: đúng; câu điền "-7" gõ "-7": đúng; câu điền "1,25" gõ "1.25": đúng; câu điền "25" gõ "2.5":
     sai; kết quả lưu 4/5. Lượt 2 ("Làm lại cả đề"): câu "2/3" gõ "0,67": sai, phần đáp án hiện "2/3"; còn lại bỏ qua; màn kết quả
     ghi đáp án "2/3", "-3/4". Mỗi màn hình kiểm tra 360px (audit). Quiz.TXT.en có đủ các khóa như cột vi, chữ mới không có chữ cái
     tiếng Việt. Ảnh sáng/tối ở tests/screenshots/l29-l31/ (bản ghép <tên>.jpg): so-phan-so, so-phan-so-sai, dien-so-am. */
  const OUTL29 = OUT + "l29-l31/"; fs.mkdirSync(OUTL29, { recursive: true });
  const L29_BANK = { id: "thu-o-so", title: "Toán 6 · Thử ô nhập số", grade: 6, subject: "Toán", minutes: 10, n: 5, file: "6-toan.js", note: "",
    questions: [
      { topic: "Phân số", type: "num", q: "Tính: 1/3 + 1/3 = ?", ans: "2/3", x: "1/3 + 1/3 = 2/3." },
      { topic: "Phân số", type: "num", q: "Tính: 1/4 − 1 = ?", ans: "-3/4", x: "1/4 − 1 = 1/4 − 4/4 = −3/4." },
      { topic: "Số nguyên", type: "fill", q: "(−3) + (−4) = ___", ans: ["-7"], x: "Cộng hai số nguyên âm: 3 + 4 = 7 rồi đặt dấu “−” trước kết quả: −7." },
      { topic: "Số thập phân", type: "fill", q: "1 250 g = ___ kg", ans: ["1,25"], x: "1 000 g = 1 kg, nên 1 250 g = 1,25 kg." },
      { topic: "Số tự nhiên", type: "fill", q: "5 × 5 = ___", ans: ["25"], x: "5 × 5 = 25." }
    ] };
  const L29_TYPE = { "-7": "-7", "1,25": "1.25", "25": "2.5" }; // câu điền: chữ gõ vào ô
  const L29_SHOTS = ["so-phan-so", "so-phan-so-sai", "dien-so-am"];
  const l29 = { problems: [], shots: [], runs: [] };
  { // bảng chữ: cột en đủ khóa như cột vi; chữ mới của Phiên 9h có ở cả hai cột, cột en không có chữ cái tiếng Việt
    const w = {}; require("vm").runInNewContext(fs.readFileSync(ROOT + "js/quiz.js", "utf8"), { window: w });
    const T = w.Quiz.TXT, keys = (o) => Object.keys(o).sort().join();
    l29.txt = keys(T.vi) === keys(T.en) && ["numSlash", "numHint", "negHint"].every((k) => typeof T.vi[k] === "string" && typeof T.en[k] === "string" && T.en[k] !== T.vi[k] && !CHU_VIET.test(T.en[k]));
  }
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L29: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console L29: " + m.text()); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => l29.problems.push(`L29 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTL29}${n}-${scheme}.png`, fullPage: true }); l29.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const cur = async () => { const t = await p.$eval(".qcard .qtext", (e) => e.textContent); return L29_BANK.questions.find((q) => flatQ(q.q) === flatQ(t)) || null; };
    // hàng ô số: nút ±, nút "/" rồi ô, cùng một hàng; hai nút cao ≥ 44px; ô vẫn mở bàn phím số thập phân
    const numRow = () => p.evaluate(() => {
      const s = document.querySelector("#qzSign"), sl = document.querySelector("#qzSlash"), i = document.querySelector("#qzNum"), box = (e) => e.getBoundingClientRect();
      return !!sl && s.nextElementSibling === sl && sl.nextElementSibling === i && box(s).height >= 44 && box(sl).height >= 44 && Math.abs(box(sl).top - box(s).top) < 1
        && sl.textContent === "/" && sl.getAttribute("aria-label") === "Thêm dấu phân số" && i.getAttribute("inputmode") === "decimal";
    });
    const val = () => p.inputValue("#qzNum"), focused = () => p.evaluate(() => (document.activeElement || {}).id);
    const r = { scheme, ok: {}, fill: {} };
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Na}"]`); await p.fill("#pinIn", "4444"); await p.waitForSelector("#today");
    await p.evaluate((b) => window.ONTAP_SEED_BANKS.push(b), L29_BANK);
    await p.goto(BASE + "/#/quiz/" + L29_BANK.id); await p.waitForSelector("#qPractice"); await p.click("#qPractice");
    // lượt 1
    for (let i = 0; i < 10 && !(await p.$(".score")); i++) {
      const q = await cur(), a = q && [].concat(q.ans)[0];
      if (!q) { l29.problems.push(`L29 · ${scheme}: không nhận ra câu ` + (await txt(".qcard .qtext"))); break; }
      await check("câu " + a);
      if (a === "2/3") {
        r.row = await numRow();
        await p.focus("#qzNum"); await p.keyboard.type("2"); await p.click("#qzSlash"); await p.keyboard.type("3");
        r.slash = (await val()) === "2/3" && (await focused()) === "qzNum";
        await p.click("#qzSlash"); r.once = (await val()) === "2/3" && (await focused()) === "qzNum"; // ô đã có "/": không thêm nữa
        await check("câu 2/3, đã gõ"); await snap("so-phan-so");
      } else if (a === "-3/4") {
        r.row2 = await numRow();
        await p.click("#qzSign"); await p.keyboard.type("3"); await p.click("#qzSlash"); await p.keyboard.type("4");
        r.neg = (await val()) === "-3/4";
      } else {
        r.fill[a] = await p.$eval("#qzFill", (e) => ({ mode: e.getAttribute("inputmode"), hint: [...e.closest(".qcard").querySelectorAll("p.small")].map((x) => x.textContent).join("|") }));
        await p.fill("#qzFill", L29_TYPE[a]);
        if (a === "-7") { await check("câu điền -7, đã gõ"); await snap("dien-so-am"); }
      }
      await p.click("#qzGo"); await check(`câu ${a} sau Kiểm tra`);
      r.ok[a] = !!(await p.$("#qzFb .fb.ok"));
      await p.click("#qzGo");
    }
    await p.waitForSelector(".score"); await check("kết quả lượt 1");
    r.saved = await p.evaluate((id) => { const x = Store.resultsFor(Store.sessionUser().id).find((y) => y.refId === id); return !!x && x.r === 4 && x.t === 5 && x.mode === "practice"; }, L29_BANK.id);
    // lượt 2: câu 2/3 gõ "0,67" → sai, phần đáp án hiện "2/3"; còn lại bỏ qua
    await p.click("#qzAgain"); await p.waitForSelector(".qcard");
    for (let i = 0; i < 10 && !(await p.$("#qzRecap, .score")); i++) {
      const q = await cur();
      if (q && q.ans === "2/3") {
        await p.fill("#qzNum", "0,67"); await p.click("#qzGo");
        r.wrong = await txt("#qzFb .fb.bad");
        await check("câu 2/3 gõ 0,67"); await snap("so-phan-so-sai");
        await p.click("#qzGo");
      } else await p.click("#qzSkip");
    }
    await endRecap(p); await p.waitForSelector(".score");
    r.review = await p.$$eval("#qzReview .rv-body > .small", (xs) => xs.map((x) => x.textContent.replace(/\s+/g, " ").trim()));
    await p.evaluate(() => document.querySelectorAll("#view details").forEach((d) => (d.open = true))); await check("kết quả lượt 2, mở câu cần xem lại");
    l29.runs.push(r);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/l29-l31/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of L29_SHOTS) {
      if (!l29.shots.includes(n + "-light") || !l29.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTL29}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTL29}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("L29–L31:", l29.runs, "txt:", l29.txt, "problems:", l29.problems);
  const l29OK = !l29.problems.length && l29.txt && l29.runs.length === 2
    && l29.runs.every((r) => r.row && r.row2 && r.slash && r.once && r.neg && r.ok["2/3"] && r.ok["-3/4"] && r.ok["-7"] && r.ok["1,25"] && r.ok["25"] === false
      && r.fill["-7"].mode === null && r.fill["-7"].hint === "Số âm: gõ dấu trừ phía trước, ví dụ -12."
      && r.fill["1,25"].mode === "decimal" && !r.fill["1,25"].hint && r.fill["25"].mode === "decimal" && !r.fill["25"].hint
      && r.saved && r.wrong === "Chưa đúng. Đáp án: 2/3" && r.review.includes("Đáp án: 2/3") && r.review.includes("Đáp án: -3/4"))
    && L29_SHOTS.every((n) => l29.shots.includes(n + "-light") && l29.shots.includes(n + "-dark"));

  step("scored exams: points per question and part (K5)");
  /* Đề tính điểm (Phiên K5): đề có pts trong danh mục, câu có pt (điểm tối đa) và part (tên phần); app không xáo thứ tự câu, vẫn xáo
     phương án; màn kết quả ghi điểm của đề (Quiz.grade), bảng theo phần, so với lần trước theo điểm; lưu r = điểm phần chấm tự động,
     t = 10. Hai đề thử thêm vào danh mục lúc chạy (addInitScript: mỗi lần tải trang data/banks/index.js gán ONTAP_SEED_BANKS thì
     thêm hai đề), Na lớp 6 ở 360px sáng và tối:
     - Toán (cấu trúc đề Toán tốt nghiệp: Phần I 12 câu nhiều lựa chọn 0,25 điểm, Phần II 4 câu đúng/sai 4 ý 1 điểm, Phần III 6 câu trả
       lời ngắn 0,5 điểm), làm như thi: câu hiện đúng thứ tự trong dữ liệu (Phần I → II → III), phương án trắc nghiệm được xáo; đúng
       10/12 câu, 4 câu đúng/sai đúng 4, 3, 2, 1 ý, 4/6 câu trả lời ngắn → "6,35/10" (cách chấm theo số câu cho 7,25), bảng theo phần
       2,5/3, 1,85/4, 2/3; câu cần xem lại ghi "được 0,5/1 điểm"; kết quả lưu 6,35/10. "Làm lại cả đề": sai một câu → "9,75/10",
       "Hơn lần trước 3,4 điểm (6,35/10)". Mở lại đề: thẻ "Lần trước: 9,75/10 điểm", dòng giới thiệu ghi cách chấm; tab Kết quả ghi
       "9,75/10 điểm", "6,35/10 điểm".
     - Tiếng Anh (tên chuẩn "Tiếng Anh 6 · Thi thử vào 10 · Đề 1" để màn làm đề dịch được tên kì thi thử: Part I 12 câu 0,5 điểm,
       Part II 2 câu đúng/sai 4 ý, Part III một câu tự luận 2 điểm; đề có tự luận nên danh mục ghi auto: 8, Phiên 9u, L47), làm như thi:
       điểm phần app chấm "6.35/8" kèm "Points on the auto-marked part…", lời khen theo 6,35/8 ("Good work, Na! Keep it up."), bảng theo
       phần, dòng tổng tạm tính chưa gồm phần tự luận ("Provisional total: 6.35/10 points…"); tự chấm đủ hai ý thì Part III thành 2/2 và
       tổng tạm tính 8.35/10; lưu 6,35/10 (không đổi); thẻ "Last time: 6.35/8 points on the auto-marked part"; mọi chữ trong #view,
       #toast không có chữ cái tiếng Việt.
     - Báo cáo tuần của Na (Bố Minh xem): mục Điểm theo môn ghi "2 đề tính điểm: 16,1/20 điểm" (Toán), "1 đề tính điểm: 6,35/8 điểm phần
       app chấm" (Tiếng Anh, L47), danh sách bài ghi "điểm" ("6,35/8 điểm" với dòng "phần app chấm"), dòng cuối nói đề tính điểm lấy điểm
       của đề, đề có tự luận chỉ tính phần app chấm. Bước L47 ngay sau bước này kiểm tra đề Ngữ văn thi thử có thật.
     Mỗi màn hình kiểm tra 360px (audit). Ảnh sáng/tối ở tests/screenshots/k5/ (bản ghép <tên>.jpg): ket-qua, lam-lai, mo-de,
     tieng-anh, bao-cao. */
  const OUTK5 = OUT + "k5/"; fs.mkdirSync(OUTK5, { recursive: true });
  const K5_P = ["Phần I. Trắc nghiệm nhiều lựa chọn", "Phần II. Trắc nghiệm đúng sai", "Phần III. Trả lời ngắn"];
  const K5_TF = (i, P) => ({ type: "tf4", o: [`${10 * i} chia hết cho 2`, `${10 * i} là số lẻ`, `${10 * i} chia hết cho 5`, `${10 * i} nhỏ hơn 5`], a: [true, false, true, false], pt: 1, part: P });
  const K5_BANK = { id: "thu-de-tinh-diem", title: "Toán 6 · Thử đề tính điểm", grade: 6, subject: "Toán", minutes: 90, n: 22, file: "6-toan.js", pts: 10, note: "",
    questions: [...Array(12)].map((_, i) => ({ topic: "Số tự nhiên", type: "mc", q: `Phần I, câu ${i + 1}: ${i + 1} + ${i + 1} = ?`, o: [0, 1, 2, 3].map((k) => String(2 * (i + 1) + k)), x: `${i + 1} + ${i + 1} = ${2 * (i + 1)}.`, pt: 0.25, part: K5_P[0] }))
      .concat([...Array(4)].map((_, i) => Object.assign({ topic: "Chia hết", q: `Phần II, câu ${i + 1}: Cho số ${10 * (i + 1)}. Mỗi ý sau đúng hay sai?`, x: `${10 * (i + 1)} có chữ số tận cùng là 0 nên chia hết cho 2 và 5.` }, K5_TF(i + 1, K5_P[1]))),
        [...Array(6)].map((_, i) => ({ topic: "Phép nhân", type: "num", q: `Phần III, câu ${i + 1}: ${i + 1} × 7 = ?`, ans: 7 * (i + 1), x: `${i + 1} × 7 = ${7 * (i + 1)}.`, pt: 0.5, part: K5_P[2] }))) };
  const K5_PE = ["Part I. Multiple choice", "Part II. True or false", "Part III. Writing"];
  const K5_EN = { id: "thu-ta6-tinh-diem", title: "Tiếng Anh 6 · Thi thử vào 10 · Đề 1", grade: 6, subject: "Tiếng Anh", minutes: 30, n: 15, file: "6-ta.js", pts: 10, auto: 8, note: "",
    questions: [...Array(12)].map((_, i) => ({ topic: "Vocabulary", type: "mc", q: `Part I, question ${i + 1}: Choose the word for number ${i + 1}.`, o: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"].slice(i, i + 4), x: `Number ${i + 1} is written as it is in the first option.`, pt: 0.5, part: K5_PE[0] }))
      .concat([1, 2].map((i) => ({ topic: "Reading", type: "tf4", q: `Part II, question ${i}: Mai is in class ${i + 5}A. She walks to school. Are these statements true or false?`, o: [`Mai is in class ${i + 5}A.`, "Mai goes to school by bus.", "Mai walks to school.", `Mai is in class ${i + 6}B.`], a: [true, false, true, false], x: "Read the text again.", pt: 1, part: K5_PE[1] })),
        [{ topic: "Writing", type: "essay", q: "Part III: Write three sentences about your school.", rubric: [{ c: "Writes three sentences about the school", p: 1 }, { c: "Uses correct spelling and grammar", p: 1 }], x: "My school is big. It has a library. I love my school.", pt: 2, part: K5_PE[2] }]) };
  const K5_SHOTS = ["ket-qua", "lam-lai", "mo-de", "tieng-anh", "bao-cao"];
  const k5 = { problems: [], shots: [], runs: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    await c.addInitScript((banks) => {
      let v; Object.defineProperty(window, "ONTAP_SEED_BANKS", { configurable: true, get: () => v, set: (x) => { v = x; if (Array.isArray(x)) x.push(...banks); } });
    }, [K5_BANK, K5_EN]);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror K5: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console K5: " + m.text()); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => k5.problems.push(`K5 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTK5}${n}-${scheme}.png`, fullPage: true }); k5.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const parts = () => p.$$eval("#qzParts .qz-part", (xs) => xs.map((x) => [...x.querySelectorAll("b, .small")].map((e) => e.textContent.replace(/\s+/g, " ").trim())));
    const saved = (id) => p.evaluate((id) => Store.resultsFor(Store.sessionUser().id).filter((y) => y.refId === id).map((y) => [y.r, y.t, y.mode]), id);
    const viet = () => p.evaluate((re) => { const r = new RegExp(re, "iu"); return ["#view", "#toast"].map((s) => document.querySelector(s)).filter((e) => e && !e.hidden).map((e) => e.innerText).join("\n").split("\n").filter((l) => r.test(l)); }, CHU_VIET.source);
    /* Làm như thi một lượt đề tính điểm: plan(i, q) → true (đúng), false (sai), số k (câu đúng/sai 4 ý: đúng k ý đầu). Ghi thứ tự câu
       đúng như dữ liệu và trắc nghiệm có phương án được xáo. */
    const play = async (bank, plan, tag) => {
      const out = { order: true, shuffled: false };
      await p.click("#qExam"); await p.waitForSelector(".qcard");
      for (let i = 0; i < bank.questions.length; i++) {
        const q = bank.questions[i], t = await p.$eval(".qcard .qtext", (e) => e.textContent);
        if (flatQ(t) !== flatQ(q.q)) { out.order = false; k5.problems.push(`K5 · ${scheme} · ${tag}: câu ${i + 1} là “${t.slice(0, 40)}”, cần “${q.q.slice(0, 40)}”`); break; }
        if (i === 0) await check(`${tag}, câu 1`);
        const want = plan(i, q);
        if (q.type === "mc") { const o = await p.$$eval(".opts .opt", (bs) => bs.map((b) => b.lastElementChild.textContent)); if (o.join("|") !== q.o.join("|")) out.shuffled = true; }
        if (q.type === "tf4") {
          if (i === 12 || i === bank.questions.length - 3) await check(`${tag}, câu đúng/sai 4 ý`);
          for (let k = 0; k < 4; k++) await p.click(`.tf4 .opt[data-i="${k}"][data-v="${(k < want) === q.a[k] ? 1 : 0}"]`);
          await p.click("#qzGo");
        } else if (q.type === "essay") { await p.fill("#qzEssay", "My school is big. It has a library. I love my school."); await p.click("#qzGo"); }
        else if (!(await answerOn(p, q, want))) { k5.problems.push(`K5 · ${scheme} · ${tag}: không trả lời được câu ${i + 1}`); break; }
      }
      await endRecap(p); await p.waitForSelector(".score");
      return out;
    };
    const r = { scheme };
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Na}"]`); await p.fill("#pinIn", "4444"); await p.waitForSelector("#today");
    // Toán, lượt 1: 6,35/10
    await p.goto(BASE + "/#/quiz/" + K5_BANK.id); await p.waitForSelector("#qExam");
    r.prev0 = !(await p.$("#qPrev"));
    r.p1 = await play(K5_BANK, (i) => (i < 12 ? i < 10 : i < 16 ? 4 - (i - 12) : i < 20), "Toán lượt 1");
    r.score1 = await txt(".score"); r.how = await txt("#qzScore .stack b"); r.parts1 = await parts(); r.total1 = !!(await p.$("#qzTotal"));
    r.sheet1 = await sheetOf(p); // bảng câu (UX11, X42)
    r.gotPts = await p.$$eval("#qzReview summary", (xs) => xs.map((x) => x.textContent.replace(/\s+/g, " ")).filter((s) => /được [\d,]+\/1 điểm/.test(s)).length);
    await check("Toán, kết quả lượt 1"); await snap("ket-qua");
    r.saved1 = JSON.stringify(await saved(K5_BANK.id));
    // lượt 2 ("Làm lại cả đề"): sai câu 12 → 9,75/10, hơn lần trước 3,4 điểm
    await p.click("#qzAgain"); await p.waitForSelector(".qcard");
    {
      const out = { order: true };
      for (let i = 0; i < K5_BANK.questions.length; i++) {
        const q = K5_BANK.questions[i], t = await p.$eval(".qcard .qtext", (e) => e.textContent);
        if (flatQ(t) !== flatQ(q.q)) { out.order = false; k5.problems.push(`K5 · ${scheme} · Toán lượt 2: câu ${i + 1} sai thứ tự`); break; }
        if (q.type === "tf4") { for (let k = 0; k < 4; k++) await p.click(`.tf4 .opt[data-i="${k}"][data-v="${q.a[k] ? 1 : 0}"]`); await p.click("#qzGo"); }
        else await answerOn(p, q, i !== 11);
      }
      await endRecap(p); await p.waitForSelector(".score"); r.p2 = out;
    }
    r.score2 = await txt(".score"); r.cmp2 = await txt("#qzCmp");
    await check("Toán, kết quả lượt 2"); await snap("lam-lai");
    r.saved2 = JSON.stringify(await saved(K5_BANK.id));
    // tab Kết quả ghi "điểm"; mở lại đề (từ tab đó: địa chỉ của đề vẫn là địa chỉ của màn kết quả vừa xong): thẻ "Lần trước" theo
    // điểm, dòng giới thiệu ghi cách chấm
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#view .list");
    r.list = await p.$$eval("#view .list .item", (xs, t) => xs.filter((x) => x.querySelector("b").textContent.replace(/\s+/g, " ") === t).map((x) => x.lastElementChild.textContent.trim()), K5_BANK.title);
    await p.goto(BASE + "/#/quiz/" + K5_BANK.id); await p.waitForSelector("#qExam");
    r.prev = await txt("#qPrev b"); r.intro = await txt(".hero p");
    await check("Toán, mở lại đề"); await snap("mo-de");
    // Tiếng Anh: 6.35/10, tổng tạm tính có phần tự luận tự chấm
    await p.goto(BASE + "/#/quiz/" + K5_EN.id); await p.waitForSelector("#qExam");
    r.p3 = await play(K5_EN, (i) => (i < 12 ? true : i === 12 ? 2 : 1), "Tiếng Anh");
    r.score3 = await txt(".score"); r.parts3 = await parts(); r.total3 = await txt("#qzTotal"); r.sheet3 = await sheetOf(p);
    r.how3 = await txt("#qzScore .stack b"); r.praise3 = await txt(".praise"); // L47: điểm phần app chấm, lời khen theo phần đó
    await check("Tiếng Anh, kết quả");
    await p.click('.rubric .opt[data-j="0"][data-v="1"]'); await p.click('.rubric .opt[data-j="1"][data-v="1"]');
    r.parts3b = await parts(); r.total3b = await txt("#qzTotal");
    await p.click("#qzSelfSave"); await p.waitForTimeout(200);
    r.viet = await viet();
    await check("Tiếng Anh, đã tự chấm"); await snap("tieng-anh");
    r.saved3 = JSON.stringify(await saved(K5_EN.id));
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
    await p.goto(BASE + "/#/quiz/" + K5_EN.id); await p.waitForSelector("#qExam");
    r.prevEn = await txt("#qPrev b"); r.introEn = await txt(".hero p"); r.h1En = await txt(".hero h1"); r.viet2 = await viet();
    // báo cáo tuần của Na (Bố Minh xem)
    await p.goto(BASE + "/#/account"); await p.waitForTimeout(200); if (await p.$("#switchWho, #logout")) { await p.click("#switchWho, #logout"); await p.waitForTimeout(200); }
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForTimeout(400);
    await p.goto(BASE + "/#/report/" + ids.Na); await p.waitForSelector("#rpSubjects");
    r.subs = await p.$$eval("#rpSubjects .rp-sub", (xs) => xs.map((x) => [x.querySelector("b").textContent.trim(), x.querySelector(":scope > .small").textContent.replace(/\s+/g, " ").trim()]));
    r.week = await p.$$eval("#view .sec .list .item", (xs) => xs.map((x) => x.lastElementChild.textContent.trim()));
    r.weekEn = await p.$$eval("#view .sec .list .item", (xs) => xs.filter((x) => /phần app chấm/.test(x.textContent)).map((x) => x.lastElementChild.textContent.trim())); // L47
    r.foot = await p.evaluate(() => [...document.querySelectorAll("#view p.small.muted")].map((e) => e.textContent).find((t) => /^Lập ngày/.test(t)) || "");
    await check("báo cáo tuần của Na"); await snap("bao-cao");
    k5.runs.push(r);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/k5/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of K5_SHOTS) {
      if (!k5.shots.includes(n + "-light") || !k5.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTK5}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTK5}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("K5:", JSON.stringify(k5.runs), "problems:", k5.problems);
  const K5_SUB = (r, name, s) => { const x = r.subs.find((y) => y[0] === name); return !!x && x[1].includes(s); };
  const k5Sheet = (sh, n, lab) => !!sh && sh.label === lab && sh.st.length === n && sh.st.split("x").length - 1 === sh.review && sh.after; // bảng câu (UX11, X42)
  const k5OK = !k5.problems.length && k5.runs.length === 2 && k5.runs.every((r) => k5Sheet(r.sheet1, K5_BANK.questions.length, "Bảng câu") && !r.sheet1.st.includes("d")
      && k5Sheet(r.sheet3, K5_EN.questions.length, "Answers") && r.sheet3.st.split("d").length - 1 === 1 && r.sheet3.key.includes("Self-marked (1)")
      && r.prev0 && r.p1.order && r.p1.shuffled && r.p2.order && r.p3.order && r.p3.shuffled
      && r.score1 === "6,35/10" && r.how === "Chấm theo điểm từng câu, từng phần như đề thi." && !r.total1 && r.gotPts >= 1
      && JSON.stringify(r.parts1) === JSON.stringify([[K5_P[0], "2,5/3"], [K5_P[1], "1,85/4"], [K5_P[2], "2/3"]])
      && r.saved1 === JSON.stringify([[6.35, 10, "exam"]]) && r.score2 === "9,75/10" && r.cmp2 === "Hơn lần trước 3,4 điểm (6,35/10)"
      && r.saved2 === JSON.stringify([[9.75, 10, "exam"], [6.35, 10, "exam"]]) && r.prev === "Lần trước: 9,75/10 điểm"
      && r.intro === `${K5_BANK.questions.length} câu · ${K5_BANK.minutes} phút · chấm thang 10 điểm như đề thật.` && r.list.join("|") === "9,75/10 điểm|6,35/10 điểm" // dòng tóm tắt (Phiên UX17)
      && r.score3 === "6.35/8" && r.how3 === "Points on the auto-marked part, scored like the real exam." && r.praise3 === "Good work, Na! Keep it up."
      && JSON.stringify(r.parts3) === JSON.stringify([[K5_PE[0], "6/6"], [K5_PE[1], "0.35/2"], [K5_PE[2], "0/2", "writing not self-checked yet"]])
      && r.total3 === "Provisional total: 6.35/10 points. Your writing is not self-checked yet."
      && JSON.stringify(r.parts3b[2]) === JSON.stringify([K5_PE[2], "2/2", "includes your self-checked writing"]) && r.total3b === "Provisional total, including your self-checked writing: 8.35/10 points."
      && r.saved3 === JSON.stringify([[8, 8, "self"], [6.35, 10, "exam"]]) && r.prevEn === "Last time: 6.35/8 points on the auto-marked part" && r.h1En === "English 6 · Mock Entrance Exam · Test 1"
      && r.introEn === `${K5_EN.questions.length} questions (1 self-check writing question) · ${K5_EN.minutes} minutes · marked out of 10 like the real exam.` && !r.viet.length && !r.viet2.length
      && r.week.includes("9,75/10 điểm") && r.week.includes("6,35/10 điểm") && r.foot.includes("đề tính điểm (đề thi thử) lấy điểm của đề")
      && r.weekEn.join("|") === "6,35/8 điểm" && r.foot.includes("đề có tự luận chỉ tính phần app chấm")
      && K5_SUB(r, "Toán", "2 đề tính điểm: 16,1/20 điểm") && K5_SUB(r, "Tiếng Anh", "1 đề tính điểm: 6,35/8 điểm phần app chấm"))
    && K5_SHOTS.every((n) => k5.shots.includes(n + "-light") && k5.shots.includes(n + "-dark"));

  step("scored exams with writing: app-marked part (L47)");
  /* Phiên 9u (L47; docs/SUA-LOI-CHAY-THU.md, mục 2): đề tính điểm có cả câu chấm tự động và câu tự luận (auto trong danh mục) lưu r = điểm
     phần app chấm, t = 10 như K5; app quy phần app chấm về thang của đề khi cộng (r × 10 / auto) và ghi điểm của một lần làm là "3/3 điểm
     phần app chấm". Đề thật "Ngữ văn 9 · Thi thử vào 10 · Đề 1" (app chấm 6 câu, 3 điểm; 4 câu tự luận, 7 điểm). Học sinh lớp 9 An thêm vào
     kho trong bước (con của Mẹ Bin, PIN 9999), bản lưu trên máy, 360px sáng và tối:
     - 6/11/2026 18:00 (ngày giả lập), ôn luyện, đúng hết câu chấm tự động, tự chấm "Đủ" mọi ý: lời khen "Xuất sắc, An!" (không là mức thấp
       nhất "Chưa sao…"), điểm to "3/3", dòng "Điểm phần app chấm, …", tổng tạm tính 10/10; kết quả lưu 3/10 (như K5) và 28/28 (tự chấm,
       phần tư điểm). Hôm nay "đề thi thử 10/10" (Phiên UX29, X96); nhóm "Thi tuyển sinh vào lớp 10" ở tab Bài ôn "Đã làm 1/N đề · đúng 100%" (kì chỉ có đề thi thử:
       "đề", Phiên UX22) và thẻ kì thi đó ở Lịch thi "Đã làm 1/N đề" (kì có chủ đề Ngữ văn: hai bên, không ghi tỉ lệ đúng, Phiên UX23b); tab Kết quả: điểm trung bình tháng 10, Ngữ văn 100%, dòng bài "Ngữ văn · phần app chấm" · "3/3 điểm" (phần tự chấm "7/7 điểm");
       mở lại đề: "Lần trước: 3/3 điểm phần app chấm". Mẹ Bin: thẻ của An "10" điểm hôm nay; báo cáo tuần: điểm TB 10, Ngữ văn 10/10 và "1 bài
       · 1 đề tính điểm: 3/3 điểm phần app chấm", gợi ý và tin nhắn không có "mới đúng", tin nhắn có "Điểm trung bình 10/10", dòng bài
       "3/3 điểm", dòng cuối nói đề có tự luận chỉ tính phần app chấm.
     - 7/11/2026 18:00, làm lại (ôn luyện), sai câu 1 (trắc nghiệm, 0,5 điểm), tự chấm đủ: "Giỏi lắm, An!", "2,5/3", "Kém lần trước 0,5 điểm
       phần app chấm (3/3)", tổng tạm tính 9,5/10; Hôm nay "đề thi thử 9,5/10"; nhóm "đúng 83%" (lần làm gần nhất), thẻ kì thi vẫn "Đã làm 1/N đề"; "Lần trước: 2,5/3 điểm
       phần app chấm"; tab Kết quả điểm trung bình tháng 9,25 ((10 + 8,33)/2), Ngữ văn 92%; thẻ của An "8,25" điểm hôm nay; báo cáo tuần điểm
       TB 9,25, "2 bài · 2 đề tính điểm: 5,5/6 điểm phần app chấm", tin nhắn "Điểm trung bình 9,25/10".
     audit ở mọi màn. Ảnh sáng/tối ở tests/screenshots/l47/ (bản ghép <tên>.jpg): ket-qua, hom-nay, ket-qua-tab, bao-cao, lam-lai; ảnh trước,
     sau ở docs/hinh-9u/. */
  const OUTL47 = OUT + "l47/"; fs.mkdirSync(OUTL47, { recursive: true });
  const L47_ID = "van9-vao10-de1", L47_SHOTS = ["ket-qua", "hom-nay", "ket-qua-tab", "bao-cao", "lam-lai"];
  const l47 = { problems: [], shots: [], runs: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L47: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console L47: " + m.text()); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => l47.problems.push(`L47 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await pinTabs(p, true); await p.screenshot({ path: `${OUTL47}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false); l47.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    // dòng bài của một danh sách kết quả: "<dòng nhạt bỏ lúc làm> = <điểm>" ("Ngữ văn · phần app chấm = 3/3 điểm"), xếp theo chữ
    const rows = (sel) => p.$$eval(sel, (xs) => xs.map((x) => x.querySelector(".muted").textContent.replace(/\s+/g, " ").trim().replace(/^[^·]*·\s*/, "") + " = " + x.lastElementChild.textContent.trim()).sort());
    const r = { scheme };
    await p.clock.install({ time: new Date("2026-11-06T18:00:00") });
    await p.goto(BASE + "/");
    const an = await p.evaluate(async (mom) => (await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A", parentIds: [mom] })).id, ids["Mẹ Bin"]);
    const signIn = async (id, pin, sel) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(sel); };
    await signIn(an, "9999", "#today");
    const Q = await p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, L47_ID);
    r.auto = Q.filter((q) => q.type !== "essay").reduce((a, q) => a + q.pt, 0);
    // một lượt ôn luyện cả đề, câu theo thứ tự của đề (đề tính điểm không xáo câu): câu chấm tự động trả lời theo dữ liệu (bad(i) → true:
    // cố ý sai), câu tự luận viết thử, "Xem gợi ý" rồi chọn "Đủ" ở mọi ý của thang chấm
    const play = async (bad, tag) => {
      await p.goto(BASE + "/#/quiz/" + L47_ID); await p.waitForSelector("#qPractice");
      await p.click("#qPractice"); await p.waitForSelector(".qcard");
      for (let i = 0; i < Q.length; i++) {
        const q = Q[i], t = await p.$eval(".qcard .qtext", (e) => e.textContent);
        if (flatQ(t) !== flatQ(q.q)) { l47.problems.push(`L47 · ${scheme} · ${tag}: câu ${i + 1} là “${t.slice(0, 40)}”, cần “${q.q.slice(0, 40)}”`); break; }
        if (!(await answerOn(p, q, !bad(i)))) { l47.problems.push(`L47 · ${scheme} · ${tag}: không trả lời được câu ${i + 1}`); break; }
        if (q.type === "essay") await p.$$eval("#qzFb .rb-b", (gs) => gs.forEach((g) => g.lastElementChild.click()));
        await p.click("#qzGo");
      }
      await endRecap(p); await p.waitForSelector(".score");
    };
    // các màn sau một lượt: Hôm nay, tab Bài ôn (nhóm thi vào 10), Lịch thi, tab Kết quả, mở lại đề; rồi Mẹ Bin: thẻ của An, báo cáo tuần
    const after = async (k, shots) => {
      const o = (r["l" + k] = {});
      await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
      o.today = await txt("#todayDone");
      await check(`Hôm nay, lượt ${k}`); if (shots) await snap("hom-nay");
      await p.goto(BASE + "/#/practice?cach=thi&ki=vao10-2027"); await p.waitForSelector('[data-grp="vao10-2027"]'); // tiến độ đề: bên "Làm đề như thi" (UX23a)
      o.grp = await txt('[data-grp="vao10-2027"] .prog-txt');
      await check(`tab Bài ôn, lượt ${k}`);
      await p.goto(BASE + "/#/calendar"); await p.waitForSelector('[data-ev="vao10-2027"]');
      o.cal = await txt('[data-ev="vao10-2027"] .ready');
      await check(`Lịch thi, lượt ${k}`);
      await p.goto(BASE + "/#/results"); await p.waitForSelector("#allResults");
      o.avg = await txt("#view .stats .stat:nth-child(2) b"); o.rows = await rows("#allResults .list .item");
      o.subj = await p.$$eval("#bySubject .ubreak > span", (xs) => xs.map((x) => x.textContent.trim()).join(" ")); // "Ngữ văn 100%"
      await check(`tab Kết quả, lượt ${k}`); if (shots) await snap("ket-qua-tab");
      await p.goto(BASE + "/#/quiz/" + L47_ID); await p.waitForSelector("#qPractice");
      o.prev = await txt("#qPrev b");
      await check(`mở lại đề, lượt ${k}`);
      await signIn(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
      o.kid = await p.$eval(`#kids a.kid[data-child="${an}"] .stats .stat:nth-child(2)`, (x) => [...x.children].map((e) => e.textContent.trim()).join(" ")); // "10 điểm hôm nay"
      await check(`Các con, lượt ${k}`);
      await p.goto(BASE + "/#/report/" + an); await p.waitForSelector("#rpMsg");
      o.rpAvg = await txt("#rpAvg"); o.msg = await p.$eval("#rpMsgText", (e) => e.textContent); o.tips = await txt("#rpTips ol");
      o.subs = await p.$$eval("#rpSubjects .rp-sub", (xs) => xs.map((x) => [x.querySelector("b").textContent.trim(), x.querySelector(".row b:last-child").textContent.replace(/\s+/g, " ").trim(), x.querySelector(":scope > .small").textContent.replace(/\s+/g, " ").trim()]));
      o.week = await rows("#view .sec .list .item");
      o.foot = await p.evaluate(() => [...document.querySelectorAll("#view p.small.muted")].map((e) => e.textContent.replace(/\s+/g, " ")).find((t) => /^Lập ngày/.test(t)) || "");
      await check(`báo cáo tuần, lượt ${k}`); if (shots) await snap("bao-cao");
    };
    // lượt 1 (6/11): đúng hết phần app chấm, tự chấm đủ
    await play(() => false, "lượt 1");
    r.praise1 = await txt(".praise"); r.score1 = await txt(".score"); r.how1 = await txt("#qzScore .stack b"); r.total1 = await txt("#qzTotal");
    r.saved1 = JSON.stringify(await p.evaluate((id) => Store.resultsFor(Store.sessionUser().id).filter((y) => y.refId === id).map((y) => [y.r, y.t, y.mode]).sort(), L47_ID));
    await check("kết quả lượt 1"); await snap("ket-qua");
    await after(1, true);
    // lượt 2 (7/11): làm lại, sai câu 1 (0,5 điểm)
    await p.clock.setSystemTime(new Date("2026-11-07T18:00:00"));
    await signIn(an, "9999", "#today");
    await play((i) => i === 0, "lượt 2");
    r.praise2 = await txt(".praise"); r.score2 = await txt(".score"); r.cmp2 = await txt("#qzCmp"); r.total2 = await txt("#qzTotal");
    await check("kết quả lượt 2"); await snap("lam-lai");
    await after(2, false);
    l47.runs.push(r);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/l47/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of L47_SHOTS) {
      if (!l47.shots.includes(n + "-light") || !l47.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTL47}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTL47}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("L47:", JSON.stringify(l47.runs), "problems:", l47.problems);
  const L47_ROWS = (o, want) => JSON.stringify(o.rows) === JSON.stringify(want.slice().sort());
  const l47OK = !l47.problems.length && l47.runs.length === 2 && l47.runs.every((r) => r.auto === 3
      && r.praise1 === "Xuất sắc, An!" && r.score1 === "3/3" && r.how1 === "Điểm phần app chấm, theo điểm từng câu như đề thi."
      && r.total1 === "Tổng tạm tính, gồm phần tự luận tự chấm: 10/10 điểm." && r.saved1 === JSON.stringify([[28, 28, "self"], [3, 10, "practice"]])
      && /^Hôm nay: 1 bài · đề thi thử 10\/10\./.test(r.l1.today) && /^Đã làm 1\/\d+ đề · đúng 100%$/.test(r.l1.grp) && /^Đã làm 1\/\d+ đề$/.test(r.l1.cal)
      && r.l1.avg === "10" && r.l1.subj === "Ngữ văn 100%" && L47_ROWS(r.l1, ["Ngữ văn · phần app chấm = 3/3 điểm", "Ngữ văn · tự luận tự chấm = 7/7 điểm"])
      && r.l1.prev === "Lần trước: 3/3 điểm phần app chấm" && r.l1.kid === "10 điểm hôm nay" && r.l1.rpAvg === "10"
      && r.l1.msg.includes("• Điểm trung bình 10/10 (tuần trước chưa làm bài).") && !/mới đúng/.test(r.l1.msg + r.l1.tips)
      && JSON.stringify(r.l1.subs) === JSON.stringify([["Ngữ văn", "10/10", "1 bài · 1 đề tính điểm: 3/3 điểm phần app chấm"]])
      && JSON.stringify(r.l1.week) === JSON.stringify(["Ngữ văn · phần app chấm = 3/3 điểm"]) && r.l1.foot.includes("đề có tự luận chỉ tính phần app chấm, đúng hết phần đó là 10 điểm")
      && r.praise2 === "Giỏi lắm, An!" && r.score2 === "2,5/3" && r.cmp2 === "Kém lần trước 0,5 điểm phần app chấm (3/3)" && r.total2 === "Tổng tạm tính, gồm phần tự luận tự chấm: 9,5/10 điểm."
      && /^Hôm nay: 1 bài · đề thi thử 9,5\/10\./.test(r.l2.today) && /^Đã làm 1\/\d+ đề · đúng 83%$/.test(r.l2.grp) && /^Đã làm 1\/\d+ đề$/.test(r.l2.cal)
      && r.l2.avg === "9,25" && r.l2.subj === "Ngữ văn 92%" && r.l2.prev === "Lần trước: 2,5/3 điểm phần app chấm" && r.l2.kid === "8,25 điểm hôm nay"
      && L47_ROWS(r.l2, ["Ngữ văn · phần app chấm = 2,5/3 điểm", "Ngữ văn · tự luận tự chấm = 7/7 điểm", "Ngữ văn · phần app chấm = 3/3 điểm", "Ngữ văn · tự luận tự chấm = 7/7 điểm"])
      && r.l2.rpAvg === "9,25" && r.l2.msg.includes("• Điểm trung bình 9,25/10 (tuần trước chưa làm bài).") && !/mới đúng/.test(r.l2.msg + r.l2.tips)
      && JSON.stringify(r.l2.subs) === JSON.stringify([["Ngữ văn", "9,25/10", "2 bài · 2 đề tính điểm: 5,5/6 điểm phần app chấm"]])
      && JSON.stringify(r.l2.week) === JSON.stringify(["Ngữ văn · phần app chấm = 2,5/3 điểm", "Ngữ văn · phần app chấm = 3/3 điểm"]))
    && L47_SHOTS.every((n) => l47.shots.includes(n + "-light") && l47.shots.includes(n + "-dark"));

  step("figures: no overlapping labels (L48)");
  /* Phiên 9v (L48; docs/SUA-LOI-CHAY-THU.md, mục 2): mọi hình SVG của đề có sẵn (câu của đề cố định, câu riêng của đề ngẫu nhiên, đoạn đọc;
     nạp bằng tests/nap-de.js; hình giống hệt nhau đo một lần) vẽ qua Quiz.svg, mỗi hình trong một ô .qfig rộng như ở 360px của trang app, đo
     sau document.fonts.ready (figOverlaps, chạy trong trang):
     - mỗi kí tự (trừ khoảng trắng) của mỗi thẻ <text> một hộp nét chữ: điểm đầu getStartPositionOfChar(i) của thẻ, cộng phần nét
       actualBoundingBoxLeft, Right, Ascent, Descent của measureText trên canvas với đúng font đã tính của phần tử chứa kí tự (thẻ text, hay
       tspan: kí tự của tspan tìm bằng getCharNumAtPosition); bốn góc đổi sang toạ độ của hình bằng getScreenCTM() (chữ trong <g transform>,
       thẻ có transform). Đo theo từng kí tự, không theo hộp của cả chuỗi: đuôi chữ g của “Nghìn thuê bao” không chạm số “980” ở câu 8 của
       diali12-gk2-de2;
     - báo hai kí tự của hai thẻ <text> khác nhau có hộp nét chồng nhau quá 0,5 đơn vị vẽ theo cả hai chiều, và chấm tròn (circle, bán kính
       ≤ 6) cách hộp nét của một kí tự chưa tới bán kính trừ 0,5;
     - Quiz.svg không vẽ được hình, hay chữ của thẻ khác số kí tự trình duyệt đếm (không biết kí tự nào ở đâu): báo “chưa đo được”, không bỏ
       qua lặng lẽ.
     Mỗi lỗi ghi mã đề, số câu (đề ngẫu nhiên: “câu riêng N”; đoạn đọc: “đoạn <mã>”) và chữ của hai nhãn. Tự thử: hai hình trước khi sửa
     (FIG_CU: biểu đồ kết hợp của diali12-gk2-de2 câu 20, hình bốn parabol của câu riêng 1 của toan9-ck2-ngau-nhien) bị báo đúng chỗ; một hình
     cố ý vẽ sai (FIG_SAI) bị báo đủ: hai số chồng nhau, chấm tròn trên số, chữ trong <g transform> chồng chữ ngoài, chữ có <tspan> chồng chữ
     khác, chữ xoay (transform của thẻ <text>) chồng chữ khác, chữ toán nghiêng 𝑥𝑦 chồng chữ khác; một hình đúng (FIG_DUNG, có chữ toán
     nghiêng 𝑥) không bị báo; một chuỗi không phải hình (FIG_HONG) bị báo “chưa đo được”. Hình mới của mọi môn được đo ở đây (CLAUDE.md,
     bước 4 của “Thêm đề có sẵn”). */
  const FIG_CU = ['<svg viewBox="0 0 320 252" width="320"><title>Biểu đồ: giá trị sản xuất công nghiệp của tỉnh B (cột) và tỉ trọng của tỉnh trong vùng (đường) các năm 2015, 2018, 2021, 2024</title><text x="8" y="22" font-size="15">Nghìn tỉ đồng</text><text x="312" y="22" text-anchor="end" font-size="15">%</text><line x1="52" y1="200" x2="268" y2="200" stroke="line" stroke-width="1"/><text x="46" y="205" text-anchor="end" font-size="15">0</text><text x="274" y="205" text-anchor="start" font-size="15">0</text><line x1="52" y1="168" x2="268" y2="168" stroke="line" stroke-width="1"/><text x="46" y="173" text-anchor="end" font-size="15">100</text><text x="274" y="173" text-anchor="start" font-size="15">4</text><line x1="52" y1="136" x2="268" y2="136" stroke="line" stroke-width="1"/><text x="46" y="141" text-anchor="end" font-size="15">200</text><text x="274" y="141" text-anchor="start" font-size="15">8</text><line x1="52" y1="104" x2="268" y2="104" stroke="line" stroke-width="1"/><text x="46" y="109" text-anchor="end" font-size="15">300</text><text x="274" y="109" text-anchor="start" font-size="15">12</text><line x1="52" y1="72" x2="268" y2="72" stroke="line" stroke-width="1"/><text x="46" y="77" text-anchor="end" font-size="15">400</text><text x="274" y="77" text-anchor="start" font-size="15">16</text><line x1="52" y1="40" x2="268" y2="40" stroke="line" stroke-width="1"/><text x="46" y="45" text-anchor="end" font-size="15">500</text><text x="274" y="45" text-anchor="start" font-size="15">20</text><rect x="64" y="142.4" width="30" height="57.6" fill="ok-soft" stroke="ok" stroke-width="1"/><text x="79" y="136.4" text-anchor="middle" font-size="15">180</text><text x="79" y="220" text-anchor="middle" font-size="15">2015</text><rect x="118" y="116.8" width="30" height="83.2" fill="ok-soft" stroke="ok" stroke-width="1"/><text x="133" y="110.8" text-anchor="middle" font-size="15">260</text><text x="133" y="220" text-anchor="middle" font-size="15">2018</text><rect x="172" y="84.8" width="30" height="115.2" fill="ok-soft" stroke="ok" stroke-width="1"/><text x="187" y="78.8" text-anchor="middle" font-size="15">360</text><text x="187" y="220" text-anchor="middle" font-size="15">2021</text><rect x="226" y="56" width="30" height="144" fill="ok-soft" stroke="ok" stroke-width="1"/><text x="241" y="50" text-anchor="middle" font-size="15">450</text><text x="241" y="220" text-anchor="middle" font-size="15">2024</text><polyline points="79,104 133,84 187,72 241,56" fill="none" stroke="bad" stroke-width="2.5"/><circle cx="79" cy="104" r="3.5" fill="bad"/><text x="79" y="96" text-anchor="middle" font-size="15">12</text><circle cx="133" cy="84" r="3.5" fill="bad"/><text x="133" y="76" text-anchor="middle" font-size="15">14,5</text><circle cx="187" cy="72" r="3.5" fill="bad"/><text x="187" y="64" text-anchor="middle" font-size="15">16</text><circle cx="241" cy="56" r="3.5" fill="bad"/><text x="241" y="48" text-anchor="middle" font-size="15">18</text><rect x="24" y="232" width="16" height="16" fill="ok-soft" stroke="ok" stroke-width="1"/><text x="48" y="245" font-size="15">Giá trị sản xuất</text><line x1="172" y1="240" x2="196" y2="240" stroke="bad" stroke-width="2.5"/><text x="202" y="245" font-size="15">Tỉ trọng</text></svg>', '<svg viewBox="0 0 320 292" width="320"><title>Bốn parabol (P₁), (P₂), (P₃), (P₄) trên lưới ô vuông, gốc toạ độ O</title><line x1="72" y1="24" x2="72" y2="266" stroke="line" stroke-width="1"/><line x1="94" y1="24" x2="94" y2="266" stroke="line" stroke-width="1"/><line x1="116" y1="24" x2="116" y2="266" stroke="line" stroke-width="1"/><line x1="138" y1="24" x2="138" y2="266" stroke="line" stroke-width="1"/><line x1="160" y1="24" x2="160" y2="266" stroke="line" stroke-width="1"/><line x1="182" y1="24" x2="182" y2="266" stroke="line" stroke-width="1"/><line x1="204" y1="24" x2="204" y2="266" stroke="line" stroke-width="1"/><line x1="226" y1="24" x2="226" y2="266" stroke="line" stroke-width="1"/><line x1="248" y1="24" x2="248" y2="266" stroke="line" stroke-width="1"/><line x1="72" y1="266" x2="248" y2="266" stroke="line" stroke-width="1"/><line x1="72" y1="244" x2="248" y2="244" stroke="line" stroke-width="1"/><line x1="72" y1="222" x2="248" y2="222" stroke="line" stroke-width="1"/><line x1="72" y1="200" x2="248" y2="200" stroke="line" stroke-width="1"/><line x1="72" y1="178" x2="248" y2="178" stroke="line" stroke-width="1"/><line x1="72" y1="156" x2="248" y2="156" stroke="line" stroke-width="1"/><line x1="72" y1="134" x2="248" y2="134" stroke="line" stroke-width="1"/><line x1="72" y1="112" x2="248" y2="112" stroke="line" stroke-width="1"/><line x1="72" y1="90" x2="248" y2="90" stroke="line" stroke-width="1"/><line x1="72" y1="68" x2="248" y2="68" stroke="line" stroke-width="1"/><line x1="72" y1="46" x2="248" y2="46" stroke="line" stroke-width="1"/><line x1="72" y1="24" x2="248" y2="24" stroke="line" stroke-width="1"/><line x1="66" y1="200" x2="262" y2="200" stroke-width="1.5"/><polygon points="269,200 260,196 260,204" fill="ink" stroke="none"/><line x1="160" y1="272" x2="160" y2="16" stroke-width="1.5"/><polygon points="160,9 156,18 164,18" fill="ink" stroke="none"/><text x="268" y="218" text-anchor="middle" font-style="italic">x</text><text x="172" y="18" text-anchor="middle" font-style="italic">y</text><text x="152" y="216" text-anchor="middle" font-style="italic">O</text><text x="69" y="216" text-anchor="middle" font-size="13">−4</text><text x="91" y="216" text-anchor="middle" font-size="13">−3</text><text x="113" y="194" text-anchor="middle" font-size="13">−2</text><text x="204" y="194" text-anchor="middle" font-size="13">2</text><text x="226" y="216" text-anchor="middle" font-size="13">3</text><text x="248" y="216" text-anchor="middle" font-size="13">4</text><text x="155" y="248.5" text-anchor="end" font-size="13">−2</text><text x="155" y="160.5" text-anchor="end" font-size="13">2</text><text x="155" y="116.5" text-anchor="end" font-size="13">4</text><text x="155" y="72.5" text-anchor="end" font-size="13">6</text><text x="155" y="28.5" text-anchor="end" font-size="13">8</text><polyline points="116,24 117.1,32.7 118.2,41.2 119.3,49.4 120.4,57.4 121.5,65.3 122.6,72.8 123.7,80.2 124.8,87.4 125.9,94.3 127,101 128.1,107.5 129.2,113.8 130.3,119.8 131.4,125.6 132.5,131.3 133.6,136.6 134.7,141.8 135.8,146.8 136.9,151.5 138,156 139.1,160.3 140.2,164.4 141.3,168.2 142.4,171.8 143.5,175.3 144.6,178.4 145.7,181.4 146.8,184.2 147.9,186.7 149,189 150.1,191.1 151.2,193 152.3,194.6 153.4,196 154.5,197.3 155.6,198.2 156.7,199 157.8,199.6 158.9,199.9 160,200 161.1,199.9 162.2,199.6 163.3,199 164.4,198.2 165.5,197.3 166.6,196 167.7,194.6 168.8,193 169.9,191.1 171,189 172.1,186.7 173.2,184.2 174.3,181.4 175.4,178.4 176.5,175.3 177.6,171.8 178.7,168.2 179.8,164.4 180.9,160.3 182,156 183.1,151.5 184.2,146.8 185.3,141.8 186.4,136.6 187.5,131.3 188.6,125.6 189.7,119.8 190.8,113.8 191.9,107.5 193,101 194.1,94.3 195.2,87.4 196.3,80.2 197.4,72.8 198.5,65.3 199.6,57.4 200.7,49.4 201.8,41.2 202.9,32.7 204,24" fill="none" stroke="acc" stroke-width="2.5"/><text x="180" y="30" text-anchor="middle" font-weight="700" fill="acc">(P₁)</text><polyline points="72,24 74.2,32.7 76.4,41.2 78.6,49.4 80.8,57.4 83,65.3 85.2,72.8 87.4,80.2 89.6,87.4 91.8,94.3 94,101 96.2,107.5 98.4,113.8 100.6,119.8 102.8,125.6 105,131.3 107.2,136.6 109.4,141.8 111.6,146.8 113.8,151.5 116,156 118.2,160.3 120.4,164.4 122.6,168.2 124.8,171.8 127,175.3 129.2,178.4 131.4,181.4 133.6,184.2 135.8,186.7 138,189 140.2,191.1 142.4,193 144.6,194.6 146.8,196 149,197.3 151.2,198.2 153.4,199 155.6,199.6 157.8,199.9 160,200 162.2,199.9 164.4,199.6 166.6,199 168.8,198.2 171,197.3 173.2,196 175.4,194.6 177.6,193 179.8,191.1 182,189 184.2,186.7 186.4,184.2 188.6,181.4 190.8,178.4 193,175.3 195.2,171.8 197.4,168.2 199.6,164.4 201.8,160.3 204,156 206.2,151.5 208.4,146.8 210.6,141.8 212.8,136.6 215,131.3 217.2,125.6 219.4,119.8 221.6,113.8 223.8,107.5 226,101 228.2,94.3 230.4,87.4 232.6,80.2 234.8,72.8 237,65.3 239.2,57.4 241.4,49.4 243.6,41.2 245.8,32.7 248,24" fill="none" stroke="acc" stroke-width="2.5"/><text x="242" y="16" text-anchor="middle" font-weight="700" fill="acc">(P₂)</text><polyline points="121.9,266 122.8,262.7 123.8,259.6 124.8,256.5 125.7,253.5 126.7,250.5 127.6,247.7 128.6,244.9 129.5,242.2 130.5,239.6 131.4,237.1 132.4,234.7 133.3,232.3 134.3,230.1 135.2,227.9 136.2,225.8 137.1,223.8 138.1,221.8 139,220 140,218.2 140.9,216.5 141.9,214.9 142.9,213.4 143.8,211.9 144.8,210.6 145.7,209.3 146.7,208.1 147.6,207 148.6,205.9 149.5,205 150.5,204.1 151.4,203.3 152.4,202.6 153.3,202 154.3,201.5 155.2,201 156.2,200.7 157.1,200.4 158.1,200.2 159,200 160,200 161,200 161.9,200.2 162.9,200.4 163.8,200.7 164.8,201 165.7,201.5 166.7,202 167.6,202.6 168.6,203.3 169.5,204.1 170.5,205 171.4,205.9 172.4,207 173.3,208.1 174.3,209.3 175.2,210.6 176.2,211.9 177.1,213.4 178.1,214.9 179.1,216.5 180,218.2 181,220 181.9,221.8 182.9,223.8 183.8,225.8 184.8,227.9 185.7,230.1 186.7,232.3 187.6,234.7 188.6,237.1 189.5,239.6 190.5,242.2 191.4,244.9 192.4,247.7 193.3,250.5 194.3,253.5 195.2,256.5 196.2,259.6 197.2,262.7 198.1,266" fill="none" stroke="acc" stroke-width="2.5"/><text x="121.9" y="284" text-anchor="middle" font-weight="700" fill="acc">(P₃)</text><polyline points="94,249.5 95.7,247.1 97.3,244.7 99,242.4 100.6,240.1 102.3,237.9 103.9,235.8 105.6,233.7 107.2,231.7 108.9,229.7 110.5,227.8 112.2,226 113.8,224.3 115.5,222.6 117.1,220.9 118.8,219.3 120.4,217.8 122.1,216.4 123.7,215 125.4,213.6 127,212.4 128.7,211.2 130.3,210 132,208.9 133.6,207.9 135.3,207 136.9,206.1 138.6,205.2 140.2,204.5 141.9,203.7 143.5,203.1 145.2,202.5 146.8,202 148.5,201.5 150.1,201.1 151.8,200.8 153.4,200.5 155.1,200.3 156.7,200.1 158.4,200 160,200 161.7,200 163.3,200.1 165,200.3 166.6,200.5 168.3,200.8 169.9,201.1 171.6,201.5 173.2,202 174.9,202.5 176.5,203.1 178.2,203.7 179.8,204.5 181.5,205.2 183.1,206.1 184.8,207 186.4,207.9 188.1,208.9 189.7,210 191.4,211.2 193,212.4 194.7,213.6 196.3,215 198,216.4 199.6,217.8 201.3,219.3 202.9,220.9 204.6,222.6 206.2,224.3 207.9,226 209.5,227.8 211.2,229.7 212.8,231.7 214.5,233.7 216.1,235.8 217.8,237.9 219.4,240.1 221.1,242.4 222.7,244.7 224.4,247.1 226,249.5" fill="none" stroke="acc" stroke-width="2.5"/><text x="244" y="253.5" text-anchor="middle" font-weight="700" fill="acc">(P₄)</text></svg>'];
  const FIG_SAI = '<svg viewBox="0 0 200 100"><text x="20" y="30" font-size="15">12</text><text x="26" y="34" font-size="15">34</text><circle cx="80" cy="25" r="4" fill="bad"/><text x="80" y="30" text-anchor="middle" font-size="15">56</text><g transform="translate(110 0)"><text x="0" y="60" font-size="15">AB</text></g><text x="116" y="62" font-size="15">C</text><text x="20" y="80" font-size="15">P<tspan font-size="10" dy="3">12</tspan></text><text x="31" y="84" font-size="15">x</text><text x="0" y="0" transform="translate(160 20) rotate(90)" font-size="15">ZZ</text><text x="163" y="34" font-size="15">W</text><text x="60" y="94" font-size="15">𝑥𝑦</text><text x="66" y="96" font-size="15">v</text></svg>';
  const FIG_HONG = "<p>không phải hình</p>"; // Quiz.svg không vẽ được: phải báo “chưa đo được”
  const FIG_DUNG = '<svg viewBox="0 0 200 60"><text x="10" y="30" font-size="15">ab</text><text x="60" y="30" font-size="15">cd</text><circle cx="120" cy="25" r="4" fill="bad"/><text x="140" y="30" font-size="15">ef</text><g transform="translate(0 20)"><text x="10" y="30" font-size="15">gh</text></g><text x="60" y="50" font-size="15">2𝑥 + 1</text></svg>';
  const figs = new Map(); // chuỗi SVG → các chỗ có hình đó
  for (const b of require("./nap-de.js").napDe()) {
    const own = b.pool ? (b.questions || []).filter((q) => q.src === b.id) : b.questions || [], add = (at, svg) => figs.set(svg, (figs.get(svg) || []).concat(at));
    own.forEach((q, i) => q.svg && add(`${b.id} ${b.pool ? "câu riêng" : "câu"} ${i + 1}`, q.svg));
    const used = b.pool ? new Set(own.map((q) => q.p).filter(Boolean)) : null; // đề ngẫu nhiên: đoạn đọc câu riêng dùng (đoạn của đề trong from đã có)
    Object.entries(b.passages || {}).forEach(([k, ps]) => ps && ps.svg && (!used || used.has(k)) && add(`${b.id} đoạn ${k}`, ps.svg));
  }
  const figOverlaps = (srcs) => (async () => {
    const wrap = document.createElement("div"); wrap.style.cssText = "position:absolute;left:16px;top:0;width:328px"; document.body.append(wrap);
    const roots = srcs.map((src) => { const r = Quiz.svg(src), d = document.createElement("div"); d.className = "qfig"; d.innerHTML = r.svg; wrap.append(d); return d.querySelector("svg"); });
    await document.fonts.ready;
    const cv = document.createElement("canvas").getContext("2d"), norm = (s) => s.replace(/[\n\r\t]/g, " ").replace(/ +/g, " ").trim(), n1 = (x) => String(+x.toFixed(1)).replace(".", ","); // số thập phân viết dấu phẩy
    const out = roots.map((svg) => {
      if (!svg) return ["chưa đo được: Quiz.svg không vẽ được hình"];
      const bad = [], R = svg.getScreenCTM().inverse(), toRoot = (el) => R.multiply(el.getScreenCTM()), boxes = [];
      svg.querySelectorAll("text").forEach((t, ti) => {
        const n = t.getNumberOfChars(), str = norm(t.textContent);
        if (!n) return;
        if (str.length !== n) { bad.push(`chưa đo được chữ “${str}” (trình duyệt đếm ${n} kí tự)`); return; }
        const own = Array(n).fill(t); // phần tử chứa từng kí tự (font của kí tự đó)
        t.querySelectorAll("tspan").forEach((ts) => { const k = ts.getNumberOfChars(); if (!k) return; const e = ts.getExtentOfChar(0), s = t.getCharNumAtPosition(new DOMPoint(e.x + e.width / 2, e.y + e.height / 2)); if (s < 0) bad.push(`chưa đo được chữ “${str}” (không tìm được kí tự của tspan)`); else for (let j = 0; j < k && s + j < n; j++) own[s + j] = ts; });
        const M = toRoot(t);
        for (let i = 0; i < n; i++) {
          // kí tự ngoài BMP (chữ toán nghiêng 𝑥…): trình duyệt đếm hai đơn vị, hai nửa chung một vị trí; đo cả cặp ở vị trí của nửa đầu
          const ch = /[\uD800-\uDBFF]/.test(str[i]) && /[\uDC00-\uDFFF]/.test(str[i + 1] || "") ? str.slice(i, i + 2) : str[i], at = i;
          if (ch.length === 2) i++;
          if (/\s/.test(ch)) continue;
          const cs = getComputedStyle(own[at]); cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          const m = cv.measureText(ch), p = t.getStartPositionOfChar(at), L = p.x - m.actualBoundingBoxLeft, Rr = p.x + m.actualBoundingBoxRight, T = p.y - m.actualBoundingBoxAscent, B = p.y + m.actualBoundingBoxDescent;
          const c = [[L, T], [Rr, T], [L, B], [Rr, B]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(M));
          boxes.push({ ti, txt: str, l: Math.min(...c.map((q) => q.x)), r: Math.max(...c.map((q) => q.x)), t: Math.min(...c.map((q) => q.y)), b: Math.max(...c.map((q) => q.y)) });
        }
      });
      const seen = new Set();
      for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
        const A = boxes[a], B = boxes[b], w = Math.min(A.r, B.r) - Math.max(A.l, B.l), h = Math.min(A.b, B.b) - Math.max(A.t, B.t);
        if (A.ti !== B.ti && w > 0.5 && h > 0.5 && !seen.has(A.ti + "|" + B.ti)) { seen.add(A.ti + "|" + B.ti); bad.push(`chữ đè lên nhau: “${A.txt}” và “${B.txt}” (chồng ${n1(w)} × ${n1(h)} đơn vị vẽ)`); }
      }
      svg.querySelectorAll("circle").forEach((ci) => {
        const M = toRoot(ci), o = new DOMPoint(ci.cx.baseVal.value, ci.cy.baseVal.value).matrixTransform(M), r = ci.r.baseVal.value * Math.sqrt(Math.abs(M.a * M.d - M.b * M.c)), hit = new Set();
        if (r > 6) return;
        boxes.forEach((B) => { if (!hit.has(B.ti) && Math.hypot(Math.max(B.l - o.x, 0, o.x - B.r), Math.max(B.t - o.y, 0, o.y - B.b)) < r - 0.5) { hit.add(B.ti); bad.push(`chấm tròn (${n1(o.x)}; ${n1(o.y)}) đè lên chữ “${B.txt}”`); } });
      });
      return bad;
    });
    wrap.remove();
    return out;
  })();
  const fig = { problems: [] };
  {
    const c = await newContext({ viewport: { width: 360, height: 740 } }); await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L48: " + e.message));
    await p.goto(BASE + "/"); await p.waitForFunction(() => !!window.Quiz);
    const list = [...figs.keys()], t0 = Date.now(), res = await p.evaluate(figOverlaps, list);
    fig.n = list.length; fig.places = [...figs.values()].reduce((a, x) => a + x.length, 0); fig.ms = Date.now() - t0;
    res.forEach((bad, i) => bad.forEach((x) => fig.problems.push(`${figs.get(list[i]).join(", ")}: ${x}`)));
    const [cu1, cu2, sai, dung, hong] = await p.evaluate(figOverlaps, FIG_CU.concat(FIG_SAI, FIG_DUNG, FIG_HONG));
    fig.self = { cu1, cu2, sai, dung, hong };
    await c.close();
  }
  console.log("L48:", JSON.stringify({ n: fig.n, places: fig.places, ms: fig.ms, self: fig.self }), "problems:", fig.problems);
  const figHas = (list, ...xs) => xs.every((x) => list.some((s) => s.startsWith(x)));
  const figOK = !fig.problems.length && fig.n >= 500 && fig.places >= fig.n
    && fig.self.cu1.length === 2 && figHas(fig.self.cu1, "chữ đè lên nhau: “450” và “18”", "chấm tròn (187; 72) đè lên chữ “360”")
    && fig.self.cu2.length === 1 && figHas(fig.self.cu2, "chữ đè lên nhau: “y” và “(P₁)”")
    && fig.self.sai.length === 6 && figHas(fig.self.sai, "chữ đè lên nhau: “𝑥𝑦” và “v”", "chữ đè lên nhau: “12” và “34”", "chấm tròn (80; 25) đè lên chữ “56”", "chữ đè lên nhau: “AB” và “C”", "chữ đè lên nhau: “P12” và “x”", "chữ đè lên nhau: “ZZ” và “W”")
    && !fig.self.dung.length && fig.self.hong.length === 1 && figHas(fig.self.hong, "chưa đo được: Quiz.svg không vẽ được hình");

  step("partition fills: contrast at least 3:1 (L51)");
  /* Phiên 9y (L51; docs/SUA-LOI-CHAY-THU.md, mục 2): ba hình chia phần mẫu (lớp 4: toan4-ck2-de1 câu 8, thanh sô-cô-la 9 phần tô 4; lớp 5:
     toan5-ck1-ngau-nhien câu riêng 3, ba hình chữ nhật 4 phần tô 11 phần; lớp 6: toan6-gk2-ngau-nhien câu riêng 11, hai hình chữ nhật tô
     5/8 và 3/4), nạp bằng tests/nap-de.js, vẽ qua Quiz.svg trong ô .qcard > .qfig như màn làm đề (rộng 328px = 360 − 2 × 16), 360px, sáng
     và tối. Mỗi hình, mỗi nhóm ô cùng cỡ có ô tô, ô không tô: màu đã vẽ của phần tô (fill, fill-opacity đã tính của ô, trộn lên màu nền đã
     tính của thẻ cha gần nhất có nền, tức nền của ô hình), phần không tô (nền đó) và nét kẻ (stroke, stroke-opacity trộn lên nền); đọc thêm
     điểm ảnh ở giữa một ô tô, một ô không tô trên ảnh chụp ô hình (lệch màu tính không quá 3 mỗi kênh). Tương phản phần tô/phần không tô,
     nét kẻ/phần tô, nét kẻ/phần không tô từ 3:1 trở lên. Hình trước khi sửa (phần tô acc-soft, dựng lại từ hình mới) đo cùng cách: phần
     tô/phần không tô dưới 1,3:1. Ảnh mỗi ô hình ở tests/screenshots/9y/<lớp>-<trước|sau>-<light|dark>.png, bản ghép truoc-sau.jpg (mỗi
     hàng một hình; cột trước, sau ở chế độ sáng rồi tối), chép sang docs/hinh-9y/. */
  const OUT9Y = OUT + "9y/"; fs.mkdirSync(OUT9Y, { recursive: true });
  const Y9 = [["toan4-ck2-de1", 8, "lop4", "Lớp 4"], ["toan5-ck1-ngau-nhien", 3, "lop5", "Lớp 5"], ["toan6-gk2-ngau-nhien", 11, "lop6", "Lớp 6"]];
  const y9 = { problems: [], rows: [] };
  {
    const all = require("./nap-de.js").napDe(), TO = 'fill="acc" fill-opacity="0.6"';
    const moi = Y9.map(([id, n]) => { const b = all.find((x) => x.id === id), own = b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions; return own[n - 1].svg; });
    const cu = moi.map((x) => x.split(TO).join('fill="acc-soft"'));
    moi.forEach((x, i) => { if (!x.includes(TO)) y9.problems.push(`${Y9[i][0]} câu ${Y9[i][1]}: chưa có phần tô ${TO}`); });
    // trong trang: mỗi hình một ô .qcard; trả về màu, tương phản và toạ độ giữa một ô tô, một ô không tô (so với góc trên trái của ô hình)
    const measure = (srcs) => {
      const wrap = document.createElement("div"); wrap.id = "y9"; wrap.style.cssText = "position:absolute;left:0;top:0;width:360px;box-sizing:border-box;padding:16px;display:flex;flex-direction:column;gap:12px;background:var(--bg);z-index:1000"; // trên thanh trên, thông báo của app
      document.body.append(wrap);
      const col = (v) => { const m = /rgba?\(([^)]*)\)/.exec(v || ""); if (!m) return null; const n = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat); return { c: n.slice(0, 3), a: n.length > 3 ? n[3] : 1 }; };
      const tron = (c, a, nen) => c.map((v, i) => a * v + (1 - a) * nen[i]);
      const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
      const nenCua = (el) => { for (let e = el.parentElement; e; e = e.parentElement) { const x = col(getComputedStyle(e).backgroundColor); if (x && x.a > 0) return x.c; } return [255, 255, 255]; };
      const mo = (el, prop) => { let a = +getComputedStyle(el)[prop]; for (let e = el; e && e.tagName.toLowerCase() !== "div"; e = e.parentElement) a *= +getComputedStyle(e).opacity; return a; };
      return srcs.map((src) => {
        const card = document.createElement("div"); card.className = "qcard"; card.innerHTML = `<div class="qfig">${Quiz.svg(src).svg}</div>`; wrap.append(card);
        const svg = card.querySelector("svg"), nen = nenCua(svg), cb = card.getBoundingClientRect(), nhom = new Map();
        if (!svg) return { loi: "Quiz.svg không vẽ được hình" };
        svg.querySelectorAll("rect").forEach((r) => { const k = r.getAttribute("width") + "×" + r.getAttribute("height"); nhom.set(k, (nhom.get(k) || []).concat([r])); });
        const giua = (r) => { const b = r.getBoundingClientRect(); return [b.left - cb.left + b.width / 2, b.top - cb.top + b.height / 2]; };
        const ra = [];
        nhom.forEach((G, k) => {
          const to = G.filter((r) => getComputedStyle(r).fill !== "none"), khong = G.filter((r) => getComputedStyle(r).fill === "none");
          if (!to.length || !khong.length) return;
          const f = col(getComputedStyle(to[0]).fill), st = col(getComputedStyle(to[0]).stroke);
          const mauTo = tron(f.c, f.a * mo(to[0], "fillOpacity"), nen), mauNet = tron(st.c, st.a * mo(to[0], "strokeOpacity"), nen), mauKhong = nen;
          ra.push({ k, to: to.length, khong: khong.length, mauTo: mauTo.map(Math.round), mauKhong, mauNet: mauNet.map(Math.round), toKhong: cr(mauTo, mauKhong), netTo: cr(mauNet, mauTo), netKhong: cr(mauNet, mauKhong), diemTo: giua(to[0]), diemKhong: giua(khong[0]) });
        });
        return { nen, nhom: ra };
      });
    };
    // đọc điểm ảnh của ảnh chụp (PNG, base64) tại các toạ độ CSS (nhân deviceScaleFactor)
    const pixels = ({ png, pts, dpr }) => new Promise((ok) => { const img = new Image(); img.onload = () => { const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height; const g = cv.getContext("2d"); g.drawImage(img, 0, 0); ok(pts.map(([x, y]) => [...g.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data].slice(0, 3))); }; img.src = "data:image/png;base64," + png; });
    const n2 = (x) => x.toFixed(2).replace(".", ",");
    for (const scheme of ["light", "dark"]) {
      const c = await newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme }); await localConfig(c); watchOut(c);
      const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror 9y: " + e.message));
      await p.goto(BASE + "/"); await p.waitForFunction(() => !!window.Quiz);
      const kq = await p.evaluate(measure, cu.concat(moi)), cards = p.locator("#y9 > .qcard");
      for (let i = 0; i < kq.length; i++) {
        const sau = i >= cu.length, j = i % cu.length, ten = `${Y9[j][2]}-${sau ? "sau" : "truoc"}-${scheme}`, r = kq[i];
        const png = await cards.nth(i).screenshot({ path: `${OUT9Y}${ten}.png` });
        if (r.loi || !r.nhom.length) { y9.problems.push(`${ten}: ${r.loi || "không có nhóm ô tô, ô không tô"}`); continue; }
        for (const g of r.nhom) {
          const [pTo, pKhong] = await p.evaluate(pixels, { png: png.toString("base64"), pts: [g.diemTo, g.diemKhong], dpr: 2 });
          const lech = (a, b) => Math.max(...a.map((v, k) => Math.abs(v - b[k])));
          if (lech(pTo, g.mauTo) > 3 || lech(pKhong, g.mauKhong) > 3) y9.problems.push(`${ten} (${g.k}): điểm ảnh ${pTo} / ${pKhong} khác màu tính ${g.mauTo} / ${g.mauKhong}`);
          y9.rows.push(`${ten} (${g.k}: ${g.to} tô, ${g.khong} không): tô ${g.mauTo} · nền ${g.mauKhong} · nét ${g.mauNet} → ${n2(g.toKhong)}:1, nét/tô ${n2(g.netTo)}:1, nét/nền ${n2(g.netKhong)}:1`);
          if (sau && (g.toKhong < 3 || g.netTo < 3 || g.netKhong < 3)) y9.problems.push(`${ten} (${g.k}): tương phản dưới 3:1 (tô/không tô ${n2(g.toKhong)}, nét/tô ${n2(g.netTo)}, nét/không tô ${n2(g.netKhong)})`);
          if (!sau && g.toKhong >= 1.3) y9.problems.push(`${ten} (${g.k}): hình trước khi sửa mà phần tô/phần không tô ${n2(g.toKhong)}:1, đo chưa đúng?`);
        }
      }
      await c.close();
    }
    // bản ghép: mỗi hàng một hình; cột trước, sau (sáng), trước, sau (tối)
    const gp = await browser.newPage({ viewport: { width: 1372, height: 400 }, deviceScaleFactor: 1 });
    const img = (n) => "data:image/png;base64," + fs.readFileSync(`${OUT9Y}${n}.png`).toString("base64");
    const o = (lop, ten, kieu, sc) => `<figure style="margin:0;display:flex;flex-direction:column;gap:4px"><figcaption style="font:600 15px sans-serif;color:#fff">${ten} · ${kieu === "truoc" ? "Trước" : "Sau"} · ${sc === "light" ? "sáng" : "tối"}</figcaption><img src="${img(`${lop}-${kieu}-${sc}`)}" width="328"></figure>`;
    await gp.setContent(`<body style="margin:0;padding:12px;background:#666;display:grid;grid-template-columns:repeat(4,auto);gap:12px;justify-content:start">${Y9.map(([, , lop, ten]) => ["light", "dark"].map((sc) => o(lop, ten, "truoc", sc) + o(lop, ten, "sau", sc)).join("")).join("")}</body>`);
    await gp.screenshot({ path: `${OUT9Y}truoc-sau.jpg`, fullPage: true, type: "jpeg", quality: 80 });
    await gp.close();
  }
  console.log("9y (L51):\n  " + y9.rows.join("\n  "), "\nproblems:", y9.problems);
  const fill9yOK = !y9.problems.length && y9.rows.length === 2 * 2 * 4; // 2 chế độ × (trước, sau) × 4 nhóm ô (lớp 4: 1, lớp 5: 1, lớp 6: 2)

  step("bank management: exam picker, bank list, import preview (UX7, X11–X13)");
  /* Phiên UX7 (docs/CAI-TIEN-UX-2X.md, mục 3): quản trị bản lưu trên máy (Bố Minh) ở 360px sáng/tối; mỗi lượt một context mới từ state
     (đề, kì thi lưu ở đây không sang các bước khác). Ảnh ở tests/screenshots/ux7/ (bản ghép <tên>.jpg; chép sang docs/hinh-ux7/).
     X11 Sửa kì thi: khối "Bộ ôn và đề cho kì này" có nhãn "N đã chọn"; kì thi lớp 4 (gk2-l4) chỉ hiện đề, bài ôn có khối của kì thi,
     số đề hiện ra bằng Store.banks(4); chọn thêm ô Lớp 6 thì thấy cả đề lớp 6. Kì thi ck1-l4 đã chọn sẵn một đề Ngữ văn 6 và bài ôn
     IOE 6 (khác khối): hai mục đó vẫn hiện; tìm "toan de 2" chỉ còn các đề Toán 4 có "Đề 2" (cộng đề khác khối không khớp thì ẩn),
     "Hiện cả đề của khối khác" thì thêm Toán 6; bỏ một đề, chọn một đề rồi Lưu: kì thi giữ đủ lựa chọn cũ, kể cả hai mục khác khối.
     X12 Ngân hàng đề: ngân hàng tự nhập đứng trước đề có sẵn và ghi kì thi đã gắn; đề có sẵn theo tab khối (Lớp 4 · N đề, Lớp 6 · N đề;
     mặc định lớp của học sinh đầu tiên), nhóm theo môn thu gọn; tìm "toan de 2" thì tab ghi số đề khớp, mở nhóm Toán; tab Lớp 6 ra Toán 6.
     X13 Nhập đề: một câu bị bỏ (dòng "Đáp số:" không phải số), một câu thiếu phần (mức độ sai), một đoạn đọc: thẻ của hai câu đó viền
     đỏ, lỗi ở trong thẻ; trắc nghiệm có lựa chọn đúng đánh dấu ✓, câu điền ghi đáp án nhận được; lọc "Cần sửa" chỉ còn hai thẻ; Lưu thì
     hỏi lại "1 câu sẽ không được lưu, 1 câu thiếu phần bị lỗi. Vẫn lưu?", "Sửa tiếp" đóng hộp và lọc thẻ cần sửa; ô "Gắn vào kì thi" chỉ
     có kì thi chưa qua của lớp 4 (không có mốc năm học); "Vẫn lưu" thì đề có 3 câu và đứng đầu danh sách đề của kì thi đã chọn. Đề mẫu
     ("Xem ví dụ", mọi dạng câu) không có thẻ lỗi, không có bộ lọc. */
  const OUTUX7 = OUT + "ux7/"; fs.mkdirSync(OUTUX7, { recursive: true });
  const ux7 = { problems: [], shots: [] };
  /* X34 (Phiên UX7b): trong một nhóm môn, đề có sẵn theo kì (Giữa kì I, Cuối kì I, Giữa kì II, Cuối năm), trong một kì Đề 1, Đề 2…
     rồi Đề trộn (đề ngẫu nhiên; thứ tự của Phiên UX22, tên hiển thị của Phiên UX23a); đề tự soạn (dòng ghi “· tự soạn”) sau đề có sẵn. inOrder(tên các
     dòng theo thứ tự trên màn). Nhóm môn theo lịch thi:
     lớp 4 Toán, Tiếng Việt, Tiếng Anh, Lịch sử và Địa lí, Khoa học, Tin học, Công nghệ (hai môn từ Phiên 9ad, L58); lớp 6 Toán, Ngữ văn,
     Tiếng Anh, KHTN, Lịch sử và Địa lí, GDCD, Tin học, Công nghệ; môn không có trong lịch (Thử nghiệm) cuối. */
  const TERMS7 = ["Giữa kì I", "Cuối kì I", "Giữa kì II", "Cuối năm"], SUBJ4 = "Toán,Tiếng Việt,Tiếng Anh,Lịch sử và Địa lí,Khoa học,Tin học,Công nghệ";
  // kì không có trong TERMS7 (đề thi thử vào 10 của lớp 9) đứng sau Cuối năm, như bankKey của js/app.js
  const orderKey = (t) => { const p = t.split(" · "), k = TERMS7.findIndex((m) => p.includes(m)); return /· tự soạn$/.test(t) ? [1, 0, 0, 0] : [0, k < 0 ? TERMS7.length : k, /· Đề trộn$/.test(t) ? 1 : 0, +((/· (?:Đề|Bài ôn) (\d+)$/.exec(t) || [])[1] || 0)]; };
  const inOrder = (titles) => titles.length > 0 && titles.every((t, i) => { if (!i) return true; const a = orderKey(titles[i - 1]), b = orderKey(t), j = a.findIndex((v, k) => v !== b[k]); return j < 0 || a[j] < b[j]; });
  const UX7_SRC = "# Phép cộng\n345 678 + 254 322 = ?\n* 600 000\n- 590 000\n- 599 990\n> Cộng từ phải sang trái, nhớ sang hàng bên trái.\n\n1 000 000 − 456 789 = [543211|543 211]\nMức: Rất khó\n\n"
    + "# Đo lường\nMột sợi dây dài 2 m, cắt đi 0,75 m. Đoạn còn lại dài bao nhiêu mét?\nĐáp số: một phẩy hai lăm m\n\n"
    + "# Đọc hiểu\nĐoạn đọc: Chú mèo con\nNhà Bin có một chú mèo con lông trắng muốt.\nHết đoạn\n\nChú mèo con có bộ lông màu gì?\n* Trắng\n- Đen\n- Vàng";
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX7: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX7: " + m.text()); });
    const r = (ux7[scheme] = {});
    const check7 = async (label) => (await p.evaluate(audit)).forEach((x) => ux7.problems.push(`UX7 · ${scheme} · ${label}: ${x}`));
    const snap7 = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUTUX7}${n}-${scheme}.png`, fullPage: true }); ux7.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const shown = (name) => p.$$eval(`#ePick .ck:not([hidden]) input[name=${name}]`, (i) => i.map((x) => x.value).sort().join());
    const picked = () => p.evaluate(() => ({ eb: [...document.querySelectorAll("#ePick input[name=eb]:checked")].map((x) => x.value).sort().join(), em: [...document.querySelectorAll("#ePick input[name=em]:checked")].map((x) => x.value).sort().join() }));
    await p.goto(BASE + "/");
    // kì thi ck1-l4 đã gắn sẵn một đề Ngữ văn 6 và bài ôn IOE 6 (khác khối)
    r.other = await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), ev = d.events.find((e) => e.id === "ck1-l4"), van6 = window.ONTAP_SEED_BANKS.find((b) => b.grade === 6 && b.subject === "Ngữ văn" && !b.pool).id;
      ev.banks = ev.banks.filter((x) => x !== van6).concat(van6); ev.modules = (ev.modules || []).filter((x) => x !== "ioe-6").concat("ioe-6");
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); return van6;
    });
    await p.reload(); await p.click(`.tile[data-u="${ids["Bố Minh"]}"]`); await p.fill("#pinIn", PINS["Bố Minh"]); await p.waitForSelector(".tabs");
    // X11: kì thi chỉ của lớp 4
    await p.goto(BASE + "/#/admin/event/gk2-l4"); await p.waitForSelector("#ePick");
    r.only4 = await p.evaluate(() => { const e = Store.event("gk2-l4"), ck = document.querySelectorAll("#ePick input:checked").length;
      return { grades: e.grades.join(), want: Store.banks(4).map((b) => b.id).sort().join(), wantM: window.ONTAP_MODULES.filter((m) => m.grade === 4).map((m) => m.id).sort().join(), n: document.querySelector("#ePickN").textContent, ck, mine: e.banks.length + e.modules.length,
        head: document.querySelector("#ePickH").textContent, scope: document.querySelector("#ePickScope").textContent, all: document.querySelector("#eAll").textContent,
        rows: [...document.querySelectorAll("#ePick .ck")].filter((x) => x.offsetParent).every((x) => x.getBoundingClientRect().height >= 44), find: document.querySelector("#eFind").placeholder }; });
    r.only4.eb = await shown("eb"); r.only4.em = await shown("em");
    await p.check('input[name=eg][value="6"]');
    r.only4.with6 = (await shown("eb")) === (await p.evaluate(() => Store.banks().filter((b) => b.grade === 4 || b.grade === 6).map((b) => b.id).sort().join()));
    // X34: các nhóm đang hiện, mỗi nhóm [tên môn, tên các dòng đang hiện]
    const pickRows = () => p.$$eval("#ePick .pk-g", (d) => d.filter((x) => !x.hidden).map((x) => { const ck = [...x.querySelectorAll(".ck")].filter((c) => !c.hidden);
      return [x.querySelector("b").textContent, ck.map((c) => c.textContent.replace(/\s+/g, " ").trim()), ck.map((c) => +c.dataset.g)]; }));
    r.only4.rows6 = await pickRows(); // gk2-l4 có cả lớp 6: mục của khối kì thi (lớp 4) trước mục lớp 6 trong mỗi nhóm
    // X34: kì thi giữa kì I lớp 4 (môn thi Toán, Tiếng Việt): nhóm "Bộ ôn", Toán, Tiếng Việt đứng đầu, rồi các môn khác theo lịch thi lớp 4
    await p.goto(BASE + "/#/admin/event/gk1-l4"); await p.waitForSelector("#ePick");
    r.order = { subj: await p.evaluate(() => Store.event("gk1-l4").subjects.join()), gk1: (await pickRows()).map(([g]) => g).join() };
    // X11: kì thi có lựa chọn khác khối, tìm, hiện cả khối khác, lưu
    await p.goto(BASE + "/#/admin/event/ck1-l4"); await p.waitForSelector("#ePick");
    const before = await picked();
    // X33 (Phiên UX7b): dòng khối đang hiện là #ePickScope, hiện ra (cao hơn 0); ô Phạm vi kiến thức giữ id eScope, Lưu đọc ô đó
    const scopeLine = () => p.$eval("#ePickScope", (x) => ({ t: x.textContent, h: x.getBoundingClientRect().height }));
    before.scope = await p.evaluate(() => [Store.event("ck1-l4").scope, document.querySelector("#eScope").tagName, document.querySelector("#eScope").value, document.querySelector("#eScope").textContent].join("|"));
    r.keep = { n: await txt("#ePickN"), ck: before, van6: (await shown("eb")).split(",").includes(r.other), ioe6: (await shown("em")).split(",").includes("ioe-6"), scope: await scopeLine(),
      groups: await p.$$eval("#ePick .pk-g", (d) => d.map((x) => (x.hidden ? "-" : x.open ? "+" : "") + x.querySelector("b").textContent + " " + x.querySelector(".pk-n").textContent).join("|")), rows: await pickRows(),
      gaps: await p.$$eval("#ePick .pk-g:not([hidden])", (d) => [...new Set(d.slice(1).map((x, i) => Math.round(x.getBoundingClientRect().top - d[i].getBoundingClientRect().bottom)))].join()) }; // X35: khoảng cách các thẻ môn ở Sửa kì thi
    await check7("sửa kì thi"); await snap7("sua-ki-thi");
    await p.fill("#eFind", "toan de 2");
    const de2 = (gs) => p.evaluate((gs) => Store.banks().filter((b) => gs.includes(b.grade) && b.subject === "Toán" && / · Đề 2$/.test(b.title)).map((b) => b.id).sort().join(), gs);
    r.find = { eb: await shown("eb"), want: await de2([4]), em: await shown("em"), n: await txt("#ePickN") };
    await check7("sửa kì thi, tìm"); await snap7("sua-ki-thi-tim");
    await p.click("#eAll");
    // “Hiện cả đề của khối khác” hiện đề của mọi khối có trong danh mục, kể cả khối chưa bật (đề lớp 9 từ Phiên N9-ck1-toan): tính từ danh mục
    r.find.all = { eb: await shown("eb"), want: await de2(await p.evaluate(() => [...new Set(Store.banks().map((b) => b.grade))])), link: await txt("#eAll"), scope: await txt("#ePickScope") };
    await p.click("#eAll"); await p.fill("#eFind", "");
    r.find.back = (await shown("eb")).split(",").length;
    await p.uncheck('input[name=eg][value="4"]'); r.find.none = await scopeLine(); // bỏ ô Lớp 4: dòng nhắc chọn khối
    await p.check('input[name=eg][value="4"]'); r.find.again = await scopeLine();
    // bỏ một đề Toán 4 đã chọn, chọn một đề Toán 4 chưa chọn
    const flip = await p.evaluate(() => { const ins = [...document.querySelectorAll("#ePick .ck:not([hidden]) input[name=eb]")].filter((i) => /^Toán 4\s/.test(i.parentElement.textContent)); // nb(): khoảng trắng trước "·" là U+00A0
      return { off: (ins.find((i) => i.checked) || {}).value, on: (ins.find((i) => !i.checked) || {}).value }; });
    await p.click(`#ePick input[value="${flip.off}"]`); await p.click(`#ePick input[value="${flip.on}"]`);
    r.keep.n2 = await txt("#ePickN");
    await p.click("#eForm [type=submit]"); await p.waitForFunction(() => location.hash === "#/admin/events");
    const after = await p.evaluate(() => { const e = Store.event("ck1-l4"); return { eb: e.banks.slice().sort().join(), em: e.modules.slice().sort().join(), scope: e.scope }; });
    r.keep.saved = after.em === before.em && after.eb === before.eb.split(",").filter((x) => x !== flip.off).concat(flip.on).sort().join() && after.eb.includes(r.other) && after.em.includes("ioe-6") && !!flip.off && !!flip.on;
    r.keep.scopeSaved = before.scope === `${after.scope}|INPUT|${after.scope}|` && after.scope.length > 10; // ô Phạm vi kiến thức không có chữ ghi nhầm vào, Lưu giữ nguyên
    // X12: tab Ngân hàng đề
    await p.goto(BASE + "/#/admin/banks"); await p.waitForSelector("#seedBanks");
    r.list = await p.evaluate(() => { const seed = window.ONTAP_SEED_BANKS, act = window.ONTAP_GRADES.filter((g) => g.active).map((g) => g.grade), mine = document.querySelector("#myBanks");
      return { first: !!(mine.compareDocumentPosition(document.querySelector("#seedBanks")) & Node.DOCUMENT_POSITION_FOLLOWING), mine: mine.textContent.replace(/\s+/g, " ").trim(),
        tabs: [...document.querySelectorAll("#seedBanks .tabs button")].map((b) => b.textContent + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join(),
        wantTabs: act.map((g, i) => `Lớp ${g} · ${seed.filter((b) => b.grade === g).length} đề` + (i ? "" : "*")).join(),
        groups: [...document.querySelectorAll('.sb-g[data-sg="4"] .grp')].map((d) => d.querySelector("b").textContent + (d.open ? "+" : "")).join(),
        groups6: [...document.querySelectorAll('.sb-g[data-sg="6"] .grp')].map((d) => d.querySelector("b").textContent).join(),
        lists: [...document.querySelectorAll(".sb-g .grp")].map((d) => [...d.querySelectorAll("a.item b")].map((x) => x.textContent.replace(/\s+/g, " "))), // X34: tên đề trong từng nhóm, theo thứ tự trên màn
        gaps: (() => { const d = [...document.querySelectorAll(".sb-g:not([hidden]) > .grp")]; return d.slice(1).map((x, i) => Math.round(x.getBoundingClientRect().top - d[i].getBoundingClientRect().bottom)).join(); })(), // X35: thẻ môn cách nhau 10px
        rows: document.querySelectorAll("#seedBanks a.item").length, wantRows: seed.filter((b) => act.includes(b.grade)).length }; });
    await check7("ngân hàng đề"); await snap7("ngan-hang-de");
    await p.fill("#seedFind", "toan de 2");
    const visTitles = () => p.$$eval(".sb-g:not([hidden]) a.item:not([hidden]) b", (b) => b.map((x) => x.textContent.replace(/\s+/g, " ")).sort().join());
    // dòng đề ghi tên hiển thị (Phiên UX23a: "… · Đề 2", đề ngẫu nhiên "… · Đề trộn"); tìm theo tên trong danh mục ("toan de 2") hay tên
    // hiển thị của đề ngẫu nhiên ("toan de tron") đều ra
    const de2T = (g) => p.evaluate((g) => Store.banks(g).filter((b) => b.seed && b.subject === "Toán" && / · Đề 2$/.test(b.title)).map((b) => Quiz.title(b, "vi")).sort().join(), g);
    const mixT = (g) => p.evaluate((g) => Store.banks(g).filter((b) => b.seed && b.pool && b.subject === "Toán").map((b) => Quiz.title(b, "vi")).sort().join(), g);
    r.list.find4 = { got: await visTitles(), want: await de2T(4), wantMix: await mixT(4), tabs: await p.$$eval("#seedBanks .tabs button", (b) => b.map((x) => x.textContent).join()), open: await p.$$eval('.sb-g[data-sg="4"] .grp:not([hidden])', (d) => d.map((x) => x.querySelector("b").textContent + (x.open ? "+" : "")).join()) };
    await check7("ngân hàng đề, tìm"); await snap7("ngan-hang-de-tim");
    await p.fill("#seedFind", "toan de tron"); r.list.find4.mix = await visTitles(); await p.fill("#seedFind", "toan de 2");
    await p.click('#seedBanks .tabs [data-sg="6"]');
    r.list.find6 = { got: await visTitles(), want: await de2T(6) };
    // X13: nhập đề có lỗi
    await p.goto(BASE + "/#/admin/bank/new"); await p.waitForSelector("#bForm");
    await p.fill("#bTitle", "Ôn tổng hợp · tuần 7"); await p.selectOption("#bGrade", "4"); await p.fill("#bSubj", "Toán");
    r.evOpts = await p.evaluate(() => { const v = [...document.querySelectorAll("#bEvent option")].map((o) => o.value), today = new Date().toISOString().slice(0, 10);
      return { first: v[0], n: v.length, ok: v.slice(1).every((id) => { const e = Store.event(id); return e && e.grades.includes(4) && e.kind !== "moc" && (!e.end || e.end >= today); }), gk1: v.includes("gk1-l4"), label: (document.querySelector('#bEvent option[value="gk1-l4"]') || {}).textContent }; });
    await p.fill("#bSrc", UX7_SRC); await p.click("#bCheck");
    r.prev = await p.evaluate(() => { const t = (s) => (document.querySelector(s) || { textContent: "" }).textContent.replace(/\s+/g, " ").trim();
      return { res: t("#bRes"), cards: [...document.querySelectorAll(".pv-card")].map((x) => x.id + (x.hasAttribute("data-bad") ? "!" : "")).join(), filter: t("#bPrev .tabs"),
        pv2: t("#pv2 .fb.bad"), pv3: { tag: t("#pv3 .tag.bad"), src: t("#pv3 .pv-src"), err: t("#pv3 .fb.bad"), head: t("#pv3 .label") },
        right: [...document.querySelectorAll("#pv1 .pv-opts li.right")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).join("|"), fill: t("#pv2 .pv-ans"), psg: t("#pvd1 .pv-head"), check: t("#bCheck") }; });
    await check7("nhập đề có lỗi"); await snap7("nhap-de-loi");
    await p.click('[data-pf="bad"]');
    r.prev.onlyBad = await p.$$eval(".pv-card", (c) => c.filter((x) => !x.hidden).map((x) => x.id).join());
    await p.click('[data-pf="all"]');
    await p.selectOption("#bEvent", "gk1-l4");
    await p.click("#bForm [type=submit]"); await p.waitForSelector("#bAskBox");
    r.ask = await txt("#bAskBox");
    await check7("nhập đề, hỏi lại"); await snap7("nhap-de-hoi-lai");
    await p.click("#bAskNo");
    r.askNo = { box: !(await p.$("#bAskBox")), bad: await p.$eval('[data-pf="bad"]', (b) => b.getAttribute("aria-pressed")), shown: await p.$$eval(".pv-card", (c) => c.filter((x) => !x.hidden).map((x) => x.id).join()), saved: await p.evaluate(() => Store.banks().filter((b) => !b.seed).length) };
    await p.click("#bForm [type=submit]"); await p.click("#bAskYes"); await p.waitForSelector("#myBanks");
    r.saved = await p.evaluate(() => { const b = Store.banks().find((x) => x.title === "Ôn tổng hợp · tuần 7"), e = Store.event("gk1-l4");
      return { hash: location.hash, toast: document.querySelector("#toast").textContent, n: b && b.questions.length, lv: b && b.questions.map((q) => q.lv || 0).join(), first: !!b && e.banks[0] === b.id, once: !!b && e.banks.filter((x) => x === b.id).length === 1,
        row: [...document.querySelectorAll("#myBanks .item")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).find((x) => /tuần 7/.test(x)) || "" }; });
    await check7("ngân hàng đề sau khi lưu"); await snap7("ngan-hang-de-sau-khi-luu");
    // đề mẫu: mọi dạng câu, không lỗi
    await p.goto(BASE + "/#/admin/bank/new"); await p.waitForSelector("#bForm"); await p.click("#bSample");
    r.sample = await p.evaluate(() => ({ cards: document.querySelectorAll(".pv-card").length, bad: document.querySelectorAll(".pv-card[data-bad]").length, filter: !!document.querySelector("#bPrev .tabs"),
      types: [...document.querySelectorAll(".pv-card .pv-head .tag")].map((x) => x.textContent).join(), right: document.querySelectorAll(".pv-opts li.right").length, svgless: !document.querySelector(".pv-card .qfig svg script") }));
    await check7("nhập đề, xem trước đề mẫu"); await snap7("nhap-de-xem-truoc");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux7/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux7.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX7}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX7}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX7:", JSON.stringify(ux7.light), "dark:", JSON.stringify(ux7.dark), "problems:", ux7.problems);
  const ux7OK = !ux7.problems.length && ["light", "dark"].every((sc) => { const r = ux7[sc];
    return r.only4.grades === "4" && r.only4.eb === r.only4.want && r.only4.em === r.only4.wantM && r.only4.n === r.only4.ck + " đã chọn" && r.only4.ck === r.only4.mine && r.only4.head === "Bộ ôn và đề cho kì này"
      && r.only4.scope === "Đang hiện bộ ôn và đề của Lớp 4, khối của kì thi này." && r.only4.all === "Hiện cả đề của khối khác" && r.only4.rows && r.only4.find === "Tìm đề, ví dụ “Toán Đề 2”" && r.only4.with6
      && r.keep.van6 && r.keep.ioe6 && r.keep.n === (r.keep.ck.eb.split(",").length + r.keep.ck.em.split(",").length) + " đã chọn" && /^\+Bộ ôn \d+\/\d+ đã chọn\|/.test(r.keep.groups) && /\|\+Toán \d+\/\d+ đã chọn\|/.test(r.keep.groups) && /\|\+Ngữ văn 1\/1 đã chọn(\||$)/.test(r.keep.groups) && /\|\+?Tiếng Việt \d+\/\d+ đã chọn · 1 đề tự soạn\|/.test(r.keep.groups)
      && r.find.eb === r.find.want && r.find.want.split(",").length >= 2 && r.find.em === "" && r.find.all.eb === r.find.all.want && r.find.all.want.split(",").length > r.find.want.split(",").length
      && r.find.all.link === "Chỉ hiện đề của khối kì thi" && r.find.all.scope === "Đang hiện bộ ôn và đề của mọi khối." && r.find.back > 10 && r.keep.n2 === r.keep.n && r.keep.saved
      && r.keep.scope.t === "Đang hiện bộ ôn và đề của Lớp 4, khối của kì thi này." && r.keep.scope.h > 0 && r.keep.scopeSaved
      && r.find.none.t === "Chọn khối ở trên để thấy bộ ôn và đề của khối đó." && r.find.none.h > 0 && r.find.again.t === r.keep.scope.t
      && r.list.first && /^Tiếng Việt 4 · thử ?Lớp 4 · Tiếng Việt · 11 câu · chưa gắn vào kì thi nào/.test(r.list.mine) && r.list.tabs === r.list.wantTabs && r.list.rows === r.list.wantRows
      // X34: môn theo lịch thi của khối; đề theo kì, Đề trộn (đề ngẫu nhiên) cuối mỗi kì (UX22; Toán 4: ba đề giữa kì I trước bốn đề cuối kì I); Sửa kì thi
      && r.list.groups === SUBJ4 && r.list.groups6 === "Toán,Ngữ văn,Tiếng Anh,KHTN,Lịch sử và Địa lí,GDCD,Tin học,Công nghệ,Thử nghiệm" && r.list.lists.length > 10 && r.list.lists.every(inOrder)
      && r.list.lists[0].slice(0, 7).join("|") === "Toán 4 · Giữa kì I · Đề 1|Toán 4 · Giữa kì I · Đề 2|Toán 4 · Giữa kì I · Đề trộn|Toán 4 · Cuối kì I · Đề 1|Toán 4 · Cuối kì I · Đề 2|Toán 4 · Cuối kì I · Đề 3|Toán 4 · Cuối kì I · Đề trộn"
      && r.order.subj === "Toán,Tiếng Việt" && r.order.gk1 === "Bộ ôn," + SUBJ4
      && r.keep.rows.map(([g]) => g).join() === "Bộ ôn," + SUBJ4 + ",Ngữ văn" && r.keep.rows.slice(1).every(([, t]) => inOrder(t))
      && /· tự soạn$/.test(r.keep.rows[2][1][r.keep.rows[2][1].length - 1]) && r.keep.rows[1][1].slice(0, 3).join("|") === "Toán 4 · Giữa kì I · Đề 1|Toán 4 · Giữa kì I · Đề 2|Toán 4 · Giữa kì I · Đề trộn"
      && r.only4.rows6.slice(1).every(([, t, g]) => { const k = g.includes(6) ? g.indexOf(6) : g.length; return g.slice(0, k).every((x) => x === 4) && g.slice(k).every((x) => x === 6) && (!k || inOrder(t.slice(0, k))) && (k === g.length || inOrder(t.slice(k))); })
      && r.only4.rows6.some(([, , g]) => g.includes(4) && g.includes(6))
      && r.keep.gaps === "10" && r.list.gaps === SUBJ4.split(",").slice(1).map(() => "10").join() // X35: thẻ môn của danh sách đề có sẵn cách nhau 10px như ở Sửa kì thi (lớp 4: 7 môn từ Phiên 9ad, 6 khoảng)
      && r.list.find4.got === r.list.find4.want && r.list.find4.mix === r.list.find4.wantMix && /Đề trộn/.test(r.list.find4.mix) && r.list.find4.want.split(",").length >= 2 && /Đề 2/.test(r.list.find4.want) && new RegExp("^" + ON.map((g) => `Lớp ${g} · \\d+ đề`).join(",") + "$").test(r.list.find4.tabs) && r.list.find4.open === "Toán+" && r.list.find6.got === r.list.find6.want && r.list.find6.want.split(",").length >= 2
      && r.evOpts.first === "" && r.evOpts.n > 3 && r.evOpts.ok && r.evOpts.gk1 && /^Kiểm tra giữa học kì I \(\d+\/\d+\)$/.test(r.evOpts.label)
      && r.prev.res === "Nhận được 3 câu: 2 trắc nghiệm, 1 điền khuyết; 1 đoạn đọc. Cần sửa: 1 câu sẽ không được lưu, 1 câu thiếu phần bị lỗi. Xem các thẻ viền đỏ bên dưới." // X36: không ghi dạng 0 câu
      && r.prev.cards === "pv1,pv2!,pv3!,pvd1,pv4" && r.prev.filter === "Tất cả · 5Cần sửa · 2" && r.prev.pv2 === "Mức độ “Rất khó” chưa đúng (Biết, Hiểu hoặc Vận dụng)"
      && r.prev.pv3.tag === "Chưa lưu được" && r.prev.pv3.head === "Câu 3 · Đo lường" && /^Một sợi dây dài 2 m.*Đáp số: một phẩy hai lăm m$/.test(r.prev.pv3.src) && /^Dòng “Đáp số:” cần một số/.test(r.prev.pv3.err)
      && r.prev.right === "A600 000✓ Đúng" && r.prev.fill === "Đáp án được chấm đúng: 543211 hoặc 543 211" && r.prev.psg === "Đoạn đọc 1 · Chú mèo conDùng cho 1 câu" && r.prev.check === "Kiểm tra lại" && r.prev.onlyBad === "pv2,pv3"
      && r.ask === "1 câu sẽ không được lưu, 1 câu thiếu phần bị lỗi. Vẫn lưu?Vẫn lưuSửa tiếp" && r.askNo.box && r.askNo.bad === "true" && r.askNo.shown === "pv2,pv3" && r.askNo.saved === 1
      && r.saved.hash === "#/admin/banks" && r.saved.toast === "Đã lưu, gắn vào “Kiểm tra giữa học kì I”." && r.saved.n === 3 && r.saved.lv === "0,0,0" && r.saved.first && r.saved.once && /gắn vào Kiểm tra giữa học kì I/.test(r.saved.row)
      && r.sample.cards === 12 && r.sample.bad === 0 && !r.sample.filter && r.sample.types === "Trắc nghiệm,Điền khuyết,Đúng/sai,Đúng/sai,Đúng/sai 4 ý,Hiểu,Dùng cho 2 câu,Trắc nghiệm,Trắc nghiệm,Trả lời bằng số,Nối cột,Sắp xếp,Tự luận" && r.sample.right === 3 && r.sample.svgless; });

  step("send weekly report: message preview, share sheet, copy, print (UX8, X14)");
  /* Phiên UX8 (docs/CAI-TIEN-UX-2X.md, mục 3, X14): Mẹ Bin mở báo cáo tuần của Bin ở 360px sáng/tối, ngày giả lập 21/10/2026 18:00, dữ
     liệu như bước UX2 (4 bài trong tuần, 1 bài tuần trước). Khối "Tin nhắn sẽ gửi" (#rpMsg) ngay dưới đầu trang, trước các ô số liệu:
     tin nhắn chữ thuần khớp các ô (số bài, ngày ôn, phút, điểm trung bình và điểm tuần trước), chủ đề hay sai như mục Chủ đề hay sai
     (tối đa 3), kì thi gần nhất như thẻ đầu ở Kì thi sắp tới (ngày, dự kiến, còn N ngày), 1–2 gợi ý lấy từ mục Gợi ý ôn tuần sau nhưng
     không nói về kì thi, chủ đề hay sai (trừ gợi ý "Chủ đề chưa ôn của <kì>: …", Phiên UX23b: gợi ý thứ hai), dòng cuối "Gửi từ OnUp.",
     không quá 600 chữ cái, không có tên gia đình, đường dẫn; nút chính
     "Gửi báo cáo" có biểu tượng, nút "Chép tin nhắn"; hàng trên cùng có nút phụ "In" (≥ 44×44px).
     - Giả lập navigator.share (page.addInitScript): "Gửi báo cáo" truyền đúng { title, text } (không có url), không chép, không báo gì;
       người dùng hủy (AbortError) cũng không chép, không báo; share lỗi khác (NotAllowedError) thì chép tin nhắn.
     - Không có navigator.share: "Gửi báo cáo" chép tin nhắn vào clipboard, toast "Đã chép tin nhắn…"; "Chép tin nhắn" cũng vậy; chép
       không được (clipboard, execCommand đều lỗi) thì chữ trong khối xem trước được chọn sẵn, toast "Chưa chép được…".
     - In (emulateMedia print): không có khối tin nhắn, nút In; vẫn có nhãn OnUp · Báo cáo tuần.
     - Na (lớp 6, cũng là con của Mẹ Bin trong bước này) chưa có kết quả nào: tin nhắn chỉ có dòng "Chưa làm bài nào", kì thi gần nhất, gợi
       ý "Tuần sau bắt đầu nhẹ nhàng: …" (không có chữ "lại": Phiên 9af, L65), gợi ý chủ đề chưa ôn của kì (UX23b); không có dòng điểm, chủ
       đề hay sai.
     - X37 (Phiên UX7b): Bin có chủ đề hay sai có dấu phẩy (“Phép cộng, phép trừ”): gợi ý “Ôn lại chủ đề hay sai: …” ở mục Gợi ý ôn tuần
       sau ngăn tên chủ đề bằng “; ”, giống dòng “Chủ đề hay sai” của tin nhắn.
     Ảnh 360px sáng/tối ở tests/screenshots/ux8/ (bản ghép <tên>.jpg; chép sang docs/hinh-ux8/): bao-cao-tin-nhan, da-chep, ban-in.
     Phiên UX12 (X43–X45) chạy trong bước này, cùng dữ liệu (thêm một bài 3 tuần trước): chọn tuần, thẻ "0 bài", hai nút cạnh nhau cao
     bằng nhau; ảnh ở tests/screenshots/ux12/ (chép sang docs/hinh-ux12/): tuan-truoc, hai-nut-390, hop-hoi-lai, roi-bai-on, the-cua-con. */
  const OUTUX8 = OUT + "ux8/"; fs.mkdirSync(OUTUX8, { recursive: true });
  const ux8 = { problems: [], shots: [] };
  const OUTUX12 = OUT + "ux12/"; fs.mkdirSync(OUTUX12, { recursive: true });
  const ux12 = { problems: [], shots: [] }; // Phiên UX12 (X43–X45) chạy trong bước này, cùng dữ liệu
  const SHARE_STUB = () => {
    window.__share = { mode: "ok", calls: [] };
    Object.defineProperty(navigator, "share", { configurable: true, value: (d) => {
      __share.calls.push(d);
      if (__share.mode === "abort") return Promise.reject(new DOMException("Share canceled", "AbortError"));
      if (__share.mode === "fail") return Promise.reject(new DOMException("Not allowed", "NotAllowedError"));
      return Promise.resolve();
    } });
  };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c); await c.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX8: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX8: " + m.text()); });
    await p.addInitScript(SHARE_STUB);
    const r = (ux8[scheme] = {});
    const check8 = async (label) => (await p.evaluate(audit)).forEach((x) => ux8.problems.push(`UX8 · ${scheme} · ${label}: ${x}`));
    const snap8 = async (n, view) => { await p.evaluate((view) => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t && !view) t.hidden = true; }, view); await p.screenshot({ path: `${OUTUX8}${n}-${scheme}.png`, fullPage: !view }); ux8.shots.push(`${n}-${scheme}`); };
    const clip = () => p.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message);
    const toastNow = () => p.evaluate(() => { const t = document.querySelector("#toast"); return t && !t.hidden ? t.textContent : ""; });
    const hush = () => p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
    const tap = async (sel) => { await hush(); await p.click(sel); await p.waitForTimeout(250); }; // bấm nút, chờ chép xong
    const shares = () => p.evaluate(() => __share.calls.length);
    await p.clock.install({ time: new Date("2026-10-21T18:00:00") });
    await p.goto(BASE + "/");
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin");
      d.users.find((u) => u.name === "Na").parentIds = [d.users.find((u) => u.name === "Mẹ Bin").id]; // Na cũng là con của Mẹ Bin (chỉ trong bước này)
      const at = (days, h) => { const x = new Date(); x.setDate(x.getDate() - days); x.setHours(h, 10, 0, 0); return x.toISOString(); };
      const mk = (o) => Object.assign({ id: "ux8" + Math.random().toString(36).slice(2), userId: bin.id, s: 900 }, o);
      d.results = [
        mk({ source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 15, t: 25, at: at(24, 19), wrongTopics: ["Đơn vị đo"] }), // 3 tuần trước (UX12)
        mk({ source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 19, t: 25, at: at(10, 9), wrongTopics: ["Góc và đo góc"] }), // tuần trước
        mk({ source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 21, t: 25, at: at(2, 9), wrongTopics: ["Góc và đo góc", "Góc và đo góc", "Đơn vị đo", "Phép cộng, phép trừ"] }), // X37: chủ đề có dấu phẩy
        mk({ source: "module", refId: "l4-giua-ki-1", subject: "Toán", label: "Toán · Đề 1", mode: "exam", r: 18, t: 20, at: at(1, 20) }),
        mk({ source: "bank", refId: "ta4-ck1-de1", subject: "Tiếng Anh", label: "Tiếng Anh 4 · Cuối kì I · Đề 1", mode: "exam", r: 22, t: 25, at: at(0, 9) }),
        mk({ source: "bank", refId: "toan4-ck1-de2", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 2", mode: "practice", r: 20, t: 25, at: at(0, 17) })];
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
    });
    await p.reload(); await p.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await p.fill("#pinIn", PINS["Mẹ Bin"]); await p.waitForSelector("#kids");
    await p.click(`a.kid[href="#/child/${ids.Bin}"]`); await p.waitForSelector("#rpMsg");
    r.page = await p.evaluate(() => {
      const t = (s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, box = (s) => document.querySelector(s).getBoundingClientRect();
      let next = document.querySelector("#rpHead").nextElementSibling; while (next && next.classList.contains("notice")) next = next.nextElementSibling;
      const btn = (s) => ({ text: t(s), main: document.querySelector(s).classList.contains("main"), icon: !!document.querySelector(s + " svg"), w: Math.round(box(s).width), h: Math.round(box(s).height) });
      let next2 = document.querySelector("#rpWeek").nextElementSibling; while (next2 && next2.classList.contains("notice")) next2 = next2.nextElementSibling;
      return { msg: document.querySelector("#rpMsgText").textContent, label: t("#rpMsg .label"), pre: getComputedStyle(document.querySelector("#rpMsgText")).whiteSpace, after: next && next.id, afterWeek: next2 && next2.id,
        beforeStats: !!(document.querySelector("#rpMsg").compareDocumentPosition(document.querySelector(".stats.four")) & Node.DOCUMENT_POSITION_FOLLOWING),
        count: t("#rpCount"), days: t("#rpDays"), mins: t("#rpMins"), avg: t("#rpAvg"), pvAvg: t("#rpAvg + span + small"),
        topics: [...document.querySelectorAll("#rpTopics .item .grow")].map((x) => x.textContent.trim()), tips: [...document.querySelectorAll("#rpTips li")].map((x) => x.textContent.trim()),
        ev: { title: t("#rpEvents .ev b"), left: [...document.querySelectorAll("#rpEvents .ev:first-child .tag")].map((x) => x.textContent).find((x) => /^Còn \d+ ngày$/.test(x)) || "" },
        send: btn("#rpSend"), copy: btn("#rpCopy"), print: Object.assign(btn("#rpPrint"), { top: box("#rpPrint").bottom <= box("#rpHead").top }), school: Store.settings().schoolName };
    });
    await check8("báo cáo tuần, tin nhắn"); await snap8("bao-cao-tin-nhan");
    // giả lập navigator.share: tin nhắn truyền vào đúng, không chép, không báo gì; hủy cũng vậy; lỗi khác thì chép
    await p.evaluate(() => navigator.clipboard.writeText("trước"));
    await tap("#rpSend");
    r.share = { calls: await p.evaluate(() => __share.calls.map((d) => ({ keys: Object.keys(d).sort().join(), title: d.title, text: d.text }))), clip: await clip(), toast: await toastNow() };
    await p.evaluate(() => (__share.mode = "abort")); await tap("#rpSend");
    r.abort = { n: await shares(), clip: await clip(), toast: await toastNow() };
    await p.evaluate(() => (__share.mode = "fail")); await tap("#rpSend");
    r.fail = { n: await shares(), clip: await clip(), toast: await toastNow() };
    // máy không có bảng chia sẻ: "Gửi báo cáo" chép tin nhắn; "Chép tin nhắn" cũng vậy
    await p.evaluate(() => { delete navigator.share; return navigator.clipboard.writeText("trước"); }); await tap("#rpSend");
    r.noShare = { type: await p.evaluate(() => typeof navigator.share), n: await shares(), clip: await clip(), toast: await toastNow() };
    await p.evaluate(() => navigator.clipboard.writeText("trước")); await tap("#rpCopy");
    r.copy = { clip: await clip(), toast: await toastNow() };
    await check8("báo cáo tuần, đã chép"); await snap8("da-chep", true);
    // chép không được: chữ trong khối xem trước được chọn sẵn
    await p.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new DOMException("Denied", "NotAllowedError")); document.execCommand = () => false; getSelection().removeAllRanges(); });
    await tap("#rpCopy");
    r.noCopy = await p.evaluate(() => { const s = getSelection(), t = document.querySelector("#toast"); return { sel: s.toString(), inBox: s.rangeCount > 0 && document.querySelector("#rpMsg").contains(s.getRangeAt(0).commonAncestorContainer), toast: t && !t.hidden ? t.textContent : "" }; });
    // bản in: không có khối tin nhắn, nút In
    await p.evaluate(() => getSelection().removeAllRanges()); await hush();
    await p.emulateMedia({ media: "print" });
    r.print = await p.evaluate(() => ({ msg: getComputedStyle(document.querySelector("#rpMsg")).display, send: document.querySelector("#rpSend").getBoundingClientRect().height, printBtn: document.querySelector("#rpPrint").getBoundingClientRect().height, label: getComputedStyle(document.querySelector("#rpHead .onlyprint")).display }));
    await snap8("ban-in");
    await p.emulateMedia({ media: "screen" });
    /* Phiên UX12 (docs/CAI-TIEN-UX-3X.md, mục 4), cùng dữ liệu: Bin có bài ở tuần này (4), tuần trước (1: 11/10), 3 tuần trước (1: 27/9).
       X43: thanh chọn tuần #rpWeek ngay dưới đầu trang: ‹ lùi từng tuần (thay địa chỉ ?tuan=n, focus ở lại nút vừa bấm, nút đó tắt thì
       sang nút kia), mỗi tuần số bài, số ngày, tin nhắn, số bài từng ngày, điểm theo môn, chủ đề hay sai, bài đã làm đúng tuần đó; "Tuần
       trước:" là tuần ngay trước tuần đang chọn; kì thi sắp tới và gợi ý vẫn theo hôm nay; tuần không có bài ghi "trong tuần này"; ‹ tắt
       ở tuần có kết quả đầu tiên, › tắt ở tuần này; #rpOlder chỉ ở tuần này; ?tuan=1 mở thẳng tuần trước, ?tuan=9 về tuần có kết quả
       đầu tiên, ?tuan=abc là tuần này; bản in in tuần đang chọn (không có nút ‹ ›). X44: thẻ của Na (chưa làm bài hôm nay) ghi "0 bài",
       một dòng như ô của Bin. X45: "Gửi báo cáo" và "Chép tin nhắn" cạnh nhau ở 390px, #qzYes và #qzNo của hộp hỏi lại của đề, #leaveYes
       và #leaveNo của hộp hỏi khi rời bài ôn đang làm (cuối bước, Bin) cao bằng nhau. */
    const u12 = (ux12[scheme] = {});
    const check12 = async (label) => (await p.evaluate(audit)).forEach((x) => ux12.problems.push(`UX12 · ${scheme} · ${label}: ${x}`));
    const snap12 = async (n, sel) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      if (sel) await p.locator(sel).screenshot({ path: `${OUTUX12}${n}-${scheme}.png` }); else await p.screenshot({ path: `${OUTUX12}${n}-${scheme}.png`, fullPage: true });
      ux12.shots.push(`${n}-${scheme}`);
    };
    const weekOf = () => p.evaluate(() => {
      const t = (s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, b = (s) => document.querySelector(s);
      const sec = [...document.querySelectorAll(".report > .sec")].find((x) => (x.querySelector("h2") || {}).textContent === "Bài đã làm trong tuần");
      const btn = (s) => { const e = b(s), r = e.getBoundingClientRect(); return (e.disabled ? "off" : "on") + "|" + e.getAttribute("aria-label") + "|" + Math.round(r.width) + "x" + Math.round(r.height); };
      const lines = (e) => { const tops = new Set(), walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let x; // số dòng của chữ
        while ((x = walk.nextNode())) { if (!x.textContent.trim()) continue; const g = document.createRange(); g.selectNodeContents(x); [...g.getClientRects()].forEach((q) => tops.add(Math.round(q.top))); } return tops.size; };
      return { hash: location.hash, txt: t("#rpWeekTxt b"), lines: lines(b("#rpWeekTxt b")), ago: t("#rpWeekTxt .muted"), nav: b("#rpWeek").getAttribute("aria-label"), prev: btn("#rpPrev"), next: btn("#rpNext"),
        focus: document.activeElement && document.activeElement.id, after: b("#rpHead").nextElementSibling.id + ">" + b("#rpWeek").nextElementSibling.id,
        msg: b("#rpMsgText").textContent, count: t("#rpCount"), days: t("#rpDays"), mins: t("#rpMins"), avg: t("#rpAvg"), pv: [...document.querySelectorAll(".stats.four small")].map((x) => x.textContent.replace(/^Tuần trước: /, "")).join("|"),
        on: [...document.querySelectorAll(".rp-day.on small")].map((x) => x.textContent).join(), subjects: [...document.querySelectorAll("#rpSubjects .rp-sub b:first-child")].map((x) => x.textContent).join(),
        topics: [...document.querySelectorAll("#rpTopics .item .grow")].map((x) => x.textContent.trim()).join("|"), done: sec ? sec.querySelectorAll(".item").length : 0, older: !!b("#rpOlder"),
        empty: t(".report > .panel.muted"), tips: [...document.querySelectorAll("#rpTips li")].map((x) => x.textContent.trim()).join("|"), ev: t("#rpEvents .ev b"), title: document.title, wide: document.documentElement.scrollWidth };
    });
    const flip = async (sel, want) => { // bấm ‹ hoặc ›, chờ trang vẽ lại (thanh cũ có dấu data-old)
      await p.evaluate(() => (document.querySelector("#rpWeek").dataset.old = "1")); await p.click(sel);
      await p.waitForFunction((w) => location.hash.endsWith(w) && !!document.querySelector("#rpWeek:not([data-old])"), want); return weekOf(); };
    const openRp = async (q) => { await p.goto(BASE + "/#/home"); await p.waitForSelector("#kids"); await p.goto(BASE + "/#/child/" + ids.Bin + q); await p.waitForSelector("#rpWeekTxt"); return weekOf(); };
    u12.w0 = await openRp("");
    u12.w1 = await flip("#rpPrev", "?tuan=1");
    await check12("báo cáo tuần trước"); await snap12("tuan-truoc");
    u12.w2 = await flip("#rpPrev", "?tuan=2");
    await check12("báo cáo 2 tuần trước, không có bài");
    u12.w3 = await flip("#rpPrev", "?tuan=3");
    await check12("báo cáo 3 tuần trước");
    u12.b2 = await flip("#rpNext", "?tuan=2"); u12.b1 = await flip("#rpNext", "?tuan=1"); u12.b0 = await flip("#rpNext", "/child/" + ids.Bin);
    u12.direct = await openRp("?tuan=1"); u12.clamp = await openRp("?tuan=9"); u12.bad = await openRp("?tuan=abc");
    // bản in tuần đang chọn: chỉ còn chữ của thanh chọn tuần
    await openRp("?tuan=1"); await p.emulateMedia({ media: "print" });
    u12.print = await p.evaluate(() => ({ prev: getComputedStyle(document.querySelector("#rpPrev")).display, next: getComputedStyle(document.querySelector("#rpNext")).display, txt: getComputedStyle(document.querySelector("#rpWeekTxt")).display,
      week: document.querySelector("#rpWeekTxt b").textContent.replace(/\s+/g, " "), title: document.title }));
    await p.emulateMedia({ media: "screen" });
    // X45: nút chính và nút viền cạnh nhau cao bằng nhau
    const pair = (a, b) => p.evaluate(([a, b]) => { const x = document.querySelector(a).getBoundingClientRect(), y = document.querySelector(b).getBoundingClientRect();
      return { row: Math.round(x.top) === Math.round(y.top), h: [x.height, y.height].map((v) => Math.round(v * 10) / 10).join("|"), border: [a, b].map((s) => getComputedStyle(document.querySelector(s)).borderTopWidth).join("|") }; }, [a, b]);
    await p.setViewportSize({ width: 390, height: 740 }); await openRp("");
    u12.send = await pair("#rpSend", "#rpCopy");
    await check12("báo cáo tuần 390px"); await snap12("hai-nut-390", "#rpMsg");
    await p.setViewportSize({ width: 360, height: 740 });
    await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzSubmit"); await p.click("#qzSubmit"); await p.waitForSelector("#qzYes");
    u12.confirm = await pair("#qzYes", "#qzNo"); u12.confirmTxt = await p.evaluate(() => document.querySelector("#qzYes").textContent + "|" + document.querySelector("#qzNo").textContent);
    await check12("hộp hỏi lại của đề"); await snap12("hop-hoi-lai", "#qzFb");
    await p.click("#qzNo");
    // X44: thẻ của con chưa làm bài hôm nay ghi "0 bài", một dòng như thẻ có bài
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#kids a.kid");
    u12.kids = await p.evaluate(() => [...document.querySelectorAll("#kids a.kid")].map((k) => { const s = k.querySelector(".stat"), bb = s.querySelector("b");
      return { name: k.querySelector(".row b").textContent, first: bb.textContent + " " + s.querySelector("span").textContent, lines: Math.round(bb.getBoundingClientRect().height / parseFloat(getComputedStyle(bb).lineHeight)),
        hs: [...new Set([...k.querySelectorAll(".stat b")].map((x) => Math.round(x.getBoundingClientRect().height)))].join() }; }));
    await check12("thẻ của con"); await snap12("the-cua-con", "#kids");
    // con chưa làm bài nào trong tuần
    await p.goto(BASE + "/#/child/" + ids.Na); await p.waitForFunction(() => /của Na/.test((document.querySelector("#rpMsgText") || {}).textContent || ""));
    r.empty = await p.evaluate(() => document.querySelector("#rpMsgText").textContent);
    // UX12, X45: hộp hỏi lại khi rời bài ôn đang làm (#leaveBox: "Rời bài" | "Ở lại"); Bin bắt đầu một đề của bài ôn l4-giua-ki-1
    await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    await p.goto(BASE + "/#/play/l4-giua-ki-1"); await p.waitForSelector(".player iframe");
    let fl = null; for (let i = 0; i < 60 && !fl; i++) { const f = p.frames().find((x) => /modules\/l4-giua-ki-1/.test(x.url())); if (f && (await f.$(".tb").catch(() => null))) fl = f; else await p.waitForTimeout(100); }
    await fl.click(".tb >> nth=0"); await fl.waitForSelector("#endBtn");
    await p.click(".player [data-go]"); await p.waitForSelector("#leaveBox");
    u12.leave = await pair("#leaveYes", "#leaveNo"); u12.leaveTxt = await p.evaluate(() => document.querySelector("#leaveYes").textContent + "|" + document.querySelector("#leaveNo").textContent);
    await snap12("roi-bai-on", "#leaveBox .confirm");
    await p.click("#leaveYes"); await p.waitForFunction(() => location.hash === "#/home");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux8/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux8.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX8}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX8}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  { // ghép ảnh sáng/tối của UX12 cạnh nhau, mỗi ảnh đúng bề rộng đã chụp (tests/screenshots/ux12/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 820, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux12.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux12.shots.includes(n + "-light") || !ux12.shots.includes(n + "-dark")) continue;
      const f = (sc) => fs.readFileSync(`${OUTUX12}${n}-${sc}.png`), img = (sc) => `<img src="data:image/png;base64,${f(sc).toString("base64")}" width="${f(sc).readUInt32BE(16) / 2}">`;
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start;width:max-content">${img("light")}${img("dark")}</body>`);
      await gp.screenshot({ path: `${OUTUX12}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  const brief8 = (r) => r && JSON.stringify(r, (k, v) => (k !== "msg" && typeof v === "string" && v === r.page.msg ? "= tin nhắn" : v)); // tin nhắn chỉ in một lần
  console.log("UX8:", brief8(ux8.light), "dark:", brief8(ux8.dark), "problems:", ux8.problems);
  const COPIED = "Đã chép tin nhắn. Dán vào Zalo hoặc tin nhắn để gửi.";
  const ux8OK = !ux8.problems.length && ["light", "dark"].every((sc) => { const r = ux8[sc], g = r.page, L = g.msg.split("\n"), tipL = L.slice(5, -1), flat = (x) => x.replace(/\u2060/g, "").replace(/\s+/g, " ").trim(); // U+2060: nb() giữ liền khoảng số "20–30" (UX29)
    return L[0] === "Báo cáo tuần của Bin (15/10 – 21/10/2026)" && L[1] === `• Làm ${g.count} bài, ôn ${g.days} ngày, ${g.mins} phút.` && g.count === "4" && g.days === "3/7" && g.mins === "60"
      && L[2] === `• Điểm trung bình ${g.avg}/10 (tuần trước ${g.pvAvg.replace(/^Tuần trước: /, "")}).` && g.avg === "8,5" && g.pvAvg === "Tuần trước: 7,5"
      && L[3] === `• Chủ đề hay sai: ${g.topics.slice(0, 3).join("; ")}.` && g.topics.join("|") === "Góc và đo góc|Đơn vị đo|Phép cộng, phép trừ"
      // X37 (Phiên UX7b): gợi ý về chủ đề hay sai ngăn tên chủ đề bằng "; " như dòng của tin nhắn
      && g.tips.filter((x) => /^Ôn lại chủ đề hay sai: /.test(x)).join("|") === "Ôn lại chủ đề hay sai: " + L[3].slice("• Chủ đề hay sai: ".length)
      && L[3] === "• Chủ đề hay sai: Góc và đo góc; Đơn vị đo; Phép cộng, phép trừ."
      && L[4] === `• Sắp tới: ${g.ev.title}, 2/11 – 13/11/2026 (dự kiến, ${g.ev.left.toLowerCase()}).` && g.ev.title === "Kiểm tra giữa học kì I" && g.ev.left === "Còn 12 ngày"
      && tipL.length === 2 && tipL[0] === "• Gợi ý: Tuần sau cố gắng ôn ít nhất 5 ngày, mỗi ngày 20–30 phút, thay vì làm dồn một buổi."
      // gợi ý thứ hai: chủ đề chưa ôn của kì (UX23b); mục Gợi ý ghi khoảng trắng không ngắt trước "·" (nb), tin nhắn là chữ thường: gộp khoảng trắng trước khi so
      && flat(tipL[1]) === flat("• Gợi ý: " + g.tips[2]) && flat(g.tips[2]).startsWith(`Chủ đề chưa ôn của ${g.ev.title}: Toán · `)
      && tipL.every((x) => g.tips.some((li) => flat(li).includes(flat(x.slice("• Gợi ý: ".length)))) && (!x.includes(g.ev.title) || x.startsWith(`• Gợi ý: Chủ đề chưa ôn của ${g.ev.title}: `)) && !/còn \d+ ngày|chủ đề hay sai/i.test(x)) && g.tips.length === 5
      && L[L.length - 1] === "Gửi từ OnUp." && g.msg.length <= 600 && g.school === "Nhà Bin" && !g.msg.includes(g.school) && !/https?:|#\/|www\./.test(g.msg)
      && g.label === "Tin nhắn sẽ gửi" && g.pre === "pre-line" && g.after === "rpWeek" && g.afterWeek === "rpMsg" && g.beforeStats
      && g.send.text === "Gửi báo cáo" && g.send.main && g.send.icon && g.send.h >= 44 && g.copy.text === "Chép tin nhắn" && !g.copy.main && g.copy.h >= 44
      && g.print.text === "In" && !g.print.main && g.print.w >= 44 && g.print.h >= 44 && g.print.top
      && r.share.calls.length === 1 && r.share.calls[0].keys === "text,title" && r.share.calls[0].title === "Báo cáo tuần của Bin" && r.share.calls[0].text === g.msg && r.share.clip === "trước" && r.share.toast === ""
      && r.abort.n === 2 && r.abort.clip === "trước" && r.abort.toast === "" && r.fail.n === 3 && r.fail.clip === g.msg && r.fail.toast === COPIED
      && r.noShare.type === "undefined" && r.noShare.n === 3 && r.noShare.clip === g.msg && r.noShare.toast === COPIED && r.copy.clip === g.msg && r.copy.toast === COPIED
      && r.noCopy.inBox && flat(r.noCopy.sel) === flat(g.msg) && r.noCopy.toast === "Chưa chép được. Tin nhắn đã được chọn sẵn, bấm giữ để chép."
      && r.print.msg === "none" && r.print.send === 0 && r.print.printBtn === 0 && r.print.label !== "none"
      && /^Báo cáo tuần của Na \(15\/10 – 21\/10\/2026\)\n• Chưa làm bài nào trong 7 ngày qua\.\n• Sắp tới: Kiểm tra giữa học kì I, \d+\/\d+ – \d+\/\d+\/2026 \(dự kiến, còn \d+ ngày\)\.\n• Gợi ý: Tuần sau bắt đầu nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu\.\n• Gợi ý: Chủ đề chưa ôn của Kiểm tra giữa học kì I: Toán · [^\n]+\.\nGửi từ OnUp\.$/.test(r.empty); });

  const brief12 = (r) => r && JSON.stringify(r, (k, v) => (k === "msg" ? v.split("\n").length + " dòng" : v));
  console.log("UX12:", brief12(ux12.light), "dark:", brief12(ux12.dark), "problems:", ux12.problems);
  const ux12OK = !ux12.problems.length && ["light", "dark"].every((sc) => { const r = ux12[sc], { w0, w1, w2, w3 } = r, B = "#/child/" + ids.Bin, L0 = w0.msg.split("\n"), L1 = w1.msg.split("\n"), L2 = w2.msg.split("\n");
    const nav = (x, txt, ago, prev, next) => x.txt === txt && x.lines === 1 && x.ago === ago && x.prev === prev + "|Tuần trước|44x44" && x.next === next + "|Tuần sau|44x44" && x.nav === "Chọn tuần" && x.after === "rpWeek>rpMsg" && x.wide <= 360;
    const tail = (L) => L.slice(L.findIndex((x) => /^• Sắp tới: /.test(x))).join("\n"), same = (h) => h.split("|")[0] === h.split("|")[1], kid = (n) => r.kids.find((k) => k.name === n) || {};
    return nav(w0, "Báo cáo 15/10 – 21/10/2026", "7 ngày gần nhất", "on", "off") && w0.hash === B && w0.older && w0.count === "4" && w0.pv === "1|1/7|7,5|15"
      // X43, tuần trước: số đúng bằng ô "Tuần trước:" của tuần này; kì thi, gợi ý theo hôm nay; focus ở lại ‹
      && nav(w1, "Báo cáo 8/10 – 14/10/2026", "Tuần trước", "on", "on") && w1.hash === B + "?tuan=1" && w1.focus === "rpPrev"
      && [w1.count, w1.days, w1.avg, w1.mins].join("|") === w0.pv && w1.pv === "0|0/7|–|0"
      && L1[0] === "Báo cáo tuần của Bin (8/10 – 14/10/2026)" && L1[1] === "• Làm 1 bài, ôn 1/7 ngày, 15 phút." && L1[2] === "• Điểm trung bình 7,5/10 (tuần trước chưa làm bài)." && L1[3] === "• Chủ đề hay sai: Góc và đo góc."
      && tail(L1) === tail(L0) && w1.tips === w0.tips && w1.ev === w0.ev && w1.on === "11/10" && w1.subjects === "Toán" && w1.topics === "Góc và đo góc" && w1.done === 1 && !w1.older
      && w1.title === "Báo cáo tuần · Bin · 8/10–14/10/2026"
      // 2 tuần trước: không có bài
      && nav(w2, "Báo cáo 1/10 – 7/10/2026", "2 tuần trước", "on", "on") && w2.count === "0" && w2.days === "0/7" && w2.empty === "Chưa có bài làm nào trong tuần này." && w2.done === 0 && w2.pv.split("|")[0] === "1"
      && L2[0] === "Báo cáo tuần của Bin (1/10 – 7/10/2026)" && L2[1] === "• Chưa làm bài nào trong tuần này." && /^• Sắp tới: /.test(L2[2]) && tail(L2) === tail(L0)
      // 3 tuần trước: tuần có kết quả đầu tiên, ‹ tắt, focus sang ›
      && nav(w3, "Báo cáo 24/9 – 30/9/2026", "3 tuần trước", "off", "on") && w3.focus === "rpNext" && w3.count === "1" && w3.avg === "6" && w3.on === "27/9" && w3.topics === "Đơn vị đo"
      // tiến lại tới tuần này: › tắt, focus sang ‹, có #rpOlder, tin nhắn như lúc đầu; mở thẳng ?tuan=1, ?tuan=9 (về tuần đầu), ?tuan=abc
      && r.b2.txt === w2.txt && r.b2.focus === "rpNext" && r.b1.txt === w1.txt && nav(r.b0, w0.txt, "7 ngày gần nhất", "on", "off") && r.b0.hash === B && r.b0.focus === "rpPrev" && r.b0.older && r.b0.msg === w0.msg
      && r.direct.txt === w1.txt && r.direct.ago === "Tuần trước" && r.direct.msg === w1.msg && r.clamp.txt === w3.txt && r.clamp.prev.startsWith("off|") && r.bad.txt === w0.txt && r.bad.next.startsWith("off|")
      // bản in in tuần đang chọn, không có nút ‹ ›
      && r.print.prev === "none" && r.print.next === "none" && r.print.txt !== "none" && r.print.week === "Báo cáo 8/10 – 14/10/2026" && r.print.title === w1.title
      // X45: nút chính và nút viền cạnh nhau cùng hàng, cao bằng nhau, cùng viền 1px
      && r.send.row && same(r.send.h) && r.send.border === "1px|1px" && r.confirm.row && same(r.confirm.h) && r.confirm.border === "1px|1px" && r.confirmTxt === "Thoát|Làm tiếp"
      && r.leave.row && same(r.leave.h) && r.leave.border === "1px|1px" && r.leaveTxt === "Rời bài|Ở lại"
      // X44: Na chưa làm bài hôm nay: "0 bài", một dòng, ô cao như ô bên cạnh
      && kid("Na").first === "0 bài hôm nay" && kid("Na").lines === 1 && !/,/.test(kid("Na").hs) && kid("Bin").first === "2 bài hôm nay" && kid("Bin").lines === 1; });

  step("progress of an exam, done buttons, badge goals, done today, empty pages (UX9, X38–X40)");
  /* Phiên UX9 (docs/CAI-TIEN-UX-3X.md, mục 4): ngày giả lập thứ ba 27/10/2026 17:30, 360px sáng/tối. Bin (lớp 4) làm 4 bài của kì giữa kì I
     (gk1-l4: bài ôn l4-giua-ki-1, Toán 4, Tiếng Việt 4 giữa kì I Đề 1, Đề 2, hai đề ngẫu nhiên): Toán Đề 1 (20/25, 5 ngày trước), Đề 2
     (19/25, 3 ngày trước), Toán đề ngẫu nhiên (21/25, hôm qua), Tiếng Việt Đề 1 (23/25, hôm nay 16:10, 21 phút). Mong đợi:
     - X38: tiến độ của kì (progressOf) là 3/5 bài (đề ngẫu nhiên không tính), đúng 83% (lần gần nhất của mỗi bài, cả đề ngẫu nhiên:
       (20 + 19 + 21 + 23)/100). Kì có chủ đề (Phiên UX23b): thẻ kì thi ở Lịch thi (.ready; Phiên UX22 bỏ thẻ kì thi và link tới tab Bài ôn ở
       Hôm nay) ghi "Đã làm 3/4 đề" (chưa ôn chủ đề nào: bỏ bên chủ đề), như chi tiết kì thi của Bin (#evProg). Tab Bài ôn (Phiên UX23a): bài
       ôn dạng trang ở bên "Ôn theo chủ đề" (không còn là bài chính: kì có chủ đề, UX23b; nút vàng của bên này là chủ đề gợi ý); bên "Làm đề
       như thi" nhóm kì thi chỉ đếm đề (.grp-prog: "Đã làm 3/4 đề · đúng 83%", thanh có aria-label). Nút đề đã làm là btn sm done có
       .done-ic, cao đúng 44px, aria-label ghi đã làm và tỉ lệ đúng lần gần nhất; đề chưa làm, Đề trộn là btn sm (nền nhạt), chỉ bài chính
       của Hôm nay là btn main (ở đây gần thi, còn 6 ngày: Đề trộn của Toán, UX23b); hàng Toán (✓ Đề 1, ✓ Đề 2, Đề trộn) đọc từ trái sang,
       nút đầu căn trái dưới tên môn; dòng môn "Đã làm 2/2 đề · mỗi đề 25 câu, 40 phút". Trang "Bài ôn của Bin" (Mẹ Bin) cũng có ✓ và dòng tiến độ.
     - X39 (UX23b: kì có chủ đề): hai mục tiêu "Hết bài ôn · Kiểm tra giữa học kì I" (không có số bên phải, dòng nhỏ "Ôn 0/16 chủ đề hoặc làm
       3/4 đề"), "Chuỗi 3 ngày" 2/3 ngày, chưa có hàng "Đã có"; gợi ý ghi cả hai. Làm thêm Tiếng Việt Đề 2: làm hết đề của kì nên "Hết bài
       ôn" sang hàng "Đã có" (dòng chúc mừng), còn một mục tiêu; rồi bài ôn giữa kì I: không chúc mừng lại; thẻ kì thi "Đã làm 4/4 đề" (chữ
       màu ok), nhóm kì thi ở bên đề "Đã làm hết 4 đề · đúng 84%" (thanh, chữ màu ok); nút "Vào ôn" có ✓, dòng bài ôn là mô tả của bài rồi câu "Đã ôn 1
       lần." ("… ôn câu sai. Đã ôn 1 lần.", Phiên UX9b, X49) ở tab Bài ôn, chi tiết kì thi của Bin và "Bài ôn của Bin" của Mẹ Bin; mô tả
       không có dấu chấm cuối (sửa tạm trong trang) thì "… ôn câu sai. Đã ôn 1 lần."; không màn nào của bước có dấu chấm liền dấu "·".
     - X40: hôm nay có bài thì #today.done (X61, Phiên UX16: hình đại diện của chính con 64px, span.av.lg: 🐣 của Bin; Bin đổi sang hình hải
       cẩu đội mũ thì thẻ có hình đó; không có hình hải cẩu tung bóng; "Hôm nay bạn đã ôn xong.", "Hôm nay: 1 bài · 21 phút · đúng 23/25 câu.",
       gần thi (UX23b): "Làm thêm: Toán · Đề trộn (gần thi).", nút viền #todayExam "Làm như thi · 40 phút", link #todayTopic "Ôn chủ đề: Toán
       · <chủ đề đầu> →"); sang hôm sau thì về thẻ "Hôm nay ôn gì?" với nút chính #todayExam. Na (lớp 6, chưa có bài):
       tab Kết quả chỉ có .empty (hải cẩu đeo kính, nút "Làm bài đầu tiên" tới bài chính của Hôm nay), không có .stats. 20/6/2027: Lịch thi
       của Bin không còn kì thi (.empty). Khối chưa có đề (danh mục đề, bài ôn dạng trang để trống bằng route; không có đề tự nhập): Hôm nay
       và Bài ôn của Bin, "Bài ôn của Bin" của Mẹ Bin có .empty "Nhờ thầy cô nhập đề trong mục Quản trị.", Bố Minh (quản trị) có nút tới
       #/admin/banks; không còn chữ "Quản trị viên".
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux9/ (bản ghép <tên>.jpg; chép sang docs/hinh-ux9/). */
  const OUTUX9 = OUT + "ux9/"; fs.mkdirSync(OUTUX9, { recursive: true });
  const ux9 = { problems: [], shots: [] };
  for (const scheme of ["light", "dark"]) {
    // không dùng service worker: phần "khối chưa có đề" thay danh mục đề bằng route (bản trong đệm không được trộn vào)
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme, serviceWorkers: "block" });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX9: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX9: " + m.text()); });
    const r = (ux9[scheme] = {});
    const check9 = async (label) => {
      (await p.evaluate(audit)).forEach((x) => ux9.problems.push(`UX9 · ${scheme} · ${label}: ${x}`));
      // X49 (Phiên UX9b): không chỗ nào có dấu chấm liền dấu "·" ("… ôn câu sai. · đã ôn 1 lần")
      (await p.evaluate(() => document.body.textContent.replace(/\s+/g, " ").match(/.{0,40}\. ?·.{0,16}/g) || [])).forEach((x) => ux9.problems.push(`UX9 · ${scheme} · ${label}: có ". ·": "${x}"`));
    };
    // dòng mô tả của bài ôn l4-giua-ki-1 trong vùng sel (tab Bài ôn, chi tiết kì thi, "Bài ôn của Bin"); desc: mô tả trong data/modules.js
    const modOf = (sel) => p.evaluate((sel) => { const a = document.querySelector(`${sel} a[href="#/play/l4-giua-ki-1"]`), it = a && a.closest(".item");
      return { t: it ? it.querySelector(".small").textContent.replace(/\s+/g, " ").trim() : "", desc: window.ONTAP_MODULES.find((m) => m.id === "l4-giua-ki-1").desc }; }, sel);
    const snap9 = async (n) => { await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }); await pinTabs(p, true); await p.screenshot({ path: `${OUTUX9}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false); ux9.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (name, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${ids[name]}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const addRes = (list) => p.evaluate((list) => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin");
      const at = (days, h) => { const x = new Date(); x.setDate(x.getDate() - days); x.setHours(h, 10, 0, 0); return x.toISOString(); };
      list.forEach((o) => d.results.push(Object.assign({ id: "ux9" + Math.random().toString(36).slice(2), userId: bin.id, s: 1260, mode: "practice" }, o, { at: at(o.d, o.h) })));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
    }, list);
    // tiến độ của kì gk1-l4 trên tab Bài ôn: chữ, thanh; hàng nút của một môn; dòng bài ôn dạng trang
    const practiceOf = () => p.evaluate(() => {
      const g = document.querySelector('#allPractice details.grp[data-grp="gk1-l4"]'), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const bar = g.querySelector(".grp-prog .bar"), row = (sub) => { const it = [...g.querySelectorAll(".subj")].find((x) => x.querySelector("b").textContent === sub);
        if (!it) return null;
        return { info: f(it.querySelector(".small")), btns: [...it.querySelectorAll(".des a")].map((a) => { const b = a.getBoundingClientRect();
          return { t: f(a), cls: [...a.classList].sort().join(" "), ic: !!a.querySelector(".done-ic[aria-hidden=true]"), aria: a.getAttribute("aria-label"), h: Math.round(b.height * 10) / 10, top: Math.round(b.top), left: Math.round(b.left) }; }),
          nameLeft: Math.round(it.querySelector(".grow > b").getBoundingClientRect().left) }; };
      const mod = [...g.querySelectorAll(".item")].find((x) => x.querySelector('a[href="#/play/l4-giua-ki-1"]'));
      return { prog: f(g.querySelector(".grp-prog .prog-txt")), bold: f(g.querySelector(".grp-prog .prog-txt b")), aria: bar && bar.getAttribute("role") + ":" + bar.getAttribute("aria-label"),
        barH: bar && Math.round(bar.getBoundingClientRect().height), fill: bar && Math.round((bar.firstElementChild.getBoundingClientRect().width / bar.getBoundingClientRect().width) * 100), good: !!bar && bar.classList.contains("good"),
        toan: row("Toán"), tv: row("Tiếng Việt"), mod: mod ? { desc: f(mod.querySelector(".small")), cls: [...mod.querySelector("a").classList].sort().join(" "), t: f(mod.querySelector("a")), aria: mod.querySelector("a").getAttribute("aria-label") } : null };
    });
    // mục tiêu: "tên|số bên phải|dòng nhỏ (Phiên UX23b)|aria-label của thanh"
    const badgesOf = () => p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { goals: [...document.querySelectorAll("#badges .bdg-list .bdg")].map((b) => [".bdg-top b", ".bdg-n", ".bdg-sub"].map((s) => f(b.querySelector(s))).join("|") + "|" + (b.querySelector(".bar") ? b.querySelector(".bar").getAttribute("aria-label") : "")),
        got: [...document.querySelectorAll("#badges .bdg-got .badge.on")].map(f), gotHead: f(document.querySelector("#badges .bdg-got > span")), hint: f(document.querySelector("#badgeHint")), fresh: f(document.querySelector("#newBadge")), chips: document.querySelectorAll("#badges .badge:not(.on)").length }; });
    await p.clock.install({ time: new Date("2026-10-27T17:30:00") });
    await p.goto(BASE + "/");
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin"), na = d.users.find((u) => u.name === "Na");
      const seed = window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l4"), ev = d.events.find((e) => e.id === "gk1-l4");
      ev.banks = seed.banks.slice(); ev.modules = seed.modules.slice(); // lịch mặc định của kì (các bước trước có thể đã bỏ gắn)
      na.parentIds = [d.users.find((u) => u.name === "Mẹ Bin").id];
      d.results = d.results.filter((x) => x.userId !== bin.id && x.userId !== na.id);
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); localStorage.removeItem("ontap_badges_v1");
    });
    await addRes([
      { source: "bank", refId: "toan4-gk1-de1", subject: "Toán", label: "Toán 4 · Giữa kì I · Đề 1", r: 20, t: 25, d: 5, h: 19, wrongTopics: ["Góc và đo góc", "Góc và đo góc"] },
      { source: "bank", refId: "toan4-gk1-de2", subject: "Toán", label: "Toán 4 · Giữa kì I · Đề 2", r: 19, t: 25, d: 3, h: 19 },
      { source: "bank", refId: "toan4-gk1-ngau-nhien", subject: "Toán", label: "Toán 4 · Giữa kì I · Đề ngẫu nhiên", r: 21, t: 25, d: 1, h: 19 },
      { source: "bank", refId: "tv4-gk1-de1", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Giữa kì I · Đề 1", r: 23, t: 25, d: 0, h: 16 }]);
    // Hôm nay: thẻ đã ôn, link, thẻ kì thi, huy hiệu
    await login("Bin", PINS.Bin, "#today");
    r.first = await firstTopic(p, "toan4-gk1-ngau-nhien"); // chủ đề gợi ý: chưa ôn chủ đề nào, Toán đứng đầu ô Môn thi (UX23b)
    r.nTopics = await p.evaluate(() => { const ev = window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l4"), seen = new Set(); // số chủ đề của kì (ma trận các đề trộn, có trong danh mục)
      ev.banks.map((id) => window.ONTAP_SEED_BANKS.find((b) => b.id === id)).filter((b) => b && b.grade === 4 && b.pool).forEach((b) => { const cat = new Set((window.ONTAP_SEED_TOPICS[b.file] || []).map((x) => x[0])); Object.keys(b.pool.matrix).forEach((t) => cat.has(t) && seen.add(b.file + "|" + t)); });
      return seen.size; });
    // hình ở đầu thẻ đã ôn (Phiên UX16, X61): hình đại diện của chính con (span.av.lg 64px): "<rộng>x<cao>|aria-hidden|<emoji hay src:alt:đã tải>|<số hình hải cẩu tung bóng>"
    const doneAv = () => p.evaluate(() => { const a = document.querySelector("#today .done-head > .av.lg"), i = a && a.querySelector("img.art"), b = a && a.getBoundingClientRect();
      return a ? [Math.round(b.width) + "x" + Math.round(b.height), a.getAttribute("aria-hidden"), i ? i.getAttribute("src") + ":" + i.getAttribute("alt") + ":" + (i.complete && i.naturalWidth > 0) : a.textContent.trim(),
        document.querySelectorAll('#today img[src*="hai-cau-bong"]').length].join("|") : ""; });
    await p.waitForFunction(() => [...document.querySelectorAll("#today img.art")].every((i) => i.complete)).catch(() => {});
    r.today = await p.evaluate(() => { const m = document.querySelector("#today"), go = document.querySelector("#todayExam"), tp = document.querySelector("#todayTopic"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { done: m.classList.contains("done"), label: f(m.querySelector(".label")), h1: f(m.querySelector("h1")), line: f(m.querySelector("#todayDone")), tip: f(m.querySelector(".done-tip")),
        go: go && [...go.classList].sort().join(" ") + ":" + f(go) + ":" + go.getAttribute("href"), goH: go && go.getBoundingClientRect().height,
        topic: tp && [...tp.classList].sort().join(" ") + ":" + f(tp) + ":" + tp.getAttribute("href"),
        bg: getComputedStyle(m).backgroundColor, okSoft: (() => { const t = document.createElement("i"); t.style.color = "var(--ok-soft)"; document.body.append(t); const c = getComputedStyle(t).color; t.remove(); return c; })(),
        gone: ["#toBanks", "#nextEvent", "#todayMore", "#recent"].filter((s) => document.querySelector(s)).join() }; }); // Phiên UX22: không còn link, thẻ kì thi, bài phụ, kết quả gần đây
    r.today.av = await doneAv();
    r.badges = await badgesOf();
    await check9("Hôm nay đã ôn"); await snap9("hom-nay");
    // hình đại diện vẽ riêng (X61): thẻ có hình đó (Bin đổi sang hải cẩu đội mũ), không có hình hải cẩu tung bóng; rồi trả lại hình cũ của Bin
    const setAv = (a) => p.evaluate((a) => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")), u = d.users.find((x) => x.name === "Bin"), old = u.avatar; u.avatar = a; localStorage.setItem("ontap_db_v1", JSON.stringify(d)); return old; }, a);
    const oldAv = await setAv("hai-cau-mu");
    await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#today.done");
    await p.waitForFunction(() => [...document.querySelectorAll("#today img.art")].every((i) => i.complete)).catch(() => {});
    r.today.art = await doneAv();
    await check9("Hôm nay đã ôn, hình vẽ riêng");
    r.today.oldAv = oldAv;
    await setAv(oldAv); await p.reload(); await p.waitForSelector("#today.done");
    // tab Bài ôn (Phiên UX23a): bài ôn dạng trang ở bên "Ôn theo chủ đề" (nút vàng của bên này: chủ đề gợi ý, UX23b); tiến độ đề của nhóm kì
    // thi, nút đề đã làm ở bên "Làm đề như thi"
    await p.goto(BASE + "/#/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    r.practiceMod = (await practiceOf()).mod;
    r.topicMains = await p.$$eval("#allPractice .btn.main", (x) => x.map((b) => (b.closest("a.trow") ? "trow:" + b.closest("a.trow").querySelector(".grow b").textContent.trim() : b.getAttribute("href"))));
    await check9("tab Bài ôn, bên chủ đề");
    await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice .grp-prog");
    r.practice = await practiceOf();
    await check9("tab Bài ôn"); await snap9("bai-on");
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline");
    r.calReady = await txt('.ev[data-ev="gk1-l4"] .ready');
    await p.click('.ev[data-ev="gk1-l4"]'); await p.waitForSelector("#evDetail");
    r.evProg = await txt("#evProg"); // chi tiết kì thi của con: dòng tiến độ và link "Ôn cho kì này →" (Phiên UX23a, UX23c), không còn danh sách đề
    await check9("Lịch thi, chi tiết kì thi");
    // làm thêm Tiếng Việt Đề 2 (làm hết đề của kì: "Hết bài ôn" sang hàng "Đã có", UX23b), rồi bài ôn giữa kì I
    await addRes([{ source: "bank", refId: "tv4-gk1-de2", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Giữa kì I · Đề 2", r: 22, t: 25, d: 0, h: 17 }]);
    await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#today");
    r.four = { badges: await badgesOf(), line: await txt("#todayDone") };
    await addRes([{ source: "module", refId: "l4-giua-ki-1", subject: "Tiếng Việt", label: "Tiếng Việt · Ôn tập", mode: "practice", r: 9, t: 10, s: 300, d: 0, h: 17 }]);
    await p.reload(); await p.waitForSelector("#today");
    r.five = { badges: await badgesOf(), line: await txt("#todayDone") };
    await check9("Hôm nay, hết đề"); await snap9("hom-nay-het-de");
    await p.reload(); await p.waitForSelector("#today"); r.five.freshAgain = !!(await p.$("#newBadge"));
    await p.goto(BASE + "/#/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    r.five.practiceMod = (await practiceOf()).mod; r.five.mod = await modOf("#allPractice");
    await check9("tab Bài ôn, hết đề, bên chủ đề");
    await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice .grp-prog");
    r.five.practice = await practiceOf();
    await check9("tab Bài ôn, hết đề"); await snap9("bai-on-het-de");
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline");
    r.five.ready = await txt('.ev[data-ev="gk1-l4"] .ready'); r.five.readyGood = await p.$eval('.ev[data-ev="gk1-l4"] .ready', (x) => x.classList.contains("good")); // thẻ kì thi ở Lịch thi
    await p.click('.ev[data-ev="gk1-l4"]'); await p.waitForSelector("#evDetail");
    r.five.evProg = await txt("#evProg");
    await check9("Lịch thi, chi tiết kì thi, hết đề");
    // Mẹ Bin xem "Bài ôn của Bin": bên Làm đề như thi có ✓ và dòng tiến độ đề; bên chủ đề, bài ôn dạng trang có ✓, nút vẫn ghi "Xem thử"
    await login("Mẹ Bin", PINS["Mẹ Bin"], "#kids");
    await p.goto(BASE + "/#/child/" + ids.Bin + "/practice?cach=thi"); await p.waitForSelector("#allPractice");
    r.parent = await p.evaluate(() => ({ prog: (document.querySelector('#allPractice details.grp[data-grp="gk1-l4"] .prog-txt') || {}).textContent || "",
      done: [...document.querySelectorAll("#allPractice .btn.done")].map((a) => a.textContent.replace(/\s+/g, " ").trim()).join("|"), main: document.querySelectorAll("#allPractice .btn.main").length }));
    await check9("Bài ôn của Bin (Mẹ Bin)"); await snap9("bo-me-bai-on");
    await p.goto(BASE + "/#/child/" + ids.Bin + "/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    r.parent.mod = await modOf("#allPractice");
    Object.assign(r.parent, await p.evaluate(() => ({ modDone: [...document.querySelectorAll("#allPractice .btn.done")].map((a) => a.textContent.replace(/\s+/g, " ").trim()).join("|"), modMain: document.querySelectorAll("#allPractice .btn.main").length })));
    await check9("Bài ôn của Bin (Mẹ Bin), bên chủ đề");
    // mô tả không kết thúc bằng dấu chấm (bài ôn thêm sau này): thêm dấu chấm trước "Đã ôn 1 lần." (sửa tạm trong trang, tải lại là hết)
    await p.evaluate(() => { const m = window.ONTAP_MODULES.find((x) => x.id === "l4-giua-ki-1"); m.desc = m.desc.replace(/\.$/, ""); location.hash = "#/home"; });
    await p.waitForSelector("#kids");
    await p.evaluate((id) => { location.hash = "#/child/" + id + "/practice?cach=chu-de"; }, ids.Bin); await p.waitForSelector("#allPractice");
    r.parent.noDot = await modOf("#allPractice");
    await check9("Bài ôn của Bin (Mẹ Bin), mô tả không có dấu chấm cuối");
    await p.reload(); await p.waitForSelector("#allPractice");
    // sang hôm sau: thẻ "Hôm nay ôn gì?" (gần thi: nút chính #todayExam, UX23b)
    await p.clock.setSystemTime(new Date("2026-10-28T08:00:00"));
    await login("Bin", PINS.Bin, "#today");
    r.next = await p.evaluate(() => { const m = document.querySelector("#today"), go = document.querySelector("#todayExam"); return { done: m.classList.contains("done"), label: m.querySelector(".label").textContent, go: [...go.classList].sort().join(" ") + ":" + go.textContent.replace(/\s+/g, " ").trim() }; });
    // Na chưa có bài: tab Kết quả là trang rỗng
    await login("Na", "4444", "#today");
    r.naGo = await p.$eval("#today :is(#todayGo, #todayPractice, #todayExam, #todayTopic)", (a) => a.getAttribute("href").replace(/\?cach=.*$/, "")); // nút "Làm bài đầu tiên" tới màn mở đề của bài chính
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#view .empty");
    r.na = await p.evaluate(() => { const e = document.querySelector("#view .empty"), img = e.querySelector("img"), b = e.querySelectorAll(".btn"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { id: e.id, img: img.getAttribute("src") + ":" + img.getAttribute("alt") + ":" + Math.round(img.getBoundingClientRect().width), h: f(e.querySelector("h3")), line: f(e.querySelector("p")),
        btn: b.length + ":" + (b[0] ? [...b[0].classList].sort().join(" ") + ":" + f(b[0]) + ":" + b[0].getAttribute("href") : ""), stats: !!document.querySelector(".stats"), sub: !!document.querySelector("#view h2 + .muted"), all: !!document.querySelector("#allResults") }; });
    await check9("Kết quả chưa có bài"); await snap9("ket-qua-rong");
    // 20/6/2027: không còn kì thi của lớp 4
    await p.clock.setSystemTime(new Date("2027-06-20T08:00:00"));
    await login("Bin", PINS.Bin, "#today");
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector("#view h1");
    r.noEv = await p.evaluate(() => { const e = document.querySelector("#noEvents.empty"); return e ? e.querySelector("h3").textContent + "|" + e.querySelector("p").textContent + "|" + e.querySelectorAll(".btn").length : ""; });
    await check9("Lịch thi không còn kì thi"); await snap9("lich-thi-rong");
    // khối chưa có đề: danh mục đề, bài ôn dạng trang để trống; bỏ đề tự nhập
    await c.route("**/data/banks/index.js", (x) => x.fulfill({ contentType: "text/javascript", body: "window.ONTAP_SEED_BANKS = [];" }));
    await c.route("**/data/modules.js", (x) => x.fulfill({ contentType: "text/javascript", body: "window.ONTAP_MODULES = [];" }));
    await p.clock.setSystemTime(new Date("2027-06-21T08:00:00"));
    await p.evaluate(() => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")); d.banks = []; localStorage.setItem("ontap_db_v1", JSON.stringify(d)); });
    const emptyOf = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e || !e.classList.contains("empty")) return ""; const b = e.querySelector(".btn");
      return e.querySelector("h3").textContent + "|" + e.querySelector("p").textContent + "|" + (b ? b.textContent + ":" + b.getAttribute("href") : "") + (/Quản trị viên/.test(document.querySelector("#view").textContent) ? "|có chữ Quản trị viên" : ""); }, sel);
    await login("Bin", PINS.Bin, "#today");
    r.noBank = { today: await emptyOf("#today") };
    await check9("Hôm nay, khối chưa có đề"); await snap9("chua-co-de");
    await p.goto(BASE + "/#/practice"); await p.waitForSelector("#allPractice"); r.noBank.practice = await emptyOf("#noBanks");
    await check9("Bài ôn, khối chưa có đề");
    await login("Mẹ Bin", PINS["Mẹ Bin"], "#kids");
    await p.goto(BASE + "/#/child/" + ids.Bin + "/practice"); await p.waitForSelector("#allPractice"); r.noBank.parent = await emptyOf("#noBanks");
    await login("Bố Minh", PINS["Bố Minh"]);
    await p.goto(BASE + "/#/child/" + ids.Bin + "/practice"); await p.waitForSelector("#allPractice"); r.noBank.admin = await emptyOf("#noBanks");
    await check9("Bài ôn của Bin (quản trị), khối chưa có đề");
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux9/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux9.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux9.shots.includes(n + "-light") || !ux9.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX9}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX9}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX9:", JSON.stringify(ux9.light), "dark:", JSON.stringify(ux9.dark), "problems:", ux9.problems);
  const ux9OK = !ux9.problems.length && ["light", "dark"].every((sc) => { const r = ux9[sc], pr = r.practice, t = r.today, x = r.five.practice, CK = "Hết bài ôn · Kiểm tra giữa học kì I", N = r.nTopics;
    const doneBtn = (b, lb) => b.t === "✓" + lb && b.cls === "btn done sm" && b.ic && b.h === 44 && /, đã làm, lần gần nhất đúng \d+%$/.test(b.aria);
    const plainBtn = (b, lb, rnd) => b.t === lb && b.cls === (rnd ? "btn rnd sm" : "btn sm") && !b.ic && !/đã làm/.test(b.aria); // nền nhạt (UX22: chỉ bài chính là nút vàng)
    const ltr = (row) => row.btns.every((b, i) => (i ? b.top > row.btns[i - 1].top || (b.top === row.btns[i - 1].top && b.left > row.btns[i - 1].left) : b.left === row.nameLeft)); // đọc từ trái sang, nút đầu căn trái dưới tên môn (360px)
    return t.done && t.label === "Hôm nay" && t.h1 === "Hôm nay bạn đã ôn xong." && t.line === "Hôm nay: 1 bài · 21 phút · đúng 23/25 câu. Nghỉ một chút, hoặc làm thêm một bài nếu muốn."
      && t.tip === "Làm thêm: Toán · Đề trộn (gần thi)." && t.oldAv === "🐣" && t.av === "64x64|true|🐣|0" && t.art === "64x64|true|icons/avatars/hai-cau-mu.svg::true|0" && t.go === "btn ghost go:Làm như thi · 40 phút Tính giờ, chấm điểm khi nộp bài:#/quiz/toan4-gk1-ngau-nhien?cach=thi" && t.goH >= 44 && t.bg === t.okSoft
      && !!r.first && t.topic === `linkbtn:Ôn chủ đề: Toán · ${r.first.t} →:${r.first.href}?cach=on-luyen` && !t.gone
      && N === 16 && r.badges.goals.join("/") === `${CK}||Ôn 0/${N} chủ đề hoặc làm 3/4 đề|Đã ôn 0 trên ${N} chủ đề, đã làm 3 trên 4 đề/Chuỗi 3 ngày|2/3 ngày||Đã ôn 2 trên 3 ngày liền` && !r.badges.got.length && !r.badges.gotHead && !r.badges.chips && !r.badges.fresh
      && r.badges.hint === "Ôn thêm ngày mai là có “Chuỗi 3 ngày”. Ôn hết chủ đề hoặc làm hết đề của kì này là có “Hết bài ôn”."
      && pr.prog === "Đã làm 3/4 đề · đúng 83%" && pr.bold === "3/4" && pr.aria === "img:Đã làm 3 trên 4 đề" && pr.barH === 6 && pr.fill === 75 && !pr.good && r.calReady === "Đã làm 3/4 đề"
      && !!pr.toan && pr.toan.info === "Đã làm 2/2 đề · mỗi đề 25 câu, 40 phút" && pr.toan.btns.length === 3 && doneBtn(pr.toan.btns[0], "Đề 1") && doneBtn(pr.toan.btns[1], "Đề 2")
      && pr.toan.btns[2].t === "Đề trộn" && pr.toan.btns[2].cls === "btn main rnd sm" && /, nên làm trước$/.test(pr.toan.btns[2].aria) // gần thi: bài chính là Đề trộn của Toán (UX23b)
      && pr.toan.btns[0].aria === "Toán 4 · Giữa kì I · Đề 1, đã làm, lần gần nhất đúng 80%" && ltr(pr.toan)
      && !!pr.tv && pr.tv.info === "Đã làm 1/2 đề · mỗi đề 25 câu, 40 phút" && doneBtn(pr.tv.btns[0], "Đề 1") && plainBtn(pr.tv.btns[1], "Đề 2") && plainBtn(pr.tv.btns[2], "Đề trộn", true) && ltr(pr.tv)
      // bài ôn dạng trang không còn là bài chính (kì có chủ đề, UX23b): nút nền nhạt; nút vàng duy nhất của bên chủ đề là chủ đề gợi ý
      && !pr.mod && !!r.practiceMod && r.practiceMod.cls === "btn sm" && r.practiceMod.t === "Vào ôn" && !r.practiceMod.aria && !/đã ôn/.test(r.practiceMod.desc) && r.topicMains.join() === "trow:" + r.first.t
      && pr.toan.btns.concat(pr.tv.btns).filter((b) => /main/.test(b.cls)).length === 1 && r.evProg === "Đã làm 3/4 đề"
      // làm hết đề của kì (4/4): có "Hết bài ôn" (UX23b), chúc mừng một lần
      && r.four.badges.goals.join("/") === "Chuỗi 3 ngày|2/3 ngày||Đã ôn 2 trên 3 ngày liền" && r.four.badges.got.join("|") === CK && r.four.badges.fresh === `Bạn vừa nhận huy hiệu “${CK}”!` /* không còn 🎯, 🎉 (UX26) */
      && r.four.badges.hint === "Ôn thêm ngày mai là có “Chuỗi 3 ngày”." && r.four.line === "Hôm nay: 2 bài · 42 phút · đúng 45/50 câu. Nghỉ một chút, hoặc làm thêm một bài nếu muốn."
      && r.five.badges.goals.join("/") === "Chuỗi 3 ngày|2/3 ngày||Đã ôn 2 trên 3 ngày liền" && r.five.badges.gotHead === "Đã có:" && r.five.badges.got.join("|") === CK
      && r.five.badges.hint === "Ôn thêm ngày mai là có “Chuỗi 3 ngày”." && !r.five.badges.fresh && !r.five.freshAgain
      && r.five.ready === "Đã làm 4/4 đề" && r.five.readyGood // kì có chủ đề: "Đã ôn … chủ đề · làm … đề", bỏ bên là 0; làm hết đề thì màu ok
      && x.prog === "Đã làm hết 4 đề · đúng 84%" && x.good && x.fill === 100 && !!r.five.practiceMod && r.five.practiceMod.cls === "btn done sm" && r.five.practiceMod.t === "✓Vào ôn" && r.five.practiceMod.aria === "Vào ôn, đã làm, lần gần nhất đúng 90%"
      && r.five.evProg === "Đã làm 4/4 đề"
      // X49 (Phiên UX9b): "… ôn câu sai. Đã ôn 1 lần." ở tab Bài ôn, chi tiết kì thi của Bin, "Bài ôn của Bin"; mô tả không có dấu chấm cuối thì thêm dấu chấm
      && /ôn câu sai\.$/.test(r.five.mod.desc) && [r.five.practiceMod.desc, r.five.mod.t, r.parent.mod.t].every((t) => t === r.five.mod.desc + " Đã ôn 1 lần.")
      && r.parent.noDot.desc === r.five.mod.desc.slice(0, -1) && r.parent.noDot.t === r.five.mod.desc + " Đã ôn 1 lần."
      && x.tv.btns.map((b) => b.cls).join() === "btn done sm,btn done sm,btn rnd sm" && x.toan.btns.map((b) => b.cls).join() === "btn done sm,btn done sm,btn main rnd sm" // bài chính: Toán · Đề trộn (gần thi, chưa làm như thi)
      && r.parent.prog === x.prog && r.parent.done === "✓Đề 1|✓Đề 2|✓Đề 1|✓Đề 2" && !r.parent.main && r.parent.modDone === "✓Xem thử" && !r.parent.modMain
      && !r.next.done && r.next.label === "Hôm nay ôn gì?" && r.next.go === "btn go main:Làm như thi · 40 phút Tính giờ, chấm điểm khi nộp bài"
      && r.na.id === "noResults" && r.na.img === "icons/avatars/hai-cau-kinh.svg::96" && r.na.h === "Chưa có bài nào" && r.na.line === "Làm bài đầu tiên nhé. Điểm, môn và chủ đề hay sai sẽ hiện ở đây."
      && r.na.btn === `1:btn main:Làm bài đầu tiên:${r.naGo}` && !r.na.stats && !r.na.sub && !r.na.all
      && r.noEv === "Không còn kì thi nào|Năm học này đã hết các kì thi. Bạn vẫn ôn lại được ở tab Bài ôn.|0"
      && r.noBank.today === "Chưa có bài ôn cho lớp 4|Nhờ thầy cô nhập đề trong mục Quản trị.|" && r.noBank.practice === r.noBank.today && r.noBank.parent === r.noBank.today
      && r.noBank.admin === "Chưa có bài ôn cho lớp 4|Bạn có thể nhập đề ở tab Ngân hàng đề.|Mở Ngân hàng đề:#/admin/banks"; });

  step("answer sheet on the result screen (UX11, X42)");
  /* Phiên UX11 (docs/CAI-TIEN-UX-3X.md, mục 4): ngày giả lập 27/10/2026 18:00, 360px sáng/tối. Bin ôn luyện Toán 4 · Cuối kì I · Đề 3
     (25 câu), trả lời sai câu thứ 5, 10, 18, 23 của lượt, còn lại đúng. Màn kết quả: ngay sau hàng nút "Ôn lại 4 câu sai" / "Làm lại cả đề"
     là bảng câu #qzSheet "Bảng câu": 25 ô 48px, 5 hàng × 5 ô, ✗ ở đúng 4 câu sai (bằng số câu ở "Câu cần xem lại"), ✓ ở câu khác, chú thích
     "Đúng (21) · Chưa đúng (4)", dòng "Chạm vào số câu để xem lại câu đó.". Chạm ô câu sai thì câu đó ở "Câu cần xem lại" mở, nằm trong
     khung nhìn (dưới thanh trên dính), focus ở dòng tóm tắt. Chạm ô câu đúng thì hộp #qzPeek ngay dưới lưới ghi "Câu 7 · Đúng", câu hỏi
     của câu 7, đáp án, link báo câu sai; chạm ô khác thì thay nội dung; chạm lại ô đó thì đóng; "Đóng" thì đóng và focus về ô. Lượt "Ôn lại
     câu sai" (đúng cả 4) chỉ có 4 ô ✓. Làm như thi: trả lời 2 câu rồi nộp, 23 câu chưa làm là ✗ (bằng số câu cần xem lại). Đề tính điểm (K5),
     đề Tiếng Anh (TA2) kiểm tra ở bước của chúng. audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux11/ (bản ghép <tên>.jpg; chép
     sang docs/hinh-ux11/): bang-cau, xem-cau-dung, mo-cau-sai, on-lai, lam-nhu-thi. */
  const OUTUX11 = OUT + "ux11/"; fs.mkdirSync(OUTUX11, { recursive: true });
  const ux11 = { problems: [], shots: [] }, BAD11 = [5, 10, 18, 23];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX11: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX11: " + m.text()); });
    const r = (ux11[scheme] = {});
    const check11 = async (label) => (await p.evaluate(audit)).forEach((x) => ux11.problems.push(`UX11 · ${scheme} · ${label}: ${x}`));
    const snap11 = async (n, here) => { await p.evaluate((here) => { if (!here) scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; }, here); await p.screenshot({ path: `${OUTUX11}${n}-${scheme}.png`, fullPage: !here }); ux11.shots.push(`${n}-${scheme}`); };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const cell = (n) => `#qzSheet .qz-cell[data-i="${n - 1}"]`;
    const peekOf = () => p.evaluate(() => { const b = document.querySelector("#qzPeek"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { shown: !b.hidden, head: f(b.querySelector(".row b")), close: f(b.querySelector("#qzPeekClose")), q: f(b.querySelector(".row + div")), ans: f(b.querySelector(".small")), rp: !!b.querySelector(".rp-link"),
        open: [...document.querySelectorAll('#qzSheet .qz-cell[aria-expanded="true"]')].map((x) => +x.dataset.i + 1).join() }; });
    await p.clock.install({ time: new Date("2026-10-27T18:00:00") });
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    await p.goto(BASE + "/#/quiz/toan4-ck1-de3"); await p.waitForSelector("#qPractice");
    const Q = await p.evaluate(() => Store.bank("toan4-ck1-de3").questions), seen = [];
    await p.click("#qPractice");
    for (let i = 0; i < 30 && !(await p.$(".score")); i++) {
      const q = await currentOn(p, Q); if (!q) { ux11.problems.push(`UX11 · ${scheme}: không nhận ra câu ${i + 1}`); break; }
      seen.push(q);
      if (!(await answerOn(p, q, !BAD11.includes(i + 1)))) { ux11.problems.push(`UX11 · ${scheme}: không trả lời được câu ${i + 1}`); break; }
      await p.click("#qzGo");
    }
    await endRecap(p); await p.waitForSelector(".score");
    r.sheet = await sheetOf(p);
    r.aria = await p.evaluate(() => [1, 5].map((n) => { const b = document.querySelector(`#qzSheet .qz-cell[data-i="${n - 1}"]`); return b.getAttribute("aria-label") + "|" + b.getAttribute("aria-expanded"); }).join("/"));
    r.retryBtn = await txt("#qzRetry");
    await check11("màn kết quả, bảng câu"); await snap11("bang-cau");
    // chạm ô câu sai: câu đó ở "Câu cần xem lại" mở, trong khung nhìn, focus ở dòng tóm tắt
    await p.click(cell(18)); await p.waitForTimeout(150);
    r.bad = await p.evaluate(() => { const d = document.querySelector("#qzRv18"), s = d && d.querySelector("summary"), rc = s && s.getBoundingClientRect(), top = document.querySelector(".top").getBoundingClientRect().bottom;
      return { open: !!d && d.open, inView: !!rc && rc.top >= top - 1 && rc.bottom <= innerHeight, focus: document.activeElement === s, head: s ? s.textContent.replace(/\s+/g, " ").trim().slice(0, 10) : "", others: document.querySelectorAll("#qzReview details.rv[open]").length }; });
    await check11("chạm ô câu sai"); await snap11("mo-cau-sai", true);
    // chạm ô câu đúng: hộp #qzPeek ghi số câu, câu hỏi của câu đó; ô khác thay nội dung; chạm lại thì đóng; "Đóng" đóng và focus về ô
    await p.click(cell(7)); await p.waitForSelector("#qzPeek:not([hidden])");
    r.peek7 = await peekOf(); r.q7 = flatQ(r.peek7.q) === flatQ(String(seen[6].q).replace(/___/g, "…"));
    await check11("hộp xem câu đúng"); await p.evaluate(() => document.querySelector("#qzSheet").scrollIntoView({ block: "start" })); await snap11("xem-cau-dung", true);
    await p.click(`#qzPeek .rp-link`); r.rpBox = !!(await p.$("#qzPeek .rp-area .report-box")); await p.click("#qzPeek .rp-no");
    await p.click(cell(8)); r.peek8 = await peekOf(); r.q8 = flatQ(r.peek8.q) === flatQ(String(seen[7].q).replace(/___/g, "…"));
    await p.click(cell(8)); r.again8 = await peekOf();
    await p.click(cell(9)); await p.click("#qzPeekClose"); r.close9 = await peekOf(); r.focus9 = await p.evaluate(() => document.activeElement && document.activeElement.dataset.i === "8");
    // ôn lại câu sai: lượt 4 câu, đúng hết, bảng chỉ có 4 ô ✓
    await p.click("#qzRetry"); await p.waitForSelector(".qcard");
    for (let i = 0; i < 6 && !(await p.$(".score")); i++) { const q = await currentOn(p, Q); if (!q) break; await answerOn(p, q, true); await p.click("#qzGo"); }
    await endRecap(p); await p.waitForSelector(".score");
    r.retry = await sheetOf(p); r.retryLabel = await txt("#qzScore .label");
    await check11("ôn lại câu sai"); await snap11("on-lai");
    // làm như thi: 2 câu rồi nộp, 23 câu chưa làm là ✗
    await p.goto(BASE + "/#/home"); await p.goto(BASE + "/#/quiz/toan4-ck1-de3"); await p.waitForSelector("#qExam"); await p.click("#qExam");
    for (let i = 0; i < 2; i++) { const q = await currentOn(p, Q); if (q) await answerOn(p, q, true); }
    await p.click("#qzSubmit"); await p.click("#qzYes"); await p.waitForSelector(".score");
    r.exam = await sheetOf(p);
    await check11("làm như thi, nộp sớm"); await snap11("lam-nhu-thi");
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux11/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux11.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux11.shots.includes(n + "-light") || !ux11.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX11}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX11}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX11:", JSON.stringify(ux11.light), "dark:", JSON.stringify(ux11.dark), "problems:", ux11.problems);
  const ST11 = Array.from({ length: 25 }, (_, i) => (BAD11.includes(i + 1) ? "x" : "o")).join("");
  const ux11OK = !ux11.problems.length && ["light", "dark"].every((sc) => { const r = ux11[sc], sh = r.sheet;
    return sh && sh.label === "Bảng câu" && sh.st === ST11 && sh.rows === "5,5,5,5,5" && sh.h === "48" && sh.review === 4 && sh.key === "Đúng (21)Chưa đúng (4)" && sh.tap === "Chạm vào số câu để xem lại câu đó." && sh.after && sh.peek
      && r.aria === "Câu 1, đúng|false/Câu 5, chưa đúng|null" && r.retryBtn === "Ôn lại 4 câu sai"
      && r.bad.open && r.bad.inView && r.bad.focus && r.bad.head.startsWith("Câu 18 · ") && r.bad.others === 1
      && r.peek7.shown && r.peek7.head === "Câu 7 · Đúng" && r.peek7.close === "Đóng" && r.q7 && /^Đáp án: \S/.test(r.peek7.ans) && r.peek7.rp && r.peek7.open === "7" && r.rpBox
      && r.peek8.shown && r.peek8.head === "Câu 8 · Đúng" && r.q8 && r.peek8.open === "8" && !r.again8.shown && r.again8.open === "" && !r.close9.shown && r.focus9
      && r.retry && r.retry.st === "oooo" && r.retry.review === 0 && r.retry.key === "Đúng (4)" && / · Ôn lại câu sai$/.test(r.retryLabel)
      && r.exam && r.exam.st === "oo" + "x".repeat(23) && r.exam.review === 23 && r.exam.key === "Đúng (2)Chưa đúng (23)"; });

  step("phone calendar: exam file, study reminder (UX10, X41)");
  /* Phiên UX10 (docs/CAI-TIEN-UX-3X.md, mục 4): ngày giả lập 28/10/2026 18:00 (thứ tư), 360px sáng/tối, bản lưu trên máy.
     - Mẹ Bin: trang chủ có thẻ "Nhắc con ôn bài" #studyRemind ngay dưới mục Các con: 7 nút T2–CN một hàng (cao ≥ 44px, aria-pressed,
       mặc định T2–T6), giờ 19:30, nút chính có biểu tượng. Bỏ T6, chọn T7, giờ 20:15, bấm nút: tải về onup-nhac-on-bai.ics (toast "Mở file
       vừa tải…"): UTF-8, CRLF, dòng ≤ 75 byte, VTIMEZONE Asia/Ho_Chi_Minh +0700, DTSTART hôm nay 20:15 (thứ tư có trong ngày đã chọn), 20 phút,
       RRULE BYDAY=MO,TU,WE,TH,SA, nhắc đúng giờ. Chỉ chọn CN: DTSTART là chủ nhật 1/11. Không chọn ngày nào: toast, không tải. Tải lại trang:
       giữ lựa chọn gần nhất.
     - Lịch thi, tab Lớp 4, chi tiết Kiểm tra giữa học kì I: #evIcs ngay sau dòng ngày, một nút "Thêm vào lịch điện thoại", dòng nhắc 19:00
       và dòng ngày dự kiến; file onup-gk1-l4.ics: sự kiện cả ngày từ ngày đầu đến ngày cuối cộng 1, UID gk1-l4-l4@onup, tên "… · Lớp 4 (dự
       kiến)", môn, phạm vi, địa chỉ app, hai lời nhắc -P6DT5H, -PT5H. Tab "Cả hai khối", IOE cấp trường: hai nút "· Lớp 4", "· Lớp 6"; nút lớp 6
       cho UID ioe-truong-l6@onup, chữ mỗi nút một dòng; tab Lớp 6 thì một nút. Mốc năm học: không có nút.
     - Máy chia sẻ được file (giả lập navigator.canShare, navigator.share, (any-pointer: coarse)): mở bảng chia sẻ với file .ics, không tải;
       hủy thì thôi (không tải, không báo); lỗi khác thì tải.
     - Bin: chi tiết kì thi mở từ tab Lịch thi của Bin cũng có nút (mọi vai trò; trước Phiên UX22 mở từ thẻ kì thi ở Hôm nay).
     Ảnh 360px sáng/tối ở tests/screenshots/ux10/ (bản ghép <tên>.jpg; chép sang docs/hinh-ux10/): nhac-on-bai, ki-thi, ki-thi-hai-khoi. */
  const OUTUX10 = OUT + "ux10/"; fs.mkdirSync(OUTUX10, { recursive: true });
  const ux10 = { problems: [], shots: [] };
  const ICS_STUB = () => {
    window.__share = { mode: "off", calls: [] };
    const mm = window.matchMedia.bind(window);
    window.matchMedia = (q) => (q === "(any-pointer: coarse)" && __share.mode !== "off" ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : mm(q));
    Object.defineProperty(navigator, "canShare", { configurable: true, value: (d) => __share.mode !== "off" && !!(d && d.files && d.files.length) });
    Object.defineProperty(navigator, "share", { configurable: true, value: (d) => {
      __share.calls.push({ files: (d.files || []).map((f) => f.name + "|" + f.type).join(), title: d.title });
      if (__share.mode === "abort") return Promise.reject(new DOMException("Share canceled", "AbortError"));
      if (__share.mode === "fail") return Promise.reject(new DOMException("Not allowed", "NotAllowedError"));
      return Promise.resolve();
    } });
  };
  /* Đọc file lịch: chữ UTF-8 (byte của "ô" là c3 b4), mọi dòng kết thúc bằng CRLF, dòng ≤ 75 byte; trả các dòng đã mở gập. */
  const icsRead = (buf) => {
    const raw = buf.toString("utf8"), lines = raw.split("\r\n");
    return { utf8: buf.includes(Buffer.from("ô", "utf8")) && !raw.includes("�"), crlf: raw.endsWith("\r\n") && !/[^\r]\n/.test(raw) && !/\r[^\n]/.test(raw),
      short: lines.every((l) => Buffer.byteLength(l, "utf8") <= 75), lines: raw.replace(/\r\n[ \t]/g, "").split("\r\n").filter(Boolean) };
  };
  const icsVal = (f, key) => { const l = f.lines.find((x) => x.startsWith(key + ":")); return l == null ? null : l.slice(key.length + 1); };
  const icsPlain = (v) => (v == null ? null : v.replace(/\\n/g, "\n").replace(/\\([;,\\])/g, "$1"));
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX10: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX10: " + m.text()); });
    let dls = 0; p.on("download", () => dls++);
    await p.addInitScript(ICS_STUB);
    const r = (ux10[scheme] = {});
    const check10 = async (label) => (await p.evaluate(audit)).forEach((x) => ux10.problems.push(`UX10 · ${scheme} · ${label}: ${x}`));
    const snap10 = async (n, sel) => {
      await p.evaluate((sel) => { const t = document.querySelector("#toast"); if (t) t.hidden = true; if (!sel) return scrollTo(0, 0); document.querySelector(sel).scrollIntoView({ block: "start" }); scrollBy(0, -72); }, sel);
      await p.screenshot({ path: `${OUTUX10}${n}-${scheme}.png`, fullPage: !sel }); ux10.shots.push(`${n}-${scheme}`);
    };
    const toastNow = () => p.evaluate(() => { const t = document.querySelector("#toast"); return t && !t.hidden ? t.textContent : ""; });
    const hush = () => p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
    const fetchIcs = async (sel) => { await hush(); const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 5000 }), p.click(sel)]);
      return Object.assign(icsRead(fs.readFileSync(await dl.path())), { name: dl.suggestedFilename(), toast: await toastNow() }); };
    const card = () => p.evaluate(() => { const b = document.querySelector("#studyRemind"), t = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const days = [...b.querySelectorAll(".day-pick button")], add = b.querySelector("#rmAdd");
      return { after: b.previousElementSibling && b.previousElementSibling.id, h3: t(b.querySelector("h3")), notes: [...b.querySelectorAll("p.small.muted")].map(t),
        labels: [...b.querySelectorAll(".field > span")].map(t), days: days.map((x) => x.textContent).join(), pressed: days.map((x) => (x.getAttribute("aria-pressed") === "true" ? 1 : 0)).join(""),
        aria: days.map((x) => x.getAttribute("aria-label")).join(), h: Math.min(...days.map((x) => x.getBoundingClientRect().height)), row: new Set(days.map((x) => Math.round(x.getBoundingClientRect().top))).size,
        time: b.querySelector("#rmTime").value, type: b.querySelector("#rmTime").type, add: t(add), main: add.classList.contains("main"), icon: !!add.querySelector("svg"), addH: add.getBoundingClientRect().height }; });
    await p.clock.install({ time: new Date("2026-10-28T18:00:00") });
    await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await p.fill("#pinIn", PINS["Mẹ Bin"]); await p.waitForSelector("#kids");
    await p.evaluate(() => { try { localStorage.removeItem("ontap_remind_v1"); } catch (e) { /* bỏ qua */ } }); await p.reload(); await p.waitForSelector("#studyRemind");
    r.card = await card();
    await check10("trang chủ phụ huynh, thẻ nhắc ôn bài"); await snap10("nhac-on-bai");
    // bỏ T6, chọn T7, giờ 20:15: file lặp theo tuần
    await p.click('#studyRemind [data-day="4"]'); await p.click('#studyRemind [data-day="5"]'); await p.fill("#rmTime", "20:15");
    const f1 = await fetchIcs("#rmAdd");
    r.study = { name: f1.name, toast: f1.toast, utf8: f1.utf8, crlf: f1.crlf, short: f1.short, tz: icsVal(f1, "TZID"), off: icsVal(f1, "TZOFFSETTO"), start: icsVal(f1, "DTSTART;TZID=Asia/Ho_Chi_Minh"),
      dur: icsVal(f1, "DURATION"), rule: icsVal(f1, "RRULE"), sum: icsPlain(icsVal(f1, "SUMMARY")), desc: icsPlain(icsVal(f1, "DESCRIPTION")), trig: icsVal(f1, "TRIGGER"), act: icsVal(f1, "ACTION"),
      tzBlock: f1.lines.indexOf("BEGIN:VTIMEZONE") > 0 && f1.lines.indexOf("BEGIN:VTIMEZONE") < f1.lines.indexOf("BEGIN:VEVENT") };
    // chỉ chủ nhật: bắt đầu chủ nhật 1/11
    for (const d of [0, 1, 2, 3, 5]) await p.click(`#studyRemind [data-day="${d}"]`);
    await p.click('#studyRemind [data-day="6"]');
    const f2 = await fetchIcs("#rmAdd"); r.sunday = icsVal(f2, "DTSTART;TZID=Asia/Ho_Chi_Minh") + " " + icsVal(f2, "RRULE");
    // không chọn ngày nào: không tải
    await p.click('#studyRemind [data-day="6"]'); await hush(); const n0 = dls; await p.click("#rmAdd"); await p.waitForTimeout(400);
    r.none = { toast: await toastNow(), dl: dls - n0 };
    await p.click('#studyRemind [data-day="6"]');
    await p.reload(); await p.waitForSelector("#studyRemind"); r.kept = await card();
    // chi tiết kì thi: tab Lớp 4, Kiểm tra giữa học kì I
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline"); await p.click('.tabs [data-g="4"]'); await p.click('[data-ev="gk1-l4"]'); await p.waitForSelector("#evDetail #evIcs");
    r.ev = await p.evaluate(() => { const box = document.querySelector("#evIcs"), prev = box.previousElementSibling, btns = [...box.querySelectorAll("button")], t = (x) => x.textContent.replace(/\s+/g, " ").trim();
      const pr = box.closest(".panel").getBoundingClientRect(), b0 = btns[0].getBoundingClientRect();
      return { prev: prev && prev.tagName + ":" + t(prev), btns: btns.map(t), main: btns.some((b) => b.classList.contains("main")), icon: !!btns[0].querySelector("svg"), h: b0.height, wide: b0.width >= pr.width - 34, note: t(box.querySelector("p")), ev: Store.event("gk1-l4") }; });
    await check10("chi tiết kì thi"); await snap10("ki-thi", "#evDetail");
    const f3 = await fetchIcs("#evIcs [data-ics]");
    const end1 = (() => { const d = new Date(r.ev.ev.end + "T00:00:00"); d.setDate(d.getDate() + 1); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`; })();
    r.exam = { name: f3.name, toast: f3.toast, utf8: f3.utf8, crlf: f3.crlf, short: f3.short, uid: icsVal(f3, "UID"), start: icsVal(f3, "DTSTART;VALUE=DATE"), end: icsVal(f3, "DTEND;VALUE=DATE"), endOK: icsVal(f3, "DTEND;VALUE=DATE") === end1,
      startOK: icsVal(f3, "DTSTART;VALUE=DATE") === r.ev.ev.start.replace(/-/g, ""), sum: icsPlain(icsVal(f3, "SUMMARY")), descRaw: icsVal(f3, "DESCRIPTION"), desc: icsPlain(icsVal(f3, "DESCRIPTION")),
      trig: f3.lines.filter((l) => l.startsWith("TRIGGER:")).join(), acts: f3.lines.filter((l) => l === "ACTION:DISPLAY").length, alarms: f3.lines.filter((l) => l === "BEGIN:VALARM").length, events: f3.lines.filter((l) => l === "BEGIN:VEVENT").length };
    // máy chia sẻ được file: bảng chia sẻ, hủy thì thôi, lỗi khác thì tải
    await p.evaluate(() => (__share.mode = "ok")); await hush(); let n1 = dls; await p.click("#evIcs [data-ics]"); await p.waitForTimeout(400);
    r.share = { calls: await p.evaluate(() => JSON.stringify(__share.calls)), dl: dls - n1, toast: await toastNow() };
    await p.evaluate(() => (__share.mode = "abort")); n1 = dls; await p.click("#evIcs [data-ics]"); await p.waitForTimeout(400);
    r.abort = { calls: await p.evaluate(() => __share.calls.length), dl: dls - n1, toast: await toastNow() };
    await p.evaluate(() => (__share.mode = "fail"));
    const f4 = await fetchIcs("#evIcs [data-ics]"); r.fail = { calls: await p.evaluate(() => __share.calls.length), name: f4.name, toast: f4.toast };
    await p.evaluate(() => (__share.mode = "off"));
    // kì thi hai khối ở tab "Cả hai khối": mỗi khối một nút; tab Lớp 6: một nút
    await p.click('.tabs [data-g="0"]'); await p.click('[data-ev="ioe-truong"]'); await p.waitForSelector("#evDetail #evIcs");
    r.ioe = await p.$$eval("#evIcs [data-ics]", (b) => b.map((x) => x.dataset.ics + "=" + x.textContent.replace(/\s+/g, " ").trim()).join("|"));
    r.ioeLines = await p.$$eval("#evIcs [data-ics]", (b) => Math.max(...b.map((x) => { const tops = new Set(); [...x.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).forEach((n) => { const t = document.createRange(); t.selectNodeContents(n); [...t.getClientRects()].forEach((q) => tops.add(Math.round(q.top))); }); return tops.size; })));
    await check10("kì thi hai khối"); await snap10("ki-thi-hai-khoi", "#evDetail");
    const f5 = await fetchIcs('#evIcs [data-ics="6"]'); r.ioeFile = icsVal(f5, "UID") + " | " + icsPlain(icsVal(f5, "SUMMARY"));
    await p.click('.tabs [data-g="6"]'); await p.click('[data-ev="ioe-truong"]'); await p.waitForSelector("#evDetail");
    r.ioe6 = await p.$$eval("#evIcs [data-ics]", (b) => b.map((x) => x.dataset.ics).join());
    await p.click('.tabs [data-g="4"]'); await p.click('[data-ev="het-hk1"]'); await p.waitForSelector("#evDetail");
    r.moc = !!(await p.$("#evIcs"));
    // Bin: chi tiết kì thi mở từ tab Lịch thi (Phiên UX22 bỏ thẻ kì thi tiếp theo ở Hôm nay)
    await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline");
    await p.click(".timeline [data-ev]"); await p.waitForSelector("#evDetail");
    r.student = await p.$$eval("#evIcs [data-ics]", (b) => b.map((x) => x.dataset.ics).join());
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux10/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux10.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux10.shots.includes(n + "-light") || !ux10.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX10}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX10}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX10:", JSON.stringify(ux10.light), "dark:", JSON.stringify(ux10.dark), "problems:", ux10.problems);
  const APP = BASE + "/";
  const ux10OK = !ux10.problems.length && ["light", "dark"].every((sc) => { const r = ux10[sc], k = r.card, s = r.study, x = r.exam;
    return k.after === "kids" && k.h3 === "Nhắc con ôn bài" && k.notes.join("|") === "Thêm lời nhắc vào lịch điện thoại. Máy nhắc vào giờ đã chọn, kể cả khi không mở app.|Muốn đổi giờ: xóa lời nhắc cũ trong ứng dụng Lịch rồi thêm lại."
      && k.labels.join() === "Ngày nhắc,Giờ nhắc" && k.days === "T2,T3,T4,T5,T6,T7,CN" && k.pressed === "1111100" && k.aria === "Thứ hai,Thứ ba,Thứ tư,Thứ năm,Thứ sáu,Thứ bảy,Chủ nhật" && k.h >= 44 && k.row === 1
      && k.time === "19:30" && k.type === "time" && k.add === "Thêm vào lịch điện thoại" && k.main && k.icon && k.addH >= 44
      && s.name === "onup-nhac-on-bai.ics" && s.toast === "Mở file vừa tải để thêm vào Lịch." && s.utf8 && s.crlf && s.short && s.tz === "Asia/Ho_Chi_Minh" && s.off === "+0700" && s.tzBlock
      && s.start === "20261028T201500" && s.dur === "PT20M" && s.rule === "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,SA" && s.sum === "OnUp: ôn bài 20 phút" && s.desc === "Mở OnUp để ôn bài: " + APP && s.trig === "PT0M" && s.act === "DISPLAY"
      && r.sunday === "20261101T201500 FREQ=WEEKLY;BYDAY=SU" && r.none.toast === "Chọn ít nhất một ngày nhắc." && r.none.dl === 0 && r.kept.pressed === "0000001" && r.kept.time === "20:15"
      && /^P:.*2\/11 – 13\/11\/2026/.test(r.ev.prev) && r.ev.btns.join() === "Thêm vào lịch điện thoại" && !r.ev.main && r.ev.icon && r.ev.h >= 44 && r.ev.wide
      && r.ev.note === "Máy nhắc trước 7 ngày và 1 ngày, lúc 19:00. Ngày còn dự kiến: trường báo lịch thì sửa ngày, rồi thêm lại."
      && x.name === "onup-gk1-l4.ics" && x.toast === "Mở file vừa tải để thêm vào Lịch." && x.utf8 && x.crlf && x.short && x.uid === "gk1-l4-l4@onup" && x.start === "20261102" && x.end === "20261114" && x.startOK && x.endOK
      && x.sum === "Kiểm tra giữa học kì I · Lớp 4 (dự kiến)" && x.descRaw.includes("Môn: Toán\\, Tiếng Việt") && x.desc === `Môn: Toán, Tiếng Việt\nPhạm vi: ${r.ev.ev.scope}\nÔn bài trên OnUp: ${APP}`
      && x.trig === "TRIGGER:-P6DT5H,TRIGGER:-PT5H" && x.acts === 2 && x.alarms === 2 && x.events === 1
      && r.share.calls === '[{"files":"onup-gk1-l4.ics|text/calendar","title":"Thêm vào Lịch"}]' && r.share.dl === 0 && r.share.toast === ""
      && r.abort.calls === 2 && r.abort.dl === 0 && r.abort.toast === "" && r.fail.calls === 3 && r.fail.name === "onup-gk1-l4.ics" && r.fail.toast === "Mở file vừa tải để thêm vào Lịch."
      && r.ioe === "4=Thêm vào lịch · Lớp 4|6=Thêm vào lịch · Lớp 6" && r.ioeLines === 1 && r.ioeFile === "ioe-truong-l6@onup | IOE cấp trường · Lớp 6" && r.ioe6 === "6" && !r.moc && r.student === "4"; });

  step("practice 10 questions of a weak topic (UX14, X48)");
  /* Phiên UX14 (docs/CAI-TIEN-UX-3X.md, mục 4): ngày giả lập 28/10/2026 19:00, 360px sáng/tối, bản lưu trên máy. Kết quả 30 ngày của Bin
     (lớp 4) ghi thẳng vào kho: Toán 4 · Giữa kì I · Đề 1 sai "Góc và đo góc" 4 câu, "Đơn vị đo", "Làm tròn số"; Tiếng Việt 4 · Giữa kì I ·
     Đề 1 sai "Đọc hiểu" 2 câu, "Danh từ"; một đề tự soạn (chủ đề không có trong đề có sẵn) sai "Hình tròn" 3 câu; hai lượt "Ôn chủ đề":
     "Đơn vị đo" 9/10 cách đây 8 ngày (quá 7 ngày), "Làm tròn số" 7/10 hôm qua (dưới 80%), nên chưa chủ đề nào có nhãn "Đã ôn lại ✓".
     - Tab Kết quả: #weakTopics "Chủ đề hay sai · 30 ngày", ba dòng .topic-row theo số câu sai: "Góc và đo góc" và "Làm tròn số" ("Toán ·
       4 câu sai") có nút "Ôn 10 câu" tới #/chu-de/4/toan/<chủ đề>, "Hình tròn" (đề tự soạn) không có nút; dòng cuối "Mỗi lần tối đa 10 câu của chủ
       đề đó, lấy từ các đề lớp 4, câu bạn hay sai đứng trước. Thêm: Đọc hiểu; Đơn vị đo; Danh từ.".
     - Hôm nay không có bài phụ #todayMore (Phiên UX22; lối vào "Ôn 10 câu" chủ đề hay sai ở tab Kết quả và màn kết quả đề); lối vào đề "Ôn
       chủ đề" duy nhất của Hôm nay là chủ đề gợi ý #todayTopic (Phiên UX23b): ngày 28/10 gần thi giữa kì I, Bin chưa ôn chủ đề Tiếng Việt nào
       nên là chủ đề đầu tiên của Tiếng Việt, trước và sau khi ôn "Góc và đo góc".
     - Bấm "Ôn 10 câu" ở "Góc và đo góc": màn mở đề "Lớp 4 · Toán · Ôn chủ đề", "Toán 4 · Ôn chủ đề · Góc và đo góc", "10 câu của chủ đề
       này, rút từ N câu trong các đề lớp 4, câu bạn chưa làm hoặc hay sai đứng trước." (N: câu chấm tự động có chủ đề đó trong các đề lớp 4
       của 4-toan.js, không tính câu của đề cố định chép trong đề ngẫu nhiên), chỉ có thẻ Ôn luyện, không có thanh tab. Ôn luyện: 10 câu, câu
       nào cũng của chủ đề đó, của một đề Toán lớp 4 (câu 3, 7 cố ý sai); màn kết quả "Toán 4 · Ôn chủ đề · Góc và đo góc · Ôn luyện", 8/10,
       "Ôn lại 2 câu sai", "Làm đề khác", không có mục Theo chủ đề; kết quả lưu source "bank", refId "chu-de:4:toan:Góc và đo góc", môn Toán,
       tên đề, 8/10, wrongTopics hai câu. "Làm đề khác": 10 câu của chủ đề đó, có lại hai câu vừa sai (ưu tiên câu hay sai) và có câu chưa
       làm (bỏ qua cả 10 câu rồi thoát: không lưu).
     - Tab Kết quả: "Góc và đo góc" · "Toán · 6 câu sai" có nhãn "Đã ôn lại ✓" (8/10, từ 80%).
     - Đề thường (Toán 4 · Giữa kì I · Đề 2; cố ý sai mọi câu "Góc và đo góc" và một câu "Đơn vị đo"): mục Theo chủ đề (#qzTopics) có hai
       nút (.qz-go) "Ôn 10 câu: Góc và đo góc" (chủ đề sai nhiều câu hơn đứng trước), "Ôn 10 câu: Đơn vị đo", địa chỉ đúng chủ đề; bấm nút
       đầu mở đề "Ôn chủ đề" của chủ đề đó.
     - #/chu-de/4/toan/<chủ đề không có>: trang rỗng #noTopic "Chưa có câu để ôn"; #/chu-de/6/toan/…: "Bài này dành cho lớp 6"; mã môn
       không có: "Không tìm thấy trang". Mẹ Bin mở đề "Ôn chủ đề": dòng "Chế độ xem thử", vẫn 10 câu.
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux14/ (bản ghép <tên>.jpg; chép sang docs/hinh-ux14/): chu-de-hay-sai, hom-nay,
     mo-de, ket-qua-de, da-on-lai, nut-on-10-cau. Đề Tiếng Anh ("English 4 · Topic practice · …"): bước TA2. */
  const OUTUX14 = OUT + "ux14/"; fs.mkdirSync(OUTUX14, { recursive: true });
  const ux14 = { problems: [], shots: [] }, GOC = "Góc và đo góc", LTS = "Làm tròn số", cdHref = (t) => "#/chu-de/4/toan/" + encodeURIComponent(t);
  const qid = (q) => [q.type, flatQ(q.q)].concat(q.o || [], q.l || [], q.r || []).join("|"); // một câu của kho (so bộ câu của hai lượt)
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX14: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX14: " + m.text()); });
    const r = (ux14[scheme] = {});
    const check14 = async (label) => (await p.evaluate(audit)).forEach((x) => ux14.problems.push(`UX14 · ${scheme} · ${label}: ${x}`));
    // sel: chụp một khối; upTo: chụp từ đầu trang tới hết khối đó; không có thì cả trang
    const snap14 = async (n, sel, upTo) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      if (upTo) { const h = await p.$eval(upTo, (e) => Math.ceil(e.getBoundingClientRect().bottom + scrollY + 16)); await pinTabs(p, true); await p.screenshot({ path: `${OUTUX14}${n}-${scheme}.png`, fullPage: true, clip: { x: 0, y: 0, width: 360, height: h } }); await pinTabs(p, false); ux14.shots.push(`${n}-${scheme}`); return; }
      // chụp một khối: ẩn tạm thanh tab dưới (cố định ở mép màn hình, đè lên khối nằm sát mép dưới)
      if (sel) { await p.evaluate(() => { const b = document.querySelector("#tabbar"); if (b) b.style.visibility = "hidden"; }); await p.locator(sel).screenshot({ path: `${OUTUX14}${n}-${scheme}.png` }); await p.evaluate(() => { const b = document.querySelector("#tabbar"); if (b) b.style.visibility = ""; }); }
      else { await pinTabs(p, true); await p.screenshot({ path: `${OUTUX14}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false); }
      ux14.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    // dòng chủ đề hay sai: "tên | môn · N câu sai | nhãn | chữ nút=địa chỉ" (nút thấp hơn 44px thì ghi thêm " thấp")
    const weak = () => p.evaluate(() => { const w = document.querySelector("#weakTopics"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { label: f(w.querySelector(".label")), more: f(w.querySelector("#weakMore")), rows: [...w.querySelectorAll(".topic-row")].map((x) => { const a = x.querySelector("a.btn");
        return [f(x.querySelector("b")), f(x.querySelector(".muted")), f(x.querySelector(".tag.ok")), a ? f(a) + "=" + a.getAttribute("href") + (a.getBoundingClientRect().height >= 44 ? "" : " thấp") : ""].join(" | "); }) }; });
    // Hôm nay: bài phụ (#todayMore, đã bỏ ở Phiên UX22) và mọi lối vào đề "Ôn chủ đề" trong trang (UX23b: chỉ #todayTopic)
    const more = () => p.evaluate(() => (document.querySelector("#todayMore") ? "#todayMore" : "") + [...document.querySelectorAll('#view a[href^="#/chu-de/"]')].map((a) => a.getAttribute("href")).join());
    // lượt ôn luyện: đọc câu đang hiện trong kho Q, trả lời (bad(thứ tự câu từ 1, câu) → true: cố ý sai), trả về các câu đã gặp
    const play = async (Q, bad, label) => {
      const seen = [];
      for (let i = 0; i < 30 && !(await p.$(".score")); i++) {
        const q = await currentOn(p, Q); if (!q) { ux14.problems.push(`UX14 · ${scheme} · ${label}: câu ${i + 1} không phải câu của đề Toán lớp 4`); break; }
        seen.push(q);
        if (!(await answerOn(p, q, !bad(i + 1, q)))) { ux14.problems.push(`UX14 · ${scheme} · ${label}: không trả lời được câu ${i + 1}`); break; }
        await p.click("#qzGo");
      }
      await endRecap(p); await p.waitForSelector(".score");
      return seen;
    };
    await p.clock.install({ time: new Date("2026-10-28T19:00:00") });
    await p.goto(BASE + "/");
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin");
      const at = (days, h) => { const x = new Date(); x.setDate(x.getDate() - days); x.setHours(h, 10, 0, 0); return x.toISOString(); };
      const mk = (o) => Object.assign({ id: "ux14" + Math.random().toString(36).slice(2), userId: bin.id, source: "bank", mode: "practice", s: 900 }, o);
      d.results = d.results.filter((x) => x.userId !== bin.id).concat([
        mk({ refId: "toan4-gk1-de1", subject: "Toán", label: "Toán 4 · Giữa kì I · Đề 1", r: 19, t: 25, at: at(3, 18), wrongTopics: ["Góc và đo góc", "Góc và đo góc", "Góc và đo góc", "Góc và đo góc", "Đơn vị đo", "Làm tròn số"] }),
        mk({ refId: "tv4-gk1-de1", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Giữa kì I · Đề 1", r: 22, t: 25, at: at(2, 18), wrongTopics: ["Đọc hiểu", "Đọc hiểu", "Danh từ"] }),
        mk({ refId: "bk-ux14-tu-soan", subject: "Toán", label: "Hình tròn (đề tự soạn)", r: 7, t: 10, at: at(2, 19), wrongTopics: ["Hình tròn", "Hình tròn", "Hình tròn"] }),
        mk({ refId: "chu-de:4:toan:Đơn vị đo", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Đơn vị đo", r: 9, t: 10, at: at(8, 18), wrongTopics: ["Đơn vị đo"] }),
        mk({ refId: "chu-de:4:toan:Làm tròn số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Làm tròn số", r: 7, t: 10, at: at(1, 18), wrongTopics: ["Làm tròn số", "Làm tròn số", "Làm tròn số"] })]);
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); localStorage.removeItem("ontap_pool_v1");
    });
    await p.reload(); await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    // tab Kết quả: ba dòng chủ đề hay sai, nút "Ôn 10 câu" ở chủ đề có trong đề có sẵn
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#weakTopics");
    r.weak0 = await weak();
    await check14("tab Kết quả, chủ đề hay sai"); await snap14("chu-de-hay-sai", "#weakTopics");
    // Hôm nay: không có bài phụ "Ôn 10 câu" (Phiên UX22); chủ đề gợi ý (UX23b) là chủ đề đầu tiên của Tiếng Việt
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
    r.more0 = await more(); r.tv1 = await firstTopic(p, "tv4-gk1-ngau-nhien");
    await check14("Hôm nay"); await snap14("hom-nay", null, "#today");
    // bấm "Ôn 10 câu" ở dòng "Góc và đo góc": màn mở đề "Ôn chủ đề"
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#weakTopics");
    await p.click(`#weakTopics .topic-row a.btn[href="${cdHref(GOC)}"]`); await p.waitForSelector("#qPractice");
    r.open = await p.evaluate(() => ({ hash: location.hash, label: document.querySelector(".hero .label").textContent.replace(/\s+/g, " ").trim(), h1: document.querySelector(".hero h1").textContent.replace(/\s+/g, " ").trim(),
      intro: document.querySelector(".hero p").textContent.replace(/\s+/g, " ").trim(), practice: !!document.querySelector("#qPractice"), exam: !!document.querySelector("#qExam"), tabbar: document.body.classList.contains("tabbed") }));
    r.poolN = await p.evaluate((t) => { const seen = new Set(); Store.banks(4).filter((b) => b.seed && b.file === "4-toan.js").forEach((b) => (b.questions || []).forEach((q) => { if ((!b.pool || q.src === b.id) && q.type !== "essay" && q.topic === t) seen.add(Quiz.key(q)); })); return seen.size; }, GOC);
    await check14("màn mở đề Ôn chủ đề"); await snap14("mo-de");
    // ôn luyện 10 câu (câu 3, 7 cố ý sai): mọi câu là câu của đề Toán lớp 4, đúng chủ đề
    const Q = await p.evaluate(() => Store.banks(4).filter((b) => b.seed && b.file === "4-toan.js").flatMap((b) => b.questions || []));
    await p.click("#qPractice");
    const run1 = await play(Q, (n) => n === 3 || n === 7, "lượt 1");
    r.run1 = run1.map((q) => qid(q)); r.run1Topics = run1.map((q) => q.topic); r.run1Bad = [run1[2], run1[6]].filter(Boolean).map((q) => qid(q));
    r.score = { label: await txt("#qzScore .label"), score: await txt(".score"), again: await txt("#qzAgain"), retry: await txt("#qzRetry"), topics: !!(await p.$("#qzTopics")) };
    r.saved = await p.evaluate((bin) => { const x = Store.resultsFor(bin)[0]; return { refId: x.refId, source: x.source, subject: x.subject, label: x.label, r: x.r, t: x.t, mode: x.mode, wt: (x.wrongTopics || []).join() }; }, ids.Bin);
    await check14("màn kết quả Ôn chủ đề"); await snap14("ket-qua-de");
    // "Làm đề khác": bộ 10 câu mới của chủ đề đó, khác bộ vừa làm; bỏ qua cả 10 câu rồi thoát (không lưu)
    r.before2 = await p.evaluate((bin) => Store.resultsFor(bin).length, ids.Bin);
    await p.click("#qzAgain"); await p.waitForSelector(".qcard");
    const run2 = [];
    for (let i = 0; i < 12 && !(await p.$("#qzRecap")); i++) { const q = await currentOn(p, Q); if (!q) break; run2.push(q); await p.click("#qzSkip"); }
    r.run2 = run2.map((q) => qid(q)); r.run2Topics = run2.map((q) => q.topic);
    await p.click("#qzEnd"); await p.click("#qzYes"); await p.waitForTimeout(200);
    r.after2 = await p.evaluate((bin) => Store.resultsFor(bin).length, ids.Bin);
    // tab Kết quả: "Đã ôn lại ✓" ở "Góc và đo góc"; Hôm nay vẫn không có bài phụ, chủ đề gợi ý vẫn là chủ đề đầu tiên của Tiếng Việt
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#weakTopics");
    r.weak1 = await weak();
    await check14("tab Kết quả, đã ôn lại"); await snap14("da-on-lai", "#weakTopics");
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
    r.more1 = await more();
    // đề thường: nút "Ôn 10 câu: <chủ đề>" ở chủ đề cần ôn thêm của màn kết quả
    await p.goto(BASE + "/#/quiz/toan4-gk1-de2"); await p.waitForSelector("#qPractice"); await p.click("#qPractice");
    let dv = 0; // sai mọi câu "Góc và đo góc", một câu "Đơn vị đo": nút đầu là "Góc và đo góc" (sai nhiều câu nhất), ảnh sáng, tối như nhau
    await play(Q, (n, q) => q.topic === GOC || (q.topic === "Đơn vị đo" && !dv++), "Toán 4 · Giữa kì I · Đề 2");
    r.go = await p.$$eval("#qzTopics .qz-go a.btn", (as) => as.map((a) => a.textContent.replace(/\s+/g, " ").trim() + "=" + a.getAttribute("href")));
    await check14("màn kết quả đề thường, nút Ôn 10 câu");
    await p.evaluate(() => document.querySelector("#qzTopics").scrollIntoView({ block: "start" })); await snap14("nut-on-10-cau", "#qzTopics");
    if (r.go.length) { await p.click("#qzTopics .qz-go a.btn >> nth=0"); await p.waitForSelector("#qPractice"); r.goOpen = await txt(".hero h1"); }
    // chủ đề không có trong đề có sẵn, sai khối, mã môn không có
    await p.goto(BASE + "/#/home"); await p.goto(BASE + "/" + cdHref("Không có chủ đề này")); await p.waitForSelector("#noTopic");
    r.none = await p.evaluate(() => document.querySelector("#noTopic h3").textContent + "|" + document.querySelector("#noTopic p").textContent);
    await check14("chủ đề không có");
    await p.goto(BASE + "/#/chu-de/6/toan/" + encodeURIComponent(GOC)); await p.waitForSelector("#missing"); r.grade6 = await txt("#missing h1");
    await p.goto(BASE + "/#/chu-de/4/khong-co/abc"); await p.waitForSelector("#missing"); r.badCode = await txt("#missing h1");
    // Mẹ Bin xem thử: dòng "Chế độ xem thử", vẫn rút 10 câu
    await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await p.fill("#pinIn", PINS["Mẹ Bin"]); await p.waitForSelector("#kids");
    await p.goto(BASE + "/" + cdHref(GOC)); await p.waitForSelector("#qPractice");
    r.parent = { notice: await txt(".notice") }; await p.click("#qPractice"); await p.waitForSelector(".qcard"); r.parent.prog = await txt("#qzProg");
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux14/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux14.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux14.shots.includes(n + "-light") || !ux14.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX14}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX14}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX14:", JSON.stringify(ux14.light), "dark:", JSON.stringify(ux14.dark), "problems:", ux14.problems);
  const ux14OK = !ux14.problems.length && ["light", "dark"].every((sc) => { const r = ux14[sc], w0 = r.weak0, w1 = r.weak1, goTopic = (x) => x.split("=")[0].slice("Ôn 10 câu: ".length);
    return w0.label === "Chủ đề hay sai · 30 ngày" && w0.rows.join("\n") === [`${GOC} | Toán · 4 câu sai |  | Ôn 10 câu=${cdHref(GOC)}`, `${LTS} | Toán · 4 câu sai |  | Ôn 10 câu=${cdHref(LTS)}`, "Hình tròn | Toán · 3 câu sai |  | "].join("\n")
      && w0.more === "Mỗi lần tối đa 10 câu của chủ đề đó, lấy từ các đề lớp 4, câu bạn hay sai đứng trước. Thêm: Đọc hiểu; Đơn vị đo; Danh từ."
      && !!r.tv1 && r.more0 === r.tv1.href + "?cach=on-luyen" && r.more1 === r.more0
      && r.open.hash === cdHref(GOC) && r.open.label === "Lớp 4 · Toán · Ôn chủ đề" && r.open.h1 === `Toán 4 · Ôn chủ đề · ${GOC}` && r.poolN > 10
      && r.open.intro === `10 câu của chủ đề này, rút từ ${r.poolN} câu trong các đề lớp 4, câu bạn chưa làm hoặc hay sai đứng trước.` && r.open.practice && !r.open.exam && !r.open.tabbar
      && r.run1.length === 10 && new Set(r.run1).size === 10 && r.run1Topics.every((t) => t === GOC)
      && r.score.label === `Toán 4 · Ôn chủ đề · ${GOC} · Ôn luyện` && r.score.score === "8/10" && r.score.retry === "Ôn lại 2 câu sai" && r.score.again === "Làm đề khác" && !r.score.topics
      && r.saved.refId === `chu-de:4:toan:${GOC}` && r.saved.source === "bank" && r.saved.subject === "Toán" && r.saved.label === `Toán 4 · Ôn chủ đề · ${GOC}` && r.saved.r === 8 && r.saved.t === 10 && r.saved.mode === "practice" && r.saved.wt === `${GOC},${GOC}`
      // "Làm đề khác": hai câu vừa sai đứng đầu hàng ưu tiên nên có lại, còn lại có câu chưa làm
      && r.run2.length === 10 && r.run2Topics.every((t) => t === GOC) && r.run1Bad.length === 2 && r.run1Bad.every((k) => r.run2.includes(k)) && r.run2.some((k) => !r.run1.includes(k)) && r.after2 === r.before2
      && w1.rows[0] === `${GOC} | Toán · 6 câu sai | Đã ôn lại ✓ | Ôn 10 câu=${cdHref(GOC)}` && w1.rows[1] === w0.rows[1] && w1.rows[2] === w0.rows[2]
      && r.go.map(goTopic).join("|") === `${GOC}|Đơn vị đo` && r.go.every((x) => x.startsWith("Ôn 10 câu: ") && x.split("=")[1] === cdHref(goTopic(x))) && r.goOpen === `Toán 4 · Ôn chủ đề · ${GOC}`
      && r.none === "Chưa có câu để ôn|Chủ đề “Không có chủ đề này” chưa có câu nào trong các đề có sẵn của lớp 4." && r.grade6 === "Bài này dành cho lớp 6" && r.badCode === "Không tìm thấy trang"
      && r.parent.notice === "Chế độ xem thử: điểm không được lưu." && r.parent.prog === "Câu 1/10"; });

  step("today's main pick by exam subjects, IOE row last, subject order (UX15, X50, X51)");
  /* Phiên UX15 (docs/CAI-TIEN-UX-3X.md, mục 4): 360px sáng/tối, bản lưu trên máy. Kì thi lớp 4, 6 gắn lại bài ôn, đề như lịch mặc định;
     kết quả của Bin, Na ghi thẳng vào kho. Na (lớp 6) làm Ngữ văn 6 · Giữa kì I · Đề 1 (31/10). Bài chính theo Phiên UX23b: xa thi là một
     chủ đề, gần thi (còn ≤ 14 ngày) là đề trộn làm như thi của môn đầu tiên theo ô Môn thi chưa làm như thi trong 14 ngày; bài ôn dạng trang
     không lên thẻ khi kì có chủ đề. Mong đợi:
     - 1/11/2026 (kì giữa kì I lớp 6 còn 1 ngày, gắn bài ôn l6-giua-ki-1, ioe-6 và đề của tám môn): bài chính "Toán · Đề trộn" (Toán 6 · Giữa
       kì I · Đề ngẫu nhiên, nút chính #todayExam ?cach=thi), lời "Kiểm tra giữa học kì I còn 1 ngày. Gần thi rồi: làm một đề như thi, 25 câu,
       45 phút. Câu bạn chưa gặp được hỏi trước.", cả khi Na chưa làm bài ôn Ôn giữa kì I · Lớp 6 (không lên thẻ) và khi đã làm (30/10); không
       phải IOE; không còn bài phụ. Nhóm Giữa kì I lớp 6 ở tab Bài ôn: dòng Ôn giữa kì I · Lớp 6 đầu, các môn theo ô Môn thi,
       dòng IOE · Global Success 6 cuối. Thẻ của Na (Mẹ Bin xem): "tuần này chưa ôn Toán, Tiếng Anh, KHTN và 4 môn khác" (môn theo ô Môn thi);
       báo cáo tuần của Na: "Chủ đề chưa ôn của Kiểm tra giữa học kì I: Toán · …; Ngữ văn · …; Tiếng Anh · … và N chủ đề khác." (môn theo ô
       Môn thi, UX23b; trước đó "Bài ôn chưa làm: …").
     - 14/11/2026 (IOE cấp trường còn 12 ngày; từ Phiên 9aa, L54, kì IOE là phần tự chọn, không là kì của bài chính; cuối kì I còn 37 ngày,
       xa thi): bài chính là chủ đề đầu tiên của Toán 6 cuối kì I (nút chính #todayTopic), lời "Kiểm tra cuối học kì I còn 37 ngày. 10 câu,
       bạn chưa ôn chủ đề này." (trước Phiên 9aa là "IOE · Global Success 6", "IOE cấp trường còn 12 ngày. …").
     - 20/12/2026 (cuối kì I lớp 6 còn 1 ngày, chỉ gắn ioe-6 và đề): bài chính "Toán · Đề trộn" (Toán 6 · Cuối kì I · Đề ngẫu nhiên), lời
       "… còn 1 ngày. Gần thi rồi: …"; nhóm Cuối kì I lớp 6 ở tab Bài ôn của Na, chi tiết kì thi ở Lịch thi của Na và "Bài ôn của Na" (Mẹ Bin xem):
       dòng Toán, Ngữ văn, Tiếng Anh, KHTN, Lịch sử và Địa lí, GDCD, Tin học, Công nghệ (đúng ô Môn thi của kì) rồi IOE · Global Success 6
       cuối (Phiên UX23a: bên "Ôn theo chủ đề" mỗi môn là một details.tsub; bên "Làm đề như thi" các hàng môn cùng thứ tự; chi tiết kì thi
       của Na chỉ còn nút "Ôn cho kì này" tới #/practice?ki=ck1-l6); mọi bài ôn dạng trang (bên chủ đề) và mọi đề (bên đề, nhóm "Đề khác"
       không sót đề) của lớp 6 có ở tab Bài ôn; Na làm hết đề cố định của kì (ôn luyện, đúng 96%) thì bài chính vẫn là "Toán · Đề trộn" (chưa
       làm như thi), làm Toán như thi (19/12) thì là "Ngữ văn · Đề trộn" (môn kế tiếp theo ô Môn thi); không phải bài ôn IOE (Phiên 9aa, L54).
       Bin (lớp 4, đã làm Toán 4 · Cuối kì I · Đề 1 ngày 15/12, ôn luyện): bài chính "Toán · Đề trộn" (Toán 4 · Cuối kì I · Đề ngẫu nhiên, 40
       phút), kì còn 8 ngày.
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux15/ (bản ghép <tên>.jpg). Ảnh trước/sau: docs/hinh-ux15/. */
  const OUTUX15 = OUT + "ux15/"; fs.mkdirSync(OUTUX15, { recursive: true });
  const ux15 = { problems: [], shots: [] };
  let SUBJ6 = []; // ô "Môn thi" của kì cuối kì I lớp 6 trong lịch mặc định
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX15: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX15: " + m.text()); });
    const r = (ux15[scheme] = {});
    const check15 = async (label) => (await p.evaluate(audit)).forEach((x) => ux15.problems.push(`UX15 · ${scheme} · ${label}: ${x}`));
    // sel: chụp một khối (ẩn tạm thanh tab dưới); không có thì cả trang
    const snap15 = async (n, sel) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      if (sel) { await p.evaluate(() => { const b = document.querySelector("#tabbar"); if (b) b.style.visibility = "hidden"; }); await p.locator(sel).screenshot({ path: `${OUTUX15}${n}-${scheme}.png` }); await p.evaluate(() => { const b = document.querySelector("#tabbar"); if (b) b.style.visibility = ""; }); }
      else { await pinTabs(p, true); await p.screenshot({ path: `${OUTUX15}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false); }
      ux15.shots.push(`${n}-${scheme}`);
    };
    const login = async (name, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${ids[name]}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const addRes = (name, list) => p.evaluate(([name, list]) => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), u = d.users.find((x) => x.name === name);
      list.forEach((o) => d.results.push(Object.assign({ id: "ux15" + Math.random().toString(36).slice(2), userId: u.id, s: 1200, mode: "practice", r: 22, t: 25 }, o, { at: new Date(o.at).toISOString() })));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
    }, [name, list]);
    // thẻ "Hôm nay ôn gì?": tên bài, lời giới thiệu, địa chỉ nút chính (Phiên UX23b: chủ đề #todayTopic, gần thi #todayExam; bài ôn dạng trang,
    // đề thi thử: #todayGo), bài phụ (#todayMore, đã bỏ ở Phiên UX22)
    const today = () => p.evaluate(() => { const m = document.querySelector("#today"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), go = m.querySelector(".go-modes > .btn.main, #todayGo");
      return { label: f(m.querySelector(".label")), h1: f(m.querySelector("h1")), why: f(m.querySelector("p")), go: go.getAttribute("href"), more: document.querySelector("#todayMore") ? "có" : "" }; });
    const asNa = async (date) => { await p.clock.setSystemTime(new Date(date)); await login("Na", "4444", "#today"); return today(); };
    // tên các dòng (bài ôn dạng trang, môn) của danh sách bài ôn trong vùng sel
    const rowsOf = (sel) => p.evaluate((sel) => { const l = document.querySelector(sel); return l ? [...l.querySelectorAll(":scope > .item > .grow > b, :scope > details.tsub > summary b")].map((b) => b.textContent.replace(/\s+/g, " ").trim()) : []; }, sel);
    await p.clock.install({ time: new Date("2026-10-31T20:00:00") });
    await p.goto(BASE + "/");
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bin = d.users.find((u) => u.name === "Bin"), na = d.users.find((u) => u.name === "Na");
      ["gk1-l4", "gk1-l6", "ioe-truong", "ck1-l4", "ck1-l6"].forEach((id) => { const seed = window.ONTAP_SEED_EVENTS.find((e) => e.id === id), ev = d.events.find((e) => e.id === id);
        ev.banks = seed.banks.slice(); ev.modules = seed.modules.slice(); ev.subjects = seed.subjects.slice(); }); // lịch mặc định của kì (các bước trước có thể đã bỏ gắn)
      na.parentIds = [d.users.find((u) => u.name === "Mẹ Bin").id];
      d.results = d.results.filter((x) => x.userId !== bin.id && x.userId !== na.id);
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); localStorage.removeItem("ontap_badges_v1");
    });
    SUBJ6 = await p.evaluate(() => window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l6").subjects);
    await addRes("Na", [{ source: "bank", refId: "van6-gk1-de1", subject: "Ngữ văn", label: "Ngữ văn 6 · Giữa kì I · Đề 1", at: "2026-10-31T19:00:00" }]);
    // 1/11 (gần thi): bài ôn Ôn giữa kì I · Lớp 6 chưa làm nhưng không lên thẻ (kì có chủ đề, UX23b): bài chính là Đề trộn của Toán
    r.modFirst = await asNa("2026-11-01T08:00:00");
    await check15("Hôm nay, bài ôn chưa làm"); await snap15("hom-nay-bai-on", "#today");
    await addRes("Na", [{ source: "module", refId: "l6-giua-ki-1", subject: "Ngữ văn", label: "Ngữ văn · Ôn tập", r: 8, t: 10, at: "2026-10-30T19:00:00" }]);
    r.gk1 = await asNa("2026-11-01T08:00:00");
    await check15("Hôm nay 1/11"); await snap15("hom-nay-giua-ki", "#today");
    await p.goto(BASE + "/#/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    r.gk1Rows = await rowsOf('#allPractice details.grp[data-grp="gk1-l6"] .list');
    await check15("tab Bài ôn 1/11");
    // 14/11: kì gần nhất là IOE cấp trường (tự chọn, L54): bài chính vẫn của kì cuối kì I (xa thi: chủ đề đầu tiên của Toán, UX23b)
    r.ioe = await asNa("2026-11-14T08:00:00"); r.ioe.first = await firstTopic(p, "toan6-ck1-ngau-nhien");
    await check15("Hôm nay 14/11"); await snap15("hom-nay-ioe", "#today");
    // 20/12: cuối kì I lớp 6 còn 1 ngày
    r.ck1 = await asNa("2026-12-20T08:00:00");
    await check15("Hôm nay 20/12"); await snap15("hom-nay-cuoi-ki", "#today");
    await p.goto(BASE + "/#/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    await p.evaluate(() => document.querySelectorAll("#allPractice details.grp").forEach((d) => (d.open = true)));
    r.ck1Rows = await rowsOf('#allPractice details.grp[data-grp="ck1-l6"] .list');
    const hrefs = () => p.evaluate(() => [...document.querySelectorAll("#allPractice a[href]")].map((a) => a.getAttribute("href").replace(/\?cach=.*$/, "")));
    const topicHs = await hrefs();
    await check15("tab Bài ôn 20/12"); await p.evaluate(() => document.querySelectorAll("#allPractice details.grp").forEach((d) => (d.open = d.dataset.grp === "ck1-l6")));
    await snap15("nhom-cuoi-ki", '#allPractice details.grp[data-grp="ck1-l6"]');
    await p.click('#pMode [data-cach="thi"]');
    await p.evaluate(() => document.querySelectorAll("#allPractice details.grp").forEach((d) => (d.open = true)));
    r.ck1Subj = await rowsOf('#allPractice details.grp[data-grp="ck1-l6"] .list');
    r.other = await p.evaluate((topicHs) => { // mọi bài ôn dạng trang (bên chủ đề), mọi đề (bên đề) của lớp 6 có ở tab Bài ôn (nhóm "Đề khác" không sót đề)
      const hs = new Set(topicHs.concat([...document.querySelectorAll("#allPractice a[href]")].map((a) => a.getAttribute("href").replace(/\?cach=.*$/, ""))));
      const want = window.ONTAP_MODULES.filter((m) => m.grade === 6).map((m) => "#/play/" + m.id).concat(Store.banks(6).map((b) => "#/quiz/" + b.id));
      return { miss: want.filter((h) => !hs.has(h)), rows: document.querySelectorAll('#allPractice details.grp:not([data-grp]) .list > .item').length };
    }, topicHs);
    await check15("tab Bài ôn 20/12, bên Làm đề như thi");
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline");
    await p.click('.ev[data-ev="ck1-l6"]'); await p.waitForSelector("#evDetail");
    r.ev = { list: !!(await p.$("#evDetail .list")), href: await p.$eval("#evPractice", (a) => a.getAttribute("href")).catch(() => "") };
    await check15("Lịch thi, chi tiết kì thi 20/12");
    // Na làm hết đề cố định của cuối kì I (ôn luyện): bài chính vẫn là Đề trộn của Toán (chưa làm như thi), không phải bài ôn IOE (L54)
    await addRes("Na", await p.evaluate(() => Store.event("ck1-l6").banks.map((id) => Store.bank(id)).filter((b) => b && !b.pool && +b.grade === 6)
      .map((b) => ({ source: "bank", refId: b.id, subject: b.subject, label: b.title, r: 24, at: "2026-12-19T19:00:00" }))));
    r.ck1Done = await asNa("2026-12-20T08:00:00");
    await check15("Hôm nay 20/12, đã làm hết đề"); await snap15("hom-nay-het-de", "#today");
    // Na làm Toán như thi (19/12): bài chính là Đề trộn của môn kế tiếp theo ô Môn thi (Ngữ văn, UX23b)
    await addRes("Na", [{ source: "bank", refId: "toan6-ck1-ngau-nhien", subject: "Toán", label: "Toán 6 · Cuối kì I · Đề ngẫu nhiên", mode: "exam", r: 21, at: "2026-12-19T20:00:00" }]);
    r.ck1Exam = await asNa("2026-12-20T08:00:00");
    await check15("Hôm nay 20/12, đã làm Toán như thi");
    // Bin 20/12: đã làm Toán 4 · Cuối kì I · Đề 1
    await addRes("Bin", [{ source: "bank", refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", r: 21, at: "2026-12-15T19:00:00" }]);
    await login("Bin", PINS.Bin, "#today"); r.bin = await today();
    await check15("Hôm nay của Bin 20/12");
    // Mẹ Bin: "Bài ôn của Na" (20/12), thẻ của Na và báo cáo tuần (1/11)
    await login("Mẹ Bin", PINS["Mẹ Bin"], "#kids");
    await p.goto(BASE + "/#/child/" + ids.Na + "/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    r.parentRows = await rowsOf('#allPractice details.grp[data-grp="ck1-l6"] .list');
    await check15("Bài ôn của Na (Mẹ Bin)");
    await p.evaluate(() => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")), na = d.users.find((u) => u.name === "Na"); d.results = d.results.filter((x) => x.userId !== na.id || x.at < "2026-11-01"); localStorage.setItem("ontap_db_v1", JSON.stringify(d)); });
    await p.clock.setSystemTime(new Date("2026-11-01T08:00:00")); await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#kids");
    r.kid = await p.$eval(`.kid[data-child="${ids.Na}"] .kid-ev`, (x) => x.textContent.replace(/\s+/g, " ").trim());
    await p.goto(BASE + "/#/child/" + ids.Na); await p.waitForSelector("#rpTips");
    r.tip = await p.$$eval("#rpTips li", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ").trim()).find((t) => /^Chủ đề chưa ôn/.test(t)) || "");
    await check15("Các con, báo cáo tuần 1/11");
    await c.close();
  }
  // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux15/<tên>.jpg)
  {
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of [...new Set(ux15.shots.map((x) => x.replace(/-(light|dark)$/, "")))]) {
      if (!ux15.shots.includes(n + "-light") || !ux15.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX15}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX15}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX15:", JSON.stringify(ux15.light), "dark:", JSON.stringify(ux15.dark), "problems:", ux15.problems);
  const ux15OK = !ux15.problems.length && ["light", "dark"].every((sc) => { const r = ux15[sc], IOE = "IOE · Global Success 6";
    const rows6 = SUBJ6.concat(IOE).join("|"), near = (ev, d, m) => `Kiểm tra ${ev} còn ${d} ngày. Gần thi rồi: làm một đề như thi, 25 câu, ${m} phút. Câu bạn chưa gặp được hỏi trước.`;
    return r.modFirst.label === "Hôm nay ôn gì?" && r.modFirst.h1 === "Toán · Đề trộn" && r.modFirst.go === "#/quiz/toan6-gk1-ngau-nhien?cach=thi" && r.modFirst.why === near("giữa học kì I", 1, 45)
      && r.gk1.h1 === "Toán · Đề trộn" && r.gk1.go === "#/quiz/toan6-gk1-ngau-nhien?cach=thi" && r.gk1.why === near("giữa học kì I", 1, 45)
      && !r.gk1.more // không còn bài phụ (Phiên UX22)
      && r.gk1Rows.join("|") === ["Ôn giữa kì I · Lớp 6"].concat(SUBJ6, IOE).join("|")
      && !!r.ioe.first && r.ioe.h1 === "Toán · " + r.ioe.first.t && r.ioe.go === r.ioe.first.href + "?cach=on-luyen" && r.ioe.why === `Kiểm tra cuối học kì I còn 37 ngày. ${r.ioe.first.n} câu, bạn chưa ôn chủ đề này.`
      && r.ck1.h1 === "Toán · Đề trộn" && r.ck1.go === "#/quiz/toan6-ck1-ngau-nhien?cach=thi" && r.ck1.why === near("cuối học kì I", 1, 45)
      && r.ck1Rows.join("|") === rows6 && r.ck1Subj.join("|") === SUBJ6.join("|") && !r.ev.list && r.ev.href === "#/practice?ki=ck1-l6" && r.parentRows.join("|") === rows6 && !r.other.miss.length && r.other.rows > 0
      && r.ck1Done.h1 === "Toán · Đề trộn" && r.ck1Done.go === "#/quiz/toan6-ck1-ngau-nhien?cach=thi"
      && SUBJ6[1] === "Ngữ văn" && r.ck1Exam.h1 === "Ngữ văn · Đề trộn" && r.ck1Exam.go === "#/quiz/van6-ck1-ngau-nhien?cach=thi" && r.ck1Exam.why === near("cuối học kì I", 1, 45)
      && r.bin.h1 === "Toán · Đề trộn" && r.bin.go === "#/quiz/toan4-ck1-ngau-nhien?cach=thi" && r.bin.why === near("cuối học kì I", 8, 40)
      && r.kid === "Kiểm tra giữa học kì I còn 1 ngày · tuần này chưa ôn Toán, Tiếng Anh, KHTN và 4 môn khác"
      && /^Chủ đề chưa ôn của Kiểm tra giữa học kì I: Toán · [^;]+; Ngữ văn · [^;]+; Tiếng Anh · [^;]+ và \d+ chủ đề khác\.$/.test(r.tip); });

  step("today: choose a mode on the card, review names (UX22)");
  /* Phiên UX22 (docs/CAI-TIEN-UX-4X.md, mục 4, X62–X65): 360 × 740 sáng và tối, ngày giả lập 25/11/2026 21:40, bản lưu trên máy. Học sinh
     lớp 9 An (thêm vào kho trong bước như An của L47, con của Mẹ Bin, PIN 9999) đã làm 5 đề giữa kì I (ghi thẳng vào kho, một đề hôm qua);
     kì thi của lớp 9 gắn bài như lịch mặc định. Từ Phiên UX23b thẻ xa thi gợi ý một chủ đề (thẻ gần thi, đề thi thử: bước UX23b). Mong đợi:
     - Hôm nay chưa ôn: #today h1 "Toán · <chủ đề đầu tiên của Toán 9 cuối kì I>" (An chưa ôn chủ đề nào), dòng "Kiểm tra cuối học kì I còn
       19 ngày. 10 câu, bạn chưa ôn chủ đề này."; nhóm .go-modes (role group, "Bắt đầu ôn"): #todayTopic .btn.main "Ôn 10 câu" cao ≥ 60px,
       rộng hết thẻ, căn trái, #todayOther .linkbtn "Chọn chủ đề khác →"; không có #todayPractice, #todayExam, #todayGo, #toBanks,
       #todayMore, #recent, #nextEvent, chữ "Làm khoảng 20 phút"; trong #view đúng 2 nút, link.
     - Chạm #todayTopic: câu 1 hiện ngay ("Câu 1/10"), địa chỉ #/chu-de/9/toan/<chủ đề> (không còn ?cach); tải lại trang thì là màn mở đề
       (h1 "Toán 9 · Ôn chủ đề · <chủ đề>"), không tự làm lại; Back thì hỏi rời bài, đồng ý thì về Hôm nay (ôn luyện là đang làm dở khi đã
       trả lời hoặc bỏ qua một câu, như trước: bước bỏ qua câu 1 trước khi tải lại, Back). Mở #/quiz/toan9-ck1-de1?cach=thi: đồng hồ "Còn 45:00".
     - Làm xong một bài (#/quiz/toan9-ck1-de1?cach=on-luyen, đúng hết; nhãn màn kết quả "Toán 9 · Cuối kì I · Đề 1 · Ôn luyện", kết quả lưu
       label cũ "Toán 9 · Cuối kì I · Đề 1", cả kết quả tự chấm phần tự luận): thẻ .hero.done, #todayTopic là nút phụ (btn ghost go), #todayOther
       là link, .done-tip "Làm thêm: Toán · <chủ đề> (bạn chưa ôn)."; vẫn 2 hành động.
     - Tab Bài ôn, bên "Làm đề như thi" (Phiên UX23a): dòng #pModeTxt "Mỗi đề tính giờ, chấm điểm khi nộp bài như đề thi thật."; bài chính
       là chủ đề (UX23b) nên bên này không có nút vàng; mọi hàng "Đề 1", "Đề 2", "Đề trộn" (cuối hàng; tên hiển thị của Phiên UX23a); Đề 1 của Toán là nút viền có ✓; nhóm
       không có chữ "Đề ngẫu nhiên", "Bài ôn 1", "Ôn tổng hợp"; dòng môn "Mỗi đề 25 câu, 45 phút" (Giáo dục công dân, Tin học, Công nghệ: 35
       phút), Toán "Đã làm 1/2 đề · mỗi đề 25 câu, 45 phút"; ở 360px nút đầu hàng căn trái dưới tên môn; nhóm thi vào 10 ghi "16 đề thi thử",
       nút "Đề 1", "Đề 2"…; nhóm "Đề khác" ghi "Giữa kì I · Đề 1", "Giữa kì I · Đề trộn" (cuối hàng). Chi tiết kì thi mở từ Lịch thi của An
       không có nút vàng (Phiên UX23a: dòng tiến độ và nút "Ôn cho kì này" thay danh sách đề).
     - Tab Kết quả và báo cáo tuần của Mẹ Bin ghi "Toán 9 · Cuối kì I · Đề 1", "Toán 9 · Giữa kì I · Đề trộn", "Tiếng Anh 9 · Giữa
       kì I · Đề 2"; "Đề N", "Đề trộn" không tách dòng ở 360px; gợi ý "Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · <chủ đề>; …" (UX23b);
       "Bài ôn của An" (Mẹ Bin) không có nút vàng.
     - Ngày 20/5/2027 (bài chính là đề thi thử vào 10): h1 "Toán · Đề thi thử 1", một nút "Mở đề thi thử" (#todayGo, .btn.main) tới màn mở đề.
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux22/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux22/. */
  const OUTUX22 = OUT + "ux22/"; fs.mkdirSync(OUTUX22, { recursive: true });
  const ux22 = { problems: [], shots: [] }, UX22_SHOTS = ["hom-nay", "cau-1", "hom-nay-da-on", "bai-on", "ket-qua", "bao-cao", "hom-nay-thi-thu"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX22: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX22: " + m.text()); });
    const r = (ux22[scheme] = {});
    const check22 = async (label) => (await p.evaluate(audit)).forEach((x) => ux22.problems.push(`UX22 · ${scheme} · ${label}: ${x}`));
    const snap22 = async (n, sel) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      if (sel) { await p.evaluate(() => { const b = document.querySelector("#tabbar"); if (b) b.style.visibility = "hidden"; }); await p.locator(sel).screenshot({ path: `${OUTUX22}${n}-${scheme}.png` }); await p.evaluate(() => { const b = document.querySelector("#tabbar"); if (b) b.style.visibility = ""; }); }
      else { await pinTabs(p, true); await p.screenshot({ path: `${OUTUX22}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false); }
      ux22.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    // thẻ bài chính: nhãn, tên, dòng lí do, dòng "Hôm nay: …", "Làm thêm: …"; lớp và địa chỉ của các nút; các nút, link đang hiện trong #view
    const card = () => p.evaluate(() => {
      const m = document.querySelector("#today"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), q = (s) => document.querySelector(s);
      const cls = (s) => (q(s) ? [...q(s).classList].sort().join(" ") : ""), href = (s) => (q(s) ? q(s).getAttribute("href") : ""), mr = m.getBoundingClientRect(), gm = m.querySelector(".go-modes");
      return { cls: [...m.classList].sort().join(" "), label: f(m.querySelector(".label")), h1: f(m.querySelector("h1")), why: f(m.querySelector("h1 + p")), tip: f(m.querySelector(".done-tip")),
        practice: cls("#todayPractice"), practiceTxt: f(q("#todayPractice")), practiceHref: href("#todayPractice"), exam: cls("#todayExam"), examTxt: f(q("#todayExam")), examHref: href("#todayExam"),
        topic: cls("#todayTopic"), topicTxt: f(q("#todayTopic")), topicHref: href("#todayTopic"), other: cls("#todayOther"), otherTxt: f(q("#todayOther")), otherHref: href("#todayOther"),
        go: cls("#todayGo"), goTxt: f(q("#todayGo")), goHref: href("#todayGo"), group: gm ? gm.getAttribute("role") + "|" + gm.getAttribute("aria-label") : "",
        gone: ["#todayGo", "#todayPractice", "#todayExam", "#toBanks", "#todayMore", "#recent", "#nextEvent"].filter((s) => q(s)), old: /Làm khoảng 20 phút/.test(q("#view").textContent),
        acts: [...document.querySelectorAll("#view a, #view button")].filter((x) => x.checkVisibility()).map((x) => x.id || f(x)),
        /* nút chọn cách làm (.btn.go): cao ≥ 60px, rộng hết thẻ (thẻ rộng trừ hai lề 20px), căn trái: biểu tượng ngay sau lề trái của nút (viền
           1px, đệm 14px; đo vị trí, không đọc justify-content: Chromium 158 ghi flex-start là "flow-start"), chữ căn trái */
        big: [...m.querySelectorAll(".btn.go")].every((b) => { const x = b.getBoundingClientRect(), ic = b.querySelector("svg").getBoundingClientRect();
          return x.height >= 60 && x.width >= mr.width - 41 && ic.left - x.left <= 16 && getComputedStyle(b).textAlign === "left"; }) };
    });
    /* "Đề N", "Đề trộn" (tên hiển thị, Phiên UX23a) trong chữ của mỗi phần tử khớp sel không tách dòng: khoảng trắng không ngắt, và các hộp chữ của cụm đó
       (Range.getClientRects) cùng một dòng. Trả về các phần tử sai. */
    const oneLine = (sel) => p.evaluate((sel) => [...document.querySelectorAll(sel)].flatMap((el) => {
      const bad = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const re = /Đề\s\d+|Đề\strộn/g; let m;
        while ((m = re.exec(n.data))) {
          const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
          const tops = [...rg.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top));
          if (/ /.test(m[0]) || new Set(tops).size > 1) bad.push(el.textContent.replace(/\s+/g, " ").trim() + " → " + JSON.stringify(m[0]) + " " + tops.join(","));
        }
      }
      return bad;
    }), sel);
    await p.clock.install({ time: new Date("2026-11-25T21:40:00") });
    await p.goto(BASE + "/");
    const an = await p.evaluate(async (mom) => {
      const u = await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A2", avatar: "🐯", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      ["gk1-l9", "ck1-l9", "gk2-l9", "ck2-l9", "vao10-2027"].forEach((id) => { const seed = window.ONTAP_SEED_EVENTS.find((e) => e.id === id), ev = d.events.find((e) => e.id === id);
        if (seed && ev) { ev.banks = seed.banks.slice(); ev.modules = (seed.modules || []).slice(); ev.subjects = (seed.subjects || []).slice(); } }); // lịch mặc định của kì
      [["toan9-gk1-de1", "Toán", "Toán 9 · Giữa kì I · Đề 1", 19, "2026-11-05T21:50:00"], ["van9-gk1-de1", "Ngữ văn", "Ngữ văn 9 · Giữa kì I · Đề 1", 18, "2026-11-06T22:05:00"],
        ["ta9-gk1-de1", "Tiếng Anh", "Tiếng Anh 9 · Giữa kì I · Đề 1", 22, "2026-11-08T21:40:00"], ["toan9-gk1-ngau-nhien", "Toán", "Toán 9 · Giữa kì I · Đề ngẫu nhiên", 18, "2026-11-23T21:55:00"],
        ["ta9-gk1-de2", "Tiếng Anh", "Tiếng Anh 9 · Giữa kì I · Đề 2", 21, "2026-11-24T21:45:00"]]
        .forEach(([refId, subject, label, rr, at], i) => d.results.push({ id: "ux22-" + i, userId: u.id, source: "bank", refId, subject, label, mode: "practice", r: rr, t: 25, s: 1500, at: new Date(at).toISOString(), wrongTopics: [] }));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      return u.id;
    }, ids["Mẹ Bin"]);
    await login(an, "9999", "#today");
    // Hôm nay chưa ôn (cuối kì I còn 19 ngày, xa thi; UX23b): chủ đề đầu tiên của Toán, nút "Ôn 10 câu", link "Chọn chủ đề khác →"
    r.first = await firstTopic(p, "toan9-ck1-ngau-nhien");
    r.t0 = await card();
    await check22("Hôm nay chưa ôn"); await snap22("hom-nay");
    // chạm "Ôn 10 câu": vào thẳng câu 1, địa chỉ không còn ?cach
    await p.click("#todayTopic"); await p.waitForSelector("#qzProg");
    r.q1 = { prog: await txt("#qzProg"), hash: await p.evaluate(() => location.hash), focus: await p.evaluate(() => document.body.classList.contains("quizzing")) };
    await check22("câu 1 (Ôn luyện)"); await snap22("cau-1");
    /* Ôn luyện là đang làm dở khi đã trả lời hoặc bỏ qua một câu (busy của Quiz.run, như trước Phiên UX22): bỏ qua câu 1 rồi tải lại trang
       (trình duyệt hỏi: đồng ý): màn mở đề, không tự làm lại; không lưu gì */
    await p.click("#qzSkip");
    let unload = ""; p.once("dialog", (d) => { unload = d.type(); d.accept(); }); await p.reload(); await p.waitForSelector("#qPractice");
    r.reload = { hash: await p.evaluate(() => location.hash), run: !!(await p.$("#qzProg")), h1: await txt("#view .hero h1"), unload };
    // Back khi đang làm (đã bỏ qua câu 1): hỏi rời bài ("Thoát đề?": chưa trả lời câu nào); đồng ý thì về Hôm nay
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#todayTopic");
    await p.click("#todayTopic"); await p.waitForSelector("#qzProg"); await p.click("#qzSkip");
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
    r.back = { ask: await txt("#leaveQ") };
    await p.click("#leaveYes"); await p.waitForSelector("#today");
    r.back.hash = await p.evaluate(() => location.hash);
    // mở đề ?cach=thi (UX22; thẻ xa thi không còn nút Làm như thi, UX23b): đồng hồ "Còn 45:00" (đã chạy thì có thể "Còn 44:59"); rời đề chưa
    // trả lời câu nào (không lưu)
    await p.goto(BASE + "/#/quiz/toan9-ck1-de1?cach=thi"); await p.waitForSelector("#qzTimer");
    r.exam = { timer: await txt("#qzTimer"), hash: await p.evaluate(() => location.hash) };
    await check22("câu 1 (Làm như thi)");
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox"); await p.click("#leaveYes"); await p.waitForSelector("#today");
    r.saved0 = await p.evaluate((id) => Store.resultsFor(id).length, an);
    // làm xong một bài: ôn luyện Đề 1 (Toán 9 · Cuối kì I · Đề 1), đúng hết
    const Q = await p.evaluate(async () => { await Store.loadBank("toan9-ck1-de1"); return Store.bank("toan9-ck1-de1").questions; });
    await p.goto(BASE + "/#/quiz/toan9-ck1-de1?cach=on-luyen"); await p.waitForSelector(".qcard");
    for (let i = 0; i < 40 && !(await p.$(".score")); i++) {
      const q = await currentOn(p, Q);
      if (!q) { ux22.problems.push(`UX22 · ${scheme}: không nhận ra câu ${i + 1}`); break; }
      if (!(await answerOn(p, q, true))) { ux22.problems.push(`UX22 · ${scheme}: không trả lời được câu ${i + 1}`); break; }
      if (q.type === "essay") await p.$$eval("#qzFb .rb-b", (gs) => gs.forEach((g) => g.lastElementChild.click()));
      await p.click("#qzGo");
    }
    await endRecap(p); await p.waitForSelector(".score");
    r.result = { label: await txt("#qzScore .label"), saved: await p.evaluate((id) => Store.resultsFor(id).filter((x) => x.refId === "toan9-ck1-de1").map((x) => x.label + "|" + x.mode).join(), an) };
    // Hôm nay đã ôn: "Ôn 10 câu" là nút phụ, "Chọn chủ đề khác →" là link (UX23b)
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today.done");
    r.t1 = await card();
    await check22("Hôm nay đã ôn"); await snap22("hom-nay-da-on");
    // tab Bài ôn, bên Làm đề như thi (Phiên UX23a): Đề 1, 2, Đề trộn cuối hàng; bài chính là chủ đề (UX23b) nên không có nút vàng
    await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice");
    r.prac = await p.evaluate(() => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), g = document.querySelector("#allPractice details.grp[open]");
      const btns = (row) => [...row.querySelectorAll(".des a")].map((a) => ({ t: f(a).replace(/^✓/, ""), cls: [...a.classList].sort().join(" "), aria: a.getAttribute("aria-label"), href: a.getAttribute("href"), ck: !!a.querySelector(".done-ic") }));
      const rows = [...g.querySelectorAll(".item.subj")].map((row) => { const nm = row.querySelector(".grow > b").getBoundingClientRect(), first = row.querySelector(".des a").getBoundingClientRect();
        return { name: f(row.querySelector(".grow > b")), info: f(row.querySelector(".grow .small")), btns: btns(row), left: Math.round(first.left - nm.left), below: first.top >= nm.bottom }; });
      const mock = document.querySelector('#allPractice details.grp[data-grp="vao10-2027"]'), other = document.querySelector("#allPractice details.grp:not([data-grp])");
      return { head: f(document.querySelector("#pModeTxt")), grp: g.dataset.grp, main: [...g.querySelectorAll(".btn.main")].map((a) => a.getAttribute("href") + "|" + a.getAttribute("aria-label")),
        mains: document.querySelectorAll("#allPractice .btn.main").length, rows, old: /Đề ngẫu nhiên|Bài ôn \d|Ôn tổng hợp/.test(f(g)), mock: f(mock.querySelector("summary")), mockBtns: [...mock.querySelectorAll(".des a")].map(f).slice(0, 3),
        mockInfo: [...mock.querySelectorAll(".item.subj .grow .small")].map(f), other: other ? [...other.querySelectorAll(".item.subj")].map((row) => btns(row).map((b) => b.t)) : [],
        // số đề thi thử của kì thi vào 10 trong lịch mặc định (đề cố định lớp 9), để thêm đề không phải sửa bước này
        mockN: window.ONTAP_SEED_EVENTS.find((e) => e.id === "vao10-2027").banks.filter((id) => { const b = window.ONTAP_SEED_BANKS.find((x) => x.id === id); return b && b.grade === 9 && !b.pool; }).length };
    });
    await check22("tab Bài ôn");
    await p.evaluate(() => document.querySelectorAll("#allPractice details.grp").forEach((d, i) => (d.open = i === 0)));
    await snap22("bai-on");
    await p.evaluate(() => document.querySelectorAll("#allPractice details.grp").forEach((d) => (d.open = true)));
    await check22("tab Bài ôn, mở mọi nhóm");
    // chi tiết kì thi mở từ Lịch thi của An: không có nút vàng, nút "Ôn cho kì này" tới tab Bài ôn (Phiên UX23a)
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline");
    const evMains = async (id) => { await p.click(`.ev[data-ev="${id}"]`); await p.waitForSelector("#evDetail"); const n = await p.$$eval("#evDetail .btn.main, #evPractice", (x) => x.map((a) => a.id + ":" + a.getAttribute("href"))); await check22("chi tiết kì thi " + id); await p.click("#evClose"); return n; };
    r.ev = { ck1: await evMains("ck1-l9"), gk2: await evMains("gk2-l9") };
    // tab Kết quả: tên hiển thị, "Đề N" không tách dòng
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#allResults");
    r.res = { names: await p.$$eval("#allResults .item .grow > b", (x) => x.map((b) => b.textContent.replace(/\s+/g, " ").trim())), wrap: await oneLine("#allResults .item .grow > b") };
    await check22("tab Kết quả"); await snap22("ket-qua");
    // Mẹ Bin: báo cáo tuần của An (tên hiển thị ở bài đã làm, gợi ý), "Bài ôn của An" không có nút vàng
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    await p.goto(BASE + "/#/child/" + an); await p.waitForSelector("#rpTips");
    r.rp = { names: await p.$$eval("#view .sec .list .item .grow > b", (x) => x.map((b) => b.textContent.replace(/\s+/g, " ").trim())), wrap: await oneLine("#view .sec .list .item .grow > b"),
      tip: await p.$$eval("#rpTips li", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ").trim()).find((t) => /^Chủ đề chưa ôn/.test(t)) || "") };
    await check22("báo cáo tuần"); await snap22("bao-cao");
    await p.goto(BASE + "/#/child/" + an + "/practice"); await p.waitForSelector("#allPractice");
    r.parentMain = await p.$$eval("#allPractice .btn.main", (x) => x.length);
    // 20/5/2027: bài chính là đề thi thử vào 10, một nút "Mở đề thi thử" tới màn mở đề
    await p.clock.setSystemTime(new Date("2027-05-20T19:30:00"));
    await login(an, "9999", "#today");
    r.t2 = await card();
    await check22("Hôm nay, đề thi thử"); await snap22("hom-nay-thi-thu");
    await p.click("#todayGo"); await p.waitForSelector("#qPractice");
    r.t2.open = await p.evaluate(() => location.hash);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux22/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX22_SHOTS) {
      if (!ux22.shots.includes(n + "-light") || !ux22.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX22}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX22}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX22:", JSON.stringify(ux22.light), "dark:", JSON.stringify(ux22.dark), "problems:", ux22.problems);
  const ux22OK = !ux22.problems.length && UX22_SHOTS.every((n) => ux22.shots.includes(n + "-light") && ux22.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux22[sc], t0 = r.t0, t1 = r.t1, t2 = r.t2, pr = r.prac, row = (nm) => pr.rows.find((x) => x.name === nm) || { btns: [] }, T = r.first || {};
    const toan = row("Toán"), sum = (b) => b.map((x) => `${x.t}=${x.cls}${x.ck ? "✓" : ""}`).join(",");
    return !!r.first && t0.cls === "hero today" && t0.label === "Hôm nay ôn gì?" && t0.h1 === "Toán · " + T.t && t0.why === `Kiểm tra cuối học kì I còn 19 ngày. ${T.n} câu, bạn chưa ôn chủ đề này.`
      && t0.topic === "btn go main" && t0.topicTxt === `Ôn ${T.n} câu Xem đáp án sau mỗi câu` && t0.topicHref === T.href + "?cach=on-luyen"
      && t0.other === "linkbtn" && t0.otherTxt === "Chọn chủ đề khác →" && t0.otherHref === "#/practice?cach=chu-de"
      && t0.group === "group|Bắt đầu ôn" && t0.big && !t0.gone.length && !t0.old && t0.acts.join() === "todayTopic,todayOther"
      && r.q1.prog === `Câu 1/${T.n}` && r.q1.hash === T.href && r.q1.focus
      && r.reload.hash === T.href && !r.reload.run && r.reload.h1 === "Toán 9 · Ôn chủ đề · " + T.t && r.reload.unload === "beforeunload"
      && r.back.ask === "Thoát đề?" && r.back.hash === "#/home" && /^Còn (45:00|44:5\d)$/.test(r.exam.timer) && r.exam.hash === "#/quiz/toan9-ck1-de1" && r.saved0 === 5
      && r.result.label === "Toán 9 · Cuối kì I · Đề 1 · Ôn luyện" && r.result.saved.split(",").includes("Toán 9 · Cuối kì I · Đề 1|practice")
      && r.result.saved.split(",").every((x) => /^Toán 9 · Cuối kì I · Đề 1\|(practice|self)$/.test(x)) // label cũ, cả kết quả tự chấm phần tự luận
      && t1.cls === "done hero today" && t1.topic === "btn ghost go" && t1.topicHref === T.href + "?cach=on-luyen" && t1.other === "linkbtn" && t1.otherTxt === "Chọn chủ đề khác →"
      && t1.tip === `Làm thêm: Toán · ${T.t} (bạn chưa ôn).` && t1.big && !t1.gone.length && t1.acts.join() === "todayTopic,todayOther"
      && pr.head === "Mỗi đề tính giờ, chấm điểm khi nộp bài như đề thi thật." && pr.grp === "ck1-l9" && pr.mains === 0 && !pr.main.length && !pr.old && pr.rows.length >= 8
      && sum(toan.btns) === "Đề 1=btn done sm✓,Đề 2=btn sm,Đề trộn=btn rnd sm" && toan.info === "Đã làm 1/2 đề · mỗi đề 25 câu, 45 phút"
      && pr.rows.filter((x) => x.name !== "Toán").every((x) => /^Mỗi đề 25 câu, (35|45) phút$/.test(x.info) && sum(x.btns) === "Đề 1=btn sm,Đề 2=btn sm,Đề trộn=btn rnd sm")
      && pr.rows.every((x) => x.left === 0 && x.below)
      && pr.mockN > 0 && pr.mock.endsWith(` · ${pr.mockN} đề thi thử`) && pr.mockBtns.join() === "Đề 1,Đề 2,Đề 3" && pr.mockInfo.every((x) => x === "Mỗi đề 120 phút")
      && pr.other.length > 0 && pr.other.every((b) => b.every((x) => /^Giữa kì I · (Đề \d+|Đề trộn)$/.test(x)) && b[b.length - 1] === "Giữa kì I · Đề trộn")
      && r.ev.ck1.join() === "evPractice:#/practice?ki=ck1-l9" && r.ev.gk2.join() === "evPractice:#/practice?ki=gk2-l9"
      && ["Toán 9 · Cuối kì I · Đề 1", "Toán 9 · Giữa kì I · Đề trộn", "Tiếng Anh 9 · Giữa kì I · Đề 2", "Ngữ văn 9 · Giữa kì I · Đề 1"].every((x) => r.res.names.includes(x))
      && !r.res.names.some((x) => /Bài ôn \d|Ôn tổng hợp|Đề ngẫu nhiên/.test(x)) && !r.res.wrap.length
      && ["Toán 9 · Cuối kì I · Đề 1", "Toán 9 · Giữa kì I · Đề trộn", "Tiếng Anh 9 · Giữa kì I · Đề 2"].every((x) => r.rp.names.includes(x)) && !r.rp.wrap.length
      && r.rp.tip.startsWith(`Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · ${T.t}; `) && r.parentMain === 0
      && t2.h1 === "Toán · Đề thi thử 1" && t2.why === "Thi tuyển sinh vào lớp 10 còn 12 ngày. Đề này 15 câu, bạn chưa làm." && t2.go === "btn lg main" && t2.goTxt === "Mở đề thi thử"
      && t2.goHref === "#/quiz/toan9-vao10-de1" && t2.acts.join() === "todayGo" && !t2.practice && !t2.exam && t2.open === "#/quiz/toan9-vao10-de1";
  });

  step("IOE is optional, never today's pick (L54)");
  /* Phiên 9aa (L54, docs/SUA-LOI-CHAY-THU.md mục 2): IOE là cuộc thi tự nguyện, phần tự chọn (chủ app chốt 27/11/2026). Bản lưu trên máy,
     360 × 740 sáng và tối, lịch mặc định (mọi kì thi như data/calendar-2026-2027.js: các bước trước có thể đã sửa kì thi, bỏ gắn đề); con
     lớp 4 Cốm và con lớp 6 Su mới tạo trong bước (con của Mẹ Bin, chưa làm bài nào). Mong đợi:
     - 27/11/2026 9:00 (IOE cấp trường 26–28/11 đang diễn ra): #today không có chữ "IOE", có "Kiểm tra cuối học kì I còn N ngày.", nút chính
       không tới bài ôn IOE; mục tiêu đầu của thẻ Huy hiệu "Hết bài ôn · Kiểm tra cuối học kì I" · dòng nhỏ "Ôn 0/N chủ đề hoặc làm 0/15 đề"
       (lớp 6 "… 0/16 đề"; Phiên UX23b; lớp 4 có 15 đề cố định từ Phiên 9ad, trước đó 13); tab Bài ôn,
       bên "Ôn theo chủ đề" (mặc định, Phiên UX23a): chỉ nhóm cuối kì I mở, đứng đầu, đầu nhóm "… · N chủ đề"; các nhóm kì IOE chưa qua (cấp
       trường, xã/phường, tỉnh/thành phố, quốc gia) đứng cuối, ngay sau "Chủ đề khác", thu gọn, dòng ngày "Tự chọn <ngày> · 1 bộ ôn" (nhãn
       span.tag); dòng cuối của nhóm cuối kì I là "IOE · Global Success 4" ("… 6") có nhãn "Tự chọn"; bên này có đúng một nút vàng (bài chính
       là một chủ đề, xa thi: UX23b). Bên "Làm đề như thi": không có nhóm kì IOE; nhóm cuối kì I đứng đầu, mở, "… · 15 đề" (lớp 4), "… · 16
       đề" (lớp 6), không có nút vàng.
     - Cốm làm hết 15 đề cố định của cuối kì I, không làm ioe-4 (ghi thẳng vào kho, sáng 27/11, đúng hết): thẻ "Hôm nay bạn đã ôn xong.", "Làm thêm"
       không phải bài ôn IOE; dòng chúc mừng và hàng "Đã có" có "Hết bài ôn · Kiểm tra cuối học kì I", không còn mục tiêu "Hết bài ôn"; nhóm
       cuối kì I ở bên "Làm đề như thi" "Đã làm hết 15 đề · đúng 100%".
     - 20/1/2027 9:00 (IOE cấp tỉnh/thành phố còn 43 ngày, giữa kì II còn 54 ngày): #today của Cốm, Su "Kiểm tra giữa học kì II còn 54
       ngày.", không có "IOE"; trang quản trị (Bố Minh): "Kì thi tiếp theo · Lớp 4" là gk2-l4, "· Lớp 6" là gk2-l6; Mẹ Bin: thẻ của Cốm, báo
       cáo tuần của Cốm (mục Kì thi sắp tới: gk2-l4, ck2-l4) và #rpMsgText ("Sắp tới: Kiểm tra giữa học kì II…") không có chữ "IOE".
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/l54/ (bản ghép <tên>.jpg). */
  const OUTL54 = OUT + "l54/"; fs.mkdirSync(OUTL54, { recursive: true });
  const l54 = { problems: [], shots: [] }, L54_SHOTS = ["hom-nay", "bai-on", "het-bai-on", "bao-cao"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L54: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console L54: " + m.text()); });
    const r = (l54[scheme] = {});
    const check54 = async (label) => (await p.evaluate(audit)).forEach((x) => l54.problems.push(`L54 · ${scheme} · ${label}: ${x}`));
    const snap54 = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTL54}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      l54.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    // thẻ Hôm nay: chữ, địa chỉ nút đầu (Phiên UX23b: chủ đề #todayTopic, gần thi #todayExam; bài ôn dạng trang, đề thi thử: #todayGo), dòng "Làm thêm"
    const today = () => p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), m = document.querySelector("#today"), go = m.querySelector("#todayTopic, #todayExam, #todayPractice, #todayGo");
      return { cls: [...m.classList].sort().join(" "), text: f(m), go: go ? go.getAttribute("href") : "", tip: f(m.querySelector(".done-tip")) }; });
    // thẻ Huy hiệu: mục tiêu "tên|số|dòng nhỏ" (dòng nhỏ: Phiên UX23b), hàng "Đã có", dòng chúc mừng
    const badgeBox = () => p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { goals: [...document.querySelectorAll("#badges .bdg")].map((x) => f(x.querySelector(".bdg-top b")) + "|" + f(x.querySelector(".bdg-n")) + "|" + f(x.querySelector(".bdg-sub"))),
        got: [...document.querySelectorAll("#badges .bdg-got .badge")].map(f), fresh: f(document.querySelector("#newBadge")) }; });
    // tab Bài ôn: mỗi nhóm (mã kì thi, "" là "Chủ đề khác" ở bên chủ đề, "Đề khác" ở bên đề): mở chưa, dòng ngày, nhãn, tiến độ, dòng cuối "tên|nhãn", dòng có nhãn "Tự chọn", số nút vàng
    const groups = () => p.evaluate(() => [...document.querySelectorAll("#allPractice > details.grp")].map((d) => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), rows = [...d.querySelectorAll(":scope > .list > .item")], last = rows[rows.length - 1];
      return { id: d.dataset.grp || "", open: d.open, head: f(d.querySelector("summary .small")), tag: f(d.querySelector("summary .tag")), prog: f(d.querySelector("summary .prog-txt")),
        last: last ? f(last.querySelector(".grow > b")) + "|" + f(last.querySelector(".grow .tag")) : "", opt: rows.filter((x) => x.querySelector(".tag")).map((x) => f(x.querySelector(".grow > b"))),
        mains: d.querySelectorAll(".btn.main").length };
    }));
    await p.clock.install({ time: new Date("2026-11-27T09:00:00") });
    await p.goto(BASE + "/");
    const kid = await p.evaluate(async (mom) => {
      const com = await Store.createUser({ role: "student", name: "Cốm", pin: "4040", grade: 4, className: "4B", parentIds: [mom] });
      const su = await Store.createUser({ role: "student", name: "Su", pin: "6060", grade: 6, className: "6A", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); localStorage.removeItem("ontap_badges_v1");
      return { 4: com.id, 6: su.id };
    }, ids["Mẹ Bin"]);
    const PIN54 = { 4: "4040", 6: "6060" };
    // 27/11/2026: Hôm nay, huy hiệu, tab Bài ôn của Cốm (lớp 4), Su (lớp 6)
    for (const g of [4, 6]) {
      await login(kid[g], PIN54[g], "#today");
      const x = (r["g" + g] = { today: await today(), badges: await badgeBox() });
      await check54(`Hôm nay lớp ${g} 27/11`); if (g === 4) await snap54("hom-nay");
      await p.goto(BASE + "/#/practice"); await p.waitForSelector("#allPractice");
      x.groups = await groups(); x.side = await p.$eval('#pMode [aria-pressed="true"]', (b) => b.dataset.cach);
      x.ioeIds = await p.evaluate((g) => window.ONTAP_SEED_EVENTS.filter((e) => e.kind === "ioe" && e.grades.includes(g) && (e.end || e.start) >= "2026-11-27").map((e) => e.id), g); // kì IOE chưa qua, theo ngày
      await check54(`tab Bài ôn lớp ${g} 27/11`); if (g === 4) await snap54("bai-on");
      await p.click('#pMode [data-cach="thi"]'); x.exam = await groups();
      await check54(`tab Bài ôn lớp ${g} 27/11, bên Làm đề như thi`);
    }
    // Cốm làm hết đề cố định của cuối kì I (sáng 27/11, đúng hết), không làm bài ôn IOE
    r.fixed = await p.evaluate((id) => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), bks = Store.event("ck1-l4").banks.map((x) => Store.bank(x)).filter((b) => b && !b.pool && +b.grade === 4);
      bks.forEach((b, i) => d.results.push({ id: "l54-" + i, userId: id, source: "bank", refId: b.id, subject: b.subject, label: b.title, mode: "practice", r: b.n, t: b.n, s: 900,
        at: new Date(2026, 10, 27, 7, i * 4).toISOString(), wrongTopics: [] }));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      return bks.length;
    }, kid[4]);
    await login(kid[4], PIN54[4], "#today");
    r.done = { today: await today(), badges: await badgeBox() };
    await check54("Hôm nay lớp 4, đã làm hết đề cuối kì I"); await snap54("het-bai-on");
    await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice");
    r.done.ck1 = (await groups()).find((y) => y.id === "ck1-l4") || {};
    await check54("tab Bài ôn lớp 4, đã làm hết đề cuối kì I");
    // 20/1/2027: kì thường gần nhất là giữa kì II (IOE cấp tỉnh/thành phố 4–6/3 không phải kì thi tiếp theo)
    await p.clock.setSystemTime(new Date("2027-01-20T09:00:00"));
    r.jan = {};
    for (const g of [4, 6]) { await login(kid[g], PIN54[g], "#today"); r.jan["today" + g] = (await today()).text; await check54(`Hôm nay lớp ${g} 20/1`); }
    await login(ids["Bố Minh"], PINS["Bố Minh"], ".timeline");
    r.jan.next = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll("#view .sec")].map((s) => [s.querySelector("h2") ? s.querySelector("h2").textContent.replace(/\s+/g, " ").trim() : "", s.querySelector(".ev[data-ev]")])
      .filter(([h, ev]) => /^Kì thi tiếp theo/.test(h) && ev).map(([h, ev]) => [h, ev.dataset.ev])));
    await check54("trang quản trị 20/1");
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    r.jan.kid = await txt(`.kid[data-child="${kid[4]}"] .kid-ev`);
    await check54("Các con 20/1");
    await p.goto(BASE + "/#/child/" + kid[4]); await p.waitForSelector("#rpTips");
    r.jan.report = await txt("#view"); r.jan.msg = await txt("#rpMsgText");
    r.jan.evs = await p.$$eval("#rpEvents .ev[data-ev]", (l) => l.map((x) => x.dataset.ev));
    await check54("báo cáo tuần của Cốm 20/1"); await snap54("bao-cao");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/l54/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of L54_SHOTS) {
      if (!l54.shots.includes(n + "-light") || !l54.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTL54}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTL54}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("L54:", JSON.stringify(l54.light), "dark:", JSON.stringify(l54.dark), "problems:", l54.problems);
  const l54OK = !l54.problems.length && L54_SHOTS.every((n) => l54.shots.includes(n + "-light") && l54.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = l54[sc], CK1 = "Hết bài ôn · Kiểm tra cuối học kì I";
    // tab Bài ôn ngày 27/11: nhóm cuối kì I đầu tiên, mở duy nhất; nhóm kì IOE cuối cùng, sau "Chủ đề khác", thu gọn, "Tự chọn"
    const practiceOK = (x, g, n) => {
      const gs = x.groups, k = gs.length - x.ioeIds.length, ck = gs[0] || {}, xe = x.exam, ce = xe[0] || {};
      return x.side === "chu-de" && x.ioeIds.length === 4 && gs.slice(k).map((y) => y.id).join() === x.ioeIds.join() && k > 0 && gs[k - 1].id === ""
        && gs.slice(k).every((y) => !y.open && y.tag === "Tự chọn" && /^Tự chọn \S.* · 1 bộ ôn$/.test(y.head) && !y.opt.length)
        && gs.slice(0, k).every((y) => !y.tag) && gs.filter((y) => y.open).map((y) => y.id).join() === `ck1-l${g}` && ck.id === `ck1-l${g}`
        && / · \d+ chủ đề$/.test(ck.head) && ck.last === `IOE · Global Success ${g}|Tự chọn` && ck.opt.join() === `IOE · Global Success ${g}` && ck.mains === 1
        && !xe.some((y) => /^ioe/.test(y.id) || y.tag) && ce.id === `ck1-l${g}` && xe.filter((y) => y.open).map((y) => y.id).join() === `ck1-l${g}`
        && new RegExp(` · ${n} đề$`).test(ce.head) && ce.mains === 0;
    };
    return [[4, 15], [6, 16]].every(([g, n]) => { const x = r["g" + g];
        return x.today.cls === "hero today" && !/IOE/.test(x.today.text) && /Kiểm tra cuối học kì I còn \d+ ngày\./.test(x.today.text) && !!x.today.go && !/ioe/.test(x.today.go)
          && new RegExp(`^${CK1}\\|\\|Ôn 0/\\d+ chủ đề hoặc làm 0/${n} đề$`).test(x.badges.goals[0]) && practiceOK(x, g, n); })
      && r.fixed === 15 && r.done.today.cls === "done hero today" && /^Làm thêm: /.test(r.done.today.tip) && !/IOE/.test(r.done.today.text) && !/ioe/.test(r.done.today.go)
      && r.done.badges.fresh.includes(CK1) && r.done.badges.got.some((b) => b.endsWith(CK1)) && !r.done.badges.goals.some((b) => b.startsWith("Hết bài ôn"))
      && r.done.ck1.prog === "Đã làm hết 15 đề · đúng 100%"
      && [4, 6].every((g) => /Kiểm tra giữa học kì II còn 54 ngày\./.test(r.jan["today" + g]) && !/IOE/.test(r.jan["today" + g]))
      && r.jan.next["Kì thi tiếp theo · Lớp 4"] === "gk2-l4" && r.jan.next["Kì thi tiếp theo · Lớp 6"] === "gk2-l6" && !Object.values(r.jan.next).some((x) => /^ioe/.test(x))
      && /^Kiểm tra giữa học kì II còn 54 ngày/.test(r.jan.kid) && !/IOE/.test(r.jan.kid)
      && !/IOE/.test(r.jan.report) && !/IOE/.test(r.jan.msg) && /Sắp tới: Kiểm tra giữa học kì II, 15\/3 – 26\/3\/2027/.test(r.jan.msg)
      && r.jan.evs.length > 0 && r.jan.evs[0] === "gk2-l4" && !r.jan.evs.some((x) => /^ioe/.test(x));
  });

  step("Tin học and Công nghệ are two subjects in grades 4, 5 (L58)");
  /* Phiên 9ad (L58, docs/SUA-LOI-CHAY-THU.md mục 2): ở lớp 4, 5 Tin học và Công nghệ là hai môn như lớp 6–12 (mã tin, congnghe); 24 đề mới
     thay 12 đề tincn (câu 1–13 của đề cũ là đề Tin học, câu 14–25 là đề Công nghệ; 20 phút; chủ đề bỏ tiền tố “Tin học · ”, “Công nghệ · ”).
     Bản lưu trên máy, 360 × 740 sáng và tối, ngày TODAY (21/10/2026; kì gần nhất là giữa kì I nên nhóm cuối kì I mở bằng tay). Mong đợi:
     - Con lớp 4 Mít mới tạo (con của Mẹ Bin), lịch mặc định: tab Bài ôn, nhóm cuối kì I (ck1-l4). Bên “Làm đề như thi”: hai hàng “Tin học”,
       “Công nghệ”, mỗi hàng “Đề 1”, “Đề 2”, “Đề trộn”; không có hàng “Tin học và Công nghệ”. Bên “Ôn theo chủ đề”: môn Tin học có
       một chủ đề có dòng riêng ("Bài trình chiếu"; 6 chủ đề dưới 5 câu ở dòng .t-few), "Công nghệ chỉ có ở Làm đề như thi." (cả 6 chủ đề dưới
       5 câu; Phiên UX29), không tên chủ đề nào có tiền tố. Cả hai bên không có chữ “Tin học và Công nghệ”. Màn mở đề tin4-ck1-de1:
       dòng tóm tắt bắt đầu “13 câu · 20 phút”, thẻ #qExam “Làm như thi · 20 phút”. Mở #/chu-de/4/congnghe/Lợi ích của hoa, cây cảnh
       ?cach=on-luyen thì vào câu 1 ngay (“Câu 1/4”: chủ đề có 4 câu), địa chỉ không còn ?cach.
     - Dữ liệu cũ giả lập (máy cài trước Phiên 9ad), con lớp 4 Mơ mới tạo: ck1-l4, ck2-l4, ck1-l5, ck2-l5 trên máy gắn đề tincn như lịch mặc
       định cũ, không có mã mới, môn thi “Tin học và Công nghệ”; seedBanksSeen có 12 mã tincn, không có 24 mã mới; Mơ có kết quả
       tincn4-ck1-de1 và kết quả “Ôn chủ đề” chu-de:4:tincn:Tin học · Bài trình chiếu (cả hai có wrongTopics); lượt dở (ontap_resume_v1)
       của tincn4-ck2-de1 và của chu-de:4:tincn:Công nghệ · Làm đèn lồng. Tải lại: không lỗi JavaScript; bốn kì không còn mã tincn, có đủ mã
       mới (linkSeedBanks gắn, dropRetiredBanks gỡ); tab Kết quả có hai kết quả cũ (tên đã lưu); Hôm nay, tab Bài ôn (hai bên) không có link
       tới #/quiz/tincn…, #/chu-de/4/tincn/…; #weakTopics có chủ đề cũ “Tin học · Bài trình chiếu” nhưng không có link tới /tincn/ (topicSrc).
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/l58/ (bản ghép <tên>.jpg). */
  const OUTL58 = OUT + "l58/"; fs.mkdirSync(OUTL58, { recursive: true });
  const l58 = { problems: [], shots: [] }, L58_SHOTS = ["bai-on-de", "bai-on-chu-de", "du-lieu-cu"];
  const NEW58 = { "ck1-l4": "4-ck1", "ck2-l4": "4-ck2", "ck1-l5": "5-ck1", "ck2-l5": "5-ck2" }; // kì → phần giữa của mã đề (tin<…>-de1…)
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    let p = null;
    const page58 = async () => {
      if (p) await p.close();
      p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror L58: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console L58: " + m.text()); });
      await p.goto(BASE + "/");
    };
    const r = (l58[scheme] = {});
    const check58 = async (label) => (await p.evaluate(audit)).forEach((x) => l58.problems.push(`L58 · ${scheme} · ${label}: ${x}`));
    const snap58 = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTL58}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      l58.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const openCk1 = () => p.evaluate(() => { const g = document.querySelector('#allPractice details.grp[data-grp="ck1-l4"]'); if (g) { g.open = true; g.querySelectorAll("details.tsub").forEach((d) => (d.open = true)); } return !!g; });
    const oldLinks = () => p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")).filter((h) => /tincn/.test(h)));
    // 1. con lớp 4 mới tạo, lịch mặc định
    await page58();
    const mit = await p.evaluate(async (mom) => {
      const u = await Store.createUser({ role: "student", name: "Mít", pin: "4545", grade: 4, className: "4C", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      return u.id;
    }, ids["Mẹ Bin"]);
    await login(mit, "4545", "#today");
    await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice");
    r.ck1 = await openCk1();
    r.exam = await p.evaluate(() => {
      const g = document.querySelector('#allPractice details.grp[data-grp="ck1-l4"]'), f = (x) => x.textContent.replace(/\s+/g, " ").trim();
      return { rows: Object.fromEntries([...g.querySelectorAll(".subj")].map((x) => [f(x.querySelector("b")), [...x.querySelectorAll(".des a")].map((a) => f(a).replace(/^✓ ?/, ""))])),
        old: /Tin học và Công nghệ/.test(document.querySelector("#view").textContent) };
    });
    await check58("tab Bài ôn, Làm đề như thi"); await snap58("bai-on-de");
    await p.goto(BASE + "/#/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    await openCk1();
    r.topic = await p.evaluate(() => {
      const g = document.querySelector('#allPractice details.grp[data-grp="ck1-l4"]'), f = (x) => x.textContent.replace(/\s+/g, " ").trim();
      return { subs: [...g.querySelectorAll("details.tsub:not(.more)")].map((d) => f(d.querySelector("summary b")) + "|" + d.querySelectorAll("a.trow").length),
        few: [...g.querySelectorAll("details.tsub:not(.more)")].filter((d) => f(d.querySelector("summary b")) === "Tin học").map((d) => (d.querySelector(".t-few") ? f(d.querySelector(".t-few")) : "")).join(),
        note: f(g.querySelector(".t-note") || { textContent: "" }), topics: [...g.querySelectorAll("a.trow .grow > b")].map(f), hrefs: [...g.querySelectorAll("a.trow")].map((a) => a.getAttribute("href")).filter((h) => /^#\/chu-de\/4\/(tin|congnghe)\//.test(h)).length,
        old: /Tin học và Công nghệ/.test(document.querySelector("#view").textContent) };
    });
    await check58("tab Bài ôn, Ôn theo chủ đề"); await snap58("bai-on-chu-de");
    await p.goto(BASE + "/#/quiz/tin4-ck1-de1"); await p.waitForSelector("#qExam");
    r.open = { h1: await txt(".hero h1"), line: await txt(".hero p"), exam: await txt("#qExam") };
    await check58("màn mở đề tin4-ck1-de1");
    await p.goto(BASE + "/#/chu-de/4/congnghe/" + encodeURIComponent("Lợi ích của hoa, cây cảnh") + "?cach=on-luyen"); await p.waitForSelector("#qzProg");
    r.cn = { prog: await txt("#qzProg"), hash: await p.evaluate(() => decodeURIComponent(location.hash)) };
    await check58("Ôn chủ đề Công nghệ, câu 1");
    // 2. dữ liệu cũ (máy cài trước Phiên 9ad): trang mới, rồi tải lại
    await page58();
    const mo = await p.evaluate(async ([mom, NEW]) => {
      const u = await Store.createUser({ role: "student", name: "Mơ", pin: "4646", grade: 4, className: "4C", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), moi = /^(tin|congnghe)[45]-/, cu = (k) => ["-de1", "-de2", "-ngau-nhien"].map((x) => "tincn" + k + x);
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS));
      d.events.forEach((e) => { if (!NEW[e.id]) return;
        e.banks = e.banks.filter((id) => !moi.test(id)).concat(cu(NEW[e.id]));
        e.subjects = e.subjects.filter((x) => x !== "Tin học" && x !== "Công nghệ").concat("Tin học và Công nghệ"); });
      d.seedBanksSeen = (d.seedBanksSeen || []).filter((id) => !moi.test(id)).concat(Object.values(NEW).flatMap(cu));
      const now = Date.now();
      d.results.push({ id: "l58-a", userId: u.id, source: "bank", refId: "tincn4-ck1-de1", subject: "Tin học và Công nghệ", label: "Tin học và Công nghệ 4 · Cuối kì I · Đề 1",
        mode: "practice", r: 18, t: 25, s: 1500, at: new Date(now - 3 * 3600e3).toISOString(), wrongTopics: ["Tin học · Bài trình chiếu", "Công nghệ · Trồng hoa, cây cảnh trong chậu"] });
      d.results.push({ id: "l58-b", userId: u.id, source: "bank", refId: "chu-de:4:tincn:Tin học · Bài trình chiếu", subject: "Tin học và Công nghệ",
        label: "Tin học và Công nghệ 4 · Ôn chủ đề · Tin học · Bài trình chiếu", mode: "practice", r: 4, t: 6, s: 300, at: new Date(now - 2 * 3600e3).toISOString(),
        wrongTopics: ["Tin học · Bài trình chiếu"] });
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      const luot = { keys: ["k1", "k2", "k3"], ans: [{ g: 0, done: true }, null, null], at: new Date(now - 3600e3).toISOString(), mode: "practice", cur: 1, used: 60 };
      localStorage.setItem("ontap_resume_v1", JSON.stringify({ [u.id]: { "tincn4-ck2-de1": luot, "chu-de:4:tincn:Công nghệ · Làm đèn lồng": luot } }));
      return u.id;
    }, [ids["Mẹ Bin"], NEW58]);
    await p.reload(); await p.waitForTimeout(300);
    r.old = { evs: await p.evaluate((ids) => Object.fromEntries(ids.map((id) => [id, (Store.event(id) || {}).banks || []])), Object.keys(NEW58)) };
    await login(mo, "4646", "#today");
    r.old.today = await oldLinks(); r.old.todayText = await txt("#today");
    await check58("Hôm nay, dữ liệu cũ");
    for (const cach of ["chu-de", "thi"]) {
      await p.goto(BASE + "/#/practice?cach=" + cach); await p.waitForSelector("#allPractice");
      await p.evaluate(() => document.querySelectorAll("#allPractice details").forEach((d) => (d.open = true)));
      r.old["bai-on-" + cach] = await oldLinks();
      await check58("tab Bài ôn (" + cach + "), dữ liệu cũ");
    }
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#weakTopics");
    r.old.results = await txt("#view");
    r.old.weak = await p.evaluate(() => { const w = document.querySelector("#weakTopics"); return { topics: [...w.querySelectorAll(".topic-row .grow > b")].map((b) => b.textContent.trim()), links: [...w.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")) }; });
    r.old.links = await oldLinks();
    await check58("Kết quả, dữ liệu cũ"); await snap58("du-lieu-cu");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/l58/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of L58_SHOTS) {
      if (!l58.shots.includes(n + "-light") || !l58.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTL58}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTL58}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("L58:", JSON.stringify(l58.light), "dark:", JSON.stringify(l58.dark), "problems:", l58.problems);
  const l58OK = !l58.problems.length && L58_SHOTS.every((n) => l58.shots.includes(n + "-light") && l58.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = l58[sc], D = "Đề 1,Đề 2,Đề trộn", moi = (k) => ["tin", "congnghe"].flatMap((m) => ["-de1", "-de2", "-ngau-nhien"].map((x) => m + k + x));
    return r.ck1 && (r.exam.rows["Tin học"] || []).join() === D && (r.exam.rows["Công nghệ"] || []).join() === D && !r.exam.rows["Tin học và Công nghệ"] && !r.exam.old
      && r.topic.subs.includes("Tin học|1") && !r.topic.subs.some((x) => x.startsWith("Công nghệ|")) && r.topic.hrefs === 1 && /^6 chủ đề ít câu, ôn trong đề: /.test(r.topic.few) && !/(Tin học|Công nghệ) · /.test(r.topic.few)
      && r.topic.note === "Công nghệ chỉ có ở Làm đề như thi." && !r.topic.topics.some((t) => /^(Tin học|Công nghệ) · /.test(t)) && !r.topic.old
      && r.open.h1 === "Tin học 4 · Cuối kì I · Đề 1" && /^13 câu · 20 phút/.test(r.open.line) && r.open.exam.startsWith("Làm như thi · 20 phút")
      && r.cn.prog === "Câu 1/4" && r.cn.hash === "#/chu-de/4/congnghe/Lợi ích của hoa, cây cảnh"
      && Object.entries(NEW58).every(([id, k]) => !r.old.evs[id].some((x) => /^tincn/.test(x)) && moi(k).every((x) => r.old.evs[id].includes(x)))
      && !r.old.today.length && !/đang làm dở/i.test(r.old.todayText) && !r.old["bai-on-chu-de"].length && !r.old["bai-on-thi"].length && !r.old.links.length
      && r.old.results.includes("Tin học và Công nghệ 4 · Cuối kì I · Đề 1") && r.old.results.includes("Tin học và Công nghệ 4 · Ôn chủ đề · Tin học · Bài trình chiếu")
      && r.old.weak.topics.includes("Tin học · Bài trình chiếu") && !r.old.weak.links.some((h) => /tincn/.test(h));
  });

  step("practice tab: by topic or exam-style tests (UX23a)");
  /* Phiên UX23a (docs/CAI-TIEN-UX-4X.md, mục UX23; X66–X68): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định (mọi kì thi như
     data/calendar-2026-2027.js). Bin lớp 4 ngày 8/12/2026 19:30 có kết quả như phần Đo của PD (ghi thẳng vào kho): Ôn chủ đề Tiếng Việt
     "Danh từ" 8/10, "Danh từ chung, danh từ riêng" 6/10, Toán "Số có nhiều chữ số" 9/10, Toán 4 · Cuối kì I · Đề 1 20/25, lượt "Làm tròn
     số" hôm qua dừng ở câu 4 (mode "part", t 4); An lớp 9 (con của Mẹ Bin) tạo trong bước. Mong đợi:
     - bên Ôn theo chủ đề (mặc định): #pMode (role group, "Cách ôn") hai nút, "Ôn theo chủ đề" bật; dòng #pModeTxt có thêm "Chủ đề màu vàng
       nên ôn trước." (Phiên UX23b: "Làm tròn số" là chủ đề gợi ý của Hôm nay, aria-label thêm ", nên ôn trước"); chỉ nhóm cuối kì I mở, "· 55 chủ đề" (từ 5 câu, Phiên UX29),
       "Đã ôn 3/55 chủ đề · đúng 77%"; môn Toán "Đã ôn 1/13 chủ đề", 13 dòng theo thứ tự ma trận của toan4-ck1-ngau-nhien (chủ đề có trong
       ONTAP_SEED_TOPICS); "Làm tròn số" ghi "10 câu · lần trước dừng ở câu 4", không ✓; "Số có nhiều chữ số" ✓ "Đã ôn · đúng 9/10"; "Tính
       chất phép cộng" "5 câu"; Tiếng Việt không có dòng "Viết"; link chủ đề của học sinh có ?cach=on-luyen;
     - (lượt sáng) chạm "Danh từ": "Câu 1/10" hiện ngay, địa chỉ #/chu-de/4/tv/<chủ đề> không có ?cach, tải lại là màn mở đề; làm 3 câu
       rồi "← Thoát", Dừng: một kết quả mới, mode "part", t 3; dòng "Danh từ" vẫn ghi "Đã ôn · đúng 8/10" (lượt cũ làm hết); lượt dừng mới
       nhất trong 7 ngày nên "Danh từ" thành chủ đề gợi ý (Phiên UX23b): bên phải là nút vàng "Ôn" thay cho ✓;
     - bên Làm đề như thi: hàng Toán "✓ Đề 1", "Đề 2", "Đề 3", "Đề trộn" (cuối hàng, .rnd), "Đã làm 1/3 đề · mỗi đề 25 câu, 40 phút";
       không có chữ "Bài ôn", "Ôn tổng hợp" trong nhóm; nhóm "· 15 đề", "Đã làm 1/15 đề · đúng 80%"; nút đề của học sinh có ?cach=thi;
       (lượt sáng) chạm "Đề 2" là "Còn 40:00" ngay; nhớ bên: tải lại #/practice vẫn là bên Làm đề như thi, ?cach=chu-de mở bên chủ đề;
     - (lượt sáng) Đề trộn (X68): ôn hết 10 câu "Danh từ" (đúng hết) rồi mở Tiếng Việt 4 · Cuối kì I · Đề trộn, đi "Bỏ qua" hết để đọc bộ
       câu rút được (Quiz.key, mức lv), thoát không lưu. Câu đã gặp ở các lượt Ôn chủ đề (lịch sử câu ontap_pool_v1) và câu của đề cố định
       đã làm đứng sau câu chưa gặp: ở mỗi mức, câu "Danh từ" vừa ôn chỉ được rút khi mọi câu chưa gặp cùng mức đã được rút; kho còn đủ câu
       chưa gặp ở mọi mức thì không có câu nào vừa ôn. Kho "Danh từ" của đề trộn chỉ 7 câu, hai lượt Ôn chủ đề (ưu tiên câu của kì gần nhất)
       ôn hết cả 7, nên thử thêm với Toán "Số có nhiều chữ số" (19 câu trong kho của Toán 4 · Cuối kì I · Đề trộn, 5 câu của Đề 1 đã làm, 10
       câu vừa ôn): kho phải còn câu chưa gặp, điều kiện trên phải đúng;
     - chi tiết kì cuối kì I mở từ Lịch thi của Bin: #evProg "Đã ôn 3/55 chủ đề · làm 1/15 đề", #evPractice "Ôn cho kì này →" (link từ Phiên
       UX23c) tới #/practice?ki=ck1-l4, không còn danh sách đề;
     - "Bài ôn của Bin" (Mẹ Bin xem): có #pMode, không có .btn.main ở cả hai bên, link chủ đề, nút đề không có ?cach;
     - An ngày 20/5/2027 (thi vào 10): bên chủ đề, nhóm vao10-2027 có môn Ngữ văn và dòng "Toán chỉ có ở Làm đề như thi.";
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux23a/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux23/. */
  const OUTUX23 = OUT + "ux23a/"; fs.mkdirSync(OUTUX23, { recursive: true });
  const ux23 = { problems: [], shots: [] }, UX23_SHOTS = ["chu-de", "de", "chi-tiet", "bo-me", "vao10"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX23a: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX23a: " + m.text()); });
    const r = (ux23[scheme] = {}), full = scheme === "light"; // lượt sáng làm thêm các lượt làm bài (vào thẳng câu 1, dừng giữa chừng, Đề trộn)
    const check23 = async (label) => (await p.evaluate(audit)).forEach((x) => ux23.problems.push(`UX23a · ${scheme} · ${label}: ${x}`));
    const snap23 = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX23}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux23.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const practice = async (q) => { await p.goto(BASE + "/#/practice" + (q || "")); await p.reload(); await p.waitForSelector("#allPractice"); await p.waitForTimeout(150); };
    // #pMode (nút "chữ=aria-pressed", role|aria-label), dòng #pModeTxt, các nhóm (mã kì, mở chưa, dòng ngày, tiến độ)
    const mode = () => p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), m = document.querySelector("#pMode");
      return { btns: m ? [...m.querySelectorAll("button")].map((b) => f(b) + "=" + b.getAttribute("aria-pressed")).join("|") : "", role: m ? m.getAttribute("role") + "|" + m.getAttribute("aria-label") : "",
        txt: f(document.querySelector("#pModeTxt")),
        groups: [...document.querySelectorAll("#allPractice > details.grp")].map((d) => ({ id: d.dataset.grp || "", open: d.open, head: f(d.querySelector("summary .small")), prog: f(d.querySelector("summary .prog-txt")) })) }; });
    // một môn ở bên chủ đề (mở nhóm và môn đó): dòng tóm tắt, các dòng chủ đề (tên, dòng nhỏ, ✓, link, aria-label)
    const subj = (grp, sub) => p.evaluate(([grp, sub]) => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), g = document.querySelector(`#allPractice details.grp[data-grp="${grp}"]`);
      const t = g && [...g.querySelectorAll("details.tsub")].find((d) => f(d.querySelector("summary b")) === sub);
      if (!t) return null;
      g.open = true; t.open = true;
      return { head: f(t.querySelector("summary .small")), rows: [...t.querySelectorAll(":scope > a.trow")].map((a) => ({ t: f(a.querySelector(".grow b")), line: f(a.querySelector(".grow .small")),
        done: !!a.querySelector(".t-end .done-ic"), pick: !!a.querySelector(".t-end .btn.main"), href: a.getAttribute("href"), aria: a.getAttribute("aria-label") })) };
    }, [grp, sub]);
    // câu của mọi đề có sẵn lớp 4 đã tải (để nhận ra câu đang hiện)
    const loadedQs = () => p.evaluate(() => Store.banks(4).filter((b) => b.seed).flatMap((b) => b.questions || []));
    // làm đúng câu đang hiện của một lượt ôn luyện: trả lời, Kiểm tra, đi tiếp
    const doQ = async (qs) => {
      const q = await currentOn(p, qs);
      if (!q) { ux23.problems.push(`UX23a · ${scheme}: không nhận ra câu "${await txt(".qcard .qtext")}"`); return false; }
      if (!(await answerOn(p, q, true))) ux23.problems.push(`UX23a · ${scheme}: không trả lời được câu "${q.q}"`);
      await p.click("#qzGo"); await p.waitForTimeout(60);
      return true;
    };
    const runAll = async (n) => { const qs = await loadedQs(); for (let i = 0; i < n && (await p.$(".qcard .qtext")); i++) await doQ(qs); };
    // đi "Bỏ qua" hết một lượt ôn luyện của đề để đọc bộ câu rút được (mã câu, chủ đề, mức), rồi thoát (chưa trả lời câu nào: không lưu)
    const drawnOf = async (id) => {
      await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice");
      const qs = await p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, id), out = [];
      await p.click("#qPractice"); await p.waitForSelector(".qcard");
      for (let i = 0; i < 80 && !(await p.$("#qzRecap")) && (await p.$(".qcard .qtext")); i++) {
        const q = await currentOn(p, qs);
        if (q) out.push({ k: await p.evaluate((q) => Quiz.key(q), q), t: q.topic, lv: q.lv >= 1 && q.lv <= 3 ? q.lv : 0 });
        else ux23.problems.push(`UX23a · ${scheme}: ${id}: không nhận ra câu "${await txt(".qcard .qtext")}"`);
        await p.click("#qzSkip"); await p.waitForTimeout(40);
      }
      await endRecap(p); await p.waitForTimeout(200);
      return out;
    };
    /* X68: câu của một chủ đề trong kho đề trộn; câu chưa gặp (không có lần làm trong lịch sử câu các lượt Ôn chủ đề cùng khối, môn, không
       thuộc đề cố định đã làm); câu vừa ôn (lịch sử câu của chính đề Ôn chủ đề đó); câu rút được. bad: các mức có câu vừa ôn được rút trong
       khi còn câu chưa gặp cùng mức không được rút; full: mọi mức của ma trận đủ câu chưa gặp. */
    const x68 = (pool, code, topic, drawn) => p.evaluate(([pool, code, topic, drawn]) => {
      const uid = Store.sessionUser().id, h = JSON.parse(localStorage.getItem("ontap_pool_v1") || "{}"), b = Store.bank(pool), pre = uid + "|chu-de:4:" + code + ":";
      const seen = new Set(Object.keys(h).filter((k) => k.startsWith(pre)).flatMap((k) => Object.keys(h[k]).filter((q) => h[k][q][0] > 0)));
      const last = new Set(Object.keys(h[pre + topic] || {}));
      const done = new Set(Store.resultsFor(uid).filter((x) => x.source === "bank" && x.mode !== "self").map((x) => x.refId));
      const lvOf = (q) => (q.lv >= 1 && q.lv <= 3 ? q.lv : 0);
      const inPool = b.questions.filter((q) => q.topic === topic && q.type !== "essay");
      const unseen = inPool.filter((q) => !seen.has(Quiz.key(q)) && !(q.src && q.src !== pool && done.has(q.src)));
      const got = drawn.filter((d) => d.t === topic), gotK = new Set(got.map((d) => d.k)), need = b.pool.matrix[topic];
      const bad = [0, 1, 2, 3].filter((lv) => got.some((d) => d.lv === lv && last.has(d.k)) && unseen.some((q) => lvOf(q) === lv && !gotK.has(Quiz.key(q))));
      return { inPool: inPool.length, practised: last.size, unseen: unseen.length, got: got.length, overlap: got.filter((d) => last.has(d.k)).length, bad: bad.join(),
        full: Array.isArray(need) ? need.every((n, i) => unseen.filter((q) => lvOf(q) === i + 1).length >= n) : unseen.length >= got.length };
    }, [pool, code, topic, drawn]);

    await p.clock.install({ time: new Date("2026-12-08T19:30:00") });
    await p.goto(BASE + "/");
    const an = await p.evaluate(async ([mom, bin]) => {
      const u = await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A2", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), b = d.users.find((x) => x.id === bin);
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      b.parentIds = [mom];
      const mk = (o, i) => Object.assign({ id: "ux23-" + i, userId: bin, source: "bank", s: 300, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.filter((x) => x.userId !== bin).concat([
        { refId: "chu-de:4:tv:Danh từ", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ", mode: "practice", r: 8, t: 10, at: "2026-12-01T19:00:00" },
        { refId: "chu-de:4:tv:Danh từ chung, danh từ riêng", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ chung, danh từ riêng", mode: "practice", r: 6, t: 10, at: "2026-12-03T19:00:00" },
        { refId: "chu-de:4:toan:Số có nhiều chữ số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Số có nhiều chữ số", mode: "practice", r: 9, t: 10, at: "2026-12-05T19:00:00" },
        { refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 20, t: 25, s: 1500, at: "2026-12-06T19:00:00" },
        { refId: "chu-de:4:toan:Làm tròn số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Làm tròn số", mode: "part", r: 3, t: 4, at: "2026-12-07T19:00:00" }].map(mk));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1"].forEach((k) => localStorage.removeItem(k));
      return u.id;
    }, [ids["Mẹ Bin"], ids.Bin]);
    ux23.matrix = await p.evaluate(() => { const t = new Set((window.ONTAP_SEED_TOPICS["4-toan.js"] || []).map((x) => x[0])); return Object.keys(window.ONTAP_SEED_BANKS.find((b) => b.id === "toan4-ck1-ngau-nhien").pool.matrix).filter((x) => t.has(x)); });

    // bên Ôn theo chủ đề (mặc định)
    await login(ids.Bin, PINS.Bin, "#today");
    await practice();
    r.topic = Object.assign(await mode(), { toan: await subj("ck1-l4", "Toán"), tv: await subj("ck1-l4", "Tiếng Việt") });
    await check23("bên Ôn theo chủ đề"); await snap23("chu-de");
    if (full) {
      // chạm "Danh từ": vào thẳng câu 1; tải lại là màn mở đề (chưa trả lời, bỏ qua câu nào: không hỏi)
      const dt = "#/chu-de/4/tv/" + encodeURIComponent("Danh từ");
      await p.click(`#allPractice a.trow[href="${dt}?cach=on-luyen"]`); await p.waitForSelector("#qzProg");
      r.direct = { prog: await txt("#qzProg"), hash: await p.evaluate(() => location.hash) };
      await check23("Ôn chủ đề, câu 1");
      await p.reload(); await p.waitForSelector("#qPractice");
      r.direct.reload = { opening: !!(await p.$("#qPractice")), card: !!(await p.$(".qcard")) };
      // làm 3 câu rồi "← Thoát", Dừng: lượt dừng giữa chừng
      const before = await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).map((x) => x.id));
      await p.click("#qPractice"); await p.waitForSelector(".qcard");
      await runAll(3);
      await p.click("#qzExit"); await p.waitForSelector("#qzYes"); r.stop = await txt("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzScore");
      r.part = await p.evaluate((before) => Store.resultsFor(Store.sessionUser().id).filter((x) => !before.includes(x.id)).map((x) => [x.refId, x.mode, x.r, x.t].join("|")), before);
      await practice();
      r.partRow = ((await subj("ck1-l4", "Tiếng Việt")) || { rows: [] }).rows.find((x) => x.t === "Danh từ") || null;
      // ôn hết 10 câu "Danh từ" (đúng hết), rồi đọc bộ câu của Tiếng Việt 4 · Cuối kì I · Đề trộn (X68)
      await p.goto(BASE + "/" + dt + "?cach=on-luyen"); await p.waitForSelector(".qcard");
      await runAll(10); await p.waitForSelector("#qzScore");
      r.x68tv = await x68("tv4-ck1-ngau-nhien", "tv", "Danh từ", await drawnOf("tv4-ck1-ngau-nhien"));
      // thử thêm với Toán "Số có nhiều chữ số": kho của đề trộn còn câu chưa gặp
      await p.goto(BASE + "/#/chu-de/4/toan/" + encodeURIComponent("Số có nhiều chữ số") + "?cach=on-luyen"); await p.waitForSelector(".qcard");
      await runAll(10); await p.waitForSelector("#qzScore");
      r.x68toan = await x68("toan4-ck1-ngau-nhien", "toan", "Số có nhiều chữ số", await drawnOf("toan4-ck1-ngau-nhien"));
      r.after = await p.evaluate((before) => Store.resultsFor(Store.sessionUser().id).filter((x) => !before.includes(x.id)).map((x) => x.refId + "|" + x.mode).sort().join(), before);
    }
    // bên Làm đề như thi
    await practice();
    await p.click('#pMode [data-cach="thi"]'); await p.waitForTimeout(150);
    r.exam = Object.assign(await mode(), await p.evaluate(() => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), g = document.querySelector('#allPractice details.grp[data-grp="ck1-l4"]');
      const row = g && [...g.querySelectorAll(".subj")].find((x) => f(x.querySelector("b")) === "Toán");
      if (!row) return { des: "" };
      return { des: [...row.querySelectorAll(".des a")].map((a) => f(a) + (a.classList.contains("rnd") ? "(rnd)" : "") + (a.classList.contains("done") ? "(done)" : "")).join("|"),
        info: f(row.querySelector(".small")), old: /Bài ôn|Ôn tổng hợp/.test(g.textContent), hrefs: [...row.querySelectorAll(".des a")].map((a) => a.getAttribute("href")) };
    }));
    await check23("bên Làm đề như thi"); await snap23("de");
    if (full) {
      await p.click('#allPractice details.grp[data-grp="ck1-l4"] .subj a[href="#/quiz/toan4-ck1-de2?cach=thi"]'); await p.waitForSelector("#qzTimer");
      r.timer = await txt("#qzTimer");
      await check23("Đề 2, làm như thi");
      await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox"); await p.click("#leaveYes"); await p.waitForSelector("#allPractice");
    }
    // nhớ bên
    await practice();
    r.keep = (await mode()).btns;
    await practice("?cach=chu-de");
    r.keepTopic = (await mode()).btns;
    // chi tiết kì thi mở từ Lịch thi
    await p.goto(BASE + "/#/calendar"); await p.waitForSelector('.ev[data-ev="ck1-l4"]');
    await p.click('.ev[data-ev="ck1-l4"]'); await p.waitForSelector("#evDetail");
    r.ev = { prog: await txt("#evProg"), btn: await txt("#evPractice"), href: await p.$eval("#evPractice", (a) => a.getAttribute("href")).catch(() => ""), list: !!(await p.$("#evDetail .des, #evDetail .list")) };
    await check23("chi tiết kì thi"); await snap23("chi-tiet");
    // Mẹ Bin xem "Bài ôn của Bin": hai bên, không có nút vàng, link không có ?cach
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    await p.goto(BASE + "/#/child/" + ids.Bin + "/practice?cach=chu-de"); await p.waitForSelector("#allPractice");
    r.parent = await p.evaluate(() => ({ mode: !!document.querySelector("#pMode"), main: document.querySelectorAll("#view .btn.main").length,
      cach: [...document.querySelectorAll("#allPractice a")].filter((a) => /\?cach/.test(a.getAttribute("href"))).length, rows: document.querySelectorAll("#allPractice a.trow").length }));
    await p.evaluate(() => { const g = document.querySelector('#allPractice details.grp[data-grp="ck1-l4"]'); if (g) { g.open = true; const t = g.querySelector("details.tsub"); if (t) t.open = true; } });
    await check23("Bài ôn của Bin (Mẹ Bin), bên chủ đề"); await snap23("bo-me");
    await p.click('#pMode [data-cach="thi"]'); await p.waitForTimeout(150);
    r.parentExam = await p.evaluate(() => ({ main: document.querySelectorAll("#view .btn.main").length, des: document.querySelectorAll("#allPractice .subj .des a").length,
      cach: [...document.querySelectorAll("#allPractice a")].filter((a) => /\?cach/.test(a.getAttribute("href"))).length }));
    await check23("Bài ôn của Bin (Mẹ Bin), bên đề");
    // An ngày 20/5/2027: kì thi vào 10 ở bên chủ đề
    await p.clock.setSystemTime(new Date("2027-05-20T19:30:00"));
    await login(an, "9999");
    await practice("?cach=chu-de");
    r.vao10 = await p.evaluate(() => { const g = document.querySelector('#allPractice details.grp[data-grp="vao10-2027"]'); if (!g) return null; g.open = true;
      return { subs: [...g.querySelectorAll("details.tsub summary b")].map((b) => b.textContent.trim()), note: (g.querySelector(".t-note") || { textContent: "" }).textContent.replace(/\s+/g, " ").trim() }; });
    await check23("An, thi vào 10, bên chủ đề"); await snap23("vao10");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux23a/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX23_SHOTS) {
      if (!ux23.shots.includes(n + "-light") || !ux23.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX23}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX23}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX23a:", JSON.stringify(ux23.light), "dark:", JSON.stringify(ux23.dark), "matrix:", (ux23.matrix || []).join("; "), "problems:", ux23.problems);
  const ux23aOK = !ux23.problems.length && UX23_SHOTS.every((n) => ux23.shots.includes(n + "-light") && ux23.shots.includes(n + "-dark")) && ux23.matrix.length === 13 && ["light", "dark"].every((sc) => {
    const r = ux23[sc], t = r.topic, x = r.exam, grp = (m, id) => m.groups.find((g) => g.id === id) || {}, row = (s, n) => (s && s.rows.find((y) => y.t === n)) || {};
    const base = t.btns === "Ôn theo chủ đề=true|Làm đề như thi=false" && t.role === "group|Cách ôn" && t.txt === "Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu. Chủ đề màu vàng nên ôn trước."
      && grp(t, "ck1-l4").open && / · 55 chủ đề$/.test(grp(t, "ck1-l4").head) && grp(t, "ck1-l4").prog === "Đã ôn 3/55 chủ đề · đúng 77%"
      && t.groups.filter((g) => g.open).map((g) => g.id).join() === "ck1-l4"
      && !!t.toan && t.toan.head === "Đã ôn 1/13 chủ đề" && t.toan.rows.map((y) => y.t).join("|") === ux23.matrix.join("|")
      && row(t.toan, "Làm tròn số").line === "10 câu · lần trước dừng ở câu 4" && !row(t.toan, "Làm tròn số").done && row(t.toan, "Làm tròn số").aria === "Làm tròn số, 10 câu, lần trước dừng ở câu 4, nên ôn trước"
      && row(t.toan, "Số có nhiều chữ số").done && row(t.toan, "Số có nhiều chữ số").line === "Đã ôn · đúng 9/10" && row(t.toan, "Tính chất phép cộng").line === "5 câu"
      && !!t.tv && t.tv.rows.length > 0 && !t.tv.rows.some((y) => y.t === "Viết") && row(t.tv, "Danh từ").done && t.toan.rows.concat(t.tv.rows).every((y) => /^#\/chu-de\/4\/(toan|tv)\/[^?]+\?cach=on-luyen$/.test(y.href))
      && x.btns === "Ôn theo chủ đề=false|Làm đề như thi=true" && x.txt === "Mỗi đề tính giờ, chấm điểm khi nộp bài như đề thi thật."
      && / · 15 đề$/.test(grp(x, "ck1-l4").head) && grp(x, "ck1-l4").prog === "Đã làm 1/15 đề · đúng 80%" && x.groups.filter((g) => g.open).map((g) => g.id).join() === "ck1-l4"
      && x.des === "✓Đề 1(done)|Đề 2|Đề 3|Đề trộn(rnd)" && x.info === "Đã làm 1/3 đề · mỗi đề 25 câu, 40 phút" && !x.old && x.hrefs.every((h) => /^#\/quiz\/toan4-ck1-[\w-]+\?cach=thi$/.test(h))
      && r.keep === "Ôn theo chủ đề=false|Làm đề như thi=true" && r.keepTopic === "Ôn theo chủ đề=true|Làm đề như thi=false"
      && r.ev.prog === "Đã ôn 3/55 chủ đề · làm 1/15 đề" && r.ev.btn === "Ôn cho kì này →" && r.ev.href === "#/practice?ki=ck1-l4" && !r.ev.list
      && r.parent.mode && !r.parent.main && !r.parent.cach && r.parent.rows > 0 && !r.parentExam.main && !r.parentExam.cach && r.parentExam.des > 0
      && !!r.vao10 && r.vao10.subs.includes("Ngữ văn") && r.vao10.note === "Toán chỉ có ở Làm đề như thi.";
    if (sc !== "light") return base;
    const x68ok = (y) => y.got > 0 && !y.bad && (!y.full || y.overlap === 0);
    return base && /^Còn (40:00|39:5\d)$/.test(r.timer)
      && r.direct.prog === "Câu 1/10" && r.direct.hash === "#/chu-de/4/tv/" + encodeURIComponent("Danh từ") && r.direct.reload.opening && !r.direct.reload.card
      && r.stop === "Dừng" && r.part.join() === "chu-de:4:tv:Danh từ|part|3|3" && !!r.partRow && r.partRow.pick && !r.partRow.done && r.partRow.line === "Đã ôn · đúng 8/10"
      && r.partRow.aria === "Danh từ, đã ôn, đúng 8/10, nên ôn trước"
      && x68ok(r.x68tv) && x68ok(r.x68toan) && r.x68toan.practised === 10 && r.x68toan.unseen > 0
      && r.after === "chu-de:4:toan:Số có nhiều chữ số|practice,chu-de:4:tv:Danh từ|part,chu-de:4:tv:Danh từ|practice";
  });
  step("today: a topic, an exam-style test near the exam (UX23b)");
  /* Phiên UX23b (docs/CAI-TIEN-UX-4X.md, mục UX23; X66, X67): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định. Dữ liệu như bước UX23a:
     Bin lớp 4 ngày 8/12/2026 19:30 (Ôn chủ đề Tiếng Việt "Danh từ" 8/10, "Danh từ chung, danh từ riêng" 6/10, Toán "Số có nhiều chữ số" 9/10,
     Toán 4 · Cuối kì I · Đề 1 20/25, "Làm tròn số" hôm qua dừng ở câu 4: mode "part", t 4); An lớp 9, Linh lớp 12 (Linh làm Toán, Vật lí cuối kì
     I như thi trong tuần) và Tí lớp 4 tạo trong bước (con của Mẹ Bin). Mong đợi:
     - Báo cáo tuần của Bin (Mẹ Bin, 8/12): gợi ý và #rpMsgText có "Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · Làm tròn số; …".
     - Bin 8/12 (cuối kì I còn 20 ngày, xa thi): #today h1 "Toán · Làm tròn số", lí do "Kiểm tra cuối học kì I còn 20 ngày. Lần trước bạn dừng ở
       câu 4. Ôn lại 10 câu, xem đáp án sau mỗi câu."; .go-modes (role group, "Bắt đầu ôn"): #todayTopic .btn.main "Ôn 10 câu" tới
       #/chu-de/4/toan/<Làm tròn số>?cach=on-luyen, #todayOther .linkbtn "Chọn chủ đề khác →" tới #/practice?cach=chu-de; đúng 2 hành động, không
       có #todayPractice. Huy hiệu: mục tiêu "Hết bài ôn · Kiểm tra cuối học kì I" không có số bên phải, dòng .bdg-sub "Ôn 3/55 chủ đề hoặc làm
       1/15 đề"; #badgeHint kết thúc bằng "Ôn hết chủ đề hoặc làm hết đề của kì này là có “Hết bài ôn”.". Lịch thi: thẻ ck1-l4 .ready "Đã ôn 3/55
       chủ đề · làm 1/15 đề" (không .good). Tab Bài ôn, bên chủ đề: đúng 1 .btn.main, là nút "Ôn" của dòng "Làm tròn số", chỉ môn Toán mở sẵn,
       #pModeTxt có "Chủ đề màu vàng nên ôn trước."; bên đề không có nút vàng.
     - Chạm #todayTopic: "Câu 1/10"; làm hết 10 câu thì thẻ .hero.done, .done-tip "Làm thêm: Tiếng Việt · Đọc hiểu (bạn chưa ôn)."
       (xoay vòng: môn chưa ôn chủ đề lần nào trước, theo ô Môn thi, rồi Tiếng Việt; chủ đề từ 10 câu đầu tiên, Phiên UX29: firstBig), #todayTopic là nút phụ (btn ghost go) "Ôn N câu" (số câu thật của
       chủ đề), #todayOther là link; vẫn 2 hành động.
     - An, Linh 8/12 (cuối kì I còn 6 ngày, gần thi): An "Toán · Đề trộn", lí do "… còn 6 ngày. Gần thi rồi: làm một đề như thi, 25 câu, 45
       phút. Câu bạn chưa gặp được hỏi trước."; Linh "Ngữ văn · Đề trộn" (môn đầu tiên theo ô Môn thi chưa làm như thi trong 14 ngày); #todayExam
       .btn.main tới đề trộn ?cach=thi, #todayTopic nút phụ "Ôn chủ đề" và "<môn> · <chủ đề>".
     - Tí 8/12: kết quả làm hết, đúng hết cho mọi chủ đề của cuối kì I (đọc ở tab Bài ôn), chưa làm đề nào: dòng chúc mừng và hàng "Đã có" có
       "Hết bài ôn · Kiểm tra cuối học kì I", không còn mục tiêu đó; thẻ kì thi ở Lịch thi "Đã ôn 55/55 chủ đề", .good.
     - Bin 16/12 (còn 12 ngày): h1 "Toán · Đề trộn", lí do "Kiểm tra cuối học kì I còn 12 ngày. Gần thi rồi: làm một đề như thi, 25 câu, 40
       phút. Câu bạn chưa gặp được hỏi trước."; #todayExam .btn.main "Làm như thi · 40 phút", #todayTopic nút phụ; tab Bài ôn, bên đề: đúng 1
       .btn.main, là Đề trộn của Toán (?cach=thi); chạm #todayExam: "Còn 40:00". Hôm nay đã làm một bài (Toán Đề 2, ôn luyện): .done-tip "Làm
       thêm: Toán · Đề trộn (gần thi).", #todayExam nút phụ, #todayTopic link "Ôn chủ đề: … →".
     - An 20/5/2027 (thi vào 10, kì chỉ có đề thi thử): h1 "Toán · Đề thi thử 1", một nút #todayGo .btn.main "Mở đề thi thử".
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux23b/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux23/. */
  const OUTUX23B = OUT + "ux23b/"; fs.mkdirSync(OUTUX23B, { recursive: true });
  const ux23b = { problems: [], shots: [] }, UX23B_SHOTS = ["bao-cao", "hom-nay", "bai-on-vang", "hom-nay-da-on", "lop-9", "lop-12", "het-bai-on", "gan-thi", "gan-thi-da-on", "thi-thu"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX23b: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX23b: " + m.text()); });
    const r = (ux23b[scheme] = {});
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux23b.problems.push(`UX23b · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX23B}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux23b.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const home = async () => { await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#today"); await p.waitForTimeout(150); };
    const practice = async (q) => { await p.goto(BASE + "/#/practice" + (q || "")); await p.reload(); await p.waitForSelector("#allPractice"); await p.waitForTimeout(150); };
    // thẻ Hôm nay: lớp, tên, lí do, dòng "Làm thêm", các nút (lớp, chữ, địa chỉ), nhóm nút, các hành động đang hiện trong #view
    const card = () => p.evaluate(() => {
      const m = document.querySelector("#today"), q = (s) => document.querySelector(s), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), gm = m.querySelector(".go-modes");
      const b = (s) => (q(s) ? { cls: [...q(s).classList].sort().join(" "), t: f(q(s)), href: q(s).getAttribute("href") } : null);
      return { cls: [...m.classList].sort().join(" "), h1: f(m.querySelector("h1")), why: f(m.querySelector("h1 + p")), tip: f(m.querySelector(".done-tip")),
        topic: b("#todayTopic"), other: b("#todayOther"), exam: b("#todayExam"), go: b("#todayGo"), practice: !!q("#todayPractice"), group: gm ? gm.getAttribute("role") + "|" + gm.getAttribute("aria-label") : "",
        acts: [...document.querySelectorAll("#view a, #view button")].filter((x) => x.checkVisibility()).map((x) => x.id || f(x)) };
    });
    // thẻ Huy hiệu: mục tiêu "tên|số bên phải|dòng nhỏ", hàng "Đã có", dòng chúc mừng, dòng gợi ý
    const badgeBox = () => p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      return { goals: [...document.querySelectorAll("#badges .bdg")].map((x) => [".bdg-top b", ".bdg-n", ".bdg-sub"].map((s) => f(x.querySelector(s))).join("|")),
        got: [...document.querySelectorAll("#badges .bdg-got .badge")].map(f), fresh: f(document.querySelector("#newBadge")), hint: f(document.querySelector("#badgeHint")) }; });
    // tab Bài ôn: các nút vàng (dòng chủ đề: "trow:<chủ đề>", nút đề: địa chỉ), các môn đang mở (bên chủ đề), dòng dưới nút bật
    const yellow = () => p.evaluate(() => ({ mains: [...document.querySelectorAll("#view .btn.main")].map((x) => { const row = x.closest("a.trow"); return row ? "trow:" + row.querySelector(".grow b").textContent.trim() : x.getAttribute("href") || x.textContent.trim(); }),
      open: [...document.querySelectorAll("#allPractice details.tsub[open] > summary b")].map((b) => b.textContent.trim()), txt: (document.querySelector("#pModeTxt") || {}).textContent || "" }));
    const ready = (id) => p.evaluate((id) => { const x = document.querySelector(`.ev[data-ev="${id}"] .ready`); return x ? x.textContent.replace(/\s+/g, " ").trim() + (x.classList.contains("good") ? " (good)" : "") : ""; }, id);
    const calendar = async () => { await p.goto(BASE + "/#/calendar"); await p.waitForSelector(".timeline"); };

    await p.clock.install({ time: new Date("2026-12-08T19:30:00") });
    await p.goto(BASE + "/");
    const kid = await p.evaluate(async ([mom, bin]) => {
      const an = await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A2", avatar: "🐯", parentIds: [mom] });
      const linh = await Store.createUser({ role: "student", name: "Linh", pin: "1212", grade: 12, className: "12A1", avatar: "🌻", parentIds: [mom] });
      const ti = await Store.createUser({ role: "student", name: "Tí", pin: "4545", grade: 4, className: "4C", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), b = d.users.find((x) => x.id === bin);
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      b.parentIds = [mom];
      const mk = (o, i) => Object.assign({ id: "ux23b-" + i, userId: bin, source: "bank", s: 300, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.filter((x) => x.userId !== bin).concat([
        { refId: "chu-de:4:tv:Danh từ", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ", mode: "practice", r: 8, t: 10, at: "2026-12-01T19:00:00" },
        { refId: "chu-de:4:tv:Danh từ chung, danh từ riêng", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ chung, danh từ riêng", mode: "practice", r: 6, t: 10, at: "2026-12-03T19:00:00" },
        { refId: "chu-de:4:toan:Số có nhiều chữ số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Số có nhiều chữ số", mode: "practice", r: 9, t: 10, at: "2026-12-05T19:00:00" },
        { refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 20, t: 25, s: 1500, at: "2026-12-06T19:00:00" },
        { refId: "chu-de:4:toan:Làm tròn số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Làm tròn số", mode: "part", r: 3, t: 4, at: "2026-12-07T19:00:00" },
        // Linh làm Toán, Vật lí cuối kì I như thi trong tuần
        { userId: linh.id, refId: "toan12-ck1-ngau-nhien", subject: "Toán", label: "Toán 12 · Cuối kì I · Đề ngẫu nhiên", mode: "exam", r: 20, t: 25, s: 2400, at: "2026-12-05T20:00:00" },
        { userId: linh.id, refId: "vatli12-ck1-ngau-nhien", subject: "Vật lí", label: "Vật lí 12 · Cuối kì I · Đề ngẫu nhiên", mode: "exam", r: 21, t: 25, s: 2400, at: "2026-12-06T20:00:00" }].map(mk));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1"].forEach((k) => localStorage.removeItem(k));
      return { an: an.id, linh: linh.id, ti: ti.id };
    }, [ids["Mẹ Bin"], ids.Bin]);
    // chủ đề đầu tiên (theo ma trận đề trộn, có trong danh mục) của Tiếng Anh 4 cuối kì I và số câu của lượt ôn
    r.next = await firstBig(p, ["ta4", "lsdl4", "khoahoc4", "tin4", "congnghe4", "tv4"].map((x) => x + "-ck1-ngau-nhien"));
    // báo cáo tuần của Bin (Mẹ Bin): gợi ý và tin nhắn
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    await p.goto(BASE + "/#/child/" + ids.Bin); await p.waitForSelector("#rpTips");
    r.rp = { tip: await p.$$eval("#rpTips li", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ").trim()).find((t) => /^Chủ đề chưa ôn/.test(t)) || ""), msg: await p.$eval("#rpMsgText", (x) => x.textContent) };
    await check("báo cáo tuần của Bin"); await snap("bao-cao");
    // Bin 8/12: một chủ đề
    await login(ids.Bin, PINS.Bin, "#today");
    r.t0 = await card(); r.b0 = await badgeBox();
    await check("Hôm nay, một chủ đề"); await snap("hom-nay");
    await calendar(); r.cal0 = await ready("ck1-l4");
    await check("Lịch thi");
    await practice("?cach=chu-de"); r.y0 = await yellow();
    await check("tab Bài ôn, bên chủ đề"); await snap("bai-on-vang");
    await practice("?cach=thi"); r.y0x = await yellow();
    await check("tab Bài ôn, bên đề");
    // chạm "Ôn 10 câu": câu 1/10; làm hết 10 câu
    await home(); await p.click("#todayTopic"); await p.waitForSelector("#qzProg");
    r.q1 = await txt("#qzProg");
    await check("Ôn chủ đề, câu 1");
    const qs4 = await p.evaluate(() => Store.banks(4).filter((b) => b.seed).flatMap((b) => b.questions || []));
    for (let i = 0; i < 12 && !(await p.$("#qzScore")) && (await p.$(".qcard .qtext")); i++) {
      const q = await currentOn(p, qs4);
      if (!q) { ux23b.problems.push(`UX23b · ${scheme}: không nhận ra câu "${await txt(".qcard .qtext")}"`); break; }
      if (!(await answerOn(p, q, true))) ux23b.problems.push(`UX23b · ${scheme}: không trả lời được câu "${q.q}"`);
      await p.click("#qzGo"); await p.waitForTimeout(60);
    }
    await endRecap(p); await p.waitForSelector("#qzScore");
    r.saved = await p.evaluate(() => Store.resultsFor(Store.sessionUser().id).filter((x) => x.refId === "chu-de:4:toan:Làm tròn số").map((x) => x.mode + "|" + x.t).join());
    await home(); r.t1 = await card();
    await check("Hôm nay đã ôn, một chủ đề"); await snap("hom-nay-da-on");
    // An, Linh 8/12: gần thi, đề trộn làm như thi
    await login(kid.an, "9999", "#today"); r.an = await card();
    await check("Hôm nay của An, gần thi"); await snap("lop-9");
    await login(kid.linh, "1212", "#today"); r.linh = await card();
    await check("Hôm nay của Linh, gần thi"); await snap("lop-12");
    // Tí 8/12: làm hết mọi chủ đề của cuối kì I (đọc ở tab Bài ôn), chưa làm đề nào
    await login(kid.ti, "4545", "#today");
    await practice("?cach=chu-de");
    const refs = await p.evaluate(() => [...document.querySelectorAll('#allPractice details.grp[data-grp="ck1-l4"] a.trow')].map((a) => {
      const m = /^#\/chu-de\/(\d+)\/([a-z]+)\/([^?]+)/.exec(a.getAttribute("href")); return ("chu-de:" + m[1] + ":" + m[2] + ":" + decodeURIComponent(m[3])).slice(0, 80); }));
    r.tiN = new Set(refs).size;
    await p.evaluate(([id, refs]) => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      refs.forEach((ref, i) => d.results.push({ id: "ux23b-ti-" + i, userId: id, source: "bank", refId: ref, subject: "Toán", label: "Ôn chủ đề", mode: "practice", r: 10, t: 10, s: 300, at: new Date(2026, 11, 8, 8, i).toISOString(), wrongTopics: [] }));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
    }, [kid.ti, [...new Set(refs)]]);
    await home(); r.ti = await badgeBox();
    await check("Hôm nay của Tí, ôn hết chủ đề"); await snap("het-bai-on");
    await calendar(); r.ti.cal = await ready("ck1-l4");
    // Bin 16/12: gần thi
    await p.clock.setSystemTime(new Date("2026-12-16T19:30:00"));
    await login(ids.Bin, PINS.Bin, "#today");
    r.t2 = await card();
    await check("Hôm nay gần thi"); await snap("gan-thi");
    await practice("?cach=thi"); r.y2 = await yellow();
    await check("tab Bài ôn gần thi, bên đề");
    await home(); await p.click("#todayExam"); await p.waitForSelector("#qzTimer");
    r.timer = await txt("#qzTimer");
    await check("Làm như thi, câu 1");
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox"); await p.click("#leaveYes"); await p.waitForSelector("#today");
    // hôm nay đã làm một bài (Toán Đề 2, ôn luyện): thẻ đã ôn, gần thi
    await p.evaluate((id) => { const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      d.results.push({ id: "ux23b-de2", userId: id, source: "bank", refId: "toan4-ck1-de2", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 2", mode: "practice", r: 22, t: 25, s: 1500, at: new Date(2026, 11, 16, 18, 0).toISOString(), wrongTopics: [] });
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); }, ids.Bin);
    await home(); r.t3 = await card();
    await check("Hôm nay đã ôn, gần thi"); await snap("gan-thi-da-on");
    // An 20/5/2027: kì chỉ có đề thi thử
    await p.clock.setSystemTime(new Date("2027-05-20T19:30:00"));
    await login(kid.an, "9999", "#today"); r.mock = await card();
    await check("Hôm nay của An, đề thi thử"); await snap("thi-thu");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux23b/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX23B_SHOTS) {
      if (!ux23b.shots.includes(n + "-light") || !ux23b.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX23B}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX23B}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX23b:", JSON.stringify(ux23b.light), "dark:", JSON.stringify(ux23b.dark), "problems:", ux23b.problems);
  const ux23bOK = !ux23b.problems.length && UX23B_SHOTS.every((n) => ux23b.shots.includes(n + "-light") && ux23b.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux23b[sc], { t0, t1, t2, t3 } = r, CK1 = "Hết bài ôn · Kiểm tra cuối học kì I", TOPIC = "Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · Làm tròn số";
    const LTS = "#/chu-de/4/toan/" + encodeURIComponent("Làm tròn số") + "?cach=on-luyen", nearWhy = (d, m) => `Kiểm tra cuối học kì I còn ${d} ngày. Gần thi rồi: làm một đề như thi, 25 câu, ${m} phút. Câu bạn chưa gặp được hỏi trước.`;
    const exam = (x, id, m) => !!x.exam && x.exam.cls === "btn go main" && x.exam.t === `Làm như thi · ${m} phút Tính giờ, chấm điểm khi nộp bài` && x.exam.href === `#/quiz/${id}?cach=thi`
      && !!x.topic && x.topic.cls === "btn ghost go" && /^Ôn chủ đề \S.* · \S/.test(x.topic.t) && /^#\/chu-de\/\d+\/[a-z]+\/[^?]+\?cach=on-luyen$/.test(x.topic.href) && x.acts.join() === "todayExam,todayTopic" && x.group === "group|Bắt đầu ôn" && !x.practice;
    return r.rp.tip.startsWith(TOPIC + "; ") && r.rp.msg.includes("• Gợi ý: " + TOPIC)
      && t0.cls === "hero today" && t0.h1 === "Toán · Làm tròn số" && t0.why === "Kiểm tra cuối học kì I còn 20 ngày. Lần trước bạn dừng ở câu 4. Ôn lại 10 câu, xem đáp án sau mỗi câu."
      && !!t0.topic && t0.topic.cls === "btn go main" && t0.topic.t === "Ôn 10 câu Xem đáp án sau mỗi câu" && t0.topic.href === LTS
      && !!t0.other && t0.other.cls === "linkbtn" && t0.other.t === "Chọn chủ đề khác →" && t0.other.href === "#/practice?cach=chu-de"
      && t0.acts.join() === "todayTopic,todayOther" && t0.group === "group|Bắt đầu ôn" && !t0.practice && !t0.exam && !t0.go
      && r.b0.goals[0] === `${CK1}||Ôn 3/55 chủ đề hoặc làm 1/15 đề` && r.b0.hint.endsWith("Ôn hết chủ đề hoặc làm hết đề của kì này là có “Hết bài ôn”.")
      && r.cal0 === "Đã ôn 3/55 chủ đề · làm 1/15 đề"
      && r.y0.mains.join() === "trow:Làm tròn số" && r.y0.open.join() === "Toán" && r.y0.txt === "Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu. Chủ đề màu vàng nên ôn trước." && !r.y0x.mains.length
      && r.q1 === "Câu 1/10" && r.saved.split(",").includes("practice|10") && !!r.next
      && t1.cls === "done hero today" && t1.tip === `Làm thêm: ${r.next.subject} · ${r.next.t} (bạn chưa ôn).` && !!t1.topic && t1.topic.cls === "btn ghost go" && t1.topic.t === `Ôn ${r.next.n} câu Xem đáp án sau mỗi câu` && t1.topic.href === r.next.href + "?cach=on-luyen"
      && !!t1.other && t1.other.cls === "linkbtn" && t1.acts.join() === "todayTopic,todayOther"
      && r.an.cls === "hero today" && r.an.h1 === "Toán · Đề trộn" && r.an.why === nearWhy(6, 45) && exam(r.an, "toan9-ck1-ngau-nhien", 45)
      && r.linh.h1 === "Ngữ văn · Đề trộn" && exam(r.linh, "van12-ck1-ngau-nhien", 45)
      && r.tiN === 55 && r.ti.fresh.includes(`“${CK1}”`) && r.ti.got.some((b) => b.endsWith(CK1)) && !r.ti.goals.some((g) => g.startsWith(CK1)) && r.ti.cal === "Đã ôn 55/55 chủ đề (good)"
      && t2.cls === "hero today" && t2.h1 === "Toán · Đề trộn" && t2.why === nearWhy(12, 40) && exam(t2, "toan4-ck1-ngau-nhien", 40)
      && r.y2.mains.join() === "#/quiz/toan4-ck1-ngau-nhien?cach=thi" && /^Còn (40:00|39:5\d)$/.test(r.timer)
      && t3.cls === "done hero today" && t3.tip === "Làm thêm: Toán · Đề trộn (gần thi)." && !!t3.exam && t3.exam.cls === "btn ghost go" && !!t3.topic && t3.topic.cls === "linkbtn" && /^Ôn chủ đề: \S.* · \S.* →$/.test(t3.topic.t)
      && t3.acts.join() === "todayExam,todayTopic"
      && r.mock.h1 === "Toán · Đề thi thử 1" && !!r.mock.go && r.mock.go.cls === "btn lg main" && r.mock.go.t === "Mở đề thi thử" && r.mock.go.href === "#/quiz/toan9-vao10-de1" && r.mock.acts.join() === "todayGo";
  });
  step("calendar: topics and tests on exam cards (UX23c)");
  /* Phiên UX23c (docs/CAI-TIEN-UX-4X.md, mục UX23c; X69, X70): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định. Dữ liệu như bước UX23a:
     Bin lớp 4 ngày 8/12/2026 19:30 (Ôn chủ đề Tiếng Việt "Danh từ" 8/10, "Danh từ chung, danh từ riêng" 6/10, Toán "Số có nhiều chữ số" 9/10,
     Toán 4 · Cuối kì I · Đề 1 20/25, "Làm tròn số" hôm qua dừng ở câu 4); An lớp 9 (con của Mẹ Bin) tạo trong bước. Mong đợi:
     - Lịch thi của Bin: thẻ ck1-l4 có nhãn số bài "55 chủ đề · 15 đề" (nhãn cuối của thẻ), trên thẻ không còn chữ "bài ôn"; gk2-l4 "23 chủ đề ·
       4 đề"; ioe-xa (IOE cấp xã/phường) "1 bộ ôn" (Phiên UX29). Mọi thẻ: nhãn số bài (nhãn bắt đầu bằng chữ số) là các phần sau ngày ở dòng tóm tắt của
       nhóm kì đó ở bên "Ôn theo chủ đề" rồi bên "Làm đề như thi" của tab Bài ôn, nối bằng " · " (kì không có nhóm: không có nhãn);
     - chi tiết kì cuối kì I (Bin): #evProg "Đã ôn 3/55 chủ đề · làm 1/15 đề", ngay sau là #evPractice: a.linkbtn, chữ "Ôn cho kì này →", tới
       #/practice?ki=ck1-l4; trong hộp chỉ một nút nền nhạt (nút "Thêm vào lịch điện thoại" của #evIcs), không có nút vàng; (lượt sáng) chạm
       link thì tới tab Bài ôn, nhóm ck1-l4 mở;
     - Mẹ Bin, Lịch thi tab Lớp 4 (#/calendar?g=4): thẻ ck1-l4 cùng nhãn "55 chủ đề · 15 đề"; tab "Mọi khối" (không chọn khối): ck1-l4 (kì
       chỉ của lớp 4) vẫn "55 chủ đề · 15 đề", ioe-xa (chung lớp 4, 6: không biết khối) "2 bài ôn" như trước; chi tiết kì của bố mẹ vẫn có danh
       sách bài ôn, không có #evPractice;
     - An ngày 20/5/2027: thẻ vao10-2027 "5 chủ đề · 16 đề thi thử", mọi thẻ khớp tab Bài ôn như trên;
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux23c/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux23c/. */
  const OUTUX23C = OUT + "ux23c/"; fs.mkdirSync(OUTUX23C, { recursive: true });
  const ux23c = { problems: [], shots: [] }, UX23C_SHOTS = ["lich-thi", "chi-tiet", "bo-me", "vao10"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX23c: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX23c: " + m.text()); });
    const r = (ux23c[scheme] = {});
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux23c.problems.push(`UX23c · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX23C}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux23c.shots.push(`${n}-${scheme}`);
    };
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const calendar = async (q) => { await p.goto(BASE + "/#/calendar" + (q || "")); await p.reload(); await p.waitForSelector(".timeline .ev"); await p.waitForTimeout(150); };
    // thẻ kì thi đang hiện: mã kì → { cnt: nhãn số bài (nhãn bắt đầu bằng chữ số), last: nhãn cuối, text: chữ cả thẻ }
    const cards = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll(".timeline .ev[data-ev]")].map((b) => {
      const f = (x) => x.textContent.replace(/\s+/g, " ").trim(), tags = [...b.querySelectorAll(".tags .tag")].map(f);
      return [b.dataset.ev, { cnt: tags.find((t) => /^\d/.test(t)) || "", last: tags[tags.length - 1] || "", text: f(b) }];
    })));
    // dòng tóm tắt các nhóm kì ở một bên của tab Bài ôn: mã kì → các phần sau ngày ("55 chủ đề"; bỏ ngày và nhãn "Tự chọn" đứng trước ngày)
    const heads = async (cach) => {
      await p.goto(BASE + "/#/practice?cach=" + cach); await p.reload(); await p.waitForSelector("#allPractice");
      return p.evaluate(() => Object.fromEntries([...document.querySelectorAll("#allPractice > details.grp[data-grp]")]
        .map((d) => [d.dataset.grp, d.querySelector("summary .small").textContent.replace(/\s+/g, " ").trim().split(" · ").slice(1)])));
    };
    // thẻ có nhãn số bài khác tab Bài ôn: "mã kì: trên thẻ ≠ mong đợi"
    const vsTab = async (cs) => { const a = await heads("chu-de"), b = await heads("thi");
      return Object.keys(cs).map((id) => [id, cs[id].cnt, (a[id] || []).concat(b[id] || []).join(" · ")]).filter((x) => x[1] !== x[2]).map((x) => `${x[0]}: ${x[1]} ≠ ${x[2]}`); };

    await p.clock.install({ time: new Date("2026-12-08T19:30:00") });
    await p.goto(BASE + "/");
    const an = await p.evaluate(async ([mom, bin]) => {
      const u = await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A2", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), b = d.users.find((x) => x.id === bin);
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      b.parentIds = [mom];
      const mk = (o, i) => Object.assign({ id: "ux23c-" + i, userId: bin, source: "bank", s: 300, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.filter((x) => x.userId !== bin).concat([
        { refId: "chu-de:4:tv:Danh từ", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ", mode: "practice", r: 8, t: 10, at: "2026-12-01T19:00:00" },
        { refId: "chu-de:4:tv:Danh từ chung, danh từ riêng", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ chung, danh từ riêng", mode: "practice", r: 6, t: 10, at: "2026-12-03T19:00:00" },
        { refId: "chu-de:4:toan:Số có nhiều chữ số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Số có nhiều chữ số", mode: "practice", r: 9, t: 10, at: "2026-12-05T19:00:00" },
        { refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 20, t: 25, s: 1500, at: "2026-12-06T19:00:00" },
        { refId: "chu-de:4:toan:Làm tròn số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Làm tròn số", mode: "part", r: 3, t: 4, at: "2026-12-07T19:00:00" }].map(mk));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1"].forEach((k) => localStorage.removeItem(k));
      return u.id;
    }, [ids["Mẹ Bin"], ids.Bin]);

    // Lịch thi của Bin: nhãn số bài trên thẻ kì thi
    await login(ids.Bin, PINS.Bin, "#today");
    await calendar();
    r.bin = { cards: await cards() };
    await check("Lịch thi của Bin"); await snap("lich-thi");
    // chi tiết kì cuối kì I: link thứ ba ngay dưới dòng tiến độ, một nút nền nhạt
    await p.click('.ev[data-ev="ck1-l4"]'); await p.waitForSelector("#evDetail");
    r.ev = await p.evaluate(() => {
      const box = document.querySelector("#evDetail"), a = box.querySelector("#evPractice"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const btns = [...box.querySelectorAll(".btn")].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && q.height > 0; });
      const soft = btns.filter((b) => !b.classList.contains("main") && getComputedStyle(b).backgroundColor !== "rgba(0, 0, 0, 0)");
      return { prog: f(box.querySelector("#evProg")), el: a ? [a.tagName.toLowerCase()].concat([...a.classList]).join(".") : "", t: f(a), href: a ? a.getAttribute("href") : "",
        prev: a && a.previousElementSibling ? a.previousElementSibling.id : "", soft: soft.map((b) => ((b.closest("[id]") || {}).id || "") + ":" + f(b)), main: box.querySelectorAll(".btn.main").length };
    });
    await check("chi tiết kì cuối kì I"); await snap("chi-tiet");
    if (scheme === "light") { // chạm link: tab Bài ôn, nhóm của kì mở
      await p.click("#evPractice"); await p.waitForSelector("#allPractice");
      r.go = await p.evaluate(() => ({ hash: location.hash, open: !!document.querySelector('#allPractice details.grp[data-grp="ck1-l4"][open]') }));
    }
    r.bin.diff = await vsTab(r.bin.cards);
    // Mẹ Bin: Lịch thi tab Lớp 4 cùng chữ; tab "Mọi khối": kì chỉ của một khối đếm theo khối đó, kì chung nhiều khối như trước; chi tiết kì như trước
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    await calendar("?g=4");
    r.mom = { l4: ((await cards())["ck1-l4"] || {}).cnt };
    await check("Lịch thi của Mẹ Bin, Lớp 4"); await snap("bo-me");
    await p.click('.tabs [data-g="0"]'); await p.waitForSelector('.ev[data-ev="ck1-l4"]');
    { const cs = await cards(); r.mom.all = (cs["ck1-l4"] || {}).cnt; r.mom.ioe = (cs["ioe-xa"] || {}).cnt; }
    await p.click('.ev[data-ev="ck1-l4"]'); await p.waitForSelector("#evDetail");
    r.mom.detail = { list: !!(await p.$("#evDetail .list")), practice: !!(await p.$("#evPractice")) };
    await check("Lịch thi của Mẹ Bin, Mọi khối, chi tiết kì");
    // An ngày 20/5/2027: kì thi vào 10 chỉ có đề thi thử và chủ đề Ngữ văn
    await p.clock.setSystemTime(new Date("2027-05-20T19:30:00"));
    await login(an, "9999");
    await calendar();
    r.an = { cards: await cards() };
    await check("Lịch thi của An, thi vào 10"); await snap("vao10");
    r.an.diff = await vsTab(r.an.cards);
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux23c/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX23C_SHOTS) {
      if (!ux23c.shots.includes(n + "-light") || !ux23c.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX23C}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX23C}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX23c:", JSON.stringify(ux23c.light), "dark:", JSON.stringify(ux23c.dark), "problems:", ux23c.problems);
  const ux23cOK = !ux23c.problems.length && UX23C_SHOTS.every((n) => ux23c.shots.includes(n + "-light") && ux23c.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux23c[sc], card = (o, id) => o.cards[id] || {}, ck1 = card(r.bin, "ck1-l4");
    return ck1.cnt === "55 chủ đề · 15 đề" && ck1.last === ck1.cnt && !/bài ôn/.test(ck1.text) && card(r.bin, "gk2-l4").cnt === "23 chủ đề · 4 đề" && card(r.bin, "ioe-xa").cnt === "1 bộ ôn"
      && !r.bin.diff.length
      && r.ev.prog === "Đã ôn 3/55 chủ đề · làm 1/15 đề" && r.ev.el === "a.linkbtn" && r.ev.t === "Ôn cho kì này →" && r.ev.href === "#/practice?ki=ck1-l4" && r.ev.prev === "evProg"
      && r.ev.soft.join() === "evIcs:Thêm vào lịch điện thoại" && !r.ev.main
      && (sc !== "light" || (!!r.go && r.go.hash === "#/practice?ki=ck1-l4" && r.go.open))
      && r.mom.l4 === "55 chủ đề · 15 đề" && r.mom.all === "55 chủ đề · 15 đề" && r.mom.ioe === "2 bài ôn" && r.mom.detail.list && !r.mom.detail.practice
      && card(r.an, "vao10-2027").cnt === "5 chủ đề · 16 đề thi thử" && !r.an.diff.length;
  });
  step("quiz open screen: one summary line, long notes folded; labels keep the data's case (UX17, X54, X55)");
  /* Phiên UX17 (docs/CAI-TIEN-UX-4X.md, mục UX17; X54, X55): 360 × 740 sáng và tối, bản lưu trên máy. Mỗi khối đang bật một học sinh tạo trong
     bước (chưa làm đề nào: không có thẻ "Lần trước"); khối có đề mà chưa bật (lớp 7, 8) xem bằng Bố Minh (xem thử: dòng "Chế độ xem thử" nằm
     dưới thẻ cách làm). Đề và chữ mong đợi tính từ dữ liệu (tests/nap-de.js). Mong đợi:
     - Màn mở đề của đề có lời dặn dài nhất của mỗi khối có đề, mọi đề tính điểm, đề Tiếng Anh (không tính điểm) có lời dặn đến 40 từ mà
       dài nhất tính theo kí tự, đề lớp 4 có lời dặn ngắn dài nhất (không phải đề trộn): #qPractice (và #qExam khi đề có số phút) nằm trọn
       trong màn đầu (đáy ≤ 740px); đoạn đầu của .hero là dòng tóm tắt "<N câu>[ (k câu tự luận tự chấm)] · <m phút> · chấm thang 10 điểm
       như đề thật." (đề tính điểm) hoặc "… · có lời giải từng câu." (đề Tiếng Anh: "N questions · m minutes · marked out of 10 like the real
       exam." / "worked solutions for every question."). Lời dặn dài (hơn 40 chữ hoặc hơn 170 kí tự): details.panel.note-more#qNote ngay sau
       .modes, đóng sẵn, summary cao ≥ 44px "Lời dặn của đề" + "Cấu trúc, phạm vi, cách chấm" ("Test notes" + "Structure, scope, marking"),
       mở ra thì đoạn <p> đúng chữ của note; .hero chỉ có dòng tóm tắt. Lời dặn ngắn: không có #qNote, đoạn thứ hai của .hero đúng chữ của note.
     - Đề Tiếng Anh: innerText của #view (đã mở #qNote; trừ dòng lang="vi" chỉ phụ huynh thấy) không có chữ cái tiếng Việt.
     - Nhãn trên câu (X55): đề Ôn chủ đề "Hàm số y = ax² (a ≠ 0)" lớp 9 (?cach=on-luyen) và Toán 4 · Cuối kì I · Đề 1 (Ôn luyện): .qcard .label có
       lớp as-is, innerText (có tính text-transform) đúng "Toán · <chủ đề của câu>[ · <cách làm>]" như dữ liệu; trả lời một câu rồi dừng: nhãn
       đầu màn kết quả (#qzScore .label, as-is) innerText đúng "<tên đề> · Ôn luyện"; hai nhãn đó text-transform none, cùng cỡ chữ, độ đậm,
       màu với nhãn cố định #qzSheet .label; nhãn cố định cũng viết thường từ Phiên UX26 (X81: "Bảng câu", text-transform none).
     - Bảng chữ: appMin, appSol, appScoredLine, appNoteHead, appNoteSub có ở cả hai cột, cột en không có chữ cái tiếng Việt; không còn appScored.
     Đề trộn (giữ dòng giới thiệu ba dòng của nó) có lời dặn ngắn thì thẻ "Làm như thi" có thể thiếu vài px ở mép dưới màn 740px: không đo ở đây.
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux17/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux17/. */
  const OUTUX17 = OUT + "ux17/"; fs.mkdirSync(OUTUX17, { recursive: true });
  const ux17 = { problems: [], shots: [], picks: [] }, UX17_SHOTS = ["mo-de", "loi-dan", "ngan", "tieng-anh", "nhan", "nhan-lop-4", "ket-qua"];
  {
    const w = {}; require("vm").runInNewContext(fs.readFileSync(ROOT + "js/quiz.js", "utf8"), { window: w });
    const T = w.Quiz.TXT, val = (x) => (typeof x === "function" ? x(50) + " " + x("10") + " " + x(1) : x);
    ux17.txt = ["appMin", "appSol", "appScoredLine", "appNoteHead", "appNoteSub"].every((k) => k in T.vi && k in T.en && !CHU_VIET.test(val(T.en[k])) && val(T.en[k]) !== val(T.vi[k]))
      && !("appScored" in T.vi) && !("appScored" in T.en) && T.vi.appMin(50) === "50 phút" && T.en.appMin(1) === "1 minute" && T.en.appMin(50) === "50 minutes";
    ux17.INSTR = { tf4: T.vi.tf4Label, match: T.vi.matchLabel, order: T.vi.orderLabel, essay: T.vi.essayLabel };
  }
  {
    const KHO = require("./nap-de.js").napDe(), wordsN = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;
    const isLong = (s) => wordsN(s) > 40 || String(s || "").trim().length > 170, isEn = (b) => b.subject === "Tiếng Anh", add = new Map();
    [...new Set(KHO.map((b) => b.grade))].sort((a, b) => a - b).forEach((g) => { const b = KHO.filter((x) => x.grade === g).sort((a, b) => wordsN(b.note) - wordsN(a.note))[0]; add.set(b.id, "lời dặn dài nhất lớp " + g); });
    KHO.filter((b) => b.pts > 0).forEach((b) => add.has(b.id) || add.set(b.id, "đề tính điểm"));
    const en = KHO.filter((b) => isEn(b) && ON.includes(b.grade) && !b.pts && !b.pool && wordsN(b.note) <= 40).sort((a, b) => b.note.length - a.note.length)[0]; // khối đang bật: học sinh của bước mở đề (Phiên N7-ck2-ta)
    const g4 = KHO.filter((b) => b.grade === 4 && !b.pool && b.note && !isLong(b.note)).sort((a, b) => b.note.length - a.note.length)[0];
    add.set(en.id, "Tiếng Anh"); add.set(g4.id, "lớp 4, lời dặn ngắn");
    // dòng tóm tắt mong đợi (đề trộn: chỉ đầu dòng giới thiệu, số câu tự luận rút được thay đổi theo lượt)
    const lineOf = (b) => {
      const e = isEn(b), n = b.questions.length, k = b.questions.filter((q) => q.type === "essay").length;
      if (b.pool) return null;
      return [e ? `${n} questions${k ? ` (${k} self-check writing ${k === 1 ? "question" : "questions"})` : ""}` : `${n} câu${k ? ` (${k} câu tự luận tự chấm)` : ""}`,
        b.minutes ? (e ? `${b.minutes} minutes` : `${b.minutes} phút`) : "",
        b.pts ? (e ? `marked out of ${b.pts} like the real exam` : `chấm thang ${b.pts} điểm như đề thật`) : e ? "worked solutions for every question" : "có lời giải từng câu"].filter(Boolean).join(" · ") + ".";
    };
    ux17.list = [...add].map(([id, why]) => { const b = KHO.find((x) => x.id === id); return { id, why, grade: b.grade, en: isEn(b), pool: !!b.pool, minutes: !!b.minutes, line: lineOf(b), note: String(b.note || "").trim().replace(/\s+/g, " "), long: isLong(b.note) }; })
      .sort((a, b) => a.grade - b.grade);
    ux17.ids = { en: en.id, g4: g4.id };
    // câu của chủ đề lớp 9 (mọi đề Toán 9) và của Toán 4 · Cuối kì I · Đề 1: nhận câu đang hiện theo chữ câu hỏi
    ux17.T9 = "Hàm số y = ax² (a ≠ 0)";
    ux17.q9 = KHO.filter((b) => b.grade === 9 && b.subject === "Toán").flatMap((b) => b.questions).filter((q) => String(q.topic || "").replace(/\s+/g, " ").trim() === ux17.T9);
    ux17.q4 = KHO.find((b) => b.id === "toan4-ck1-de1").questions;
  }
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    // cùng một dãy số "ngẫu nhiên" ở hai màu (mỗi lần tải trang bắt đầu lại): câu rút được, thứ tự lựa chọn giống nhau, ảnh sáng và tối cùng một màn
    await c.addInitScript(() => { let a = 1717; Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX17: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX17: " + m.text()); });
    const r = (ux17[scheme] = { opens: [] });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux17.problems.push(`UX17 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await p.screenshot({ path: `${OUTUX17}${n}-${scheme}.png`, fullPage: true }); ux17.shots.push(`${n}-${scheme}`);
    };
    const login = async (id, pin) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector("#view .stack"); await p.waitForTimeout(200); };
    // mở màn mở đề của một đề, chờ đúng tên đề (đề chưa tải câu hỏi: màn tải đề trước); gạch nối không ngắt (U+2011) của tên kì tiếng Anh
    // (nb, Phiên UX24, X74) đọc là "-"
    const openBank = async (id) => {
      await p.goto(BASE + "/#/quiz/" + id);
      await p.waitForFunction((id) => { const b = Store.bank(id), h = document.querySelector(".hero h1");
        return !!b && !!document.querySelector("#qPractice") && !!h && h.textContent.replace(/\s+/g, " ").split(String.fromCharCode(0x2011)).join("-").trim() === Quiz.title(b, Quiz.lang(b)).replace(/\s+/g, " "); }, id);
      await p.evaluate(() => scrollTo(0, 0));
    };
    const screen = () => p.evaluate(() => { // bỏ U+2060 (nb() giữ liền khoảng số của lời dặn, Phiên UX29)
      const q = (s) => document.querySelector(s), f = (x) => (x ? x.textContent.replace(/\u2060/g, "").replace(/\s+/g, " ").trim() : ""), bot = (s) => (q(s) ? q(s).getBoundingClientRect().bottom : null);
      const n = q("#qNote"), sum = n && n.querySelector(":scope > summary");
      return { ps: [...document.querySelectorAll(".hero p")].map(f), prev: !!q("#qPrev"), practice: bot("#qPractice"), exam: bot("#qExam"), H: innerHeight,
        note: n ? { cls: [...n.classList].sort().join(" "), tag: n.tagName, afterModes: !!n.previousElementSibling && n.previousElementSibling.classList.contains("modes"), open: n.open,
          sumH: sum ? sum.getBoundingClientRect().height : 0, head: f(sum && sum.querySelector("b")), sub: f(sum && sum.querySelector(".small")) } : null };
    });
    // chữ tiếng Việt đang hiện (innerText có tính phần đang mở của <details>)
    const viet = () => p.evaluate((re) => { const rx = new RegExp(re, "iu"), vi = [...document.querySelectorAll('#view [lang="vi"]')].map((e) => e.innerText.trim()); // bỏ dòng chỉ phụ huynh thấy (lang="vi")
      return document.querySelector("#view").innerText.split("\n").filter((l) => rx.test(l) && !vi.includes(l.trim())); }, CHU_VIET.source);
    // nhãn: chữ đọc bằng innerText (có tính text-transform) và textContent, lớp, kiểu chữ
    const labelOf = (sel) => p.$eval(sel, (l) => { const cs = getComputedStyle(l), g = (x) => x.replace(/\s+/g, " ").trim();
      return { inner: g(l.innerText), text: g(l.textContent), cls: l.className, tt: cs.textTransform, fs: cs.fontSize, fw: cs.fontWeight, color: cs.color }; });
    // câu đang hiện, nhận theo chữ câu hỏi trong danh sách câu; trả lời được ngay (trắc nghiệm, đúng/sai, điền, số) thì trả lời và Kiểm tra,
    // dạng khác thì Bỏ qua, tới khi trả lời được một câu
    const current = async (list) => { const t = await p.$eval(".qcard .qtext", (e) => e.textContent); return list.find((q) => flatQ(q.q) === flatQ(t)) || null; };
    const answerOne = async (list) => {
      for (let i = 0; i < 10; i++) {
        const q = await current(list);
        if (q && ["mc", "tf", "fill", "num"].includes(q.type)) {
          if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else if (await p.$("#qzNum")) await p.fill("#qzNum", "1"); else await p.click(".opts .opt >> nth=0");
          await p.click("#qzGo"); return true;
        }
        await p.click("#qzSkip"); await p.waitForTimeout(80);
      }
      return false;
    };
    const stop = async () => { await p.click("#qzExit"); await p.click("#qzYes"); await p.waitForSelector("#qzScore"); };
    const want = (q) => ["Toán", String(q.topic || "").replace(/\s+/g, " ").trim(), ux17.INSTR[q.type]].filter(Boolean).join(" · ");

    await p.goto(BASE + "/");
    const kids = await p.evaluate(async (on) => { const o = {}; for (const g of on) o[g] = (await Store.createUser({ role: "student", name: "Bạn lớp " + g, pin: "1717", grade: g, className: g + "A" })).id; return o; }, ON);
    // màn mở đề: theo khối (đăng nhập một lần cho mỗi khối)
    let who = null;
    for (const x of ux17.list) {
      const viewer = ON.includes(x.grade) ? kids[x.grade] : ids["Bố Minh"];
      if (viewer !== who) { await login(viewer, ON.includes(x.grade) ? "1717" : PINS["Bố Minh"]); who = viewer; }
      await openBank(x.id);
      const s = await screen(), o = { id: x.id, why: x.why, s };
      const bad = (m) => ux17.problems.push(`UX17 · ${scheme} · ${x.id} (${x.why}): ${m}`);
      if (s.prev) bad("có thẻ Lần trước");
      if (!(s.practice <= s.H) || (x.minutes ? !(s.exam !== null && s.exam <= s.H) : s.exam !== null)) bad(`thẻ cách làm không nằm trọn trong màn đầu (Ôn luyện ${s.practice}, Làm như thi ${s.exam})`);
      if (x.line !== null ? s.ps[0] !== x.line : !s.ps[0].startsWith(x.en ? "A new test every time:" : "Mỗi lần một đề khác:")) bad(`dòng tóm tắt "${s.ps[0]}", cần "${x.line}"`);
      if (x.long) {
        const nt = s.note;
        if (!nt || nt.tag !== "DETAILS" || nt.cls !== "note-more panel" || !nt.afterModes || nt.open || nt.sumH < 44 || nt.head !== (x.en ? "Test notes" : "Lời dặn của đề") || nt.sub !== (x.en ? "Structure, scope, marking" : "Cấu trúc, phạm vi, cách chấm")) bad("#qNote sai: " + JSON.stringify(nt));
        if (s.ps.length !== (x.pool ? s.ps.length : 1) || s.ps.some((t) => t === x.note)) bad("lời dặn dài vẫn ở .hero: " + JSON.stringify(s.ps));
        if (nt) { await p.click("#qNote > summary"); o.body = await p.$eval("#qNote > p", (e) => e.textContent.replace(/\u2060/g, "").replace(/\s+/g, " ").trim()); o.opened = await p.$eval("#qNote", (e) => e.open); if (o.body !== x.note || !o.opened) bad("mở #qNote không đúng chữ của note"); }
      } else if (s.note || (x.note ? s.ps[1] !== x.note : s.ps.length !== 1)) bad("lời dặn ngắn không ở .hero: " + JSON.stringify(s.ps));
      if (x.en) { const v = await viet(); if (v.length) bad("có chữ tiếng Việt: " + v.slice(0, 3).join(" | ")); }
      await check(`${x.id}, màn mở đề`);
      r.opens.push(o);
    }
    // ảnh: màn mở đề thi thử (T1), lời dặn đang mở (T2), đề lớp 4 lời dặn ngắn, đề Tiếng Anh
    await login(kids[12], "1717"); await openBank("vatli12-tn-de2"); r.t1 = await screen(); await snap("mo-de");
    await p.click("#qNote > summary"); await check("#qNote đang mở"); await snap("loi-dan");
    await login(kids[4], "1717"); await openBank(ux17.ids.g4); await snap("ngan");
    const enGrade = ux17.list.find((x) => x.id === ux17.ids.en).grade;
    await login(kids[enGrade], "1717"); await openBank(ux17.ids.en); await snap("tieng-anh");
    // X55: nhãn trên câu, lớp 9 (Ôn chủ đề "Hàm số y = ax² (a ≠ 0)", vào thẳng câu 1)
    await login(kids[9], "1717");
    await p.goto(BASE + "/#/chu-de/9/toan/" + encodeURIComponent(ux17.T9) + "?cach=on-luyen"); await p.waitForSelector(".qcard .label");
    const q9 = await current(ux17.q9);
    r.l9 = Object.assign(await labelOf(".qcard .label"), { want: q9 ? want(q9) : "(không nhận ra câu)" });
    await check("nhãn trên câu, lớp 9"); await snap("nhan");
    r.ans9 = await answerOne(ux17.q9); await stop();
    r.res9 = await labelOf("#qzScore .label"); r.sheet9 = await labelOf("#qzSheet .label");
    await check("màn kết quả, lớp 9"); await snap("ket-qua");
    // lớp 4: Toán 4 · Cuối kì I · Đề 1, Ôn luyện
    await login(kids[4], "1717"); await openBank("toan4-ck1-de1"); await p.click("#qPractice"); await p.waitForSelector(".qcard .label");
    const q4 = await current(ux17.q4);
    r.l4 = Object.assign(await labelOf(".qcard .label"), { want: q4 ? want(q4) : "(không nhận ra câu)" });
    await check("nhãn trên câu, lớp 4"); await snap("nhan-lop-4");
    r.ans4 = await answerOne(ux17.q4); await stop();
    r.res4 = await labelOf("#qzScore .label"); r.sheet4 = await labelOf("#qzSheet .label");
    await check("màn kết quả, lớp 4");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux17/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX17_SHOTS) {
      if (!ux17.shots.includes(n + "-light") || !ux17.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX17}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX17}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX17:", ux17.list.length, "đề:", ux17.list.map((x) => x.id + (x.long ? "+" : "")).join(" "), "light:", JSON.stringify(Object.assign({}, ux17.light, { opens: undefined })),
    "dark:", JSON.stringify(Object.assign({}, ux17.dark, { opens: undefined })), "problems:", ux17.problems);
  const ux17OK = !ux17.problems.length && ux17.txt && UX17_SHOTS.every((n) => ux17.shots.includes(n + "-light") && ux17.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux17[sc], same = (a, b) => a.fs === b.fs && a.fw === b.fw && a.color === b.color, asIs = (l) => / as-is/.test(" " + l.cls) && l.tt === "none" && l.inner === l.text;
    return r.opens.length === ux17.list.length && ux17.list.some((x) => x.long) && ux17.list.some((x) => !x.long && x.note)
      && r.t1.ps.join("|") === "28 câu · 50 phút · chấm thang 10 điểm như đề thật." && !!r.t1.note
      && asIs(r.l9) && r.l9.inner === r.l9.want && r.l9.inner.startsWith("Toán · " + ux17.T9) && asIs(r.l4) && r.l4.inner === r.l4.want && /^Toán · \S/.test(r.l4.inner)
      && r.ans9 && asIs(r.res9) && r.res9.inner === `Toán 9 · Ôn chủ đề · ${ux17.T9} · Ôn luyện` && r.ans4 && asIs(r.res4) && r.res4.inner === "Toán 4 · Cuối kì I · Đề 1 · Ôn luyện"
      && [r.l9, r.res9, r.l4, r.res4].every((l) => same(l, r.sheet9)) && r.sheet9.tt === "none" && r.sheet9.inner === "Bảng câu" && r.sheet4.inner === "Bảng câu"; // nhãn chữ thường (Phiên UX26, X81)
  });
  step("unfinished attempts: stop, interrupt, continue (UX16)");
  /* Phiên UX16 (docs/CAI-TIEN-UX-4X.md, mục UX16; X52, X61; khung U1–U5): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định. Bin lớp 4 ngày
     8/12/2026 19:45, dữ liệu như bước UX23b (Ôn chủ đề Tiếng Việt "Danh từ" 8/10, "Danh từ chung, danh từ riêng" 6/10, Toán "Số có nhiều chữ số"
     9/10, Toán 4 · Cuối kì I · Đề 1 20/25, "Làm tròn số" hôm qua dừng ở câu 4). Mong đợi:
     - Bảng chữ: appResume, appResumeNote, appRestart có ở cả hai cột, đúng chữ của khung U1, U2 ("Làm tiếp · còn 38 phút", "Continue · 17
       left"…), cột en không có chữ cái tiếng Việt.
     - Bỏ: lượt dở lưu 8 ngày trước (Tiếng Việt · Cuối kì I · Đề 1) không hiện và bị xóa khỏi ontap_resume_v1 khi mở Hôm nay; lượt lưu 6 ngày
       trước (Đề 2, ôn luyện, 2 câu) là bài chính: h1 "Tiếng Việt · Đề 2", dòng "Bạn đang làm dở: 2/25 câu.", nút "Làm tiếp còn 23 câu".
     - Dừng: ôn luyện Toán 4 · Cuối kì I · Đề 2 từ màn mở đề, làm 5 câu, "← Thoát", "Dừng": kết quả mode "part", t 5; tab Bài ôn, bên đề: nút
       Đề 2 là btn sm không có ✓, Đề 1 vẫn có ✓; tiến độ nhóm cuối kì I "Đã làm 1/15 đề · đúng 80%" như trước khi dừng; Hôm nay không có
       .hero.done; tab Kết quả ghi "· dừng giữa chừng".
     - Bị ngắt: làm như thi Đề 3, trả lời đúng 6 câu, sang 2 phút sau (đồng hồ giả lập), tải lại trang (trình duyệt hỏi: đồng ý): ontap_resume_v1
       có lượt { mode "exam", 25 mã câu, 6 câu trả lời, idx 6, used 120–179 giây }; màn mở đề (khung U1): thẻ đầu của .modes là #qResume
       (.mode.main, biểu tượng play) "Làm tiếp · còn 38 phút", "Đã làm 6/25 câu. Câu trả lời lưu trên máy này."; #qPractice, #qExam không phải
       thẻ chính. Hôm nay (khung U3): #today h1 "Toán · Đề 3", dòng "Bạn đang làm dở: 6/25 câu, còn 38 phút.", nhóm "Làm tiếp": #todayResume
       (btn main go) "Làm tiếp còn 38 phút" tới #/quiz/toan4-ck1-de3?cach=tiep, #todayOther "Chọn chủ đề khác →"; đúng 2 hành động.
     - Tab Bài ôn, bên đề (khung U4): nút Đề 3 là nút vàng duy nhất (btn main sm), có span.part-ic "◐" (aria-hidden), aria-label "Toán 4 · Cuối
       kì I · Đề 3, đang làm dở 6 trên 25 câu, nên làm trước". Chạm Đề 3 (?cach=thi): màn mở đề có #qResume, không bắt đầu lượt mới (địa chỉ
       #/quiz/toan4-ck1-de3). Bấm #qExam (khung U2): .confirm#qRestart ngay sau .modes "Bắt đầu lại từ câu 1? Lượt đang làm dở (6/25 câu) sẽ
       bị bỏ.", button.btn.danger#qRestartYes "Bắt đầu lại", button.btn.ghost#qRestartNo "Thôi" (có focus); "Thôi" đóng hộp, lượt dở còn.
     - Làm tiếp từ Hôm nay: "Câu 7/25", đồng hồ "Còn 37:…", bảng số câu có 6 ô đã trả lời; nộp bài: kết quả mode "exam", r 6, t 25;
       ontap_resume_v1 không còn Đề 3. "Ôn lại câu sai", trả lời một câu rồi tải lại: không lưu (màn mở đề không có #qResume).
     - Chủ đề: Ôn chủ đề "Danh từ" (?cach=on-luyen), làm 3 câu, tải lại: màn mở đề có #qResume "Làm tiếp · còn 7 câu"; tab Bài ôn, bên chủ đề:
       dòng "Danh từ" ghi "Đang làm dở 3/10 câu" (trước đó "Đã ôn · đúng 8/10"), nút vàng "Ôn" là nút vàng duy nhất; chạm dòng (?cach=on-luyen):
       màn mở đề có #qResume, không bắt đầu lượt mới. Hôm nay (hôm nay đã có kết quả, lượt dở vẫn đứng trước): h1 "Tiếng Việt · Danh từ", dòng
       "Bạn đang làm dở: 3/10 câu.", #todayResume "Làm tiếp còn 7 câu" tới #/chu-de/4/tv/…?cach=tiep; chạm: "Câu 4/10"; làm hết: kết quả mode
       "practice", t 10; lượt dở bị xóa.
     - Hôm nay đã ôn xong (X61, khung U5): #today.done h1 "Hôm nay bạn đã ôn xong.", hình đại diện của Bin (span.av.lg 64px, hải cẩu đội mũ),
       không có hình hải cẩu tung bóng.
     - Tiếng Anh: Tiếng Anh 4 · Cuối kì I · Đề 1, ôn luyện, làm 2 câu, tải lại: #qResume "Continue · 23 left", "2 of 25 done. Your answers are
       saved on this device.", không có chữ cái tiếng Việt; bấm #qPractice: #qRestart bằng tiếng Anh; "Start again": lượt mới ở câu 1, lượt dở bị bỏ.
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux16/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux16/. */
  const OUTUX16 = OUT + "ux16/"; fs.mkdirSync(OUTUX16, { recursive: true });
  const ux16 = { problems: [], shots: [] }, UX16_SHOTS = ["bo-qua-han", "dung", "mo-de-lam-tiep", "hom-nay-lam-tiep", "bai-on-lam-do", "hoi-lai", "lam-tiep", "chu-de-lam-do", "hom-nay-chu-de", "hom-nay-da-on", "tieng-anh"];
  {
    const w = {}; require("vm").runInNewContext(fs.readFileSync(ROOT + "js/quiz.js", "utf8"), { window: w });
    const T = w.Quiz.TXT, en = [T.en.appResume(38, 17), T.en.appResume(1, 17), T.en.appResume(0, 17), T.en.appResumeNote(6, 25), T.en.appRestart.ask(6, 25), T.en.appRestart.yes, T.en.appRestart.no];
    ux16.txt = ["appResume", "appResumeNote", "appRestart"].every((k) => k in T.vi && k in T.en)
      && T.vi.appResume(38, 17) === "Làm tiếp · còn 38 phút" && T.vi.appResume(0, 17) === "Làm tiếp · còn 17 câu"
      && en.slice(0, 3).join("|") === "Continue · 38 minutes left|Continue · 1 minute left|Continue · 17 left"
      && T.vi.appResumeNote(6, 25) === "Đã làm 6/25 câu. Câu trả lời lưu trên máy này." && en[3] === "6 of 25 done. Your answers are saved on this device."
      && T.vi.appRestart.ask(6, 25) === "Bắt đầu lại từ câu 1? Lượt đang làm dở (6/25 câu) sẽ bị bỏ." && T.vi.appRestart.yes === "Bắt đầu lại" && T.vi.appRestart.no === "Thôi"
      && en.slice(4).join("|") === "Start again from question 1? Your unfinished attempt (6 of 25) will be dropped.|Start again|Cancel" && !en.some((x) => CHU_VIET.test(x));
  }
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX16: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX16: " + m.text()); });
    const r = (ux16[scheme] = { dialogs: [] });
    p.on("dialog", (d) => { r.dialogs.push(d.type()); d.accept().catch(() => {}); }); // tải lại khi đang làm: trình duyệt hỏi (beforeunload), đồng ý
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux16.problems.push(`UX16 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX16}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux16.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const home = async () => { await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#today"); await p.waitForTimeout(150); };
    const practice = async (q) => { await p.goto(BASE + "/#/practice" + q); await p.reload(); await p.waitForSelector("#allPractice"); await p.waitForTimeout(150); };
    // mở một địa chỉ: tải lại để đọc dữ liệu mới (địa chỉ có ?cach= thì không: app bắt đầu lượt rồi bỏ ?cach khỏi địa chỉ)
    const open = async (hash, sel) => { await p.goto(BASE + "/" + hash); if (!hash.includes("?cach=")) await p.reload(); await p.waitForSelector(sel); await p.waitForTimeout(150); };
    // tải lại trang khi đang làm (trình duyệt hỏi: đồng ý), chờ màn mở đề
    const reload = async (sel) => { await p.reload(); await p.waitForSelector(sel || ".modes"); await p.waitForTimeout(150); };
    // lượt dở của Bin trong ontap_resume_v1 ({ <mã đề>: lượt })
    const saved = () => p.evaluate((id) => { try { return JSON.parse(localStorage.getItem("ontap_resume_v1") || "{}")[id] || {}; } catch (e) { return { bad: true }; } }, ids.Bin);
    // kết quả hôm nay của một đề: "mode|r|t", cũ trước
    const results = (ref) => p.evaluate((ref) => { const t = new Date(); t.setHours(0, 0, 0, 0);
      return Store.resultsFor(Store.sessionUser().id).filter((x) => x.refId === ref && new Date(x.at) >= t).reverse().map((x) => [x.mode, x.r, x.t].join("|")); }, ref);
    // thẻ Hôm nay: lớp, tên, lí do, các nút (lớp, chữ, địa chỉ), nhóm nút, các hành động đang hiện trong #view; hình ở thẻ đã ôn
    const card = () => p.evaluate(() => {
      const m = document.querySelector("#today"), q = (s) => document.querySelector(s), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), gm = m.querySelector(".go-modes");
      const b = (s) => (q(s) ? { cls: [...q(s).classList].sort().join(" "), t: f(q(s)), href: q(s).getAttribute("href"), play: !!q(s).querySelector("svg path[d='M7 5v14l11-7z']") } : null);
      const av = m.querySelector(".done-head > .av.lg"), img = av && av.querySelector("img.art"), box = av && av.getBoundingClientRect();
      return { cls: [...m.classList].sort().join(" "), h1: f(m.querySelector("h1")), why: f(m.querySelector("h1 + p")), resume: b("#todayResume"), other: b("#todayOther"),
        group: gm ? gm.getAttribute("role") + "|" + gm.getAttribute("aria-label") : "", acts: [...document.querySelectorAll("#view a, #view button")].filter((x) => x.checkVisibility()).map((x) => x.id || f(x)),
        av: av ? [Math.round(box.width) + "x" + Math.round(box.height), img ? img.getAttribute("src") : f(av)].join("|") : "", bong: m.querySelectorAll('img[src*="hai-cau-bong"]').length };
    });
    // màn mở đề: thẻ cách làm theo thứ tự (* thẻ chính), chữ của #qResume, đang làm (có #qzProg), địa chỉ
    const opening = () => p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), q = (s) => document.querySelector(s);
      return { modes: [...document.querySelectorAll(".modes > .mode")].map((x) => x.id + (x.classList.contains("main") ? "*" : "")).join(), head: f(q("#qResume b")), note: f(q("#qResume .small")),
        play: !!q("#qResume svg path[d='M7 5v14l11-7z']"), inner: q("#qResume") ? q("#qResume").innerText : "", run: !!q("#qzProg"), hash: location.hash }; });
    // nút đề của một môn ở nhóm cuối kì I (bên "Làm đề như thi"); tiến độ của nhóm; các nút vàng của tab
    const examRow = (sub) => p.evaluate((sub) => { const g = document.querySelector('#allPractice details.grp[data-grp="ck1-l4"]'), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const row = g && [...g.querySelectorAll(".item.subj")].find((x) => x.querySelector(".grow > b").textContent === sub);
      return { prog: f(g && g.querySelector(".grp-prog .prog-txt")), mains: document.querySelectorAll("#allPractice .btn.main").length,
        btns: row ? [...row.querySelectorAll(".des a")].map((a) => ({ t: f(a), cls: [...a.classList].sort().join(" "), ck: !!a.querySelector(".done-ic"), part: a.querySelector(".part-ic") ? a.querySelector(".part-ic").getAttribute("aria-hidden") + ":" + a.querySelector(".part-ic").textContent : "",
          aria: a.getAttribute("aria-label"), href: a.getAttribute("href") })) : [] }; }, sub);
    const topicRow = (t) => p.evaluate((t) => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const a = [...document.querySelectorAll('#allPractice details.grp[data-grp="ck1-l4"] a.trow')].find((x) => x.querySelector(".grow b").textContent.trim() === t);
      return a ? { line: f(a.querySelector(".grow .small")), end: f(a.querySelector(".t-end")), main: !!a.querySelector(".btn.main"), aria: a.getAttribute("aria-label"), href: a.getAttribute("href"),
        mains: [...document.querySelectorAll("#allPractice .btn.main")].map((x) => (x.closest("a.trow") ? "trow:" + x.closest("a.trow").querySelector(".grow b").textContent.trim() : x.getAttribute("href"))).join() } : null; }, t);
    // trả lời đúng n câu (ôn luyện: Kiểm tra rồi đi tiếp; làm như thi: Trả lời); Q: câu hỏi của đề
    const play = async (Q, n, exam, label) => {
      for (let i = 0; i < n; i++) {
        const q = await currentOn(p, Q);
        if (!q || !(await answerOn(p, q, true))) { ux16.problems.push(`UX16 · ${scheme} · ${label}: không trả lời được câu ${i + 1}`); return false; }
        if (!exam) await p.click("#qzGo");
        await p.waitForTimeout(40);
      }
      return true;
    };
    const qsOf = (id) => p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, id);

    await p.clock.install({ time: new Date("2026-12-08T19:45:00") });
    await p.goto(BASE + "/");
    await p.evaluate((bin) => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), b = d.users.find((x) => x.id === bin);
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      const mk = (o, i) => Object.assign({ id: "ux16-" + i, userId: bin, source: "bank", s: 300, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.filter((x) => x.userId !== bin).concat([
        { refId: "chu-de:4:tv:Danh từ", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ", mode: "practice", r: 8, t: 10, at: "2026-12-01T19:00:00" },
        { refId: "chu-de:4:tv:Danh từ chung, danh từ riêng", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Ôn chủ đề · Danh từ chung, danh từ riêng", mode: "practice", r: 6, t: 10, at: "2026-12-03T19:00:00" },
        { refId: "chu-de:4:toan:Số có nhiều chữ số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Số có nhiều chữ số", mode: "practice", r: 9, t: 10, at: "2026-12-05T19:00:00" },
        { refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "practice", r: 20, t: 25, s: 1500, at: "2026-12-06T19:00:00" },
        { refId: "chu-de:4:toan:Làm tròn số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Làm tròn số", mode: "part", r: 3, t: 4, at: "2026-12-07T19:00:00" }].map(mk));
      b.avatar = "hai-cau-mu"; // hình đại diện như khung U3–U5
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1", "ontap_resume_v1"].forEach((k) => localStorage.removeItem(k));
    }, ids.Bin);
    await p.evaluate(() => Store.setSession(null)); await p.reload();
    await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today"); await p.waitForTimeout(200);
    r.vis = await p.evaluate(() => document.visibilityState);

    // Bỏ: lượt 8 ngày trước (Đề 1) bị xóa khi đọc; lượt 6 ngày trước (Đề 2, ôn luyện, 2 câu) là bài chính
    await p.evaluate(async (bin) => {
      const mk = async (id, days) => { await Store.loadBank(id); const keys = Store.bank(id).questions.map(Quiz.key);
        return { mode: "practice", keys, order: keys.map(() => null), ans: keys.map((k, i) => (i < 2 ? { g: 0 } : null)), idx: 2, used: 300, at: new Date(Date.now() - days * 864e5).toISOString() }; };
      localStorage.setItem("ontap_resume_v1", JSON.stringify({ [bin]: { "tv4-ck1-de1": await mk("tv4-ck1-de1", 8), "tv4-ck1-de2": await mk("tv4-ck1-de2", 6) } }));
    }, ids.Bin);
    await home();
    r.stale = Object.assign(await card(), { left: Object.keys(await saved()).join() });
    await check("Hôm nay, lượt dở 6 ngày trước"); await snap("bo-qua-han");
    await p.evaluate(() => localStorage.removeItem("ontap_resume_v1"));

    // Dừng: ôn luyện Toán Đề 2, làm 5 câu, "← Thoát", "Dừng"
    await practice("?cach=thi"); r.prog0 = (await examRow("Toán")).prog;
    const Q2 = await qsOf("toan4-ck1-de2");
    await open("#/quiz/toan4-ck1-de2", "#qPractice"); await p.click("#qPractice"); await p.waitForSelector("#qzProg");
    await play(Q2, 5, false, "Đề 2");
    r.stopAt = await txt("#qzProg");
    await p.click("#qzExit"); await p.waitForSelector("#qzYes"); r.stopAsk = await txt("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzScore");
    r.stopSaved = (await results("toan4-ck1-de2")).join(); r.stopLeft = Object.keys(await saved()).join();
    await check("kết quả lượt dừng");
    await practice("?cach=thi"); r.stopRow = await examRow("Toán");
    await check("tab Bài ôn sau khi dừng"); await snap("dung");
    await home(); r.stopToday = await card();
    await p.goto(BASE + "/#/results"); await p.waitForSelector("#allResults");
    r.stopLine = await p.$$eval("#allResults .item", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ").trim()).find((t) => t.includes("Cuối kì I · Đề 2")) || "");

    // Bị ngắt: làm như thi Đề 3, trả lời 6 câu, 2 phút sau tải lại trang
    const Q3 = await qsOf("toan4-ck1-de3");
    await open("#/quiz/toan4-ck1-de3", "#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzTimer");
    await play(Q3, 6, true, "Đề 3");
    r.at6 = await txt("#qzProg");
    await p.clock.setSystemTime(new Date((await nowIn(p)) + 120000));
    await p.waitForFunction(() => /^Còn 37:\d\d$/.test(document.querySelector("#qzTimer").textContent.replace(/\s+/g, " ").trim()), null, { timeout: 5000 }).catch(() => ux16.problems.push(`UX16 · ${scheme}: đồng hồ không chạy sau 2 phút`));
    await reload("#qResume");
    const s3 = (await saved())["toan4-ck1-de3"] || {};
    r.s3 = { mode: s3.mode, keys: (s3.keys || []).length, ans: (s3.ans || []).filter(Boolean).length, idx: s3.idx, used: s3.used };
    r.open3 = await opening();
    await check("màn mở đề có lượt dở"); await snap("mo-de-lam-tiep");
    await home(); r.t3 = await card();
    await check("Hôm nay, làm tiếp đề"); await snap("hom-nay-lam-tiep");
    // tab Bài ôn: Đề 3 có ◐, là nút vàng; chạm: màn mở đề có #qResume (không bắt đầu lượt mới); #qExam hỏi lại; "Thôi" giữ lượt dở
    await practice("?cach=thi"); r.row3 = await examRow("Toán");
    await check("tab Bài ôn, đề làm dở"); await snap("bai-on-lam-do");
    await p.click('#allPractice details.grp[data-grp="ck1-l4"] a[href^="#/quiz/toan4-ck1-de3"]'); await p.waitForSelector("#qResume"); await p.waitForTimeout(150);
    r.tap3 = await opening();
    await p.click("#qExam"); await p.waitForSelector("#qRestart");
    r.ask = await p.evaluate(() => { const b = document.querySelector("#qRestart"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), cls = (s) => { const x = document.querySelector(s); return x ? x.tagName.toLowerCase() + "." + [...x.classList].sort().join(".") : ""; };
      return { cls: [...b.classList].join(), after: !!b.previousElementSibling && b.previousElementSibling.classList.contains("modes"), q: f(b.firstElementChild), yes: cls("#qRestartYes") + ":" + f(document.querySelector("#qRestartYes")),
        no: cls("#qRestartNo") + ":" + f(document.querySelector("#qRestartNo")), focus: document.activeElement && document.activeElement.id }; });
    await check("hỏi lại khi bắt đầu lại"); await snap("hoi-lai");
    await p.click("#qRestartNo"); await p.waitForTimeout(100);
    r.kept = { box: !!(await p.$("#qRestart")), ans: (((await saved())["toan4-ck1-de3"] || {}).ans || []).filter(Boolean).length, run: !!(await p.$("#qzProg")) };
    // làm tiếp từ Hôm nay: câu 7/25, 6 câu đã trả lời; nộp bài
    await home(); await p.click("#todayResume"); await p.waitForSelector("#qzProg"); await p.waitForTimeout(150);
    r.cont = { prog: await txt("#qzProg"), timer: await txt("#qzTimer"), hash: await p.evaluate(() => location.hash) };
    await p.click("#qzProg"); await p.waitForSelector("#qzGrid:not([hidden])");
    r.cont.cells = await p.$$eval("#qzGrid button.qz-cell.st-ans", (l) => l.length); // ô câu (không đếm ô mẫu i.qz-cell của chú thích)
    await check("làm tiếp, bảng số câu"); await snap("lam-tiep");
    await p.click("#qzProg");
    await p.click("#qzSubmit"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzScore");
    r.done3 = { saved: (await results("toan4-ck1-de3")).join(), left: Object.keys(await saved()).join() };
    await check("kết quả đề làm tiếp");
    // "Ôn lại câu sai" không được lưu: trả lời một câu rồi tải lại
    await p.click("#qzRetry"); await p.waitForSelector("#qzProg");
    await play(Q3, 1, false, "Ôn lại câu sai");
    await reload(".modes");
    r.retry = { resume: !!(await p.$("#qResume")), left: Object.keys(await saved()).join() };

    // Chủ đề "Danh từ": làm 3 câu, tải lại
    const DT = "#/chu-de/4/tv/" + encodeURIComponent("Danh từ");
    await practice("?cach=chu-de"); r.dt0 = await topicRow("Danh từ");
    await open(DT + "?cach=on-luyen", "#qzProg");
    const QT = await p.evaluate(() => Store.banks(4).filter((b) => b.seed && b.file === "4-tv.js").flatMap((b) => b.questions || []));
    await play(QT, 3, false, "Danh từ");
    await reload("#qResume");
    r.dtOpen = await opening();
    await check("màn mở đề chủ đề có lượt dở");
    await practice("?cach=chu-de"); r.dt = await topicRow("Danh từ");
    await check("tab Bài ôn, chủ đề làm dở"); await snap("chu-de-lam-do");
    await p.evaluate(() => { const a = [...document.querySelectorAll('#allPractice details.grp[data-grp="ck1-l4"] a.trow')].find((x) => x.querySelector(".grow b").textContent.trim() === "Danh từ"); a.closest("details").open = true; a.click(); });
    await p.waitForSelector("#qResume"); await p.waitForTimeout(150); r.dtTap = await opening();
    await home(); r.tT = await card();
    await check("Hôm nay, làm tiếp chủ đề"); await snap("hom-nay-chu-de");
    await p.click("#todayResume"); await p.waitForSelector("#qzProg"); r.dtCont = await txt("#qzProg");
    for (let i = 0; i < 12 && !(await p.$("#qzScore")) && (await p.$(".qcard .qtext")); i++) {
      const q = await currentOn(p, QT);
      if (!q || !(await answerOn(p, q, true))) { ux16.problems.push(`UX16 · ${scheme}: Danh từ, không trả lời được câu "${await txt(".qcard .qtext")}"`); break; }
      await p.click("#qzGo"); await p.waitForTimeout(40);
    }
    await endRecap(p); await p.waitForSelector("#qzScore");
    r.dtDone = { saved: (await results("chu-de:4:tv:Danh từ")).join(), left: Object.keys(await saved()).join() };
    // Hôm nay đã ôn xong: hình đại diện của Bin (X61)
    await home(); await p.waitForFunction(() => [...document.querySelectorAll("#today img.art")].every((i) => i.complete)).catch(() => {});
    r.tDone = await card();
    await check("Hôm nay đã ôn xong"); await snap("hom-nay-da-on");

    // Tiếng Anh: làm 2 câu, tải lại; #qResume bằng tiếng Anh; "Start again"
    const QE = await qsOf("ta4-ck1-de1");
    await open("#/quiz/ta4-ck1-de1", "#qPractice"); await p.click("#qPractice"); await p.waitForSelector("#qzProg");
    for (let i = 0; i < 2; i++) {
      const q = await currentOn(p, QE);
      const ok = !!q && (q.type === "tf" ? (await p.click(".opts .opt"), await p.click("#qzGo"), true) : await answerOn(p, q, true));
      if (!ok) { ux16.problems.push(`UX16 · ${scheme}: Tiếng Anh, không trả lời được câu ${i + 1}`); break; }
      await p.click("#qzGo"); await p.waitForTimeout(40);
    }
    await reload("#qResume");
    r.en = await opening();
    await check("màn mở đề Tiếng Anh có lượt dở"); await snap("tieng-anh");
    await p.click("#qPractice"); await p.waitForSelector("#qRestart");
    r.en.ask = [await txt("#qRestart > div"), await txt("#qRestartYes"), await txt("#qRestartNo")].join("|");
    await p.click("#qRestartYes"); await p.waitForSelector("#qzProg"); await p.waitForTimeout(100);
    r.en.again = { prog: await txt("#qzProg"), left: Object.keys(await saved()).join() };
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux16/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX16_SHOTS) {
      if (!ux16.shots.includes(n + "-light") || !ux16.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX16}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX16}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX16:", JSON.stringify(ux16.light), "dark:", JSON.stringify(ux16.dark), "problems:", ux16.problems);
  const ux16OK = !ux16.problems.length && ux16.txt && UX16_SHOTS.every((n) => ux16.shots.includes(n + "-light") && ux16.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux16[sc], DT = "#/chu-de/4/tv/" + encodeURIComponent("Danh từ"), PROG = "Đã làm 1/15 đề · đúng 80%";
    const b = (row, lb) => row.btns.find((x) => x.t.replace(/^[✓◐]/, "") === lb) || {};
    const resumeCard = (t, h1, why, small, href) => t.cls === "hero today" && t.h1 === h1 && t.why === why && !!t.resume && t.resume.cls === "btn go main" && t.resume.t === "Làm tiếp " + small
      && t.resume.href === href && t.resume.play && !!t.other && t.other.cls === "linkbtn" && t.other.t === "Chọn chủ đề khác →" && t.other.href === "#/practice?cach=chu-de"
      && t.acts.join() === "todayResume,todayOther" && t.group === "group|Làm tiếp";
    return r.vis === "visible"
      && resumeCard(r.stale, "Tiếng Việt · Đề 2", "Bạn đang làm dở: 2/25 câu.", "còn 23 câu", "#/quiz/tv4-ck1-de2?cach=tiep") && r.stale.left === "tv4-ck1-de2"
      && r.prog0 === PROG && r.stopAt === "Câu 6/25" && r.stopAsk === "Dừng" && r.stopSaved === "part|5|5" && !r.stopLeft
      && r.stopRow.prog === PROG && b(r.stopRow, "Đề 2").cls === "btn sm" && !b(r.stopRow, "Đề 2").ck && b(r.stopRow, "Đề 1").ck && !r.stopRow.mains
      && !/\bdone\b/.test(r.stopToday.cls) && / · dừng giữa chừng/.test(r.stopLine)
      && r.at6 === "Câu 7/25" && r.s3.mode === "exam" && r.s3.keys === 25 && r.s3.ans === 6 && r.s3.idx === 6 && r.s3.used >= 120 && r.s3.used < 180
      && r.open3.modes === "qResume*,qPractice,qExam" && r.open3.head === "Làm tiếp · còn 38 phút" && r.open3.note === "Đã làm 6/25 câu. Câu trả lời lưu trên máy này." && r.open3.play && !r.open3.run
      && r.open3.hash === "#/quiz/toan4-ck1-de3" && r.dialogs.length >= 3 && r.dialogs.every((d) => d === "beforeunload")
      && resumeCard(r.t3, "Toán · Đề 3", "Bạn đang làm dở: 6/25 câu, còn 38 phút.", "còn 38 phút", "#/quiz/toan4-ck1-de3?cach=tiep")
      && r.row3.mains === 1 && b(r.row3, "Đề 3").cls === "btn main sm" && b(r.row3, "Đề 3").part === "true:◐" && /^◐Đề\s3$/.test(b(r.row3, "Đề 3").t)
      && b(r.row3, "Đề 3").aria === "Toán 4 · Cuối kì I · Đề 3, đang làm dở 6 trên 25 câu, nên làm trước" && b(r.row3, "Đề 1").ck && r.row3.prog === PROG
      && r.tap3.modes === "qResume*,qPractice,qExam" && !r.tap3.run && r.tap3.hash === "#/quiz/toan4-ck1-de3"
      && r.ask.cls === "confirm" && r.ask.after && r.ask.q === "Bắt đầu lại từ câu 1? Lượt đang làm dở (6/25 câu) sẽ bị bỏ." && r.ask.yes === "button.btn.danger:Bắt đầu lại"
      && r.ask.no === "button.btn.ghost:Thôi" && r.ask.focus === "qRestartNo" && !r.kept.box && r.kept.ans === 6 && !r.kept.run
      && r.cont.prog === "Câu 7/25" && /^Còn 37:\d\d$/.test(r.cont.timer) && r.cont.hash === "#/quiz/toan4-ck1-de3" && r.cont.cells === 6
      && r.done3.saved === "exam|6|25" && !r.done3.left && !r.retry.resume && !r.retry.left
      && !!r.dt0 && r.dt0.line === "Đã ôn · đúng 8/10"
      && r.dtOpen.modes === "qResume*,qPractice" && r.dtOpen.head === "Làm tiếp · còn 7 câu" && r.dtOpen.note === "Đã làm 3/10 câu. Câu trả lời lưu trên máy này."
      && !!r.dt && r.dt.line === "Đang làm dở 3/10 câu" && r.dt.main && r.dt.end === "Ôn" && r.dt.mains === "trow:Danh từ" && r.dt.aria === "Danh từ, đang làm dở 3 trên 10 câu, nên ôn trước"
      && r.dtTap.modes === "qResume*,qPractice" && !r.dtTap.run && r.dtTap.hash === DT
      && resumeCard(r.tT, "Tiếng Việt · Danh từ", "Bạn đang làm dở: 3/10 câu.", "còn 7 câu", DT + "?cach=tiep") && r.dtCont === "Câu 4/10"
      && /^practice\|\d+(\.\d+)?\|10$/.test(r.dtDone.saved) && !r.dtDone.left
      && r.tDone.cls === "done hero today" && r.tDone.h1 === "Hôm nay bạn đã ôn xong." && r.tDone.av === "64x64|icons/avatars/hai-cau-mu.svg" && !r.tDone.bong
      && r.en.modes === "qResume*,qPractice,qExam" && r.en.head === "Continue · 23 left" && r.en.note === "2 of 25 done. Your answers are saved on this device." && !CHU_VIET.test(r.en.inner)
      && r.en.ask === "Start again from question 1? Your unfinished attempt (2 of 25) will be dropped.|Start again|Cancel" && r.en.again.prog === "1 of 25" && !r.en.again.left;
  });
  step("save for later, streak at 0, term names, subject line ranges (UX24)");
  /* Phiên UX24 (docs/CAI-TIEN-UX-4X.md, mục UX24; X71, X73–X76; khung Q1–Q5): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định. Mong đợi:
     - Bảng chữ (node): later "Để sau, lần tới làm tiếp →" / "Save and finish later →", exPractice ghi số câu ("Dừng ôn và xem kết quả? Bạn
       đã làm 5/25 câu.", "… You've answered 5/25 questions."); hai bản nb (js/app.js, js/quiz.js) giống hệt; nb giữ liền tám tên kì (khoảng
       trắng thành U+00A0, gạch nối của tên tiếng Anh thành U+2011), "Thi thử vào 10", "Mock Graduation Exam" giữ như cũ.
     - Dòng môn (X76; 31/10/2026, Na lớp 6, chưa có kết quả): bên "Làm đề như thi", nhóm giữa kì I, Toán "Mỗi đề 25 câu, 45–60 phút".
       8/12/2026 19:45, Bin lớp 4 (đã làm Toán 4 · Cuối kì I · Đề 1 ngày 6/12): nhóm cuối kì I, Tiếng Việt "Mỗi đề 25 câu, 35–40 phút", Toán
       "Đã làm 1/3 đề · mỗi đề 25 câu, 40 phút"; có thêm kết quả Tiếng Việt Đề 1 thì "Đã làm 1/2 đề · mỗi đề 25 câu, 35–40 phút".
     - Chuỗi 0 ngày (X73; hồ sơ mới Cốm lớp 4): #streak không có .fire, dòng đậm b (không .big) "Chưa có chuỗi ngày ôn", dòng nhỏ "Ôn hôm nay
       là có chuỗi 1 ngày.", #goalTxt "Tuần này bạn ôn 0/5 ngày.", tag "Mục tiêu 5 ngày/tuần" nằm dưới dòng nhỏ; có kết quả 5/12 (3 ngày
       trước): "Bắt đầu lại chuỗi ngày ôn", cùng dòng nhỏ; có thêm kết quả 7/12: như trước UX24 (.fire, b.big "1 ngày liền", "Chuỗi ngày ôn",
       "Tuần này bạn ôn 1/5 ngày. Hôm nay làm một bài là thêm một ngày.").
     - Để sau khi ôn luyện (X71, khung Q1): Toán 4 · Cuối kì I · Đề 2, làm đúng 5 câu, "← Thoát": #qzFb .confirm "Dừng ôn và xem kết quả? Bạn
       đã làm 5/25 câu." · "Dừng" · "Làm tiếp", dưới hàng nút button.linkbtn#qzLater (type button) "Để sau, lần tới làm tiếp →" là phần tử
       cuối của hộp. Nút Back khi hộp đang mở: #leaveBox có #leaveLater, hai hộp cùng mở không trùng id; "Ôn tiếp" đóng hộp rời trang. Chạm
       #qzLater: về Hôm nay (#/home, body không còn .quizzing), không có kết quả mới, ontap_resume_v1 có lượt { practice, 5 câu trả lời, idx
       5 }; thẻ Hôm nay "Toán · Đề 2", "Bạn đang làm dở: 5/25 câu.", #todayResume "Làm tiếp còn 20 câu" tới #/quiz/toan4-ck1-de2?cach=tiep;
       chạm: "Câu 6/25". Nút Back khi đang ôn luyện: #leaveBox "Dừng ôn và rời trang? … Dừng ôn · Ôn tiếp", #leaveLater cùng chữ dưới hàng nút;
       chạm: về Hôm nay (lùi lịch sử), lượt dở vẫn 5 câu, không có kết quả mới.
     - Để sau khi làm như thi (khung Q2): Toán 4 · Cuối kì I · Đề 1, trả lời 6 câu, chạm logo: #leaveBox "Nộp bài và rời trang? Câu chưa
       làm tính là sai. Nộp bài · Làm tiếp" và #leaveLater; chạm: tới chỗ vừa chạm (#/, Hôm nay), không có kết quả mới, lượt { exam, 6 câu,
       idx 6 }; 2 phút sau số giây đã làm (used)
       không đổi; #todayResume tới #/quiz/toan4-ck1-de1?cach=tiep: "Câu 7/25", đồng hồ "Còn 39:…" (2 phút rời đề không tính).
       "Nộp bài": hộp hỏi không có #qzLater; nộp: kết quả exam 6/25, lượt dở bị xóa. "Ôn lại câu sai", trả lời 1 câu: hộp "← Thoát" và hộp rời
       trang không có link "Để sau". Toán 4 · Cuối kì I · Đề 3 chưa trả lời câu nào: làm như thi, nút Back hỏi "Thoát đề?" không có #leaveLater,
       "Nộp bài" hỏi "Thoát đề? …" không có #qzLater; ôn luyện, "← Thoát": "Thoát đề? …" không có #qzLater.
     - Tên đề (X74, khung Q4): màn mở đề Toán 4 · Cuối kì I · Đề 1: chữ của h1 là nb(tên hiển thị), hai dòng "Toán 4 ·" / "Cuối kì I · Đề 1";
       tên hiển thị của mọi đề có sẵn (tiếng Việt; đề Tiếng Anh thêm tên tiếng Anh, đặt trong h1 màn mở đề ta4-ck1-de1, lang="en") lần lượt
       đặt vào h1 ở 360px: không dòng nào bắt đầu giữa tám tên kì, không chữ nào tràn khỏi h1.
     - Lời dặn (X75): màn mở đề của 15 đề đã bỏ câu "Có lời giải từng câu." chỉ còn một lần "lời giải từng câu" (dòng tóm tắt), lời dặn ngắn
       là đoạn thứ hai của .hero.
     - Tiếng Anh: Tiếng Anh 4 · Cuối kì I · Đề 1, ôn luyện, 2 câu: hộp "← Exit" "End practice and see your results? You've answered 2/25
       questions." · "End practice" · "Keep going" · "Save and finish later →"; nút Back: "End practice and leave? … Save and finish later →";
       không có chữ cái tiếng Việt; chạm #leaveLater: về Hôm nay, lượt dở 2 câu.
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux24/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux24/. */
  const OUTUX24 = OUT + "ux24/"; fs.mkdirSync(OUTUX24, { recursive: true });
  const ux24 = { problems: [], shots: [] };
  const UX24_SHOTS = ["dong-mon-lop6", "chuoi-chua-co", "chuoi-bat-dau-lai", "dong-mon", "thoat-de-sau", "hai-hop", "hom-nay-de-sau", "roi-trang-on-luyen", "roi-trang-thi", "ten-de", "ten-de-en", "tieng-anh"];
  const UX24_NOTES = ["khoahoc4-ck1-de1", "toan4-gk1-de1", "toan4-gk1-de2", "toan4-ck1-de1", "toan4-ck1-de2", "tv4-ck1-de1", "tv4-ck1-de2", "tv4-gk2-de1", "tv4-gk2-de2",
    "toan6-gk1-de1", "toan6-gk1-de2", "toan6-ck1-de1", "toan6-ck1-de2", "toan6-gk2-de1", "toan6-gk2-de2"];
  { // bảng chữ (X71), hai bản nb (X74), tên hiển thị của mọi đề có sẵn, tính trong node
    const vm = require("vm"), w = {}, cx = vm.createContext({ window: w });
    ["data/banks/index.js", "js/quiz.js"].forEach((f) => vm.runInContext(fs.readFileSync(ROOT + f, "utf8"), cx, { filename: f }));
    const T = w.Quiz.TXT, line = (f) => (fs.readFileSync(ROOT + f, "utf8").split("\n").find((l) => /^\s*const nb = /.test(l)) || "").trim();
    const nbApp = line("js/app.js"), S = String.fromCharCode(160), H = String.fromCharCode(0x2011);
    const nb = vm.runInNewContext(nbApp.replace(/^const nb = /, "").replace(/;$/, ""));
    ux24.txt = T.vi.later === "Để sau, lần tới làm tiếp →" && T.en.later === "Save and finish later →"
      && T.vi.exPractice[0](5, 25) === "Dừng ôn và xem kết quả? Bạn đã làm 5/25 câu." && T.en.exPractice[0](5, 25) === "End practice and see your results? You've answered 5/25 questions.";
    ux24.nb = !!nbApp && nbApp === line("js/quiz.js")
      && nb("Toán 4 · Cuối kì I · Đề 1") === `Toán 4${S}· Cuối${S}kì${S}I${S}· Đề${S}1` && nb("Tiếng Việt 4 · Giữa kì II · Đề trộn") === `Tiếng Việt 4${S}· Giữa${S}kì${S}II${S}· Đề${S}trộn`
      && nb("Ngữ văn 6 · Giữa kì I · Đề 2") === `Ngữ văn 6${S}· Giữa${S}kì${S}I${S}· Đề${S}2` && nb("Toán 6 · Cuối năm · Đề 1") === `Toán 6${S}· Cuối${S}năm${S}· Đề${S}1`
      && nb("English 4 · End-of-term 1 · Mixed test") === `English 4${S}· End${H}of${H}term${S}1${S}· Mixed${S}test` && nb("English 6 · Mid-term 2 · Test 1") === `English 6${S}· Mid${H}term${S}2${S}· Test${S}1`
      && nb("English 6 · Mid-term 1 · Test 2") === `English 6${S}· Mid${H}term${S}1${S}· Test${S}2` && nb("English 6 · End-of-year · Test 3") === `English 6${S}· End${H}of${H}year${S}· Test${S}3`
      && nb("Toán 9 · Thi thử vào 10 · Đề 3") === `Toán 9${S}· Thi thử vào 10${S}· Đề${S}3` && nb("English 12 · Mock Graduation Exam · Test 2") === `English 12${S}· Mock Graduation Exam${S}· Test${S}2`;
    // tên hiển thị (Quiz.title) qua nb, như h1 của màn mở đề; fit đặt bằng textContent nên chữ hiện ra đúng bằng nb(esc(tên)) mà màn mở đề
    // đặt bằng innerHTML (esc chỉ đổi kí tự đặc biệt của HTML như & < > " thành thực thể, nb không đụng tới; ví dụ “GDKT&PL 12 · …”)
    ux24.titles = { vi: [], en: [] };
    w.ONTAP_SEED_BANKS.forEach((b) => { ux24.titles.vi.push(nb(w.Quiz.title(b, "vi"))); if (w.Quiz.lang(b) === "en") ux24.titles.en.push(nb(w.Quiz.title(b, "en"))); });
    const bk = (id) => w.ONTAP_SEED_BANKS.find((b) => b.id === id);
    ux24.want = { vi: nb(w.Quiz.title(bk("toan4-ck1-de1"), "vi")), en: nb(w.Quiz.title(bk("ta4-ck1-de1"), "en")) };
  }
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX24: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX24: " + m.text()); });
    const r = (ux24[scheme] = { dialogs: [] });
    p.on("dialog", (d) => { r.dialogs.push(d.type()); d.accept().catch(() => {}); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux24.problems.push(`UX24 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX24}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux24.shots.push(`${n}-${scheme}`);
    };
    // chữ đang hiện, gộp khoảng trắng; gạch nối không ngắt (U+2011) đọc là "-" (X74)
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").split(String.fromCharCode(0x2011)).join("-").trim() : ""; }, sel);
    const has = (sel) => p.evaluate((s) => !!document.querySelector(s), sel);
    const hash = () => p.evaluate(() => location.hash);
    const home = async () => { await p.goto(BASE + "/#/home"); await p.reload(); await p.waitForSelector("#today"); await p.waitForTimeout(150); };
    const practice = async (q) => { await p.goto(BASE + "/#/practice" + q); await p.reload(); await p.waitForSelector("#allPractice"); await p.waitForTimeout(150); };
    const open = async (h, sel) => { await p.goto(BASE + "/" + h); await p.reload(); await p.waitForSelector(sel); await p.waitForTimeout(150); };
    const signIn = async (id, pin) => {
      await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload();
      await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    };
    // lượt dở của học sinh đang dùng trong ontap_resume_v1 ({ <mã đề>: lượt }); số kết quả của học sinh đó
    const saved = () => p.evaluate(() => { try { return JSON.parse(localStorage.getItem("ontap_resume_v1") || "{}")[Store.sessionUser().id] || {}; } catch (e) { return { bad: true }; } });
    const runOf = async (id) => { const s = (await saved())[id]; return s ? { mode: s.mode, ans: (s.ans || []).filter(Boolean).length, idx: s.idx, used: s.used } : null; };
    const nRes = () => p.evaluate(() => Store.resultsFor(Store.sessionUser().id).length);
    const results = (ref) => p.evaluate((ref) => { const t = new Date(); t.setHours(0, 0, 0, 0);
      return Store.resultsFor(Store.sessionUser().id).filter((x) => x.refId === ref && new Date(x.at) >= t).reverse().map((x) => [x.mode, x.r, x.t].join("|")); }, ref);
    const addRes = (uid, list) => p.evaluate(([uid, list]) => { const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      list.forEach((o, i) => d.results.unshift(Object.assign({ id: "ux24-" + o.at + "-" + i, userId: uid, source: "bank", mode: "practice", s: 900, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() })));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); }, [uid, list]);
    // khối chuỗi ngày (X73): có .fire, chữ đậm (có .big), dòng nhỏ, tag, #goalTxt, tag nằm dưới dòng nhỏ
    const streakOf = () => p.evaluate(() => {
      const s = document.querySelector("#streak"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), head = s.querySelector(".row.between > .row");
      const tag = s.querySelector(".row.between > .tag").getBoundingClientRect(), sm = head.querySelector(".small").getBoundingClientRect();
      return { fire: !!s.querySelector(".fire"), b: f(head.querySelector("b")), big: !!head.querySelector("b.big"), small: f(head.querySelector(".small")), tag: f(s.querySelector(".row.between > .tag")),
        goal: f(s.querySelector("#goalTxt")), below: tag.top >= sm.bottom - 1 };
    });
    // dòng nhỏ của một môn trong nhóm kì (bên "Làm đề như thi")
    const rowInfo = (grp, sub) => p.evaluate(([grp, sub]) => { const g = document.querySelector(`#allPractice details.grp[data-grp="${grp}"]`), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const row = g && [...g.querySelectorAll(".item.subj")].find((x) => x.querySelector(".grow > b").textContent === sub);
      return row ? f(row.querySelector(".grow > .small")) : null; }, [grp, sub]);
    // hộp hỏi (sel: .confirm của #qzFb hay #leaveBox): chữ, link "Để sau" (lớp, kiểu, chữ, nằm dưới hàng nút, là phần tử cuối của hộp)
    const boxOf = (sel, later) => p.evaluate(([sel, later]) => {
      const b = document.querySelector(sel), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
      const box = b && (b.matches(".confirm") ? b : b.querySelector(".confirm")), l = box && box.querySelector("#" + later), row = box && box.querySelector(".row");
      return { t: f(b), later: l ? [l.tagName.toLowerCase(), l.className, l.getAttribute("type"), f(l)].join("|") : "", last: !!l && box.lastElementChild === l,
        below: !!l && !!row && l.getBoundingClientRect().top >= row.getBoundingClientRect().bottom - 1, h: l ? Math.round(l.getBoundingClientRect().height) : 0 };
    }, [sel, later]);
    // thẻ Hôm nay: tên, lí do, nút làm tiếp
    const card = () => p.evaluate(() => { const m = document.querySelector("#today"), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), a = document.querySelector("#todayResume");
      return { h1: f(m.querySelector("h1")), why: f(m.querySelector("h1 + p")), resume: a ? f(a) + "|" + a.getAttribute("href") : "" }; });
    const quizzing = () => p.evaluate(() => document.body.classList.contains("quizzing"));
    // trả lời đúng n câu (ôn luyện: Kiểm tra rồi đi tiếp; làm như thi: Trả lời); Q: câu hỏi của đề
    const play = async (Q, n, exam, label) => {
      for (let i = 0; i < n; i++) {
        const q = await currentOn(p, Q);
        if (!q || !(await answerOn(p, q, true))) { ux24.problems.push(`UX24 · ${scheme} · ${label}: không trả lời được câu ${i + 1}`); return false; }
        if (!exam) await p.click("#qzGo");
        await p.waitForTimeout(40);
      }
      return true;
    };
    const qsOf = (id) => p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, id);
    // các dòng của h1 (chữ từng dòng), đo bằng vị trí từng chữ
    const linesOf = (sel) => p.evaluate((sel) => { const h = document.querySelector(sel), tn = h.firstChild, rg = document.createRange(), out = [];
      let top = null;
      for (let i = 0; i < tn.textContent.length; i++) { rg.setStart(tn, i); rg.setEnd(tn, i + 1); const rc = rg.getBoundingClientRect(); if (!rc.width && !rc.height) continue;
        if (top === null || rc.top > top + 4) { out.push(""); top = rc.top; } out[out.length - 1] += tn.textContent[i]; }
      return out.map((x) => x.replace(/\s+/g, " ").split(String.fromCharCode(0x2011)).join("-").trim()); }, sel);
    /* tên đề trong h1 của màn mở đề (X74): đặt lần lượt từng tên (textContent), tìm chỗ bắt đầu từng dòng (chữ có mép trên thấp hơn dòng
       trước), ghi tên có dòng bắt đầu giữa một trong tám tên kì và tên có chữ tràn khỏi h1; đếm số dòng. Xong thì trả lại chữ cũ. */
    const fit = (list) => p.evaluate((list) => {
      const h1 = document.querySelector(".hero h1"), keep = h1.textContent, S = String.fromCharCode(160), H = String.fromCharCode(0x2011), rg = document.createRange();
      const TERMS = ["Giữa kì II", "Giữa kì I", "Cuối kì I", "Cuối năm", "Mid-term 1", "Mid-term 2", "End-of-term 1", "End-of-year"];
      const out = { n: 0, lines: {}, split: [], over: [] };
      for (const s of list) {
        h1.textContent = s;
        const tn = h1.firstChild, box = h1.getBoundingClientRect(), plain = s.split(S).join(" ").split(H).join("-"), starts = [];
        let top = null, over = h1.scrollWidth > h1.clientWidth + 1;
        for (let i = 0; i < s.length; i++) {
          rg.setStart(tn, i); rg.setEnd(tn, i + 1);
          const rc = rg.getBoundingClientRect();
          if (!rc.width && !rc.height) continue;
          if (top !== null && rc.top > top + 4) starts.push(i);
          if (top === null || rc.top > top + 4) top = rc.top;
          if (rc.right > box.right + 1 || rc.left < box.left - 1) over = true;
        }
        out.n++; out.lines[starts.length + 1] = (out.lines[starts.length + 1] || 0) + 1;
        if (over) out.over.push(plain);
        if (TERMS.some((t) => { for (let k = plain.indexOf(t); k >= 0; k = plain.indexOf(t, k + 1)) if (starts.some((i) => i > k && i < k + t.length)) return true; return false; })) out.split.push(plain);
      }
      h1.textContent = keep;
      return out;
    }, list);

    // ---- 31/10/2026: Na lớp 6, nhóm giữa kì I, dòng môn Toán (X76)
    await p.clock.install({ time: new Date("2026-10-31T20:00:00") });
    await p.goto(BASE + "/");
    await p.evaluate(([bin, na]) => {
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      const mk = (o, i) => Object.assign({ id: "ux24-" + i, userId: bin, source: "bank", mode: "practice", s: 300, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.filter((x) => x.userId !== bin && x.userId !== na).concat([
        { refId: "chu-de:4:toan:Số có nhiều chữ số", subject: "Toán", label: "Toán 4 · Ôn chủ đề · Số có nhiều chữ số", r: 9, t: 10, at: "2026-12-05T19:00:00" },
        { refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", r: 20, t: 25, s: 1500, at: "2026-12-06T19:00:00" }].map(mk).reverse());
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1", "ontap_resume_v1"].forEach((k) => localStorage.removeItem(k));
    }, [ids.Bin, ids.Na]);
    await signIn(ids.Na, "4444");
    await practice("?cach=thi"); await p.evaluate(() => { const g = document.querySelector('#allPractice details.grp[data-grp="gk1-l6"]'); if (g) g.open = true; });
    r.toan6 = await rowInfo("gk1-l6", "Toán");
    await check("dòng môn lớp 6"); await snap("dong-mon-lop6");

    // ---- 8/12/2026 19:45: hồ sơ mới Cốm, khối chuỗi ngày (X73)
    await p.clock.setSystemTime(new Date("2026-12-08T19:45:00"));
    const com = await p.evaluate(async (mom) => (await Store.createUser({ role: "student", name: "Cốm", pin: "4040", grade: 4, className: "4B", parentIds: [mom] })).id, ids["Mẹ Bin"]);
    await signIn(com, "4040");
    r.st0 = await streakOf();
    await check("chuỗi 0 ngày, hồ sơ mới"); await snap("chuoi-chua-co");
    await addRes(com, [{ refId: "toan4-ck1-de2", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 2", r: 18, t: 25, at: "2026-12-05T19:00:00" }]);
    await home(); r.st3 = await streakOf();
    await check("chuỗi đứt"); await snap("chuoi-bat-dau-lai");
    await addRes(com, [{ refId: "toan4-ck1-de3", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 3", r: 21, t: 25, at: "2026-12-07T19:00:00" }]);
    await home(); r.st1 = await streakOf();
    await check("chuỗi 1 ngày");

    // ---- Bin: dòng môn nhóm cuối kì I (X76)
    await signIn(ids.Bin, PINS.Bin);
    await practice("?cach=thi");
    r.tv4 = await rowInfo("ck1-l4", "Tiếng Việt"); r.toan4 = await rowInfo("ck1-l4", "Toán");
    await check("dòng môn lớp 4"); await snap("dong-mon");

    // ---- Để sau khi ôn luyện (X71, khung Q1): Toán Đề 2, 5 câu, "← Thoát"
    const n0 = await nRes(), Q2 = await qsOf("toan4-ck1-de2");
    await open("#/quiz/toan4-ck1-de2", "#qPractice"); await p.click("#qPractice"); await p.waitForSelector("#qzProg");
    await play(Q2, 5, false, "Đề 2");
    r.a = { at: await txt("#qzProg") };
    await p.click("#qzExit"); await p.waitForSelector("#qzLater");
    r.a.box = await boxOf("#qzFb .confirm", "qzLater");
    await check("hộp Thoát, ôn luyện"); await snap("thoat-de-sau");
    // nút Back khi hộp "← Thoát" đang mở: hai hộp cùng mở, không trùng id
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveLater");
    r.a.both = { qz: await has("#qzLater"), leave: (await boxOf("#leaveBox", "leaveLater")).later };
    await check("hai hộp cùng mở"); await snap("hai-hop");
    await p.click("#leaveNo"); await p.waitForTimeout(100);
    r.a.stay = { box: await has("#leaveBox"), hash: await hash(), qz: await has("#qzLater") };
    await p.click("#qzLater"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.a.after = { hash: await hash(), quizzing: await quizzing(), n: (await nRes()) - n0, run: await runOf("toan4-ck1-de2"), card: await card() };
    await check("Hôm nay sau Để sau"); await snap("hom-nay-de-sau");
    await p.click("#todayResume"); await p.waitForSelector("#qzProg"); await p.waitForTimeout(150);
    r.a.again = await txt("#qzProg");
    // nút Back khi đang ôn luyện: hộp rời trang có #leaveLater; chạm: lùi về Hôm nay, lượt còn 5 câu
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
    r.a.back = await boxOf("#leaveBox", "leaveLater");
    await check("hộp rời trang, ôn luyện"); await snap("roi-trang-on-luyen");
    await p.click("#leaveLater"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.a.back.after = { hash: await hash(), quizzing: await quizzing(), n: (await nRes()) - n0, run: await runOf("toan4-ck1-de2") };

    // ---- Để sau khi làm như thi (khung Q2): Toán Đề 1, 6 câu, chạm logo
    const Q1 = await qsOf("toan4-ck1-de1");
    await open("#/quiz/toan4-ck1-de1", "#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzTimer");
    await play(Q1, 6, true, "Đề 1");
    r.b = { at: await txt("#qzProg") };
    await p.click(".brand"); await p.waitForSelector("#leaveBox");
    r.b.box = await boxOf("#leaveBox", "leaveLater");
    await check("hộp rời trang, làm như thi"); await snap("roi-trang-thi");
    await p.click("#leaveLater"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.b.after = { hash: await hash(), quizzing: await quizzing(), n: (await nRes()) - n0, run: await runOf("toan4-ck1-de1"), card: await card() };
    await p.clock.setSystemTime(new Date((await nowIn(p)) + 120000)); await p.waitForTimeout(500);
    r.b.used2 = ((await runOf("toan4-ck1-de1")) || {}).used;
    await p.click("#todayResume"); await p.waitForSelector("#qzTimer"); await p.waitForTimeout(150);
    r.b.cont = { prog: await txt("#qzProg"), timer: await txt("#qzTimer") };
    // "Nộp bài": không có link "Để sau"; nộp
    await p.click("#qzSubmit"); await p.waitForSelector("#qzYes");
    r.b.submit = { t: await txt("#qzFb .confirm"), later: await has("#qzLater") };
    await p.click("#qzYes"); await p.waitForSelector("#qzScore");
    r.b.done = { saved: (await results("toan4-ck1-de1")).join(), run: await runOf("toan4-ck1-de1") };
    // "Ôn lại câu sai": hộp "← Thoát" và hộp rời trang không có link "Để sau"
    await p.click("#qzRetry"); await p.waitForSelector("#qzProg");
    await play(Q1, 1, false, "Ôn lại câu sai");
    await p.click("#qzExit"); await p.waitForSelector("#qzYes");
    r.b.retry = { exit: await txt("#qzFb .confirm"), qz: await has("#qzLater") };
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
    r.b.retry.leave = await txt("#leaveBox"); r.b.retry.lv = await has("#leaveLater");
    await check("ôn lại câu sai, hai hộp");
    await p.click("#leaveYes"); await p.waitForTimeout(300);
    // chưa trả lời câu nào (Đề 3): làm như thi, nút Back và "Nộp bài"; ôn luyện, "← Thoát"
    await open("#/quiz/toan4-ck1-de3", "#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzTimer");
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
    r.none = { leave: await txt("#leaveBox"), lv: await has("#leaveLater") };
    await p.click("#leaveNo"); await p.waitForTimeout(100);
    await p.click("#qzSubmit"); await p.waitForSelector("#qzYes");
    r.none.submit = await txt("#qzFb .confirm"); r.none.qz1 = await has("#qzLater");
    await p.click("#qzYes"); await p.waitForSelector("#today");
    await open("#/quiz/toan4-ck1-de3", "#qPractice"); await p.click("#qPractice"); await p.waitForSelector("#qzProg");
    await p.click("#qzExit"); await p.waitForSelector("#qzYes");
    r.none.exit = await txt("#qzFb .confirm"); r.none.qz2 = await has("#qzLater");
    await check("chưa trả lời câu nào");
    await p.click("#qzYes"); await p.waitForSelector("#today");
    r.none.left = Object.keys(await saved()).sort().join();

    // ---- tên đề (X74) và lời dặn (X75) ở màn mở đề
    await open("#/quiz/toan4-ck1-de1", "#qPractice");
    r.h1 = { t: await p.$eval(".hero h1", (e) => e.textContent), lines: await linesOf(".hero h1") };
    await check("màn mở đề, tên đề"); await snap("ten-de");
    r.fitVi = await fit(ux24.titles.vi);
    await open("#/quiz/ta4-ck1-de1", "#qPractice");
    r.h1en = { t: await p.$eval(".hero h1", (e) => e.textContent), lang: await p.$eval("#view > .stack", (e) => e.getAttribute("lang")), lines: await linesOf(".hero h1") };
    await check("màn mở đề tiếng Anh, tên đề"); await snap("ten-de-en");
    r.fitEn = await fit(ux24.titles.en);

    // ---- Tiếng Anh: Tiếng Anh 4 · Cuối kì I · Đề 1, ôn luyện, 2 câu
    const QE = await qsOf("ta4-ck1-de1");
    await home(); await open("#/quiz/ta4-ck1-de1", "#qPractice"); await p.click("#qPractice"); await p.waitForSelector("#qzProg");
    for (let i = 0; i < 2; i++) {
      const q = await currentOn(p, QE);
      const ok = !!q && (q.type === "tf" ? (await p.click(".opts .opt"), await p.click("#qzGo"), true) : await answerOn(p, q, true));
      if (!ok) { ux24.problems.push(`UX24 · ${scheme}: Tiếng Anh, không trả lời được câu ${i + 1}`); break; }
      await p.click("#qzGo"); await p.waitForTimeout(40);
    }
    await p.click("#qzExit"); await p.waitForSelector("#qzLater");
    r.en = { exit: await boxOf("#qzFb .confirm", "qzLater") };
    await p.evaluate(() => history.back()); await p.waitForSelector("#leaveLater");
    r.en.leave = await boxOf("#leaveBox", "leaveLater");
    await check("Tiếng Anh, hai hộp"); await snap("tieng-anh");
    await p.click("#leaveLater"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.en.after = { hash: await hash(), run: await runOf("ta4-ck1-de1") };
    // thêm kết quả Tiếng Việt Đề 1: dòng môn ghi "Đã làm 1/2 đề · …" (X76)
    await addRes(ids.Bin, [{ refId: "tv4-ck1-de1", subject: "Tiếng Việt", label: "Tiếng Việt 4 · Cuối kì I · Đề 1", r: 22, t: 25, at: "2026-12-08T19:00:00" }]);
    await practice("?cach=thi"); r.tv4Done = await rowInfo("ck1-l4", "Tiếng Việt");
    // ---- lời dặn (X75): Mẹ Bin xem thử màn mở đề của 15 đề (lớp 4 và lớp 6; học sinh chỉ mở được đề của khối mình)
    await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload();
    await p.click(`.tile[data-u="${ids["Mẹ Bin"]}"]`); await p.fill("#pinIn", PINS["Mẹ Bin"]); await p.waitForTimeout(400);
    r.notes = [];
    for (const id of UX24_NOTES) {
      await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice"); await p.waitForTimeout(50);
      const x = await p.evaluate(() => { const h = document.querySelector(".hero"), ps = [...h.querySelectorAll(":scope > p")].map((e) => e.textContent.replace(/\s+/g, " ").trim());
        return { n: (h.textContent.match(/lời giải từng câu/gi) || []).length, sum: /có lời giải từng câu\.$/.test(ps[0] || ""), note: ps.length >= 2 && !/lời giải/i.test(ps[1]), more: !!document.querySelector("#qNote") }; });
      if (x.n !== 1 || !x.sum || !x.note || x.more) r.notes.push(id + ":" + JSON.stringify(x));
    }
    if (!r.notes.length) await check("màn mở đề, lời dặn ngắn (xem thử)");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux24/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX24_SHOTS) {
      if (!ux24.shots.includes(n + "-light") || !ux24.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX24}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX24}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX24:", JSON.stringify({ txt: ux24.txt, nb: ux24.nb, nVi: ux24.titles.vi.length, nEn: ux24.titles.en.length }), "light:", JSON.stringify(ux24.light), "dark:", JSON.stringify(ux24.dark), "problems:", ux24.problems);
  const ux24OK = !ux24.problems.length && ux24.txt && ux24.nb && UX24_SHOTS.every((n) => ux24.shots.includes(n + "-light") && ux24.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux24[sc], VI = "Để sau, lần tới làm tiếp →", EN = "Save and finish later →", link = (id, t) => `button|linkbtn|button|${t}`;
    const fitOK = (x, n) => x.n === n && !x.split.length && !x.over.length;
    return !r.dialogs.length
      // X76: dòng môn ghi khoảng số phút
      && r.toan6 === "Mỗi đề 25 câu, 45–60 phút" && r.tv4 === "Mỗi đề 25 câu, 35–40 phút" && r.toan4 === "Đã làm 1/3 đề · mỗi đề 25 câu, 40 phút"
      && r.tv4Done === "Đã làm 1/2 đề · mỗi đề 25 câu, 35–40 phút"
      // X73: chuỗi 0 ngày (hồ sơ mới, chuỗi đứt), chuỗi 1 ngày như trước
      && !r.st0.fire && !r.st0.big && r.st0.b === "Chưa có chuỗi ngày ôn" && r.st0.small === "Ôn hôm nay là có chuỗi 1 ngày." && r.st0.goal === "Tuần này bạn ôn 0/5 ngày." && r.st0.tag === "Mục tiêu 5 ngày/tuần" && r.st0.below
      && !r.st3.fire && !r.st3.big && r.st3.b === "Bắt đầu lại chuỗi ngày ôn" && r.st3.small === "Ôn hôm nay là có chuỗi 1 ngày." && r.st3.goal === "Tuần này bạn ôn 0/5 ngày."
      && r.st1.fire && r.st1.big && r.st1.b === "1 ngày liền" && r.st1.small === "Chuỗi ngày ôn" && r.st1.goal === "Tuần này bạn ôn 1/5 ngày. Hôm nay làm một bài là thêm một ngày."
      // X71, khung Q1: "← Thoát" lúc ôn luyện
      && r.a.at === "Câu 6/25" && r.a.box.t === `Dừng ôn và xem kết quả? Bạn đã làm 5/25 câu.DừngLàm tiếp${VI}` && r.a.box.later === link("qzLater", VI) && r.a.box.last && r.a.box.below && r.a.box.h >= 44
      && r.a.both.qz && r.a.both.leave === link("leaveLater", VI) && !r.a.stay.box && r.a.stay.hash === "#/quiz/toan4-ck1-de2" && r.a.stay.qz
      && r.a.after.hash === "#/home" && !r.a.after.quizzing && r.a.after.n === 0 && !!r.a.after.run && r.a.after.run.mode === "practice" && r.a.after.run.ans === 5 && r.a.after.run.idx === 5
      && r.a.after.card.h1 === "Toán · Đề 2" && r.a.after.card.why === "Bạn đang làm dở: 5/25 câu." && r.a.after.card.resume === "Làm tiếp còn 20 câu|#/quiz/toan4-ck1-de2?cach=tiep"
      && r.a.again === "Câu 6/25"
      && r.a.back.t === `Dừng ôn và rời trang?Kết quả các câu đã làm được lưu lại. Dừng ônÔn tiếp ${VI}` && r.a.back.later === link("leaveLater", VI) && r.a.back.last && r.a.back.below && r.a.back.h >= 44
      && r.a.back.after.hash === "#/home" && !r.a.back.after.quizzing && r.a.back.after.n === 0 && !!r.a.back.after.run && r.a.back.after.run.ans === 5 && r.a.back.after.run.idx === 5
      // X71, khung Q2: rời đề khi làm như thi
      && r.b.at === "Câu 7/25" && r.b.box.t === `Nộp bài và rời trang?Câu chưa làm tính là sai. Nộp bàiLàm tiếp ${VI}` && r.b.box.later === link("leaveLater", VI) && r.b.box.last && r.b.box.below
      && r.b.after.hash === "#/" && !r.b.after.quizzing && r.b.after.n === 0 && !!r.b.after.run && r.b.after.run.mode === "exam" && r.b.after.run.ans === 6 && r.b.after.run.idx === 6
      && r.b.after.run.used >= 0 && r.b.after.run.used < 60 && r.b.used2 === r.b.after.run.used && r.b.after.card.h1 === "Toán · Đề 1" && /^Làm tiếp còn \d+ phút\|#\/quiz\/toan4-ck1-de1\?cach=tiep$/.test(r.b.after.card.resume)
      && r.b.cont.prog === "Câu 7/25" && /^Còn 39:\d\d$/.test(r.b.cont.timer)
      && r.b.submit.t === "Nộp bài ngay? Còn 19 câu chưa làm, sẽ tính là sai.Nộp bàiLàm tiếp" && !r.b.submit.later && r.b.done.saved === "exam|6|25" && !r.b.done.run
      && r.b.retry.exit === "Dừng ôn lại câu sai? Lượt này không lưu điểm.DừngLàm tiếp" && !r.b.retry.qz && r.b.retry.leave === "Dừng ôn lại và rời trang?Lượt ôn lại câu sai không lưu điểm. DừngÔn tiếp" && !r.b.retry.lv
      && r.none.leave === "Thoát đề?Bạn chưa làm câu nào nên không lưu điểm. ThoátLàm tiếp" && !r.none.lv && r.none.submit === "Thoát đề? Bạn chưa làm câu nào nên không lưu điểm.ThoátLàm tiếp" && !r.none.qz1
      && r.none.exit === "Thoát đề? Bạn chưa làm câu nào nên không lưu điểm.ThoátLàm tiếp" && !r.none.qz2 && r.none.left === "toan4-ck1-de2"
      // X74: tên đề ngắt ở "·", không giữa tên kì, không tràn
      && r.h1.t === ux24.want.vi && r.h1.lines.join(" / ") === "Toán 4 · / Cuối kì I · Đề 1" && r.h1en.t === ux24.want.en && r.h1en.lang === "en" && r.h1en.lines.every((l) => !/^(of|term|year)\b/.test(l))
      && fitOK(r.fitVi, ux24.titles.vi.length) && fitOK(r.fitEn, ux24.titles.en.length)
      // X75: màn mở đề của 15 đề chỉ một lần "lời giải từng câu"
      && !r.notes.length
      // Tiếng Anh
      && r.en.exit.t === `End practice and see your results? You've answered 2/25 questions.End practiceKeep going${EN}` && r.en.exit.later === link("qzLater", EN)
      && r.en.leave.t === `End practice and leave?Your answers so far will be saved. End practiceKeep practising ${EN}` && r.en.leave.later === link("leaveLater", EN)
      && !CHU_VIET.test(r.en.exit.t + r.en.leave.t) && r.en.after.hash === "#/home" && !!r.en.after.run && r.en.after.run.ans === 2;
  });
  step("subjects of a grade 10–12 child (UX20, X59)");
  /* Phiên UX20 (docs/CAI-TIEN-UX-4X.md, mục UX20; X59): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định, ngày 8/12/2026 19:30 (kì cuối
     kì I lớp 12 còn 6 ngày: gần thi). Mẹ Thu và Linh lớp 12 (con của Mẹ Thu) tạo trong bước. Trong tuần Linh đã làm "Toán 12 · Cuối kì I · Đề 1"
     (ôn luyện, 20/25) và đề trộn cuối kì I của Toán, Ngữ văn, Tiếng Anh, Lịch sử, Vật lí, Hóa học, Sinh học (làm như thi). Số đề mong đợi
     tính từ data/banks/index.js và lịch mặc định (thứ tự môn theo ô "Môn thi" của kì), số chủ đề lấy từ chính tab Bài ôn khi chưa chọn môn
     (dòng của từng môn), để thêm đề lớp 12 không phải sửa bước này. Mong đợi:
     - chưa chọn môn (như trước UX20): tab Bài ôn có #subjHint đầu trang "Bạn học 8 môn? Chọn môn để danh sách gọn hơn." (link "Chọn môn →"
       tới #/account?muc=mon, nút "Thôi"); nhóm cuối kì I đủ 11 môn ở cả hai bên, không có "Môn khác"; bên đề "Đã làm 1/22 đề"; nhóm thi tốt
       nghiệp 11 môn; Hôm nay: đề trộn Địa lí làm như thi (môn đầu tiên chưa làm như thi trong 14 ngày); huy hiệu "Ôn 0/T chủ đề hoặc làm 1/22
       đề"; (lượt sáng) thẻ của Linh ở Các con "tuần này chưa ôn Địa lí, GDKT&PL, Tin học và 1 môn khác", gợi ý tuần "Tuần này chưa ôn Địa lí, GDKT&PL,
       Tin học, Công nghệ cho kì thi sắp tới.";
     - (lượt sáng) "Chọn môn →" mở Tài khoản, #subjBox ngay dưới thanh trên; "Thôi": #subjHint mất, tải lại vẫn không có
       (ontap_subj_hint_v1), con trỏ về nút đang bật của #pMode;
     - Tài khoản của Linh: #subjBox (h3 "Môn học", "Môn bắt buộc: …"), nhóm "Môn lựa chọn · tối đa 4" (div.subj-pick, role group,
       aria-labelledby) 7 nút cao ≥ 44px, không có .chip; chạm Vật lí, Hóa học, Sinh học, Tin học: mỗi lần lưu và toast "Đã lưu môn học", nút
       có "✓", ba nút còn lại tắt, dòng "Đã chọn đủ 4 môn. Bỏ một môn để chọn môn khác."; nhóm "Môn thi tốt nghiệp tự chọn · 2 môn": Tiếng
       Anh, Lịch sử và 4 môn vừa chọn; chọn Vật lí, Hóa học; (lượt sáng) bỏ Hóa học ở môn lựa chọn thì nhóm môn thi mất Hóa học, chọn lại thì
       có lại (chưa chọn); tải lại vẫn như vậy;
     - đã chọn: không còn #subjHint; nhóm cuối kì I ở cả hai bên có 8 môn của Linh rồi details.tsub.more "Môn khác · 3 môn" (dòng nhỏ "Địa lí,
       GDKT&PL, Công nghệ") cuối nhóm, thu gọn; số chủ đề của nhóm là tổng của 8 môn; mở ra thì dòng thụt vào (28px, dòng chủ đề 42px); bên đề
       "· 16 đề", "Đã làm 1/16 đề"; nhóm thi tốt nghiệp: Toán, Ngữ văn, Vật lí, Hóa học và "Môn khác · 7 môn", "31 đề thi thử"; Hôm nay: đề
       trộn Tin học; huy hiệu "Ôn 0/T' chủ đề hoặc làm 1/16 đề"; chi tiết kì cuối kì I: "Môn: " 8 môn của Linh, #evProg "Đã làm 1/16 đề";
       Mẹ Thu: thẻ của Linh "tuần này chưa ôn Tin học", gợi ý tuần "Tuần này chưa ôn Tin học cho kì thi sắp tới." và "Chủ đề chưa ôn của …" chỉ đếm
       chủ đề môn của Linh; "Bài ôn của Linh" cũng gom "Môn khác";
     - (lượt sáng) form hồ sơ của quản trị (Bố Minh): Linh có #subjBox với môn đã chọn, đổi Tin học thành Địa lí rồi Lưu thì kho đổi theo;
       form thêm học sinh: #subjBox ẩn với lớp 4, hiện với lớp 12 (có nhóm môn thi), ẩn lại với lớp 9; Bin lớp 4 không có #subjBox, #subjHint;
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux20/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux20/. */
  const OUTUX20 = OUT + "ux20/"; fs.mkdirSync(OUTUX20, { recursive: true });
  const ux20 = { problems: [], shots: [] }, UX20_SHOTS = ["nhac", "tai-khoan", "chu-de", "de", "the-con"];
  const LINH = ["Vật lí", "Hóa học", "Sinh học", "Tin học"], LINH_TN = ["Vật lí", "Hóa học"], LINH8 = ["Toán", "Ngữ văn", "Tiếng Anh", "Lịch sử"].concat(LINH);
  const LINH_DID = ["Toán", "Ngữ văn", "Tiếng Anh", "Lịch sử", "Vật lí", "Hóa học", "Sinh học"]; // môn Linh đã làm đề trộn như thi trong tuần
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX20: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX20: " + m.text()); });
    const r = (ux20[scheme] = {}), full = scheme === "light"; // lượt sáng thử thêm link "Chọn môn →", bỏ môn, thẻ con khi chưa chọn, form của quản trị
    const check20 = async (label) => (await p.evaluate(audit)).forEach((x) => ux20.problems.push(`UX20 · ${scheme} · ${label}: ${x}`));
    const snap20 = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX20}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux20.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    const open = async (h, sel) => { await p.goto(BASE + "/" + h); await p.reload(); await p.waitForSelector(sel); await p.waitForTimeout(150); };
    const stored = (id) => p.evaluate((id) => JSON.stringify([Store.user(id).subjects, Store.user(id).tnSubjects]), id);
    /* một nhóm kì ở tab Bài ôn: mở chưa, dòng ngày, tiến độ; các môn ngoài "Môn khác" (summary của details.tsub ở bên chủ đề, .subj ở bên đề)
       và số chủ đề của từng môn (bên chủ đề); "Môn khác": chữ summary, dòng nhỏ, mở chưa, có là cuối nhóm không, các môn bên trong */
    const grp = (id) => p.evaluate((id) => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), g = document.querySelector(`#allPractice details.grp[data-grp="${id}"]`);
      if (!g) return null;
      const list = g.querySelector(":scope > .list"), more = list && list.querySelector(":scope > details.tsub.more");
      const subs = (root) => [...root.querySelectorAll(":scope > details.tsub:not(.more) > summary, :scope > .subj")].map((x) => f(x.querySelector("b")));
      const nT = (root) => [...root.querySelectorAll(":scope > details.tsub:not(.more) > summary .small")].map((x) => +((/^(?:Đã ôn \d+\/)?(\d+) chủ đề$/.exec(f(x)) || [])[1] || 0));
      return { open: g.open, head: f(g.querySelector(":scope > summary .small")), prog: f(g.querySelector(":scope > summary .prog-txt")), subs: list ? subs(list) : [], nT: list ? nT(list) : [],
        more: more ? { sum: f(more.querySelector(":scope > summary b")), line: f(more.querySelector(":scope > summary .small")), open: more.open, last: list.lastElementChild === more, subs: subs(more), nT: nT(more) } : null };
    }, id);
    const sides = async () => { const o = {}; for (const c of ["chu-de", "thi"]) { await open("#/practice?cach=" + c, "#allPractice"); o[c] = { ck: await grp("ck1-l12"), tn: await grp("tn-thpt-2027") }; } return o; };
    const todayCard = async () => ({ h1: await txt("#today h1"), exam: await p.$eval("#todayExam", (a) => a.getAttribute("href")).catch(() => ""), bdg: await txt(".bdg-sub") });
    const tipsOf = () => p.$$eval("#rpTips li", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ").trim()));
    // nút chọn môn của #subjBox (trang Tài khoản, form hồ sơ): "chữ*" khi aria-pressed, "(x)" khi tắt; dòng nhỏ ngay sau nhóm
    const pick = () => p.evaluate(() => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), box = document.querySelector("#subjBox");
      if (!box) return null;
      return { h: f(box.querySelector("h3")), must: f(box.querySelector(".subj-body > p.small")), chip: !!box.querySelector(".chip"),
        grps: [...box.querySelectorAll(".subj-pick")].map((g) => { const n = g.nextElementSibling;
          return { k: g.dataset.pick, role: g.getAttribute("role"), label: f(document.getElementById(g.getAttribute("aria-labelledby"))),
            btns: [...g.querySelectorAll("button")].map((b) => f(b) + (b.getAttribute("aria-pressed") === "true" ? "*" : "") + (b.disabled ? "(x)" : "")).join("|"),
            low: Math.min(...[...g.querySelectorAll("button")].map((b) => b.getBoundingClientRect().height)), note: n && n.matches("p.small") ? f(n) : "" }; }) };
    });
    // chạm một môn ở trang Tài khoản: chờ toast "Đã lưu môn học" của lần chạm này
    const tap = async (k, x) => {
      await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) { t.hidden = true; t.textContent = ""; } });
      await p.click(`#subjBox [data-pick="${k}"] button[data-subj="${x}"]`);
      await p.waitForFunction(() => { const t = document.querySelector("#toast"); return !!t && !t.hidden && t.textContent === "Đã lưu môn học"; }, null, { timeout: 3000 })
        .catch(() => ux20.problems.push(`UX20 · ${scheme}: chạm ${x} (${k}) không thấy toast "Đã lưu môn học"`));
    };

    await p.clock.install({ time: new Date("2026-12-08T19:30:00") });
    await p.goto(BASE + "/");
    const [thu, linh] = await p.evaluate(async (did) => {
      const m = await Store.createUser({ role: "parent", name: "Mẹ Thu", pin: "5555" });
      const u = await Store.createUser({ role: "student", name: "Linh", pin: "1212", grade: 12, className: "12A1", parentIds: [m.id] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), code = { "Toán": "toan", "Ngữ văn": "van", "Tiếng Anh": "ta", "Lịch sử": "lichsu", "Vật lí": "vatli", "Hóa học": "hoahoc", "Sinh học": "sinhhoc" };
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      const mk = (o, i) => Object.assign({ id: "ux20-" + i, userId: u.id, source: "bank", r: 20, t: 25, s: 1800, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.concat([{ refId: "toan12-ck1-de1", subject: "Toán", label: "Toán 12 · Cuối kì I · Đề 1", mode: "practice", at: "2026-12-05T19:30:00" }]
        .concat(did.map((sub, i) => ({ refId: code[sub] + "12-ck1-ngau-nhien", subject: sub, label: sub + " 12 · Cuối kì I · Đề ngẫu nhiên", mode: "exam", s: 2700, at: `2026-12-0${3 + (i % 5)}T${18 + (i >> 2)}:00:00` }))).map(mk));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_subj_hint_v1", "ontap_cach_v1", "ontap_badges_v1", "ontap_resume_v1"].forEach((k) => localStorage.removeItem(k));
      return [m.id, u.id];
    }, LINH_DID);
    if (!ux20.want) ux20.want = await p.evaluate(([l8, tn4]) => { // số đề cố định, thứ tự môn theo lịch mặc định
      const B = window.ONTAP_SEED_BANKS, E = window.ONTAP_SEED_EVENTS, ev = (id) => E.find((e) => e.id === id);
      const bks = (id) => (ev(id).banks || []).map((x) => B.find((b) => b.id === x)).filter((b) => b && +b.grade === 12);
      const fixed = (id, set) => bks(id).filter((b) => !b.pool && (!set || set.includes(b.subject))).length;
      const ord = (id) => ev(id).subjects.filter((s) => bks(id).some((b) => b.subject === s));
      return { ck0: fixed("ck1-l12"), ck1: fixed("ck1-l12", l8), tn0: fixed("tn-thpt-2027"), tn1: fixed("tn-thpt-2027", tn4), ord: ord("ck1-l12"), ordTn: ord("tn-thpt-2027"),
        otherBks: bks("ck1-l12").filter((b) => !l8.includes(b.subject)).length };
    }, [LINH8, ["Toán", "Ngữ văn"].concat(LINH_TN)]);

    // A. chưa chọn môn: như trước UX20
    if (full) {
      await login(thu, "5555", "#kids");
      r.kid0 = await txt(`#kids a.panel.kid[data-child="${linh}"] .kid-ev`);
      await open("#/child/" + linh, "#rpTips"); r.tips0 = await tipsOf();
    }
    await login(linh, "1212", "#today");
    r.today0 = await todayCard();
    Object.assign(r, { side0: await sides() });
    await open("#/practice?cach=chu-de", "#allPractice");
    r.hint0 = await p.evaluate(() => { const h = document.querySelector("#subjHint"); if (!h) return null; const a = h.querySelector("a.linkbtn"), b = h.querySelector("#subjHintNo");
      return { cls: h.className, t: h.querySelector("p").textContent.trim(), a: a ? a.textContent.trim() + "=" + a.getAttribute("href") : "", b: b ? [b.textContent.trim(), b.className, b.type, b.getAttribute("aria-label")].join("|") : "",
        first: h === document.querySelector("#view .stack").firstElementChild }; });
    await check20("chưa chọn môn, bên chủ đề"); await snap20("nhac");
    await p.click('#pMode [data-cach="thi"]'); await p.waitForTimeout(150); await check20("chưa chọn môn, bên đề");
    await open("#/practice?cach=chu-de", "#allPractice");
    // B. "Chọn môn →" (lượt sáng), "Thôi"
    if (full) {
      await p.click("#subjHint a.linkbtn"); await p.waitForSelector("#subjBox"); await p.waitForTimeout(500);
      r.go = await p.evaluate(() => { const b = document.querySelector("#subjBox").getBoundingClientRect(), t = document.querySelector("header.top").getBoundingClientRect();
        return { hash: location.hash, under: b.top >= t.bottom - 1 && b.top < t.bottom + 40 }; });
      await open("#/practice?cach=chu-de", "#allPractice");
    }
    await p.click("#subjHintNo"); await p.waitForTimeout(100);
    r.thoi = { gone: !(await p.$("#subjHint")), focus: await p.evaluate(() => { const a = document.activeElement; return a && a.closest("#pMode") ? a.textContent.trim() + "=" + a.getAttribute("aria-pressed") : a ? a.tagName : ""; }),
      key: await p.evaluate((id) => { try { return JSON.parse(localStorage.getItem("ontap_subj_hint_v1") || "{}")[id] === 1; } catch (e) { return false; } }, linh) };
    await open("#/practice", "#allPractice"); r.thoi.reload = !(await p.$("#subjHint"));

    // C. Tài khoản của Linh: chạm là lưu
    await open("#/account", "#subjBox");
    r.pick0 = await pick();
    for (const x of LINH) await tap("opt", x);
    r.pick4 = await pick();
    for (const x of LINH_TN) await tap("tn", x);
    r.pickTn = await pick();
    if (full) { // bỏ Hóa học ở môn lựa chọn: nhóm môn thi mất Hóa học; chọn lại thì có lại, chưa chọn
      await tap("opt", "Hóa học"); r.drop = await pick(); r.dropStore = await stored(linh);
      await tap("opt", "Hóa học"); r.back = await pick();
      await tap("tn", "Hóa học");
    }
    r.focus = await p.evaluate(() => { const a = document.activeElement, g = a && a.closest("[data-pick]"); return a && g ? a.dataset.subj + "@" + g.dataset.pick : ""; });
    r.stored = await stored(linh);
    await check20("Tài khoản, đã chọn môn"); await snap20("tai-khoan");
    await open("#/account", "#subjBox"); r.reloaded = await pick();

    // D. đã chọn môn
    await open("#/home", "#today"); r.today1 = await todayCard();
    Object.assign(r, { side1: await sides() });
    await open("#/practice?cach=chu-de", "#allPractice");
    r.hint1 = !!(await p.$("#subjHint"));
    await check20("đã chọn môn, bên chủ đề"); await snap20("chu-de");
    const openMore = () => p.evaluate(() => { const m = document.querySelector('#allPractice details.grp[data-grp="ck1-l12"] details.tsub.more'); if (!m) return null;
      m.open = true; const t = m.querySelector(":scope > details.tsub"); if (t) t.open = true;
      const pad = (e) => (e ? Math.round(parseFloat(getComputedStyle(e).paddingLeft)) : -1);
      return { sum: pad(m.querySelector(":scope > details.tsub > summary")), row: pad(m.querySelector(":scope > details.tsub > a.trow")), subj: pad(m.querySelector(":scope > .subj")),
        des: m.querySelectorAll(":scope > .subj .des a").length, top: pad(m.querySelector(":scope > summary")) }; });
    r.moreTopic = await openMore(); await check20("đã chọn môn, bên chủ đề, Môn khác mở");
    await open("#/practice?cach=thi", "#allPractice");
    await check20("đã chọn môn, bên đề"); await snap20("de");
    r.moreExam = await openMore(); await check20("đã chọn môn, bên đề, Môn khác mở");
    await open("#/calendar", '.ev[data-ev="ck1-l12"]');
    await p.click('.ev[data-ev="ck1-l12"]'); await p.waitForSelector("#evDetail");
    r.ev = { subs: await p.evaluate(() => { const x = [...document.querySelectorAll("#evDetail p")].find((e) => /^Môn: /.test(e.textContent.trim())); return x ? x.textContent.trim() : ""; }), prog: await txt("#evProg") };
    await check20("chi tiết kì cuối kì I");

    // E. Mẹ Thu: thẻ của Linh, gợi ý tuần, "Bài ôn của Linh"
    await login(thu, "5555", "#kids");
    r.kid1 = await txt(`#kids a.panel.kid[data-child="${linh}"] .kid-ev`);
    await check20("Các con của Mẹ Thu"); await snap20("the-con");
    await open("#/child/" + linh, "#rpTips"); r.tips1 = await tipsOf(); await check20("báo cáo tuần của Linh");
    await open("#/child/" + linh + "/practice?cach=thi", "#allPractice"); r.child = await grp("ck1-l12"); await check20("Bài ôn của Linh (Mẹ Thu)");

    // F. (lượt sáng) form hồ sơ của quản trị; Bin lớp 4
    if (full) {
      const fpick = () => p.evaluate(() => { const b = document.querySelector("#subjBox"); if (!b) return "không có"; if (b.hidden) return "ẩn";
        return [...b.querySelectorAll(".subj-pick")].map((g) => g.dataset.pick + ":" + [...g.querySelectorAll("button")].filter((x) => x.getAttribute("aria-pressed") === "true").map((x) => x.dataset.subj).join(",")).join(" "); });
      await login(ids["Bố Minh"], PINS["Bố Minh"]);
      await open("#/admin/user/" + linh, "#uName");
      r.form0 = await fpick(); await check20("form hồ sơ của Linh (quản trị)");
      await p.click('#subjBox [data-pick="opt"] button[data-subj="Tin học"]'); await p.click('#subjBox [data-pick="opt"] button[data-subj="Địa lí"]');
      r.form1 = await fpick();
      await p.click("button[type=submit]"); await p.waitForTimeout(300);
      r.formSaved = await stored(linh);
      await open("#/admin/user/new?role=student", "#uGrade");
      r.newForm = [];
      for (const g of ["4", "12", "9"]) { await p.selectOption("#uGrade", g); await p.waitForTimeout(80); r.newForm.push(g + ":" + (await fpick())); }
      await login(ids.Bin, PINS.Bin, "#today");
      await open("#/account", "#aForm"); r.bin = { box: !!(await p.$("#subjBox")) };
      await open("#/practice", "#allPractice"); r.bin.hint = !!(await p.$("#subjHint"));
    }
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux20/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX20_SHOTS) {
      if (!ux20.shots.includes(n + "-light") || !ux20.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX20}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX20}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX20:", JSON.stringify(ux20.light), "dark:", JSON.stringify(ux20.dark), "want:", JSON.stringify(ux20.want), "problems:", ux20.problems);
  const ux20OK = !ux20.problems.length && UX20_SHOTS.every((n) => ux20.shots.includes(n + "-light") && ux20.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux20[sc], w = ux20.want, sum = (a) => a.reduce((x, y) => x + y, 0), j = (a) => a.join(","), only = (o, set) => o.filter((x) => set.includes(x)), not = (o, set) => o.filter((x) => !set.includes(x));
    const n = (g, re) => { const m = re.exec(g ? g.head : ""); return m ? +m[1] : -1; }, T = (g) => n(g, / · (\d+) chủ đề$/);
    const t0 = r.side0["chu-de"], x0 = r.side0.thi, t1 = r.side1["chu-de"], x1 = r.side1.thi, TN4 = ["Toán", "Ngữ văn"].concat(LINH_TN);
    const T0 = T(t0.ck), T1 = T(t1.ck), nOf = (g, s) => g.nT[g.subs.indexOf(s)];
    const miss = (set) => { const l = not(only(w.ord, set), LINH_DID); return l.length > 3 ? l.slice(0, 3).join(", ") + ` và ${l.length - 3} môn khác` : l.join(", "); };
    const kid = (s, set) => new RegExp(`^Kiểm tra cuối học kì I còn \\d+ ngày · tuần này chưa ôn ${miss(set)}$`).test(s);
    const tips = (l, set, nT) => l.includes(`Tuần này chưa ôn ${not(only(w.ord, set), LINH_DID).join(", ")} cho kì thi sắp tới.`)
      && l.some((x) => x.startsWith("Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · ") && x.endsWith(` và ${nT - 3} chủ đề khác.`));
    const OPT0 = "Vật lí|Hóa học|Sinh học|Địa lí|GDKT&PL|Tin học|Công nghệ", FULL4 = "Đã chọn đủ 4 môn. Bỏ một môn để chọn môn khác.", FULL2 = "Đã chọn đủ 2 môn. Bỏ một môn để chọn môn khác.";
    const g4 = (pk, k) => (pk && pk.grps.find((g) => g.k === k)) || {};
    const OPT4 = "✓ Vật lí*|✓ Hóa học*|✓ Sinh học*|Địa lí(x)|GDKT&PL(x)|✓ Tin học*|Công nghệ(x)", TN2 = "Tiếng Anh(x)|Lịch sử(x)|✓ Vật lí*|✓ Hóa học*|Sinh học(x)|Tin học(x)";
    const more = (g, subs) => !!g && !!g.more && g.more.sum === `Môn khác · ${subs.length} môn` && g.more.line === subs.join(", ") && !g.more.open && g.more.last && j(g.more.subs) === j(subs);
    // chưa chọn môn: như trước UX20
    const before = !!r.hint0 && r.hint0.cls === "notice" && r.hint0.t === "Bạn học 8 môn? Chọn môn để danh sách gọn hơn." && r.hint0.a === "Chọn môn →=#/account?muc=mon"
      && r.hint0.b === "Thôi|linkbtn muted|button|Thôi, ẩn lời nhắc chọn môn" && r.hint0.first
      && [t0, x0].every((s) => !!s.ck && s.ck.open && j(s.ck.subs) === j(w.ord) && !s.ck.more && !!s.tn && j(s.tn.subs) === j(w.ordTn) && !s.tn.more)
      && T0 > 0 && T0 === sum(t0.ck.nT) && t0.ck.nT.every((x) => x > 0)
      && x0.ck.head.endsWith(` · ${w.ck0} đề`) && x0.ck.prog.startsWith(`Đã làm 1/${w.ck0} đề`) && x0.tn.head.endsWith(` · ${w.tn0} đề thi thử`)
      && r.today0.exam === "#/quiz/diali12-ck1-ngau-nhien?cach=thi" && /Địa lí/.test(r.today0.h1) && r.today0.bdg === `Ôn 0/${T0} chủ đề hoặc làm 1/${w.ck0} đề`;
    // "Thôi", trang Tài khoản
    const hint = r.thoi.gone && r.thoi.focus === "Ôn theo chủ đề=true" && r.thoi.key && r.thoi.reload;
    const p0 = r.pick0, acc = !!p0 && p0.h === "Môn học" && p0.must === "Môn bắt buộc: Toán, Ngữ văn, Tiếng Anh, Lịch sử." && !p0.chip && p0.grps.length === 2
      && g4(p0, "opt").role === "group" && g4(p0, "opt").label === "Môn lựa chọn · tối đa 4" && g4(p0, "opt").btns === OPT0 && !g4(p0, "opt").note
      && g4(p0, "tn").role === "group" && g4(p0, "tn").label === "Môn thi tốt nghiệp tự chọn · 2 môn" && g4(p0, "tn").btns === "Tiếng Anh|Lịch sử" && !g4(p0, "tn").note
      && p0.grps.every((g) => g.low >= 44)
      && g4(r.pick4, "opt").btns === OPT4 && g4(r.pick4, "opt").note === FULL4 && g4(r.pick4, "tn").btns === "Tiếng Anh|Lịch sử|Vật lí|Hóa học|Sinh học|Tin học" && !g4(r.pick4, "tn").note
      && g4(r.pickTn, "tn").btns === TN2 && g4(r.pickTn, "tn").note === FULL2 && r.pickTn.grps.every((g) => g.low >= 44)
      && r.stored === JSON.stringify([LINH, LINH_TN]) && r.focus === "Hóa học@tn"
      && !!r.reloaded && g4(r.reloaded, "opt").btns === OPT4 && g4(r.reloaded, "tn").btns === TN2;
    // đã chọn môn
    const L8 = only(w.ord, LINH8), O3 = not(w.ord, LINH8), TNL = only(w.ordTn, TN4), TNO = not(w.ordTn, TN4);
    const after = !r.hint1 && [t1, x1].every((s) => !!s.ck && s.ck.open && j(s.ck.subs) === j(L8) && more(s.ck, O3) && !!s.tn && j(s.tn.subs) === j(TNL) && more(s.tn, TNO))
      && T1 === sum(t1.ck.nT) && T1 < T0 && T0 === T1 + sum(t1.ck.more.nT) && t1.ck.subs.every((s) => nOf(t1.ck, s) === nOf(t0.ck, s))
      && x1.ck.head.endsWith(` · ${w.ck1} đề`) && x1.ck.prog.startsWith(`Đã làm 1/${w.ck1} đề`) && x1.tn.head.endsWith(` · ${w.tn1} đề thi thử`)
      && !!r.moreTopic && r.moreTopic.sum === 28 && r.moreTopic.row === 42 && !!r.moreExam && r.moreExam.subj === 28 && r.moreExam.des === w.otherBks
      && r.today1.exam === "#/quiz/tin12-ck1-ngau-nhien?cach=thi" && /Tin học/.test(r.today1.h1) && r.today1.bdg === `Ôn 0/${T1} chủ đề hoặc làm 1/${w.ck1} đề`
      && r.ev.subs === "Môn: " + L8.join(", ") && r.ev.prog === `Đã làm 1/${w.ck1} đề`
      && kid(r.kid1, LINH8) && tips(r.tips1, LINH8, T1) && !!r.child && j(r.child.subs) === j(L8) && more(r.child, O3);
    if (sc !== "light") return before && hint && acc && after;
    const ALL = w.ord;
    return before && hint && acc && after && kid(r.kid0, ALL) && tips(r.tips0, ALL, T0) && r.go.hash === "#/account?muc=mon" && r.go.under
      && g4(r.drop, "opt").btns === "✓ Vật lí*|Hóa học|✓ Sinh học*|Địa lí|GDKT&PL|✓ Tin học*|Công nghệ" && !g4(r.drop, "opt").note && g4(r.drop, "tn").btns === "Tiếng Anh|Lịch sử|✓ Vật lí*|Sinh học|Tin học"
      && r.dropStore === JSON.stringify([["Vật lí", "Sinh học", "Tin học"], ["Vật lí"]]) && g4(r.back, "tn").btns === "Tiếng Anh|Lịch sử|✓ Vật lí*|Hóa học|Sinh học|Tin học"
      && r.form0 === "opt:Vật lí,Hóa học,Sinh học,Tin học tn:Vật lí,Hóa học" && r.form1 === "opt:Vật lí,Hóa học,Sinh học,Địa lí tn:Vật lí,Hóa học"
      && r.formSaved === JSON.stringify([["Vật lí", "Hóa học", "Sinh học", "Địa lí"], LINH_TN]) && r.newForm.join() === "4:ẩn,12:opt: tn:,9:ẩn" && !r.bin.box && !r.bin.hint;
  });
  step("mock tests done on paper: whole test page, submit prompt, marking part by part (UX18, X56)");
  /* Phiên UX18 (docs/CAI-TIEN-UX-4X.md, mục UX18; X56; khung W1–W3): đề tính điểm có câu tự luận, làm như thi. Học sinh lớp 9 An thêm vào
     kho trong bước (con của Mẹ Bin, PIN 9999), bản lưu trên máy, 360 × 740 sáng và tối. Mong đợi:
     - Bảng chữ (node): chín khóa mới có ở hai cột vi, en, chữ như khung ("7 bài, 10 điểm. Bạn làm ra giấy; …", "Marked all 7 parts"…);
       appResumePaper, appRestart.askPaper, appLeaveEssay (Phiên UX18b) ở hai cột, cột en không có chữ cái tiếng Việt.
     - "Toán 9 · Thi thử vào 10 · Đề 1" (15 ý tự luận, làm ra giấy; khung W1): bấm #qExam là trang cả đề (body.quizzing, không có .qcard,
       không có ô trả lời): hàng trên #qzTimer, #qzSubmit; .all-head tên đề và "7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng
       bài."; 7 thẻ section.all-part (tiêu đề "Bài 1 (1,5 điểm)" … "Bài 6. Toán thực tế", "Bài 7 (3 điểm)"), 15 ý .all-q, điểm từng ý
       (.all-pt "(1 điểm)"…), hình; cuối trang nút chính #qzAllDone "Làm xong, chấm bài" rồi #qzFb. Lượt dở lưu ngay (exam, all: true).
     - Lượt dở (UX16): chạm logo: hộp rời đề "Nộp bài và rời trang?", "Bạn chấm 15 câu tự luận ngay sau khi nộp." (Phiên UX18b, X78);
       "Để sau" (#leaveLater): về Hôm nay; dòng của thẻ bài chính "Bạn đang làm đề ra giấy, còn 120 phút." (X77; 119 nếu đồng hồ qua nửa
       phút), #todayResume "Làm tiếp còn 120 phút"; màn mở đề: #qResume "Làm tiếp · còn 120 phút", "Bạn đang làm đề ra giấy, còn 120 phút.";
       bấm #qExam: #qRestart "Bắt đầu lại từ đầu? Lượt đang làm đề ra giấy sẽ bị bỏ."; không chỗ nào có chữ "câu"; "Thôi" rồi về Hôm nay;
       #todayResume mở lại trang cả đề, đồng hồ chạy tiếp.
     - Nộp (khung W2): #qzSubmit hỏi "Nộp bài ngay? 15 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý." (không có "sẽ tính
       là sai"); #qzAllDone hỏi cùng câu. Nộp: lượt dở thành lượt đang chấm, còn giữ đến khi lưu điểm tự chấm (Phiên 9af, L60); màn kết quả mở đầu
       bằng section.panel.qz-mark#qzMark (khung W3):
       h2#qzMarkHead "Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài", thanh 1/7, dòng nhắc, 2 ý có thang tự chấm, nút chính #qzMarkNext "Bài 2 →" (nút
       chính duy nhất của màn; "Làm lại cả đề" là nút viền); không có mục #qzSelf; ô điểm "Lượt này chỉ có câu tự luận…", "Tổng tạm tính:
       0/10 điểm, còn phần tự luận chưa tự chấm.". Chấm từng bài ("Đủ" mọi ý, riêng ý đầu của bài 1 mức giữa): tiêu đề 2/7 … 7/7, nút "Bài 3 →"
       … "Bài 7 →" (bài 6 "Bài 6. Toán thực tế" → "Bài 6 →"), focus ở tiêu đề sau mỗi lần sang bài; bài 7 có #qzSelfSave. Lưu: khối thu thành
       "Đã chấm 7/7 bài" và "Đã lưu điểm tự chấm: 9,75/10 điểm.", không còn lượt đang chấm; điểm to là điểm cả đề "9,75/10", "Xuất sắc, An!", không còn #qzTotal;
       kết quả lưu như trước UX18 (một kết quả "self" 39/40 phần tư điểm).
     - "Ngữ văn 9 · Thi thử vào 10 · Đề 1" (6 câu chấm tự động, 4 câu tự luận): bắt đầu ở câu 1 (không mở trang cả đề); trả lời câu 1, bảng số
       câu có button.linkbtn#qzAll "Xem cả đề" cuối bảng (cao ≥ 44px); chạm: trang cả đề "2 bài, 10 điểm." (2 thẻ theo đoạn chung, có các
       phương án), nút chính #qzAllBack "Về câu đang làm", lượt dở lưu all: true; chạm #qzAllBack: "Câu 2/10", lượt dở không còn all; chạm
       logo: hộp rời đề giữ "Câu chưa làm tính là sai." (còn câu chấm tự động trống; X78), "Làm tiếp". Trả lời
       câu 2–4, 7, bỏ qua 5, 6, 8–10: màn "Xem lại bài làm" ghi "Bạn còn 1 câu chưa làm. 4 câu tự luận: bạn chấm ngay sau khi nộp, theo
       thang điểm của từng ý." (X95, Phiên UX29), "Nộp bài" hỏi "Còn 1 câu chưa làm, sẽ tính là sai. 4 câu tự luận: bạn chấm ngay
       sau khi nộp, theo thang điểm của từng ý.". Nộp: #qzMark "Chấm bài: Phần I. Đọc hiểu và viết đoạn văn (2,5 điểm) · 1/2 bài", đoạn chung
       thu gọn (details.psg), "Phần II →"; điểm to phần app chấm như trước.
     audit ở mọi màn. Ảnh sáng/tối ở tests/screenshots/ux18/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux18/. */
  const OUTUX18 = OUT + "ux18/"; fs.mkdirSync(OUTUX18, { recursive: true });
  const ux18 = { problems: [], shots: [] };
  const UX18_SHOTS = ["ca-de", "lam-tiep-giay", "hoi-nop-giay", "cham-bai", "cham-xong", "ca-de-van", "hoi-nop", "cham-van"];
  const UX18_PAPER = "toan9-vao10-de1", UX18_MIX = "van9-vao10-de1";
  { // bảng chữ (node): chín khóa mới ở hai cột
    const vm = require("vm"), w = {}, cx = vm.createContext({ window: w });
    vm.runInContext(fs.readFileSync(ROOT + "js/quiz.js", "utf8"), cx, { filename: "js/quiz.js" });
    const T = w.Quiz.TXT, KEYS = ["allBtn", "allIntro", "allDone", "allBack", "essayLeft", "markHead", "markHint", "markNext", "markDone"];
    ux18.txt = KEYS.every((k) => !!T.vi[k] && !!T.en[k] && typeof T.vi[k] === typeof T.en[k])
      && T.vi.allBtn === "Xem cả đề" && T.en.allBtn === "See the whole test" && T.vi.allDone === "Làm xong, chấm bài" && T.en.allDone === "Finish and mark"
      && T.vi.allBack === "Về câu đang làm" && T.en.allBack === "Back to the question"
      && T.vi.allIntro(7, "10", 10, true) === "7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài." && T.vi.allIntro(2, "10", 10, false) === "2 bài, 10 điểm."
      && T.en.allIntro(7, "10", 10, true) === "7 parts, 10 points. Work on paper, then mark each part after you finish." && T.en.allIntro(1, "1", 1, false) === "1 part, 1 point."
      && T.vi.essayLeft(15) === "15 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý."
      && T.en.essayLeft(4) === "4 writing questions: you mark them right after you finish, using the guide for each point." && T.en.essayLeft(1) === "1 writing question: you mark it right after you finish, using the guide for each point."
      && T.vi.markHead("Bài 1 (1,5 điểm)", 1, 7) === "Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài" && T.en.markHead("Part 1 (1.5 points)", 1, 7) === "Mark your work: Part 1 (1.5 points) · 1 of 7"
      && T.vi.markHint === "Đặt bài làm trên giấy cạnh máy. Chọn mức đúng với bài của bạn ở từng ý." && T.en.markHint === "Put your paper next to the screen. Choose the level that matches your work for each point."
      && T.vi.markNext("Bài 2") === "Bài 2 →" && T.en.markNext("Part 2") === "Part 2 →"
      && T.vi.markDone(7, 7) === "Đã chấm 7/7 bài" && T.vi.markDone(5, 7) === "Đã chấm 5/7 bài" && T.en.markDone(7, 7) === "Marked all 7 parts" && T.en.markDone(5, 7) === "Marked 5 of 7 parts"
      // Phiên UX18b (X77, X78): lượt dở ở trang cả đề, hộp #qRestart của lượt đó, hộp rời trang khi chỉ còn câu tự luận
      && T.vi.appResumePaper(120) === "Bạn đang làm đề ra giấy, còn 120 phút." && T.vi.appResumePaper(0) === "Bạn đang làm đề ra giấy."
      && T.en.appResumePaper(120) === "You are doing this test on paper, 120 minutes left." && T.en.appResumePaper(1) === "You are doing this test on paper, 1 minute left." && T.en.appResumePaper(0) === "You are doing this test on paper."
      && T.vi.appRestart.askPaper === "Bắt đầu lại từ đầu? Lượt đang làm đề ra giấy sẽ bị bỏ." && T.en.appRestart.askPaper === "Start again from the beginning? The test you are doing on paper will be dropped."
      && T.vi.appLeaveEssay(15) === "Bạn chấm 15 câu tự luận ngay sau khi nộp." && T.en.appLeaveEssay(15) === "You mark 15 writing questions right after you finish." && T.en.appLeaveEssay(1) === "You mark 1 writing question right after you finish."
      && ![T.en.appResumePaper(120), T.en.appRestart.askPaper, T.en.appLeaveEssay(4)].some((x) => CHU_VIET.test(x));
  }
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX18: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX18: " + m.text()); });
    const r = (ux18[scheme] = { dialogs: [] });
    p.on("dialog", (d) => { r.dialogs.push(d.type()); d.accept().catch(() => {}); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux18.problems.push(`UX18 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX18}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux18.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    // lượt dở của An cho một đề (ontap_resume_v1): cách làm, đang ở trang cả đề, câu đang mở, số câu có trả lời; lượt đang chấm (Phiên 9af,
    // L60): cách làm, "mark", khối đang mở (từ 0), số khối đã chấm đủ/số khối
    const runOf = (id) => p.evaluate((id) => { try { const x = (JSON.parse(localStorage.getItem("ontap_resume_v1") || "{}")[Store.sessionUser().id] || {})[id];
      return !x ? "" : x.mark != null ? [x.mode, "mark", x.mark, (x.marks || []).join("/")].join("|")
        : [x.mode, x.all === true ? "all" : "-", x.idx, (x.ans || []).filter(Boolean).length].join("|"); } catch (e) { return "bad"; } }, id);
    const results = (id) => p.evaluate((id) => JSON.stringify(Store.resultsFor(Store.sessionUser().id).filter((y) => y.refId === id).map((y) => [y.r, y.t, y.mode])), id);
    const qsOf = (id) => p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, id);
    // trang cả đề: hàng trên, đầu trang, tiêu đề các thẻ, số ý, điểm từng ý, số hình, phương án, ô trả lời, nút cuối trang
    const pageOf = () => p.evaluate(() => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), st = document.querySelector("#view .stack"), q = (s) => document.querySelector(s);
      const end = q("#qzAllDone") || q("#qzAllBack");
      return { quizzing: document.body.classList.contains("quizzing"), qcard: !!q(".qcard"), inputs: document.querySelectorAll("#view textarea, #view input, #view .opt, #view .qz-cell").length,
        top: [...document.querySelectorAll(".qz-top #qzTimer, .qz-top #qzSubmit")].map((e) => e.id).join(), timer: f(q("#qzTimer")), label: f(q(".all-head .label")), intro: f(q(".all-head p")),
        parts: [...document.querySelectorAll("section.panel.all-part")].map((s) => f(s.querySelector("h3"))), items: document.querySelectorAll(".all-part .all-q").length,
        pts: [...document.querySelectorAll(".all-q .all-pt")].map(f), figs: document.querySelectorAll(".all-part .qfig svg").length, opts: document.querySelectorAll(".all-part .all-opts li").length,
        end: end ? [end.id, end.className, f(end)].join("|") : "", last: !!st && st.lastElementChild.id === "qzFb" && !!end && st.lastElementChild.previousElementSibling === end };
    });
    const ask = () => txt("#qzFb .confirm > div:first-child");
    const resultOf = () => p.evaluate(() => {
      const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), st = document.querySelector("#view .stack"), m = document.querySelector("#qzMark"), q = (s) => document.querySelector(s);
      const bar = m && m.querySelector(".bar i"), nx = q("#qzMarkNext");
      return { first: st.firstElementChild.id, second: st.children[1] ? st.children[1].id : "", cls: m ? m.className : "", head: f(m && m.querySelector("h2#qzMarkHead")),
        bar: bar ? Math.round(parseFloat(bar.style.width)) : -1, hint: f(m && m.querySelector(".bar + p")), items: m ? m.querySelectorAll(".self-q").length : 0, rubrics: m ? m.querySelectorAll(".rubric").length : 0,
        psg: !!(m && m.querySelector("details.psg:not([open])")), next: nx ? nx.className + "|" + f(nx) : "", save: !!q("#qzMark #qzSelfSave"), self: !!q("#qzSelf"),
        score: f(q("#qzScore")), big: f(q(".score")), again: (q("#qzAgain") || {}).className + "|" + f(q("#qzAgain")), mains: document.querySelectorAll("#view .btn.main").length };
    });
    await p.goto(BASE + "/");
    const an = await p.evaluate(async (mom) => (await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A", parentIds: [mom] })).id, ids["Mẹ Bin"]);
    await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload();
    await p.click(`.tile[data-u="${an}"]`); await p.fill("#pinIn", "9999"); await p.waitForSelector("#today");
    // 1. Toán 9 · Thi thử vào 10 · Đề 1, làm như thi: trang cả đề ngay khi bắt đầu
    const QP = await qsOf(UX18_PAPER);
    r.want = { n: QP.length, pts: QP.map((q) => `(${String(q.pt).replace(".", ",")} điểm)`), figs: (await p.evaluate((id) => { const b = Store.bank(id), ps = new Set(b.questions.map((q) => q.p).filter(Boolean));
      return [...ps].filter((k) => b.passages[k] && b.passages[k].svg).length + b.questions.filter((q) => q.svg).length; }, UX18_PAPER)) };
    await p.goto(BASE + "/#/quiz/" + UX18_PAPER); await p.waitForSelector("#qExam");
    await p.click("#qExam"); await p.waitForSelector(".all-part"); await p.waitForTimeout(150);
    r.page = await pageOf(); r.run0 = await runOf(UX18_PAPER);
    await check("Toán 9, trang cả đề"); await snap("ca-de");
    // 2. lượt dở: chạm logo (hộp rời đề chỉ còn câu tự luận: UX18b, X78), "Để sau"; Hôm nay, màn mở đề ghi đề làm ra giấy (X77), không
    // đếm câu; Hôm nay: làm tiếp là trang cả đề
    await p.click(".brand"); await p.waitForSelector("#leaveLater");
    r.leave = [await txt("#leaveQ"), await txt("#leaveNote")].join("|");
    await check("Toán 9, hộp rời đề");
    await p.click("#leaveLater"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.why = await txt("#today h1 + p"); r.resumeBtn = await txt("#todayResume");
    await check("Toán 9, Hôm nay, làm tiếp đề ra giấy"); await snap("lam-tiep-giay");
    await p.goto(BASE + "/#/quiz/" + UX18_PAPER); await p.waitForSelector("#qResume"); await p.waitForTimeout(150);
    r.qResume = [await txt("#qResume b"), await txt("#qResume .small")].join("|");
    await p.click("#qExam"); await p.waitForSelector("#qRestart"); r.restart = await txt("#qRestart > div:first-child");
    await check("Toán 9, màn mở đề, làm tiếp đề ra giấy");
    await p.click("#qRestartNo"); await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.run1 = await runOf(UX18_PAPER); r.resumeHref = await p.evaluate(() => { const a = document.querySelector("#todayResume"); return a ? a.getAttribute("href") : ""; });
    if (r.resumeHref) { await p.click("#todayResume"); await p.waitForSelector(".all-part"); await p.waitForTimeout(150); }
    r.resumed = await pageOf();
    await check("Toán 9, trang cả đề, làm tiếp");
    // 3. nộp: lời hỏi không có "sẽ tính là sai"
    await p.click("#qzSubmit"); await p.waitForSelector("#qzFb .confirm");
    r.askTop = await ask(); await p.click("#qzNo");
    await p.click("#qzAllDone"); await p.waitForSelector("#qzFb .confirm");
    r.askEnd = await ask();
    await check("Toán 9, hỏi khi nộp"); await snap("hoi-nop-giay");
    await p.click("#qzYes"); await p.waitForSelector("#qzMark"); await p.waitForTimeout(150);
    r.res = await resultOf(); r.run2 = await runOf(UX18_PAPER);
    await check("Toán 9, chấm bài 1/7"); await snap("cham-bai");
    // 4. chấm từng bài: "Đủ" ở mọi ý, riêng ý đầu của bài 1 chọn mức giữa (ghi lại số điểm của mức đó); sau mỗi lần sang bài, focus ở tiêu đề
    r.heads = []; r.focus = [];
    for (let k = 0; k < 7; k++) {
      r.heads.push(await txt("#qzMarkHead"));
      const v = await p.$$eval("#qzMark .rb-b", (gs, k) => { let mid = null; gs.forEach((g, j) => { const b = k === 0 && j === 0 ? g.children[1] : g.lastElementChild; if (k === 0 && j === 0) mid = +b.dataset.v; b.click(); }); return mid; }, k);
      if (k === 0) { r.mid = v; r.rowP = QP[0].rubric[0].p; r.live = await txt("#qzTotal"); }
      if (k < 6) {
        r.heads.push(await txt("#qzMarkNext")); await p.click("#qzMarkNext"); await p.waitForTimeout(80);
        r.focus.push(await p.evaluate(() => (document.activeElement || {}).id || ""));
      }
    }
    r.last = { next: !!(await p.$("#qzMarkNext")), save: await txt("#qzMark #qzSelfSave") };
    r.run3 = await runOf(UX18_PAPER);
    await p.click("#qzMark #qzSelfSave"); await p.waitForTimeout(250);
    r.run4 = await runOf(UX18_PAPER);
    r.done = await p.evaluate(() => { const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), m = document.querySelector("#qzMark");
      return { b: f(m.querySelector(":scope > p b")), area: f(m.querySelector("#qzSelfArea")), rubrics: m.querySelectorAll(".rubric").length, first: document.querySelector("#view .stack").firstElementChild.id }; });
    r.score = await txt(".score"); r.praise = await txt(".praise"); r.how = await txt("#qzScore .stack b"); r.total = !!(await p.$("#qzTotal")); r.saved = await results(UX18_PAPER);
    const max = QP.reduce((a, q) => a + q.rubric.reduce((x, y) => x + y.p, 0), 0), got = max - (QP[0].rubric[0].p - (r.mid == null ? QP[0].rubric[0].p : r.mid));
    r.want.score = String(Math.round((10 - (max - got) / QP[0].rubric.reduce((x, y) => x + y.p, 0) * QP[0].pt) * 100) / 100).replace(".", ",") + "/10";
    r.want.saved = JSON.stringify([[Math.round(got * 4), Math.round(max * 4), "self"]]);
    r.want.self = [got, max].map((x) => String(Math.round(x * 100) / 100).replace(".", ",")).join("/");
    await check("Toán 9, đã chấm 7/7 bài"); await snap("cham-xong");
    // 5. Ngữ văn 9 · Thi thử vào 10 · Đề 1 (câu chấm tự động và câu tự luận): "Xem cả đề" trong bảng số câu, lời hỏi đếm hai loại câu
    const QV = await qsOf(UX18_MIX), v = (r.v = {});
    await p.goto(BASE + "/#/quiz/" + UX18_MIX); await p.waitForSelector("#qExam");
    await p.click("#qExam"); await p.waitForSelector(".qcard");
    v.start = [!!(await p.$(".all-part")), await txt("#qzProg")].join("|");
    const step1 = async (i) => {
      const q = await currentOn(p, QV);
      if (!q) { ux18.problems.push(`UX18 · ${scheme} · Ngữ văn: không nhận ra câu ${i + 1}`); return false; }
      if (q.type === "essay" || q === QV[7]) { await p.click("#qzSkip"); await p.waitForTimeout(60); return true; }
      if (!(await answerOn(p, q, true))) { ux18.problems.push(`UX18 · ${scheme} · Ngữ văn: không trả lời được câu ${i + 1}`); return false; }
      await p.waitForTimeout(60); return true;
    };
    await step1(0);
    await p.click("#qzProg"); await p.waitForSelector("#qzGrid:not([hidden])");
    v.link = await p.evaluate(() => { const a = document.querySelector("#qzGrid #qzAll"); return a ? [a.tagName.toLowerCase(), a.className, a.getAttribute("type"), a.textContent.trim(), a.getBoundingClientRect().height >= 44, a === a.parentElement.lastElementChild].join("|") : ""; });
    await check("Ngữ văn, bảng số câu");
    await p.click("#qzAll"); await p.waitForSelector(".all-part"); await p.waitForTimeout(150);
    v.page = await pageOf(); v.run = await runOf(UX18_MIX);
    await check("Ngữ văn, trang cả đề"); await snap("ca-de-van");
    await p.click("#qzAllBack"); await p.waitForSelector(".qcard"); await p.waitForTimeout(100);
    v.back = await txt("#qzProg"); v.run2 = await runOf(UX18_MIX);
    // hộp rời đề khi còn câu chấm tự động trống (UX18b, X78): giữ "Câu chưa làm tính là sai."
    await p.click(".brand"); await p.waitForSelector("#leaveLater");
    v.leave = [await txt("#leaveQ"), await txt("#leaveNote")].join("|"); await p.click("#leaveNo"); await p.waitForTimeout(60);
    for (let i = 1; i < QV.length; i++) if (!(await step1(i))) break;
    await p.waitForSelector("#qzRecap"); v.recap = await txt("#qzRecap p");
    await p.click("#qzEnd"); await p.waitForSelector("#qzFb .confirm");
    v.ask = await ask();
    await check("Ngữ văn, hỏi khi nộp"); await snap("hoi-nop");
    await p.click("#qzYes"); await p.waitForSelector("#qzMark"); await p.waitForTimeout(150);
    v.res = await resultOf(); v.run3 = await runOf(UX18_MIX);
    v.want = { big: String(Math.round((3 - QV[7].pt) * 100) / 100).replace(".", ",") + "/3" };
    await check("Ngữ văn, chấm bài 1/2"); await snap("cham-van");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux18/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX18_SHOTS) {
      if (!ux18.shots.includes(n + "-light") || !ux18.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX18}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX18}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX18:", JSON.stringify(ux18.light), "dark:", JSON.stringify(ux18.dark), "txt:", ux18.txt, "problems:", ux18.problems);
  const ux18OK = !!ux18.txt && !ux18.problems.length && UX18_SHOTS.every((n) => ux18.shots.includes(n + "-light") && ux18.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux18[sc], w = r.want, v = r.v, j = (a) => JSON.stringify(a);
    const ESS = "15 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.", PARTS = ["Bài 1 (1,5 điểm)", "Bài 2 (1 điểm)", "Bài 3 (1,5 điểm)", "Bài 4 (1 điểm)", "Bài 5 (1 điểm)", "Bài 6. Toán thực tế", "Bài 7 (3 điểm)"];
    const page = (g) => !!g && g.quizzing && !g.qcard && g.inputs === 0 && g.top === "qzTimer,qzSubmit" && /^Còn \d+:\d\d$/.test(g.timer) && g.label === "Toán 9 · Thi thử vào 10 · Đề 1"
      && g.intro === "7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài." && j(g.parts) === j(PARTS) && g.items === w.n && j(g.pts) === j(w.pts) && g.figs === w.figs && w.figs > 0
      && g.opts === 0 && g.end === "qzAllDone|btn main all-end|Làm xong, chấm bài" && g.last;
    const HEADS = ["Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài", "Bài 2 →", "Chấm bài: Bài 2 (1 điểm) · 2/7 bài", "Bài 3 →", "Chấm bài: Bài 3 (1,5 điểm) · 3/7 bài", "Bài 4 →",
      "Chấm bài: Bài 4 (1 điểm) · 4/7 bài", "Bài 5 →", "Chấm bài: Bài 5 (1 điểm) · 5/7 bài", "Bài 6 →", "Chấm bài: Bài 6. Toán thực tế (1 điểm) · 6/7 bài", "Bài 7 →", "Chấm bài: Bài 7 (3 điểm) · 7/7 bài"];
    const PAPER_LINE = /^Bạn đang làm đề ra giấy, còn (\d+) phút\.$/, mins = (x) => +((PAPER_LINE.exec(x) || [])[1] || 0);
    const paper = page(r.page) && r.run0 === "exam|all|0|0" && r.run1 === "exam|all|0|0" && r.resumeHref === "#/quiz/toan9-vao10-de1?cach=tiep" && page(r.resumed)
      && r.leave === "Nộp bài và rời trang?|Bạn chấm 15 câu tự luận ngay sau khi nộp." && mins(r.why) >= 119 && mins(r.why) <= 120 && r.resumeBtn === `Làm tiếp còn ${mins(r.why)} phút`
      && r.qResume === `Làm tiếp · còn ${mins(r.why)} phút|Bạn đang làm đề ra giấy, còn ${mins(r.why)} phút.` && r.restart === "Bắt đầu lại từ đầu? Lượt đang làm đề ra giấy sẽ bị bỏ."
      && ![r.why, r.resumeBtn, r.qResume, r.restart].some((x) => /câu/.test(x))
      && r.askTop === "Nộp bài ngay? " + ESS && r.askEnd === r.askTop && !/sẽ tính là sai/.test(r.askTop) && r.run2 === "exam|mark|0|0/7" && r.run3 === "exam|mark|6|7/7" && r.run4 === ""
      && r.res.first === "qzMark" && r.res.second === "qzScore" && r.res.cls === "panel qz-mark" && r.res.head === HEADS[0] && r.res.bar === 14
      && r.res.hint === "Đặt bài làm trên giấy cạnh máy. Chọn mức đúng với bài của bạn ở từng ý." && r.res.items === 2 && r.res.rubrics === 2 && !r.res.psg
      && r.res.next === "btn main|Bài 2 →" && !r.res.save && !r.res.self && r.res.mains === 1 && r.res.again === "btn ghost|Làm lại cả đề" && !r.res.big
      && r.res.score.includes("Lượt này chỉ có câu tự luận.") && r.res.score.endsWith("Tổng tạm tính: 0/10 điểm, còn phần tự luận chưa tự chấm.")
      && j(r.heads) === j(HEADS) && r.focus.length === 6 && r.focus.every((x) => x === "qzMarkHead") && !r.last.next && r.last.save === "Lưu điểm tự chấm"
      && r.mid > 0 && r.mid < r.rowP && /^Tổng tạm tính: /.test(r.live)
      && r.done.b === "Đã chấm 7/7 bài" && r.done.area === `Đã lưu điểm tự chấm: ${w.self} điểm.` && r.done.rubrics === 0 && r.done.first === "qzMark"
      && r.score === w.score && r.praise === "Xuất sắc, An!" && r.how === "Chấm theo điểm từng câu, từng phần như đề thi." && !r.total && r.saved === w.saved;
    const mix = v.start === "false|Câu 1/10" && v.link === "button|linkbtn|button|Xem cả đề|true|true"
      && !!v.page && v.page.quizzing && !v.page.qcard && v.page.inputs === 0 && v.page.intro === "2 bài, 10 điểm." && v.page.parts.length === 2 && v.page.items === 10 && v.page.opts > 0
      && v.page.end === "qzAllBack|btn main all-end|Về câu đang làm" && v.page.last && v.run === "exam|all|1|1" && v.back === "Câu 2/10" && v.run2 === "exam|-|1|1"
      && v.leave === "Nộp bài và rời trang?|Câu chưa làm tính là sai."
      && v.recap === "Bạn còn 1 câu chưa làm. 4 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý." && v.ask === "Còn 1 câu chưa làm, sẽ tính là sai. 4 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý."
      && v.res.first === "qzMark" && v.res.head === "Chấm bài: Phần I. Đọc hiểu và viết đoạn văn (2,5 điểm) · 1/2 bài" && v.res.bar === 50 && v.res.psg && v.res.items === 2
      && v.res.next === "btn main|Phần II →" && v.res.big === v.want.big && !v.res.self && v.res.mains === 1 && v.run3 === "exam|mark|0|0/2";
    return paper && mix && !r.dialogs.length;
  });
  step("the big exam on Today and the child card (UX19)");
  /* Phiên UX19 (docs/CAI-TIEN-UX-4X.md, mục UX19; X57, X58): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định, ngày 8/12/2026 19:30
     (cuối kì I lớp 9, 12 còn 6 ngày: gần thi). Con của Mẹ Bin tạo trong bước: An lớp 9; Linh lớp 12 (môn lựa chọn Vật lí, Hóa học, Sinh học,
     Tin học; môn thi tốt nghiệp Vật lí, Hóa học), hôm qua làm "Vật lí 12 · Thi thử tốt nghiệp · Đề 1" như thi, 6,5/10. Lan lớp 12 chưa chọn
     môn (không là con của ai). Số đề, số ngày, chữ "(dự kiến)" tính từ lịch mặc định và data/banks/index.js, để thêm đề thi thử không phải
     sửa bước này (hôm nay: 16 đề thi vào 10, 175 ngày; Linh 31 đề, 185 ngày). Mong đợi:
     - An 8/12: section.panel.big-ex#bigExam ngay sau #today; dòng đầu biểu tượng 24 × 24 và "Thi tuyển sinh vào lớp 10 · còn 175 ngày";
       hai dòng nhỏ "1/6/2027 (dự kiến) · Toán, Ngữ văn, Tiếng Anh", "Đề thi thử đã làm 0/16"; thanh .bar 0% ("Đã làm 0 trên 16 đề thi
       thử"); trong thẻ không có a, button; các hành động của Hôm nay như bước UX23b (todayExam, todayTopic).
     - An làm "Ngữ văn 9 · Thi thử vào 10 · Đề 1" (ôn luyện, đúng hết phần app chấm, tự chấm "Đủ" như bước L47: lưu 3/10 và 28/28 tự chấm):
       thẻ bài chính là thẻ đã ôn, #bigExam "Đề thi thử đã làm 1/16 · gần nhất 10/10" (phần app chấm cộng điểm tự chấm như màn kết quả;
       Phiên UX18b, X79), thanh 6%, vẫn hai hành động. Rồi An tự chấm xong "Toán 9 · Thi thử vào 10 · Đề 1" (làm ra giấy: một kết quả "self"
       30/40 phần tư điểm, lưu lúc đó): "Đề thi thử đã làm 2/16 · gần nhất 7,5/10 (tự chấm)", thanh 13%.
     - Linh: "Thi tốt nghiệp THPT · còn 185 ngày", "11/6/2027 (dự kiến) · Toán, Ngữ văn, Vật lí, Hóa học", "Đề thi thử đã làm 1/31 · gần nhất
       6,5/10" (chỉ môn thi của Linh, UX20); hai hành động. Lan: "11/6/2027 (dự kiến) · Toán, Ngữ văn và 2 môn tự chọn", "Đề thi thử đã làm
       0/80". Bin (lớp 4): không có #bigExam.
     - Mẹ Bin, Các con: thẻ của An có dòng .kid-ev.big thứ hai, có biểu tượng: "Thi vào 10 còn 175 ngày · đề thi thử 2/16 · gần nhất 7,5/10
       (tự chấm)"; của Linh "Thi tốt nghiệp còn 185 ngày · đề thi thử 1/31 · gần nhất 6,5/10"; thẻ của Bin không có dòng này.
     - Báo cáo tuần của Linh: gợi ý "Vật lí thi thử 6,5/10 điểm: xem lại các câu sai rồi làm một đề thi thử khác." (X58), không có "Vật lí mới
       đúng"; tin nhắn có "• Thi thử tốt nghiệp: 1/31 đề, gần nhất 6,5/10." ngay sau dòng "• Sắp tới: …", không quá 600 chữ cái. Tin nhắn của
       An có "• Thi thử vào 10: 2/16 đề, gần nhất 7,5/10 (tự chấm).".
     - 20/5/2027 (thi vào 10 là kì của bài chính, UX22): Hôm nay của An không có #bigExam (vẫn có #todayGo); thẻ của An ở Các con: dòng đầu
       "Thi tuyển sinh vào lớp 10 còn 12 ngày…", dòng thứ hai không ghi lại số ngày: "Thi vào 10 · đề thi thử 2/16 · gần nhất 7,5/10 (tự
       chấm)".
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux19/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux19/. */
  const OUTUX19 = OUT + "ux19/"; fs.mkdirSync(OUTUX19, { recursive: true });
  const ux19 = { problems: [], shots: [] }, UX19_SHOTS = ["hom-nay", "da-lam-de", "tu-cham", "lop-12", "cac-con", "bao-cao"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX19: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX19: " + m.text()); });
    const r = (ux19[scheme] = {});
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux19.problems.push(`UX19 · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true); await p.screenshot({ path: `${OUTUX19}${n}-${scheme}.png`, fullPage: true }); await pinTabs(p, false);
      ux19.shots.push(`${n}-${scheme}`);
    };
    const login = async (id, pin, wait) => { await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload(); await p.click(`.tile[data-u="${id}"]`); await p.fill("#pinIn", pin); await p.waitForSelector(wait || "#view .stack"); await p.waitForTimeout(200); };
    // thẻ kì thi lớn của Hôm nay (none: không có): lớp, thẻ đứng sau phần tử nào, dòng đầu, cỡ biểu tượng, hai dòng nhỏ, thanh (độ rộng|nhãn),
    // số a, button trong thẻ; các hành động đang hiện trong #view (như bước UX23b)
    const big = () => p.evaluate(() => {
      const x = document.querySelector("#bigExam"), f = (e) => (e ? e.textContent.replace(/\s+/g, " ").trim() : "");
      const acts = [...document.querySelectorAll("#view a, #view button")].filter((e) => e.checkVisibility()).map((e) => e.id || f(e));
      if (!x) return { none: true, acts };
      const ic = x.querySelector(".big-ex-head svg"), box = ic ? ic.getBoundingClientRect() : null, bar = x.querySelector(".bar");
      return { cls: x.tagName + "." + [...x.classList].sort().join("."), after: (x.previousElementSibling || {}).id || "", head: f(x.querySelector(".big-ex-head b")),
        icon: box ? Math.round(box.width) + "x" + Math.round(box.height) : "", lines: [...x.querySelectorAll(":scope > .small")].map(f),
        bar: bar ? bar.querySelector("i").style.width + "|" + bar.getAttribute("aria-label") : "", inner: x.querySelectorAll("a, button").length, acts };
    });
    // các dòng .kid-ev của thẻ một con ở Các con ("big:" trước dòng .kid-ev.big; dòng không có biểu tượng thì ghi thêm)
    const kidEv = (id) => p.evaluate((id) => [...document.querySelectorAll(`#kids a.kid[data-child="${id}"] .kid-ev`)]
      .map((e) => (e.classList.contains("big") ? "big:" : "") + e.textContent.replace(/\s+/g, " ").trim() + (e.querySelector("svg") ? "" : " (không có biểu tượng)")), id);
    await p.clock.install({ time: new Date("2026-12-08T19:30:00") });
    await p.goto(BASE + "/");
    const kid = await p.evaluate(async ([mom, bin]) => {
      const an = await Store.createUser({ role: "student", name: "An", pin: "9999", grade: 9, className: "9A2", avatar: "🐯", parentIds: [mom] });
      const linh = await Store.createUser({ role: "student", name: "Linh", pin: "1212", grade: 12, className: "12A1", avatar: "🌻", parentIds: [mom] });
      const lan = await Store.createUser({ role: "student", name: "Lan", pin: "3434", grade: 12, className: "12A2", parentIds: [] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1")), L = d.users.find((x) => x.id === linh.id);
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      d.users.find((x) => x.id === bin).parentIds = [mom];
      L.subjects = ["Vật lí", "Hóa học", "Sinh học", "Tin học"]; L.tnSubjects = ["Vật lí", "Hóa học"];
      d.results.push({ id: "ux19-vatli", userId: linh.id, source: "bank", refId: "vatli12-tn-de1", subject: "Vật lí", label: "Vật lí 12 · Thi thử tốt nghiệp · Đề 1", mode: "exam", r: 6.5, t: 10, s: 3000, at: new Date(2026, 11, 7, 20, 0).toISOString(), wrongTopics: [] });
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1"].forEach((k) => localStorage.removeItem(k));
      // số đề cố định của kì cho khối (môn) của con, ngày đầu kì, dự kiến, môn thi
      const ev = (id) => window.ONTAP_SEED_EVENTS.find((e) => e.id === id), bk = (id) => window.ONTAP_SEED_BANKS.find((b) => b.id === id);
      const n = (id, g, subs) => ev(id).banks.map(bk).filter((b) => b && +b.grade === g && !b.pool && (!subs || subs.includes(b.subject))).length;
      const evInfo = (id) => ({ start: ev(id).start, tentative: !!ev(id).tentative, subjects: ev(id).subjects });
      return { an: an.id, linh: linh.id, lan: lan.id, nAn: n("vao10-2027", 9), nLinh: n("tn-thpt-2027", 12, ["Toán", "Ngữ văn", "Vật lí", "Hóa học"]), nLan: n("tn-thpt-2027", 12),
        vao10: evInfo("vao10-2027"), tn: evInfo("tn-thpt-2027") };
    }, [ids["Mẹ Bin"], ids.Bin]);
    r.want = kid;
    // An 8/12: chưa làm đề thi thử nào
    await login(kid.an, "9999", "#today");
    r.an0 = await big();
    await check("Hôm nay của An"); await snap("hom-nay");
    // An làm Ngữ văn 9 · Thi thử vào 10 · Đề 1: ôn luyện, câu theo thứ tự của đề, đúng hết phần app chấm, tự chấm "Đủ" mọi ý (như bước L47)
    const VAN = "van9-vao10-de1", Q = await p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, VAN);
    await p.goto(BASE + "/#/quiz/" + VAN); await p.waitForSelector("#qPractice");
    await p.click("#qPractice"); await p.waitForSelector(".qcard");
    for (let i = 0; i < Q.length; i++) {
      const q = Q[i], t = await p.$eval(".qcard .qtext", (e) => e.textContent);
      if (flatQ(t) !== flatQ(q.q)) { ux19.problems.push(`UX19 · ${scheme}: câu ${i + 1} là “${t.slice(0, 40)}”, cần “${q.q.slice(0, 40)}”`); break; }
      if (!(await answerOn(p, q, true))) { ux19.problems.push(`UX19 · ${scheme}: không trả lời được câu ${i + 1}`); break; }
      if (q.type === "essay") await p.$$eval("#qzFb .rb-b", (gs) => gs.forEach((g) => g.lastElementChild.click()));
      await p.click("#qzGo");
    }
    await endRecap(p); await p.waitForSelector(".score");
    r.saved = JSON.stringify(await p.evaluate((id) => Store.resultsFor(Store.sessionUser().id).filter((y) => y.refId === id).map((y) => [y.r, y.t, y.mode]).sort(), VAN));
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
    r.an1 = await big(); r.an1.done = await p.$eval("#today", (e) => e.classList.contains("done"));
    await check("Hôm nay của An, đã làm một đề thi thử"); await snap("da-lam-de");
    // An tự chấm xong "Toán 9 · Thi thử vào 10 · Đề 1" (làm ra giấy, chỉ có tự luận; UX18b, X79): một kết quả "self" 30/40 phần tư điểm, lưu lúc này
    await p.evaluate(() => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")), u = Store.sessionUser();
      d.results.push({ id: "ux19-toan9", userId: u.id, source: "bank", refId: "toan9-vao10-de1", subject: "Toán", label: "Toán 9 · Thi thử vào 10 · Đề 1", mode: "self", r: 30, t: 40, s: 0, at: new Date().toISOString() });
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); });
    await p.reload(); await p.waitForSelector("#today"); await p.waitForTimeout(150);
    r.an3 = await big();
    await check("Hôm nay của An, đã tự chấm đề làm ra giấy"); await snap("tu-cham");
    // Linh: thi tốt nghiệp, chỉ môn thi của Linh; Lan chưa chọn môn; Bin lớp 4
    await login(kid.linh, "1212", "#today");
    r.linh = await big();
    await check("Hôm nay của Linh"); await snap("lop-12");
    await login(kid.lan, "3434", "#today");
    r.lan = await big();
    await check("Hôm nay của Lan");
    await login(ids.Bin, PINS.Bin, "#today");
    r.bin = await big();
    // Mẹ Bin: Các con, báo cáo tuần của Linh, của An
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    r.kids = { an: await kidEv(kid.an), linh: await kidEv(kid.linh), bin: await kidEv(ids.Bin) };
    await check("Các con"); await snap("cac-con");
    await p.goto(BASE + "/#/child/" + kid.linh); await p.waitForSelector("#rpTips");
    r.rpLinh = { tips: await p.$$eval("#rpTips li", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ").trim())), msg: await p.$eval("#rpMsgText", (x) => x.textContent) };
    await check("báo cáo tuần của Linh"); await snap("bao-cao");
    await p.goto(BASE + "/#/child/" + kid.an); await p.waitForSelector("#rpTips");
    r.rpAn = await p.$eval("#rpMsgText", (x) => x.textContent);
    await check("báo cáo tuần của An");
    // 20/5/2027: thi vào 10 là kì của bài chính
    await p.clock.setSystemTime(new Date("2027-05-20T19:30:00"));
    await login(kid.an, "9999", "#today");
    r.an2 = await big();
    await check("Hôm nay của An, 20/5/2027");
    await login(ids["Mẹ Bin"], PINS["Mẹ Bin"], "#kids");
    r.kids2 = await kidEv(kid.an);
    await check("Các con, 20/5/2027");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux19/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX19_SHOTS) {
      if (!ux19.shots.includes(n + "-light") || !ux19.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX19}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX19}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  const brief19 = (r) => r && JSON.stringify(r, (k, v) => (k === "msg" ? v.split("\n").length + " dòng" : v));
  console.log("UX19:", brief19(ux19.light), "dark:", brief19(ux19.dark), "problems:", ux19.problems);
  const ux19OK = !ux19.problems.length && UX19_SHOTS.every((n) => ux19.shots.includes(n + "-light") && ux19.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux19[sc], w = r.want, j = (a) => JSON.stringify(a), ACTS = "todayExam,todayTopic";
    const days = (from, to) => Math.round((Date.parse(to + "T00:00:00") - Date.parse(from + "T00:00:00")) / 864e5);
    const dmy = (s) => { const [y, m, d] = s.split("-").map(Number); return `${d}/${m}/${y}`; }, when = (e) => dmy(e.start) + (e.tentative ? " (dự kiến)" : "");
    const dAn = days("2026-12-08", w.vao10.start), dTn = days("2026-12-08", w.tn.start), dAn2 = days("2027-05-20", w.vao10.start);
    // thẻ #bigExam: dòng đầu, hai dòng nhỏ ("Đề thi thử đã làm <done>/<n>…"), thanh <done>/<n>, không có a, button
    const card = (x, head, date, done, n, pts) => !!x && !x.none && x.cls === "SECTION.big-ex.panel" && x.after === "today" && x.head === head && x.icon === "24x24"
      && j(x.lines) === j([date, `Đề thi thử đã làm ${done}/${n}` + (pts ? " · " + pts : "")]) && x.bar === `${Math.round((done / n) * 100)}%|Đã làm ${done} trên ${n} đề thi thử` && x.inner === 0;
    const AN_HEAD = `Thi tuyển sinh vào lớp 10 · còn ${dAn} ngày`, AN_DATE = `${when(w.vao10)} · ${w.vao10.subjects.join(", ")}`, TN_HEAD = `Thi tốt nghiệp THPT · còn ${dTn} ngày`;
    const AN_PTS = "gần nhất 10/10", AN_SELF = "gần nhất 7,5/10 (tự chấm)", msgL = r.rpLinh.msg.split("\n"), soon = msgL.findIndex((x) => x.startsWith("• Sắp tới: "));
    return card(r.an0, AN_HEAD, AN_DATE, 0, w.nAn) && r.an0.acts.join() === ACTS
      && r.saved === j([[28, 28, "self"], [3, 10, "practice"]])
      && card(r.an1, AN_HEAD, AN_DATE, 1, w.nAn, AN_PTS) && r.an1.done && r.an1.acts.join() === ACTS
      && card(r.an3, AN_HEAD, AN_DATE, 2, w.nAn, AN_SELF) && r.an3.acts.join() === ACTS
      && card(r.linh, TN_HEAD, `${when(w.tn)} · Toán, Ngữ văn, Vật lí, Hóa học`, 1, w.nLinh, "gần nhất 6,5/10") && r.linh.acts.join() === ACTS
      && card(r.lan, TN_HEAD, `${when(w.tn)} · Toán, Ngữ văn và 2 môn tự chọn`, 0, w.nLan)
      && r.bin.none && r.bin.acts.length > 0
      && r.kids.an.length === 2 && !r.kids.an[0].startsWith("big:") && r.kids.an[1] === `big:Thi vào 10 còn ${dAn} ngày · đề thi thử 2/${w.nAn} · ${AN_SELF}`
      && r.kids.linh.length === 2 && r.kids.linh[1] === `big:Thi tốt nghiệp còn ${dTn} ngày · đề thi thử 1/${w.nLinh} · gần nhất 6,5/10`
      && r.kids.bin.length === 1 && !r.kids.bin[0].startsWith("big:") && !r.kids.bin[0].includes("không có biểu tượng")
      && r.rpLinh.tips.includes("Vật lí thi thử 6,5/10 điểm: xem lại các câu sai rồi làm một đề thi thử khác.") && !r.rpLinh.tips.some((x) => /Vật lí mới đúng/.test(x))
      && soon > 0 && msgL[soon + 1] === `• Thi thử tốt nghiệp: 1/${w.nLinh} đề, gần nhất 6,5/10.` && r.rpLinh.msg.length <= 600
      && r.rpAn.includes(`\n• Thi thử vào 10: 2/${w.nAn} đề, ${AN_SELF}.\n`) && r.rpAn.length <= 600
      && r.an2.none && r.an2.acts.includes("todayGo")
      && r.kids2.length === 2 && r.kids2[0].startsWith(`Thi tuyển sinh vào lớp 10 còn ${dAn2} ngày`) && r.kids2[1] === `big:Thi vào 10 · đề thi thử 2/${w.nAn} · ${AN_SELF}`;
  });
  step("keyboard in a test (UX21, X60)");
  /* Phiên UX21 (docs/CAI-TIEN-UX-4X.md, mục UX21; X60, khung Z1): làm đề bằng bàn phím. Bin (lớp 4) làm đề tự soạn "Toán 4 · phím" (5 câu:
     ba câu trắc nghiệm 4 lựa chọn, một câu đúng/sai, một câu điền; có số phút để làm như thi; thứ tự câu xáo nên bước nhận câu theo chữ).
     - 1366 × 768 (máy tính, không cảm ứng), sáng và tối, ôn luyện: chưa gõ phím thì #qzKeys có trong câu trắc nghiệm nhưng ẩn. Câu trắc
       nghiệm đầu tiên (tới bằng "Bỏ qua"): phím 2 chọn lựa chọn thứ hai (ô đó .sel và được focus), dòng
       #qzKeys hiện "Phím 1–4 chọn đáp án, Enter để tiếp" ngay dưới .opts; phím c chọn lựa chọn thứ ba; phím 9, x không đổi gì; hộp hỏi lại
       (bấm "← Thoát") đang mở thì phím 1 không chọn; Enter kiểm tra (nút chính thành "Câu tiếp"/"Xem kết quả", có .fb) và không còn
       #qzKeys (Phiên UX18b, X91); phím 1 sau Kiểm tra không đổi lựa chọn; Enter nữa sang câu tiếp, câu sau (trắc nghiệm, đúng/sai) có lại dòng phím. Câu đúng/sai: dòng "Phím 1–2…"; Enter khi chưa chọn thì báo "Bạn trả lời trước…"; phím b chọn "Sai". Câu điền: không có #qzKeys; con trỏ ở ô
       điền, gõ "50a3" (chữ a, số 3 vào ô, không chọn gì), sửa thành đáp án, Enter trong ô kiểm tra, Enter nữa sang câu tiếp. Đi hết đề chỉ
       bằng phím (phím số chọn đáp án đúng theo dữ liệu) rồi màn kết quả 10/10. Làm như thi (light): phím chọn, Enter "Trả lời" sang
       câu tiếp ngay; hết đề thì màn "Xem lại bài làm" (phím không làm gì: không có #qzGo); nộp ra 10/10.
     - Thu cửa sổ về 360 × 740 (vẫn không cảm ứng) ở câu trắc nghiệm đã có dòng phím, trước khi Kiểm tra: audit, dòng phím không tràn.
     - 360 × 740 điện thoại (isMobile, hasTouch), sáng và tối: phím 2 vẫn chọn (bàn phím rời), nhưng #qzKeys không hiện (display none);
       gõ "12" trong ô điền thì ô ghi "12", không có lựa chọn nào bị chọn.
     audit ở mọi màn. Ảnh ở tests/screenshots/ux21/ (bản ghép sáng/tối <tên>.jpg), chép sang docs/hinh-ux21/. */
  const OUTUX21 = OUT + "ux21/"; fs.mkdirSync(OUTUX21, { recursive: true });
  const ux21 = { problems: [], shots: [] }, UX21_SHOTS = ["may-tinh", "may-tinh-360", "dien-thoai"];
  const UX21_SRC = ["Số nào lớn nhất?", "* 9 000", "- 8 999", "- 900", "- 99", "", "Số nào bé nhất?", "* 1 005", "- 1 050", "- 1 500", "- 5 001", "",
    "Số liền sau của 999 là số nào?", "* 1 000", "- 998", "- 1 001", "- 990", "", "Đúng: Hình vuông có 4 góc vuông.", "", "5 tấn 30 kg = [5030] kg"].join("\n");
  const UX21_ID = "ux21-phim";
  const ux21Ctx = async (scheme, phone) => {
    const c = await newContext(Object.assign({ storageState: state, colorScheme: scheme }, phone ? { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 }));
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX21: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX21: " + m.text()); });
    await p.goto(BASE + "/");
    await p.evaluate(([id, src]) => { const x = Quiz.parse(src); Store.upsertBank({ id, title: "Toán 4 · phím", grade: 4, subject: "Toán", minutes: 10, questions: x.questions }); }, [UX21_ID, UX21_SRC]);
    await p.evaluate(() => Store.setSession(null)); await p.reload();
    await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    return { c, p };
  };
  // câu đang hiện: kiểu (mc|tf|fill), chữ trên các ô theo thứ tự đang hiện, ô đang chọn, ô đang focus, dòng phím (null: không có; "" khi ẩn),
  // dòng phím đứng ngay sau .opts, chữ nút chính, có .fb, tiến độ
  const qNow = (p) => p.evaluate(() => {
    const f = (e) => (e ? e.textContent.replace(/\s+/g, " ").trim() : ""), ops = [...document.querySelectorAll(".opts .opt")], k = document.querySelector("#qzKeys");
    return { type: document.querySelector("#qzFill") ? "fill" : ops.length === 2 ? "tf" : ops.length ? "mc" : "?", q: f(document.querySelector(".qcard .qtext")),
      ops: ops.map((o) => f(o.lastElementChild)), sel: ops.findIndex((o) => o.classList.contains("sel")), focus: ops.indexOf(document.activeElement),
      keys: k ? (k.checkVisibility() ? f(k) : "") : null, keysAfterOpts: !!k && !!k.previousElementSibling && k.previousElementSibling.matches(".opts"),
      go: f(document.querySelector("#qzGo")), fb: f(document.querySelector("#qzFb .fb")), prog: f(document.querySelector("#qzProg")), fill: (document.querySelector("#qzFill") || {}).value,
      fillFocus: document.activeElement === document.querySelector("#qzFill") };
  });
  const RIGHT = { "Số nào lớn nhất?": "9 000", "Số nào bé nhất?": "1 005", "Số liền sau của 999 là số nào?": "1 000", "Hình vuông có 4 góc vuông.": "Đúng" };
  // mở đề từ Hôm nay (màn kết quả cũng ở #/quiz/<mã>: goto cùng địa chỉ không vẽ lại), chọn cách làm
  const open21 = async (p, mode) => { await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); await p.goto(BASE + "/#/quiz/" + UX21_ID); await p.waitForSelector(mode); await p.click(mode); await p.waitForSelector(".qcard"); };
  const key21 = async (p, k) => { await p.keyboard.press(k); await p.waitForTimeout(60); };
  // tới câu kiểu type bằng chuột ("Bỏ qua"; ở màn "Xem lại bài làm" thì "Làm tiếp N câu"), không gõ phím
  const toType = async (p, type) => {
    for (let n = 0; n < 12; n++) {
      if (await p.$("#qzMore")) await p.click("#qzMore");
      else if ((await p.$("#qzGo")) && (await qNow(p)).type === type) return true;
      else if (await p.$("#qzSkip")) await p.click("#qzSkip");
      else return false;
      await p.waitForTimeout(60);
    }
    return false;
  };
  // đi hết đề chỉ bằng phím: trắc nghiệm phím số của đáp án đúng, câu điền gõ đáp án; ôn luyện Enter hai lần, làm như thi một lần
  const keyRun = async (p, exam, tag) => {
    for (let n = 0; n < 5; n++) {
      const s = await qNow(p);
      if (s.type === "fill") { await p.waitForFunction(() => document.activeElement === document.querySelector("#qzFill")); await p.keyboard.type("5030"); }
      else { const i = s.ops.indexOf(RIGHT[s.q]); if (i < 0) { ux21.problems.push(`UX21 · ${tag}: không nhận ra câu “${s.q}”`); return; } await key21(p, String(i + 1)); }
      await key21(p, "Enter");
      if (!exam) await key21(p, "Enter");
    }
    await p.waitForSelector(exam ? "#qzRecap" : ".score");
  };
  for (const scheme of ["light", "dark"]) {
    const r = (ux21[scheme] = {});
    const { c, p } = await ux21Ctx(scheme, false);
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux21.problems.push(`UX21 · ${scheme} · ${label}: ${x}`));
    // col: chỉ chụp cột app (rộng 760px quanh cột 720px, từ đầu trang tới dưới hàng nút), để ảnh máy tính đọc được chữ khi ghép
    const snap = async (n, col) => {
      const clip = col ? await p.evaluate(() => ({ x: (innerWidth - 760) / 2, y: 0, width: 760, height: Math.ceil(document.querySelector(".qcard").closest(".stack").getBoundingClientRect().bottom + scrollY + 24) })) : null;
      await p.screenshot(Object.assign({ path: `${OUTUX21}${n}-${scheme}.png` }, clip ? { clip } : { fullPage: true })); ux21.shots.push(`${n}-${scheme}`);
    };
    await open21(p, "#qPractice");
    r.start = await qNow(p);
    // tới câu trắc nghiệm 4 lựa chọn đầu tiên, không gõ phím: bấm "Bỏ qua" bằng chuột
    await toType(p, "mc");
    r.mc0 = await qNow(p);
    await key21(p, "2"); r.k2 = await qNow(p);
    await check("câu trắc nghiệm, đã gõ phím 2"); await snap("may-tinh", true);
    await key21(p, "c"); r.kc = await qNow(p);
    await key21(p, "9"); await key21(p, "x"); r.k9 = await qNow(p);
    await p.click("#qzExit"); await p.waitForSelector("#qzNo"); await p.evaluate(() => document.activeElement.blur());
    await key21(p, "1"); r.dlg = await qNow(p); r.dlgOpen = !!(await p.$("#qzFb .confirm"));
    await p.click("#qzNo");
    // thu cửa sổ về 360px (vẫn không cảm ứng): dòng phím vừa khung
    await p.setViewportSize({ width: 360, height: 740 });
    await check("câu trắc nghiệm có dòng phím, cửa sổ 360px"); await snap("may-tinh-360");
    await p.setViewportSize({ width: 1366, height: 768 });
    // sau Kiểm tra không còn dòng phím (UX18b, X91); câu sau có lại dòng phím (đã gõ phím trong lần mở trang này)
    await key21(p, "Enter"); r.checked = await qNow(p);
    await key21(p, "1"); r.after1 = await qNow(p);
    await check("câu trắc nghiệm đã Kiểm tra");
    await key21(p, "Enter"); r.next = await qNow(p);
    // các câu còn lại của lượt: đúng/sai, câu điền; rồi tới màn "Xem lại bài làm" (đã bỏ qua câu đầu) hay kết quả
    r.seen = {};
    for (let n = 0; n < 12 && !(await p.$(".score")); n++) {
      if (await p.$("#qzMore")) { await p.click("#qzMore"); await p.waitForTimeout(60); continue; }
      const s = await qNow(p);
      if (s.type === "tf") { r.seen.tf = s; await key21(p, "Enter"); r.seen.tfEmpty = await qNow(p); await key21(p, "b"); r.seen.tfB = await qNow(p); await key21(p, "a"); }
      else if (s.type === "fill") {
        await p.waitForFunction(() => document.activeElement === document.querySelector("#qzFill"));
        r.seen.fill = s; await p.keyboard.type("50a3"); r.seen.fillTyped = await qNow(p);
        await p.fill("#qzFill", ""); await p.keyboard.type("5030");
      } else { const i = s.ops.indexOf(RIGHT[s.q]); if (i < 0) break; await key21(p, String(i + 1)); }
      await key21(p, "Enter"); await key21(p, "Enter");
    }
    r.endScreen = (await p.$(".score")) ? "score" : "?";
    // một lượt nữa, chỉ bằng phím: ôn luyện (đúng hết), rồi (sáng) làm như thi
    await open21(p, "#qPractice");
    await keyRun(p, false, scheme + " ôn luyện");
    r.score = await p.$eval(".score", (e) => e.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
    await check("màn kết quả");
    if (scheme === "light") {
      await open21(p, "#qExam");
      r.examFirst = (await qNow(p)).prog;
      await keyRun(p, true, "làm như thi");
      await key21(p, "1"); await key21(p, "Enter"); r.examRecap = !!(await p.$("#qzRecap")) && !(await p.$("#qzFb .confirm"));
      await endRecap(p); await p.waitForSelector(".score");
      r.examScore = await p.$eval(".score", (e) => e.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
    }
    await c.close();
    // điện thoại 360px
    const ph = await ux21Ctx(scheme, true), pp = ph.p;
    const pcheck = async (label) => (await pp.evaluate(audit)).forEach((x) => ux21.problems.push(`UX21 · ${scheme} · điện thoại · ${label}: ${x}`));
    r.coarse = await pp.evaluate(() => matchMedia("(hover: none) and (pointer: coarse)").matches);
    await open21(pp, "#qPractice");
    await toType(pp, "mc");
    await key21(pp, "2"); r.phone = await qNow(pp);
    await pcheck("câu trắc nghiệm, đã gõ phím 2");
    await pp.screenshot({ path: `${OUTUX21}dien-thoai-${scheme}.png`, fullPage: true }); ux21.shots.push(`dien-thoai-${scheme}`);
    await pp.click("#qzGo"); await pp.click("#qzGo");
    if (await toType(pp, "fill")) { await pp.waitForFunction(() => document.activeElement === document.querySelector("#qzFill")); await pp.keyboard.type("12"); r.phoneFill = await qNow(pp); }
    await pcheck("câu điền");
    await ph.c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux21/<tên>.jpg); ảnh máy tính là cột app 760px
    const gp = await browser.newPage({ viewport: { width: 1552, height: 400 }, deviceScaleFactor: 1 });
    for (const n of UX21_SHOTS) {
      if (!ux21.shots.includes(n + "-light") || !ux21.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX21}${n}-${sc}.png`).toString("base64"), w = n === "may-tinh" ? 760 : 360;
      await gp.setViewportSize({ width: 2 * w + 32, height: 400 });
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="${w}"><img src="${img("dark")}" width="${w}"></body>`);
      await gp.screenshot({ path: `${OUTUX21}${n}.jpg`, fullPage: true, type: "jpeg", quality: 75 });
    }
    await gp.close();
  }
  console.log("UX21:", JSON.stringify(ux21.light), "dark:", JSON.stringify(ux21.dark), "problems:", ux21.problems);
  const ux21OK = !ux21.problems.length && UX21_SHOTS.every((n) => ux21.shots.includes(n + "-light") && ux21.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux21[sc], HINT4 = "Phím 1–4 chọn đáp án, Enter để tiếp", S = r.seen || {};
    return r.mc0.type === "mc" && r.mc0.keys === "" && r.mc0.sel === -1
      && r.k2.sel === 1 && r.k2.focus === 1 && r.k2.keys === HINT4 && r.k2.keysAfterOpts
      && r.kc.sel === 2 && r.kc.focus === 2 && r.k9.sel === 2
      && r.dlgOpen && r.dlg.sel === 2
      && r.checked.sel === 2 && r.checked.go !== "Kiểm tra" && !!r.checked.fb && r.after1.sel === 2 && r.after1.go === r.checked.go
      && r.checked.keys === null && r.after1.keys === null
      && r.next.prog !== r.checked.prog && r.next.keys === (r.next.type === "mc" ? HINT4 : r.next.type === "tf" ? "Phím 1–2 chọn đáp án, Enter để tiếp" : null)
      && S.tf && S.tfEmpty.sel === -1 && /^Bạn trả lời trước/.test(S.tfEmpty.fb) && S.tfEmpty.go === "Kiểm tra" && S.tf.keys === "Phím 1–2 chọn đáp án, Enter để tiếp" && S.tfB.sel === 1 && S.tfB.ops[1] === "Sai"
      && S.fill && S.fill.keys === null && S.fill.fillFocus && S.fillTyped.fill === "50a3" && S.fillTyped.sel === -1
      && r.endScreen === "score"
      && r.score === "10/10"
      && (sc !== "light" || (r.examFirst === "Câu 1/5" && r.examRecap && r.examScore === "10/10"))
      && r.coarse && r.phone.sel === 1 && r.phone.keys === "" && !!r.phoneFill && r.phoneFill.fill === "12" && r.phoneFill.sel === -1;
  });
  step("icons instead of emoji, sentence-case labels, dark main card, Unit N (UX26)");
  /* Phiên UX26 (docs/CAI-TIEN-UX-4X.md, mục UX26; X80–X82, X87; khung P1, P1b): 360 × 740 sáng và tối, bản lưu trên máy, lịch mặc định,
     ngày 5/4/2027 19:30 (kì của bài chính: cuối năm lớp 4, còn 28 ngày: xa thi, thẻ là chủ đề; ở cuối năm mỗi Unit có 10 câu, ở cuối kì I
     chỉ 6–8 câu nên từ Phiên UX29 không đứng đầu gợi ý). Con lớp 4 "Sơn" (con của Mẹ Bin) tạo trong
     bước, có lượt "Ôn chủ đề" (chủ đề đầu tiên của cuối năm) của mọi môn trừ Tiếng Anh, chia vào ba ngày 2, 3, 4/4: chuỗi 3 ngày liền, có
     huy hiệu "Chuỗi 3 ngày" (chưa ghi ở ontap_badges_v1 nên có lời chúc mừng #newBadge), môn chưa ôn chủ đề là Tiếng Anh nên bài chính là
     "Tiếng Anh · Unit 11 · My Home". Mong đợi:
     - Hôm nay: chữ trong #view không có emoji (Emoji_Presentation, U+FE0F) ngoài hình đại diện (.av) và lời chào (h2 "Chào Sơn! …");
       #today h1 là "Tiếng Anh · Unit 11 · My Home" với khoảng trắng không ngắt sau "Unit" (nb, X87) và trước "·";
     - .fire có một svg 24 × 24, màu --sun; mỗi .bdg-ic có một svg 24 × 24, màu --muted (hai mục tiêu: "Hết bài ôn …", "Chuỗi 7 ngày");
       chip "Đã có" .badge.on có svg 16 × 16 cùng màu chữ của chip; #newBadge mở đầu bằng svg 20 × 20, chữ "Bạn vừa nhận huy hiệu “Chuỗi 3
       ngày”!";
     - mọi .label của Hôm nay, màn mở đề: text-transform none, 14px, đậm 600, letter-spacing normal; .label ngoài .hero màu --muted;
     - #today (và .hero của màn mở đề "Toán 4 · Cuối kì I · Đề 1"): sáng nền --brand rgb(9, 76, 91), chữ trắng, không viền (box-shadow
       trong suốt); tối nền --brand-soft rgb(20, 53, 58), chữ --ink, viền 1px --brand (box-shadow inset 1px), nhãn .label màu --brand, nút
       viền #todayOther/… (nếu có .btn.ghost) viền --brand; nút chính vàng (--sun) ở cả hai chế độ;
     audit ở mọi màn. Ảnh 360px sáng/tối ở tests/screenshots/ux26/ (bản ghép <tên>.jpg), chép sang docs/hinh-ux26/. */
  const OUTUX26 = OUT + "ux26/"; fs.mkdirSync(OUTUX26, { recursive: true });
  const ux26 = { problems: [], shots: [] }, UX26_SHOTS = ["hom-nay", "chuoi-huy-hieu", "mo-de"];
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UX26: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX26: " + m.text()); });
    const r = (ux26[scheme] = {});
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => ux26.problems.push(`UX26 · ${scheme} · ${label}: ${x}`));
    const snap = async (n, sel) => {
      await p.evaluate(() => { scrollTo(0, 0); const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await pinTabs(p, true);
      if (sel) { // vùng từ phần tử đầu đến hết phần tử cuối của sel (chuỗi ngày, huy hiệu)
        const box = await p.evaluate((sel) => { const l = [...document.querySelectorAll(sel)].map((e) => e.getBoundingClientRect()), y = Math.min(...l.map((b) => b.top)) + scrollY;
          return { x: 0, y: Math.max(0, y - 12), width: innerWidth, height: Math.max(...l.map((b) => b.bottom)) + scrollY - y + 24 }; }, sel);
        await p.screenshot({ path: `${OUTUX26}${n}-${scheme}.png`, fullPage: true, clip: box });
      } else await p.screenshot({ path: `${OUTUX26}${n}-${scheme}.png`, fullPage: true });
      await pinTabs(p, false); ux26.shots.push(`${n}-${scheme}`);
    };
    // màu của một token (chuỗi rgb như getComputedStyle trả về)
    const tok = (names) => p.evaluate((names) => Object.fromEntries(names.map((n) => { const d = document.createElement("i"); d.style.color = `var(--${n})`; document.body.appendChild(d);
      const v = getComputedStyle(d).color; d.remove(); return [n, v]; })), names);
    // emoji trong chữ của #view, trừ hình đại diện (.av, img) và lời chào (h2 "Chào …")
    const emoji = () => p.evaluate(() => {
      const re = /\p{Emoji_Presentation}|️/u, out = [], w = document.createTreeWalker(document.querySelector("#view"), NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const el = n.parentElement;
        if (el.closest(".av") || (el.closest("h2") && /^Chào /.test(el.closest("h2").textContent.trim()))) continue;
        if (re.test(n.textContent) && el.checkVisibility()) out.push(n.textContent.trim().slice(0, 40));
      }
      return out;
    });
    const labels = () => p.$$eval("#view .label", (l) => l.filter((e) => e.checkVisibility()).map((e) => { const cs = getComputedStyle(e);
      return { t: e.textContent.replace(/\s+/g, " ").trim(), tt: cs.textTransform, fs: cs.fontSize, fw: cs.fontWeight, ls: cs.letterSpacing, color: cs.color, hero: !!e.closest(".hero") }; }));
    const hero = (sel) => p.$eval(sel, (x) => { const cs = getComputedStyle(x), g = (e) => (e ? getComputedStyle(e) : null), main = x.querySelector(".btn.main"), ghost = x.querySelector(".btn.ghost");
      return { bg: cs.backgroundColor, color: cs.color, shadow: cs.boxShadow, label: g(x.querySelector(".label")).color, main: main ? g(main).backgroundColor : "",
        ghost: ghost ? g(ghost).borderTopColor + "|" + g(ghost.querySelector("svg") || ghost).color : "" }; });
    const icons = () => p.evaluate(() => {
      const sz = (e) => (e ? Math.round(e.getBoundingClientRect().width) + "x" + Math.round(e.getBoundingClientRect().height) : ""), col = (e) => (e ? getComputedStyle(e).color : "");
      const fire = document.querySelectorAll(".fire svg"), nb = document.querySelector("#newBadge");
      return { fire: [...fire].map((e) => sz(e) + "|" + col(e)), bdg: [...document.querySelectorAll(".bdg")].map((b) => { const s = b.querySelectorAll(".bdg-ic svg");
          return b.querySelector(".bdg-top b").textContent.replace(/\s+/g, " ").trim() + "|" + s.length + "|" + sz(s[0]) + "|" + col(s[0]); }),
        got: [...document.querySelectorAll(".badge.on")].map((b) => { const s = b.querySelector("svg"); return b.textContent.replace(/\s+/g, " ").trim() + "|" + sz(s) + "|" + (col(s) === col(b)); }),
        news: nb ? { first: nb.firstElementChild ? nb.firstElementChild.tagName.toLowerCase() + "|" + sz(nb.firstElementChild) : "", text: nb.textContent.replace(/\s+/g, " ").trim() } : null };
    });
    await p.clock.install({ time: new Date("2027-04-05T19:30:00") });
    await p.goto(BASE + "/");
    const kid = await p.evaluate(async (mom) => {
      const son = await Store.createUser({ role: "student", name: "Sơn", pin: "2626", grade: 4, className: "4A1", avatar: "🐸", parentIds: [mom] });
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)); // lịch mặc định
      // một lượt "Ôn chủ đề" (chủ đề đầu tiên của cuối năm) cho mỗi môn lớp 4 trừ Tiếng Anh, chia vào 2, 3, 4/4
      const T = window.ONTAP_SEED_TOPICS, subj = (f) => (window.ONTAP_SEED_BANKS.find((b) => b.file === f) || {}).subject;
      const done = Object.keys(T).filter((f) => /^4-/.test(f) && f !== "4-ta.js" && subj(f) && T[f].some((x) => /ck2/.test(x[2])));
      done.forEach((f, i) => { const [t, n] = T[f].find((x) => /ck2/.test(x[2])), code = f.slice(2, -3);
        d.results.push({ id: "ux26-" + code, userId: son.id, source: "bank", refId: ("chu-de:4:" + code + ":" + t).slice(0, 80), subject: subj(f), label: `${subj(f)} 4 · Ôn chủ đề · ${t}`,
          mode: "practice", r: Math.min(n, 10), t: Math.min(n, 10), s: 300, at: new Date(2027, 3, 2 + (i % 3), 19, 0).toISOString(), wrongTopics: [] }); });
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1", "ontap_resume_v1"].forEach((k) => localStorage.removeItem(k));
      return { id: son.id, done: done.length, topic: (window.ONTAP_SEED_TOPICS["4-ta.js"].find((x) => /^Unit/.test(x[0]) && /ck2/.test(x[2])) || [""])[0] };
    }, ids["Mẹ Bin"]);
    r.kid = kid;
    await p.evaluate(() => Store.setSession(null)); await p.goto(BASE + "/"); await p.reload();
    await p.click(`.tile[data-u="${kid.id}"]`); await p.fill("#pinIn", "2626"); await p.waitForSelector("#today"); await p.waitForTimeout(200);
    r.tok = await tok(["brand", "brand-soft", "on-brand", "ink", "muted", "sun"]);
    r.h1 = await p.$eval("#today h1", (e) => e.textContent);
    r.emoji = await emoji(); r.icons = await icons(); r.labels = await labels(); r.today = await hero("#today");
    await check("Hôm nay"); await snap("hom-nay"); await snap("chuoi-huy-hieu", "#streak, #badges");
    await p.reload(); await p.waitForSelector("#today"); r.newAgain = !!(await p.$("#newBadge")); // lần mở sau không còn lời chúc mừng
    // màn mở đề
    await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await p.waitForSelector("#qPractice"); await p.waitForTimeout(150);
    r.open = await hero(".hero"); r.openLabels = await labels(); r.openEmoji = await emoji();
    await check("màn mở đề"); await snap("mo-de");
    // chủ đề Tiếng Anh ở màn "Ôn chủ đề" (tiêu đề tiếng Anh)
    await p.goto(BASE + "/#/chu-de/4/ta/" + encodeURIComponent(kid.topic)); await p.waitForSelector("#qPractice"); await p.waitForTimeout(150);
    r.topicH1 = await p.$eval(".hero h1", (e) => e.textContent);
    await check("màn mở đề, Ôn chủ đề Tiếng Anh");
    await c.close();
  }
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux26/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX26_SHOTS) {
      if (!ux26.shots.includes(n + "-light") || !ux26.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX26}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX26}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  console.log("UX26:", JSON.stringify(ux26.light), "dark:", JSON.stringify(ux26.dark), "problems:", ux26.problems);
  const ux26OK = !ux26.problems.length && UX26_SHOTS.every((n) => ux26.shots.includes(n + "-light") && ux26.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = ux26[sc], T = r.tok, dark = sc === "dark", NB = " ";
    const lab = (l) => l.length > 0 && l.every((x) => x.tt === "none" && x.fs === "14px" && x.fw === "600" && x.ls === "normal" && (x.hero || x.color === T.muted));
    // thẻ chính: sáng nền brand chữ on-brand không viền; tối nền brand-soft chữ ink viền 1px brand, nhãn brand; nút chính vàng
    const card = (h, main) => (main ? h.main === T.sun : !h.main) && (dark ? h.bg === T["brand-soft"] && h.color === T.ink && h.shadow === `${T.brand} 0px 0px 0px 1px inset` && h.label === T.brand
        && (!h.ghost || h.ghost === `${T.brand}|${T.brand}`)
      : h.bg === T.brand && h.bg === "rgb(9, 76, 91)" && h.color === T["on-brand"] && /^rgba\(0, 0, 0, 0\)/.test(h.shadow) && (!h.ghost || h.ghost.startsWith(T["on-brand"] + "|")));
    return r.kid.done >= 3 && r.kid.topic === "Unit 11 · My Home"
      && r.h1 === `Tiếng Anh${NB}· Unit${NB}11${NB}· My Home` && r.topicH1.includes(`Unit${NB}11${NB}· My Home`)
      && !r.emoji.length && !r.openEmoji.length
      && r.icons.fire.length === 1 && r.icons.fire[0] === `24x24|${T.sun}`
      && r.icons.bdg.length === 2 && r.icons.bdg.every((x) => x.endsWith(`|1|24x24|${T.muted}`)) && /^Hết bài ôn · Kiểm tra cuối năm học\|/.test(r.icons.bdg[0]) && /^Chuỗi 7 ngày\|/.test(r.icons.bdg[1])
      && JSON.stringify(r.icons.got) === JSON.stringify(["Chuỗi 3 ngày|16x16|true"])
      && !!r.icons.news && r.icons.news.first === "svg|20x20" && r.icons.news.text === "Bạn vừa nhận huy hiệu “Chuỗi 3 ngày”!" && !r.newAgain
      && lab(r.labels) && r.labels.some((x) => x.t === "Hôm nay ôn gì?" && x.hero) && r.labels.some((x) => x.t === "Huy hiệu" && !x.hero)
      && lab(r.openLabels) && card(r.today, true) && card(r.open, false);
  });

  step("theme: petrol palette, light by default, theme switch (UI3)");
  /* Màu Cổ vịt, giao diện sáng mặc định, thẻ "Giao diện" ở trang Tài khoản (chủ app chọn 11/12/2026; PD, docs/TINH-NANG.md mục 9.22).
     Context riêng không có init script "auto" của newContext (rawTheme), máy đang ở chế độ tối (colorScheme dark):
     - lần đầu mở: <html data-theme="light">, nền --bg #f4f1ea, hai thẻ <meta name="theme-color"> #f4f1ea, chưa ghi ontap_theme_v1;
     - Tài khoản của học sinh mới (bản lưu trên máy): #thBox có ba nút "Sáng" (đang chọn), "Tối", "Theo máy"; chạm "Tối": data-theme dark,
       nền #0f1516, hai meta #0f1516, ontap_theme_v1 "dark"; tải lại vẫn tối; bài ôn trong khung (l4-giua-ki-1) có data-theme dark (js/bridge.js);
     - chạm "Theo máy": không có data-theme; máy tối thì nền tối, chuyển máy sang sáng (emulateMedia) thì nền sáng; meta sáng, tối như ở index.html;
     - chạm "Sáng": data-theme light dù máy tối; thẻ bài chính (#today.hero) nền --brand #094c5b;
     - audit ở trang Tài khoản sáng và tối. Ô đang chọn --acc cùng --pick của 4 bài ôn: bước "answer colors" (pickOK). */
  const theme = { problems: [] };
  {
    const c = await newContext({ rawTheme: true, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: "dark" });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror UI3: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UI3: " + m.text()); });
    const st = () => p.evaluate(() => ({ th: document.documentElement.getAttribute("data-theme"), bg: getComputedStyle(document.body).backgroundColor,
      meta: [...document.querySelectorAll('meta[name="theme-color"]')].map((m) => m.content).join(","), key: localStorage.getItem("ontap_theme_v1") }));
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => theme.problems.push(`UI3 · ${label}: ${x}`));
    await p.goto(BASE + "/"); await p.waitForFunction(() => window.Store);
    theme.first = await st();
    const kid = await p.evaluate(async () => { Store.setup({ schoolName: "Nhà Mơ" }); await Store.createUser({ role: "admin", name: "Mẹ Mơ", pin: "1234" });
      return (await Store.createUser({ role: "student", name: "Mơ", pin: "1111", grade: 4, className: "4A" })).id; });
    await p.evaluate((id) => Store.setSession(id), kid);
    await p.goto(BASE + "/#/account"); await p.reload(); await p.waitForSelector("#thBox");
    theme.btns = await p.$$eval("#thBox [data-th]", (b) => b.map((x) => x.textContent + (x.getAttribute("aria-pressed") === "true" ? "*" : "")).join(","));
    await check("Tài khoản, sáng");
    await p.click('[data-th="dark"]'); theme.dark = await st();
    await check("Tài khoản, tối");
    await p.reload(); await p.waitForSelector("#thBox"); theme.darkReload = await st();
    await p.goto(BASE + "/#/play/l4-giua-ki-1"); await p.waitForSelector("iframe");
    const fr = await (await p.$("iframe")).contentFrame(); await fr.waitForLoadState();
    theme.frame = await fr.evaluate(() => document.documentElement.getAttribute("data-theme"));
    await p.goto(BASE + "/#/account"); await p.waitForSelector("#thBox");
    await p.click('[data-th="auto"]'); theme.autoDark = await st();
    await p.emulateMedia({ colorScheme: "light" }); theme.autoLight = await st();
    await p.emulateMedia({ colorScheme: "dark" }); await p.click('[data-th="light"]'); theme.light = await st();
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today");
    theme.hero = await p.$eval("#today", (x) => getComputedStyle(x).backgroundColor);
    await c.close();
  }
  console.log("UI3:", JSON.stringify(theme));
  const L3 = "rgb(244, 241, 234)", D3 = "rgb(15, 21, 22)";
  const themeOK = !theme.problems.length && theme.first.th === "light" && theme.first.bg === L3 && theme.first.meta === "#f4f1ea,#f4f1ea" && !theme.first.key
    && theme.btns === "Sáng*,Tối,Theo máy"
    && theme.dark.th === "dark" && theme.dark.bg === D3 && theme.dark.meta === "#0f1516,#0f1516" && theme.dark.key === "dark"
    && theme.darkReload.th === "dark" && theme.darkReload.bg === D3 && theme.frame === "dark"
    && theme.autoDark.th === null && theme.autoDark.bg === D3 && theme.autoDark.meta === "#f4f1ea,#0f1516" && theme.autoDark.key === "auto"
    && theme.autoLight.bg === L3
    && theme.light.th === "light" && theme.light.bg === L3 && theme.light.key === "light"
    && theme.hero === "rgb(9, 76, 91)";

  step("seal loader: opening the app, a test, a lesson (UI3)");
  /* Màn chờ hải cẩu (chủ app yêu cầu 11/12/2026; PD, docs/TINH-NANG.md mục 9.22). Mỗi chế độ sáng, tối một context 360×740 chặn service
     worker (page.route mới chặn được), giữ tạm js/app.js, file câu hỏi, trang bài ôn để thấy màn chờ:
     - mở app khi js/app.js chưa tải xong: #bootLoad (role status, chữ "Đang mở OnUp…", có hình .sl), .foot ẩn; hiện dần sau 0,3 giây
       (animation sl-in, trễ 0.3s: chờ ngắn hơn thì không nháy), 0,7 giây sau thấy rõ (opacity 1); app vẽ xong thì không còn #bootLoad;
     - mở đề Toán 4 khi file câu hỏi chưa tải xong: #qLoad có .seal-load "Đang tải đề…", hình giống hệt #bootLoad; máy giảm chuyển động
       (reducedMotion reduce) thì bóng đứng yên (animation-name none), máy thường sl-ball; tải xong thì vào màn mở đề (#qPractice);
     - đề Tiếng Anh 4: "Loading the test…", khung có lang="en";
     - mở bài ôn l4-giua-ki-1 khi trang bài ôn chưa tải xong: #playLoad "Đang mở bộ ôn…" phủ đúng khung, không nhận chạm (pointer-events
       none); khung tải xong thì bỏ #playLoad;
     - audit ở ba màn chờ; ảnh tests/screenshots/360/man-cho-<sáng|tối>-<app|de|bai-on>.png. */
  const seal = { problems: [] }; fs.mkdirSync(OUT + "360/", { recursive: true });
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme, serviceWorkers: "block" });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror seal: " + e.message));
    const hold = async (re) => { let open, done = Promise.resolve(); const gate = new Promise((ok) => { open = ok; });
      const h = (r) => (done = gate.then(() => r.continue()).catch(() => {})); await p.route(re, h);
      return async () => { open(); await done; await p.unroute(re, h); }; }; // giữ request tới khi gọi hàm trả về
    const look = (sel) => p.$eval(sel, (x) => ({ op: getComputedStyle(x).opacity, anim: getComputedStyle(x).animationName + " " + getComputedStyle(x).animationDelay, role: x.getAttribute("role"), txt: x.textContent.trim(), sl: (x.querySelector(".sl") || {}).outerHTML || "",
      ball: getComputedStyle(x.querySelector(".sl-ball")).animationName, pe: getComputedStyle(x).pointerEvents, lang: (x.closest("[lang]") || {}).lang || "" }));
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => seal.problems.push(`seal ${scheme} · ${label}: ${x}`));
    const shot = (n) => p.screenshot({ path: OUT + `360/man-cho-${scheme === "light" ? "sang" : "toi"}-${n}.png` });
    const r = (seal[scheme] = {});
    let open = await hold(/\/js\/app\.js$/);
    await p.goto(BASE + "/", { waitUntil: "commit" }); await p.waitForSelector("#bootLoad");
    r.boot0 = await look("#bootLoad"); await p.waitForTimeout(700); r.boot = await look("#bootLoad");
    r.foot = await p.$eval(".foot", (x) => x.hidden); await check("mở app"); await shot("app");
    await open(); await p.waitForFunction(() => window.Store && !document.querySelector("#bootLoad")); await p.waitForLoadState("load");
    const ids = await p.evaluate(async () => { Store.setup({ schoolName: "Nhà Sò" }); await Store.createUser({ role: "admin", name: "Mẹ Sò", pin: "1234" });
      const kid = (await Store.createUser({ role: "student", name: "Sò", pin: "1111", grade: 4, className: "4A" })).id; Store.setSession(kid);
      const ta = Store.banks(4).find((b) => b.seed && b.subject === "Tiếng Anh" && !b.pool); return { kid, ta: ta.id, taFile: ta.file }; });
    open = await hold(/\/data\/banks\/4-toan\.js$/);
    await p.evaluate(() => { location.hash = "#/quiz/toan4-ck1-de1"; }); await p.waitForSelector("#qLoad .seal-load"); await p.waitForTimeout(700);
    r.quiz = await look("#qLoad .seal-load"); await check("tải đề"); await shot("de");
    await p.emulateMedia({ reducedMotion: "reduce" }); r.still = (await look("#qLoad .seal-load")).ball; await p.emulateMedia({ reducedMotion: "no-preference" });
    await open(); await p.waitForSelector("#qPractice");
    open = await hold(new RegExp("/" + ids.taFile.replace(/[.]/g, "\\.") + "$"));
    await p.evaluate((id) => { location.hash = "#/quiz/" + id; }, ids.ta); await p.waitForSelector("#qLoad .seal-load"); await p.waitForTimeout(700);
    r.en = await look("#qLoad .seal-load"); await open(); await p.waitForSelector("#qPractice");
    open = await hold(/\/modules\/l4-giua-ki-1\/index\.html/);
    await p.evaluate(() => { location.hash = "#/play/l4-giua-ki-1"; }); await p.waitForSelector("#playLoad"); await p.waitForTimeout(700);
    r.play = await look("#playLoad");
    r.cover = await p.evaluate(() => { const a = document.querySelector("#playLoad").getBoundingClientRect(), b = document.querySelector("#playerFrame").getBoundingClientRect();
      return Math.abs(a.top - b.top) <= 2 && Math.abs(a.left - b.left) <= 2 && Math.abs(a.width - b.width) <= 3 && Math.abs(a.height - b.height) <= 3; });
    await check("mở bài ôn"); await shot("bai-on");
    await open(); await p.waitForSelector("#playLoad", { state: "detached" });
    r.played = !!(await (await (await p.$("#playerFrame")).contentFrame()).$("body"));
    await c.close();
  }
  console.log("seal:", JSON.stringify(seal, (k, v) => (k === "sl" ? (v ? v.length : 0) : v)));
  const sealOK = !seal.problems.length && ["light", "dark"].every((sc) => { const r = seal[sc];
    return r.boot0.anim === "sl-in 0.3s" && r.boot.op === "1" && r.boot.role === "status" && r.boot.txt === "Đang mở OnUp…" && r.boot.sl.length > 1000 && r.boot.ball === "sl-ball" && r.foot
      && r.quiz.op === "1" && r.quiz.txt === "Đang tải đề…" && r.quiz.sl === r.boot.sl && r.quiz.ball === "sl-ball" && r.still === "none"
      && r.en.txt === "Loading the test…" && r.en.lang === "en" && r.en.sl === r.boot.sl
      && r.play.op === "1" && r.play.txt === "Đang mở bộ ôn…" && r.play.pe === "none" && r.cover && r.played; });

  step("logo in the top bar: blocks with a cap, tagline before choosing a learner (Logo)");
  /* Logo Khối ghép có mũ (chủ app chốt 14/12/2026; Figma file OnUp, trang “🎨 Branding · OnUp”, khung “08 · Dùng trong app”; docs/TINH-NANG.md
     mục 9.18). Mỗi chế độ sáng, tối một context 360×740 từ dữ liệu của các bước trên (state):
     - “Ai đang học?” (chưa chọn người học): a.brand của thanh trên (aria-label “OnUp - Ôn luyện mỗi ngày, về trang chính”, cao ≥ 44px) có
       svg.logo (aria-hidden, không nhận focus) cao 40px, rộng 40 × 1044/580,5 ≈ 72px; phần .lg-ink tô --brand, phần .lg-sun tô --sun (đọc token
       trong trang: tối tự đổi, không có quy tắc riêng); sau đó khẩu hiệu .brand-sub.tagline “Ôn luyện mỗi ngày”, vạch trái 1px --line; cả hàng
       nằm trong màn hình; thanh trên cao 70px; <title> “OnUp - Ôn luyện mỗi ngày”;
     - Bin vào (Hôm nay, #who có hình đại diện .av): chỉ còn logo (.tagline không hiện), thanh trên vẫn cao 70px;
     - admin.html (bản lưu trên máy: chỉ báo #noCloud): logo như trên, .brand-sub “Trang admin” không có lớp tagline; gắn tạm một .av vào #who
       thì “Trang admin” vẫn hiện (luôn hiện, khác khẩu hiệu);
     - audit ở ba màn (cờ logoOK); ảnh tests/screenshots/360/logo-<sang|toi>-<dang-nhap|hom-nay|admin>.png (phần trên của sáu ảnh ghép thành docs/hinh-logo/thanh-tren.jpg). Bản đám mây: kiểm tra “Logo:” của
       tests/supabase/cloud-e2e.js (trang admin khi chủ app đã đăng nhập, cạnh nút Đăng xuất). */
  const logo = { problems: [] };
  for (const scheme of ["light", "dark"]) {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror logo: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console logo: " + m.text()); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => logo.problems.push(`logo ${scheme} · ${label}: ${x}`));
    const shot = (n) => p.screenshot({ path: OUT + `360/logo-${scheme === "light" ? "sang" : "toi"}-${n}.png` });
    const bar = () => p.evaluate(() => {
      const box = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { w: b.width, h: b.height, right: b.right, shown: b.width > 0 && b.height > 0 }; };
      const tok = (n) => { const d = document.createElement("i"); d.style.color = `var(--${n})`; document.body.appendChild(d); const v = getComputedStyle(d).color; d.remove(); return v; };
      const a = document.querySelector(".top a.brand"), svg = a && a.querySelector("svg.logo"), sub = a && a.querySelector(".brand-sub");
      const fill = (sel) => { const e = svg && svg.querySelector(sel); return e ? getComputedStyle(e).fill : ""; };
      return { top: box(document.querySelector(".top")), brand: box(a), logo: box(svg), sub: box(sub), label: a && a.getAttribute("aria-label"),
        aria: svg ? svg.getAttribute("aria-hidden") + "," + svg.getAttribute("focusable") : "", ink: fill(".lg-ink") === tok("brand"), sun: fill(".lg-sun") === tok("sun"),
        line: !!sub && getComputedStyle(sub).borderLeft === `1px solid ${tok("line")}`, subTxt: sub ? sub.textContent : "", tagline: !!sub && sub.classList.contains("tagline"),
        av: !!document.querySelector("#who .av"), title: document.title, vw: innerWidth, sw: document.documentElement.scrollWidth };
    });
    const r = (logo[scheme] = {});
    await p.goto(BASE + "/"); await p.waitForSelector(".tile");
    r.login = await bar(); await check("Ai đang học?"); await shot("dang-nhap");
    await p.click(`.tile[data-u="${ids.Bin}"]`); await p.fill("#pinIn", PINS.Bin); await p.waitForSelector("#today");
    r.home = await bar(); await check("Hôm nay"); await shot("hom-nay");
    await p.goto(BASE + "/admin.html"); await p.waitForSelector("#noCloud");
    r.admin = await bar(); await check("trang admin"); await shot("admin");
    await p.evaluate(() => { document.querySelector("#who").innerHTML = '<span class="av" aria-hidden="true">🧭</span>'; });
    r.adminAv = await bar();
    await c.close();
  }
  console.log("logo:", JSON.stringify(logo));
  const logoOK = !logo.problems.length && ["light", "dark"].every((sc) => { const { login, home, admin, adminAv } = logo[sc];
    const mark = (x) => !!x.logo && x.logo.shown && Math.abs(x.logo.h - 40) < 0.5 && Math.abs(x.logo.w - 40 * 1044 / 580.5) < 0.5 && x.brand.h >= 44 && x.aria === "true,false"
      && x.ink && x.sun && Math.round(x.top.h) === 70 && x.brand.right <= x.vw && x.sw <= x.vw;
    return mark(login) && login.label === "OnUp - Ôn luyện mỗi ngày, về trang chính" && login.title === "OnUp - Ôn luyện mỗi ngày" && !login.av
      && login.tagline && login.sub.shown && login.subTxt === "Ôn luyện mỗi ngày" && login.line
      && mark(home) && home.av && home.tagline && !home.sub.shown
      && mark(admin) && admin.label === "OnUp - Trang admin, về danh sách tài khoản" && !admin.tagline && admin.sub.shown && admin.subTxt === "Trang admin" && admin.line
      && adminAv.av && adminAv.sub.shown; });

  step("UAT 22/12: marking kept, exam box, review shows figures (L60, L62–L65)");
  /* Phiên 9af (docs/SUA-LOI-CHAY-THU.md, nhóm AB của mục 1 và mục 2): ngày giả lập thứ ba 22/12/2026 19:30, bản lưu trên máy, 360 × 740 sáng và
     tối. Bin (lớp 4), Na (lớp 6) của các bước trước; bước tạo thêm An (lớp 9), Linh (lớp 10, chọn Vật lí, Hóa học, Sinh học, Tin học), Tú
     (lớp 12), đều là con của Mẹ Bin; lịch mặc định và một kì tự thêm "Kiểm tra 15 phút Toán" của lớp 4, không gắn bài. Mong đợi:
     - Bảng chữ (node): các khóa mới có ở hai cột, cột en không có chữ cái tiếng Việt; Quiz.parse với đề viết "A. B. C. D." báo thêm "Đổi A.,
       B., C., D. thành dấu -, riêng đáp án đúng thành dấu *.", đề thiếu lựa chọn thì không.
     - L60, "Toán 9 · Thi thử vào 10 · Đề 1" (15 câu tự luận, 7 bài), làm như thi 73 phút, nộp, chấm 5 bài: dưới nút của khối có dòng #qzMarkLater.
       Lần lượt Back, "Về trang chính", tải lại: không hỏi gì, chưa có kết quả nào; Hôm nay "Toán · Đề thi thử 1", "Bạn đã nộp bài, còn
       2/7 bài chưa chấm.", nút "Chấm tiếp còn 2 bài"; màn mở đề (sau khi tải lại) có thẻ #qResume "Chấm tiếp", bấm "Làm như thi" thì hỏi
       "Bắt đầu lại từ đầu? Phần tự chấm chưa lưu sẽ bị bỏ.". Mở lại: "… 6/7 bài", tổng tạm tính, thời gian như trước khi rời, không bật chế độ
       tập trung. Chấm đủ 7 bài mà chưa lưu: "Bạn đã chấm xong 7/7 bài, chưa lưu điểm tự chấm.". "Lưu điểm tự chấm": một kết quả "self" (điểm
       nhân 4, t = 40, s là số giây lúc nộp), không còn lượt giữ, Hôm nay không còn "Chấm tiếp".
     - "Ngữ văn 9 · Thi thử vào 10 · Đề 2" (có phần app chấm): mở lại hai lần vẫn một kết quả "exam"; bỏ qua bài 1, chấm bài 2 rồi về trang
       chính: "còn 1/2 bài chưa chấm", mở lại thì ở bài 1 (khối chấm chỉ có nút sang bài sau); "Làm lại cả đề" khi chưa lưu thì hỏi
       (#qzAgainAsk), "Thôi" giữ lượt đang chấm, đồng ý thì sang lượt mới.
     - L62: kì tự thêm có #evNone "Chưa có bài ôn cho kì này.", không có #evPractice. L63: ck1-l4, ck2-l4 (Bin), ck1-l10 (Linh), tn-thpt-2027
       (Tú) ở 360 × 740 và 390 × 844: điểm giữa link #evPractice là chính link đó (không nằm dưới thanh tab, thanh trên), đầu hộp ở dưới
       thanh trên, link đứng trên nút "Thêm vào lịch điện thoại".
     - L64: "Đề thử nghiệm" lớp 6 (đủ dạng câu, đoạn đọc, hình) và "Tiếng Anh 4 · Cuối kì I · Đề 2", ôn luyện: mỗi dạng có câu sai một phần
       (4 ý: b, d; nối cột: đổi hai cặp đầu; sắp xếp: đổi hai ô đầu; dạng khác: sai), câu đúng, câu bỏ qua. "Câu cần xem lại" và #qzPeek
       có hình, tên đoạn đọc (đóng sẵn), chữ của bốn ý, từng cặp, thứ tự đúng; dấu ✓, ✗ đúng ý, "bạn chọn …", "bạn nối …" chỉ ở chỗ sai; dòng
       tóm tắt của ba dạng đó ghi số ý đúng, không có thẻ <s>; câu bỏ trống không có dấu.
     - L65: a) thẻ của con "… · tuần này chưa ôn …"; b) con chưa có kết quả nào "Tuần sau bắt đầu nhẹ nhàng: …", có rồi thì "bắt đầu lại";
       c) câu về bài ôn IOE ở báo cáo chỉ khi khối có bài ôn đó (Bin có, An không); d) quản trị: "Đang diễn ra: …" khi kì đang thi; e) thẻ kì
       thi, chi tiết kì của Linh chỉ có môn Linh học; f) câu nối cột có nhãn "Cột trái", "Cột phải" (tiếng Anh: "Left column", "Right column"),
       lời nhắc theo tên đó; g) "Viết câu hỏi theo mẫu: …" ở Ngân hàng đề, dán đề "A. B. C. D." thì khung xem trước chỉ cách sửa.
     Màn làm đề, màn kết quả của đề Tiếng Anh không có chữ tiếng Việt; audit ở mọi màn. Ảnh sáng/tối ở tests/screenshots/9af/ (phần màn hình
     đang thấy; bản ghép <tên>.jpg), chép sang docs/hinh-9af/. */
  const OUT9AF = OUT + "9af/"; fs.mkdirSync(OUT9AF, { recursive: true });
  const uat = { problems: [], shots: [] }, UAT_SHOTS = ["cham-tiep", "mo-de", "cham-bai", "ki-thi", "ki-thi-chua-co-bai", "xem-lai-4-y", "xem-lai-hinh", "xem-lai-en", "noi-cot"];
  const UAT_PAPER = "toan9-vao10-de1", UAT_MIX = "van9-vao10-de2", UAT_TYPES = "thunghiem6-dang-cau-moi", UAT_EN = "ta4-ck1-de2";
  const ABCD_SRC = "Thủ đô của Việt Nam là gì?\nA. Huế\nB. Hà Nội\nC. Đà Nẵng\nD. Cần Thơ", ABCD_TIP = "Đổi A., B., C., D. thành dấu -, riêng đáp án đúng thành dấu *.";
  // chữ trên màn làm đề, màn kết quả của hai thứ tiếng (câu 4 ý, nối cột, sắp xếp)
  const SAY = {
    vi: { ans: "Đáp án: ", tf: ["Sai", "Đúng"], chose: " · bạn chọn ", matched: "bạn nối: ", order: "Thứ tự đúng:", yours: "Thứ tự của bạn:", ok: "Bạn làm đúng", bad: "Bạn làm chưa đúng", cols: "Cột trái|Cột phải",
      need: "Bạn nối hết các ô ở cột trái, hoặc bấm Bỏ qua nhé.", done: "Đã nối đủ. Chạm một ô ở cột trái để đổi.", ord: "Chưa đúng thứ tự · bấm để xem", blank: "Bạn trả lời: (bỏ trống) · bấm để xem",
      tf4: "Đúng 2/4 ý · được 0,25/1 điểm · bấm để xem", match: (n) => `Nối đúng ${n - 2}/${n} cặp · được ${String(Math.round((n - 2) / n * 100) / 100).replace(".", ",")}/1 điểm · bấm để xem`, psg: "Mở ra|Thu gọn" },
    en: { ans: "Answer: ", tf: ["False", "True"], chose: " · you chose ", matched: "you matched: ", order: "", yours: "", ok: "You got it right", bad: "You got it wrong", cols: "Left column|Right column",
      need: "Match all the items in the left column, or tap Skip.", done: "All matched. Tap an item in the left column to change it.", ord: "Not in the right order · tap to see", blank: "Your answer: (no answer) · tap to see",
      tf4: "2/4 correct · 0.25/1 point · tap to see", match: (n) => `${n - 2}/${n} matched · ${Math.round((n - 2) / n * 100) / 100}/1 point · tap to see`, psg: "" }
  };
  { // bảng chữ, cách đọc đề dán từ Word (node)
    const vm = require("vm"), w = {}, cx = vm.createContext({ window: w });
    vm.runInContext(fs.readFileSync(ROOT + "js/quiz.js", "utf8"), cx, { filename: "js/quiz.js" });
    const { vi, en } = w.Quiz.TXT, KEYS = ["rvSee", "rvOrd", "rvMark", "rvPicked", "rvMatched", "mtCols", "mtDone", "needMatch", "markLater", "againAsk", "appMark", "appMarkNote"];
    const words = (T) => KEYS.flatMap((k) => (typeof T[k] === "function" ? [T[k](1, 2), T[k](2, 2), T[k](1, 1)] : typeof T[k] === "string" ? [T[k]] : Object.values(T[k] || {}))).concat(T.appRestart.askMark);
    const errsOf = (src) => w.Quiz.parse(src).errors.join(" ");
    uat.txt = KEYS.every((k) => !!vi[k] && !!en[k] && typeof vi[k] === typeof en[k]) && words(en).every((x) => typeof x === "string" && x && !CHU_VIET.test(x))
      && vi.appMark === "Chấm tiếp" && vi.appMarkNote(5, 7) === "Bạn đã nộp bài, còn 2/7 bài chưa chấm." && en.appMarkNote(5, 7) === "You have finished the test. 2 of 7 parts left to mark."
      && errsOf(ABCD_SRC).endsWith(ABCD_TIP) && /chưa nhận ra dạng câu/.test(errsOf("Thủ đô của Việt Nam là gì?")) && !errsOf("Thủ đô của Việt Nam là gì?").includes("Đổi A.");
  }
  await Promise.all(["light", "dark"].map(async (scheme) => { // hai lượt độc lập, mỗi lượt một context: chạy cùng lúc cho nhanh
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.on("pageerror", (e) => errs.push("pageerror 9af: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console 9af: " + m.text()); });
    const r = (uat[scheme] = { dialogs: 0 });
    p.on("dialog", (d) => { r.dialogs++; d.accept().catch(() => {}); });
    const check = async (label) => (await p.evaluate(audit)).forEach((x) => uat.problems.push(`9af · ${scheme} · ${label}: ${x}`));
    const snap = async (n) => { // phần màn hình đang thấy, như trên điện thoại
      await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
      await p.screenshot({ path: `${OUT9AF}${n}-${scheme}.png` }); uat.shots.push(`${n}-${scheme}`);
    };
    const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, sel);
    const has = async (sel) => !!(await p.$(sel));
    const enter = async (id, hash, wait) => { await p.evaluate((id) => Store.setSession(id), id); await p.goto(BASE + "/" + hash); await p.reload(); await p.waitForSelector(wait); await p.waitForTimeout(150); };
    // chờ trang cuộn xong (hộp kì thi, câu cần xem lại cuộn mượt): vị trí cuộn không đổi trong 200 ms
    const still = async () => { for (let y = -1, n = 0; n < 4;) { const now = await p.evaluate(() => scrollY); n = now === y ? n + 1 : 0; y = now; await p.waitForTimeout(50); } };
    // lượt máy này giữ của một đề: cách làm, bài đang chấm (đếm từ 0), đã chấm/số bài
    const kept = (id) => p.evaluate((id) => { const x = (JSON.parse(localStorage.getItem("ontap_resume_v1") || "{}")[Store.sessionUser().id] || {})[id]; return x ? [x.mode, x.mark == null ? "-" : x.mark, (x.marks || []).join("/")].join("|") : ""; }, id);
    const saved = (id) => p.evaluate((id) => Store.resultsFor(Store.sessionUser().id).filter((y) => y.refId === id).map((y) => [y.mode, y.r, y.t, y.s]), id);
    // chấm bài đang hiện của #qzMark: mức cao nhất ở mọi ý, riêng ý đầu mức thấp nhất khi low; trả về tổng điểm vừa chọn
    const markPart = (low) => p.$$eval("#qzMark .rb-b", (gs, low) => gs.reduce((a, g, i) => { const b = low && i === 0 ? g.firstElementChild : g.lastElementChild; b.click(); return a + +b.dataset.v; }, 0), !!low);

    await p.clock.install({ time: new Date("2026-12-22T19:30:00") });
    await p.goto(BASE + "/");
    const kid = await p.evaluate(async ([mom, bin]) => {
      const mk = async (name, grade, more) => (await Store.createUser(Object.assign({ role: "student", name, pin: "9999", grade, className: grade + "A", parentIds: [mom] }, more))).id;
      const an = await mk("An", 9), linh = await mk("Linh", 10, { subjects: ["Vật lí", "Hóa học", "Sinh học", "Tin học"] }), tu = await mk("Tú", 12);
      const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
      d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS)).concat({ id: "uat-15-phut", title: "Kiểm tra 15 phút Toán", kind: "dinh-ki", grades: [4], start: "2027-01-12", end: null, subjects: ["Toán"], modules: [], banks: [] });
      d.users.find((x) => x.id === bin).parentIds = [mom];
      const res = (userId, i, o) => Object.assign({ id: "uat-" + i, userId, source: "bank", mode: "exam", s: 1500, wrongTopics: [] }, o, { at: new Date(o.at).toISOString() });
      d.results = d.results.filter((x) => x.userId !== bin).concat([
        res(bin, 1, { refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", r: 25, t: 25, at: "2026-12-21T19:00:00" }),
        res(an, 2, { refId: "toan9-ck1-de1", subject: "Toán", label: "Toán 9 · Cuối kì I · Đề 1", r: 25, t: 25, at: "2026-12-21T19:10:00" }),
        res(tu, 3, { refId: "toan12-ck1-de1", subject: "Toán", label: "Toán 12 · Cuối kì I · Đề 1", r: 18, t: 25, at: "2026-12-10T19:00:00" })]);
      localStorage.setItem("ontap_db_v1", JSON.stringify(d));
      ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1", "ontap_resume_v1"].forEach((k) => localStorage.removeItem(k));
      return { bin, an, linh, tu };
    }, [ids["Mẹ Bin"], ids.Bin]);
    r.kid = kid;

    // 1. L65 a–e, g: khu bố mẹ, quản trị, lịch thi của Linh
    await enter(ids["Mẹ Bin"], "#/home", "#kids");
    r.kids = await p.$$eval("a.kid", (as) => Object.fromEntries(as.map((a) => [a.dataset.child, a.querySelector(".kid-ev:not(.big)") ? a.querySelector(".kid-ev:not(.big)").textContent.replace(/\s+/g, " ").trim() : ""])));
    await check("Mẹ Bin, thẻ của con");
    r.report = {};
    for (const k of ["bin", "an", "linh", "tu"]) {
      await p.goto(BASE + "/#/child/" + kid[k]); await p.waitForFunction((id) => location.hash.endsWith(id) && !!document.querySelector("#rpWeek"), kid[k]); await p.waitForTimeout(100);
      r.report[k] = [await txt("#rpTopics"), await txt("#rpTips")].join(" | "); await check("báo cáo tuần của " + k);
    }
    await enter(ids["Bố Minh"], "#/home", "button[data-child]");
    r.admin = await p.$$eval("button[data-child]", (bs) => Object.fromEntries(bs.map((b) => [b.dataset.child, b.textContent.replace(/\s+/g, " ").trim()])));
    await check("quản trị, Tổng quan");
    await p.goto(BASE + "/#/admin/banks"); await p.waitForSelector("#myBanks, #seedBanks"); r.how = await p.$$eval("#view p", (xs) => xs.map((x) => x.textContent.replace(/\s+/g, " ").trim()).filter((x) => /câu hỏi/.test(x)).join(" | ")); await check("Ngân hàng đề");
    await p.goto(BASE + "/#/admin/bank/new"); await p.waitForSelector("#bSrc"); await p.fill("#bSrc", ABCD_SRC); await p.click("#bCheck"); await p.waitForTimeout(100);
    r.paste = [await txt("#bRes"), await txt("#bPrev")].join(" "); await check("nhập đề viết A., B., C., D.");
    await p.fill("#bSrc", "");

    // 2. L62, L63, L65e: chi tiết kì thi ở hai cỡ màn
    r.box = {};
    for (const [w, h] of [[390, 844], [360, 740]]) {
      await p.setViewportSize({ width: w, height: h });
      for (const [who, ev] of [["bin", "ck1-l4"], ["bin", "ck2-l4"], ["linh", "ck1-l10"], ["tu", "tn-thpt-2027"], ["bin", "uat-15-phut"]]) {
        await enter(kid[who], "#/calendar", `.ev[data-ev="${ev}"]`);
        const card = await txt(`.ev[data-ev="${ev}"]`);
        await p.click(`.ev[data-ev="${ev}"]`); await p.waitForSelector("#evDetail"); await p.waitForTimeout(100); await still();
        r.box[`${ev} ${w}`] = Object.assign({ card }, await p.evaluate(() => {
          const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), box = document.querySelector("#evDetail"), a = box.querySelector("#evPractice"), b = a && a.getBoundingClientRect();
          const hit = b && document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2), ics = box.querySelector("#evIcs");
          return { link: f(a), hit: !!hit && (hit === a || a.contains(hit)), head: box.getBoundingClientRect().top >= document.querySelector(".top").getBoundingClientRect().bottom, none: f(box.querySelector("#evNone")),
            before: !!ics && !!(a || box.querySelector("#evNone")) && !!((a || box.querySelector("#evNone")).compareDocumentPosition(ics) & Node.DOCUMENT_POSITION_FOLLOWING), text: f(box) };
        }));
        if (w === 360) { await check("chi tiết kì " + ev); if (ev === "ck1-l4") await snap("ki-thi"); if (ev === "uat-15-phut") await snap("ki-thi-chua-co-bai"); }
      }
    }

    // 3. L60: An làm như thi đề Toán vào 10 (làm ra giấy) 73 phút, nộp, chấm 5 bài; rời màn ba cách
    await enter(kid.an, "#/home", "#today");
    await p.goto(BASE + "/#/quiz/" + UAT_PAPER); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzAllDone");
    await p.clock.setSystemTime(new Date((await nowIn(p)) + 73 * 60000)); await p.waitForFunction(() => /^Còn 4[67]:/.test(document.querySelector("#qzTimer").textContent.trim()), null, { timeout: 5000 }).catch(() => {});
    await p.click("#qzAllDone"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzMark");
    r.kept0 = await kept(UAT_PAPER);
    let got = 0;
    for (let k = 0; k < 5; k++) { got += await markPart(k === 0); await p.click("#qzMarkNext"); await p.waitForTimeout(60); }
    const screen = async () => [await txt("#qzMarkHead"), await txt("#qzTotal"), await txt("#qzScore p"), await has("body.quizzing")].join(" | ");
    r.screen = await screen(); r.later = await txt("#qzMarkLater"); r.kept5 = await kept(UAT_PAPER);
    await check("đang tự chấm bài 6/7"); await p.evaluate(() => document.querySelector("#qzMarkLater").scrollIntoView({ block: "end" })); await still(); await snap("cham-bai");
    r.back = [];
    for (const how of ["back", "home", "reload"]) {
      if (how === "back") await p.goBack(); else if (how === "home") await p.click("#qzHome"); else await p.reload();
      await p.waitForSelector(how === "reload" ? "#qResume" : "#today"); await p.waitForTimeout(150);
      const o = { how, ask: await has("#leaveBox"), saved: (await saved(UAT_PAPER)).length };
      if (how === "reload") {
        r.open = [await txt("#qResume b"), await txt("#qResume .small")].join(" | "); await check("màn mở đề, Chấm tiếp"); await snap("mo-de");
        await p.click("#qExam"); await p.waitForSelector("#qRestart"); r.restart = await txt("#qRestart > div:first-child"); await check("màn mở đề, hỏi khi bắt đầu lại"); await p.click("#qRestartNo");
        await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); await p.waitForTimeout(150);
      }
      o.today = [await txt("#today h1"), await txt("#today h1 + p"), await txt("#todayResume")].join(" | ");
      if (how === "back") { await check("Hôm nay, Chấm tiếp"); await snap("cham-tiep"); }
      await p.click("#todayResume"); await p.waitForSelector("#qzMark"); await p.waitForTimeout(100);
      o.screen = await screen(); o.kept = await kept(UAT_PAPER); r.back.push(o);
    }
    got += await markPart(); await p.click("#qzMarkNext"); await p.waitForTimeout(60); got += await markPart();
    await p.click("#qzHome"); await p.waitForSelector("#today"); r.all = [await txt("#today h1 + p"), await txt("#todayResume")].join(" | ");
    await p.click("#todayResume"); await p.waitForSelector("#qzSelfSave"); await p.click("#qzSelfSave"); await p.waitForTimeout(200);
    r.saved = await saved(UAT_PAPER); r.want = [Math.round(got * 4), 40]; r.keptEnd = await kept(UAT_PAPER);
    await p.click("#qzHome"); await p.waitForSelector("#today"); await p.waitForTimeout(100); r.todayEnd = await has("#todayResume");

    // 4. L60: Văn vào 10, có phần app chấm: lưu một lần dù mở lại hai lần; "Làm lại cả đề" khi chưa lưu thì hỏi
    const qsOf = (id) => p.evaluate(async (id) => { await Store.loadBank(id); return Store.bank(id).questions; }, id), v = (r.v = {});
    const QM = await qsOf(UAT_MIX);
    await p.goto(BASE + "/#/quiz/" + UAT_MIX); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector(".qcard");
    v.answered = await answerOn(p, await currentOn(p, QM), true);
    await p.click("#qzSubmit"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzMark");
    const big = await txt(".score"), one = JSON.stringify(await saved(UAT_MIX));
    v.saved = [one]; v.same = [];
    for (const from of ["#qResume", "#todayResume"]) {
      await p.reload(); await p.waitForSelector("#qResume"); if (from === "#todayResume") { await p.goto(BASE + "/#/home"); await p.waitForSelector(from); }
      await p.click(from); await p.waitForSelector("#qzMark"); await p.waitForTimeout(100);
      v.same.push(!!big && (await txt(".score")) === big); v.saved.push(JSON.stringify(await saved(UAT_MIX)));
    }
    await p.click("#qzMarkNext"); await p.waitForTimeout(60); await markPart(); v.skip = [await txt("#qzMarkHead"), await kept(UAT_MIX)]; // bỏ qua bài 1, chấm bài 2
    await p.click("#qzHome"); await p.waitForSelector("#todayResume"); v.skip.push(await txt("#today h1 + p"));
    await p.click("#todayResume"); await p.waitForSelector("#qzMark"); await p.waitForTimeout(100); v.skip.push(await txt("#qzMarkHead"), await kept(UAT_MIX));
    await p.click("#qzAgain"); await p.waitForSelector("#qzAgainAsk"); v.ask = await txt("#qzAgainAsk"); await check("hỏi khi làm lại cả đề");
    await p.click("#qzAgainNo"); v.no = [await has("#qzAgainAsk"), await has("#qzMark"), await kept(UAT_MIX)].join("|");
    await p.click("#qzAgain"); await p.waitForSelector("#qzAgainYes"); await p.click("#qzAgainYes"); await p.waitForSelector(".qcard"); v.yes = [await txt("#qzProg"), await kept(UAT_MIX)].join("|");
    await p.click(".brand"); await p.waitForSelector("#leaveYes"); await p.click("#leaveYes"); await p.waitForSelector("#today");

    /* 5. L64, L65f: đi hết một đề ở ôn luyện; mỗi dạng câu đếm từ cuối đề lên: câu đầu sai một phần, câu hai đúng, câu ba bỏ qua rồi lặp lại (theo dữ
       liệu, không theo thứ tự app xáo, để lần nào chạy cũng như nhau). Màn kết quả: mở mọi câu ở
       "Câu cần xem lại", chạm từng ô còn lại của bảng câu (#qzPeek); so với chữ dựng từ dữ liệu của đề. */
    const playMixed = async (id, lang) => {
      const S = SAY[lang], QS = await qsOf(id), P = await p.evaluate((id) => Store.bank(id).passages || {}, id), o = { plan: {}, vi: [], bad: [], mt: "" }, cnt = {}, hows = new Map();
      QS.slice().reverse().forEach((q) => { const t = q.type || "mc", n = (cnt[t] = (cnt[t] || 0) + 1); hows.set(q, ["skip", "part", "right"][n % 3]); });
      const noVi = async (label) => { if (lang !== "en") return; const m = (await txt("#view")).split(/\s+/).filter((x) => CHU_VIET.test(x)); if (m.length) o.vi.push(`${label}: ${m.slice(0, 5).join(" ")}`); };
      await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice"); await p.click("#qPractice"); await p.waitForSelector(".qcard"); await p.waitForTimeout(100);
      for (let i = 0; i < QS.length && (await has(".qcard")); i++) {
        const q = await currentOn(p, QS), n = +(((await txt("#qzProg")).match(/\d+/) || [])[0]);
        if (!q) { o.bad.push("không nhận ra câu " + n); break; }
        const type = q.type || "mc", how = hows.get(q);
        o.plan[n] = { q, how };
        if (type === "match" && !o.mt) { // nhãn hai cột, lời nhắc khi nối chưa đủ
          const m = await p.$$eval(".mt-l, .mt-r", (xs) => xs.map((x) => x.getAttribute("role") + ":" + document.getElementById(x.getAttribute("aria-labelledby")).textContent.trim()));
          await p.click("#qzGo"); o.mt = m.join("|"); o.need = await txt("#qzFb"); await check(`${id}, câu nối cột`); if (lang === "vi") { await p.evaluate(() => document.querySelector(".qcard").scrollIntoView({ block: "start" })); await p.evaluate(() => scrollBy(0, -90)); await still(); await snap("noi-cot"); }
        }
        await noVi("câu " + n);
        if (how === "skip") { await p.click("#qzSkip"); await p.waitForTimeout(20); continue; }
        if (how === "part" && type === "tf4") { for (let k = 0; k < 4; k++) await p.click(`.tf4 .opt[data-i="${k}"][data-v="${(k % 2 ? !q.a[k] : q.a[k]) ? 1 : 0}"]`); await p.click("#qzGo"); }
        else if (type === "match") {
          for (let k = 0; k < q.l.length; k++) { await p.click(`.mt-li[data-i="${k}"]`); await p.click(`.mt-ri[data-r="${how === "part" && k < 2 ? 1 - k : k}"]`); }
          if (!o.done) o.done = await txt("#qzHint"); await p.click("#qzGo");
        } else if (how === "part" && type === "order") { for (let k = 0; k < q.o.length; k++) await p.click(`.ord-p[data-k="${k < 2 ? 1 - k : k}"]`); await p.click("#qzGo"); }
        else if (how === "part" && type === "fill") { await p.fill("#qzFill", "xx"); await p.click("#qzGo"); } // không gõ chữ có dấu trong đề Tiếng Anh
        else if (!(await answerOn(p, q, how === "right"))) { o.bad.push("không trả lời được câu " + n); break; }
        await p.waitForTimeout(20); await noVi(`câu ${n}, sau Kiểm tra`);
        if (await has("#qzGo")) { await p.click("#qzGo"); await p.waitForTimeout(20); }
      }
      await p.waitForSelector("#qzRecap, .score"); await noVi("xem lại bài làm"); await endRecap(p); await p.waitForSelector(".score"); await p.waitForTimeout(150);
      o.shut = await p.$$eval("details.rv .psg[open]", (d) => d.length) === 0;
      await p.$$eval("details.rv", (ds) => ds.forEach((d) => (d.open = true))); await p.waitForTimeout(100);
      await noVi("màn kết quả"); await check(`${id}, màn kết quả, mở mọi câu`);
      // chữ mong đợi của một câu: đoạn đọc, số hình, các dòng ✓/✗ (dấu + chữ), thứ tự đúng
      const wantOf = ({ q, how }) => {
        const type = q.type || "mc", miss = how === "skip", mk = (ok, s) => (miss ? "" : ok ? "✓" : "✗") + s, w = { psg: q.p ? P[q.p].title : "", fig: q.svg ? 1 : 0, rows: [], ol: [], s: /^(tf4|match|order)$/.test(type) ? 0 : 1 };
        if (type === "tf4") w.rows = q.o.map((s, k) => { const ok = how === "right" || k % 2 === 0; return mk(ok, `${"abcd"[k]}) ${s}${S.ans}${S.tf[+q.a[k]]}${ok || miss ? "" : S.chose + S.tf[+!q.a[k]]}`); });
        if (type === "match") w.rows = q.l.map((s, k) => { const ok = how === "right" || k > 1; return mk(ok, `${s} → ${q.r[k]}${ok || miss ? "" : S.matched + q.r[1 - k]}`); });
        if (type === "order") { w.ol = q.o; if (how === "part") w.rows = q.o.map((_, k) => mk(k > 1, `${k + 1}. ${q.o[k < 2 ? 1 - k : k]}`)); }
        w.line = type === "tf4" ? S.tf4 : type === "match" ? S.match(q.l.length) : type === "order" ? S.ord : null;
        if (miss && w.line) w.line = S.blank;
        return w;
      };
      const gotOf = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel), f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : ""), sm = e.querySelector("summary > .grow > .small");
        return { psg: [...e.querySelectorAll(".psg summary b")].map(f).join("|"), fig: e.querySelectorAll(".qfig svg").length, rows: [...e.querySelectorAll(".rv-its li")].map(f), ol: [...e.querySelectorAll(".ord-ans li")].map(f), line: f(sm), s: e.querySelectorAll("summary s").length,
          names: [...e.querySelectorAll(".rv-mk")].map((m) => m.textContent + m.getAttribute("aria-label")), text: f(e) }; }, sel);
      const diff = (n, how, g, w) => {
        const eq = (k, a, b) => { if (flatQ(JSON.stringify(a)) !== flatQ(JSON.stringify(b))) o.bad.push(`câu ${n} (${how}) ${k}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`); };
        ["psg", "fig", "rows", "ol"].forEach((k) => eq(k, g[k], w[k]));
        g.names.forEach((x) => { if (x !== "✓" + S.ok && x !== "✗" + S.bad) o.bad.push(`câu ${n}: tên đọc của dấu "${x}"`); });
      };
      o.rv = 0; o.peek = 0;
      for (const [n, it] of Object.entries(o.plan)) {
        if ((it.q.type || "mc") === "essay") continue;
        const w = wantOf(it);
        if (await has("#qzRv" + n)) {
          const g = await gotOf("#qzRv" + n); o.rv++; diff(n, it.how, g, w);
          if (it.how === "right") o.bad.push(`câu ${n} làm đúng mà ở "Câu cần xem lại"`);
          if (w.line && g.line !== w.line) o.bad.push(`câu ${n} (${it.how}) dòng tóm tắt: "${g.line}" ≠ "${w.line}"`);
          if (g.s !== w.s) o.bad.push(`câu ${n} (${it.how}): ${g.s} thẻ <s> ở dòng tóm tắt`);
        } else {
          await p.click(`#qzSheet .qz-cell[data-i="${n - 1}"]`); await p.waitForSelector("#qzPeek:not([hidden])"); await still();
          diff(n, it.how, await gotOf("#qzPeek"), w); o.peek++;
          if (/^(tf4|match)$/.test(it.q.type)) await check(`${id}, #qzPeek câu ${n}`);
          await p.click("#qzPeekClose");
        }
      }
      return o;
    };
    // đưa một câu ở "Câu cần xem lại" lên đầu phần nhìn thấy (dưới thanh trên) rồi chụp
    const snapRv = async (n, name) => { await p.evaluate((n) => { document.querySelectorAll("details.rv").forEach((d) => (d.open = d.id === "qzRv" + n)); scrollTo(0, document.querySelector("#qzRv" + n).getBoundingClientRect().top + scrollY - 80); }, n); await still(); await snap(name); };
    const firstOf = (o, f) => (Object.entries(o.plan).find(([, x]) => x.how === "part" && f(x.q)) || [])[0];
    await enter(ids.Na, "#/home", "#today");
    const mix = await playMixed(UAT_TYPES, "vi");
    // đoạn đọc trong câu cần xem lại: đóng sẵn, bấm thì mở ra, chữ của nút đổi theo
    const psg = "details.rv[open] .psg", toggle = [await txt(psg + " .psg-t")]; await p.click(psg + " > summary"); await p.waitForTimeout(100); toggle.push(await txt(psg + " .psg-t")); r.toggle = toggle.join("|");
    r.psgText = (await txt(psg + "[open] .psg-text")).length > 100; await p.click(psg + " > summary");
    await snapRv(firstOf(mix, (q) => q.type === "tf4"), "xem-lai-4-y"); await snapRv(firstOf(mix, (q) => !!q.svg && q.type !== "tf4"), "xem-lai-hinh");
    await enter(kid.bin, "#/home", "#today");
    const eng = await playMixed(UAT_EN, "en"); await snapRv(firstOf(eng, (q) => q.type === "tf4"), "xem-lai-en");
    const brief = (o) => Object.assign({}, o, { plan: Object.entries(o.plan).map(([n, x]) => `${n}:${x.q.type || "mc"}:${x.how}`).join(" ") });
    r.mix = brief(mix); r.eng = brief(eng);
    await c.close();
  }));
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/9af/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UAT_SHOTS) {
      if (!uat.shots.includes(n + "-light") || !uat.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUT9AF}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUT9AF}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  const fix9afOK = !!uat.txt && !uat.problems.length && UAT_SHOTS.every((n) => uat.shots.includes(n + "-light") && uat.shots.includes(n + "-dark")) && ["light", "dark"].every((sc) => {
    const r = uat[sc], v = r.v, K = r.kid, CK1 = "Kiểm tra cuối học kì I", LINH = "Toán, Ngữ văn, Tiếng Anh, Lịch sử, Vật lí, Hóa học, Sinh học, Tin học", NO_WRONG = "Không có câu sai nào được ghi theo chủ đề.";
    const words = /^Kiểm tra cuối học kì I đang diễn ra · tuần này chưa ôn Toán, Ngữ văn, Tiếng Anh và \d môn khác$/.test(r.kids[K.linh]) && r.kids[K.bin].startsWith(`${CK1} còn 6 ngày · tuần này chưa ôn Tiếng Việt, `)
      && r.report.linh.includes("Tuần sau bắt đầu nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu.") && r.report.tu.includes("Tuần sau bắt đầu lại nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu.")
      && r.report.bin.includes(NO_WRONG + " Bộ ôn IOE và bộ ôn giữa kì I chỉ gửi về điểm tổng.") && r.report.an.includes(NO_WRONG) && !/IOE/.test(r.report.an)
      && r.admin[K.linh].includes(`Đang diễn ra: ${CK1} · `) && r.admin[K.bin].includes(`Sắp tới: ${CK1} · `)
      && r.how.includes("Viết câu hỏi theo mẫu: dấu * trước đáp án đúng, dấu - trước đáp án sai. Bấm “Nhập ngân hàng” rồi “Xem ví dụ” để xem đủ các dạng câu.") && !/Word|Zalo/.test(r.how) && r.paste.includes(ABCD_TIP);
    const boxes = Object.entries(r.box), linh = ["390", "360"].map((w) => r.box["ck1-l10 " + w]);
    const box = boxes.length === 10 && boxes.every(([k, b]) => b.head && b.before && (/^uat/.test(k) ? !b.link && b.none === "Chưa có bài ôn cho kì này." : b.hit && b.link === "Ôn cho kì này →" && !b.none))
      && linh.every((b) => b.card.endsWith(" " + LINH) && b.text.includes(`Môn: ${LINH} Phạm vi: `));
    const LEFT = "Bạn đã nộp bài, còn 2/7 bài chưa chấm.", one = JSON.parse(v.saved[0]);
    const kept = r.kept0 === "exam|0|0/7" && r.kept5 === "exam|5|5/7" && r.screen.startsWith("Chấm bài: Bài 6. Toán thực tế (1 điểm) · 6/7 bài | Tổng tạm tính: ") && r.screen.endsWith(" | false") && r.later === "Chấm sau cũng được: app giữ bài này 7 ngày trên máy này."
      && r.back.map((o) => o.how).join() === "back,home,reload" && r.back.every((o) => !o.ask && o.saved === 0 && o.today === `Toán · Đề thi thử 1 | ${LEFT} | Chấm tiếp còn 2 bài` && o.screen === r.screen && o.kept === r.kept5)
      && r.open === `Chấm tiếp | ${LEFT}` && r.restart === "Bắt đầu lại từ đầu? Phần tự chấm chưa lưu sẽ bị bỏ." && r.all === "Bạn đã chấm xong 7/7 bài, chưa lưu điểm tự chấm. | Chấm tiếp chưa lưu điểm"
      && r.saved.length === 1 && r.saved[0][0] === "self" && r.saved[0][1] === r.want[0] && r.want[0] < 40 && r.saved[0][2] === 40 && r.saved[0][3] >= 73 * 60 && r.saved[0][3] < 75 * 60 && r.keptEnd === "" && !r.todayEnd
      && v.answered && one.length === 1 && one[0][0] === "exam" && v.saved.length === 3 && v.saved.every((x) => x === v.saved[0]) && v.same.length === 2 && v.same.every(Boolean)
      && v.skip.length === 5 && v.skip[0].endsWith(" · 2/2 bài") && v.skip[3].endsWith(" · 1/2 bài") && [v.skip[1], v.skip[2], v.skip[4]].join(" ") === "exam|1|1/2 Bạn đã nộp bài, còn 1/2 bài chưa chấm. exam|0|1/2"
      && v.ask.startsWith("Làm lại cả đề? Phần tự chấm chưa lưu sẽ bị bỏ.") && v.no === "false|true|exam|0|1/2" && v.yes === "Câu 1/9|";
    const seen = (o, lang) => !o.bad.length && !o.vi.length && o.shut && o.mt === SAY[lang].cols.split("|").map((x) => "group:" + x).join("|") && o.need === SAY[lang].need && o.done === SAY[lang].done
      && ["tf4", "match", "order"].every((t) => new RegExp(`:${t}:part`).test(o.plan)) && o.rv >= 6;
    const review = seen(r.mix, "vi") && seen(r.eng, "en") && ["tf4", "match", "order"].every((t) => r.mix.plan.includes(t + ":right")) && r.mix.peek >= 3 && r.toggle === "Mở ra|Thu gọn" && r.psgText;
    uat[sc].ok = { words, box, kept, review, dialogs: !r.dialogs };
    return words && box && kept && review && !r.dialogs;
  });
  console.log("9af:", JSON.stringify(uat.light), "dark:", JSON.stringify(uat.dark), "txt:", uat.txt, "problems:", uat.problems);

  step("few-question topics, one word per thing (UX29)");
  /* Phiên UX29 (docs/CAI-TIEN-UX-4X.md, mục UX29; X85, X89, X95, X96, lời dặn; khung H1–H4): 360 × 740 sáng và tối, bản lưu trên máy, lịch
     mặc định, ngày 8/12/2026 (cuối kì I lớp 4 còn 20 ngày: xa thi; còn đúng ba kì IOE). Hồ sơ tạo trong bước là con của Mẹ Bin, kết quả ghi thẳng
     vào kho (kids). Ba phần (few29, kiRieng29, tuLuan29), mỗi phần sáng và tối là hai lượt độc lập. Các số 55, 9, 1, 3 và 6 chủ đề ít câu
     tính theo danh mục đề lớp 4 (data/banks/index.js, ONTAP_SEED_TOPICS): thêm câu, thêm chủ đề vào kho cuối kì I lớp 4 thì sửa ở đây. Mong đợi:
     - Bin, tab Bài ôn, bên "Ôn theo chủ đề", nhóm cuối kì I: không có dòng của chủ đề dưới 5 câu; "· 55 chủ đề", 55 dòng; "Đã ôn 3/55 chủ đề
       · đúng 90%" (Bin có thêm một lượt của chủ đề 3 câu: không đếm); Khoa học "9 chủ đề", Tin học "1 chủ đề", cuối môn dòng .t-few; "Công
       nghệ chỉ có ở Làm đề như thi."; "Chủ đề khác" và ba nhóm IOE ghi "1 bộ ôn"; nút vàng là chủ đề từ 10 câu. "Bài ôn của Bin" (Mẹ Bin) như
       vậy, không nút vàng; thẻ kì thi "55 chủ đề · 15 đề"; huy hiệu, báo cáo tuần, tin nhắn cùng mẫu số 55;
     - chủ đề 3 câu mở bằng địa chỉ vẫn đủ 3 câu; "Ôn 3 câu" ở Chủ đề hay sai, "Ôn 3 câu: …" ở màn kết quả; để dở thì Hôm nay là lượt dở,
       tab Bài ôn vẫn có nút vàng;
     - "Bài 1–37" của lời dặn, "Bài 38–59", "Bài 1–16", "Unit 1–10" của "Phạm vi:" mỗi cụm nằm trên một dòng (đo bằng Range), U+2060 không có
       bề rộng;
     - Tí ôn hết 55 chủ đề: huy hiệu "Hết bài ôn", chúc mừng một lần; đề 40 phút để quên 3 giờ tính 90 phút;
     - Bố Minh thêm kì "Tin học" (hai đề): Hôm nay gợi ý "Bài trình chiếu" (6 câu); thêm kì "Công nghệ" (mọi chủ đề dưới 5 câu): gợi ý Đề 1, "Đề
       này 12 câu, bạn chưa làm."; form kì thi ghi "Bộ ôn"; các lí do khác của ux22Pick; kì chỉ có bộ ôn IOE; trang "Không tìm thấy bộ ôn";
     - Mai (lớp 7) làm như thi "Toán 7 · Cuối kì I · Đề trộn" có 2 câu tự luận (lịch sử câu đặt sẵn để rút đủ 2): màn "Xem lại bài làm" đếm riêng
       câu chấm tự động và câu tự luận, cùng số với hộp hỏi khi nộp; ôn luyện đếm chung như cũ;
     - An (lớp 9) làm ra giấy "Toán 9 · Thi thử vào 10 · Đề 1" trong 115 phút, tự chấm 7,5/10; Lan làm như thi đề Ngữ văn trong 118 phút, tự chấm
       4,5: thẻ đã ôn, chuỗi ngày, hàng T2–CN, tab Kết quả, thẻ của con, báo cáo tuần, tin nhắn tính là một bài, đủ số phút, điểm của cả đề; hai đề
       ra giấy cũ (s: 0) thêm ngày ôn, thêm bài, không thêm phút;
     - bảng chữ hai thứ tiếng của X89 (node); chữ cũ ("bài ôn dạng trang", "Bài này 25 câu"…) không còn trong js/ (đã bỏ chú thích);
     - audit sạch ở mọi màn đã mở. Ảnh: tests/screenshots/ux29/. */
  const OUTUX29 = OUT + "ux29/"; fs.mkdirSync(OUTUX29, { recursive: true });
  const ux29 = { problems: [], shots: [], done: [], txt: false }, UX29_SHOTS = ["bai-on", "bai-on-it-cau", "hay-sai", "ket-qua-de", "loi-dan", "pham-vi", "tin-hoc", "cong-nghe", "xem-lai-bai-lam", "da-on-giay", "da-on-thi-thu", "cac-con", "tin-nhan"];
  const TERM29 = "Kiểm tra cuối học kì I", FEW29 = "Ô nhiễm không khí", KH29 = "3 chủ đề ít câu, ôn trong đề: Ô nhiễm không khí; Động vật cần gì để sống; Chăm sóc cây trồng, vật nuôi.",
    TIN29 = "6 chủ đề ít câu, ôn trong đề: Phần cứng và phần mềm; Gõ bàn phím đúng cách; Thông tin trên trang web và 3 chủ đề khác.";
  const flat29 = (s) => String(s == null ? "" : s).replace(/\u2060/g, "").replace(/\s+/g, " ").trim(); // chữ hiện ra: bỏ U+2060 của nb(), gộp khoảng trắng
  const run29 = async (scheme, name, date, flow) => {
    const c = await newContext({ storageState: state, viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, colorScheme: scheme });
    await localConfig(c); watchOut(c);
    const p = await c.newPage(); p.setDefaultTimeout(15000); p.on("pageerror", (e) => errs.push("pageerror UX29: " + e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push("console UX29: " + m.text()); });
    p.on("dialog", (d) => d.accept().catch(() => {}));
    const say = (x) => ux29.problems.push(`UX29 · ${scheme} · ${x}`);
    const t = { p, light: scheme === "light",
      is: (what, got, want) => { const a = JSON.stringify(got), b = JSON.stringify(want); if (a !== b) say(`${what}: ${a} ≠ ${b}`); },
      ok: (what, v, got) => { if (!v) say(`${what}: ${JSON.stringify(got)}`); },
      check: async (label) => (await p.evaluate(audit)).forEach((x) => say(`${label}: ${x}`)),
      snap: async (n, sel) => { // cả trang; sel: chỉ khối đó
        await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.hidden = true; });
        await pinTabs(p, true); // thanh tab về cuối trang, không đè lên khối đang chụp
        if (sel) await (await p.$(sel)).screenshot({ path: `${OUTUX29}${n}-${scheme}.png` });
        else { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${OUTUX29}${n}-${scheme}.png`, fullPage: true }); }
        await pinTabs(p, false);
        ux29.shots.push(`${n}-${scheme}`);
      },
      txt: async (sel) => flat29(await p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent : ""; }, sel)),
      all: async (sel) => (await p.$$eval(sel, (xs) => xs.map((x) => x.textContent))).map(flat29),
      has: async (sel) => !!(await p.$(sel)),
      open: async (hash, wait) => { await p.goto(BASE + "/" + hash); await p.reload(); await p.waitForSelector(wait); await p.waitForTimeout(150); },
      enter: async (id, hash, wait) => { await p.evaluate((id) => Store.setSession(id), id); await t.open(hash, wait); },
      later: async (min) => { await p.clock.setSystemTime(new Date((await nowIn(p)) + min * 60000)); await p.waitForTimeout(1200); }, // tua giờ rồi chờ đồng hồ của lượt chạy
      kids: async (list, res) => { // hồ sơ mới (con của Mẹ Bin), lịch mặc định, kết quả của bước này; trả về mã theo tên
        await p.goto(BASE + "/");
        return p.evaluate(async ([mom, bin, list, src]) => {
          const kid = { Bin: bin };
          for (const [name, grade] of list) kid[name] = (await Store.createUser({ role: "student", name, pin: "9999", grade, className: grade + "A", parentIds: [mom] })).id;
          const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
          d.events = JSON.parse(JSON.stringify(window.ONTAP_SEED_EVENTS));
          d.users.find((x) => x.id === bin).parentIds = [mom];
          d.results = new Function("return " + src)()(kid).map((x, i) => Object.assign({ id: "ux29-" + i, source: "bank", mode: "practice", s: 300, wrongTopics: [] }, x, { at: new Date(x.at).toISOString() }));
          localStorage.setItem("ontap_db_v1", JSON.stringify(d));
          ["ontap_pool_v1", "ontap_cach_v1", "ontap_badges_v1", "ontap_resume_v1"].forEach((k) => localStorage.removeItem(k));
          return kid;
        }, [ids["Mẹ Bin"], ids.Bin, list, String(res)]);
      } };
    await p.clock.install({ time: new Date(date) });
    await flow(t).catch((e) => say(`${name}, dừng giữa chừng ở ${decodeURI(p.url())}: ${e.message.split("\n").slice(0, 3).join(" ")}`));
    ux29.done.push(`${name} ${scheme}`); await c.close();
  };
  { // bảng chữ hai thứ tiếng (node); chữ cũ không còn trong chuỗi nào của js/ (đã bỏ chú thích)
    const vm = require("vm"), w = {}, cx = vm.createContext({ window: w }), read = (f) => fs.readFileSync(ROOT + f, "utf8");
    vm.runInContext(read("js/quiz.js"), cx, { filename: "js/quiz.js" });
    const { TXT: { vi, en }, TOPIC_MIN, TOPIC_N } = w.Quiz;
    const code = ["js/app.js", "js/quiz.js", "js/store.js", "js/store-supabase.js", "js/bridge.js"].map((f) => read(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1")).join("\n");
    const OLD29 = /[^\n]{0,30}(?:[Bb]ài ôn dạng trang|Bài này (?:\$\{[^}]*\}|\d+) câu|Bài này bạn chưa làm|một bộ (?:\$\{[^}]*\}|\d+) câu|Rời bài ôn\?|Đang mở bài ôn|Không tìm thấy bài ôn|Bài ôn IOE và|Bài ôn và đề cho|Leave this practice\?|Opening the lesson|Ôn 10 câu)[^\n]{0,30}/g;
    ux29.txt = { min: TOPIC_MIN, n: TOPIC_N, vi: [vi.appOpening, vi.appLeavePlay.ask, vi.topicGo(FEW29, 3)], en: [en.appOpening, en.appLeavePlay.ask, en.topicGo("Reading", 3), en.topicGo("Reading", 1)], old: code.match(OLD29) || [], kept: ["Bài ôn lớp ", "Hết bài ôn · ", "Sửa ngày, bài ôn", "Bài ôn chưa làm", " bài ôn"].filter((x) => !code.includes(x)) };
  }
  // chủ đề ít câu (X85), chữ "bộ ôn" (X89), lời dặn: Bin, Tí (lớp 4), Mẹ Bin, Bố Minh ngày 8/12/2026
  const few29 = async (t) => {
    const { p } = t;
    const kid = await t.kids([["Tí", 4]], (kid) => {
      const td = (userId, code, subject, topic, r, n, at) => ({ userId, refId: `chu-de:4:${code}:${topic}`.slice(0, 80), subject, label: `${subject} 4 · Ôn chủ đề · ${topic}`, r, t: n, at });
      const SUB = { toan: "Toán", tv: "Tiếng Việt", ta: "Tiếng Anh", khoahoc: "Khoa học", lsdl: "Lịch sử và Địa lí", tin: "Tin học", congnghe: "Công nghệ" }, T = window.ONTAP_SEED_TOPICS;
      // Tí: mọi chủ đề cuối kì I có từ 5 câu (đọc thẳng danh mục) và một chủ đề 3 câu; hôm nay một đề 40 phút để quên 3 giờ
      const all = Object.keys(SUB).flatMap((c) => T[`4-${c}.js`].filter(([, n, ki]) => n >= 5 && ki.split(" ").includes("ck1")).map(([x, n]) => td(kid["Tí"], c, SUB[c], x, Math.min(10, n), Math.min(10, n), `2026-12-0${1 + (n % 5)}T19:00:00`)));
      return all.concat([
        td(kid["Tí"], "khoahoc", "Khoa học", "Ô nhiễm không khí", 3, 3, "2026-12-03T19:00:00"),
        { userId: kid["Tí"], refId: "toan4-ck1-de1", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 1", mode: "exam", r: 25, t: 25, s: 10800, at: "2026-12-08T15:00:00" },
        td(kid.Bin, "tv", "Tiếng Việt", "Danh từ", 9, 10, "2026-12-01T19:00:00"), td(kid.Bin, "khoahoc", "Khoa học", "Chăm sóc cây trồng, vật nuôi", 3, 3, "2026-12-02T19:00:00"),
        td(kid.Bin, "toan", "Toán", "Số có nhiều chữ số", 9, 10, "2026-12-03T19:00:00"), td(kid.Bin, "lsdl", "Lịch sử và Địa lí", "Văn Miếu – Quốc Tử Giám", 9, 10, "2026-12-04T19:00:00"),
        { userId: kid.Bin, refId: "khoahoc4-ck1-de2", subject: "Khoa học", label: "Khoa học 4 · Cuối kì I · Đề 2", mode: "exam", r: 22, t: 25, s: 1500, wrongTopics: ["Ô nhiễm không khí", "Ô nhiễm không khí", "Sự chuyển thể của nước"], at: "2026-12-05T19:00:00" }]);
    });
    // tab Bài ôn: số câu của các chủ đề có dòng riêng (theo danh mục), nút vàng, từng nhóm
    const tab = () => p.evaluate(() => {
      const f = (x) => (x ? x.textContent.replace(/\u2060/g, "").replace(/\s+/g, " ").trim() : ""), nOf = (a) => { const [, , g, code, x] = a.getAttribute("href").split("?")[0].split("/"); return (window.ONTAP_SEED_TOPICS[`${g}-${code}.js`].find((y) => y[0] === decodeURIComponent(x)) || [])[1] || 0; };
      const rows = [...document.querySelectorAll("#allPractice a.trow")], sum = (g, s) => f(g.querySelector(":scope > summary " + s));
      return { txt: f(document.querySelector("#pModeTxt")), rows: rows.length, few: rows.filter((a) => nOf(a) < 5).map((a) => f(a.querySelector("b"))), gold: [...document.querySelectorAll("#allPractice .btn.main")].map((b) => (b.closest("a.trow") ? `${f(b.closest("a").querySelector(".grow b"))} (${nOf(b.closest("a"))} câu)` : f(b))),
        grp: [...document.querySelectorAll("#allPractice > details.grp")].map((g) => ({ id: g.dataset.grp || "", title: sum(g, "b"), head: sum(g, ".small"), prog: sum(g, ".prog-txt"), note: f(g.querySelector(".t-note")), rows: g.querySelectorAll("details.tsub > a.trow").length,
          subs: Object.fromEntries([...g.querySelectorAll("details.tsub:not(.more)")].map((d) => [sum(d, "b"), [sum(d, ".small"), d.querySelectorAll(":scope > a.trow").length, f(d.querySelector(":scope > .t-few"))]])) })) };
    });
    const ck1Of = (x, who) => { // nhóm cuối kì I của Bin: như nhau ở tab Bài ôn của Bin và "Bài ôn của Bin"
      const g = x.grp.find((y) => y.id === "ck1-l4") || { subs: {} };
      t.is(who + ", chủ đề dưới 5 câu có dòng riêng", x.few, []);
      t.ok(who + ", dòng ngày của nhóm", / · 55 chủ đề$/.test(g.head), g.head); t.is(who + ", số dòng chủ đề", g.rows, 55);
      t.is(who + ", Khoa học", g.subs["Khoa học"], ["9 chủ đề", 9, KH29]); t.is(who + ", Tin học", g.subs["Tin học"], ["1 chủ đề", 1, TIN29]);
      t.is(who + ", môn không có dòng chủ đề", [g.subs["Công nghệ"], g.note], [undefined, "Công nghệ chỉ có ở Làm đề như thi."]);
      t.is(who + ", môn đủ câu không có dòng ít câu", ["Toán", "Tiếng Việt", "Tiếng Anh", "Lịch sử và Địa lí"].map((s) => (g.subs[s] || [])[2]), ["", "", "", ""]);
      return g;
    };
    await t.enter(kid.Bin, "#/practice?cach=chu-de", "#allPractice");
    const a = await tab(), g1 = ck1Of(a, "Bin");
    t.is("dòng dưới hai nút", a.txt, "Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu. Chủ đề màu vàng nên ôn trước.");
    t.is("tiến độ của nhóm", g1.prog, "Đã ôn 3/55 chủ đề · đúng 90%");
    t.is("nút vàng", a.gold, ["Đọc hiểu (121 câu)"]);
    t.is("nhóm Chủ đề khác", a.grp.filter((g) => !g.id).map((g) => g.title + "|" + g.head.split(" · ")[0]), ["Chủ đề khác|1 bộ ôn"]);
    const ioe = a.grp.filter((g) => /^ioe-/.test(g.id)).map((g) => g.head);
    t.ok("ba nhóm IOE", ioe.length === 3 && ioe.every((h) => /^Tự chọn .* · 1 bộ ôn$/.test(h)), ioe);
    await t.check("tab Bài ôn"); await t.snap("bai-on");
    await p.evaluate(() => document.querySelectorAll('[data-grp="ck1-l4"] details.tsub').forEach((d) => (d.open = /^(Khoa học|Tin học)$/.test(d.querySelector("summary b").textContent)))); await p.waitForTimeout(100);
    await t.check("tab Bài ôn, mở Khoa học, Tin học"); await t.snap("bai-on-it-cau", '[data-grp="ck1-l4"]');

    // Hôm nay: chủ đề từ 10 câu đứng trước chủ đề 5–9 câu của môn chưa ôn (Tiếng Anh · Unit 1, 6 câu); huy hiệu
    await t.open("#/home", "#today");
    t.is("Hôm nay", [await t.txt("#today h1"), await t.txt("#todayTopic b"), await t.txt("#badges .bdg .bdg-top b"), await t.txt("#badges .bdg .bdg-sub")], ["Tiếng Việt · Đọc hiểu", "Ôn 10 câu", "Hết bài ôn · " + TERM29, "Ôn 3/55 chủ đề hoặc làm 1/15 đề"]);
    // Lịch thi: thẻ kì thi, kì IOE; "Phạm vi:" giữ liền khoảng số
    await t.open("#/calendar", '.ev[data-ev="ck1-l4"]');
    const tags = (id) => t.all(`.ev[data-ev="${id}"] .tag`);
    t.ok("thẻ cuối kì I", (await tags("ck1-l4")).includes("55 chủ đề · 15 đề"), await tags("ck1-l4")); t.is("tiến độ ở thẻ cuối kì I", await t.txt('.ev[data-ev="ck1-l4"] .ready'), "Đã ôn 3/55 chủ đề · làm 1/15 đề");
    t.ok("thẻ kì IOE", (await tags("ioe-xa")).includes("1 bộ ôn"), await tags("ioe-xa"));
    // khoảng số "1–37" và "Bài N" trong một khối chữ: mỗi cụm nằm trên một dòng (đo bằng Range), U+2060 không có bề rộng
    const joined = (sel, re) => p.evaluate(([sel, re]) => {
      const el = document.querySelector(sel), out = {}; if (!el) return out;
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) for (const m of n.data.matchAll(new RegExp(re, "g"))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); out[m[0].replace(/\u2060/g, "").replace(/\s/g, " ")] = new Set([...r.getClientRects()].filter((x) => x.width > 0.5).map((x) => Math.round(x.top))).size; }
      return out;
    }, [sel, re]);
    const RANGE29 = "(?:Bài|Unit)[ \\u00a0]\\d+–\\u2060?\\d+";
    for (const [ev, want] of [["ck1-l4", { "Unit 1–10": 1 }], ["gk2-l4", { "Bài 38–59": 1, "Bài 1–16": 1 }]]) {
      await p.click(`.ev[data-ev="${ev}"]`); await p.waitForSelector("#evDetail"); await p.waitForTimeout(400);
      t.is("Phạm vi của " + ev, await joined("#evDetail", RANGE29), want); await t.check("chi tiết kì " + ev);
      if (ev === "gk2-l4") await t.snap("pham-vi", "#evDetail");
    }
    await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await p.waitForSelector("#qPractice");
    t.is("lời dặn Toán 4 · Cuối kì I · Đề 1", await joined(".hero", RANGE29), { "Bài 1–37": 1 });
    t.is("U+2060 không có bề rộng", await p.evaluate(() => { const s = document.createElement("span"); s.style.cssText = "position:absolute;white-space:nowrap"; document.querySelector(".hero p").appendChild(s); const w = ["1–37", "1–\u206037"].map((x) => { s.textContent = x; return s.getBoundingClientRect().width; }); s.remove(); return Math.abs(w[0] - w[1]) < 0.1 && w[0] > 20; }), true);
    await t.check("màn mở đề Toán 4"); await t.snap("loi-dan");

    // tab Kết quả, màn mở đề, một lượt của chủ đề 3 câu
    await t.open("#/results", "#weakTopics");
    t.is("Chủ đề hay sai", await p.$$eval("#weakTopics .topic-row", (xs) => xs.map((x) => { const f = (s) => x.querySelector(s).textContent.replace(/\s+/g, " ").trim(); return [f("b"), f(".small"), f("a.btn"), x.querySelector("a.btn").getAttribute("aria-label")].join("|"); })),
      [`${FEW29}|Khoa học · 2 câu sai|Ôn 3 câu|Ôn 3 câu: ${FEW29}`, "Sự chuyển thể của nước|Khoa học · 1 câu sai|Ôn 10 câu|Ôn 10 câu: Sự chuyển thể của nước"]);
    t.is("dòng dưới Chủ đề hay sai", await t.txt("#weakMore"), "Mỗi lần tối đa 10 câu của chủ đề đó, lấy từ các đề lớp 4, câu bạn hay sai đứng trước.");
    await t.check("tab Kết quả"); await t.snap("hay-sai", "#weakTopics");
    await p.click("#weakTopics .topic-row a.btn"); await p.waitForSelector("#qPractice");
    const hero = await t.txt(".hero"); t.ok("màn mở đề chủ đề 3 câu", hero.includes(FEW29) && /(^|\D)3 câu/.test(hero), hero); await t.check("màn mở đề chủ đề 3 câu");
    await p.goto(BASE + "/#/home"); await p.goto(BASE + "/#/chu-de/4/khoahoc/" + FEW29); await p.waitForSelector("#qPractice");
    t.is("địa chỉ cũ của chủ đề 3 câu", await t.txt(".hero"), hero);
    const KH = await p.evaluate(async () => { await Store.loadBank("khoahoc4-ck1-de1"); await Store.loadBank("khoahoc4-ck1-de2"); return Store.banks(4).filter((b) => b.file === "4-khoahoc.js").flatMap((b) => b.questions || []); });
    const doOne = async (right, next = true) => { const q = await currentOn(p, KH); if (!q || !(await answerOn(p, q, right))) { t.ok("trả lời câu của chủ đề 3 câu", false, q && q.q); return; } if (next) { await p.click("#qzGo"); await p.waitForTimeout(60); } };
    await p.click("#qPractice"); await p.waitForSelector(".qcard"); t.is("câu đầu", await t.txt("#qzProg"), "Câu 1/3");
    await doOne(true); await p.click("#qzExit"); await p.waitForSelector("#qzLater"); await p.click("#qzLater"); await p.waitForTimeout(200);
    // "Để sau": Hôm nay là lượt dở của chủ đề đó; tab Bài ôn không có dòng của nó, nút vàng vẫn ở chủ đề đầu hàng
    await t.open("#/home", "#todayResume"); t.is("Hôm nay, lượt dở chủ đề 3 câu", [await t.txt("#today h1"), await t.txt("#today h1 + p")], ["Khoa học · " + FEW29, "Bạn đang làm dở: 1/3 câu."]);
    await t.open("#/practice", "#allPractice"); const b = await tab(); ck1Of(b, "Bin, có lượt dở"); t.is("nút vàng khi có lượt dở của chủ đề 3 câu", b.gold, a.gold);
    await t.open("#/home", "#todayResume"); await p.click("#todayResume"); await p.waitForSelector(".qcard"); await doOne(true); await doOne(true); await p.waitForSelector("#qzScore");
    t.is("kết quả chủ đề 3 câu", await p.evaluate((id) => { const x = Store.resultsFor(id)[0]; return [x.refId, x.r, x.t, x.mode]; }, kid.Bin), ["chu-de:4:khoahoc:" + FEW29, 3, 3, "practice"]);
    await t.open("#/practice", "#allPractice"); t.is("tiến độ không tính chủ đề ít câu", ck1Of(await tab(), "Bin, sau khi ôn chủ đề 3 câu").prog, "Đã ôn 3/55 chủ đề · đúng 90%");
    // màn kết quả đề thường: mở từng câu ở bảng số câu, làm đúng một câu "Không khí", sai câu "Ô nhiễm không khí" rồi dừng
    await p.goto(BASE + "/#/quiz/khoahoc4-ck1-de1"); await p.waitForSelector("#qPractice"); await p.click("#qPractice"); await p.waitForSelector(".qcard");
    for (let need = [FEW29, "Không khí"], i = 0; need.length && i < 25; i++) {
      await p.click("#qzProg"); await p.waitForSelector("#qzGrid"); await p.click(`#qzGrid .qz-cell[data-i="${i}"]`); await p.waitForTimeout(30);
      const q = await currentOn(p, KH); if (q && need.includes(q.topic)) { need = need.filter((x) => x !== q.topic); await doOne(q.topic !== FEW29, false); } // không bấm sang câu sau: câu cuối đề thì ra màn "Xem lại bài làm"
    }
    await p.click("#qzExit"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzTopics");
    t.is("màn kết quả, nút ôn chủ đề", await p.$$eval("#qzTopics .qz-go a.btn", (as) => as.map((x) => x.textContent.replace(/\s+/g, " ").trim() + "|" + x.getAttribute("href"))), [`Ôn 3 câu: ${FEW29}|#/chu-de/4/khoahoc/${encodeURIComponent(FEW29)}`]);
    await t.check("màn kết quả đề Khoa học"); await t.snap("ket-qua-de", "#qzTopics");

    // Mẹ Bin: "Bài ôn của Bin" cùng danh sách, không có nút vàng; báo cáo tuần, tin nhắn đếm 55 chủ đề
    await t.enter(ids["Mẹ Bin"], `#/child/${kid.Bin}/practice?cach=chu-de`, "#allPractice");
    const m = await tab(); ck1Of(m, "Bài ôn của Bin"); t.is("Bài ôn của Bin, nút vàng", m.gold, []); t.is("Bài ôn của Bin, dòng dưới hai nút", m.txt, "Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu."); await t.check("Bài ôn của Bin");
    await t.open("#/child/" + kid.Bin, "#rpMsg");
    const LATER29 = `Chủ đề chưa ôn của ${TERM29}: Tiếng Việt · Đọc hiểu; Toán · Làm tròn số; Tiếng Việt · Danh từ chung, danh từ riêng và 49 chủ đề khác.`;
    t.ok("báo cáo tuần, gợi ý", (await t.all("#rpTips li")).includes(LATER29), await t.all("#rpTips li"));
    t.ok("tin nhắn", (await t.txt("#rpMsgText")).includes("• Gợi ý: " + LATER29), await t.txt("#rpMsgText"));
    t.is("báo cáo tuần, thẻ kì thi", await t.txt('#rpEvents .ev[data-ev="ck1-l4"] .ready'), "Đã ôn 3/55 chủ đề · làm 1/15 đề"); await t.check("báo cáo tuần của Bin");

    // Tí ôn hết 55 chủ đề có dòng: huy hiệu "Hết bài ôn", chúc mừng một lần; đề 40 phút để quên 3 giờ tính 90 phút
    const DONE29 = "Hết bài ôn · " + TERM29, badge = async () => [(await t.txt("#newBadge")).includes(DONE29), (await t.all("#badges .bdg-got .badge")).includes(DONE29), (await t.all("#badges .bdg .bdg-top b")).includes(DONE29)];
    await p.evaluate((id) => Store.setSession(id), kid["Tí"]); await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); await p.waitForTimeout(100); // không tải lại: lời chúc mừng chỉ hiện ở lần vẽ đầu
    t.is("Tí, huy hiệu lần đầu", await badge(), [true, true, false]);
    t.ok("đề 40 phút để quên 3 giờ", (await t.txt("#todayDone")).startsWith("Hôm nay: 1 bài · 90 phút · đúng 25/25 câu."), await t.txt("#todayDone"));
    await p.reload(); await p.waitForSelector("#badges"); await p.waitForTimeout(100); t.is("Tí, huy hiệu lần sau", await badge(), [false, true, false]);
    await t.open("#/calendar", '.ev[data-ev="ck1-l4"]'); t.is("Tí, thẻ cuối kì I", await t.txt('.ev[data-ev="ck1-l4"] .ready.good'), "Đã ôn 55/55 chủ đề · làm 1/15 đề");
  };
  // kì thi tự tạo ở Quản trị (Bố Minh): gợi ý ba bậc, lí do của ux22Pick, chữ "bộ ôn" (X85, X89)
  const kiRieng29 = async (t) => {
    const { p } = t, kid = await t.kids([["Bo", 4]], () => []);
    const today = async () => [await t.txt("#today h1"), await t.txt("#today h1 + p")];
    // thêm kì thi bằng form: ô chữ, ô tìm, dòng dưới ô tìm, nhóm, dòng khi không tìm thấy; chọn hai đề rồi Lưu
    const addEvent = async (title, start, subj, find, banks) => {
      await t.enter(ids["Bố Minh"], "#/admin/event/new", "#ePick");
      if (subj === "Tin học") {
        t.is("form kì thi", [await t.txt("#ePickH"), await p.$eval("#eFind", (i) => (i.labels && i.labels[0] ? i.labels[0].textContent : i.getAttribute("aria-label"))), await t.txt("#ePickScope"), (await t.all("#ePick .pk-g > summary b"))[0]],
          ["Bộ ôn và đề cho kì này", "Tìm bộ ôn, đề", "Đang hiện bộ ôn và đề của Lớp 4, khối của kì thi này.", "Bộ ôn"]);
        await p.click("#eAll"); const all = await t.txt("#ePickScope"); await p.click("#eAll"); t.is("form kì thi, mọi khối", all, "Đang hiện bộ ôn và đề của mọi khối.");
        await p.uncheck('input[name=eg][value="4"]'); t.is("form kì thi, chưa chọn khối", await t.txt("#ePickScope"), "Chọn khối ở trên để thấy bộ ôn và đề của khối đó."); await p.check('input[name=eg][value="4"]');
        await p.fill("#eFind", "không có tên này"); t.is("form kì thi, không tìm thấy", await t.txt("#eNone:not([hidden])"), "Không có bộ ôn hay đề nào khớp “không có tên này”."); await t.check("form kì thi");
      }
      await p.fill("#eTitle", title); await p.fill("#eStart", start); await p.fill("#eSubj", subj); await p.fill("#eFind", find);
      for (const id of banks) await p.check(`input[name=eb][value="${id}"]`);
      await p.click("#eForm [type=submit]"); await p.waitForFunction(() => location.hash === "#/admin/events"); await p.waitForTimeout(100);
      return p.evaluate((title) => { const b = [...document.querySelectorAll("#view .list .item")].find((x) => x.textContent.includes(title)); return b ? b.textContent.replace(/\u2060/g, "").replace(/\s+/g, " ").trim() : ""; }, title);
    };
    const tin = await addEvent("Kiểm tra Tin học", "2026-12-24", "Tin học", "Tin học 4 cuối kì", ["tin4-ck1-de1", "tin4-ck1-de2"]);
    t.ok("Quản trị, kì Tin học", tin.includes("2 bài ôn"), tin);
    await t.enter(kid.Bo, "#/home", "#today"); // chỉ có chủ đề 5–9 câu
    t.is("Hôm nay, kì Tin học", [...(await today()), await t.txt("#todayTopic b"), await t.txt("#badges .bdg .bdg-sub")], ["Tin học · Bài trình chiếu", "Kiểm tra Tin học còn 16 ngày. 6 câu, bạn chưa ôn chủ đề này.", "Ôn 6 câu", "Ôn 0/1 chủ đề hoặc làm 0/2 đề"]);
    await t.check("Hôm nay, kì Tin học"); await t.snap("tin-hoc", "#today");
    // kì chỉ có chủ đề dưới 5 câu: như kì không có chủ đề, gợi ý một đề
    const cn = await addEvent("Kiểm tra Công nghệ", "2026-12-23", "Công nghệ", "Công nghệ 4 cuối kì", ["congnghe4-ck1-de1", "congnghe4-ck1-de2"]);
    t.ok("Quản trị, kì Công nghệ", cn.includes("2 bài ôn"), cn);
    await t.enter(kid.Bo, "#/home", "#today");
    t.is("Hôm nay, kì Công nghệ", [...(await today()), await t.has("#todayTopic"), await t.txt("#todayPractice b"), await t.txt("#todayExam b")], ["Công nghệ · Đề 1", "Kiểm tra Công nghệ còn 15 ngày. Đề này 12 câu, bạn chưa làm.", false, "Ôn luyện", "Làm như thi · 20 phút"]);
    await t.check("Hôm nay, kì Công nghệ"); await t.snap("cong-nghe", "#today");
    await t.open("#/practice?cach=chu-de", "#allPractice"); // kì đó chỉ còn dòng .t-note; kì Tin học có dòng .t-few; không có nút vàng ở bên chủ đề
    const grp = await t.all("#allPractice > details.grp");
    t.is("tab Bài ôn, hai kì tự tạo", grp.slice(0, 2), ["Kiểm tra Công nghệT4, 23/12/2026 Công nghệ chỉ có ở Làm đề như thi.", "Kiểm tra Tin họcT5, 24/12/2026 · 1 chủ đề Tin học1 chủ đềBài trình chiếu6 câu›" + TIN29]);
    t.is("tab Bài ôn, bên chủ đề không có nút vàng", [await t.txt("#pModeTxt"), await t.all("#allPractice .btn.main")], ["Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu.", []]); await t.check("tab Bài ôn, kì Công nghệ");
    await t.open("#/practice?cach=thi", "#allPractice"); t.is("nút vàng ở bên đề", await p.$$eval("#allPractice .btn.main", (bs) => bs.map((x) => x.getAttribute("href"))), ["#/quiz/congnghe4-ck1-de1?cach=thi"]);
    // các lí do khác: ghi thẳng một kì vào kho (chỉ kì đó) và kết quả của Bo
    const only = async (e, res) => { await p.evaluate(([e, res, uid]) => { const d = JSON.parse(localStorage.getItem("ontap_db_v1"));
        d.events = [Object.assign({ id: "ux29-ki", title: "Kiểm tra riêng", kind: "dinh-ki", grades: [4], start: "2026-12-28", end: null, subjects: [], modules: [], banks: [] }, e)];
        d.results = res.map(([refId, subject, r, t], i) => ({ id: "ux29-" + i, userId: uid, source: "bank", refId, subject, label: refId, mode: "practice", r, t, s: 300, wrongTopics: [], at: new Date("2026-12-05T19:00:00").toISOString() }));
        localStorage.setItem("ontap_db_v1", JSON.stringify(d)); }, [e, res, kid.Bo]); await t.enter(kid.Bo, "#/home", "#today"); return today(); };
    const W = "Kiểm tra riêng còn 20 ngày. ", CN = ["congnghe4-ck1-de1", "congnghe4-ck1-de2"], full = CN.map((x) => [x, "Công nghệ", 12, 12]);
    t.is("lí do, bộ ôn chưa làm", (await only({ modules: ["l4-giua-ki-1"] }, []))[1], W + "Bộ ôn này bạn chưa làm. Ôn theo bài rồi làm đề có giờ, có ôn câu sai.");
    t.is("lí do, đề trộn", await only({ banks: CN.concat("congnghe4-ck1-ngau-nhien") }, full), ["Công nghệ · Đề trộn", W + "Mỗi lần 12 câu khác, câu bạn hay sai được hỏi lại."]);
    t.is("lí do, đề làm chưa tốt", await only({ banks: CN }, [full[0], [CN[1], "Công nghệ", 8, 12]]), ["Công nghệ · Đề 2", W + "Lần trước bạn đúng 67%, làm lại để lên điểm."]);
    // con đã ôn hết chủ đề của kì chỉ có chủ đề ít câu (trước Phiên UX29 là đủ): huy hiệu không mất
    const fewCn = await p.evaluate(() => window.ONTAP_SEED_TOPICS["4-congnghe.js"].filter((x) => x[2] === "ck1").map(([x, n]) => [("chu-de:4:congnghe:" + x).slice(0, 80), "Công nghệ", n, n]));
    await only({ banks: CN }, fewCn); t.ok("huy hiệu đã có của kì chỉ có chủ đề ít câu", (await t.all("#badges .bdg-got .badge")).includes("Hết bài ôn · Kiểm tra riêng"), await t.txt("#badges"));
    await only({ modules: ["ioe-4"] }, []); await t.enter(ids["Bố Minh"], "#/admin/events", "#view .list .item"); t.ok("Quản trị, kì chỉ có bộ ôn IOE", (await t.txt("#view .list .item")).includes("1 bộ ôn tự chọn"), await t.txt("#view .list .item"));
    await t.enter(kid.Bo, "#/play/khong-co", "#missing"); t.ok("bộ ôn không có", (await t.txt("#view")).includes("Không tìm thấy bộ ôn") && (await t.txt("#view")).includes("Bộ ôn này không có trong app, hoặc đã được bỏ đi."), await t.txt("#view"));
  };
  // "Xem lại bài làm" đếm riêng câu tự luận (X95: Mai lớp 7); đề thi thử ra giấy, đề thi thử 120 phút (X96: An, Lan lớp 9), ngày 8/12/2026 từ 16:00
  const tuLuan29 = async (t) => {
    const { p } = t, kid = await t.kids([["Mai", 7], ["An", 9], ["Lan", 9]], () => []);
    const ESSAY = "2 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.", MIX7 = "toan7-ck1-ngau-nhien", PAPER = "toan9-vao10-de1", VAN = "van9-vao10-de1";
    await t.enter(kid.Mai, "#/home", "#today");
    // kho có 6 câu tự luận ở hai ô mức vận dụng: các câu chấm tự động của hai chủ đề đó coi như đã làm, để đề rút đúng 2 câu tự luận
    const Q7 = await p.evaluate(async ([id, uid]) => { await Store.loadBank(id); const qs = Store.bank(id).questions, ts = new Set(qs.filter((q) => q.type === "essay").map((q) => q.topic)), h = {};
      qs.forEach((q) => { if (ts.has(q.topic) && q.type !== "essay") h[Quiz.key(q)] = [1, 0]; }); localStorage.setItem("ontap_pool_v1", JSON.stringify({ [uid + "|" + id]: h })); return qs; }, [MIX7, kid.Mai]);
    const go7 = async (btn) => { await p.goto(BASE + "/#/home"); await p.goto(BASE + "/#/quiz/" + MIX7); await p.waitForSelector(btn); await p.click(btn); await p.waitForSelector(".qcard"); };
    const lap = async (skip) => { // đi hết vòng đang làm: bỏ qua câu tự luận và skip câu chấm tự động đầu, làm đúng câu khác; trả về số câu tự luận đã gặp
      let e = 0; for (let i = 0; i < 25 && !(await t.has("#qzRecap")); i++) { const q = await currentOn(p, Q7); if (!q) { t.ok("nhận ra câu đang hiện", false, await t.txt(".qcard .qtext")); return e; }
        if (q.type === "essay") { e++; await p.click("#qzSkip"); } else if (skip-- > 0) await p.click("#qzSkip"); else await answerOn(p, q, true); }
      return e; };
    const end = async () => { const o = [await t.txt("#qzRecap p"), await t.txt("#qzMore")]; await p.click("#qzEnd"); await p.waitForSelector("#qzYes"); o.push(await t.txt("#qzFb .confirm > div")); return o; };
    await go7("#qExam"); t.is("số câu tự luận trong đề trộn", await lap(3), 2); await p.waitForSelector("#qzRecap");
    await t.check("Xem lại bài làm, đề trộn Toán 7"); await t.snap("xem-lai-bai-lam");
    t.is("Xem lại bài làm, còn 3 câu và 2 câu tự luận", await end(), ["Bạn còn 3 câu chưa làm. " + ESSAY, "Làm tiếp 5 câu", "Còn 3 câu chưa làm, sẽ tính là sai. " + ESSAY]);
    await p.click("#qzNo"); await p.click("#qzMore"); await p.waitForSelector(".qcard"); await lap(0); await p.waitForSelector("#qzRecap");
    t.is("Xem lại bài làm, chỉ còn 2 câu tự luận", await end(), [ESSAY, "Làm tiếp 2 câu", ESSAY]); await p.click("#qzYes"); await p.waitForTimeout(200);
    if (t.light) { await go7("#qPractice"); await lap(25); await p.waitForSelector("#qzRecap"); t.is("Xem lại bài làm, ôn luyện", [await t.txt("#qzRecap p"), await t.txt("#qzMore")], ["Bạn còn 25 câu chưa làm.", "Làm tiếp 25 câu"]); await p.click("#qzEnd"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForTimeout(100); }

    // chấm phần tự luận: chọn mức 0 từ ý đầu đến khi mất đủ lose điểm, các ý sau mức cao nhất; lưu
    const mark = async (lose) => { for (let left = lose; ;) {
        left = await p.$$eval("#qzMark .rb-b", (gs, left) => gs.reduce((l, g) => { const hi = g.lastElementChild, v = +hi.dataset.v; (v <= l ? g.firstElementChild : hi).click(); return v <= l ? l - v : l; }, left), left);
        if (!(await t.has("#qzMarkNext"))) break; await p.click("#qzMarkNext"); await p.waitForTimeout(60); }
      await p.click("#qzSelfSave"); await p.waitForTimeout(200); };
    const home = async () => { await t.open("#/home", "#today"); return [await t.txt("#today h1"), (await t.txt("#todayDone")).split(" Nghỉ một chút")[0], await t.txt("#streak .big"), await t.txt("#streak .wd.now.on")]; };
    const stats = async () => { await t.open("#/results", "#view .stats"); return p.$$eval("#view .stats .stat", (xs) => xs.map((x) => [...x.children].map((y) => y.textContent.trim()).join(" "))); };
    // An làm ra giấy đề Toán 120 phút trong 115 phút, tự chấm 7,5/10: đã ôn, một bài
    await t.enter(kid.An, "#/home", "#today"); await p.goto(BASE + "/#/quiz/" + PAPER); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector("#qzAllDone");
    await t.later(115); await p.click("#qzAllDone"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzMark"); await mark(2.5);
    t.is("Hôm nay của An, đề ra giấy", await home(), ["Hôm nay bạn đã ôn xong.", "Hôm nay: 1 bài · 115 phút · đề thi thử 7,5/10 (tự chấm).", "1 ngày liền", "T3"]);
    await t.check("Hôm nay của An, đề ra giấy"); await t.snap("da-on-giay");
    t.is("tab Kết quả của An", await stats(), ["1 bài trong 7 ngày", "– Điểm trung bình tháng", "1 ngày ôn liên tiếp"]); await t.check("tab Kết quả của An");
    // Lan làm như thi đề Ngữ văn 120 phút trong 118 phút (phần app chấm 2,5/3), tự chấm 4,5
    await t.enter(kid.Lan, "#/home", "#today"); await p.goto(BASE + "/#/quiz/" + VAN); await p.waitForSelector("#qExam"); await p.click("#qExam"); await p.waitForSelector(".qcard");
    const Q9 = await p.evaluate((id) => Store.bank(id).questions, VAN);
    for (let i = 0; i < 10 && !(await t.has("#qzRecap")); i++) { const q = await currentOn(p, Q9); if (q.type === "essay") await p.click("#qzSkip"); else await answerOn(p, q, i > 0); }
    await t.later(118); await p.click("#qzEnd"); await p.waitForSelector("#qzYes"); await p.click("#qzYes"); await p.waitForSelector("#qzMark");
    // chưa tự chấm, lượt giữ trên máy không còn (con mở máy khác): thẻ ghi điểm phần app chấm
    const kept = await p.evaluate(() => { const v = localStorage.getItem("ontap_resume_v1"); localStorage.removeItem("ontap_resume_v1"); return v; });
    t.is("Hôm nay của Lan, chưa tự chấm", (await home())[1], "Hôm nay: 1 bài · 118 phút · đề thi thử 2,5/3 điểm phần app chấm.");
    await p.evaluate((v) => localStorage.setItem("ontap_resume_v1", v), kept); await t.open("#/home", "#todayResume"); await p.click("#todayResume"); await p.waitForSelector("#qzMark"); await mark(2.5);
    t.is("Hôm nay của Lan, đã tự chấm", await home(), ["Hôm nay bạn đã ôn xong.", "Hôm nay: 1 bài · 118 phút · đề thi thử 7/10.", "1 ngày liền", "T3"]);
    await t.check("Hôm nay của Lan"); await t.snap("da-on-thi-thu"); t.is("tab Kết quả của Lan", (await stats())[0], "1 bài trong 7 ngày");

    // Mẹ Bin: thẻ của con, báo cáo tuần, tin nhắn đếm đề ra giấy là một bài, có số phút của cả đề
    const report = async (id) => { await t.open("#/child/" + id, "#rpMsg"); const msg = await p.$eval("#rpMsgText", (e) => e.textContent);
      return { done: msg.split("\n")[1], none: /[Cc]hưa làm bài nào|bắt đầu (lại )?nhẹ nhàng/.test(msg + (await t.txt("#rpTips"))), num: [await t.txt("#rpCount"), await t.txt("#rpDays"), await t.txt("#rpMins")].join("|"), days: await p.$$eval(".rp-day b", (bs) => bs.map((x) => x.textContent).join("")) }; };
    await t.enter(ids["Mẹ Bin"], "#/home", "#kids"); await t.check("Các con"); await t.snap("cac-con", `a.kid[data-child="${kid.An}"]`);
    t.is("thẻ của An, Lan", await p.$$eval("a.kid", (as, two) => two.map((id) => { const s = as.find((a) => a.dataset.child === id).querySelector(".stats .stat"); return [...s.children].map((x) => x.textContent.trim()).join(" "); }), [kid.An, kid.Lan]), ["1 bài hôm nay", "1 bài hôm nay"]);
    t.is("báo cáo tuần của An", await report(kid.An), { done: "• Làm 1 bài, ôn 1/7 ngày, 115 phút.", none: false, num: "1|1/7|115", days: "––––––1" }); await t.check("báo cáo tuần của An"); await t.snap("tin-nhan", "#rpMsg");
    t.is("báo cáo tuần của Lan", await report(kid.Lan), { done: "• Làm 1 bài, ôn 1/7 ngày, 118 phút.", none: false, num: "1|1/7|118", days: "––––––1" });
    // hai đề ra giấy các ngày trước, lưu khi app chưa ghi số giây (s: 0): thêm ngày ôn, thêm bài, không thêm phút
    await p.evaluate((an) => { const d = JSON.parse(localStorage.getItem("ontap_db_v1")); [["6", "de2", 28], ["7", "de3", 32]].forEach(([day, de, r]) => d.results.push({ id: "ux29-cu-" + day, userId: an, source: "bank", refId: "toan9-vao10-" + de, subject: "Toán", label: "Toán 9 · Thi thử vào 10 · " + de, mode: "self", r, t: 40, s: 0, wrongTopics: [], at: new Date(`2026-12-0${day}T19:00:00`).toISOString() }));
      localStorage.setItem("ontap_db_v1", JSON.stringify(d)); }, kid.An);
    await p.reload(); t.is("báo cáo tuần của An, ba đề ra giấy", await report(kid.An), { done: "• Làm 3 bài, ôn 3/7 ngày, 115 phút.", none: false, num: "3|3/7|115", days: "––––111" });
    await t.enter(kid.An, "#/home", "#today"); t.is("Hôm nay của An, chuỗi 3 ngày", [await t.txt("#streak .big"), await t.all("#badges .bdg-got .badge")], ["3 ngày liền", ["Chuỗi 3 ngày"]]);
    t.is("tab Kết quả của An, ba đề ra giấy", await stats(), ["3 bài trong 7 ngày", "– Điểm trung bình tháng", "3 ngày ôn liên tiếp"]);
  };
  // ba phần, mỗi phần sáng và tối: sáu lượt độc lập (mỗi lượt một context), chạy cùng lúc cho nhanh
  const RUNS29 = [["chủ đề ít câu", "2026-12-08T19:30:00", few29], ["kì tự tạo", "2026-12-08T19:30:00", kiRieng29], ["tự luận", "2026-12-08T16:00:00", tuLuan29]];
  await Promise.all(RUNS29.flatMap(([name, at, flow]) => ["light", "dark"].map((sc) => run29(sc, name, at, flow))));
  { // ghép ảnh sáng/tối cạnh nhau (tests/screenshots/ux29/<tên>.jpg)
    const gp = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
    for (const n of UX29_SHOTS) {
      if (!ux29.shots.includes(n + "-light") || !ux29.shots.includes(n + "-dark")) continue;
      const img = (sc) => "data:image/png;base64," + fs.readFileSync(`${OUTUX29}${n}-${sc}.png`).toString("base64");
      await gp.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start"><img src="${img("light")}" width="360"><img src="${img("dark")}" width="360"></body>`);
      await gp.screenshot({ path: `${OUTUX29}${n}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    }
    await gp.close();
  }
  const ux29OK = !ux29.problems.length && ux29.done.length === RUNS29.length * 2 && UX29_SHOTS.every((n) => ux29.shots.includes(n + "-light") && ux29.shots.includes(n + "-dark"))
    && JSON.stringify(ux29.txt) === JSON.stringify({ min: 5, n: 10, vi: ["Đang mở bộ ôn…", "Rời bộ ôn?", "Ôn 3 câu: " + FEW29], en: ["Opening the practice set…", "Leave this practice set?", "Practise 3 questions: Reading", "Practise 1 question: Reading"], old: [], kept: [] });
  console.log("UX29:", ux29.done.join(", "), JSON.stringify(ux29.txt), "problems:", ux29.problems);

  step("offline (L13)");
  /* sw.js đệm đủ file của app: so danh sách FILES với các file trong repo (thiếu thì mất mạng là hỏng, thừa thì không cài được).
     Đề có sẵn: chỉ danh mục data/banks/index.js nằm trong FILES; file câu hỏi vào đệm khi mở đề. */
  const sw = new Function("self", fs.readFileSync(ROOT + "sw.js", "utf8") + "\nreturn { VERSION, FILES };")({ addEventListener() {} });
  const ls = (dir, re) => fs.readdirSync(ROOT + dir).filter((n) => re.test(n)).map((n) => dir + n);
  const want = ["./", "manifest.webmanifest"].concat(ls("css/", /\.css$/), ls("js/", /\.js$/), ls("data/", /\.js$/), ["data/banks/index.js"], ls("fonts/", /\.(css|woff2)$/), ls("icons/", /\./), ls("icons/avatars/", /\.svg$/),
    fs.readdirSync(ROOT + "modules").map((m) => `modules/${m}/index.html`));
  const swList = { missing: want.filter((f) => !sw.FILES.includes(f)), extra: sw.FILES.filter((f) => !want.includes(f)) };
  /* Chữ (luật trong CLAUDE.md, “Quy ước code”): Lora (var(--display)) chỉ ở điểm to (.score), cả css/app.css lẫn 4 bài ôn (từ Phiên Logo,
     14/12/2026, logo trên thanh trên là SVG, không còn chữ OnUp bằng Lora ở .brand); các quy tắc đó không ghi tabular-nums (chữ số bằng nhau
     và dấu phẩy của Lora rộng); h1,h2,h3 có line-height 1.35; css/app.css không ghi độ đậm 800 (chỉ có font 400–700). */
  const fontBad = ["css/app.css"].concat(fs.readdirSync(ROOT + "modules").map((m) => `modules/${m}/index.html`)).flatMap((f) => {
    const css = fs.readFileSync(ROOT + f, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), bad = [];
    const disp = css.match(/[^{}]*\{[^{}]*var\(--display\)[^{}]*\}/g) || [], sels = disp.map((r) => r.slice(0, r.indexOf("{")).trim()).join();
    if (sels !== ".score") bad.push(f + ": Lora ở " + sels);
    disp.filter((r) => /tabular-nums/.test(r)).forEach((r) => bad.push(f + ": tabular-nums ở " + r.trim().slice(0, 40)));
    const h = css.match(/(^|\})\s*h1,h2,h3\{[^}]*\}/);
    if (!h || !/line-height:1\.35/.test(h[0])) bad.push(f + ": h1,h2,h3 chưa có line-height 1.35");
    if (f === "css/app.css" && /font-weight:800|font:800/.test(css)) bad.push(f + ": còn độ đậm 800");
    return bad;
  });
  // Tải trang một lần (service worker cài và đệm), rồi mất mạng: tải lại vẫn vào được, đăng nhập, mở bài ôn và đề ngân hàng.
  const off = await newContext({ storageState: state, viewport: { width: 390, height: 844 } });
  await localConfig(off);
  watchOut(off);
  const swSeen = [], leaked = []; let offline = false;
  off.on("request", (r) => { if (r.serviceWorker()) swSeen.push(r.url()); });
  off.on("response", (r) => { if (offline && /^http/.test(r.url()) && !r.fromServiceWorker()) leaked.push(r.url()); }); // mất mạng: mọi file phải do service worker trả
  const op = await off.newPage();
  op.on("pageerror", (e) => errs.push("pageerror offline: " + e.message));
  let expectFail = null;
  op.on("console", (m) => { if (m.type() === "error" && !(expectFail && expectFail.test(m.location().url || ""))) errs.push("console offline: " + m.text() + " " + (m.location().url || "")); });
  await op.goto(BASE + "/");
  await op.evaluate(() => navigator.serviceWorker.ready); await op.waitForFunction(() => !!navigator.serviceWorker.controller);
  const cache = await op.evaluate(async () => { const k = await caches.keys(), c = await caches.open(k[0]); return { names: k, urls: (await c.keys()).map((r) => r.url) }; });
  /* File câu hỏi chỉ vào đệm khi đã mở: Bin mở một đề Toán 4 khi còn mạng (4-toan.js vào đệm), rồi về màn hình đăng nhập. */
  await op.click(`.tile[data-u="${ids.Bin}"]`); await op.fill("#pinIn", PINS.Bin); await op.waitForTimeout(400);
  await op.goto(BASE + "/#/quiz/toan4-ck1-de1"); await op.waitForSelector("#qPractice");
  await op.evaluate(() => Store.setSession(null));
  /* Đổi VERSION: activate của sw.js chép file câu hỏi đã mở từ đệm cũ sang đệm mới rồi xóa đệm cũ (keepBanks). Playwright
     không thay được sw.js lúc trình duyệt kiểm tra bản mới, nên chạy hàm activate của sw.js ngay trong trang (CacheStorage
     giống hệt trong service worker), với một đệm cũ dựng tay: 4-tv.js (Bin đã mở Tiếng Việt ở bản trước), danh mục và
     js/cu.js của bản cũ (không được chép). */
  const swSrc = fs.readFileSync(ROOT + "sw.js", "utf8"), tvSrc = "/* ban-cu */\n" + fs.readFileSync(ROOT + "data/banks/4-tv.js", "utf8");
  const bump = await op.evaluate(async ({ swSrc, tvSrc }) => {
    const old = await caches.open("onup-v0-cu"), js = (t) => new Response(t, { headers: { "content-type": "text/javascript" } }), at = (f) => location.origin + "/" + f;
    await old.put(at("data/banks/4-tv.js"), js(tvSrc)); await old.put(at("data/banks/index.js"), js("/* ban-cu */")); await old.put(at("js/cu.js"), js("/* ban-cu */"));
    const on = {};
    new Function("self", swSrc)({ addEventListener: (t, f) => (on[t] = f), clients: { claim: () => Promise.resolve() } });
    let done; on.activate({ waitUntil: (p) => (done = p) }); await done;
    const now = await caches.open((await caches.keys())[0]), text = async (f) => { const r = await now.match(at(f)); return r ? (await r.text()).slice(0, 12) : null; };
    return { keys: (await caches.keys()).join(), n: (await now.keys()).length, tv: await text("data/banks/4-tv.js"), toan: !!(await text("data/banks/4-toan.js")),
      index: await text("data/banks/index.js"), cu: await text("js/cu.js") };
  }, { swSrc, tvSrc });
  /* Mất mạng: setOffline chưa chặn hết request của service worker, nên chặn thêm mọi request bằng route (có cờ ở đầu file,
     route áp dụng cả cho service worker) và bỏ đệm HTTP của trình duyệt. Chỉ còn đệm của service worker. */
  await off.setOffline(true); offline = true;
  await off.route("**/*", (r) => r.abort("internetdisconnected"));
  await (await off.newCDPSession(op)).send("Network.clearBrowserCache");
  await op.reload(); await op.waitForSelector(`.tile[data-u="${ids.Bin}"]`, { timeout: 5000 }).catch(() => {});
  /* Font đã tải ở màn đăng nhập khi mất mạng (đệm của service worker): chỉ còn Noto Sans. Trước Phiên Logo (14/12/2026) chữ OnUp trên thanh
     trên viết bằng Lora nên có cả "Lora,Noto Sans"; logo nay là SVG, màn này không còn chữ nào dùng Lora (Lora chỉ ở điểm to .score của màn
     kết quả), trình duyệt không tải file Lora. File Lora vẫn trong FILES của sw.js (bước này so FILES với thư mục fonts/). */
  const offFonts = await op.evaluate(async () => { await document.fonts.ready; return [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family))].sort().join(); });
  const ol = { login: !!(await op.$(`.tile[data-u="${ids.Bin}"]`)), fonts: offFonts };
  await op.click(`.tile[data-u="${ids.Bin}"]`); await op.fill("#pinIn", PINS.Bin); await op.waitForTimeout(400);
  ol.who = await op.evaluate(() => (Store.sessionUser() || {}).name);
  await op.goto(BASE + "/#/play/ioe-4"); await op.waitForTimeout(1200);
  const offFrame = op.frames().find((x) => /modules\/ioe-4/.test(x.url()));
  ol.play = !!offFrame && (await offFrame.evaluate(() => document.title + " · " + window.ONTAP_NS));
  await op.goto(BASE + "/#/quiz/toan4-ck1-de1"); await op.waitForTimeout(300);
  await op.click("#qPractice"); await op.waitForTimeout(200);
  ol.quiz = !!(await op.$(".qcard")) && !!(await op.$(".opt, #qzFill"));
  await op.screenshot({ path: OUT + "17-offline-quiz.png", fullPage: true });
  await op.goto(BASE + "/#/quiz/tv4-ck1-de1"); await op.waitForSelector("#qPractice", { timeout: 5000 }).catch(() => {});
  ol.keptTv = !!(await op.$("#qPractice")); // đề Tiếng Việt mở ở bản trước, chép sang đệm mới
  expectFail = /\/data\/banks\/4-ta\.js$/; // đề chưa mở lần nào: trình duyệt báo lỗi tải file này, đúng như mong đợi
  await op.goto(BASE + "/#/quiz/ta4-ck1-de1"); await op.waitForSelector("#qRetry", { timeout: 5000 }).catch(() => {});
  ol.notOpened = /Can't load this test/.test(await op.textContent("#view")) && !!(await op.$("#qRetry")) && !(await op.$("#qPractice")); // đề Tiếng Anh: báo bằng tiếng Anh (TA2); bản tiếng Việt thử ở bước 360px (tv4-ck1-de1)
  await op.screenshot({ path: OUT + "17b-offline-de-chua-mo.png", fullPage: true });
  expectFail = null;
  await op.goto(BASE + "/index.html"); await op.waitForTimeout(300); // trang chưa đệm riêng: trả về trang chính
  ol.other = await op.evaluate(() => !!document.querySelector("#view .tile, #view .hero"));
  offline = false; await off.close();
  console.log("offline:", ol, "font rules:", fontBad, "sw list:", swList, "sw version:", sw.VERSION, "cache:", cache.names, cache.urls.length, "new version:", bump, "sw requests:", swSeen.length, "leaked:", leaked);
  const offlineOK = !swList.missing.length && !swList.extra.length && !fontBad.length && cache.names.join() === sw.VERSION && cache.urls.length === sw.FILES.length && cache.urls.every((u) => u.startsWith(BASE + "/"))
    && bump.keys === sw.VERSION && bump.n === sw.FILES.length + 2 && bump.tv === "/* ban-cu */" && bump.toan && bump.index !== "/* ban-cu */" && bump.cu === null
    && swSeen.length > 0 && !leaked.length && ol.login && ol.fonts === "Noto Sans" && ol.who === "Bin" && /Global Success 4/.test(ol.play) && ol.quiz && ol.keptTv && ol.notOpened && ol.other;

  step("service worker: one set of files per page load (L19)");
  /* Service worker đã cài. Mọi file của app chậm 6 giây: trang vẫn hiện trước 6 giây (cả bộ lấy từ đệm), không lỗi JS,
     và trang HTML đến muộn không ghi vào đệm. Rồi chỉ js/app.js chậm 6 giây, js/store.js có bản mới: không được chạy
     app.js cũ cùng store.js mới. Route của context áp dụng cho request do service worker gửi (cờ ở đầu file). */
  const sc = await newContext({ storageState: state, viewport: { width: 390, height: 844 } });
  await localConfig(sc); watchOut(sc);
  const sp19 = await sc.newPage();
  sp19.on("pageerror", (e) => errs.push("pageerror L19: " + e.message));
  sp19.on("console", (m) => { if (m.type() === "error") errs.push("console L19: " + m.text()); });
  const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
  await sp19.goto(BASE + "/"); await sp19.evaluate(() => navigator.serviceWorker.ready); await sp19.waitForFunction(() => !!navigator.serviceWorker.controller);
  const html = fs.readFileSync(ROOT + "index.html", "utf8");
  const slowAll = (r) => sleep(6000).then(() => (r.request().url() === BASE + "/" ? r.fulfill({ contentType: "text/html", body: html + "<!-- ban-moi -->" }) : r.fallback())).catch(() => {});
  await sc.route("**/*", slowAll);
  let t19 = Date.now();
  await sp19.reload({ waitUntil: "commit" }); await sp19.waitForSelector(".tile", { timeout: 20000 });
  const s19 = { slowAll: Date.now() - t19 };
  await sleep(Math.max(0, 7500 - s19.slowAll)); // trang HTML từ mạng đã đến (sau 6 giây)
  s19.cachedHtml = await sp19.evaluate((v) => caches.open(v).then((c) => c.match(location.origin + "/")).then((r) => r.text()).then((t) => t.includes("ban-moi")), sw.VERSION);
  await sc.unroute("**/*", slowAll);
  const appSrc = fs.readFileSync(ROOT + "js/app.js", "utf8"), storeSrc = fs.readFileSync(ROOT + "js/store.js", "utf8");
  await sc.route("**/js/app.js", (r) => sleep(6000).then(() => r.fulfill({ contentType: "text/javascript", body: appSrc + "\nwindow.__swApp = 'new';" })).catch(() => {}));
  await sc.route("**/js/store.js", (r) => r.fulfill({ contentType: "text/javascript", body: "window.__swStore = 'new';\n" + storeSrc }));
  t19 = Date.now();
  await sp19.reload({ waitUntil: "commit" }); await sp19.waitForSelector(".tile", { timeout: 20000 });
  s19.mixedMs = Date.now() - t19;
  s19.mixed = await sp19.evaluate(() => (window.__swApp || "old") + " app.js, " + (window.__swStore || "old") + " store.js");
  await sc.close();
  console.log("L19:", s19);
  const swOK = s19.slowAll < 6000 && !s19.cachedHtml && s19.mixed === "new app.js, new store.js";
  step("admin page in local mode");
  // Trang admin của chủ app (admin.html) chỉ dùng với bản đám mây: ở bản lưu trên máy chỉ báo, không tải gì từ mạng (outReqs).
  const ap = await ctx.newPage();
  ap.on("pageerror", (e) => errs.push("pageerror admin: " + e.message));
  await ap.goto(BASE + "/admin.html"); await ap.waitForSelector("#noCloud");
  const adminLocal = /chỉ dùng với bản đám mây/.test(await ap.textContent("#noCloud")) && !(await ap.evaluate(() => !!window.supabase || !!document.querySelector("#adLogin")));
  await ap.close();
  const cloudMode = await page.evaluate(() => !!(window.Store.cloud || window.LocalStore));
  console.log("local mode:", !cloudMode, "requests outside " + HOST + ":", outReqs);
  const real = errs;
  console.log("ERRORS:", real);
  console.log("reveal (U1):", rv);
  // Mỗi bước một cờ; bước nào sai thì in tên cờ để tìm cho nhanh.
  const flags = { reveal: !rv.length, errors: !real.length, localMode: !cloudMode, noOutside: !outReqs.length, backupOK, offlineOK, cloudOK, results5: db.results.length === 5, banks1: db.banks.length === 1, dataOK: !dataErrs.length,
    migOK, calOK, reportOK, modGuardOK, examGuardOK, pinLockOK, routeOK, pinAutoOK, ok360, gradesOK, noAnswerOK, homeScreenOK, labelsOK, swOK, adminLocal, k2OK, k3OK, k4OK, r1OK, ta1OK, ta2OK, modViOK, fix9eOK, ux1OK, ux2OK, l27OK, modNumOK, overlapOK, l36OK, l37OK, l40OK, l42OK, pickOK, ux4OK, artOK, ux5OK, numOK, l29OK, k5OK, l47OK, figOK, fill9yOK, ux6LocalOK, l38OK, mod9oOK, s9sOK, nIoeOK, ux7OK, ux8OK, ux9OK, ux11OK, ux10OK, ux12OK, ux14OK, ux15OK, ux22OK, l54OK, l58OK, ux23aOK, ux23bOK, ux23cOK, ux17OK, ux16OK, ux20OK, ux24OK, ux18OK, ux19OK, ux21OK, ux26OK, themeOK, sealOK, logoOK, fix9afOK, ux29OK };
  const failed = Object.keys(flags).filter((k) => !flags[k]);
  if (failed.length) { console.error("E2E FAILED:", failed.join(", ")); process.exitCode = 1; } else console.log("E2E OK");
  await browser.close();
})();
