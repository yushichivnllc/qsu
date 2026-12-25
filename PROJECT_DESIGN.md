# Ôn Phòng — product and design notes

## Product scope

A static Vietnamese study app with seven courses. Each course has an introduction and three modes: **Học** (read by topic), **Flashcard** (3,000 cards) and **Trắc nghiệm** (multiple-choice rounds).

- **Mạng máy tính tổng (môn 01):** 10 chủ đề network fundamentals, services, security and troubleshooting.
- **GDQP-AN (môn 02):** Học phần I — Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam; Học phần II — Công tác quốc phòng và an ninh.
- **Nguyên lý hệ điều hành (môn 03):** 10 chủ đề processes, threads, scheduling, memory, file systems, I/O, security, distributed/real-time systems, virtualization and kernel architecture.
- **Cơ sở dữ liệu (môn 04):** 10 chủ đề relational model, ER design, normalization, SQL, transactions, recovery, indexing, security, distributed databases and NoSQL.
- **Cơ sở lập trình web (môn 05):** 10 chủ đề web/HTTP, HTML, CSS, JavaScript, DOM, fetch, accessibility, performance and security.
- **Đồ họa máy tính (môn 06):** 10 chủ đề digital images, colour, scan conversion, 2D/3D transforms, clipping, projection, curves, visibility, shading, the GPU pipeline and ray tracing.
- **Phần mềm nguồn mở (môn 07):** 10 chủ đề open source concepts and history, distributions, copyright and copyleft, common licences, licences in practice, community and governance, business models, adoption in organisations, and Git and collaboration tools.

The initial screen is a mandatory course gate. Neither the gate nor the introduction fetches course data. Học reads the course's `facts.tsv`; Flashcard and Trắc nghiệm read its `ques.md`. A quiz round never repeats a question ID, reveals one answer at a time, and shows an explanation and source. Progress and aggregate statistics are stored locally and never block a screen.

## Course folders

`courses/<id>/` holds `course.js` (introduction, modules, topic map, validation settings), `facts.tsv` (editable source) and `ques.md` (generated bank), for `network`, `gdqp`, `os`, `db` and `web`. `course.js` is a plain script in the browser and a CommonJS module in Node, so the app needs no build step. The gate cards, quiz module cards and accent colours are still written in `index.html` and the stylesheet.

## Content model and transparent count

`courses/gdqp/facts.tsv` contains 476 study anchors: the **10 draft topics** of HP I and the **7 lessons** of HP II (TT 05/2020), where each HP II anchor is one line of `docs/sources/gdqp-hp2-de-cuong.md`. `scripts/build_question_bank.py` expands each anchor into 20 forms, producing 9,520 Markdown items in `courses/gdqp/ques.md`:

- 4 × Ghi nhớ
- 4 × Nhận diện
- 4 × Đảo chiều
- 4 × Liên hệ tình huống
- 4 × Ghép nối

HP I has 180 anchors/3,600 items; HP II has 296 anchors/5,920 items. The bank explicitly says these are variants, not 9,520 independent facts. Distractors come from the same topic, except rows listed in `CONFUSABLE_LABELS`, whose answers could both be right. The sampler chooses distinct anchors first and only uses another form from an anchor when the selected pool requires it.

`courses/network/facts.tsv` and `scripts/build_network_question_bank.py` produce the separate **3,000-item network bank**: 100 anchors × 30 forms, with exactly **200 Dễ, 800 Trung bình and 2.000 Nâng cao**. Each topic has 300 items (20/80/200), and each anchor has 2 easy, 8 medium and 20 advanced forms. Every network item has four options, a key, a detailed explanation and a reference; its source status is `study`. These are variants of 100 study anchors, not 3,000 independent facts.

`courses/os/facts.tsv` and `scripts/build_os_question_bank.py` produce the separate **6,000-item Operating Systems bank**: 200 anchors × 30 forms, with exactly **400 Dễ, 2.000 Trung bình and 3.600 Khó**. Each of 10 topics has 20 anchors and 600 items (40/200/360); os1 and os2 each contain 3,000 items. Each anchor has 2 easy, 10 medium and 18 hard forms, and each question family has 1,200 items. Every OS item has four options, a key, a detailed explanation and a reference; its source status is `study`. These are variants of 200 study anchors, not 6,000 independent facts.

The Database bank uses the same seven-column source pattern: [`courses/db/facts.tsv`](courses/db/facts.tsv) and [`scripts/build_db_question_bank.py`](scripts/build_db_question_bank.py) produce **3,000 items** from **100 anchors × 30 forms**. It has **10 topics**, two modules of **1,500 items** each, **200 Dễ + 800 Trung bình + 2.000 Nâng cao**, and five families of **600 items** each. These are variants, not 3,000 independent facts; academic review is still required before official use.

The Web bank uses the same pattern: [`courses/web/facts.tsv`](courses/web/facts.tsv) and [`scripts/build_web_question_bank.py`](scripts/build_web_question_bank.py) produce **3,000 items** from **100 anchors × 30 forms**, with **10 topics**, two modules of **1,500 items** each, **200 Dễ + 800 Trung bình + 2.000 Nâng cao**, and five families of **600 items** each. These are variants, not 3,000 independent facts; academic and security review is still required before official use.

The Computer Graphics bank uses the same shape: [`courses/cg/facts.tsv`](courses/cg/facts.tsv) and [`scripts/build_cg_question_bank.py`](scripts/build_cg_question_bank.py) produce **3,000 items** from **100 anchors × 30 forms**. Its generator is stricter about guessing: options are close in length, the stem never names only the key, and overlapping concepts never share a question. Reuse these rules when another bank is rebuilt.

Each GDQP anchor has a reference and a status: `draft`, `law`, `review`, `practice`, or `syllabus` (a line of the HP II study outline); network, OS, Database, Web and Computer Graphics anchors use `study`. The status is rendered in Markdown and summarized in the quiz. Generators validate structure and reproducibility, not academic truth. See `docs/CONTENT_AUDIT.md` for the GDQP reverse audit and remaining instructor review; network, OS, Database and Web content still need normal textbook/technical and security review before official use.

## Flashcard deck

The deck is built in the browser from the course bank: 3,000 distinct questions. Network, Database, Web and Computer Graphics banks contain 100 × 30 forms; GDQP contains 476 × 20 forms and OS contains 200 × 30 forms, with each deck sampling the larger bank where needed. Round 1 asks about every anchor once, mixing the five question types; each later round asks every anchor again in another form. When 3,000 is not a multiple of the anchor count, the last round is short and spread over all topics. They are variants, not 3,000 independent facts.

## Curriculum and freshness rule

HP I follows the **MOET draft published for consultation in November 2026**:

- HP I: 10 topics, 48 hours = 38 theory hours (including 3 hours of examination) + 10 discussion hours.
- College/university draft total: 177 hours; one hour is 50 minutes.

HP II follows the **7 lessons of TT 05/2020/TT-BGDĐT** (30 periods = 22 theory + 8 discussion), with content from the study outline transcribed in `docs/sources/gdqp-hp2-de-cuong.md`. The draft's own HP II (33 hours) is not used.

The draft is not an effective replacement for TT05/2020 or a school's assigned syllabus, and the outline can cite replaced decrees. HP I research snapshot: 18 December 2026 UTC; no final replacement was confirmed in the reviewed sources, which is not proof that none exists. Check the final official instrument and the institution's outline before official use. Full sources are in `docs/RESEARCH_NOTES.md`.

## User journey

1. See the required course gate first: Mạng máy tính tổng (môn 01), GDQP-AN (môn 02), Nguyên lý hệ điều hành (môn 03), Cơ sở dữ liệu (môn 04), Cơ sở lập trình web (môn 05) or Đồ họa máy tính (môn 06). On wide screens the gate keeps five columns; a sixth card starts a second row whose empty cells show the grid pattern. Every other screen is hidden and no data is requested.
2. Choose a course to read its introduction: size, what you will learn, topic map, source note and the three modes. **Đổi môn** returns to the gate.
3. **Học:** pick a topic, read its anchors, mark it as studied, then jump to that topic's flashcards or quiz.
4. **Flashcard:** answer, flip, mark as known or not; filter by module or topic, show only unknown cards, shuffle, or reset.
5. **Trắc nghiệm:** pick a module or topic and 30, 50, 60 or 100 questions; answer each once (or skip) and see a text-labelled result with explanation and source.
6. Review the round: wrong and skipped questions, replay only those, start a new round, or return to setup. Browser Back moves between screens and an unfinished round can be resumed.

## One unified theme

- **Lưới pixel (pixel grid):** black canvas, 1px-grid poster cells, blocky inline-SVG pixel art, dot-matrix marks and 0-radius components. One accent per subject: lime (Network), violet (GDQP-AN), yellow (OS), cyan (Database), orange (Web). Handjet for display, Be Vietnam Pro for text, both self-hosted. Correct/wrong states use colour, border style and a text label. Tokens and component specs: `audit/07B_DESIGN_SYSTEM.md`. No new style image was attached in this session; the existing repository theme is retained and the Database cyan and Web orange accents are recorded assumptions.

The single structural stylesheet is `styles/sky-study-poster.css`. It retains semantic controls, visible focus, text labels for answer states, responsive rules, and reduced-motion support.

## State model

`gate → course introduction → Học | Flashcard | setup → active question → feedback → next question → result`

Important invariants:

- The initial state has no active course and no data request. No mode can open until a course is explicitly selected.
- Each course has an isolated folder, cache, topic/module map and saved progress; switching courses never mixes content.
- Data loading and storage are fallible. A failed request shows a recoverable error and retry action; storage never blocks a screen.
- A topic must resolve to a non-empty bank pool before launch.
- A question locks after one selection. Score increments at most once; skip increments separately.
- Session size is bounded by distinct Markdown question items in the chosen pool; no duplicate question IDs occur in one session.
- Progress uses a non-zero denominator and reaches 100% on completion.
- Each screen moves focus to its heading; flashcard controls return focus to the card after a tap, so Space keeps flipping.
- Focus moves to the question at launch and subsequent questions, and to the next-question button after answering; reduced-motion settings are honored.
- Replaying missed questions never changes saved statistics. Back/Forward only switch screens (one history entry per screen); in-page links add no history entries. A round lives in memory and is lost on reload.
- The document keeps the fixed `data-theme="poster"` implementation identifier for compatibility; the visual theme is the pixel grid. No layout preference is read or written; only optional study statistics use local storage.

## Reverse failure analysis

| Failure mode | Prevention and recovery |
|---|---|
| Study content appears before a course is chosen | Keep the gate as the only initial main section; `openScreen()` sends a visitor without a course back to it. |
| Course content is mixed | Keep one folder per course, explicit subject validation, and per-course caches, pools and storage keys. |
| Học drifts from the bank | Both come from the same `facts.tsv`; `parseFacts` checks columns, topics and the anchor count, and generator `--check` keeps `ques.md` in step. |
| Markdown drifts from the UI parser | Keep field labels stable; run all six generator `--check` commands; show a recoverable load error. |
| Bank count is mistaken for independent facts | Show each bank's anchor/form model in README, bank header, UI notes and research notes. |
| Stale curriculum is treated as current | Keep dated source notes and `draft` status; verify the final publication before changing the map. |
| A multiple-choice item has two plausible keys | Apply the reverse audit in `docs/CONTENT_AUDIT.md`; narrow the stem, use explicit pairs, improve distractors, or remove the item. |
| Individual topic has fewer anchors than round size | Sample one per anchor first; fill with unique alternative forms only afterwards. |
| One theme becomes inconsistent across screens | Share the same tokens and component rules across setup, quiz and result; keep text/focus/status colors independent of decorative color. |
| Local storage is malformed or unavailable | Catch parse and write errors; keep counters optional. |
| Mobile/keyboard access is lost | Semantic buttons, `aria-pressed`, visible focus, reduced motion and 360px rules; use the menu/topic picker for navigation. |

## Acceptance checklist

- GDQP: exactly 9,520 valid Markdown items, 3,600 HP I and 5,920 HP II; all 17 topics represented; 476 anchors × 20 forms.
- Network: exactly 3,000 valid Markdown items, 1,500 per network module; all 10 topics represented; 100 anchors × 30 forms; exactly 200 Dễ, 800 Trung bình and 2.000 Nâng cao.
- OS: exactly 6,000 valid Markdown items, 3,000 per OS module; all 10 topics represented; 200 anchors × 30 forms; exactly 400 Dễ, 2.000 Trung bình and 3.600 Khó.
- Database: exactly 3,000 valid Markdown items, 1,500 per DB module; all 10 topics represented; 100 anchors × 30 forms; exactly 200 Dễ, 800 Trung bình and 2.000 Nâng cao.
- Web: exactly 3,000 valid Markdown items, 1,500 per Web module; all 10 topics represented; 100 anchors × 30 forms; exactly 200 Dễ, 800 Trung bình and 2.000 Nâng cao.
- Computer Graphics: exactly 3,000 valid Markdown items, 1,500 per module; all 10 topics represented; 100 anchors × 30 forms; exactly 200 Dễ, 800 Trung bình and 2.000 Nâng cao; picking the longest option scores at most 35% in every question family.
- Every question in all six banks has four unique options, one letter key, an explanation, a source and a source status; network, OS, Database, Web and Computer Graphics explanations meet the detailed-explanation check.
- The initial gate hides all study content and makes no data request; a course loads only its own files.
- Every course has an introduction and the three modes; its flashcard deck has 3,000 distinct cards and covers every anchor in each round.
- Setup, topic search/filter, answer/skip/result/retry, studied-topic and known-card flows work without a theme picker.
- No horizontal overflow at 320, 360, 390, 768 or 1440px; the course CTA fits within a 1440×900 first viewport and shorter laptop viewports such as 1280×720 and 1366×768, while contrast and keyboard focus remain clear in the unified theme.
- `node --check app.js`, `node --test tests/app.test.js`, Python unittest discovery, and all six generator `--check` commands pass.
- Remaining academic/legal/technical review is disclosed rather than hidden.

## V4 Web workflow record

Current Web-course phase deliverables are [`00_EXEC_SUMMARY.md`](00_EXEC_SUMMARY.md) through [`11_DECISION_LOG.md`](11_DECISION_LOG.md), with [`ASSUMPTION_LOG.md`](ASSUMPTION_LOG.md) and [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md). The earlier numbered DB-phase documents remain historical records.
