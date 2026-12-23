import test from 'node:test';
import assert from 'node:assert/strict';
import { MAC_DINH } from '../web/js/gio.js';
import { O_NAM, docSo, kyTong, so, tongNam } from '../web/js/nam.js';
import { NHAN_TIN, NHOM_NHAN } from '../web/js/nhan.js';

const nhap = (o = {}) => ({ ...Object.fromEntries(O_NAM.map(([k, , md]) => [k, String(md)])), phep: '0', ...o }), d = (s) => new Date(s), T12 = d('2026-12-23T10:00');

test('năm 2026 có 249 ngày công sau khi trừ cuối tuần và ngày lễ', () => {
  const r = tongNam(MAC_DINH, nhap({ hop: '5', duong: '30', caphe: '1,5', them: '2' }), T12);
  assert.equal(r.lam, 249);
  assert.deepEqual([r.hop, r.duong, r.caphe, r.them].map((x) => Math.round(x * 10) / 10), [249, 249, 373.5, 99.6]);
  assert.equal(Math.round(r.gio), Math.round(249 * 8 + 99.6));
  assert.equal(tongNam({ ...MAC_DINH, le: false }, nhap(), T12).lam, 261);
  assert.equal(tongNam(MAC_DINH, nhap({ phep: '12' }), T12).lam, 237);
  assert.equal(tongNam(MAC_DINH, nhap({ thang: '12' }), T12).lam, 23);
});

test('chọn đúng năm và đúng ngày kết thúc', () => {
  const k = (s) => { const x = kyTong(d(s)); return [x.nam, x.du, x.den.getMonth() + 1, x.den.getDate()]; };
  assert.deepEqual(k('2026-12-01T00:00'), [2026, true, 12, 31]);
  assert.deepEqual(k('2027-02-28T23:59'), [2026, true, 12, 31]);
  assert.deepEqual(k('2027-06-15T10:00'), [2027, false, 6, 15]);
  assert.equal(tongNam(MAC_DINH, nhap({ thang: '7' }), d('2027-06-15T10:00')).o, 'thang');
});

test('số nhập sai thì báo đúng ô, số 0 thì bỏ dòng', () => {
  for (const [k, v] of [['thang', '0'], ['thang', '1,5'], ['thang', '13'], ['phep', 'abc'], ['phep', '-1'], ['phep', '200'], ['phep', '250'], ['hop', '41'], ['duong', '999'], ['caphe', '1e1']]) assert.equal(tongNam(MAC_DINH, nhap({ [k]: v }), k === 'phep' && v === '200' ? d('2026-06-15T10:00') : T12).o, k, `${k}=${v}`);
  assert.deepEqual([docSo('', 5), docSo(' 1,5 ', 5), docSo('6', 5)], [0, 1.5, NaN]);
  const r = tongNam(MAC_DINH, nhap({ hop: '', them: '0', caphe: '0' }), T12);
  assert.deepEqual(r.dong.map((x) => x[0]), ['Giờ làm việc', 'Ở trên đường', 'Sáng thứ Hai']);
  assert.ok(tongNam(MAC_DINH, nhap({ thang: '12', phep: '23' }), T12).dong.length === 0);
  assert.deepEqual([so(1234.5), so(1234.56, 1), so(249, 1), so(0.4)], ['1.235', '1.234,6', '249', '0']);
});

test('máy dịch: mỗi nhóm đủ câu, câu gửi sếp lễ phép, không trùng', () => {
  for (const k of Object.keys(NHOM_NHAN)) assert.ok(NHAN_TIN.filter((x) => x.nhom === k).length >= 4, k);
  for (const x of NHAN_TIN) {
    assert.ok(NHOM_NHAN[x.nhom], x.nghi);
    assert.match(x.sep, /^Dạ .* ạ[.?]$/, x.nghi);
    assert.ok(x.ban && !/ ạ/.test(x.ban), x.nghi);
  }
  assert.equal(new Set(NHAN_TIN.flatMap((x) => [x.nghi, x.sep, x.ban])).size, NHAN_TIN.length * 3);
});
