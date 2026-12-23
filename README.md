# Chán Việc

**Chán việc, nhưng mai vẫn đi làm.**

- **Đồng hồ giờ về:** đếm tới giờ về, cuối tuần, ngày lương và Tết. Nhập lương thì thấy tiền công chạy từng giây, kèm số tiền kiếm được lúc đi vệ sinh, lướt điện thoại và ngồi họp.
- **Đơn xin nghỉ việc:** chọn một trong 12 lý do và mức độ chán, nhận lá đơn có đóng dấu để không bao giờ gửi.
- **Máy dịch tin nhắn:** 48 câu đang nghĩ trong đầu, mỗi câu có bản gửi sếp và bản gửi đồng nghiệp để chép dùng ngay.
- **Từ điển công sở:** 48 câu nghe một đằng, hiểu một nẻo.
- **Tổng kết năm đi làm:** số ngày công, giờ họp, giờ trên đường, có ảnh để khoe.
- **Nút “Sếp tới!”:** cả trang biến thành bảng tính. Trên máy tính dùng phím Esc.

Dùng tại **https://viberace.github.io/ChanViec/**. Không cài đặt, không tài khoản. Giờ làm và lương chỉ nằm trong trình duyệt của bạn, ảnh chia sẻ mặc định không có số tiền.

Tập #04 của [VibeRace](https://viberace.github.io/).

## Chạy trên máy

```bash
npm run dev
```

Rồi mở http://localhost:8795. Cần Node 22 trở lên để chạy kiểm thử, không cần cài gói nào:

```bash
npm test
```

## Cấu trúc

| File | Việc |
|---|---|
| `web/js/gio.js` | Tính giờ làm, tiền công, ngày lễ, các mốc nghỉ, sổ nghỉ lén |
| `web/js/nhan.js` | Câu của máy dịch tin nhắn |
| `web/js/nam.js` | Tổng kết năm |
| `web/js/chu.js` | Câu chữ theo giờ, danh hiệu, từ điển công sở |
| `web/js/don.js` | Lý do, mức độ và nội dung lá đơn |
| `web/js/sep.js` | Bảng tính của nút “Sếp tới!” |
| `web/js/hinh.js` | Hình vẽ, dùng chung cho SVG và Canvas |
| `web/js/hieu-ung.js` | Pháo giấy, rung máy; tôn trọng “Giảm chuyển động” |
| `web/js/anh.js` | Vẽ ảnh bằng Canvas |
| `web/js/an-toan.js` | Nhận ra câu nói về tự hại trong ô tự viết để thôi đùa và đưa lời nhắn; cùng danh sách từ với Chán Đú, Chán Tết, Chán Việc, Chán Học, Chán Nản |
| `web/js/app.js` | Giao diện |
| `test/anh-thu.html` | Vẽ thử ảnh, `web/mau.png` và biểu tượng (mở từ thư mục gốc) |

## Góp câu chữ

Máy dịch nằm trong `web/js/nhan.js`, từ điển trong `web/js/chu.js`, lý do nghỉ việc trong `web/js/don.js`. Nguyên tắc:

1. Trêu công việc, không trêu nghề, vùng miền hay một đồng nghiệp cụ thể.
2. Không nhắc tên công ty thật.
3. Không xúi nghỉ việc, không tư vấn luật lao động.
4. Không đùa về kiệt sức và sức khỏe tinh thần.
5. Câu của máy dịch phải gửi được thật: rõ việc, có đường tiếp theo, không nói dối.

## Cần xem lại định kỳ

- **Ngày Tết** trong `web/js/gio.js` có tới 2028. Hết bảng thì trang thôi đếm. Đừng lấy ngày từ lịch âm của trình duyệt: năm 2027 nó lệch một ngày.
- **Ngày lễ** trong `web/js/gio.js`: Tết, Giỗ Tổ, ngày liền kề Quốc khánh và nghỉ bù mới có tới 2027. Lịch năm sau thường công bố vào khoảng tháng 10.
- **Số khẩn cấp** trong `web/index.html`, `web/js/don.js` và `web/js/an-toan.js`: 113 và 115 dự kiến hợp nhất trong năm 2027.
- **Giá phở, cà phê** trong `web/js/gio.js` là ước chừng.

Giấy phép [MIT](LICENSE).
