/* Chạy giao diện bản đám mây trong Chromium với máy chủ Supabase giả (tests/supabase/fake-backend.js) và Edge Function
   admin thật (chủ app tạo tài khoản). Trình duyệt gọi máy chủ giả qua page.exposeFunction, không cần mạng.
   Chạy: python3 -m http.server 8000 &  rồi  node tests/supabase/cloud-e2e.js   (in "CLOUD E2E OK")
   Luồng: đăng nhập tên đăng nhập + mật khẩu (ghi nhớ; thẻ “Chưa có tài khoản?”, thẻ nhắc dữ liệu cũ của bản lưu trên máy)
   → bắt đổi mật khẩu tạm → khu phụ huynh (thẻ “Bắt đầu trong 3 bước”, UX3) → thêm hồ sơ con (PIN 4 số tùy chọn) → “Cho con học” mở
   “Ai đang học?” → con nhập PIN, làm đề, kết quả lên máy chủ (con thứ hai làm một đề Tiếng Anh: màn làm đề bằng tiếng Anh, TA2;
   UX6: máy chủ giả làm lượt gửi kết quả lỗi (be.failResults) → màn kết quả ghi “Sẽ gửi cho bố mẹ khi có mạng”, trang chính có dòng
   “1 bài chưa gửi” → tắt lỗi, bấm Gửi lại; khu phụ huynh trên cùng máy cũng có dòng đó)
   → tab mới: nhập lại mật khẩu vào khu phụ huynh → báo cáo tuần, đổi mật khẩu, đặt mã mở nhanh (UX3; tab mới nữa vào bằng mã đó),
   chuyển dữ liệu máy này, đăng xuất (hỏi mật khẩu trước, UX3b; xóa mã) → máy không ghi nhớ (không đặt được mã) → tài khoản bị khóa.
   Mỗi màn hình kiểm tra ở 360px như tests/e2e.js (không cuộn ngang, nút cao ≥ 44px, chữ ≥ 13px); ảnh sáng và tối lưu ở
   tests/screenshots/cloud/ (thêm bản ghép sáng/tối cạnh nhau <tên>.jpg để xem nhanh). Lượt tối chạy với CAPTCHA bật. Cuối cùng kiểm tra service worker (sw.js) không làm hỏng bản
   đám mây và không đệm request ra ngoài app, rồi trang admin của chủ app (admin.html): tài khoản gia đình thấy “Không có
   quyền”; chủ app xem số liệu nhanh, tìm, lọc, tạo tài khoản, xem nhanh, ghi chú, đặt lại mật khẩu, khóa, mở khóa, xóa,
   nhật ký. */
// Cho route và sự kiện request của Playwright áp dụng cả cho service worker (xem tests/e2e.js).
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = "1";
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const nodeCrypto = require("crypto");
const { pathToFileURL } = require("url");
const { createBackend } = require("./fake-backend.js");
const { createFakeSupabase } = require("./fake-client.js");
const { quetVien, quetChe, vienO, soVien } = require("../do-vien.js"); // viền focus, viền ô nhập từ 3:1 với nền (UI3b), viền không bị khung cắt (UI3c), chỗ đang focus không khuất sau thanh dính (UI3d)

const BASE = process.env.BASE_URL || "http://localhost:8000";
/* Dữ liệu của app nạp trong node (như run.sh): lịch mặc định và danh mục đề, cho kiểm tra "tài khoản cũ nhận lịch mới". */
const loadData = (f) => { const c = { window: {} }; c.window.window = c.window; require("vm").runInNewContext(fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"), c); return c.window; };
const SEED_EVENTS = loadData("data/calendar-2026-2027.js").ONTAP_SEED_EVENTS, SEED_BANK_IDS = loadData("data/banks/index.js").ONTAP_SEED_BANKS.map((b) => b.id);
/* Số câu riêng của đề ngẫu nhiên Toán 4 cuối kì I (kiểm tra K3) đếm trong file câu hỏi, không ghi cứng: thêm câu vào kho không phải sửa bước
   (Phiên BS4-5-hk1-toan-tv). Kho = câu riêng + 3 đề × 25 câu. */
const K3_RIENG = loadData("data/banks/4-toan.js").ONTAP_SEED_QUESTIONS["toan4-ck1-ngau-nhien"].questions.length, K3_KHO = K3_RIENG + 75;
/* Khối đang bật (active: true trong data/grades.js; lớp 9 bật ở Phiên RS9, lớp 12 ở Phiên RS12, lớp 5 ở Phiên RS5, lớp 7 ở Phiên RS7, lớp 8 ở Phiên RS8, lớp 10 ở Phiên RS10, lớp 11 ở Phiên RS11). Bật thêm khối thì thêm vào đây cùng lúc (tests/e2e.js cũng có ON). */
const ON = [4, 5, 6, 7, 8, 9, 10, 11, 12];
const ALL_TAB = ON.length === 2 ? "Cả hai khối" : "Mọi khối"; // tab đầu của lịch thi khi có nhiều khối
// chữ "Lớp …" của khối chưa bật: không được hiện ở đâu (Lịch các khối mới)
const HIDDEN_GRADE = `Lớp (${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((g) => !ON.includes(g)).join("|")})(,|$)`;
/* Cả lần chạy dùng một ngày "hôm nay" cố định, không theo ngày chạy (L28), như tests/e2e.js: mỗi lượt (sáng, tối) tạo máy chủ giả với
   be.clock bắt đầu ở TODAY; Edge Function admin và mọi context (device()) theo cùng giờ đó, giờ đi như thường. Chữ mong đợi theo kì thi
   gần nhất (thẻ của con “Kiểm tra giữa học kì I còn N ngày”, nhóm kì thi ở tab Bài ôn) ghi theo ngày này. */
const TODAY = "2026-10-21T07:00:00";
const OUT = path.join(__dirname, "..", "screenshots", "cloud");
fs.mkdirSync(OUT, { recursive: true });
const FAKE_CLIENT = fs.readFileSync(path.join(__dirname, "fake-client.js"), "utf8");
const CONTACT = "https://zalo.me/0912345678", SIGNUP = "https://zalo.me/0912345678?moi", SIGNUP_TXT = "Nhắn Zalo cho cô Lan để được mời";
/* Hai khóa liên hệ của js/config.js thật (L72): trang đang chạy phải có chỗ bấm ở “Quên mật khẩu?”. Các khóa khác luôn là của máy chủ giả. */
const REAL_CONTACT = (({ contactText, contactUrl }) => ({ contactText, contactUrl }))(loadData("js/config.js").ONTAP_CONFIG);
/* signup: điền signupText, signupUrl (thẻ “Chưa có tài khoản?”); không thì để trống, thẻ phải dùng contactText, contactUrl. contact: hai khóa liên
   hệ (mặc định là cách liên hệ giả của kiểm thử). */
const config = (siteKey, signup, contact = { contactText: "Nhắn Zalo cho cô Lan", contactUrl: CONTACT }) => `window.ONTAP_CONFIG = { supabaseUrl: "https://fake.supabase.co", supabaseAnonKey: "anon-key", turnstileSiteKey: ${JSON.stringify(siteKey || "")},
  contactText: ${JSON.stringify(contact.contactText)}, contactUrl: ${JSON.stringify(contact.contactUrl)}, signupText: ${JSON.stringify(signup ? SIGNUP_TXT : "")}, signupUrl: ${JSON.stringify(signup ? SIGNUP : "")} };`;
/* Thay cho script Cloudflare Turnstile (không có mạng): trả mã hợp lệ sau một chút, ghi lại ô đã dùng. */
const TURNSTILE_STUB = `window.turnstile = { n: 0, boxes: [], render(host, o) { this.boxes.push(host.id || "?"); const t = "ok-" + Date.now() + "-" + (++this.n); setTimeout(() => o.callback(t), 20); return this.n; }, remove() {} };`;
/* Bảng chia sẻ của máy (navigator.share) giả lập cho nút "Gửi báo cáo" (UX8, như tests/e2e.js): ghi lại dữ liệu được truyền vào. */
const SHARE_STUB = () => {
  window.__share = { calls: [] };
  Object.defineProperty(navigator, "share", { configurable: true, value: (d) => { __share.calls.push(d); return Promise.resolve(); } });
};

/* Như audit trong tests/e2e.js: ở 360px không tràn ngang; mọi button, a.btn, .linkbtn, summary đang hiện cao ≥ 44px; chữ ≥ 13px; chữ không đè
   lên nhau, không tràn khỏi ô, không đè lên ô nhập, hình (chủ app yêu cầu 22/10/2026; cách đo ghi ở audit của tests/e2e.js, hai bản giống nhau);
   không có hai phần tử cùng id, kể cả phần tử đang ẩn (X33, Phiên UX7b). */
const audit = () => {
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
  if (document.documentElement.scrollWidth > innerWidth) bad.push("tràn ngang: rộng " + document.documentElement.scrollWidth + "px");
  document.querySelectorAll("button, a.btn, .linkbtn, summary").forEach((el) => { const h = el.getBoundingClientRect().height; if (shown(el) && h < 44) bad.push(`nút "${el.textContent.trim().slice(0, 24)}" cao ${Math.round(h)}px`); });
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = tw.nextNode());) {
    const el = n.parentElement, fs = parseFloat(getComputedStyle(el).fontSize);
    if (n.textContent.trim() && shown(el) && fs < 13) bad.push(`chữ "${n.textContent.trim().slice(0, 24)}" ${fs}px`);
  }
  return [...new Set(bad)];
};
/* Phiên UI2 (X32), như btnTone của tests/e2e.js: màu đã vẽ của nút (nền, chữ, opacity) và màu đã tính của token line, muted, sun, sun-ink.
   Nút chính, phím Vào bị tắt: nền line, chữ muted, opacity 1 (offTone); bật: nền sun, chữ sun-ink (onTone). */
const btnTone = (sel) => { const b = document.querySelector(sel), s = getComputedStyle(b), tok = (v) => { const i = document.createElement("i"); i.style.color = `var(${v})`; document.body.appendChild(i); const c = getComputedStyle(i).color; i.remove(); return c; };
  return { dis: b.disabled, bg: s.backgroundColor, color: s.color, op: s.opacity, line: tok("--line"), muted: tok("--muted"), sun: tok("--sun"), sunInk: tok("--sun-ink") }; };
const offTone = (t) => !!t && t.dis && t.bg === t.line && t.color === t.muted && t.op === "1";
const onTone = (t) => !!t && !t.dis && t.bg === t.sun && t.color === t.sunInk && t.op === "1";

// Chữ cái tiếng Việt (như tests/kiem-tra-de.js): màn làm đề Tiếng Anh không được có (TA2).
const CHU_VIET = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/iu;

/* Dữ liệu cũ của bản lưu trên máy (định dạng js/store.js) để thử nút chuyển dữ liệu. */
function localData() {
  const h = (salt, pin) => "s256:" + nodeCrypto.createHash("sha256").update(salt + ":" + pin).digest("hex");
  return {
    v: 1, settings: { schoolName: "Nhà Bin", schoolYear: "2026–2027" },
    users: [
      { id: "a1", role: "admin", name: "Bố Minh", avatar: "🧭", salt: "s1", pinHash: h("s1", "1234") },
      { id: "k1", role: "student", name: "Bông", avatar: "🐼", grade: 6, className: "6A", salt: "s3", pinHash: h("s3", "4321") }
    ],
    events: [], banks: [],
    results: [{ id: "r1", userId: "k1", source: "module", refId: "l6-giua-ki-1", subject: "Toán", label: "Toán · Đề 1", mode: "exam", r: 17, t: 20, s: 1200, at: "2026-10-10T09:00:00.000Z" }],
    seedBanksSeen: []
  };
}

async function run(browser, scheme) {
  const be = createBackend();
  be.clock = new Date(TODAY) - Date.now(); // máy chủ giả ở TODAY (L28); Edge Function admin và trình duyệt (device()) dùng cùng giờ
  const { createHandler, LOGIN_DOMAIN } = await (await import(pathToFileURL(path.join(__dirname, "load-edge.mjs")).href)).loadEdgeFunction();
  be.functions.admin = createHandler({ db: createFakeSupabase((m) => be.handle(m), { service: true }), getUser: be.getUser, now: () => new Date(Date.now() + be.clock) });
  const OWNER_PW = "chu-app-mat-khau-rat-dai-2026";
  const ownerUser = be.addUser("chu.app@" + LOGIN_DOMAIN, OWNER_PW);
  be.T.app_owners.push({ user_id: ownerUser.id, created_at: new Date().toISOString() });
  const mem = new Map(), owner = createFakeSupabase((m) => be.handle(m), { storage: { getItem: (k) => mem.get(k) || null, setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) } });
  await owner.auth.signInWithPassword({ email: "chu.app@" + LOGIN_DOMAIN, password: OWNER_PW });
  const admin = async (body) => { const r = await owner.functions.invoke("admin", { body }); return r.error ? r.error.context.json() : r.data; };
  const TEMP = "tam-7k2m9q", PW = "me-bin-2026", PW2 = "me-bin-moi-2026";
  const acc = (await admin({ action: "create_account", username: "nha.bin", password: TEMP, display_name: "Nhà Bin" })).account;
  // UX27: năm học lưu trên máy chủ cũ (families.school_year): Lịch thi của bản đám mây vẫn ghi năm học của lịch mặc định
  be.T.families.find((f) => f.id === acc.id).school_year = "2025–2026";

  const withCaptcha = scheme === "dark"; // lượt tối chạy với CAPTCHA bật ở cả app và máy chủ
  const withSignup = scheme === "light"; // lượt sáng điền signupText, signupUrl; lượt tối để trống (thẻ dùng contactText, contactUrl)
  be.captchaRequired = withCaptcha;
  const errs = [], problems = [], swOut = [];
  async function device(contact) { // chỗ duy nhất tạo context của trang học và trang admin; contact: hai khóa liên hệ khác mặc định (L72)
    const ctx = await browser.newContext({ viewport: { width: 360, height: 760 }, deviceScaleFactor: 2, colorScheme: scheme });
    await ctx.clock.install({ time: new Date(Date.now() + be.clock) }); // đồng hồ giả lập cùng giờ với máy chủ giả (L28)
    await ctx.exposeFunction("__fakeSupabase", (msg) => be.handle(msg));
    await ctx.addInitScript(FAKE_CLIENT);
    // app mặc định giao diện sáng (UI3): lượt "dark" đặt "Theo máy" để colorScheme tối vẫn ra giao diện tối như trước
    await ctx.addInitScript(() => { try { if (!localStorage.getItem("ontap_theme_v1")) localStorage.setItem("ontap_theme_v1", "auto"); } catch (e) {} });
    if (withCaptcha) await ctx.addInitScript(TURNSTILE_STUB);
    await ctx.route("**/js/config.js", (r) => r.fulfill({ contentType: "text/javascript", body: config(withCaptcha ? "0x4AAAAAAAtest" : "", withSignup, contact) }));
    await ctx.route(/challenges\.cloudflare\.com/, (r) => r.abort());
    await ctx.route(/cdn\.jsdelivr\.net|fonts\.g/, (r) => r.abort()); // không cần mạng
    await ctx.route(/fake\.supabase\.co/, (r) => r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: "[]" }));
    ctx.on("request", (r) => { if (r.serviceWorker() && !r.url().startsWith(BASE + "/")) swOut.push(r.url()); }); // service worker gửi ra ngoài app: phải không có
    ctx.on("page", (pg) => {
      pg.on("pageerror", (e) => errs.push("pageerror: " + e.message));
      pg.on("console", (m) => { if (m.type() === "error" && !/net::|Failed to load resource/.test(m.text())) errs.push("console: " + m.text()); });
    });
    return ctx;
  }
  const wait = (page, ms) => page.waitForTimeout(ms || 250);
  /* UI3b (X92, X93), UI3c (X105): viền ô nhập đo ở mọi ảnh (vienO trong shot). Viền focus đo bằng cách bấm Tab đi hết trang (quetVien): thấy đủ bốn
     cạnh, không bị khung có overflow cắt, từ 3:1 với nền; ở Các con, Lịch thi, Cài đặt của Khu phụ huynh (vienP) và ở trang admin (vienAd). UI3d
     (X106): cũng ở các màn đó, đi bằng Tab, Shift+Tab mà để trình duyệt tự cuộn thì không chỗ dừng nào khuất sau thanh trên (quetChe). Các
     màn của bản lưu trên máy: bước "focus ring and field borders (UI3b)" của tests/e2e.js. */
  const vien = { so: soVien(), sai: [], say: (x) => vien.sai.push("UI3b · " + x) };
  const vienTab = async (page, ten) => { const o = { ten, say: vien.say, so: vien.so }; await quetVien(page, o); await quetChe(page, o); }, vienP = (page, ten) => vienTab(page, "Khu phụ huynh, " + ten);
  /* Kiểm tra 360px rồi chụp ảnh (cả trang, từ đầu trang; ẩn toast). Thanh tab dưới của con (#tabbar, UX1) cố định ở mép màn hình:
     chụp cả trang thì ghim tạm xuống cuối trang như pinTabs của tests/e2e.js. */
  async function shot(page, name) {
    await page.evaluate(() => { window.scrollTo(0, 0); const t = document.getElementById("toast"); if (t) t.hidden = true; });
    (await page.evaluate(audit)).forEach((x) => problems.push(`${name}: ${x}`));
    await vienO(page, { ten: name, say: vien.say, so: vien.so });
    const pin = (on) => page.evaluate((on) => { const b = document.querySelector("#tabbar"); if (!b) return; b.style.position = on ? "absolute" : ""; b.style.top = on ? document.documentElement.scrollHeight - b.offsetHeight + "px" : ""; }, on);
    await pin(true); await page.screenshot({ path: path.join(OUT, `${name}-${scheme}.png`), fullPage: true }); await pin(false);
  }
  // tên kì trong tên đề tiếng Anh có gạch nối không ngắt (U+2011, nb() của Phiên UX24, X74): đổi về "-" để so chữ
  const text = (page, sel) => page.textContent(sel).then((t) => t.replace(/\s+/g, " ").replace(/\u2011/g, "-").trim(), () => "");
  const tile = (page, name) => page.click(`.tile:has(.nm:text-is("${name}"))`);
  const WHO = 'h1:text-is("Ai đang học?")'; // màn hình "Ai đang học?" (text= khớp cả lời ghi trên thẻ Bắt đầu của khu phụ huynh)
  const pad = async (page, digits) => { for (const k of digits) await page.click(`.pad button[data-k="${k}"]`); await wait(page, 300); };
  const until = async (page, fn) => { for (let i = 0; i < 40 && !fn(); i++) await wait(page, 100); return fn(); };
  /* Chờ service worker điều khiển trang (sel: ô có trên trang sau khi tải lại). Trang vừa đăng kí service worker không
     được điều khiển ngay (clients.claim chạy khi kích hoạt xong, có khi sau khi trang đã tải), thỉnh thoảng chờ 30 giây
     vẫn chưa có controller: chưa có thì tải lại trang một lần rồi chờ. */
  async function swControl(page, sel) {
    await page.evaluate(() => navigator.serviceWorker.ready);
    if (!(await page.evaluate(() => !!navigator.serviceWorker.controller))) { await page.reload(); await page.waitForSelector(sel); }
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  }
  /* Thẻ liên hệ trên trang đăng nhập: đường và chữ của link trong #sel. */
  const linkOf = (page, sel) => page.$eval(sel + " a", (a) => a.getAttribute("href") + " · " + a.textContent).catch(() => "");
  const c = {};
  /* Nút xem mật khẩu, mã PIN (U1), như revealTry trong tests/e2e.js: ô (đã có chữ) có nút ngay sau nó; bấm thì type="text",
     aria-pressed="true", bấm lại thì ẩn; giá trị, focus, vị trí con trỏ, autocomplete giữ nguyên. Ngoại lệ (UX4, X2): ô có
     data-reveal="<id>" (bàn phím PIN, #pinIn) dùng nút chữ đặt sẵn, không có aria-label ("Hiện số" ↔ "Giấu số"), ô ẩn khỏi mắt (≤ 1px). Chỗ sai ghi vào rv. */
  const rv = [];
  const eyeOf = (page, sel) => page.$eval(sel, (i) => (i.dataset.reveal ? "#" + i.dataset.reveal : null)).then((x) => x || sel + " + .reveal-btn");
  const eye = async (page, sel) => page.click(await eyeOf(page, sel));
  const types = (page, ...sels) => Promise.all(sels.map((x) => page.$eval(x, (i) => i.type))).then((t) => t.join());
  async function revealTry(page, sel, what) {
    const st = () => page.$eval(sel, (i) => { const pre = !!i.dataset.reveal, b = pre ? document.getElementById(i.dataset.reveal) : i.nextElementSibling, shown = (el) => el.offsetParent !== null;
      return { pre, type: i.type, btn: !!b && b.matches("button.reveal-btn[type=button]") && !!b.querySelector("svg"), pressed: b && b.getAttribute("aria-pressed"), label: b && (pre ? [...b.querySelectorAll("span")].filter(shown).map((x) => x.textContent).join() : b.getAttribute("aria-label")),
        hidden: !pre || i.getBoundingClientRect().width <= 1, value: i.value, focus: document.activeElement === i, caret: i.selectionStart, mode: i.getAttribute("inputmode"), ac: i.getAttribute("autocomplete") }; });
    await page.focus(sel); await page.$eval(sel, (i) => i.setSelectionRange(1, 1));
    const a = await st(); await eye(page, sel);
    const b = await st(); await eye(page, sel);
    const d = await st();
    const good = (x, type, pressed, verb) => x.btn && x.type === type && x.pressed === pressed && x.label === (x.pre ? (verb === "Hiện" ? "Hiện số" : "Giấu số") : verb + " " + what) && x.hidden && x.value === a.value && x.focus && x.caret === 1 && x.mode === a.mode && x.ac === a.ac;
    if (!a.value || !good(a, "password", "false", "Hiện") || !good(b, "text", "true", "Ẩn") || !good(d, "password", "false", "Hiện")) rv.push(sel + ": " + JSON.stringify([a, b, d]));
  }
  const rvIs = (ok, msg) => { if (!ok) rv.push(msg); };

  /* ---- máy của gia đình: đăng nhập (ghi nhớ), đổi mật khẩu tạm ---- */
  const home = await device();
  const p = await home.newPage();
  await p.goto(BASE + "/");
  await p.waitForSelector("#loginForm");
  await shot(p, "c1-dang-nhap");
  c.ux27 = { login: await text(p, "#view h1 + p") }; // UX27 (X83): lời đầu màn đăng nhập nói với người lớn, không gọi tên vai
  c.contact = await linkOf(p, "#contact");
  // S1: thẻ “Chưa có tài khoản?” dưới form; máy không có dữ liệu bản lưu trên máy thì không có thẻ nhắc dữ liệu cũ
  c.signup = { text: await text(p, "#signup"), link: await linkOf(p, "#signup"),
    below: await p.evaluate(() => !!(document.querySelector("#loginForm").compareDocumentPosition(document.querySelector("#signup")) & Node.DOCUMENT_POSITION_FOLLOWING)) };
  c.oldData = { none: !(await p.$("#oldData")) };
  // L72: với hai khóa liên hệ của js/config.js thật, dòng “Quên mật khẩu?” là link https mở tab mới, cao ≥ 44px (máy riêng; audit trong shot)
  const realDev = await device(REAL_CONTACT), qr = await realDev.newPage();
  await qr.goto(BASE + "/"); await qr.waitForSelector("#loginForm");
  c.l72 = await qr.$eval("#contact", (d) => { const a = d.querySelector("a"); return { lead: d.querySelector("span").textContent, text: a && a.textContent, href: a && a.getAttribute("href"), blank: !!a && a.target === "_blank" && a.rel === "noopener", h: a ? Math.round(a.getBoundingClientRect().height) : 0 }; });
  await shot(qr, "c1c-dang-nhap-lien-he-that");
  await realDev.close();
  await p.fill("#lUser", "nha.bin"); await p.fill("#lPass", "sai-mat-khau");
  await revealTry(p, "#lPass", "mật khẩu");
  await eye(p, "#lPass"); await shot(p, "c1-dang-nhap-hien-mat-khau");
  await p.click("#lGo"); await p.waitForSelector("#loginErr .fb");
  c.wrong = await text(p, "#loginErr");
  rvIs((await types(p, "#lPass")) === "password", "đăng nhập: gửi sai vẫn hiện"); // gửi form: ẩn lại
  await p.fill("#lUser", "Nha.Bin"); await p.fill("#lPass", TEMP); await p.check("#lRemember");
  await p.click("#lGo"); await p.waitForSelector("#npForm");
  await shot(p, "c2-doi-mat-khau-tam");
  await p.fill("#pwNew", PW); await p.fill("#pwNew2", PW + "x");
  for (const x of ["#pwNew", "#pwNew2"]) await revealTry(p, x, "mật khẩu");
  await eye(p, "#pwNew"); await eye(p, "#pwNew2"); await p.click("#npForm [type=submit]");
  c.mismatch = await text(p, "#pwErr");
  rvIs((await types(p, "#pwNew", "#pwNew2")) === "password,password", "đặt mật khẩu mới: gửi sai vẫn hiện");
  await p.fill("#pwNew2", PW); await p.click("#npForm [type=submit]");
  await p.waitForSelector("text=Khu phụ huynh");
  c.changed = !be.T.families.find((f) => f.username === "nha.bin").must_change_password;
  c.remembered = await p.evaluate(() => !!localStorage.getItem("ontap_sb_auth") && !sessionStorage.getItem("ontap_sb_auth"));
  await shot(p, "c3-khu-phu-huynh-moi");
  // UX2: khu phụ huynh còn ba mục Các con · Lịch thi · Cài đặt; thanh trên không có nút Lịch thi (lịch thi chỉ ở tab, 20/10/2026)
  const tabsOf = (pg) => pg.$$eval(".tabs button", (b) => b.map((x) => x.textContent + (x.getAttribute("aria-pressed") === "true" ? "*" : "")).join());
  c.ux2 = { tabs: await tabsOf(p), topCal: !!(await p.$(".who a")), empty: await text(p, "#kids") };
  // UX3: chưa có hồ sơ con: mục Các con chỉ có thẻ "Bắt đầu trong 3 bước" (bước 1 đang làm, nút thêm trong thẻ), "Cho con học" mờ; nút góc trên là "Chọn hồ sơ khác"
  const startOf = (pg) => pg.evaluate(() => { const st = document.querySelector("#start"); return st ? { steps: [...st.querySelectorAll(".step")].map((x) => x.className.replace("step", "").trim() + ":" + x.querySelector("b").textContent).join("|"),
    text: st.textContent.replace(/\s+/g, " ").trim(), disabled: document.querySelector("#letStudy").disabled, h: Math.round(document.querySelector("#letStudy").getBoundingClientRect().height),
    add: !!st.querySelector("a.btn[href='#/admin/user/new?role=student']"), first: document.querySelector("#kids").firstElementChild.id, rows: document.querySelectorAll("#kids > .row").length,
    link2: [...st.querySelectorAll(".step:nth-child(2) a")].map((a) => a.getAttribute("href") + " · " + a.textContent).join() } : null; }); // link2: link đặt mã PIN của bước 2 (UX3b)
  c.ux3 = { start0: await startOf(p), switchTxt: await text(p, "#switchWho") }; c.ux3b = {}; // ux3b: các kiểm tra của Phiên UX3b
  c.ui2 = { letOff: await p.evaluate(btnTone, "#letStudy") }; // UI2 (X32): "Cho con học" bị tắt: nền line, chữ muted, không mờ
  // UX27 (X83, K1): tab mới (chưa nhập lại mật khẩu), tài khoản chưa có hồ sơ con: “Ai đang học?” chỉ có ô Phụ huynh ở nhóm không nhãn,
  // lời nhắc không gọi tên vai của người đọc (“Chọn “Phụ huynh” để thêm hồ sơ cho con.”)
  const p0 = await home.newPage();
  await p0.goto(BASE + "/"); await p0.waitForSelector(WHO);
  c.ux27.empty = await p0.evaluate(() => ({ notice: (document.querySelector("#view .notice") || {}).textContent, labels: [...document.querySelectorAll("#view .sec .label")].map((x) => x.textContent).join(),
    secs: [...document.querySelectorAll("#view .sec")].map((x) => [...x.querySelectorAll(".tile .nm")].map((n) => n.textContent).join("+")).join(" / "), sub: document.querySelector("#view h1 + p").textContent }));
  await shot(p0, "c3b-ai-dang-hoc-chua-co-con");
  await p0.close();

  /* ---- thêm hồ sơ con ---- */
  await p.click("a[href='#/admin/user/new?role=student']"); await p.waitForSelector("#uForm");
  c.grades = await p.$$eval("#uGrade option", (o) => o.map((x) => x.value).join());
  /* UX30 (X104): ô Khối của hồ sơ mới mở ở "Chọn khối" (không chọn lại được), chưa chọn khối thì không lưu */
  c.ux30 = { grade: await p.$eval("#uGrade", (s) => [s.value, s.selectedOptions[0].textContent, s.required, s.options[0].disabled].join("|")) };
  await shot(p, "c4-them-ho-so-con");
  await p.fill("#uName", "Bin"); await p.click("#uForm [type=submit]"); await wait(p);
  c.ux30.noGrade = !!(await p.$("#uForm")) && !be.T.profiles.length && (await p.$eval("#uGrade", (s) => s.matches(":invalid")));
  await p.selectOption("#uGrade", "4"); await p.fill("#uClass", "4A"); await p.fill("#uPin", "1357");
  await revealTry(p, "#uPin", "mã PIN");
  await p.click("#uForm [type=submit]"); await p.waitForSelector("#kids a.kid"); // thêm xong về tab Các con, thấy thẻ của con
  c.ux2.afterAdd = await p.evaluate(() => location.hash);
  await p.goto(BASE + "/#/admin/user/new?role=student"); await p.waitForSelector("#uForm");
  await p.fill("#uName", "Na"); await p.selectOption("#uGrade", "6");
  await p.click("#uForm [type=submit]"); await p.waitForFunction(() => document.querySelectorAll("#kids a.kid").length === 2);
  const prof = be.T.profiles.filter((x) => x.family_id === acc.id), naId = prof.find((x) => x.name === "Na").id;
  c.profiles = prof.length === 2 && /^4\./.test(prof.find((x) => x.name === "Bin").pin_hash) && prof.find((x) => x.name === "Na").pin_hash === null;
  // UX2: tab Các con: mỗi con một thẻ (chưa có bài: "0 bài" (UX12, X44), "–", 0), không có ba ô số liệu và mục "Kì thi tiếp theo"; "+ Thêm hồ sơ con", "2/5 hồ sơ"
  c.ux2.kids = await p.evaluate(() => ({ cards: [...document.querySelectorAll("#kids a.kid")].map((k) => k.getAttribute("href") + " " + [...k.querySelectorAll(".stat")].map((s) => s.querySelector("b").textContent + " " + s.querySelector("span").textContent).join("|") + " " + (k.querySelector(".kid-ev") || {}).textContent).join("; ").replace(/\s+/g, " "),
    extraStats: !!document.querySelector("#view > .stack > .stats"), h2: [...document.querySelectorAll("#view h2")].map((h) => h.textContent).join(), count: [...document.querySelectorAll("#kids > .row > .small")].map((x) => x.textContent).join(), add: !!document.querySelector("#kids > .row > a[href='#/admin/user/new?role=student']"), hint: document.querySelector("#kids > p.small").textContent }));
  c.ux3.start2 = await startOf(p); // UX3: có con nhưng chưa con nào học: bước 1 xong, bước 3 đang làm, "Cho con học" bật; UX3b (X19): Bin có mã, Na không: bước 2 chưa ✓, "Na chưa có", link "Đặt mã PIN cho Na"
  c.ui2.letOn = await p.evaluate(btnTone, "#letStudy");
  await shot(p, "c6-cac-con");
  // UX3b (X18): link của bước 2 mở thẳng hồ sơ của Na (?tu=batdau): ô Mã PIN được focus, nút quay lại về Các con; để trống mã mà Lưu thì toast "Đã lưu",
  // về Các con, bước 2 vẫn chưa ✓; có mã thì toast "Đã đặt mã PIN cho Na", về Các con, bước 2 có ✓ "Bin, Na đã có mã PIN." và hết link
  await p.click("#start .step:nth-child(2) a"); await p.waitForSelector("#uForm"); await wait(p, 100);
  c.ux3b.form = await p.evaluate(() => ({ hash: location.hash, focus: document.activeElement.id, name: document.querySelector("#uName").value, back: document.querySelector("#view .linkbtn[data-go]").dataset.go }));
  await shot(p, "c6d-dat-ma-pin-tu-the");
  await p.click("#uForm [type=submit]"); await p.waitForSelector("#start");
  c.ux3b.emptySave = (await p.evaluate(() => location.hash)) + " | " + (await text(p, "#toast")) + " | " + (await startOf(p)).steps;
  await p.click("#start .step:nth-child(2) a"); await p.waitForSelector("#uForm");
  await p.fill("#uPin", "2468"); await p.click("#uForm [type=submit]"); await p.waitForSelector("#start");
  c.ux3b.pinSave = { hash: await p.evaluate(() => location.hash), toast: await text(p, "#toast"), start: await startOf(p), server: await until(p, () => /^4\./.test(be.T.profiles.find((x) => x.id === naId).pin_hash || "")) };
  await shot(p, "c6e-du-ma-pin");
  // Mở form của Na từ chỗ khác (địa chỉ, như từ Cài đặt): không focus ô mã, lưu xong về Cài đặt như UX2. Bỏ mã PIN của Na để các bước sau chạm là vào.
  await p.goto(BASE + "/#/admin/user/" + naId); await p.waitForSelector("#uNoPin"); await wait(p, 100);
  c.ux3b.settingsForm = await p.evaluate(() => ({ focus: document.activeElement.id, back: document.querySelector("#view .linkbtn[data-go]").dataset.go }));
  await p.check("#uNoPin"); await p.click("#uForm [type=submit]"); await p.waitForSelector("#kidsBox");
  c.ux3b.noPin = (await p.evaluate(() => location.hash)) + " | " + (await text(p, "#toast")) + " | " + (await until(p, () => !be.T.profiles.find((x) => x.id === naId).pin_hash));
  await p.goto(BASE + "/#/admin/overview"); await p.waitForSelector("#start"); await vienP(p, "Các con");
  // UX2: tab Lịch thi của khu phụ huynh: chỉ khối của các con ("Lớp 4 · Bin", "Lớp 6 · Na"), kì thi dự kiến có nút "Trường đã báo lịch? Sửa ngày",
  // hộp sửa ngày mở ngay dưới thẻ, Lưu thì bỏ cờ dự kiến và lên máy chủ; #/calendar của phụ huynh cũng về đây
  await p.goto(BASE + "/#/calendar"); await wait(p);
  c.ux2.calRedirect = await p.evaluate(() => location.hash);
  c.ux2.cal = await p.evaluate((re) => ({ tabs: [...document.querySelectorAll(".tabs")].map((t) => [...t.children].map((b) => b.textContent.replace(/\s+/g, " ") + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join()).join(" / "),
    fix: (document.querySelector('[data-fix="gk1-l4"]') || {}).textContent, fixH: Math.round((document.querySelector('[data-fix="gk1-l4"]') || { getBoundingClientRect: () => ({}) }).getBoundingClientRect().height),
    tent: !!document.querySelector('[data-ev="gk1-l4"] .tag.warn'), edit: (document.querySelector('[data-ev="ioe-truong"] + .ev-act a') || {}).getAttribute("href"), months: document.querySelectorAll(".month").length,
    // Lịch các khối mới: chỉ kì thi của khối 4, 6 (khối của các con), không có kì thi hay chữ "Lớp …" của khối chưa bật; mốc năm học ghi chữ “Lớp …” của mọi khối đang bật (ON)
    only46: [...document.querySelectorAll("[data-ev]")].every((b) => Store.event(b.dataset.ev).grades.some((g) => g === 4 || g === 6)), n: document.querySelectorAll("[data-ev]").length,
    shown: Store.events().filter((e) => e.grades.some((g) => g === 4 || g === 6)).length, all: Store.events().length, kg: document.querySelector('[data-ev="khai-giang"] .t b').textContent.replace(/\u2060/g, "").replace(/\s+/g, " "), // U+2060: nb() giữ liền "2026–2027" (UX29)
    hidden: [...document.querySelectorAll("[data-ev] .t b")].some((b) => new RegExp(re).test(b.textContent)) }), HIDDEN_GRADE);
  await shot(p, "c6b-lich-thi");
  c.ux27.year = await p.evaluate(() => ({ line: ([...document.querySelectorAll("#view p")].find((x) => /^Năm học/.test(x.textContent)) || {}).textContent, stored: Store.settings().schoolYear })); // UX27
  await p.click('[data-fix="gk1-l4"]'); await p.waitForSelector("#fixBox");
  c.ux2.fixBox = await p.evaluate(() => { const f = document.querySelector("#fixBox"); return { after: f.previousElementSibling.classList.contains("ev-act") && f.previousElementSibling.previousElementSibling.dataset.ev === "gk1-l4", start: f.querySelector("#fxStart").value, end: f.querySelector("#fxEnd").value, official: f.querySelector("#fxOfficial").checked, text: f.textContent.replace(/\s+/g, " ").trim() }; });
  await p.fill("#fxStart", ""); await p.click("#fixBox [type=submit]"); c.ux2.fixErr = await text(p, "#fxErr");
  await p.fill("#fxStart", "2026-11-04"); await p.fill("#fxEnd", "2026-11-06");
  await shot(p, "c6c-sua-ngay");
  await p.click("#fixBox [type=submit]"); await p.waitForSelector("#toast:not([hidden])");
  c.ux2.fixed = await p.evaluate(() => ({ toast: document.querySelector("#toast").textContent, box: !!document.querySelector("#fixBox"), tent: !!document.querySelector('[data-ev="gk1-l4"] .tag.warn'), date: document.querySelector('[data-ev="gk1-l4"] .d').textContent.replace(/\s+/g, " "),
    act: document.querySelector('[data-ev="gk1-l4"] + .ev-act').textContent.trim(), ev: Store.event("gk1-l4") }));
  c.ux2.fixServer = await until(p, () => { const r = be.T.exam_events.find((x) => x.family_id === acc.id && x.id === "gk1-l4"); return !!r && r.start_date === "2026-11-04" && r.end_date === "2026-11-06" && r.tentative === false; });
  /* UX30 (X99): kì đã qua gom ở #pastEv thu gọn, đứng đầu Lịch thi. Thêm một kì đã qua còn ghi là dự kiến: "Đã qua · 2 mục" (cả Khai giảng), tên
     kì chưa qua đầu tiên nằm trong màn đầu; mở ra không có "Dự kiến", "Trường đã báo lịch?", dưới mỗi thẻ chỉ có link "Sửa", mở form kì thi. Rồi bỏ kì đó. */
  await p.evaluate(() => { Store.upsertEvent({ id: "ux30-qua", title: "Kiểm tra tháng 9", kind: "dinh-ki", grades: [4], start: "2026-09-21", end: "2026-09-25", tentative: true }); return Store.flush(); });
  await p.goto(BASE + "/#/admin/settings"); await p.waitForSelector("#kidsBox"); await p.goto(BASE + "/#/admin/events"); await p.waitForSelector("#pastEv"); await wait(p); // không tải lại trang: mất danh sách ô CAPTCHA của bản giả lập
  c.ux30.past = await p.evaluate(() => { const b = document.querySelector("#pastEv"), all = [...document.querySelectorAll("#parentCal [data-ev]")], out = all.filter((x) => !b.contains(x));
    return { sum: b.querySelector("summary").textContent.replace(/\s+/g, " ").trim(), open: b.open, ids: all.filter((x) => b.contains(x)).map((x) => x.dataset.ev).join(), first: b.contains(all[0]), next: Math.round(out[0].querySelector("b").getBoundingClientRect().bottom) }; });
  await shot(p, "c6d-lich-thi-da-qua-thu-gon"); await vienP(p, "Lịch thi");
  await p.click("#pastEv > summary"); await wait(p);
  c.ux30.opened = await p.evaluate(() => { const b = document.querySelector("#pastEv"); return { text: /dự kiến|đã báo lịch/i.test(b.textContent), fix: b.querySelectorAll("[data-fix]").length, act: [...b.querySelectorAll(".ev-act")].map((x) => [...x.children].map((a) => a.textContent.trim() + "=" + a.getAttribute("href")).join("+")).join() }; });
  await shot(p, "c6e-lich-thi-da-qua"); await vienP(p, "Lịch thi, mở “Đã qua”");
  await p.click('#pastEv a[href="#/admin/event/ux30-qua"]'); await p.waitForSelector("#eForm"); c.ux30.form = await p.inputValue("#eTitle");
  await p.evaluate(() => { Store.removeEvent("ux30-qua"); return Store.flush(); }); await p.goto(BASE + "/#/admin/events"); await p.waitForSelector("#pastEv"); await wait(p);
  await p.click('.tabs [data-g="6"]'); await wait(p);
  c.ux2.calG6 = await p.evaluate(() => [...document.querySelectorAll("[data-ev]")].every((b) => Store.event(b.dataset.ev).grades.includes(6)) && !!document.querySelector("[data-ev]"));
  // UX2: Cài đặt: hồ sơ con, đề tự soạn, thông tin chung, rồi "Chuyển dữ liệu và sao lưu" và "Tài khoản"; #/admin/users (địa chỉ cũ) về đây
  await p.goto(BASE + "/#/admin/users"); await p.waitForSelector("#kidsBox");
  c.ux2.settings = await p.evaluate(() => ({ tabs: [...document.querySelectorAll(".tabs button")].map((b) => b.textContent + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join(), h3: [...document.querySelectorAll("#view h3")].map((h) => h.textContent).join(),
    kids: document.querySelectorAll("#kidsBox .item").length, links: [...document.querySelectorAll("#banksBox a, #moreBox a")].map((a) => (a.querySelector("b") || a).textContent.trim() + "=" + a.getAttribute("href")).join(), info: !!document.querySelector("#infoBox, #dSchool, #dYear"), main: document.querySelectorAll("#view .btn.main").length, // nút vàng: không còn (UX30, X103)
    acct: (document.querySelector('#moreBox a[href="#/account"] .small') || {}).textContent, pin: [...document.querySelectorAll("#kidsBox p")].pop().textContent })); // UX27 (K4): không còn Thông tin chung
  await shot(p, "c5-cai-dat"); await vienP(p, "Cài đặt");
  // UX10 (X41): thẻ "Nhắc con ôn bài" ngay sau Hồ sơ con; bấm nút thì tải file nhắc ôn (mặc định T2–T6, 19:30)
  c.ux10 = await p.evaluate(() => { const b = document.querySelector("#studyRemind"); return b ? { after: b.previousElementSibling && b.previousElementSibling.id, h3: b.querySelector("h3").textContent,
    pressed: [...b.querySelectorAll(".day-pick button")].map((x) => (x.getAttribute("aria-pressed") === "true" ? 1 : 0)).join(""), time: b.querySelector("#rmTime").value } : null; });
  if (c.ux10) {
    const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 5000 }), p.click("#rmAdd")]);
    const raw = fs.readFileSync(await dl.path(), "utf8"), un = raw.replace(/\r\n[ \t]/g, ""), get = (re) => (un.match(re) || [])[1];
    c.ux10.file = { name: dl.suggestedFilename(), crlf: raw.endsWith("\r\n") && !/[^\r]\n/.test(raw), rule: get(/^RRULE:([^\r\n]*)/m), at: get(/^DTSTART;TZID=Asia\/Ho_Chi_Minh:\d{8}T(\d{6})/m), dur: get(/^DURATION:([^\r\n]*)/m),
      sum: get(/^SUMMARY:([^\r\n]*)/m), toast: await p.evaluate(() => { const t = document.querySelector("#toast"); return t && !t.hidden ? t.textContent : ""; }) };
  }
  await p.click("#banksBox a[href='#/admin/banks']"); await p.waitForSelector("#seedBanks");
  c.ux2.banks = await p.evaluate(() => ({ tabs: document.querySelector('.tabs [aria-pressed="true"]').textContent, back: document.querySelector("#view .linkbtn[data-go]").textContent, h2: [...document.querySelectorAll("#view h2")].map((h) => h.textContent).join(), mine: document.querySelector("#myBanks").textContent.trim(),
    seedOpen: document.querySelectorAll("#seedBanks details[open]").length, seedN: document.querySelectorAll("#seedBanks .item").length, seedAll: Store.banks().filter((b) => b.seed && window.ONTAP_GRADES.some((g) => g.active && g.grade === +b.grade)).length /* danh sách chỉ có tab của khối đang bật: đề lớp 9 chưa hiện */, add: (document.querySelector("a[href='#/admin/bank/new']") || {}).textContent }));
  await shot(p, "c5b-de-tu-soan");
  await p.click("a[href='#/admin/bank/new']"); await p.waitForSelector("#bForm");
  c.ux2.bankForm = (await text(p, "#view h2")) + " | " + (await text(p, "#view .linkbtn[data-go]")) + " | " + (await text(p, "#bForm [type=submit]"));
  /* UX7 (X11–X13, docs/CAI-TIEN-UX-2X.md mục 3): Sửa kì thi ck1-l4: chỉ đề lớp 4 (số đề bằng Store.banks(4)), tìm "toan de 2" chỉ còn đề Toán 4
     có "Đề 2", "Hiện cả đề của khối khác" thêm Toán 6; chọn một đề Toán 6 rồi ẩn khối khác: đề đó vẫn hiện; Lưu lên máy chủ đủ lựa chọn cũ cộng
     đề lớp 6; mở lại vẫn đủ, bỏ đề lớp 6 rồi Lưu thì máy chủ về như cũ. Trang Đề tự soạn: đề có sẵn theo tab khối (mặc định Lớp 4, khối của
     con đầu), ô tìm. Nhập đề có một câu bị bỏ, một câu thiếu phần: thẻ viền đỏ, Lưu thì hỏi lại; gắn vào kì thi cuối năm (ck2-l4, để không
     đổi bài ôn gần nhất của các bước sau) thì đề lên máy chủ và đứng đầu danh sách đề của kì thi đó; rồi xóa đề (kì thi bỏ đề theo). */
  const UX7_SRC = "# Phép cộng\n345 678 + 254 322 = ?\n* 600 000\n- 590 000\n> Cộng từ phải sang trái.\n\n1 000 000 − 456 789 = [543211|543 211]\nMức: Rất khó\n\n"
    + "# Đo lường\nMột sợi dây dài 2 m, cắt đi 0,75 m. Đoạn còn lại dài bao nhiêu mét?\nĐáp số: một phẩy hai lăm m";
  const ebShown = () => p.$$eval("#ePick .ck:not([hidden]) input[name=eb]", (i) => i.map((x) => x.value).sort().join());
  const ebChecked = () => p.$$eval("#ePick input[name=eb]:checked", (i) => i.map((x) => x.value).sort().join());
  const de2 = (gs) => p.evaluate((gs) => Store.banks().filter((b) => gs.includes(+b.grade) && b.subject === "Toán" && / · Đề 2$/.test(b.title)).map((b) => b.id).sort().join(), gs);
  const evRow = (id) => be.T.exam_events.find((x) => x.family_id === acc.id && x.id === id) || {};
  await p.goto(BASE + "/#/admin/event/ck1-l4"); await p.waitForSelector("#ePick");
  const ck0 = await ebChecked(), toan6 = await p.evaluate(() => Store.banks(6).find((b) => b.subject === "Toán" && / · Đề 2$/.test(b.title)).id);
  /* X33 (Phiên UX7b): dòng khối đang hiện là #ePickScope, hiện ra (cao hơn 0), đổi chữ theo link “Hiện cả đề của khối khác” và ô Khối;
     ô Phạm vi kiến thức (#eScope) không bị ghi chữ vào, Lưu lên máy chủ giữ nguyên phạm vi kiến thức. */
  const scopeLine = () => p.$eval("#ePickScope", (x) => (x.getBoundingClientRect().height > 0 ? x.textContent : "(không hiện)"));
  const scope0 = await p.evaluate(() => Store.event("ck1-l4").scope);
  c.ux7 = { only4: (await ebShown()) === (await p.evaluate(() => Store.banks(4).map((b) => b.id).sort().join())), n: await text(p, "#ePickN"),
    nWant: await p.evaluate(() => Store.event("ck1-l4").banks.length + Store.event("ck1-l4").modules.length + " đã chọn"), head: await text(p, "#ePickH"),
    scope: [await scopeLine()], scopeIn: await p.$eval("#eScope", (x) => [x.tagName, x.value === Store.event("ck1-l4").scope, x.textContent].join("|")) };
  await shot(p, "c5c-sua-ki-thi");
  await p.fill("#eFind", "toan de 2");
  c.ux7.find = (await ebShown()) === (await de2([4])) && (await de2([4])).split(",").length >= 2;
  await p.click("#eAll");
  // “Hiện cả đề của khối khác” hiện đề của mọi khối có trong danh mục, kể cả khối chưa bật (đề lớp 9 từ Phiên N9-ck1-toan): tính từ danh mục
  c.ux7.findAll = (await ebShown()) === (await de2(await p.evaluate(() => [...new Set(Store.banks().map((b) => +b.grade))]))) && (await de2([6])).includes(toan6);
  c.ux7.scope.push(await scopeLine());
  await shot(p, "c5d-sua-ki-thi-tim");
  await p.click(`#ePick input[value="${toan6}"]`); await p.click("#eAll"); await p.fill("#eFind", "");
  c.ux7.sticky = (await ebShown()).split(",").includes(toan6) && (await text(p, "#eAll")) === "Hiện cả đề của khối khác";
  await p.uncheck('input[name=eg][value="4"]'); c.ux7.scope.push(await scopeLine());
  await p.check('input[name=eg][value="4"]'); c.ux7.scope.push(await scopeLine());
  const ck1 = await ebChecked();
  await p.click("#eForm [type=submit]"); await p.waitForSelector("#parentCal");
  c.ux7.saved = ck1 === ck0.split(",").concat(toan6).sort().join() && await until(p, () => (evRow("ck1-l4").banks || []).slice().sort().join() === ck1);
  c.ux7.scopeSaved = scope0.length > 10 && evRow("ck1-l4").scope === scope0;
  await p.goto(BASE + "/#/admin/event/ck1-l4"); await p.waitForSelector("#ePick");
  c.ux7.reopen = (await ebChecked()) === ck1 && (await ebShown()).split(",").includes(toan6);
  await p.click(`#ePick input[value="${toan6}"]`); await p.click("#eForm [type=submit]"); await p.waitForSelector("#parentCal");
  c.ux7.restored = await until(p, () => (evRow("ck1-l4").banks || []).slice().sort().join() === ck0);
  /* X34 (Phiên UX7b): nhóm môn theo lịch thi. Sửa kì thi giữa kì I lớp 4 (môn thi Toán, Tiếng Việt): Bộ ôn, Toán, Tiếng Việt
     đứng đầu, rồi các môn khác theo lịch thi lớp 4; nhóm Toán: đề giữa kì I trước đề cuối kì I, Đề trộn (đề ngẫu nhiên) cuối mỗi kì (UX22;
     tên hiển thị "Đề N", "Đề trộn" của Phiên UX23a). */
  await p.goto(BASE + "/#/admin/event/gk1-l4"); await p.waitForSelector("#ePick");
  c.ux7.order = await p.evaluate(() => { const g = [...document.querySelectorAll("#ePick .pk-g")].filter((d) => !d.hidden);
    return { subj: Store.event("gk1-l4").subjects.join(), groups: g.map((d) => d.querySelector("b").textContent).join(),
      toan: [...g[1].querySelectorAll(".ck")].filter((x) => !x.hidden).map((x) => x.textContent.replace(/\s+/g, " ").trim()).slice(0, 7).join("|") }; });
  // Đề tự soạn: đề có sẵn theo tab khối, ô tìm
  await p.goto(BASE + "/#/admin/banks"); await p.waitForSelector("#seedFind");
  c.ux7.list = await p.evaluate((ON) => ({ tabs: [...document.querySelectorAll("#seedBanks .tabs button")].map((b) => b.textContent + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join(),
    want: ON.map((g, i) => `Lớp ${g} · ${Store.banks(g).filter((b) => b.seed).length} đề` + (i ? "" : "*")).join(), first: !!(document.querySelector("#myBanks").compareDocumentPosition(document.querySelector("#seedBanks")) & Node.DOCUMENT_POSITION_FOLLOWING),
    groups: [4, 6].map((g) => [...document.querySelectorAll(`.sb-g[data-sg="${g}"] .grp`)].map((d) => d.querySelector("b").textContent).join()).join(" / "), // X34: môn theo lịch thi của khối
    toan4: [...document.querySelectorAll('.sb-g[data-sg="4"] .grp:first-child a.item b')].map((x) => x.textContent.replace(/\s+/g, " ")).slice(0, 7).join("|"),
    gaps: (() => { const d = [...document.querySelectorAll(".sb-g:not([hidden]) > .grp")]; return [...new Set(d.slice(1).map((x, i) => Math.round(x.getBoundingClientRect().top - d[i].getBoundingClientRect().bottom)))].join(); })() }), ON); // X35
  await p.fill("#seedFind", "toan de 2");
  c.ux7.list.find = await p.$$eval(".sb-g:not([hidden]) a.item:not([hidden])", (a) => a.map((x) => x.getAttribute("href").slice(7)).sort().join()) === (await de2([4]));
  await shot(p, "c5e-de-co-san-tim");
  // nhập đề có lỗi, gắn vào kì thi
  await p.goto(BASE + "/#/admin/bank/new"); await p.waitForSelector("#bForm");
  await p.fill("#bTitle", "Ôn tổng hợp · tuần 7"); await p.selectOption("#bGrade", "4"); await p.fill("#bSubj", "Toán");
  await p.fill("#bSrc", UX7_SRC); await p.click("#bCheck");
  c.ux7.res = await text(p, "#bRes"); // X36: dòng tóm tắt không ghi dạng 0 câu ("0 đúng/sai")
  c.ux7.prev = await p.evaluate(() => [...document.querySelectorAll(".pv-card")].map((x) => x.id + (x.hasAttribute("data-bad") ? "!" : "")).join() + " | " + document.querySelector("#pv3 .tag.bad").textContent + " | " + document.querySelector("#pv2 .fb.bad").textContent);
  await shot(p, "c5f-nhap-de-loi");
  await p.selectOption("#bEvent", "ck2-l4");
  await p.click("#bForm [type=submit]"); await p.waitForSelector("#bAskBox");
  c.ux7.ask = await p.$eval("#bAskBox > div", (d) => d.textContent);
  await shot(p, "c5g-nhap-de-hoi-lai");
  await p.click("#bAskYes"); await p.waitForSelector("#myBanks .item");
  const newId = await p.evaluate(() => (Store.banks().find((b) => b.title === "Ôn tổng hợp · tuần 7") || {}).id);
  c.ux7.saved = { toast: await text(p, "#toast"), row: await text(p, "#myBanks .item"),
    server: await until(p, () => { const r = be.T.question_banks.find((x) => x.family_id === acc.id && x.id === newId); return !!r && r.questions.length === 2 && (evRow("ck2-l4").banks || [])[0] === newId; }) };
  await shot(p, "c5h-de-tu-soan-sau-khi-luu");
  await p.goto(BASE + "/#/admin/bank/" + newId); await p.waitForSelector("#bDel");
  c.ux7.linked = await text(p, "#bLinked");
  await p.click("#bDel"); await p.click("#bdYes"); await p.waitForSelector("#myBanks");
  c.ux7.removed = await until(p, () => !be.T.question_banks.some((x) => x.family_id === acc.id && x.id === newId) && !(evRow("ck2-l4").banks || []).includes(newId));
  /* K7 (docs/CAI-TIEN-UX-4X.md, mục “Phiên K7”; X101): lời hứa “Dán đề từ Word: …” ở Cài đặt và trang Đề tự soạn. Nhập đề kiểu Word ba câu, câu 1 chưa có đáp án: chạm B
     thì ô chữ thêm dòng “Đáp án: B”; Lưu lên máy chủ đủ ba câu, văn bản gốc (src) có dòng đó, không lưu thứ tự lựa chọn của đề gốc; mở sửa lại đọc ra cùng ba câu. Rồi xóa đề. */
  const K7_SRC = "PHẦN I. TRẮC NGHIỆM (2 điểm)\nCâu 1. 25 × 4 bằng bao nhiêu?\nA. 90\tB. 100\tC. 110\tD. 120\nCâu 2. Số nào bé nhất?\nA. 12\nB. 15\nC. 9\nD. 17\nĐáp án: C\nPHẦN II. TỰ LUẬN\nBài 3 (1 điểm). Tìm x, biết x + 15 = 40.\nLời giải: x = 40 − 15 = 25";
  const K7_SAU = K7_SRC.replace("D. 120\n", "D. 120\nĐáp án: B\n");
  await p.goto(BASE + "/#/admin/users"); await p.waitForSelector("#banksBox"); c.k7 = { hua: [await text(p, "#banksBox p")] };
  await p.goto(BASE + "/#/admin/banks"); await p.waitForSelector("#myBanks"); c.k7.hua.push(await text(p, "#view h2 + p, #view .row.between + p"));
  await p.goto(BASE + "/#/admin/bank/new"); await p.waitForSelector("#bForm");
  await p.fill("#bTitle", "Toán 4 · Đề Word"); await p.selectOption("#bGrade", "4"); await p.fill("#bSubj", "Toán"); await p.fill("#bSrc", K7_SRC); await p.click("#bCheck");
  c.k7.hoi = [await text(p, "#bRes > div"), await text(p, "#bSkip > summary"), await text(p, "#pv1 .ask-h")];
  await shot(p, "c5i-dan-tu-word"); await p.click('#pv1 .opt[data-v="B"]');
  c.k7.chon = [await text(p, "#bRes > div"), await text(p, "#pv1 .pv-opts .right"), (await p.inputValue("#bSrc")) === K7_SAU];
  await p.click("#bForm [type=submit]"); await p.waitForSelector("#myBanks .item");
  const k7Id = await p.evaluate(() => (Store.banks().find((b) => b.title === "Toán 4 · Đề Word") || {}).id), k7Row = () => be.T.question_banks.find((x) => x.family_id === acc.id && x.id === k7Id);
  await until(p, () => !!k7Row()); const k7R = k7Row() || { questions: [] };
  c.k7.luu = [k7R.src === K7_SAU, k7R.questions.map((q) => [q.type, q.type === "mc" ? q.o.join("/") : q.rubric.map((x) => x.p).join()].join(" ")).join(" | "), k7R.questions.some((q) => "order" in q || "at" in q)];
  await p.goto(BASE + "/#/admin/bank/" + k7Id); await p.waitForSelector("#bDel"); await p.click("#bCheck");
  c.k7.sua = [await text(p, "#bRes > div"), await p.evaluate((id) => JSON.stringify(Quiz.parse(document.querySelector("#bSrc").value).questions) === JSON.stringify(Store.bank(id).questions), k7Id)];
  await p.click("#bDel"); await p.click("#bdYes"); await p.waitForSelector("#myBanks"); c.k7.xoa = await until(p, () => !k7Row());
  await p.goto(BASE + "/#/admin/overview"); await p.waitForSelector("#letStudy");

  /* ---- “Cho con học” (UX3) mở “Ai đang học?”, con nhập PIN, làm đề ---- */
  await p.click("#letStudy"); await p.waitForSelector(WHO);
  c.ux3.letStudy = true;
  c.tiles = await p.$$eval(".tile .nm", (t) => t.map((x) => x.textContent).join());
  // UX27 (X83, K1): nhãn nhóm chỉ có “Con”; ô Phụ huynh đứng riêng ở nhóm không nhãn, cách nhóm Con 24px; dòng dưới tiêu đề là tên gia đình
  c.ux27.who = await p.evaluate(() => { const secs = [...document.querySelectorAll("#view .sec")], r = (e) => e.getBoundingClientRect();
    const kids = secs[0] ? [...secs[0].querySelectorAll(".tile")] : [], par = secs[1] ? secs[1].querySelector(".tile") : null;
    return { labels: [...document.querySelectorAll("#view .sec .label")].map((x) => x.textContent).join(), secs: secs.map((x) => [...x.querySelectorAll(".tile .nm")].map((n) => n.textContent).join("+")).join(" / "),
      first: !!(secs[0] && secs[0].firstElementChild.classList.contains("label")), gap: par && kids.length ? Math.round(r(par).top - Math.max(...kids.map((k) => r(k).bottom))) : null,
      sub: document.querySelector("#view h1 + p").textContent, notice: !!document.querySelector("#view .notice") }; });
  await shot(p, "c7-ai-dang-hoc");
  // UX4 X1: chạm hồ sơ có PIN thì sang bước nhập riêng (#/vao/<mã>): không cuộn, tên và 12 nút bàn phím trong khung nhìn 760px, không còn danh sách,
  // "← Chọn hồ sơ khác", hình to, tên, lớp, "Nhập mã PIN của bạn", nút chữ "Hiện số", dòng quên PIN của bản đám mây; ô #pinIn ẩn khỏi mắt (X2)
  await p.evaluate(() => scrollTo(0, 300));
  await tile(p, "Bin"); await p.waitForSelector("#pinBox:not([hidden])"); await wait(p, 300);
  c.ux4 = { enter: await p.evaluate(() => { const pad = [...document.querySelectorAll(".pad button")].map((b) => b.getBoundingClientRect()), nm = document.querySelector("#pinWho b"), vis = (x) => x.top >= 0 && x.bottom <= innerHeight;
    return { hash: /^#\/vao\//.test(location.hash), scroll: scrollY, name: nm.textContent, nameIn: vis(nm.getBoundingClientRect()), pad: pad.length === 12 && pad.every(vis), tiles: document.querySelectorAll(".tile").length, back: document.querySelector("#toList").textContent,
      whoOK: document.querySelector("#pinWho").textContent.replace(/\s+/g, " ").trim() === Store.users("student").find((u) => u.name === "Bin").avatar + "BinLớp 4 · 4A", sub: document.querySelector("#pinSub").textContent, show: document.querySelector("#pinShow").textContent, inputW: document.querySelector("#pinIn").getBoundingClientRect().width, help: document.querySelector("#pinHelp").textContent, dots: document.querySelectorAll("#pinDots span").length }; }) };
  await shot(p, "c7b-nhap-pin");
  await pad(p, "9999");
  c.wrongPin = await text(p, "#pinErr");
  c.ux4.errOrder = await p.evaluate(() => { const top = (s) => document.querySelector(s).getBoundingClientRect().top; return top("#pinDots") < top("#pinErr") && top("#pinErr") < top("#pinShow") && top("#pinShow") < top(".pad"); }); // X3: lỗi ngay dưới hàng chấm
  await pad(p, "1357"); // PIN 4 số: gõ đủ là vào
  await p.waitForSelector("text=Chào Bin");
  // UX1: trang "Hôm nay" của con với thanh tab dưới (4 tab, tab Hôm nay đang mở), thẻ bài chính có nút bắt đầu (UX23b: chủ đề "Ôn 10 câu",
  // gần thi "Làm như thi"; kì không có chủ đề như UX22: Ôn luyện; bài ôn dạng trang, đề thi thử: một nút), chuỗi ngày, huy hiệu; thanh trên
  // không có nút Lịch thi
  c.ux1 = await p.evaluate(() => ({ tabs: [...document.querySelectorAll("#tabbar a")].map((a) => a.textContent + (a.getAttribute("aria-current") ? "*" : "")).join(), tabH: [...document.querySelectorAll("#tabbar a")].every((a) => a.getBoundingClientRect().height >= 44 && a.getBoundingClientRect().bottom <= innerHeight),
    today: !!document.querySelector("#today :is(#todayTopic, #todayExam, #todayGo, #todayPractice)") && !!document.querySelector("#streak .week") && !!document.querySelector("#badges") && !document.querySelector("#recent, #nextEvent, #todayMore, #toBanks"), cal: !!document.querySelector(".who a[href='#/calendar']"), tabbed: document.body.classList.contains("tabbed") }));
  await shot(p, "c8-trang-con");
  // UX27: Lịch thi của con (bản đám mây) ghi năm học của lịch mặc định, không đọc families.school_year (máy chủ giả để "2025–2026")
  await p.goto(BASE + "/#/calendar"); await p.waitForSelector("#view h1");
  c.ux27.kidYear = await p.evaluate(() => [...document.querySelectorAll("#view h1, #view h1 + p")].map((x) => x.textContent).join(" | "));
  await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await wait(p);
  c.ux1.quizTabs = !(await p.$("#tabbar")); // màn đề không có thanh tab
  await p.click("#qPractice");
  // UX5 (X5): trong lúc làm đề, thanh trên chỉ còn logo (không hình đại diện); ôn luyện giữ "← Thoát", tiến độ "Câu 1/25"
  const topBar = () => p.evaluate(() => { const av = document.querySelector("#who .av"); return { quizzing: document.body.classList.contains("quizzing"), av: !!av && av.getBoundingClientRect().width > 0 }; });
  c.ux5 = { run: await topBar(), exit: await text(p, "#qzExit"), prog: await text(p, "#qzProg") };
  c.ux1.label = await p.$$eval(".qcard .label", (l) => l.map((x) => x.textContent.replace(/\s+/g, " ")).join("|")); // một dòng nhãn "Toán · chủ đề"
  const binId = prof.find((x) => x.name === "Bin").id;
  for (let i = 0; i < 40 && !(await p.$(".score")); i++) {
    if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else await p.click(".opt >> nth=0");
    await p.click("#qzGo");
    if (i === 2) { // R1: link "Báo câu này sai" dưới lời giải, hộp lí do mở ngay bên dưới, gửi lên máy chủ với hồ sơ con
      c.r1 = { link: await p.$eval(".rp-link", (b) => ({ h: Math.round(b.getBoundingClientRect().height), text: b.textContent.trim(), inFb: !!b.closest("#qzFb") })) };
      await p.click(".rp-link"); await p.waitForSelector(".report-box");
      c.r1.inline = await p.evaluate(() => { const b = document.querySelector(".report-box"); return !!b.closest("#qzFb") && getComputedStyle(b).position === "static" && !document.querySelector("#leaveBox"); });
      await p.click(".report-box [type=submit]"); c.r1.needReason = await text(p, ".rp-err");
      await p.click('.rsn .opt[data-r="wrong"]'); await p.fill(".report-note", "Đáp án phải là 6 080. " + "x".repeat(300));
      await shot(p, "c8c-bao-cau-sai");
      await p.click(".report-box [type=submit]"); await p.waitForSelector(".rp-done");
      c.r1.done = await text(p, ".rp-done");
      c.r1.after = await p.$eval(".rp-link", (b) => b.disabled + " " + b.textContent.trim());
      c.r1.key = await p.$eval(".rp-link", (b) => b.dataset.k);
      await shot(p, "c8d-bao-cau-sai-xong");
    }
    await p.click("#qzGo");
  }
  await p.waitForSelector(".score");
  c.ux5.result = await topBar(); // màn kết quả: thanh trên có lại hình đại diện
  // UX1: màn kết quả có lời khen, nút "Ôn lại N câu sai" (N = số câu sai), câu sai thu gọn (bấm mới mở)
  c.ux1.result = await p.evaluate(() => ({ praise: document.querySelector("#qzScore .praise").textContent, retry: document.querySelector("#qzRetry").textContent, n: document.querySelectorAll("details.rv").length, closed: [...document.querySelectorAll("details.rv")].every((d) => !d.open), again: document.querySelector("#qzAgain").textContent }));
  // UX6 (X10, D1): bài gửi được thì màn kết quả ghi “Đã lưu và gửi cho bố mẹ.” (trong ô điểm, nền ok-soft, chữ ok), thông báo cùng ý
  const savedOf = (page) => page.$eval("#qzSaved", (e) => { const cs = getComputedStyle(e); return { text: e.textContent, cls: e.className, shown: !e.hidden, inScore: !!e.closest("#qzScore"), bg: cs.backgroundColor, color: cs.color, icon: !!e.querySelector("svg") }; }).catch(() => null);
  const tok = (page, n) => page.evaluate((n) => { const i = document.createElement("i"); i.style.color = `var(--${n})`; document.body.append(i); const x = getComputedStyle(i).color; i.remove(); return x; }, n);
  await p.waitForSelector("#qzSaved:not([hidden])");
  c.ux6 = { first: await savedOf(p), firstToast: await text(p, "#toast"), tok: { ok: await tok(p, "ok"), okSoft: await tok(p, "ok-soft"), sunSoft: await tok(p, "sun-soft"), ink: await tok(p, "ink") } };
  await shot(p, "c8h-ket-qua-de");
  // R1: màn kết quả: mỗi câu cần xem lại có link (mở câu sai ra mới bấm được); báo thêm một câu ở đó
  c.r1.result = await p.$$eval(".rv", (rows) => rows.length > 0 && rows.every((r) => r.querySelector(".rp-link")));
  await p.evaluate(() => document.querySelectorAll("details.rv").forEach((d) => (d.open = true)));
  await p.click(".rv .rp-link:not([disabled]) >> nth=0"); await p.click('.rsn .opt[data-r="unclear"]'); await p.click(".report-box [type=submit]"); await p.waitForSelector(".rv .rp-done");
  c.r1.server = await until(p, () => be.T.question_reports.filter((r) => r.profile_id === binId).length === 2);
  const rpRows = be.T.question_reports.filter((r) => r.profile_id === binId), rp1 = rpRows.find((r) => r.q_key === c.r1.key);
  c.r1.row = !!rp1 && rp1.family_id === acc.id && rp1.bank_id === "toan4-ck1-de1" && rp1.reason === "wrong" && rp1.note.length === 200 && rp1.q_text.length > 10 && rp1.q_text.length <= 500 && rp1.status === "new"
    && rpRows.some((r) => r.reason === "unclear" && r.bank_id === "toan4-ck1-de1");
  c.result = await until(p, () => be.T.results.some((r) => r.profile_id === binId && r.ref_id === "toan4-ck1-de1"));
  // UX1: ôn lại câu sai: lượt chỉ gồm các câu sai, xong không gửi thêm kết quả lên máy chủ
  const nServer = be.T.results.filter((r) => r.profile_id === binId).length;
  await p.click("#qzRetry"); await p.waitForSelector(".qcard");
  c.ux1.retryChip = await text(p, "#qzProg"); // 9n: tiến độ là nút mở bảng số câu
  for (let i = 0; i < 40 && !(await p.$(".score")); i++) { if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else await p.click(".opt >> nth=0"); await p.click("#qzGo"); await p.click("#qzGo"); }
  await p.waitForSelector(".score");
  c.ux1.retryResult = await text(p, "#qzScore"); await wait(p, 300);
  c.ux6.retryHidden = await p.$eval("#qzSaved", (e) => e.hidden && !e.textContent); // lượt ôn lại câu sai không lưu điểm: không có dòng gửi cho bố mẹ
  c.ux1.retryServer = be.T.results.filter((r) => r.profile_id === binId).length === nServer;
  /* Hồ sơ con là học sinh nên L15, L16, L18 (tests/e2e.js) cũng áp dụng ở bản đám mây. */
  const kidRes = () => p.evaluate((id) => Store.resultsFor(id).length, binId);
  const nKid = await kidRes();
  // L15: vào "Làm như thi" rồi bấm Back khi chưa trả lời câu nào: hỏi "Thoát đề?", thoát thì không lưu điểm
  await p.goto(BASE + "/#/home"); await wait(p); await p.goto(BASE + "/#/quiz/toan4-ck1-de1"); await wait(p);
  c.ux5.prev = await text(p, "#qPrev b"); c.ux5.modes = await p.$$eval(".modes .mode", (b) => b.map((x) => x.querySelector("b").textContent.replace(/\s+/g, " ")).join()); // UX5 (X9): thẻ "Lần trước", hai thẻ cách làm
  await p.click("#qExam");
  c.ux5.exam = { submit: await text(p, "#qzSubmit"), exit: !!(await p.$("#qzExit")), timer: await text(p, "#qzTimer"), top: await topBar() }; // UX5 (X6, X7): "Nộp bài", "Còn 40:00"
  await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
  c.l15 = { ask: await text(p, "#leaveBox") };
  await p.click("#leaveYes"); await wait(p, 400);
  Object.assign(c.l15, { hash: await p.evaluate(() => location.hash), same: (await kidRes()) === nKid });
  // L16: bài ôn trong khung chỉ hỏi khi đang làm một lượt (#endBtn)
  const frameOf = () => p.frames().find((f) => /modules\/ioe-4/.test(f.url()));
  const leaveFrame = async () => { await p.click(".player [data-go]"); await wait(p, 200); return !!(await p.$("#leaveBox")); };
  await p.goto(BASE + "/#/play/ioe-4"); await p.waitForTimeout(1200);
  await frameOf().click("h1.page-h");
  c.l16 = { idleAsk: await leaveFrame() };
  await p.goto(BASE + "/#/play/ioe-4"); await p.waitForTimeout(1200);
  await frameOf().click(".unit >> nth=0"); await frameOf().waitForSelector("#endBtn");
  c.l16.runAsk = await leaveFrame();
  if (c.l16.runAsk) { c.l16.text = await text(p, "#leaveBox"); await p.click("#leaveYes"); await wait(p); }
  c.l16.same = (await kidRes()) === nKid;
  // L18: nút đề ghi "Đề N" lấy từ tên đề; K3: Đề trộn (đề ngẫu nhiên) cuối hàng (tab Bài ôn, UX1, bên "Làm đề như thi"; thứ tự của UX22,
  // tên hiển thị của Phiên UX23a)
  await p.goto(BASE + "/#/practice?cach=thi"); await p.waitForSelector("#allPractice");
  c.l18 = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll("#allPractice details.grp")].map((g) => {
    const r = [...g.querySelectorAll(".subj")].find((x) => x.querySelector("b").textContent === "Toán");
    return [g.querySelector("summary b").textContent, r ? [...r.querySelectorAll(".des a")].map((a) => a.textContent.replace(/^✓/, "").replace(/\s+/g, " ")).join() : ""]; // ✓: đề đã làm (UX9); "Đề 1" có khoảng trắng không ngắt
  }).filter(([, v]) => v)));
  // K3: con làm đề ngẫu nhiên (kho gộp từ 3 đề Toán 4 cuối kì I và câu riêng của ngân hàng, số câu ở K3_KHO; rút 25 câu theo ma trận):
  // kết quả lên máy chủ với ref_id là mã pool. Kho có đủ các dạng câu: mỗi câu trả lời đại cho đủ để bấm Kiểm tra; câu tự luận
  // không tính vào số câu chấm tự động (t), đã xem gợi ý nên vẫn vào lịch sử câu (cả 25 câu).
  await p.goto(BASE + "/#/quiz/toan4-ck1-ngau-nhien"); await p.waitForSelector("#qPractice");
  c.k3 = { intro: await text(p, ".hero"), kho: await p.evaluate(() => { const b = Store.bank("toan4-ck1-ngau-nhien"); return b.questions.length + "/" + b.n + "/" + Store.bank("toan4-ck1-de1").questions.length; }), essays: 0 };
  await shot(p, "c8b-de-ngau-nhien");
  await p.click("#qPractice");
  const answerAny = async () => {
    if (await p.$("#qzFill")) await p.fill("#qzFill", "1");
    else if (await p.$("#qzNum")) await p.fill("#qzNum", "1");
    else if (await p.$("#qzEssay")) { c.k3.essays++; await p.fill("#qzEssay", "Bài giải"); }
    else if (await p.$(".tf4")) for (let k = 0; k < 4; k++) await p.click(`.tf4 .opt[data-i="${k}"][data-v="1"]`);
    else if (await p.$(".mt-li")) { const n = (await p.$$(".mt-li")).length; for (let k = 0; k < n; k++) { await p.click(`.mt-li[data-i="${k}"]`); await p.click(`.mt-ri >> nth=${k}`); } }
    else if (await p.$(".ord-p")) { const n = (await p.$$(".ord-p")).length; for (let k = 0; k < n; k++) await p.click(".ord-p:not([hidden]) >> nth=0"); }
    else await p.click(".opts .opt >> nth=0");
  };
  for (let i = 0; i < 40 && !(await p.$(".score")); i++) { await answerAny(); await p.click("#qzGo"); await p.click("#qzGo"); }
  await p.waitForSelector(".score");
  c.k3.again = await text(p, "#qzAgain");
  c.k3.server = await until(p, () => be.T.results.some((r) => r.profile_id === binId && r.ref_id === "toan4-ck1-ngau-nhien" && r.t === 25 - c.k3.essays && r.subject === "Toán"));
  c.k3.hist = await p.evaluate((id) => Object.keys((JSON.parse(localStorage.getItem("ontap_pool_v1") || "{}")[id + "|toan4-ck1-ngau-nhien"]) || {}).length, binId);
  await p.goto(BASE + "/#/account"); await wait(p);
  c.kidAccount = (await p.$("#switchWho")) && !(await p.$("#signOut")) && !(await p.$("#pwForm")) && !(await p.$("#qcBox"));
  c.ux3.kidSwitch = await text(p, "#switchWho");
  await shot(p, "c9-tai-khoan-con");
  // UX4 X4: chạm hình là đổi ngay (lên máy chủ), toast "Đã đổi hình đại diện", không có nút Lưu; hình ở đầu trang và thanh trên đổi theo
  c.ux4.account = await p.evaluate(() => ({ hint: document.querySelector("#avBox p").textContent, save: !!document.querySelector("#avBox [type=submit], #aForm"), h3: [...document.querySelectorAll("#view h3")].map((h) => h.textContent).join() }));
  await p.click('#avBox [data-emo="🐬"]'); await p.waitForSelector("#toast:not([hidden])");
  c.ux4.avatar = await p.evaluate((id) => ({ av: Store.user(id).avatar, toast: document.querySelector("#toast").textContent, head: document.querySelector("#acAv").textContent, top: document.querySelector("#who .av").textContent, pressed: document.querySelector('#avBox [aria-pressed="true"]').dataset.emo }), binId);
  c.ux4.avatarServer = await until(p, () => be.T.profiles.find((x) => x.id === binId).avatar === "🐬");
  await shot(p, "c9b-doi-hinh-dai-dien");
  /* Hình đại diện vẽ riêng (hải cẩu, chủ app yêu cầu 22/10/2026): mã "hai-cau-con" lên máy chủ như emoji (cột avatar ≤ 16 kí tự); đầu
     trang, thanh trên và ô hồ sơ ở "Ai đang học?" vẽ <img class="art" src="icons/avatars/hai-cau-con.svg">. Bin giữ hình này đến hết. */
  await p.click('#avBox [data-emo="hai-cau-con"]'); await p.waitForFunction(() => Store.sessionUser().avatar === "hai-cau-con");
  const artIn = (sel) => p.waitForFunction((sel) => { const i = document.querySelector(sel + " img.art"); return !!i && i.complete && i.naturalWidth > 0 && i.getAttribute("src") === "icons/avatars/hai-cau-con.svg"; }, sel, { timeout: 5000 }).then(() => true, () => false);
  c.art = { head: await artIn("#acAv"), top: await artIn("#who .av"), seals: await p.$$eval('#avBox [data-emo^="hai-cau-"][aria-label] img.art', (x) => x.length) };
  c.art.server = await until(p, () => be.T.profiles.find((x) => x.id === binId).avatar === "hai-cau-con");
  await shot(p, "c9c-hinh-hai-cau");
  await p.click("#switchWho"); await p.waitForSelector(WHO);
  c.art.tile = await p.waitForFunction(() => { const t = [...document.querySelectorAll(".tile")].find((x) => (x.querySelector(".nm") || {}).textContent === "Bin"), i = t && t.querySelector(".av img.art");
    return !!i && i.complete && i.naturalWidth > 0 && i.getAttribute("src") === "icons/avatars/hai-cau-con.svg"; }, null, { timeout: 5000 }).then(() => true, () => false);
  await tile(p, "Na"); await p.waitForSelector("text=Chào Na"); // hồ sơ không có PIN: bấm là vào
  c.na = true;
  /* UX6 (X10): bài đã gửi cho bố mẹ chưa (làm với Na để số bài của Bin ở các kiểm tra khác giữ nguyên). cloud-e2e gọi máy chủ giả qua
     exposeFunction, không qua mạng, nên context.setOffline không làm lượt gửi lỗi được: bật be.failResults (mọi lệnh ghi vào bảng results
     lỗi như mất mạng). Không dùng sự kiện online (sự kiện đó cũng tự gửi lại, kết quả sẽ phụ thuộc bên nào chạy trước): tắt công tắc rồi
     bấm “Gửi lại”. quick(id, n): mở đề, ôn luyện n câu (câu điền, câu trả lời bằng số gõ 1, câu khác chọn ô đầu; đề Toán 6 cuối kì I
     có câu trả lời bằng số từ Phiên N4) rồi “← Thoát” → Dừng, đợi dòng #qzSaved hiện. */
  const naRes = () => be.T.results.filter((r) => r.profile_id === naId).length;
  const quick = async (id, n) => {
    if (p.url().endsWith("#/quiz/" + id)) { await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); } // cùng địa chỉ thì không mở lại đề
    await p.goto(BASE + "/#/quiz/" + id); await p.waitForSelector("#qPractice"); await p.click("#qPractice");
    for (let i = 0; i < n; i++) { if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else if (await p.$("#qzNum")) await p.fill("#qzNum", "1"); else await p.click(".opt >> nth=0"); await p.click("#qzGo"); await p.click("#qzGo"); }
    await p.click("#qzExit"); await p.click("#qzYes"); await p.waitForSelector(".score"); await p.waitForSelector("#qzSaved:not([hidden])");
  };
  const n0 = naRes();
  be.failResults = true;
  await quick("toan6-ck1-de1", 2); // D2: chưa gửi được
  c.ux6.wait = await savedOf(p); c.ux6.waitToast = await text(p, "#toast"); c.ux6.waitServer = naRes() === n0;
  await shot(p, "c8i-chua-gui");
  await p.goto(BASE + "/#/home"); await p.waitForSelector("#unsent"); // D3: trang chính có dòng “1 bài chưa gửi cho bố mẹ · Gửi lại”
  c.ux6.bar = await p.$eval("#unsent", (e) => { const cs = getComputedStyle(e), b = e.querySelector("#sendNow"); return { text: e.querySelector(".grow").textContent, btn: b.textContent, h: Math.round(e.getBoundingClientRect().height), btnH: Math.round(b.getBoundingClientRect().height),
    bg: cs.backgroundColor, color: cs.color, beforeToday: !!(e.compareDocumentPosition(document.querySelector("#today")) & Node.DOCUMENT_POSITION_FOLLOWING) }; });
  await shot(p, "c8j-bai-chua-gui");
  // Gửi lại khi máy chủ vẫn lỗi: báo chưa gửi được, dòng còn nguyên, trang không vẽ lại (số bài chưa gửi không đổi)
  await p.$eval("#unsent", (e) => (e.dataset.mark = "1"));
  await p.click("#sendNow"); await p.waitForFunction(() => /^Chưa gửi được/.test(document.querySelector("#toast").textContent));
  c.ux6.retryFail = { toast: await text(p, "#toast"), bar: await text(p, "#unsent .grow"), same: await p.$eval("#unsent", (e) => e.dataset.mark === "1"), server: naRes() === n0 };
  be.failResults = false;
  await p.click("#sendNow"); await p.waitForSelector("#unsent", { state: "detached" });
  c.ux6.retryOK = { toast: await text(p, "#toast"), server: await until(p, () => naRes() === n0 + 1 && be.T.results.some((r) => r.profile_id === naId && r.ref_id === "toan6-ck1-de1")), outbox: await p.evaluate(() => localStorage.getItem("ontap_cloud_outbox")) };
  await quick("toan6-ck1-de2", 1); // lượt sau: đã lưu và gửi
  c.ux6.sent = await savedOf(p); c.ux6.sentToast = await text(p, "#toast");
  c.ux6.sentServer = await until(p, () => be.T.results.some((r) => r.profile_id === naId && r.ref_id === "toan6-ck1-de2"));
  await shot(p, "c8k-da-gui");
  // Máy chủ trả lời chậm hơn thời gian app chờ (4 giây; be.delayResults): màn kết quả ghi chưa gửi trước, gửi xong thì đổi thành đã gửi
  // trên đúng màn đó. Lượt sau bấm “Ôn lại câu sai” ngay khi bài trước còn đang gửi: màn kết quả của lượt ôn lại (không lưu điểm) không bị ghi.
  // aSkip: trả lời một câu, bỏ qua một câu (chắc chắn có câu sai) rồi “← Thoát” → Dừng.
  const aSkip = async () => {
    if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else if (await p.$("#qzNum")) await p.fill("#qzNum", "1"); else await p.click(".opt >> nth=0");
    await p.click("#qzGo"); await p.click("#qzGo"); await p.click("#qzSkip");
    await p.click("#qzExit"); await p.click("#qzYes"); await p.waitForSelector("#qzRetry");
  };
  be.delayResults = 6000;
  const n3 = naRes();
  await p.goto(BASE + "/#/quiz/toan6-ck1-de1"); await p.waitForSelector("#qPractice"); await p.click("#qPractice");
  await aSkip();
  await p.waitForSelector("#qzSaved:not([hidden])", { timeout: 8000 });
  c.ux6.slow = { first: await savedOf(p), server: naRes() === n3 };
  await p.$eval("#qzSaved", (e) => (e.dataset.mark = "1"));
  await p.waitForFunction(() => /^Đã lưu và gửi/.test(document.querySelector("#qzSaved").textContent), null, { timeout: 10000 });
  c.ux6.slow.after = await savedOf(p); c.ux6.slow.same = await p.$eval("#qzSaved", (e) => e.dataset.mark === "1"); c.ux6.slow.toast = await text(p, "#toast");
  c.ux6.slow.sent = naRes() === n3 + 1;
  await p.click("#qzAgain"); await p.waitForSelector(".qcard"); await aSkip();
  await p.click("#qzRetry"); await p.waitForSelector(".qcard");
  for (let i = 0; i < 10 && !(await p.$("#qzScore")); i++) { if (await p.$("#qzFill")) await p.fill("#qzFill", "1"); else if (await p.$("#qzNum")) await p.fill("#qzNum", "1"); else await p.click(".opt >> nth=0"); await p.click("#qzGo"); await p.click("#qzGo"); }
  await p.waitForSelector("#qzScore");
  c.ux6.slow.retryRound = /Ôn lại câu sai/.test(await text(p, "#qzScore .label"));
  for (let i = 0; i < 100 && naRes() !== n3 + 2; i++) await wait(p, 100); // lượt gửi chậm của lượt trước xong khi đang ở màn ôn lại
  c.ux6.slow.sent2 = naRes() === n3 + 2; await wait(p, 400);
  c.ux6.slow.retrySlot = await p.$eval("#qzSaved", (e) => e.hidden && !e.textContent);
  be.delayResults = 0;
  // Bài ôn trong khung (bridge.js gửi ontapReport): thông báo ghi số câu đúng kèm câu đã gửi / chưa gửi; bài IOE bằng tiếng Anh
  const frameReport = async (id, d) => {
    await p.goto(BASE + "/#/home"); await p.waitForSelector("#today"); // mở lại khung mới mỗi lần (cùng địa chỉ thì không đổi màn hình)
    await p.goto(BASE + "/#/play/" + id); await p.waitForSelector("#playerFrame");
    const fr = await until(p, () => p.frames().find((f) => f.url().includes("/modules/" + id + "/")));
    await fr.waitForFunction(() => typeof window.ontapReport === "function");
    await p.evaluate(() => { const t = document.querySelector("#toast"); if (t) t.textContent = ""; });
    await fr.evaluate((x) => window.ontapReport(x), d);
    await p.waitForFunction(() => /\. \S/.test((document.querySelector("#toast") || {}).textContent || ""), null, { timeout: 8000 });
    return text(p, "#toast");
  };
  const n4 = naRes();
  c.ux6.frame = { sent: await frameReport("l6-giua-ki-1", { label: "Toán · Đề 1", mode: "exam", subject: "toan", r: 18, t: 20, s: 600 }) };
  be.failResults = true;
  c.ux6.frame.pending = await frameReport("l6-giua-ki-1", { label: "Toán · Đề 2", mode: "exam", subject: "toan", r: 17, t: 20, s: 600 });
  c.ux6.frame.en = await frameReport("ioe-6", { label: "Test 1", mode: "exam", subject: "ta", r: 24, t: 30, s: 800 });
  c.ux6.frame.server = naRes() === n4 + 1;
  be.failResults = false;
  await p.evaluate(() => Store.sendPending());
  c.ux6.frame.drained = await until(p, () => naRes() === n4 + 3) && (await p.evaluate(() => Store.pendingResults())) === 0;
  // TA2: Na làm một đề Tiếng Anh: màn mở đề, câu hỏi và lời giải, hộp hỏi khi rời (nút Back, "← Exit"), màn kết quả, thông báo lưu điểm
  // bằng tiếng Anh (bảng chữ của js/quiz.js), không có chữ cái tiếng Việt; kết quả lên máy chủ vẫn ghi môn và tên đề trong danh mục.
  await p.goto(BASE + "/#/quiz/ta6-gk1-de1"); await p.waitForSelector("#qPractice");
  c.ta2 = { open: await text(p, "#view"), h1: await text(p, ".hero h1"), lang: await p.$eval("#view > .stack", (e) => e.getAttribute("lang")) };
  await shot(p, "c8e-de-tieng-anh");
  await p.click("#qPractice");
  for (let i = 0; i < 2; i++) { if (await p.$("#qzFill")) await p.fill("#qzFill", "x"); else await p.click(".opt >> nth=1"); await p.click("#qzGo"); if (!i) { c.ta2.fb = await text(p, "#qzFb"); c.ta2.next = await text(p, "#qzGo"); } await p.click("#qzGo"); }
  await p.evaluate(() => history.back()); await p.waitForSelector("#leaveBox");
  c.ta2.leave = await text(p, "#leaveBox"); await p.click("#leaveNo"); await wait(p, 100);
  await p.click("#qzExit"); c.ta2.exit = await text(p, "#qzFb .confirm");
  await shot(p, "c8f-de-tieng-anh-dung-on");
  await p.click("#qzYes"); await p.waitForSelector(".score"); await p.waitForSelector("#qzSaved:not([hidden])"); // UX6: dòng gửi cho bố mẹ bằng tiếng Anh
  c.ta2.result = await text(p, "#view"); c.ta2.toast = await text(p, "#toast"); c.ta2.saved = await text(p, "#qzSaved");
  await shot(p, "c8g-de-tieng-anh-ket-qua");
  c.ta2.server = await until(p, () => be.T.results.some((r) => r.profile_id === naId && r.ref_id === "ta6-gk1-de1" && r.subject === "Tiếng Anh" && r.label === "Tiếng Anh 6 · Giữa kì I · Đề 1" && r.t === 2));
  await p.goto(BASE + "/#/admin/overview"); await wait(p);
  c.kidBlocked = !(await p.$("text=Khu phụ huynh"));
  await p.goto(BASE + "/#/admin/user/" + binId); await wait(p);
  c.kidBlocked = c.kidBlocked && !(await p.$("#uForm"));

  /* ---- tab mới trên máy đã ghi nhớ: vào khu phụ huynh phải nhập lại mật khẩu ---- */
  const p2 = await home.newPage();
  await p2.goto(BASE + "/"); await p2.waitForSelector(WHO);
  c.preselect = await p2.$eval(`.tile[aria-pressed="true"] .nm`, (x) => x.textContent).catch(() => ""); // máy nhớ hồ sơ chọn gần nhất (Na, không PIN: không tự vào)
  await tile(p2, "Phụ huynh"); await p2.waitForSelector("#pwBox:not([hidden])"); await wait(p2, 300);
  // UX4 X1: ô Phụ huynh là bước riêng: "← Chọn hồ sơ khác", hình, tên, tên gia đình · tên đăng nhập, ô mật khẩu, nút to "Vào khu phụ huynh", dòng "Quên mật khẩu?" từ js/config.js
  c.ux4.parent = await p2.evaluate(() => ({ hash: /^#\/vao\//.test(location.hash), scroll: scrollY, back: document.querySelector("#toList").textContent, who: document.querySelector("#pinWho").textContent.replace(/\s+/g, " ").trim(), go: document.querySelector("#pwGo").textContent, goH: Math.round(document.querySelector("#pwGo").getBoundingClientRect().height),
    contact: document.querySelector("#pwBox #contact") ? document.querySelector("#pwBox #contact a").getAttribute("href") + " · " + document.querySelector("#pwBox #contact").textContent.replace(/\s+/g, " ").trim() : "", pin: document.querySelector("#pinBox").hidden, tiles: document.querySelectorAll(".tile").length, quick: !!document.querySelector("#pwToPin"), help: !!document.querySelector("#pinHelp") }));
  // UX27 (X83, K2): dòng dưới “Phụ huynh” chỉ là tên gia đình; ô “Mật khẩu”; ô tên đăng nhập ẩn cho trình quản lí mật khẩu vẫn còn
  c.ux27.enter = await p2.evaluate(() => { const u = document.querySelector("#pwBox input[name=username]"); return { label: document.querySelector("#pwIn").closest("label").querySelector("span").textContent,
    lines: [...document.querySelectorAll("#pinWho > *")].map((x) => x.tagName.toLowerCase() + ":" + x.textContent).join("|"), user: u ? u.value + (u.hidden ? " hidden" : "") : "" }; });
  await shot(p2, "c10-mat-khau-phu-huynh");
  await p2.fill("#pwIn", "sai-mat-khau"); await revealTry(p2, "#pwIn", "mật khẩu");
  await eye(p2, "#pwIn"); await p2.click("#pwGo"); await p2.waitForSelector("#pwErr .fb");
  c.wrongPw = await text(p2, "#pwErr");
  rvIs((await types(p2, "#pwIn")) === "password", "mật khẩu phụ huynh: gửi sai vẫn hiện");
  await p2.fill("#pwIn", PW); await p2.click("#pwGo"); await p2.waitForSelector("text=Khu phụ huynh");
  // UX2: thẻ của con (có bài hôm nay: số bài, điểm hôm nay, chuỗi ngày, kì thi gần nhất); bấm thẻ là mở báo cáo tuần, có hai link phụ
  await p2.waitForSelector(`a.kid[href="#/child/${binId}"]`); // "text=Khu phụ huynh" đã khớp nút "Vào khu phụ huynh" của màn mật khẩu
  c.ux3.gone = !(await p2.$("#start")); // UX3: con đã học (có kết quả, đã chọn hồ sơ trên máy này): thẻ Bắt đầu ẩn
  // thẻ không có dòng kì thi (.kid-ev) thì chữ rỗng: kiểm tra báo sai, script không dừng (L28, nguyên nhân 5)
  c.ux2.binCard = await p2.$eval(`a.kid[href="#/child/${binId}"]`, (k) => [...k.querySelectorAll(".stat")].map((s) => s.querySelector("b").textContent + " " + s.querySelector("span").textContent).join("|") + " " + ((k.querySelector(".kid-ev") || {}).textContent || "").replace(/\s+/g, " "));
  await shot(p2, "c11-cac-con");
  await p2.click(`[data-child="${binId}"]`); await p2.waitForSelector(".report");
  c.report = await p2.evaluate(() => ({ n: +document.querySelector("#rpCount").textContent, subj: [...document.querySelectorAll("#rpSubjects .rp-sub b:first-child")].map((b) => b.textContent).join() }));
  c.ux2.report = await p2.evaluate(() => ({ hash: location.hash, back: document.querySelector("#view .linkbtn[data-go]").textContent, links: [...document.querySelectorAll("#rpCal, #rpPractice")].map((a) => a.textContent.replace(/\s+/g, " ") + "=" + a.getAttribute("href")).join(), head: [...document.querySelectorAll("#rpHead h1, #rpHead .rp-who .muted")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).join(" | "), headAll: document.querySelector("#rpHead").innerText, week: document.querySelector("#rpWeekTxt").textContent.replace(/\s+/g, " ").trim(), topCal: !!document.querySelector(".who a"), edit: !!document.querySelector("a[href^='#/admin/user/']") }));
  await shot(p2, "c12-bao-cao-tuan");
  /* UX8 (X14): khối “Tin nhắn sẽ gửi” ngay dưới đầu trang: tin nhắn khớp các ô số liệu, không có tên đăng nhập, tên gia đình, đường dẫn;
     giả lập navigator.share (addInitScript, tải lại trang) thì “Gửi báo cáo” truyền đúng { title, text }; không có navigator.share thì
     clipboard có tin nhắn; “Chép tin nhắn” cũng vậy; bản in không có khối này. */
  const readMsg = () => p2.evaluate(() => { const t = (s) => document.querySelector(s).textContent.replace(/\s+/g, " ").trim();
    return { msg: document.querySelector("#rpMsgText").textContent, after: document.querySelector("#rpHead").nextElementSibling.id + ">" + document.querySelector("#rpWeek").nextElementSibling.id, head: t("#rpWeekTxt b"), count: t("#rpCount"), days: t("#rpDays"),
      mins: t("#rpMins"), avg: t("#rpAvg"), pvAvg: t("#rpAvg + span + small"), send: t("#rpSend"), main: document.querySelector("#rpSend").classList.contains("main"), copy: t("#rpCopy"), printBtn: t("#rpPrint"), family: Store.settings().schoolName, user: Store.username() }; });
  c.ux8 = await readMsg();
  await home.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  await p2.addInitScript(SHARE_STUB); await p2.reload(); await p2.waitForSelector("#rpSend");
  c.ux8.reload = (await readMsg()).msg === c.ux8.msg;
  await p2.click("#rpSend"); await wait(p2);
  c.ux8.shared = await p2.evaluate(() => __share.calls.map((d) => ({ keys: Object.keys(d).sort().join(), title: d.title, text: d.text })));
  await p2.evaluate(() => { delete navigator.share; const t = document.getElementById("toast"); if (t) t.hidden = true; return navigator.clipboard.writeText("trước"); });
  await p2.click("#rpSend"); await wait(p2);
  c.ux8.noShare = { clip: await p2.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message), toast: await text(p2, "#toast") };
  await p2.evaluate(() => navigator.clipboard.writeText("trước"));
  await p2.click("#rpCopy"); await wait(p2);
  c.ux8.copied = await p2.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message);
  await p2.emulateMedia({ media: "print" });
  c.ux8.printCss = await p2.evaluate(() => getComputedStyle(document.querySelector("#rpMsg")).display + "," + document.querySelector("#rpPrint").getBoundingClientRect().height); // nút In nằm trong hàng .noprint
  await p2.emulateMedia({ media: "screen" });
  /* X37 (Phiên UX7b): chủ đề hay sai có dấu phẩy: gợi ý “Ôn lại chủ đề hay sai: …” ngăn tên chủ đề bằng “; ”, giống dòng của tin nhắn. Thêm
     thẳng vào máy chủ giả một kết quả hôm nay của Bin sai nhiều câu ở ba chủ đề, hai chủ đề có dấu phẩy (chủ đề hay sai có từ 2 câu sai, UX30),
     tải lại, so, rồi bỏ đi. */
  const x37 = { id: "x37-" + Date.now(), profile_id: binId, family_id: acc.id, source: "bank", ref_id: "toan4-ck1-de2", subject: "Toán", label: "Toán 4 · Cuối kì I · Đề 2", mode: "practice",
    r: 20, t: 25, s: 600, wrong_topics: Array(30).fill("Phép cộng, phép trừ").concat(Array(25).fill("Số chẵn, số lẻ"), Array(20).fill("Góc và đo góc")), at: new Date(Date.now() + be.clock).toISOString(), import_key: null };
  be.T.results.push(x37);
  await p2.reload(); await p2.waitForSelector("#rpTips");
  c.x37 = await p2.evaluate(() => ({ tip: [...document.querySelectorAll("#rpTips li")].map((x) => x.textContent).filter((x) => /^Ôn lại chủ đề hay sai: /.test(x)).join("|"),
    line: document.querySelector("#rpMsgText").textContent.split("\n").filter((x) => /^• Chủ đề hay sai: /.test(x)).join("|") }));
  be.T.results = be.T.results.filter((r) => r.id !== x37.id);
  await p2.reload(); await p2.waitForSelector("#rpTips");
  c.x37.gone = await p2.evaluate(() => !/Phép cộng, phép trừ; Số chẵn, số lẻ/.test(document.querySelector("#rpMsgText").textContent));
  /* L47 (Phiên 9u): đề tính điểm có tự luận (Ngữ văn 9 · Thi thử vào 10 · Đề 1, auto: 3 trong danh mục) lưu 3/10 như K5; báo cáo tuần quy
     phần app chấm về thang của đề (Ngữ văn 10/10, không có gợi ý “Ngữ văn mới đúng”), dòng bài, dòng môn ghi theo phần app chấm. Thêm thẳng vào máy
     chủ giả một kết quả hôm nay của Bin (đúng hết phần app chấm), tải lại, đọc, rồi bỏ đi. Đủ các màn: bước L47 của tests/e2e.js. */
  const l47 = { id: "l47-" + Date.now(), profile_id: binId, family_id: acc.id, source: "bank", ref_id: "van9-vao10-de1", subject: "Ngữ văn", label: "Ngữ văn 9 · Thi thử vào 10 · Đề 1", mode: "practice",
    r: 3, t: 10, s: 1800, wrong_topics: [], at: new Date(Date.now() + be.clock).toISOString(), import_key: null };
  be.T.results.push(l47);
  await p2.reload(); await p2.waitForSelector("#rpSubjects");
  c.l47 = await p2.evaluate(() => {
    const f = (x) => (x ? x.textContent.replace(/\s+/g, " ").trim() : "");
    const sub = [...document.querySelectorAll("#rpSubjects .rp-sub")].find((x) => f(x.querySelector("b")) === "Ngữ văn");
    const row = [...document.querySelectorAll("#view .sec .list .item")].find((x) => /^Ngữ văn 9 · Thi thử vào 10/.test(f(x.querySelector("b"))));
    return { sub: sub ? f(sub.querySelector(".row b:last-child")) + " | " + f(sub.querySelector(":scope > .small")) : "", row: row ? f(row.querySelector(".muted")).replace(/^[^·]*·\s*/, "") + " = " + f(row.lastElementChild) : "",
      weak: /Ngữ văn mới đúng/.test(f(document.querySelector("#rpTips")) + f(document.querySelector("#rpMsgText"))) }; // Bin còn môn khác dưới 70%
  });
  be.T.results = be.T.results.filter((r) => r.id !== l47.id);
  await p2.reload(); await p2.waitForSelector("#rpTips");
  await p2.click("#rpPractice"); await p2.waitForSelector("#allPractice");
  c.ux2.practice = (await text(p2, "#view h1")) + " | " + (await text(p2, "#view .linkbtn[data-go]")) + " | " + (await p2.$$eval("#allPractice a.btn", (a) => a.length));
  await p2.click("#view .linkbtn[data-go]"); await p2.waitForSelector(".report");
  await p2.click("#rpCal"); await p2.waitForSelector("#parentCal");
  c.ux2.calFromReport = await p2.evaluate(() => location.hash + " " + document.querySelector('.tabs [data-g][aria-pressed="true"]').textContent.replace(/\s+/g, " "));
  // UX6 (D3): khu phụ huynh trên cùng máy: Na (tab kia) làm đề Tiếng Anh khi máy chủ lỗi: màn kết quả ghi chưa gửi bằng tiếng Anh;
  // mục Các con có dòng “1 bài làm trên máy này chưa gửi đi · Gửi lại”; bấm Gửi lại thì gửi, dòng mất
  const n1 = naRes();
  be.failResults = true;
  await quick("ta6-gk1-de1", 1);
  c.ux6.en = { saved: await text(p, "#qzSaved"), toast: await text(p, "#toast"), cls: (await savedOf(p)).cls };
  await p2.goto(BASE + "/#/admin/overview"); await p2.waitForSelector("#unsent");
  c.ux6.parent = await p2.$eval("#unsent", (e) => ({ text: e.querySelector(".grow").textContent, btn: e.querySelector("#sendNow").textContent, h: Math.round(e.getBoundingClientRect().height), beforeKids: !!(e.compareDocumentPosition(document.querySelector("#kids")) & Node.DOCUMENT_POSITION_FOLLOWING) }));
  await shot(p2, "c11b-bai-chua-gui");
  be.failResults = false;
  await p2.click("#sendNow"); await p2.waitForSelector("#unsent", { state: "detached" });
  c.ux6.parentSent = { toast: await text(p2, "#toast"), server: await until(p2, () => naRes() === n1 + 1), kids: !!(await p2.$("a.kid")) };
  // Tab kia (Na) gửi được trước khi bố mẹ bấm: dòng ở tab khu phụ huynh còn số cũ; bấm Gửi lại thì báo “Đã gửi” và dòng mất (vẽ lại theo số thật)
  be.failResults = true;
  await quick("ta6-gk1-de1", 1);
  await p2.goto(BASE + "/#/admin/events"); await p2.waitForSelector("#parentCal"); await p2.goto(BASE + "/#/admin/overview"); await p2.waitForSelector("#unsent");
  be.failResults = false;
  const n6 = naRes();
  await p.evaluate(() => Store.sendPending());
  c.ux6.stale = { drained: await until(p, () => naRes() === n6 + 1), shown: await p2.$eval("#unsent", (e) => e.dataset.n) };
  await p2.click("#sendNow"); await p2.waitForSelector("#unsent", { state: "detached", timeout: 5000 }).catch(() => {});
  c.ux6.stale.gone = !(await p2.$("#unsent")); c.ux6.stale.toast = await text(p2, "#toast");
  // đổi mật khẩu (trang Tài khoản về Cài đặt)
  await p2.goto(BASE + "/#/account"); await p2.waitForSelector("#pwForm");
  c.ux2.accountBack = await text(p2, "#view .linkbtn[data-go]");
  // UX27 (X83, K3): dòng dưới “Phụ huynh” là tên gia đình; thẻ “Tài khoản gia đình” ngay sau đầu trang: tên đăng nhập chỉ để xem, ô tên gia đình, nút thường “Lưu”
  c.ux27.acc = await p2.evaluate(() => { const b = document.querySelector("section.panel#famBox"), t = (e) => (e ? e.textContent.replace(/\s+/g, " ").trim() : ""), n = document.querySelector("#famName"), sv = document.querySelector("#famSave");
    return b && n && sv ? { head: t(document.querySelector("#acSub")), after: !!(b.previousElementSibling && b.previousElementSibling.querySelector("h2")), next: b.nextElementSibling.id, h3: t(b.querySelector("h3")),
      ro: [...b.querySelectorAll(".ro > *")].map(t).join("|"), inputs: [...b.querySelectorAll("input")].map((x) => x.id).join(), name: n.value, max: n.maxLength, ph: n.placeholder, label: t(n.closest("label").querySelector("span")),
      note: t(b.querySelector(".ro ~ p")), save: t(sv) + " | " + sv.className + " | " + sv.type, saveH: Math.round(sv.getBoundingClientRect().height) } : null; });
  await shot(p2, "c13-tai-khoan-phu-huynh");
  // UX27: sửa tên gia đình, Lưu: toast “Đã lưu”, dòng dưới tên đổi ngay, máy chủ (families.display_name) đổi; “Ai đang học?” (tab mới) và đầu Khu phụ huynh
  // ghi tên mới. Để trống: không có dòng dưới tên, “Ai đang học?” ghi “Chọn hồ sơ của bạn.”, bước nhập của Phụ huynh không có dòng tên. Rồi đặt lại “Nhà Bin”.
  const famRow = () => be.T.families.find((f) => f.id === acc.id);
  const famSave = async (v) => { await p2.fill("#famName", v); await p2.click("#famSave"); await p2.waitForSelector("#toast:not([hidden])"); };
  await famSave("  Nhà Bin và Bông  ");
  c.ux27.saved = { toast: await text(p2, "#toast"), head: await text(p2, "#acSub"), val: await p2.$eval("#famName", (x) => x.value), server: await until(p2, () => famRow().display_name === "Nhà Bin và Bông") };
  await shot(p2, "c13a-ten-gia-dinh");
  const p4 = await home.newPage();
  await p4.goto(BASE + "/"); await p4.waitForSelector(WHO);
  c.ux27.saved.who = await text(p4, "#view h1 + p");
  await p2.goto(BASE + "/#/admin/settings"); await p2.waitForSelector("#kidsBox");
  c.ux27.saved.area = await p2.evaluate(() => { const h = document.querySelector("#view h2"); return h.textContent + " | " + h.nextElementSibling.textContent; });
  await p2.goto(BASE + "/#/account"); await p2.waitForSelector("#famBox");
  await famSave("");
  c.ux27.cleared = { head: await p2.$eval("#acSub", (x) => x.hidden && !x.textContent), server: await until(p2, () => famRow().display_name === "") };
  await p4.reload(); await p4.waitForSelector(WHO);
  c.ux27.cleared.who = await text(p4, "#view h1 + p");
  await tile(p4, "Phụ huynh"); await p4.waitForSelector("#pwBox:not([hidden])");
  c.ux27.cleared.enter = await p4.$$eval("#pinWho > *", (x) => x.map((e) => e.tagName.toLowerCase()).join());
  await p4.close();
  await famSave("Nhà Bin");
  c.ux27.back = await until(p2, () => famRow().display_name === "Nhà Bin");
  await p2.fill("#pwOld", "sai-mat-khau"); await p2.fill("#pwNew", PW2); await p2.fill("#pwNew2", PW2);
  await revealTry(p2, "#pwOld", "mật khẩu"); await eye(p2, "#pwOld");
  await p2.click("#pwForm [type=submit]");
  await p2.waitForSelector("#pwErr .fb");
  c.wrongOld = await text(p2, "#pwErr");
  rvIs((await types(p2, "#pwOld", "#pwNew", "#pwNew2")) === "password,password,password", "đổi mật khẩu: gửi sai vẫn hiện");
  await p2.fill("#pwOld", PW); await p2.click("#pwForm [type=submit]"); await p2.waitForSelector("text=Đã đổi mật khẩu");
  c.pwChanged = true;
  // UX3: trang Tài khoản: "Chọn hồ sơ khác"; ô mã mở nhanh (máy đã ghi nhớ): sai dạng thì báo, đặt mã 5 số thì băm và lưu trên máy theo mã gia đình
  c.ux3.parentSwitch = await text(p2, "#switchWho"); c.ux3.accountText = await text(p2, "#view");
  c.ux3.qc0 = await text(p2, "#qcBox");
  await p2.fill("#qcNew", "12"); await revealTry(p2, "#qcNew", "mã mở nhanh"); await p2.click("#qcSave"); await p2.waitForSelector("#qcErr .fb");
  c.ux3.qcErr = await text(p2, "#qcErr");
  await p2.fill("#qcNew", "24680"); await p2.click("#qcSave"); await p2.waitForSelector("#qcState");
  c.ux3.qc1 = { text: await text(p2, "#qcBox"), toast: await text(p2, "#toast"), ls: await p2.evaluate(() => JSON.parse(localStorage.getItem("ontap_cloud_quick") || "{}")) };
  await shot(p2, "c13b-ma-mo-nhanh");
  // UX3: tab mới nữa: ô Phụ huynh ghi "Nhập mã mở nhanh", bàn phím mã (nhãn "Mã mở nhanh", 5 chấm), sai thì báo (tính vào PinLock), link "Nhập mật khẩu" mở ô mật khẩu
  // (có "Dùng mã mở nhanh" quay lại), đúng mã thì vào khu phụ huynh; ở đó bỏ mã được rồi đặt lại
  const p3 = await home.newPage();
  await p3.goto(BASE + "/"); await p3.waitForSelector(WHO);
  c.ux3.tileSub = await p3.$eval('.tile:has(.nm:text-is("Phụ huynh")) .small', (x) => x.textContent);
  await tile(p3, "Phụ huynh"); await p3.waitForSelector("#pinBox:not([hidden])");
  c.ux3.pad = await p3.evaluate(() => ({ pw: document.querySelector("#pwBox").hidden, who: document.querySelector("#pinWho").textContent.replace(/\s+/g, " ").trim(), sub: document.querySelector("#pinSub").textContent, label: document.querySelector("#pinLabel").textContent,
    dots: document.querySelectorAll("#pinDots span").length, alt: document.querySelector("#pinAlt button").textContent, altAll: document.querySelector("#pinAlt").textContent.replace(/\s+/g, " ").trim(), altH: Math.round(document.querySelector("#pinAlt button").getBoundingClientRect().height) }));
  await pad(p3, "1111"); await revealTry(p3, "#pinIn", "mã mở nhanh"); await pad(p3, "1"); await p3.waitForSelector("#pinErr .fb");
  c.ux3.padWrong = (await text(p3, "#pinErr")) + " | " + (await p3.evaluate(() => (JSON.parse(localStorage.getItem("ontap_pinlock_v1") || "{}")["phu-huynh"] || {}).fails));
  await shot(p3, "c10b-ma-mo-nhanh");
  // UX4 X3: sai thêm 4 lần (đủ 5) thì phải đợi: đếm ngược ngay dưới hàng chấm, trên nút Hiện số và bàn phím; 12 nút bàn phím và Hiện số disabled;
  // rút ngắn còn 1,2 giây thì tự bật lại kèm "Bạn nhập lại được rồi."
  for (let i = 0; i < 4; i++) await pad(p3, "11111");
  await p3.waitForSelector("#pinWait");
  const lockUI3 = () => p3.evaluate(() => { const top = (s) => document.querySelector(s).getBoundingClientRect().top; return { dis: [...document.querySelectorAll(".pad button")].filter((b) => b.disabled).length, show: document.querySelector("#pinShow").disabled,
    order: top("#pinDots") < top("#pinErr") && top("#pinErr") < top("#pinShow") && top("#pinShow") < top(".pad"), err: document.querySelector("#pinErr").textContent.replace(/\s+/g, " ").trim(), fails: (JSON.parse(localStorage.getItem("ontap_pinlock_v1") || "{}")["phu-huynh"] || {}).fails }; });
  c.ux4.locked = await lockUI3();
  c.ui2.padOff = await p3.evaluate(btnTone, ".pad .ok"); // UI2 (X32): phím Vào bị tắt như nút chính bị tắt; phím số, Hiện số vẫn mờ .45
  c.ui2.padDim = await p3.evaluate(() => [...document.querySelectorAll('.pad button:not(.ok)'), document.querySelector("#pinShow")].map((b) => getComputedStyle(b).opacity));
  await shot(p3, "c10c-dang-doi");
  await p3.evaluate(() => { const o = JSON.parse(localStorage.getItem("ontap_pinlock_v1")); o["phu-huynh"].until = Date.now() + 1200; localStorage.setItem("ontap_pinlock_v1", JSON.stringify(o)); });
  await p3.waitForSelector("#pinErr .fb.ok", { timeout: 5000 });
  c.ux4.unlocked = await lockUI3();
  c.ui2.padOn = await p3.evaluate(btnTone, ".pad .ok");
  await p3.click("#pinToPw"); await p3.waitForSelector("#pwBox:not([hidden])");
  c.ux3.toPw = (await p3.$eval("#pinBox", (b) => b.hidden)) + " " + (await text(p3, "#pwToPin"));
  await p3.click("#pwToPin"); await p3.waitForSelector("#pinBox:not([hidden])");
  await pad(p3, "24680"); await p3.waitForSelector("#kids");
  c.ux3.padIn = (await text(p3, "#view h2")) + " | " + !(await p3.$("#start"));
  await p3.goto(BASE + "/#/account"); await p3.waitForSelector("#qcDrop");
  await p3.click("#qcDrop"); await p3.waitForFunction(() => !document.querySelector("#qcState") && document.querySelector("#qcBox"));
  c.ux3.dropped = (await p3.evaluate(() => localStorage.getItem("ontap_cloud_quick"))) === null && (await text(p3, "#toast")) === "Đã bỏ mã mở nhanh" && (await text(p3, "#qcSave")) === "Lưu mã";
  await p3.fill("#qcNew", "2468"); await p3.click("#qcSave"); await p3.waitForSelector("#qcState");
  await p3.close();
  // chuyển dữ liệu bản lưu trên máy
  await p2.evaluate((d) => localStorage.setItem("ontap_db_v1", JSON.stringify(d)), localData());
  await p2.goto(BASE + "/#/admin/data"); await wait(p2);
  c.migHint = /Trên iPhone, iPad: hãy chuyển trong Safari, nơi đang có dữ liệu, trước khi dùng app ở Màn hình chính/.test(await text(p2, "#migBox"));
  c.noHomeScreen = !(await p2.$("#homeScreen")); // hướng dẫn Màn hình chính (L17) chỉ ở bản lưu trên máy
  c.ux2.data = (await text(p2, "#view .linkbtn[data-go]")) + " | " + (await p2.$$eval("#view h2", (h) => h.pop().textContent)) + " | " + (await tabsOf(p2)) + " | " + !(await p2.$("#dSchool")) + " | " + !!(await p2.$("#dExport"));
  // R1, UX28: tab Dữ liệu của khu phụ huynh chỉ còn câu Phụ huynh tự báo khi xem thử (câu của con ở hồ sơ của con): Bin đã báo 2 câu,
  // Phụ huynh chưa báo câu nào nên không có mục, dòng tóm tắt ở Cài đặt không ghi “xem câu đã báo sai”
  c.r1.data = { box: !!(await p2.$("#reportsBox")) };
  await p2.goto(BASE + "/#/admin/settings"); await p2.waitForSelector("#moreBox");
  c.r1.data.sub = await text(p2, '#moreBox a[href="#/admin/data"] .muted');
  await p2.goto(BASE + "/#/admin/data"); await p2.waitForSelector("#migBox");
  await p2.click("#dMigrate"); await p2.waitForSelector("#migRes .fb");
  c.migrate = await text(p2, "#migRes");
  await shot(p2, "c14-du-lieu");
  // Bông (PIN cũ 4 số, chưa biết độ dài): gõ đủ 4 số thì thử lặng lẽ và vào được
  await p2.click("#switchWho"); await p2.waitForSelector(WHO);
  await tile(p2, "Bông"); await pad(p2, "4321");
  c.bong = await p2.waitForSelector("text=Chào Bông", { timeout: 3000 }).then(() => true, () => false);
  // đăng xuất
  await p2.goto(BASE + "/#/account"); await wait(p2);
  await p2.click("#switchWho"); await tile(p2, "Phụ huynh");
  await p2.waitForSelector("#kids, #pinBox:not([hidden]), #pwBox:not([hidden])"); // bước nhập riêng (UX4) vẽ sau khi đổi hash
  if (await p2.$("#pinBox:not([hidden])")) await pad(p2, "2468"); // vừa nhập mật khẩu trong 5 phút: không hỏi lại; quá thì bàn phím mã mở nhanh (UX3)
  else if (await p2.$("#pwBox:not([hidden])")) { await p2.fill("#pwIn", PW2); await p2.click("#pwGo"); }
  await p2.waitForSelector("text=Khu phụ huynh");
  // UX3b (X17): "Đăng xuất khỏi máy này" hỏi mật khẩu trước: hộp .confirm mở ngay dưới nút (chưa đăng xuất): dòng giải thích, ô mật khẩu có nút xem,
  // nút Đăng xuất / Thôi, dòng "Quên mật khẩu?" từ js/config.js; sai thì báo trong hộp, vẫn đăng nhập, tính vào PinLock của Phụ huynh; Thôi thì đóng; đúng thì về màn đăng nhập
  await p2.goto(BASE + "/#/account"); await p2.waitForSelector("#signOut");
  const failsOf = (pg) => pg.evaluate(() => (JSON.parse(localStorage.getItem("ontap_pinlock_v1") || "{}")["phu-huynh"] || {}).fails || 0);
  const fails0 = await failsOf(p2);
  await p2.click("#signOut"); await p2.waitForSelector("#outBox"); await wait(p2, 600); // hộp cuộn mượt vào khung nhìn: chờ xong rồi mới đo, chụp
  c.ux3b.out = await p2.evaluate(() => { const b = document.querySelector("#outBox"); return { under: b.parentElement.previousElementSibling.contains(document.querySelector("#signOut")), confirm: b.classList.contains("confirm"), text: b.textContent.replace(/\s+/g, " ").trim(),
    contact: b.querySelector("#contact a") && b.querySelector("#contact a").getAttribute("href"), focus: document.activeElement.id, yes: document.querySelector("#outYes").textContent, no: document.querySelector("#outNo").textContent, state: Store.authState() + " " + !!Store.sessionUser() }; });
  await shot(p2, "c13c-dang-xuat");
  await p2.fill("#outPw", "sai-mat-khau"); await revealTry(p2, "#outPw", "mật khẩu"); await eye(p2, "#outPw");
  await p2.click("#outYes"); await p2.waitForSelector("#outErr .fb");
  c.ux3b.outWrong = { err: await text(p2, "#outErr"), fails: (await failsOf(p2)) - fails0, state: await p2.evaluate(() => Store.authState() + " " + !!document.querySelector("#pwForm")) };
  rvIs((await types(p2, "#outPw")) === "password", "đăng xuất: gửi sai vẫn hiện");
  await shot(p2, "c13d-dang-xuat-sai");
  await p2.click("#outNo"); await wait(p2, 100);
  c.ux3b.outNo = !(await p2.$("#outBox")) && !!(await p2.$("#signOut")) && (await p2.evaluate(() => Store.authState())) === "ready";
  await p2.click("#signOut"); await p2.waitForSelector("#outBox");
  await p2.fill("#outPw", PW2); await p2.click("#outYes"); await p2.waitForSelector("#loginForm");
  const captchaBoxes = withCaptcha ? await p2.evaluate(() => window.turnstile.boxes.join()) + "," + await p.evaluate(() => window.turnstile.boxes.join()) : "";
  await p2.reload(); await p2.waitForSelector("#loginForm");
  c.signedOut = await p2.evaluate(() => !localStorage.getItem("ontap_sb_auth") && !sessionStorage.getItem("ontap_sb_auth"));
  c.ux3.cleared = await p2.evaluate(() => localStorage.getItem("ontap_cloud_quick") === null); // UX3: đăng xuất thì xóa mã mở nhanh
  c.oldData.migrated = !(await p2.$("#oldData")); // máy còn dữ liệu cũ nhưng đã chuyển: không nhắc
  await home.close();

  /* ---- máy khác, không ghi nhớ: tab mới phải đăng nhập lại ---- */
  const other = await device();
  const q = await other.newPage();
  await q.goto(BASE + "/"); await q.waitForSelector("#loginForm");
  // S1: máy còn dữ liệu bản lưu trên máy (có học sinh) chưa chuyển: thẻ nhắc trên form; chỉ có quản trị thì không nhắc
  const setLocal = (d) => q.evaluate((x) => { if (x) localStorage.setItem("ontap_db_v1", JSON.stringify(x)); else localStorage.removeItem("ontap_db_v1"); }, d);
  await setLocal(localData()); await q.reload(); await q.waitForSelector("#loginForm");
  c.oldData.text = await text(q, "#oldData");
  c.oldData.above = await q.evaluate(() => { const o = document.querySelector("#oldData"), f = document.querySelector("#loginForm"); return !!o && !!(o.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING); });
  await shot(q, "c1-dang-nhap-du-lieu-cu");
  await setLocal(Object.assign(localData(), { users: localData().users.filter((u) => u.role !== "student") })); await q.reload(); await q.waitForSelector("#loginForm");
  c.oldData.noKid = !(await q.$("#oldData"));
  await setLocal(null); await q.reload(); await q.waitForSelector("#loginForm");
  c.oldData.removed = !(await q.$("#oldData"));
  await q.fill("#lUser", "nha.bin"); await q.fill("#lPass", PW2); await q.click("#lGo");
  await q.waitForSelector(WHO);
  const q2 = await other.newPage();
  await q2.goto(BASE + "/"); await q2.waitForSelector("form");
  c.notRemembered = !!(await q2.$("#loginForm"));
  // UX3: máy không ghi nhớ: ô Phụ huynh vẫn là mật khẩu (không có link mã), trang Tài khoản chỉ nhắc chọn "Ghi nhớ trên máy này", không có ô đặt mã
  await tile(q, "Phụ huynh"); await q.waitForSelector("#kids"); // vừa đăng nhập: không hỏi lại mật khẩu
  await q.goto(BASE + "/#/account"); await q.waitForSelector("#qcBox");
  c.ux3.noRemember = (await text(q, "#qcBox")) + " | " + !(await q.$("#qcNew"));
  await shot(q, "c14b-tai-khoan-chua-ghi-nho"); // UX3b (X20): lời nhắc đăng xuất rồi đăng nhập lại có ghi nhớ
  await q.goto(BASE + "/#/"); await wait(q);
  // UX6: phiên hết giữa lúc con làm bài (máy chủ thu hồi phiên của tài khoản, như khi chủ app đặt lại mật khẩu): màn kết quả ghi chưa gửi,
  // thông báo giữ lời nhắc “Bố mẹ đăng nhập lại…” của kho (câu của app không che); đăng nhập lại thì tự gửi bài đó
  await q.click("#switchWho"); await q.waitForSelector(WHO);
  await tile(q, "Na"); await q.waitForSelector("text=Chào Na");
  const n2 = naRes(), famUser = be.T.families.find((f) => f.id === acc.id).auth_user_id;
  await q.goto(BASE + "/#/quiz/toan6-ck1-de1"); await q.waitForSelector("#qPractice"); await q.click("#qPractice");
  if (await q.$("#qzFill")) await q.fill("#qzFill", "1"); else if (await q.$("#qzNum")) await q.fill("#qzNum", "1"); else await q.click(".opt >> nth=0");
  await q.click("#qzGo"); await q.click("#qzGo");
  for (const [t, uid] of be.tokens) if (uid === famUser) be.tokens.delete(t);
  await q.click("#qzExit"); await q.click("#qzYes"); await q.waitForSelector("#qzSaved:not([hidden])");
  c.ux6.expired = { saved: await text(q, "#qzSaved"), toast: await text(q, "#toast"), server: naRes() === n2 };
  await q.goto(BASE + "/#/"); await q.waitForSelector("#loginForm");
  await q.fill("#lUser", "nha.bin"); await q.fill("#lPass", PW2); await q.click("#lGo"); await q.waitForSelector(WHO);
  c.ux6.expired.sent = await until(q, () => naRes() === n2 + 1);
  // Phiên hết rồi mới bấm “Gửi lại” ở trang chính: không báo “Đã gửi” (bài chưa tới máy chủ), giữ lời nhắc đăng nhập lại của kho
  await tile(q, "Na"); await q.waitForSelector("text=Chào Na");
  be.failResults = true;
  await q.goto(BASE + "/#/quiz/toan6-ck1-de2"); await q.waitForSelector("#qPractice"); await q.click("#qPractice");
  if (await q.$("#qzFill")) await q.fill("#qzFill", "1"); else if (await q.$("#qzNum")) await q.fill("#qzNum", "1"); else await q.click(".opt >> nth=0");
  await q.click("#qzGo"); await q.click("#qzGo"); await q.click("#qzExit"); await q.click("#qzYes"); await q.waitForSelector("#qzSaved:not([hidden])");
  await q.goto(BASE + "/#/home"); await q.waitForSelector("#unsent");
  be.failResults = false;
  for (const [t, uid] of be.tokens) if (uid === famUser) be.tokens.delete(t);
  const n5 = naRes();
  await q.click("#sendNow"); await q.waitForSelector("#loginForm"); await wait(q, 300);
  c.ux6.expiredBar = { toast: await text(q, "#toast"), server: naRes() === n5 };
  await q.fill("#lUser", "nha.bin"); await q.fill("#lPass", PW2); await q.click("#lGo"); await q.waitForSelector(WHO);
  c.ux6.expiredBar.sent = await until(q, () => naRes() === n5 + 1);
  /* ---- tài khoản bị khóa ---- */
  await admin({ action: "set_status", id: acc.id, status: "locked" });
  await q.reload(); await q.waitForSelector("#blocked");
  c.locked = await text(q, "#blocked");
  await shot(q, "c15-tai-khoan-bi-khoa");
  await q.click("#bOut"); await q.waitForSelector("#loginForm");
  await q.fill("#lUser", "nha.bin"); await q.fill("#lPass", PW2); await q.click("#lGo"); await q.waitForSelector("#loginErr .fb");
  c.lockedLogin = await text(q, "#loginErr");

  /* ---- tài khoản cũ (lịch khối 4, 6 trước Phiên Lịch các khối mới) mở bản mới: máy chủ chưa chạy cap-nhat-lich.sql thì lịch giữ nguyên, không lỗi;
     có cột seed_events_seen thì kì thi của khối 5, 7–12 lên máy chủ, mốc năm học thêm khối (không thêm lại khối bố mẹ đã bỏ), ngày đã sửa và kì đã xóa giữ,
     mở lại không chép lần hai, kì mới bố mẹ xóa không quay lại; tab Lịch thi không có khối chưa bật. Tài khoản tạo thẳng trong máy chủ giả (không qua
     Edge Function, để nhật ký admin và danh sách tài khoản của phần trang admin bên dưới không đổi) và xóa khi xong. ---- */
  const V1 = { "khai-giang": [4, 6], "gk1-l4": [4], "gk1-l6": [6], "ioe-truong": [4, 6], "ck1-l6": [6], "ck1-l4": [4], "ioe-xa": [4, 6], "het-hk1": [4, 6], "tet-2027": [4, 6],
    "ioe-tinh": [4, 6], "gk2-l4": [4], "gk2-l6": [6], "ioe-qg": [4, 6], "ck2-l6": [6], "ck2-l4": [4], "het-nam": [4, 6] };
  const oldUser = be.addUser("nha.cu@" + LOGIN_DOMAIN, "mat-khau-cu-2026");
  const oldFam = { id: nodeCrypto.randomUUID(), auth_user_id: oldUser.id, username: "nha.cu", display_name: "Nhà Cũ", school_year: "2026–2027", seed_banks_seen: SEED_BANK_IDS.slice(), seed_events_seen: [],
    plan: "free", plan_until: null, must_change_password: false, status: "active", created_at: new Date(Date.now() + be.clock).toISOString(), last_seen_at: null };
  be.T.families.push(oldFam);
  SEED_EVENTS.filter((e) => V1[e.id] && e.id !== "ioe-qg").forEach((e) => be.T.exam_events.push({ family_id: oldFam.id, id: e.id, title: e.title, kind: e.kind, grades: e.id === "tet-2027" ? [4] : V1[e.id],
    start_date: e.id === "gk1-l4" ? "2026-11-04" : e.id === "het-hk1" ? "2027-01-17" : e.start, end_date: e.id === "gk1-l4" ? "2026-11-06" : e.id === "het-hk1" ? "2027-01-17" : e.end,
    tentative: e.id === "gk1-l4" ? false : !!e.tentative, subjects: e.subjects || [], scope: e.scope || "", note: e.note || "", modules: e.modules || [], banks: e.banks || [] }));
  const oldRows = () => be.T.exam_events.filter((x) => x.family_id === oldFam.id), oldRow = (id) => oldRows().find((x) => x.id === id) || null;
  const oldDev = await device(), qo = await oldDev.newPage();
  be.noEventsSeen = true;
  await qo.goto(BASE + "/"); await qo.waitForSelector("#loginForm");
  await qo.fill("#lUser", "nha.cu"); await qo.fill("#lPass", "mat-khau-cu-2026"); await qo.click("#lGo"); await qo.waitForSelector("#kids"); await wait(qo, 500);
  c.lich = { noCol: { n: oldRows().length, seen: oldFam.seed_events_seen.length, inApp: await qo.evaluate(() => Store.events().length), toast: await text(qo, "#toast") } };
  be.noEventsSeen = false;
  await qo.reload(); await qo.waitForSelector("#kids");
  c.lich.keysN = await qo.evaluate(() => Store._seedEventKeys().length);
  c.lich.synced = await until(qo, () => oldRows().length === SEED_EVENTS.length - 1 && oldFam.seed_events_seen.length === c.lich.keysN);
  c.lich.after = { gk1: [oldRow("gk1-l4").start_date, oldRow("gk1-l4").end_date, oldRow("gk1-l4").tentative].join(), ioeQg: !!oldRow("ioe-qg"), tet: (oldRow("tet-2027") || { grades: [] }).grades.join(), kg: (oldRow("khai-giang") || { grades: [] }).grades.join(),
    hk1: (oldRow("het-hk1") || {}).start_date, vao10: !!oldRow("vao10-2027") && oldRow("vao10-2027").grades.join() === "9", l12: !!oldRow("ck1-l12") && /Thông tư 89/.test(oldRow("ck1-l12").note), inApp: await qo.evaluate(() => Store.events().length) };
  await qo.reload(); await qo.waitForSelector("#kids"); await wait(qo, 500);
  c.lich.again = { n: oldRows().length, seen: oldFam.seed_events_seen.length };
  await qo.evaluate(() => { Store.removeEvent("vao10-2027"); return Store.flush(); });
  await qo.reload(); await qo.waitForSelector("#kids"); await wait(qo, 500);
  c.lich.removed = { n: oldRows().length, vao10: !!oldRow("vao10-2027") };
  /* Từ Phiên RS11 (bật lớp 11) lịch mặc định không còn kì thi riêng của khối chưa bật (lớp 1–3 chỉ có trong mốc năm học): thêm một kì thi giả
     của lớp 3 (tài khoản không có hồ sơ con lớp 3) để thử tab Lịch thi không hiện kì thi của khối chưa bật, như bước “default calendar reaches
     old data” của tests/e2e.js. Dòng này xóa cùng tài khoản khi xong. */
  await qo.evaluate(() => { Store.upsertEvent({ id: "thu-l3", title: "Kiểm tra thử", kind: "thi-khac", grades: [3], start: "2027-03-10", end: "2027-03-10", tentative: true }); return Store.flush(); });
  await qo.goto(BASE + "/#/admin/events"); await qo.waitForSelector("#parentCal");
  c.lich.cal = await qo.evaluate(([re, ON]) => ({ tabs: [...document.querySelectorAll(".tabs")].map((t) => [...t.children].map((b) => b.textContent.replace(/\s+/g, " ") + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join()).join(" / "),
    n: document.querySelectorAll("[data-ev]").length, shown: Store.events().filter((e) => e.grades.some((g) => ON.includes(g))).length, all: Store.events().length,
    hidden: [...document.querySelectorAll("[data-ev] .t b")].some((b) => new RegExp(re).test(b.textContent)),
    fake: [!!Store.event("thu-l3"), !!document.querySelector('[data-ev="thu-l3"]')].join() }), [HIDDEN_GRADE, ON]);
  c.lich.cal.fakeServer = !!oldRow("thu-l3");
  await shot(qo, "c15b-lich-tai-khoan-cu");
  await oldDev.close();
  be.T.exam_events = be.T.exam_events.filter((x) => x.family_id !== oldFam.id); be.T.families = be.T.families.filter((f) => f.id !== oldFam.id); be.users.delete(oldUser.id);
  for (const [t, uid] of be.tokens) if (uid === oldUser.id) be.tokens.delete(t);

  /* ---- con lớp 12: môn học (Phiên UX20, X59). Tài khoản tạo thẳng trong máy chủ giả như tài khoản cũ ở trên, xóa khi xong.
     Máy chủ chưa chạy supabase/cap-nhat-ux20.sql (be.noSubjects): form thêm hồ sơ con không có thẻ Môn học (cả khi chọn lớp 12), thêm hồ sơ Linh
     lớp 12 vẫn được; trang Tài khoản của Linh không có #subjBox, tab Bài ôn không có #subjHint; không báo lỗi. Máy chủ có cột (tải lại trang):
     tab Bài ôn có #subjHint; Linh chạm 4 môn lựa chọn và 2 môn thi ở trang Tài khoản: mỗi lần toast "Đã lưu môn học", subjects, tn_subjects lên
     máy chủ; tab Bài ôn hết lời nhắc, nhóm cuối kì I có "Môn khác · 3 môn"; form hồ sơ của Phụ huynh có #subjBox với môn đã chọn, đổi Tin học
     thành Địa lí rồi Lưu thì máy chủ đổi theo; hồ sơ lớp 12 thứ hai (Khoa) chọn môn ngay trong form thêm hồ sơ: lên máy chủ khi tạo. ---- */
  c.ux20 = {};
  const subjUser = be.addUser("nha.linh@" + LOGIN_DOMAIN, "mat-khau-linh-2026");
  const subjFam = { id: nodeCrypto.randomUUID(), auth_user_id: subjUser.id, username: "nha.linh", display_name: "Nhà Linh", school_year: "2026–2027", seed_banks_seen: SEED_BANK_IDS.slice(), seed_events_seen: [],
    plan: "free", plan_until: null, must_change_password: false, status: "active", created_at: new Date(Date.now() + be.clock).toISOString(), last_seen_at: null };
  be.T.families.push(subjFam);
  const subjRow = (n) => be.T.profiles.find((x) => x.family_id === subjFam.id && x.name === n) || null, subjOf = (n) => { const r = subjRow(n); return r ? [r.subjects, r.tn_subjects].map((a) => (a || []).join()).join(" / ") : ""; };
  const subjDev = await device(), qs = await subjDev.newPage();
  const fpick = () => qs.evaluate(() => { const b = document.querySelector("#subjBox"); if (!b) return "không có"; if (b.hidden) return "ẩn";
    return [...b.querySelectorAll(".subj-pick")].map((g) => g.dataset.pick + ":" + [...g.querySelectorAll("button")].filter((x) => x.getAttribute("aria-pressed") === "true").map((x) => x.dataset.subj).join(",")).join(" "); });
  be.noSubjects = true;
  await qs.goto(BASE + "/"); await qs.waitForSelector("#loginForm");
  await qs.fill("#lUser", "nha.linh"); await qs.fill("#lPass", "mat-khau-linh-2026"); await qs.click("#lGo"); await qs.waitForSelector("#kids"); await wait(qs, 300);
  await qs.goto(BASE + "/#/admin/user/new?role=student"); await qs.waitForSelector("#uForm");
  await qs.fill("#uName", "Linh"); await qs.selectOption("#uGrade", "12"); await qs.fill("#uClass", "12A1"); await wait(qs, 100);
  c.ux20.old = { form: await fpick(), ready: await qs.evaluate(() => Store.subjectsReady()) };
  await qs.click("#uForm [type=submit]"); await qs.waitForSelector("#kids a.kid");
  c.ux20.old.row = await until(qs, () => !!subjRow("Linh"));
  await qs.click("#letStudy"); await qs.waitForSelector(WHO); await tile(qs, "Linh"); await qs.waitForSelector("text=Chào Linh");
  await qs.goto(BASE + "/#/practice"); await qs.waitForSelector("#allPractice"); c.ux20.old.hint = !!(await qs.$("#subjHint"));
  await qs.goto(BASE + "/#/account"); await qs.waitForSelector("#avBox"); c.ux20.old.box = !!(await qs.$("#subjBox"));
  c.ux20.old.toast = await text(qs, "#toast");
  be.noSubjects = false;
  await qs.goto(BASE + "/#/practice"); await qs.reload(); await qs.waitForSelector("#allPractice"); await wait(qs, 300);
  c.ux20.ready = await qs.evaluate(() => Store.subjectsReady()); c.ux20.hint = !!(await qs.$("#subjHint"));
  await qs.goto(BASE + "/#/account?muc=mon"); await qs.waitForSelector("#subjBox"); await wait(qs, 300);
  c.ux20.toasts = [];
  for (const [k, x] of [["opt", "Vật lí"], ["opt", "Hóa học"], ["opt", "Sinh học"], ["opt", "Tin học"], ["tn", "Vật lí"], ["tn", "Hóa học"]]) {
    await qs.evaluate(() => { const t = document.querySelector("#toast"); if (t) { t.hidden = true; t.textContent = ""; } });
    await qs.click(`#subjBox [data-pick="${k}"] button[data-subj="${x}"]`);
    c.ux20.toasts.push(await qs.waitForFunction(() => { const t = document.querySelector("#toast"); return !!t && !t.hidden && t.textContent === "Đã lưu môn học"; }, null, { timeout: 4000 }).then(() => true, () => false));
  }
  c.ux20.server = await until(qs, () => subjOf("Linh") === "Vật lí,Hóa học,Sinh học,Tin học / Vật lí,Hóa học");
  await shot(qs, "c15c-mon-hoc");
  await qs.goto(BASE + "/#/practice?cach=chu-de"); await qs.waitForSelector("#allPractice"); await wait(qs, 200);
  c.ux20.after = await qs.evaluate(() => { const m = document.querySelector('#allPractice details.grp[data-grp="ck1-l12"] details.tsub.more');
    return { hint: !!document.querySelector("#subjHint"), more: m ? m.querySelector("summary b").textContent.replace(/\s+/g, " ").trim() : "" }; });
  // Phụ huynh (vừa đăng nhập: không hỏi lại mật khẩu) sửa môn trong form hồ sơ, rồi thêm hồ sơ lớp 12 thứ hai có chọn môn
  await qs.goto(BASE + "/#/account"); await qs.waitForSelector("#switchWho");
  await qs.click("#switchWho"); await qs.waitForSelector(WHO); await tile(qs, "Phụ huynh");
  await qs.waitForSelector("#kids, #pwBox:not([hidden])");
  if (await qs.$("#pwBox:not([hidden])")) { await qs.fill("#pwIn", "mat-khau-linh-2026"); await qs.click("#pwGo"); await qs.waitForSelector("#kids"); }
  await qs.goto(BASE + "/#/admin/user/" + subjRow("Linh").id); await qs.waitForSelector("#uForm"); await wait(qs, 100);
  c.ux20.form0 = await fpick();
  await qs.click('#subjBox [data-pick="opt"] button[data-subj="Tin học"]'); await qs.click('#subjBox [data-pick="opt"] button[data-subj="Địa lí"]');
  await shot(qs, "c15d-ho-so-lop-12");
  await qs.click("#uForm [type=submit]"); await qs.waitForSelector("#kids, #kidsBox");
  c.ux20.formServer = await until(qs, () => subjOf("Linh") === "Vật lí,Hóa học,Sinh học,Địa lí / Vật lí,Hóa học");
  await qs.goto(BASE + "/#/admin/user/new?role=student"); await qs.waitForSelector("#uForm");
  await qs.fill("#uName", "Khoa"); await qs.selectOption("#uGrade", "12"); await wait(qs, 100);
  for (const x of ["Địa lí", "GDKT&PL"]) await qs.click(`#subjBox [data-pick="opt"] button[data-subj="${x}"]`);
  await qs.click('#subjBox [data-pick="tn"] button[data-subj="Lịch sử"]');
  await qs.click("#uForm [type=submit]"); await qs.waitForFunction(() => document.querySelectorAll("#kids a.kid").length === 2);
  c.ux20.created = await until(qs, () => subjOf("Khoa") === "Địa lí,GDKT&PL / Lịch sử");
  await subjDev.close();
  be.T.profiles = be.T.profiles.filter((x) => x.family_id !== subjFam.id); be.T.exam_events = be.T.exam_events.filter((x) => x.family_id !== subjFam.id);
  be.T.families = be.T.families.filter((f) => f.id !== subjFam.id); be.users.delete(subjUser.id);
  for (const [t, uid] of be.tokens) if (uid === subjUser.id) be.tokens.delete(t);

  /* ---- con lớp 9 đang tự chấm thì đóng trang (Phiên 9af, L60). Tài khoản tạo thẳng trong máy chủ giả như tài khoản cũ ở trên, xóa khi xong. An
     nộp "Toán 9 · Thi thử vào 10 · Đề 1" (đề làm ra giấy), chấm bài 1 rồi đóng trang: máy chủ chưa có kết quả nào. Mở trang mới (máy đã ghi nhớ
     đăng nhập), chọn An: Hôm nay có "Chấm tiếp còn 6 bài"; mở ra là bài 2/7, tổng tạm tính như trước. Chấm nốt rồi lưu: máy chủ nhận đúng một
     kết quả "self", t = 40, số giây lúc nộp; "Chấm tiếp" không còn. ---- */
  const markUser = be.addUser("nha.an@" + LOGIN_DOMAIN, "mat-khau-an-2026");
  const markFam = { id: nodeCrypto.randomUUID(), auth_user_id: markUser.id, username: "nha.an", display_name: "Nhà An", school_year: "2026–2027", seed_banks_seen: SEED_BANK_IDS.slice(), seed_events_seen: [],
    plan: "free", plan_until: null, must_change_password: false, status: "active", created_at: new Date(Date.now() + be.clock).toISOString(), last_seen_at: null };
  be.T.families.push(markFam);
  const markDev = await device(); let qm = await markDev.newPage();
  const anRows = () => { const an = be.T.profiles.find((x) => x.family_id === markFam.id && x.name === "An"); return an ? be.T.results.filter((x) => x.profile_id === an.id) : []; };
  // chấm bài đang hiện: mức cao nhất ở mọi ý
  const markPart = () => qm.$$eval("#qzMark .rb-b", (gs) => gs.forEach((g) => g.lastElementChild.click()));
  await qm.goto(BASE + "/"); await qm.waitForSelector("#loginForm");
  await qm.fill("#lUser", "nha.an"); await qm.fill("#lPass", "mat-khau-an-2026"); await qm.check("#lRemember"); await qm.click("#lGo"); await qm.waitForSelector("#kids"); await wait(qm, 300);
  await qm.goto(BASE + "/#/admin/user/new?role=student"); await qm.waitForSelector("#uForm");
  await qm.fill("#uName", "An"); await qm.selectOption("#uGrade", "9"); await qm.fill("#uClass", "9A2"); await qm.click("#uForm [type=submit]"); await qm.waitForSelector("#kids a.kid");
  await until(qm, () => be.T.profiles.some((x) => x.family_id === markFam.id));
  await qm.click("#letStudy"); await qm.waitForSelector(WHO); await tile(qm, "An"); await qm.waitForSelector("text=Chào An");
  await qm.goto(BASE + "/#/quiz/toan9-vao10-de1"); await qm.waitForSelector("#qExam"); await qm.click("#qExam"); await qm.waitForSelector("#qzAllDone"); await wait(qm, 1200);
  await qm.click("#qzAllDone"); await qm.waitForSelector("#qzYes"); await qm.click("#qzYes"); await qm.waitForSelector("#qzMark");
  await markPart(); await qm.click("#qzMarkNext"); await wait(qm, 100);
  c.l60 = { head: await text(qm, "#qzMarkHead"), total: await text(qm, "#qzTotal"), before: anRows().length };
  await qm.close(); qm = await markDev.newPage();
  await qm.goto(BASE + "/"); await qm.waitForSelector(WHO); await tile(qm, "An"); await qm.waitForSelector("#todayResume"); await wait(qm, 200);
  c.l60.today = [await text(qm, "#today h1 + p"), await text(qm, "#todayResume")].join(" | ");
  await shot(qm, "c15e-cham-tiep");
  await qm.click("#todayResume"); await qm.waitForSelector("#qzMark"); await wait(qm, 100);
  c.l60.again = [await text(qm, "#qzMarkHead"), await text(qm, "#qzTotal")].join(" | "); c.l60.none = anRows().length;
  await shot(qm, "c15f-dang-cham");
  for (let k = 1; k < 7; k++) { await markPart(); if (k < 6) { await qm.click("#qzMarkNext"); await wait(qm, 60); } }
  await qm.click("#qzSelfSave");
  c.l60.sent = await until(qm, () => anRows().length === 1); await wait(qm, 400);
  c.l60.rows = anRows().map((x) => [x.ref_id, x.mode, +x.r, +x.t, x.s > 0].join());
  await qm.click("#qzHome"); await qm.waitForSelector("text=Chào An"); await wait(qm, 100); c.l60.left = !!(await qm.$("#todayResume"));
  await markDev.close();
  be.T.results = be.T.results.filter((x) => x.family_id !== markFam.id); be.T.profiles = be.T.profiles.filter((x) => x.family_id !== markFam.id); be.T.exam_events = be.T.exam_events.filter((x) => x.family_id !== markFam.id);
  be.T.families = be.T.families.filter((f) => f.id !== markFam.id); be.users.delete(markUser.id);
  for (const [t, uid] of be.tokens) if (uid === markUser.id) be.tokens.delete(t);

  /* ---- service worker: đã cài và điều khiển trang; gọi Supabase, Cloudflare, CDN rồi tải lại trang ---- */
  await swControl(q, "#loginForm");
  await q.evaluate(() => Promise.all(["https://fake.supabase.co/rest/v1/families?select=*", "https://challenges.cloudflare.com/turnstile/v0/api.js",
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.116.0/dist/umd/supabase.js"].map((u) => fetch(u).then((r) => r.text(), () => ""))));
  await q.reload(); await q.waitForSelector("#loginForm");
  const swAgain = await q.evaluate(() => !!(window.Store && window.Store.cloud) && window.Store.authState() === "signed-out");
  // L19: js/app.js chậm 6 giây, js/store-supabase.js có bản mới: không được chạy app.js cũ cùng store-supabase.js mới
  const src = (f) => fs.readFileSync(path.join(__dirname, "..", "..", "js", f), "utf8");
  await other.route("**/js/app.js", (r) => new Promise((ok) => setTimeout(ok, 6000)).then(() => r.fulfill({ contentType: "text/javascript", body: src("app.js") + "\nwindow.__swApp = 'new';" })).catch(() => {}));
  await other.route("**/js/store-supabase.js", (r) => r.fulfill({ contentType: "text/javascript", body: "window.__swStore = 'new';\n" + src("store-supabase.js") }));
  await q.reload(); await q.waitForSelector("#loginForm", { timeout: 20000 });
  c.swMixed = await q.evaluate(() => (window.__swApp || "old") + " app.js, " + (window.__swStore || "old") + " store-supabase.js, " + !!(window.Store && window.Store.cloud));
  const cached = await q.evaluate(async () => { const out = []; for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) out.push(r.url); return out; });
  await other.close();

  /* ---- trang admin của chủ app (admin.html) ---- */
  const ad = {};
  const userOf = (name) => [...be.users.values()].find((x) => x.email === name + "@" + LOGIN_DOMAIN);
  const famOf = (name) => be.T.families.find((f) => f.username === name);
  await admin({ action: "create_account", username: "nha.na", password: "tam-na-2026" }); // tài khoản gia đình, không phải chủ app
  const adm = await device();
  await adm.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  const a = await adm.newPage();
  await a.goto(BASE + "/"); await a.waitForSelector("#loginForm"); // trang học cài service worker; trang admin không đi qua nó
  await swControl(a, "#loginForm");
  await a.goto(BASE + "/admin.html"); await a.waitForSelector("#adLogin");
  await shot(a, "c16-admin-dang-nhap");
  await a.fill("#adUser", "nha.na"); await a.fill("#adPass", "tam-na-2026"); await a.click("#adGo"); await a.waitForSelector("#noPerm");
  ad.noPerm = await text(a, "#noPerm");
  await shot(a, "c17-admin-khong-co-quyen");
  await a.click("#npOut"); await a.waitForSelector("#adLogin");
  await a.fill("#adUser", "chu.app"); await a.fill("#adPass", "sai-mat-khau");
  await revealTry(a, "#adPass", "mật khẩu"); await eye(a, "#adPass");
  await a.click("#adGo"); await a.waitForSelector("#adErr .fb");
  ad.wrong = await text(a, "#adErr");
  rvIs((await types(a, "#adPass")) === "password", "admin: gửi sai vẫn hiện");
  await a.fill("#adPass", "abc"); await eye(a, "#adPass"); await a.fill("#adPass", ""); // xóa hết ô: ẩn lại
  rvIs((await types(a, "#adPass")) === "password", "admin: xóa hết ô vẫn hiện");
  await a.fill("#adPass", OWNER_PW); await a.click("#adGo"); await a.waitForSelector("#accList .list");
  ad.captcha = withCaptcha ? await a.evaluate(() => window.turnstile.boxes.join()) : "";
  ad.session = await a.evaluate(() => !!sessionStorage.getItem("onup_admin_auth") && !localStorage.getItem("onup_admin_auth") && !localStorage.getItem("ontap_sb_auth") && !sessionStorage.getItem("ontap_sb_auth"));
  await a.reload(); await a.waitForSelector("#accList .list"); // tải lại trong cùng thẻ: vẫn đăng nhập
  const rows = () => a.$$eval("#accList .item b", (b) => b.map((x) => x.textContent).join());
  ad.stats = await a.$$eval("#stats .stat", (s) => s.map((x) => x.querySelector("b").textContent + " " + x.querySelector("span").textContent).join(" | "));
  ad.byGrade = await text(a, "#byGrade");
  ad.rows = await rows();
  /* Logo (Phiên Logo, 14/12/2026): thanh trên của trang admin có logo SVG cao 40px, rồi dòng “Trang admin” (không phải khẩu hiệu .tagline
     của trang học, nên luôn hiện), cả hàng nằm bên trái nút Đăng xuất; audit của ảnh c18 bắt chữ đè, chữ tràn ở 360px. */
  ad.brand = await a.evaluate(() => { const svg = document.querySelector(".top a.brand svg.logo"), sub = document.querySelector(".top a.brand .brand-sub"), out = document.querySelector("#who #outBtn");
    const b = (e) => e.getBoundingClientRect();
    return !!svg && Math.abs(b(svg).height - 40) < 0.5 && !!sub && b(sub).width > 0 && sub.textContent === "Trang admin" && !sub.classList.contains("tagline")
      && !!out && b(document.querySelector(".top a.brand")).right <= b(out).left; });
  await shot(a, "c18-admin-danh-sach");
  /* UI3b, UI3c: bốn tab và trang xem nhanh của trang admin (chung css/app.css) đo viền focus, viền ô nhập ở 360px; tab Tài khoản đo thêm ở máy tính
     1366 × 768, ảnh c18b-admin-1366: ô tìm đang giữ focus bằng bàn phím. */
  const vienAd = (ten) => vienTab(a, "trang admin, " + ten);
  await a.setViewportSize({ width: 1366, height: 768 }); await vienAd("Tài khoản, máy tính");
  await a.evaluate(() => document.activeElement.blur());
  for (let i = 0; i < 40 && !(await a.evaluate(() => document.activeElement.id === "q")); i++) await a.keyboard.press("Tab");
  ad.vienQ = await a.evaluate(() => document.activeElement.matches("#q:focus-visible"));
  await a.screenshot({ path: path.join(OUT, `c18b-admin-1366-${scheme}.png`) });
  await a.setViewportSize({ width: 360, height: 760 }); await vienAd("Tài khoản");
  await a.fill("#q", "BIN"); ad.search = await rows();
  await a.fill("#q", "khong-co-ai"); ad.none = await text(a, "#accList");
  await a.fill("#q", ""); await a.selectOption("#st", "locked"); ad.lockedOnly = await rows();
  await a.selectOption("#st", "all");
  // tạo tài khoản
  await a.click('.tabs [data-go="#/new"]'); await a.waitForSelector("#cForm");
  const sug = await a.inputValue("#cPass"); await a.click("#cPassSug"); const sug2 = await a.inputValue("#cPass");
  ad.suggest = /^[a-hj-km-np-z2-9]{10}$/.test(sug) && /^[a-hj-km-np-z2-9]{10}$/.test(sug2) && sug !== sug2;
  await a.fill("#cUser", "Nha.Tom"); await a.fill("#cName", "Nhà Tôm"); await a.fill("#cNote", "Bố Tôm, Zalo 0901 234 567");
  await shot(a, "c19-admin-tao-tai-khoan"); await vienAd("Tạo tài khoản");
  await a.fill("#cUser", "Ab"); await a.click("#cGo"); ad.badUser = await text(a, "#cErr");
  await a.fill("#cUser", "nha.bin"); await a.click("#cGo"); await a.waitForSelector("#cErr .fb"); ad.taken = await text(a, "#cErr");
  await a.fill("#cUser", "Nha.Tom"); await a.click("#cGo"); await a.waitForSelector("#creds");
  ad.created = { user: await text(a, "#credUser"), pass: await text(a, "#credPass"), msg: await text(a, "#credMsg"),
    shown: await a.evaluate(() => document.querySelector("#credMsg").innerText) }; // lời nhắn đúng như hiện trên màn hình, có xuống dòng
  await a.click("#copyMsg"); await wait(a, 300);
  ad.clip = await a.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message);
  // Lời nhắn dán vào Zalo không phải sửa: mỗi thông tin một dòng, chép ra đúng như trên màn hình.
  const clipLines = ad.clip.split("\n");
  ad.clipOK = ad.clip === ad.created.shown && clipLines[0] === "Tài khoản OnUp của gia đình" && clipLines.includes("👤 Tên đăng nhập: nha.tom")
    && clipLines.includes("🔑 Mật khẩu tạm: " + ad.created.pass) && clipLines.includes("1. Mở " + BASE + "/") && clipLines.every((l) => l === l.trim());
  await shot(a, "c20-admin-da-tao");
  const tom = famOf("nha.tom");
  ad.tomOK = !!tom && tom.must_change_password && tom.display_name === "Nhà Tôm" && userOf("nha.tom").password === ad.created.pass
    && (be.T.admin_notes.find((n) => n.family_id === tom.id) || {}).note === "Bố Tôm, Zalo 0901 234 567";
  // xem nhanh, đặt lại mật khẩu, khóa, xóa tài khoản vừa tạo
  await a.click("text=Xem tài khoản"); await a.waitForSelector("#quick");
  ad.tomQuick = await text(a, "#quick");
  await a.click("#rpOpen"); await a.fill("#rpPass", "ngan"); await a.click("#rpGo"); ad.shortPw = await text(a, "#rpErr");
  await a.click("#rpPassSug"); const newPw = await a.inputValue("#rpPass");
  await a.click("#rpGo"); await a.waitForSelector("#creds");
  const resetMsg = await a.evaluate(() => document.querySelector("#credMsg").innerText);
  ad.reset = (await text(a, "#credPass")) === newPw && userOf("nha.tom").password === newPw && famOf("nha.tom").must_change_password
    && resetMsg.split("\n")[0] === "Mật khẩu OnUp của gia đình đã được đặt lại" && resetMsg.split("\n").includes("🔑 Mật khẩu tạm: " + newPw);
  await a.click("#stOpen"); await a.click("#stGo"); await a.waitForSelector('#stOpen:text-is("Mở khóa")');
  ad.lock = famOf("nha.tom").status === "locked" && !!userOf("nha.tom").banned_until;
  await a.click("#delOpen"); await a.fill("#delIn", "nha.to"); ad.delOff = await a.$eval("#delGo", (b) => b.disabled);
  await a.fill("#delIn", "nha.tom"); ad.delOn = !(await a.$eval("#delGo", (b) => b.disabled));
  await a.click("#delGo"); await a.waitForSelector("#accList .list");
  ad.deleted = !famOf("nha.tom") && !userOf("nha.tom") && (await rows()) === "nha.na,nha.bin";
  // tài khoản có hồ sơ con: xem nhanh, ghi chú, mở khóa, nhật ký của tài khoản
  await a.click('#accList a.item:has(b:text-is("nha.bin"))'); await a.waitForSelector("#quick");
  ad.binQuick = await text(a, "#quick");
  await a.fill("#nText", "Mẹ Bin, Zalo 0987 654 321"); await a.click("#nGo");
  ad.note = await until(a, () => (be.T.admin_notes.find((n) => n.family_id === acc.id) || {}).note === "Mẹ Bin, Zalo 0987 654 321");
  await a.click("#stOpen"); await a.click("#stGo"); await a.waitForSelector('#stOpen:text-is("Khóa tài khoản")');
  ad.unlock = famOf("nha.bin").status === "active" && !userOf("nha.bin").banned_until;
  await a.waitForSelector("#accLog .item");
  ad.accLog = await a.$$eval("#accLog .item b", (b) => b.map((x) => x.textContent).join());
  await shot(a, "c21-admin-xem-nhanh"); await vienAd("xem nhanh");
  await a.click('.linkbtn[data-go="#/"]'); await a.waitForSelector("#accList .list");
  await a.fill("#q", "0987"); ad.noteSearch = await rows();
  await a.fill("#q", "nha bin"); ad.foldSearch = await rows(); // tên hiển thị “Nhà Bin”: tìm không dấu
  await a.fill("#q", "");
  // R1: tab "Câu bị báo": gom theo câu, đếm số lần, lọc theo đề và trạng thái, nút Đã sửa… / Giữ nguyên / Mở lại (tên nút: UX28)
  await a.click('.tabs [data-go="#/reports"]'); await a.waitForSelector("#rpList");
  const rpState = () => a.evaluate(() => ({ stats: [...document.querySelectorAll("#rpStats .stat")].map((s) => s.querySelector("b").textContent + " " + s.querySelector("span").textContent).join(" | "),
    rows: [...document.querySelectorAll("#rpList .rp-item")].map((r) => r.querySelector("b").textContent + " · " + [...r.querySelectorAll(".chip, .tag")].map((c) => c.textContent).join("/") + " · " + [...r.querySelectorAll("[data-fix], [data-rp]")].map((b) => b.textContent).join("/")),
    banks: [...document.querySelectorAll("#rpBank option")].map((o) => o.textContent).join(), count: document.querySelector("#rpCount").textContent, file: /data\/banks\/4-toan\.js · toan4-ck1-de1 · mã câu/.test(document.querySelector("#rpList").textContent),
    reasons: /Đáp án sai · “Đáp án phải là 6 080/.test(document.querySelector("#rpList").textContent) && /Câu hỏi khó hiểu/.test(document.querySelector("#rpList").textContent) }));
  const st0 = await rpState();
  // L61 (Phiên 9af): các khối của tab cách nhau như ở tab khác (trước đó dính liền nhau, 0px); khối rỗng không tính
  ad.rpGaps = await a.evaluate(() => { const k = [...document.querySelector("#rpBody").children].map((e) => e.getBoundingClientRect()).filter((r) => r.height > 0); return k.slice(1).map((r, i) => Math.round(r.top - k[i].bottom)); });
  await shot(a, "c23-admin-cau-bi-bao"); await vienAd("Câu bị báo");
  // UX28 (M5): nút chính “Chép cho phiên sửa đề” chép mọi câu Mới đang lọc: mã đề, file, mã câu, số lượt báo, lí do, ghi chú, chữ câu
  ad.ux28 = { copyBtn: await a.$eval("#rpCopy", (b) => b.className + " | " + b.textContent + " | " + document.querySelector("#rpNew").textContent) };
  await a.evaluate(() => navigator.clipboard.writeText("trước")); await a.click("#rpCopy"); await a.waitForFunction(() => /Đã chép/.test((document.querySelector("#toast") || {}).textContent || ""));
  ad.ux28.toast = await text(a, "#toast");
  ad.ux28.clip = await a.evaluate(() => navigator.clipboard.readText()).catch((e) => "lỗi: " + e.message);
  ad.ux28.clipOk = be.T.question_reports.filter((r) => r.status === "new").every((r) => ad.ux28.clip.includes(`Mã đề: ${r.bank_id} · File: data/banks/4-toan.js · Mã câu: ${r.q_key} · 1 lượt báo`)
    && ad.ux28.clip.includes(`Câu: ${r.q_text}`)) && /^Câu bị báo sai · OnUp · 2 câu mới · chép ngày \d+\/\d+\/\d{4}\n\n1\) /.test(ad.ux28.clip)
    && ad.ux28.clip.includes("\nLí do: Đáp án sai\n") && ad.ux28.clip.includes("\nLí do: Câu hỏi khó hiểu\n") && ad.ux28.clip.includes("\nGhi chú: “Đáp án phải là 6 080. x");
  const nStatus = (st) => be.T.question_reports.filter((r) => r.status === st).length;
  const mark = async (sel, st, n) => { await a.click(sel); const ok = await until(a, () => nStatus(st) === n); await wait(a, 200); return ok; }; // chờ máy chủ nhận rồi vẽ lại
  // “Đã sửa…” mở hộp ngay dưới câu: ô số Pull Request (không bắt buộc), dòng gia đình, con thấy gì, “Ghi đã sửa”, “Thôi”; số phải > 0
  const fixBoxOf = () => a.evaluate(() => { const b = document.querySelector("#rpFix"); return b && { inItem: !!b.closest(".rp-item"), label: (b.querySelector(".field span") || {}).textContent || "", ph: (b.querySelector("#rpPr") || {}).placeholder || "",
    line: b.querySelector("p").textContent, btns: [...b.querySelectorAll("button")].map((x) => x.textContent + (x.classList.contains("main") ? "*" : "")).join(","), focus: document.activeElement.id,
    acts: document.querySelectorAll(".rp-item:has(#rpFix) [data-fix], .rp-item:has(#rpFix) [data-rp]").length }; });
  await a.click("#rpList .rp-item >> nth=0 >> [data-fix]"); await a.waitForSelector("#rpFix");
  ad.ux28.box = await fixBoxOf();
  await a.click("#rpFixNo"); await wait(a, 100);
  ad.ux28.cancel = !(await a.$("#rpFix")) && (await a.evaluate(() => document.activeElement && document.activeElement.matches("[data-fix]"))) && nStatus("fixed") === 0;
  await a.click("#rpList .rp-item >> nth=0 >> [data-fix]"); await a.waitForSelector("#rpFix");
  await a.fill("#rpPr", "0"); await a.click("#rpFixGo"); ad.ux28.bad = await text(a, "#rpFixFb");
  await a.fill("#rpPr", "431"); ad.ux28.cleared = !(await text(a, "#rpFixFb")); await shot(a, "c23b-admin-da-sua"); // gõ lại thì hết lời báo số sai
  const fixedKey = await mark("#rpFixGo", "fixed", 1);
  const prRow = be.T.question_reports.find((r) => r.status === "fixed");
  ad.ux28.server = !!prRow && prRow.fixed_pr === 431 && !!prRow.status_at && be.T.question_reports.filter((r) => r.status === "new").every((r) => r.fixed_pr === null && r.status_at === null);
  const st1 = await rpState();
  await a.selectOption("#rpSt", "all"); const st2 = await rpState();
  ad.ux28.state = await a.$$eval("#rpList .rp-state", (x) => x.map((e) => e.textContent).join("|"));
  ad.ux28.today = await a.evaluate(() => { const d = new Date(); return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear(); });
  await a.selectOption("#rpBank", "toan4-ck1-de1"); const st3 = await rpState();
  const reopened = await mark('#rpList .rp-item [data-st="new"]', "new", 2);
  ad.ux28.reopen = be.T.question_reports.every((r) => r.fixed_pr === null);
  await a.selectOption("#rpSt", "new"); await a.selectOption("#rpBank", "");
  const rejected = await mark('#rpList .rp-item >> nth=1 >> [data-st="rejected"]', "rejected", 1);
  ad.reports = { st0, st1, st2, st3, fixedKey, reopened, rejected, rows: (await rpState()).rows.length };
  // câu còn lại: “Đã sửa…” kèm số Pull Request 431 (con, Phụ huynh thấy ở bước UX28 sau); máy chủ chưa chạy cap-nhat-ux28.sql (be.noFixedPr): hộp không có ô số
  await a.click("#rpList .rp-item >> nth=0 >> [data-fix]"); await a.waitForSelector("#rpFix");
  await a.fill("#rpPr", "431"); ad.ux28.final = await mark("#rpFixGo", "fixed", 1);
  be.noFixedPr = true;
  await a.click("#rpReload"); await a.waitForSelector("#rpBody .stats"); await a.selectOption("#rpSt", "all"); await wait(a, 100);
  ad.ux28.noCol = { state: await a.$$eval("#rpList .rp-state", (x) => x.map((e) => e.textContent).join("|")) };
  await a.click('#rpList .rp-item [data-st="new"]'); await until(a, () => nStatus("new") === 1); await wait(a, 200); // mở lại câu đã sửa để có câu Mới
  await a.selectOption("#rpSt", "new"); await a.click("#rpList .rp-item >> nth=0 >> [data-fix]"); await a.waitForSelector("#rpFix");
  ad.ux28.noCol.box = await fixBoxOf();
  await a.click("#rpFixNo");
  be.noFixedPr = false;
  // trả lại trạng thái đã sửa kèm số 431 (máy chủ có cột)
  await a.click("#rpReload"); await a.waitForSelector("#rpBody .stats");
  await a.click("#rpList .rp-item >> nth=0 >> [data-fix]"); await a.waitForSelector("#rpFix"); await a.fill("#rpPr", "431"); await mark("#rpFixGo", "fixed", 1);
  // câu “Giữ nguyên” đã xử lí từ 20 ngày trước (ngoài 14 ngày của dòng trên thẻ của con)
  be.T.question_reports.filter((r) => r.status === "rejected").forEach((r) => (r.status_at = new Date(Date.now() + be.clock - 20 * 864e5).toISOString()));
  // trang học trong cùng thẻ không dùng phiên của trang admin; quay lại trang admin vẫn đăng nhập
  await a.goto(BASE + "/"); await a.waitForSelector("#loginForm");
  await a.goto(BASE + "/admin.html#/log"); await a.waitForSelector("#logList .item");
  ad.appSeparate = true;
  ad.log = await a.$$eval("#logList .item b", (b) => b.map((x) => x.textContent).join(" | "));
  ad.actor = await a.$$eval("#logList .item .muted", (s) => s.length > 0 && s.every((x) => /· Bạn$/.test(x.textContent.trim())));
  await shot(a, "c22-admin-nhat-ky"); await vienAd("Nhật ký");
  const swUrls = await a.evaluate(async () => { const out = []; for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) out.push(r.url); return out; });
  ad.swAdmin = swUrls.filter((u) => /admin\.html/.test(u));
  ad.swSkip = swUrls.length > 0 && !ad.swAdmin.length;
  await a.click("#outBtn"); await a.waitForSelector("#adLogin");
  ad.out = await a.evaluate(() => !sessionStorage.getItem("onup_admin_auth"));
  await adm.close();
  /* ---- UX28 (X84): câu con báo có người nhận, có hồi âm. Chủ app vừa ghi “Đã sửa” kèm số Pull Request cho một câu Bin báo (câu kia “Giữ
     nguyên” từ 20 ngày trước); Phụ huynh tự báo một câu khi xem thử (chèn thẳng vào máy chủ giả). Phụ huynh mở app trên máy mới: thẻ của Bin
     có dòng “Bin báo 1 câu sai · OnUp đã sửa 1” (câu Phụ huynh báo không tính), hồ sơ của Bin có #rpReports sau Gợi ý ôn tuần sau (nhãn
     “Đã sửa <ngày>”, “Giữ nguyên”), tab Dữ liệu chỉ có câu Phụ huynh báo (“Chờ xem”), Cài đặt ghi “xem câu đã báo sai”. Bin mở app: Hôm nay
     có #fixedNote ngay sau lời chào; dữ liệu đổi (vẽ lại) vẫn còn; sang tab khác rồi về, tải lại thì không còn. Máy chủ chưa chạy
     cap-nhat-ux28.sql (be.noFixedPr): nhãn “Đã sửa” không có ngày, thẻ của con không có dòng câu đã báo. ---- */
  c.ux28 = {};
  const binRp = be.T.question_reports.filter((r) => r.profile_id === binId);
  c.ux28.setup = binRp.length === 2 && binRp.filter((r) => r.status === "fixed" && r.fixed_pr === 431 && r.status_at).length === 1 && binRp.filter((r) => r.status === "rejected").length === 1;
  be.T.question_reports.push({ id: nodeCrypto.randomUUID(), family_id: acc.id, profile_id: null, bank_id: "tv4-ck1-de1", q_key: "k-ph", q_text: "Câu Phụ huynh báo khi xem thử", reason: "typo", note: "",
    status: "new", created_at: new Date(Date.now() + be.clock).toISOString(), fixed_pr: null, status_at: null });
  const famDev = await device(), u8 = await famDev.newPage();
  await u8.goto(BASE + "/"); await u8.waitForSelector("#loginForm");
  await u8.fill("#lUser", "nha.bin"); await u8.fill("#lPass", PW2); await u8.click("#lGo"); await u8.waitForSelector(WHO);
  await tile(u8, "Phụ huynh"); await u8.waitForSelector("#kids, #pwBox:not([hidden])");
  if (await u8.$("#pwBox:not([hidden])")) { await u8.fill("#pwIn", PW2); await u8.click("#pwGo"); }
  await u8.waitForSelector("#kids a.kid"); await wait(u8, 200);
  const kidRp = () => u8.evaluate(() => [...document.querySelectorAll("#kids a.kid")].map((k) => k.querySelector("b").textContent + ":" + ((k.querySelector(".kid-rp") || {}).textContent || "")).join("|"));
  c.ux28.card = await kidRp();
  c.ux28.cardLook = await u8.evaluate(() => { const r = document.querySelector("#kids a.kid .kid-rp"); return !!r && !!r.querySelector("svg") && r.parentElement.matches("a.kid") && getComputedStyle(r).color === getComputedStyle(document.querySelector(".muted") || r).color && !r.closest("button"); });
  await shot(u8, "c24-the-con-cau-bao");
  await u8.click('#kids a.kid:has(b:text-is("Bin"))'); await u8.waitForSelector("#rpTips");
  c.ux28.today = await u8.evaluate(() => { const d = new Date(); return d.getDate() + "/" + (d.getMonth() + 1); });
  c.ux28.report = await u8.evaluate(() => { const b = document.querySelector("#rpReports"); return b && { after: b.previousElementSibling && b.previousElementSibling.id, noprint: b.classList.contains("noprint"), label: b.querySelector(".label").textContent,
    items: [...b.querySelectorAll(".rp-item")].map((i) => i.querySelector("b").textContent.replace(/\s+/g, " ") + " · " + i.querySelector(".tag").textContent + " · " + i.querySelector(".muted").textContent).join("|"),
    clamp: [...b.querySelectorAll(".rp-q2")].every((q) => getComputedStyle(q).webkitLineClamp === "2"), foot: b.querySelector(":scope > p.muted:last-child").textContent }; });
  await shot(u8, "c25-ho-so-cau-bao");
  await u8.locator("#rpReports").screenshot({ path: path.join(OUT, `c25b-cau-con-bao-${scheme}.png`) }); // riêng mục này, để đưa vào tài liệu
  await u8.goto(BASE + "/#/admin/data"); await u8.waitForSelector("#migBox");
  c.ux28.data = await u8.evaluate(() => { const b = document.querySelector("#reportsBox"); return b && { head: b.querySelector("h3").textContent, n: b.querySelectorAll(".rp-item").length, tag: [...b.querySelectorAll(".tag")].map((t) => t.textContent).join(),
    meta: b.querySelector(".rp-item .muted").textContent, copy: !!b.querySelector("#copyReports") }; });
  await u8.goto(BASE + "/#/admin/settings"); await u8.waitForSelector("#moreBox");
  c.ux28.sub = await text(u8, '#moreBox a[href="#/admin/data"] .muted');
  // Bin mở app trên máy này: lời cảm ơn một lần
  await u8.click("#switchWho"); await u8.waitForSelector(WHO); await tile(u8, "Bin"); await pad(u8, "1357"); await u8.waitForSelector("text=Chào Bin");
  c.ux28.note = await u8.evaluate(() => { const n = document.querySelector("#fixedNote"); return n && { text: n.textContent.replace(/\s+/g, " ").trim(), cls: n.className, afterHello: !!n.previousElementSibling && /Chào Bin/.test(n.previousElementSibling.textContent),
    seen: JSON.parse(localStorage.getItem("ontap_fixed_seen_v1") || "{}") }; });
  c.ux28.seenOk = !!c.ux28.note && JSON.stringify(c.ux28.note.seen) === JSON.stringify({ [binId]: binRp.filter((r) => r.status === "fixed").map((r) => r.id) });
  await shot(u8, "c26-hom-nay-cau-da-sua");
  await u8.evaluate(() => Store.refresh()); await wait(u8, 400);
  c.ux28.redraw = !!(await u8.$("#fixedNote"));
  await u8.click('#tabbar a[href="#/practice"]'); await u8.waitForSelector("#allPractice"); await u8.click('#tabbar a[href="#/home"]'); await u8.waitForSelector("text=Chào Bin");
  c.ux28.back = !(await u8.$("#fixedNote"));
  await u8.reload(); await u8.waitForSelector("text=Chào Bin"); await wait(u8, 200);
  c.ux28.reload = !(await u8.$("#fixedNote"));
  // máy chủ chưa chạy cap-nhat-ux28.sql: Phụ huynh thấy “Đã sửa” không có ngày, thẻ của con không có dòng câu đã báo
  be.noFixedPr = true;
  await u8.evaluate(() => localStorage.removeItem("ontap_fixed_seen_v1")); await u8.reload(); await u8.waitForSelector("text=Chào Bin"); await wait(u8, 200);
  c.ux28.noCol = { note: !(await u8.$("#fixedNote")) };
  await u8.goto(BASE + "/#/account"); await u8.waitForSelector("#switchWho"); await u8.click("#switchWho"); await u8.waitForSelector(WHO); await tile(u8, "Phụ huynh"); await u8.waitForSelector("#kids, #pwBox:not([hidden])");
  if (await u8.$("#pwBox:not([hidden])")) { await u8.fill("#pwIn", PW2); await u8.click("#pwGo"); }
  await u8.waitForSelector("#kids a.kid"); c.ux28.noCol.card = await kidRp();
  await u8.click('#kids a.kid:has(b:text-is("Bin"))'); await u8.waitForSelector("#rpReports");
  c.ux28.noCol.tags = await u8.$$eval("#rpReports .tag", (t) => t.map((x) => x.textContent).join());
  be.noFixedPr = false;
  await famDev.close();
  be.T.question_reports = be.T.question_reports.filter((r) => r.q_key !== "k-ph");

  const libOf = (f) => { const s = fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"); return [(/src:\s*"(https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/[^"]+)"/.exec(s) || [])[1], (/integrity:\s*"([^"]+)"/.exec(s) || [])[1]].join(" "); };
  ad.lib = /supabase-js@[\d.]+\/.* sha384-/.test(libOf("admin.html")) && libOf("admin.html") === libOf("js/store-supabase.js");

  console.log(scheme, c, captchaBoxes, ad, "reveal (U1):", rv, `viền focus: ${vien.so.n} điểm dừng, bị khung cắt cả bốn cạnh ${vien.so.kin.length}, một phần ${vien.so.phan.length}, vẽ vào trong:`, vien.so.trong, "bị khối khác che:", vien.so.khuat, "Tab, Shift+Tab [chỗ dừng, khuất hẳn, khuất một phần sau thanh dính]:", Object.values(vien.so.che).join());
  const checks = {
    "đăng nhập: dòng “Quên mật khẩu?” lấy chữ và đường liên hệ từ js/config.js": c.contact === CONTACT + " · Nhắn Zalo cho cô Lan",
    "L72: js/config.js thật có cách liên hệ: dòng “Quên mật khẩu?” là link https, mở tab mới, cao ≥ 44px": c.l72.lead === "Quên mật khẩu?" && /^https:\/\/\S+$/.test(c.l72.href || "")
      && c.l72.href === REAL_CONTACT.contactUrl && !!c.l72.text && c.l72.text === REAL_CONTACT.contactText && c.l72.blank && c.l72.h >= 44,
    "S1: thẻ “Chưa có tài khoản?” dưới form, link từ signupText, signupUrl (để trống thì contactText, contactUrl)": /^Chưa có tài khoản\? OnUp đang dùng thử với các gia đình được mời/.test(c.signup.text)
      && c.signup.link === (withSignup ? SIGNUP + " · " + SIGNUP_TXT : CONTACT + " · Nhắn Zalo cho cô Lan") && c.signup.below,
    "S1: thẻ nhắc dữ liệu cũ trên form khi máy còn dữ liệu bản lưu trên máy có học sinh chưa chuyển; không có, chỉ có quản trị, hoặc đã chuyển thì không": c.oldData.none && c.oldData.above
      && /^Máy này còn dữ liệu ôn tập cũ \(1 học sinh, 1 kết quả\)\. Đăng nhập tài khoản gia đình, rồi vào Khu phụ huynh → Cài đặt → Chuyển dữ liệu và sao lưu\.$/.test(c.oldData.text)
      && c.oldData.noKid && c.oldData.removed && c.oldData.migrated,
    "sai mật khẩu: báo rõ": /Tên đăng nhập hoặc mật khẩu chưa đúng/.test(c.wrong),
    "mật khẩu tạm: bắt đặt mật khẩu mới (hai ô phải khớp), máy chủ bỏ cờ": /chưa khớp/.test(c.mismatch) && c.changed,
    "ghi nhớ trên máy này: phiên giữ trong localStorage": c.remembered,
    "chưa có hồ sơ con: vào thẳng khu phụ huynh; form chỉ có các khối đang bật (data/grades.js, ON), sau “Chọn khối” (UX30)": c.grades === "," + ON.join(),
    "UX30 (X104): ô Khối của hồ sơ mới mở ở “Chọn khối”, chưa chọn khối thì không lưu": c.ux30.grade === "|Chọn khối|true|true" && c.ux30.noGrade,
    "thêm hai hồ sơ con, PIN 4 số băm trên máy, hồ sơ không PIN": c.profiles,
    "“Ai đang học?”: các con và Phụ huynh": c.tiles === "Bin,Na,Phụ huynh",
    "con nhập PIN: sai thì báo, đúng 4 số là vào": /chưa đúng/.test(c.wrongPin),
    "kết quả làm bài lên máy chủ": c.result,
    "L15: con vào “Làm như thi”, rời khi chưa trả lời: hỏi “Thoát đề?”, không lưu điểm": /Thoát đề\?/.test(c.l15.ask) && c.l15.hash === "#/home" && c.l15.same,
    "L16: bài ôn trong khung chỉ hỏi khi đang làm một lượt (#endBtn); IOE là bài Tiếng Anh nên hộp hỏi bằng tiếng Anh (TA2)": !c.l16.idleAsk && c.l16.runAsk && /Leave this practice set\?/.test(c.l16.text) && c.l16.same,
    "L18: nút đề ghi “Đề N” theo tên đề; K3: Đề trộn (đề ngẫu nhiên) cuối hàng (UX22, UX23a)": c.l18["Kiểm tra cuối học kì I"] === "Đề 1,Đề 2,Đề 3,Đề trộn" && c.l18["Kiểm tra giữa học kì II"] === "Đề 1,Đề 2,Đề trộn",
    [`K3: đề ngẫu nhiên (Đề trộn) rút 25 câu từ kho ${K3_KHO} câu (${K3_RIENG} câu riêng và 3 đề), kết quả lên máy chủ với ref_id là mã pool, lịch sử câu trên máy (cả câu tự luận)`]: c.k3.intro.includes(`Mỗi lần một đề khác: 25 câu rút từ ${K3_KHO} câu của các đề`) && c.k3.kho === K3_KHO + "/25/25"
      && c.k3.again === "Làm đề khác" && c.k3.server && c.k3.hist === 25,
    "R1: link “Báo câu này sai” (≥ 44px) dưới lời giải và ở từng câu cần xem lại; hộp lí do mở tại chỗ; phải chọn lí do; gửi xong cảm ơn, link thành “Đã báo câu này”":
      c.r1.link.h >= 44 && c.r1.link.text === "Báo câu này sai" && c.r1.link.inFb && c.r1.inline && /chọn một lí do/.test(c.r1.needReason) && c.r1.done === "Cảm ơn bạn! OnUp sẽ xem lại câu này và báo cho bố mẹ khi sửa xong."
      && c.r1.after === "true Đã báo câu này" && c.r1.result,
    "R1: báo cáo lên máy chủ (hồ sơ con, gia đình, mã đề, mã câu, nội dung câu ≤ 500, ghi chú cắt 200, trạng thái mới); UX28: tab Dữ liệu không liệt kê câu con báo, Phụ huynh chưa báo câu nào thì không có mục, Cài đặt không ghi “xem câu đã báo sai”":
      c.r1.server && c.r1.row && !c.r1.data.box && c.r1.data.sub === "Chuyển dữ liệu của bản lưu trên máy lên đám mây, tải file sao lưu",
    "TA2: đề Tiếng Anh: màn mở đề, câu hỏi, hộp hỏi khi rời, màn kết quả, thông báo lưu điểm bằng tiếng Anh, không có chữ tiếng Việt; kết quả lên máy chủ vẫn ghi môn Tiếng Anh": c.ta2.h1 === "English 6 · Mid-term 1 · Test 1" && c.ta2.lang === "en"
      && [c.ta2.open, c.ta2.fb, c.ta2.leave, c.ta2.exit, c.ta2.result, c.ta2.toast].every((t) => t && !CHU_VIET.test(t)) && /Choose a mode ?PracticeSee the answer and guide right after each question\. No timer\. ?Test mode · 45 minutesTimed like at school, scored when you finish\./.test(c.ta2.open)
      && /Report a problem$/.test(c.ta2.fb) && c.ta2.next === "Next question" && c.ta2.leave === "End practice and leave?Your answers so far will be saved. End practiceKeep practising Save and finish later →"
      && c.ta2.exit === "End practice and see your results? You've answered 2/25 questions.End practiceKeep goingSave and finish later →" && /^English 6 · Mid-term 1 · Test 1 · Practice /.test(c.ta2.result) && /\/2 correctTime: /.test(c.ta2.result)
      && /Go to home$/.test(c.ta2.result) && c.ta2.toast === "Saved and sent to your parents." && c.ta2.saved === "Saved and sent to your parents." && c.ta2.server,
    "UX1: trang “Hôm nay” của con có thanh tab dưới (4 tab, ≥ 44px), thẻ gợi ý, chuỗi ngày, huy hiệu; thanh trên không có nút Lịch thi; màn đề không có thanh tab; một dòng nhãn trên câu":
      c.ux1.tabs === "Hôm nay*,Bài ôn,Lịch thi,Kết quả" && c.ux1.tabH && c.ux1.today && !c.ux1.cal && c.ux1.tabbed && c.ux1.quizTabs && /^Toán · \S/.test(c.ux1.label) && !c.ux1.label.includes("|"),
    "UX1: màn kết quả có lời khen, nút “Ôn lại N câu sai”, câu sai thu gọn; lượt ôn lại chỉ gồm câu sai và không gửi thêm kết quả lên máy chủ":
      /^(Xuất sắc|Giỏi lắm|Khá tốt|Được rồi|Chưa sao), Bin[!.]/.test(c.ux1.result.praise) && c.ux1.result.retry === `Ôn lại ${c.ux1.result.n} câu sai` && c.ux1.result.n > 0 && c.ux1.result.closed && c.ux1.result.again === "Làm lại cả đề"
      && c.ux1.retryChip === `Câu 1/${c.ux1.result.n}` && /· Ôn lại câu sai /.test(c.ux1.retryResult) && /Lượt ôn lại câu sai không lưu điểm\./.test(c.ux1.retryResult) && c.ux1.retryServer,
    "UX5: làm đề tập trung (thanh trên chỉ còn logo, màn kết quả có lại); làm như thi có “Nộp bài”, “Còn 40:00”; màn mở đề có thẻ “Lần trước” và hai thẻ cách làm":
      c.ux5.run.quizzing && !c.ux5.run.av && c.ux5.exit === "← Thoát" && c.ux5.prog === "Câu 1/25" && !c.ux5.result.quizzing && c.ux5.result.av
      && /^Lần trước: \d+(,\d+)?\/25 câu đúng$/.test(c.ux5.prev) && c.ux5.modes === "Ôn luyện,Làm như thi · 40 phút"
      && c.ux5.exam.submit === "Nộp bài" && !c.ux5.exam.exit && /^Còn (40:00|39:5\d)$/.test(c.ux5.exam.timer) && c.ux5.exam.top.quizzing && !c.ux5.exam.top.av,
    "UX6 (X10, D1): bài gửi được thì màn kết quả có dòng “Đã lưu và gửi cho bố mẹ.” trong ô điểm (nền ok-soft, chữ ok, có biểu tượng), thông báo cùng ý; lượt ôn lại câu sai không có dòng":
      !!c.ux6.first && c.ux6.first.text === "Đã lưu và gửi cho bố mẹ." && c.ux6.first.cls === "saved ok" && c.ux6.first.shown && c.ux6.first.inScore && c.ux6.first.icon
      && c.ux6.first.bg === c.ux6.tok.okSoft && c.ux6.first.color === c.ux6.tok.ok && c.ux6.firstToast === "Đã lưu và gửi cho bố mẹ." && c.ux6.retryHidden
      && c.ux6.sent.text === "Đã lưu và gửi cho bố mẹ." && c.ux6.sent.cls === "saved ok" && c.ux6.sentToast === "Đã lưu và gửi cho bố mẹ." && c.ux6.sentServer,
    "UX6 (X10, D2): máy chủ lỗi (be.failResults) thì màn kết quả ghi “Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng.” (nền sun-soft, chữ ink), thông báo cùng ý; kết quả chưa lên máy chủ":
      c.ux6.wait.text === "Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng." && c.ux6.wait.cls === "saved wait" && c.ux6.wait.inScore && c.ux6.wait.icon && c.ux6.wait.bg === c.ux6.tok.sunSoft && c.ux6.wait.color === c.ux6.tok.ink
      && c.ux6.waitToast === c.ux6.wait.text && c.ux6.waitServer,
    "UX6 (X10, D3): trang chính của con có dòng “1 bài chưa gửi cho bố mẹ · Gửi lại” trên thẻ Hôm nay (≥ 44px, nền sun-soft, chữ ink); Gửi lại khi máy chủ còn lỗi: báo chưa gửi được, trang không vẽ lại; tắt công tắc, Gửi lại: dòng mất, máy chủ có kết quả, hộp gửi trống":
      c.ux6.bar.text === "1 bài chưa gửi cho bố mẹ" && c.ux6.bar.btn === "Gửi lại" && c.ux6.bar.h >= 44 && c.ux6.bar.btnH >= 44 && c.ux6.bar.bg === c.ux6.tok.sunSoft && c.ux6.bar.color === c.ux6.tok.ink && c.ux6.bar.beforeToday
      && c.ux6.retryFail.toast === "Chưa gửi được. App sẽ thử lại khi có mạng." && c.ux6.retryFail.bar === "1 bài chưa gửi cho bố mẹ" && c.ux6.retryFail.same && c.ux6.retryFail.server
      && c.ux6.retryOK.toast === "Đã gửi" && c.ux6.retryOK.server && c.ux6.retryOK.outbox === null,
    "UX6: đề Tiếng Anh chưa gửi được: dòng và thông báo bằng tiếng Anh; khu phụ huynh trên cùng máy có dòng “1 bài làm trên máy này chưa gửi đi · Gửi lại” ở đầu mục Các con; bấm Gửi lại thì gửi, dòng mất; tab kia gửi trước thì bấm Gửi lại cũng làm dòng mất":
      c.ux6.en.saved === "Saved on this device. It will be sent to your parents when you're online." && c.ux6.en.toast === c.ux6.en.saved && c.ux6.en.cls === "saved wait"
      && c.ux6.parent.text === "1 bài làm trên máy này chưa gửi đi" && c.ux6.parent.btn === "Gửi lại" && c.ux6.parent.h >= 44 && c.ux6.parent.beforeKids
      && c.ux6.parentSent.toast === "Đã gửi" && c.ux6.parentSent.server && c.ux6.parentSent.kids
      && c.ux6.stale.drained && c.ux6.stale.shown === "1" && c.ux6.stale.gone && c.ux6.stale.toast === "Đã gửi",
    "UX6: phiên hết giữa lúc con làm bài: màn kết quả ghi “Đã lưu trên máy này…”, thông báo vẫn là lời nhắc bố mẹ đăng nhập lại; đăng nhập lại thì tự gửi bài đó":
      c.ux6.expired.saved === "Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng." && /đăng nhập lại để gửi/.test(c.ux6.expired.toast) && c.ux6.expired.server && c.ux6.expired.sent,
    "UX6: máy chủ chậm hơn 4 giây: màn kết quả ghi chưa gửi trước, gửi xong thì đổi thành “Đã lưu và gửi cho bố mẹ.” trên đúng màn đó; bấm “Ôn lại câu sai” khi bài trước còn đang gửi: màn kết quả của lượt ôn lại không bị ghi":
      c.ux6.slow.first.cls === "saved wait" && c.ux6.slow.server && c.ux6.slow.after.cls === "saved ok" && c.ux6.slow.after.text === "Đã lưu và gửi cho bố mẹ." && c.ux6.slow.same
      && c.ux6.slow.toast === "Đã lưu và gửi cho bố mẹ." && c.ux6.slow.sent && c.ux6.slow.retryRound && c.ux6.slow.sent2 && c.ux6.slow.retrySlot,
    "UX6: bài ôn trong khung: thông báo “18/20 câu đúng. Đã lưu và gửi cho bố mẹ.” hoặc “… Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng.”; bài IOE bằng tiếng Anh; gửi lại thì hết bài chờ":
      c.ux6.frame.sent === "18/20 câu đúng. Đã lưu và gửi cho bố mẹ." && c.ux6.frame.pending === "17/20 câu đúng. Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng."
      && c.ux6.frame.en === "24/30 correct. Saved on this device. It will be sent to your parents when you're online." && c.ux6.frame.server && c.ux6.frame.drained,
    "UX6: phiên hết rồi bấm “Gửi lại”: không báo “Đã gửi”, thông báo là lời nhắc bố mẹ đăng nhập lại; đăng nhập lại thì tự gửi":
      /đăng nhập lại để gửi/.test(c.ux6.expiredBar.toast) && c.ux6.expiredBar.server && c.ux6.expiredBar.sent,
    "UX2: khu phụ huynh có ba mục Các con · Lịch thi · Cài đặt; thanh trên không có nút Lịch thi, #/calendar về tab Lịch thi; thêm hồ sơ xong về Các con": c.ux2.tabs === "Các con*,Lịch thi,Cài đặt" && !c.ux2.topCal
      && /^Bắt đầu trong 3 bước/.test(c.ux2.empty) && c.ux2.afterAdd === "#/admin/overview" && c.ux2.calRedirect === "#/admin/events",
    "UX2: tab Các con: mỗi con một thẻ (chưa có bài: 0 bài · – · 0 (UX12, X44); kì thi gần nhất còn N ngày · tuần này chưa ôn …), không có ô số liệu trùng ý; thẻ có bài hôm nay ghi số bài, điểm hôm nay":
      /^#\/child\/\S+ 0 bài hôm nay\|– điểm TB tuần\|0 chuỗi ngày Kiểm tra giữa học kì I còn \d+ ngày · tuần này chưa ôn Toán, Tiếng Việt; #\/child\/\S+ 0 bài hôm nay\|– điểm TB tuần\|0 chuỗi ngày Kiểm tra giữa học kì I còn \d+ ngày · tuần này chưa ôn Toán, Ngữ văn, Tiếng Anh và 5 môn khác$/.test(c.ux2.kids.cards)
      && !c.ux2.kids.extraStats && c.ux2.kids.h2 === "Khu phụ huynh" && c.ux2.kids.count === "2/5 hồ sơ" && c.ux2.kids.add && /^Bấm vào thẻ của con/.test(c.ux2.kids.hint)
      && /^2 bài hôm nay\|\d+(,\d+)? điểm hôm nay\|1 chuỗi ngày Kiểm tra giữa học kì I còn \d+ ngày · tuần này chưa ôn Tiếng Việt$/.test(c.ux2.binCard),
    "UX2: tab Lịch thi: khối của các con (Lớp 4 · Bin, Lớp 6 · Na), gom theo tháng; kì thi dự kiến có nút “Trường đã báo lịch? Sửa ngày” (≥ 44px), kì khác có “Sửa ngày, bài ôn”":
      c.ux2.cal.tabs === "Các con,Lịch thi*,Cài đặt / Cả hai khối*,Lớp 4 · Bin,Lớp 6 · Na" && c.ux2.cal.fix === "Trường đã báo lịch? Sửa ngày" && c.ux2.cal.fixH >= 44 && c.ux2.cal.tent && c.ux2.cal.edit === "#/admin/event/ioe-truong"
      && c.ux2.cal.months >= 6 && c.ux2.cal.only46 && c.ux2.cal.n === c.ux2.cal.shown && c.ux2.cal.all > c.ux2.cal.shown && !c.ux2.cal.hidden && c.ux2.cal.kg === "Khai giảng năm học 2026–2027 · Lớp " + ON.join(", ") && c.ux2.calG6,
    "UX30 (X99): Lịch thi của khu phụ huynh gom kì đã qua ở “Đã qua · 2 mục” thu gọn, đứng đầu, kì chưa qua đầu tiên trong màn đầu; mở ra không có “Dự kiến”, “Trường đã báo lịch?”, dưới thẻ chỉ có link “Sửa”, mở form kì thi":
      c.ux30.past.sum === "Đã qua · 2 mục" && !c.ux30.past.open && c.ux30.past.ids === "khai-giang,ux30-qua" && c.ux30.past.first && c.ux30.past.next <= 740
      && !c.ux30.opened.text && !c.ux30.opened.fix && c.ux30.opened.act === "Sửa=#/admin/event/khai-giang,Sửa=#/admin/event/ux30-qua" && c.ux30.form === "Kiểm tra tháng 9",
    "UX2: hộp sửa ngày mở ngay dưới kì thi, ô chọn “lịch chính thức” bật sẵn; thiếu ngày thì báo; Lưu thì bỏ cờ dự kiến, lên máy chủ, hộp đóng": c.ux2.fixBox.after && c.ux2.fixBox.start === "2026-11-02" && c.ux2.fixBox.end === "2026-11-13" && c.ux2.fixBox.official
      && /^Trường đã báo lịch\? Sửa ngày cho đúng\. ?Kiểm tra giữa học kì I/.test(c.ux2.fixBox.text) && /Chọn ngày thi/.test(c.ux2.fixErr) && c.ux2.fixed.toast === "Đã lưu ngày thi" && !c.ux2.fixed.box && !c.ux2.fixed.tent
      && c.ux2.fixed.date === "4/11đến 6/11" && c.ux2.fixed.act === "Sửa ngày, bài ôn" && c.ux2.fixed.ev.start === "2026-11-04" && c.ux2.fixed.ev.end === "2026-11-06" && c.ux2.fixed.ev.tentative === false && c.ux2.fixServer,
    "UX7 (X11): Sửa kì thi lớp 4 chỉ hiện đề lớp 4 (bằng Store.banks(4)), “N đã chọn”; tìm “toan de 2” còn đúng đề Toán 4 có “Đề 2”, hiện cả khối khác thì thêm Toán 6; đề lớp 6 vừa chọn vẫn hiện khi ẩn khối khác; Lưu lên máy chủ đủ lựa chọn cũ cộng đề đó, mở lại vẫn đủ, bỏ đi thì về như cũ":
      c.ux7.only4 && c.ux7.n === c.ux7.nWant && c.ux7.head === "Bộ ôn và đề cho kì này" && c.ux7.find && c.ux7.findAll && c.ux7.sticky && c.ux7.saved && c.ux7.reopen && c.ux7.restored,
    "UX7b (X33): Sửa kì thi cuối kì I lớp 4: dòng #ePickScope hiện, ghi “Đang hiện bộ ôn và đề của Lớp 4…”, hiện cả khối khác thì “… của mọi khối.”, bỏ ô Lớp 4 thì “Chọn khối ở trên…”; ô Phạm vi kiến thức không bị ghi chữ vào, Lưu giữ nguyên; audit không báo id trùng":
      c.ux7.scope.join(" | ") === "Đang hiện bộ ôn và đề của Lớp 4, khối của kì thi này. | Đang hiện bộ ôn và đề của mọi khối. | Chọn khối ở trên để thấy bộ ôn và đề của khối đó. | Đang hiện bộ ôn và đề của Lớp 4, khối của kì thi này."
      && c.ux7.scopeIn === "INPUT|true|" && c.ux7.scopeSaved && !problems.some((x) => /id trùng/.test(x)),
    "UX7b (X34): nhóm môn theo lịch thi: Sửa kì thi giữa kì I lớp 4 có Bộ ôn, Toán, Tiếng Việt đứng đầu; Đề tự soạn: Lớp 4 Toán, Tiếng Việt, Tiếng Anh, Lịch sử và Địa lí, Khoa học, Tin học, Công nghệ (hai môn từ Phiên 9ad), Lớp 6 theo lịch lớp 6 (Thử nghiệm cuối); nhóm Toán lớp 4: ba đề giữa kì I trước bốn đề cuối kì I, Đề trộn cuối mỗi kì, tên hiển thị “Đề N” (UX22, UX23a)": (() => {
      const S4 = "Toán,Tiếng Việt,Tiếng Anh,Lịch sử và Địa lí,Khoa học,Tin học,Công nghệ", T4 = "Toán 4 · Giữa kì I · Đề 1|Toán 4 · Giữa kì I · Đề 2|Toán 4 · Giữa kì I · Đề trộn|Toán 4 · Cuối kì I · Đề 1|Toán 4 · Cuối kì I · Đề 2|Toán 4 · Cuối kì I · Đề 3|Toán 4 · Cuối kì I · Đề trộn";
      return c.ux7.order.subj === "Toán,Tiếng Việt" && c.ux7.order.groups === "Bộ ôn," + S4 && c.ux7.order.toan === T4
        && c.ux7.list.groups === S4 + " / Toán,Ngữ văn,Tiếng Anh,KHTN,Lịch sử và Địa lí,GDCD,Tin học,Công nghệ,Thử nghiệm" && c.ux7.list.toan4 === T4;
    })(),
    "UX7b (X35): trang Đề tự soạn: các thẻ môn của đề có sẵn cách nhau 10px như ở Sửa kì thi": c.ux7.list.gaps === "10",
    "UX7b (X36): nhập đề không có câu đúng/sai: dòng tóm tắt chỉ ghi dạng có câu, không có “0 đúng/sai”":
      c.ux7.res === "Nhận được 2 câu: 1 trắc nghiệm, 1 điền khuyết. Cần sửa: 1 câu sẽ không được lưu, 1 câu thiếu phần bị lỗi. Xem các thẻ viền đỏ bên dưới.",
    "UX7b (X37): báo cáo tuần có chủ đề hay sai có dấu phẩy: gợi ý “Ôn lại chủ đề hay sai: …” ngăn bằng “; ”, giống dòng “Chủ đề hay sai” của tin nhắn":
      c.x37.tip === "Ôn lại chủ đề hay sai: Phép cộng, phép trừ; Số chẵn, số lẻ; Góc và đo góc." && c.x37.tip === "Ôn lại chủ đề hay sai: " + c.x37.line.slice("• Chủ đề hay sai: ".length) && c.x37.gone,
    "L47 (Phiên 9u): đề tính điểm có tự luận, đúng hết phần app chấm (lưu 3/10): báo cáo tuần ghi Ngữ văn 10/10, “1 đề tính điểm: 3/3 điểm phần app chấm”, dòng bài “phần app chấm” · “3/3 điểm”, không có gợi ý “Ngữ văn mới đúng”":
      c.l47.sub === "10/10 | 1 bài · 1 đề tính điểm: 3/3 điểm phần app chấm" && c.l47.row === "Ngữ văn · phần app chấm = 3/3 điểm" && !c.l47.weak,
    "UX7 (X12): Đề tự soạn đứng trước đề có sẵn; đề có sẵn theo tab khối (Lớp 4 · N đề chọn sẵn, Lớp 6 · N đề), tìm “toan de 2” còn đúng đề Toán 4 có “Đề 2”":
      c.ux7.list.first && c.ux7.list.tabs === c.ux7.list.want && c.ux7.list.find,
    "UX7 (X13): nhập đề có một câu bị bỏ, một câu thiếu phần: thẻ hai câu đó viền đỏ, lỗi trong thẻ; Lưu thì hỏi lại; gắn vào kì thi thì đề lên máy chủ, đứng đầu danh sách đề của kì thi; form sửa đề ghi kì thi đã gắn; xóa đề thì kì thi bỏ đề theo":
      c.ux7.prev === "pv1,pv2!,pv3! | Chưa lưu được | Mức độ “Rất khó” chưa đúng (Biết, Hiểu hoặc Vận dụng)" && c.ux7.ask === "1 câu sẽ không được lưu, 1 câu thiếu phần bị lỗi. Vẫn lưu?"
      && c.ux7.saved.toast === "Đã lưu đề, gắn vào “Kiểm tra cuối năm học”." && /^Ôn tổng hợp · tuần 7 ?Lớp 4 · Toán · 2 câu · gắn vào Kiểm tra cuối năm học/.test(c.ux7.saved.row) && c.ux7.saved.server
      && c.ux7.linked === "Đang gắn vào: Kiểm tra cuối năm học. Bỏ gắn ở Lịch thi → Sửa kì thi." && c.ux7.removed,
    "K7 (X101): lời hứa “Dán đề từ Word” ở Cài đặt, trang Đề tự soạn; đề kiểu Word có câu chưa có đáp án: chạm B thì ô chữ thêm “Đáp án: B”, Lưu lên máy chủ đủ câu và văn bản gốc, mở sửa lại đọc ra cùng các câu":
      c.k7.hua[0] === "Bạn chưa nhập đề nào. Dán đề từ Word: trắc nghiệm A, B, C, D, đúng/sai, điền, tự luận. Câu nào chưa có đáp án thì bạn chạm để chọn. Đề có sẵn của app xem ở cùng chỗ."
      && c.k7.hua[1] === "Dán đề từ Word: trắc nghiệm A, B, C, D, đúng/sai, điền, tự luận. Câu nào chưa có đáp án thì bạn chạm để chọn."
      && c.k7.hoi.join(" | ") === "Nhận được 2 câu: 1 trắc nghiệm, 1 tự luận. 1 câu chưa có đáp án: chạm để chọn ở các thẻ viền đỏ. | Bỏ qua 2 dòng không phải câu hỏi | Chạm vào đáp án đúng."
      && c.k7.chon.join(" | ") === "Nhận được 3 câu: 2 trắc nghiệm, 1 tự luận. | B100✓ Đúng | true"
      && c.k7.luu.join(" ; ") === "true ; mc 100/90/110/120 | mc 9/12/15/17 | essay 1 ; false" && c.k7.sua.join(" | ") === "Nhận được 3 câu: 2 trắc nghiệm, 1 tự luận. | true" && c.k7.xoa,
    "UX10 (X41): Cài đặt có thẻ “Nhắc con ôn bài” ngay sau Hồ sơ con (mặc định T2–T6, 19:30); bấm nút thì tải file nhắc ôn lặp theo tuần (CRLF, 19:30, 20 phút), toast “Mở file vừa tải…”":
      !!c.ux10 && c.ux10.after === "kidsBox" && c.ux10.h3 === "Nhắc con ôn bài" && c.ux10.pressed === "1111100" && c.ux10.time === "19:30" && !!c.ux10.file && c.ux10.file.name === "onup-nhac-on-bai.ics" && c.ux10.file.crlf
      && c.ux10.file.rule === "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR" && c.ux10.file.at === "193000" && c.ux10.file.dur === "PT20M" && c.ux10.file.sum === "OnUp: ôn bài 20 phút" && c.ux10.file.toast === "Mở file vừa tải để thêm vào Lịch.",
    "UX2: Cài đặt: Hồ sơ con (2/5), Nhắc con ôn bài (UX10), Đề tự soạn (không còn Thông tin chung, UX27), rồi Chuyển dữ liệu và sao lưu, Tài khoản, không có nút vàng (UX30); #/admin/users về đây; trang Đề tự soạn (đề có sẵn theo khối, các nhóm môn thu gọn; UX7), nhập đề, Dữ liệu, Tài khoản về Cài đặt":
      c.ux2.settings.tabs === "Các con,Lịch thi,Cài đặt*" && c.ux2.settings.h3 === "Hồ sơ con (2/5),Nhắc con ôn bài,Đề tự soạn" && c.ux2.settings.kids === 2 && !c.ux2.settings.info && c.ux2.settings.main === 0
      && c.ux2.settings.links === "Xem đề tự soạn=#/admin/banks,+ Nhập đề=#/admin/bank/new,Chuyển dữ liệu và sao lưu=#/admin/data,Tài khoản=#/account"
      && c.ux2.banks.tabs === "Cài đặt" && c.ux2.banks.back === "← Cài đặt" && c.ux2.banks.h2 === "Khu phụ huynh,Đề tự soạn,Đề có sẵn của app" && /^Chưa có đề tự soạn/.test(c.ux2.banks.mine) && !c.ux2.banks.seedOpen && c.ux2.banks.seedN === c.ux2.banks.seedAll && c.ux2.banks.seedN > 20 && c.ux2.banks.add === "+ Nhập đề"
      && c.ux2.bankForm === "Nhập đề | ← Đề tự soạn | Lưu đề" && c.ux2.data === "← Cài đặt | Chuyển dữ liệu và sao lưu | Các con,Lịch thi,Cài đặt* | true | true" && c.ux2.accountBack === "← Cài đặt",
    "UX2: bấm thẻ của con là mở báo cáo tuần (#/child/<mã>), có “← Các con”, Sửa hồ sơ; đầu trang chỉ hình, tên, dòng lớp; ngay dưới là thanh chọn tuần “Báo cáo <ngày> – <ngày>” · “7 ngày gần nhất” (UX12, X43); link “Xem cả năm →” ở Kì thi sắp tới (tab Lịch thi, chọn sẵn khối) và “Bài ôn của Bin →” cuối Gợi ý (xem thử)": c.ux2.report.hash === "#/child/" + binId && c.ux2.report.back === "← Các con" && c.ux2.report.edit
      && c.ux2.report.links === `Xem cả năm →=#/admin/events?g=4,Bài ôn của Bin →=#/child/${binId}/practice` && c.ux2.report.head === "Bin | Lớp 4 · 4A" && /^Báo cáo \d+\/\d+ – \d+\/\d+\/\d{4} 7 ngày gần nhất$/.test(c.ux2.report.week) && !/OnUp/.test(c.ux2.report.headAll) && !c.ux2.report.topCal && /^Bài ôn lớp 4 của Bin \| ← Báo cáo của Bin \| \d+$/.test(c.ux2.practice) && c.ux2.calFromReport === "#/admin/events?g=4 Lớp 4 · Bin",
    "UX3: thẻ “Bắt đầu trong 3 bước” ở đầu mục Các con: chưa có con thì chỉ có thẻ (bước 1 đang làm, nút thêm trong thẻ, “Cho con học” mờ); có con thì bước 1 xong, bước 3 đang làm, nút bật ≥ 52px và mở “Ai đang học?”; con đã học thì thẻ ẩn":
      !!c.ux3.start0 && c.ux3.start0.steps === "now:Thêm hồ sơ con|:Đặt mã PIN (không bắt buộc)|:Đưa máy cho con" && c.ux3.start0.disabled && c.ux3.start0.add && c.ux3.start0.first === "start" && c.ux3.start0.rows === 0 && c.ux3.start0.link2 === ""
      && /^Bắt đầu trong 3 bước 1Thêm hồ sơ conTên, khối, lớp và hình đại diện\. App không hỏi ngày sinh hay ảnh của con\.\+ Thêm hồ sơ con 2Đặt mã PIN \(không bắt buộc\)Để anh chị em không vào nhầm hồ sơ của nhau\. 3Đưa máy cho conBấm “Cho con học”, con chọn hồ sơ của mình rồi bắt đầu ôn\. Cho con học Nút này mở màn hình “Ai đang học\?” khi đã có hồ sơ con\.$/.test(c.ux3.start0.text)
      && !!c.ux3.start2 && c.ux3.start2.steps === "done:Thêm hồ sơ con|:Đặt mã PIN (không bắt buộc)|now:Đưa máy cho con" && !c.ux3.start2.disabled && c.ux3.start2.h >= 52 && c.ux3.start2.first === "start" && c.ux3.start2.rows === 1
      && /✓Thêm hồ sơ conĐã có 2 hồ sơ: Bin, Na\. 2Đặt mã PIN \(không bắt buộc\)Bin đã có mã PIN\. Na chưa có\.Đặt mã PIN cho Na 3Đưa máy cho con/.test(c.ux3.start2.text) && /Lúc khác, bấm “Chọn hồ sơ khác” ở góc trên\.$/.test(c.ux3.start2.text)
      && c.ux3.letStudy && c.ux3.gone,
    "UI2 (X32): nút chính, phím Vào bị tắt có nền line, chữ muted, không mờ (“Cho con học” khi chưa có hồ sơ con, Vào khi phải đợi); bật lại thì nền sun, chữ sun-ink; phím số, Hiện số bị tắt vẫn mờ .45":
      offTone(c.ui2.letOff) && onTone(c.ui2.letOn) && offTone(c.ui2.padOff) && onTone(c.ui2.padOn) && c.ui2.padDim.length === 12 && c.ui2.padDim.every((o) => o === "0.45"),
    "UX3b (X19): bước 2 chưa ✓ khi Na chưa có mã: ghi “Bin đã có mã PIN. Na chưa có.”, link “Đặt mã PIN cho Na” mở thẳng hồ sơ của Na; mọi con có mã thì ✓ “Bin, Na đã có mã PIN.”, hết link; nút “Cho con học” vẫn bật":
      c.ux3.start2.link2 === `#/admin/user/${naId}?tu=batdau · Đặt mã PIN cho Na` && c.ux3b.pinSave.start.steps === "done:Thêm hồ sơ con|done:Đặt mã PIN (không bắt buộc)|now:Đưa máy cho con"
      && /✓Đặt mã PIN \(không bắt buộc\)Bin, Na đã có mã PIN\. 3Đưa máy cho con/.test(c.ux3b.pinSave.start.text) && c.ux3b.pinSave.start.link2 === "" && !c.ux3b.pinSave.start.disabled,
    "UX3b (X18): link từ thẻ mở form của Na với ô Mã PIN được focus, nút quay lại về Các con; lưu có mã thì về Các con, toast “Đã đặt mã PIN cho Na”, lên máy chủ; để trống thì toast “Đã lưu”; mở từ chỗ khác thì không focus, về Cài đặt như UX2":
      c.ux3b.form.hash === `#/admin/user/${naId}?tu=batdau` && c.ux3b.form.focus === "uPin" && c.ux3b.form.name === "Na" && c.ux3b.form.back === "#/admin/overview"
      && c.ux3b.emptySave === "#/admin/overview | Đã lưu | done:Thêm hồ sơ con|:Đặt mã PIN (không bắt buộc)|now:Đưa máy cho con"
      && c.ux3b.pinSave.hash === "#/admin/overview" && c.ux3b.pinSave.toast === "Đã đặt mã PIN cho Na" && c.ux3b.pinSave.server
      && c.ux3b.settingsForm.focus !== "uPin" && c.ux3b.settingsForm.back === "#/admin/settings" && c.ux3b.noPin === "#/admin/settings | Đã lưu | true",
    "UX3: “Đổi người học” thành “Chọn hồ sơ khác” ở khu phụ huynh và trang Tài khoản của phụ huynh, của con": c.ux3.switchTxt === "Chọn hồ sơ khác" && c.ux3.parentSwitch === "Chọn hồ sơ khác" && c.ux3.kidSwitch === "Chọn hồ sơ khác"
      && /chỉ cần “Chọn hồ sơ khác”/.test(c.ux3.accountText) && !/Đổi người học/.test(c.ux3.accountText),
    "UX3: mã mở nhanh: trang Tài khoản trên máy đã ghi nhớ đặt được mã 4–6 số (sai dạng thì báo; băm, lưu trên máy theo mã gia đình, muối ghi độ dài), bỏ mã được; máy không ghi nhớ chỉ nhắc, không có ô":
      /^Mã mở nhanh khu phụ huynh Trên máy này, bạn gõ mã 4–6 số ở màn hình “Ai đang học\?” là vào khu phụ huynh, không phải gõ mật khẩu\. Quên mã thì nhập mật khẩu như cũ\. Đổi mật khẩu và đăng xuất vẫn cần mật khẩu\. Mã mở nhanh \(4–6 số\) Lưu mã /.test(c.ux3.qc0)
      && c.ux3.qcErr === "Mã mở nhanh gồm 4–6 chữ số." && /bạn gõ mã 5 số /.test(c.ux3.qc1.text) && /Máy này đã có mã mở nhanh\. Mã mới \(4–6 số\) Đổi mãBỏ mã /.test(c.ux3.qc1.text) && c.ux3.qc1.toast === "Đã lưu mã mở nhanh"
      && Object.keys(c.ux3.qc1.ls).join() === acc.id && /^5\.[0-9a-f]{16}\$s256:[0-9a-f]{64}$/.test(c.ux3.qc1.ls[acc.id]) && c.ux3.dropped
      // UX3b (X20): không có chữ "băm"; máy chưa ghi nhớ thì nói rõ phải đăng xuất rồi đăng nhập lại và chọn "Ghi nhớ trên máy này"
      && /Mã chỉ lưu trên máy này, không gửi đi đâu; máy khác muốn dùng thì đặt riêng\. Đăng xuất thì mã bị xóa\.$/.test(c.ux3.qc0) && !/băm/i.test(c.ux3.qc0 + c.ux3.qc1.text + c.ux3.noRemember)
      && /chỉ đặt được trên máy đã ghi nhớ đăng nhập\. Máy này chưa ghi nhớ đăng nhập\. Muốn đặt mã: bấm “Đăng xuất khỏi máy này”, rồi đăng nhập lại và chọn “Ghi nhớ trên máy này”\. \| true$/.test(c.ux3.noRemember),
    "UX3, UX4 (A5b): tab mới trên máy đã ghi nhớ: ô Phụ huynh ghi “Nhập mã mở nhanh”, bước riêng mở bàn phím mã (dòng “Nhập mã mở nhanh của máy này”, nhãn Mã mở nhanh, 5 chấm), sai thì báo và tính vào khóa tạm, dòng “Quên mã? Nhập mật khẩu” (≥ 44px) mở ô mật khẩu có “Dùng mã mở nhanh”, đúng mã thì vào khu phụ huynh; đăng xuất thì xóa mã":
      c.ux3.tileSub === "Nhập mã mở nhanh" && c.ux3.pad.pw && c.ux3.pad.who === "🌻Phụ huynh" + "Nhà Bin" && c.ux3.pad.sub === "Nhập mã mở nhanh của máy này" && c.ux3.pad.label === "Mã mở nhanh" && c.ux3.pad.dots === 5
      && c.ux3.pad.alt === "Nhập mật khẩu" && c.ux3.pad.altAll === "Quên mã?Nhập mật khẩu" && c.ux3.pad.altH >= 44 && c.ux3.padWrong === "Mã mở nhanh chưa đúng. Thử lại nhé. | 1" && c.ux3.toPw === "true Dùng mã mở nhanh" && c.ux3.padIn === "Khu phụ huynh | true" && c.ux3.cleared,
    "UX4: chạm hồ sơ có PIN thì sang bước nhập riêng (#/vao/<mã>): không cuộn, tên và 12 nút bàn phím trong khung nhìn 760px, không còn danh sách, “← Chọn hồ sơ khác”, hình, tên, lớp, nút chữ “Hiện số”, dòng quên PIN; ô #pinIn ẩn khỏi mắt; lỗi ngay dưới hàng chấm":
      c.ux4.enter.hash && c.ux4.enter.scroll === 0 && c.ux4.enter.name === "Bin" && c.ux4.enter.nameIn && c.ux4.enter.pad && c.ux4.enter.tiles === 0 && c.ux4.enter.back === "← Chọn hồ sơ khác" && c.ux4.enter.whoOK && c.ux4.enter.sub === "Nhập mã PIN của bạn"
      && c.ux4.enter.show === "Hiện sốGiấu số" && c.ux4.enter.inputW <= 1 && c.ux4.enter.help === "Quên mã PIN? Nhờ bố mẹ đặt lại trong Khu phụ huynh → Cài đặt → Hồ sơ con." && c.ux4.enter.dots === 4 && c.ux4.errOrder,
    "UX4: ô Phụ huynh là bước riêng: “← Chọn hồ sơ khác”, hình, tên, tên gia đình (không có tên đăng nhập, UX27), ô mật khẩu, nút “Vào khu phụ huynh” (≥ 44px), dòng “Quên mật khẩu?” từ js/config.js; không có bàn phím, dòng quên PIN":
      c.ux4.parent.hash && c.ux4.parent.scroll === 0 && c.ux4.parent.back === "← Chọn hồ sơ khác" && c.ux4.parent.who === "🌻Phụ huynhNhà Bin" && c.ux4.parent.go === "Vào khu phụ huynh" && c.ux4.parent.goH >= 44
      && c.ux4.parent.contact === CONTACT + " · Quên mật khẩu?Nhắn Zalo cho cô Lan" && c.ux4.parent.pin && c.ux4.parent.tiles === 0 && !c.ux4.parent.quick && !c.ux4.parent.help,
    "UX4: sai 5 lần mã mở nhanh thì đếm ngược ngay dưới hàng chấm, 12 nút bàn phím và Hiện số disabled; hết giờ thì bật lại kèm “Bạn nhập lại được rồi.”":
      c.ux4.locked.dis === 12 && c.ux4.locked.show && c.ux4.locked.order && /^Mã mở nhanh chưa đúng\. Đợi (30|29) giây rồi thử lại\.$/.test(c.ux4.locked.err) && c.ux4.locked.fails === 5
      && c.ux4.unlocked.dis === 0 && !c.ux4.unlocked.show && c.ux4.unlocked.order && c.ux4.unlocked.err === "Bạn nhập lại được rồi.",
    "UX4: trang Tài khoản của con: thẻ Hình đại diện chạm là đổi ngay (lên máy chủ), toast “Đã đổi hình đại diện”, hình đầu trang và thanh trên đổi theo, không có nút Lưu":
      c.ux4.account.hint === "Chạm vào hình là đổi ngay." && !c.ux4.account.save && c.ux4.account.h3 === "Hình đại diện,Giao diện" && c.ux4.avatar.av === "🐬" && c.ux4.avatar.toast === "Đã đổi hình đại diện" && c.ux4.avatar.head === "🐬" && c.ux4.avatar.top === "🐬" && c.ux4.avatar.pressed === "🐬" && c.ux4.avatarServer,
    "trang tài khoản của con: chọn hồ sơ khác, không đăng xuất, không đổi mật khẩu, không có ô mã mở nhanh": !!c.kidAccount,
    "hồ sơ không PIN bấm là vào; con không vào được khu phụ huynh bằng địa chỉ": c.na && c.kidBlocked,
    "tab mới: nhớ hồ sơ chọn gần nhất, khu phụ huynh phải nhập lại mật khẩu": c.preselect === "Na" && /Mật khẩu chưa đúng/.test(c.wrongPw),
    "báo cáo tuần đọc kết quả từ máy chủ (Đề 1 và đề ngẫu nhiên)": c.report.n === 2 && c.report.subj === "Toán",
    "UX8 (X14): báo cáo tuần có khối “Tin nhắn sẽ gửi” ngay dưới đầu trang: tin nhắn chữ thuần khớp các ô số liệu (số bài, ngày ôn, phút (0 phút thì không ghi, UX29), điểm trung bình, tuần trước), có kì thi gần nhất, gợi ý, dòng cuối “Gửi từ OnUp.”, không có tên đăng nhập, tên gia đình, đường dẫn; giả lập navigator.share thì “Gửi báo cáo” truyền đúng { title, text }; không có thì chép vào clipboard và báo; “Chép tin nhắn” cũng chép; bản in không có khối này": (() => {
      const u = c.ux8, L = u.msg.split("\n"), pv = u.pvAvg.replace(/^Tuần trước: /, "");
      return u.after === "rpWeek>rpMsg" && L[0] === `Báo cáo tuần của Bin (${u.head.replace(/^Báo cáo /, "")})` && L[1] === `• Làm ${u.count} bài, ôn ${u.days} ngày${u.mins === "0" ? "" : `, ${u.mins} phút`}.` && u.count === "2"
        && L[2] === `• Điểm trung bình ${u.avg}/10 (tuần trước ${pv === "–" ? "chưa làm bài" : pv}).` && L.some((x) => /^• Sắp tới: Kiểm tra giữa học kì I, \d+\/\d+ – \d+\/\d+\/\d{4} \((dự kiến, )?còn \d+ ngày\)\.$/.test(x))
        && L.slice(3, -1).every((x) => /^• (Chủ đề hay sai|Sắp tới|Gợi ý): /.test(x)) && [1, 2].includes(L.filter((x) => /^• Gợi ý: /.test(x)).length) && L[L.length - 1] === "Gửi từ OnUp." && u.msg.length <= 600
        && u.user === "nha.bin" && u.family === "Nhà Bin" && !u.msg.includes(u.user) && !u.msg.includes(u.family) && !/https?:|#\/|www\./.test(u.msg)
        && u.send === "Gửi báo cáo" && u.main && u.copy === "Chép tin nhắn" && u.printBtn === "In" && u.reload
        && u.shared.length === 1 && u.shared[0].keys === "text,title" && u.shared[0].title === "Báo cáo tuần của Bin" && u.shared[0].text === u.msg
        && u.noShare.clip === u.msg && u.noShare.toast === "Đã chép tin nhắn. Dán vào Zalo hoặc tin nhắn để gửi." && u.copied === u.msg && u.printCss === "none,0";
    })(),
    "đổi mật khẩu: sai mật khẩu hiện tại thì báo": /hiện tại chưa đúng/.test(c.wrongOld) && c.pwChanged,
    "chuyển dữ liệu máy này: 1 hồ sơ con, 1 kết quả; PIN cũ dùng được": /1 hồ sơ con mới, 1 kết quả/.test(c.migrate) && c.bong,
    "chuyển dữ liệu: nhắc iPhone, iPad chuyển trong Safari; không có hướng dẫn Màn hình chính của bản trên máy": c.migHint && c.noHomeScreen,
    "đăng xuất: xóa phiên, tải lại vẫn ở trang đăng nhập": c.signedOut,
    "UX3b (X17): “Đăng xuất khỏi máy này” hỏi mật khẩu: hộp mở ngay dưới nút (chưa đăng xuất), dòng giải thích, ô mật khẩu có nút xem, nút Đăng xuất / Thôi, dòng “Quên mật khẩu?”; sai thì báo trong hộp, vẫn đăng nhập, tính vào khóa tạm; Thôi thì đóng; đúng thì về màn đăng nhập; CAPTCHA (khi bật) đặt trong hộp":
      c.ux3b.out.under && c.ux3b.out.confirm && /^Đăng xuất khỏi máy này\? Nhập mật khẩu để xác nhận\. Mã mở nhanh không dùng được ở đây\. Mật khẩu /.test(c.ux3b.out.text) && /Đăng xuấtThôi Quên mật khẩu\?Nhắn Zalo cho cô Lan$/.test(c.ux3b.out.text)
      && c.ux3b.out.contact === CONTACT && c.ux3b.out.focus === "outPw" && c.ux3b.out.yes === "Đăng xuất" && c.ux3b.out.no === "Thôi" && c.ux3b.out.state === "ready true"
      && c.ux3b.outWrong.err === "Mật khẩu chưa đúng. Thử lại nhé." && c.ux3b.outWrong.fails === 1 && c.ux3b.outWrong.state === "ready true" && c.ux3b.outNo && c.signedOut && c.ux3.cleared
      && (!withCaptcha || /outCaptcha/.test(captchaBoxes)),
    "không ghi nhớ: tab mới phải đăng nhập lại": c.notRemembered,
    "tài khoản bị khóa: màn hình báo khóa có dòng liên hệ; đăng nhập bị từ chối": /đang bị khóa/.test(c.locked) && /Nhắn Zalo/.test(c.locked) && /đang bị khóa/.test(c.lockedLogin),
    "CAPTCHA (khi bật): đăng nhập và nhập lại mật khẩu đều kèm mã xác minh": !withCaptcha || (/loginCaptcha/.test(captchaBoxes) && /pwCaptcha/.test(captchaBoxes) && be.captchaUsed >= 5),
    "có service worker, tải lại vẫn là bản đám mây": swAgain,
    "L19: service worker không chạy app.js cũ cùng store-supabase.js mới": c.swMixed === "new app.js, new store-supabase.js, true",
    "service worker không đệm, không gửi request ra ngoài app": cached.length > 0 && cached.every((u) => u.startsWith(BASE + "/")) && swOut.length === 0,
    "admin: tài khoản gia đình thấy “Không có quyền”; sai mật khẩu thì báo": /Không có quyền/.test(ad.noPerm) && /chưa đúng/.test(ad.wrong),
    "admin: phiên chỉ trong thẻ, riêng với trang học; tải lại vẫn đăng nhập": ad.session && ad.appSeparate,
    "Logo: trang admin có logo SVG cao 40px, dòng “Trang admin” luôn hiện, bên trái nút Đăng xuất": ad.brand,
    "UI3b, UI3c, UI3d: viền ô nhập ở mọi màn từ 3:1 với nền; viền focus ở Khu phụ huynh (Các con, Lịch thi, Cài đặt), trang admin (bấm Tab đi hết trang) thấy đủ bốn cạnh, không bị khung cắt, từ 3:1 với nền; dòng của danh sách, “Đã qua” vẽ viền vào trong; bấm Tab, Shift+Tab thì không chỗ dừng nào khuất sau thanh trên":
      ad.vienQ && vien.so.che.n > 200 && !vien.so.che.kin && !vien.so.che.phan && !vien.sai.length && !vien.so.kin.length && !vien.so.phan.length && vien.so.n > 100 && vien.so.o > 40 && ["a.item trong div.list", "summary trong details.grp"].every((k) => vien.so.trong.has(k)),
    "admin: số liệu nhanh (tài khoản, dùng trong 7 ngày, hồ sơ con theo khối)": ad.stats === "2 tài khoản | 1 dùng trong 7 ngày | 3 hồ sơ con" && /Lớp 4: 1/.test(ad.byGrade) && /Lớp 6: 2/.test(ad.byGrade),
    "admin: danh sách; tìm theo tên đăng nhập, tên (không dấu), ghi chú; lọc tài khoản đang khóa": ad.rows === "nha.na,nha.bin" && ad.search === "nha.bin" && /Không thấy/.test(ad.none)
      && ad.lockedOnly === "nha.bin" && ad.noteSearch === "nha.bin" && ad.foldSearch === "nha.bin",
    "admin: tạo tài khoản (gợi ý mật khẩu tạm, báo tên sai, tên đã có), chép lời nhắn (mỗi thông tin một dòng)": ad.suggest && /4–20 kí tự/.test(ad.badUser) && /đã có/.test(ad.taken) && ad.created.user === "nha.tom" && ad.tomOK
      && ad.created.msg.includes(ad.created.pass) && ad.created.msg.includes(BASE + "/") && ad.clipOK,
    "admin: xem nhanh (hồ sơ con, khối, lần dùng gần nhất), lưu ghi chú": /3 \(Lớp 4, Lớp 6\)/.test(ad.binQuick) && /Hôm nay/.test(ad.binQuick) && /Đang khóa/.test(ad.binQuick) && /Chưa dùng lần nào/.test(ad.tomQuick) && ad.note,
    "admin: đặt lại mật khẩu, khóa, mở khóa, xóa (gõ đúng tên đăng nhập mới xóa được)": /8–72/.test(ad.shortPw) && ad.reset && ad.lock && ad.unlock && ad.delOff && ad.delOn && ad.deleted,
    "admin: nhật ký thao tác (mới nhất trước, ai làm) và nhật ký của từng tài khoản": ad.actor && ad.accLog === "Mở khóa,Khóa tài khoản,Tạo tài khoản"
      && ad.log === "Mở khóa · nha.bin | Xóa tài khoản · nha.tom | Khóa tài khoản · nha.tom | Đặt lại mật khẩu · nha.tom | Tạo tài khoản · nha.tom | Tạo tài khoản · nha.na | Khóa tài khoản · nha.bin | Tạo tài khoản · nha.bin",
    "admin: tab Câu bị báo: các khối cách nhau từ 10px (L61)": ad.rpGaps.length >= 3 && ad.rpGaps.every((x) => x >= 10),
    "admin: tab Câu bị báo (gom theo câu, đếm số lần, lọc theo đề và trạng thái, Đã sửa… / Giữ nguyên / Mở lại)": ad.reports.st0.stats === "2 câu chưa xử lí | 2 câu bị báo | 2 lượt báo"
      && ad.reports.st0.rows.length === 2 && ad.reports.st0.rows.every((r) => /^Toán 4 · Cuối kì I · Đề 1 · Mới · Đã sửa…\/Giữ nguyên$/.test(r)) && ad.reports.st0.banks === "Mọi đề,Toán 4 · Cuối kì I · Đề 1"
      && ad.reports.st0.count === "2 câu" && ad.reports.st0.file && ad.reports.st0.reasons
      && ad.reports.st1.rows.length === 1 && /1 câu chưa xử lí/.test(ad.reports.st1.stats) && ad.reports.st1.count === "Thấy 1/2 câu" && ad.reports.fixedKey
      && ad.reports.st2.rows.length === 2 && ad.reports.st2.rows.some((r) => /Đã sửa · Mở lại$/.test(r)) && ad.reports.st3.rows.length === 2
      && ad.reports.reopened && ad.reports.rejected && ad.reports.rows === 1,
    "UX28 (M5): trang admin: nút chính “Chép cho phiên sửa đề” chép mọi câu Mới (mã đề, file, mã câu, số lượt báo, lí do, ghi chú, chữ câu), báo “Đã chép 2 câu”; “Đã sửa…” mở hộp ngay dưới câu (ô số Pull Request, dòng gia đình, con thấy gì, “Ghi đã sửa”, “Thôi”), “Thôi” đóng, số 0 bị từ chối; ghi số 431 lên máy chủ kèm lúc đổi; câu đã sửa ghi “Đã sửa · PR #431 · <ngày>”; mở lại bỏ số; máy chủ chưa chạy cap-nhat-ux28.sql: không có ô số, “Đã sửa”, “Giữ nguyên” không ngày":
      ad.ux28.copyBtn === "btn main | Chép cho phiên sửa đề | 2 câu mới" && ad.ux28.toast === "Đã chép 2 câu" && ad.ux28.clipOk
      && ad.ux28.box && ad.ux28.box.inItem && ad.ux28.box.label === "Số Pull Request đã gộp vào main" && ad.ux28.box.ph === "ví dụ: 431" && ad.ux28.box.btns === "Ghi đã sửa*,Thôi" && ad.ux28.box.focus === "rpPr" && ad.ux28.box.acts === 0
      && ad.ux28.box.line === `Gia đình thấy “Đã sửa ${ad.ux28.today.replace(/\/\d+$/, "")}”; con thấy lời cảm ơn khi mở app.` && ad.ux28.cancel && ad.ux28.bad === "Số Pull Request là số nguyên lớn hơn 0, ví dụ 431." && ad.ux28.cleared
      && ad.ux28.server && ad.ux28.state === "Đã sửa · PR #431 · " + ad.ux28.today && ad.ux28.reopen && ad.ux28.final
      && ad.ux28.noCol.state === "Đã sửa|Giữ nguyên" && ad.ux28.noCol.box && ad.ux28.noCol.box.label === "" && /^Gia đình thấy “Đã sửa”\. Máy chủ chưa chạy supabase\/cap-nhat-ux28\.sql/.test(ad.ux28.noCol.box.line),
    "UX28 (M2–M4): thẻ của Bin “Bin báo 1 câu sai · OnUp đã sửa 1” (lá cờ, chữ muted, trong link của thẻ; câu “Giữ nguyên” 20 ngày trước, câu Phụ huynh báo không tính); hồ sơ của Bin có #rpReports (không in) sau Gợi ý ôn tuần sau: “Đã sửa <ngày>”, “Giữ nguyên”, câu tối đa hai dòng; tab Dữ liệu chỉ còn câu Phụ huynh báo; Bin thấy #fixedNote sau lời chào một lần (vẽ lại vẫn còn; về lại Hôm nay, tải lại thì không); máy chủ chưa có cột: không ngày, không dòng, không lời cảm ơn":
      c.ux28.setup && c.ux28.card.split("|").every((x) => (/^Bin:/.test(x) ? x === "Bin:Bin báo 1 câu sai · OnUp đã sửa 1" : /:$/.test(x))) && c.ux28.card.includes("Bin:Bin báo") && c.ux28.cardLook
      && !!c.ux28.report && c.ux28.report.after === "rpTips" && c.ux28.report.noprint && c.ux28.report.label === "Câu Bin báo sai" && c.ux28.report.clamp
      && c.ux28.report.items === `Toán 4 · Cuối kì I · Đề 1 · Đã sửa ${c.ux28.today} · Câu hỏi khó hiểu · Bin báo ${c.ux28.today}|Toán 4 · Cuối kì I · Đề 1 · Giữ nguyên · Đáp án sai · Bin báo ${c.ux28.today}`
      && c.ux28.report.foot === "OnUp xem từng câu. Câu sửa xong thì Bin thấy lời cảm ơn khi mở app. Câu đúng rồi thì ghi “Giữ nguyên”."
      && !!c.ux28.data && c.ux28.data.head === "Câu bạn báo sai (1)" && c.ux28.data.n === 1 && c.ux28.data.tag === "Chờ xem" && /^Lỗi chính tả · bạn báo \d+\/\d+$/.test(c.ux28.data.meta) && !c.ux28.data.copy
      && c.ux28.sub === "Chuyển dữ liệu của bản lưu trên máy lên đám mây, tải file sao lưu, xem câu đã báo sai"
      && !!c.ux28.note && c.ux28.note.text === "Câu bạn báo ở Toán 4 · Cuối kì I · Đề 1 đã được sửa. Cảm ơn bạn!" && c.ux28.note.cls === "fb ok" && c.ux28.note.afterHello && c.ux28.seenOk
      && c.ux28.redraw && c.ux28.back && c.ux28.reload && c.ux28.noCol.note && c.ux28.noCol.card.split("|").every((x) => /:$/.test(x)) && c.ux28.noCol.tags === "Đã sửa,Giữ nguyên",
    "admin: đăng xuất; CAPTCHA (khi bật) khi đăng nhập": ad.out && (!withCaptcha || ad.captcha === "adCaptcha,adCaptcha,adCaptcha"),
    "admin: không đi qua service worker; cùng bản supabase-js với trang học": ad.swSkip && ad.lib,
    "Lịch các khối mới: tài khoản cũ (lịch khối 4, 6) mở bản mới: máy chủ chưa chạy cap-nhat-lich.sql thì lịch giữ nguyên, không lỗi; có cột thì kì thi của khối 5, 7–12 (thi vào 10, tốt nghiệp) lên máy chủ, mốc năm học thêm khối (tet-2027 không thêm lại khối 6), gk1-l4 giữ ngày đã sửa, ioe-qg không quay lại, het-hk1 sang 18/1; mở lại không chép lần hai; kì mới bố mẹ xóa không quay lại; tab Lịch thi không có khối chưa bật":
      c.lich.noCol.n === 15 && c.lich.noCol.seen === 0 && c.lich.noCol.inApp === 15 && !/Máy chủ|chưa nhận|lỗi/i.test(c.lich.noCol.toast)
      && c.lich.synced && c.lich.keysN === SEED_EVENTS.reduce((a, e) => a + e.grades.length, 0) && c.lich.after.gk1 === "2026-11-04,2026-11-06,false" && !c.lich.after.ioeQg
      && c.lich.after.tet === "4,1,2,3,5,7,8,9,10,11,12" && c.lich.after.kg === "4,6,1,2,3,5,7,8,9,10,11,12" && c.lich.after.hk1 === "2027-01-18" && c.lich.after.vao10 && c.lich.after.l12
      && c.lich.after.inApp === SEED_EVENTS.length - 1 && c.lich.again.n === SEED_EVENTS.length - 1 && c.lich.again.seen === c.lich.keysN && c.lich.removed.n === SEED_EVENTS.length - 2 && !c.lich.removed.vao10
      && c.lich.cal.tabs === "Các con,Lịch thi*,Cài đặt / " + [ALL_TAB + "*"].concat(ON.map((g) => "Lớp " + g)).join() && c.lich.cal.n === c.lich.cal.shown && c.lich.cal.all > c.lich.cal.shown && !c.lich.cal.hidden && c.lich.cal.fake === "true,false" && c.lich.cal.fakeServer,
    "UX20: con lớp 12 chọn môn ở trang Tài khoản (chạm là lưu lên máy chủ), Phụ huynh sửa, chọn môn ở form hồ sơ (sửa, thêm); máy chủ chưa chạy cap-nhat-ux20.sql thì không có thẻ Môn học, lời nhắc chọn môn, không báo lỗi":
      !!c.ux20.old && c.ux20.old.form === "không có" && !c.ux20.old.ready && c.ux20.old.row && !c.ux20.old.hint && !c.ux20.old.box && !/lỗi|chưa nhận|không lưu/i.test(c.ux20.old.toast)
      && c.ux20.ready && c.ux20.hint && c.ux20.toasts.length === 6 && c.ux20.toasts.every(Boolean) && c.ux20.server && !c.ux20.after.hint && c.ux20.after.more === "Môn khác · 3 môn"
      && c.ux20.form0 === "opt:Vật lí,Hóa học,Sinh học,Tin học tn:Vật lí,Hóa học" && c.ux20.formServer && c.ux20.created,
    "UX27 (X83): màn đăng nhập nói với người lớn (“Đăng nhập bằng tài khoản OnUp cấp cho gia đình…”); “Ai đang học?” chưa có hồ sơ con: chỉ ô Phụ huynh (nhóm không nhãn), lời nhắc “Chọn “Phụ huynh” để thêm hồ sơ cho con.”":
      c.ux27.login === "Đăng nhập bằng tài khoản OnUp cấp cho gia đình. Sau đó con chọn hồ sơ của mình để học."
      && !!c.ux27.empty && c.ux27.empty.notice === "Chưa có hồ sơ con. Chọn “Phụ huynh” để thêm hồ sơ cho con." && c.ux27.empty.labels === "" && c.ux27.empty.secs === "Phụ huynh" && c.ux27.empty.sub === "Nhà Bin",
    "UX27 (X83, K1): “Ai đang học?” chỉ có nhãn nhóm “Con”; ô Phụ huynh đứng riêng ở nhóm không nhãn, cách nhóm Con 24px; dòng dưới tiêu đề là tên gia đình":
      !!c.ux27.who && c.ux27.who.labels === "Con" && c.ux27.who.secs === "Bin+Na / Phụ huynh" && c.ux27.who.first && c.ux27.who.gap === 24 && c.ux27.who.sub === "Nhà Bin" && !c.ux27.who.notice,
    "UX27 (X83, K2): bước nhập của Phụ huynh: dòng dưới tên chỉ là tên gia đình (không có tên đăng nhập), ô “Mật khẩu”, ô tên đăng nhập ẩn cho trình quản lí mật khẩu vẫn còn":
      !!c.ux27.enter && c.ux27.enter.label === "Mật khẩu" && c.ux27.enter.lines === "span:🌻|b:Phụ huynh|span:Nhà Bin" && c.ux27.enter.user === "nha.bin hidden",
    "UX27 (X83, K3): trang Tài khoản: dòng dưới “Phụ huynh” là tên gia đình; thẻ “Tài khoản gia đình” ngay sau đầu trang (tên đăng nhập chỉ để xem, ô Tên gia đình tối đa 80 kí tự, nút thường “Lưu”); Lưu thì báo “Đã lưu”, đổi ngay dòng dưới tên, máy chủ, “Ai đang học?”, đầu Khu phụ huynh; để trống thì không có dòng tên":
      !!c.ux27.acc && c.ux27.acc.head === "Nhà Bin" && c.ux27.acc.after && c.ux27.acc.next === "pwForm" && c.ux27.acc.h3 === "Tài khoản gia đình"
      && c.ux27.acc.ro === "Tên đăng nhập|nha.bin|OnUp tạo khi mời gia đình, không đổi được." && c.ux27.acc.inputs === "famName" && c.ux27.acc.name === "Nhà Bin" && c.ux27.acc.max === 80
      && c.ux27.acc.ph === "Ví dụ: Nhà Bin" && c.ux27.acc.label === "Tên gia đình" && c.ux27.acc.note === "Hiện ở “Ai đang học?” và đầu Khu phụ huynh." && c.ux27.acc.save === "Lưu | btn sm | button" && c.ux27.acc.saveH >= 44
      && c.ux27.saved.toast === "Đã lưu" && c.ux27.saved.head === "Nhà Bin và Bông" && c.ux27.saved.val === "Nhà Bin và Bông" && c.ux27.saved.server && c.ux27.saved.who === "Nhà Bin và Bông"
      && c.ux27.saved.area === "Khu phụ huynh | Nhà Bin và Bông" && c.ux27.cleared.head && c.ux27.cleared.server && c.ux27.cleared.who === "Chọn hồ sơ của bạn." && c.ux27.cleared.enter === "span,b" && c.ux27.back,
    "UX27 (X83, K4): Cài đặt không còn thẻ Thông tin chung (không sửa tên gia đình, năm học ở đây); dòng Tài khoản không có tên đăng nhập; lời ở Hồ sơ con “…giữ kín mật khẩu đăng nhập.”":
      !c.ux2.settings.info && c.ux2.settings.acct === "Tên gia đình, mật khẩu, mã mở nhanh, đăng xuất khỏi máy này"
      && c.ux2.settings.pin === "Mã PIN 4 số giúp anh em không vào nhầm hồ sơ của nhau. Đây không phải mật khẩu: muốn giữ dữ liệu an toàn thì giữ kín mật khẩu đăng nhập.",
    "UX27 (X83): Lịch thi (khu phụ huynh, tab Lịch thi của con) ghi “Năm học 2026–2027” theo lịch mặc định, không theo năm học lưu trên máy chủ":
      !!c.ux27.year && /^Năm học 2026–2027\. Kì thi “Dự kiến”/.test(c.ux27.year.line) && c.ux27.year.stored === "2025–2026"
      && c.ux27.kidYear === "Lịch thi lớp 4 | Năm học 2026–2027. Ngày dự kiến sẽ đổi khi trường báo lịch.",
    "L60: con lớp 9 đóng trang khi đang tự chấm đề thi thử, mở lại vẫn “Chấm tiếp” được; lưu xong máy chủ nhận đúng một kết quả":
      c.l60.head === "Chấm bài: Bài 2 (1 điểm) · 2/7 bài" && c.l60.before === 0 && c.l60.today === "Bạn đã nộp bài, còn 6/7 bài chưa chấm. | Chấm tiếp còn 6 bài"
      && c.l60.again === `${c.l60.head} | ${c.l60.total}` && c.l60.none === 0 && c.l60.sent && c.l60.rows.join("|") === "toan9-vao10-de1,self,40,40,true" && !c.l60.left,
    "U1: nút xem mật khẩu, mã PIN, mã mở nhanh (lPass, pwNew, pwNew2, pwIn, uPin, pwOld, qcNew, pinIn, outPw, adPass): hiện, ẩn, giữ giá trị và focus; gửi form, xóa hết ô thì ẩn lại": rv.length === 0,
    "hình hải cẩu (22/10/2026): chọn là lưu lên máy chủ (hai-cau-con); đầu trang, thanh trên, ô hồ sơ ở “Ai đang học?” vẽ hình; bộ chọn có 6 hải cẩu có tên đọc":
      !!c.art && c.art.head && c.art.top && c.art.seals === 6 && c.art.server && c.art.tile,
    "360px: không cuộn ngang, nút cao ≥ 44px, chữ ≥ 13px, chữ không đè lên nhau": problems.length === 0,
    "không lỗi trên trang": errs.length === 0
  };
  return { checks, errs: errs.concat(problems, vien.sai, swOut) };
}

(async () => {
  const browser = await chromium.launch();
  let bad = 0;
  for (const scheme of ["light", "dark"]) {
    const { checks, errs } = await run(browser, scheme);
    for (const [k, v] of Object.entries(checks)) { console.log((v ? "ok  " : "FAIL ") + scheme + ": " + k); if (!v) bad++; }
    if (errs.length) console.log(errs);
  }
  // ghép ảnh sáng/tối cạnh nhau để xem nhanh
  const page = await browser.newPage({ viewport: { width: 752, height: 400 }, deviceScaleFactor: 2 });
  const names = [...new Set(fs.readdirSync(OUT).filter((f) => /-light\.png$/.test(f)).map((f) => f.replace("-light.png", "")))].sort();
  for (const n of names) {
    const img = (s) => "data:image/png;base64," + fs.readFileSync(path.join(OUT, `${n}-${s}.png`)).toString("base64"), may = /-1366$/.test(n); // ảnh máy tính: sáng trên, tối dưới
    await page.setContent(`<body style="margin:0;display:flex;gap:16px;padding:8px;background:#888;align-items:flex-start;flex-direction:${may ? "column" : "row"}"><img src="${img("light")}" width="${may ? 736 : 360}"><img src="${img("dark")}" width="${may ? 736 : 360}"></body>`);
    await page.screenshot({ path: path.join(OUT, `${n}.jpg`), fullPage: true, type: "jpeg", quality: 70 });
  }
  await browser.close();
  if (bad) { console.error("CLOUD E2E FAILED"); process.exitCode = 1; } else console.log("CLOUD E2E OK");
})();
