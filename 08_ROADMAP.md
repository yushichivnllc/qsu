## 08_ROADMAP.md — PHASE 8: timeline, migration, validation và rollback cho khóa Cơ sở dữ liệu

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 1. Timeline tổng quan

| Giai đoạn | Thời gian | Milestone demoable | Trạng thái |
| --- | ---: | --- | --- |
| Phần triển khai DB | Hiện tại | 4 khóa ở gate; Học/Flashcard/quiz DB; 3.000 câu | **Đã triển khai trên working branch** |
| S01–S02 · STABILIZE | Tuần 1–4 | Regression suite, gate totals, CI/rollback dry-run | Tests đạt; CI chưa có |
| S03–S04 · REFACTOR | Tuần 5–8 | Generator reproducible, parser/validator và retry | DB generator đạt; refactor chung/offline còn mở |
| S05–S07 · COMPLETE | Tuần 9–14 | Review 100 ý, 3 mode DB, offline/observability | Nội dung cần chuyên gia rà; offline/observability chưa xong |
| S08–S09 · DESIGN ROLL | Tuần 15–18 | 4 cards responsive, tokens, axe/keyboard | Token/contrast đã tính; DOM audit còn mở |
| S10 · HARDENING | Tuần 19–20 | Security/perf/docs/timed rollback report | Chưa đạt DoD production |

Mỗi sprint kéo dài **2 tuần** và phải có một vertical slice demoable như `05_COMPLETION_PLAN.md`.

## 2. Migration plan — thêm khóa không phá khóa cũ

| Bước | Hành động | Bằng chứng/kiểm tra | Trạng thái |
| ---: | --- | --- | --- |
| 1 | Giữ base `bea3543…`, tạo nhánh hiện tại; không đổi branch khác | `git status --branch` | Đã làm |
| 2 | Tạo `courses/db/` với `course.js`, `facts.tsv`, `ques.md` | Test folder có đúng **3 tệp** | Đã làm |
| 3 | Viết generator từ khuôn network; 100 ý × 30 dạng | `python3 scripts/build_db_question_bank.py --check` | Đã làm |
| 4 | Đăng ký `db` trong `app.js`; thêm gate/hero/module cards | Parser/validator và gate tests | Đã làm |
| 5 | Thêm cyan accent và responsive rules | **1 stylesheet**, contrast **14,49:1** | Đã làm phần token |
| 6 | Thêm Node/Python tests và README | **20/20 Node + 24/24 Python** | Đã làm |
| 7 | Review học thuật, axe, Lighthouse, CI, CVE | DoD trong `05_COMPLETION_PLAN.md` | **Còn mở** |
| 8 | Commit rồi deploy; chỉ deploy khi các kiểm bắt buộc xanh | Release checklist | Chưa deploy |

### Lệnh tái tạo và kiểm tra

```sh
python3 scripts/build_db_question_bank.py
python3 scripts/build_db_question_bank.py --check
node --check app.js
node --test tests/app.test.js
python3 -m unittest discover -s tests -p 'test_*.py'
python3 scripts/build_question_bank.py --check
python3 scripts/build_network_question_bank.py --check
python3 scripts/build_os_question_bank.py --check
```

Kết quả cần giữ: **3.000 câu DB**, **4/4 generator checks**, **20/20 Node**, **24/24 Python** tại thời điểm ghi nhận.

## 3. Validation trước release

| Lớp | Kiểm tra bắt buộc | Ngưỡng chấp nhận |
| --- | --- | --- |
| Dữ liệu | 4 generator checks; parser/validator 4 bank | **0 câu malformed**, **0 count drift** |
| Chức năng | Gate → intro → Học → Flashcard → setup → quiz → result | **100% luồng DB** demo được |
| Responsive | 320/360/390/768/900/1280/1440px | **0 horizontal overflow** |
| A11y | Axe + keyboard + screen reader | **0 critical/serious violation**; WCAG 2.2 AA target |
| Perf | Lighthouse + load/parse trên 3 thiết bị | Lighthouse ≥**90 điểm** mỗi hạng mục; load+parse target ≤**2.000 ms** |
| Security | Dependency/secret scan và headers | **0 critical CVE**, **0 secret** |
| Docs | README + static API contract + CHANGELOG | **3/3 tài liệu** hiện diện |
| Rollback | Dry-run + temporary-worktree test + timed apply | **<5 phút**, working tree sạch trước apply |

## 4. Rollback <5 phút

Script: [`scripts/rollback_db_course.sh`](scripts/rollback_db_course.sh).

| Chế độ | Mục đích | Kết quả |
| --- | --- | --- |
| `scripts/rollback_db_course.sh <commit>` | Dry-run | Không đổi file; in lệnh và checks sẽ chạy |
| `scripts/rollback_db_course.sh --apply <commit>` | Rollback commit đã thêm DB | Kiểm revert trong temporary worktree trước, sau đó stage revert trên branch hiện tại |

Quy trình vận hành:

1. Commit toàn bộ công việc mong muốn; working tree phải sạch.
2. Xác định commit đã thêm DB, không dùng commit base làm mặc định:

   ```sh
   DB_COMMIT=$(git log --diff-filter=A -1 --format=%H -- courses/db/course.js)
   scripts/rollback_db_course.sh "$DB_COMMIT"
   ```

3. Chỉ sau khi dry-run đúng commit, chạy:

   ```sh
   scripts/rollback_db_course.sh --apply "$DB_COMMIT"
   ```

4. Commit bản revert và deploy. Nếu temporary-worktree test đỏ, script dừng trước khi chạm branch thật.

**Giới hạn:** target **<5 phút** là ngân sách vận hành, chưa phải thời gian đo trên production; cần ghi thời gian thực tế trong release report theo `[A25]`.

## 5. Go/no-go và giám sát sau deploy

| Điều kiện | Go | No-go |
| --- | --- | --- |
| Tests | **20 Node + 24 Python + 4 checks** xanh | Bất kỳ suite đỏ |
| Nội dung | Reviewer xác nhận **100/100 ý** hoặc có nhãn study rõ ràng | Có đáp án sai chưa xử lý |
| UI/a11y | **0 critical/serious violation**, không tràn ngang | Lỗi focus/không đọc được bằng keyboard |
| Hiệu năng | Đạt ngân sách đã đặt | Bank load gây timeout/lỗi |
| Rollback | Có commit revert và script đã dry-run | Không có điểm revert hoặc working tree bẩn |

Sau deploy, theo dõi **100% failed bank loads** theo `subjectId`; một failed load lặp lại trong **10 phút** kích hoạt điều tra và đánh giá rollback.

## Self-critique — PHASE 8

| Checklist | Kết quả | Bằng chứng/giới hạn |
| --- | --- | --- |
| Đủ 9 file `00`–`08` + ASSUMPTION_LOG | PASS | **9 file + 1 log**, mỗi file đúng header |
| ≥50 features | PASS | **68 feature** |
| ≥15 gaps, mỗi gap có mitigation | PASS | **18 gap**, đủ 12 nhóm |
| ≥15 failure modes, đủ 10 nhóm | PASS | **20 failure modes**, đủ ①–⑩ |
| RICE có score số cụ thể | PASS | **12 item**, điểm sắp giảm dần |
| Sprint demoable mỗi sprint | PASS | **10 sprint × 2 tuần** |
| Design token trace về ảnh | N/A — không có ảnh người dùng | Đã ghi `[A02]`; token truy **100% về CSS hex/px**, không bịa nguồn ảnh |
| Functional xong trước UX/UI | PASS | `06_FUNCTIONAL_DESIGN.md` (7A) trước `07_UX_UI_SPEC.md` (7B) |
| Rollback <5 phút có script | PASS script; production timing chưa đo | `scripts/rollback_db_course.sh`, dry-run + `bash -n`; `[A25]` |
| ASSUMPTION_LOG đầy đủ | PASS | **31 entry**, đúng 3 trường |
| Mọi claim có evidence | PASS | file:line, hex/px, GitHub API và browser JSON; unknown được ghi rõ |
| Không bịa | PASS | `ASSUMED`/`NEEDS PO VERIFICATION` giữ các mục chưa kiểm |
| Tư duy ngược rõ ràng | PASS | `04_FAILURE_ANALYSIS.md` có Q1/Q2 và 10 nhóm |
| MODE detection đúng | PASS | `MODE=GOAL` tại `[A01]` |
| Các điều kiện riêng DEFAULT_UX | N/A | MODE là GOAL, không áp quy tắc DEFAULT_UX |

> Giả định liên quan: `[A02]`, `[A04]`–`[A08]`, `[A14]–[A19]`, `[A23]–[A25]`, `[A28]`–`[A30]`. PR #32 được ghi nhận nhưng không merge/close trong phiên này.
