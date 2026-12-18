# Ôn Phòng — product and design notes

## Product scope

A static Vietnamese study app for the two requested GDQP-AN modules:

- **Học phần I:** Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam.
- **Học phần II:** Công tác quốc phòng và an ninh.

The browser reads Markdown, filters by module/topic, assembles a round without repeating question IDs, reveals one answer at a time, and shows an explanation and source. Optional aggregate statistics are stored locally and never block the result screen.

## Content model and transparent count

`src/facts.tsv` contains 300 study anchors across the selected **10+7 draft topics**. `scripts/build_question_bank.py` expands each anchor into 20 forms, producing 6,000 Markdown items in `src/ques.md`:

- 4 × Ghi nhớ
- 4 × Nhận diện
- 4 × Đảo chiều
- 4 × Liên hệ tình huống
- 4 × Ghép nối

HP I has 180 anchors/3,600 items; HP II has 120 anchors/2,400 items. The bank explicitly says these are variants, not 6,000 independent facts. The sampler chooses distinct anchors first and only uses another form from an anchor when the selected pool requires it.

Each anchor has a reference and a status: `draft`, `law`, `review`, or `practice`. The status is rendered in Markdown and summarized in the quiz. The generator validates structure and reproducibility, not academic truth. See `docs/CONTENT_AUDIT.md` for the reverse audit and remaining instructor review.

## Curriculum and freshness rule

The selected baseline is the **MOET draft published for consultation in November 2026**:

- HP I: 10 topics, 48 hours = 38 theory hours (including 3 hours of examination) + 10 discussion hours.
- HP II: 7 topics, 33 hours = 25 theory hours (including 3 hours of examination) + 8 discussion hours.
- College/university draft total: 177 hours; one hour is 50 minutes.

This is a draft, not an effective replacement for TT05/2020 or a school's assigned syllabus. Research snapshot: 18 December 2026 UTC. No final replacement was confirmed in the reviewed sources; that is not proof that none exists. Check the final official instrument and the institution's outline before official use. Full sources are in `docs/RESEARCH_NOTES.md`.

## User journey

1. See an airy cyan graph-paper poster with an oversized headline, original 3D study art and a search-style CTA; the draft-source warning sits directly below it.
2. Pick both modules, HP I, or HP II; optionally open the 17-topic browser and search/filter it.
3. Choose 30, 50, 60, or 100 questions. Topic pools draw variants if the requested round exceeds the number of anchors.
4. Answer each question once, see a text-labelled correct/incorrect state plus explanation and source, or skip.
5. Review the result, replay the current selection, or return to setup.
6. Open **Giao diện** and switch among `sky`, `editorial`, and `focus`; the choice persists locally.

## Three layout systems

- **`sky` / Poster:** cyan graph paper, oversized dark type, original dimensional book/paper art, a search-style CTA, spacious module cards and a quiz sidebar. Only broad visual cues are adapted; the reference logo, Chinese wording and exact characters are not copied.
- **`editorial` / Bài học:** pink–cyan magazine rows with horizontal module cards on desktop, two-column answers and a quiz sidebar; compact cards remain usable on mobile.
- **`focus` / Tập trung:** compact blue worksheet, larger question text, single-column answers, no hero art or quiz sidebar, and compact cards on mobile.

These are independent structural rules in `styles/sky-study-poster.css`, not three color palettes. Only that stylesheet is loaded. All layouts retain semantic controls, visible focus, text labels for answer states, responsive rules, and reduced-motion support.

## State model

`bank load → setup → active question → feedback → next question → result`

Important invariants:

- Bank loading and storage are fallible. A failed request shows a recoverable error and retry action; storage never blocks the result screen.
- A topic must resolve to a non-empty bank pool before launch.
- A question locks after one selection. Score increments at most once; skip increments separately.
- Session size is bounded by distinct Markdown question items in the chosen pool; no duplicate question IDs occur in one session.
- Progress uses a non-zero denominator and reaches 100% on completion.
- Focus moves to the question at launch and subsequent questions; reduced-motion settings are honored.
- Layout choice is applied to `document.documentElement.dataset.layout` and saved with `try/catch`.

## Reverse failure analysis

| Failure mode | Prevention and recovery |
|---|---|
| Markdown drifts from the UI parser | Keep field labels stable; run `python3 scripts/build_question_bank.py --check`; show a recoverable load error. |
| Bank count is mistaken for independent facts | Show 300 anchors × 20 forms in README, bank header, UI notes, and research notes. |
| Stale curriculum is treated as current | Keep dated source notes and `draft` status; verify the final publication before changing the map. |
| A multiple-choice item has two plausible keys | Apply the reverse audit in `docs/CONTENT_AUDIT.md`; narrow the stem, use explicit pairs, improve distractors, or remove the item. |
| Individual topic has fewer anchors than round size | Sample one per anchor first; fill with unique alternative forms only afterwards. |
| Three layouts create inconsistent contrast | Centralize layout variables; keep text/focus/status colors and labels independent of decorative color. |
| Local storage is malformed or unavailable | Catch parse and write errors; keep counters optional. |
| Mobile/keyboard access is lost | Semantic buttons, `aria-pressed`, dialog, visible focus, reduced motion and 360px rules. |

## Acceptance checklist

- Exactly 6,000 valid Markdown items, 3,600 HP I and 2,400 HP II; all 17 topics represented.
- Exactly 300 source anchors, 20 items per anchor, five balanced question types.
- Every question has four unique options, one letter key, an explanation, a source and a source status.
- App setup, topic search/filter, layout switch, answer/skip/result/retry flows work.
- No horizontal overflow at 320, 360, 768 or 1440px; contrast and keyboard focus remain clear in all three layouts.
- `node --check app.js`, `node --test tests/app.test.js`, Python unittest discovery, and `python3 scripts/build_question_bank.py --check` pass.
- Remaining academic/legal review is disclosed rather than hidden.
