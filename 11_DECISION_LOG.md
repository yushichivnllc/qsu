## 11_DECISION_LOG.md — ADR với door type và falsifier

| ADR | Decision | Door | Evidence | Falsifier / kill-condition | Blast / compounding / cost |
| --- | --- | --- | --- | --- | --- |
| ADR-01 | MODE=GOAL, SCALE=M | two-way | User `[3]` non-empty [E1]; 24.520 items in 10–50K band [E2] | If goal becomes UX-only or scale <10K, redo phase thresholds | 2 / 1× / LOW |
| ADR-02 | Use `web`, Môn 05, web1/web2, web-01…web-10 | one-way | Existing four course IDs/numbering [E1a]; new course config + app registration [E1b] | If ID conflicts or inference fails, rename before release and update all maps | 4 / 10× / MED |
| ADR-03 | Assume 100 anchors × 30 forms = 3.000 items | one-way | DB/network 100×30 pattern [E1a]; web generator `--check` reproduces 3.000 [E1b] | If goal requires independent facts or different count, regenerate config/bank/tests | 5 / 100× / HIGH |
| ADR-04 | Reuse existing parser/validator/generator pattern | one-way | Four existing course folders [E1a]; web parser/deck tests [E1b] | If schema cannot represent web content, design a versioned schema instead of forking parser | 4 / 100× / HIGH |
| ADR-05 | Keep static app; no backend/build step | two-way | `index.html`/`app.js` direct [E1a]; HTTP smoke [E1b] | If browser fetch/CORS requirement appears, add backend contract explicitly | 3 / 10× / MED |
| ADR-06 | Retain existing Lưới pixel theme because image is absent | two-way | Input has no attachment [E1a]; existing CSS theme [E1b] | If official image arrives with mismatch, redo 8-layer diff | 2 / 1× / LOW |
| ADR-07 | Use `#fb923c` orange web accent | two-way | One-accent-per-course CSS pattern [E1a]; calculated black contrast 9,28:1 [E2] | If visual review rejects color, change token and rerun contrast/smoke | 2 / 1× / LOW |
| ADR-08 | Require Node/Python/generator/browser evidence | two-way | Current 22/29 tests + 5 checks [E1a]; web smoke JSON [E1b] | If any check fails, block PR/release; coverage/LCP remain unknown | 3 / 10× / MED |
| ADR-09 | Add web rollback helper but do not apply production rollback | two-way | DB helper pattern [E1a]; web dry-run/`bash -n` [E1b] | If dry-run fails or release drill fails, block rollback/release | 3 / 10× / MED |
| ADR-10 | Keep CI/Lighthouse/CVE/full-a11y/production timing as non-goals/open items | two-way | No manifest/CI [E1a]; no measurement runs [E4] | If evidence becomes available, update DoD; never convert unknown to pass by assertion | 2 / 1× / MED |

## Reversible decisions

UI, CSS and documentation decisions are two-way and can be reverted independently. Schema, course ID and bank structure are one-way: they require the two evidence sources above, backward-compatibility review and a tested rollback before release.
