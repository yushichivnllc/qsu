## 06_EXECUTION_PLAN.md — Một tuần soát nội dung là đủ cho khóa mới; phần còn lại làm khi bạn chọn

### Thứ tự ưu tiên (RICE)

RICE = Reach × Impact × Confidence ÷ Effort. Reach là phần trăm lượt học, **ước lượng** vì app không có analytics [E5][LOW]. Effort là ngày công người, gồm cả thời gian duyệt.

| ID | Việc | Khoảng trống | Mức | R | I | C | E | RICE |
|---|---|---|---|---:|---:|---:|---:|---:|
| K1 | Giảng viên soát 100 ý nền | G1 | P0 | 20 | 3 | 0,8 | 1,5 | 32 |
| K2 | Chọn cách xếp thẻ (`MON-D`) | G2 | P0 | 100 | 0,5 | 0,8 | 0,1 | 400 |
| K3 | Đưa quy tắc chống đoán sang 4 môn cũ | G3 | P1 | 60 | 3 | 0,9 | 1,5 | 108 |
| K4 | CI chạy test và 6 lệnh `--check` | G4 | P1 | 100 | 1 | 0,8 | 0,5 | 160 |
| K5 | Đối chiếu đề cương của trường bạn | G6 | P1 | 20 | 2 | 0,5 | 0,25 | 80 |
| K6 | Hình minh họa (`HOC-E`) | G5 | P2 | 20 | 1 | 0,5 | 1 | 10 |
| K7 | Công thức trên dòng riêng (`HOC-D`) | G7 | P2 | 20 | 0,5 | 0,7 | 0,5 | 14 |
| K8 | Mở sách, ghi số chương | G8 | P2 | 20 | 0,5 | 0,8 | 1 | 8 |

K1 là P0 dù điểm thấp, vì một đáp án sai làm hại người học nhiều hơn một ô trống. K3 và K4 là P1 vì nằm ngoài GOAL lần này.

### 7A: phần chức năng (đã xong)

| Việc | Tệp | Kiểm |
|---|---|---|
| 100 ý nền | `courses/cg/facts.tsv` | Bộ sinh từ chối dữ liệu lệch độ dài hoặc lộ tên |
| 3.000 câu | `courses/cg/ques.md` | `--check`: khớp bản tái tạo |
| Cấu hình môn | `courses/cg/course.js`, `app.js` | 24/24 test Node |
| Bộ sinh | `scripts/build_cg_question_bank.py` | 9 test riêng trong 38 test Python |
| Quay lui | `scripts/rollback_web_course.sh` | Chạy thử trên bản sao: còn đúng 5 môn cũ |

### 7B: phần giao diện

| Nhóm | Trạng thái | Chi tiết |
|---|---|---|
| 7B1 Polish P35–P41 | Đã xong, PASS 15/15 | `03_POLISH_SPEC.md`, `04_DESIGN_SPEC.md` |
| 7B2 Đề xuất MON-D/E/F, HOC-D/E/F | Chờ bạn chọn | `05_PROPOSALS.md` |
| 7B3 Redesign | Không làm, chưa có đồng ý | `09_OPEN_QUESTIONS.md` |

### Lịch

| Tuần | Việc | Ngày công người | Xong khi |
|---|---|---:|---|
| 1 | K1, K2, K5 | 1,75–2,25 | Mỗi chủ đề có người soát ký tên; bạn chốt cách xếp thẻ |
| 2 (nếu muốn) | K3, K4 | 2 | Phương án dài nhất đúng ≤30% ở cả 6 môn |

Phần code của K2, K3, K4 giao cho tác nhân được, mỗi việc khoảng 5–20 phút. Thời gian còn lại là người đọc nội dung. [E5][LOW]

### Thứ tự soát K1

| Ưu tiên | Chủ đề | Vì sao |
|---|---|---|
| 1 | cg-06 Biến đổi 3D và phép chiếu | Quy ước tay trái/phải, thứ tự nhân ma trận khác nhau giữa giáo trình |
| 2 | cg-09 Chiếu sáng, tô bóng | Tên mô hình và công thức dễ lẫn |
| 3 | cg-03, cg-04 Thuật toán vẽ, biến đổi 2D | Điều kiện đầu của Bresenham, trục y hướng xuống |
| 4 | Các chủ đề còn lại | Định nghĩa ổn định hơn |

### Đo lường

| Chỉ số | Hiện tại | Mục tiêu | Lệnh |
|---|---:|---:|---|
| Phương án dài nhất đúng, khóa mới | 24,0% | ≤30% | `evidence/scripts/answer_leak.py` |
| Đoán không cần kiến thức, khóa mới | 31,5% | ≤35% | Như trên |
| Ý nền đã có người soát | 0/100 | 100/100 | Ghi vào `docs/CONTENT_AUDIT.md` |
| Test Node / Python | 24 / 38 đạt | Không giảm | Lệnh trong README |

### Quay lui

| Thay đổi | Cách quay lui | Dấu hiệu cần quay lui |
|---|---|---|
| Khóa mới và polish | Sau khi commit: `bash scripts/rollback_web_course.sh --apply <commit>`; lệnh gỡ cả commit đó | Từ 5/100 ý bị giảng viên đánh sai |
| Riêng màu lỗi | Đổi `--c-error` về `#ff6b8b` | Người dùng thấy màu quá nhạt |

### Không làm

| Việc | Lý do |
|---|---|
| WebGL, Three.js | Thêm thư viện cho một app không có bước build |
| Sinh thêm câu để đủ số | 100 ý nền đã đủ bằng các môn khác |
| Đổi câu hỏi môn cũ | Ngoài GOAL, cần bạn đồng ý |
