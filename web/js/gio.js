/** Tính giờ làm, tiền công và các mốc được nghỉ. Không có DOM; mọi hàm nhận `now` từ ngoài để thử được. */

export const MAC_DINH = { vao: '08:30', ra: '17:30', nghiTu: '12:00', nghiDen: '13:00', ngay: [1, 2, 3, 4, 5], luong: null, ngayLuong: 5, hienTien: false, le: true, nghiTuNgay: '', nghiDenNgay: '', nghiNgay: '', lamNgay: '' };
const PHUT = 60_000, NGAY = 86_400_000;

export const phut = (s) => { const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(String(s ?? '')); return m ? m[1] * 60 + Number(m[2]) : null; };
const luc = (d, p) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, p);
const cong = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const khoaNgay = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-');

/** "15", "15,5", "15.000.000", "15 triệu" → số đồng. Để trống → null. Không hiểu → NaN. */
export function docLuong(text) {
  const s = String(text ?? '').toLowerCase().replace(/triệu|trieu|tr|đồng|vnđ|vnd|đ|\s/g, '');
  if (!s) return null;
  let n = NaN;
  if (/^\d{1,3}([.,]\d{3}){2,}$/.test(s) || /^\d{6,}$/.test(s)) n = Number(s.replace(/\D/g, ''));
  else if (/^\d{1,4}([.,]\d{1,2})?$/.test(s)) n = Math.round(Number(s.replace(',', '.')) * 1e6);
  return n >= 500_000 && n <= 1e9 ? n : NaN;
}

/** Lỗi trong cài đặt, hoặc '' nếu dùng được. */
export function loiCaiDat(cd) {
  const [v, r, a, b] = [cd.vao, cd.ra, cd.nghiTu, cd.nghiDen].map(phut);
  if (v == null || r == null || a == null || b == null) return 'Nhập đủ giờ theo dạng 08:30.';
  if (r <= v) return 'Giờ về phải sau giờ vào. Trang chưa tính được ca qua đêm.';
  if (b < a || a < v || b > r) return 'Giờ nghỉ trưa phải nằm trong giờ làm. Không nghỉ trưa thì để hai giờ bằng nhau.';
  if (!cd.ngay.length) return 'Chọn ít nhất một ngày đi làm.';
  if (Number.isNaN(cd.luong)) return 'Lương nhập theo triệu, ví dụ 15 hoặc 15,5.';
  if (!!cd.nghiTuNgay !== !!cd.nghiDenNgay || cd.nghiDenNgay < cd.nghiTuNgay) return 'Kỳ nghỉ riêng cần đủ ngày bắt đầu và ngày kết thúc.';
  return '';
}
/** Đọc cài đặt đã lưu; hỏng thì về mặc định. */
export function docCaiDat(text) {
  let t; try { t = JSON.parse(text ?? 'null'); } catch { /* dùng mặc định */ }
  if (!t || typeof t !== 'object') return { ...MAC_DINH };
  const cd = { ...MAC_DINH };
  for (const k of ['vao', 'ra', 'nghiTu', 'nghiDen']) if (phut(t[k]) != null) cd[k] = t[k];
  if (Array.isArray(t.ngay)) cd.ngay = [0, 1, 2, 3, 4, 5, 6].filter((x) => t.ngay.includes(x));
  if (Number.isFinite(t.luong) && t.luong >= 500_000 && t.luong <= 1e9) cd.luong = t.luong;
  if (Number.isInteger(t.ngayLuong) && t.ngayLuong >= 1 && t.ngayLuong <= 31) cd.ngayLuong = t.ngayLuong;
  cd.hienTien = t.hienTien === true;
  cd.le = t.le !== false;
  for (const k of ['nghiTuNgay', 'nghiDenNgay', 'nghiNgay', 'lamNgay']) if (/^\d{4}-\d\d-\d\d$/.test(t[k])) cd[k] = t[k];
  return loiCaiDat(cd) ? { ...MAC_DINH } : cd;
}

// ---------- Ngày lễ ----------

/** Lễ cố định theo dương lịch: [ngày, tên, áp dụng từ năm]. */
const LE_CO_DINH = [['01-01', 'Tết Dương lịch', 0], ['04-30', 'Lễ 30/4', 0], ['05-01', 'Quốc tế Lao động', 0], ['07-27', 'Ngày Tổ quốc tri ân', 2027], ['09-02', 'Quốc khánh', 0], ['11-24', 'Ngày Văn hóa Việt Nam', 2026]];
/** Lễ đổi theo năm, lấy theo lịch nghỉ của công chức: [từ, đến, tên]. Có thêm năm mới thì thêm vào đây. */
const LE_THEO_NAM = [
  ['2026-02-16', '2026-02-20', 'Tết Nguyên đán'], ['2026-04-26', '2026-04-26', 'Giỗ Tổ Hùng Vương'], ['2026-09-01', '2026-09-01', 'Quốc khánh'],
  ['2027-02-04', '2027-02-08', 'Tết Nguyên đán'], ['2027-04-16', '2027-04-16', 'Giỗ Tổ Hùng Vương'], ['2027-09-03', '2027-09-03', 'Quốc khánh'],
];
/** Nghỉ bù: [ngày bù, ngày lễ bị trùng]. Chỉ được bù khi ngày trùng vốn là ngày nghỉ hằng tuần của người đó. */
const LE_BU = [['2026-04-27', '2026-04-26'], ['2027-02-09', '2027-02-07'], ['2027-02-10', '2027-02-06'], ['2027-05-03', '2027-05-01']];
const tenLe = (k) => LE_CO_DINH.find(([n, , tu]) => k.slice(5) === n && Number(k.slice(0, 4)) >= tu)?.[1] ?? LE_THEO_NAM.find(([a, b]) => k >= a && k <= b)?.[2] ?? '';
/** Tên ngày lễ, hoặc '' nếu là ngày thường hay người dùng tắt nghỉ lễ. */
export function ngayLe(cd, d) {
  if (!cd.le) return '';
  const k = khoaNgay(d), bu = LE_BU.find(([n]) => n === k)?.[1];
  return tenLe(k) || (bu && !cd.ngay.includes(new Date(`${bu}T00:00`).getDay()) ? `Nghỉ bù ${tenLe(bu)}` : '');
}
const nghiRieng = (cd, d) => { const k = khoaNgay(d); return !!cd.nghiTuNgay && k >= cd.nghiTuNgay && k <= cd.nghiDenNgay; };

/** Hai nút "Hôm nay tôi nghỉ" và "Hôm nay vẫn làm" thắng mọi lịch khác. */
export function coLam(cd, d) {
  const k = khoaNgay(d);
  if (cd.nghiNgay === k) return false;
  return cd.lamNgay === k || (cd.ngay.includes(d.getDay()) && !ngayLe(cd, d) && !nghiRieng(cd, d));
}
const khoang = (cd) => [[phut(cd.vao), phut(cd.nghiTu)], [phut(cd.nghiDen), phut(cd.ra)]];
export const msMotNgay = (cd) => khoang(cd).reduce((t, [a, b]) => t + (b - a) * PHUT, 0);
/** Số mili giây làm có lương giữa hai thời điểm trong ngày của `b`, đã trừ nghỉ trưa. */
export function lamGiua(cd, a, b) {
  if (!coLam(cd, b)) return 0;
  return khoang(cd).reduce((t, [x, y]) => t + Math.max(0, Math.min(+b, +luc(b, y)) - Math.max(+a, +luc(b, x))), 0);
}
/** Tiền một mili giây: lương tháng chia cho số ngày công của chính tháng đó. */
export function tienMs(cd, d) {
  if (!cd.luong) return 0;
  let n = 0;
  for (let x = new Date(d.getFullYear(), d.getMonth(), 1); x.getMonth() === d.getMonth(); x = cong(x, 1)) if (cd.ngay.includes(x.getDay())) n++;
  return cd.luong / (n * msMotNgay(cd));
}

/** loai: 'nghi' | 'truoc' | 'lam' | 'trua' | 'sau'; con: tới giờ vào, giờ làm lại hoặc giờ về; phan: phần ngày công đã qua. */
export function trangThai(cd, now) {
  const da = lamGiua(cd, luc(now, 0), now), phan = da / msMotNgay(cd), moc = (s) => luc(now, phut(s)) - now;
  const kq = (loai, con) => ({ loai, con, da, phan });
  if (!coLam(cd, now)) return kq('nghi', 0);
  if (moc(cd.vao) > 0) return kq('truoc', moc(cd.vao));
  if (moc(cd.ra) <= 0) return kq('sau', 0);
  if (moc(cd.nghiTu) <= 0 && moc(cd.nghiDen) > 0) return kq('trua', moc(cd.ra));
  return kq('lam', moc(cd.ra));
}

/** Lần nghỉ gần nhất: { luc: lúc tan làm của ngày cuối trước khi nghỉ, ten }; null nếu hai tháng tới không có ngày nghỉ nào. */
export function sapNghi(cd, now) {
  for (let i = 0; i < 60; i++) {
    const d = cong(now, i), sau = cong(d, 1);
    if (coLam(cd, d) && !coLam(cd, sau) && luc(d, phut(cd.ra)) > now) return { luc: luc(d, phut(cd.ra)), ten: ngayLe(cd, sau) ? 'Nghỉ lễ' : cd.ngay.includes(sau.getDay()) ? 'Kỳ nghỉ' : 'Cuối tuần' };
  }
  return null;
}
const cachNgay = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / NGAY);
/** Còn mấy ngày tới ngày lương; tháng thiếu ngày thì tính ngày cuối tháng. */
export function toiLuong(cd, now) {
  for (let i = 0; i < 2; i++) {
    const cuoi = new Date(now.getFullYear(), now.getMonth() + i + 1, 0).getDate();
    const n = cachNgay(now, new Date(now.getFullYear(), now.getMonth() + i, Math.min(cd.ngayLuong, cuoi)));
    if (n >= 0) return n;
  }
  return 0;
}
/** Mùng 1 theo lịch Việt Nam. Hết bảng thì trang thôi đếm. Đừng lấy từ Intl: năm 2027 nó lệch một ngày. */
const TET = [[2027, 1, 6], [2028, 0, 26]];
export function toiTet(now) {
  for (const x of TET) { const n = cachNgay(now, new Date(...x)); if (n >= 0) return n; }
  return null;
}

// ---------- Nghỉ lén có lương ----------

export const LEN = { ve: 'Đi vệ sinh', luot: 'Lướt điện thoại', hop: 'Ngồi họp' };
export const lenMoi = (now) => ({ ngay: khoaNgay(now), tong: { ve: 0, luot: 0, hop: 0 }, lan: { ve: 0, luot: 0, hop: 0 }, dang: null });
/** Sổ của ngày khác thì mở trang mới. */
export function docLen(text, now) {
  let t; try { t = JSON.parse(text ?? 'null'); } catch { /* sổ mới */ }
  const moi = lenMoi(now);
  if (t?.ngay !== moi.ngay) return moi;
  for (const k of Object.keys(LEN)) for (const o of ['tong', 'lan']) if (t[o]?.[k] >= 0 && Number.isFinite(t[o][k])) moi[o][k] = t[o][k];
  if (Object.hasOwn(LEN, t.dang?.loai) && Number.isFinite(t.dang.tu) && t.dang.tu <= +now) moi.dang = { loai: t.dang.loai, tu: t.dang.tu };
  return moi;
}
export const lenCua = (cd, len, loai, now) => len.tong[loai] + (len.dang?.loai === loai ? lamGiua(cd, new Date(len.dang.tu), now) : 0);
/** Bấm một loại: đang chạy thì dừng, chưa thì chạy và dừng loại khác. */
export function bamLen(cd, len, loai, now) {
  const moi = { ...len, tong: { ...len.tong }, lan: { ...len.lan }, dang: null };
  if (len.dang) moi.tong[len.dang.loai] = lenCua(cd, len, len.dang.loai, now);
  if (len.dang?.loai !== loai) { moi.dang = { loai, tu: +now }; moi.lan[loai]++; }
  return moi;
}

// ---------- Viết thành chữ ----------

const hai = (x) => String(x).padStart(2, '0');
export const dongHo = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 3600)}:${hai(Math.floor(s / 60) % 60)}:${hai(s % 60)}`; };
export function dai(ms) {
  const p = Math.max(0, Math.floor(ms / PHUT)), n = Math.floor(p / 1440), g = Math.floor(p / 60) % 24;
  return n ? `${n} ngày${g ? ` ${g} giờ` : ''}` : g ? `${g} giờ${p % 60 ? ` ${p % 60} phút` : ''}` : `${p} phút`;
}
export const tien = (d) => `${Math.floor(d).toString().replace(/\B(?=(\d{3})+$)/g, '.')}đ`;
/** Giá ước chừng, chỉ để dễ hình dung. */
const GIA = [['tô phở', 55_000], ['ly cà phê', 35_000], ['ổ bánh mì', 25_000], ['ly trà đá', 5_000]];
export const quyDoi = (d) => { const x = GIA.find(([, g]) => d >= g); return x ? `khoảng ${Math.floor(d / x[1])} ${x[0]}` : ''; };
