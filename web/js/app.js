import { LEN, bamLen, dai, docCaiDat, docLen, docLuong, dongHo, khoaNgay, lenCua, loiCaiDat, ngayLe, quyDoi, sapNghi, tien, tienMs, toiLuong, toiTet, trangThai } from './gio.js';
import { DAU, MAT, TU_DIEN, cauNoi, danhHieu, doan } from './chu.js';
import { LOI_DUNG, TUA_DUNG } from './an-toan.js';
import { LOI_NHAN, LY_DO, MUC, gon, soDon, vietDon } from './don.js';
import { NHAN_TIN, NHOM_NHAN } from './nhan.js';
import { O_NAM, kyTong, so as soChu, tongNam } from './nam.js';
import { svg } from './hinh.js';
import { giamChuyenDong, phaoGiay, rung } from './hieu-ung.js';
import { taoFile, veDon, vePhieu } from './anh.js';
import { dungBang } from './sep.js';

const $ = (id) => document.getElementById(id);
function h(the, thuoc = {}, ...con) {
  const e = document.createElement(the);
  for (const [k, v] of Object.entries(thuoc)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v != null && v !== false) e.setAttribute(k, v);
  }
  e.append(...con.filter((x) => x != null));
  return e;
}
/** Chỉ ghi khi chữ đổi, để đồng hồ chạy không làm trình duyệt vẽ lại vô ích. */
const chu = (id, s) => { const e = $(id); if (e.textContent !== s) e.textContent = s; };
const DIA_CHI = location.href.split(/[?#]/)[0];
const doc = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const ghi = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const PHAO = ['#ffd84d', '#e33b36', '#4fae78', '#fffdf5', '#8fd0ee', '#ff8a5c'];
const ngayChu = (d) => [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((x) => String(x).padStart(2, '0')).join('/');

let hen;
function bao(s) { $('bao').textContent = s; $('bao').hidden = false; clearTimeout(hen); hen = setTimeout(() => { $('bao').hidden = true; }, 4500); }

// ---------- Trang: mỗi trang một hash để nút Back của điện thoại hoạt động ----------

const TUA = { gio: document.title, don: 'Đơn xin nghỉ việc · Chán Việc', khe: 'Nói khéo · Chán Việc', nam: 'Tổng kết năm · Chán Việc' };
let coDon = false, dangGia = false, tuaThat = document.title;
function datTua(s) { tuaThat = s; if (!dangGia) document.title = s; }
function doiTrang({ dau = false } = {}) {
  const raDon = coDon && location.hash === '#to-don';
  const nao = ['#don', '#to-don'].includes(location.hash) ? 'don' : location.hash === '#noi-kheo' ? 'khe' : location.hash === '#tong-ket' ? 'nam' : 'gio';
  for (const k of Object.keys(TUA)) {
    $(`trang-${k}`).hidden = k !== nao;
    if (k === nao) { $(`tab-${k}`).setAttribute('aria-current', 'page'); datTua(TUA[k]); } else $(`tab-${k}`).removeAttribute('aria-current');
  }
  $('phieu-don').hidden = raDon; $('kq').hidden = !raDon;
  if ($('hop-anh').open) $('hop-anh').close();
  if (dau) return;
  $('bao').hidden = true;
  scrollTo(0, 0);
  if (raDon) $('kq-tua').focus({ preventScroll: true });
}
addEventListener('hashchange', () => doiTrang());
/** Đang ở đúng hash đó (tải lại trang, hoặc bấm Back về) thì không có hashchange, nên phải tự đổi trang. */
const toi = (hash) => { if (location.hash === hash) doiTrang(); else location.hash = hash; };

// ---------- Ảnh: gửi hoặc lưu ----------

async function guiLink(o) {
  try { if (navigator.share) { await navigator.share({ title: 'Chán Việc', text: 'Đồng hồ đếm tới giờ về, kèm nút "Sếp tới!".', url: DIA_CHI }); return; } }
  catch (e) { if (e?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(DIA_CHI); o('Đã sao chép link.'); } catch { o(DIA_CHI); }
}
/** Ảnh kèm nút. `lop`: { giay, dau } để đóng dấu trước mắt người xem. File tạo sẵn vì Safari chỉ cho mở bảng chia sẻ ngay trong lúc bấm nút. */
async function oAnh(canvas, tenFile, moTa, lop) {
  const f = await taoFile(canvas, tenFile), dong = h('p', { class: 'mo nho', role: 'status' });
  const luu = () => {
    const url = URL.createObjectURL(f); h('a', { href: url, download: f.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    dong.textContent = 'Đã tải ảnh về máy. Không thấy ảnh thì nhấn giữ vào ảnh để lưu.';
  };
  const gui = async () => { try { await navigator.share({ files: [f] }); } catch (e) { if (e?.name !== 'AbortError') luu(); } };
  const co = !!navigator.canShare?.({ files: [f] }), dongDau = lop && !giamChuyenDong();
  // Dùng data URL để nhấn giữ lưu được cả trong trình duyệt của Facebook, Zalo.
  const du = canvas.toDataURL('image/png');
  const anh = h('img', { src: dongDau ? lop.giay.toDataURL('image/png') : du, alt: moTa, width: canvas.width, height: canvas.height });
  const dau = dongDau ? h('img', { class: 'dong-dau', src: lop.dau.toDataURL('image/png'), alt: '' }) : null;
  if (dau) setTimeout(() => { rung(40); anh.src = du; anh.decode().catch(() => {}).then(() => dau.remove()); }, 750);
  return h('div', { class: 'o-anh' }, h('div', { class: 'khung-anh' }, anh, dau),
    h('div', { class: 'nut-hang' },
      co ? h('button', { class: 'nut chinh', type: 'button', onclick: gui }, 'Gửi ảnh') : null,
      h('button', { class: co ? 'nut' : 'nut chinh', type: 'button', onclick: luu }, 'Lưu ảnh'),
      h('button', { class: 'nut', type: 'button', onclick: () => guiLink((t) => { dong.textContent = t; }) }, 'Gửi link')), dong);
}
/** Mở hộp ảnh với một phiếu; lỗi vẽ thì báo. */
async function moPhieu(p, tenFile) {
  try { $('hop-anh-than').replaceChildren(await oAnh(vePhieu(p), tenFile, `${p.tua}, ${p.tren}: ${p.so} ${p.duoi}. ${p.dong.map((x) => x.join(': ')).join('. ')}. ${p.nhanDanhHieu}: ${p.danhHieu}.`)); }
  catch (e) { bao(e.message); return; }
  if (dangGia) return; // sếp tới trong lúc đang vẽ ảnh
  chu('hop-anh-tua', p.tua); $('hop-anh').showModal(); $('hop-anh-tua').focus({ preventScroll: true });
}
$('hop-anh').addEventListener('click', (e) => { if (e.target === $('hop-anh') || e.target.closest('[data-dong]')) $('hop-anh').close(); });

// ---------- Đồng hồ ----------

const K_CD = 'chan_viec_cai_dat', K_LEN = 'chan_viec_len', K_VE = 'chan_viec_da_ve';
let cd = docCaiDat(doc(K_CD)), len = docLen(doc(K_LEN), new Date()), matCu = '', loaiCu = '';
const luuCd = () => { if (!ghi(K_CD, JSON.stringify(cd))) bao('Trình duyệt không cho lưu. Cài đặt sẽ mất khi đóng trang.'); };

for (const [k, n] of Object.entries(LEN)) {
  $('len').append(h('button', { type: 'button', class: 'len', 'data-loai': k, 'aria-pressed': 'false', onclick: () => { len = bamLen(cd, len, k, new Date()); ghi(K_LEN, JSON.stringify(len)); rung(12); ve(); } },
    svg(k), h('span', { class: 'len-ten' }, n), h('b', { id: `len-${k}` })));
}

const NHAN = { nghi: 'Hôm nay nghỉ', truoc: 'Còn tới giờ vào', lam: 'Còn tới giờ về', trua: 'Đang nghỉ trưa, còn tới giờ về', sau: 'Hết giờ rồi' };
function ve() {
  const now = new Date(), t = trangThai(cd, now), d = doan(t), ms = tienMs(cd, now);
  if (len.ngay !== khoaNgay(now)) { len = docLen(null, now); ghi(K_LEN, JSON.stringify(len)); }
  const le = ngayLe(cd, now), khoa = khoaNgay(now), nghiHan = t.loai === 'nghi';
  chu('nhan', nghiHan && le ? `Nghỉ lễ: ${le}` : NHAN[t.loai]);
  chu('con', t.loai === 'nghi' ? 'Tự do' : t.loai === 'sau' ? 'Về thôi!' : dongHo(t.con));
  if (matCu !== MAT[d]) { matCu = MAT[d]; $('mat').replaceChildren(svg(matCu)); $('di').replaceChildren(svg(matCu)); }
  $('thanh').style.setProperty('--p', t.phan.toFixed(4));
  chu('phan', `${Math.floor(t.phan * 100)}% ngày công`);
  $('khoi-tien').hidden = !cd.luong || t.loai === 'nghi'; $('moi-luong').hidden = !!cd.luong;
  if (cd.luong) { const da = t.da * ms; chu('tien', tien(da)); chu('quy-doi', quyDoi(da)); }

  const sap = sapNghi(cd, now), l = toiLuong(cd, now), tet = toiTet(now);
  chu('moc-ten', !nghiHan && sap ? sap.ten : 'Cuối tuần'); chu('moc-tuan', nghiHan ? 'Đang nghỉ' : sap ? dai(sap.luc - now) : 'Chưa thấy đâu');
  chu('noi', cauNoi(d, { ngay: now.getDate(), thu: now.getDay(), luong: !l, le: sap?.ten === 'Nghỉ lễ' && khoaNgay(sap.luc) === khoa }));
  chu('moc-luong', l ? `${l} ngày` : 'Hôm nay!');
  $('o-tet').hidden = tet == null; if (tet != null) chu('moc-tet', tet ? `${tet} ngày` : 'Hôm nay!');

  const lam = t.loai === 'lam';
  let tong = 0;
  for (const b of $('len').children) {
    const k = b.dataset.loai, x = lenCua(cd, len, k, now), dang = len.dang?.loai === k; tong += x;
    b.disabled = !lam && !dang; b.setAttribute('aria-pressed', String(dang));
    chu(`len-${k}`, dang ? dongHo(x) : x >= 60_000 ? dai(x) : x > 0 ? 'Dưới 1 phút' : 'Bấm để đo');
  }
  chu('len-tong', !lam && !len.dang ? (tong >= 60_000 ? `Hôm nay đã nghỉ lén ${dai(tong)}${cd.luong ? `, trị giá ${tien(tong * ms)}` : ''}.` : 'Ngoài giờ làm thì không cần lén.') : cd.luong && tong > 0 ? `Tổng cộng ${tien(tong * ms)} tiền lương cho việc không làm việc.` : 'Chỉ tính thời gian trong giờ làm.');

  chu('nghi-nay', nghiHan ? (cd.nghiNgay === khoa ? 'Hôm nay tôi đi làm lại' : 'Hôm nay vẫn làm') : 'Hôm nay tôi nghỉ');
  $('moi-nam').hidden = ![11, 0].includes(now.getMonth());
  // Vừa hết giờ, hoặc mở trang lần đầu sau giờ về: ăn mừng một lần mỗi ngày. Đang che màn hình hay ở trang khác thì để dành tới lúc quay lại.
  const vuaHet = t.loai === 'sau' && loaiCu !== 'sau', thay = !dangGia && !$('trang-gio').hidden;
  if (vuaHet && thay && doc(K_VE) !== khoaNgay(now)) { ghi(K_VE, khoaNgay(now)); phaoGiay(PHAO, document.body, 150); rung([60, 60, 160]); }
  if (!vuaHet || thay) loaiCu = t.loai;
}
/** Tiền nhảy từng đồng nên cập nhật nhanh; không có lương hoặc máy giảm chuyển động thì mỗi giây một lần. */
let nhip;
function chay() { clearInterval(nhip); ve(); if (!document.hidden) nhip = setInterval(ve, cd.luong && !giamChuyenDong() ? 200 : 1000); }
document.addEventListener('visibilitychange', chay);
$('nghi-nay').addEventListener('click', () => { const now = new Date(), k = khoaNgay(now);
  // Bỏ dấu cũ trước; lịch thường chưa đúng ý thì mới đánh dấu riêng cho hôm nay.
  const lam = trangThai(cd, now).loai === 'nghi', tron = { ...cd, nghiNgay: '', lamNgay: '' };
  cd = (trangThai(tron, now).loai !== 'nghi') === lam ? tron : { ...tron, [lam ? 'lamNgay' : 'nghiNgay']: k };
  luuCd(); ve();
});
$('moi-luong').addEventListener('click', () => { $('cai-dat').open = true; $('luong').focus(); });

const THU = [[1, 'T2'], [2, 'T3'], [3, 'T4'], [4, 'T5'], [5, 'T6'], [6, 'T7'], [0, 'CN']];
$('ngay-lam').append(...THU.map(([v, n]) => h('label', {}, h('input', { type: 'checkbox', name: 'ngay', value: v }), h('span', {}, n))));
function dienCaiDat() {
  for (const k of ['vao', 'ra', 'nghiTu', 'nghiDen']) $(k).value = cd[k];
  for (const x of $('ngay-lam').querySelectorAll('input')) x.checked = cd.ngay.includes(Number(x.value));
  $('luong').value = cd.luong ? String(cd.luong / 1e6).replace('.', ',') : '';
  $('ngay-luong').value = cd.ngayLuong; $('hien-tien').checked = cd.hienTien; $('le').checked = cd.le;
  for (const k of ['nghiTuNgay', 'nghiDenNgay']) $(k).value = cd[k];
}
$('cd').addEventListener('submit', (e) => {
  e.preventDefault();
  const moi = { ...cd, ngay: [...$('ngay-lam').querySelectorAll('input:checked')].map((x) => Number(x.value)), luong: docLuong($('luong').value), ngayLuong: Math.round(Number($('ngay-luong').value)), hienTien: $('hien-tien').checked, le: $('le').checked, nghiTuNgay: $('nghiTuNgay').value, nghiDenNgay: $('nghiDenNgay').value };
  for (const k of ['vao', 'ra', 'nghiTu', 'nghiDen']) moi[k] = $(k).value.slice(0, 5);
  const loi = loiCaiDat(moi) || (moi.ngayLuong >= 1 && moi.ngayLuong <= 31 ? '' : 'Ngày lương là số từ 1 đến 31.');
  chu('cd-loi', loi); if (loi) return;
  cd = moi; luuCd(); dienCaiDat(); $('cai-dat').open = false; chay(); bao('Đã lưu trên máy này.'); scrollTo({ top: 0, behavior: giamChuyenDong() ? 'auto' : 'smooth' });
});
$('xoa').addEventListener('click', () => {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('chan_viec_')) localStorage.removeItem(k); } catch { /* không có gì để xóa */ }
  cd = docCaiDat(null); len = docLen(null, new Date()); $('ten').value = ''; so = 0; for (const [k, , md] of O_NAM) $(`nam-${k}`).value = md; dienCaiDat(); chay(); bao('Đã xóa giờ làm, lương và mọi thứ trang này lưu.');
});
addEventListener('storage', (e) => { if (e.key === K_CD || e.key === K_LEN || e.key === null) { cd = docCaiDat(doc(K_CD)); len = docLen(doc(K_LEN), new Date()); dienCaiDat(); chay(); } });

$('khoe').addEventListener('click', () => {
  const now = new Date(), t = trangThai(cd, now), x = Object.fromEntries(Object.keys(LEN).map((k) => [k, lenCua(cd, len, k, now)])), dh = danhHieu(x, t.loai);
  const dong = [t.loai === 'truoc' ? ['Còn tới giờ vào', dongHo(t.con)] : t.loai === 'sau' || t.loai === 'nghi' ? ['Tình trạng', t.loai === 'sau' ? 'Hết giờ' : 'Đang nghỉ'] : ['Còn tới giờ về', dongHo(t.con)],
    ['Đi vệ sinh có lương', dai(x.ve)], ['Lướt điện thoại', dai(x.luot)], ['Ngồi họp', dai(x.hop)]];
  if (cd.luong && cd.hienTien) dong.push(['Đã kiếm được', tien(t.da * tienMs(cd, now))]);
  moPhieu({ tren: ngayChu(now), tua: 'Phiếu tự chấm công', so: `${Math.floor(t.phan * 100)}%`, duoi: 'ngày công đã trôi qua', mat: MAT[doan(t)], phan: t.phan, dong, nhanDanhHieu: 'Danh hiệu hôm nay', danhHieu: dh, dau: DAU[t.loai] }, 'phieu-tu-cham-cong.png');
});

// ---------- Đơn nghỉ việc ----------

const K_SO = 'chan_viec_so_don', K_TEN = 'chan_viec_ten', donE = $('phieu-don');
const chon = (ten, ds) => ds.map((x) => h('label', {}, h('input', { type: 'radio', name: ten, value: x.id }), h('span', {}, x.hinh ? svg(x.hinh) : null, x.nhan)));
$('o-ly-do').append(...chon('lyDo', LY_DO)); $('o-muc').append(...chon('muc', MUC));
$('ten').value = gon(doc(K_TEN), 30);
let lan = 0, so = Math.max(0, Math.floor(Number(doc(K_SO))) || 0);
async function raDon(soMoi) {
  const now = new Date(), f = Object.fromEntries(new FormData(donE)), r = vietDon({ ...f, lan, conTet: toiTet(now), so: soMoi });
  if (r.loi) {
    chu('loi', r.loi);
    const o = $(`o-${r.o}`).querySelector('input'); o.focus({ preventScroll: true }); o.closest('fieldset').scrollIntoView({ block: 'center' });
    return false;
  }
  const dung = r.muc === 'dung';
  chu('kq-tua', dung ? TUA_DUNG : 'Đơn đã viết, chưa gửi'); $('viet-lai').hidden = dung;
  if (dung) { $('kq-than').replaceChildren(h('p', { class: 'that-long' }, LOI_DUNG)); $('loi-nhan').hidden = true; coDon = true; return 'dung'; }
  const n = `Ngày ${ngayChu(now)}`, s = soDon(soMoi);
  try { $('kq-than').replaceChildren(await oAnh(veDon(r, n, s), 'don-nghi-viec-chua-gui.png', `${s}. ${r.mo} ${r.ly} ${r.xin} Người làm đơn: ${r.ten}. Con dấu: ${r.dau.join(' ')}.`, { giay: veDon(r, n, s, 'giay'), dau: veDon(r, n, s, 'dau') })); }
  catch (e) { chu('loi', e.message); return false; }
  $('loi-nhan').hidden = f.muc !== 'nang';
  coDon = true;
  return true;
}
donE.addEventListener('input', () => chu('loi', ''));
donE.addEventListener('submit', async (e) => {
  e.preventDefault(); lan = 0;
  const kq = await raDon(so + 1); if (!kq) return;
  if (kq !== 'dung') { so++; ghi(K_SO, String(so)); ghi(K_TEN, gon($('ten').value, 30)); }
  toi('#to-don');
});
$('viet-lai').addEventListener('click', () => { lan++; raDon(so); });
$('don-khac').addEventListener('click', () => { location.hash = '#don'; });
chu('loi-nhan', LOI_NHAN);

// ---------- Máy dịch tin nhắn ----------

const K_AI = 'chan_viec_gui_ai';
$('nhom-nhan').append(...chon('nhomNhan', Object.entries(NHOM_NHAN).map(([id, nhan]) => ({ id, nhan }))));
$('gui-ai').append(...chon('guiAi', [{ id: 'sep', nhan: 'Gửi sếp, khách' }, { id: 'ban', nhan: 'Gửi đồng nghiệp' }]));
const lay = (o, v) => o.querySelector(`input[value="${v}"]`), dangChon = (o) => o.querySelector('input:checked').value;
lay($('nhom-nhan'), 'tu').checked = true;
lay($('gui-ai'), doc(K_AI) === 'ban' ? 'ban' : 'sep').checked = true;
function veNhan() {
  const ai = dangChon($('gui-ai'));
  $('nhan-ds').replaceChildren(...NHAN_TIN.filter((x) => x.nhom === dangChon($('nhom-nhan'))).map((x) => {
    const cau = h('p', { class: 'gui' }, x[ai]);
    const chep = async () => {
      try { await navigator.clipboard.writeText(x[ai]); bao('Đã chép. Đọc lại một lần rồi hẵng gửi.'); }
      catch { getSelection().selectAllChildren(cau); bao('Máy không cho chép tự động. Câu đã được bôi đen, bạn chép tay nhé.'); }
    };
    return h('div', { class: 'the tin' }, h('p', { class: 'nghi' }, `“${x.nghi}”`), cau, h('button', { class: 'nut', type: 'button', onclick: chep, 'aria-label': `Chép câu: ${x[ai]}` }, 'Chép'));
  }));
}
$('may-dich').addEventListener('change', () => { ghi(K_AI, dangChon($('gui-ai'))); veNhan(); });
veNhan();

// ---------- Tổng kết năm ----------

const K_NAM = 'chan_viec_nam', ky = kyTong(new Date());
let namCu = {}; try { namCu = JSON.parse(doc(K_NAM)) ?? {}; } catch { /* dùng số mặc định */ }
$('o-nam').append(...O_NAM.map(([k, nhan, md, , dv]) => h('div', { class: 'o' }, h('label', { for: `nam-${k}` }, nhan, ' ', h('span', { class: 'mo' }, dv === 'tháng' ? '' : `(${dv})`)),
  h('input', { id: `nam-${k}`, name: k, type: 'text', inputmode: 'decimal', autocomplete: 'off', value: typeof namCu[k] === 'string' ? namCu[k].slice(0, 6) : md }))));
chu('nam-tua', `Năm ${ky.nam} của bạn`); chu('moi-nam', `Xem tổng kết năm ${ky.nam} đi làm`);
chu('nam-ky', ky.du ? 'Tính cả năm, đã trừ ngày lễ và ngày nghỉ hằng tuần.' : 'Tính từ đầu năm tới hôm nay, đã trừ ngày lễ và ngày nghỉ hằng tuần.');
$('f-nam').addEventListener('input', () => chu('nam-loi', ''));
$('f-nam').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData($('f-nam'))), r = tongNam(cd, f, new Date());
  if (r.loi) { chu('nam-loi', r.loi); $(`nam-${r.o}`).focus(); return; }
  ghi(K_NAM, JSON.stringify(f));
  moPhieu({ tren: `NĂM ${r.nam}`, tua: 'Một năm đi làm', so: soChu(r.lam, 1), duoi: r.du ? 'ngày công đã đi qua' : 'ngày công tính tới hôm nay', mat: 'suong', phan: 1, dong: r.dong, nhanDanhHieu: `Danh hiệu năm ${r.nam}`, danhHieu: r.danhHieu, dau: r.du ? ['ĐÃ QUA', `NĂM ${r.nam}`] : ['VẪN', 'ĐANG LÀM'] }, `tong-ket-di-lam-${r.nam}.png`);
});

// ---------- Từ điển ----------

let tu = new Date().getDate() % TU_DIEN.length;
function veTu() { chu('tu-cau', `“${TU_DIEN[tu][0]}”`); chu('tu-nghia', TU_DIEN[tu][1]); const t = $('the-tu'); t.classList.remove('lat'); void t.offsetWidth; t.classList.add('lat'); }
$('tu-khac').addEventListener('click', () => { tu = (tu + 1 + Math.floor(Math.random() * (TU_DIEN.length - 1))) % TU_DIEN.length; veTu(); });
chu('tu-het', `Xem cả ${TU_DIEN.length} câu`);
$('tu-ds').append(...TU_DIEN.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b))));
veTu();

// ---------- Sếp tới! ----------

const bieuTuong = document.querySelector('link[rel=icon]');
let cuon = 0, truocDo;
function sepToi(co) {
  if (dangGia === co) return;
  dangGia = co;
  if (co) { cuon = scrollY; truocDo = document.activeElement; if ($('hop-anh').open) $('hop-anh').close(); document.querySelectorAll('.bay').forEach((x) => x.remove()); if (!$('bang-tinh').firstChild) dungBang($('bang-tinh'), () => sepToi(false)); }
  $('bang-tinh').hidden = !co; $('that').hidden = co;
  document.title = co ? 'Bao_cao_tien_do_tuan_52' : tuaThat;
  bieuTuong.href = co ? 'bang.svg' : 'icon.svg';
  document.documentElement.classList.toggle('gia', co);
  scrollTo(0, co ? 0 : cuon);
  if (co) $('bang-tinh').focus({ preventScroll: true }); else { truocDo?.focus?.({ preventScroll: true }); chay(); }
}
for (const k of ['sep', 'sep-2']) $(k).addEventListener('click', () => sepToi(true));
addEventListener('keydown', (e) => { if (e.key !== 'Escape' || e.isComposing || $('hop-anh').open) return; e.preventDefault(); sepToi(!dangGia); });

dienCaiDat();
doiTrang({ dau: true });
chay();
