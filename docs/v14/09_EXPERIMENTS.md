---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 09 — Experiments (P9)

## EXP-1 — System breakpoint tokenization (§11 Sprint 2) [E2]

- **Hypothesis:** nếu gom patch `max-width` về token XS–2XL (không đổi số cột hiển thị), QA 9 cấu hình vẫn pass và thời gian thêm môn mới giảm ≥30% [E3, ước lượng từ DAG §04].
- **Population:** developer thêm môn thứ 9; **Primary metric:** số mốc width phải chạm khi thêm 1 môn (đo trước/sau); **Guardrail:** QA rows 1–9 green + 35 Node/63 Python tests green.
- **Duration/sample:** 1 đợt thêm môn giả lập (staging), đo 2 lần lặp.
- **Decision rule:** giảm ≥30% số điểm chạm mà guardrail giữ nguyên → áp Option B; ngược lại giữ Option A.
- **Tính khả thi:** [E2] làm được ngay; **đạo đức:** không thử trên người dùng thật ở giai đoạn này.

## EXP-2 — Zoom 200% + thiết bị thật (§11 Sprint 1) [E1→E2]

- **Hypothesis:** trên iOS Safari/Android Chrome thật, zoom 200% vẫn không tràn ngang (proxy QA rows 8–9 nói “không tràn” [E1]).
- **Population:** 2 thiết bị thật (1 iPhone, 1 Android phổ thông) + desktop Chrome 200%; **Primary metric:** tràn ngang = pass/fail; mất nội dung = pass/fail.
- **Guardrail:** không thay đổi code trong lúc đo.
- **Duration/sample:** 1 buổi, 3 thiết bị, cùng journey §01 mục 2.
- **Decision rule:** fail ở thiết bị thật → mở P1 zoom, chuyển từ “proxy pass” sang fix có verify mới (kill-condition của Option A, §07).
- **Tính khả thi:** [E2] cần máy thật — đây là điểm mù đã khai báo F-15 [E4].

## EXP-3 — Device mix từ dữ liệu thật (§11 backlog) [E4]

- **Hypothesis:** ≥70% lượt dùng đến từ mobile ≤400px → ưu tiên QA dải XS cao hơn desktop [E3].
- **Population:** người dùng thật 30 ngày; **Primary metric:** phân bố viewport width; **Guardrail:** không thu thập dữ liệu cá nhân ngoài viewport (quyền riêng tư của app tĩnh).
- **Duration/sample:** 30 ngày hoặc ≥1.000 session.
- **Decision rule:** nếu desktop >50% → giảm ưu tiên token hoá; nếu mobile thắng thế → đẩy Option B lên Sprint 1.
- **Tính khả thi:** [E2] cần bổ sung analytics tối thiểu — ngoài phạm vi run read-only này.

**P9 exit: PASS** (3 experiments, đúng mẫu gồm tính khả thi + đạo đức).
