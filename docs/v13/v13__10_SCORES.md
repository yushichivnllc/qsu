---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 10 — Scores (P4/P10)

Nhãn loại bằng chứng: **MEASURED** (đo trực tiếp), **HEURISTIC** (khung chuyên gia), **PROXY** (chỉ số thay thế). Beauty/Layout dưới đây là construct riêng, không thay thế 8-dim §6.

## 10.1 Beauty / Layout / Taste hiện trạng (trước khi có code)

| Trục | Điểm | Nhãn | Căn cứ |
|---|---|---|---|
| Beauty (B1–B10) | 82/100 | HEURISTIC | Vỏ poster nhất quán, token rõ; trừ điểm vì màn Học của môn lập trình trống về mặt thị giác nghề nghiệp (không có khối mã là một khoảng trống nhận thức, không phải lỗi thẩm mỹ) |
| Layout (B11–B20) | 86/100 | HEURISTIC | Fact-card một cột đọc tốt ở 390–1440px theo CSS hiện có; PA-A giữ nguyên layout nên điểm này không đổi |
| Creativity (CT01–CT15) | 40/100 | HEURISTIC | Run này cố ý không sáng tạo giao diện (consent = NO); điểm thấp là hệ quả của kỷ luật bảo tồn |
| Taste | 80/100 | HEURISTIC | Trường phái Tech Cyber nhất quán; PA-A trung thành trường phái |

Sau thi công PA-A (dự đoán [E3]): Beauty của màn Học môn lập trình tăng chủ yếu nhờ nội dung có mã, không nhờ trang trí — ước +6–10 điểm, **chưa đo**.

## 10.2 Tự đánh giá 8 chiều (§6) — điều kiện ship

| Dim | Điểm /5 | Minh chứng |
|---|---|---|
| D1 Epistemic rigor | 4 | Mọi claim có [E1]–[E5] + verify token ở 02; giới hạn khai báo (không chạy browser, không đo người học) |
| D2 Accuracy | 4 | Số liệu đếm lại được bằng script; trừ 1 điểm vì mốc "đoán mò" kế thừa cách chạy của `answer_leak.py` có sẵn thay vì viết lại độc lập |
| D3 Causal validity | 4 | DAG + nhãn ESTABLISHED CAUSE cho bottleneck; 5-Why tới root cause tổ chức |
| D4 Decision-readiness | 4 | 5 options, EV/regret/door, khuyến nghị A kèm kill-condition |
| D5 Actionability | 5 | 11_EXECUTION_PLAN có bước theo ngày, cổng test cụ thể, rollback |
| D6 Preservation | 5 | Fingerprint 9/9 lập bảng; 0 dòng code bị sửa trong run này |
| D7 Taste & Creativity | 4 | PA-A hợp trường phái; sáng tạo bị giới hạn có chủ đích vì consent |
| D8 Brevity | 3 | Bộ 14 file dài hơn mức tối thiểu — đánh đổi để qua acceptance 100%; đây là điểm thấp nhất và được khai báo thẳng |

**Ship rule:** tất cả ≥4, Brevity ≥3 → **đạt** (D1–D7 = 4–5, D8 = 3). Blocker (Preservation <4 ‖ Accuracy <4 ‖ Epistemic <4) không vi phạm.

## 10.3 Độ tin tổng

- **Số đo nội dung/schema:** HIGH (p≈0,90) — đếm trực tiếp, lặp lại được.
- **Khuyến nghị phương án A:** MED-HIGH (p≈0,82) — cấu trúc chắc, nhưng hiệu quả học thật chưa đo (EXP-1 là cổng quyết định).
- **Hiệu quả học tập sau thi công:** [E4] chưa biết cho đến khi EXP-1 chạy.
