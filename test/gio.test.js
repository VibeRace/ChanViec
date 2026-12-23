import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../web/js/gio.js';

const cd = { ...g.MAC_DINH, luong: 23_000_000 }, d = (s) => new Date(s), H = 3_600_000;

test('đủ năm trạng thái trong tuần làm việc, đúng cả ở phút giao nhau', () => {
  for (const [s, loai, con] of [['T00:00', 'truoc', 8.5], ['T08:29:59', 'truoc', 1 / 3600], ['T08:30', 'lam', 9], ['T12:00', 'trua', 5.5], ['T13:00', 'lam', 4.5], ['T17:29:59', 'lam', 1 / 3600], ['T17:30', 'sau', 0], ['T23:59', 'sau', 0]]) {
    const t = g.trangThai(cd, d(`2026-12-23${s}`));
    assert.equal(t.loai, loai, s); assert.equal(Math.round(t.con), Math.round(con * H), s);
  }
  assert.equal(g.trangThai(cd, d('2026-12-26T10:00')).loai, 'nghi');
  assert.equal(g.trangThai({ ...cd, nghiNgay: '2026-12-23' }, d('2026-12-23T10:00')).loai, 'nghi');
  assert.equal(g.trangThai({ ...cd, nghiNgay: '2026-12-22' }, d('2026-12-23T10:00')).loai, 'lam');
});

test('nghỉ trưa không tính công, và cộng cả tháng thì ra đúng lương', () => {
  const da = (s) => g.trangThai(cd, d(s)).da;
  assert.equal(da('2026-12-23T12:00'), 3.5 * H);
  assert.equal(da('2026-12-23T12:40'), 3.5 * H);
  assert.equal(da('2026-12-23T14:00'), 4.5 * H);
  assert.equal(da('2026-12-23T20:00'), 8 * H);
  for (const [nam, thang] of [[2026, 11], [2027, 1], [2028, 1]]) for (const ngay of [[1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], [0], [0, 1, 2, 3, 4, 5, 6]]) {
    const c = { ...cd, ngay, le: false }; let tong = 0;
    for (let x = new Date(nam, thang, 1, 23); x.getMonth() === thang; x = new Date(nam, thang, x.getDate() + 1, 23)) tong += g.trangThai(c, x).da * g.tienMs(c, x);
    assert.ok(Math.abs(tong - cd.luong) < 1, `${thang + 1}/${nam} ${ngay}`);
  }
  assert.equal(g.tienMs({ ...cd, luong: null }, d('2026-12-23T10:00')), 0);
});

test('lần nghỉ gần nhất: cuối tuần, lễ hoặc kỳ nghỉ riêng', () => {
  const c = (o, s) => { const x = g.sapNghi({ ...cd, ...o }, d(s)); return x && [g.khoaNgay(x.luc), x.luc.getHours(), x.ten]; };
  assert.deepEqual(c({}, '2026-12-23T10:00'), ['2026-12-25', 17, 'Cuối tuần']);
  assert.deepEqual(c({}, '2026-12-25T17:30'), ['2026-12-31', 17, 'Nghỉ lễ']);
  assert.deepEqual(c({ le: false }, '2026-12-25T17:30'), ['2027-01-01', 17, 'Cuối tuần']);
  assert.deepEqual(c({ ngay: [1, 2, 3, 4, 5, 6] }, '2026-12-25T18:00'), ['2026-12-26', 17, 'Cuối tuần']);
  assert.deepEqual(c({ nghiTuNgay: '2026-12-24', nghiDenNgay: '2026-12-25' }, '2026-12-23T10:00'), ['2026-12-23', 17, 'Kỳ nghỉ']);
  assert.equal(c({ ngay: [0, 1, 2, 3, 4, 5, 6], le: false }, '2026-12-23T10:00'), null);
});

test('ngày lễ đúng theo năm, nghỉ bù chỉ cho người vốn nghỉ ngày bị trùng', () => {
  const t = (s, o) => g.ngayLe({ ...cd, ...o }, d(`${s}T09:00`)), T7 = { ngay: [1, 2, 3, 4, 5, 6] };
  for (const [s, v] of [['2027-01-01', 'Tết Dương lịch'], ['2026-07-27', ''], ['2027-07-27', 'Ngày Tổ quốc tri ân'], ['2025-11-24', ''], ['2026-11-24', 'Ngày Văn hóa Việt Nam'], ['2027-02-03', ''], ['2027-02-04', 'Tết Nguyên đán'], ['2027-02-10', 'Nghỉ bù Tết Nguyên đán'], ['2027-02-11', ''], ['2027-05-03', 'Nghỉ bù Quốc tế Lao động'], ['2026-04-27', 'Nghỉ bù Giỗ Tổ Hùng Vương'], ['2027-09-03', 'Quốc khánh']]) assert.equal(t(s), v, s);
  assert.equal(t('2027-05-03', T7), ''); // làm thứ Bảy thì được nghỉ đúng ngày 1/5
  assert.equal(t('2027-02-10', T7), ''); assert.notEqual(t('2027-02-09', T7), '');
  assert.equal(t('2027-01-01', { le: false }), '');
});

test('nút "vẫn làm" thắng ngày lễ, cuối tuần và kỳ nghỉ riêng', () => {
  const l = (o, s) => g.trangThai({ ...cd, ...o }, d(s)).loai;
  assert.equal(l({}, '2027-01-01T10:00'), 'nghi');
  assert.equal(l({ lamNgay: '2027-01-01' }, '2027-01-01T10:00'), 'lam');
  assert.equal(l({ lamNgay: '2026-12-26' }, '2026-12-26T10:00'), 'lam');
  const r = { nghiTuNgay: '2027-02-01', nghiDenNgay: '2027-02-12' };
  assert.deepEqual(['2027-01-29', '2027-02-01', '2027-02-12', '2027-02-15'].map((x) => l(r, `${x}T10:00`)), ['lam', 'nghi', 'nghi', 'lam']);
  assert.notEqual(g.loiCaiDat({ ...cd, nghiTuNgay: '2027-02-01' }), '');
  assert.notEqual(g.loiCaiDat({ ...cd, nghiTuNgay: '2027-02-05', nghiDenNgay: '2027-02-01' }), '');
  assert.equal(g.loiCaiDat({ ...cd, ...r }), '');
});

test('ngày lương và Tết: qua tháng, qua năm, tháng thiếu ngày, hết bảng', () => {
  const l = (n, s) => g.toiLuong({ ...cd, ngayLuong: n }, d(s));
  assert.equal(l(5, '2026-12-23T10:00'), 13);
  assert.equal(l(23, '2026-12-23T23:59'), 0);
  assert.equal(l(31, '2027-02-10T08:00'), 18);
  assert.equal(l(31, '2027-02-28T08:00'), 0);
  assert.equal(l(30, '2027-01-31T08:00'), 28);
  assert.equal(g.toiTet(d('2026-12-23T10:00')), 45);
  assert.equal(g.toiTet(d('2027-02-06T10:00')), 0);
  assert.equal(g.toiTet(d('2027-02-07T10:00')), 353);
  assert.equal(g.toiTet(d('2028-02-01T10:00')), null);
});

test('đọc lương gõ theo nhiều kiểu, không đoán bừa', () => {
  for (const [s, v] of [['15', 15e6], ['15,5', 15.5e6], ['15.5', 15.5e6], ['15.000.000', 15e6], ['15000000', 15e6], ['20 triệu', 20e6], ['9tr', 9e6], ['12,000,000đ', 12e6], ['', null], ['  ', null]]) assert.equal(g.docLuong(s), v, s);
  for (const s of ['1.500', 'abc', '0', '-5', '15,555', '1e9', '99999999999']) assert.ok(Number.isNaN(g.docLuong(s)), s);
});

test('cài đặt sai thì báo, dữ liệu lưu hỏng thì về mặc định', () => {
  assert.equal(g.loiCaiDat(cd), '');
  assert.equal(g.loiCaiDat({ ...cd, nghiTu: '12:00', nghiDen: '12:00' }), '');
  for (const o of [{ vao: '' }, { ra: '08:00' }, { vao: '22:00', ra: '06:00' }, { nghiTu: '07:00' }, { nghiDen: '18:00' }, { nghiTu: '13:00', nghiDen: '12:00' }, { ngay: [] }, { luong: NaN }]) assert.notEqual(g.loiCaiDat({ ...cd, ...o }), '', JSON.stringify(o));
  for (const s of [null, '', '{', 'null', '5', '[]', '{"vao":"99:99","ngay":"x","luong":"nhiều","ngayLuong":40,"nghiNgay":5}', '{"vao":"18:00"}', '{"ngay":[]}']) assert.deepEqual(g.docCaiDat(s), g.MAC_DINH, s);
  assert.deepEqual(g.docCaiDat(JSON.stringify(cd)), cd);
});

test('nghỉ lén: một loại một lúc, chỉ tính giờ làm, sang ngày thì mở sổ mới', () => {
  let l = g.bamLen(cd, g.lenMoi(d('2026-12-23T10:00')), 've', d('2026-12-23T10:00'));
  assert.equal(g.lenCua(cd, l, 've', d('2026-12-23T10:10')), H / 6);
  l = g.bamLen(cd, l, 'luot', d('2026-12-23T10:10'));
  l = g.bamLen(cd, l, 'luot', d('2026-12-23T13:30')); // quên tắt qua giờ trưa
  assert.deepEqual([l.dang, l.tong.ve, l.tong.luot, l.lan], [null, H / 6, 110 * 60_000 + H / 2, { ve: 1, luot: 1, hop: 0 }]);
  l = g.bamLen(cd, l, 'hop', d('2026-12-23T17:00'));
  assert.equal(g.lenCua(cd, l, 'hop', d('2026-12-23T22:00')), H / 2);
  assert.deepEqual(g.docLen(JSON.stringify(l), d('2026-12-23T18:00')), l);
  assert.deepEqual(g.docLen(JSON.stringify(l), d('2026-12-24T09:00')), g.lenMoi(d('2026-12-24T09:00')));
  for (const s of [null, '{', '{"ngay":"2026-12-23","tong":{"ve":-5,"luot":"x"},"dang":{"loai":"constructor","tu":1}}']) assert.deepEqual(g.docLen(s, d('2026-12-23T18:00')), g.lenMoi(d('2026-12-23T18:00')), s);
});

test('viết giờ và tiền thành chữ', () => {
  assert.deepEqual([g.dongHo(0), g.dongHo(1), g.dongHo(59_001), g.dongHo(3_600_000 * 7.25)], ['0:00:00', '0:00:01', '0:01:00', '7:15:00']);
  assert.deepEqual([g.dai(59_000), g.dai(H), g.dai(H * 1.5), g.dai(H * 24), g.dai(H * 55)], ['0 phút', '1 giờ', '1 giờ 30 phút', '1 ngày', '2 ngày 7 giờ']);
  assert.deepEqual([g.tien(0), g.tien(999.9), g.tien(1000), g.tien(1234567)], ['0đ', '999đ', '1.000đ', '1.234.567đ']);
  assert.deepEqual([g.quyDoi(4999), g.quyDoi(5000), g.quyDoi(110_000)], ['', 'khoảng 1 ly trà đá', 'khoảng 2 tô phở']);
});
