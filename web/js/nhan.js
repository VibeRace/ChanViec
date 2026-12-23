/**
 * Máy dịch tin nhắn: câu trong đầu → câu gửi được. `sep` để gửi sếp hoặc khách, `ban` để gửi đồng nghiệp.
 * Câu gửi đi phải dùng được thật: rõ việc, có đường tiếp theo, không nói dối.
 */
export const NHOM_NHAN = { tu: 'Từ chối', nhac: 'Nhắc việc', tre: 'Trễ hạn', hop: 'Họp', gio: 'Ngoài giờ', loi: 'Có lỗi', luong: 'Lương, phép', nho: 'Nhờ vả', xa: 'Xã giao' };
const n = (nhom, nghi, sep, ban) => ({ nhom, nghi, sep, ban });
export const NHAN_TIN = [
  n('tu', 'Việc này đâu phải của tôi', 'Dạ phần này em không trực tiếp phụ trách. Em xin chuyển tới đúng người để xử lý nhanh hơn ạ.', 'Phần này mình không phụ trách, để mình chỉ bạn đúng người hỏi cho nhanh nhé.'),
  n('tu', 'Tôi hết chỗ chứa rồi', 'Dạ tuần này em đang làm hai việc gấp. Anh/chị giúp em chọn việc nào làm trước, việc còn lại em xin dời sang tuần sau ạ.', 'Tuần này mình kín rồi. Nếu đợi được tới tuần sau thì mình nhận nhé.'),
  n('tu', 'Năm phút là xong? Mơ đi', 'Dạ em ước tính phần này cần khoảng nửa ngày. Em gửi anh/chị các bước cụ thể để mình thống nhất thời gian ạ.', 'Việc này lâu hơn năm phút đó, mình ước chừng nửa ngày. Bạn cần khi nào để mình xếp lịch?'),
  n('tu', 'Ý này không ổn chút nào', 'Dạ em hiểu mục tiêu của mình. Em hơi lo một điểm, em xin nêu ra cùng một cách khác để anh/chị cân nhắc ạ.', 'Mình hiểu ý bạn. Có một chỗ mình thấy hơi rủi ro, mình cùng xem lại nhé?'),

  n('nhac', 'Hỏi lần thứ ba rồi đấy', 'Dạ em xin phép nhắc lại việc này. Em cần phản hồi trước thứ Năm để kịp tiến độ ạ.', 'Mình nhắc lại việc này chút nhé. Bạn trả lời trước thứ Năm giúp mình để kịp tiến độ nha.'),
  n('nhac', 'Đọc tin nhắn đi mà', 'Dạ em gửi lại nội dung bên dưới để anh/chị tiện xem. Em chỉ cần anh/chị xác nhận có hoặc không ạ.', 'Mình đẩy tin này lên cho dễ thấy. Bạn chỉ cần trả lời có hoặc không thôi.'),
  n('nhac', 'File ở ngay trên kia kìa', 'Dạ em gửi lại file ở đây để anh/chị khỏi phải tìm ạ.', 'Mình gửi lại file đây nhé, bản mới nhất luôn.'),
  n('nhac', 'Rốt cuộc là muốn gì?', 'Dạ để em làm đúng ý, anh/chị cho em xin một ví dụ về kết quả mong muốn ạ.', 'Để mình làm đúng ý bạn, cho mình một ví dụ về kết quả bạn muốn nhé.'),

  n('tre', 'Chưa làm chữ nào', 'Dạ phần này em chưa bắt đầu vì đang làm việc khác. Em xin gửi bản đầu vào sáng thứ Tư ạ.', 'Phần này mình chưa bắt đầu. Sáng thứ Tư mình gửi bản đầu nhé.'),
  n('tre', 'Không kịp đâu', 'Dạ em báo sớm là phần này có thể trễ một ngày. Nếu cần đúng hạn, em xin gửi phần quan trọng nhất trước ạ.', 'Báo bạn sớm là mình có thể trễ một ngày. Phần nào bạn cần trước, mình làm trước nhé.'),
  n('tre', 'Tôi quên mất tiêu', 'Dạ em xin lỗi, em sót việc này. Em làm ngay và gửi anh/chị trước cuối giờ chiều nay ạ.', 'Xin lỗi bạn, mình sót việc này. Cuối giờ chiều nay mình gửi nhé.'),
  n('tre', 'Đổi ý mãi sao mà xong', 'Dạ yêu cầu đã thay đổi so với bản hôm trước. Em xin cập nhật lại thời gian hoàn thành theo yêu cầu mới ạ.', 'Yêu cầu đổi so với hôm trước rồi, nên mình cần thêm thời gian. Mình chốt lại hạn mới nhé?'),

  n('hop', 'Cuộc họp này viết thành tin nhắn được', 'Dạ em xin gửi trước nội dung bằng tin nhắn. Nếu mọi người thống nhất thì mình khỏi cần họp ạ.', 'Mình viết trước nội dung ra đây, nếu ai cũng đồng ý thì khỏi họp nhé.'),
  n('hop', 'Tôi ngồi đây làm gì?', 'Dạ buổi này em có cần chuẩn bị phần nào không ạ? Nếu không, em xin đọc biên bản sau để tập trung làm việc khác ạ.', 'Buổi này có phần nào cần mình không? Nếu không thì cho mình đọc biên bản sau nhé.'),
  n('hop', 'Lạc đề ba mươi phút rồi', 'Dạ phần này hay, em xin ghi lại để bàn riêng. Mình quay lại nội dung chính cho kịp giờ ạ.', 'Ý này để mình ghi lại bàn riêng nhé. Quay lại việc chính cho kịp giờ nào.'),
  n('hop', 'Họp xong chẳng ai biết phải làm gì', 'Dạ em xin tóm tắt lại: ai làm gì và hạn khi nào. Anh/chị xem giúp em có thiếu gì không ạ.', 'Mình tóm lại ai làm gì, hạn khi nào nhé. Thiếu gì mọi người bổ sung giúp.'),

  n('gio', 'Mai tính, giờ tôi về', 'Dạ em nhận được rồi ạ. Sáng mai em xem và phản hồi anh/chị trước mười giờ ạ.', 'Mình thấy rồi nhé, sáng mai mình xem rồi trả lời bạn.'),
  n('gio', 'Cuối tuần đừng gọi tôi', 'Dạ cuối tuần em không mở máy. Việc nào thật gấp anh/chị gọi điện giúp em, còn lại sáng thứ Hai em xử lý ạ.', 'Cuối tuần mình không xem tin nhắn công việc. Gấp thật thì gọi mình, còn lại để thứ Hai nhé.'),
  n('gio', 'Tôi đang nghỉ phép mà', 'Dạ hôm nay em nghỉ phép, thứ Hai em đi làm lại. Việc gấp anh/chị trao đổi với người đang trực giúp em ạ.', 'Hôm nay mình nghỉ phép, thứ Hai mình đi làm lại nhé. Gấp thì bạn hỏi người đang trực giúp mình.'),
  n('gio', 'Lại ở lại trễ nữa à', 'Dạ hôm nay em có việc riêng nên cần về đúng giờ. Sáng mai em làm tiếp phần này đầu tiên ạ.', 'Hôm nay mình phải về đúng giờ. Sáng mai mình làm tiếp phần này trước tiên nhé.'),

  n('loi', 'Không phải lỗi của tôi', 'Dạ em đã xem lại các bước. Em gửi anh/chị những gì em thấy, để mình tìm chỗ bị lệch ạ.', 'Mình xem lại các bước rồi, gửi bạn những gì mình thấy để cùng tìm chỗ bị lệch nhé.'),
  n('loi', 'Lỗi của tôi thật', 'Dạ phần này là lỗi của em, em xin lỗi ạ. Em đang sửa, và sẽ thêm một bước kiểm tra để không lặp lại ạ.', 'Lỗi của mình, xin lỗi bạn nhé. Mình đang sửa và sẽ thêm bước kiểm tra để không bị lại.'),
  n('loi', 'Tôi không hiểu gì hết', 'Dạ em hiểu tới đoạn đầu, còn phần sau em chưa rõ. Anh/chị giải thích thêm giúp em được không ạ?', 'Mình hiểu đoạn đầu rồi, còn phần sau chưa rõ lắm. Bạn giải thích thêm giúp mình nhé?'),
  n('loi', 'Đã bảo rồi mà không nghe', 'Dạ rủi ro này em có nêu hôm trước. Giờ em xin đề xuất hai cách khắc phục để mình chọn ạ.', 'Chỗ này hôm trước mình có nhắc rồi. Giờ mình có hai cách sửa, bạn xem chọn cách nào nhé.'),

  n('tu', 'Lại thêm việc nữa à', 'Dạ em nhận được ạ. Để giữ chất lượng, anh/chị cho em xin bớt hoặc dời một việc đang làm ạ.', 'Mình nhận được nhé. Bạn đỡ giúp mình một phần việc kia thì mình làm được phần này.'),
  n('tu', 'Hạn này ai mà làm nổi', 'Dạ với hạn này em làm kịp phần chính. Phần còn lại em xin gửi sau hai ngày ạ.', 'Hạn này mình chỉ kịp phần chính thôi. Phần còn lại hai ngày sau mình gửi nhé.'),
  n('nhac', 'Hứa hôm qua mà', 'Dạ phần này mình hẹn hôm qua. Anh/chị cho em xin thời gian mới để em báo lại các bên ạ.', 'Phần này mình hẹn hôm qua. Bạn cho mình hạn mới để mình báo mọi người nhé.'),
  n('nhac', 'Duyệt giùm cái', 'Dạ em đang chờ anh/chị duyệt để làm bước tiếp theo. Anh/chị xem giúp em trong hôm nay được không ạ?', 'Mình đang chờ bạn duyệt để làm tiếp. Hôm nay bạn xem giúp mình nhé.'),
  n('tre', 'Sắp xong là nói cho vui', 'Dạ em đã xong khoảng một nửa. Phần còn lại em cần thêm một ngày nữa ạ.', 'Mình xong khoảng một nửa rồi. Cho mình thêm một ngày nữa nhé.'),
  n('tre', 'Đang chờ người khác mà', 'Dạ phần của em đang chờ số liệu từ bên khác. Em đã nhắc, và sẽ báo anh/chị ngay khi có ạ.', 'Phần của mình đang chờ số liệu bên khác. Mình nhắc rồi, có là mình báo bạn liền.'),
  n('hop', 'Họp lúc năm giờ chiều hả', 'Dạ năm giờ em sắp hết giờ làm. Mình dời sang sáng mai lúc chín giờ được không ạ?', 'Năm giờ sát giờ về quá. Mình dời sang chín giờ sáng mai nhé?'),
  n('hop', 'Nãy giờ tôi không nghe gì', 'Dạ em xin lỗi, em chưa nghe kịp câu vừa rồi. Anh/chị nhắc lại giúp em được không ạ?', 'Xin lỗi, mình chưa nghe kịp câu vừa rồi. Bạn nhắc lại giúp mình nhé.'),
  n('gio', 'Đang ăn cơm', 'Dạ em đang nghỉ trưa. Một giờ em xem và phản hồi anh/chị ngay ạ.', 'Mình đang ăn trưa, một giờ mình xem cho bạn nhé.'),
  n('gio', 'Nhắn lúc nửa đêm luôn', 'Dạ em vừa thấy tin nhắn tối qua. Em bắt đầu xem từ sáng nay và báo lại anh/chị trước trưa ạ.', 'Giờ mình mới thấy tin tối qua. Mình xem rồi trả lời bạn trước trưa nhé.'),
  n('loi', 'Ai sửa mà không báo tôi', 'Dạ phần này vừa có thay đổi mà em chưa được biết. Lần sau anh/chị báo em trước để em cập nhật cho khớp ạ.', 'Phần này mới đổi mà mình chưa biết. Lần sau bạn nhắn mình trước một tiếng nhé.'),
  n('loi', 'Lỡ gửi nhầm rồi', 'Dạ em gửi nhầm bản cũ, em xin lỗi ạ. Đây là bản đúng, anh/chị bỏ qua bản trước giúp em ạ.', 'Mình gửi nhầm bản cũ, xin lỗi bạn. Đây mới là bản đúng, bạn bỏ bản trước nhé.'),

  n('luong', 'Tăng lương đi', 'Dạ em muốn xin một buổi trao đổi về lương. Em đã tổng hợp kết quả trong năm, tuần này anh/chị rảnh lúc nào ạ?', 'Mình định xin trao đổi về lương. Bạn từng làm rồi thì chỉ mình cách chuẩn bị với nhé.'),
  n('luong', 'Lương đâu rồi', 'Dạ em chưa thấy lương tháng này về tài khoản. Anh/chị kiểm tra giúp em, em gửi kèm thông tin bên dưới ạ.', 'Lương tháng này của mình chưa về. Của bạn về chưa, hay mình nên hỏi kế toán?'),
  n('luong', 'Tôi cần nghỉ, đừng hỏi lý do', 'Dạ em xin nghỉ phép ngày thứ Sáu vì việc riêng. Phần việc hôm đó em sẽ bàn giao trước ạ.', 'Thứ Sáu mình nghỉ phép. Việc hôm đó mình bàn giao trước, có gì gấp bạn xem giúp mình nhé.'),
  n('luong', 'Làm thêm thì phải có tiền', 'Dạ tuần qua em có làm thêm sáu giờ. Em gửi bảng giờ để anh/chị xác nhận tính làm thêm hoặc nghỉ bù ạ.', 'Tuần qua mình làm thêm sáu giờ. Bên bạn thường khai làm thêm ở đâu vậy?'),

  n('nho', 'Cứu tôi với', 'Dạ em đang vướng một chỗ và đã thử hai cách. Anh/chị cho em xin mười phút để hỏi hướng xử lý ạ.', 'Mình đang vướng một chỗ, thử hai cách rồi mà chưa được. Bạn cho mình mười phút nhé?'),
  n('nho', 'Làm giùm tôi đi', 'Dạ phần này cần người rành hơn em. Em xin nhờ anh/chị xem giúp một đoạn, phần còn lại em làm ạ.', 'Bạn rành phần này hơn mình. Bạn xem giúp mình một đoạn, còn lại mình làm nhé.'),
  n('nho', 'Đọc kỹ giùm trước khi hỏi', 'Dạ phần này em có ghi ở mục hai của tài liệu. Anh/chị xem chỗ đó chưa rõ thì em giải thích thêm ạ.', 'Phần này mình ghi ở mục hai rồi. Bạn xem thử, chỗ nào chưa rõ mình giải thích thêm nhé.'),
  n('nho', 'Đừng nhắn "alo" rồi im', 'Dạ em đây ạ. Anh/chị nhắn luôn nội dung, em xem xong sẽ trả lời ngay ạ.', 'Mình đây. Bạn nhắn luôn nội dung nhé, mình thấy là trả lời liền.'),

  n('xa', 'Tôi không muốn đi nhậu', 'Dạ tối nay em có hẹn trước rồi nên xin phép về sớm. Em chúc cả nhà vui vẻ ạ.', 'Tối nay mình không đi được, mọi người vui nhé. Bữa trưa hôm nào mình tham gia.'),
  n('xa', 'Cuối tuần còn bắt đi chơi', 'Dạ cuối tuần này em dành cho gia đình nên không tham gia được. Lần tới em xin đăng ký sớm ạ.', 'Cuối tuần này mình bận việc nhà rồi. Đi chơi nhớ chụp hình cho mình xem nhé.'),
  n('xa', 'Cảm ơn mà không biết nói sao', 'Dạ em cảm ơn anh/chị đã hỗ trợ hôm nay. Nhờ vậy mà em xong việc đúng hạn ạ.', 'Cảm ơn bạn nhiều nha, nhờ bạn mà mình xong đúng hạn. Ly cà phê tới để mình mời.'),
  n('xa', 'Cuối cùng cũng nghỉ Tết', 'Dạ em chúc anh/chị và gia đình năm mới nhiều sức khỏe, nghỉ Tết thật trọn vẹn. Hẹn gặp lại anh/chị sau Tết ạ.', 'Chúc bạn và gia đình năm mới thật vui. Nghỉ Tết đừng mở máy nhé, qua Tết gặp lại.'),
];
