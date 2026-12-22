# Ôn Phòng — product and design notes

## Product scope

A static Vietnamese study app with three selectable subjects:

- **Mạng máy tính tổng (môn 01):** 10 chủ đề network fundamentals, services, security and troubleshooting.
- **GDQP-AN (môn 02):** Học phần I — Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam; Học phần II — Công tác quốc phòng và an ninh.
- **Nguyên lý hệ điều hành (môn 03):** 10 chủ đề processes, threads, scheduling, memory, file systems, I/O, security, distributed/real-time systems, virtualization and kernel architecture.

The initial screen is a mandatory subject gate. The browser does not fetch or reveal a bank until the learner selects a subject. After selection it reads only that subject's Markdown, filters by module/topic, assembles a round without repeating question IDs, reveals one answer at a time, and shows an explanation and source. Optional aggregate statistics are stored locally and never block the result screen.

## Content model and transparent count

`src/facts.tsv` contains 300 study anchors across the selected **10+7 draft topics**. `scripts/build_question_bank.py` expands each anchor into 20 forms, producing 6,000 Markdown items in `src/ques.md`:

- 4 × Ghi nhớ
- 4 × Nhận diện
- 4 × Đảo chiều
- 4 × Liên hệ tình huống
- 4 × Ghép nối

HP I has 180 anchors/3,600 items; HP II has 120 anchors/2,400 items. The bank explicitly says these are variants, not 6,000 independent facts. The sampler chooses distinct anchors first and only uses another form from an anchor when the selected pool requires it.

`src/network-facts.tsv` and `scripts/build_network_question_bank.py` produce the separate **3,000-item network bank**: 100 anchors × 30 forms, with exactly **200 Dễ, 800 Trung bình and 2.000 Nâng cao**. Each topic has 300 items (20/80/200), and each anchor has 2 easy, 8 medium and 20 advanced forms. Every network item has four options, a key, a detailed explanation and a reference; its source status is `study`. These are variants of 100 study anchors, not 3,000 independent facts.

`src/os-facts.tsv` and `scripts/build_os_question_bank.py` produce the separate **6,000-item Operating Systems bank**: 200 anchors × 30 forms, with exactly **400 Dễ, 2.000 Trung bình and 3.600 Khó**. Each of 10 topics has 20 anchors and 600 items (40/200/360); os1 and os2 each contain 3,000 items. Each anchor has 2 easy, 10 medium and 18 hard forms, and each question family has 1,200 items. Every OS item has four options, a key, a detailed explanation and a reference; its source status is `study`. These are variants of 200 study anchors, not 6,000 independent facts.

Each GDQP anchor has a reference and a status: `draft`, `law`, `review`, or `practice`; network and OS anchors use `study`. The status is rendered in Markdown and summarized in the quiz. Generators validate structure and reproducibility, not academic truth. See `docs/CONTENT_AUDIT.md` for the GDQP reverse audit and remaining instructor review; network and OS content still need normal textbook/technical review before official use.

## Curriculum and freshness rule

The selected baseline is the **MOET draft published for consultation in November 2026**:

- HP I: 10 topics, 48 hours = 38 theory hours (including 3 hours of examination) + 10 discussion hours.
- HP II: 7 topics, 33 hours = 25 theory hours (including 3 hours of examination) + 8 discussion hours.
- College/university draft total: 177 hours; one hour is 50 minutes.

This is a draft, not an effective replacement for TT05/2020 or a school's assigned syllabus. Research snapshot: 18 December 2026 UTC. No final replacement was confirmed in the reviewed sources; that is not proof that none exists. Check the final official instrument and the institution's outline before official use. Full sources are in `docs/RESEARCH_NOTES.md`.

## User journey

1. See the required subject gate first: Mạng máy tính tổng (môn 01), GDQP-AN (môn 02) or Nguyên lý hệ điều hành (môn 03). Hero, source note, practice, topic browser and quiz are hidden, and no bank request is made.
2. Choose a subject. Only then show the study screens and load that subject's bank; use **Đổi môn** to return to the gate.
3. Pick both modules, HP I, HP II, or the two network/OS modules as applicable; optionally open the subject's topic browser and search/filter it.
4. Choose 30, 50, 60, or 100 questions. Topic pools draw variants if the requested round exceeds the number of anchors.
5. Answer each question once, see a text-labelled correct/incorrect state plus explanation and source, or skip.
6. Review the result: wrong and skipped questions with their explanations, replay only those, start a new round, or return to setup. Browser Back moves between screens and an unfinished round can be resumed. The same theme is used throughout; there is no theme switch or saved layout preference.

## One unified theme

- **Lưới pixel (pixel grid):** black canvas, 1px-grid poster cells, blocky inline-SVG pixel art, dot-matrix marks and 0-radius components. One accent per subject: lime (Network), violet (GDQP-AN), yellow (OS). Handjet for display, Be Vietnam Pro for text, both self-hosted. Correct/wrong states use colour, border style and a text label. Tokens and component specs: `audit/07B_DESIGN_SYSTEM.md`. Only abstract features of the reference image are adapted; its logo, wording and identity are not copied.

The single structural stylesheet is `styles/sky-study-poster.css`. It retains semantic controls, visible focus, text labels for answer states, responsive rules, and reduced-motion support.

## State model

`subject choice → bank load → setup → active question → feedback → next question → result`

Important invariants:

- The initial state has no active subject and no bank request. Practice content cannot launch until a subject is explicitly selected.
- Each subject has an isolated bank/cache and its own topic/module map; switching subjects never mixes question pools.
- Bank loading and storage are fallible. A failed request shows a recoverable error and retry action; storage never blocks the result screen.
- A topic must resolve to a non-empty bank pool before launch.
- A question locks after one selection. Score increments at most once; skip increments separately.
- Session size is bounded by distinct Markdown question items in the chosen pool; no duplicate question IDs occur in one session.
- Progress uses a non-zero denominator and reaches 100% on completion.
- Focus moves to the question at launch and subsequent questions, and to the next-question button after answering; reduced-motion settings are honored.
- Replaying missed questions never changes saved statistics. Back/Forward only switch screens; in-page links add no history entries. A round lives in memory and is lost on reload.
- The document keeps the fixed `data-theme="poster"` implementation identifier for compatibility; the visual theme is the pixel grid. No layout preference is read or written; only optional study statistics use local storage.

## Reverse failure analysis

| Failure mode | Prevention and recovery |
|---|---|
| Study content appears before a subject is chosen | Keep the gate as the only initial main section; hide hero/source/practice/topics/quiz and call `initializeBank()` only from subject selection. |
| Subject banks are mixed | Keep separate Markdown files, parser subject inference/explicit subject validation, and per-subject cache/pools. |
| Markdown drifts from the UI parser | Keep field labels stable; run all three generator `--check` commands; show a recoverable load error. |
| Bank count is mistaken for independent facts | Show each bank's anchor/form model in README, bank header, UI notes and research notes. |
| Stale curriculum is treated as current | Keep dated source notes and `draft` status; verify the final publication before changing the map. |
| A multiple-choice item has two plausible keys | Apply the reverse audit in `docs/CONTENT_AUDIT.md`; narrow the stem, use explicit pairs, improve distractors, or remove the item. |
| Individual topic has fewer anchors than round size | Sample one per anchor first; fill with unique alternative forms only afterwards. |
| One theme becomes inconsistent across screens | Share the same tokens and component rules across setup, quiz and result; keep text/focus/status colors independent of decorative color. |
| Local storage is malformed or unavailable | Catch parse and write errors; keep counters optional. |
| Mobile/keyboard access is lost | Semantic buttons, `aria-pressed`, visible focus, reduced motion and 360px rules; use the menu/topic picker for navigation. |

## Acceptance checklist

- GDQP: exactly 6,000 valid Markdown items, 3,600 HP I and 2,400 HP II; all 17 topics represented; 300 anchors × 20 forms.
- Network: exactly 3,000 valid Markdown items, 1,500 per network module; all 10 topics represented; 100 anchors × 30 forms; exactly 200 Dễ, 800 Trung bình and 2.000 Nâng cao.
- OS: exactly 6,000 valid Markdown items, 3,000 per OS module; all 10 topics represented; 200 anchors × 30 forms; exactly 400 Dễ, 2.000 Trung bình and 3.600 Khó.
- Every question in all three banks has four unique options, one letter key, an explanation, a source and a source status; network and OS explanations meet the detailed-explanation check.
- The initial subject gate hides all study content and makes no bank request; selecting any subject loads only its own bank.
- App setup, topic search/filter, answer/skip/result/retry flows work without a theme picker.
- No horizontal overflow at 320, 360, 390, 768 or 1440px; the subject CTA fits within a 1440×900 first viewport and shorter laptop viewports such as 1280×720 and 1366×768, while contrast and keyboard focus remain clear in the unified theme.
- `node --check app.js`, `node --test tests/app.test.js`, Python unittest discovery, and all three generator `--check` commands pass.
- Remaining academic/legal/technical review is disclosed rather than hidden.
