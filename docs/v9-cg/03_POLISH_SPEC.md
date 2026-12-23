## 03_POLISH_SPEC.md — 7 tinh chỉnh vòng hai trên 8 nhóm màn hình, giữ nguyên cấu trúc

Vòng một đã sửa 34 điểm ([P01–P34](../v9/03_POLISH_SPEC.md)). Vòng này chỉ sửa chỗ còn đo được lỗi, không sửa cho đủ số.

### Kết quả đo

| Chỉ số | Trước | Sau |
|---|---:|---:|
| Chiều cao header ở 360 px (4/5 môn cũ) | 81 px | 64 px |
| Chiều cao header ở 320 px (5/5 môn cũ) | 111 px | 64 px |
| Bề rộng nút menu ở 320 px | 34–38 px | 44 px |
| Dòng cuối chỉ có một từ (cùng 11 màn × 3 bề rộng) | 14 | 1 |
| Tương phản chữ báo sai | 6,50:1 | 7,27:1 |
| Lỗi axe / tràn ngang / lỗi console | 0 / 0 / 0 | 0 / 0 / 0 |
| Lighthouse di động trên localhost, 3 lần | 100 | 100 |

Tất cả là [E2]. Dòng "14 → 1" tính trên các màn đã có trước khóa mới.

### Từng tinh chỉnh

Effort N: dưới 1 giờ. Beauty Δ tự chấm [E5]. Tất cả đã xong.

| ID | Screen | Layer | Before | After | Evidence | Beauty Δ | Effort | Preserves? |
|---|---|---|---|---|---|---:|---|---|
| P35 | Mọi màn, ≤380 px | Khoảng cách, chữ | Tên app rơi 2 dòng, nút menu bị ép | Tên 1 dòng; menu 44 px. Đổi lại, ở 320 px tên 5/6 môn bị rút gọn "…" | [E2] | +2 | N | Có |
| P36 | Mọi màn, 381–400 px | Khoảng cách | Khe header 16 px | 12 px, vừa nhãn "Đồ họa máy tính" | [E2] | 0 | N | Có; nhãn môn và nút menu dịch 4 px |
| P37 | Làm bài, Kết quả, Lỗi | Màu, tương phản | `#ff6b8b` | `#ff7d99`, cùng sắc độ | [E2] | +1 | N | Có |
| P38 | Học, Flashcard, Làm bài | Chữ | Nguồn rơi 1 từ: "bản hiệu / lực]" | Xuống dòng cân hơn | [E2] | +1 | N | Có |
| P39 | Giới thiệu, Tạo lượt (GDQP) | Chữ | "TT / 05/2020" tách 2 dòng, 7 thẻ | Đi liền nhau | [E2] | +1 | N | Có |
| P40 | Chọn môn | Chữ | "NoSQL." đứng một mình | "và NoSQL." đi cùng | [E2] | +1 | N | Có |
| P41 | Chọn môn, ≥1200 px | Viền, nền | Ô trống hàng hai thành mảng xám đặc | Ô lưới như phần nền poster | [E2] | +3 | N | Có |

### Mười lớp theo màn hình

"✓" là đã kiểm và không cần sửa.

| Màn hình | Tương phản | Chữ | Khoảng cách | Màu | Bóng | Viền | Biểu tượng | Chuyển động | Câu chữ | Quang học |
|---|---|---|---|---|---|---|---|---|---|---|
| Chọn môn | ✓ | P40 | P35 | ✓ | Không dùng | P41 | ✓ | ✓ | ✓ | ✓ |
| Giới thiệu | ✓ | P39 | P35, P36 | ✓ | Không dùng | ✓ | ✓ | ✓ | ✓ | ✓ |
| Học | ✓ | P38 | P35, P36 | ✓ | Không dùng | ✓ | ✓ | ✓ | ✓ | ✓ |
| Flashcard | ✓ | P38 | P35, P36 | ✓ | Không dùng | ✓ | ✓ | ✓ | ✓ | ✓ |
| Tạo lượt | ✓ | P39 | P35, P36 | ✓ | Không dùng | ✓ | ✓ | ✓ | ✓ | ✓ |
| Làm bài | P37 | P38 | P35 | P37 | Không dùng | P37 | ✓ | ✓ | ✓ | ✓ |
| Kết quả | P37 | ✓ | P35 | P37 | Không dùng | P37 | ✓ | ✓ | ✓ | ✓ |
| Lỗi, menu | P37 | ✓ | P35, P36 | P37 | Không dùng | P37 | ✓ | ✓ | ✓ | ✓ |

### Preservation Check

So 62 trạng thái trước/sau, bỏ qua phần tử của khóa mới. **Kết luận: PASS 15/15.** [E2]

| # | Bất biến | Kết quả |
|---|---|---|
| 1 | Layout | Hướng xếp: 0 khác biệt |
| 2 | Lưới, cột | Số cột: 0 khác biệt; trang chọn môn vẫn 5 cột |
| 3 | Vị trí khu vực | Thứ tự phần tử: 0 khác biệt |
| 4 | Điều hướng | 4 tab và "Đổi môn" như cũ |
| 5 | Thứ tự trang | Không sửa |
| 6 | Màu thương hiệu | Lime, vàng, tím giữ nguyên |
| 7 | Font | 0 khác biệt về font, cỡ, độ đậm |
| 8 | Bộ biểu tượng | Không sửa hình cũ; thêm 1 hình cho môn mới |
| 9 | Thứ bậc | 0 khác biệt cỡ chữ |
| 10 | Vị trí nút chính | 0 px |
| 11 | Luồng | Không sửa |
| 12 | Nghĩa câu chữ | Chỉ đổi khoảng trắng và số tổng |
| 13 | Đơn vị 4 px | Khe mới là 4, 8, 12 px |
| 14 | Mật độ | Chiều cao trang: 0 px, trừ trang chọn môn dài thêm vì có môn mới |
| 15 | Số lượng thành phần | Phần tử cũ: 0 khác biệt. Thêm 1 thẻ môn và 2 thẻ học phần theo GOAL |

### Ảnh

| Màn hình | Trước và sau |
|---|---|
| Header 360 và 320 px | [ảnh](evidence/header-360-320-before-after.jpg) |
| Chọn môn | [1440](evidence/gate-1440-before-after.jpg) · [390](evidence/gate-390-before-after.jpg) |
| Tạo lượt GDQP | [1440](evidence/setup-topics-1440-before-after.jpg) |
| Trả lời sai | [390](evidence/quiz-wrong-390-before-after.jpg) |

| Khóa mới | Ảnh |
|---|---|
| Máy tính | [Giới thiệu](evidence/cg-intro-1440.jpg) · [Học](evidence/cg-study-1440.jpg) · [Flashcard](evidence/cg-cards-1440.jpg) · [Tạo lượt](evidence/cg-setup-1440.jpg) · [Làm bài](evidence/cg-quiz-1440.jpg) · [Kết quả](evidence/cg-result-1440.jpg) |
| Điện thoại | [Bốn màn, 390 px](evidence/cg-mobile-390.jpg) |
