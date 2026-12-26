---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 04 — Causal Diagnosis (P6)

## 1. Kết luận chẩn đoán

- [E1] **Không có P0 chặn hành trình**: QA đạt 9/9 cấu hình từ 320px đến 1920px và proxy zoom 200% (§12) — đối chiếu định nghĩa P0 §P6 (chặn journey / vi phạm WCAG AA / security / mobile không dùng được): không tiêu chí nào kích hoạt ở bề mặt đã đo.
- [E1] Phần tử `prog` nằm dưới fold đầu ở gate (thẻ thứ 8) — đo: `firstFoldCta(prog) = false` ở 9/9 rows → friction có workaround (cuộn một nhịp), xếp **P2**, không phải P0.

## 2. DAG (rủi ro chính còn lại)

```text
Breakpoint vô danh, desktop-first (F-08)
  -> mỗi tính năng thêm mốc max-width mới (ASSOCIATION [E1]: ≥8 mốc ở CSS :531–:672)
  -> hành vi ở một viewport khó đoán từ tên mốc (PLAUSIBLE CAUSE [E2])
  -> regression mobile chỉ lộ khi đo đủ dải máy (EVIDENCE: phải chạy QA 9 cấu hình mới chắc)
  -> chi phí bảo trì tăng theo số môn (8 môn ở app.js:3, sẽ còn tăng)
```

## 3. Bottleneck singleton

**Bottleneck:** hành vi responsive nằm rải rác dưới dạng patch `max-width` cấp trang trong một stylesheet, chưa có lớp token fluid đặt tên (XS–2XL) (§08 F-08).

- Vì sao đúng 1: đây là nút duy nhất cắt ngang cả 3 P0 screens; các điểm còn lại (100vh F-09, measure 84ch F-10) là hệ quả/token lẻ, sửa bằng polish cục bộ là hết.
- [E2] Nếu chỉ sửa 100vh + measure mà không đặt tên hệ breakpoint, drift vẫn quay lại ở đợt thêm môn kế tiếp.

## 4. 5-Why cho rủi ro bảo trì responsive

1. Vì sao thêm màn/môn dễ gây lệch mobile? — Vì phải đoán mốc `max-width` phù hợp trong 8 mốc hiện có.
2. Vì sao nhiều mốc? — Mỗi đợt tính năng (CG/OSS/`prog`) được vá tại chỗ để “không vỡ bản cũ”.
3. Vì sao vá tại chỗ? — Văn hoá codebase: giữ nguyên layout đã kiểm chứng, thêm quy tắc hẹp nhất có thể.
4. Vì sao không có lớp token? — Theme poster được chuẩn hoá ở mức màu/font/grid (CSS `:23–60`), chưa chuẩn hoá ở mức breakpoint.
5. Vì sao chưa chuẩn hoá? — Chưa từng có đợt audit responsive riêng cho toàn bộ hành trình (run này là đợt đầu ở mức hệ thống). [E2]

## 5. Counterfactual “do nothing 6 months”

- [E2] App vẫn chạy: QA hiện tại pass toàn dải đo; người dùng không gặp lỗi mới nếu không thêm tính năng.
- [E2] Rủi ro tích luỹ: gate thêm môn thứ 9+ sẽ đẩy thẻ mới xa fold hơn; mỗi patch `max-width` mới làm DAG §2 dài thêm. Đây là rủi ro bảo trì, không phải lỗi người dùng hôm nay → **P1** (không P0).

## 6. Gap table

| ID | Gap | Severity | Causal label | Evidence |
|---|---|---|---|---|
| G-01 | Không P0 chặn journey ở 320–1920px (kèm proxy zoom) | — (pass) | ESTABLISHED CAUSE (đo trực tiếp) | §12 QA rows 1–9 [E1] |
| G-02 | Breakpoint drift: ≥8 mốc vô danh, desktop-first | P1 | PLAUSIBLE CAUSE | F-08 [E1] |
| G-03 | `.study-nav` dùng `100vh` (desktop sticky) | P2 | ASSOCIATION | F-09 [E1] (`:445` vs `:583`) |
| G-04 | `--measure: 84ch` vượt trần 75ch | P2 | ESTABLISHED (token) / ASSOCIATION (ảnh hưởng đọc) | F-10 [E1] |
| G-05 | Thẻ `prog` (Môn 08) dưới fold đầu | P2 | ASSOCIATION | QA `firstFoldCta=false` [E1] |
| G-06 | Python không có Try-it (chỉ `web`) | P2 (nội dung) | ESTABLISHED | F-14 [E1] |

**P6 exit: PASS** (DAG + đúng 1 bottleneck có justification + 5-Why + counterfactual + causal labels).
