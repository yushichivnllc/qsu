## 13_A11Y_DEEP.md — Bản rút gọn: đạt các phép đo tự động, còn thiếu thử nghiệm với người thật

| Hạng mục | Kết quả | Bằng chứng |
|---|---|---|
| axe-core, 62 trạng thái | 0 lỗi, trước và sau | [E2][HIGH] |
| Tương phản chữ thấp nhất | 6,5:1 ở chữ lỗi; mức AA là 4,5:1 | [E2][HIGH] |
| Viền điều khiển lúc nghỉ | Từ 1,26:1 lên 3,35:1 ở mục chủ đề | [E2][HIGH] |
| Focus bị che (2.4.11, AA) | 8 điểm che hoàn toàn còn 0, trên 304 điểm dừng | [E2][HIGH] |
| Focus bị che một phần (2.4.12, AAA) | 11 còn 0 | [E2][HIGH] |
| Tràn ngang | 0 ở 390, 768, 1440 px | [E2][HIGH] |
| Giảm chuyển động | Tắt mọi chuyển tiếp | [E1][HIGH] |
| Tương phản cao của Windows | Mục đang chọn có viền 3 px | [E2] giả lập [MED] |
| Phím tắt | 1–4, A–D, Enter, Space, mũi tên | [E1][HIGH] |

### Chưa kiểm

| Hạng mục | Cách kiểm |
|---|---|
| NVDA, VoiceOver, TalkBack | Đi hết 3 luồng trong `10_JOURNEYS.md`, ghi câu đọc sai |
| Phóng to 400% | Mở ở 320 px, kiểm tra không cuộn ngang |
| Điều khiển bằng giọng nói | Gọi tên từng nút theo chữ hiển thị |
| Ký hiệu ngoài font (→ ✓ ⌕ ☰) | Xem trên Windows và Android, vì hai font tự host không có các ký tự này |

### Việc nhỏ còn lại

| Vấn đề | Mức | Đề nghị |
|---|---|---|
| Khi bật tương phản cao, dấu +/− của danh sách chủ đề mất | P2 | Dùng `forced-color-adjust: none` cho dấu |
| Câu hỏi có dòng dài tới 97 ký tự ở 1440 px | P2 | Gộp vào LAM-B |
