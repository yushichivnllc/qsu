---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 05 — Design Theory (P4/P5): bài học trong vỏ "Ý n/N"

## 5.1 Fingerprint bảo tồn (9 mục — I10)

| Mục | Hiện trạng trên `5902dca` | Giữ nguyên? |
|---|---|---|
| LAYOUT | Gate → Giới thiệu → 3 mode; Học là cột fact-card dọc | ✅ Không đổi |
| COMPONENTS | `.fact-card` gồm number/label/prompt/answer/explanation/scenario/reference | ✅ Chỉ **thêm** 1 khối con trong thẻ |
| IA | Chọn môn → chọn cách học → Học theo chủ đề, prev/next, đánh dấu đã học | ✅ Không thêm màn hình |
| BRAND | Handjet + Be Vietnam Pro; hue lime/tím; không shadow | ✅ Không thêm font/hue |
| HIERARCHY | H1 tên chủ đề, H2 tên ý | ✅ Khối mã là cấp dưới H2 |
| FLOW | Đọc tuần tự trong chủ đề; flashcard/trắc nghiệm dùng chung bank | ✅ Bank không đổi ở giai đoạn 1 |
| COPY-MEANING | "Ý n/N", nút "Đánh dấu đã học" | ⚠️ Chỉ cân nhắc đổi chữ "Ý"→"Bài" (P2-1, cần duyệt) |
| COUNTS | 36.520/1.376 trên gate (sau PR #39); mỗi môn 100–476 anchors | ✅ Không đổi counts |
| SYSTEM | Base unit 4px, spacing 8/12/16, border 1–2px | ✅ Tái sử dụng (xem 06) |

## 5.2 Giải phẫu một "bài học" trong fact-card hiện có

Mỗi anchor hiện tại đã có 4/6 thành phần của bài học. Đề xuất chỉ bổ sung 2 thành phần thiếu, đúng vị trí tự nhiên trong thẻ:

| # | Thành phần | Trường hiện có | Trạng thái trong run này |
|---|---|---|---|
| 1 | Mục tiêu 1 câu | `prompt` ("`querySelector` dùng để làm gì?") | Đã có — giữ, sửa nhẹ sang dạng năng lực nếu cần |
| 2 | **Đoạn mã tối thiểu** | *(thiếu)* → trường `code` mới | **Đề xuất chính (P9A)** |
| 3 | **Output quan sát được** | *(thiếu)* → dòng cuối của `code` kèm chú thích, hoặc trường `output` (gộp trong explanation giai đoạn 1) | Đề xuất |
| 4 | Giải thích nối mã→kết quả | `explanation` | Đã có — viết lại để chỉ vào từng dòng mã |
| 5 | Tình huống áp dụng | `scenario` | Đã có — giữ ("muốn lấy nút có id save…") |
| 6 | Nguồn chuẩn | `reference` theo chủ đề | Đã có (MDN/WHATWG) — giữ |

Ví dụ minh hoạ (đề xuất, **chưa áp dụng**) cho anchor `querySelector` của `web-07`:

```js
const btn = document.querySelector('#save');
btn.textContent = 'Đã lưu';
```

Giải thích kèm theo sẽ đi từng dòng: lấy phần tử đầu tiên khớp `#save`; nếu không có phần tử nào khớp, kết quả là `null` (điểm hay sai) — đúng tinh thần "code và giải thích" của GOAL, và vẫn vừa trong thẻ `<article class="fact-card">` hiện tại.

## 5.3 Vì sao cấu trúc này hợp với codebase

- **Ít xâm lấn nhất:** `parseFacts` đã map cột theo `factColumns` của từng môn (`app.js:795-796`) và `gdqp` đã dùng bộ cột khác hẳn (F-07) — thêm cột thứ 8 cho `web`/`db`/`cg`/`oss` là đi đúng đường sẵn có, không đụng 3 môn còn lại.
- **An toàn mặc định:** `factNode` dựng bằng `textElement`/`textContent` (F-08) — khối mã render bằng cách này giữ nguyên tính escape, thỏa R-08 mà không cần thư viện highlight.
- **Không phá ngân hàng:** ở giai đoạn 1, trường `code` **không** đi vào `ques.md` (generator không đọc nó) → ngân hàng giữ nguyên byte-identical, deck/flashcard/trắc nghiệm không đổi, test cũ xanh (R-04). Đây là điểm khác biệt quyết định so với cách nhét mã vào `explanation`.
- **Peer xác nhận hướng đi:** freeCodeCamp và Odin Project đều tách "nội dung bài" khỏi "bài kiểm tra" ([E5] F-14) — cùng nguyên tắc tách trường `code` khỏi trường sinh câu hỏi.

## 5.4 Taste & Creativity (chỉ đề xuất, P4)

- **Trường phái:** giữ Tech Cyber poster hiện tại; không thêm trường phái mới.
- **Mood:** TECHNICAL (sẵn có). Khối mã dùng nền `--c-surface-2` + border trái accent của môn — cùng ngôn ngữ với `.fact-answer` (F-13).
- **Creative (CT) đáng cân nhắc khi đã có consent triển khai:** CT dạng "bracket frame" quanh khối mã (poster-appropriate), `pre` cuộn ngang trong thẻ (giữ layout, xử lý đoạn mã dài). Không áp dụng trong run này.

## 5.5 Exit gate P4/P5

- [x] 12 lens rút gọn thành quyết định: giữ nguyên vỏ, chỉ thêm trường + khối trong thẻ
- [x] Fingerprint 9/9 mục được lập bảng, mục nào động vào đều ghi ⚠️
- [x] Beauty/Layout chấm ở 10_SCORES (HEURISTIC, không đo lại bằng browser)
