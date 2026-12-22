# Assumption log

Trạng thái: **ASSUMED** = tôi tự quyết, bạn nên xác nhận · **CHƯA XÁC MINH** = chưa kiểm được · **ĐÃ KIỂM** = có bằng chứng, đúng tại 22/12/2026.

## Phạm vi và cách trình bày

| # | Giả định | Trạng thái | Nếu sai thì |
|---|---|---|---|
| A01 | Cấu trúc 00→08 và nội dung từng phase là do tôi suy ra (bạn chọn "infer") | ASSUMED | Sắp lại tài liệu; bằng chứng vẫn dùng được |
| A02 | Tài liệu đặt trong `audit/`; không sửa mã sản phẩm, mọi thử nghiệm làm trên bản sao | ASSUMED | Chuyển thư mục |
| A03 | Viết bằng tiếng Việt như sản phẩm | ASSUMED | Dịch lại |
| A04 | Người dùng chính là sinh viên ôn thi (README không nói rõ) và đang học theo TT 05 | ASSUMED; hãy xác nhận | Nếu trường đã dạy theo dự thảo, phát hiện ở 04 §5 giảm mức |
| A05 | Lộ trình chỉ dùng cỡ tương đối N/V/L, không ước lượng thời gian hay nhân sự | ASSUMED | Cần người thực hiện ước lượng lại |

## Đo đạc

| # | Giả định | Trạng thái | Nếu sai thì |
|---|---|---|---|
| A06 | Số đo lab (máy chủ cục bộ, headless Chrome) đủ để so sánh tương đối | ASSUMED; không có dữ liệu người dùng thật | Đo lại trên Pages và điện thoại thật trước khi tối ưu sâu |
| A07 | "Người đoán bằng mẹo" đại diện cho người học biết mẹo làm trắc nghiệm | ASSUMED | Mức dễ đoán thực tế cao hoặc thấp hơn |
| A08 | Mô phỏng chọn nhiễu (04) làm được mà vẫn giữ đúng nghĩa | CHƯA XÁC MINH; chỉ đo hình thức | Cần viết nhiễu tay nhiều hơn |
| A09 | Đáp án trong ngân hàng đúng về học thuật | CHƯA XÁC MINH; ngoài các ví dụ đã nêu, tôi không thẩm định đáp án | Đây là rủi ro lớn nhất cho người học |
| A10 | Screen reader đọc được phản hồi | CHƯA XÁC MINH; chưa thử | Mục a11y ở 05 có thể nặng hơn |

## Nguồn ngoài

| # | Giả định | Trạng thái |
|---|---|---|
| A11 | RFC 9113 là HTTP/2, 9114 là HTTP/3; 793 và 1323 đã bị thay thế | ĐÃ KIỂM (rfc-editor.org) |
| A12 | Dự thảo GDQP-AN còn đang lấy ý kiến | ĐÃ KIỂM tới bài báo ngày 03/12/2026; nếu đã ban hành sau đó thì phải rà lại nội dung |
| A13 | TT 05/2020 và danh sách bài của nó là chương trình đang áp dụng cho CĐ sư phạm, ĐH | ĐÃ KIỂM qua trang chương trình của Trung tâm GDQP-AN ĐH Đà Nẵng và bài báo 03/12/2026; chưa đọc bản ký |
| A14 | Yêu cầu pháp lý về dữ liệu cá nhân và bản quyền nguồn | CHƯA XÁC MINH; cần người có chuyên môn |

## Repo và hạ tầng

| # | Giả định | Trạng thái |
|---|---|---|
| A15 | Không có cảnh báo Dependabot hay bí mật bị lộ | CHƯA XÁC MINH (API trả 403) |
| A16 | Chủ repo có quyền đổi nguồn Pages và đặt ruleset | ASSUMED |
| A17 | Workflow trong 08 chạy được trên GitHub | CHƯA XÁC MINH; đã lint và chạy thử các bước trên bản sao |
| A18 | 8 ảnh và 26 CSS gốc xoá được | ĐÃ KIỂM: không thấy tham chiếu từ `index.html`, `app.js`, stylesheet đang nạp; ASSUMED là không trang nào bên ngoài trỏ tới |
| A19 | Nếu `audit/` được merge vào `main`, nó sẽ công khai qua Pages | ĐÃ KIỂM: Pages đang phục vụ `main` `/` |

## Thiết kế

| # | Giả định | Trạng thái |
|---|---|---|
| A20 | Ảnh tải lên chỉ để tham chiếu phong cách, không dùng làm tài sản | ASSUMED |
| A21 | Handjet và Be Vietnam Pro thay cho font không nhận diện được trong ảnh | ASSUMED |
| A22 | Thêm màu surface, border, muted, error để đạt tương phản | ASSUMED |
| A23 | 07B là đề xuất; giao diện thật chưa đổi | ĐÃ KIỂM |
