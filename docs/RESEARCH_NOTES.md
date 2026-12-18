# Research notes — UX/UI and GDQP-AN bank

**Research snapshot:** 18 December 2026 (UTC). This file records what the repository and source references support; it is not a legal opinion or a substitute for a university syllabus.

## 1. What the latest supplied image communicates

The latest reference is a premium 3D toy-marketplace landing page: cool white/lilac atmosphere, subtle fogged gradients, floating collectible objects, a playful greeting bubble, miniature white product cards at slight angles, and a huge glossy inflated purple wordmark with soft depth. The overall composition is airy and centered; the objects feel like rounded vinyl/clay toys with studio lighting and soft shadows, rather than flat icon stickers.

The site translates those signals into a learning interface without copying the reference brand or its NFT subject matter: a centered 3D-style “ÔN TẬP” wordmark, a locally bundled original study-object illustration, two clickable floating module cards, a light translucent nav, and soft pastel card surfaces. The earlier three palette setting remains but now uses lavender, butter-yellow, and peach. The quiz remains calm and readable, with explicit correct/incorrect wording, visible keyboard focus, and semantic controls.

## 2. Repository findings before this update

The app is a static vanilla HTML/CSS/JavaScript site. Before the redesign:

- The Markdown parser and README hard-coded a 1,000-question bank.
- Those items were 100 source IDs repeated as ten wording/order variations apiece.
- The metadata covered ten lessons, numbered 1–10, and had no Học phần field. It did not include Học phần II's seven lessons or Học phần I's lesson 11.
- The HTML loaded many competing experimental CSS files together, making cascade behavior and theme consistency difficult to reason about.
- A single question-bank count check did not establish that a fact was current, well sourced, unambiguous, or factually correct.

The new Markdown bank makes the intended course structure explicit, retains source-anchor IDs, states its variation model, and includes an automated structural checker. The checker does **not** claim that code can prove academic truth; subject-matter review remains necessary.

## 3. Curriculum baseline and freshness

For the university/college program covered by the user's two named modules, **Thông tư 05/2020/TT-BGDĐT** sets a 165-period program with four parts. The first two are:

- Học phần I — *Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam*: 45 periods, 11 listed lesson contents.
- Học phần II — *Công tác quốc phòng và an ninh*: 30 periods, 7 listed lesson contents.

The bank is limited to these two requested modules; it does not mix in Học phần III or IV. References in the generated bank identify the curriculum topic and, where relevant, a named law or treaty. Local teaching plans can emphasize or organize material differently, so the course outline issued by the learner's institution takes precedence for exam preparation.

### 2026 update check

The Ministry of Education and Training published a **draft** GDQP-AN program for public consultation on 27 November 2026. The Ministry's 2026–2027 task guidance also says educational institutions should continue implementing the assigned program and time allocation. The research found the November item as a draft/consultation notice, not a final replacement regulation. Accordingly, this implementation does not relabel draft proposals as current binding content. Check the Ministry's final publication before changing the baseline.

## 4. Reverse quality analysis used for the question bank

A question can fail even when its Markdown parses. Review it backward:

1. **Key check:** If the keyed option were removed, can exactly one remaining option still answer the stem? If so, the question is ambiguous.
2. **Premise check:** Does the stem accurately state the scope, period, law, and actor? Does a question accidentally treat a proposal as effective law?
3. **Distractor check:** Are the other options genuinely wrong for this exact stem—not simply other true facts that could also satisfy a broad question?
4. **Explanation check:** Does the rationale establish why the key is correct, rather than merely repeat the key? Does it correct a likely misconception?
5. **Reverse check:** If a definition becomes the stem and a concept name becomes the key, is the mapping still one-to-one?
6. **Application check:** Does the scenario include enough facts to select one principle? Does it avoid asking learners to infer guilt, identity, or legal status from rumor?
7. **Currency check:** Would a changed statute, program, or date make this item stale? If yes, cite the exact current instrument or remove volatile numbers and penalties.
8. **Coverage check:** Is every official lesson represented? Is any lesson overrepresented because it was easier to generate?
9. **Learner-safety check:** Does a scenario encourage lawful, safe action and respect rights, privacy, and dignity?

The generated set includes 300 traceable source anchors with 20 assessment forms each (six thousand Markdown items total). The count is disclosed in the UI documentation and the bank header; the variants are not advertised as six thousand independent facts. The checker catches structural drift and duplicates among options, not weak reasoning, source quality, or false premises.

## 5. Source register

### Program structure and current-status check

- Bộ Giáo dục và Đào tạo, **Thông tư 05/2020/TT-BGDĐT** and its program appendix (official legal database listing): <https://vbpl.vn/boquocphong/Pages/vbpq-print.aspx?ItemID=142785>
- Bộ Giáo dục và Đào tạo, **draft GDQP-AN program published for consultation, 27 November 2026**: <https://moet.gov.vn/tin-tuc/tin-tong-hop2/bo-gddt-lay-y-kien-du-thao-gdqpan.html?menuId=Article.News>
- Bộ Giáo dục và Đào tạo, **guidance for GDQP-AN tasks in academic year 2026–2027**, 20 August 2026: <https://moet.gov.vn/tin-tuc/tin-tong-hop2/bo-gddt-huong-dan-thuc-hien-nhiem-vu-giao-duc-quoc-phong-va-an-ninh-nam-hoc-2026-2027.html>
- Bộ Tư pháp / national legal database, **Law 36/2024/QH15 on Road Traffic Order and Safety** (current legal status and effective date shown in the record): <https://vbpl.moj.gov.vn/hanam/Pages/vbpq-toanvan.aspx?ItemID=170620>

### Additional legal and academic references named in the bank

Use the official consolidated text and amendments in force when studying or publishing legal questions:

- Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam năm 2013, including Articles 20 and 24.
- Luật An ninh quốc gia 2004; Luật Biển Việt Nam 2012; Công ước Liên hợp quốc về Luật Biển 1982.
- Luật Dân quân tự vệ 2019; Luật Lực lượng dự bị động viên 2019.
- Luật Tín ngưỡng, tôn giáo 2016; Luật Bảo vệ môi trường 2020.
- Luật Trật tự, an toàn giao thông đường bộ 2024 (effective 1 January 2025); Bộ luật Hình sự 2015, as amended in 2017.
- Official lecture materials and the specific GDQP-AN course outline issued by the learner's institution.

## 6. Reusable implementation prompt

The companion [`docs/PROJECT_PROMPT.md`](PROJECT_PROMPT.md) turns these findings into a structured prompt for future design, research, content-review, and code changes.
