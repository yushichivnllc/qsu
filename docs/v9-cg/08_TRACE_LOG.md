## 08_TRACE_LOG.md — Dấu vết từ GOAL tới việc làm, quyết định và giả định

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
| GOAL: thêm khóa | F1–F8 | — | Xong (7A) |
| G1 | F3, F4, F6 | — | K1 |
| G2 | F1 | P41, MON-D/E/F | K2 |
| G3 | F6 | — | K3 |
| G4 | Tất cả | — | K4 |
| G5 | F3 | HOC-E, HOC-F | K6 |
| G6 | F2, F3 | — | K5 |
| G7 | F3, F6 | HOC-D | K7 |
| G8 | F3 | — | K8 |
| Header vỡ ở điện thoại nhỏ | F10 | P35, P36 | Xong |
| Chữ báo sai, từ lẻ | F1–F7, F9 | P37–P40 | Xong |

### Quyết định

| ID | Quyết định | Phương án bị loại | Lý do |
|---|---|---|---|
| ADR-7 | Mã môn `cg`, tên "Đồ họa máy tính" | "Đồ họa máy tính tổng" | Trùng cách gọi trong các đề cương |
| ADR-8 | 100 ý × 30 dạng, 2 học phần | 200 ý như Hệ điều hành | Cùng cỡ với mạng, CSDL, web; soát kịp trong 1 tuần |
| ADR-9 | Giữ 5 cột ở trang chọn môn | 6 cột, 3 cột | 6 cột làm mũi tên tràn nút; đổi số cột cần đồng ý |
| ADR-10 | Bộ sinh dừng khi đáp án quá dễ lộ | Chỉ đo sau khi sinh | Lỗi này từng lọt vào 4 môn |
| ADR-11 | Đối chiếu nguồn cho các điểm dễ sai trước khi sinh câu | Chỉ dựa vào hiểu biết sẵn có | Nguồn ở `docs/RESEARCH_NOTES.md` mục 9; hai điểm chưa có nguồn ở `11_RESEARCH.md` |
| ADR-12 | Tạo `docs/v9-cg/`, giữ nguyên `docs/v9/` | Ghi đè | Bộ cũ là hồ sơ của PR #36 |

### Giả định

| ID | Giả định | Độ tin | Nếu sai |
|---|---|---|---|
| V06 | Khóa dành cho đại học, học bằng tiếng Việt | [MED] | Đổi mức câu hỏi |
| V07 | Nội dung theo phần chung của các đề cương, không theo một trường | [MED] | Làm K5 |
| V08 | GOAL cho phép thêm thẻ môn và thẻ học phần, không cho phép đổi bố cục | [HIGH] | Mở 7B3 |
| V09 | Không có ảnh kèm theo | [HIGH] | Làm thêm phần so ảnh |
| V10 | Vectơ cột, nhân ma trận từ phải sang trái | [MED] | Sửa cg-04, cg-06 |

### Cách đo lại

| Bước | Lệnh |
|---|---|
| Chuẩn bị | `npm i puppeteer-core axe-core` cạnh script; đặt `CHROMIUM` là đường dẫn Chromium |
| Chụp và đo | `node docs/v9/evidence/scripts/capture.mjs <thư mục app> <thư mục ra>` |
| So trước/sau | `node docs/v9/evidence/scripts/preserve.mjs <trước> <sau> '-cg(-\|$\|\.)\|^script$'` |
| Header | `node docs/v9-cg/evidence/scripts/header.mjs <thư mục app> [thư mục ảnh]` |
| Lộ đáp án | `python3 docs/v9-cg/evidence/scripts/answer_leak.py` |

Trong lệnh thứ ba, bỏ dấu `\` trước `|` khi dán vào terminal.
