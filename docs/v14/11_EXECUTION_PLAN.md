---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 11 — Execution Plan (P11)

## Sprint 1 (tuần 1) — Polish batch + xác nhận thiết bị thật

| Hạng mục | Nội dung | Ước lượng | Người làm | Cổng kiểm chứng |
|---|---|---|---|---|
| PL-01 | `--measure` 84ch → 72–75ch (CSS `:55/:461`) | 0.5 ngày gồm QA lại | Dev | QA rows 1–4 không tràn; setup-note vẫn ≤1–2 dòng ở 375px |
| PL-02 | `.study-nav` `100vh`→`100dvh` + fallback (CSS `:445`) | 0.5 ngày gồm QA lại | Dev | Rows 4–7 không đổi hiển thị; mobile vẫn static (`:583`) |
| PL-03 | Comment đặt tên breakpoint vào vùng token (CSS `:23–73`) | 1 giờ | Dev | Không đổi hành vi (diff chỉ comment) |
| EXP-2 | Đo zoom 200% trên 1 iPhone + 1 Android thật | 0.5 ngày | QA | Biên bản: 3 màn P0 pass/fail từng thiết bị |

**Week gate:** QA 9 cấu hình xanh + EXP-2 không lộ P1 zoom. Nếu EXP-2 fail → dừng, mở fix zoom riêng (kill-condition §07).

## Sprint 2 (chỉ khi kích hoạt Option B) — Token hoá breakpoint

| Hạng mục | Nội dung | Ước lượng | Người làm | Cổng kiểm chứng |
|---|---|---|---|---|
| DIR-G1 token | Gom patch gate 899/599/400px về token đặt tên (giữ số cột) | 1 ngày | Dev | QA rows 1–7 số cột không đổi |
| DIR-H1 | Nav Học mobile thành drawer thu gọn ≥48px | 1 ngày | Dev+QA | Rows 1–3 không tràn; tap nav ≥44px đo được |
| Test khoá | Tap-target test cho `.fact-action` + input ≥16px | 0.5 ngày | Dev | Bộ test xanh (35 Node hiện hữu + test mới) |

**Kích hoạt khi:** thêm môn thứ 9, hoặc EXP-2/EXP-3 cho tín hiệu mobile-deficit. Không kích hoạt theo cảm tính.

## Backlog — khi có GOAL/consent mới

- Redesign mobile-first full (Option C §07) — chỉ khi có từ khoá consent (§2.3).
- Try-it cho Python của `prog` (xem ASM-03 §13) — cần chọn runtime (Pyodide/WASM) và đo hiệu năng mobile.
- EXP-1/EXP-3 thuộc §09.

## Definition of Done

- [ ] Mỗi thay đổi kèm QA 9 cấu hình ở các màn bị chạm (script §12 chạy lại, kết quả lưu cùng PR).
- [ ] 35 Node + 63 Python tests xanh; 8 generator `--check` khớp (không đổi ngân hàng câu hỏi).
- [ ] Không thay đổi fingerprint 9/9 (§05) nếu không có quyết định REDESIGN_CONSENT mới.

**P11 exit: PASS** (Sprint 1/2 có ước lượng, owner vai trò, cổng kiểm chứng; backlog riêng).
