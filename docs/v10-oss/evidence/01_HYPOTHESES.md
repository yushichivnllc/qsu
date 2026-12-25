## [01_HYPOTHESES.md] Năm giả thuyết đặt ra trước khi đọc sâu repo (T1) và kết quả kiểm chứng

Đặt ngày 2026-12-23, sau khi chỉ nhìn cây thư mục và yêu cầu "Thêm cho tôi khóa học: Phần mềm nguồn mở". Số dòng dưới đây lấy lại từ `git show 6c8fdc4:<file>`.

| ID | Giả thuyết trước khi đọc | Cách kiểm | Kết quả | Bằng chứng |
|---|---|---|---|---|
| H1 | Thêm một môn phải sửa rải rác khoảng 6 chỗ, chủ yếu là chép tay | Đếm chỗ cứng hóa trong `6c8fdc4` | **Đúng** — 22 chỗ, trong 5 file | `evidence/before/wiring-6c8fdc4.txt` (dòng file:dòng bên dưới) |
| H2 | Màn chọn môn là màn yếu nhất (5 cột, thẻ thứ sáu lẻ loi) và môn thứ bảy làm tệ hơn | Đo hình học 13 bề rộng | **Đúng một nửa** — 5 cột có, nhưng yếu nhất là điện thoại 320–390, không phải máy tính | `evidence/before/gate-probe.txt` |
| H3 | 4 ngân hàng cũ lộ đáp án qua độ dài phương án | Chạy `answer_leak.py` | **Đúng** — đáp án dài nhất trúng 48,4–58,4% ở network/os/db/web; cg 24,0% | `evidence/before/answer-leak.txt` |
| H4 | Không có người dùng ngoài để lấy phản hồi (0 issue, 0 sao, không giấy phép, không CI) | `gh api` | **Đúng** | `evidence/before/repo-snapshot.txt` |
| H5 | Thêm môn có nguy cơ làm hỏng màn cũ, cần test mới và đường lùi | Chụp + đo bố cục trước/sau, hoàn tác thử | **Đã kiểm sau khi sửa** — xem `06_POLISH_SPEC.md` mục "Kiểm bảo toàn" và `09_EXECUTION_PLAN.md` mục Rollback | `evidence/preserve-diff.txt`, `evidence/rollback-check.txt` |

**H1, 22 chỗ phải sửa để thêm môn thứ bảy (đếm trên `6c8fdc4`):**
`app.js` dòng 3 (`COURSE_IDS`), 10–14 (`*_TOPICS`), 17 (`ALL_TOPICS`), 157 (tiền tố → mã môn), 179 (`requiresDifficulty`), 277 (bảng `count*`), 1508 (export) — 7 chỗ; `index.html` dòng 8 (meta), 14 (`?v=`), 25 (`#icon-cg` liền trước), 52 (tổng cổng), 61–138 (thẻ môn), các thẻ học phần `data-module="cg1|cg2"` và script cuối trang — 6 chỗ; `styles/sky-study-poster.css` dòng 22–23 (`--c-cg`), 65 (`body[data-subject]`), 72 (`.subject-card-cg`), 200 (`.hero-icon-cg`) — 4 chỗ; `tests/app.test.js` — 4 nhóm khẳng định cứng; `scripts/rollback_web_course.sh` dòng 18 (danh sách `--check`) — 1 chỗ.
