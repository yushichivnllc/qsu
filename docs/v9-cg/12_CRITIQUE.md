## 12_CRITIQUE.md — Bản rút gọn: tự phản biện 7 vòng và những điểm còn yếu

### Bảy vòng

| Vòng | Hỏi | Tìm thấy | Xử lý |
|---|---|---|---|
| 1 | Đủ GOAL chưa? | Đủ ba chế độ, chạy hết lượt ở 3 bề rộng | — |
| 2 | Có đoán được đáp án không? | Bản đầu lộ qua độ dài; sửa quá tay thì đáp án lại hiếm khi dài nhất (6,8%) | Cân lại về 24% |
| 3 | Có câu hai đáp án không? | Khái niệm bao hàm nhau đứng chung câu | Chặn 6 cặp bao hàm, 40 cặp cùng tình huống |
| 4 | Công thức có đúng sau khi viết lại không? | Bỏ chỉ số làm hai ký hiệu `I` trùng nhau ở Lambert và phản chiếu | Đổi sang tên khác, đọc lại |
| 5 | Có đổi giao diện cũ không? | 0 khác biệt cấu trúc trên 62 trạng thái | — |
| 6 | Số liệu có đúng không? | Tệp ghi 5,9 MB, đo lại 5,7 MB; ảnh header so hai môn khác nhau | Đã sửa cả hai |
| 7 | Tóm tắt có giấu điểm yếu không? | Layout trang chọn môn giảm từ 86 xuống 83 | Ghi rõ ở `07_SCORES.md` |

### Red team

| Phản biện | Trả lời |
|---|---|
| "3.000 câu chỉ là 100 ý lặp lại" | Đúng. App và README đều ghi rõ 100 ý nền × 30 biến thể |
| "Tác nhân tự viết, tự soát" | Đúng, nên K1 là P0 và màn hình có ghi chú nhắc đối chiếu |
| "Thẻ thứ sáu làm trang chọn môn xấu đi" | Đúng trên máy tính. Sửa triệt để cần đổi số cột |
| "Môn đồ họa mà không có hình" | Đúng. Có hai phương án ở `05_PROPOSALS.md` |

### Còn yếu

| Điểm yếu | Ảnh hưởng |
|---|---|
| Chưa có người học thật dùng thử | Không biết câu nào khó hiểu |
| Chỉ chạy Chromium | Lỗi riêng của Safari có thể sót |
| Sách được dẫn nhưng chưa mở | Không ghi được số trang |
