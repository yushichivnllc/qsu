## 08_UX_UI_SPEC.md — PHASE 7B: UX/UI sau khi 7A hoàn tất

7A đã hoàn tất trước file này. DEFAULT_UX không áp dụng vì `[3]` có GOAL; before↔after vẫn được ghi để làm rõ thay đổi.

## Tokens JSON

```json
{
  "color.background": "#000000",
  "color.web": "#fb923c",
  "color.onAccent": "#000000",
  "font.display": "Handjet",
  "font.body": "Be Vietnam Pro",
  "spacing.cell": "29px",
  "motion.fast": "120ms",
  "layout.gateDesktopColumns": 5
}
```

| Token | Evidence | Confidence |
| --- | --- | --- |
| Existing black/grid/font/120ms/29px values | `styles/sky-study-poster.css` direct values | [E1] [HIGH] |
| `#fb923c` web accent | New CSS token; no reference image | [E3] [LOW] |
| Web/black contrast | Calculated WCAG relative luminance: **9,28:1** | [E2] [HIGH] |
| Full WCAG2.2 AA conformance | Not established by axe smoke | [E4] [UNKNOWN] |

## Components: Atoms → Templates

| Level | Components | States / evidence |
| --- | --- | --- |
| Atoms | Button, icon, token, focus ring, status text | Semantic HTML; visible focus; [E1] |
| Molecules | Subject card, module card, fact card, flashcard, answer option | `aria-pressed`, text labels, four options; [E1] |
| Templates | Gate, introduction, Học, Flashcard, setup, quiz, result | Existing screen templates reused for web; [E1] |

## Screens × 6 states

`DONE` = implemented and smoke-tested; `SHARED` = existing shared state; `SPEC` = specification only; `N/A` = not applicable; `UNKNOWN` = not measured.

| Screen | Default | Loading | Error | Empty | Success | Focus |
| --- | --- | --- | --- | --- | --- | --- |
| Gate | DONE | N/A — no fetch | N/A | N/A | Selected card | Heading/card focus |
| Introduction | DONE | N/A | N/A | N/A | Course stats/outcomes | Hero heading |
| Học | DONE | SHARED status | SHARED retry | SPEC — validator prevents empty | 10 fact cards/topic | Study title |
| Flashcard | DONE | SHARED status | SHARED retry | DONE `deckEmpty` | Flipped back | Card/control |
| Setup | DONE | SHARED bank status | DONE setup error/retry | DONE no-pool toast | Ready/start enabled | Practice heading |
| Quiz | DONE | SHARED pre-launch | SHARED setup error | DONE no-pool toast | Answer feedback | Question/next button |
| Result | DONE | N/A | N/A | DONE misses hidden | Score/review | Result panel |

## Before ↔ after

| Screen | Before web | After web | Evidence |
| --- | --- | --- | --- |
| Gate | 4 cards | 5 cards, Môn 05 | smoke gate |
| Introduction | No web hero | Web summary, 100 anchors, 10 topics, 3.000 cards/items | smoke intro |
| Học | No web facts | Topic facts with explanation/scenario/source | smoke study |
| Flashcard | No web deck | 3.000 cards; front/back flip | smoke cards/cards-back |
| Setup | No web modules | web1/web2, 1.500 items each | smoke setup |
| Quiz | No web questions | 30-question round with four options | smoke quiz |
| Result | No web result | Completed round, score and review | smoke result |

## Motion, responsive and WCAG 2.2 AA

| Requirement | Implementation / evidence | Status |
| --- | --- | --- |
| Motion | `--dur: 120ms` [E1]; `prefers-reduced-motion` override [E1] | DONE |
| Responsive | Gate 5 columns desktop; existing 2/1-column breakpoints; smoke widths 320–1440px | DONE at tested widths |
| Keyboard | Existing quiz/card keyboard handlers; mobile menu physical-click smoke | DONE at tested flows |
| axe-core | 0 violations at 16 audited screen/viewport combinations | PASS for tested screens only |
| Screen reader / real device | [UNKNOWN: no manual screen-reader or real-device test] | OPEN |
| Full WCAG2.2 AA | [UNKNOWN: automated smoke is not full conformance] | OPEN |

**7B exit gate:** 7A preceded this file; tokens, component hierarchy, seven screens × six states, before/after and limitations are documented — **PASS with open validation items**.
