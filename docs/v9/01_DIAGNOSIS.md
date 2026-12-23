## 01_DIAGNOSIS.md — Giao diện khỏe; chất lượng câu hỏi và quy trình phát hành là chỗ yếu

### Đầu vào và phạm vi

| Mục | Giá trị | Bằng chứng |
|---|---|---|
| Repo | `yushichivnllc/qsu`, commit `1215e12` | [E1][HIGH] |
| Ảnh tham chiếu | Không có, nên không có đề xuất nào suy ra từ ảnh | [E1][HIGH] |
| GOAL | Trống, nên không redesign và không thêm tính năng | [E1][HIGH] |
| Quy mô | S: 2.542 dòng ở `app.js`, `index.html`, CSS trước khi sửa | [E1][MED] |
| Người dùng, tỷ lệ hoàn thành | [UNKNOWN: không có analytics] | |

### Nút thắt: điểm số chưa đo được việc học

Đo trên toàn bộ 24.520 câu. "Đoán" là một thuật toán chỉ nhìn chữ, không có kiến thức. [E2][HIGH]

| Môn | Đoán đúng | Dài nhất là đáp án (mọi câu) | Dài nhất là đáp án (Ghi nhớ, Nhận diện) | Lộ nhãn trong đề |
|---|---:|---:|---:|---:|
| Mạng | 59,5% | 52,0% | 90% | 16,7% |
| GDQP | 61,3% | 24,9% | 25% | 19,4% |
| HĐH | 60,0% | 48,4% | 96% | 16,9% |
| CSDL | 59,4% | 58,4% | 96% | 16,7% |
| Web | 64,9% | 56,3% | 97% | 16,7% |

**Nguyên nhân gốc:** hai dạng này lấy 3 phương án nhiễu viết tay trong `facts.tsv`. Đáp án dài trung bình 41–63 ký tự, còn nhiễu chỉ 19–26. GDQP lấy nhiễu từ ý khác cùng chủ đề nên không bị. [E2][HIGH]

Hướng dẫn ra đề xem "đáp án dài nhất" và "lặp từ giữa đề và đáp án" là lỗi giúp người giỏi mẹo làm bài ([WashU](https://cme.wustl.edu/planners/faculty-development/writing-assessment-questions/), [bài hướng dẫn cho bác sĩ, 2017](https://www.sciencedirect.com/science/article/pii/S1078588417304458)). [E3][HIGH]

### Mười chức năng

| ID | Chức năng | Tình trạng | Bằng chứng |
|---|---|---|---|
| F1 | Chọn môn | Chạy tốt; số tổng viết cứng trong HTML | `index.html` [E1] |
| F2 | Giới thiệu khóa học | Chạy tốt | 15 trạng thái chụp, 0 lỗi [E2] |
| F3 | Học theo chủ đề | Chạy tốt; dòng giải thích dài trên màn lớn | dài nhất 112 ký tự/dòng [E2] |
| F4 | Flashcard | Chạy tốt; GDQP chờ 4,5 giây trên máy tầm trung giả lập | [E2] |
| F5 | Tạo lượt, chọn chủ đề | Chạy tốt | [E2] |
| F6 | Làm bài, giải thích | Giao diện tốt, câu hỏi dễ đoán | bảng trên [E2] |
| F7 | Kết quả, xem lại câu sai | Chạy tốt | [E2] |
| F8 | Lưu tiến độ trên máy | Có; không đồng bộ giữa thiết bị | `localStorage` [E1] |
| F9 | Tải dữ liệu, báo lỗi, thử lại | Có, hết hạn sau 60 giây | `FETCH_TIMEOUT_MS` [E1] |
| F10 | Bàn phím, nút Back | Có | `popstate` [E1] |

### Tám khoảng trống

| ID | Khoảng trống | Mức | Bằng chứng |
|---|---|---|---|
| G1 | Độ dài lộ đáp án ở 4 môn | P0 | [E2][HIGH] |
| G2 | Không có CI, trong khi gộp vào `main` là xuất bản | P0 | không có `.github/` [E1][HIGH] |
| G3 | Học phần I theo dự thảo chưa ban hành | P0, cần quyết | [bài 30/11/2026](https://trithucvn2.net/tin-tuc-vn/du-thao-hoc-sinh-thpt-hoc-105-tiet-giao-duc-quoc-phong-dai-hoc-177-gio.html) [E3][MED] |
| G4 | Dạng Ghép nối lộ đáp án qua chữ trùng, 76–97% ở cả 5 môn | P1 | [E2][HIGH] |
| G5 | 200 ý nền CSDL và Web chưa có người chuyên môn duyệt | P1 | Web: Q02 [E4]; CSDL: [UNKNOWN: không thấy biên bản] |
| G6 | GDQP tải 12,5 MB văn bản (560 KB nén) rồi mới dùng được | P1 | [E2][MED] |
| G7 | Độ phủ dòng của `app.js` là 27,45%, không có test trình duyệt | P1 | [E2][HIGH] |
| G8 | 26 CSS gốc và 13 ảnh (khoảng 2,2 MB) app không dùng nhưng vẫn được xuất bản | P2 | [E1][HIGH] |

### Tám kiểu hỏng cần canh

| ID | Kiểu hỏng | Dấu hiệu | Cách chặn |
|---|---|---|---|
| FM1 | Nhiễu mới cũng đúng, một câu có hai đáp án | Người học báo sai | Soát 500 bộ phương án trước khi phát hành |
| FM2 | Sinh lại câu làm tiến độ cũ lệch | Thẻ "đã thuộc" sai | `revisionId` đã có; thử với dữ liệu cũ |
| FM3 | CSS cũ còn trong cache | Giao diện nửa cũ nửa mới | Đã đổi `?v=v9-1` |
| FM4 | Trình duyệt cũ không có `:has()` | Ô trống màu ô-liu quay lại | Chỉ ảnh hưởng trang trí |
| FM5 | Ngưỡng CI chép từ bản nháp quá cao | CI đỏ ngay lần đầu | Đặt 27% rồi tăng dần |
| FM6 | Thông tư mới ban hành khi app còn ghi "dự thảo" | Sai trạng thái nguồn | Kiểm tra mỗi tháng |
| FM7 | Mạng chậm, tải GDQP quá 60 giây | Màn báo lỗi | Đã có nút thử lại |
| FM8 | Sửa CSS sau này làm chữ rơi dòng lại | Ảnh chụp khác | Chạy lại `evidence/scripts/` |

### Nếu không làm gì trong 6 tháng

| Bỏ qua | Hệ quả | Độ tin |
|---|---|---|
| G1 | Người học đạt khoảng 60% nhờ mẹo và tưởng mình đã thuộc | [MED] |
| G2 | Một lần gộp lỗi sẽ lên thẳng trang thật | [MED] |
| Polish | Không ai bị chặn; giao diện chỉ kém gọn | [HIGH] |

Vì vậy G1 quan trọng hơn mọi thay đổi giao diện, kể cả phần polish đã làm.
