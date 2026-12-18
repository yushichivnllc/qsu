# Ôn Phòng — Học chắc, nhớ lâu

A static Vietnamese study app with three subjects:

- **Mạng máy tính tổng (môn 01)**: 10 chủ đề từ mô hình mạng, địa chỉ IP, định tuyến đến DNS, HTTP, bảo mật và khắc phục sự cố.
- **Giáo dục quốc phòng và an ninh (GDQP-AN, môn 02)**: Học phần I — Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam; Học phần II — Công tác quốc phòng và an ninh.
- **Nguyên lý hệ điều hành (môn 03)**: 10 chủ đề từ tiến trình, luồng, lập lịch CPU và bộ nhớ ảo đến file system, I/O, bảo mật, hệ phân tán, ảo hóa và kiến trúc kernel.

The app first asks the learner to choose a subject. It does not fetch or display a question bank on the initial screen. After a subject is chosen, it loads only that subject's local Markdown bank, filters by module/topic, samples a round without repeating a question ID, and shows an explanation plus a source after each answer. It has no external font or runtime dependency.

## Run locally

Serve the repository over HTTP so the browser can fetch `src/ques.md`, `src/network-ques.md` and `src/os-ques.md` after the learner chooses a subject:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open the preview served on port `8000`. The server must be reached through the preview/proxy URL, not by calling a backend from the browser.

## Question banks

### GDQP-AN

[`src/ques.md`](src/ques.md) contains **6,000 Markdown multiple-choice variants**. Every item has four distinct options, a keyed answer, an explanation, a knowledge-anchor ID, a source-status label, and a reference.

The count model is deliberately explicit:

- **300 study anchors × 20 assessment forms = 6,000 items**.
- **HP I:** 180 anchors → 3,600 items across **10 topics**.
- **HP II:** 120 anchors → 2,400 items across **7 topics**.
- Five families, balanced at 1,200 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 6,000 independent facts**.

The editable GDQP source is [`src/facts.tsv`](src/facts.tsv). Rebuild or validate it with:

```sh
python3 scripts/build_question_bank.py
python3 scripts/build_question_bank.py --check
```

### Mạng máy tính tổng

[`src/network-ques.md`](src/network-ques.md) contains **3,000 Markdown multiple-choice items**, with **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The network count model is also explicit:

- **100 study anchors × 30 assessment forms = 3,000 items**.
- Each of **10 topics** has 10 anchors and 300 items: 20 Dễ, 80 Trung bình and 200 Nâng cao per topic.
- Each anchor contributes 2 Dễ, 8 Trung bình and 20 Nâng cao forms.
- Five families are balanced at 600 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 3,000 independent facts**. The bank is compiled study material and should be checked against a textbook before official use.

The editable network source is [`src/network-facts.tsv`](src/network-facts.tsv), with seven tab-separated columns: topic, label, prompt, answer, three pipe-separated distractors, scenario and explanation. Rebuild or validate it with:

```sh
python3 scripts/build_network_question_bank.py
python3 scripts/build_network_question_bank.py --check
```

### Nguyên lý hệ điều hành

[`src/os-ques.md`](src/os-ques.md) contains **6,000 Markdown multiple-choice items**, with **400 Dễ + 2.000 Trung bình + 3.600 Khó**. Every item has four distinct A–D options, a keyed answer, a detailed explanation, a knowledge-anchor ID, a `study` source-status label, and a reference.

The OS count model is explicit:

- **200 study anchors × 30 assessment forms = 6,000 items**.
- **os1:** 100 anchors → 3,000 items across **5 topics**; **os2:** 100 anchors → 3,000 items across **5 topics**.
- Each of **10 topics** has 20 anchors and 600 items: 40 Dễ, 200 Trung bình and 360 Khó per topic.
- Each anchor contributes 2 Dễ, 10 Trung bình and 18 Khó forms.
- Five families are balanced at 1,200 items each: *Ghi nhớ*, *Nhận diện*, *Đảo chiều*, *Liên hệ*, *Ghép nối*.
- These are variants of study anchors, **not 6,000 independent facts**. The bank is compiled study material and should be checked against a textbook before official use.

The editable OS source is [`src/os-facts.tsv`](src/os-facts.tsv), with the same seven tab-separated columns as the network source. References use *Operating System Concepts*, *Modern Operating Systems*, POSIX, platform documentation and NIST/OWASP guidance as appropriate. Rebuild or validate it with:

```sh
python3 scripts/build_os_question_bank.py
python3 scripts/build_os_question_bank.py --check
```

All three `--check` commands rebuild the expected Markdown in memory and verify that the checked-in file matches the current source and generator. The browser validator additionally checks subject-specific topic/module maps, anchor counts, question types and the network/OS difficulty totals.

## GDQP-AN curriculum status — read before using answers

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
| `study` | Network or Operating Systems study material, not a quotation of a legal clause. Used only by those two banks. |

This distinction is intentional. The repository does **not** claim that all 300 anchors have been independently certified by a subject-matter expert. See [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) for the reverse audit and remaining review work.

## One unified Navy Diner theme

The app has **one fixed theme**, not a theme or layout picker. On the initial screen the header's **Bắt đầu ôn** action leads to the required subject gate; after a subject is chosen it leads to practice setup. There is no `Giao diện` dialog and no `onphong.layout` preference.

The unified **Navy Diner** theme uses white paper, a navy grid and checkerboard rails, bold navy typography, hard-edged print borders and original local hand-drawn line illustrations: diner food, networking equipment, shield/book artwork, and an OS kernel/process diagram. The three-subject entry uses landscape artwork for cards and dedicated artwork for the hero; the quiz uses a focused card layout with clear answer states. The same visual language continues through setup, topics, the quiz and result screens, with single-column mobile and tablet adaptations where needed.

Only `styles/sky-study-poster.css` is loaded by `index.html`; the other root CSS files are unreferenced experiments and must not be loaded together. The theme retains keyboard focus, text labels for correct/incorrect states, responsive rules, and `prefers-reduced-motion` support. No additional stylesheet, external font or theme/layout picker is introduced.

The supplied reference image informed the navy-and-white checkerboard, grid-lined paper, bold retro typography and hand-drawn diner composition. The app does not copy the reference's logo, wording or brand identity; all bundled illustrations are original local artwork created for this project.

## Tests and checks

```sh
node --check app.js
node --test tests/app.test.js
python3 -m unittest discover -s tests -p 'test_*.py' -v
python3 scripts/build_question_bank.py --check
python3 scripts/build_network_question_bank.py --check
python3 scripts/build_os_question_bank.py --check
```

The tests cover all three banks: the GDQP 6,000-item parse and 300×20 grouping; the network 3,000-item parse with exact 200/800/2,000 difficulty totals and 100×30 grouping; and the OS 6,000-item parse with exact 400/2,000/3,600 difficulty totals and 200×30 grouping. They also cover all topic maps, distinct options, source statuses, explicit application pairs, sampler uniqueness, malformed-input rejection, the initial three-subject gate, and the single fixed theme. Current results are **10/10 Node tests** and **16/16 Python tests**, with all three generator reproducibility checks passing.

Headless Chromium checks for Navy Diner covered the three-subject gate at 320, 390, 640, 768, 1280 and 1440px, OS setup at 390/1440px and OS quiz/feedback at 390px: no horizontal overflow, local JPG/SVG artwork loaded, answer/result states worked, subject switching and reduced-motion mode passed without runtime/request errors. A 30-question keyboard-only OS quiz reached the result screen. The 640px reflow viewport (the CSS viewport equivalent of a 1280px desktop at 200% zoom) also passed overflow and axe checks. Axe-core WCAG A/AA reported zero violations in the audited gate/setup/quiz states at 390/1440px and gate/setup/quiz at 640px. Short gate viewports at 1280×720, 1366×768 and 768×720 keep the subject CTA and gate note within the first screen. Structural validation is not proof of academic truth; the remaining content audit still requires subject-matter review, including the 200 OS study anchors.

## Reusable prompt and design notes

- [`docs/PROJECT_PROMPT.md`](docs/PROJECT_PROMPT.md) — reusable prompt for future research/design/content implementation.
- [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md) — source register, curriculum map, and currency notes.
- [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) — reverse quality analysis and known limitations.
- [`PROJECT_DESIGN.md`](PROJECT_DESIGN.md) — product/state/design notes.
