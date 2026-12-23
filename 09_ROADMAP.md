## 09_ROADMAP.md — PHASE 8: timeline, migration, validation, rollback và self-critique

Timeline là năng lực 1 senior dev × 2 tuần/sprint, không phải thời gian thực tế đã đo. Trạng thái triển khai được tách khỏi hardening production.

## Timeline

| Sprint | Tuần | Deliverable | Owner | Status |
| --- | ---: | --- | --- | --- |
| S0 | 1–2 | Clone/run, environment, CI check, rollback drill | 1 senior dev | PARTIAL: static run pass; CI/production rollback open |
| S1 | 3–4 | Web content, bank and integration | 1 senior dev | DONE |
| S2 | 5–6 | Node/Python regression suites | 1 senior dev | DONE |
| S3 | 7–8 | Responsive UI and browser evidence | 1 senior dev | DONE at tested viewports |
| S4 | 9–10 | V4 documents, ADR and traceability | 1 senior dev | DONE |
| S5 | 11–12 | Academic/security, CI/LH/coverage/CVE, real-device and production rollback | 1 senior dev + reviewers | OPEN / BLOCKED ITEMS |

## Migration and rollback per door type

| Door type | Decision | Migration / evidence | Rollback |
| --- | --- | --- | --- |
| One-way schema/API | `web` id, TSV/Markdown schema, bank counts | 2× evidence: existing course pattern + generator/tests; web config + `--check` | Revert web commit only after clean tree and checks; do not change existing course schemas |
| Two-way UI/docs | Gate card, icon, accent, V4 docs | Quick visual/doc review; no reference image claim | Revert CSS/HTML/docs independently |
| Operational | `scripts/rollback_web_course.sh` | `bash -n` + dry-run pass | `--apply` requires committed/stashed work and release drill; **not executed** |

```sh
# Dry-run — không đổi files
scripts/rollback_web_course.sh 1a6146c1b9ffeee83d1dccef1e2a77958f6bc311

# Chỉ chạy khi có release drill và working tree đã commit/stash
scripts/rollback_web_course.sh --apply <web-course-commit>
```

Target rollback **<300 seconds** là ngân sách, chưa phải kết quả production. [A41].

## Validation and remaining gates

| Gate | Current evidence | Remaining condition |
| --- | --- | --- |
| Syntax/tests | `node --check app.js`; 22/22 Node; 29/29 Python | CI green unknown |
| Reproducibility | 5/5 generator `--check` | Keep passing after any facts edit |
| Browser | 0 console/page errors, 0 axe violations, 0px overflow at tested screens | Real device/screen reader/Lighthouse unknown |
| Content | 100 anchors and 3.000 items structurally validated | 100/100 academic/security review open |
| Rollback | Dry-run pass | Apply test and <300s measurement open |
| Trace | Matrix and self-critique | Re-run orphan check after edits |

## Self-critique — 20 checks

| # | Check | Status | Evidence / reason |
| --- | --- | --- | --- |
| 1 | files | PASS | 12 numbered files + 2 logs |
| 2 | thresholds | PASS | M: 50 features, 15 gaps, 15 failures |
| 3 | gap→plan | PASS | G01–G15 mapped in matrix |
| 4 | fail→mitig | PASS | 15 failures have mitigation and plan |
| 5 | new→goal | PASS | F39–F50 have GOAL rationale |
| 6 | evidence | PASS | E1–E5 and unknowns separated |
| 7 | confidence | PASS | HIGH/MED/LOW/GUESS used; estimates marked |
| 8 | trace | PASS | G↔F↔P↔S matrix; automated orphan check required after edits |
| 9 | order | PASS | 07 functional before 08 UX/UI |
| 10 | rollback-test | PARTIAL | Dry-run only; production apply not tested |
| 11 | assumption | PASS | A32–A45 appended with basis/conf/cost/impact |
| 12 | open-q | PASS | `OPEN_QUESTIONS.md` exists |
| 13 | nongoal | PASS | Non-goals explicit in 00 and 06 |
| 14 | kill | PASS | F31–F38 KILL candidates and falsifiers |
| 15 | 6lens | PASS | Every gap has six 1–5 scores |
| 16 | sprint0 | PARTIAL | CI and production rollback blocked |
| 17 | baseline | PARTIAL | Bytes/counts measured; LCP/coverage/CVE unknown |
| 18 | antipattern | PASS | No rewrite-all, fabricated metrics or hidden unknown |
| 19 | DEFAULT_UX rule | N/A | MODE=GOAL because `[3]` is non-empty |
| 20 | compounding | PASS | Generator + validator + tests fix the bug class, not one question |

## RED_TEAM — concrete fixes

| Attack | Vector | Fix / residual |
| --- | --- | --- |
| Competitor | Half-course looks complete | Reuse full folder/bank/tests; academic review remains open |
| Hostile user | Malformed bank or ambiguous item | Parser/validator reject; manual content review required |
| Security | XSS/secret in educational content | No client secret; security review required |
| Finance | Variant count misunderstood | 100×30 disclosed in bank/UI/docs |
| Ops | Failed release/rollback | HTTP + dry-run checks; production apply remains blocked |

**PHASE 8 exit:** self-critique and 5 red-team vectors are present. PARTIAL/BLOCKED items remain visible rather than being marked complete.
