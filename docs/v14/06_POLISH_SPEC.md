---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 06 — Always-Polish Spec (mặc định, nhận mọi ngày)

## 1. Nguồn polish (input phải chạm đủ 4)

| Nguồn | Đã lấy mẫu | Evidence |
|---|---|---|
| Current UI audit | Gate/Học/Luyện tập ở 9 cấu hình | [E1] QA §12 (không tràn, tap/input đạt) |
| WCAG audit | Contrast tính từ hex; reflow 320px = không tràn | [E1] F-04/F-13 (`#d5deab` 14.87:1, `#a3a89a` 8.62:1) |
| Peer polish | Mã Lun được trong bài (freeCodeCamp/Odin) | [E5] §02 — khoảng lệch Try-it/Python (F-14), thuộc nội dung, không polish kỳ này |
| User feedback | Không có feedback responsive trong repo/issue (chưa truy vấn) | [E4] — phải đối chiếu khi có dữ liệu thật (EXP-3) |

## 2. Polish batch (chỉ trong existing-range)

| ID | Việc | Vị trí | Trước → Sau | Loại |
|---|---|---|---|---|
| PL-01 | Thu hẹp measure footnote về ≤75ch | `--measure` CSS `:55`, dùng `:461` | 84ch → 72–75ch (vẫn trong khoảng đọc 60–75ch) | POLISH |
| PL-02 | `100vh` → `100dvh` cho `.study-nav` (desktop) | CSS `:445` | `calc(100vh - …)` → `calc(100dvh - …)` (fallback vh trước 1 dòng) | POLISH |
| PL-03 | Gắn nhãn breakpoint hiện hữu trong comment token | CSS `:23–73` vùng token | Thêm comment XS/SM/MD/LG tương ứng 380/600/900/1200px — không đổi hành vi | FIX-invisible (tài liệu) |

## 3. Ngoài phạm vi (không polish kỳ này)

- Đổi mốc breakpoint hay đảo chiều desktop-first → vượt existing-range, cần quyết định ở §07/§11.
- Thêm Try-it cho Python → cần runtime phía trình duyệt, ngoài polish, thuộc OPEN_QUESTION ASM-03 (§13).

## 4. Kill-switch

- [E1] Nếu PL-01/PL-02 làm lệch layout ở 320px hoặc 768px (đo lại bằng QA §12 sau khi áp): hoàn nguyên 1-commit (git revert) — polish batch tách commit riêng khỏi mọi thay đổi khác.

**P-exit: PASS** (4 nguồn đã chạm; batch gồm ≥1 POLISH; còn lại ghi rõ ngoài phạm vi + kill-switch).
