## 05_PROPOSALS.md — 12 phương án cho 4 màn hình chính, chưa áp dụng phương án nào

**NOT APPLIED — user chooses.** Mỗi phương án đều phá ít nhất một bất biến nên cần bạn đồng ý.

### Chọn nhanh

| Màn hình | Nên chọn | Vì sao |
|---|---|---|
| Làm bài | LAM-B | Ở 1440×900, sau khi trả lời phải cuộn mới thấy hết giải thích và nút tiếp |
| Flashcard | THE-A | Hai nút chấm đang rơi 2 dòng trên điện thoại |
| Học | HOC-A | Dễ đọc hơn, chi phí đã đo được |
| Chọn môn | MON-C | Cho thấy tiến độ mà không đổi bố cục |

Nếu chỉ chọn một: **THE-A**, nhỏ nhất và ít rủi ro nhất. [E5][MED]

### Làm bài

| ID | Kiểu | Thay đổi | Phá bất biến | Được | Mất | Công |
|---|---|---|---|---|---|---|
| LAM-A | An toàn | Điện thoại: sau khi trả lời, thu hai phương án không liên quan còn 1 dòng | Mật độ | Trang sai ở 390 px (2.075 px) ngắn lại | Khó so lại cả bốn phương án | 0,5 ngày |
| LAM-B | Sáng tạo | Từ 1200 px: giải thích thay chỗ cột "Đừng vội đoán" sau khi trả lời | Layout, vị trí khu vực | Bớt cuộn; trang hiện cao 1.139 px | Cột 260 px hẹp, cần nới | 1,5 ngày |
| LAM-C | Lai | Giữ giải thích, chỉ chuyển nguồn sang cột phải | Vị trí khu vực | Phần giải thích gọn hơn | Nguồn xa câu trả lời | 0,5 ngày |

```
LAM-B, 1440 px, sau khi trả lời
+--------------------------------+------------------+
| Câu 01/30                      | Chưa chính xác.  |
| Câu hỏi                        | Giải thích       |
| [A] × Bạn chọn                 | Nguồn            |
| [B]                            |                  |
| [C]                            | [Câu tiếp theo →]|
| [D] ✓ Đáp án đúng              |                  |
+--------------------------------+------------------+
```

### Flashcard

| ID | Kiểu | Thay đổi | Phá bất biến | Được | Mất | Công |
|---|---|---|---|---|---|---|
| THE-A | An toàn | Điện thoại: 4 nút xếp 2×2 thay vì 1×4 | Lưới | "Đã thuộc ✓" vừa 1 dòng | Thanh dưới cao thêm khoảng 40 px | 0,25 ngày |
| THE-B | Sáng tạo | Vuốt phải là thuộc, trái là chưa thuộc | Luồng | Chấm nhanh bằng một tay | Phải dạy thao tác, dễ vuốt nhầm | 2 ngày |
| THE-C | Lai | Hai nút chấm lớn ở hàng trên; Trước/Sau chỉ còn mũi tên | Vị trí nút, thứ bậc | Việc chính nổi hơn | Đổi thói quen cũ | 0,5 ngày |

### Học

| ID | Kiểu | Thay đổi | Phá bất biến | Được | Mất | Công |
|---|---|---|---|---|---|---|
| HOC-A | An toàn | Giới hạn giải thích ở 62ch | Mật độ | Dòng gần mức 80 ký tự mà [WCAG 1.4.8](https://www.w3.org/TR/WCAG22/) nêu | Trang dài thêm khoảng 7,5% ở 1440, đã đo [E2] | 0,1 ngày |
| HOC-B | Sáng tạo | Mỗi lần một ý, có nút Trước/Sau | Luồng, mật độ | Tập trung hơn | Khó lướt cả chủ đề | 2 ngày |
| HOC-C | Lai | Giữ danh sách, thu gọn ý đã đánh dấu đọc | Luồng, thêm thành phần | Quay lại dễ thấy phần còn dở | Thêm trạng thái phải lưu | 1 ngày |

### Chọn môn

| ID | Kiểu | Thay đổi | Phá bất biến | Được | Mất | Công |
|---|---|---|---|---|---|---|
| MON-A | An toàn | 600–1199 px: thẻ thứ 5 rộng 2 cột | Lưới | Hết ô trống | Môn Web trông quan trọng hơn các môn khác | 0,1 ngày |
| MON-B | Sáng tạo | Người học cũ thấy "Học tiếp" môn gần nhất lên đầu | Thứ bậc, vị trí nút | Ít bước hơn | Hai kiểu trang đầu phải bảo trì | 1,5 ngày |
| MON-C | Lai | Nhãn "3.000 thẻ" đổi thành "Đã học 3/10" khi có tiến độ | Nghĩa câu chữ | Có lý do quay lại | Phải đọc dữ liệu của 5 môn | 0,5 ngày |

"Ngày" là công người, ước lượng [E5][LOW]. Để chọn, trả lời bằng ID, ví dụ "áp dụng THE-A và HOC-A".
