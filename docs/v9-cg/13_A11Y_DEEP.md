## 13_A11Y_DEEP.md — Bản rút gọn: khóa mới đạt các phép đo tự động, chưa thử với trình đọc màn hình

| Hạng mục | Kết quả | Bằng chứng |
|---|---|---|
| axe-core, 89 trạng thái | 0 lỗi | [E2][HIGH] |
| Màu môn mới trên nền tối | 7,05–7,72:1 | [E2][HIGH] |
| Chữ báo sai | 6,50 → 7,27:1 (AAA cần 7:1) | [E2][HIGH] |
| Chữ thấp nhất còn lại | 6,68:1, tên cách học của GDQP, cỡ 30–36 px | [E2][HIGH] |
| Nút menu ở 320 px | 34 → 44 px | [E2][HIGH] |
| Trang chọn môn, 320–1920 px | 15 bề rộng, không tràn ngang | [E2][HIGH] |
| Chỉ dùng bàn phím | Đi hết chọn môn, học, thẻ, làm bài | [E2][HIGH] |
| Tên môn bị rút gọn ở 320 px | Chữ đầy đủ vẫn nằm trong trang cho trình đọc | [E1][MED] |

### Chưa kiểm

| Hạng mục | Cách kiểm |
|---|---|
| Đọc công thức bằng NVDA, VoiceOver, TalkBack | Nghe "p₀ = 2Δy − Δx" và "(M⁻¹)ᵀ" ở chủ đề 3 và 6 |
| Ký hiệu toán ngoài font | Đủ hình trên Linux; mở lại trên Windows, iOS, Android |

### Việc nhỏ còn lại

| Vấn đề | Mức | Đề nghị |
|---|---|---|
| Dòng "Rà soát các phương án sai" cao 32 px | P2 | Đạt mức AA (24 px); lên 44 px sẽ đổi mật độ |
| Liên kết nguồn GDQP cao 15 px | P2 | Nằm trong câu nên WCAG cho phép ngoại lệ |
