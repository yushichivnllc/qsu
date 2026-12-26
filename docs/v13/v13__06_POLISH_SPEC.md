---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 06 — Polish Spec (P9B-7B1): đặc tả khối mã, sẵn sàng áp dụng khi có duyệt

> Lưu ý tuân thủ §8/I12: run này **không sửa code**. File này là đặc tả để thi công 1 commit khi user duyệt phương án ở 07. Mọi giá trị dưới đây hoặc lấy thẳng token sẵn có, hoặc là bước ±1 trên scale hiện hữu (§2.1).

## 6.1 Design tokens (JSON)

```json
{
  "factCode": {
    "background": "var(--c-surface-2)",
    "borderLeft": "6px solid var(--accent)",
    "border": "1px solid var(--c-border)",
    "padding": "12px 16px",
    "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    "fontSize": "13px",
    "lineHeight": "1.55",
    "color": "var(--c-ink)",
    "overflowX": "auto",
    "whiteSpace": "pre"
  }
}
```

Lý do từng giá trị:

| Token | Giá trị | Căn cứ [E1] |
|---|---|---|
| background | `--c-surface-2` `#171a0b` | Đã dùng cho `.fact-answer` (`styles/…:457`) |
| border trái | `6px solid var(--accent)` | Cùng kiểu với `.fact-answer` (`:457`); accent tự đổi theo môn (`:63-68`), `web` = cam `#fb923c` |
| border | `1px solid var(--c-border)` | Khớp `.fact-card` (`:452`) |
| padding | `12px 16px` | Hai giá trị đều có trong scale spacing 8/12/16 của thẻ |
| fontFamily | monospace hệ thống | **Không tải font mới** (điều kiện §2.1.2); hệ thống có sẵn ở mọi OS. Đây là quyết định cần ghi nhận: không thêm `@font-face` |
| fontSize/lineHeight | `13px/1.55` | 13px đã xuất hiện trong thang chữ của app; nhỏ hơn prose 15px (`.fact-explanation`, `:458`) để mã gọn và phân cấp rõ |
| overflowX | `auto`, `white-space: pre` | Đoạn mã dài cuộn trong thẻ, không phá layout 390px |

## 6.2 CSS-vars đề xuất (chèn vào cuối khối `.fact-*` hiện có, dòng ~462)

```css
.fact-code { margin: 0; padding: 12px 16px; border: 1px solid var(--c-border); border-left: 6px solid var(--accent);
  background: var(--c-surface-2); color: var(--c-ink); font: 13px/1.55 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  overflow-x: auto; white-space: pre; tab-size: 2; }
.fact-code-label { color: var(--c-ink-muted); font-size: 12px; } /* nhãn "Đoạn mã" nếu cần */
```

## 6.3 Tương phản (WCAG 2.2 AA) [E1 tính từ hex]

- Chữ mã `--c-ink` `#ffffff` trên `--c-surface-2` `#171a0b`: **>15:1** — đạt AAA cho body.
- Border trái `--accent` của `web` (`#fb923c`) trên nền thẻ: dùng cho trang trí/không phải chữ; accent này đã qua kiểm tương phản ở các run trước với vai trò nhấn.
- Nhãn tuỳ chọn `.fact-code-label` dùng `--c-ink-muted` `#a3a89a` trên `#0e1006`: **8,62:1** (đã đo ở V10, cùng cặp màu) — đạt AA/AAA cho chữ thường.

## 6.4 Polish đi kèm (trong existing-range, làm cùng commit khi thi công)

1. `.fact-card` hiện `gap: 8px` — khối mã đứng giữa prompt và answer/explanation với cùng gap, không thêm margin riêng (§2.1.5: không giảm nhịp điệu).
2. Nhãn "Ý n/N" giữ nguyên giai đoạn 1 (đổi chữ là thay đổi copy-meaning — chỉ làm khi user đồng ý ở mục P2-1).
3. Không thêm shadow, không bo góc — đúng hệ hiện tại (border-radius/box-shadow toàn app = none).
4. `prefers-reduced-motion` và `forced-colors` không ảnh hưởng (không animation); khối mã vẫn đọc được vì màu chữ/border là token hệ thống.

## 6.4b Accent theo môn (khối mã tự đổi màu viền trái)

| Môn | `--accent` | Token | Ghi chú |
|---|---|---|---|
| web | `#fb923c` | `--c-web` | Môn pilot — cam |
| db | `#67e8f9` | `--c-cyan` | SQL — cyan |
| cg | `#5c9dff` | `--c-cg` | Shader/giả mã — xanh dương |
| oss | `#f472b6` | `--c-oss` | Lệnh Git — hồng |
| os | `#ffff01` | `--c-yellow` | Nếu làm sau |
| network | lime mặc định | `--c-lime` | Nếu làm sau |

Bảng này không thêm token nào mới: chỉ liệt kê các `--accent` đã khai ở
`styles/sky-study-poster.css:63-68`. Nhờ đó một `.fact-code` dùng
`var(--accent)` là đúng cho mọi môn lập trình mà không cần rule riêng theo môn.

## 6.4c Hai quyết định không làm (ghi để khỏi tranh cãi lúc thi công)

1. **Không highlight cú pháp bằng thư viện** (Prism/highlight.js): thêm
   dependency mới vi phạm tinh thần "no external runtime dependency" của
   README, và màu token cú pháp sẽ là hue-family mới (§2.1.2). Một màu chữ
   duy nhất trên nền surface-2 đủ để đọc mã trong ngữ cảnh poster.
2. **Không thêm nút "Chạy thử"** (sandbox/iframe): đó là tính năng mới, là
   surface mới, cần consent và đánh giá bảo mật riêng — ngoài phạm vi GOAL
   "có code và giải thích" ở giai đoạn này. EXP-1 ở 09 đo bằng bài kiểm
   đọc-mã trước; nếu dữ liệu ủng hộ thì mới đề xuất chạy thử ở Round 2.

## 6.5 Kiểm thử bắt buộc cho commit thi công (liên kết 09/11)

- [ ] Node test: anchor có `code` → xuất hiện `<pre class="fact-code">` với textContent đúng nguyên văn (không bị parse HTML)
- [ ] Node test: anchor không có `code` (môn không lập trình) → DOM không đổi
- [ ] Python test từng môn lập trình: cột 8 nếu khai thì mọi dòng có code hoặc rỗng tường minh; không ký tự ``` ``` ``` lẫn trong code
- [ ] Generator `--check` của mọi môn vẫn xanh (bank không đổi)
- [ ] Browser smoke Học ở 390/1440: không tràn ngang, `pre` cuộn nội bộ

## 6.6 Exit gate P9B-7B1

- [x] Tokens lấy từ codebase hoặc ±1 bước scale · không font/hue/shadow mới
- [x] Đặc tả reversible trong 1 commit (xoá lớp `.fact-code` + cột 8 = về nguyên trạng)
- [ ] Chưa áp dụng — chờ quyết định ở 00_EXEC_BRIEF (ASK)
