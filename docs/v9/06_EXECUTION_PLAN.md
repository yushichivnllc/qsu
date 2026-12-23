## 06_EXECUTION_PLAN.md — 3 tuần: sửa câu hỏi và dựng CI trước, giao diện sau

### Thứ tự ưu tiên (RICE)

RICE = Reach × Impact × Confidence ÷ Effort. Reach là phần trăm lượt học bị ảnh hưởng, **ước lượng** vì không có analytics [E5][LOW]. Effort là ngày công người.

| ID | Việc | Khoảng trống | Mức | R | I | C | E | RICE |
|---|---|---|---|---:|---:|---:|---:|---:|
| S1 | Đổi cách chọn nhiễu ở 4 script | G1 | P0 | 60 | 3 | 0,9 | 1,5 | 108 |
| S2 | CI kèm gate chống đoán | G2, G1 | P0 | 100 | 1 | 0,8 | 0,5 | 160 |
| S3 | Chốt chương trình Học phần I | G3 | P0 | 20 | 3 | 0,5 | 0,25 | 120 |
| S4 | Bỏ nhãn trùng ở dạng Ghép nối | G4 | P1 | 100 | 1 | 0,7 | 1 | 70 |
| S5 | Người chuyên môn duyệt 200 ý CSDL và Web | G5 | P1 | 40 | 2 | 0,6 | 2 | 24 |
| S6 | Giảm dữ liệu GDQP phải tải | G6 | P1 | 20 | 1 | 0,7 | 1,5 | 9 |
| S7 | 5 test trình duyệt trong repo | G7 | P1 | 100 | 0,5 | 0,8 | 1,5 | 27 |
| S8 | Xóa 26 CSS và 13 ảnh không dùng; đóng PR #32 đã cũ | G8 | P2 | 5 | 0,25 | 0,9 | 0,25 | 5 |

S1 làm trước S2 dù điểm thấp hơn, vì gate chống đoán sẽ đỏ ở CSDL và Web nếu chưa sửa. [E2][HIGH]

### 7A: phần chức năng

| ID | Cách làm | Xong khi | Hành động thứ Hai |
|---|---|---|---|
| S1 | Trong `make_options`, thay `fact.distractors` bằng 3 đáp án cùng chủ đề có độ dài gần nhất; sinh lại 4 ngân hàng | "Dài nhất là đáp án" ≤30% ở cả 5 môn; soát 500 bộ phương án, 0 câu hai đáp án | Sửa script Web trước, đọc 100 bộ |
| S2 | Lấy bản nháp ở `audit/08_LO_TRINH.md`; thêm 5 generator, đổi `src/` thành `courses/*/`, đặt ngưỡng độ phủ dòng 27% | PR tự chạy test; `main` đỏ thì không xuất bản | Tạo workflow, mở PR thử |
| S3 | Hỏi giảng viên; nếu theo Thông tư 05/2020 thì dựng lại 11 bài | Có quyết định bằng chữ trong `11_DECISION_LOG.md` | Gửi một câu hỏi |
| S4 | Phương án Ghép nối chỉ còn phần mô tả | Đoán theo chữ trùng ≤45% | — |
| S5 | Đọc từng ý, ghi Đúng, Sai hoặc Sửa | 200/200 ý có kết quả | — |
| S6 | Đo bản rút gọn, bỏ phần giải thích lặp trong `ques.md` | GDQP sẵn sàng ≤2,5 giây ở cùng cấu hình đo | — |
| S7 | Chọn môn, trả lời, lỗi mạng, nút Back, kết quả | 5 test chạy trong CI | — |
| S8 | Một commit riêng | Test đạt, ảnh chụp không đổi | — |

**Bằng chứng cho S1.** Thử trên bản sao tạm, repo chưa đổi. [E2][HIGH]

| Môn | Dài nhất là đáp án: trước → sau | Đoán đúng: trước → sau |
|---|---|---|
| Mạng | 52,0% → 24,2% | 59,5% → 48,3% |
| HĐH | 48,4% → 17,6% | 60,0% → 49,6% |
| CSDL | 58,4% → 27,4% | 59,4% → 55,1% |
| Web | 56,3% → 26,3% | 64,9% → 55,4% |

22 test Node và 29 test Python vẫn đạt. Nội dung các phương án mới **chưa ai đọc**.

### 7B: phần giao diện

| Nhóm | Số mục | Trạng thái |
|---|---:|---|
| 7B1 Polish P01–P34 | 34 | Đã áp dụng, xem `03_POLISH_SPEC.md` |
| 7B2 Đề xuất | 12 | Chờ bạn chọn, xem `05_PROPOSALS.md` |
| 7B3 Redesign | 0 | Bỏ qua, chưa được đồng ý |

46 mục giao diện so với 8 mục chức năng.

### Lịch

| Tuần | Việc | Công người | Mốc |
|---|---|---:|---|
| 1 | S1, S2, S3 | 2,25 ngày | Câu hỏi hết lộ vì độ dài; CI chạy |
| 2 | S4, S5, S7 | 4,5 ngày | 200 ý được duyệt; có test trình duyệt |
| 3 | S6, S8, phương án giao diện đã chọn | 1,75 + 0,25–2,5 ngày | GDQP mở nhanh hơn |

Tổng 8,75–11 ngày công. Nếu S3 chọn Thông tư 05/2020, cộng thêm 3–5 ngày viết và soát nội dung. [E5][LOW]

Phần code của S1, S2, S4, S7, S8 có thể giao cho agent trong phiên này; mỗi việc mất cỡ vài phút tới 20 phút. Thời gian còn lại là người đọc và duyệt nội dung. [E5][LOW]

### Đo lường

| Chỉ số | Hiện tại | Mục tiêu | Lệnh hoặc nguồn |
|---|---:|---:|---|
| Đoán đúng không cần học | 59–65% | ≤50% sau S1 và S4 | `guessability_gate.py`, phải sửa đường dẫn ngân hàng |
| Độ phủ dòng `app.js` | 27,45% | 40% | `node --test --experimental-test-coverage` |
| GDQP sẵn sàng, CPU chậm 4×, mạng 1,6 Mbps | 4,5 giây | ≤2,5 giây | đo lab |
| LCP di động, localhost | 762 ms | không quá 900 ms | Lighthouse |
| LCP trên trang thật | [UNKNOWN: chưa đo] | ≤2,5 giây | Lighthouse trên URL thật |

### Quay lui

| Thay đổi | Cách quay lui | Dấu hiệu cần quay lui |
|---|---|---|
| Polish | `git checkout 1215e12 -- styles/sky-study-poster.css index.html app.js`, chỉ an toàn nếu ba file chưa có sửa khác | Người dùng báo vỡ giao diện |
| S1 | Revert commit, sinh lại ngân hàng | Từ 2 câu hai đáp án trong 100 câu soát |
| S2 | Trỏ Pages về nhánh `main` như cũ | Không xuất bản được sau 1 giờ |

### Không làm

| Việc | Lý do |
|---|---|
| Framework, bundler, viết lại app | Trang đã đạt 99–100 điểm Lighthouse trong lab |
| Lịch ôn ngắt quãng, tài khoản, analytics | Chưa có GOAL |
| Theme thứ hai | Phá dấu vân tay |
