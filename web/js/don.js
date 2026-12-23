/** Lá đơn nghỉ việc không gửi. Không có DOM. `dau`: chữ trên con dấu, mỗi phần tử một dòng. */
import { nguyHiem } from './an-toan.js';

export const gon = (s, max = 40) => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();
export const LY_DO = [
  { id: 'thu-hai', nhan: 'Sáng thứ Hai', hinh: 'lich', viet: ['Sáng thứ Hai tới quá thường xuyên, trung bình mỗi tuần một lần.', 'Chủ nhật của em kết thúc từ ba giờ chiều, vì bắt đầu nghĩ tới thứ Hai.', 'Em đã thử yêu thứ Hai. Thứ Hai không đáp lại.'] },
  { id: 'hop', nhan: 'Họp về cuộc họp', hinh: 'hop', viet: ['Cuộc họp hôm qua kết luận rằng cần họp thêm một buổi.', 'Em đã dự một cuộc họp để chuẩn bị cho cuộc họp.', 'Em phát biểu một câu trong cuộc họp và được giao luôn việc đó.'] },
  { id: 'gap', nhan: 'Việc nào cũng gấp', hinh: 'dongho', viet: ['Việc giao lúc năm giờ chiều, hạn là bốn giờ.', 'Mọi việc đều gấp, nên em không còn biết việc nào gấp thật.', 'Việc gấp hôm trước vẫn nằm đó, vì có việc gấp hơn.'] },
  { id: 'luong', nhan: 'Lương bốc hơi', hinh: 'vi', viet: ['Lương về buổi sáng và đi hết trong buổi chiều.', 'Lương của em như phép màu: nhìn kỹ thì không thấy đâu.', 'Em nhận lương, trả nợ, rồi lại quen với việc chờ lương.'] },
  { id: 'dem', nhan: 'Tin nhắn mười giờ đêm', hinh: 'dem', viet: ['Tin nhắn "em ngủ chưa" lúc mười giờ đêm không phải để chúc ngủ ngon.', 'Nhóm công việc có 99 tin chưa đọc, trong đó 98 tin là "đã nhận".', 'Điện thoại rung lúc đêm khuya, tim em cũng rung theo.'] },
  { id: 'nho', nhan: 'Việc nhỏ năm phút', hinh: 'giay', viet: ['Việc "nhỏ thôi, năm phút là xong" đã bước sang tuần thứ ba.', 'Em làm nhanh nên được thưởng thêm việc.', 'Mỗi việc nhỏ đều dẫn theo ba việc nhỏ khác.'] },
  { id: 'xe', nhan: 'Kẹt xe', hinh: 'xe', viet: ['Đường tới công ty dài hơn cả buổi sáng làm việc.', 'Em đã xem hết biển số của chiếc xe phía trước.', 'Mỗi sáng em đi bốn cây số trong bốn mươi phút.'] },
  { id: 'lanh', nhan: 'Điều hòa mười sáu độ', hinh: 'lanh', viet: ['Phòng em để mười sáu độ, còn điều khiển thì không ai biết ở đâu.', 'Em mặc áo khoác mùa đông quanh năm, trong nhà.', 'Bên em có người mặc áo phao, người cầm quạt, và một cái điều khiển.'] },
  { id: 'in', nhan: 'Máy in kẹt giấy', hinh: 'mayin', viet: ['Máy in chỉ kẹt giấy khi em cần gấp, chưa bao giờ sai hẹn.', 'Em đã nói chuyện nhẹ nhàng với máy in. Nó vẫn không nghe.', 'Cả phòng có một máy in, và nó có lịch nghỉ nhiều hơn em.'] },
  { id: 'leu', nhan: 'Gắn kết cuối tuần', hinh: 'leu', viet: ['Cuối tuần gắn kết bằng kéo co, đầu tuần gắn kết bằng cao dán.', 'Em rất quý đồng nghiệp, từ thứ Hai đến thứ Sáu.', 'Trò chơi tập thể yêu cầu em nhảy bao bố lúc bảy giờ sáng.'] },
  { id: 'khoa', nhan: 'Mật khẩu đổi hoài', hinh: 'khoa', viet: ['Mật khẩu phải có chữ hoa, số, ký tự lạ và một chút nước mắt.', 'Mỗi tháng em đổi mật khẩu một lần, và quên hai lần.', 'Hệ thống khóa em ra ngoài. Em xem đó là một dấu hiệu.'] },
  { id: 'caphe', nhan: 'Hết cà phê', hinh: 'caphe', viet: ['Máy pha cà phê hỏng, kéo theo toàn bộ năng suất của phòng.', 'Người uống ly cuối cùng đã không pha thêm. Em không nói là ai.', 'Hợp đồng không ghi cà phê, nhưng em hiểu là có.'] },
];
export const MUC = [
  { id: 'nhe', nhan: 'Hơi chán', mo: ['Em viết đơn này trong lúc chờ cà phê nguội bớt.', 'Em viết đơn này cho đủ lệ, mỗi quý một lần.', 'Em chưa giận ai. Em chỉ muốn thử xem mẫu đơn trông thế nào.'], xin: ['Em xin nghỉ việc, hoặc xin thêm một ly cà phê, tùy cái nào duyệt nhanh hơn.', 'Nếu không được nghỉ việc, em xin nghỉ trưa dài thêm mười phút.', 'Em xin rút đơn ngay nếu chiều nay có người mời trà sữa.'] },
  { id: 'vua', nhan: 'Chán vừa', mo: ['Em đã mở file này bốn lần trong tháng. Lần này em viết tới dòng thứ hai.', 'Em viết đơn này trong giờ họp, với vẻ mặt đang ghi chép rất chăm.', 'Em đã tập đọc đơn này trước gương. Gương thấy hợp lý.'], xin: ['Em xin nghỉ ngay sau khi nhận đủ những gì đang chờ nhận.', 'Đơn có hiệu lực từ ngày em đủ can đảm bấm gửi.', 'Em xin nghỉ, sau khi trả xong tiền nhà tháng này và tháng sau.'] },
  { id: 'nang', nhan: 'Chán lắm rồi', mo: ['Em viết đơn này bằng phần pin cuối cùng còn lại trong người.', 'Em viết đơn này mà không cần mở mẫu, vì đã thuộc.', 'Em ngồi im mười phút trước khi viết dòng này.'], xin: ['Em xin ngủ một giấc thật dài trước khi quyết định bất cứ điều gì.', 'Em xin nghỉ vài hôm, tắt thông báo, rồi đọc lại đơn này sau.', 'Em xin một buổi chiều không ai gọi tên, rồi tính tiếp.'] },
];
const bam = (s) => { let n = 7; for (const k of s) n = (n * 31 + k.codePointAt(0)) >>> 0; return n; };

/** `lan`: số lần bấm "Viết lại"; `conTet`: số ngày tới Tết hoặc null; `so`: lá đơn thứ mấy. Trả { muc: 'dung' } nếu cần dừng đùa. */
export function vietDon({ lyDo, muc, ten, them, lan = 0, conTet = null, so = 1 }) {
  if (nguyHiem(ten, them)) return { muc: 'dung' };
  const l = LY_DO.find((x) => x.id === lyDo), m = MUC.find((x) => x.id === muc);
  if (!l) return { loi: 'Chọn lý do muốn nghỉ đã nhé.', o: 'ly-do' };
  if (!m) return { loi: 'Chọn mức độ chán.', o: 'muc' };
  const t = gon(ten, 30), k = bam(t + lyDo + muc) + lan;
  const dau = muc === 'nhe' ? ['SẾP ƠI', 'EM ĐÙA'] : muc === 'nang' ? ['ĐỂ', 'MAI TÍNH'] : conTet != null && conTet <= 120 ? ['CHỜ', 'THƯỞNG TẾT'] : ['CHỜ', 'LƯƠNG VỀ'];
  return { ten: t || 'Một người đang làm việc', hinh: l.hinh, mo: m.mo[Math.floor(k / 2) % 3], ly: gon(them, 90) || l.viet[k % 3], xin: m.xin[Math.floor(k / 3) % 3], dau, so };
}
export const soDon = (n) => `Đơn số ${String(n).padStart(3, '0')}, chưa gửi`;
/** Chọn "Chán lắm rồi" thì nói thêm một câu thật lòng, không đùa. */
export const LOI_NHAN = 'Nói thật một chút: nếu nhiều tuần liền bạn đều thấy thế này, mất ngủ hoặc không còn sức cho cả những việc mình thích, hãy kể với một người bạn tin hoặc gặp bác sĩ. Cần người lắng nghe, gọi đường dây Ngày Mai 096 306 1414 (13:00–20:30, thứ Tư đến Chủ nhật). Đang nguy cấp thì gọi 113 hoặc 115.';
