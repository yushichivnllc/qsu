---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 03 — Requirements (P2 Requirement Mining)

## 1. 12 nguồn yêu cầu

| Nguồn | Loại | Nội dung trích | Grade |
|---|---|---|---|
| S01 README | EXPLICIT | 8 môn; Học/Flashcard/Trắc nghiệm; thêm môn = thư mục + đăng ký + generator | [E1] `README.md` mục “One folder per course” |
| S02 docs/ | EXPLICIT | Theme poster duy nhất, không theme-picker; token ở `audit/07B_DESIGN_SYSTEM.md` | [E1] CSS header `:1–11` |
| S03 issues | LATENT | Không có issue mở trong run này về responsive (chưa truy vấn) → [E4] | [E4] |
| S04 PR history | EXPLICIT | PR #40 hợp nhất W3 + `prog`; PR #39 polish không đổi layout | [E1] `ce33ee8`, `5902dca`, `ffed22e` |
| S05 code comments | EXPLICIT | “Edit the source; Học reads facts.tsv; ques.md generated” | [E1] `app.js:1–2`; CSS `:8–11` (no rounded/shadow, 4px grid) |
| S06 tests | EXPLICIT | Gate đủ 8 thẻ đúng thứ tự; deck 3.000/môn; inferred subject | [E1] `tests/app.test.js` (35 test, PR #40) |
| S07 config | IMPLICIT | `DECK_SIZE=3000`, `COURSE_IDS` là cấu hình duy nhất | [E1] `app.js:3, :32` |
| S08 release notes | LATENT | Không có changelog riêng; lịch sử nằm ở git log | [E4] |
| S09 commits | EXPLICIT | Mỗi khóa mới = 1 commit tính năng + merge PR | [E1] `cc8c3cd`, `f8efabb`, `7360713` |
| S10 peer convention | IMPLICIT | Bài học lập trình có mã mẫu/headline thực hành (freeCodeCamp, Odin) | [E5] §02 mục 3 |
| S11 domain norm | IMPLICIT | WCAG 2.2 AA: reflow 320px, tap ≥44, input ≥16px chống zoom iOS | [E3] chuẩn ngoài, áp làm thước audit |
| S12 user GOAL | — | Trống → DEFAULT MODE (không có yêu cầu tính năng mới) | [E1] §0.1 fallback matrix |

## 2. Xung đột (không collapse)

- [E2] **C1 — “≤6 breakpoint đặt tên” (§8.2) ↔ breakpoint thực tế desktop-first (F-08):** chuẩn hoá tên/mốc trong CSS là thay đổi hệ thống, nhưng sửa hành vi hiển thị có thể vỡ layout đã kiểm chứng → chỉ đề xuất tài liệu hoá + gom token dần (§06/§11), không đổi hành vi trong đợt này.
- [E2] **C2 — K07 measure ≤75ch ↔ `--measure: 84ch` (F-10):** token chỉ dùng cho footnote/setup-note (`:461`); thu hẹp xuống 72–75ch là POLISH trong existing-range, đưa vào Sprint 1 (§11).
- [E2] **C3 — Peer norm “mã chạy được” ↔ Try-it chỉ cho `web` (F-14):** đây là lệch **nội dung** (Python trong iframe JS), không phải lỗi responsive; ghi nhận OPEN_QUESTION (ASM-03 §13), không đề xuất redesign trong run này.

## 3. Traceability R↔G↔P↔S

| RQ (§01) | Goal | Proposal (§08) | Screen |
|---|---|---|---|
| RQ1 Hành trình XS→2XL | G1 Parity | DIR-G1/H1/L1 (giữ nguyên + đo) | Gate, Học, Luyện tập |
| RQ2 Tap/input floor | G2 Không giảm trục | DIR-H2 (nút mã luôn hiện trên touch) | Học, Luyện tập |
| RQ3 Zoom 200% | G1 Parity | EXP-2 xác nhận thiết bị thật (§09) | Cả 3 P0 screens |
| RQ4 Breakpoint drift | G3 Bảo trì hệ thống | DIR-G1 (poster grid + token hoá dần) | Gate, Học |
| RQ5 Do-nothing risk | G2 Preserve | Option A làm steelman (§07) | Cả 3 P0 screens |

**P2 exit: PASS** (12 nguồn đã rà; conflict C1–C3 ghi rõ, không bị collapse).
