/* Đo viền focus và viền ô nhập so với nền ngay sau nó (Phiên UI3b; X92, X93 của docs/CAI-TIEN-UX-4X.md; WCAG 2.2, tiêu chí 1.4.11, 2.4.13:
   từ 3:1). Dùng chung cho tests/e2e.js (bước "focus ring and field borders (UI3b)") và tests/supabase/cloud-e2e.js.
   quetVien(p, { khung, ten, say, so }) bấm Tab đi hết một vòng các nút, link, ô nhập của trang p, hoặc của khung bài ôn (khung: Frame):
   - Viền focus: :focus-visible, nét liền 3px, cách 2px; màu viền (kể cả độ mờ của phần tử, của khối chứa nó) từ 3:1 với nền ở bốn cạnh, tức
     nền của phần tử nằm dưới viền tại đó. Cạnh bị khung overflow cắt, bị thanh dính che hay ra ngoài màn hình thì không tính.
   - Viền ô nhập (input có viền, select, textarea đang hiện; không tính ô đánh dấu, ô chọn file, #pinIn ẩn khỏi mắt): từ 3:1 với nền ngoài ô và với
     nền của chính ô. Ô điền .blank chỉ có viền dưới thì đo viền dưới.
   - Mỗi cặp màu viền, màu nền gặp lần đầu thì đọc điểm ảnh trên ảnh chụp: viền và nền phải đúng màu đã tính (lệch không quá 3 mỗi kênh).
   vienO(khung, { ten, say, so }) chỉ đo viền các ô nhập đang hiện, không bấm Tab (cloud-e2e.js gọi ở mỗi ảnh).
   Chỗ sai gọi say(chữ). so (soVien()) cộng dồn qua nhiều màn: cap "<màu viền> trên <màu nền>" → { cr, n, anh }, the: các loại thẻ đã tới bằng
   Tab, n: số điểm dừng, o: số ô nhập đã đo, kin: chỗ viền bị cắt cả bốn cạnh (không thấy viền; ghi ở mục 5 của docs/CAI-TIEN-UX-4X.md). */
"use strict";

// chạy trong trang hoặc trong khung: viec "focus" (phần tử đang giữ focus) hoặc "o-nhap" (mọi ô nhập đang hiện)
const trongTrang = (viec) => {
  const mau = (v) => { const m = /rgba?\(([^)]*)\)/.exec(v || ""); if (!m) return null; const n = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat); return { c: n.slice(0, 3), a: n.length > 3 ? n[3] : 1 }; };
  const tron = (c, a, nen) => c.map((v, i) => a * v + (1 - a) * nen[i]);
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const nen = (el) => { const l = []; for (let e = el; e; e = e.parentElement) { const x = mau(getComputedStyle(e).backgroundColor); if (x && x.a > 0) { l.push(x); if (x.a === 1) break; } } return l.reverse().reduce((b, x) => tron(x.c, x.a, b), [255, 255, 255]); };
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
  const s = getComputedStyle(e), c = mau(s.outlineColor), w = parseFloat(s.outlineWidth), cach = parseFloat(s.outlineOffset), a = mo(e), rs = e.getClientRects(), r = rs[0] || e.getBoundingClientRect();
  const khung = []; for (let p = e.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) { const ps = getComputedStyle(p); if (ps.overflowX !== "visible" || ps.overflowY !== "visible") khung.push(p.getBoundingClientRect()); }
  // cách mép phần tử: giữa viền, và 1,5px ngoài viền (nền ngay sau viền)
  const giua = cach + w / 2, ngoai = cach + w + 1.5, x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
  const phia = [[x0, r.top - giua, x0, r.top - ngoai], [r.right + giua, y0, r.right + ngoai, y0], [x0, r.bottom + giua, x0, r.bottom + ngoai], [r.left - giua, y0, r.left - ngoai, y0]].map(([x, y, X, Y]) => {
    const cat = khung.some((k) => x < k.left || x > k.right || y < k.top || y > k.bottom), trongMan = [[x, y], [X, Y]].every(([i, j]) => i >= 1 && j >= 1 && i <= innerWidth - 1 && j <= innerHeight - 1);
    const d = trongMan && !cat && document.elementFromPoint(x, y), D = trongMan && document.elementFromPoint(X, Y), n = d && d !== e && d.contains(e) ? nen(d) : null, m = n && tron(c.c, c.a * a, n);
    return { cat, vong: [x, y], ngoai: [X, Y], mau: n && hex(m), nen: n && hex(n), cr: n ? cr(m, n) : 0, soAnh: !!n && !!D && D.contains(e) && hex(nen(D)) === hex(n) };
  });
  const o = oNhap(e), ds = (window.__vien = window.__vien || new WeakMap()); if (!ds.has(e)) ds.set(e, (window.__vienN = (window.__vienN || 0) + 1));
  return { id: ds.get(e), ten: ten(e), the: e.tagName, an: r.width <= 2, hien: e.matches(":focus-visible"), kieu: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineOffset}`, dong: rs.length, phia,
    chung: cr(tron(c.c, c.a * a, nen(e.parentElement)), nen(e.parentElement)), o: o && Object.assign(o, { diem: [r.left + parseFloat(s.borderLeftWidth) / 2, Math.min(Math.max(y0, r.top + 14), innerHeight - 8)], trai: parseFloat(s.borderLeftWidth) > 0 }) };
};
// điểm ảnh của ảnh chụp (PNG, base64) tại các toạ độ CSS, đọc bằng canvas trong trang
const diemAnh = ({ png, pts, dpr }) => new Promise((ok) => { const img = new Image(); img.onload = () => { const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height; const g = cv.getContext("2d"); g.drawImage(img, 0, 0);
  ok(pts.map(([x, y]) => [...g.getImageData(Math.floor(x * dpr), Math.floor(y * dpr), 1, 1).data].slice(0, 3))); }; img.src = "data:image/png;base64," + png; });
const kenh = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), gan = (px, h) => px.every((v, i) => Math.abs(v - kenh(h)[i]) <= 3);
const soCr = (x) => x.toFixed(2).replace(".", ",");

const soVien = () => ({ cap: new Map(), the: new Set(), n: 0, o: 0, kin: [] });
const ghi = (so, k, cr) => { const x = so.cap.get(k) || so.cap.set(k, { cr, n: 0, anh: 0 }).get(k); x.n++; x.cr = Math.min(x.cr, cr); return x; };
async function vienO(khung, { ten, say, so = soVien() }) {
  for (const x of await khung.evaluate(trongTrang, "o-nhap")) {
    so.o++; if (!x.canh) { say(`${ten}: ô nhập ${x.ten} không có viền`); continue; }
    ghi(so, `ô nhập ${x.mau} trên ${x.nen}`, x.ngoai);
    if (x.ngoai < 3 || x.trong < 3) say(`${ten}: viền ô nhập ${x.ten} ${x.mau} chỉ ${soCr(x.ngoai)}:1 với nền ngoài ${x.nen}, ${soCr(x.trong)}:1 với nền ô ${x.nenO}`);
  }
}
async function quetVien(p, { khung = p, ten, say, so = soVien(), toiDa = 400 }) {
  await vienO(khung, { ten, say, so });
  await khung.evaluate(() => { if (document.activeElement) document.activeElement.blur(); scrollTo(0, 0); });
  const dpr = await p.evaluate(() => devicePixelRatio);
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
    if (!r.hien || r.kieu !== "solid 3px 2px") say(`${ten}: ${r.ten} viền focus "${r.kieu}"${r.hien ? "" : ", không có :focus-visible"}`);
    if (r.chung < 3) say(`${ten}: viền focus của ${r.ten} chỉ ${soCr(r.chung)}:1 với nền của khối chứa nó`);
    if (r.phia.every((x) => x.cat)) so.kin.push(`${ten}: ${r.ten}`);
    const can = [];
    for (const x of r.phia) {
      if (!x.nen) continue;
      const k = `${x.mau} trên ${x.nen}`, c = ghi(so, k, x.cr);
      if (x.cr < 3) say(`${ten}: viền focus của ${r.ten} ${x.mau} chỉ ${soCr(x.cr)}:1 với nền ${x.nen}`);
      if (!c.anh && x.soAnh && r.dong === 1) can.push([c, x.vong, x.mau], [c, x.ngoai, x.nen]);
    }
    const o = r.o && r.o.trai && so.cap.get(`ô nhập ${r.o.mau} trên ${r.o.nen}`);
    if (!can.length && !(o && !o.anh)) continue;
    // toạ độ trong khung bài ôn: cộng thêm chỗ của khung trên trang
    const [gx, gy] = khung === p ? [0, 0] : await (await khung.frameElement()).evaluate((f) => { const b = f.getBoundingClientRect(); return [b.left + f.clientLeft, b.top + f.clientTop]; });
    const pts = can.map((x) => x[1]).concat(o ? [r.o.diem] : []).map(([x, y]) => [x + gx, y + gy]);
    const px = await p.evaluate(diemAnh, { png: (await p.screenshot()).toString("base64"), pts, dpr });
    for (let j = 0; j < can.length; j += 2) if (gan(px[j], can[j][2]) && gan(px[j + 1], can[j + 1][2])) can[j][0].anh++;
    if (o && gan(px[px.length - 1], r.o.mau)) o.anh++;
  }
  if (!du) say(`${ten}: bấm Tab chưa đi hết một vòng (${n} chỗ dừng)`);
  return n;
}
// các cặp màu đã gặp, xếp theo tương phản tăng dần, để in ra nhật ký
const bangVien = (so) => [...so.cap].sort((a, b) => a[1].cr - b[1].cr).map(([k, x]) => `${k} ${soCr(x.cr)}:1 (${x.n}${x.anh ? "" : ", chưa đọc điểm ảnh"})`);

module.exports = { quetVien, vienO, soVien, bangVien };
