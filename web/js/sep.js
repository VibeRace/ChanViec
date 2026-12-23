/** Nút "Sếp tới!": phủ cả trang bằng một bảng tính nhàm chán. Nhìn xa thì thật, đọc kỹ thì không. */
const COT = ['Mã', 'Hạng mục', 'Phụ trách', 'Kế hoạch', 'Thực tế', 'Tỷ lệ', 'Hạn', 'Ghi chú'];
const DONG = [
  ['CV-001', 'Rà soát đầu việc tồn đọng quý trước', 'Tổ 1', 40, 38, '05/01', 'Đang theo dõi'],
  ['CV-002', 'Rà soát lại phần đã rà soát', 'Tổ 1', 40, 41, '06/01', 'Đang theo dõi'],
  ['CV-003', 'Tổng hợp số liệu báo cáo tuần', 'Tổ 2', 25, 25, '08/01', 'Hoàn thành'],
  ['CV-004', 'Chuẩn hóa biểu mẫu dùng để xin biểu mẫu', 'Hành chính', 12, 7, '09/01', 'Chờ duyệt'],
  ['CV-005', 'Cập nhật tiến độ của việc cập nhật tiến độ', 'Tổ 2', 30, 22, '12/01', 'Đang theo dõi'],
  ['CV-006', 'Đồng bộ dữ liệu giữa hai bảng giống nhau', 'Kỹ thuật', 18, 18, '12/01', 'Hoàn thành'],
  ['CV-007', 'Lập kế hoạch họp lập kế hoạch', 'Tổ 3', 8, 11, '13/01', 'Vượt kế hoạch'],
  ['CV-008', 'Kiểm kê văn phòng phẩm', 'Hành chính', 60, 54, '15/01', 'Thiếu bút'],
  ['CV-009', 'Đối chiếu công nợ', 'Kế toán', 95, 90, '15/01', 'Đang theo dõi'],
  ['CV-010', 'Số hóa hồ sơ đã số hóa', 'Kỹ thuật', 33, 12, '19/01', 'Chờ duyệt'],
  ['CV-011', 'Phản hồi các ý kiến chưa có ý kiến', 'Tổ 3', 20, 20, '20/01', 'Hoàn thành'],
  ['CV-012', 'Tối ưu quy trình tối ưu', 'Tổ 1', 15, 9, '22/01', 'Đang theo dõi'],
  ['CV-013', 'Lưu trữ biên bản bàn giao', 'Hành chính', 48, 46, '26/01', 'Đang theo dõi'],
  ['CV-014', 'Dự phòng', 'Tổ 2', 10, 0, '29/01', ''],
];
const e = (the, chu, lop) => { const x = document.createElement(the); if (chu != null) x.textContent = chu; if (lop) x.className = lop; return x; };

/** Dựng bảng vào `cha`. `ve()` được gọi khi bấm thẻ trang tính thứ hai. */
export function dungBang(cha, ve) {
  const o = e('output', '', 'bt-cong'), bang = e('table'), dau = e('tr'), chu = e('tr', null, 'bt-chu');
  chu.append(e('th'), ...COT.map((_, i) => e('th', String.fromCharCode(65 + i))));
  dau.append(e('th', '1'), ...COT.map((c) => e('td', c, 'bt-dau')));
  const tong = DONG.reduce((t, d) => [t[0] + d[3], t[1] + d[4]], [0, 0]);
  const hang = DONG.map(([ma, viec, ai, kh, tt, han, gc], i) => [ma, viec, ai, kh, tt, `${Math.round((tt / kh) * 100)}%`, han, gc, i + 2]);
  hang.push(['', 'Tổng cộng', '', ...tong, `${Math.round((tong[1] / tong[0]) * 100)}%`, '', '', DONG.length + 2]);
  const than = e('tbody');
  than.append(dau, ...hang.map((h) => { const r = e('tr'); r.append(e('th', h[8]), ...h.slice(0, 8).map((v) => e('td', v, typeof v === 'number' || /%$/.test(v) ? 'bt-so' : ''))); return r; }));
  for (let i = 0; i < 12; i++) { const r = e('tr'); r.append(e('th', DONG.length + 3 + i), ...COT.map(() => e('td', ''))); than.append(r); }
  const tren = e('thead'); tren.append(chu); bang.append(tren, than);
  const ten = e('span', 'A1', 'bt-ten');
  let chon;
  const chonO = (td) => { chon?.classList.remove('bt-chon'); chon = td; td.classList.add('bt-chon'); ten.textContent = String.fromCharCode(64 + td.cellIndex) + td.parentNode.firstChild.textContent; o.textContent = td.textContent; };
  bang.addEventListener('click', (ev) => { const td = ev.target.closest('td'); if (td) chonO(td); });
  const muc = e('div', null, 'bt-menu'); muc.append(...['Tệp', 'Chỉnh sửa', 'Xem', 'Chèn', 'Dữ liệu', 'Trợ giúp'].map((x) => e('span', x)));
  const cong = e('div', null, 'bt-thanh'); cong.append(ten, e('i', 'fx'), o);
  const cuon = e('div', null, 'bt-cuon'); cuon.append(bang);
  const the = e('div', null, 'bt-the'), hai = e('button', 'Trang tính 2'); hai.type = 'button'; hai.addEventListener('click', ve); hai.setAttribute('aria-label', 'Trang tính 2, bấm để quay lại Chán Việc');
  the.append(e('b', 'Tuần 52'), hai);
  cha.replaceChildren(e('p', 'Bao_cao_tien_do_tuan_52', 'bt-tua'), muc, cong, cuon, the);
  chonO(than.rows[2].cells[2]);
}
