## 05_DESIGN_BRIEF.md — Đặc tả thiết kế để một người thiết kế bắt tay vào việc mà không phải đoán lại

**Mục lục:** 1 Ràng buộc · 2 Dấu vân tay phải giữ · 3 Hệ thiết kế đang có · 4 Khoảng trống thẩm mỹ thật · 5 Điều cấm

Tài liệu này mô tả giao diện **đang chạy ở `67b5901`** bằng số đo, không bằng cảm tính. Ảnh hưởng thẩm mỹ đính kèm: **[UNKNOWN: lời nhắn này không có IMAGE]** — hướng thẩm mỹ lấy từ chính giao diện "Lưới pixel" đang có.

---

### 1. Ràng buộc

| Ràng buộc | Giá trị | Nguồn |
|---|---|---|
| REDESIGN_CONSENT | **NO** | lời nhắn này không chứa từ khoá đồng ý nào |
| Chế độ đang bật | **POLISH** (tự động, luôn bật) | I7 |
| Chế độ bị chặn | **REDESIGN** | I10 |
| Chế độ đề xuất | **PROPOSE** — nêu ≥2 phương án, **không áp dụng** | I9 |
| Phạm vi polish | 10 lớp, **chỉ cộng thêm**: tương phản, chữ, giãn cách, màu, đổ bóng, viền, biểu tượng, chuyển động, vi mô, quang học | I11 |
| Ranh giới | nằm trong dải giá trị **đang có** là polish; một giá trị **mới** là redesign | I11 |

**Hệ quả thực hành:** mọi đề xuất trong `06_POLISH_SPEC.md` chỉ được dùng lại những con số **đã xuất hiện** trong `styles/sky-study-poster.css`. Không được sinh ra một cỡ chữ mới, một màu mới, một bo góc mới.

---

### 2. Dấu vân tay phải giữ (9 mục)

Đo trên `67b5901`, 1440×900 và 390×844. Sau mọi thay đổi, **cả 9 mục phải đạt**.

| # | Mục | Giá trị đo được | Cách kiểm |
|---|---|---|---|
| FP-1 | LAYOUT | Cổng: khối căn giữa `--wrap: 1200px`, `--gutter: clamp(12px, 3vw, 32px)`, nền lưới `--cell: 29px`; 1 cột ≤599, 2 cột 640–1024, 5 cột ≥1280 | so `gate-grid-after.json` |
| FP-2 | COMPONENTS | `.subject-card` · `.module-card` · `.study-mode` · `.topic-card` · `.answer` · `.button` · `.text-button` · `.toggle` · `.toast` · `.mode-status` | đếm lớp trong ảnh chụp |
| FP-3 | IA | 6 màn, 10 `<section>`: cổng = `subjectGate` · giới thiệu = `hero`+`modes`+`source-note`+`course` · Học = `study` · Flashcard = `cards` · tạo lượt = `source-note`+`practice`+`topics` · làm bài = `quiz` | `app.js:37-44` `SCREEN_SECTIONS` |
| FP-4 | BRAND chữ · sắc | `--font-display: 'Handjet', 'Be Vietnam Pro'`; `--font-body: 'Be Vietnam Pro'`; nền `#000000`, chữ `#ffffff`, nhấn `--c-lime: #c8f401`, focus `--c-violet-400: #b47dff` | đọc `:root`, dòng 18–60 |
| FP-5 | HIERARCHY | mỗi màn đúng 1 `h1` nhìn thấy; cỡ `h1` 60 px ở cổng | đếm thẻ `h1` đang hiện |
| FP-6 | FLOW | cổng → giới thiệu → (Học \| Flashcard \| Tạo lượt → Làm bài → Kết quả) | `journeys.json` |
| FP-7 | COPY-MEANING | tiếng Việt, giọng "HỌC VUI · NHỚ DAI", "Bạn muốn ôn môn nào?" | đọc trực tiếp |
| FP-8 | COUNTS | 7 thẻ môn · 2 thẻ module ẩn mỗi môn · 3 chế độ học · 4 đáp án mỗi câu · 5 dạng câu | đếm phần tử |
| FP-9 | SYSTEM | ô gốc **4 px**; mật độ: đệm 8/12/16 px chiếm đa số; sàn chạm 44 px | `measure-tokens-states.json` |

**Bất biến bổ sung đo được, phải giữ:** `0` `border-radius`, `0` `box-shadow`. Đây là đặc trưng mạnh nhất của phong cách này.

---

### 3. Hệ thiết kế đang có — đủ để dùng, không cần thêm gì

#### 3.1 Màu (38 biến, `styles/sky-study-poster.css:19-60`)

```mermaid
flowchart TD
  BG["--c-bg #000000"] --> S1["--c-surface #0e1006"] --> S2["--c-surface-2 #171a0b"]
  BG --> GRID["--c-grid #181818"] --> LINE["--c-line #24271a"] --> LS["--c-line-strong #636950"] --> BD["--c-border #7a8066"]
  BG --> INK["--c-ink #ffffff"] --> IB["--c-ink-body #d5deab"] --> IM["--c-ink-muted #a3a89a"]
  INK --> LIME["--c-lime #c8f401 · accent chính"]
  INK --> YEL["--c-yellow #ffff01 · trạng thái"]
  INK --> CYA["--c-cyan #67e8f9 · môn Mạng"]
  INK --> ORG["--c-web #fb923c · môn Web"]
  INK --> CGB["--c-cg #5c9dff · môn Đồ hoạ"]
  INK --> OSS["--c-oss #f472b6 · môn Phần mềm nguồn mở"]
  INK --> V4["--c-violet-400 #b47dff · focus"]
  INK --> ERR["--c-error #ff7d99 · lỗi"]
```

| Nhóm | Biến | Dùng khi |
|---|---|---|
| Nền | `--c-bg` `#000000`, `--c-surface` `#0e1006`, `--c-surface-2` `#171a0b` | nền trang, nền thẻ, nền thẻ lồng |
| Đường | `--c-grid` `#181818`, `--c-line` `#24271a`, `--c-line-strong` `#636950`, `--c-border` `#7a8066` | lưới nền, kẻ nhẹ, kẻ vừa, viền điều khiển |
| Chữ | `--c-ink` `#ffffff`, `--c-ink-body` `#d5deab`, `--c-ink-muted` `#a3a89a` | tiêu đề, thân bài, chữ phụ |
| Nhấn theo môn | lime · yellow · cyan · web · cg · oss | mỗi môn một màu, dùng qua `--accent` |
| Tín hiệu | `--c-violet-400` focus, `--c-error` lỗi, `--c-on-accent` `#000000` chữ trên nền nhấn | |

#### 3.2 Chữ

| Vai | Cỡ | Đếm được ở 1440 |
|---|---|---|
| `h1` cổng | 60 px | 1 |
| số lớn (thống kê) | 72 px | 1 |
| tiêu đề khối | 30 px | 9 |
| dẫn nhập | 20 px | 14 |
| thân bài | 15 px | 8 |
| nhãn nút, điều khiển | 14 px | 8 |
| chữ phụ | 12 px | 12 |

**3 độ đậm, không hơn:** 400 (25 chỗ) · 600 (22 chỗ) · 700 (14 chỗ). **Không có chữ nào dưới 12 px.**

#### 3.3 Nhịp và không gian

Ô gốc **4 px**. Giá trị đang dùng, theo tần suất: `8px`×59 · `12px`×43 · `16px`×41 · `4px`×21 · `20px`×6 · `24px`×2 · `28px`×4 · `32px`×2 · `36px`×4. `--wrap: 1200px`, `--gutter: clamp(12px, 3vw, 32px)`, `--cell: 29px`, `--header-h: 68px`, `--measure: 84ch`.

#### 3.4 Chuyển động

`--dur: 120ms` · `--dur-slow: 240ms` · `--ease: cubic-bezier(.2, 0, 0, 1)`. Chỉ hai nơi dùng chuyển động: đổi màu nền/viền khi hover, và thanh tiến độ. `prefers-reduced-motion: reduce` tắt **toàn bộ** (`styles/…:667-669`).

#### 3.5 Độ sâu

**Không có đổ bóng nào.** Chiều sâu được tạo bằng: khối màu đặc tương phản mạnh (`--c-surface` trên `--c-bg`), viền `2px`, và nền lưới `--grid-lines`. Đây là lựa chọn có chủ ý và nhất quán — **đừng thêm `box-shadow`.**

#### 3.6 Viền

Chỉ 3 độ dày đang dùng: `1px` (điều khiển phụ), `2px` (nút và thẻ), `3px` (chỉ dành cho viền focus). **Không có bo góc nào.**

---

### 4. Khoảng trống thẩm mỹ **thật** — đo được, không phải ý thích

| # | Khoảng trống | Số đo | Mức |
|---|---|---|---|
| A-1 | Dải 640–1024 px có một thẻ môn lẻ loi ở hàng cuối, cao thêm 332 px ở 768 px | `gate-grid-before/after.json`: trước `2/2/2` 0 ô trống, sau `2/2/2/1` 1 ô trống | **P2** — cần đổi bố cục → **chỉ được PROPOSE** |
| A-2 | Màn Học cao 6,48 màn cuộn ở 390 px, 1.376 chữ liền mạch | `cogload.json` | **P2** — cần đổi cấu trúc → **chỉ được PROPOSE** |
| A-3 | Màn Giới thiệu cao 3,72 màn ở 390 px trước khi chọn được chế độ | `cogload.json` | P2 |
| A-4 | Màn lỗi còn trống nhiều | `docs/v9/07_SCORES.md:16`, `docs/v9-cg/07_SCORES.md:16` | P3 — **[SINGLE-SOURCE: LOW CONF]** vì tôi chưa dựng lại được màn lỗi trong phiên này |

**Ngoài 4 mục trên, tôi không tìm thấy khoảng trống thẩm mỹ nào đo được.** Tương phản: 0 lỗi trên 30 trạng thái. Tràn ngang: 0. Vùng chạm nhỏ: 0. Chữ dưới 12 px: 0. Viền focus: thấy ở cả 15 điểm dừng tab.

---

### 5. Điều cấm

| Cấm | Vì sao |
|---|---|
| Thêm `border-radius` | phá đặc trưng vuông tuyệt đối; và là giá trị mới → redesign |
| Thêm `box-shadow` | phá đặc trưng phẳng tuyệt đối; và là giá trị mới → redesign |
| Thêm màu mới ngoài 38 biến trong `:root` | đổi hue → PROPOSE-only |
| Thêm cỡ chữ ngoài 12/13/14/15/16/19/20/30/60/72 | giá trị mới → redesign |
| Đổi phông chữ | font-family → PROPOSE-only |
| Đổi số cột của lưới môn | đổi bố cục → cần đồng ý |
| Đổi thứ tự màn, đổi tên nút, đổi nghĩa câu chữ | vi phạm FP-3, FP-6, FP-7 |
| "Dọn" 26 tệp `.css` trong tài liệu thiết kế này | đó là Imp-09, cần bạn đồng ý, và **không** phải việc thiết kế |
