## 07_UX_UI_SPEC.md — PHASE 7B: design tokens, component library, 6 states và a11y cho khóa DB

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


> Phụ thuộc: **7A đã xong trước** trong `06_FUNCTIONAL_DESIGN.md`. 7B chỉ cụ thể hóa presentation của các contract dữ liệu đã chốt.

## 1. Design tokens JSON + CSS variables

```json
{
  "theme": "Lưới pixel",
  "color": {
    "background": "#000000",
    "surface": "#0e1006",
    "surface2": "#171a0b",
    "grid": "#181818",
    "line": "#24271a",
    "border": "#7a8066",
    "tagLine": "#ababa9",
    "ink": "#ffffff",
    "inkBody": "#d5deab",
    "inkMuted": "#a3a89a",
    "lime": "#c8f401",
    "yellow": "#ffff01",
    "cyanDb": "#67e8f9",
    "violetFocus": "#b47dff",
    "error": "#ff6b8b",
    "onAccent": "#000000"
  },
  "font": { "display": "Handjet 600", "body": "Be Vietnam Pro 400/600" },
  "layout": { "wrapPx": 1200, "cellPx": 29, "basePx": 4, "headerPx": 68 },
  "shape": { "radiusPx": 0, "borderPx": 1, "focusPx": 3 },
  "motion": { "durationMs": 120, "reducedMotion": "none" }
}
```

```css
:root {
  --c-bg: #000000;
  --c-surface: #0e1006;
  --c-surface-2: #171a0b;
  --c-grid: #181818;
  --c-line: #24271a;
  --c-border: #7a8066;
  --c-tag-line: #ababa9;
  --c-ink: #ffffff;
  --c-ink-body: #d5deab;
  --c-ink-muted: #a3a89a;
  --c-lime: #c8f401;
  --c-yellow: #ffff01;
  --c-cyan: #67e8f9;
  --c-violet-400: #b47dff;
  --c-error: #ff6b8b;
  --c-on-accent: #000000;
  --c-focus: var(--c-violet-400);
  --accent: var(--c-lime);
  --px-2: #ffffff;
  --font-display: 'Handjet', 'Be Vietnam Pro', system-ui, sans-serif;
  --font-body: 'Be Vietnam Pro', system-ui, sans-serif;
  --wrap: 1200px;
  --gutter: clamp(12px, 3vw, 32px);
  --cell: 29px;
  --header-h: 68px;
  --dur: 120ms;
}
body[data-subject="db"] { --accent: var(--c-cyan); --px-2: #000000; }
.subject-card-db { --accent: var(--c-cyan); --px-2: #000000; }
```

Nguồn giá trị: `styles/sky-study-poster.css:25-57`, `:131-181`; không có token nào được suy ra từ một ảnh không có trong phiên.

## 2. Component library

| Layer | Component | Quy cách | Áp dụng DB |
| --- | --- | --- | --- |
| Atom | Button primary/outline | Min-height `48px`/`44px`; radius `0`; focus `3px` | Các nút Học/Flashcard/quiz giữ nguyên |
| Atom | Pixel icon | Inline SVG, `viewBox="0 0 10 8"`, `aria-hidden` | `icon-db` tại `index.html:25` |
| Atom | Tag/status | Border `1px`; font `12px`; luôn có chữ | `study`, độ khó, module tag |
| Atom | Search/input | Min-height `44px`; label screen-reader | Tìm chủ đề không dấu |
| Molecule | Subject card | Visual + số môn + mô tả + stat + action | Thẻ Môn 04, cyan accent |
| Molecule | Module card | Số module + tên + số chủ đề + count | `db1`/`db2`, mỗi `1.500 câu` |
| Molecule | Fact card | Label + answer + scenario + explanation + source | 100 ý nền trong Học |
| Molecule | Answer row | Letter + text + state label; min-height `56px` | A–D, đúng/sai có màu + ký hiệu + chữ |
| Molecule | Progress | Thanh + số dạng text | Deck `đã thuộc x/3.000` |
| Organism | Course gate | 4 subject cards + stat + steps | Mặc định khi mở app |
| Organism | Study layout | Topic nav + fact panel | Đọc 100 ý theo 10 chủ đề |
| Organism | Flashcard deck | Filters + card + controls | Deck `3.000 thẻ` |
| Organism | Quiz panel | Meta + question + answers + explanation | Lượt `30/50/60/100 câu` |
| Template | Gate/course/study/cards/setup/quiz | Một màn hình, một heading, focus management | Dùng chung cho 4 khóa |

## 3. Screen map với đủ 6 states

Mỗi P0 feature có đủ `default / loading / empty / error / success / offline`; “không fetch” được ghi rõ thay vì bỏ trống trạng thái.

| Screen / P0 feature | Default | Loading | Empty | Error | Success | Offline |
| --- | --- | --- | --- | --- | --- | --- |
| Course gate — F001/F002 | 4 môn, chưa chọn | Không fetch; gate vẫn dùng được | Không có môn nào: hiển thị thông báo cấu hình | Không áp dụng cho static gate | Chọn DB → mở intro | Gate vẫn hiển thị; mode cần tải báo offline |
| Course intro — F010/F024 | Intro DB + 3 mode | Không fetch; nội dung config đã có | Không topic: hiển thị lỗi cấu hình | Thiếu course.js: lỗi + quay gate | Đã xem intro | Intro vẫn xem được vì không fetch |
| Học — F017/F018 | Chọn chủ đề DB | “Đang tải bài học…” | Chủ đề không có fact: empty message | Lỗi parse + nút thử lại | Đánh dấu đã học | Dùng facts đã cache; nếu chưa cache báo offline |
| Flashcard — F025/F031 | Thẻ 1/3.000, mặt trước | “Đang tạo bộ 3.000 thẻ…” | Không có thẻ phù hợp filter | Lỗi bank + retry | Lật thẻ, đánh dấu thuộc | Deck đã cache vẫn dùng; chưa cache báo offline |
| Setup — F035/F036 | Chọn module + 30/50/60/100 | “Đang tải ngân hàng…” | Pool rỗng: disable start | Lỗi bank + retry không mất lựa chọn | Sẵn sàng bắt đầu lượt | Không bắt đầu lượt mới nếu chưa có bank |
| Quiz question — F038/F039 | Câu 1/C, 4 options | “Đang chuẩn bị câu hỏi…” | Không câu: quay setup | Lỗi dữ liệu: không render câu hỏng | Chọn đáp án, khóa một lần | Lượt đang có trong memory vẫn tiếp tục; reload mất lượt |
| Feedback — F040/F041 | Explanation + source | Không loading riêng | Không có review: ẩn details | Thiếu explanation: báo lỗi thay vì render rỗng | Đúng/sai + giải thích + nguồn | Nội dung đã render vẫn đọc được offline |
| Result — F044/F045 | Điểm, đúng/sai/bỏ qua | Không loading | Không miss: ẩn retry wrong | Không áp dụng | Làm lượt mới/ôn câu sai | Result trong memory vẫn xem được |

## 4. Interaction và motion spec

| Interaction | Quy cách | Motion/accessibility |
| --- | --- | --- |
| Chọn môn | Tap/click card; `aria-pressed=true`; mở intro | Transition `120ms`; reduced-motion = không transition |
| Lật flashcard | Click card hoặc Space/Enter; trả focus về card sau tap | Không animate 3D; chỉ đổi nội dung để tránh chóng mặt |
| Chuyển thẻ | ←/→ hoặc nút Trước/Sau | Không autoplay |
| Chọn đáp án | Phím `1–4` hoặc `A–D`; khóa sau một lựa chọn | Focus sang nút tiếp theo; thông báo qua `aria-live` |
| Tiếp tục | Enter hoặc nút Tiếp | Không tự chuyển khi người dùng đang đọc |
| Back/Forward | Một history entry mỗi màn hình | Tôn trọng reduced-motion khi scroll |
| Menu mobile | Toggle `aria-expanded`; Escape đóng | Focus trả về menu button |

## 5. A11y spec — WCAG 2.2 AA

| Checklist | Quy cách/measurement |
| --- | --- |
| Contrast text | Tối thiểu **4.5:1** cho text thường; DB cyan/black đo **14,49:1** |
| Non-text/focus | Tối thiểu **3:1**; focus outline **3px**, offset **2px** |
| Touch target | Tối thiểu **44×44 px** cho controls chính |
| Color independence | Đúng/sai luôn có ký hiệu + chữ, không chỉ màu |
| Keyboard | Toàn bộ flow dùng được bằng Tab/Shift+Tab, phím tắt và Enter/Space |
| Name/role/value | Buttons có text hoặc `aria-label`; toggles có `aria-pressed` |
| Live feedback | Explanation/result dùng `role="status"`/`aria-live` một cách có kiểm soát |
| Zoom/reflow | Không horizontal overflow ở **320px** và khi zoom **200%** |
| Reduced motion | `prefers-reduced-motion: reduce` tắt animation/transition/smooth scroll |
| Screen reader | Cần test thực tế **2 luồng** DB; axe smoke đã ghi **0 violation** ở các màn hình được kiểm (`audit/evidence/results/db_browser_smoke.json`) |

## 6. Before/after và design diff

| Screen | Before (repo ba khóa) | After (repo bốn khóa) |
| --- | --- | --- |
| Gate | 3 thẻ môn, tổng cũ | 4 thẻ môn, tổng **21.520/876** |
| Intro | Không có giới thiệu CSDL | Intro Môn 04 + 5 outcomes + 10 chủ đề |
| Học | Không có facts CSDL | 100 fact cards theo 10 chủ đề |
| Flashcard | Không có deck CSDL | Deck **3.000 thẻ**, lọc theo `db1`/`db2` |
| Setup | Không có module CSDL | Hai module `db1`/`db2` + tổng hợp |
| Quiz | Không có bank CSDL | 3.000 câu với giải thích/nguồn |

| Token cũ | Token mới | Lý do |
| --- | --- | --- |
| Không có cyan | `--c-cyan: #67e8f9` | Nhận diện riêng môn DB |
| `--accent` mặc định lime | `body[data-subject="db"] --accent: cyan` | Accent theo môn |
| 3 subject columns tablet | 2 subject columns tablet | Đọc được 4 thẻ, tránh card quá hẹp |
| Gate total cứng 15.000/600 | 21.520/876 + test derived | Đồng bộ với 4 cấu hình khóa |

> Giả định liên quan: `[A02]`, `[A06]`–`[A09]`, `[A17]`, `[A21]`, `[A26]–[A28]`. 6 states là specification; chỉ các trạng thái có test kết quả mới được ghi là đã đạt.
