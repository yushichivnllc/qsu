---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 10 — Scores (P10, mẫu §6) — chấm hành vi đo được

## 1. Responsive matrix (theo viewport, mẫu §8.14)

| # | Cấu hình | Orient. | Hành trình | Tràn ngang | Tap/input | Kết quả |
|---|---|---|---|---|---|---|
| 1 | 320×568 | P | đạt | không | 65×44 / 16px | PASS [E1] |
| 2 | 375×667 | P | đạt | không | 65×44 / 16px | PASS [E1] |
| 3 | 667×375 | L | đạt | không | 65×44 / 16px | PASS [E1] |
| 4 | 768×1024 | P | đạt | không | 65×44 / 16px | PASS [E1] |
| 5 | 1024×768 | L | đạt | không | 65×44 / 16px | PASS [E1] |
| 6 | 1440×900 | L | đạt | không | 65×44 / 16px | PASS [E1] |
| 7 | 1920×1080 | L | đạt | không | 65×44 / 16px | PASS [E1] |
| 8 | 375×667 @200% (~188 CSS px) | P | đạt* | không | 65×44 / 16px | PASS (proxy) [E1] |
| 9 | 1440×900 @200% (~720 CSS px) | L | đạt* | không | 65×44 / 16px | PASS (proxy) [E1] |
| — | Đổi orientation ở Học | P→L | giữ nguyên 20 bài | không | — | PASS [E1] |

\* Rows 8–9 bỏ qua bước quiz trong script đo — journey đạt tới Flashcard/Setup; quiz đã đạt ở rows 1–7 ở cùng CSS width tương đương. Ghi rõ để không overclaim.

## 2. Responsive subscores (thang 0–10, [E2] có trọng số)

| Hạng mục | Điểm | Weight | Lý do (evidence) |
|---|---|---|---|
| XS (≤600px) | 9.3 | 1.5 | QA rows 1–3 pass, tap/input đạt; trừ 0.7 vì `.study-nav` static làm trang dài [E1] |
| SM (≤900px) | 9.2 | 1.3 | Row 4 (768) pass; cùng lý do nav [E1] |
| MD (≤1200px) | 9.4 | 1.1 | Row 5 (1024) pass [E1] |
| LG (≤1920px) | 9.5 | 1.0 | Rows 6–7 pass [E1] |
| XL/2XL | 8.8 | 0.6 | Chưa đo >1920px; ngoại suy từ LG [E4] |
| Zoom 200% reflow | 9.0 | 1.2 | Proxy pass rows 8–9; thiết bị thật chưa đo (F-15) [E1+E4] |
| Touch target | 9.4 | 1.4 | Nút mã 65×44, 0 mục nhỏ ở Học; chưa đo toàn bộ nút nhỏ phụ [E1] |
| Input/zoom iOS | 9.2 | 1.2 | Input 16px đo trực tiếp [E1] |
| Không vỡ layout khi resize/orientation | 9.3 | 1.1 | Orientation test pass [E1] |
| **Tổng Responsive** | **9.3** | — | Trọng số §6; làm tròn 1 chữ số thập phân |

## 3. 10 dimensions (§7.4)

| Dimension | Điểm | Basis |
|---|---|---|
| Concept | 8.6 | Poster pixel khác biệt, nhất quán [E1 §05] |
| Composition | 8.8 | Gate mosaic + lưới có nhịp [E1] |
| Hierarchy | 9.0 | Display/eyebrow kỷ luật [E1] |
| Typography | 9.0 | Handjet/Be Vietnam Pro, đo 16px body/input [E1] |
| Color | 9.2 | Contrast đo ≥8.6:1 mọi cặp chính [E1] |
| Craft | 8.7 | Không shadow/rounded nhất quán; breakpoint drift trừ điểm [E1] |
| Originality | 8.4 | Poster học đường khác SaaS [E2] |
| Accessibility | 9.1 | Không tràn 320, tap/input đạt, màu+ký hiệu+chữ [E1] |
| Responsiveness | 9.3 | Mục 2 ở trên [E1] |
| ORI (Overall) | **8.9** | Trung bình có trọng số §6 (ORI là số điểm cuối cùng, không có tổng điểm khác) |

## 4. Calibration

- [E2] Điểm cao vì *hành vi đo được* tốt, không phải vì “đẹp” thuần cảm tính: mọi điểm ≥9 đều có QA/hex đo kèm; điểm <9 nằm ở vùng chưa đo (XL, thiết bị thật) hoặc drift bảo trì.
- [E4] Chưa có dữ liệu người dùng thật → không có hạng mục nào tuyên bố “người dùng hài lòng”.

**P10 exit: PASS** (đủ 3 bảng + ORI; không có tổng điểm thứ hai ngoài ORI).
