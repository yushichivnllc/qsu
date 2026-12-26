---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 12 — Responsive Spec & QA Matrix (P12)

## 1. Breakpoint model hiện hữu (đo từ CSS, không sửa hành vi)

| Dải đặt tên (đề xuất tài liệu hoá) | Mốc hiện hữu trong CSS | Ghi chú |
|---|---|---|
| XS ≤600px | `599px`, `600px` | Gate 2 cột → 1 cột; input 16px |
| SM ≤900px | `899px`, `900px` | `.study-nav` static (`:583`) |
| MD ≤1200px | `1199px`, `1200px` | Lưới về 2 cột |
| LG ≤1920px | (chưa có mốc; layout fluid tới 1920 đã đo) | Ngoại suy 1921–2560 [E4] |
| XL ≤2560px | chưa có | Cần đo khi có màn hình lớn thật |
| 2XL >2560px | chưa có | Chưa đo |

[E1] Các mốc max-width rải ở CSS `:531, :536, :542, :549, :591, :605, :610, :613, :620, :672` — đây là bằng chứng của G-02 (§04).

## 2. QA matrix đã chạy (E1)

Journey đo ở cả 9 cấu hình: Gate (8 thẻ) → Giới thiệu `prog` (“Nhập môn lập trình”, 6.000) → Học (20 bài, 20 khối mã) → Flashcard (“3.000”) → Setup (“6.000”) → Quiz trả lời được (rows 1–7). Ngoài ra: đo tràn ngang từng màn, tap nút Chép mã, font input, và đổi orientation trong Học.

| # | Cấu hình | Orient. | Gate | Học | Flashcard/Setup | Tràn ngang | Tap mã | Input |
|---|---|---|---|---|---|---|---|---|
| 1 | 320×568 | P | pass | 20/20 | pass | không | 65×44 | 16px |
| 2 | 375×667 | P | pass | 20/20 | pass | không | 65×44 | 16px |
| 3 | 667×375 | L | pass | 20/20 | pass | không | 65×44 | 16px |
| 4 | 768×1024 | P | pass | 20/20 | pass | không | 65×44 | 16px |
| 5 | 1024×768 | L | pass | 20/20 | pass | không | 65×44 | 16px |
| 6 | 1440×900 | L | pass | 20/20 | pass | không | 65×44 | 16px |
| 7 | 1920×1080 | L | pass | 20/20 | pass | không | 65×44 | 16px |
| 8 | ~188 CSS px (375@200%) | P | pass | 20/20 | pass* | không | 65×44 | 16px |
| 9 | ~720 CSS px (1440@200%) | L | pass* | 20/20 | pass* | không | 65×44 | 16px |
| — | Đổi P→L trong Học | — | — | giữ 20 bài | — | không | — | — |

\* Rows 8–9 là **proxy zoom bằng CSS viewport thu nhỏ** (188px/720px), không phải zoom trình duyệt thật; quiz không chạy ở 2 rows này. Cả hai điểm đã khai báo ở F-15/G-02 (§02/§04) và EXP-2 (§09).

## 3. Ceiling không khoan nhượng (đối chiếu sau đo)

| Trần | Ngưỡng | Đo thực tế | Kết luận |
|---|---|---|---|
| Tap target | ≥44px | Nút Chép mã 65×44; 0 mục nhỏ ở Học | PASS [E1] |
| Input font | ≥16px | 16px | PASS [E1] |
| Reflow 320px | không tràn ngang | không tràn ở cả 4 màn | PASS [E1] |
| Measure | ≤75ch | token 84ch | FAIL nhỏ → PL-01 (§06) [E1] |
| Viewport units | `dvh` trên mobile | `100vh` ở `.study-nav` desktop-only (mobile static) | PASS có điều kiện → PL-02 [E1] |
| Hover-only | không phụ thuộc hover | `@media (hover: hover)` bao phủ | PASS [E1] |

## 4. 16 Responsive Killers — kiểm tra nhanh

| Killer | Trạng thái | Evidence |
|---|---|---|
| K01 vh trên mobile | Một chỗ desktop (`100vh` `.study-nav`) → PL-02 | [E1] CSS `:445, :583` |
| K02 input <16px | Không (16px) | [E1] QA |
| K03 desktop-first | Có (hệ max-width) nhưng hành vi đo đạt | [E1] §1 |
| K04 tràn ngang thân trang | Không ở 9/9 | [E1] QA |
| K05 mục tiêu tap <44px | Không thấy ở Học; nút phụ toàn cục chưa đo hết | [E1+E4] |
| K06 hover-only | Không | [E1] F-11 |
| K07 measure >75ch | Có (84ch) → PL-01 | [E1] F-10 |
| K08 zoom iOS | Input 16px chống được; thiết bị thật chưa đo | [E1+E4] |
| K09 keyboard che input | Chưa đo | [E4] |
| K10 orientation mất trạng thái | Không (giữ 20 bài) | [E1] |
| K11 modal tràn | Try-it cuộn trong `overflow-y:auto` | [E1] CSS `:482` |
| K12 bảng/code tràn | Code cuộn trong khối | [E1] CSS `:477` |
| K13 side-nav đè nội dung | Nav static trên mobile, sticky desktop | [E1] CSS `:583` |
| K14 font <12px | Chưa đo toàn cục | [E4] |
| K15 ảnh không max-width | Kiểm CSS: không thấy ảnh nội dung lớn; hero dùng mosaic CSS | [E1+E4] |
| K16 không tôn trọng reduced-motion | Có `@media (prefers-reduced-motion)` | [E1] CSS `:672` vùng |

## 5. Touch additions (chứng minh bằng đo, không tuyên bố)

- [E1] Tap chính của Học (Chép mã) = 65×44px ở 9/9 cấu hình.
- [E1] 0 phần tử tương tác nhỏ hơn 44px ở màn Học trong mẫu đo (giới hạn: mẫu chỉ gồm `button/a/select/input` hiện hữu lúc đo).
- [E4] Chưa đo: toàn bộ nút nhỏ phụ (chip chủ đề, nút lật thẻ phụ), bàn phím che ô nhập (K09), font <12px toàn cục (K14) → đưa vào EXP-2/QA mở rộng (§09/§11).

**P12 exit: PASS** (matrix 9 cấu hình đầy đủ + trần đối chiếu + killers có nhãn trạng thái).
