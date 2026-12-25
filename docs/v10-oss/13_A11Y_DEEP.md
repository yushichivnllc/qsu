## 13_A11Y_DEEP.md — Trợ năng: đo được 0 lỗi, nhưng "0 lỗi axe" không phải là dùng được

**Viết tắt.** 1 Đo được gì · 2 Bàn phím · 3 Tương phản · 4 Chuyển động và tương phản cao · 5 Ba chỗ có vấn đề thật · 6 Chưa kiểm được

Đo ngày 25-12-2026, Chromium 158 trong sandbox, `axe-core` 4, trên `arena/fd3e9591-qsu`.

---

### 1. Đo được gì

| Phép đo | Kết quả | Phạm vi |
|---|---|---|
| Vi phạm axe | **0** | 30 trạng thái (6 màn × 5 bề rộng) ở lượt đo token, và 77 trạng thái ở lượt khói toàn cục |
| Lỗi tương phản (WCAG 2.x, tự viết, đo trên nền **thực** của từng nút chữ) | **0** | 30 trạng thái |
| Tràn ngang | **0 px** | 12 bề rộng từ 320 đến 1920 |
| Vùng chạm dưới 44 px | **0** | đo `getBoundingClientRect` của mọi nút và liên kết |
| Chữ dưới 12 px | **0** | mọi nút chữ đang hiện |
| Thuộc tính `aria-*` | **107** (trên 111 dòng có `aria-` hoặc `role=`) | `index.html` |
| Vùng sống | 6 `role="status"`, 1 `role="alert"`, 1 `role="note"` | `index.html:191` (note) · 223, 255, 299, 413, 436, 460 (status) · 399 (alert) |
| Ngôn ngữ khai báo | `<html lang="vi">` | `index.html:2` |
| Bỏ qua điều hướng | có, `.skip-link` → `#main` | `index.html:30` |
| Mốc tài liệu | 1 `<header>`, 1 `<main>`, 1 `<footer>`, 2 `<nav>`, 9 `<section>` | `index.html` |
| Tiêu đề | 6 `<h1>`, 5 `<h2>`, 4 `<h3>` = 15 thẻ tiêu đề **trong DOM**, mỗi màn đúng **1 `<h1>` đang hiện** | `index.html` |

---

### 2. Bàn phím

Đo bằng cách bấm Tab 16 lần trên cổng ở 1440 và 390. [E1 `evidence/v10/journeys.json`]

| Phép đo | 1440 | 390 |
|---|---|---|
| Số điểm dừng Tab ở cổng | 15 | 15 |
| **Mọi điểm dừng có viền focus nhìn thấy** | **15/15** | **15/15** |
| Kiểu viền | `3px solid rgb(180, 125, 255)` | như nhau |
| Vùng chạm nhỏ nhất trong chuỗi Tab | **44 × 102 px** | **44 × 102 px** |
| Thứ tự | bỏ qua điều hướng → thương hiệu → Môn 01…07 → thương hiệu (chân trang) → lên đầu trang → quay vòng | giống hệt |

**Phím tắt trong ứng dụng** (đọc mã, `app.js`):

| Phím | Ở đâu | Dòng |
|---|---|---|
| `1`–`4` hoặc `a`–`d` | chọn đáp án trong màn làm bài | `app.js:1511` |
| `Enter` bị lặp | bị chặn, để giữ phần giải thích trên màn hình | `app.js:1505-1508` |
| `1` / `2` | đánh dấu "chưa thuộc" / "đã thuộc" ở Flashcard | `app.js:1338-1340` |
| `Space` / `Enter` | lật thẻ — **nhưng không cướp** nếu đang focus vào nút hay liên kết | `app.js:1341-1345` |
| `←` / `→` | đổi thẻ | `app.js:1332-1335` |
| `Escape` | đóng menu điện thoại và **trả focus về `#menuToggle`** | `app.js:1493-1498` |

Chi tiết đáng khen ở `app.js:1342`: có chú thích `// Focused buttons and links keep their own Space/Enter behaviour.` — tức là có người đã **nghĩ** về xung đột phím tắt với hành vi gốc của trình duyệt. Và ở `app.js:647` có chú thích `// Disabling the chosen answer would drop keyboard focus to <body>.` — một lỗi trợ năng kinh điển đã được tránh có chủ ý.

---

### 3. Tương phản

Phép đo tự viết: với mỗi nút chữ, leo lên tổ tiên để tìm nền **thực** (bỏ qua nền trong suốt), tính tỉ lệ theo công thức WCAG 2.x, so với ngưỡng 4,5:5 cho chữ thường và 3:1 cho chữ lớn (≥24 px, hoặc ≥18,66 px và đậm).

| Kết quả | Số |
|---|---|
| Số nút chữ không đạt | **0** trên 30 trạng thái |
| Màu môn 07 `--c-oss` `#f472b6` trên nền trang | **7,93:1** — trên cả ngưỡng AAA 7:1 |
| `--c-ink-body` `#d5deab` trên `--c-bg` `#000000` | **14,87:1** — màu thân bài mặc định |
| `--c-ink-muted` `#a3a89a` trên `#000000` | **8,62:1** — dùng cho chữ phụ 12 px, đạt cả AAA |

**Giới hạn của phép đo này, phải nói rõ:** nó chỉ tính nền **đặc**. Chữ nằm trên `--glow` (gradient toả sáng) hoặc trên `--grid-lines` thì nền thực là **gradient**, và phép đo của tôi lấy màu nền khai báo chứ không lấy điểm ảnh. Vì vậy "0 lỗi tương phản" là **0 lỗi theo nền khai báo**. Trên các vùng có gradient, tương phản thực có thể thấp hơn. **[UNKNOWN: chưa đo tương phản trên nền gradient bằng cách lấy điểm ảnh]**

---

### 4. Chuyển động và tương phản cao

| Tính năng | Có? | Dòng |
|---|---|---|
| `prefers-reduced-motion: reduce` tắt **toàn bộ** `animation`, `transition`, `scroll-behavior` | **có** | `styles/…:667-669` |
| `prefers-reduced-motion: no-preference` mới bật `scroll-behavior: smooth` | **có** | `styles/…:663-665` |
| `forced-colors: active` (chế độ tương phản cao của Windows) — thay nền bằng `outline: 3px solid Highlight` cho 7 loại phần tử đang được chọn | **có** | `styles/…:658-661` |
| Nháy trạng thái tải | 1 animation duy nhất, `@keyframes blink`, `steps(2, start)` | `styles/…:226-229` |

`forced-colors: active` là thứ **hiếm gặp** ở các repo cỡ này. Nó cho thấy có người thật sự cân nhắc người dùng chế độ tương phản cao.

---

### 5. Ba chỗ có vấn đề thật

| # | Vấn đề | Mức | Chi tiết |
|---|---|---|---|
| **A-1** | **Ô thống kê ở cổng bị `display: none` ở màn hình hẹp** — ở ≤899 px mất dòng "từ 1.176 ý kiến thức nền"; ở ≤599 px **và** cao ≤700 px mất **cả ô**, tức ở 320×568 và 360×640 người dùng không thấy con số nào | **P1** | `styles/…:537`, `:648-651`. Đây là **mất thông tin**, không phải mất thẩm mỹ — người dùng màn hình nhỏ bị thiệt so với người dùng desktop. Và nó phá yêu cầu R-04. Xem ĐX-07 trong `08_PROPOSALS.md` |
| **A-2** | **Hai phần tử nhận focus mà không có chỉ báo nhìn thấy** — `main:focus { outline: none; }` và `.result-panel:focus { outline: none; }` | **P2** | `styles/…:89`, `:370`. Về câu chữ thì vi phạm WCAG 2.4.7. Nhưng cả hai nhận focus **bằng script sau khi chuyển màn**, không bằng Tab — tôi đã đo 15/15 điểm dừng Tab đều có viền. Nên đây là vi phạm **hình thức**. Đề nghị: giữ hành vi, thêm chú thích (ĐX-04 PA-A) |
| **A-3** | **6 thẻ `<h1>` trong một tài liệu** — mỗi màn một `<h1>` | **P3** | `index.html:59,157,220,…`. Mỗi màn chỉ hiện 1 `<h1>` nên về trải nghiệm thì ổn, nhưng về cấu trúc tài liệu thì chuẩn chỉ nên có 1 `<h1>`. Sửa được bằng cách đổi 5 trong 6 thành `<h2>` — nhưng như vậy **đổi HIERARCHY (FP-5)**, nên cần bạn đồng ý. Mức thấp vì trình đọc màn hình chỉ đọc phần đang hiện |

---

### 6. Chưa kiểm được — và đây là khoảng trống lớn nhất của tệp này

| # | Chưa kiểm | Vì sao quan trọng |
|---|---|---|
| 1 | **Trình đọc màn hình thật** (NVDA, VoiceOver) | 0 lỗi axe **không** có nghĩa là dùng được.axe chỉ kiểm được cấu trúc, không kiểm được trải nghiệm nghe. Ví dụ: `#cardPosition` "Thẻ 1/3.000" có được đọc thành "thẻ một trên ba nghìn" hay "thẻ một gạch chéo ba chấm không" — tôi **không biết** |
| 2 | **Phóng to 200% và 400%** (WCAG 1.4.4, 1.4.10) | tôi chỉ đo ở 320–1920 px ở tỉ lệ 1. Chưa thử zoom |
| 3 | **Đo tương phản trên nền gradient** | xem §3 |
| 4 | **Chế độ tương phản cao thật của Windows** | tôi chỉ xác nhận có khối `@media`, chưa chạy Windows |
| 5 | **Điều khiển bằng giọng nói, công cụ switch** | ngoài khả năng của sandbox |
| 6 | **Người dùng khuyết tật thật thử** | chưa bao giờ có, qua cả 4 vòng nghiên cứu trước |

**Câu trung thực nhất trong tệp này:** ứng dụng này **có kỷ luật trợ năng tốt hơn mức thường thấy ở một repo 2.672 dòng** — nhưng chưa một người khuyết tật nào từng dùng nó, qua bốn vòng nghiên cứu. Sáu mục trên đều là việc cần **người**, không cần mã.
