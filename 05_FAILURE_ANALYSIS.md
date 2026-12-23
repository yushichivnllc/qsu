## 05_FAILURE_ANALYSIS.md — PHASE 5: reverse thinking, counterfactual và falsifiability

Prob/Impact là ước lượng chiến lược [E3], không phải tỷ lệ thống kê. Trigger-watch dùng SLI/ngưỡng số; target chưa đo được ghi rõ thay vì bịa baseline.

| # | Group | Failure | Prob | Impact | Mitigation | Trigger-watch (SLI + numeric threshold) | Falsify-condition | Plan / Gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Migration | Schema/bank drift sau edit facts | MED | HIGH | Giữ generator là source of truth và chạy `--check` | validator failures = **0**; trigger > **0** | 5/5 generator checks và browser validator pass | P01 / G03 |
| 2 | Content | Câu hỏi có hai đáp án hợp lý | MED | HIGH | Reverse-audit anchors, narrow stem, giữ `study` | unresolved ambiguous items = **0** trước official use; hiện **UNKNOWN** | Chuyên gia ký duyệt 100/100 anchors | P06 / G08 |
| 3 | Style | Theme lệch reference image | MED | MED | Không bịa ảnh; giữ theme và log A33 | visual reference available = **0**; trigger khi có ảnh mới | Ảnh official được đối chiếu 8 layers | P04 / G07 |
| 4 | UX/Perf | Horizontal overflow ở mobile | LOW | HIGH | Five-card responsive rules và smoke nhiều width | overflow > **0px**; trigger tại bất kỳ width kiểm | Gate widths 320–1440px đều 0px | P03 / G06 |
| 5 | Perf | Bank load chậm/timeout | MED | HIGH | Giữ fetch timeout 60.000ms và retry | load > **60.000ms**; production LCP **UNKNOWN** | Local smoke hoàn tất không timeout; production đo riêng | P05 / G13 |
| 6 | Coverage | Test pass nhưng coverage thấp | MED | MED | Đếm test hiện tại, không suy ra coverage | coverage report available = **0**; DoD ≥ **80%** chưa đo | Có coverage report ≥80% hoặc giữ open | P05 / G09 |
| 7 | Adoption | Không biết người dùng dùng khóa | HIGH | MED | Không bịa reach; đề xuất analytics sau | analytics events = **0**; trigger khi cần RICE thật | Có event stream và baseline 4 tuần | P09 / G15 |
| 8 | CVE | Dependency vulnerability bị bỏ sót | MED | HIGH | Không claim CVE=0; cần dependency inventory/scan | CVE scan available = **0**; target CVE=**0** chưa đạt | Scan sạch hoặc exception được phê duyệt | P05 / G09 |
| 9 | Team | Thiếu reviewer học thuật/security | HIGH | HIGH | Tách structural validation khỏi academic approval | reviewed anchors < **100/100**; current **0/100** được ghi nhận | 100/100 anchors có reviewer và quyết định | P06 / G08 |
| 10 | Cost | 3.000 variants bị hiểu là 3.000 facts độc lập | MED | MED | Ghi rõ 100×30 trong header/UI/README | independent-fact misunderstanding reports > **0**; baseline UNKNOWN | Người dùng xác nhận mô hình variants | P01 / G01 |
| 11 | Abandon | Round quá dài khiến người học bỏ dở | MED | MED | Cung cấp 30/50/60/100 và resume trong memory | completion < **80%** sau 4 tuần; baseline UNKNOWN | Có analytics completion ≥80% hoặc đổi default | P09 / G15 |
| 12 | Rollback | Rollback làm hỏng branch/release | MED | HIGH | Dry-run, temporary worktree khi apply, guard clean tree | rollback test failures = **0**; target < **300s** chưa đo | Dry-run pass và apply test pass trên release | P07 / G10 |
| 13 | Security | Nội dung XSS/CSP bị hiểu sai | MED | HIGH | Security review và không chứa secret client | unresolved high-severity items > **0**; current UNKNOWN | Security reviewer đóng toàn bộ high items | P06 / G12 |
| 14 | Process | Gap/feature/plan bị orphan | LOW | MED | Bắt buộc G↔F↔P↔S và self-critique | orphan count > **0**; current target **0** | Matrix validation trả 0 orphan | P08 / G11 |
| 15 | Ops/UX | Mobile menu không mở được navigation | LOW | HIGH | Dùng menu toggle và test physical click | navigation failures = **0**; trigger > **0** | Mobile smoke qua menu đạt 0 console/page error | P03 / G06 |

## Counterfactual (S3)

| Nếu không làm gì trong 6 tháng | Cost of delay | Kill-condition |
| --- | --- | --- |
| Giữ bốn khóa, không thêm web | `MED`: thiếu một khóa nền tảng web trong cùng sản phẩm; người học phải dùng tài liệu rời rạc. | Nếu có evidence khóa web không còn cần thiết hoặc một nguồn sẵn có đủ, dừng P01 và ghi quyết định thay vì tiếp tục mở rộng. |

## RED_TEAM tóm tắt

| Vector | Attack | Fix đã/không làm |
| --- | --- | --- |
| Competitor | Khóa nửa vời | Đủ folder/bank/tests; không phát hành card rỗng |
| Hostile user | Sửa bank/malformed input | Parser/validator reject; dữ liệu tĩnh không nhận input runtime |
| Security | Secret/XSS | Không secret client; security review còn mở |
| Finance | Chi phí nội dung sai kỳ vọng | Ghi variants, không hứa 3.000 facts độc lập |
| Ops | Release/rollback lỗi | HTTP checks + dry-run; production apply vẫn BLOCKED |

**Exit gate:** 15 failure modes, đủ 10 nhóm, mỗi mitigation có numeric trigger và falsify-condition — **PASS với các unknown được giữ mở**.
