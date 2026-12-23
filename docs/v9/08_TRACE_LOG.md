## 08_TRACE_LOG.md — Dấu vết từ khoảng trống tới việc làm, quyết định và giả định

### Nhãn bằng chứng

| Nhãn | Nghĩa |
|---|---|
| [E1] | Đọc trực tiếp trong repo hoặc kết quả lệnh |
| [E2] | Đo bằng script trong phiên 23/12/2026 |
| [E3] | Nguồn bên ngoài, có liên kết |
| [E4] | Tài liệu cũ của repo |
| [E5] | Nhận định của người viết |

### Khoảng trống ↔ chức năng ↔ polish hoặc đề xuất ↔ việc

| Khoảng trống | Chức năng | Polish / đề xuất | Việc |
|---|---|---|---|
| G1 | F6 | — | S1, S2 |
| G2 | Tất cả | — | S2 |
| G3 | F2, F3 | — | S3 |
| G4 | F6 | — | S4 |
| G5 | F3, F4, F6 | — | S5 |
| G6 | F4, F9 | — | S6 |
| G7 | Tất cả | — | S7 |
| G8 | — | — | S8 |
| Thẩm mỹ chọn môn | F1 | P01–P08, MON-A/B/C | Xong / chờ chọn |
| Thẩm mỹ học | F2–F4 | P09–P20, P33, HOC-*, THE-* | Xong / chờ chọn |
| Thẩm mỹ làm bài | F5–F7 | P21–P28, LAM-* | Xong / chờ chọn |
| Lỗi, focus, hệ thống | F9, F10 | P17, P29–P32, P34 | Xong |

### Quyết định

| ID | Quyết định | Phương án bị loại | Lý do |
|---|---|---|---|
| ADR-1 | Sửa file CSS đang chạy, không tạo file phủ | Thêm `polish.css` | Test yêu cầu đúng một stylesheet |
| ADR-2 | Không giới hạn 62ch ở màn Học | Áp dụng luôn | Trang dài thêm khoảng 7,5%, đổi mật độ; chuyển thành HOC-A |
| ADR-3 | Giữ nguyên khoảng cách 14 px ở tab header | Đưa về 12 px | Làm thanh tab xê dịch 24 px |
| ADR-4 | Không áp dụng S1 | Sửa luôn vì đã thử đạt | Đổi 6.000 câu, cần người đọc |
| ADR-5 | Không xóa file thừa, không đóng PR #32 | Dọn luôn | Khó hoàn tác, chưa được yêu cầu |
| ADR-6 | Đặt 14 file ở `docs/v9/` | Để ở gốc repo | Gốc đã có bộ `00_`–`11_` cũ |

### Giả định

| ID | Giả định | Độ tin | Nếu sai |
|---|---|---|---|
| V01 | REPO là `yushichivnllc/qsu` | [HIGH] | Làm lại toàn bộ |
| V02 | GOAL trống nghĩa là không đồng ý redesign | [HIGH] | Mở 7B3 |
| V03 | Quy mô S theo số dòng code | [MED] | Tài liệu cũ dùng M theo số câu; cần thêm mục kiểm kê |
| V04 | Chữ thay thế giữ nguyên nghĩa (P07, P24, P29) | [HIGH] | Hoàn tác từng câu |
| V05 | Reach trong RICE | [LOW] | Xếp lại khi có dữ liệu thật |

### Cách đo lại

| Bước | Lệnh |
|---|---|
| Chuẩn bị | `npm i puppeteer-core axe-core` cạnh hai script; đặt `CHROMIUM` là đường dẫn Chromium |
| Chụp và đo | `node capture.mjs <thư mục app> <thư mục ra>` |
| So trước/sau | `node preserve.mjs <trước> <sau>` |
| Test | `node --test tests/app.test.js` và `python3 -m unittest discover -s tests -p 'test_*.py'` |

Hai script nằm ở `evidence/scripts/`.
