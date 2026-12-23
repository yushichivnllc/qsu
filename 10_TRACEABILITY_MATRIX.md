## 10_TRACEABILITY_MATRIX.md — G↔F↔P↔S và failure mitigation

| Gap | Feature(s) | Plan | Sprint | Failure(s) | Status |
| --- | --- | --- | --- | --- | --- |
| G01 | F40, F42 | P01 | S1 | 10 | DONE |
| G02 | F43, F44 | P01 | S1 | 1 | DONE |
| G03 | F41, F42 | P01 | S1 | 1 | DONE |
| G04 | F46 | P01 | S1 | 1 | DONE |
| G05 | F47 | P02 | S2 | 6 | DONE |
| G06 | F48 | P03 | S3 | 4, 15 | DONE at tested screens |
| G07 | F45, F50 | P04 | S3 | 3 | OPEN — image absent |
| G08 | F40 | P06 | S5 | 2, 9 | OPEN — academic review |
| G09 | F50 | P05 | S5 | 6, 8 | OPEN — CI/coverage/CVE |
| G10 | F49 | P07 | S5 | 12 | PARTIAL — dry-run only |
| G11 | F50 | P08 | S4 | 14 | DONE |
| G12 | F40, F50 | P06 | S5 | 13 | OPEN — security review |
| G13 | F48, F50 | P05 | S5 | 5 | OPEN — LCP/CLS unknown |
| G14 | F48, F50 | P05 | S5 | 4, 15 | OPEN — real device/screen reader |
| G15 | F50 | P09 | S5 | 7, 11 | OPEN — analytics absent |

## Failure → mitigation → plan

| Failure | Mitigation | Plan | Gap |
| --- | --- | --- | --- |
| 1 | Generator + validator checks | P01 | G03 |
| 2 | Reverse audit and narrow stems | P06 | G08 |
| 3 | Keep existing theme; log missing image | P04 | G07 |
| 4 | Responsive rules + overflow smoke | P03 | G06 |
| 5 | Timeout/retry + production measurement plan | P05 | G13 |
| 6 | Test counts + coverage measurement gate | P05 | G09 |
| 7 | No invented reach; analytics baseline | P09 | G15 |
| 8 | Dependency/CVE scan gate | P05 | G09 |
| 9 | Academic reviewer sign-off | P06 | G08 |
| 10 | Disclose 100×30 variant model | P01 | G01 |
| 11 | Round sizes + completion measurement | P09 | G15 |
| 12 | Dry-run/worktree/clean-tree guards | P07 | G10 |
| 13 | Security review and no client secrets | P06 | G12 |
| 14 | Trace matrix + orphan check | P08 | G11 |
| 15 | Mobile menu physical-click smoke | P03 | G06 |

## Orphan rule

Mọi G phải xuất hiện ít nhất một lần ở bảng trên; mọi failure phải có mitigation → plan; mọi P0/P1 trong `06_COMPLETION_PLAN.md` phải có Measurement row. Kiểm tra tự động được chạy sau khi viết file và ghi kết quả trong self-critique cập nhật.
