# Ôn Phòng — Học chắc, nhớ lâu

A static Vietnamese study app with eight courses:

- **Mạng máy tính tổng (môn 01)**: 10 chủ đề từ mô hình mạng, địa chỉ IP, định tuyến đến DNS, HTTP, bảo mật và khắc phục sự cố.
- **Giáo dục quốc phòng và an ninh (GDQP-AN, môn 02)**: Học phần I — Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam; Học phần II — Công tác quốc phòng và an ninh. Học phần I theo dự thảo chương trình 2026; Học phần II theo đề cương ôn tập (7 bài như TT 05/2020).
- **Nguyên lý hệ điều hành (môn 03)**: 10 chủ đề từ tiến trình, luồng, lập lịch CPU và bộ nhớ ảo đến file system, I/O, bảo mật, hệ phân tán, ảo hóa và kiến trúc kernel.
- **Cơ sở dữ liệu (môn 04)**: 10 chủ đề từ mô hình quan hệ, thiết kế ER, chuẩn hóa và SQL đến giao dịch, phục hồi, chỉ mục, bảo mật, CSDL phân tán và NoSQL.
- **Cơ sở lập trình web (môn 05)**: 10 chủ đề từ web/HTTP, HTML, CSS, JavaScript, DOM, fetch đến accessibility, hiệu năng và bảo mật.
- **Đồ họa máy tính (môn 06)**: 10 chủ đề từ ảnh số, màu sắc, thuật toán vẽ, biến đổi và xén hình 2D đến phép chiếu 3D, đường cong, khử mặt khuất, chiếu sáng, GPU và ray tracing.
- **Phần mềm nguồn mở (môn 07)**: 10 chủ đề từ khái niệm, lịch sử, các bản phân phối, giấy phép bản quyền và copyleft đến cộng đồng, mô hình kinh doanh, ứng dụng trong tổ chức và công cụ Git.
- **Nhập môn lập trình (môn 08)**: 10 chủ đề bằng C từ thuật toán, biến và kiểu dữ liệu đến toán tử, rẽ nhánh, vòng lặp, hàm, mảng, chuỗi, struct/con trỏ giới thiệu và thuật toán cơ bản; 6.000 câu trắc nghiệm với bộ flashcard 3.000 thẻ.

Choosing a course opens its introduction (what you will learn and the topic map) with three ways to study it:

| Mode | What it does | Data |
| --- | --- | --- |
| **Học** | One topic at a time: every knowledge anchor with its answer, explanation, scenario and source. Topics can be marked as studied. | `facts.tsv` |
| **Flashcard** | A deck of 3,000 cards per course: answer in your head, flip, mark as known. Filter by module or topic, show only unknown cards, shuffle. | `ques.md` |
| **Trắc nghiệm** | Rounds of 30, 50, 60 or 100 multiple-choice questions, sampled without repeating a question ID, with an explanation and a source after each answer. | `ques.md` |

The initial screen is the course gate. Neither the gate nor the introduction fetches course data; a mode loads only the chosen course's file when it needs it. Study progress is kept in the browser (`localStorage`). There is no external font or runtime dependency.

The 3,000 cards are question-bank variants, not 3,000 independent facts: the network, Database and Web banks contain 100 anchors × 30 forms, GDQP-AN contains 476 anchors × 20 forms, and OS and Introductory Programming each contain 200 anchors × 30 forms. Each 3,000-card deck goes through every anchor once before it asks any of them another way; the GDQP-AN, OS and Programming decks sample banks larger than the deck.

## One folder per course

```text
courses/
├── network/   course.js  facts.tsv  ques.md
├── gdqp/      course.js  facts.tsv  ques.md
├── os/        course.js  facts.tsv  ques.md
├── db/        course.js  facts.tsv  ques.md
├── web/       course.js  facts.tsv  ques.md
├── cg/        course.js  facts.tsv  ques.md
├── oss/       course.js  facts.tsv  ques.md
└── prog/      course.js  facts.tsv  ques.md
```

- `course.js` — introduction, modules, topic map and the settings the app validates against.
- `facts.tsv` — the editable source; Học shows it directly.
- `ques.md` — generated from `facts.tsv` by the scripts below. Do not edit it by hand.

A new folder is not picked up automatically: a new course also needs its id in `COURSE_IDS` in `app.js`, a script tag, a gate card and module cards in `index.html`, an accent colour in the stylesheet, and its own generator.

## Run locally

Serve the repository over HTTP so the browser can fetch the files under `courses/`:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open the preview served on port `8000`. The server must be reached through the preview/proxy URL, not by calling a backend from the browser.

## Question banks

### GDQP-AN

[`courses/gdqp/ques.md`](courses/gdqp/ques.md) contains **9,520 Markdown multiple-choice variants**. Every item has four distinct options, a keyed answer, an explanation, a knowledge-anchor ID, a source-status label, and a reference.

The count model is deliberately explicit:

- **476 study anchors × 20 assessment forms = 9,520 items**.
- **HP I:** 180 anchors → 3,600 items across **10 topics**.
- **HP II:** 296 anchors → 5,920 items across **7 lessons**, one anchor per line of the study outline transcribed in [`docs/sources/gdqp-hp2-de-cuong.md`](docs/sources/gdqp-hp2-de-cuong.md).
- Five families, balanced at 1,904 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- Rows whose answer could also fit another row's question are never offered as its distractors (`CONFUSABLE_LABELS` in the generator).
- These are variants of study anchors, **not 9,520 independent facts**.

The editable GDQP source is [`courses/gdqp/facts.tsv`](courses/gdqp/facts.tsv). Rebuild or validate it with:

```sh
python3 scripts/build_question_bank.py
python3 scripts/build_question_bank.py --check
```

### Mạng máy tính tổng

[`courses/network/ques.md`](courses/network/ques.md) contains **3,000 Markdown multiple-choice items**, with **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The network count model is also explicit:

- **100 study anchors × 30 assessment forms = 3,000 items**.
- Each of **10 topics** has 10 anchors and 300 items: 20 Dễ, 80 Trung bình and 200 Nâng cao per topic.
- Each anchor contributes 2 Dễ, 8 Trung bình and 20 Nâng cao forms.
- Five families are balanced at 600 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 3,000 independent facts**. The bank is compiled study material and should be checked against a textbook before official use.

The editable network source is [`courses/network/facts.tsv`](courses/network/facts.tsv), with seven tab-separated columns: topic, label, prompt, answer, three pipe-separated distractors, scenario and explanation. Rebuild or validate it with:

```sh
python3 scripts/build_network_question_bank.py
python3 scripts/build_network_question_bank.py --check
```

### Cơ sở dữ liệu

[`courses/db/ques.md`](courses/db/ques.md) contains **3,000 Markdown multiple-choice items**, with **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The Database count model is explicit:

- **100 study anchors × 30 assessment forms = 3,000 items**.
- **db1:** 50 anchors → 1,500 items across **5 topics**; **db2:** 50 anchors → 1,500 items across **5 topics**.
- Each of **10 topics** has 10 anchors and 300 items: 20 Dễ, 80 Trung bình and 200 Nâng cao per topic.
- Each anchor contributes 2 Dễ, 8 Trung bình and 20 Nâng cao forms.
- Five families are balanced at 600 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 3,000 independent facts**. The bank is compiled study material and should be checked against a textbook or instructor syllabus before official use.

The editable Database source is [`courses/db/facts.tsv`](courses/db/facts.tsv), with the same seven tab-separated columns as the network source. References use *Fundamentals of Database Systems*, *Database System Concepts*, *An Introduction to Database Systems*, ISO SQL, PostgreSQL/MySQL documentation, NIST and OWASP guidance as appropriate. Rebuild or validate it with:

```sh
python3 scripts/build_db_question_bank.py
python3 scripts/build_db_question_bank.py --check
```

### Cơ sở lập trình web

[`courses/web/ques.md`](courses/web/ques.md) contains **3,000 Markdown multiple-choice items**, with **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The Web count model is explicit:

- **100 study anchors × 30 assessment forms = 3,000 items**.
- **web1:** 50 anchors → 1,500 items across **5 topics**; **web2:** 50 anchors → 1,500 items across **5 topics**.
- Each of **10 topics** has 10 anchors and 300 items: 20 Dễ, 80 Trung bình and 200 Nâng cao per topic.
- Five families are balanced at 600 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 3,000 independent facts**. Academic and security review is still required before official use.

The editable Web source is [`courses/web/facts.tsv`](courses/web/facts.tsv), with the same seven tab-separated columns as the other course sources. References use MDN, WHATWG HTML, ECMA-262, RFC 9110, WCAG 2.2 and OWASP guidance as appropriate. Rebuild or validate it with:

```sh
python3 scripts/build_web_question_bank.py
python3 scripts/build_web_question_bank.py --check
```

### Đồ họa máy tính

[`courses/cg/ques.md`](courses/cg/ques.md) contains **3,000 Markdown multiple-choice items**, with **200 Dễ + 800 Trung bình + 2.000 Nâng cao**: **100 study anchors × 30 assessment forms**, **10 topics** of 300 items, two modules (**cg1**, **cg2**) of 1,500 items and five families of 600 items. These are variants of study anchors, **not 3,000 independent facts**; a lecturer should review them before official use.

Its generator adds rules the other banks do not have yet, so that a question cannot be answered from its wording alone:

- Wrong options are close in length to the answer (0.7–1.4×), and the answer may be the longest option in at most 35 of the 100 anchors.
- A stem never names only the correct option: *Liên hệ* items give the scenario without the concept, and *Ghép nối* items pair the same concept with four descriptions.
- Concepts that contain each other or fit the same scenario never compete in one question (`OVERLAPPING` and `CONFUSABLE` in the generator).

Always picking the longest option scores 24.0% here (random guessing: 25%), against 48–58% in the network, OS, Database and Web banks.

The editable source is [`courses/cg/facts.tsv`](courses/cg/facts.tsv), with the same seven tab-separated columns. References use ACM/IEEE CS2023, standard textbooks, the original papers and Khronos documentation; the links that were checked are in [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md). Rebuild or validate it with:

```sh
python3 scripts/build_cg_question_bank.py
python3 scripts/build_cg_question_bank.py --check
```

### Phần mềm nguồn mở

[`courses/oss/ques.md`](courses/oss/ques.md) holds **3,000 Markdown multiple-choice items** from **100 anchors × 30 forms**, in **10 topics** and two modules of 1,500 items, with **200 Dễ + 800 Trung bình + 2.000 Nâng cao** and five families of 600 items each: *Định nghĩa*, *Tình huống*, *So sánh*, *Chọn giấy phép*, *Vận dụng*. These are variants of 100 anchors, **not 3,000 independent facts**.

Its generator [`scripts/build_oss_question_bank.py`](scripts/build_oss_question_bank.py) goes one step further than the Computer Graphics one against guessing:

- Each anchor carries 3 to 6 wrong statements, of which **at least three are shorter than the answer and at least one is longer**. The file is a pool, not a question.
- The generator draws three wrong statements per question from that pool together with the answers of sibling anchors that cannot answer the question, and it chooses the trio so that the four options a learner sees are close in length.
- In one question out of four, counted separately for each family, the key is built as the one longest option; in the other three a wrong option is at least as long as the key. Both `longest` and `not longest` can therefore be asked from every anchor, and neither length gives the answer away.
- Counting shared words between the question and an option must not single the key out either, so the same draw prefers wrong options that talk about the same thing as the situation.
- A wrong option is refused when it is the answer written again with a word added or dropped; turning the answer around is a proper wrong option and is kept.
- The measured result on the checked-in bank: **24.3% of the 3,000 questions have the key as the unique longest option** — 25.0% for *Định nghĩa*, *So sánh* and *Vận dụng*, 23.7% for *Tình huống*, 23.0% for *Chọn giấy phép*. Random guessing scores 25%. The four existing banks score 48–58%, and Computer Graphics 24.0%.
- Run through the repository's own checker, a solver with no knowledge scores **21.7%** here, against 31.5% for Computer Graphics and 59–65% for network, OS, Database and Web. This is the first bank in the repository where guessing does no better than chance.
- The key falls on A 722, B 755, C 787 and D 736 times; the spread of the four option lengths inside one question has a median of 7 characters and a 90th percentile of 18.

```sh
python3 scripts/build_oss_question_bank.py
python3 scripts/build_oss_question_bank.py --check
python3 scripts/build_prog_question_bank.py --check
```

### Nguyên lý hệ điều hành

[`courses/os/ques.md`](courses/os/ques.md) contains **6,000 Markdown multiple-choice items**, with **400 Dễ + 2.000 Trung bình + 3.600 Khó**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The OS count model is explicit:

- **200 study anchors × 30 assessment forms = 6,000 items**.
- **os1:** 100 anchors → 3,000 items across **5 topics**; **os2:** 100 anchors → 3,000 items across **5 topics**.
- Each of **10 topics** has 20 anchors and 600 items: 40 Dễ, 200 Trung bình and 360 Khó per topic.
- Each anchor contributes 2 Dễ, 10 Trung bình and 18 Khó forms.
- Five families are balanced at 1,200 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 6,000 independent facts**. The bank is compiled study material and should be checked against a textbook before official use.

The editable OS source is [`courses/os/facts.tsv`](courses/os/facts.tsv), with the same seven tab-separated columns as the network source. References use *Operating System Concepts*, *Modern Operating Systems*, POSIX, platform documentation and NIST/OWASP guidance as appropriate. Rebuild or validate it with:

```sh
python3 scripts/build_os_question_bank.py
python3 scripts/build_os_question_bank.py --check
```

### Nhập môn lập trình

[`courses/prog/ques.md`](courses/prog/ques.md) contains **6,000 Markdown multiple-choice items**, with **400 Dễ + 2.000 Trung bình + 3.600 Khó**. The app's fixed 3,000-card flashcard deck samples this larger bank, so the course ships **3,000 flashcards and 6,000 quiz questions**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The Programming count model mirrors OS:

- **200 study anchors × 30 assessment forms = 6,000 items**.
- **prog1:** 100 anchors → 3,000 items across **5 topics**; **prog2:** 100 anchors → 3,000 items across **5 topics**.
- Each of **10 topics** has 20 anchors and 600 items: 40 Dễ, 200 Trung bình and 360 Khó per topic.
- Each anchor contributes 2 Dễ, 10 Trung bình and 18 Khó forms.
- Five families are balanced at 1,200 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 6,000 independent facts**. The eighth `code` column in `facts.tsv` is display-only for Học (C examples with a copy button) and is ignored by the generator, so the bank stays reproducible from the first seven columns.

The editable source is [`courses/prog/facts.tsv`](courses/prog/facts.tsv), with eight tab-separated columns: topic, label, prompt, answer, three pipe-separated distractors, scenario, explanation and code. References use *The C Programming Language* (Kernighan & Ritchie), the C standard (ISO/IEC 9899) and *Introduction to Algorithms*. Rebuild or validate it with:

```sh
python3 scripts/build_prog_question_bank.py
python3 scripts/build_prog_question_bank.py --check
```

All eight `--check` commands rebuild the expected Markdown in memory and verify that the checked-in file matches the current source and generator. The browser validator additionally checks subject-specific topic/module maps, anchor counts, question types and the network/OS/Database/Web/Computer Graphics/Introductory Programming difficulty totals.

## GDQP-AN curriculum status — read before using answers

The two modules come from different sources:

- **HP I** follows the **MOET draft published for consultation in November 2026**, not a representation that a final replacement is in force: **48 hours**, 10 listed topics = 38 theory hours (including 3 hours of examination) + 10 discussion hours; the topic rows total 45 hours.
- **HP II** follows the **7 lessons of Thông tư 05/2020/TT-BGDĐT** (30 periods = 22 theory + 8 discussion). Its content is the study outline the owner supplied as photos of a printed handout, which has printed errors (marked `[sic]` in the transcription) and at least one replaced decree (NĐ 15/2020, replaced by NĐ 174/2026 from 1 July 2026).
- The draft's college/university total is **177 hours**, with one hour defined as 50 minutes. Its own HP II (33 hours) is not used.

The draft PDF and thuyết minh are linked in [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md). A draft does not automatically replace **Thông tư 05/2020/TT-BGDĐT** or the syllabus assigned by a school. Research was performed on **18 December 2026 (UTC)**; no final replacement was confirmed in the sources reviewed, which is not proof that none exists. Check the final official instrument and the institution's current outline before using this bank for an official examination.

Each source anchor carries a status:

| Status | Meaning |
| --- | --- |
| `draft` | Draft structure/time allocation only; not effective law. |
| `law` | The cited official legal text was checked; recheck the consolidated version before publication. |
| `review` | Needs instructor/syllabus and subject-matter confirmation. |
| `practice` | General safety guidance, not a quotation of a legal clause. |
| `syllabus` | A line of the GDQP-AN HP II study outline; not checked one by one against the original texts. |
| `study` | Network, Operating Systems, Database or Web study material, not a quotation of a legal clause. Used only by those four banks. |

This distinction is intentional. The repository does **not** claim that all 476 anchors have been independently certified by a subject-matter expert. See [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) for the reverse audit and remaining review work.

## One unified theme: Lưới pixel

The app has **one fixed theme**, not a theme or layout picker. Once a course is chosen the header shows its tabs (**Giới thiệu**, **Học**, **Flashcard**, **Trắc nghiệm**) and **Đổi môn**. There is no `Giao diện` dialog and no `onphong.layout` preference.

**Lưới pixel** (pixel grid) is a black poster built from 1px grid cells, blocky pixel art, dot-matrix marks and square components, with one accent per subject (lime: Network, violet: GDQP-AN, yellow: Operating Systems, cyan: Database, orange: Web, blue: Computer Graphics, pink: Open Source Software, mint: Introductory Programming). All artwork is inline SVG; no raster images are loaded. Two fonts are self-hosted in `assets/fonts/` with their SIL OFL licences: Handjet for display text and Be Vietnam Pro for body text (Vietnamese and Latin subsets). Base tokens and component rules come from [`audit/07B_DESIGN_SYSTEM.md`](audit/07B_DESIGN_SYSTEM.md); the DB cyan and Web orange tokens are recorded additions. No new style image was attached in this session; the existing repository theme is retained, and both accents are recorded assumptions.

Interaction notes:

- Quiz: keys 1–4 or A–D answer; Enter continues. Focus moves to the next control after each answer.
- Flashcard: Space or Enter flips, ← → move, 1 marks a card as not yet known, 2 as known.
- Browser Back/Forward move between the gate, introduction, Học, Flashcard, setup and quiz; an unfinished round can be resumed (not after a page reload).
- Studied topics and known cards are saved per course and survive a reload.
- The result screen lists wrong and skipped questions and can replay just those. Replays do not change saved statistics.
- Topic search ignores Vietnamese diacritics.

Only `styles/sky-study-poster.css` (historical file name) is loaded by `index.html`; the other root CSS files are unreferenced experiments and must not be loaded together. The page requests no external fonts or stylesheets.

## Tests and checks

```sh
node --check app.js
node --test tests/app.test.js
python3 -m unittest discover -s tests -p 'test_*.py' -v
python3 scripts/build_question_bank.py --check
python3 scripts/build_network_question_bank.py --check
python3 scripts/build_os_question_bank.py --check
python3 scripts/build_db_question_bank.py --check
python3 scripts/build_web_question_bank.py --check
python3 scripts/build_cg_question_bank.py --check
python3 scripts/build_oss_question_bank.py --check
```

The tests cover the course folders, the Học data, the 3,000-card decks and all eight banks: the GDQP 9,520-item parse, 476×20 grouping and one HP II anchor per outline line; the network 3,000-item parse with exact 200/800/2,000 difficulty totals and 100×30 grouping; the OS 6,000-item parse with exact 400/2,000/3,600 difficulty totals and 200×30 grouping; the Introductory Programming 6,000-item parse with the same 200×30 model, exact 400/2,000/3,600 difficulty totals, two 3,000-item modules and an eight-column facts source; the Database 3,000-item parse with exact 200/800/2,000 difficulty totals, 100×30 grouping and two 1,500-item modules; and the Web and Computer Graphics 3,000-item parses with the same count model, `web`/`cg` inference and two 1,500-item modules each. The Computer Graphics tests also measure whether the answer can be guessed from option length or from the stem. They also cover all topic maps, distinct options, source statuses, explicit application pairs, sampler uniqueness, malformed-input rejection, the initial eight-course gate, the three study modes, and the single fixed theme. Current results are **35/35 Node tests** and **63/63 Python tests**, with all eight generator reproducibility checks passing.

Earlier headless Chromium checks covered the original three courses on the gate, introduction, Học, Flashcard (front and back), setup, feedback and result screens. The Database smoke run covered intro, Học, Flashcard, setup, quiz and result at 1440×900 and 390×844; evidence: [`audit/evidence/results/db_browser_smoke.json`](audit/evidence/results/db_browser_smoke.json).

For the Web course, the 23 December 2026 smoke run covered gate, introduction, Học, Flashcard front/back, setup, quiz and result at 1440×900 and 390×844, including the mobile menu. It recorded **0 console errors**, **0 page errors**, **0 axe-core violations** at the tested screens and **0px horizontal overflow** at the tested screens and gate widths 320, 360, 390, 599, 640, 768, 899, 900, 1024, 1280 and 1440px. Both flows completed a 30-question round. Evidence: [`audit/evidence/results/web_browser_smoke.json`](audit/evidence/results/web_browser_smoke.json). These checks do not replace screen-reader, real-device, Lighthouse or production testing. For the Computer Graphics course, the 23 December 2026 run covered 89 states at 1440×900, 768×1024 and 390×844 (all six introductions, the three modes, two full 30-question rounds per width, loading and error states): **0 console errors**, **0 axe-core violations**, **0px horizontal overflow**; the gate was also checked at 15 widths from 320 to 1920px. Structural validation is not proof of academic truth; the remaining content and security audit still requires subject-matter review.

For the Open Source Software course, the same branch adds `courses/oss/`, `scripts/build_oss_question_bank.py` and `tests/test_oss_question_bank.py`. The suite is now **29/29 Node tests** and **56/56 Python tests**, with all seven generator reproducibility checks passing. The browser run of 23 December 2026 covered 42 states at 1440×900, 1024×768, 768×1024, 390×844 and 320×568 (gate, introduction, Học, Flashcard front and back, setup, quiz, answered question, plus two complete 30-question rounds at 1440 and 390): **0 console errors**, **0 page errors**, **0px horizontal overflow**, and **0 axe-core violations over 21 states**. The course colour `#f472b6` measures **7.93:1 against the page background** and 7.13:1 against the panel, above WCAG AAA for text. Evidence: [`audit/evidence/results/oss_browser_smoke.json`](audit/evidence/results/oss_browser_smoke.json) and [`docs/v10-oss/evidence/after/`](docs/v10-oss/evidence/after/answer-leak.txt). Comparing 18,429 element states on twelve screens against `6c8fdc4` shows the existing screens unchanged; the desktop gate at 1440 is identical in all 541 of its elements. The design research for this course is not written yet: `docs/v10-oss/` holds the hypotheses and the before/after measurements only.

## Reusable prompt and design notes

- [`docs/v9-cg/`](docs/v9-cg/00_EXEC_BRIEF.md) — design record, screenshots and scripts for the Computer Graphics course and the second polish pass; [`docs/v9/`](docs/v9/00_EXEC_BRIEF.md) holds the first pass.
- [`docs/PROJECT_PROMPT.md`](docs/PROJECT_PROMPT.md) — reusable prompt for future research/design/content implementation.
- [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md) — source register, curriculum map, and currency notes.
- [`docs/sources/gdqp-hp2-de-cuong.md`](docs/sources/gdqp-hp2-de-cuong.md) — the HP II study outline, transcribed from the owner's photos.
- [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) — reverse quality analysis and known limitations.
- [`PROJECT_DESIGN.md`](PROJECT_DESIGN.md) — product/state/design notes.

## Autonomous workflow deliverables

| File | Contents |
| --- | --- |
| [`00_RESEARCH_REPORT.md`](00_RESEARCH_REPORT.md) | MODE, repo research and integration evidence |
| [`01_STYLE_AUDIT.md`](01_STYLE_AUDIT.md) | Eight-layer style audit, tokens and contrast |
| [`02_GAP_ANALYSIS.md`](02_GAP_ANALYSIS.md) | 18 gaps with mitigations |
| [`03_FEATURE_INVENTORY.md`](03_FEATURE_INVENTORY.md) | 68-feature inventory |
| [`04_FAILURE_ANALYSIS.md`](04_FAILURE_ANALYSIS.md) | 20 failure modes across 10 groups |
| [`05_COMPLETION_PLAN.md`](05_COMPLETION_PLAN.md) | RICE, sprints and definition of done |
| [`06_FUNCTIONAL_DESIGN.md`](06_FUNCTIONAL_DESIGN.md) | 7A functional design and API contract |
| [`07_UX_UI_SPEC.md`](07_UX_UI_SPEC.md) | 7B UX/UI, states and accessibility |
| [`08_ROADMAP.md`](08_ROADMAP.md) | Timeline, migration and rollback |
| [`ASSUMPTION_LOG.md`](ASSUMPTION_LOG.md) | 31 historical DB assumptions; 45 total after the Web entries |

## V4 Web course workflow deliverables

| File | Contents |
| --- | --- |
| [`00_EXEC_SUMMARY.md`](00_EXEC_SUMMARY.md) | MODE, bottleneck, counterfactual and red team |
| [`01_RESEARCH_REPORT.md`](01_RESEARCH_REPORT.md) | Repo research and measured baseline |
| [`02_STYLE_AUDIT.md`](02_STYLE_AUDIT.md) | Eight-layer style audit and tokens |
| [`03_GAP_ANALYSIS.md`](03_GAP_ANALYSIS.md) | 15 six-lens gaps |
| [`04_FEATURE_INVENTORY.md`](04_FEATURE_INVENTORY.md) | 50 features and 8 KILL candidates |
| [`05_FAILURE_ANALYSIS.md`](05_FAILURE_ANALYSIS.md) | 15 failure modes and falsifiers |
| [`06_COMPLETION_PLAN.md`](06_COMPLETION_PLAN.md) | RICE, sprints, measurement and DoD |
| [`07_FUNCTIONAL_DESIGN.md`](07_FUNCTIONAL_DESIGN.md) | 7A functional design |
| [`08_UX_UI_SPEC.md`](08_UX_UI_SPEC.md) | 7B UX/UI, states and accessibility |
| [`09_ROADMAP.md`](09_ROADMAP.md) | Timeline, rollback and 20-check self-critique |
| [`10_TRACEABILITY_MATRIX.md`](10_TRACEABILITY_MATRIX.md) | G↔F↔P↔S and failure trace |
| [`11_DECISION_LOG.md`](11_DECISION_LOG.md) | ADRs with door type and falsifiers |
| [`ASSUMPTION_LOG.md`](ASSUMPTION_LOG.md) | 45 total assumptions (A01–A45) |
| [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md) | Unknowns and verification plan |

The earlier `00_RESEARCH_REPORT.md`–`08_ROADMAP.md` files are historical DB-phase deliverables. The V4 files above are the current Web-course workflow record.
