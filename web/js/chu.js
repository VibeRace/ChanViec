/** Câu chữ của đồng hồ và từ điển công sở. Trêu công việc, không trêu nghề hay đồng nghiệp nào. */

/** Câu trạng thái: chọn theo ngày để cả ngày không nhảy loạn. */
export const NOI = {
  truoc: ['Chưa tới giờ. Nghĩ về công việc lúc này là làm thêm không lương.', 'Còn sớm. Cà phê trước, lý tưởng sau.', 'Chưa vào giờ. Cứ đi chậm, công ty không chạy mất.', 'Giờ này việc quan trọng nhất là bữa sáng.'],
  dau: ['Máy đã bật, người thì chưa.', 'Đang khởi động. Vui lòng không giao việc.', 'Đang đọc tin nhắn tối qua và ước là chưa đọc.', 'Bước đầu tiên trong ngày: nhớ lại mật khẩu.'],
  sang: ['Đang vào guồng, hoặc đang giả vờ rất giỏi.', 'Buổi sáng làm được nhiều nhất, nếu không có họp.', 'Đang tập trung. Nghĩa là chỉ mở mười hai thẻ.', 'Việc khó làm trước. Hoặc pha thêm ly nữa rồi tính.', 'Còn lâu mới trưa, nhưng đã có người hỏi ăn gì.'],
  trua: ['Giờ nghỉ trưa. Đồng hồ tiền tạm dừng, bụng thì không.', 'Đang ăn. Việc nào cũng đợi được một bát cơm.', 'Chợp mắt mười lăm phút thôi. Nhớ đặt báo thức.', 'Bàn chuyện công việc lúc ăn là phạm luật bữa trưa.'],
  chieu: ['Đầu giờ chiều. Mắt mở nhưng không nhìn.', 'Giờ này ai cũng đang đọc lại một dòng ba lần.', 'Ly cà phê thứ hai đang gánh cả phòng.', 'Đứng dậy đi một vòng đi. Lưng bạn xin đấy.', 'Chiều dài là vì nó dài thật, không phải do bạn.'],
  sap: ['Sắp được về. Đừng nhận việc mới.', 'Dọn bàn chậm rãi, tránh nhìn vào mắt sếp.', 'Lưu file. Lưu thêm lần nữa. Rồi về.', 'Tin nhắn tới lúc này nên để sáng mai đọc.'],
  sau: ['Hết giờ. Việc còn lại là việc của ngày mai.', 'Về đi. Công ty vẫn đứng vững khi bạn ăn tối.', 'Xong một ngày. Không cần xuất sắc, xong là được.', 'Tắt thông báo nhóm công việc. Thế giới vẫn quay.'],
  nghi: ['Hôm nay nghỉ. Trang này không có việc gì cho bạn.', 'Ngày nghỉ. Mở trang này là hơi nhớ công ty rồi đấy.', 'Hôm nay lịch chỉ có một mục: không có mục nào.', 'Nghỉ thì nghỉ hẳn. Đừng mở mail xem một chút.'],
};
/** Câu cho dịp riêng, được ưu tiên hơn câu thường. Khóa là đoạn trong ngày. */
const DIP = {
  hai: { truoc: 'Thứ Hai. Hãy nhẹ nhàng với bản thân.', dau: 'Sáng thứ Hai. Chỉ cần có mặt đã là thành tích.', sang: 'Thứ Hai trôi chậm hơn. Khoa học chưa giải thích được.', sau: 'Xong thứ Hai. Phần khó nhất của tuần đã qua.' },
  tu: { chieu: 'Chiều thứ Tư, đúng giữa tuần. Từ đây là xuống dốc.' },
  sau: { sang: 'Thứ Sáu. Mọi việc bỗng dễ chịu hơn một chút.', chieu: 'Chiều thứ Sáu. Đừng đụng vào thứ gì đang chạy tốt.', sap: 'Sắp hết thứ Sáu. Ai rủ họp lúc này là không có tình người.', sau: 'Hết tuần rồi. Thứ Hai là chuyện của người khác, tạm thời.' },
  luong: { dau: 'Hôm nay có lương. Tự nhiên thấy yêu nghề.', sang: 'Ngày lương. Mở ứng dụng ngân hàng lần thứ tư cũng không sao.', chieu: 'Ngày lương. Tiền vào rồi, đang chuẩn bị ra.' },
  le: { dau: 'Ngày làm cuối trước lễ. Người ở đây, hồn đã về quê.', sang: 'Mai nghỉ lễ. Mọi việc đều để sau lễ được.', chieu: 'Mai nghỉ lễ. Ai còn làm việc nghiêm túc giờ này?', sap: 'Sắp nghỉ lễ. Đặt thư trả lời tự động rồi về.', sau: 'Nghỉ lễ thôi. Hẹn gặp lại sau, công việc.' },
};
/** @param x { ngay: ngày trong tháng, thu: 0–6, luong: hôm nay có lương, le: mai nghỉ lễ } */
export function cauNoi(d, x) {
  for (const k of [x.le && 'le', x.luong && 'luong', { 1: 'hai', 3: 'tu', 5: 'sau' }[x.thu]]) if (k && DIP[k][d]) return DIP[k][d];
  return NOI[d][x.ngay % NOI[d].length];
}
/** Đoạn trong ngày, cũng là tên khuôn mặt trong hinh.js qua MAT. */
export function doan({ loai, phan }) {
  if (loai !== 'lam') return loai;
  return phan < 0.12 ? 'dau' : phan < 0.5 ? 'sang' : phan < 0.85 ? 'chieu' : 'sap';
}
export const MAT = { truoc: 'ngu', dau: 'ngu', sang: 'lam', trua: 'an', chieu: 'duoi', sap: 'vui', sau: 'suong', nghi: 'suong' };
export const DAU = { truoc: ['CHƯA', 'TỚI GIỜ'], lam: ['CHƯA', 'ĐƯỢC VỀ'], trua: ['ĐANG', 'ĂN CƠM'], sau: ['ĐÃ', 'ĐƯỢC VỀ'], nghi: ['NGHỈ', 'THẬT RỒI'] };

/** Danh hiệu trong ngày từ thời gian nghỉ lén (mili giây). */
export function danhHieu({ ve, luot, hop }, loai) {
  const p = (x) => x / 60_000;
  if (p(hop) >= 120) return 'Cư dân phòng họp';
  if (p(ve) >= 30) return 'Cổ đông nhà vệ sinh';
  if (p(luot) >= 45) return 'Chuyên viên lướt cao cấp';
  if (p(ve + luot) >= 60) return 'Nhà đầu tư thời gian';
  if (p(hop) >= 60) return 'Người gật đầu chuyên nghiệp';
  if (p(ve + luot + hop) >= 15) return 'Người biết giữ sức';
  return loai === 'sau' ? 'Người sống sót' : loai === 'nghi' ? 'Người tự do' : 'Người đang cố';
}

/** [câu nghe được, nghĩa thật]. */
export const TU_DIEN = [
  ['Khi nào rảnh em xem giúp anh nhé', 'Ngay bây giờ.'],
  ['Việc này nhỏ thôi, năm phút là xong', 'Tối nay về trễ.'],
  ['Mình họp nhanh mười lăm phút', 'Một tiếng rưỡi.'],
  ['Để anh suy nghĩ thêm', 'Không.'],
  ['Ý tưởng hay, mình ghi nhận', 'Sẽ không ai nhắc lại nữa.'],
  ['Em chủ động giúp chị phần này', 'Chị cũng không biết phần này là gì.'],
  ['Môi trường trẻ trung, năng động', 'Có bàn bi lắc và không có ai chơi.'],
  ['Chịu được áp lực cao', 'Áp lực cao.'],
  ['Lương thỏa thuận', 'Thỏa thuận xuống.'],
  ['Công ty mình như một gia đình', 'Cuối tuần cũng gọi.'],
  ['Mình linh hoạt giờ giấc nhé', 'Linh hoạt về phía trễ.'],
  ['Em gửi lại file giúp chị', 'File ở ngay trên, nhưng chị không kéo lên.'],
  ['Như đã trao đổi', 'Em nói lần này là lần thứ ba.'],
  ['Em xin phép nhắc lại ạ', 'Em sắp hết kiên nhẫn ạ.'],
  ['Mọi người có câu hỏi gì không?', 'Đừng hỏi, để còn đi ăn.'],
  ['Đang xử lý ạ', 'Vừa mới mở ra xem.'],
  ['Em bị mất mạng', 'Em bị mất hứng.'],
  ['Mình chốt lại nhé', 'Tuần sau sẽ chốt lại lần nữa.'],
  ['Bản cuối', 'Bản cuối thứ nhất.'],
  ['Khách chỉ sửa chút xíu', 'Làm lại từ đầu.'],
  ['Cái này ai làm vậy?', 'Đã biết là ai làm.'],
  ['Anh hoàn toàn tin em', 'Có gì thì em chịu.'],
  ['Cơ hội để em phát triển', 'Thêm việc, chưa thêm lương.'],
  ['Đã nhận', 'Đã thấy, chưa đọc.'],
  ['Mình cần người đa năng', 'Một người, ba việc, một lương.'],
  ['Để anh hỏi lại sếp', 'Để anh quên giúp em.'],
  ['Phần này để sau nhé', 'Phần này sẽ không bao giờ có.'],
  ['Em làm nhanh giúp anh, làm đơn giản thôi', 'Đơn giản lúc nói.'],
  ['Mọi người chủ động nhé', 'Chưa ai được phân công.'],
  ['Chị góp ý nhẹ thôi', 'Mời em ngồi xuống.'],
  ['Mình cùng chịu trách nhiệm', 'Em ký tên vào đây.'],
  ['Em gửi mail để có gì còn xem lại', 'Để có gì còn có bằng chứng.'],
  ['Theo em được biết', 'Em nghe ở chỗ pha cà phê.'],
  ['Em không rõ phần này lắm', 'Em rõ, nhưng nói ra thì thành việc của em.'],
  ['Để em kiểm tra lại', 'Để em làm luôn bây giờ.'],
  ['Mạng nhà em hơi chập chờn', 'Em vừa ngủ dậy.'],
  ['Em đang trên đường tới', 'Em đang tìm chìa khóa xe.'],
  ['Mình ngồi lại với nhau một chút', 'Sắp có chuyện.'],
  ['Thưởng theo năng lực', 'Năng lực của công ty.'],
  ['Lương sẽ được xem xét', 'Xem, rồi xét, rồi xem tiếp.'],
  ['Hoạt động gắn kết cuối tuần', 'Kéo co và không được vắng.'],
  ['Tài liệu có đủ trên hệ thống', 'Không ai nhớ ở đâu.'],
  ['Quy trình mới sẽ gọn hơn', 'Thêm hai biểu mẫu.'],
  ['Anh chỉ hỏi cho biết thôi', 'Chuẩn bị giải trình.'],
  ['Việc này hơi gấp', 'Hạn là hôm qua.'],
  ['Mình thử thêm một phương án nữa', 'Rồi quay lại phương án đầu.'],
  ['Em nghỉ phép vui nhé', 'Nhớ mang theo máy.'],
  ['Không có gì đâu', 'Có, rất nhiều.'],
];
