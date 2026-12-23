## 02_DESIGN_BRIEF.md — Khóa mới mặc đồng phục "Lưới pixel"; dấu vân tay cũ vẫn khóa

Bảng đầy đủ: [`docs/v9/02_DESIGN_BRIEF.md`](../v9/02_DESIGN_BRIEF.md). File này chỉ ghi phần thay đổi.

### Dấu vân tay

| Bất biến | Giá trị khóa | Lần này |
|---|---|---|
| Font | Handjet 600, Be Vietnam Pro 400/600 | Giữ [E2] |
| Nền, bề mặt | `#000000`, `#0e1006`, `#171a0b` | Giữ [E1] |
| Màu hành động | Lime `#c8f401` | Giữ [E1] |
| Cột ở 1440 px | Môn 5, cách học 3, học phần 3 | Giữ [E2] |
| Điều hướng | 4 tab và "Đổi môn" | Giữ [E1] |
| Hình khối | Góc vuông, không đổ bóng, pixel art | Giữ [E1] |
| Màu lỗi | Sắc độ 347° | Giữ sắc độ, sáng hơn: `#ff6b8b` → `#ff7d99` [E1] |

### Phần thêm mới theo GOAL

| Phần | Quyết định | Lý do |
|---|---|---|
| Màu môn | `#5c9dff` | Chưa môn nào dùng xanh dương; 7,72:1 trên nền đen [E2] |
| Biểu tượng | Hai khung chồng nhau, trong có đường chéo bậc thang | Gợi bộ đệm kép và vẽ đoạn thẳng; vẽ trên lưới 10×8 như các môn khác |
| Dấu chấm | `glyph-a` | Tiếp vòng a, b, c của các thẻ trước |
| Tên học phần | "Ảnh số & đồ họa 2D", "3D, chiếu sáng & GPU" | Vừa một dòng trên thẻ |

### Đối chiếu ba nguồn chương trình

| Nguồn | Chia phần | Ôn Phòng |
|---|---|---|
| [ĐH Nông Lâm TP.HCM](https://fit.hcmuaf.edu.vn/fit-3897-1/vn/de-cuong-chi-tiet-mon-do-hoa-may-tinh.html) | Vẽ cơ bản, đường cong, biến đổi, xén, chiếu, mặt khuất | Có đủ |
| [ĐH KTKT Công nghiệp, HP36](https://uneti.edu.vn/wp-content/uploads/2020/05/HP36.-%C4%90CCT_K%E1%BB%B9-thu%E1%BA%ADt-%C4%91%E1%BB%93-h%E1%BB%8Da-m%C3%A1y-t%C3%ADnh.pdf) | DDA, Bresenham, affine, Liang–Barsky, lưới | Có đủ |
| [CS2023](https://dl.acm.org/doi/pdf/10.1145/3664191) | Nền tảng, kết xuất, mô hình, tô bóng | Có đủ phần chung; hoạt hình và trực quan hóa để ngoài |

Ba sản phẩm so sánh giao diện (Anki, Quizlet, Duolingo) giữ như lần trước. [E3][MED]

### Người dùng

Sinh viên Việt Nam ôn thi môn Đồ họa máy tính trên điện thoại và máy tính. [E5][MED] Khóa tốt khi họ hiểu được vì sao đáp án đúng, không chỉ nhớ đáp án.
