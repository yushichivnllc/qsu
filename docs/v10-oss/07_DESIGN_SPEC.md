## 07_DESIGN_SPEC.md — Đặc tả để dựng tiếp: token, thành phần, trạng thái, và hợp đồng dữ liệu

**Mục lục:** 1 Token · 2 Thành phần · 3 Trạng thái · 4 Hợp đồng dữ liệu · 5 Điểm neo dòng trong mã · 6 Sơ đồ màn hình

Đây là bản mô tả **hiện trạng**, viết để một người thiết kế hoặc lập trình viên có thể tiếp tục mà không phải đọc lại 2.672 dòng mã. Mọi giá trị đều kèm vị trí dòng.

---

### 1. Token

#### 1.1 Bảng token đầy đủ (`styles/sky-study-poster.css:19-60`, 38 biến, khối `:root` mở ở dòng 18)

| Nhóm | Biến | Giá trị | Dòng |
|---|---|---|---|
| Nền | `--c-bg` | `#000000` | 19 |
| | `--c-surface` | `#0e1006` | 20 |
| | `--c-surface-2` | `#171a0b` | 21 |
| Đường | `--c-grid` | `#181818` | 22 |
| | `--c-line` | `#24271a` | 23 |
| | `--c-olive` | `#354003` | 24 |
| | `--c-line-strong` | `#636950` | 25 |
| | `--c-border` | `#7a8066` | 26 |
| | `--c-tag-line` | `#ababa9` | 27 |
| Chữ | `--c-ink` | `#ffffff` | 28 |
| | `--c-ink-body` | `#d5deab` | 29 |
| | `--c-ink-muted` | `#a3a89a` | 30 |
| Nhấn theo môn | `--c-lime` | `#c8f401` | 31 |
| | `--c-yellow` | `#ffff01` | 32 |
| | `--c-cyan` | `#67e8f9` | 33 |
| | `--c-web` | `#fb923c` | 34 |
| | `--c-cg` | `#5c9dff` | 35 |
| | `--c-oss` | `#f472b6` | 36 |
| Tím | `--c-violet-600` | `#9d62ff` | 37 |
| | `--c-violet-400` | `#b47dff` | 38 |
| | `--c-violet-300` | `#cb98ff` | 39 |
| Tín hiệu | `--c-error` | `#ff7d99` | 40 |
| | `--c-on-accent` | `#000000` | 41 |
| | `--c-focus` | `var(--c-violet-400)` | 42 |
| | `--accent` | `var(--c-lime)` | 43 |
| | `--px-2` | `#ffffff` | 44 |
| Phông | `--font-display` | `'Handjet', 'Be Vietnam Pro', system-ui, sans-serif` | 45 |
| | `--font-body` | `'Be Vietnam Pro', system-ui, sans-serif` | 46 |
| Hình học | `--wrap` | `1200px` | 47 |
| | `--gutter` | `clamp(12px, 3vw, 32px)` | 48 |
| | `--cell` | `29px` | 49 |
| | `--header-h` | `68px` | 50 |
| Chuyển động | `--dur` | `120ms` | 51 |
| | `--dur-slow` | `240ms` | 52 |
| | `--ease` | `cubic-bezier(.2, 0, 0, 1)` | 53 |
| Đo đạc | `--measure` | `84ch` | 54 |
| Hoa văn | `--grid-lines` | 2 `linear-gradient` | 55-57 |
| | `--glow` | 1 `radial-gradient` | 58-60 |

#### 1.2 Thang chữ đang dùng

| px | Vai trò | Số chỗ đếm được ở 1440 |
|---:|---|---:|
| 72 | số liệu lớn ở cổng | 1 |
| 60 | `h1` cổng | 1 |
| 30 | tiêu đề khối, `h2` lớn | 9 |
| 20 | dẫn nhập, `h3` | 14 |
| 19 | `.section-kicker` (`styles/…:108`) | 2 |
| 16 | thân bài lớn | 1 |
| 15 | thân bài | 8 |
| 14 | nhãn điều khiển | 8 |
| 13 | chữ nhỏ | 5 |
| 12 | chữ phụ, nhãn thẻ | 12 |

Độ đậm: **400 · 600 · 700**, không có 500.

#### 1.3 Thang giãn cách

Nền **4 px**. Đang dùng: `4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 36` px. Ba giá trị chiếm phần lớn: `8` (59 chỗ), `12` (43 chỗ), `16` (41 chỗ).

#### 1.4 Thang viền và hình dạng

| Độ dày | Dùng ở |
|---|---|
| `0` | `.text-button` (dòng 106), `.subject-card` (dòng 152) — không viền, dựa vào màu nền và chân thẻ |
| `1px` | `.main-nav button` / `.header-switch` (dòng 118), `.syllabus-topic` (dòng 423) |
| `2px` | `.button` (99), `.module-card` (232), `.mode-option` (257), `.topic-card` (292), `.answer` (331), `.study-mode` (397), `.study-topic` (445), `.toggle` (471) |
| `3px` | **chỉ** viền focus (dòng 88) |

`border-radius`: **không có giá trị nào khác 0px** trong toàn tệp. `box-shadow`: **không có**.

---

### 2. Thành phần

| Thành phần | Dòng CSS | Vai | Trạng thái phải có |
|---|---|---|---|
| `.svg-defs` / `.sr-only` | 90-91 | hình ẩn và chữ cho trình đọc màn hình | luôn ẩn về thị giác |
| `.skip-link` | 92-93 | bỏ qua điều hướng | ẩn trên màn hình (`top: -80px`), hiện khi focus (`top: 8px`) |
| `.main-nav button`, `.header-switch` | 118 | điều hướng chính | thường · hover · `aria-current` · focus |
| `.button` | 99 | nút chính | thường · hover · disabled · focus · `.button-outline` · `.button-solid` |
| `.text-button` | 106 | nút dạng liên kết | thường · hover (đổi màu gạch chân) · focus |
| `.subject-card` | 152 | thẻ môn ở cổng | thường · hover · focus · màu `--accent` riêng theo môn |
| `.subject-card-action` | 173 | chân thẻ môn | thường · khi thẻ được focus thì nền `--accent`, chữ `--c-on-accent` |
| `.module-card` | 232 | thẻ module | thường · hover · `.is-active` · focus |
| `.study-mode` | 397 | thẻ chọn chế độ | thường · hover · focus |
| `.mode-option` | 257 | chọn cỡ lượt: **30 gọn · 50 vừa đủ (mặc định) · 60 chuyên sâu · 100 thử thách** (`index.html:386-389`) | thường · `.is-active` · `aria-pressed` |
| `.topic-card` | 292 | thẻ chủ đề | thường · `.is-active` · focus |
| `.study-topic` | 445 | dòng chủ đề ở màn Học | thường · `aria-current` · focus |
| `.answer` | 331 | phương án trả lời | thường · `.correct` · `.wrong` · đã khoá |
| `.toggle` | 471 | công tắc | thường · `aria-pressed="true"` |
| `.toast` | 504 | thông báo nổi | ẩn (`opacity:0`, `pointer-events:none`) · hiện |
| `.mode-status` | — | trạng thái đang tải / lỗi của từng chế độ | ẩn · đang tải · lỗi |
| `#trackFill`, `#deckFill` | 324, 476 | thanh tiến độ | `width: 0` → `%` |

---

### 3. Trạng thái — và cái nào tôi **chưa** kiểm được

| Trạng thái | Có tồn tại? | Đã kiểm trong phiên này? |
|---|---|---|
| Đang tải ngân hàng đề | có — `#bankStatus role="status"`, `.loading-badge.is-loading` chớp `--c-yellow` | **Có** — đã đi qua khi mở Flashcard |
| Lỗi tải dữ liệu | có — `.mode-status` với cờ lỗi, `console.error` | **[UNKNOWN: chưa dựng lại được trong phiên này]** |
| Lỗi tạo lượt | có — `#setupError role="alert"` | **[UNKNOWN: chưa dựng lại được]** |
| Bộ thẻ rỗng | có — `#cardPosition` "Thẻ 0/0", `#cardRound` rỗng (`app.js:1204-1205`) | **[UNKNOWN: chưa dựng lại được]** |
| Menu điện thoại mở/đóng | có — `#menuToggle`, Escape đóng và trả focus (`app.js:1493-1498`) | **[UNKNOWN: chưa bấm thử ở 390 trong phiên này]** |
| Toast hiện | có — `.toast` | **[UNKNOWN: chưa kích hoạt]** |
| Kết quả lượt | có | **Có** — `docs/v10-oss/evidence/after/shots/result-1440.png` |
| Câu đã trả lời | có — `.correct`, `.wrong`, khoá đáp án | **Có** — đã làm trọn lượt 30 câu |
| Tiến độ đã lưu, mở lại | có — `localStorage` `onphong.*` | **[UNKNOWN: chưa thử tải lại giữa chừng]** |

**Bốn trạng thái chưa kiểm được** là khoảng trống thật của phiên làm việc này, không phải của sản phẩm. Ghi vào `11_TRACE_LOG.md`.

---

### 4. Hợp đồng dữ liệu — thêm một môn mới cần đúng ngần này

```mermaid
flowchart TD
  A["courses/&lt;id&gt;/course.js<br/>id · number · title · short · accent ·<br/>anchorCount · questionCount · requiresDifficulty ·<br/>topics[] · modules[] · questionTypes[]"] --> D["app.js:3 COURSE_IDS"]
  A --> E["index.html: một .subject-card"]
  B["courses/&lt;id&gt;/facts.tsv<br/>các dòng '#' là chú thích và mốc '# ---- &lt;id&gt;-NN · &lt;nguồn&gt;'<br/>mỗi dòng 7 cột: id · chủ đề · ý đúng ·<br/>3 câu sai · nguồn"] --> F["chế độ Học"]
  C["courses/&lt;id&gt;/ques.md<br/># Ngân hàng N câu …<br/>mỗi câu: dạng · chủ đề · nguồn ·<br/>4 phương án A–D · **Đáp án: X** · **Vì sao:**"] --> G["Flashcard + Trắc nghiệm"]
  D --> H["SUBJECTS[id]"]
  E --> H
  H --> I["tổng cổng suy ra tự động<br/>tests/app.test.js:306 canh"]
```

| Tệp | Bắt buộc | Ràng buộc đã có kiểm thử canh |
|---|---|---|
| `course.js` | `id`, `number`, `title`, `short`, `accent`, `anchorCount`, `questionCount`, `topics`, `modules`, `questionTypes`, `requiresDifficulty` | số thứ tự `01`…`07` khớp `Object.keys(SUBJECTS)` — `tests/app.test.js:404` |
| `facts.tsv` | cột 1 `oss-NN-xxx`; câu sai không được trùng đáp án đúng; câu sai không được là đáp án viết lại | `load_facts()` trong trình sinh |
| `ques.md` | tiêu đề `# Ngân hàng N câu …`; 5 dạng câu; mọi chủ đề phải có câu | `validateBank` |

**Ba nơi phải sửa khi thêm môn, và chỉ ba nơi:** `COURSE_IDS` (`app.js:3`), một `.subject-card` trong `index.html`, và tổng ở `index.html:63` — tổng này **đã có kiểm thử canh** nên quên là đỏ ngay.

**Bài học F01 bổ sung nơi thứ tư phải để ý:** nếu môn mới khai `questionTypes` khác 5 dạng chuẩn, phải chắc rằng **mọi chỗ gọi `buildDeck` đều truyền `subjectId`**.

---

### 5. Điểm neo dòng trong mã — bảng tra nhanh

| Cần tìm | Ở đâu |
|---|---|
| Danh sách môn | `app.js:3` `COURSE_IDS` |
| Bản đồ màn → section | `app.js:37-44` `SCREEN_SECTIONS` |
| Mọi token | `styles/sky-study-poster.css:19-60` |
| Viền focus toàn cục | `styles/…:88` |
| Nút chính | `styles/…:99` `.button` |
| Thẻ môn | `styles/…:152` `.subject-card` |
| Phương án trả lời | `styles/…:331` `.answer` |
| Trình phân tích ngân hàng đề | `app.js:168` `parseQuestionBank` · `app.js:223` `validateBank` |
| Trình dựng bộ thẻ | `app.js:806` `buildDeck` · `app.js:461` `chooseRoundQuestions` |
| Chỗ dựng bộ thẻ trong trình duyệt | `app.js:1277` trong `prepareCards` |
| Tổng cổng trong HTML | `index.html:63` |
| Nạp stylesheet | `index.html:14` |
| Khoá lưu tiến độ | `onphong.stats`, `onphong.study.<id>`, `onphong.cards.<id>` |
| Phím tắt trắc nghiệm | `app.js:1511` |
| Phím tắt Flashcard | `app.js:1330-1345` `handleCardKey` |
| Thoát menu bằng Escape | `app.js:1493-1498` |
| Chú thích lý do bộ thẻ | `app.js:1274`, chỗ gọi đã sửa ở `app.js:1277` |

---

### 6. Sơ đồ màn hình

```mermaid
stateDiagram-v2
  [*] --> subjectGate
  subjectGate --> course: chọn 1 trong 7 môn
  course --> subjectGate: quay lại cổng
  course --> study: "Học"
  course --> cards: "Flashcard"
  course --> setup: "Trắc nghiệm"
  study --> course: quay lại
  cards --> course: quay lại
  setup --> quiz: "Bắt đầu"
  setup --> course: quay lại
  quiz --> quiz: câu tiếp theo (lượt 30 · 50 · 60 · 100 câu)
  quiz --> result: "Xem kết quả"
  result --> quiz: "Làm lượt mới" / "Ôn lại câu sai"
  result --> setup: "Đổi chủ đề"
```

| Chuyển màn | Số lần bấm | Đo được |
|---|---:|---|
| cổng → giới thiệu | 1 | `journeys.json` |
| giới thiệu → Học | 1 | tổng 2 lần từ lúc mở trang |
| giới thiệu → thẻ đầu tiên | 1 | tổng 2 lần |
| lật thẻ | +1 | tổng 3 lần |
| cổng → xong lượt 30 câu | 4 + 30 + 1 | **35 lần** |
