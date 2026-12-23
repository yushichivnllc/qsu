## 04_DESIGN_SPEC.md — Thêm một màu môn, một biểu tượng và ba quy tắc co giãn

### Token

| Token | Giá trị | Dùng cho | Tương phản |
|---|---|---|---|
| `--c-cg` | `#5c9dff` (mới) | Màu nhấn của môn 06 | 7,72:1 trên đen; 7,05:1 trên `#0e1006` [E2] |
| `--c-error` | `#ff7d99` (trước là `#ff6b8b`) | Chữ, viền báo sai và báo lỗi | 7,27:1 trên `#171a0b` [E2] |

### Quy tắc mới

| Quy tắc | Áp dụng | Lý do |
|---|---|---|
| Tên app không co; tên môn co trước và hiện "…" | Header, mọi bề rộng | Nút menu luôn 44 px |
| Khe header 12 px (≤400), 8 px (≤380) | Header | Giữ một dòng ở 320 px |
| Hàng cuối chỉ có 1 thẻ thì phần còn lại vẽ ô lưới | Trang chọn môn ≥1200 px | Đúng cho 6, 11, 16 môn |
| Hai phần của số hiệu văn bản đi liền | "TT 05/2020" | Không tách số hiệu |

### Trạng thái của thẻ Môn 06

| Trạng thái | Hiển thị |
|---|---|
| Mặc định | Nền đen, viền nút xanh dương |
| Rê chuột | Nền `#0e1006`, giống năm thẻ khác |
| Focus | Vòng tím chung |
| Đã chọn | `aria-pressed="true"` |

### Quy tắc nội dung

| Phần | Quy tắc | Bộ sinh chặn? |
|---|---|---|
| Phương án nhiễu | Dài 0,7–1,4 lần đáp án | Có |
| Đáp án dài nhất | Tối đa 35/100 ý | Có |
| Đáp án, tình huống | Không lặp lại tên khái niệm | Có |
| Cặp khái niệm dễ lẫn | Không đứng chung câu; 6 cặp bao hàm, khoảng 40 cặp cùng tình huống | Có |
| Công thức | Chữ thường, không gạch dưới | Không |
