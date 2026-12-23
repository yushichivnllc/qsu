## 03_GAP_ANALYSIS.md — PHASE 3: 15 khoảng cách six-lens

6-lens order: `U·D·Dev·PM·Ops·S`, mỗi giá trị 1–5. BlastRad 1–5; Door là one-way/two-way; Compounding là 1×/10×/100×; CostOfDelay là LOW/MED/HIGH.

| Gap | Cat | Desc | Sev | 6-lens | Evidence | BlastRad | Door | Compounding | CostOfDelay | Mitigation / Plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| G01 | Content | Chưa có khóa web | CRIT | 5·2·4·5·2·5 | Goal [3]; không có `courses/web` trước thay đổi [E1] | 5 | one-way | 100× | HIGH | Author 100 anchors + 10 topics → P01 |
| G02 | Integration | Thiếu registration, gate và module cards | HIGH | 5·3·5·4·3·4 | `app.js`/`index.html` chỉ có 4 course trước [E1] | 4 | two-way | 10× | HIGH | Thêm `web` ở mọi integration point → P01 |
| G03 | Data | Thiếu bank reproducible | CRIT | 4·2·5·5·4·5 | Không có web generator/bank [E1] | 5 | one-way | 100× | HIGH | Clone pattern, 100×30, validator → P01 |
| G04 | Parser | Inference/deck/export chưa nhận `web` | HIGH | 4·2·5·3·3·4 | `inferSubject`, `ALL_TOPICS`, exports [E1] | 3 | one-way | 10× | MED | Thêm prefix `web`, counts và exports → P01 |
| G05 | Tests | Thiếu test cho bank mới | HIGH | 3·2·5·4·4·4 | Tests cũ chỉ cover 4 bank [E1] | 4 | two-way | 10× | HIGH | Thêm Node + Python suites → P02 |
| G06 | Evidence | Chưa có browser evidence cho web | MED | 4·3·3·3·3·3 | Không có web smoke JSON trước [E1] | 2 | two-way | 1× | MED | Chạy desktop/mobile flow → P03 |
| G07 | Design | Input không có reference image | MED | 3·5·2·3·2·3 | `[2] IMAGE` trống [E1] | 2 | two-way | 1× | LOW | Giữ theme, log A33; không bịa diff → P04 |
| G08 | Academic | 100 web anchors chưa được chuyên gia xác nhận | CRIT | 5·2·4·5·2·5 | `facts.tsv`; validator chỉ structural [E1] | 5 | one-way | 10× | HIGH | Giữ `study`, mở review item → P06 |
| G09 | Delivery | Thiếu CI, coverage, Lighthouse và CVE evidence | HIGH | 3·2·4·5·5·4 | Không manifest/CI; unknown metrics [E4] | 4 | one-way | 10× | HIGH | Ghi blocked, không tuyên bố DoD đạt → P05 |
| G10 | Ops | Chưa có rollback helper riêng cho web | MED | 3·2·4·3·5·3 | Chỉ có DB rollback [E1] | 3 | two-way | 10× | MED | Thêm script, dry-run; apply chưa test → P07 |
| G11 | Process | Cần traceability và quyết định có falsifier | MED | 3·2·4·4·3·5 | Yêu cầu TRACE/A12 [E1] | 2 | two-way | 10× | LOW | Tạo matrix, ADR, open questions → P08 |
| G12 | Security | Nội dung XSS/CSP/authorization cần rà soát | HIGH | 4·2·4·4·4·5 | Web topics 08–10 [E1] | 4 | one-way | 10× | HIGH | Giữ cảnh báo, yêu cầu security review → P06 |
| G13 | Performance | Chưa có LCP/CLS production baseline | MED | 3·3·4·3·4·3 | Chỉ đo bytes; LCP/CLS unknown [E4] | 3 | two-way | 1× | MED | Đo Lighthouse trước khi đặt target → P05 |
| G14 | A11y | Chưa có screen reader/real-device validation | HIGH | 5·4·3·3·3·4 | axe chỉ là automated smoke [E1] | 3 | two-way | 10× | HIGH | Giữ giới hạn, lên kế hoạch manual test → P05 |
| G15 | Adoption | Chưa có analytics để đo reach/adoption | MED | 4·2·2·4·2·4 | Không analytics config [E4] | 2 | two-way | 1× | LOW | Không bịa RICE reach; ghi unknown → P09 |

**Exit gate:** 15 gap, mỗi gap có đầy đủ trường và mitigation/plan — **PASS**. DEFAULT_UX không áp dụng vì `[3]` không trống.
