/* Đo viền focus và viền ô nhập so với nền ngay sau nó (Phiên UI3b, UI3c, UI3d; X92, X93, X105, X107 của docs/CAI-TIEN-UX-4X.md; WCAG 2.2, tiêu
   chí 1.4.11, 2.4.7, 2.4.13: từ 3:1), và chỗ đang focus có bị thanh dính che không (UI3d; X106; tiêu chí 2.4.11). Dùng chung cho tests/e2e.js
   (bước "focus ring and field borders (UI3b)") và tests/supabase/cloud-e2e.js.
   quetVien(p, { khung, ten, say, so }) bấm Tab đi hết một vòng các nút, link, ô nhập của trang p, hoặc của khung bài ôn (khung: Frame). Ở mỗi chỗ
   dừng, phần tử được cuộn vào giữa màn hình rồi mới đo, để không cạnh nào nằm dưới thanh trên, thanh tab hay ngoài màn hình:
   - Viền focus: :focus-visible, nét liền 3px, cách 2px. Dòng chạm mép khung có overflow (viền cách 2px thì bị cắt) vẽ viền vào trong, cách -3px. Logo
     của bốn bài ôn (button.brand) có vùng bấm rộng hơn chữ 7px mỗi phía: viền cách -5px, tức là cách chữ 2px. Viền vẽ vào trong thì không đè lên
     chữ, hình của phần tử.
   - Phải thấy đủ bốn cạnh. Cạnh bị khung cắt: có phần nào của nét nằm ngoài mép trong của khung (chừa 16px ở mỗi góc, vì khung bo góc). Cắt cả
     bốn cạnh ghi vào so.kin, một đến ba cạnh ghi vào so.phan; chỗ nào cũng là lỗi.
   - Mỗi cạnh đo ở năm chỗ, mỗi chỗ ba độ sâu của nét: ít nhất 2px của nét phải hiện và từ 3:1 với nền nằm ngay dưới nét, kể cả độ mờ của phần
     tử, của khối chứa nó. Nền là màu viền của khối khi nét nằm trên viền đó (vạch màu của khung đoạn đọc). Cạnh bị khối khác che, hay nằm trên
     khối khác mà không đủ 3:1, ghi vào so.khuat; cũng là lỗi.
   - Viền ô nhập (input có viền, select, textarea đang hiện; không tính ô đánh dấu, ô chọn file, #pinIn ẩn khỏi mắt): từ 3:1 với nền ngoài ô và với
     nền của chính ô. Ô điền .blank chỉ có viền dưới thì đo viền dưới.
   - Mỗi loại phần tử (thẻ, lớp, khối chứa, cặp màu) gặp lần đầu thì đọc điểm ảnh trên ảnh chụp ở cả bốn cạnh: viền phải có thật ở đó.
   vienO(khung, { ten, say, so }) chỉ đo viền các ô nhập đang hiện, không bấm Tab (cloud-e2e.js gọi ở mỗi ảnh).
   quetChe(p, { khung, ten, say, so }) đi như người dùng bàn phím: Tab từ đầu trang tới hết, rồi Shift+Tab từ cuối trang (đã cuộn tới cuối) về đầu,
   để trình duyệt tự cuộn. Mỗi chỗ dừng phải thấy trọn, cả viền focus, giữa thanh trên (.top) và thanh tab (#tabbar; không có thì đáy màn hình);
   khung bài ôn: thanh trên của bài, đáy khung. Ô ngày, ô giờ: mỗi ô con là một chỗ dừng. Bỏ các nút nằm trong hai thanh. Phần tử cao hơn khoảng đó thì chỉ cần thấy từ một nửa khoảng. Ô viết
   nhiều dòng thò xuống dưới đáy màn hình không tính: trình duyệt chỉ cuộn tới con trỏ, không có gì che. Hai lượt phải qua cùng các chỗ dừng.
   Trả về { toi, lui }, mỗi lượt { n, kin, phan }: số chỗ dừng, số chỗ khuất hẳn, khuất một phần (cả khi chỉ khuất viền focus).
   Chỗ sai gọi say(chữ). so (soVien()) cộng dồn qua nhiều màn: cap "<màu viền> trên <màu nền>" → { cr, n, anh } (anh: số lần điểm ảnh đúng cả hai
   màu), the: các loại thẻ đã tới bằng Tab, n: số điểm dừng, o: số ô nhập đã đo, trong: loại dòng có viền vẽ vào trong → số chỗ, loai: các loại
   phần tử đã đọc điểm ảnh; kin, phan, khuat như trên; che: { n, kin, phan } của quetChe, cả hai lượt. */
"use strict";

// chạy trong trang hoặc trong khung: viec "focus" (phần tử đang giữ focus), "anh" (các điểm ảnh để đọc lại viền đó), "o-nhap" (mọi ô nhập đang hiện)
// hoặc "che" (phần tử đang giữ focus có nằm sau thanh dính không; không cuộn gì thêm)
const trongTrang = (viec) => {
  const mau = (v) => { const m = /rgba?\(([^)]*)\)/.exec(v || ""); if (!m) return null; const n = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat); return { c: n.slice(0, 3), a: n.length > 3 ? n[3] : 1 }; };
  const tron = (c, a, nen) => c.map((v, i) => a * v + (1 - a) * nen[i]);
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const chua = (d, [x, y]) => [...d.getClientRects()].some((r) => x >= r.left && x < r.right && y >= r.top && y < r.bottom);
  // màu viền của khối e tại điểm đó, null khi điểm không nằm trên cạnh nào có viền
  const vienTai = (e, [x, y]) => { const s = getComputedStyle(e), b = e.getBoundingClientRect(), k = [["Top", y - b.top], ["Right", b.right - x], ["Bottom", b.bottom - y], ["Left", x - b.left]].find(([c, d]) => d < parseFloat(s[`border${c}Width`]) && s[`border${c}Style`] !== "none"); return k ? mau(s[`border${k[0]}Color`]) : null; };
  // nền sau một phần tử; có điểm A thì chỉ tính khối phủ tới điểm đó (con có thể nằm lấn ra ngoài khối chứa nó), viền của khối nằm trên nền của nó.
  // Nền của body phủ cả trang
  const nen = (el, A) => { const l = [];
    for (let e = el; e && !(l.length && l[l.length - 1].a === 1); e = e.parentElement) { if (A && !/^(BODY|HTML)$/.test(e.tagName) && !chua(e, A)) continue;
      const v = A && vienTai(e, A), x = mau(getComputedStyle(e).backgroundColor); if (v && v.a > 0) l.push(v); if (x && x.a > 0 && !(v && v.a === 1)) l.push(x); }
    return l.reverse().reduce((b, x) => tron(x.c, x.a, b), [255, 255, 255]); };
  const mo = (el) => { let a = 1; for (let e = el; e; e = e.parentElement) a *= +getComputedStyle(e).opacity; return a; };
  const ten = (e) => `<${e.tagName.toLowerCase()}${e.id ? " #" + e.id : ""}${typeof e.className === "string" && e.className.trim() ? " ." + e.className.trim().split(/\s+/).join(".") : ""}> "${(e.getAttribute("aria-label") || e.textContent || e.placeholder || "").trim().replace(/\s+/g, " ").slice(0, 28)}"`;
  // viền của một ô nhập: các cạnh có viền, so với nền ngoài ô (ngoai) và nền của ô (trong); null: không phải ô nhập có viền
  const oNhap = (e) => {
    if (!e.matches("input,select,textarea") || /^(checkbox|radio|file|hidden|range)$/.test(e.type) || !e.getClientRects().length || e.getBoundingClientRect().width <= 2) return null;
    const s = getComputedStyle(e), out = nen(e.parentElement), me = nen(e), a = mo(e), canh = ["Top", "Right", "Bottom", "Left"].filter((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== "none");
    const v = canh.map((k) => { const c = mau(s[`border${k}Color`]), m = tron(c.c, c.a * a, out); return { mau: m, ngoai: cr(m, out), trong: cr(m, me) }; }).sort((x, y) => Math.min(x.ngoai, x.trong) - Math.min(y.ngoai, y.trong))[0];
    return { ten: ten(e), canh: canh.length, mau: v ? hex(v.mau) : "", nen: hex(out), nenO: hex(me), ngoai: v ? v.ngoai : 0, trong: v ? v.trong : 0 };
  };
  if (viec === "o-nhap") return [...document.querySelectorAll("input,select,textarea")].map(oNhap).filter(Boolean);
  const e = document.activeElement;
  if (!e || e === document.body || e.tagName === "IFRAME" || !document.hasFocus()) return null;
  const ds = (window.__vien = window.__vien || new WeakMap()); if (!ds.has(e)) ds.set(e, (window.__vienN = (window.__vienN || 0) + 1));
  const lop = (x) => [x.tagName.toLowerCase(), ...x.classList].join(".");
  const goi = { id: ds.get(e), ten: ten(e), the: e.tagName, loai: `${lop(e)} trong ${lop(e.parentElement)}`, an: e.getBoundingClientRect().width <= 2 };
  if (goi.an) return goi;
  if (viec === "che") {
    const [T, D] = [".top", "#tabbar"].map((x) => document.querySelector(x)).map((x) => (x && x.getClientRects().length ? x : null));
    if ((T && T.contains(e)) || (D && D.contains(e))) return Object.assign(goi, { an: true });
    const r = e.getBoundingClientRect(), s = getComputedStyle(e), le = Math.max(0, parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset));
    const tren = T ? T.getBoundingClientRect().bottom : 0, duoi = D ? D.getBoundingClientRect().top : innerHeight, hien = Math.min(r.bottom, duoi) - Math.max(r.top, tren);
    const mat = [tren - (r.top - le), !D && e.tagName === "TEXTAREA" ? 0 : r.bottom + le - duoi], cao = r.height + 2 * le > duoi - tren;
    return Object.assign(goi, { khuat: hien < 1 ? "kin" : (cao ? hien < (duoi - tren) / 2 : Math.max(...mat) > 0.5) ? "phan" : "", sau: mat[0] > mat[1] ? "thanh trên" : D ? "thanh tab" : "đáy màn hình", mat: Math.round(Math.max(...mat)) });
  }
  e.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
  const s = getComputedStyle(e), c = mau(s.outlineColor), w = parseFloat(s.outlineWidth), cach = parseFloat(s.outlineOffset), a = mo(e), ve = (n) => tron(c.c, c.a * a, n);
  const CANH = ["trên", "phải", "dưới", "trái"], CHO = [0, 0.25, 0.5, 0.75, 1], SAU = [w / 6, w / 2, (5 * w) / 6];
  // điểm cách mép cạnh k của phần tử d px ra ngoài (âm: vào trong), ở phần f của cạnh, chừa góc (nét cong theo góc bo: nút bo tròn hết thì hai cạnh
  // bên chỉ còn điểm giữa); link xuống dòng: lấy dòng ngoài cùng về phía đó
  const bo = Math.max(...["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map((g) => parseFloat(s[`border${g}Radius`]) || 0));
  const diem = (k, d, f) => {
    const r = [...e.getClientRects()].reduce((m, x) => ([m.top - x.top, x.right - m.right, x.bottom - m.bottom, m.left - x.left][k] > 0 ? x : m));
    const dai = k % 2 ? r.height : r.width, le = Math.max(Math.min(16, dai / 4), Math.min(bo, r.width / 2, r.height / 2)), u = (k % 2 ? r.top : r.left) + le + f * (dai - 2 * le);
    return [[u, r.top - d], [r.right + d, u], [u, r.bottom + d], [r.left - d, u]][k];
  };
  // phần tử trên cùng tại một điểm; elementsFromPoint xét cả ô 1px chứa điểm đó, nên bỏ phần tử mà điểm nằm ngoài hình của nó. null: ngoài màn hình
  const tai = ([x, y]) => (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight ? null
    : document.elementsFromPoint(Math.floor(x), Math.floor(y)).find((d) => chua(d, [x, y])) || document.body);
  const coNen = (x) => { const q = getComputedStyle(x), m = mau(q.backgroundColor); return (m && m.a > 0) || q.backgroundImage !== "none"; };
  // d có vẽ đè lên viền không. Viền nằm trên khối chứa phần tử và mọi khối thường; nằm dưới phần tử định vị (thanh dính, lớp phủ), và trong flex, grid
  // thì dưới cả phần tử đứng sau, vì mỗi phần tử con của flex, grid được vẽ trọn từng cái một
  const che = (d, A) => {
    if (d.contains(e)) return false;
    for (let p = d, dac = false; ; p = p.parentElement) {
      dac = dac || (coNen(p) && chua(p, A));
      if (dac && getComputedStyle(p).position !== "static") return true;
      if (p.parentElement.contains(e)) return dac && !e.contains(p) && /flex|grid/.test(getComputedStyle(p.parentElement).display) && !!(e.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING);
    }
  };
  // nét viền tại một điểm: màu, nền ngay dưới nét, tương phản (0: không thấy); khac: khối khác nằm ở đó (không chứa phần tử, không thuộc phần tử)
  const net = (A) => {
    const d = tai(A); if (!d) return { cr: 0 };
    let k = d; while (!(coNen(k) && chua(k, A)) && k.parentElement) k = k.parentElement;
    const khac = d.contains(e) || e.contains(d) || k.contains(e) ? "" : `<${k.tagName.toLowerCase()}${k.id ? " #" + k.id : ""}${k.classList.length ? " ." + [...k.classList].join(".") : ""}>`;
    if (che(d, A)) return { cr: 0, khac };
    const n = nen(d, A); return { cr: cr(ve(n), n), mau: hex(ve(n)), nen: hex(n), khac };
  };
  if (viec === "anh") { // [x, y, màu phải có, cặp màu, cạnh, là điểm trên viền]: viền ở năm chỗ mỗi cạnh, nền cạnh viền; ô nhập thêm viền trái của ô
    const l = [], r = e.getBoundingClientRect(), o = oNhap(e), b = parseFloat(s.borderLeftWidth);
    CANH.forEach((canh, k) => CHO.forEach((f) => {
      const A = diem(k, cach + w / 2, f), B = diem(k, cach < 0 ? cach - 1.5 : cach + w + 1.5, f), x = net(A), D = tai(B); if (!x.cr) return;
      l.push([...A, x.mau, `${x.mau} trên ${x.nen}`, canh, true]); if (D && D.contains(e) && hex(nen(D, B)) === x.nen) l.push([...B, x.nen, `${x.mau} trên ${x.nen}`, canh]);
    }));
    if (o && b > 0) l.push([r.left + b / 2, Math.min(Math.max(r.top + r.height / 2, r.top + 14), innerHeight - 8), o.mau, `ô nhập ${o.mau} trên ${o.nen}`, "viền ô"]);
    return l;
  }
  // mép trong của các khung overflow chứa phần tử [trên, phải, dưới, trái]: phần viền nằm ngoài mép đó bị cắt
  const khung = [];
  for (let p = e.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
    const q = getComputedStyle(p), b = p.getBoundingClientRect(), v = (x) => parseFloat(q[`border${x}Width`]), X = q.overflowX !== "visible", Y = q.overflowY !== "visible";
    if (X || Y) khung.push([Y ? b.top + v("Top") : -1e6, X ? b.right - v("Right") : 1e6, Y ? b.bottom - v("Bottom") : 1e6, X ? b.left + v("Left") : -1e6]);
  }
  const biCat = (o) => CANH.filter((_, k) => CHO.some((f) => SAU.some((t) => { const [x, y] = diem(k, o + t, f); return khung.some(([T, P, D, L]) => y < T || x > P || y > D || x < L); })));
  const cat = biCat(cach), muon = biCat(2).length ? -3 : e.matches("button.brand") ? -5 : 2;
  // viền vẽ vào trong: có chữ, hình, nút nào của dòng nằm dưới nét không
  let de = false;
  if (cach < 0) {
    const b = e.getBoundingClientRect(), l = [...e.querySelectorAll("img,svg,button,input,.btn")].flatMap((x) => [...x.getClientRects()]), g = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let t; (t = g.nextNode()); ) {
      const q = document.createRange(), P = t.parentElement.getBoundingClientRect(); q.selectNodeContents(t); if (!t.data.trim() || P.width <= 2) continue; // chữ .sr: ẩn khỏi mắt
      for (const x of q.getClientRects()) l.push({ left: Math.max(x.left, P.left), right: Math.min(x.right, P.right), top: Math.max(x.top, P.top), bottom: Math.min(x.bottom, P.bottom) });
    }
    de = l.some((x) => x.right > x.left && x.bottom > x.top && (x.left < b.left - cach || x.right > b.right + cach || x.top < b.top - cach || x.bottom > b.bottom + cach));
  }
  // mỗi cạnh: ở mỗi chỗ lấy độ sâu tốt thứ hai trong ba (2px của nét), rồi lấy chỗ kém nhất. Phần tử cao hơn màn hình thì cuộn tới từng chỗ
  let ghim = false; for (let p = e; p; p = p.parentElement) if (/fixed|sticky/.test(getComputedStyle(p).position)) ghim = true;
  const phia = CANH.map((canh, k) => Object.assign({ canh }, CHO.map((f) => {
    const y = diem(k, cach + w / 2, f)[1]; if (!ghim && (y < 90 || y > innerHeight - 100)) scrollBy({ top: y - innerHeight / 2, behavior: "instant" });
    return SAU.map((t) => net(diem(k, cach + t, f))).sort((x, y) => y.cr - x.cr)[1];
  }).sort((x, y) => x.cr - y.cr)[0]));
  return Object.assign(goi, { hien: e.matches(":focus-visible"), kieu: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineOffset}`, muon: `solid 3px ${muon}px`, cach, cat, de, phia, o: oNhap(e) });
};
// điểm ảnh của ảnh chụp (PNG, base64) tại các toạ độ CSS, đọc bằng canvas trong trang
const diemAnh = ({ png, pts, dpr }) => new Promise((ok) => { const img = new Image(); img.onload = () => { const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height; const g = cv.getContext("2d"); g.drawImage(img, 0, 0);
  ok(pts.map(([x, y]) => [...g.getImageData(Math.floor(x * dpr), Math.floor(y * dpr), 1, 1).data].slice(0, 3))); }; img.src = "data:image/png;base64," + png; });
const kenh = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), gan = (px, h, lech = 3) => px.every((v, i) => Math.abs(v - kenh(h)[i]) <= lech);
const soCr = (x) => x.toFixed(2).replace(".", ",");

const soVien = () => ({ cap: new Map(), the: new Set(), n: 0, o: 0, kin: [], phan: [], khuat: [], trong: new Map(), loai: new Set(), che: { n: 0, kin: 0, phan: 0 } });
const ghi = (so, k, cr) => { const x = so.cap.get(k) || so.cap.set(k, { cr, n: 0, anh: 0 }).get(k); x.n++; x.cr = Math.min(x.cr, cr); return x; };
async function vienO(khung, { ten, say, so = soVien() }) {
  for (const x of await khung.evaluate(trongTrang, "o-nhap")) {
    so.o++; if (!x.canh) { say(`${ten}: ô nhập ${x.ten} không có viền`); continue; }
    ghi(so, `ô nhập ${x.mau} trên ${x.nen}`, x.ngoai);
    if (x.ngoai < 3 || x.trong < 3) say(`${ten}: viền ô nhập ${x.ten} ${x.mau} chỉ ${soCr(x.ngoai)}:1 với nền ngoài ${x.nen}, ${soCr(x.trong)}:1 với nền ô ${x.nenO}`);
  }
}
// đọc điểm ảnh quanh phần tử đang giữ focus trên ảnh chụp; trả về các cạnh mà ảnh không có viền ở đó. Bóng đổ của nút bên cạnh làm nét sẫm đi một chút
// nên viền được lệch tới 24 mỗi kênh; chữ đứng sát phần tử có khi nằm trên nét ở một chỗ (dấu chấm sau ô điền), nên mỗi cạnh được sai một trong năm
// chỗ. Cặp màu chỉ ghi anh khi có một cạnh mà cả viền lẫn nền đều đúng màu đã tính (lệch không quá 3)
async function docAnh(p, khung, so) {
  const l = (await khung.evaluate(trongTrang, "anh")) || [];
  // toạ độ trong khung bài ôn: cộng thêm chỗ của khung trên trang
  const [gx, gy] = khung === p ? [0, 0] : await (await khung.frameElement()).evaluate((f) => { const b = f.getBoundingClientRect(); return [b.left + f.clientLeft, b.top + f.clientTop]; });
  const px = await p.evaluate(diemAnh, { png: (await p.screenshot()).toString("base64"), pts: l.map(([x, y]) => [x + gx, y + gy]), dpr: await p.evaluate(() => devicePixelRatio) });
  const sai = [];
  for (const canh of new Set(l.map((x) => x[4]))) {
    const i = l.map((x, i) => i).filter((i) => l[i][4] === canh);
    if (i.every((i) => gan(px[i], l[i][2]))) for (const k of new Set(i.map((i) => l[i][3]))) if (so.cap.has(k)) so.cap.get(k).anh++;
    if (i.filter((i) => l[i][5] && !gan(px[i], l[i][2], 24)).length > 1) sai.push(canh);
  }
  return l.length ? sai : ["nào"];
}
async function quetVien(p, { khung = p, ten, say, so = soVien(), toiDa = 700 }) {
  await vienO(khung, { ten, say, so });
  await khung.evaluate(() => { if (document.activeElement) document.activeElement.blur(); scrollTo(0, 0); });
  let dau = 0, truoc = 0, lap = 0, ngoai = 0, n = 0, du = false;
  for (let i = 0; i < toiDa; i++) {
    await p.keyboard.press("Tab");
    const r = await khung.evaluate(trongTrang, "focus");
    if (!r) { if (++ngoai > 12) break; continue; } // đang ở body, ở phần app ngoài khung
    ngoai = 0;
    if (r.id === truoc) { if (++lap > 8) break; continue; } // ô ngày, ô giờ: nhiều điểm dừng trong một ô
    if (r.id === dau) { du = true; break; } // đủ một vòng
    dau = dau || r.id; truoc = r.id; lap = 0;
    if (r.an) continue; // #pinIn: ẩn khỏi mắt, hàng chấm và bàn phím thay cho nó
    n++; so.n++; so.the.add(r.the);
    const la = `${ten}: viền focus của ${r.ten}`;
    if (r.cat.length) { (r.cat.length === 4 ? so.kin : so.phan).push(`${ten}: ${r.ten} · ${r.cat.join(", ")}`); say(`${la} bị khung cắt ${r.cat.length === 4 ? "cả bốn cạnh" : "cạnh " + r.cat.join(", ")}`); }
    if (!r.hien || (r.kieu !== r.muon && !r.cat.length)) say(`${la} là "${r.kieu}"${r.kieu === r.muon ? "" : `, phải là "${r.muon}"`}${r.hien ? "" : ", không có :focus-visible"}`);
    if (r.cach < 0) so.trong.set(r.loai, (so.trong.get(r.loai) || 0) + 1);
    if (r.de) say(`${la} vẽ vào trong, đè lên chữ hay hình của phần tử`);
    for (const x of r.phia.filter((x) => !r.cat.includes(x.canh))) {
      if (x.khac && x.cr < 3) { const k = `${ten}: ${r.ten} · cạnh ${x.canh} ${x.cr ? `chỉ ${soCr(x.cr)}:1 trên ${x.khac}` : `bị ${x.khac} che`}`; so.khuat.push(k); say("viền focus của " + k); continue; }
      if (!x.cr) { say(`${la} không thấy cạnh ${x.canh}`); continue; }
      ghi(so, `${x.mau} trên ${x.nen}`, x.cr);
      if (x.cr < 3) say(`${la} ${x.mau} chỉ ${soCr(x.cr)}:1 với nền ${x.nen} ở cạnh ${x.canh}`);
    }
    const loai = [r.loai, r.kieu, ...r.phia.map((x) => `${x.mau} ${x.nen}`), r.o ? r.o.mau + r.o.nen : ""].join("|");
    if (r.cat.length || so.loai.has(loai)) continue;
    so.loai.add(loai);
    let sai = []; for (let lan = 0; lan < 3 && (!lan || sai.length); lan++) { if (lan) await p.waitForTimeout(100); sai = await docAnh(p, khung, so); } // trang vừa vẽ lại: chụp lại
    if (sai.length) say(`${la}: trên ảnh chụp không có viền ở cạnh ${sai.join(", ")}`);
  }
  if (!du) say(`${ten}: bấm Tab chưa đi hết một vòng (${n} chỗ dừng)`);
  return n;
}
async function quetChe(p, { khung = p, ten, say, so = soVien(), toiDa = 700 }) {
  const kq = {}, qua = [];
  for (const [luot, phim] of [["toi", "Tab"], ["lui", "Shift+Tab"]]) {
    const k = (kq[luot] = { n: 0, kin: 0, phan: 0 }), da = new Map(); qua.push(da);
    // chỗ bắt đầu của phím Tab: một phần tử tạm ở đầu hay cuối trang, bỏ đi ngay; trang cuộn tới đó
    await khung.evaluate((lui) => { const x = document.createElement("span"); x.tabIndex = -1; document.body[lui ? "append" : "prepend"](x); x.focus({ preventScroll: true }); x.remove(); scrollTo({ top: lui ? document.documentElement.scrollHeight : 0, behavior: "instant" }); }, luot === "lui");
    for (let i = 0, truoc = 0, lap = 0; i < toiDa; i++) {
      await p.keyboard.press(phim);
      const r = await khung.evaluate(trongTrang, "che");
      if (!r) break; // hết trang, hết khung
      if (r.id === truoc) { if (++lap > 8) break; } // ô ngày, ô giờ: nhiều ô con trong một ô, ô con nào cũng đo
      else { if (da.has(r.id)) break; da.set(r.id, r.ten); truoc = r.id; lap = 0; } // gặp lại chỗ cũ: đủ một vòng
      if (r.an) continue; // nút trong hai thanh, #pinIn
      k.n++; if (!r.khuat) continue;
      k[r.khuat]++; say(`${ten}, ${phim}: ${r.ten} khuất ${r.khuat === "kin" ? "hẳn" : r.mat + "px (tính cả viền focus)"} sau ${r.sau}`);
    }
    for (const x of ["n", "kin", "phan"]) so.che[x] += k[x];
  }
  await khung.evaluate(() => { window.focus(); scrollTo({ top: 0, behavior: "instant" }); }); // đi hết trang thì phím Tab đã ra ngoài trang: trả focus về trang
  const lech = [0, 1].flatMap((i) => [...qua[i]].filter(([id]) => !qua[1 - i].has(id)).map((x) => x[1]));
  if (!qua[0].size || lech.length) say(`${ten}: Tab, Shift+Tab không qua cùng các chỗ dừng (${kq.toi.n}, ${kq.lui.n})${lech.length ? ": " + lech.slice(0, 5).join("; ") : ""}`);
  return kq;
}
// các cặp màu đã gặp, xếp theo tương phản tăng dần, để in ra nhật ký
const bangVien = (so) => [...so.cap].sort((a, b) => a[1].cr - b[1].cr).map(([k, x]) => `${k} ${soCr(x.cr)}:1 (${x.n}${x.anh ? "" : ", chưa đọc điểm ảnh"})`);

module.exports = { quetVien, quetChe, vienO, soVien, bangVien };
