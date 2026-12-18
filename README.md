# Ôn Phòng — Học chắc, nhớ lâu

A responsive Vietnamese GDQP-AN quiz app for **Học phần I — Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam** and **Học phần II — Công tác quốc phòng và an ninh**. The home page now uses a lime-green retro study-lab poster, oversized typography, and an original 3D computer-headed reading mascot, with a single clear call to action.

## Run locally

Serve the repository over HTTP so the browser can fetch the Markdown bank:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open `http://localhost:8000`.

## Question bank

[`src/ques.md`](src/ques.md) contains **6,000 Markdown multiple-choice items**, each with four options, a keyed answer, an explanation, a lesson, a knowledge-anchor ID, a question type, and a reference note. Coverage is split across the 18 lessons in the 2020 university-level program:

- **Học phần I:** 11 lessons, 3,600 question items.
- **Học phần II:** 7 lessons, 2,400 question items.

### Transparent count and content model

The bank contains **300 curated knowledge anchors × 20 assessment forms = 6,000 items**. It is not 6,000 unrelated facts. Each anchor has four forms in each of five families: *Ghi nhớ, Nhận diện, Đảo chiều, Liên hệ,* and *Ghép nối*. The quiz samples distinct anchors first and only uses additional forms from the same anchor when a selected lesson has fewer anchors than the chosen session size.

The concise source facts are in [`src/facts.tsv`](src/facts.tsv). Rebuild the Markdown bank after editing those anchors:

```sh
python3 scripts/build_question_bank.py
```

Validate the generated file without modifying it:

```sh
python3 scripts/build_question_bank.py --check
```

The checker verifies the 6,000-item count, 300 groups of 20, five balanced question families, all required Markdown fields, four unique answer options, and alignment between module, lesson, and topic metadata. **This is structural validation, not an independent academic review of every subject-matter claim.** Compare legal and institutional details with the current consolidated law and your instructor's course outline.

## Curriculum and currency

The content map follows the higher-education program set out in **Thông tư 05/2020/TT-BGDĐT**. As checked on 18 December 2026, the Ministry of Education and Training had also published a broader draft GDQP-AN program for public consultation in November 2026. A draft is not treated here as an effective replacement; confirm the final notice and your institution's syllabus before relying on any changed curriculum or legal detail. See [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md).

This is a study aid, not legal advice or an official examination key. Where a question touches a law, use the citation in the Markdown entry as a starting point and check the current official text and amendments.

## Design and accessibility

- The current art direction takes cues from retro youth-tech posters: leaf-green field, forest-ink typography, warm ivory and yellow accents, and a locally bundled 3D study-lab scene. It avoids repeated promo cards and keeps the 18-lesson browser collapsed until requested.
- Change between **Lá rừng**, **Đất nung**, and **Mật ong** with the header's *Giao diện* setting; the choice is saved locally.
- Choose mixed practice, Học phần I, or Học phần II in one selector; then choose a lesson or session length.
- Answer feedback and explanations are announced accessibly; focus is moved into the quiz, and the layout supports keyboard use, reduced motion, and narrow screens.
- The app is static vanilla HTML/CSS/JavaScript, has no external font dependencies, bundles its original hero artwork at [`assets/hero-retro-study-lab.jpg`](assets/hero-retro-study-lab.jpg), and stores optional session totals in local storage.
