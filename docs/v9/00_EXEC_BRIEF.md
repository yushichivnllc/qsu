## 00_EXEC_BRIEF.md — Giao diện đã được làm gọn mà không đổi cấu trúc; việc cần làm tiếp là câu hỏi đang lộ đáp án

**Nút thắt:** ở 4 trong 5 môn, đáp án đúng là phương án dài nhất trong 89–97% ý ở hai dạng Ghi nhớ và Nhận diện. Người không học vẫn đoán đúng 59–65% số câu (đoán bừa: 25%), nên điểm chưa phản ánh việc học. [E2][HIGH]

### Ba việc lớn nhất

| # | Việc | Kết quả đã thử |
|---|---|---|
| 1 | Đổi cách chọn phương án nhiễu trong 4 script tạo câu hỏi | Bản sao tạm: dài nhất là đáp án giảm từ 48–58% còn 18–27%; đủ test [E2] |
| 2 | Thêm CI trước khi `main` tự xuất bản | Repo chưa có `.github/` [E1] |
| 3 | Chốt chương trình Học phần I | App theo dự thảo; đến 30/11/2026 dự thảo chưa ban hành [E3] |

### Polish đã áp dụng (điểm tự chấm, 0–100)

| Màn hình | Beauty | Layout |
|---|---|---|
| Chọn môn | 72 → 87 | 74 → 86 |
| Giới thiệu | 80 → 88 | 84 → 87 |
| Học | 79 → 87 | 83 → 86 |
| Flashcard | 81 → 87 | 82 → 85 |
| Tạo lượt | 77 → 87 | 81 → 86 |
| Làm bài | 78 → 90 | 80 → 88 |
| Kết quả | 84 → 88 | 87 → 88 |
| Lỗi, menu | 78 → 87 | 85 → 87 |

Kiểm tra giữ nguyên: 62 trạng thái, 0 khác biệt về số phần tử, thứ tự, cột, font và màu chữ. [E2]

### Thời gian và công

3 tuần, 9–11 ngày công người. Phần lớn là soát nội dung, không phải viết code. [E5][LOW]

### Cần bạn quyết

1. Có áp dụng việc 1 không? Việc này sinh lại 40% câu của 4 môn.
2. Học phần I theo dự thảo hay Thông tư 05/2020?
3. Chọn phương án nào trong `05_PROPOSALS.md`? Mặc định là không áp dụng gì.

### Sáng thứ Hai

1. Đổi đoạn chọn nhiễu ở 4 script, chạy lại gate và test.
2. Đưa CI trong `audit/08_LO_TRINH.md` vào `.github/`, sửa đường dẫn `src/` cũ và ngưỡng độ phủ.
3. Hỏi giảng viên GDQP một câu: trường đang dạy theo văn bản nào?

*[E1] đọc trong repo · [E2] đo trong phiên này · [E3] nguồn ngoài · [E4] tài liệu cũ của repo · [E5] nhận định.*
