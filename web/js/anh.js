/** Vẽ phiếu tự chấm công, tổng kết năm và lá đơn chưa gửi (1080×1350) bằng Canvas, không cần thư viện. */
import { veHinh } from './hinh.js';

/** Người nhận ảnh gõ địa chỉ này là tự dùng được. */
export const LINK = 'viberace.github.io/ChanViec';
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const DO = '#b3201f', GIAY = '#fffdf5', MUC = '#1d2a24', PHU = '#5a6b62', XANH = '#17614a';

/** Xuống dòng theo bề rộng; từ quá dài thì cắt giữa từ, quá số dòng thì thêm dấu ba chấm. */
export function xuongDong(ctx, text, rong, toiDa = 9) {
  const ds = [];
  let cur = '';
  for (let tu of String(text).split(/\s+/).filter(Boolean)) {
    const thu = cur ? `${cur} ${tu}` : tu;
    if (ctx.measureText(thu).width <= rong) { cur = thu; continue; }
    if (cur) ds.push(cur);
    while (ctx.measureText(tu).width > rong) {
      const kt = [...tu];
      let n = kt.length;
      while (n > 1 && ctx.measureText(kt.slice(0, n).join('')).width > rong) n--;
      ds.push(kt.slice(0, n).join(''));
      tu = kt.slice(n).join('');
      if (!tu) break;
    }
    cur = tu;
  }
  if (cur) ds.push(cur);
  if (ds.length <= toiDa) return ds;
  const giu = ds.slice(0, toiDa);
  let cuoi = [...giu[toiDa - 1]];
  while (cuoi.length > 1 && ctx.measureText(`${cuoi.join('')}…`).width > rong) cuoi = cuoi.slice(0, -1);
  giu[toiDa - 1] = `${cuoi.join('').trimEnd()}…`;
  return giu;
}
function viet(ctx, text, x, y, rong, cao, toiDa) {
  for (const d of xuongDong(ctx, text, rong, toiDa)) { ctx.fillText(d, x, y); y += cao; }
  return y;
}
function khung(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function hop(ctx, x, y, w, h, r) {
  const [a, b] = Array.isArray(r) ? r : [r, r]; // [góc trên, góc dưới]
  ctx.beginPath();
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, a);
  ctx.arcTo(x + w, y + h, x, y + h, b);
  ctx.arcTo(x, y + h, x, y, b);
  ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}

/** Con dấu nghiêng: khung kép, mỗi phần tử của `dong` một dòng. */
function dongDau(ctx, dong, x, y, { mau = DO, co = 38, nghieng = -0.12, nen = null } = {}) {
  const cao = co * 1.26;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(nghieng); ctx.font = `800 ${co}px ${SANS}`;
  const w = Math.max(...dong.map((d) => ctx.measureText(d).width)) + co * 1.7, h = dong.length * cao + co * 1.25;
  if (nen) { ctx.fillStyle = nen; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); }
  ctx.strokeStyle = ctx.fillStyle = mau;
  ctx.lineWidth = 7; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
  ctx.lineWidth = 2; hop(ctx, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 8); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  dong.forEach((d, i) => ctx.fillText(d, 0, (i - (dong.length - 1) / 2) * cao + 2));
  ctx.restore();
}
const W = 1080, H = 1350, L = 116;
/** Tờ giấy trên nền xanh, trả về [canvas, ctx, hàm đặt font]. */
function toGiay() {
  const [c, ctx] = khung(W, H), g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#1d7258'); g.addColorStop(1, '#0d3f31');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = GIAY; hop(ctx, 56, 56, W - 112, H - 112, 14); ctx.fill();
  return [c, ctx, (w, sz) => { ctx.font = `${w} ${sz}px ${SANS}`; }];
}
function chan(ctx, font, trai) {
  ctx.textAlign = 'left'; ctx.fillStyle = PHU; font(600, 26); ctx.fillText(LINK, L, H - 92);
  if (trai) { ctx.textAlign = 'right'; font(500, 24); ctx.fillText(trai, W - L, H - 92); ctx.textAlign = 'left'; }
}

/** Phiếu một ngày hoặc cả năm. @param p { tren, tua, so, duoi, mat, phan, dong: [[nhãn, giá trị]], nhanDanhHieu, danhHieu, dau } */
export function vePhieu(p) {
  const [c, ctx, font] = toGiay();
  ctx.fillStyle = PHU; font(600, 28); ctx.fillText(`PHÒNG NHÂN SỰ TỰ PHONG  ·  ${p.tren}`, L, 146);
  ctx.fillStyle = XANH; font(800, 74); ctx.fillText(p.tua, L, 234);
  veHinh(ctx, p.mat, W - L - 262, 282, 262);
  ctx.fillStyle = MUC; font(800, 172); ctx.fillText(p.so, L - 6, 434);
  ctx.fillStyle = PHU; font(500, 34); ctx.fillText(p.duoi, L, 490);
  ctx.fillStyle = '#dfe8e2'; hop(ctx, L, 544, W - 2 * L, 34, 17); ctx.fill();
  if (p.phan > 0) { ctx.fillStyle = XANH; hop(ctx, L, 544, Math.max(34, (W - 2 * L) * p.phan), 34, 17); ctx.fill(); }
  const buoc = p.dong.length > 5 ? 66 : 78;
  let y = p.dong.length > 5 ? 636 : 652;
  for (const [n, v] of p.dong) {
    ctx.fillStyle = PHU; font(500, 35); ctx.fillText(n, L, y);
    ctx.textAlign = 'right'; ctx.fillStyle = MUC; font(700, 37); ctx.fillText(v, W - L, y); ctx.textAlign = 'left';
    ctx.strokeStyle = '#dfe8e2'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, y + 26); ctx.lineTo(W - L, y + 26); ctx.stroke();
    y += buoc;
  }
  ctx.fillStyle = PHU; font(500, 30); ctx.fillText(p.nhanDanhHieu, L, 1098);
  ctx.fillStyle = MUC; font(800, 44); viet(ctx, p.danhHieu, L, 1152, 470, 52, 2);
  dongDau(ctx, p.dau, W - 306, 1124, { co: 44 });
  chan(ctx, font);
  return c;
}

/**
 * @param d kết quả của `vietDon`; `ngay` chuỗi ngày; `so` dòng "Đơn số …".
 * `phan`: 'giay' là đơn chưa đóng dấu, 'dau' là riêng con dấu trên nền trong, để làm hiệu ứng đóng dấu.
 */
export function veDon(d, ngay, so, phan) {
  if (phan === 'dau') { const [c, ctx] = khung(W, H); dongDau(ctx, d.dau, W - 330, H - 262, { co: 58 }); return c; }
  const [c, ctx, font] = toGiay(), R = W - 2 * L;
  ctx.fillStyle = PHU; font(600, 28); ctx.fillText(so.toUpperCase(), L, 146);
  veHinh(ctx, d.hinh, W - L - 150, 116, 150);
  ctx.fillStyle = XANH; font(800, 80); ctx.fillText('Đơn xin', L, 246); ctx.fillText('nghỉ việc', L, 332);
  ctx.fillStyle = MUC; font(500, 37);
  let y = viet(ctx, 'Kính gửi: Bất cứ ai còn ở lại văn phòng giờ này,', L, 412, R, 52, 2) + 22;
  y = viet(ctx, d.mo, L, y, R, 52, 3) + 22;
  font(700, 39); y = viet(ctx, d.ly, L, y, R, 54, 4) + 22;
  font(500, 37); viet(ctx, d.xin, L, y, R, 52, 3);
  ctx.fillStyle = PHU; font(500, 30); ctx.fillText(ngay, L, H - 300); ctx.fillText('Người làm đơn', L, H - 256);
  ctx.fillStyle = MUC; font(700, 38); viet(ctx, d.ten, L, H - 204, 400, 44, 2);
  if (phan !== 'giay') dongDau(ctx, d.dau, W - 330, H - 262, { co: 58 });
  chan(ctx, font, 'Bản nháp cho vui, không dùng để nộp');
  return c;
}

export async function taoFile(canvas, ten) {
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('Không tạo được ảnh, thử lại giúp nhé.');
  return new File([blob], ten, { type: 'image/png' });
}
