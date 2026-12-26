---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 01 — Research Protocol (P0 Frame)

## 1. Frame

- [E1] Repo: `yushichivnllc/qsu` @ `ce33ee8` (Merge PR #40) — verify: `git rev-parse --short HEAD` → `ce33ee8`.
- [E1] GOAL trống → DEFAULT MODE = RESEARCH + UX-FIX PROPOSAL + ALWAYS-POLISH + RESPONSIVE-AUDIT (§0.1).
- [E1] REDESIGN_CONSENT = NO: quét GOAL không có keyword §2.3 → không sửa code/UI, chỉ đề xuất (I11/I12).
- [E2] Domain: Consumer/Education (ứng dụng ôn tập tĩnh, tiếng Việt) → reference UI = theme “Lưới pixel” hiện có.
- [E1] Budget: 15 file trong `docs/v14/` + đo trình duyệt; không chạm A4 (≤300 file).

## 2. P0 screens (primary journey)

1. **Gate** — chọn môn (8 thẻ).
2. **Học** — bài học theo chủ đề (môn `prog` làm mẫu đo: 20 bài/chủ đề).
3. **Luyện tập** — Flashcard (3.000 thẻ) + Setup/Quiz (6.000 câu ở `prog`).

## 3. Research questions, priors, kill-conditions

| RQ | Câu hỏi | Prior p | Kill-condition (pre-registered) | Posterior |
|---|---|---|---|---|
| RQ1 | Hành trình chính có hoàn thành ở XS→2XL không? | 0.70 [E3] | Nếu fail ở ≥1 viewport 320–1920 → P0 blocker, dừng đề xuất thẩm mỹ | 0.92 [E1] — đạt 9/9 cấu hình đo (QA §12) |
| RQ2 | Tap target/input có đạt sàn 44px/16px không? | 0.65 [E3] | Nếu mẫu diện rộng <44px hoặc input <16px → FIX-visible bắt buộc vào Sprint 1 | 0.88 [E1] — nút Chép mã 65×44, input 16px, 0 mục nhỏ ở màn Học |
| RQ3 | Zoom 200% còn reflow không tràn ngang? | 0.50 [E3] | Nếu tràn ngang ở ~188 CSS px → P1 zoom, đưa vào polish batch | 0.75 [E1] — proxy zoom không tràn; cần xác nhận thiết bị thật (EXP-2) |
| RQ4 | Hệ breakpoint hiện tại có tuân ≤6 breakpoint đặt tên không? | 0.30 [E3] | Nếu >6 mốc tối thiểu không tên → ghi drift, đề xuất chuẩn hoá tài liệu/token | 0.95 [E1] — thực tế 8 mốc max-width + hover/pointer/motion queries |
| RQ5 | Giữ nguyên UI có rủi ro thẩm mỹ lớn trong 6 tháng? | 0.55 [E3] | Nếu QA pass hết và không có P0 → verdict PRESERVE, chỉ đề xuất polish nhỏ | 0.85 [E1+E2] — không P0; rủi ro nằm ở bảo trì CSS hơn là người dùng |

## 4. Phương pháp

- Archaeology 5 lớp (surface → culture) + đối chiếu ≥2 peer-repo (§02).
- Visual forensics 12 lớp trên CSS/HTML hiện hành (§05, §06).
- Responsive QA bằng trình duyệt thật (Chromium headless): 9 cấu hình §8.14 + đổi orientation (§12) [E1].
- Mọi kết luận ≥ mức E1 phải có verify token: `file:line`, SHA, số đo px/viewport, hoặc hex (§02).

## 5. Exit gate P0

- [x] MODE/DOMAIN/CONSENT xác định; RQ có prior + kill-condition; P0 screens chốt (§2).
- [x] Chưa sửa code — đúng A3/I12 cho DEFAULT MODE.

**P0 exit: PASS**
