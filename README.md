# Ôn Phòng — Học chắc, nhớ lâu

A static Vietnamese GDQP-AN study app for:

- **Học phần I — Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam**.
- **Học phần II — Công tác quốc phòng và an ninh**.

The app reads a local Markdown bank, filters by module/topic, samples a round without repeating a question ID, and shows an explanation plus a source after each answer. It has no external font or runtime dependency.

## Run locally

Serve the repository over HTTP so the browser can fetch `src/ques.md`:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open the preview served on port `8000`. The server must be reached through the preview/proxy URL, not by calling a backend from the browser.

## Question bank

[`src/ques.md`](src/ques.md) contains **6,000 Markdown multiple-choice variants**. Every item has four distinct options, a keyed answer, an explanation, a knowledge-anchor ID, a source-status label, and a reference.

The count model is deliberately explicit:

- **300 study anchors × 20 assessment forms = 6,000 items**.
- **HP I:** 180 anchors → 3,600 items across **10 topics**.
- **HP II:** 120 anchors → 2,400 items across **7 topics**.
- Five families, balanced at 1,200 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 6,000 independent facts**.

The editable source is [`src/facts.tsv`](src/facts.tsv), with seven tab-separated columns: topic, label, answer/study answer, explanation, application scenario, reference, and source status. Rebuild after editing it:

```sh
python3 scripts/build_question_bank.py
```

Validate the existing file without modifying it:

```sh
python3 scripts/build_question_bank.py --check
```

The check also rebuilds the expected Markdown in memory and verifies that the checked-in file matches the current source and generator.

## Curriculum status — read before using answers

The selected map is the **MOET draft published for consultation in November 2026**, not a representation that a final replacement is in force:

- HP I: **48 hours**, 10 listed topics = 38 theory hours (including 3 hours of examination) + 10 discussion hours; the topic rows total 45 hours.
- HP II: **33 hours**, 7 listed topics = 25 theory hours (including 3 hours of examination) + 8 discussion hours; the topic rows total 30 hours.
- College/university total in the draft: **177 hours**, with one hour defined as 50 minutes.

The draft PDF and thuyết minh are linked in [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md). A draft does not automatically replace **Thông tư 05/2020/TT-BGDĐT** or the syllabus assigned by a school. Research was performed on **18 December 2026 (UTC)**; no final replacement was confirmed in the sources reviewed, which is not proof that none exists. Check the final official instrument and the institution's current outline before using this bank for an official examination.

Each source anchor carries one of four statuses:

| Status | Meaning |
| --- | --- |
| `draft` | Draft structure/time allocation only; not effective law. |
| `law` | The cited official legal text was checked; recheck the consolidated version before publication. |
| `review` | Needs instructor/syllabus and subject-matter confirmation. |
| `practice` | General safety guidance, not a quotation of a legal clause. |

This distinction is intentional. The repository does **not** claim that all 300 anchors have been independently certified by a subject-matter expert. See [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) for the reverse audit and remaining review work.

## One unified poster theme

The app now has **one fixed theme**, not a theme or layout picker. The header's **Bắt đầu ôn** action leads directly to practice setup; there is no `Giao diện` dialog and no `onphong.layout` preference.

The unified **Poster** theme uses a cyan graph-paper canvas, a soft diagonal light wash, oversized deep-teal typography, a handwritten accent, original dimensional book/paper illustrations, yellow flower and pink butterfly details, a search-style CTA, spacious module cards and a quiz sidebar. The same visual language continues through the quiz and result screens.

Only `styles/sky-study-poster.css` is loaded by `index.html`; the other root CSS files are unreferenced experiments and must not be loaded together. The theme retains keyboard focus, text labels for correct/incorrect states, responsive rules, and `prefers-reduced-motion` support.

The supplied reference image informed the graph-paper grid, oversized dark typography, dimensional green books and floating papers, yellow flower, pink butterfly and search-like action bar. The app does not copy the reference's logo, Chinese wording, characters or brand identity; all bundled illustrations are original local artwork.

## Tests and checks

```sh
node --check app.js
node --test tests/app.test.js
python3 -m unittest discover -s tests -p 'test_*.py' -v
python3 scripts/build_question_bank.py --check
```

The tests cover the 6,000-item parse, 300×20 grouping, 10+7 map, draft hours, distinct options, source statuses, explicit application pairs, sampler uniqueness, malformed-input rejection, and the single fixed poster theme. A jsdom smoke test also passed bank loading, all 17 topic cards, answer/feedback, skip-to-result, failed-load recovery and retry. A headless Chromium pass covered the unified theme at 320, 360, 390, 768 and 1440px, local image loading and card geometry, horizontal overflow, answer feedback/source, keyboard navigation, topic search/selection and reduced motion. Structural validation is not proof of academic truth; the remaining content audit still requires subject-matter review.

## Reusable prompt and design notes

- [`docs/PROJECT_PROMPT.md`](docs/PROJECT_PROMPT.md) — reusable prompt for future research/design/content implementation.
- [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md) — source register, curriculum map, and currency notes.
- [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) — reverse quality analysis and known limitations.
- [`PROJECT_DESIGN.md`](PROJECT_DESIGN.md) — product/state/design notes.
