import test from 'node:test';
import assert from 'node:assert/strict';
import { LY_DO, MUC, soDon, vietDon } from '../web/js/don.js';
import { MAT, NOI, TU_DIEN, cauNoi, danhHieu, doan } from '../web/js/chu.js';

test('mọi lý do và mức độ đều ra đơn đủ phần, bấm Viết lại thì chữ đổi', () => {
  for (const l of LY_DO) for (const m of MUC) {
    const v = (lan) => vietDon({ lyDo: l.id, muc: m.id, ten: 'Minh', lan });
    const a = v(0), b = v(1);
    for (const k of ['ten', 'hinh', 'mo', 'ly', 'xin']) assert.ok(a[k], `${l.id} ${m.id} ${k}`);
    assert.equal(a.dau.length, 2);
    assert.notEqual(a.ly, b.ly);
    assert.deepEqual(v(0), a);
    assert.equal(new Set([...Array(9).keys()].map((i) => v(i).ly + v(i).xin)).size, 9);
  }
});

test('tên nào cũng ra đơn đủ câu', () => {
  for (let i = 0; i < 400; i++) { const r = vietDon({ lyDo: LY_DO[i % LY_DO.length].id, muc: MUC[i % 3].id, ten: `Người ${i * 7919}`, lan: i }); assert.ok(r.mo && r.ly && r.xin, r.ten); }
});

test('con dấu theo mức độ, và chỉ nhắc thưởng Tết khi Tết đã gần', () => {
  const dau = (muc, conTet) => vietDon({ lyDo: 'hop', muc, conTet }).dau.join(' ');
  assert.equal(dau('vua', 45), 'CHỜ THƯỞNG TẾT');
  assert.equal(dau('vua', 300), 'CHỜ LƯƠNG VỀ');
  assert.equal(dau('vua', null), 'CHỜ LƯƠNG VỀ');
  assert.equal(dau('nhe', 45), 'SẾP ƠI EM ĐÙA');
  assert.equal(dau('nang', 45), 'ĐỂ MAI TÍNH');
});

test('thiếu lựa chọn thì chỉ đúng ô; chữ tự nhập được gọn lại', () => {
  assert.equal(vietDon({ muc: 'nhe' }).o, 'ly-do');
  assert.equal(vietDon({ lyDo: 'hop' }).o, 'muc');
  assert.equal(vietDon({ lyDo: 'constructor', muc: 'nhe' }).o, 'ly-do');
  const r = vietDon({ lyDo: 'hop', muc: 'nhe', ten: `  ${'Ă'.repeat(50)} `, them: 'a  b' });
  assert.equal([...r.ten].length, 30); assert.equal(r.ly, 'a b');
  assert.equal(vietDon({ lyDo: 'hop', muc: 'nhe', ten: ' ' }).ten, 'Một người đang làm việc');
  assert.equal(soDon(7), 'Đơn số 007, chưa gửi');
});

test('từ điển không trùng câu; danh hiệu và đoạn trong ngày', () => {
  assert.equal(new Set(TU_DIEN.map((x) => x[0])).size, TU_DIEN.length);
  assert.ok(TU_DIEN.every((x) => x.length === 2 && x[0] && x[1]));
  const p = (ve, luot, hop) => danhHieu({ ve: ve * 60_000, luot: luot * 60_000, hop: hop * 60_000 }, 'lam');
  assert.deepEqual([p(0, 0, 0), p(5, 5, 5), p(30, 0, 0), p(0, 45, 0), p(25, 40, 0), p(0, 0, 60), p(40, 50, 120)], ['Người đang cố', 'Người biết giữ sức', 'Cổ đông nhà vệ sinh', 'Chuyên viên lướt cao cấp', 'Nhà đầu tư thời gian', 'Người gật đầu chuyên nghiệp', 'Cư dân phòng họp']);
  assert.deepEqual([0, 0.2, 0.6, 0.9].map((phan) => doan({ loai: 'lam', phan })), ['dau', 'sang', 'chieu', 'sap']);
  assert.equal(doan({ loai: 'trua', phan: 0.4 }), 'trua');
});

test('câu theo dịp: trước lễ, rồi ngày lương, rồi thứ trong tuần, còn lại là câu thường', () => {
  const thuong = { ngay: 10, thu: 2, luong: false, le: false };
  for (const d of Object.keys(MAT)) for (let ngay = 1; ngay <= 31; ngay++) assert.ok(NOI[d].includes(cauNoi(d, { ...thuong, ngay })), d);
  assert.match(cauNoi('dau', { ...thuong, thu: 1 }), /thứ Hai/);
  assert.match(cauNoi('dau', { ...thuong, thu: 1, luong: true }), /lương/);
  assert.match(cauNoi('dau', { ...thuong, thu: 5, luong: true, le: true }), /trước lễ/);
  assert.match(cauNoi('sap', { ...thuong, thu: 5, luong: true }), /thứ Sáu/); // ngày lương không có câu cho lúc này
});
