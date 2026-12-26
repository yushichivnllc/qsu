---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 02 — Evidence Ledger (P1 Archaeology)

## 1. Findings (verify token kèm mỗi [E1])

| ID | Finding | Grade | Verify token |
|---|---|---|---|
| F-01 | 8 môn đăng ký tập trung: `COURSE_IDS` gồm `prog` cuối danh sách | [E1] | `app.js:3`; `app.js:16` (`PROG_TOPICS`); `app.js:32` (`DECK_SIZE = 3000`) |
| F-02 | `prog` = 200 ý nền, 6.000 câu, deck 3.000 thẻ | [E1] | `courses/prog/course.js` (`questionCount: 6000`, `anchorCount: 200`); QA: hero stats “200 ý kiến thức · 3.000 flashcard · 6.000 câu” |
| F-03 | Hành trình gate→giới thiệu→Học→Flashcard→Setup đạt ở 9/9 cấu hình đo | [E1] | `responsive_qa` rows 1–9: `heroOk/studyOk/cardsOk/bankOk = true`, lessons=20, code=20 |
| F-04 | Không tràn ngang thân trang ở mọi cấu hình đo (gồm proxy zoom) | [E1] | `gateOverflow/studyOverflow/cardsOverflow/setupOverflow = false` (9/9 rows) |
| F-05 | Tap/input đạt sàn: nút Chép mã 65×44; 0 phần tử tương tác nhỏ ở màn Học | [E1] | QA `copyTap {w:65,h:44}`, `smallTapCountStudy: 0` (9/9 rows) |
| F-06 | Input đạt 16px, thân trang 16px | [E1] | QA `inputFont: "16px"`, `bodyFont: "16px"`; `styles/sky-study-poster.css:77` |
| F-07 | Đổi orientation giữ nguyên chủ đề Học, hết tràn | [E1] | QA `ORIENTATION {titleSame:true, lessons:20, overflow:false}` |
| F-08 | Hệ breakpoint thực tế gồm ≥8 mốc width kiểu desktop-first | [E1] | CSS `:531, :536, :542, :549, :591, :605, :610, :613, :620, :672` (`max-width: 899/599/400/380px`…) |
| F-09 | `.study-nav` còn `max-height: calc(100vh - …)`; mobile đặt static | [E1] | CSS `:445` (100vh), `:583` (static, max-height none) |
| F-10 | Token `--measure: 84ch` vượt trần 75ch của §8.15-K07 | [E1] | CSS `:55`; nơi dùng `:461` (`.setup-note/.mode-footnote`) |
| F-11 | Hover được bảo vệ bởi `@media (hover: hover)` | [E1] | CSS `:103, :105, :109, :121, :155, :179` trở đi |
| F-12 | Mã dài cuộn trong khối, modal cuộn trong khung — không tràn thân trang | [E1] | CSS `:477` (`.fact-code overflow-x:auto`), `:482` (`.tryit overflow-y:auto`), `:485` (frame `62vh`) |
| F-13 | Tương phản chữ/accent trên nền đen đều ≥8.6:1 | [E1] | hex-token CSS `:23–37`; tính từ hex: ink-body 14.87:1, muted 8.62:1, prog-accent 11.88:1, lime 16.4:1 |
| F-14 | Try-it chỉ bật cho môn `web` (Python ở `prog` không có nút Chạy thử) | [E1] | `app.js` hàm `exampleNode` — grep token `activeSubject === 'web'` |
| F-15 | Zoom 200% trên thiết bị thật/iOS Safari chưa được đo trong run này | [E4] | QA rows 8–9 là proxy CSS-px (188 / 720), không phải zoom trình duyệt thật |

## 2. Git archaeology (L1–L5)

- [E1] L1 surface: `courses/<id>/{course.js,facts.tsv,ques.md}` ×8; README liệt kê 8 môn. Verify: `git log --oneline` + cây thư mục.
- [E1] L2 file-level: registry tập trung `app.js:3`; mỗi môn tự khai báo topics/counts trong `course.js`.
- [E1] L3 behavior: `parseFacts` (`app.js:791`), `buildDeck` (`app.js:808`), `inferSubject` (`app.js:156`) — suy luận môn từ prefix module/topic.
- [E1] L4 cause: lịch sử theo “thêm một khóa = một thư mục + đăng ký” — `cc8c3cd` (OSS), `f8efabb` (CG), `7360713` (W3 + `prog`), merge `ce33ee8` (PR #40), `5902dca` (PR #39).
- [E2] L5 culture: codebase ưu tiên **một theme poster duy nhất + registry tối thiểu**; tính nhất quán đến từ convention hơn là token hệ thống chặt — đây là gốc của drift breakpoint (F-08).

## 3. Peer repos (đối chiếu ≥2)

- [E5] freeCodeCamp — curriculum tổ chức theo step/challenge có mã mẫu + test chạy kèm (GitHub, truy cập 2026-12-25 ở run V13; chưa browse lại trong run này — xem T-4 §13).
- [E5] The Odin Project — bài học theo chủ đề kèm đoạn mã và bài tập thực hành (GitHub, 2026-12-25, như trên).
- [E2] Cả hai peer đều đặt **mã chạy được trong bài** làm mặc định; repo này chỉ có Try-it cho `web` (F-14) → khoảng lệch thuộc nội dung môn (`prog` Python), không phải lỗi responsive.

## 4. Triangulation

- QA trình duyệt (F-03..F-07) khớp cấu trúc CSS (F-09..F-12) và khớp bộ test đã merge ở PR #40 (35 Node + 63 Python) → kết luận “không vỡ hành trình” có 3 nguồn độc lập [E1+E2].
- [E4] Chưa có dữ liệu người dùng thật (analytics/device mix) → mọi ước lượng mức độ ảnh hưởng là [E3], xem §13.

**P1 exit: PASS** (mọi finding ≥L3; P0-screen ≥L4; ≥2 peer đối chiếu).
