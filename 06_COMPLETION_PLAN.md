## 06_COMPLETION_PLAN.md — PHASE 6: RICE, phases, sprints và đo lường

Công thức: `RICE final = (R × I × C / E) × 6L-average × Compounding`. R/I/C/E là ước lượng [E3] vì không có analytics. Ngưỡng đề xuất: P0 ≥2.000, P1 500–1.999, P2 <500; one-way door trong scope tự P0. Đây là giả định ưu tiên, không phải metric đã đo.

### 6.1 Priority

| Item | R | I | C | E | RICE final | 6L | Comp | DoD | Door | P | Gap | Measurement |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| P02 Web tests | 100 | 4 | 0,95 | 2 | **7.220** | 3,8 | 10× | 22 Node + 29 Python pass | two-way | P0 | G05 | M02 |
| P01 Web content + integration | 100 | 5 | 0,9 | 3 | **6.750** | 4,5 | 10× | 100 anchors, 3.000 items, 5 courses | one-way | P0 | G01/G02/G03/G04 | M01 |
| P08 Docs + traceability | 80 | 3 | 0,9 | 2 | **3.240** | 3,0 | 10× | 14 V4 files, 0 orphan | two-way | P0 | G11 | M08 |
| P07 Web rollback helper | 60 | 4 | 0,8 | 2 | **2.880** | 3,0 | 10× | dry-run pass; apply test remains open | two-way | P0 | G10 | M07 |
| P06 Academic/security review | 100 | 5 | 0,5 | 4 | **2.500** | 4,0 | 10× | 100/100 anchors reviewed before official use | one-way | P0 | G08/G12 | M06 |
| P05 Production hardening | 100 | 5 | 0,4 | 5 | **1.400** | 3,5 | 10× | CI/LH/coverage/CVE/a11y evidence or explicit blocked | one-way | P1 | G09/G13/G14 | M05 |
| P03 Browser smoke | 80 | 3 | 0,9 | 1 | **691,2** | 3,2 | 1× | 0 error/0px/0 axe at tested screens | two-way | P1 | G06 | M03 |
| P04 Style assumption | 60 | 2 | 0,5 | 1 | **150** | 2,5 | 1× | 8 layers documented; no image claim | two-way | P2 | G07 | M04 |
| P09 Analytics baseline | 100 | 3 | 0,2 | 4 | **30** | 2,0 | 1× | baseline established before target | two-way | P2 | G15 | M09 |

### 6.2 Five GOAL phases

| Phase | Scope | Exit gate | Status |
| --- | --- | --- | --- |
| Stabilize | Baseline, course map, parser compatibility | Existing banks still pass; web inference works | DONE |
| Refactor | Reuse folder/generator pattern; no rewrite-all | No parallel framework; KILL candidates logged | DONE |
| Complete | 100 anchors, 3.000 items, UI integration, tests, docs | All implemented checks pass | DONE |
| Design | Existing theme + web accent and responsive card | 8 layers answered; image limitation logged | DONE WITH ASSUMPTION |
| Harden | CI, coverage, Lighthouse, CVE, real-device/a11y, production rollback | Evidence or explicit BLOCKED; no false DoD claim | OPEN / BLOCKED ITEMS |

### 6.3 Two-week vertical sprints

| Sprint | Goal | Items | Deliverable | DoD | Rollback | Falsifier |
| --- | --- | --- | --- | --- | --- | --- |
| S0 | Bootstrap | Clone/run, env, CI check, rollback drill | Runbook + dry-run | One-command server; CI status recorded | Revert commit | Any missing file or failed check blocks release |
| S1 | Stabilize + Complete | P01 | `courses/web`, app/index/CSS integration | 100×30 bank and five-course totals | Revert web commit | Generator/browser validator fails |
| S2 | Verify | P02 | Node/Python suites | 22/22 and 29/29 pass | Revert test/config commit | Any test failure |
| S3 | Design + evidence | P03/P04 | Browser smoke + style audit | 0 error/0px/0 axe at tested screens | Revert CSS/card only | Any overflow/error/axe violation |
| S4 | Trace | P08 | 00–11 + two logs + matrix | 0 orphan; all phases present | Revert docs only | Any missing deliverable/orphan |
| S5 | Harden | P05/P06/P07/P09 | Production evidence plan | Each item has evidence or BLOCKED | Do not apply production rollback without drill | Unknown metric is treated as pass |

### 6.4 Sprint 0 bootstrap

| Check | Result |
| --- | --- |
| clone & run | PASS: `python3 -m http.server 8000 --bind 0.0.0.0`; HTTP 200 for app/web assets |
| env <1 command | PASS for static preview; headless dependencies are temporary `/tmp`, not production dependencies |
| CI green | [BLOCKED: no CI workflow found] |
| rollback tested | PARTIAL: `bash -n` and dry-run pass; production `--apply` not executed |

### 6.5 Measurement plan

| ID | Change | Baseline | Target | Method | Frame | Attribution | Kill |
| --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | Add web bank/course | 0 web anchors/items | 100 anchors / 3.000 items | Generator + browser validator | Release | Course diff | Any count/validation mismatch |
| M02 | Add web tests | 20 Node / 24 Python prior | 22 Node / 29 Python; coverage UNKNOWN | Node/Python output | PR | Test diff | Any failure; coverage remains open |
| M03 | Verify web UX | No web smoke | 0 error / 0px / 0 axe at tested screens | Headless Chromium + axe JSON | Desktop + mobile | Smoke run | Any error/overflow/violation |
| M04 | Resolve style reference | Image absent | 8 layers answered; official image match UNKNOWN | Style audit | Design review | A33 | New image shows mismatch |
| M05 | Production hardening | LCP/coverage/CVE unknown | Measure before setting numeric target | Lighthouse, coverage, CVE scan | Production candidate | CI/report | Tool unavailable → keep BLOCKED |
| M06 | Academic/security review | No review evidence in repo | 100/100 anchors; 0 unresolved high | Subject/security review | Before official use | Signed review | Any unresolved high item |
| M07 | Rollback | No web helper | Dry-run pass; apply <300s UNKNOWN | Script dry-run + release drill | Rollback drill | Ops log | Any failed drill |
| M08 | Traceability | Historical docs only | 14 V4 files / 0 orphan | Matrix validator | PR | Doc diff | Any orphan/missing file |
| M09 | Adoption | No analytics | Establish baseline before target | Event analytics | 4 weeks | Event stream | No data → keep RICE estimated |

### 6.6 Project DoD

| Requirement | Current evidence | Status |
| --- | --- | --- |
| tests ≥80% coverage | 22/22 Node and 29/29 Python; no coverage instrumentation | [UNKNOWN: coverage %] |
| CI green | No CI workflow found | [BLOCKED: CI absent] |
| CVE=0 | No dependency/CVE scan | [UNKNOWN] |
| Lighthouse ≥90 | No Lighthouse run | [UNKNOWN] |
| WCAG2.2 AA | axe smoke 0 at tested screens; no full audit | PARTIAL |
| docs | 00–11 + two logs created | PASS |
| observability | No analytics/CI metrics | [UNKNOWN] |
| rollback <5 min | Dry-run only; no production timing | [BLOCKED] |

### 6.7 NON-GOALS

Backend framework, theme picker, official-exam certification, new raster assets, production analytics and unmeasured CI/Lighthouse claims are outside this GOAL.

### 6.8 KILL LIST

F31–F38 unreferenced root CSS experiments are KILL candidates only. Do not delete them in this change; any later deletion requires a separate two-way decision and link check.

### 6.9 OPEN_QUESTIONS

Xem `OPEN_QUESTIONS.md`: reference image, academic/security review, LCP/CLS, coverage, CI/CVE, screen reader/real device, production rollback và analytics đều còn mở hoặc blocked.

**Exit gate:** every P0/P1 has Gap + Measurement row — **PASS**. Các mục chưa đo không được nâng lên đạt.
