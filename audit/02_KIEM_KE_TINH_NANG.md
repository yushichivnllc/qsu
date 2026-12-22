# 02 · Kiểm kê tính năng

Số dòng là độ dài khoảng dòng tại `587610d` (xấp xỉ, gồm cả dòng trống). CSS không tách được theo tính năng vì cùng một selector bị định nghĩa lại qua nhiều lớp trong một file.

| # | Tính năng | `index.html` | `app.js` | Dòng HTML+JS | Test tự động | Ghi chú |
|---|---|---|---|---:|---|---|
| 1 | Cổng chọn 1 trong 3 môn | 33–80 | 746–812 | 115 | chỉ kiểm chuỗi HTML | `#gateStatus` (dòng 79) không bao giờ được cập nhật |
| 2 | Tải ngân hàng theo môn, cache, thử lại | — | 331–336, 814–827, 923–969 | 67 | không | Không timeout/abort; phân tích trên main thread |
| 3 | Phân tích và kiểm tra ngân hàng | — | 217–329 | 113 | có (3 môn, dữ liệu hỏng) | Đòi đúng số lượng, sai lệch thì chặn cả môn |
| 4 | Hero theo môn | 82–96 | 422–437 | 31 | không | Ảnh của khu đang ẩn vẫn được preload (dòng 9) |
| 5 | Chọn học phần, đếm số câu | 100–157 | 338–420, 833–841 | 150 | không | Lỗi "0 câu" khi đang tải (346–352) |
| 6 | Độ dài lượt 30/50/60/100, nút bắt đầu | 159–175 | 852–865 | 31 | không | |
| 7 | Danh sách và tìm chủ đề | 178–196 | 439–495, 893–900 | 84 | chỉ bản đồ chủ đề | Tìm phân biệt dấu; không có thông báo khi rỗng |
| 8 | Lấy mẫu lượt ôn | — | 497–596 | 100 | có (không trùng ID, ưu tiên ý nền) | Ôn theo chủ đề bị lặp ý (xem 04) |
| 9 | Hỏi, trả lời, giải thích, tiến độ | 198–215 | 598–675 | 96 | không | Mất focus sau khi trả lời |
| 10 | Bỏ qua, câu tiếp theo | — | 677–686, 867–880 | 24 | không | |
| 11 | Kết quả, làm lượt mới, quay lại cài đặt | 216–221 | 716–736, 881–892 | 39 | không | |
| 12 | Thống kê lưu trên máy (`onphong.stats`) | — | 688–714, 823–825 | 30 | không | Lưu 4 số, chỉ hiển thị số lượt; không tách theo môn |
| 13 | Toast | 231 | 738–744 | 8 | không | |
| 14 | Header, menu di động, chặn điều hướng khi chưa chọn môn | 14–28 | 901–921 | 36 | không | |
| 15 | Cảnh báo nguồn và dự thảo | 98, 157, 192 | trong `SUBJECTS` (102–158) | — | không | |
| 16 | Sinh và kiểm ngân hàng (công cụ) | — | `scripts/` (1.209 dòng Python) | — | có (16 test) | |

Ngoài các mục trên, `app.js:1–206` là dữ liệu môn, chủ đề và biến trạng thái.

## Mã không còn dùng

| Vị trí | Lý do |
|---|---|
| `app.js:184–185` (`EXPECTED_QUESTION_COUNT`, `EXPECTED_ANCHOR_COUNT`) | Khai báo nhưng không nơi nào đọc |
| `app.js:842–851` (handler `[data-jump-module]`) | HTML không có phần tử nào mang thuộc tính này |
| `app.js:882–886` (nhánh đổi môn trong nút "Làm lượt mới") | Đọc mã: đổi môn sẽ ẩn khu quiz, nên không đi tới được nhánh này |

## Chưa có (người học thường mong đợi)

Xem lại câu sai, tiếp tục lượt dở, địa chỉ URL và nút Back, phím tắt, tiến độ theo chủ đề, dùng offline (không manifest hay service worker), favicon.
