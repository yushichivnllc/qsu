## 03_POLISH_SPEC.md — 34 tinh chỉnh đã áp dụng trên 8 nhóm màn hình, giữ nguyên cấu trúc

**Mục lục:** [Kết quả đo](#kết-quả-đo) · [Từng tinh chỉnh](#từng-tinh-chỉnh) · [Mười lớp theo màn hình](#mười-lớp-theo-màn-hình) · [Preservation Check](#preservation-check) · [Ảnh trước và sau](#ảnh-trước-và-sau)

Sửa ở `styles/sky-study-poster.css`, cộng ít chữ trong `index.html` và `app.js`. Mọi số trước/sau bên dưới là [E2] trừ khi ghi khác. Beauty Δ là điểm tự chấm [E5].

### Kết quả đo

| Chỉ số | Trước | Sau |
|---|---:|---:|
| Dòng cuối chỉ có một từ (7 màn × 5 bề rộng) | 99 | 6 |
| Dòng dài nhất | 191 ký tự | 160 ký tự |
| Khoảng cách lệch lưới 4 px | 79/300 | 3/299 |
| Điểm dừng Tab bị header che hoàn toàn | 8 | 0 |
| Điểm dừng Tab bị che một phần | 11 | 0 |
| Chữ cái đáp án nhảy khi trả lời, điện thoại | 6–30 px | 0 px |
| Lỗi axe / tràn ngang / lỗi console, 62 trạng thái | 0 / 0 / 0 | 0 / 0 / 0 |
| Lighthouse di động, LCP trung vị trên localhost | 776 ms | 762 ms |
| Test Node / Python / kiểm tra ngân hàng | 22 / 29 / 5 đạt | 22 / 29 / 5 đạt |

Số Tab đo trên 304 điểm dừng: 4 màn hình, 2 chiều, ở 1440 và 390 px, chờ cuộn xong mới đo. Liên kết rơi hai dòng được tính theo dòng đầu.

### Từng tinh chỉnh

Effort: N là dưới 1 giờ, V là 1–4 giờ. Tất cả đã xong.

| ID | Screen | Layer | Before | After | Evidence | Beauty Δ | Effort | Preserves? |
|---|---|---|---|---|---|---:|---|---|
| P01 | Chọn môn | Chữ | Nhãn "10 chủ đề · 3.000 thẻ" rơi 2 dòng ở 1440 | 1 dòng ở 4 thẻ có nhãn này | [E2] | +2 | N | Có |
| P02 | Chọn môn | Khoảng cách | "Vào khóa học" rơi 2 dòng, 5/5 nút | 1 dòng, 5/5 nút | [E2] | +3 | N | Có |
| P03 | Chọn môn | Biểu tượng | Dấu chấm đè hình 19×7,5 px | Không đè | [E2] | +2 | N | Có |
| P04 | Chọn môn, Giới thiệu | Sắc độ | Chi tiết hình CSDL, Web màu đen trên nền đen | Trắng, như hình môn Mạng | ảnh 01 [E2] | +3 | N | Có, xem ghi chú 1 |
| P05 | Chọn môn | Quang học | Dấu chấm đen mất ở phần nền đen của ô lime | Chấm tự đảo màu, thấy đủ | ảnh 01 [E2] | +1 | N | Có |
| P06 | Chọn môn | Sắc độ | Ô trống thứ 6 là mảng ô-liu ở 600–1199 px | Cùng nền lưới như poster | ảnh 01-768 [E2] | +3 | N | Có |
| P07 | Chọn môn | Câu chữ | "✓ Chưa chọn môn — phần ôn tập đang được ẩn." | "○ Chưa chọn môn. Chọn một môn để mở phần ôn tập." | [E1] | +0,5 | N | Có |
| P08 | Chọn môn | Khoảng cách | Ô số liệu cách lề 8 px ở 768 | 16 px dọc, 20 px ngang | [E1] | +0,5 | N | Có |
| P09 | Giới thiệu | Viền | Hàng chủ đề không có viền | Viền `#636950`, 3,35:1 | [E2] | +3 | N | Có |
| P10 | Giới thiệu | Chữ | 22 dòng cuối một từ, 5 bề rộng | 5 | [E2] | +1,5 | N | Có |
| P11 | Giới thiệu | Chuyển động | Hàng chủ đề và nút đổi màu tức thì | 120 ms | [E1] | +1 | N | Có |
| P12 | Giới thiệu, Học | Quang học | "← Chọn môn khác" thụt 4 px so với tiêu đề | Thẳng mép | [E2] | +0,5 | N | Có |
| P13 | Học | Viền | Mục chủ đề 1,26:1 | 3,35:1 | [E2] | +2 | N | Có |
| P14 | Học, Làm bài | Chữ | "(PDF) ↗" có thể tách khỏi tên miền | Luôn đi cùng nhau | [E1] | +0,5 | N | Có |
| P15 | Học | Khoảng cách | Thẻ 18/20 px, cách nhau 10 px | 16/20 px, cách nhau 12 px | [E1] | +1 | N | Có |
| P16 | Học | Viền | Thanh cuộn mặc định của trình duyệt | Mảnh, cùng màu viền | [E1] | +0,5 | N | Có |
| P17 | Mọi màn | Focus | Header che ô đang focus | Không che | [E2] | +1 | N | Có |
| P18 | Flashcard, Kết quả | Quang học | Dấu "/" dính vào số | Tắt kerning, có khe | ảnh 04 [E2] | +1 | N | Có |
| P19 | Flashcard | Chữ | Dấu ✓ có thể rơi dòng một mình | Đi cùng "thuộc" | [E1] | +0,5 | N | Có |
| P20 | Flashcard | Chuyển động | Nút lọc đổi màu tức thì | 120 ms; nhấn lún 1 px | [E1] | +0,5 | N | Có |
| P21 | Tạo lượt | Chữ | "chuyên sâu" rơi dòng ở 390 | 1 dòng (360 vẫn rơi) | [E2] | +1,5 | N | Có |
| P22 | Tạo lượt | Biểu tượng | Chủ đề đang chọn vẫn hiện ↗ | Hiện ✓ | [E1] | +2 | N | Có, xem ghi chú 2 |
| P23 | Tạo lượt | Quang học | Kính lúp 16 px, quá nhỏ | 24 px | [E1] | +1 | N | Có, xem ghi chú 3 |
| P24 | Tạo lượt | Câu chữ | "Không mất dữ liệu lựa chọn. Có thể tải lại ngân hàng…" | "Lựa chọn của bạn vẫn được giữ. Bạn có thể tải lại…" | [E1] | +0,5 | N | Có |
| P25 | Làm bài | Căn chỉnh | Chữ cái A–D nhảy 6–30 px khi trả lời | Đứng yên ở dòng đầu | [E2] | +5 | V | Có |
| P26 | Làm bài | Khoảng cách | Đáp án cách nhau 10 px | 8 px; trang ngắn hơn 10–14 px ở 1440 | [E2] | +1 | N | Có |
| P27 | Làm bài | Chuyển động | Thanh tiến độ 120 ms | 240 ms, có giảm tốc | [E1] | +1 | N | Có |
| P28 | Kết quả | Khoảng cách | Khe 10 và 14 px | 12 và 16 px | [E1] | +1 | N | Có |
| P29 | Lỗi | Câu chữ | "Không tải được courses/os/facts.tsv (503)." | "Máy chủ chưa gửi được dữ liệu môn học (mã 503)." | [E1] | +2 | N | Có |
| P30 | Menu | Biểu tượng | Dấu × nhỏ hơn hẳn ☰ | Cỡ chữ 34 px, nhìn ngang nhau | ảnh 08 [E2] | +1 | N | Có, xem ghi chú 3 |
| P31 | Mọi màn | Sắc độ | Bôi đen dùng màu trình duyệt | Lime, chữ đen | [E1] | +0,5 | N | Có |
| P32 | Mọi màn | Tương phản | Windows tương phản cao mất dấu "đang chọn" | Có viền 3 px | [E2] giả lập | +0,5 | N | Có |
| P33 | Học, Flashcard, Tạo lượt | Chữ | Ghi chú cuối trang rộng 1200 px | 672 px | [E2] | +1 | N | Có |
| P34 | Mọi màn | Khoảng cách | 79 giá trị lệch lưới 4 px | 3, gồm header giữ nguyên để tab không xê dịch | [E2] | +2 | V | Có |

**Ghi chú**

1. Hình không đổi nét, chỉ đổi màu chi tiết phụ của hai môn. Muốn bỏ: đổi `--px-2` về `#000000`.
2. Ký hiệu nằm trong phần tử đã có. Muốn bỏ: xóa dòng gán `.topic-arrow` trong `updateSelection`.
3. Đây là hai chỗ duy nhất đổi cỡ chữ, cả hai là ký hiệu. Khung nút 44 px không đổi.

### Mười lớp theo màn hình

"—" nghĩa là đã xem và giữ nguyên. Lớp bóng đổ trống toàn bộ vì hệ thiết kế không dùng bóng.

| Lớp | Chọn môn | Giới thiệu | Học | Flashcard | Tạo lượt | Làm bài | Kết quả | Lỗi, menu |
|---|---|---|---|---|---|---|---|---|
| Tương phản | P32 | P32 | P13 | P32 | P32 | P32 | — | — |
| Chữ | P01 | P10 | P14, P33 | P19, P33 | P21, P33 | P14 | P14 | — |
| Khoảng cách | P02, P08 | P34 | P15 | P34 | P34 | P26 | P28 | P34 |
| Sắc độ | P04, P06 | P04 | P31 | P31 | P31 | P31 | P31 | P31 |
| Bóng đổ | — | — | — | — | — | — | — | — |
| Viền | — | P09 | P13, P16 | — | — | — | — | — |
| Biểu tượng | P03 | — | — | — | P22 | P25 | — | P30 |
| Chuyển động | P34 | P11 | P11 | P20 | P20 | P27 | P27 | — |
| Câu chữ | P07 | — | — | — | P24 | — | — | P29 |
| Quang học | P05 | P12 | P12 | P18 | P23 | P18 | P18 | P30 |

### Preservation Check

So tự động từng phần tử ở 62 trạng thái trước và sau. [E2][HIGH]

| # | Bất biến | Kết quả đo | Đạt |
|---:|---|---|---|
| 1 | Layout | Hướng xếp: 0 khác biệt | PASS |
| 2 | Lưới, cột | Số cột: 0 khác biệt | PASS |
| 3 | Vị trí khu vực | Thứ tự phần tử: 0 khác biệt | PASS |
| 4 | Điều hướng | 4 tab và "Đổi môn"; không xê dịch ngang | PASS |
| 5 | Thứ tự trang | `SCREEN_SECTIONS` không sửa | PASS |
| 6 | Màu thương hiệu | Mã màu cũ giữ nguyên; màu chữ: 0 khác biệt | PASS |
| 7 | Font | 0 khác biệt về font và độ đậm | PASS |
| 8 | Bộ biểu tượng | SVG không sửa; đổi màu phụ (P04), ký hiệu (P07, P22) | PASS |
| 9 | Thứ bậc | Cỡ chữ chỉ đổi ở 2 ký hiệu | PASS |
| 10 | Vị trí nút chính | Nút chính lệch ngang tối đa 8 px, nút phụ 10 px, do khoảng cách về lưới 4 px | PASS |
| 11 | Luồng | Không sửa logic chuyển màn | PASS |
| 12 | Nghĩa câu chữ | 4 câu viết lại, cùng ý | PASS |
| 13 | Đơn vị 4 px | Giữ, áp dụng chặt hơn | PASS |
| 14 | Mật độ | Chiều cao trang đổi từ −1,5% đến +3,4% | PASS |
| 15 | Số lượng thành phần | Số phần tử: 0 khác biệt | PASS |

### Ảnh trước và sau

| Màn hình | Máy tính | Điện thoại |
|---|---|---|
| Chọn môn | [1440](evidence/01-gate-1440.jpg) · [768](evidence/01-gate-768.jpg) | [390](evidence/01-gate-390.jpg) |
| Giới thiệu | [1440](evidence/02-intro-1440.jpg) | [390](evidence/02-intro-390.jpg) |
| Học | [1440](evidence/03-study-1440.jpg) | [390](evidence/03-study-390.jpg) |
| Flashcard | [1440](evidence/04-cards-1440.jpg) | [390](evidence/04-cards-390.jpg) |
| Tạo lượt | [1440](evidence/05-setup-1440.jpg) | [390](evidence/05-setup-390.jpg) |
| Làm bài | [1440](evidence/06-quiz-1440.jpg) | [390](evidence/06-quiz-390.jpg) · [trả lời sai](evidence/06-quiz-wrong-390.jpg) |
| Kết quả | [1440](evidence/07-result-1440.jpg) | [390](evidence/07-result-390.jpg) |
| Lỗi, menu | [1440](evidence/08-error-1440.jpg) | [390](evidence/08-menu-390.jpg) |

Thanh dính ở giữa ảnh điện thoại là do chụp cả trang, không phải lỗi giao diện.
