/** Tổng kết năm đi làm: ước tính từ vài con số người dùng nhớ được. Không có DOM. */
import { msMotNgay, ngayLe, tien } from './gio.js';

const GIO = 3_600_000;
/** [khóa, nhãn, mặc định, tối đa, đơn vị] */
export const O_NAM = [
  ['thang', 'Đi làm từ tháng mấy?', 1, 12, 'tháng'],
  ['phep', 'Số ngày phép đã nghỉ', 10, 200, 'ngày'],
  ['hop', 'Họp mỗi tuần', 4, 80, 'giờ'],
  ['duong', 'Đi đường một chiều', 30, 240, 'phút'],
  ['them', 'Làm thêm mỗi tuần', 0, 60, 'giờ'],
  ['caphe', 'Cà phê mỗi ngày đi làm', 1, 20, 'ly'],
];
/** "1,5" → 1.5; để trống là 0; không hiểu hoặc ngoài khoảng → NaN. */
export function docSo(text, toiDa) {
  const s = String(text ?? '').trim().replace(',', '.');
  const x = s === '' ? 0 : /^\d{1,3}(\.\d{1,2})?$/.test(s) ? Number(s) : NaN;
  return x <= toiDa ? x : NaN;
}
/** Tháng 1, 2 thì tổng kết năm vừa qua. Tháng 12 tính cả năm, các tháng khác tính tới hôm nay. */
export function kyTong(now) {
  const m = now.getMonth(), nam = now.getFullYear() - (m < 2 ? 1 : 0), du = m < 2 || m === 11;
  return { nam, du, den: du ? new Date(nam, 11, 31) : new Date(nam, m, now.getDate()) };
}
export const so = (x, le = 0) => { const [a, b] = x.toFixed(le).split('.'); return tien(Number(a)).slice(0, -1) + (b && Number(b) ? `,${b}` : ''); };

export function tongNam(cd, nhap, now) {
  const v = {};
  for (const [k, nhan, , toiDa] of O_NAM) { v[k] = docSo(nhap[k], toiDa); if (Number.isNaN(v[k])) return { loi: `${nhan}: nhập số từ 0 đến ${toiDa}.`, o: k }; }
  const { nam, du, den } = kyTong(now);
  if (!Number.isInteger(v.thang) || v.thang < 1 || v.thang > den.getMonth() + 1) return { loi: `Tháng bắt đầu là số từ 1 đến ${den.getMonth() + 1}.`, o: 'thang' };
  let ngay = 0, hai = 0;
  for (let d = new Date(nam, v.thang - 1, 1); d <= den; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) if (cd.ngay.includes(d.getDay()) && !ngayLe(cd, d)) { ngay++; if (d.getDay() === 1) hai++; }
  if (v.phep > ngay) return { loi: 'Số ngày phép nhiều hơn số ngày đi làm.', o: 'phep' };
  const mot = msMotNgay(cd) / GIO, lam = ngay - v.phep, tuan = lam / cd.ngay.length;
  if (v.hop > mot * cd.ngay.length + v.them) return { loi: 'Giờ họp nhiều hơn cả giờ làm. Nếu đúng thật thì mình rất tiếc.', o: 'hop' };
  const r = { nam, du, lam, gio: lam * mot + v.them * tuan, hop: v.hop * tuan, duong: (lam * v.duong * 2) / 60, them: v.them * tuan, caphe: lam * v.caphe, hai: Math.round((hai * lam) / (ngay || 1)) };
  r.danhHieu = v.them >= 8 ? 'Người tắt đèn cuối cùng' : v.hop >= 8 ? 'Cư dân phòng họp' : v.duong >= 45 ? 'Bạn thân của đèn đỏ' : v.caphe >= 3 ? 'Vận hành bằng cà phê' : v.phep === 0 && lam >= 100 ? 'Người quên mình có phép' : 'Người đi qua mọi thứ Hai';
  r.dong = [['Giờ làm việc', `${so(r.gio)} giờ`], ['Ngồi họp', `${so(r.hop)} giờ`], ['Ở trên đường', `${so(r.duong)} giờ${r.duong >= 48 ? `, bằng ${so(r.duong / 24)} ngày đêm` : ''}`],
    ['Làm thêm', `${so(r.them)} giờ`], ['Cà phê', `${so(r.caphe)} ly`], ['Sáng thứ Hai', `${so(r.hai)} lần`]].filter(([, x]) => !/^0 /.test(x));
  return r;
}
