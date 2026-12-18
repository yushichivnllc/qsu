# Ôn Phòng — product and design notes

## Product scope

A static Vietnamese study app for the two GDQP-AN modules requested:

- **Học phần I:** Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam (11 lessons).
- **Học phần II:** Công tác quốc phòng và an ninh (7 lessons).

The browser reads the question bank from Markdown, filters by module/topic, assembles a session, reveals an explanation after one answer, tracks progress, and saves optional aggregate statistics locally.

## Content model and transparent count

`src/facts.tsv` contains 300 concise source anchors across all 18 lessons. `scripts/build_question_bank.py` turns each anchor into 20 assessment forms, generating 6,000 Markdown items in `src/ques.md`:

- 4 × Ghi nhớ
- 4 × Nhận diện
- 4 × Đảo chiều
- 4 × Liên hệ tình huống
- 4 × Ghép nối

The Markdown and README state that 6,000 is an item/variant count, not 6,000 independent factual claims. The app's sampler chooses distinct source anchors before drawing a second variant from an anchor. A topic-only session can contain more questions than unique anchors, so it can revisit an anchor with another variant while never repeating the same question ID inside the round.

The generator and checker validate IDs/counts, module/lesson mapping, 4 unique options, answer keys, explanations, references, anchor groups, and question-form distribution. Those checks establish format and bookkeeping only; they cannot independently certify doctrinal, historical, or legal truth. Course-specific facts should be checked against an instructor's assigned material and official current texts.

## Curriculum and freshness rule

The base curriculum map is the higher-education program under **Thông tư 05/2020/TT-BGDĐT**: HP I has 11 listed contents and 45 periods; HP II has 7 contents and 30 periods. The November 2026 MOET publication found during research is a draft for consultation, not treated as an effective replacement. Check for a final instrument before updating the app's baseline. Full source and currency notes are in `docs/RESEARCH_NOTES.md`.

## User journey

1. See a spring-poster hero with oversized dark lettering, a custom clay-style study-garden scene, bright mint/coral/sunshine accents, and clear quick-start cards.
2. Pick both modules, HP I, or HP II; optionally pick one lesson or search the lesson map.
3. Choose 30, 50, 60, or 100 questions. Topic pools draw variants if the requested session exceeds the number of unique anchors.
4. Answer each question once, see a visual state plus text explanation, or skip.
5. Review the result, replay the current selection, or return to setup.
6. Open Settings at any time to switch among Mint dịu mát, Hồng hoa, and Lime nắng nhẹ. Theme choice persists locally.

## Visual direction from the latest supplied image

The current reference is a cheerful spring-outing poster: pale mint paper, a huge condensed ink headline, a small lower-left title block, saturated green curves and leaves, and a tactile clay character standing on a textured grass island among a few friendly objects. Translate that energy into a Vietnamese study poster—not a marketplace UI—with an original bookmark mascot, book, globe, leaf-marked shield, flashcards, and grass. Leave quiet space for the headline, use a handful of coral/yellow label stickers, and keep the composition asymmetric and lively. Avoid glassmorphism, generic floating dashboard cards, excessive gradients, or adding decorative copy that competes with the learning actions.

The landing hero artwork is locally bundled at `assets/hero-study-garden.png`. Under it, retain three direct paths for Học phần I, Học phần II, and mixed practice. The three theme settings are Mint dịu mát, Hồng hoa, and Lime nắng nhẹ. Keep interaction states, quiz answer feedback, focus visibility, reduced motion, and readable contrast intact. The question bank, parser, lesson coverage, and practice flows are unchanged by the visual refresh; the design layer is `styles/spring-study-poster.css`.


## State model

`bank load → setup → active question → feedback → next question → result`

Important invariants:

- Bank loading and storage are fallible. A failed request shows an error and retry action; storage never blocks the result screen.
- A topic must resolve to a non-empty bank pool before launch.
- A question locks after one selection. Score increments at most once; skip increments separately.
- Session size is bounded by distinct Markdown question items in the chosen pool; no duplicate question IDs occur in one session.
- Progress uses a non-zero denominator and reaches 100% on completion.
- Focus moves to the question at launch and subsequent questions; reduced-motion settings are honored.

## Reverse failure analysis

| Failure mode | Prevention and recovery |
|---|---|
| Markdown drifts from the UI parser | Keep field labels stable; run `python3 scripts/build_question_bank.py --check`; show a recoverable load error. |
| Bank count is mistaken for independent facts | Show 300 anchors ×20 forms in the README, bank header, and research notes. |
| Stale curriculum is treated as current | Keep dated source notes; distinguish a draft from an effective instrument; verify the final publication before changing the map. |
| A multiple-choice item has two plausible keys | Apply the reverse audit in `docs/RESEARCH_NOTES.md`; narrow the stem, improve distractors, or remove the item. |
| Individual topic has fewer anchors than round size | Sample one per anchor first; fill with unique alternative forms only afterwards. |
| Three themes create inconsistent contrast | Theme variables are centralized; text/focus/status use independent semantic colors and labels. |
| Local storage is malformed or unavailable | Catch parse and write errors; keep counters optional. |
| Mobile/keyboard access is lost | Semantic buttons, `aria-pressed`, a dialog, visible focus, reduced motion and 360px checks. |

## Acceptance checklist

- Exactly 6,000 valid Markdown items, 3,600 HP I and 2,400 HP II; all 18 lessons represented.
- Exactly 300 source anchors, 20 items per anchor, five balanced question types.
- Every question has four unique options, one letter key, an explanation and a source note.
- App setup, topic search/filter, theme switch, answer/skip/result/retry flows work.
- No horizontal overflow at 360px; contrast and keyboard focus remain clear in all three themes.
- `node --check app.js` and `python3 scripts/build_question_bank.py --check` pass.
