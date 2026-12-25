## 02_REQUIREMENTS.md — 22 yêu cầu đào từ 12 nguồn; nguồn phong phú nhất lại là nguồn hay mâu thuẫn nhất

**Mục lục:** 1 Nguồn đã đọc · 2 Bảng yêu cầu · 3 Xung đột · 4 Yêu cầu ẩn và tiềm ẩn · 5 Truy vết ngược

Khai thác ngày 25-12-2026 trên nhánh `arena/fd3e9591-qsu`, gốc `67b5901`. Phân loại: **EXPLICIT** = có người viết ra · **IMPLICIT** = suy ra từ hành vi mã · **LATENT** = chưa ai nói nhưng người dùng cần.

---

### 1. Mười hai nguồn và những gì đọc được

| Mã | Nguồn | Đọc được | Ghi chú |
|---|---|---|---|
| S01 | GOAL của người dùng trong phiên này | Thêm khoá Phần mềm nguồn mở; cải thiện nhưng không đổi giao diện | Không có GOAL mới trong lời nhắn này |
| S02 | README và tài liệu | 62 tệp `.md`, ~55.400 chữ | Bốn thế hệ, mâu thuẫn nhau [E1] |
| S03 | Issue đang mở | **0** | `gh issue list --state all` → rỗng [E3] |
| S04 | Issue đã đóng | **0** | như trên [E3] |
| S05 | PR đang mở | **1** — #32 "Fix the question and anchor totals on the course gate", tạo 22-12-2026 | [E3] |
| S06 | PR đã merge | **37** | #1…#38 trừ #32 [E3] |
| S07 | PR bị từ chối rồi đóng | **0** | mọi PR đều merge [E3] |
| S08 | Thảo luận (discussions/wiki) | **không có** | `has_discussions: false`; không có thư mục wiki [E5] — **ghi vào ASSUMPTION_LOG** |
| S09 | TODO/FIXME/HACK/XXX | **0** trong toàn bộ mã nguồn | [E1] |
| S10 | Chú thích trong mã | 48 dòng chú thích trong `app.js` (3,1%), 61 trong `build_oss_question_bank.py` | mật độ cao, chất lượng tốt [E1] |
| S11 | Thông điệp commit | 87 commit | 38/50 không-merge là đổi giao diện [E2] |
| S12 | CHANGELOG / release / tag | **không có** | `gh release list` rỗng, `git tag` rỗng [E5] — **ghi vào ASSUMPTION_LOG** |

**Kết luận về nguồn.** 4 trong 12 nguồn **trống hoàn toàn** (S03, S04, S07, S12) và 1 nguồn **không truy cập được** (S08). Vì vậy **mọi yêu cầu P0 phải truy về ≥2 nguồn trong số 7 nguồn còn lại** (S01, S02, S05, S06, S10, S11 và hành vi mã).

---

### 2. Bảng yêu cầu

| ID | Yêu cầu | Nguồn | Loại | Ưu tiên | Xung đột? | Cách kiểm chứng sai |
|---|---|---|---|---|---|---|
| R-01 | Thêm khoá học Phần mềm nguồn mở, đủ 3 chế độ | S01, S11 (`cc8c3cd`), S06 (#38) | EXPLICIT | P0 | Không | Mở cổng, thấy thẻ "Môn 07"; chạy được Học/Flashcard/Trắc nghiệm |
| R-02 | Không được đổi giao diện đang có; chỉ được trau chuốt cộng thêm | S01, S11 (`ffed22e`), S02 (`docs/v9/03_POLISH_SPEC.md`) | EXPLICIT | P0 | **Có, xem §3.1** | So ảnh trước/sau cùng bề rộng: khác vị trí phần tử = vi phạm |
| R-03 | Mỗi môn nằm trong một thư mục `courses/<id>/` gồm `course.js`, `facts.tsv`, `ques.md` | S10 (`app.js:1-2`), S06 (#31), S02 (`README.md`) | IMPLICIT | P0 | Không | `tests/app.test.js:296` khẳng định đúng 3 tệp |
| R-04 | Cổng chọn môn phải hiện tổng số câu và tổng ý nền **đúng với cấu hình thật** | S05 (#32), S06 (#37, #38), S02 (`index.html:63`) | EXPLICIT | P0 | **Có, xem §3.2** | `tests/app.test.js:306` suy tổng từ `SUBJECTS`; sai là đỏ |
| R-05 | Mỗi khoá có bộ flashcard 3.000 thẻ, vòng 1 đi qua mọi ý | S02 (`README.md:249`), S10 (`app.js:806`), S06 (#31) | EXPLICIT | P0 | **Có, xem §3.3** | Mở Flashcard, đọc `#cardPosition`; khác 3.000 là sai |
| R-06 | Ba chế độ học: Học, Flashcard, Trắc nghiệm | S06 (#31), S10 (`app.js:3-5`), S02 | EXPLICIT | P0 | Không | Bấm ba nút `data-open` |
| R-07 | Tiến độ lưu cục bộ, không cần tài khoản | S10 (`app.js`, khoá `onphong.*`), S02 | IMPLICIT | P1 | Không | `localStorage` có khoá `onphong.stats`, `onphong.study.<id>`, `onphong.cards.<id>` |
| R-08 | Trả lời bằng bàn phím 1–4 hoặc a–d; ở Flashcard dùng 1/2 để đánh dấu, Space/Enter để lật, ←/→ để đổi thẻ | S10 (`app.js:1511`, `app.js:1332-1343`), S06 (#3) | IMPLICIT | P1 | Không | Nhấn phím trong màn trắc nghiệm và màn Flashcard |
| R-09 | Tìm chủ đề không cần gõ dấu | S10 (`app.js:83`, `app.js:429`), S02 | IMPLICIT | P1 | Không | Gõ "phan mem nguon mo" vẫn ra |
| R-10 | Mỗi môn một màu riêng, đọc rõ trên nền đen | S02 (`styles/sky-study-poster.css:33-42`), S06 (#37, #38) | EXPLICIT | P1 | Không | `#f472b6` đo được 7,93:1 trên nền trang |
| R-11 | Không tràn ngang ở mọi bề rộng từ 320 px | S02 (`README.md:253`), S06 (#21) | EXPLICIT | P1 | Không | `scrollWidth <= clientWidth` ở 320…1920 |
| R-12 | Không lỗi console, không lỗi trang | S02, S06 | EXPLICIT | P1 | Không | bắt `console.error` và `pageerror` |
| R-13 | 0 vi phạm axe ở các màn đã kiểm | S02 (`README.md:253`, `:255`) | EXPLICIT | P1 | Không | `axe.run(...)` trên từng màn |
| R-14 | Tương phản đạt WCAG AA cho mọi chữ | S02 (`docs/v9/03_POLISH_SPEC.md`), S06 (#36) | EXPLICIT | P1 | Không | phép đo tương phản trên nền thật của từng nút chữ |
| R-15 | Vùng chạm tối thiểu 44 px | S02 (`styles/…:99,106,118,173,307,423,445,471`) | IMPLICIT | P1 | Không | đo `getBoundingClientRect` của mọi nút |
| R-16 | Người dùng bàn phím nhìn thấy mình đang ở đâu | S02 (`styles/…:88`), S06 (#36) | IMPLICIT | P1 | **Có, xem §3.4** | Tab 15 lần ở cổng, mỗi điểm dừng có viền `3px solid rgb(180,125,255)` |
| R-17 | Tôn trọng `prefers-reduced-motion` và `forced-colors` | S02 (`styles/…:658-670`) | EXPLICIT | P2 | Không | hai khối `@media` tồn tại và có hiệu lực |
| R-18 | Ngân hàng đề tái lập được: chạy lại trình sinh ra đúng tệp đang có | S02 (`README.md:249`), S10 (`--check` trong 7 trình sinh) | EXPLICIT | P1 | Không | `python3 scripts/build_<môn>_question_bank.py --check` |
| R-19 | Phương án nhiễu không được là đáp án viết lại, không được đoán được từ độ dài hay từ chữ chung với câu hỏi | S01 (phiên #38), S10 (`scripts/build_oss_question_bank.py`) | EXPLICIT | P0 | Không | `--check` và các kiểm thử đo tỉ lệ đoán |
| R-20 | Có đường lùi (rollback) cho mỗi môn | S02 (`scripts/rollback_web_course.sh`), S06 (#33…#38) | IMPLICIT | P1 | Không | chạy thử không `--apply` phải sạch |
| R-21 | **Có ai đó đọc nội dung do giảng viên xác nhận** | S02 (`README.md:253` "requires subject-matter review"), S11 | **LATENT** | **P0** | Không | chưa có — **[UNKNOWN: chưa từng có ai trong vai giảng viên duyệt]** |
| R-22 | **Người học mở lại phải thấy mình đang dở đâu** | S10 (đã có lưu tiến độ), S02 | **LATENT** | P2 | Không | tải lại trang giữa lượt học |

**Truy vết:** 22/22 yêu cầu có ≥1 nguồn. **6 yêu cầu P0, tất cả đều có ≥2 nguồn** (R-01: 3 · R-02: 3 · R-03: 3 · R-04: 3 · R-05: 3 · R-19: 2 · R-21: 2).

---

### 3. Xung đột giữa các nguồn

#### 3.1 "Giữ giao diện gốc" so với 38 commit đổi giao diện — **chưa giải quyết, cần bạn**

- **Nguồn A (S01, mới nhất — lời nhắn này):** "cải thiện đẹp nhưng không được thay đổi UI gốc".
- **Nguồn B (S11, cũ hơn):** 38/50 commit không-merge là đổi giao diện; 26 tệp `.css` thí nghiệm; `style.css` (nền xanh giấy, `#f5f8ed`/`#39c98a`) là giao diện của commit đầu `dd01f91` ngày 12-12; giao diện poster hiện tại sinh ngày 18-12 trong `d6200b3`. [E2]

**Bên nào mới hơn:** S01. **Nhưng S01 không nói "gốc" là mốc nào.** Ba cách hiểu: (a) giao diện đang chạy ở `67b5901`, (b) giao diện poster 18-12, (c) giao diện xanh giấy 12-12. **Tôi chọn (a)** và đã làm đúng như vậy. **Ghi vào ASSUMPTION_LOG là [A-V10-01].** Nếu bạn muốn (c), đó là redesign và cần bạn nói rõ.

#### 3.2 PR #32 so với `main` hiện tại — **đã giải quyết bằng thực nghiệm**

- **Nguồn A (S05, 22-12-2026, đang mở):** "It should read **18.520** from **776**… Merging deploys to the live site."
- **Nguồn B (S06/#37, #38, mới hơn — 23-12 và 25-12-2026):** tổng thật là **30.520 / 1.176**, và `tests/app.test.js:306` đã có đúng cái kiểm thử mà PR #32 định thêm. [E1][E2]

**Bên nào mới hơn:** B. **Đã dựng lại để phân xử:** áp diff của PR #32 vào cây hiện tại → `28 đạt / 1 hỏng`, và `index.html` thành `18.520`. [E1 `evidence/v10/pr32-conflict.txt`] **Kết luận: đóng PR #32.** Việc của nó đã xong bằng đường khác.

#### 3.3 "3.000 thẻ mỗi môn" so với hành vi thật — **đã giải quyết bằng cách sửa mã**

- **Nguồn A (S02 `README.md:249`):** "A deck of 3,000 cards per course".
- **Nguồn B (đo thật trên `67b5901`):** 6/7 môn cho 2.970–2.997. [E1]

**Bên nào đúng:** A là yêu cầu, B là hành vi — hành vi sai. **Đã sửa** ở `app.js:1275`; nay cả bảy môn ra 3.000. [E1 `evidence/v10/deck-regression.txt`]

#### 3.4 Viền focus: quy tắc chung so với hai ngoại lệ

- **Nguồn A (S02 `styles/…:88`):** `:focus-visible { outline: 3px solid var(--c-focus); outline-offset: 2px; }`.
- **Nguồn B (S02 `styles/…:89` và `:370`):** `main:focus { outline: none; }` và `.result-panel:focus { outline: none; }`. [E1]

**Chưa giải quyết.** Hai ngoại lệ này **có lý do hợp lệ** — `main` và bảng kết quả nhận focus bằng script sau khi chuyển màn, nên viền focus ở đó gây nhiễu thị giác. Nhưng hệ quả là hai phần tử có thể nhận focus mà không có dấu hiệu nhìn thấy. **Đề xuất giữ nguyên và ghi rõ lý do bằng chú thích**, không đổi hành vi (xem `08_PROPOSALS.md` ĐX-04). **Ghi vào ASSUMPTION_LOG là [A-V10-02].**

---

### 4. Yêu cầu ẩn và tiềm ẩn

| ID | Yêu cầu | Vì sao là LATENT / ẩn | Vì sao quan trọng |
|---|---|---|---|
| R-21 | Giảng viên duyệt nội dung | `README.md:253` tự thú "requires subject-matter review" nhưng chưa từng có | 30.520 câu, chưa ai có chuyên môn đọc; đây là rủi ro lớn nhất của sản phẩm |
| R-22 | Tiếp tục chỗ đang dở | mã đã lưu tiến độ, nhưng không ai viết thành yêu cầu | người học dùng nhiều lần |
| R-23 | **Không được để một con số hiển thị lệch khỏi sự thật** | lặp lại **ba lần**: tổng cổng (PR #32 rồi #37/#38), bộ thẻ (F01), số kiểm thử trong README (F10) | đây là **yêu cầu bao trùm** mà repo chưa bao giờ phát biểu |
| R-24 | **Có một nơi duy nhất nói sự thật về repo** | 4 thế hệ tài liệu, 17 con số sai | người mới vào repo không biết tin tệp nào |

R-23 là phát biểu quan trọng nhất của cả tài liệu này: **ba lỗi cùng một họ — giao diện hoặc tài liệu nói một con số mà mã không giữ.** Nó đáng được nâng thành một bất biến có kiểm thử (xem `04_IMPROVEMENTS.md` Imp-03).

---

### 5. Truy vết ngược: mỗi nguồn đã sinh ra yêu cầu nào

| Nguồn | Số yêu cầu | Yêu cầu P0 |
|---|---:|---|
| S01 GOAL | 3 (R-01, R-02, R-19) | R-01, R-02, R-19 |
| S02 README/tài liệu | 16 | R-02, R-03, R-04, R-05, R-21 |
| S03+S04 issue | 0 | — |
| S05 PR mở | 1 (R-04) | R-04 |
| S06 PR merge | 9 | R-01, R-03, R-04, R-06, R-19 |
| S07 PR từ chối | 0 | — |
| S08 thảo luận | không truy cập được — **[UNKNOWN: tắt trong cài đặt repo]** | — |
| S09 TODO | 0 | — |
| S10 chú thích mã | 8 | R-03, R-05, R-06, R-19 |
| S11 commit | 3 | R-01, R-02 |
| S12 release | 0 | — |

**Phủ sóng:** mọi yêu cầu có ≥1 nguồn; mọi P0 có ≥2 nguồn; 4 nguồn trống được ghi nhận thay vì bỏ qua im lặng.
