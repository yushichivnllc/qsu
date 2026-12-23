## 04_DESIGN_SPEC.md — Token và quy tắc sau khi polish; chỉ thêm, không đổi token cũ

### Token thêm mới

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--c-line-strong` | `#636950` | Viền điều khiển lúc nghỉ; 3,67:1 trên nền, 3,35:1 trên bề mặt |
| `--dur-slow` | 240 ms | Thanh tiến độ, toast |
| `--ease` | `cubic-bezier(.2, 0, 0, 1)` | Mọi chuyển tiếp |
| `--measure` | 84ch | Ghi chú cuối trang |

Token cũ giữ nguyên giá trị. Riêng `--px-2` của CSDL và Web đổi từ đen sang trắng. [E1][HIGH]

### Quy tắc

| Chủ đề | Quy tắc |
|---|---|
| Khoảng cách | Bội số của 4 px. Ngoại lệ có lý do: 14 px ở tab header, 10 px ở nhãn môn, 6 px ở chữ đáp án |
| Xuống dòng | Tiêu đề dùng `balance`, đoạn văn dùng `pretty`; số và đơn vị nối bằng khoảng trắng cứng |
| Viền | Phần tử bấm được có viền từ 3:1; vạch chia trang trí dùng `--c-line` |
| Focus | Viền tím 3 px; header dính không che nhờ `scroll-padding-top` |
| Số có dấu "/" | Tắt kerning khi dùng Handjet |
| Chuyển động | 120 ms cho đổi màu, 240 ms cho đổi vị trí hoặc độ rộng; tắt hết khi giảm chuyển động |
| Bóng, bo góc | Không dùng |
| Đáp án trên điện thoại | Chữ cái luôn ngang dòng đầu của câu |

### Trạng thái thành phần

| Thành phần | Nghỉ | Rê chuột | Nhấn | Đang chọn | Tắt |
|---|---|---|---|---|---|
| Nút chính | Lime, chữ đen | Vàng | Lún 1 px | — | Nền tối, chữ xám |
| Đáp án | Viền `#7a8066` | Viền trắng | Lún 1 px | Lime và ✓, hoặc hồng nét đứt và × | Mờ |
| Chủ đề (Tạo lượt) | ↗ | Viền trắng | — | Viền lime và ✓ | — |
| Chủ đề (Học) | Viền `#636950` | Viền trắng | — | Viền lime | — |
| Số câu | Viền `#7a8066` | Viền trắng | Lún 1 px | Nền lime | — |

### Hỗ trợ trình duyệt

| Kỹ thuật | Nếu trình duyệt không có |
|---|---|
| `text-wrap: balance/pretty` | Xuống dòng như cũ |
| `:has()` | Ô trống vẫn màu ô-liu; khi làm bài có thêm khoảng đệm cuộn |
| `mix-blend-mode` | Dấu chấm lime trên ô lime sẽ khó thấy; chỉ là trang trí |
| `scrollbar-color` | Thanh cuộn mặc định |

Mức hỗ trợ trên thiết bị thật: [UNKNOWN: mới chạy trên Chromium].
