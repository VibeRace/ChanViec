import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { xuongDong } from '../web/js/anh.js';
import { HINH } from '../web/js/hinh.js';
import { DAU, MAT, NOI } from '../web/js/chu.js';
import { LEN } from '../web/js/gio.js';
import { LY_DO } from '../web/js/don.js';

const doc = (f) => readFileSync(new URL(`../web/${f}`, import.meta.url), 'utf8');
const html = doc('index.html'), app = doc('js/app.js');

test('mọi phần tử app.js cần đều có trong trang, không trùng id', () => {
  const id = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(id).size, id.length);
  for (const [, x] of app.matchAll(/\$\('([^']+)'\)/g)) assert.ok(id.includes(x), x);
});

test('file trang dùng tới đều có, và trang không tải gì từ nơi khác', () => {
  for (const [, x] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) assert.ok(existsSync(new URL(`../web/${x}`, import.meta.url)), x);
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<(?:script|img|iframe)[^>]+src="https?:/);
  assert.doesNotMatch(app, /innerHTML|insertAdjacentHTML|fetch\(/);
});

test('ảnh xem trước đúng cỡ đã khai trong thẻ og', () => {
  const b = readFileSync(new URL('../web/mau.png', import.meta.url));
  const khai = (k) => Number(html.match(new RegExp(`og:image:${k}" content="(\\d+)"`))[1]);
  assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [khai('width'), khai('height')]);
});

test('xuống dòng không tràn bề rộng, không mất chữ, quá dài thì có dấu ba chấm', () => {
  const ctx = { measureText: (s) => ({ width: [...s].length * 10 }) };
  for (const s of ['một hai ba bốn năm sáu', 'W'.repeat(40), `ngắn ${'🏓'.repeat(25)} hết`, '']) {
    const ds = xuongDong(ctx, s, 100);
    assert.ok(ds.every((d) => [...d].length <= 10), s);
    assert.equal(ds.join('').replaceAll(' ', ''), s.replaceAll(' ', ''));
  }
  const cat = xuongDong(ctx, 'W'.repeat(40), 100, 2);
  assert.equal(cat.length, 2);
  assert.ok(cat[1].endsWith('…') && [...cat[1]].length <= 10);
});

test('mỗi lúc trong ngày đều có câu chữ, khuôn mặt và con dấu; mọi hình dùng tới đều có', () => {
  assert.deepEqual(Object.keys(MAT).sort(), Object.keys(NOI).sort());
  for (const k of ['truoc', 'lam', 'trua', 'sau', 'nghi']) assert.equal(DAU[k].length, 2, k);
  for (const k of [...Object.values(MAT), ...Object.keys(LEN), ...LY_DO.map((x) => x.hinh)]) assert.ok(HINH[k], k);
});

test('đường dây hỗ trợ trong trang và trong lá đơn giống nhau', async () => {
  const { LOI_NHAN } = await import('../web/js/don.js');
  for (const s of ['096 306 1414 (13:00–20:30, thứ Tư đến Chủ nhật)', '113 hoặc 115']) { assert.ok(html.includes(s), s); assert.ok(LOI_NHAN.includes(s), s); }
});

test('gửi lại khi đang ở sẵn màn hình kết quả (tải lại trang, bấm Back) vẫn ra kết quả', () => {
  assert.ok(app.includes("toi('#to-don')")); assert.ok(!app.includes("location.hash = '#to-don'"));
});
