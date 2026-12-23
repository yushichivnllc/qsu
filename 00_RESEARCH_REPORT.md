## 00_RESEARCH_REPORT.md — PHASE 0–1: chốt MODE=GOAL và nghiên cứu sâu repo Ôn Phòng

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 0. Phạm vi và MODE

| Hạng mục | Kết quả | Bằng chứng |
| --- | --- | --- |
| MODE | **GOAL** vì `[3]` có nội dung: thêm khóa Cơ sở dữ liệu, khoảng 3.000 flashcard và 3.000 câu trắc nghiệm | Yêu cầu người dùng trong phiên; quy tắc A7 không áp dụng |
| Loại dự án | Web tĩnh, một trang, không framework/build step | `index.html:1-12`, `app.js:1-8`; không có `package.json` |
| Tech stack | HTML + CSS + JavaScript thuần; Python 3.11.2 cho generator/test; Node v22.22.3 để chạy test | `README.md:37-45`; lệnh `node --version`, `python3 --version` |
| Quy mô sau thay đổi | **4 khóa học**, **21.520 biến thể câu**, **876 ý nền**, **4 bộ 3.000 thẻ** | `app.js:3-17`; `index.html:60`; `README.md:3-20` |
| Nhánh/base | `arena/44075cd3-qsu` tại `bea3543c625f96c653d82b0033d14cb53e3243fb` | `git status --branch`, `git log -1` |
| Mục tiêu chấp nhận | Khóa `db` có `course.js`, `facts.tsv`, `ques.md`; 100 ý × 30 dạng = 3.000 câu; flashcard dùng cùng ngân hàng | `courses/db/course.js:24-43`; `scripts/build_db_question_bank.py:36-43` |

## 1. Checklist nghiên cứu 14 điểm

| # | Điểm | Kết quả có bằng chứng | Đánh giá / giới hạn |
| --- | --- | --- | --- |
| 01 | Metadata | `gh repo view`: **0 sao**, **0 fork**, `licenseInfo=null`, nhánh mặc định `main`, cập nhật `2026-12-22T10:47:27Z`; HEAD `bea3543` ngày `2026-12-22 21:18:00 +0700`; `gh release list` trả về không có release | metadata là ảnh chụp tại thời điểm nghiên cứu |
| 02 | Tree | Base có **127 tệp tracked**; boundary là `app.js`, `index.html`, `styles/`, `courses/<id>/`, `scripts/`, `tests/`, `docs/`, `audit/` | Thư mục `db/` mới là untracked trong working tree cho đến khi commit |
| 03 | Tech stack | Không có dependency manifest, Makefile hoặc Dockerfile; runtime được kiểm là Node **v22.22.3**, Python **3.11.2** | Không suy ra phiên bản production ngoài môi trường sandbox |
| 04 | LOC | Phạm vi `app.js + index.html + stylesheet + course.js + scripts + tests`: **5.007 LOC**; riêng `app.js` **1.500 LOC**, `index.html` **402 LOC**, CSS **606 LOC**; bốn `ques.md` tổng **420.902 dòng** | LOC là số dòng `wc -l`, không phải coverage hoặc complexity |
| 05 | Build | Không có Makefile/Dockerfile/workflow; cách chạy là static HTTP server theo `README.md:37-45` | Cần CI nếu muốn kiểm tra trước deploy |
| 06 | Tests | Trước thay đổi: **17/17 Node**, **19/19 Python**; sau thay đổi: **20/20 Node**, **24/24 Python**; bốn generator `--check` đều đạt | Chưa có công cụ đo coverage %, nên tỷ lệ coverage là **NEEDS PO VERIFICATION** |
| 07 | Docs | Có `README.md`, `PROJECT_DESIGN.md`, `docs/`, `audit/`; không tìm thấy `CONTRIBUTING`, `CHANGELOG`, `SECURITY.md` hoặc `LICENSE` ở mức 2 thư mục | Tài liệu sản phẩm cần cập nhật khi thêm khóa |
| 08 | Issues | `gh issue list --limit 20` trả về `[]`: **0 issue mở** tại thời điểm truy vấn | Không có dữ liệu label/age/severity để xếp hạng |
| 09 | PRs | Có **1 PR mở**: #32 “Fix the question and anchor totals on the course gate”, tạo `2026-12-22T14:21:00Z`, chưa có review decision | PR #32 liên quan tổng gate; không merge/close trong phiên này |
| 10 | TODOs | `grep -RInE 'TODO|FIXME|HACK|XXX'` trên source không Markdown trả về không match | Không loại trừ TODO trong tài liệu hoặc generated content |
| 11 | Security | Không có auth flow hoặc dependency manifest; code dùng `fetch()` cho static files (`app.js:722`) và `localStorage` (`app.js:805-814`); chưa chạy dependency/CVE audit | **NEEDS PO VERIFICATION** cho CVE, secret scanning và chính sách bảo mật |
| 12 | Perf | Không bundler; `FETCH_TIMEOUT_MS=60000` (`app.js:25`); `courses/db/ques.md` **5.444.056 byte** (~5,2 MiB); tải theo môn, không tải toàn bộ từ gate (`app.js:730-757`) | Chưa có Lighthouse/latency đo riêng cho khóa DB; browser smoke chỉ đo overflow/console/axe |
| 13 | a11y | Có `lang="vi"` (`index.html:2`), ARIA, focus `3px`, reduced-motion; trạng thái đáp án dùng màu + ký hiệu + chữ theo CSS | Đã có axe smoke **0 violation** ở các màn hình được kiểm; screen reader/device thật vẫn chưa kiểm |
| 14 | i18n | Chỉ có `lang="vi"`; không có locale bundle hoặc language switcher | Hiện chỉ hỗ trợ tiếng Việt; multi-language là **ASSUMED ngoài scope** |

## 2. Bản đồ tích hợp khóa mới

| Lớp | Vị trí bằng chứng | Thay đổi đã thực hiện |
| --- | --- | --- |
| Registry và topic map | `app.js:3`, `app.js:9-17`, `app.js:148-154` | Thêm `db`, `DB_TOPICS`, suy luận subject và `ALL_TOPICS` |
| Parser/validator | `app.js:157-180`, `app.js:190-263` | `db` yêu cầu độ khó; validator dùng cấu hình trong `course.js` |
| Module counts | `app.js:271-278` | Thêm `countDb1`/`countDb2` cho `db1`/`db2` |
| Gate và hero | `index.html:63-107`, `index.html:126` | Thêm thẻ Môn 04, icon pixel DB và hero icon |
| Setup modules | `index.html:303-313` | Thêm hai module card `db1`/`db2`, mỗi thẻ khai báo 1.500 câu |
| Theme | `styles/sky-study-poster.css:31`, `:57`, `:138`, `:181` | Thêm cyan `#67e8f9`, accent và hero rule; giữ một stylesheet |
| Nội dung | `courses/db/course.js`, `courses/db/facts.tsv`, `courses/db/ques.md` | 10 chủ đề, 100 ý nền, 3.000 biến thể Markdown |
| Generator/tests | `scripts/build_db_question_bank.py`, `tests/test_db_question_bank.py`, `tests/app.test.js` | Sinh/tái tạo, validate counts, parser, sampler, deck và gate totals |
| Tài liệu | `README.md`, 9 file `00`–`08`, `ASSUMPTION_LOG.md` | Ghi scope, bằng chứng, rủi ro và giả định |

## 3. Kết luận và giới hạn

- **Đã hoàn thành phần chức năng chính:** khóa DB xuất hiện ở gate, đọc `facts.tsv` cho Học, dựng 3.000 thẻ và cho phép làm trắc nghiệm từ 3.000 câu.
- **Không được diễn giải thành 3.000 sự kiện độc lập:** ngân hàng là 100 ý nền × 30 biến thể, giống mô hình network; xem `[A07]`.
- **Chưa khẳng định học thuật:** cấu trúc và đáp án đã qua validator hình thức; cần rà soát chuyên môn trước khi dùng cho kỳ thi chính thức theo `[A08]`.
- **Chưa khẳng định production readiness:** CI, coverage %, Lighthouse, axe trên màn hình DB mới, CVE và rollback thực tế trên production vẫn cần đo; không bịa kết quả.

> Giả định liên quan: `[A01]`, `[A02]`, `[A03]`, `[A04]`, `[A05]`, `[A06]`, `[A07]`, `[A08]`, `[A14]`–`[A17]`, `[A23]`, `[A24]`, `[A30]`, `[A31]`. Chi tiết tại `ASSUMPTION_LOG.md`.
