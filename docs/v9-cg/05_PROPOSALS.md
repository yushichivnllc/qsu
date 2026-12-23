## 05_PROPOSALS.md — 6 phương án cho 2 màn hình, chưa áp dụng phương án nào

**NOT APPLIED — user chooses.** Các phương án LAM-, THE-, HOC-A/B/C và MON-A/B/C của lần trước vẫn còn hiệu lực trong [`docs/v9/05_PROPOSALS.md`](../v9/05_PROPOSALS.md).

**Nên chọn:** `MON-D` cho trang chọn môn, `HOC-E` cho màn Học. [E5][MED]

### Chọn môn, từ 1200 px (P0)

Hiện tại: 5 cột, Môn 06 một mình ở hàng hai, trang cao 1.628 px.

| ID | Kiểu | Thay đổi | Phá bất biến | Được | Mất |
|---|---|---|---|---|---|
| MON-D | An toàn | 3 cột × 2 hàng | Số cột | Lấp kín lưới; mô tả còn 1–2 dòng; trang 1.511 px | Thẻ rộng hơn, hàng hai nằm dưới màn hình 900 px |
| MON-E | Sáng tạo | 6 cột một hàng, nút chỉ còn mũi tên | Số cột, nút chính | Cả 6 môn trong một hàng; trang 1.226 px | Cột 149 px; tên GDQP 4 dòng |
| MON-F | Lai | Giữ 5 cột, thẻ thứ sáu nằm ngang cả hàng hai | Bố cục thẻ | Hết ô trống, 5 thẻ cũ không đổi | Môn 06 trông quan trọng hơn các môn khác |

Ảnh dựng thử: [MON-D](evidence/proposal-MON-D-three-columns.jpg) · [MON-E](evidence/proposal-MON-E-six-columns.jpg). Ảnh MON-E chưa rút gọn nút nên mũi tên còn tràn khỏi viền; bản thật phải bỏ chữ trên nút. MON-F chưa dựng thử.

```
MON-D                         MON-F
+------+------+------+----+   +----+----+----+----+----+----+
|  01  |  02  |  03  |    |   | 01 | 02 | 03 | 04 | 05 |    |
+------+------+------+ 03 |   +----+----+----+----+----+ 03 |
|  04  |  05  |  06  | bước|  |  06  hình | tên | nút   | bước|
+------+------+------+----+   +------------------------+----+
```

### Học, khóa Đồ họa

Hiện tại: giải thích chỉ có chữ.

| ID | Kiểu | Thay đổi | Phá bất biến | Được | Mất |
|---|---|---|---|---|---|
| HOC-D | An toàn | Công thức nằm trên dòng riêng, chữ đơn cách | Mật độ, thêm font | Dễ đọc công thức | Phải đánh dấu công thức trong dữ liệu |
| HOC-E | Sáng tạo | 10 hình pixel tĩnh, mỗi chủ đề một hình | Thêm thành phần | Môn hình ảnh có hình | Cần vẽ và soát 10 hình |
| HOC-F | Lai | Một khung thử Bresenham: chỉnh Δx, Δy, xem từng ô được chọn | Thêm thành phần, luồng | Hiểu biến quyết định nhanh hơn | Thêm mã phải bảo trì |

### Khi bạn chọn

| ID | Ai làm | Công |
|---|---|---|
| MON-D, MON-F | Tác nhân | Khoảng 5 phút, gồm chụp kiểm tra lại |
| MON-E, HOC-D | Tác nhân | Khoảng 10 phút |
| HOC-E, HOC-F | Tác nhân, rồi bạn xem hình | Khoảng 20 phút, chưa kể thời gian xem |

Trả lời bằng ID, ví dụ "áp dụng MON-D". Công là ước lượng [E5][LOW].
