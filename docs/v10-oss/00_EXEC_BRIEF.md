## 00_EXEC_BRIEF.md — Một hồi quy P0 đã sửa, PR #32 nên đóng, đừng sinh thế hệ tài liệu thứ năm

Nhánh `arena/fd3e9591-qsu`, gốc `67b5901`, 25-12-2026.

### Quyết định cần bạn

| Việc | Mặc định của tôi | Cần bạn? |
|---|---|---|
| Hồi quy bộ thẻ do PR #38 của tôi | **Đã sửa**, kèm kiểm thử chặn tái phát | Không |
| PR #32 mở từ 22-12 | **Đóng** — merge vào là hỏng kiểm thử và sai tổng trang chủ | Có |
| 26 tệp `.css` mồ côi ở gốc repo | **Đề xuất xoá**, chưa xoá | Có |
| Gộp 62 tài liệu quy trình | **Đề xuất**, chưa động | Có |
| Bố cục cổng chọn môn | **Giữ nguyên**, chỉ đề xuất | Có |

### Lỗi P0: đã tìm thấy và đã sửa

Sáu trong bảy môn **hứa 3.000 flashcard nhưng giao thiếu**: mạng/csdl/web/đồ hoạ 2.970, oss 2.980, gdqp 2.997. [E1 `evidence/v10/deck-regression.txt`]

Nguyên nhân là **chính PR #38 của tôi**: `app.js:1274` gọi `buildDeck` thiếu đối số môn, nên hàm dùng 10 dạng câu thay vì 5 dạng của riêng môn (`app.js:32`, `app.js:808`); nửa số ô mỗi vòng rỗng. Kiểm thử cũ vẫn xanh vì gọi hàm thuần **có** truyền môn — kiểm thử xanh, sản phẩm sai. [E1 `tests/app.test.js:329`]

**Đã sửa** ở `app.js:1275`; bảy môn về `Thẻ 1/3.000`. Kiểm thử mới `tests/app.test.js:408` đỏ khi hoàn nguyên, xanh khi có bản sửa. Hiện tại: **30/30 Node, 56/56 Python, bảy `--check` đạt; 77 trạng thái trình duyệt: 0 lỗi console, 0 tràn ngang, 0 lỗi axe, 0 lỗi tương phản.** [E1 `evidence/v10/smoke-all-courses.json`]

### Ba phát hiện còn lại

- **PR #32 là bẫy đang mở.** Dựng lại: áp đúng thay đổi của PR → `28 đạt / 1 hỏng`, trang chủ hiện **18.520** thay vì **30.520**. [E3, E1 `evidence/v10/pr32-conflict.txt`]
- **Tài liệu tự mâu thuẫn.** **17 chỗ** ghi bốn tổng sai; tổng đúng **30.520 / 1.176** (`index.html:63`) không nằm trong **tệp `.md` nào**. `README.md:249` ghi "24/24, 38/38", sáu dòng sau ghi "29/29, 56/56". [E1]
- **Bốn thế hệ tài liệu, 62 tệp, ~55.400 chữ**, so với **2.672 dòng** mã ứng dụng; mỗi thế hệ ghi thế hệ trước là cũ. [E1, E2 `133e2da`, `a538197`]

### Giao diện: giữ nguyên

0 bo góc, 0 đổ bóng, 38 biến màu, ô gốc 4 px, sàn chạm 44 px, focus 3 px, có `forced-colors` và `prefers-reduced-motion`. Beauty và Layout trên 85.

Nhưng "giao diện gốc" phải nói cho đúng: **38/50 commit không-merge là đổi giao diện**; **26 tệp `.css` thí nghiệm** (210.471 byte) vẫn ở gốc repo, không tệp nào được nạp (`index.html:14` chỉ nạp một). Giao diện hiện tại ra đời 18-12-2026, đã là lần đổi thứ hai mươi mấy. Tôi hiểu "giữ giao diện gốc" là giữ diện mạo đang chạy ở `67b5901`, và tôi giữ đúng vậy.

### Thứ Hai

P0 đóng PR #32 (5 phút). P0 đưa bản sửa bộ thẻ lên `main` khi bạn cho phép (5 phút). P1 sửa `README.md:249` và 17 chỗ tổng sai (30 phút). P1 thêm CI (1 giờ). P2 xoá 26 tệp `.css` mồ côi, nếu bạn đồng ý (10 phút).

Chưa push, chưa mở PR, chưa merge. REDESIGN_CONSENT = NO.
