/* Phạm vi thi cũ của lịch mặc định (L79, Phiên UX31). Máy, tài khoản đã có lịch giữ nguyên chữ `scope` đã chép về; Store._mergeSeedEvents chỉ đổi sang
   chữ mới khi chữ đang có trùng nguyên một bản cũ của lịch mặc định, tức mã băm của nó (Store._scopeKey) có trong bảng SEED_SCOPES_OLD của js/store.js.
   Nên đổi `scope` của một kì trong data/calendar-2026-2027.js thì phải thêm mã của bản cũ vào bảng đó, không thì máy đã có lịch giữ chữ cũ.
     node tests/pham-vi-cu.js         → so bảng với mọi bản của file lịch trong lịch sử git: thiếu thì in các dòng cần ghi (thoát mã 1), đủ thì in PHAM VI OK
     node tests/pham-vi-cu.js --bang  → in cả bảng, để chép vào js/store.js
   Bản sao nông (git clone --depth) không đủ lịch sử: chạy git fetch --unshallow origin trước. tests/kiem-tra-de.js gọi thieu({ gan: true }): chỉ so
   với bản ở origin/main, đủ để nhắc phiên vừa đổi `scope`; không đọc được git thì bỏ qua. */
"use strict";
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, ".."), FILE = "data/calendar-2026-2027.js";
const git = (...a) => { const r = spawnSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 256 << 20 }); return r.status === 0 ? r.stdout : null; };
const lich = (src) => { const w = {}; vm.runInNewContext(src, { window: w }); return w.ONTAP_SEED_EVENTS || []; };
const doc = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const kho = () => { const ctx = vm.createContext({ window: {}, localStorage: null, sessionStorage: null }); vm.runInContext(doc("js/store.js"), ctx, { filename: "js/store.js" }); return ctx.window.Store; };

/* Mọi chữ scope từng có của từng kì: { <mã kì>: [chữ, …] }, bản sớm trước. gan: chỉ bản ở origin/main; không thì mọi commit có đổi file lịch, cả các
   commit gộp của main (log thường bỏ qua commit gộp). null: không đọc được git. */
function cacBan(gan) {
  let ma = ["origin/main"];
  if (!gan) {
    const cac = [["log", "--reverse", "--format=%H", "HEAD", "--", FILE], ["log", "--reverse", "--first-parent", "--format=%H", "HEAD", "--", FILE], ["log", "--reverse", "--first-parent", "--format=%H", "origin/main", "--", FILE]].map((a) => git(...a));
    ma = [...new Set(cac.filter(Boolean).flatMap((s) => s.trim().split("\n")))].filter(Boolean);
  }
  const ra = {};
  let doc1 = 0;
  ma.forEach((h) => {
    const src = git("show", h + ":" + FILE);
    if (src == null) return;
    let evs; try { evs = lich(src); } catch (e) { return; } // commit giữa chừng ghi file hỏng
    doc1++;
    evs.forEach((e) => { const l = (ra[e.id] = ra[e.id] || []), s = e.scope || ""; if (s && !l.includes(s)) l.push(s); });
  });
  return doc1 ? ra : null;
}
/* { thieu: [{ id, ma: [mã còn thiếu], cu: [chữ cũ] }], bang: { <mã kì>: "mã mã …" } }; null khi không đọc được git. Kì đã bỏ khỏi lịch thì không tính. */
function thieu({ gan } = {}) {
  const S = kho(), ban = cacBan(gan), nay = lich(doc(FILE));
  if (!ban) return null;
  const ra = [], bang = {};
  nay.forEach((e) => {
    const cu = (ban[e.id] || []).filter((s) => s !== (e.scope || "")), co = (S._seedScopesOld[e.id] || "").split(" ");
    if (cu.length) bang[e.id] = cu.map(S._scopeKey).join(" ");
    const con = cu.filter((s) => !co.includes(S._scopeKey(s)));
    if (con.length) ra.push({ id: e.id, ma: con.map(S._scopeKey), cu: con });
  });
  return { thieu: ra, bang };
}
module.exports = { thieu, cacBan, kho, lich };

if (require.main === module) {
  const r = thieu();
  if (!r) { console.error("Không đọc được lịch sử git của " + FILE); process.exit(1); }
  if (git("rev-parse", "--is-shallow-repository").trim() === "true") console.log("Bản sao nông: chỉ so các bản đang có; muốn đủ thì chạy git fetch --unshallow origin.");
  if (process.argv.includes("--bang")) { Object.entries(r.bang).forEach(([id, s]) => console.log(`    ${JSON.stringify(id)}: ${JSON.stringify(s)},`)); process.exit(0); }
  if (r.thieu.length) {
    console.log("SEED_SCOPES_OLD của js/store.js còn thiếu:");
    r.thieu.forEach((x) => console.log(`  ${x.id}: thêm ${x.ma.map((m, i) => `${m} (“${x.cu[i].slice(0, 60)}${x.cu[i].length > 60 ? "…" : ""}”)`).join(", ")}`));
    process.exit(1);
  }
  console.log(`PHAM VI OK (${Object.keys(r.bang).length} kì, ${Object.values(r.bang).reduce((a, s) => a + s.split(" ").length, 0)} bản cũ)`);
}
