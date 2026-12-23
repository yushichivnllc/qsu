## 07_FUNCTIONAL_DESIGN.md — PHASE 7A: functional design trước UX/UI

| Quyết định | Kết quả | Evidence / confidence |
| --- | --- | --- |
| Reuse-first | Dùng lại course folder, TSV/Markdown schema, parser, validator, deck và generator pattern của DB/network | [E1] bốn course hiện có; [HIGH] |
| Course identity | `id=web`, `number=05`, modules `web1`/`web2`, topics `web-01`…`web-10` | `courses/web/course.js`; [E1] |
| External API | Không có backend API mới; dữ liệu là static files fetch qua HTTP | [E1] `app.js` data loading; [HIGH] |
| One-way door evidence | Hai nguồn độc lập: existing course configs + generator/test pattern; web config + reproducible `--check` | [E1] ×2; [HIGH] |

## Data flow

```mermaid
flowchart LR
  G[Course gate] --> S[Select web]
  S --> F[Load facts.tsv]
  S --> B[Load ques.md]
  F --> P[parseFacts + anchor count]
  B --> V[parseQuestionBank + validateBank]
  P --> H[Học]
  V --> D[buildDeck: 3.000 cards]
  V --> R[chooseRoundQuestions]
  D --> C[Flashcard]
  R --> Q[Quiz: answer -> feedback -> result]
  Q --> E[Error: timeout/malformed/empty pool -> retry]
```

## Data contracts

| Contract | Schema / invariant | Validation |
| --- | --- | --- |
| `course.js` | id, number, name, modules, topics, questionCount=3000, anchorCount=100, formsPerAnchor=30, moduleCounts, difficultyCounts | Node import and browser registration; [E1] |
| `facts.tsv` | 7 columns: topic, label, prompt, answer, 3 pipe-separated distractors, scenario, explanation | Exactly 100 rows; 10 per topic; unique labels/prompts; [E1] generator load |
| `ques.md` | Q000001…Q003000; module/topic/lesson/sourceId/type/difficulty/status/question/4 options/key/explanation/reference | Continuous IDs, four distinct A–D options, valid key, source status `study`; [E1] |
| Browser parsed question | `{id,module,topic,lesson,sourceId,type,difficulty,status,question,answers,correct,why,reference}` | `validateBank` checks counts, maps, types, difficulties and explanation length; [E1] |
| Deck card | `{question, round}`; 3.000 distinct question IDs; each anchor appears once per round before repetition | Node deck test for every course; [E1] |

## Algorithms and complexity

| Operation | BigO | Memory | Evidence / assumption |
| --- | --- | --- | --- |
| `parseQuestionBank` | O(B) blocks with regex scanning | O(B) parsed objects | `app.js`; [E1] |
| `parseFacts` | O(A) rows | O(A) facts | `app.js`; [E1] |
| `validateBank` | O(Q) questions + map lookups | O(Q) indexes | `app.js`; [E1] |
| `chooseRoundQuestions` | O(Q) grouping/shuffle worst case | O(Q) pool copy | `app.js`; [E1] |
| `buildDeck` for valid bank | O(Q + S), S=3.000 deck size | O(Q + S) | Round-robin groups; [E1] |
| Generator expansion | O(A × 30) forms | O(A × 30) Markdown in memory | `scripts/build_web_question_bank.py`; [E1] |

## Module boundaries

| Module | Owns | Must not do |
| --- | --- | --- |
| `courses/web/course.js` | Identity, intro, module/topic map, counts | Chứa toàn bộ câu hỏi hoặc logic UI |
| `courses/web/facts.tsv` | Authored study anchors | Được sinh tự động hoặc chỉnh tay sau khi generate mà không cập nhật source |
| `courses/web/ques.md` | Generated assessment variants | Chỉnh tay; phải rebuild từ facts + generator |
| `app.js` | Registration, parsing, validation, state, sampling, persistence | Hard-code web content hoặc backend calls |
| `index.html` | Gate/module cards, SVG symbols, script order | Tải data trước khi chọn course |
| `styles/sky-study-poster.css` | Tokens, layout, components, responsive/a11y states | Thêm theme picker hoặc nhiều stylesheet |
| Generator/tests/rollback | Reproducibility, regression, safe revert | Che academic review hoặc production unknown |

## State, errors and retry

| State | Behavior | Recovery / evidence |
| --- | --- | --- |
| Gate | No active subject; study sections hidden; no data request | Select a course; smoke gate |
| Loading | Shared request promise; timeout 60.000ms | Retry button; `fetchText`/`loadOnce` |
| Malformed bank | Parser/validator throws; no partial quiz | Error message + retry; malformed tests |
| Empty pool | Toast and no launch | Choose another module/topic; `makeRound` |
| Storage unavailable/malformed | Catch and continue with optional progress | `readStore`/`writeStore`; [E1] |
| Quiz answered | Lock one selection; score at most once | Answer feedback; keyboard controls |
| Reload during round | In-memory round is lost | Explicit limitation A26; not silently restored |

## Internal API

| Function | Input → output | Error contract |
| --- | --- | --- |
| `parseQuestionBank(markdown, subjectId?)` | Markdown → question array | Throws on missing fields/options |
| `validateBank(questions, subjectId?)` | Questions → anchor count | Throws on count/map/difficulty mismatch |
| `parseFacts(tsv, subjectId)` | TSV → fact array | Throws on wrong columns/anchor count |
| `buildDeck(questions, size=3000)` | Questions → card array | Returns empty for empty input |
| `chooseRoundQuestions(pool, count)` | Pool → unique-question round | Returns at most available unique items |
| `loadBank/loadFacts(subjectId)` | Subject → cached data | Rejects; caller shows retry |

**7A exit gate:** data flow, BigO, contracts, boundaries, errors/retry and REUSE-FIRST are complete **before** `08_UX_UI_SPEC.md` — **PASS**.
