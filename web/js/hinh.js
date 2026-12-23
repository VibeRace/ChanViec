/**
 * Hình vẽ của trang: mỗi hình là danh sách nét trong khung 64×64, dùng chung cho SVG trên trang và Canvas trên ảnh.
 * Nét: [màu, d] là tô; [màu, d, độ dày] là vẽ đường.
 */
const E = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${a * 2} 0a${a} ${b} 0 1 0 ${-a * 2} 0Z`;
const R = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const DA = '#f4c9a1', DA2 = '#e3ad82', NET = '#33302a', HONG = '#f2957f', DO = '#b3201f', VANG = '#ffd84d', XANH = '#17614a', XAM = '#b9c4be';

/** Một người đi làm, sáu nét mặt theo giờ trong ngày. `cv`: cà vạt còn thẳng hay đã tuột. */
const nguoi = (mat, { cv = true, toc = 'M15 29Q12 9 32 9Q52 9 49 29Q46 19 38 16Q28 23 19 19Q16 22 15 29Z' } = {}) => [
  ['#e8efe9', 'M7 64Q8 49 32 48Q56 49 57 64Z'], [DA2, 'M26 42h12v8q-6 5-12 0Z'], ['#cfdcd4', 'M25 48l7 7 7-7 3 2-9 9h-2l-9-9Z'],
  cv ? [XANH, 'M30 54h4l2 10h-8Z'] : [XANH, 'M33 56l4 1-1 7h-7Z'],
  [DA, E(15.5, 31, 3.4, 4.4) + E(48.5, 31, 3.4, 4.4)], [DA, E(32, 30, 16.5, 18)], ['#3a2c25', toc], ...mat];
const mui = [NET, 'M32 32.5q-1.6 2.6.6 2.6', 1.3], ma = [HONG, E(21.5, 35.5, 3.2, 2.2) + E(42.5, 35.5, 3.2, 2.2)];
const haha = [['#8d2a22', 'M25.5 37.5h13q-.8 7.5-6.5 7.5t-6.5-7.5Z'], ['#fff', 'M26.5 37.5h11v2h-11Z']];
const TOC_ROI = 'M15 29Q9 14 20 11L18 5l8 4 3-6 4 6 8-4-1 6Q53 13 49 29Q46 19 38 17Q28 23 19 19Q16 22 15 29Z';

export const HINH = {
  ngu: nguoi([[NET, 'M22 30.5q3.5 2.6 7 0M35 30.5q3.5 2.6 7 0', 1.9], mui, ['#8d2a22', E(32, 41, 2.6, 3.2)], ['#7fa99a', 'M50 13h6l-6 7h6M57 3h4.5l-4.5 5h4.5', 2]], { toc: TOC_ROI }),
  lam: nguoi([[NET, E(25.5, 29.5, 1.9, 2.3) + E(38.5, 29.5, 1.9, 2.3)], [NET, 'M22 24.5h6.5M35.5 24.5H42', 1.7], mui, [NET, 'M27.5 40.5h9', 1.9]]),
  an: nguoi([[NET, 'M22.5 30q3-3.4 6 0M35.5 30q3-3.4 6 0', 1.9], mui, [HONG, E(20.5, 37, 4.6, 4) + E(43.5, 37, 4.6, 4)], [NET, 'M28.5 41q1.75 2 3.5 0q1.75 2 3.5 0', 1.8], ['#fffdf5', E(32, 58, 11, 4)], [XANH, E(29, 57.5, 2.5, 1.2) + E(35, 58, 2.5, 1.2)]]),
  duoi: nguoi([['#fff', E(25.5, 30, 3.6, 3.2) + E(38.5, 30, 3.6, 3.2)], [NET, E(25.5, 31.5, 1.6) + E(38.5, 31.5, 1.6)], [DA2, 'M21 30q0-4 4.5-4t4.5 4ZM34 30q0-4 4.5-4t4.5 4Z'], [NET, 'M21.5 30h8M34.5 30h8', 1.6], ['#d49a7c', 'M22.5 35.5q3 1.6 6 0M35.5 35.5q3 1.6 6 0', 1.2], mui, [NET, 'M27 42q5-3.6 10 0', 1.9], ['#8fd0ee', 'M47 18q4.5 6 0 7.5q-4.5-1.5 0-7.5Z']], { cv: false, toc: TOC_ROI }),
  vui: nguoi([[NET, E(25.5, 29, 1.9, 2.3) + E(38.5, 29, 1.9, 2.3)], [NET, 'M22 23.5q3.2-2 6.5 0M35.5 23.5q3.2-2 6.5 0', 1.7], mui, ma, [NET, 'M25.5 38.5q6.5 6.5 13 0', 2]]),
  suong: nguoi([[NET, 'M22.5 29q3-3.4 6 0M35.5 29q3-3.4 6 0', 1.9], mui, ma, ...haha], { cv: false }),

  lich: [['#fffdf5', R(8, 12, 48, 44, 5)], [XAM, R(8, 12, 48, 44, 5), 1.6], [DO, 'M13 12h38q5 0 5 5v8H8v-8q0-5 5-5Z'], [NET, 'M20 7v9M44 7v9', 3.4], [DO, 'M24 33h16l-9 17', 4]],
  hop: [['#cfdcd4', R(4, 9, 38, 26, 7)], ['#cfdcd4', 'M12 33v11l11-11Z'], [XANH, R(20, 25, 40, 25, 7)], [XANH, 'M52 48v11L41 48Z'], ['#fff', E(31, 37.5, 2.6) + E(40, 37.5, 2.6) + E(49, 37.5, 2.6)]],
  dongho: [[NET, 'M18 52l-5 7M46 52l5 7', 4], [DO, E(16, 14, 8) + E(48, 14, 8)], [DO, E(32, 34, 23)], ['#fffdf5', E(32, 34, 17.5)], [NET, 'M32 23v11l8 5', 3]],
  vi: [['#8a5a3c', R(6, 16, 50, 38, 6)], ['#6e452c', 'M6 24h50', 2.4], ['#a97350', R(38, 29, 20, 13, 5)], [VANG, E(45, 35.5, 2.8)], ['#9ddbab', 'M18 16l4-9 20 7v2Z'], ['#cdbdb0', 'M50 8l5-4M56 13l6-2', 2]],
  dem: [['#27335f', E(32, 32, 27)], [VANG, 'M37 12a17 17 0 1 0 14 26A15 15 0 0 1 37 12Z'], ['#fff', E(17, 20, 1.4) + E(47, 17, 1.6) + E(51, 27, 1.2)], ['#fff', R(33, 34, 28, 18, 6)], ['#fff', 'M38 50v8l8-8Z'], [DO, E(58, 34, 5.5)], [NET, 'M39 41h15M39 46h9', 2]],
  giay: [[XAM, R(18, 6, 36, 44, 3)], ['#e8efe9', R(14, 10, 36, 44, 3)], ['#fffdf5', R(10, 14, 36, 44, 3)], [XAM, R(10, 14, 36, 44, 3), 1.4], [XANH, 'M17 24h18M17 32h22M17 40h22M17 48h12', 2.6]],
  xe: [[DO, 'M8 38q0-6 6-6l7-12q2-3 6-3h12q4 0 6 3l6 12q6 0 6 6v10H8Z'], ['#cfe9f5', 'M22 31l5-9q1-1 2-1h2v10ZM35 21h3q2 0 3 1l5 9H35Z'], [NET, E(19, 48, 6.5) + E(45, 48, 6.5)], ['#e8efe9', E(19, 48, 2.6) + E(45, 48, 2.6)], [VANG, R(50, 37, 6, 4, 1)]],
  lanh: [['#4a9cc4', 'M32 7v50M10.5 19.5l43 25M53.5 19.5l-43 25', 4], ['#4a9cc4', 'M25 11l7 6 7-6M25 53l7-6 7 6M11 28l8-3-1-9M53 28l-8-3 1-9M11 36l8 3-1 9M53 36l-8 3 1 9', 3]],
  mayin: [['#fffdf5', R(18, 5, 28, 22, 2)], [XAM, R(18, 5, 28, 22, 2), 1.4], ['#55665d', R(6, 22, 52, 26, 6)], ['#33302a', R(14, 36, 36, 6, 2)], ['#fffdf5', 'M17 39h30l-3 8 4 6-6 6H22l-6-7 4-6Z'], [XAM, 'M17 39h30l-3 8 4 6-6 6H22l-6-7 4-6ZM24 47h16M23 53h14', 1.5], [DO, E(50, 29, 2.6)]],
  leu: [[VANG, E(51, 13, 6)], [XANH, 'M32 14L58 54H6Z'], ['#2c8464', 'M32 14L44 54H6Z'], ['#0c3428', 'M30 27l9 27H21Z'], [NET, 'M4 55h56', 3], [DO, 'M32 4l11 4-11 4Z'], [NET, 'M32 4v11', 2]],
  khoa: [[XAM, 'M20 30v-9a12 12 0 0 1 24 0v9', 6], [VANG, R(11, 28, 42, 30, 6)], ['#33302a', E(32, 40, 4.4)], ['#33302a', 'M30 42h4l1.5 9h-7Z']],
  ve: [['#fffdf5', 'M27 8h21q8 0 8 14t-8 14H27Z'], ['#fffdf5', 'M14 22h30v34q-4-4-7.5 0t-7.5 0-7.5 0-7.5 0Z'], [XAM, 'M14 24v32q4-4 7.5 0t7.5 0 7.5 0 7.5 0V34h4q8 0 8-12T48 8H25', 1.8], ['#fffdf5', E(25, 22, 11, 14)], [XAM, E(25, 22, 11, 14), 1.8], ['#b98d63', E(25, 22, 4, 5.5)]],
  luot: [['#33303a', R(17, 5, 30, 54, 5)], ['#eaf5fa', R(20.5, 10, 23, 41, 1.5)], [DO, 'M32 29q-3-6-7-3t0 8l7 7 7-7q4-5 0-8t-7 3Z'], ['#fff', E(32, 55, 1.7)]],
  caphe: [['#fffdf5', 'M44 27h6q8 0 8 8t-8 8h-7', 4.5], [XAM, 'M44 24.5h6q10 0 10 10.5t-10 10.5h-7M44 29.5h6q5.5 0 5.5 5.5t-5.5 5.5h-6', 1.4], ['#fffdf5', 'M8 22h38v22q0 11-11 11H19Q8 55 8 44Z'], [XAM, 'M8 22h38v22q0 11-11 11H19Q8 55 8 44Z', 1.6], ['#6e452c', E(27, 23, 17, 3.4)], [XAM, 'M20 15q-4-4 0-8M31 15q-4-4 0-8', 2.4]],
  cua: [['#8a5a3c', R(14, 5, 36, 55, 2)], ['#cfe9f5', R(18, 9, 28, 51, 1)], [VANG, E(40, 20, 4)], [XANH, 'M18 45q7-8 14-3t14-4v22H18Z'], ['#a97350', 'M18 9l14 5v50l-14-4Z'], [VANG, E(28.5, 37, 1.8)]],
};

const NS = 'http://www.w3.org/2000/svg';
export function svg(ten, lop = '') {
  const s = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 64 64', class: `hinh ${lop}`.trim(), 'aria-hidden': 'true', focusable: 'false' })) s.setAttribute(k, v);
  for (const [mau, d, day] of HINH[ten]) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); p.setAttribute('fill', day ? 'none' : mau);
    if (day) for (const [k, v] of Object.entries({ stroke: mau, 'stroke-width': day, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) p.setAttribute(k, v);
    s.append(p);
  }
  return s;
}
/** Vẽ lên Canvas, (x, y) là góc trên bên trái. */
export function veHinh(ctx, ten, x, y, co) {
  ctx.save(); ctx.translate(x, y); ctx.scale(co / 64, co / 64); ctx.lineCap = ctx.lineJoin = 'round';
  for (const [mau, d, day] of HINH[ten]) {
    const p = new Path2D(d);
    if (day) { ctx.strokeStyle = mau; ctx.lineWidth = day; ctx.stroke(p); } else { ctx.fillStyle = mau; ctx.fill(p); }
  }
  ctx.restore();
}
