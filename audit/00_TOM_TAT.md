# 00 · Tóm tắt audit "Ôn Phòng" (qsu)

`main` @ `587610d` · 22/12/2026 · Mã sản phẩm không bị sửa.

## Kết luận

Ứng dụng **chạy được và gọn**: web tĩnh, không phụ thuộc, 15.000 câu sinh tái lập được, 26/26 test đạt. Hai điểm yếu lớn nhất đều nằm ở **giá trị học tập**:

- Ngân hàng GDQP theo một dự thảo, **không khớp chương trình đang học**.
- Một chương trình chỉ dùng mẹo làm trắc nghiệm, không cần kiến thức, vẫn đúng khoảng **60%** câu (đoán bừa là 25%).

Repo cũng chưa có lưới an toàn: mọi thay đổi trên `main` lên thẳng site mà không chạy test.

## Phát hiện chính

| Mức | Phát hiện | Chi tiết |
|---|---|---|
| **Cao** | GDQP theo **dự thảo** chưa hiệu lực. Người đang học theo TT 05/2020 thiếu hẳn bài môi trường, giao thông (HP II) và an ninh quốc gia (HP I); giao diện không nói điều này | 04 §5 |
| **Cao** | Đoán bằng mẹo đúng 62,9 / 59,5 / 60,0% (GDQP / Mạng / HĐH) do phương án nhiễu lộ liễu | 04 §1 |
| Vừa | "RFC 9113 (HTTP/3)" sai, xuất hiện ở 300 câu; RFC 793 và 1323 đã lỗi thời | 04 §4 |
| Vừa | Không có CI, không bảo vệ nhánh | 06, 08 |
| Vừa | Trang đầu tải sai thứ tự: LCP 5,7 s trên di động chậm; bản vá thử đạt 2,1 s | 05 §1 |
| Vừa | Mất focus sau khi trả lời; chữ 7 px; "0 câu" khi đang tải; tìm kiếm phân biệt dấu; không xem lại câu sai | 05 §3–4 |
| Thấp | 26 file CSS và 8 ảnh không dùng, mã chết trong `app.js` | 01, 02 |

## Nên làm trước

1. **Bạn cần quyết định:** GDQP phục vụ TT 05 (đang áp dụng) hay dự thảo. Bản TT 05 đủ 18 bài còn trong lịch sử git (`d604fb8`). Trong lúc chờ, ghi rõ trên giao diện phần nào bị thiếu.
2. Sửa các lỗi sai dễ sửa: nguồn RFC, "0 câu" (đợt 0).
3. Thêm CI và chỉ deploy khi test đạt (đợt 1).
4. Sửa cách chọn phương án nhiễu, **rồi mới** mời người có chuyên môn duyệt (đợt 2). Mô phỏng cho thấy có thể xuống 31–41%.
5. Giao diện mới theo ảnh phong cách để sau cùng. Đã có bản xem trước [`07B_preview.html`](07B_preview.html).

## Chưa kiểm được

- **Độ đúng học thuật của đáp án** (không thẩm định).
- Dữ liệu người dùng thật, điện thoại thật, screen reader.
- Cảnh báo Dependabot và secret scanning (403).
- Workflow CI chưa chạy trên GitHub.

Các giả định ở [`ASSUMPTION_LOG.md`](ASSUMPTION_LOG.md). Lưu ý đầu tiên: cấu trúc 00→08 là do tôi suy ra.

> **Trước khi merge:** Pages đang phục vụ toàn bộ `main`, nên thư mục `audit/` sẽ công khai nếu được merge.

## Mục lục

| File | Nội dung |
|---|---|
| [01](01_HIEN_TRANG_REPO.md) | Hiện trạng repository |
| [02](02_KIEM_KE_TINH_NANG.md) | Kiểm kê tính năng |
| [03](03_KIEN_TRUC.md) | Kiến trúc |
| [04](04_CHAT_LUONG_NOI_DUNG_VA_TEST.md) | Chất lượng nội dung và test |
| [05](05_HIEU_NANG_A11Y_UX.md) | Hiệu năng, accessibility, UX |
| [06](06_BAO_MAT_VA_VAN_HANH.md) | Bảo mật và vận hành |
| [07A](07A_PHAN_TICH_ANH.md) · [07B](07B_DESIGN_SYSTEM.md) | Phân tích ảnh · Design system |
| [08](08_LO_TRINH.md) | Lộ trình, workflow CI, thước đo |
| [evidence/](evidence/NOTES.md) | Script, kết quả đo, ảnh chụp |
