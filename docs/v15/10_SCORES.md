---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.86
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Mọi construct ≥75 và 8 chiều ≥4 (Brevity 3.6) — đạt cổng ship của một báo cáo RESEARCH; điểm thấp nhất nằm ở vùng chưa đo, không phải lỗi đã thấy.
**Bằng chứng:** QA `13`; contrast/token [E1]; tính điểm theo mẫu §10.
**Việc cần làm:** không nâng điểm bằng cảm tính; EXP ở `09` để cải thiện dữ liệu.

# 10 — Scores (P10, mẫu §10)

## 1. Responsive Score (≥75 ship)

| Hạng mục | Điểm | Ghi chú |
|---|---|---|
| Breakpoint coverage /20 | 17 | XS–XL đo thật; 2XL ngoại suy [E4] |
| Reflow rationality /25 | 22 | RP thật: stack/collapse/scroll đúng mẫu (`12`) |
| Touch ergonomics /20 | 19 | 65×44, 0 mục nhỏ ở Học [E1-R-LOCAL] |
| Fluid discipline /15 | 10 | trừ vì `100vh`, measure 84ch, desktop-first |
| Cross-parity /20 | 18 | desktop/mobile cùng hoàn thành journey |
| **Tổng** | **86** | |

## 2. 8 chiều ship D1–D8 (thang 0–5; tất cả ≥4, D8 ≥3)

D1 Epistemic 4.5 · D2 Accuracy 4.6 · D3 Causal 4.2 · D4 Decision 4.5 · D5 Actionability 4.6 · D6 Preservation 5.0 · D7 Taste & Creativity 4.2 · D8 Brevity 3.6.

## 3. 7 construct (thang 100; ≥75 ship)

Beauty 82 · Layout 84 · Creativity 80 · Taste 83 · Composition Novelty 78 · Responsive 86 · Browser Evidence 88 (chi tiết `13`). ORI tổng hợp ≈ **8.4/10** [E2].

## 4. Taste score (§5.7, mỗi mục 20đ)

Reference fidelity 16 · Vocabulary 17 · Anti-taste 17 · Signature 16 · Consistency 17 = **83/100** (≥75 ship; phần fidelity bị trừ vì cố ý không sao chép tím/3D của ảnh).

## 5. Calibration

Điểm cao dựa trên hành vi đo được; hạng mục chưa đo (2XL, thiết bị thật, perf) bị trừ sẵn. Nếu EXP-1 fail, Responsive phải hạ xuống ≤74 và mở Sprint zoom-fix.

**Vòng-2:** ① Tên: Chấm lại sau EXP-1 · Ý chính: cập nhật Responsive bằng dữ liệu thật · Chi phí: S · Rủi ro: điểm giảm · Điều kiện chọn: có thiết bị. ② Tên: Đo perf để chấm §10.7 · Ý chính: đóng GAP số · Chi phí: S · Rủi ro: vượt budget · Điều kiện chọn: trước ship UI. ③ Tên: Giữ điểm hiện tại · Ý chính: đóng băng báo cáo · Chi phí: 0 · Rủi ro: điểm cũ hoá · Điều kiện chọn: không đổi gì thêm.
