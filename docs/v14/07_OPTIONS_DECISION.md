---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 07 — Options & Decision (P7)

## Option A — PRESERVE ALL + polish nhỏ (STEELMAN)

UI giữ nguyên 100%; chỉ áp PL-01/PL-02/PL-03 (§06). Steelman mạnh nhất:

- [E1] Hành trình đạt 9/9 cấu hình đo, 0 tràn ngang, tap/input đạt sàn (F-03–F-06) — *không có lỗi người dùng để sửa*.
- [E1] Theme poster đang nhất quán (fingerprint 9/9, §05) và vừa được khóa bằng PR #39 (polish không đổi layout) + PR #40.
- [E2] Chi phí = 0 ngày phát triển, 0 rủi ro regression; mọi thay đổi layout đều phải trả bằng QA lại toàn bộ 8 môn × 9 cấu hình.
- [E2] Hai điểm lệch thật (100vh, 84ch) sửa bằng polish cục bộ là hết; không cần đợt redesign.

**Giữ nguyên là lựa chọn đúng khi:** [E2] chưa có dữ liệu người dùng cho thấy mobile/zoom đang fail, và mục tiêu kỳ này là *chứng minh parity*, không phải đổi diện mạo.

## Option B — Chuẩn hoá responsive token (không đổi diện mạo)

Giữ nguyên mọi pixel hiển thị, chỉ: đặt tên hệ breakpoint XS–2XL, gom patch `max-width` về token, đổi 100vh→100dvh, measure→72ch.

- [E2] Lợi: cắt DAG bảo trì (§04) ở nút bottleneck; môn thứ 9+ rẻ hơn.
- [E2] Chi phí: 1–2 ngày + QA lại 9 cấu hình; rủi ro thấp vì không đổi hành vi thị giác có chủ đích (chỉ đổi cách quy tắc được tổ chức).

## Option C — Redesign mobile-first full

Đảo chiều toàn bộ CSS sang mobile-first + đặt tên breakpoint mới.

- [E2] Lợi: sạch kỹ thuật lâu dài. Chi phí: 3–5 ngày, rủi ro cao nhất, *không có consent* trong run này → chỉ liệt kê để loại trừ.

## Reversal test (bắt buộc)

> **Nếu UI hiện tại đã đạt mọi tiêu chí §8 (QA pass, tap/input đạt, không tràn), tôi có khuyến nghị redesign không? — Không.** Tôi khuyến nghị **PRESERVE (Option A)** + polish batch §06, và chỉ mở Option B khi thêm môn/tính năng mobile mới buộc chạm vào hệ breakpoint.

Priors ở đây là *anti-redesign bias* có chủ đích (default bias §0 60/40) — và bằng chứng đo được (F-03–F-07) đủ mạnh để giữ nguyên prior [E3→E1 qua QA].

## Decision

| Option | p(success) | EV (điểm) | Regret nếu sai | Door |
|---|---|---|---|---|
| A PRESERVE + PL | 0.92 | 4.6 | Thấp: drift tiếp tục chậm [E2] | Two-way |
| B Token hoá | 0.78 | 3.9 | Thấp–TB: tốn công không thấy hiệu quả ngay | Two-way |
| C Redesign full | 0.55 | 2.8 | Cao: vỡ layout đã kiểm chứng | One-way (tạm) |

EV = p × độ lợi kỳ vọng (thang 0–5, [E3]). Chọn **A**, giữ B làm phương án mở khi có thay đổi mobile tiếp theo. Kill-condition của A: thiết bị thật lộ tràn ngang/zoom fail (§09 EXP-2) hoặc thêm môn thứ 9 → chuyển sang B.

**P7 exit: PASS** (Option A steelman có evidence + reversal test trả lời trực diện + EV/regret/door).
