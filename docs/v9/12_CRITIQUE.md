## 12_CRITIQUE.md — Bản rút gọn: tự phản biện 7 vòng và những điểm còn yếu

### Bảy vòng

| Vòng | Câu hỏi | Phát hiện | Xử lý |
|---:|---|---|---|
| 1 | Có đổi cấu trúc không? | Bản đầu làm tab header xê dịch 24 px | Trả về khoảng cách cũ |
| 2 | Có đổi mật độ không? | Giới hạn 62ch làm màn Học dài thêm khoảng 7,5% | Bỏ, chuyển thành HOC-A |
| 3 | Có làm hỏng chỗ khác không? | Hình ở 390 và 768 px bị kéo xuống; mũi tên lệch tâm | Chỉ áp dụng từ 1200 px; sửa khe |
| 4 | Có chạy thật không? | Quy tắc ô trống bị trình duyệt bỏ qua vì sai cú pháp nền | Tách màu và ảnh nền, chụp lại |
| 5 | Số đo có đúng không? | Bộ đo focus đầu tiên báo sai vì trang còn đang cuộn | Đo lại sau khi cuộn dừng |
| 6 | Có thổi phồng không? | "Dòng dài" chỉ giảm từ 59 còn 56 | Ghi đúng số, không tính là thành tích |
| 7 | Có bỏ sót việc quan trọng hơn không? | Gate chống đoán cũ chưa đo CSDL và Web | Đo cả 5 môn, thành G1 |

### Red team

| Lời công kích | Trả lời |
|---|---|
| "Điểm 88 là tự khen" | Đúng, cần người ngoài chấm. Số đo thì lặp lại được |
| "Đổi màu hình hai môn là đổi thiết kế" | Trường hợp sát ranh giới nhất. Chi tiết cũ đen trên đen nên không nhìn thấy; hoàn tác bằng 4 giá trị |
| "✓ thay ↗ là thêm trạng thái" | Trạng thái đã có qua màu; hệ thiết kế yêu cầu có cả ký hiệu |
| "34 mục nhỏ, người dùng không nhận ra" | Có thể. P25, P02, P06 là ba mục dễ thấy nhất |
| "Sao không sửa luôn câu hỏi?" | Đổi 6.000 câu mà chưa ai đọc là rủi ro lớn hơn |

### Còn yếu

| Điểm | Mức |
|---|---|
| Chưa xem trên Safari, Firefox hay điện thoại thật | [HIGH] |
| Chưa có người dùng thật xem bản mới | [HIGH] |
| Hai nút chấm Flashcard vẫn rơi 2 dòng ở 360 và 390 px | [MED] |
| Nhãn GDQP trên trang chọn môn vẫn 2 dòng ở 1440 và 390 px | [LOW] |
