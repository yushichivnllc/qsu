## 01_DIAGNOSIS.md — App sẵn chỗ cho khóa mới; rủi ro nằm ở độ đúng nội dung và chỗ trống ở trang chọn môn

### Đầu vào

| Mục | Giá trị | Nhãn |
|---|---|---|
| GOAL | "thêm cho tôi khóa học đồ họa máy tính" | [E1] |
| REPO | `yushichivnllc/qsu`, nhánh `arena/ebf52374-qsu`, gốc `03ee257` | [E1] |
| IMAGE | Không có ảnh kèm theo → không có đề xuất dựa trên ảnh | [E1] |
| REDESIGN_CONSENT | NO | [E1] |
| Quy mô | S: khoảng 2.600 dòng JS, HTML, CSS; không có bước build | [E2][MED] |

### Mười chức năng

| ID | Chức năng | Khóa mới | Cách kiểm |
|---|---|---|---|
| F1 | Chọn môn | Thẻ Môn 06 | Test thứ tự thẻ, chụp 15 bề rộng |
| F2 | Giới thiệu | 5 kết quả học, 10 chủ đề | Chụp 3 bề rộng |
| F3 | Học | 100 ý có giải thích, tình huống, nguồn | Test đọc `facts.tsv` |
| F4 | Flashcard | 3.000 thẻ, vòng 1 qua đủ 100 ý | Test bộ thẻ; lật và chấm bằng phím |
| F5 | Tạo lượt | 2 học phần × 1.500 câu | Chụp; test số lượng |
| F6 | Làm bài | Lượt 30 câu ở 3 bề rộng | Chạy hết lượt |
| F7 | Kết quả | Xem lại câu sai | Chụp |
| F8 | Lưu tiến độ | `onphong.cards.cg`, `onphong.study.cg` | Tải lại trang, thẻ đã thuộc còn nguyên |
| F9 | Lỗi, đang tải | Dùng chung với các môn | Chụp với 503 và mạng treo |
| F10 | Điều hướng | Không đổi | So 62 trạng thái cũ |

### Tám khoảng trống

| ID | Khoảng trống | Bằng chứng | Mức |
|---|---|---|---|
| G1 | Chưa có người dạy môn soát 100 ý nền | [E1] | P0 |
| G2 | Trang chọn môn từ 1200 px: hàng hai trống 4/5, trang cao 1.178 → 1.628 px | [E2] | P0 |
| G3 | Bốn môn cũ vẫn đoán được đáp án qua độ dài: 48–58% | [E2] | P1 |
| G4 | `main` tự xuất bản, chưa có CI | [E1] | P1 |
| G5 | Môn hình ảnh nhưng chưa có hình minh họa | [E1] | P2 |
| G6 | Chưa đối chiếu với đề cương của trường bạn | [UNKNOWN: chưa biết trường] | P1 |
| G7 | Công thức là chữ thường, không có phân số hay ma trận | [E1] | P2 |
| G8 | Sách giáo khoa được dẫn nhưng chưa mở đối chiếu trang | [E1] | P2 |

### Tám kiểu hỏng cần canh

| ID | Kiểu hỏng | Dấu hiệu | Chặn bằng |
|---|---|---|---|
| FM1 | Hai đáp án cùng đúng | Người học khiếu nại | Danh sách cặp cấm; soát G1 |
| FM2 | Quy ước khác giáo trình (vectơ hàng, trục y) | Đáp án "sai" theo lớp học | Đề ghi rõ quy ước; ghi chú trên màn |
| FM3 | Đáp án lộ qua độ dài khi sửa dữ liệu | Tỉ lệ dài nhất tăng | Bộ sinh dừng khi quá 35/100 ý |
| FM4 | Sửa `ques.md` bằng tay | `--check` báo lệch | Test tái tạo |
| FM5 | Trình duyệt giữ bản cũ | Không thấy Môn 06 | Đổi `?v=` cho CSS, `app.js`, GDQP, cg |
| FM6 | Ký hiệu toán thiếu trong font | Ô vuông thay chữ | Font hệ thống thay thế; đủ hình trên Linux, chưa thử máy khác |
| FM7 | Thêm môn thứ bảy | Header, lưới vỡ tiếp | `P35`, `P41` không phụ thuộc số môn 6 |
| FM8 | Mạng chậm với tệp 5,7 MB | Chờ lâu | Nén gzip còn 214 KB [E2] |

### Nếu không làm gì trong 6 tháng

Người học dùng khóa mới như đáp án chuẩn khi chưa ai soát. Lỗi quy ước ở biến đổi và chiếu sáng dễ xảy ra nhất. [E5][MED]
