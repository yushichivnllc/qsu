# 07A · Phân tích ảnh phong cách

Ảnh tải lên: JPEG 736×920, poster chữ tiếng Anh ("Form follows digital function"). Màu và kích thước đo từ JPEG nên là **xấp xỉ**. Ảnh chỉ dùng làm tham chiếu phong cách, không sao chép nguyên tác.

## Thành phần

- **Lưới mô-đun** 4 cột, ô khoảng 203 px. Một số ô "trống" có lưới phụ 29 px, đường `#181818`.
- **Khối vuông** theo bội ¼ ô (khoảng 51 px): lime, vàng, tím (chuyển sang hồng trắng). Sắp bất đối xứng, tạo nhịp.
- **Ma trận chấm** 5×4 (chấm 12 px, bước 14,25 px) như một biểu tượng, lặp 5 lần, đổi màu theo nền và đổi mẫu chấm.
- **Glow** từ đáy lên: đen → `#536501` → `#A5C700` → `#CEFD00` → `#F9FF01`.
- **Chữ:** tiêu đề kiểu pixel hẹp, trắng (chữ hoa cao 36 px, bước dòng 55 px); chữ số "26.03" cao khoảng 29 px; thân khoảng 14–15 px; tag viền 1 px cao 22 px.
- **Không bo góc, không đổ bóng.**

## Phân bố màu (theo diện tích)

| Đen | Lime, vàng sáng | Olive và vùng glow | Tím, hồng | Trắng |
|---:|---:|---:|---:|---:|
| 37,9% | 27,6% | 25,5% | 7,4% | 1,6% |

Đo bằng `evidence/scripts/areas.py`. Ranh giới giữa vùng sáng và glow phụ thuộc ngưỡng chọn, nên chỉ coi là tỷ lệ gần đúng.

## Bảng màu lấy mẫu và tương phản trên nền đen

| Vai trò | Màu | Tương phản |
|---|---|---:|
| Nền | `#000000` | |
| Chữ chính | `#FFFFFF` | 21,00 |
| Lime | `#C8F401` | 16,40 |
| Vàng | `#FFFF01` | 19,56 |
| Tím | `#9D62FF` / `#B47DFF` / `#CB98FF` | 5,62 / 7,32 / 9,47 |
| Chữ phụ sáng | `#D5DEAB` | 14,87 |
| Viền tag | `#ABABA9` | 9,13 |
| Olive (trang trí) | `#354003` | 1,89 |
| Đường lưới (trang trí) | `#181818` | 1,18 |

## Dùng được và không dùng được cho app học

| Lấy | Bỏ | Lý do |
|---|---|---|
| Nền đen, chữ trắng, lime làm màu hành động | Đoạn chữ xám olive mờ trong ảnh | Tương phản 1,35–2,89:1, gần như không đọc được |
| Lưới, khối vuông làm trang trí | Chữ trắng trên lime hoặc tím | 1,28:1 và 3,73:1 |
| Ma trận chấm làm logo | Chữ đặt trên glow sáng | Trắng trên `#CEFD00` chỉ 1,19:1 |
| Font pixel cho tiêu đề và số | Font pixel cho câu hỏi và đáp án | Dấu tiếng Việt khó đọc ở cỡ nhỏ |
| Glow làm nền trang trí | Lime và vàng làm cặp tín hiệu đúng/sai | Khó phân biệt khi mù màu (ΔE76 deutan 13,1; protan 8,9) |

## So với giao diện hiện tại (Navy Diner)

| | Hiện tại | Theo ảnh |
|---|---|---|
| Nền | Trắng, lưới navy, viền caro | Đen, lưới mô-đun |
| Chữ | Navy `#073b8f`, Arial Black / Inter | Trắng, pixel + sans |
| Màu nhấn | Đơn sắc navy | Lime, vàng, tím |
| Hình | Ảnh JPG kiểu diner | Khối và chấm vẽ bằng CSS, không cần ảnh |
| Bóng / bo góc | Bóng cứng / 0 | Không / 0 |

**Kết luận:** đây là thay toàn bộ lớp giao diện, không phải chỉnh bảng màu. Đổi lại được một lợi ích lớn về hiệu năng: bỏ được ảnh raster.
