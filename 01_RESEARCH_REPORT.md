## 01_RESEARCH_REPORT.md — PHASE 0+1: repo research và baseline

| Trường | Kết quả |
| --- | --- |
| Repo | `yushichivnllc/qsu`, public; branch làm việc `arena/58c15072-qsu`; base `1a6146c1b9ffeee83d1dccef1e2a77958f6bc311` |
| Stack | Static HTML + browser JavaScript + Markdown/TSV; không `package.json`, build step hoặc runtime dependency manifest |
| Metadata GitHub | 0 star, 0 fork, `licenseInfo=null`, default branch `main`; 0 open issue; PR #32 mở trên branch khác; 0 release — [E1] `gh` ngày 23/12/2026 |
| Deep-read top 3 | `app.js` parser/validator; `scripts/build_db_question_bank.py` làm mẫu; `index.html` + `styles/sky-study-poster.css` làm mẫu tích hợp |

## Baseline metrics

| Metric | Baseline `1a6146c` | Sau khóa web | Evidence |
| --- | ---: | ---: | --- |
| Courses | 4 | 5 | `SUBJECTS`; [E1] |
| Question variants | 21.520 | 24.520 | tổng `questionCount`; [E1] |
| Knowledge anchors | 876 | 976 | tổng `anchorCount`; [E1] |
| Topics | 47 | 57 | tổng topic map; [E1] |
| Modules | 8 | 10 | tổng module map; [E1] |
| Initial HTML+JS+CSS | 178.339 bytes (174,2 KB) | 186.535 bytes (182,2 KB) | `git show` + `wc -c`, không gồm font/ảnh/bank; [E1] |
| Question-bank payload | 32.734.806 bytes (31,22 MB) | 37.692.739 bytes (35,95 MB) | `git show` + file size; [E1] |
| Node tests | 20/20 ở pha DB trước đó | **22/22** | [E2] baseline history; [E1] current output |
| Python tests | 24/24 ở pha DB trước đó | **29/29** | [E2] baseline history; [E1] current output |
| LCP | [UNKNOWN: chưa chạy Lighthouse] | [UNKNOWN: chưa chạy Lighthouse] | [E4] |
| Test coverage | [UNKNOWN: chưa có instrumentation] | [UNKNOWN: chưa có instrumentation] | [E4] |
| CVE | [UNKNOWN: chưa có dependency/CVE scan] | [UNKNOWN: chưa có dependency/CVE scan] | [E4] |
| TODO/FIXME/HACK/XXX | 0 match trong scoped source grep | 0 match trong scoped source grep | [E1] `*.js`, `*.py`, `*.html`, `*.css` |

## 16 checkpoints

| # | Checkpoint | Trả lời / evidence | Trạng thái |
| --- | --- | --- | --- |
| 1 | Metadata | GitHub metadata ở trên; [E1] | ANSWERED |
| 2 | Tree | 5 course folders, mỗi folder có `course.js`, `facts.tsv`, `ques.md`; [E1] | ANSWERED |
| 3 | Stack | Static browser app, self-hosted fonts; [E1] | ANSWERED |
| 4 | LOC | `app.js` 1.502 LOC, `index.html` 425 LOC, CSS 610 LOC hiện tại; [E1] | ANSWERED |
| 5 | Build | Không build step; serve qua HTTP; [E1] | ANSWERED |
| 6 | Tests | 22 Node + 29 Python hiện tại; [E1] | ANSWERED |
| 7 | Docs | README, PROJECT_DESIGN và bộ V4 00–11; [E1] | ANSWERED |
| 8 | Issues/PRs | 0 open issue; PR #32 khác branch; PR #33 đã merge; [E1] | ANSWERED |
| 9 | TODOs | Không match trong scoped source grep; [E1] | ANSWERED |
| 10 | Security | Không có dependency manifest/CVE scan; nội dung bảo mật cần review; [E4] | UNKNOWN |
| 11 | Performance | Payload đo được; LCP chưa đo; [E1]/[E4] | PARTIAL |
| 12 | A11y | axe smoke 0 violation tại màn hình kiểm; screen reader/thiết bị thật chưa đo; [E1]/[E4] | PARTIAL |
| 13 | i18n | Giao diện tiếng Việt, `lang="vi"`, foldText hỗ trợ bỏ dấu; [E1] | ANSWERED |
| 14 | Errors | Fetch có timeout/retry; smoke 0 console/page error; [E1] | ANSWERED |
| 15 | Dead code | Nhiều root CSS experiments không được `index.html` nạp; KILL candidates trong F31–F38; [E1] | ANSWERED |
| 16 | Reuse-first | DB/network generator và course folder pattern được tái sử dụng; [E1] | ANSWERED |

**Exit gate A19:** ≥10 checkpoint answered và baseline captured — **PASS**. Các ô UNKNOWN/PARTIAL được chuyển sang `OPEN_QUESTIONS.md`, không suy diễn thành đạt.
