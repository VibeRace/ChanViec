import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LOI_DUNG, nguyHiem } from '../web/js/an-toan.js';
import { LY_DO, vietDon } from '../web/js/don.js';
test('nhận ra câu nói về tự hại: có dấu, không dấu, viết hoa, nằm ở ô thứ hai', () => {
  for (const s of ['em không muốn sống nữa', 'khong muon song nua', 'Tự Tử', 'KHÔNG CÒN MUỐN SỐNG', 'chỉ muốn biến mất', 'e\u0302m muo\u0302\u0301n che\u0302\u0301t', 'chết cho xong', 'làm đau bản thân', 'muon lam hai minh', 'ngủ luôn không dậy nữa', 'không còn lý do để sống']) assert.ok(nguyHiem(s), s);
  assert.ok(nguyHiem('Minh', 'tự làm đau mình')); assert.ok(nguyHiem(undefined, null, 'muon chet'));
  for (const s of ['', 'Minh', 'Buồn ngủ', 'Đi bộ từ từ', 'Mèo nằm lên vở', 'Sống chậm', 'Hết pin', 'Sáng ngủ mãi không dậy nổi']) assert.ok(!nguyHiem(s), s);
  assert.ok(!nguyHiem('không muốn', 'sống chậm'), 'không ghép chữ của hai ô');
});
test('lời nhắn đủ số hỗ trợ', () => { for (const so of ['113', '115', '096 306 1414']) assert.ok(LOI_DUNG.includes(so), so); });
test('tự ghi lý do nói về tự hại thì không ra đơn đùa ở mọi mức chán', () => {
  for (const muc of ['nhe', 'vua', 'nang', undefined]) assert.deepEqual(vietDon({ lyDo: 'hop', muc, them: 'em không muốn sống nữa' }), { muc: 'dung' });
  for (const l of LY_DO) assert.ok(!nguyHiem(l.nhan, ...l.viet), l.id);
});
test('thông báo không nổi trên bảng tính của nút Sếp tới', () => { assert.match(readFileSync(new URL('../web/style.css', import.meta.url), 'utf8'), /\.gia #bao \{ display: none; \}/); });
