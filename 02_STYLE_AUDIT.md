## 02_STYLE_AUDIT.md — PHASE 2: trích xuất 8 lớp thiết kế

| Lớp | Giá trị hiện tại / quyết định | Evidence / confidence |
| --- | --- | --- |
| L1 COLOR | Nền `#000000` [E1]; accent web `#fb923c` [E3]; chữ trên accent `#000000` [E1]. Contrast web/black tính bằng công thức WCAG: **9,28:1** [E2]. | CSS tokens; no reference image [E4] |
| L2 TYPO | Handjet display + Be Vietnam Pro body, self-hosted; base `16px/1.6` [E1] | `styles/sky-study-poster.css:8-13,36-49` |
| L3 SPACING | `--gutter: clamp(12px, 3vw, 32px)` [E1]; `--cell: 29px` [E1] | CSS tokens |
| L4 SHAPE | 0 radius, 1px grid lines, square components [E1] | Existing poster rules |
| L5 COMPONENT | Subject card, module card, fact card, flashcard, answer button, result panel [E1] | `index.html` và CSS |
| L6 MOTION | `--dur: 120ms` [E1]; reduced-motion override [E1] | CSS `:48`, `:600-610` |
| L7 DENSITY | Gate desktop 5 columns sau khi thêm thẻ [E1]; tablet 2 columns, mobile 1 column ở breakpoints hiện có [E1] | CSS `:133`, `:477-530` |
| L8 A11Y | Visible focus, semantic buttons, text labels, skip link, reduced motion [E1]; axe smoke 0 violation tại màn hình kiểm [E1]. WCAG2.2 AA đầy đủ: [UNKNOWN] | `audit/evidence/results/web_browser_smoke.json` |

## Tokens JSON (giá trị mới; evidence nằm ở bảng trên)

```json
{
  "color.web": "#fb923c",
  "color.onAccent": "#000000",
  "motion.fast": "120ms",
  "grid.gateDesktopColumns": 5,
  "spacing.cell": "29px"
}
```

## Design diff — không có ảnh tham chiếu

| Screen | Before | After | Evidence |
| --- | --- | --- | --- |
| Gate | 4 course cards | 5 cards, thêm Môn 05 | `index.html`; smoke gate |
| Introduction | Không có web hero | Web title, 100 anchors, 10 topics, 3.000 cards/items | smoke intro |
| Học | Không có web facts | 10 fact cards cho topic đầu | smoke study |
| Flashcard | Không có web deck | 3.000-card deck, flip front/back | smoke cards/cards-back |
| Setup | Không có web modules | `web1`/`web2`, 1.500 items mỗi module | smoke setup |
| Quiz | Không có web questions | 30-question round, four options | smoke quiz/result |
| Result | Không có web result | Completed round and score | smoke result |

**Assumption:** không có attachment ảnh trong input; giữ theme Lưới pixel hiện có và ghi accent cam là giả định, không tuyên bố khớp ảnh. [A33], [E3]/[E4].

**Exit gate:** cả 8 lớp đều có câu trả lời; các giá trị không có ảnh được đánh dấu Assumed/Unknown — **PASS với giới hạn đã ghi**.
