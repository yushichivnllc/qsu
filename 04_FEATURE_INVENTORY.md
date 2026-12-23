## 04_FEATURE_INVENTORY.md — PHASE 4: 50 features và KILL list

`LOC=N/A` nghĩa là chưa đo, không phải 0. NEW đều có lý do từ GOAL `[3]`. Action giới hạn trong KEEP/REFACTOR/REBUILD/KILL/NEW.

| ID | Module | Feature | LOC | Status | Criticality | Action | Evidence | BlastRad | Door |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Shared | Course gate | N/A | EXISTING | P1 | KEEP | `index.html#subjectGate`; [E1] | 3 | two-way |
| F02 | Shared | Course introduction | N/A | EXISTING | P1 | KEEP | `renderCourse`; [E1] | 2 | two-way |
| F03 | Shared | Học by topic | N/A | EXISTING | P1 | KEEP | `prepareStudy`, `parseFacts`; [E1] | 3 | one-way |
| F04 | Shared | 3.000-card flashcard deck | N/A | EXISTING | P1 | KEEP | `buildDeck`; [E1] | 3 | one-way |
| F05 | Shared | Quiz setup and filters | N/A | EXISTING | P1 | KEEP | `renderModuleCards`, `renderTopicVisibility`; [E1] | 3 | two-way |
| F06 | Shared | Answer feedback and explanations | N/A | EXISTING | P1 | KEEP | `chooseAnswer`, `explanationNodes`; [E1] | 2 | two-way |
| F07 | Shared | Result and missed-question review | N/A | EXISTING | P1 | KEEP | `finishRound`, `renderReview`; [E1] | 2 | two-way |
| F08 | Shared | Vietnamese topic search | N/A | EXISTING | P2 | KEEP | `foldText`; [E1] | 1 | two-way |
| F09 | Shared | Per-course local progress | N/A | EXISTING | P2 | KEEP | `read/writeProgress`; [E1] | 2 | two-way |
| F10 | Gate | Responsive five-card gate | 610 LOC CSS | DONE | P1 | REFACTOR | 5 columns desktop, existing breakpoints; [E1] | 2 | two-way |
| F11 | Theme | Fixed Lưới pixel theme | N/A | EXISTING | P1 | KEEP | `THEME_ID='poster'`; [E1] | 2 | two-way |
| F12 | Theme | Inline SVG icon system | N/A | EXISTING | P2 | KEEP | SVG symbols in `index.html`; [E1] | 1 | two-way |
| F13 | Theme | Self-hosted fonts | N/A | EXISTING | P2 | KEEP | `assets/fonts`, @font-face; [E1] | 1 | one-way |
| F14 | Data | Markdown question parser | N/A | EXISTING | P0 | KEEP | `parseQuestionBank`; [E1] | 4 | one-way |
| F15 | Data | Subject-specific bank validator | N/A | EXISTING | P0 | KEEP | `validateBank`; [E1] | 4 | one-way |
| F16 | Quiz | Unique-question sampler | N/A | EXISTING | P1 | KEEP | `chooseRoundQuestions`; [E1] | 2 | two-way |
| F17 | Navigation | Browser Back/Forward screens | N/A | EXISTING | P2 | KEEP | `recordScreen`, `showHistoryScreen`; [E1] | 2 | two-way |
| F18 | Quiz | Keyboard answer controls | N/A | EXISTING | P1 | KEEP | keydown handler; [E1] | 2 | two-way |
| F19 | Cards | Keyboard flashcard controls | N/A | EXISTING | P1 | KEEP | `handleCardKey`; [E1] | 2 | two-way |
| F20 | Errors | Fetch timeout and retry | N/A | EXISTING | P1 | KEEP | `fetchText`, `loadOnce`; [E1] | 3 | two-way |
| F21 | GDQP | 9.520-item bank | 9.520 items | EXISTING | P0 | KEEP | `courses/gdqp/ques.md`; [E1] | 4 | one-way |
| F22 | Network | 3.000-item bank | 3.000 items | EXISTING | P0 | KEEP | `courses/network/ques.md`; [E1] | 4 | one-way |
| F23 | OS | 6.000-item bank | 6.000 items | EXISTING | P0 | KEEP | `courses/os/ques.md`; [E1] | 4 | one-way |
| F24 | DB | 3.000-item bank | 3.000 items | EXISTING | P0 | KEEP | `courses/db/ques.md`; [E1] | 4 | one-way |
| F25 | GDQP | Reproducible GDQP generator | N/A | EXISTING | P0 | KEEP | `scripts/build_question_bank.py --check`; [E1] | 4 | one-way |
| F26 | Network | Reproducible network generator | N/A | EXISTING | P0 | KEEP | `scripts/build_network_question_bank.py --check`; [E1] | 4 | one-way |
| F27 | OS | Reproducible OS generator | N/A | EXISTING | P0 | KEEP | `scripts/build_os_question_bank.py --check`; [E1] | 4 | one-way |
| F28 | DB | Reproducible DB generator | N/A | EXISTING | P0 | KEEP | `scripts/build_db_question_bank.py --check`; [E1] | 4 | one-way |
| F29 | DB Ops | DB rollback dry-run helper | 77 LOC | EXISTING | P2 | KEEP | `scripts/rollback_db_course.sh`; [E1] | 2 | two-way |
| F30 | DB Evidence | DB browser smoke evidence | 2.574 bytes | EXISTING | P2 | KEEP | `audit/evidence/results/db_browser_smoke.json`; [E1] | 1 | two-way |
| F31 | Dead code | `arcade-grid.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F32 | Dead code | `bento.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F33 | Dead code | `blue-icons.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F34 | Dead code | `chrome.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F35 | Dead code | `color-system.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F36 | Dead code | `compact.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F37 | Dead code | `dashboard.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F38 | Dead code | `fusion.css` experiment | N/A | PROPOSED | P2 | KILL | Not linked by `index.html`; [E1] | 1 | two-way |
| F39 | Web | Web course configuration — GOAL: add course | 64 LOC | DONE | P0 | NEW | `courses/web/course.js`; [E1] | 4 | one-way |
| F40 | Web Content | 100 authored web anchors — GOAL: course content | 100 rows | DONE | P0 | NEW | `courses/web/facts.tsv`; [E1] | 5 | one-way |
| F41 | Web Data | Reproducible web generator — GOAL: maintainable bank | 412 LOC | DONE | P0 | NEW | `scripts/build_web_question_bank.py`; [E1] | 4 | one-way |
| F42 | Web Data | 3.000-item web bank — GOAL: quiz/cards | 60.005 lines | DONE | P0 | NEW | `courses/web/ques.md`; [E1] | 4 | one-way |
| F43 | Web Integration | Registration, inference and exports — GOAL: usable course | 14 changed lines | DONE | P0 | NEW | `app.js`; [E1] | 4 | one-way |
| F44 | Web UI | Gate and module cards — GOAL: discoverability | N/A | DONE | P1 | NEW | `index.html` Môn 05/web1/web2; [E1] | 3 | two-way |
| F45 | Web UI | Web icon and orange accent — GOAL: distinguish course | `#fb923c` | DONE | P2 | NEW | CSS token; assumption A37; [E3] | 2 | two-way |
| F46 | Web Data | Web parser/deck integration — GOAL: study flows | N/A | DONE | P0 | NEW | `web` in difficulty/topic/deck tests; [E1] | 4 | one-way |
| F47 | Web Tests | Node and Python web suites — GOAL: prevent regressions | 5 Python tests | DONE | P0 | NEW | `tests/app.test.js`, `tests/test_web_question_bank.py`; [E1] | 3 | two-way |
| F48 | Web Evidence | Desktop/mobile browser smoke — GOAL: verify UX | 2.939 bytes JSON | DONE | P1 | NEW | `audit/evidence/results/web_browser_smoke.json`; [E1] | 2 | two-way |
| F49 | Web Ops | Web rollback dry-run helper — GOAL: safe revert | 79 LOC | DONE | P1 | NEW | `scripts/rollback_web_course.sh`; [E1] | 3 | two-way |
| F50 | Process | V4 docs, traceability and open questions — GOAL: auditable delivery | 14 files | DONE | P1 | NEW | `00`–`11`, two logs; [E1] | 2 | two-way |

**Exit gate:** 50 features, 8 KILL candidates, tất cả NEW có GOAL rationale — **PASS**. KILL chỉ là đề xuất; chưa xóa file vì deletion không nằm trong GOAL.
