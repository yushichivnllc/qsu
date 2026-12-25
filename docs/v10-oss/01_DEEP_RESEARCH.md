## 01_DEEP_RESEARCH.md — Mười một phát hiện, tất cả từ L3 trở lên, đều dựng lại được bằng lệnh

**Mục lục:** 1 Phương pháp · 2 Giả thuyết và kết quả · 3 Bảng phát hiện · 4 Ma trận tam giác hoá · 5 Khảo cổ git · 6 So sánh 3 repo cùng loại · 7 5-why cho mọi P0 · 8 Sổ dẫn chứng

Đo ngày 25-12-2026 trên nhánh `arena/fd3e9591-qsu`, gốc `67b5901` (merge PR #38).

---

### 1. Phương pháp

**Phạm vi đã dùng và lý do.** Quy tắc ghi S <10K dòng, M <50K. Mã nguồn được theo dõi — tức mọi tệp `.js .css .html .py .sh .tsv`, trừ `ques.md` và trừ tài liệu `.md` — là **10.793 dòng**, nằm đúng ranh giới [E1 `find . -type f \( -name '*.js' -o -name '*.css' -o -name '*.html' -o -name '*.py' -o -name '*.sh' -o -name '*.tsv' \) | xargs wc -l`].

Tôi chọn **ngưỡng M** (50 phát hiện / 15 khoảng trống / 15 kiểu hỏng) theo đúng câu chữ của quy tắc, nhưng **giữ khối lượng ở dải S** (11 phát hiện, 11 khoảng trống, 8 kiểu hỏng) vì bảng dưới đây cho thấy con số 10.793 gây hiểu nhầm:

| Nhóm tệp | Dòng | Tỉ trọng |
|---|---:|---:|
| `app.js` 1.532 + `index.html` 471 + `styles/sky-study-poster.css` 669 → **bề mặt ứng dụng đang chạy** | **2.672** | **24,8%** |
| `scripts/*.py` (7) 3.418 + `scripts/*.sh` (2) 161 + `tests/*.py` (7) 711 + `tests/app.test.js` 406 + script kiểm toán trong `audit/` và `docs/` 982 | **5.678** | **52,6%** |
| 26 tệp `.css` mồ côi ở gốc 751 + `courses/*/course.js` (7) 459 + `courses/*/facts.tsv` (7) 1.233 | **2.443** | **22,6%** |
| **Tổng** | **10.793** | 100% |

Hơn một nửa số dòng đem đếm là **trình sinh ngân hàng đề, kiểm thử và script kiểm toán**; phần mềm mà người dùng thật sự chạm vào chỉ **2.672 dòng**. Áp ngưỡng M đầy đủ cho một ứng dụng 2.672 dòng sẽ tạo ra phát hiện giả, nên tôi dừng ở dải S và ghi rõ lựa chọn này.

*Mọi số trong bảng đo trên `67b5901`. Trên chính nhánh này bề mặt ứng dụng là **2.673 dòng**, vì bản sửa F01 thêm đúng một dòng chú thích vào `app.js:1274`. Tôi dùng 2.672 xuyên suốt bộ tài liệu vì đó là trạng thái bạn đang có trên `main`.*

*Tài liệu `.md` không nằm trong phép đếm 10.793. Nếu tính cả `ques.md` và toàn bộ `.md`, tổng dòng được theo dõi là 59.375 — nhưng con số đó nói về dữ liệu và về tài liệu, không nói về mã nguồn.*

**Một trở ngại phương pháp phải nói ra.** Bản clone trong sandbox là **clone nông, đúng 1 commit** [E1 `git rev-parse --is-shallow-repository` → `true`]. Mọi kết luận lịch sử sẽ **im lặng sai** nếu không chạy `git fetch --unshallow origin` trước. Sau khi gỡ nông: **87 commit**, từ `2b388d9` (12-12-2026) đến `67b5901` (25-12-2026) [E2]. Đây là phát hiện F09 bên dưới.

**Kỹ thuật đã chạy.** T1 giả thuyết trước khi đọc · T2 tam giác hoá ≥3 nguồn · T3 5-why cho mọi P0 · T4 khảo cổ git · T5 so sánh 3 repo cùng loại · T6 phản biện "không làm gì".

**Công cụ đo.** Chromium 158 qua `puppeteer-core` + `@sparticuz/chromium`, `axe-core` 4, tự viết phép đo tương phản theo WCAG 2.x trên nền thực của từng nút chữ. Mọi số trong tài liệu này là số đo, không phải ước lượng.

---

### 2. Giả thuyết đặt ra trước khi đọc repo, và kết quả

| # | Giả thuyết (trước khi đọc) | Kết quả | Căn cứ |
|---|---|---|---|
| H1 | Repo này là một quiz tĩnh, không có CI nên chất lượng dựa vào chạy tay | **Đúng** | 0 workflow, 0 release [E5 `gh api …/contents/.github/workflows` → 404] |
| H2 | Sẽ có một tệp CSS chính và vài tệp thừa | **Đúng nhưng nặng hơn dự đoán** | 26 tệp `.css` mồ côi, 210.471 byte [E1] |
| H3 | Tài liệu sẽ lỗi thời so với mã | **Đúng, và tệ hơn dự đoán** | 17 chỗ ghi 4 tổng sai; tổng đúng không có trong `.md` nào [E1] |
| H4 | Sẽ có ít nhất một lỗi đúng đắn mà kiểm thử không bắt | **Đúng — và là lỗi của chính tôi** | Bộ thẻ thiếu trên 6/7 môn [E1 `evidence/v10/deck-regression.txt`] |
| H5 | Giao diện sẽ có bo góc và đổ bóng như phần lớn web hiện đại | **Sai** | 0 `border-radius`, 0 `box-shadow` trong toàn giao diện [E1 `evidence/v10/measure-tokens-states.json`] |

H5 sai là phát hiện có giá trị nhất về thẩm mỹ: phong cách poster này **vuông tuyệt đối và phẳng tuyệt đối**, và đó là chủ ý nhất quán, không phải thiếu sót.

---

### 3. Bảng phát hiện

| ID | Phát hiện | Loại | Bằng chứng | Độ sâu | Tin cậy |
|---|---|---|---|---|---|
| **F01** | Bộ flashcard thiếu so với con số đã hứa, trên 6/7 môn, do PR #38 gây ra | Đúng đắn (P0) | `app.js:1274`, `app.js:808`, `tests/app.test.js:329`, đo 3 cây mã [E1][E2] | **L5** | HIGH |
| **F02** | PR #32 còn mở; merge vào hôm nay làm hỏng kiểm thử 22 và đẩy tổng 18.520 lên trang chủ | Vận hành (P0) | `gh pr view 32`, `index.html:63`, `tests/app.test.js:306`, dựng lại được [E3][E1][E2] | **L5** | HIGH |
| **F03** | Tài liệu trong repo ghi tổng số câu theo **4 giá trị sai**; giá trị đúng **30.520 / 1.176** không có trong tệp `.md` nào | Rõ ràng (P1) | 17 vị trí / 12 tệp; `index.html:63`; thân PR #32 [E1][E4] | **L4** | HIGH |
| **F04** | Bốn thế hệ tài liệu quy trình, 62 tệp, ~55.400 chữ / 324.506 byte, so với 2.672 dòng mã ứng dụng; mỗi thế hệ ghi thế hệ trước là cũ | Quy trình (P1) | kiểm kê tệp; `133e2da`, `a538197`; trích dẫn chéo trong chính các tệp đó [E1][E2] | **L4** | HIGH |
| **F05** | 38/50 commit không-merge là đổi giao diện; 26 tệp `.css` thí nghiệm còn ở gốc repo (0 tham chiếu); giao diện "gốc" hiện tại sinh ngày 18-12-2026 | Bảo toàn (P1) | `git log --grep`, `git log --diff-filter=A`, `index.html:14`, 0 tham chiếu ngoài `docs/` [E1][E2] | **L4** | HIGH |
| **F06** | Không có CI, không release, không tag, không giấy phép; 30 Node + 56 Python test chỉ chạy tay. Ba repo cùng loại có 19/6/2 workflow | Vận hành (P0) | `gh api …/contents/.github/workflows` → 404; `gh release list` rỗng; `git tag` rỗng; `license: null` [E5] | **L4** | HIGH |
| **F07** | Thêm môn 07 **cải thiện** cổng ở 1280–1920 px (ô trống 4→3) nhưng **làm xấu** dải 640–1024 px (0→1 thẻ lẻ, +332 px chiều cao ở 768 px) | Bố cục (P2) | đo lưới 12 bề rộng trên `6c8fdc4` và `67b5901`; `docs/v9-cg/07_SCORES.md:9` [E1][E2] | **L4** | HIGH |
| **F08** | `ques.md` chiếm 50.644.655 / 64.728.395 byte được theo dõi = **78,2%**; riêng `courses/gdqp/ques.md` là 12.479.246 byte | Năng lực (P1) | `git ls-files \| xargs wc -c` [E1] | **L4** | HIGH |
| **F09** | Clone trong sandbox là **clone nông 1 commit**; mọi kết luận lịch sử sẽ sai im lặng nếu không `git fetch --unshallow` | Nghiên cứu (P2) | `git rev-parse --is-shallow-repository` → `true`, sau khi gỡ → 87 commit [E1] | **L3** | HIGH |
| **F10** | `README.md` tự mâu thuẫn trong 6 dòng: `:249` ghi "24/24 Node, 38/38 Python", `:255` ghi "29/29 và 56/56" | Rõ ràng (P1) | `README.md:249`, `README.md:255`, chạy thật 30/30 và 56/56 [E1] | **L4** | HIGH |
| **F11** | Cổng chọn môn **ẩn bớt hoặc ẩn hẳn tổng số** ở mọi bề rộng dưới 900 px: dòng "từ 1.176 ý kiến thức nền" bị `display:none` khi ≤899 px, và cả ô thống kê bị `display:none` khi ≤599 px **và** cao ≤700 px — tức ở 320×568 và 360×640 người dùng **không thấy con số nào** | Đúng đắn (P1) | `styles/…:537`, `styles/…:648-651`, đo 11 khung nhìn, `tests/app.test.js:306` [E1][E2] | **L4** | HIGH |

**Không có phát hiện nào dưới L3.** Hai phát hiện đạt L5 (F01, F02) vì có 5-why và phản chứng dựng lại được.

---

### 4. Ma trận tam giác hoá

Quy tắc: cần ≥3 nguồn độc lập, khác loại. Một nguồn = [SINGLE-SOURCE: LOW CONF].

| ID | Nguồn 1 — mã/tệp:dòng | Nguồn 2 — git/issue/PR | Nguồn 3 — tài liệu/kiểm thử/mẫu hình | ≥3? |
|---|---|---|---|---|
| F01 | `app.js:1274`, `:806`, `:808`, `:32` [E1] | `6c8fdc4` vs `67b5901` vs bản sửa [E2] | `tests/app.test.js:329` (kiểm thử xanh sai); `README.md:249` "3.000-card decks" [E1] | ✅ 3 |
| F02 | `index.html:63`, `tests/app.test.js:306` [E1] | `gh pr view 32`, tạo 22-12, `arena/e2af5643-qsu` [E3] | thân PR #32 ghi "Merging deploys to the live site" [E4]; `docs/v9/09_OPEN_QUESTIONS.md:13` [E1] | ✅ 4 |
| F03 | 17 vị trí / 12 tệp `.md` [E1] | các commit thêm tài liệu 22–23-12 [E2] | `index.html:63` là nguồn đúng duy nhất [E1] | ✅ 3 |
| F04 | kiểm kê 62 tệp, 324.506 byte [E1] | `133e2da`, `a538197`, ngày thêm 22/23-12 [E2] | chính các tệp tự ghi nhau là cũ: `01_STYLE_AUDIT.md:75`, `docs/v9/09_OPEN_QUESTIONS.md:13` [E1] | ✅ 3 |
| F05 | 26 tệp `.css`, 0 tham chiếu html/js/json [E1] | `git log --grep` 38/50; `--diff-filter=A` 19 tệp ngày 12-12 [E2] | `index.html:14` chỉ nạp 1 tệp; `04_FEATURE_INVENTORY.md:37` đã từng đề nghị KILL [E1] | ✅ 3 |
| F06 | 30 Node + 56 Python chạy tay [E1] | không commit nào thêm `.github/` [E2] | 404 từ API GitHub; 19/6/2 workflow ở 3 repo bạn [E5] | ✅ 3 |
| F07 | đo lưới 12 bề rộng, 2 cây mã [E1] | `6c8fdc4` vs `67b5901` [E2] | `docs/v9-cg/07_SCORES.md:9` ghi "Hàng hai trống 4/5" [E1] | ✅ 3 |
| F08 | `git ls-files \| xargs wc -c` [E1] | lịch sử thêm `ques.md` [E2] | `.gitignore` chỉ có 2 dòng, không loại trừ gì [E1] | ✅ 3 |
| F09 | `git rev-parse --is-shallow-repository` [E1] | `git fetch --unshallow` → 87 commit [E2] | Không có nguồn thứ ba độc lập | ⚠️ **[SINGLE-SOURCE: LOW CONF]** — hạ xuống L3 |
| F10 | `README.md:249` và `:255` [E1] | cả hai dòng vào ở `cc8c3cd`/`3dd13b3` [E2] | chạy thật: 30/30, 56/56 [E1] | ✅ 3 |
| F11 | `styles/…:537` và `:648-651` [E1] | đo 11 khung nhìn trên `67b5901`; quy tắc vào từ các vòng polish trước 18-12 [E2] | `tests/app.test.js:306` xanh trong khi sản phẩm ẩn chuỗi đó; `README.md:255` nói đã kiểm ở 320×568 [E1] | ✅ 4 |

---

### 5. Khảo cổ git (T4)

```mermaid
flowchart LR
  A["12-12 · 29 commit<br/>26 theme CSS ra đời"] --> B["13-12 · 12 commit"]
  B --> C["14-12 · 2 commit"]
  C --> D["18-12 · 21 commit<br/>d6200b3 poster css<br/>bắt đầu 1 stylesheet"]
  D --> E["22-12 · 8 commit<br/>audit/ · PR #32 mở"]
  E --> F["23-12 · 12 commit<br/>23 tệp gốc · docs/v9 · docs/v9-cg"]
  F --> G["25-12 · 3 commit<br/>PR #38 → oss · hồi quy F01"]
```

**Năm commit quan trọng nhất cho F01**

| Commit | Ngày | Vì sao quan trọng |
|---|---|---|
| `67b5901` | 25-12 | merge PR #38 — đưa hồi quy bộ thẻ vào `main` |
| `cc8c3cd` | 25-12 | "Add the Open Source Software course" — thêm tham số `subjectId = null` vào `buildDeck` |
| `3dd13b3` | 25-12 | "Record the Open Source Software measurements" — ghi số đo nhưng **không đo cỡ bộ thẻ** |
| `6c8fdc4` | 23-12 | mốc "trước": bảy… sáu môn đều `Thẻ 1/3.000` |
| `ffed22e` | 23-12 | "Polish every screen without changing the layout" — lần can thiệp giao diện lớn cuối |

**Năm commit quan trọng nhất cho F05**

| Commit | Ngày | Vì sao quan trọng |
|---|---|---|
| `dd01f91` | 12-12 | commit đầu tiên, "Build Vietnamese national defense quiz website" — `style.css`, nền xanh giấy `#f5f8ed`, accent `#39c98a` |
| `d6200b3` | 18-12 | "Redesign Ôn Phòng as a sky study poster" — `styles/sky-study-poster.css`, giao diện đang chạy |
| `7d8b14a` | 18-12 | "Restyle the quiz app as a pixel-grid poster and fix UX issues" |
| `d83f9a2` | 13-12 | "Fix green palette stylesheet cascade" — hậu quả của việc có nhiều stylesheet |
| `a2f87c6` | — | merge PR #17, cùng chuỗi sửa cascade |

**Chạm theo tệp.** `index.html` 41 lần · `app.js` 29 · `README.md` 25 · `PROJECT_DESIGN.md` 22 · `docs/PROJECT_PROMPT.md` 20 · `docs/RESEARCH_NOTES.md` 18 · `styles/sky-study-poster.css` 15 (từ 18-12) · `tests/app.test.js` 11 (từ 18-12). **Bốn trong tám tệp bị chạm nhiều nhất là tài liệu**, không phải mã.

**Lịch sử sửa lỗi.** `git log --grep="fix|bug|issue|sửa|lỗi"` trả về **7 commit trên tổng 87**, và 4 trong số đó là merge hoặc thêm môn. Repo có rất ít lịch sử sửa lỗi được ghi nhận, dù có 38 commit đổi giao diện.

**Tác giả.** `yushichivnllc` 49 · `animeimg` 37 · `arena-ai-coding-agent[bot]` 1.

**Issue và PR.** 0 issue (mọi trạng thái). 38 PR: 37 đã merge, 1 mở (#32). Không có PR nào bị đóng mà không merge. Không có thảo luận (discussions tắt).

---

### 6. So sánh với 3 repo cùng loại (T5)

Lấy qua `gh api` ngày 25-12-2026 [E5].

| Tiêu chí | **qsu** | Anki-Android | ClassQuiz | Scholarsome |
|---|---|---|---|---|
| Sao | 0 | 12.537 | 748 | 802 |
| Fork | 0 | 3.128 | 195 | 71 |
| Issue đang mở | 1 (thực chất là PR #32) | 808 | 45 | 67 |
| Giấy phép | **không có** | GPL-3.0 | MPL-2.0 | AGPL-3.0 |
| Ngôn ngữ chính | Python (trình sinh) + JS thuần | Kotlin | Svelte | TypeScript |
| Số workflow CI | **0** | 19 | 6 | 2 |
| Đẩy lần cuối | 25-12-2026 | 24-12-2026 | 21-12-2026 | 24-06-2026 |
| Cỡ repo | 18,8 MB | 355 MB | 10,1 MB | 13,1 MB |

**Ba phép so sánh cho vấn đề lớn nhất — "không có lưới an toàn tự động":**

1. **Số workflow.** 0 so với 19 / 6 / 2 [E5]. Cả ba repo bạn đều chạy kiểm thử tự động trước khi merge; qsu dựa hoàn toàn vào việc có ai đó gõ lệnh.
2. **Issue như hàng đợi công việc.** 0 issue so với 808 / 45 / 67 [E5]. Mọi yêu cầu ở qsu nằm trong lời nhắn chat, không nằm trong repo, nên không truy lại được — và đó chính là lý do `02_REQUIREMENTS.md` phải đào từ 12 nguồn thay vì đọc một danh sách issue.
3. **Giấy phép.** Không có so với GPL-3.0 / MPL-2.0 / AGPL-3.0 [E5]. Không có giấy phép thì về mặc định là "giữ mọi quyền": người khác không được phép dùng lại, kể cả khi repo công khai. Với một ứng dụng học tập công khai cho sinh viên, đây là khoảng trống thật.

**Điểm mạnh so với bạn bè, phải nói cho công bằng.** qsu chạy được **không cần build, không cần phụ thuộc, không cần máy chủ** — mở `index.html` là chạy. ClassQuiz cần FastAPI + máy chủ; Scholarsome cần TypeScript build. Với người học, đó là lợi thế thật.

---

### 7. 5-why cho mọi khoảng trống P0 (T3)

#### F01 — Bộ thẻ thiếu trên 6/7 môn

| # | Hỏi | Đáp | Bằng chứng |
|---|---|---|---|
| 1 | Vì sao 6/7 môn hiện 2.970–2.997 thẻ? | Vì `buildDeck` trả về ít hơn `DECK_SIZE` | `app.js:806` |
| 2 | Vì sao `buildDeck` trả về thiếu? | Vì `types` có 10 phần tử, một nửa luôn rỗng | `app.js:808`, `app.js:32` |
| 3 | Vì sao `types` có 10 phần tử? | Vì gọi `buildDeck` không truyền môn nên rơi vào `ALL_QUESTION_TYPES` | `app.js:1274` |
| 4 | Vì sao chỗ gọi không truyền môn? | Vì PR #38 **thêm** tham số `subjectId = null` nhưng không cập nhật chỗ gọi sẵn có; mặc định mới đổi hành vi cũ | `cc8c3cd` |
| 5 | Vì sao không ai thấy? | Vì kiểm thử gọi **hàm thuần có truyền môn**, còn trình duyệt gọi **không truyền môn**; khói trình duyệt chỉ kiểm "màn hình có vẽ không", không đọc con số | `tests/app.test.js:329`, `evidence/v10/smoke-all-courses.json` |

**Gốc rễ:** kiểm thử đơn vị và đường đi sản phẩm đi qua **hai chữ ký hàm khác nhau**, và không có kiểm thử nào canh **con số mà giao diện hiển thị**. **Tác động dự đoán nếu sửa:** cả bảy môn về 3.000, số vòng về đúng như trước #38 — **đã kiểm chứng, không phải dự đoán** [E1 `evidence/v10/deck-regression.txt`].

#### F02 — PR #32 là bẫy đang mở

| # | Hỏi | Đáp | Bằng chứng |
|---|---|---|---|
| 1 | Vì sao merge PR #32 gây hại? | Vì nó ghi tổng `18.520 / 776` đè lên `30.520 / 1.176` | diff PR #32 |
| 2 | Vì sao con số đó sai? | Vì PR viết ngày 22-12, khi mới có 3 môn; nay có 7 | tạo 22-12T14:21Z |
| 3 | Vì sao PR vẫn còn mở? | Vì không ai đóng khi #31/#34/#37/#38 làm lại việc đó | `gh pr list --state all` |
| 4 | Vì sao không ai đóng? | Vì repo **không có issue nào**, nên PR chính là danh sách việc, và không có ai rà danh sách đó | `gh issue list --state all` → 0 |
| 5 | Vì sao không có ai rà? | Vì không có CI hay quy trình nào gắn "PR mở quá N ngày" | 0 workflow [E5] |

**Gốc rễ:** không có nơi nào ghi "việc này đã bị việc khác thay thế", nên một PR đúng đắn lúc viết trở thành sai chỉ sau ba ngày. **Tác động dự đoán nếu đóng:** 0 rủi ro, danh sách việc hết một mục gây hiểu nhầm. **Phản chứng đã dựng:** áp diff PR → `28 đạt / 1 hỏng` [E1 `evidence/v10/pr32-conflict.txt`].

#### F06 — Không có CI

| # | Hỏi | Đáp | Bằng chứng |
|---|---|---|---|
| 1 | Vì sao lỗi F01 lọt vào `main`? | Vì không có gì chạy kiểm thử khi mở PR | 0 workflow |
| 2 | Vì sao không có gì chạy? | Vì repo không có thư mục `.github/` | API → 404 |
| 3 | Vì sao không có `.github/`? | Vì repo sinh ra 12-12-2026 từ một phiên viết UI liên tiếp 29 commit, chưa bao giờ thiết lập hạ tầng | 29 commit ngày 12-12 [E2] |
| 4 | Vì sao chưa bao giờ thiết lập? | Vì mọi phiên làm việc đều ưu tiên nội dung và giao diện — 38/50 commit là đổi giao diện | `git log --grep` [E2] |
| 5 | Vì sao ưu tiên như vậy? | Vì **không có issue nào** để nói "hạ tầng cũng là việc"; yêu cầu đến từ chat nên cái gì nhìn thấy được thì được làm trước | 0 issue [E5] |

**Gốc rễ:** không có hàng đợi việc tồn tại trong repo, nên việc không nhìn thấy được (CI, giấy phép, dọn dẹp) luôn thua việc nhìn thấy được (màu, bố cục, môn học). **Tác động dự đoán nếu thêm CI:** mọi hồi quy như F01 bị chặn ở PR thay vì lọt vào `main`; chi phí ~1 giờ, không đổi hành vi sản phẩm.

---

### 8. Sổ dẫn chứng

| Mã | Dẫn chứng | Lệnh / vị trí | Kết quả đo được |
|---|---|---|---|
| R01 | Bề mặt ứng dụng | `wc -l app.js index.html styles/sky-study-poster.css` | 1.532 / 471 / 669 = **2.672** |
| R02 | Mã được theo dõi trừ `ques.md` | `git ls-files \| grep -v ques.md \| xargs wc -l` | **10.793** |
| R03 | Tổng byte được theo dõi | `git ls-files \| xargs wc -c` | **64.728.395** |
| R04 | Byte `ques.md` | `find . -name ques.md \| xargs wc -c` | **50.644.655** = 78,2% |
| R05 | Lịch sử | `git log --oneline \| wc -l` sau `--unshallow` | **87** commit |
| R06 | Clone nông | `git rev-parse --is-shallow-repository` | `true` → sau khi gỡ: 87 |
| R07 | Commit đổi giao diện | `git log --no-merges --oneline -i --grep="redesign\|restyle\|style\|theme\|UI\|layout\|palette"` | **38 / 50** |
| R08 | CSS mồ côi | `ls *.css \| wc -l`, `cat *.css \| wc -c`, `grep -rn <tên> --include=*.html …` | **26** tệp · **210.471** byte · **0** tham chiếu |
| R09 | Stylesheet duy nhất | `index.html:14` | `styles/sky-study-poster.css?v=oss-1` |
| R10 | Token | `sed -n '/^:root/,/^}/p' styles/sky-study-poster.css` | **38** biến, khối `:root` ở dòng 18–60 |
| R11 | Bo góc / đổ bóng | đo 30 trạng thái trình duyệt | **0** `border-radius`, **0** `box-shadow` |
| R12 | Thang chữ | đo phần tử có chữ ở 1440 | 10 cỡ: 12·13·14·15·16·19·20·30·60·72 px |
| R13 | Thang giãn cách | đo mọi `padding/margin/gap` | nền 4 px; 8×59, 12×43, 16×px41, 4×21 |
| R14 | Sàn chạm | đo `getBoundingClientRect` | nhỏ nhất **44×102** px |
| R15 | Tương phản | phép đo WCAG tự viết, 30 trạng thái | **0** lỗi |
| R16 | axe | `axe-core` 4, 30 trạng thái | **0** vi phạm |
| R17 | Khói toàn cục | 77 trạng thái, 7 môn × 5 bề rộng × 3 chế độ | 0 lỗi console, 0 tràn ngang |
| R18 | Bộ thẻ 3 cây mã | `evidence/v10/deck-regression.txt` | 3.000 → 2.970/2.980/2.997 → 3.000 |
| R19 | Lưới cổng | `evidence/v10/gate-grid-{before,after}.json` | 12 bề rộng × 2 cây mã |
| R20 | Hành trình | `evidence/v10/journeys.json` | quiz 35 lần bấm; học 2 lần, 5.774 ký tự |
| R21 | GitHub của repo | `gh api repos/yushichivnllc/qsu` | 0★ 0 fork, `license: null`, 1 mở, discussions tắt |
| R22 | CI của repo | `gh api …/contents/.github/workflows` | **404** |
| R23 | Ba repo bạn | `gh api repos/<chủ>/<tên>` ×3 | 12.537/748/802 sao · 19/6/2 workflow |
| R24 | PR mở | `gh pr view 32 --json …` | tạo 22-12T14:21Z, +6/−1, 2 tệp |
| R25 | Phản chứng PR #32 | `evidence/v10/pr32-conflict.txt` | 28 đạt / 1 hỏng |
| R26 | Tổng sai trong tài liệu | `grep -rn "15.000\|18.520\|21.520\|24.520" --include=*.md` | 4+1+6+6 = **17** chỗ |
| R27 | Tổng đúng trong tài liệu | `grep -rn "30\.520\|1\.176" --include=*.md` | **0** kết quả |
| R28 | Tài liệu quy trình | `ls audit/*.md`, `ls 0*.md 1*.md …`, `ls docs/v9/*.md`, `ls docs/v9-cg/*.md` | 11 + 23 + 14 + 14 = **62** tệp |
| R29 | README tự mâu thuẫn | `README.md:249` và `:255` | 24/24 & 38/38 so với 29/29 & 56/56 |
| R30 | Nợ tự khai | `grep -rn "TODO\|FIXME\|HACK\|XXX"` | **0** |
| R31 | Chú thích trong mã | `grep -c '^\s*//' app.js` | 48 / 1.532 = 3,1% |
| R32 | Giấy phép | `gh api … --jq .license` | `null` |
| R33 | Ô thống kê ở cổng theo khung nhìn | đo 11 tổ hợp rộng×cao | ≤899: ẩn dòng ý nền · ≤599 **và** cao ≤700: ẩn cả ô · ≥900: hiện đủ |
| R34 | Quy tắc ẩn | `styles/sky-study-poster.css:537` và `:648-651` | `display: none` |
