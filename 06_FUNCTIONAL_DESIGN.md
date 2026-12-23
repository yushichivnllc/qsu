## 06_FUNCTIONAL_DESIGN.md — PHASE 7A: thiết kế chức năng, dữ liệu, API nội bộ và xử lý lỗi

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


> Thứ tự bắt buộc: tài liệu này là **7A**, hoàn tất trước khi bắt đầu `07_UX_UI_SPEC.md` (7B). Không đảo thứ tự Functional → UX/UI.

## 1. Algorithm hiện tại so với mục tiêu

Ký hiệu: `N` = số câu trong bank, `A` = số ý nền, `D` = số thẻ deck, `P` = số câu trong pool, `C` = số câu trong lượt. Với DB: `N=3.000 câu`, `A=100 ý`, `D=3.000 thẻ`, `C≤3.000 câu`.

| Algorithm | Big-O hiện tại | Big-O mục tiêu | Quyết định |
| --- | --- | --- | --- |
| Parse Markdown | `O(N)` thời gian, `O(N)` bộ nhớ | `O(N)` / `O(N)` | Giữ; N nhỏ nhất 3.000 câu và đã cache |
| Validate bank | `O(N)` thời gian, `O(N)` bộ nhớ cho maps | `O(N)` / `O(N)` | Giữ; các map theo topic/module/type là cần thiết |
| Build deck | `O(N + D)` thời gian, `O(N + D)` bộ nhớ với số dạng bị chặn | `O(N + D)` / `O(N + D)` | Giữ; deck cache tránh dựng lại ở mỗi lần mở |
| Choose round | `O(P)` thời gian trong trường hợp xấu, `O(P)` bộ nhớ khi shuffle phần còn lại | `O(P + C)` thời gian, `O(A + C)` bộ nhớ phụ nếu streaming nhóm | **Đề xuất tối ưu sau**, chưa khẳng định đã triển khai |
| Tìm chủ đề | `O(T × L)` với `T` topic và `L` độ dài text | `O(T × L)` | Giữ; T=10 cho DB nên không cần index phức tạp |

Mục tiêu tối ưu sampler chỉ được chấp nhận khi test chứng minh **0 question ID lặp** và **mọi anchor được dùng trước** trong round đầu.

## 2. Data flow

```mermaid
flowchart LR
  F["courses/db/facts.tsv"] --> G["build_db_question_bank.py"]
  G --> Q["courses/db/ques.md"]
  F --> H["Học: parseFacts"]
  Q --> L["loadBank"]
  L --> P["parseQuestionBank"]
  P --> V["validateBank"]
  V --> C["bankCache"]
  C --> D["buildDeck"]
  D --> FC["Flashcard 3.000 thẻ"]
  V --> QZ["Trắc nghiệm"]
  C --> QZ
```

### Invariants dữ liệu

- Một `sourceId` trong DB có đúng **30 biến thể**; tổng **100 sourceId**.
- Mỗi chủ đề có đúng **300 câu**; `db1` và `db2` mỗi bên **1.500 câu**.
- Mỗi câu có đúng **4 phương án khác nhau**, một đáp án A–D, giải thích ≥**160 ký tự** và reference.
- Flashcard và quiz cùng đọc một `ques.md`; không có hai bản đáp án độc lập.

## 3. API contract — static files, không có HTTP API backend

| Endpoint | Method | Response | Contract |
| --- | --- | --- | --- |
| `/courses/db/course.js` | GET | JavaScript | Đăng ký course `db`, modules `db1`/`db2`, 10 topics và validation config |
| `/courses/db/facts.tsv` | GET | `text/tab-separated-values` | 7 cột: topic, label, prompt, answer, distractors, scenario, explanation |
| `/courses/db/ques.md` | GET | Markdown | 3.000 blocks `### Q000001`…`Q003000`; mỗi block đủ metadata, options, answer, explanation, reference |
| Tất cả endpoint | — | Lỗi | 404 nếu thiếu file; client timeout **60.000 ms**; parser/validator throw error và UI cho retry |

### Question schema nội bộ

| Field | Type | Rule |
| --- | --- | --- |
| `id` | string | `q-` + 6 chữ số, liên tục và không trùng |
| `module` | string | `db1` hoặc `db2` |
| `topic` | string | `db-01`…`db-10` |
| `sourceId` | string | Một trong **100 ý nền** |
| `type` | enum | Ghi nhớ, Nhận diện, Đảo chiều, Liên hệ, Ghép nối |
| `difficulty` | enum | Dễ, Trung bình, Nâng cao |
| `answers` | string[4] | Đủ 4 phương án khác nhau |
| `correct` | integer | Chỉ số 0–3 |
| `why` | string | Giải thích + rà soát phương án sai |
| `reference` | string | Nguồn của ý nền |

## 4. Module boundary mới

| Module | Trách nhiệm | Coupling | Cohesion |
| --- | --- | --- | --- |
| `courses/db/course.js` | Intro, topic map, counts | Chỉ đọc config chung | Cao: một khóa học |
| `courses/db/facts.tsv` | Nguồn biên soạn | Không gọi UI | Cao: một nguồn sự thật |
| `scripts/build_db_question_bank.py` | Sinh và validate Markdown | Đọc facts + topic map | Cao: một generator |
| `app.js` parser/validator | Đọc và kiểm ngân hàng | Không biết cách biên soạn nội dung | Cao: một contract dữ liệu |
| `app.js` UI modes | Học, Flashcard, quiz | Chỉ dùng parsed objects | Cao: một state machine |
| `index.html` + CSS | Gate, cards, accent | Không chứa nội dung câu hỏi | Cao: một presentation layer |

Nguyên tắc: thêm khóa mới chỉ sửa registry/UI mỏng; không đưa logic biên soạn CSDL vào component quiz.

## 5. State management

| State | Phạm vi | Quy tắc |
| --- | --- | --- |
| `activeSubject` | Toàn app | Một môn tại một thời điểm; đổi môn phải reset pool phù hợp |
| `bankCache`, `factsCache`, `deckCache` | Theo `subjectId` | Không trộn dữ liệu giữa `network`, `gdqp`, `os`, `db` |
| `cardProgress` | `onphong.cards.<subjectId>` | Chỉ lưu known/last; lỗi storage không chặn màn hình |
| `studyProgress` | `onphong.study.<subjectId>` | Chỉ lưu chủ đề đã học |
| `round`, `position`, `score`, `misses` | Memory của phiên | Không khẳng định phục hồi sau reload |
| `activeModule`, `activeTopic` | Setup | Phải thuộc `subject.modules`/`subject.topics` |

## 6. Error handling và retry strategy

| Tình huống | Xử lý hiện tại | Retry/backoff |
| --- | --- | --- |
| Fetch timeout **60.000 ms** | `AbortController`, xóa request failed khỏi map | Nút “Thử tải lại”; không tự retry vô hạn |
| Markdown thiếu trường/đủ 4 options | Parser throw error | Hiển thị error + retry sau khi sửa file |
| Count/topic/module sai | Validator throw error | Không launch quiz cho đến khi bank hợp lệ |
| Pool rỗng | Disable start button | Không tạo lượt 0 câu |
| localStorage malformed/unavailable | Catch và warn | Tiếp tục học; không lưu tiến độ nhưng không chặn UI |
| Offline | Lỗi tải hiện tại | **Cần thêm thông báo offline rõ ràng** theo G12 |

> Giả định liên quan: `[A03]`–`[A08]`, `[A14]`, `[A19]`, `[A26]`. Big-O mục tiêu của sampler là đề xuất, không phải kết quả đã đo/triển khai.
