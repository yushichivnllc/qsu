## 01_STYLE_AUDIT.md — PHASE 2: kiểm tra 8 lớp thiết kế của theme “Lưới pixel”

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 0. Nguồn tham chiếu và giới hạn ảnh

| Mục | Kết quả |
| --- | --- |
| Ảnh phong cách người dùng | **NEEDS PO VERIFICATION:** không có attachment ảnh trong nội dung phiên; không suy diễn hex/px từ ảnh |
| Nguồn thay thế được dùng | Theme hiện có của repo: `styles/sky-study-poster.css:1-6`, `README.md:154-169`, `audit/07B_DESIGN_SYSTEM.md` |
| Cách xử lý | Giữ nguyên hệ thống “Lưới pixel”; chỉ thêm accent cyan cho môn DB và ghi là giả định `[A02]`, `[A09]` |

## 1. Tám lớp thiết kế

| Lớp | Token/quy cách có bằng chứng | Nhận xét |
| --- | --- | --- |
| L1 COLOR | Nền `#000000`; surface `#0e1006`/`#171a0b`; ink `#ffffff`/`#d5deab`; lime `#c8f401`; vàng `#ffff01`; violet `#9d62ff`/`#b47dff`/`#cb98ff`; lỗi `#ff6b8b`; DB cyan `#67e8f9` | Accent theo môn chỉ là trang trí; hành động/đúng vẫn dùng lime theo CSS `:53-57` |
| L2 TYPOGRAPHY | Handjet 600 cho display; Be Vietnam Pro 400/600 cho body; body `16px/1.6`; h1 `clamp(38px, 4.4vw, 62px)/1`; caption thường `12px` | Font self-hosted, `font-display: swap`; không đoán font từ ảnh |
| L3 SPACING | Base unit `4px`; phổ biến `8px`, `12px`, `16px`, `24px`, `32px`; wrap `1200px`; gutter `clamp(12px, 3vw, 32px)`; cell `29px` | Grid pixel là đơn vị bố cục chính |
| L4 SHAPE | Radius `0px`; border `1px`/`2px`; focus outline `3px`; không drop shadow theo nguyên tắc stylesheet `:3-5` | Không thêm bo góc khi thêm thẻ DB |
| L5 COMPONENT | Button chính min-height `48px`; text/menu/tap target thường `44px`; subject/module card dùng inline SVG; icon DB `viewBox="0 0 10 8"` | Component mới kế thừa `.subject-card`, `.module-card`, `.hero-icon` |
| L6 MOTION | `--dur: 120ms`; blink `1s steps(2, start)`; reduced-motion tắt animation/transition | Easing không được khai báo rõ: dùng default browser, ghi giả định nếu cần |
| L7 DENSITY | Grid `29px`; gap `1px` giữa poster cells, `8–16px` trong controls; breakpoints `599px`, `600px`, `899px`, `900px`, `1199px` | Bốn môn dùng 4 cột desktop, 2 cột tablet, 1 cột mobile theo CSS mới |
| L8 A11Y | Focus `3px solid var(--c-focus)`, offset `2px`; tap target tối thiểu `44px`; `aria-pressed`, `aria-live`, skip link; reduced-motion | Đã có axe smoke **0 violation** ở gate/study/setup/quiz/result tại 390px và 1440px; screen reader/device thật vẫn cần kiểm |

## 2. Màu và tương phản đo bằng WCAG relative luminance

| Cặp màu | Hex trước → sau | Tỷ lệ tính được | Kết quả |
| --- | --- | ---: | --- |
| Ink trên nền | `#ffffff` → `#000000` | 21,00:1 | PASS AA/AAA cho text thông thường |
| Body text trên nền | `#d5deab` → `#000000` | 14,87:1 | PASS AA/AAA |
| Muted trên surface | `#a3a89a` → `#0e1006` | 7,87:1 | PASS AA |
| Lime trên nền | `#c8f401` → `#000000` | 16,40:1 | PASS AA/AAA |
| Vàng trên nền | `#ffff01` → `#000000` | 19,56:1 | PASS AA/AAA |
| **DB cyan trên nền** | `#67e8f9` → `#000000` | **14,49:1** | PASS AA/AAA |
| Chữ đen trên DB cyan | `#000000` → `#67e8f9` | **14,49:1** | PASS AA/AAA |
| Focus violet trên nền | `#b47dff` → `#000000` | 7,32:1 | PASS cho non-text contrast |
| Error trên nền | `#ff6b8b` → `#000000` | 7,73:1 | PASS AA |
| Border trên surface | `#7a8066` → `#0e1006` | 4,66:1 | PASS non-text AA |

Công thức: `(L1 + 0.05) / (L2 + 0.05)` với relative luminance sRGB; giá trị làm tròn 2 chữ số thập phân. Đây là phép tính token, không thay thế axe trên DOM thật.

## 3. Design tokens đang áp dụng

```json
{
  "color": {
    "bg": "#000000",
    "surface": "#0e1006",
    "surface2": "#171a0b",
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
  "layout": { "wrapPx": 1200, "cellPx": 29, "basePx": 4 },
  "shape": { "radiusPx": 0, "focusOutlinePx": 3 },
  "motion": { "durationMs": 120, "reducedMotion": "none" }
}
```

CSS tương ứng: `:root` tại `styles/sky-study-poster.css:25-51`; accent DB tại `:57`; subject card DB tại `:138`.

## 4. Component và screen diff cho khóa DB

| Thành phần | Trước khi thêm DB | Sau thay đổi | Bằng chứng |
| --- | --- | --- | --- |
| Course gate | 3 thẻ môn | 4 thẻ: Network, GDQP, OS, DB | `index.html:63-107` |
| Gate total | 15.000/600 (giá trị cũ) | 21.520/876, kèm test suy ra từ cấu hình | `index.html:60`; `tests/app.test.js` test “totals derived” |
| Hero art | 3 icon | Thêm `hero-icon-db` | `index.html:126`; CSS `:178-181` |
| Setup modules | Các module của môn đang chọn | Thêm `db1`/`db2`, 1.500 câu mỗi module | `index.html:303-313`; `app.js:276` |
| Accent | Lime/violet/vàng | Thêm cyan `#67e8f9` | CSS `:31`, `:57`, `:138` |
| Responsive subjects | 3 cột tablet | 2 cột tablet để 4 thẻ đọc được; desktop 4 cột | CSS `:131`, `:477`, `:494`, `:526` |

## 5. Kết luận thiết kế

- Giữ nguyên một theme, một stylesheet và nguyên tắc không chữ trên khối accent sáng; không tạo theme picker mới.
- Cyan chỉ thay đổi nhận diện môn DB; không thay màu đúng/sai/focus.
- Chưa có bằng chứng đo pixel từ ảnh người dùng; mọi giá trị trên truy về CSS hoặc phép tính hex. Browser smoke bổ sung bằng chứng DOM tại `audit/evidence/results/db_browser_smoke.json`. Đây là giới hạn bắt buộc, không phải kết luận “đã khớp ảnh”.

> Giả định liên quan: `[A02]`, `[A09]`, `[A17]`, `[A21]`, `[A27]`, `[A28]`. Các token mới cần rà lại nếu có ảnh phong cách chính thức.
