## 02_DESIGN_BRIEF.md — Dấu vân tay thiết kế "Lưới pixel" và những gì không được đổi

### Dấu vân tay đã khóa

| Bất biến | Giá trị khóa | Bằng chứng |
|---|---|---|
| Font | Handjet 600 cho tiêu đề và số; Be Vietnam Pro 400/600 cho nội dung | [E1] |
| Nền, bề mặt | `#000000`, `#0e1006`, `#171a0b` | [E1] |
| Màu hành động | Lime `#c8f401`, chữ đen | [E1] |
| Màu trang trí | Vàng `#ffff01`; tím `#9d62ff`, `#b47dff`, `#cb98ff` | [E1] |
| Màu riêng mỗi môn | Mạng lime, GDQP tím, HĐH vàng, CSDL `#67e8f9`, Web `#fb923c` | [E1] |
| Khung | Rộng 1200 px, lề 12–32 px, ô lưới 29 px, header 68 px (60 px dưới 900 px) | [E1] |
| Cột ở 1440 px | Môn 5, cách học 3, học phần 3, số câu 4, giới thiệu 2, Học 280 px + 1fr, làm bài 1fr + 260 px | [E2] |
| Điều hướng | 4 tab và nút "Đổi môn" | [E1] |
| Hình khối | Góc vuông, không đổ bóng, pixel art SVG vẽ riêng | [E4] |
| Trạng thái | Luôn có màu, ký hiệu và chữ | [E4] |

### Layout DNA

| Yếu tố | Đặc điểm |
|---|---|
| Nhịp | Ô lưới viền 1 px ghép sát nhau; nội dung xếp theo bội số 4 px |
| Điểm nhìn đầu | Tiêu đề Handjet lớn, sau đó là khối màu của môn |
| Nút chính | Mỗi màn hình có tối đa một khối lime đặc |
| Đọc | Chữ sáng trên nền gần đen, không đặt chữ lên khối màu sáng |
| Điện thoại | Cột đơn; nút chính dính cạnh dưới ở Tạo lượt, Flashcard và sau khi trả lời |

### Đối chiếu ba sản phẩm

Chỉ đọc tài liệu và bài phân tích, chưa đo trực tiếp giao diện của họ. [E3][MED]

| Sản phẩm | Điểm đáng học | Ôn Phòng hiện có | Kết luận |
|---|---|---|---|
| [Anki](https://docs.ankiweb.net/deck-options.html) | Lịch ôn theo xác suất nhớ, mặc định 90% | Đánh dấu thuộc/chưa thuộc, không có lịch | Ngoài phạm vi vì chưa có GOAL |
| [Quizlet](https://quizlet.com/gb/features/study-modes) | Trả lời đúng nhiều thì chuyển sang dạng khó hơn | Người học tự chọn chế độ | Ngoài phạm vi |
| [Duolingo](https://duoplanet.com/duolingo-practice-hub/) | Gom câu sai để ôn lại | Đã có "Ôn lại câu sai/bỏ qua" sau mỗi lượt | Ngang bằng trong một lượt |

### Mười hai lớp đã soi

| Lớp | Trước | Việc đã làm |
|---|---|---|
| Lưới | Đạt | Giữ |
| Khoảng cách | 79/300 giá trị lệch lưới 4 px | Còn 3, cố ý giữ |
| Chữ | 99 dòng cuối chỉ có một từ | Còn 6 |
| Độ dài dòng | 59 dòng quá 90 ký tự, dài nhất 191 | Còn 56, dài nhất 160; xem đề xuất HOC-A |
| Màu | Đạt | Giữ |
| Tương phản chữ | Thấp nhất 6,5:1 | Giữ |
| Viền điều khiển | Mục trong Học 1,26:1 | 3,35:1 |
| Biểu tượng | Dấu chấm đè pixel art 19×7,5 px | 0 px |
| Ảnh minh họa | Chi tiết đen trên nền đen ở 2 môn | Chi tiết trắng |
| Chuyển động | Không có đường cong chung, nhiều nút không có chuyển tiếp | Một đường cong, 120 và 240 ms |
| Trạng thái | Chữ cái đáp án nhảy 6–30 px trên điện thoại | 0 px |
| Câu chữ | Báo lỗi hiện tên file | Báo lỗi bằng lời thường |

### Người dùng và tiêu chí

Người học tiếng Việt ôn thi trên điện thoại và máy tính [E4][MED]. Giao diện tốt khi họ đọc được ngay, biết mình đang ở đâu, và không phải đoán trạng thái nào đang chọn.
