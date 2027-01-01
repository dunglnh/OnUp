/* Câu chưa qua phiên rà soát nào (Phiên 9am): danh sách cho các phiên rà soát đợt 2 (nhóm RS* ở mục 7 của docs/KE-HOACH-NOI-DUNG.md).
     node tests/cau-chua-ra.js                      → số câu chưa rà của từng khối
     node tests/cau-chua-ra.js <khối>               → số câu chưa rà của từng môn, từng kì
     node tests/cau-chua-ra.js <khối> [kì] [môn]    → danh sách câu (mã câu, mức, dạng, chủ đề, đề bài, đáp án) rồi số câu
   kì: gk1, ck1, gk2, ck2, vao10, tn; môn: mã môn ở tên file câu hỏi (toan, van, ta, khtn, lsdl…); nhiều kì, nhiều môn ngăn bằng dấu phẩy:
     node tests/cau-chua-ra.js 9 gk2 toan
     node tests/cau-chua-ra.js 6 gk2,ck2 toan,tin,congnghe --day --giai --doan
   --day in đủ chữ (cả lựa chọn sai, điểm từng ý của thang chấm), --giai thêm lời giải, --doan thêm đoạn đọc, --dem chỉ in số câu.
   Câu đã rà là câu có trong dữ liệu ở commit của một phiên rà ghi ở DA_RA (so mã câu Quiz.key: dạng câu, đề bài, các lựa chọn), nên câu sửa đề bài sau phiên
   rà lại là câu chưa rà; sửa lời giải, chủ đề, đáp án của câu điền, câu trả lời bằng số thì không. Không tính đề soạn theo đề của Sở (phiên làm đề nhờ
   một lượt rà độc lập trước khi mở Pull Request) và đề thử nghiệm.
   Dữ liệu cũ lấy bằng git; repo clone nông chưa có commit đó thì tự chạy git fetch --depth 1 origin <mã commit> (cần mạng). */
"use strict";
const { spawnSync } = require("child_process");
const vm = require("vm");
const D = require("./de-chung.js");
const { napQuiz, kiCuaDe, KI_CHU_DE } = require("./nap-de.js");

/* Các phiên rà soát đã xong: khoi, ma (mã commit đủ 40 kí tự; dữ liệu của khối ở commit đó coi như đã rà), phien; ki, mon: chỉ các kì, các môn phiên đó rà
   (bỏ trống: cả khối). Phiên rà soát đợt 2 làm xong thì thêm một dòng: ma là commit cuối có sửa đề của phiên (git rev-parse HEAD trước khi ghi tài liệu). */
const DA_RA = [
  { khoi: 9, ma: "3da8442fffbddce03408a0c65259147f71c4596c", phien: "RS9 (PR #258)" },
  { khoi: 12, ma: "8161d8a81e339b51db7eca80d25419d6736e0f64", phien: "RS12 (PR #334)" },
  { khoi: 5, ma: "0c469cf4dce61c09539922d46d4d9a6d0c87aef1", phien: "RS5 (PR #344)" },
  { khoi: 7, ma: "2f8c95bc558c5399e3da47d51f702a976d1e55fd", phien: "RS7 (PR #414)" },
  { khoi: 8, ma: "449b845c969e4b08e6295fcce4a812fd127cd1d7", phien: "RS8 (PR #439)" },
  { khoi: 10, ma: "0961e54a940e8a02e907280d2f9f2c8d82ba3223", phien: "RS10 (PR #474)" },
  { khoi: 11, ma: "327df23493d564594cddcad34b946f2c5ee86398", phien: "RS11 (PR #493)" },
  { khoi: 6, ma: "7209d1afaced51116794b324b08cfac73a0f1dc7", phien: "RS6-1 (PR #593)", mon: ["toan", "tin", "congnghe"], ki: ["gk2", "ck2"] },
  { khoi: 6, ma: "824d826e1e14ea0bccfde88e6a167e2cf90d0ec0", phien: "RS6-2 (PR #595)", mon: ["van", "ta", "gdcd"], ki: ["gk2", "ck2"] },
  { khoi: 6, ma: "dcb7d0331e093d973fa2d5f1916d5cedabbda0bf", phien: "RS6-3 (PR #597)", mon: ["khtn", "lsdl"], ki: ["gk2", "ck2"] },
  { khoi: 4, ma: "16631f9e5142b6ddc7f470f6d5886b14c2f440f2", phien: "RS4-1 (PR #598)", mon: ["toan", "tv"], ki: ["gk2", "ck2"] },
  { khoi: 4, ma: "7bfe5c5b8370883004fd68aea2d0748c4a6ba038", phien: "RS4-2 (PR #599)", mon: ["khoahoc", "lsdl", "tin", "congnghe", "ta"], ki: ["ck2"] },
  { khoi: 9, ma: "3c2b570a44c24f5ec8ee288bec911f17f432f80a", phien: "RS9-2 (PR #600)", mon: ["ta", "toan", "van"], ki: ["gk1", "ck1", "gk2", "ck2", "vao10"] },
  { khoi: 9, ma: "59a95042b39d475102c072d974fcd1599c833255", phien: "RS9-3 (PR #601)", mon: ["khtn", "lsdl", "gdcd", "tin", "congnghe"], ki: ["gk1", "ck1", "gk2", "ck2"] },
  { khoi: 5, ma: "ae101703fa4baee0dfa91face154c723553127ff", phien: "RS5-2 (PR #602)", mon: ["toan", "tv", "ta"], ki: ["gk1", "ck1", "gk2", "ck2"] },
  { khoi: 5, ma: "9f05354a42db5d294ffadadd3d6dff3054bc851e", phien: "RS5-3 (PR #603)", mon: ["khoahoc", "lsdl", "tin", "congnghe"], ki: ["ck1", "gk2", "ck2"] },
  { khoi: 12, ma: "6aeba782db2e68d5e3a1ae141053b0dbc5d9cb39", phien: "RS12-2 (PR #604)", mon: ["toan", "van", "ta", "tin", "congnghe"], ki: ["gk1", "ck1", "gk2", "ck2", "tn"] },
  { khoi: 12, ma: "2f4e1505018cedc98576a3c053aec61b3b567f55", phien: "RS12-3 (PR #605)", mon: ["vatli", "hoahoc", "sinhhoc", "lichsu", "diali", "ktpl"], ki: ["gk1", "ck1", "gk2", "ck2", "tn"] },
];

const git = (...a) => spawnSync("git", a, { cwd: D.ROOT, encoding: "utf8", maxBuffer: 256 << 20 });
const dung = (s) => { console.error(s); process.exit(1); };
const monCua = (f) => f.replace(/^\d+-|\.js$/g, "");
// câu hỏi của một khối ở commit ma: [{ id: mã đề, mon, q }]
function cauOCommit(ma, khoi) {
  if (git("cat-file", "-e", ma + "^{commit}").status !== 0 && git("fetch", "--quiet", "--depth", "1", "origin", ma).status !== 0)
    dung(`Chưa có dữ liệu ở commit ${ma} (phiên rà soát của lớp ${khoi}) và không lấy về được: kiểm tra mạng, rồi chạy git fetch --depth 1 origin ${ma}`);
  const files = git("ls-tree", "--name-only", ma, "data/banks/").stdout.split("\n").map((f) => f.split("/").pop()).filter((f) => f.startsWith(khoi + "-"));
  return files.flatMap((f) => {
    const ctx = vm.createContext({ window: {} });
    vm.runInContext(git("show", `${ma}:data/banks/${f}`).stdout, ctx, { filename: f });
    return Object.entries(ctx.window.ONTAP_SEED_QUESTIONS || {}).flatMap(([id, d]) => (d.questions || []).map((q) => ({ id, mon: monCua(f), q })));
  });
}
// mã câu đã rà của một khối
function daRa(khoi, Quiz) {
  const ra = new Set();
  DA_RA.filter((r) => r.khoi === khoi).forEach((r) => cauOCommit(r.ma, khoi).filter((e) => (!r.ki || r.ki.includes(kiCuaDe(e.id))) && (!r.mon || r.mon.includes(e.mon))).forEach((e) => ra.add(Quiz.key(e.q))));
  return ra;
}
const boQua = (b) => b.subject === "Thử nghiệm" || D.soatTenSo(b) !== null; // đề không thuộc các phiên rà soát
// { cau: câu của khối (không gồm đề bỏ qua), chua: câu chưa rà, ngoai: số câu của đề bỏ qua }
function xetKhoi(khoi, Quiz) {
  const cau = D.cacCau().filter((e) => e.b.grade === khoi), ra = daRa(khoi, Quiz), tinh = cau.filter((e) => !boQua(e.b));
  return { cau: tinh, chua: tinh.filter((e) => !ra.has(Quiz.key(e.q))), ngoai: cau.length - tinh.length };
}

function chay(args) {
  const co = (f) => args.includes("--" + f), tham = args.filter((a) => !a.startsWith("--")).flatMap((a) => a.split(",")).filter(Boolean), Quiz = napQuiz();
  const KHOI = [...new Set(D.kho().map((b) => b.grade))].sort((a, b) => a - b), phienCua = (k) => DA_RA.filter((r) => r.khoi === k).map((r) => r.phien + (r.mon ? " " + r.mon.join(", ") : "") + (r.ki ? " " + r.ki.join(", ") : "")).join("; ") || "chưa có phiên rà";
  if (!tham.length) {
    let tong = 0, chua = 0;
    KHOI.forEach((k) => { const x = xetKhoi(k, Quiz); tong += x.cau.length; chua += x.chua.length; console.log(`Lớp ${String(k).padEnd(2)} ${String(x.chua.length).padStart(5)} / ${String(x.cau.length).padStart(5)} câu chưa rà · đã rà: ${phienCua(k)}`); });
    console.log(`Tổng   ${String(chua).padStart(5)} / ${String(tong).padStart(5)} câu chưa rà (không tính đề theo đề của Sở, đề thử nghiệm)`);
    console.log("Xem từng môn: node tests/cau-chua-ra.js <khối>; danh sách câu: node tests/cau-chua-ra.js <khối> [kì] [môn]");
    return;
  }
  const khoi = +tham[0];
  if (!KHOI.includes(khoi)) dung(`Khối “${tham[0]}” không có đề nào. Cách dùng: node tests/cau-chua-ra.js <khối> [kì] [môn] (khối ${KHOI.join(", ")})`);
  const MON = [...new Set(D.kho().filter((b) => b.grade === khoi && !boQua(b)).map((b) => monCua(b.file)))], ki = tham.slice(1).filter((x) => KI_CHU_DE.includes(x)), mon = tham.slice(1).filter((x) => MON.includes(x)), sai = tham.slice(1).filter((x) => !ki.includes(x) && !mon.includes(x));
  if (sai.length) dung(`Lớp ${khoi} không có kì hay môn “${sai.join("”, “")}”. Kì: ${KI_CHU_DE.join(", ")}; môn: ${MON.join(", ")}.`);
  const { cau, chua } = xetKhoi(khoi, Quiz), chon = (ds) => ds.filter((e) => (!ki.length || ki.includes(kiCuaDe(e.b.id))) && (!mon.length || mon.includes(monCua(e.b.file)))), ds = chon(chua), kiCo = KI_CHU_DE.filter((k) => cau.some((e) => kiCuaDe(e.b.id) === k)), daIn = new Set();
  if (tham.length > 1 && !co("dem")) {
    let de = null;
    ds.forEach((e) => {
      if (e.b !== de) { de = e.b; console.log(`\n=== ${de.id} · ${de.title}: ${ds.filter((x) => x.b === de).length} câu chưa rà`); }
      console.log(D.inCau(e, { day: co("day"), giai: co("giai"), doan: co("doan") && daIn, chuDe: true }).join("\n"));
    });
    if (ds.length) console.log("");
  }
  // bảng số câu: môn × kì (chưa rà / tất cả)
  const o = (m, k) => { const f = (d) => d.filter((e) => (!m || monCua(e.b.file) === m) && (!k || kiCuaDe(e.b.id) === k)).length, a = f(chon(cau)); return a ? f(ds) + "/" + a : "–"; };
  const cot = kiCo.filter((k) => !ki.length || ki.includes(k)), hang = MON.filter((m) => !mon.length || mon.includes(m)), dong = (ten, m) => ten.padEnd(10) + cot.map((k) => o(m, k).padStart(10)).join("") + o(m).padStart(12);
  console.log(`Lớp ${khoi}${tham.length > 1 ? " · " + hang.join(", ") + " · " + cot.join(", ") : ""} · đã rà: ${phienCua(khoi)}`);
  if (hang.length > 1 || cot.length > 1) {
    console.log("chưa rà/tất cả:\n" + " ".repeat(10) + cot.map((k) => k.padStart(10)).join("") + "cả các kì".padStart(12));
    hang.forEach((m) => console.log(dong(m, m)));
    if (hang.length > 1) console.log(dong("Tổng"));
  }
  console.log(`${ds.length} câu chưa rà trong ${chon(cau).length} câu` + (tham.length < 2 ? `. Danh sách câu: node tests/cau-chua-ra.js ${khoi} [kì] [môn] [--day] [--giai] [--doan]` : "."));
}
module.exports = { DA_RA, xetKhoi };
if (require.main === module) chay(process.argv.slice(2));
