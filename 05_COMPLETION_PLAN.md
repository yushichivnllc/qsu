## 05_COMPLETION_PLAN.md — PHASE 6: RICE, 5 phase GOAL, 10 sprint 2 tuần và Definition of Done

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 6.1 RICE priority matrix

**Công thức:** `RICE = (Reach × Impact × Confidence) / Effort`.

| Tham số | Định nghĩa dùng trong bảng |
| --- | --- |
| Reach | **100 người/tuần** — giả định vì repo chưa có analytics |
| Impact | Thang `0.25–4` điểm; 4 là ảnh hưởng trực tiếp đến đúng nội dung/khóa học |
| Confidence | Xác suất ước lượng từ `0.60` đến `0.95` |
| Effort | `người-tuần`; 0.5 = bán tuần, 1 = một tuần |
| RICE | Điểm ưu tiên, làm tròn số nguyên; sắp giảm dần |

| Item | Reach (người/tuần) | Impact | Conf | Effort (người-tuần) | RICE (điểm) | Priority |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Rollback an toàn + dry-run | 100 | 2 | 0.75 | 0.5 | **300** | P0 |
| Đăng ký DB + ngân hàng 3.000 câu | 100 | 4 | 0.95 | 2 | **190** | P0 |
| Generator reproducibility cho 4 bank | 100 | 2 | 0.95 | 1 | **190** | P0 |
| Test tổng gate suy ra từ cấu hình | 100 | 1 | 0.95 | 0.5 | **190** | P0 |
| Rà soát 100 ý nền DB | 100 | 4 | 0.90 | 2 | **180** | P0 |
| Node/Python regression suite | 100 | 2 | 0.90 | 1 | **180** | P0 |
| Đồng bộ README/design docs | 100 | 1 | 0.90 | 0.5 | **180** | P0 |
| Cyan contrast + axe/focus | 100 | 1 | 0.85 | 0.5 | **170** | P0 |
| Responsive 4 course cards | 100 | 1 | 0.80 | 0.5 | **160** | P0 |
| CI pipeline bắt buộc | 100 | 2 | 0.80 | 1 | **160** | P0 |
| Đo load/parse trên 3 thiết bị | 100 | 2 | 0.70 | 1 | **140** | P1 |
| Offline state + observability tối thiểu | 100 | 1 | 0.60 | 1 | **60** | P2 |

Ví dụ tính: DB integration = `(100 × 4 × 0.95) / 2 = 190 điểm`. Ngưỡng đề xuất: **P0 ≥150 điểm**, **P1 75–149 điểm**, **P2 <75 điểm**; các mục đã hoàn thành vẫn giữ để truy vết, không đánh giá lại như việc chưa làm.

## 6.2 Five-phase breakdown cho MODE=GOAL

| Phase | Thời lượng | Phạm vi | Trạng thái tại phiên này |
| --- | ---: | --- | --- |
| 0 — STABILIZE | 2 tuần | Fix bugs, thêm tests, CI | Đã có regression tests và gate-total test; CI còn mở |
| 1 — REFACTOR | 3 tuần | Hotspot parser, generator, validator | Generator/parser DB đã theo khuôn network; refactor chung còn mở |
| 2 — COMPLETE | 8 tuần | Thiếu feature và nội dung | Đã có 100 ý/3.000 câu và 3 mode; review học thuật/offline còn mở |
| 3 — DESIGN ROLL | 4 tuần | Design system và responsive | Đã thêm cyan/icon/cards; axe và visual regression còn mở |
| 4 — HARDENING | 3 tuần | Security, perf, a11y, rollback | Script rollback có; đo production/CVE/Lighthouse còn mở |

## 6.3 Sprint plan — mỗi sprint 2 tuần, vertical slice demoable

| Sprint | Goal | Items (RICE) | Deliverable demoable | Definition of Done của sprint |
| --- | --- | --- | --- | --- |
| S01 | STABILIZE | Gate totals 190; regression 180 | Gate bốn môn hiển thị tổng đúng | **20/20 Node + 24/24 Python** xanh; tổng = **21.520/876** |
| S02 | STABILIZE | CI 160; rollback 300 | Workflow bản nháp + rollback dry-run | **4/4 job** được cấu hình; script không đổi file ở dry-run |
| S03 | REFACTOR | Generator 190 | `build_db_question_bank.py --check` | Tái tạo khớp **3.000 câu**, **100 ý**, **10 chủ đề** |
| S04 | REFACTOR | Parser/validator + error handling | Màn hình retry khi bank malformed | Malformed input bị reject; retry không mất lựa chọn môn |
| S05 | COMPLETE | Nội dung 180 | Bảng review 100 ý nền | **100/100 ý** có reviewer/ngày; **10/10 chủ đề** sign-off |
| S06 | COMPLETE | DB integration 190 | Học + Flashcard 3.000 thẻ + quiz | Deck **3.000 thẻ**, quiz **30/50/60/100 câu** chạy được |
| S07 | COMPLETE | Offline/observability 60 | Offline message + error event | **1 offline test** và **1 failed-load event** được ghi nhận |
| S08 | DESIGN ROLL | Responsive 160; design tokens | Gate 4 thẻ ở mobile/tablet/desktop | **0 horizontal overflow** ở **7 viewport** đã liệt kê |
| S09 | DESIGN ROLL | A11y 170 | Axe + keyboard report | **0 violation** ở **390px/1440px**; focus **100% controls** |
| S10 | HARDENING | Perf 140; security/docs/rollback | Release checklist + timed rollback report | **0 critical CVE**, Lighthouse target ≥90, rollback đo **<5 phút** |

## 6.4 Definition of Done cấp dự án

| DoD | Trạng thái bằng chứng hiện tại | Hành động còn lại |
| --- | --- | --- |
| Test coverage ≥80% | **CHƯA ĐO** — có test nhưng chưa có coverage report | Chạy coverage tool và xuất **x% dòng** |
| CI/CD pipeline xanh 100% | **CHƯA CÓ** — chưa có workflow | Thêm CI; yêu cầu **100% job xanh** |
| 0 critical CVE | **CHƯA QUÉT** — không có dependency manifest | Quét dependency/secret khi có; ghi **0 critical CVE** |
| Lighthouse ≥90 (Perf/A11y/BP/SEO) | **CHƯA ĐO cho bản DB** | Chạy Lighthouse ở mobile/desktop; ghi **4 điểm số** |
| WCAG 2.2 AA | **AXE SMOKE ĐẠT 0 VIOLATION; CHƯA ĐỦ SCREEN READER/DEVICE** | Chạy axe + keyboard + screen reader |
| Docs đầy đủ (README + API + CHANGELOG) | **THIẾU** — README đã cập nhật; cần API contract/CHANGELOG | Bổ sung static API contract và changelog |
| Observability (log + metric + trace + alert) | **CHƯA CÓ** | Thêm tối thiểu failed-load log/metric/alert trước production |
| Rollback <5 phút | **SCRIPT SẴN SÀNG, CHƯA ĐO PRODUCTION** | Chạy script trên bản release; ghi thời gian thực tế **phút** |

### DoD cấu trúc đã đạt trong phiên

- [x] Khóa DB có đủ **3 tệp** trong một folder.
- [x] **3.000 câu**, **100 ý nền**, **10 chủ đề**, **2 module × 1.500 câu**.
- [x] **3.000 thẻ flashcard** đi qua mọi ý nền trước khi lặp.
- [x] **20/20 Node**, **24/24 Python**, **4/4 generator checks** đạt tại thời điểm kiểm.
- [x] Browser smoke DB: **0 console error**, **0px overflow**, **0 axe violation** ở các màn hình được kiểm (`audit/evidence/results/db_browser_smoke.json`).
- [x] Rollback script có dry-run và kiểm tra trong temporary worktree.

> Giả định liên quan: `[A01]`, `[A06]`–`[A08]`, `[A11]`–`[A13]`, `[A17]–[A18]`, `[A20]`, `[A24]–[A25]`, `[A29]`. Các ô `CHƯA ĐO/CHƯA CÓ` phải được sửa bằng bằng chứng, không được tự đánh dấu đạt.
