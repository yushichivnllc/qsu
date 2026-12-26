---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 08 — Proposals (P9B-7B2/7B3): ba phương án cho màn Học

> Cả ba đều là **đề xuất** — chưa áp dụng. PA-A dùng đúng phương án A ở 07. PA-B và PA-C là phương án thay thế để đối chiếu; PA-C động tới layout nên cần consent riêng (§2.3) mới được thi công.

## PA-A — Khối mã trong fact-card (khuyến nghị)

```
┌ Ý 3/10 ────────────────────────────────┐
│ querySelector                          │
│ document.querySelector dùng để làm gì? │
│ Trả về phần tử đầu tiên khớp selector │
│ ┌───────────────────────────────────┐  │
│ │ const btn = document             │  │
│ │   .querySelector('#save');       │  │
│ │ btn.textContent = 'Đã lưu';      │  │
│ └───────────────────────────────────┘  │
│ querySelector nhận CSS selector và    │
│ trả về element đầu tiên khớp…         │
│ Tình huống: Muốn lấy nút id save…      │
└────────────────────────────────────────┘
```

- Chỉ thêm trường `code` + một `<pre>`; thứ tự và hình dáng thẻ không đổi.
- Đáp ứng R-01/R-02/R-03/R-04/R-08 cùng lúc (mã không vào bank).
- Nhược: thẻ dài hơn khi có mã — chấp nhận được (Học vốn là trang đọc dọc).

## PA-B — Bài học mở đầu chủ đề, ý ở dưới

Chủ đề bắt đầu bằng một "bài mở" duy nhất chứa bộ mã mẫu lớn (ví dụ trang HTML hoàn chỉnh cho `web-02`), các ý bên dưới giữ nguyên dạng định nghĩa và tham chiếu lên bài mở.

- Ưu: ít phải viết mã (1 bộ mẫu/chủ đề thay vì 10 đoạn/anchor).
- Nhược: quan hệ mã↔khái niệm lỏng (mã ở đầu, định nghĩa ở dưới, khó nối như R-02); người học phải tự tìm dòng liên quan. Không đạt đầy đủ tinh thần GOAL.

## PA-C — Hai cột: mã trái / giải thích phải (cần consent đổi bố cục)

Màn Học của môn lập trình chuyển sang bố cục 2 cột: cột mã dính khi cuộn, cột giải thích cuộn theo. Đẹp và "code-editor-like", nhưng phá vỡ LAYOUT + COMPONENTS fingerprint (05 §5.1) và chạm media query hiện có — **không làm khi REDESIGN_CONSENT = NO**. Ghi lại để nếu user muốn thì xin consent rõ ràng.

## So sánh nhanh

| Tiêu chí | PA-A | PA-B | PA-C |
|---|---|---|---|
| Đạt R-01 (mã mỗi anchor) | ✅ | ⚠️ (mỗi chủ đề) | ✅ |
| Đạt R-02 (mã ↔ giải thích liền kề) | ✅ | ❌ | ✅ |
| Không đổi layout (R-03) | ✅ | ✅ | ❌ |
| Không phá bank/tests (R-04) | ✅ | ✅ | ⚠️ (renderer mới) |
| Cần consent | Không (nội dung) | Không | **Có** |
| Công viết nội dung (`web`) | ~100 đoạn ngắn | ~10 bộ mẫu | ~100 đoạn ngắn |

## Đề xuất copy nhỏ đi kèm (P2, cần duyệt riêng)

- Meta Học: đổi "`· 10 ý ·`" → "`· 10 bài ·`" **chỉ với môn có `code`** — giúp người dùng nhận diện "bài học" đúng GOAL, không đổi ý nghĩa môn không lập trình. Đánh dấu ⚠️ ở fingerprint COPY-MEANING, làm sau pilot.

## Exit gate P9B

- [x] ≥3 alternatives cho màn hình Học (P0) · phương án đổi layout bị chặn bởi consent, ghi rõ điều kiện mở khoá
- [x] 7B (06 + file này) = 162 dòng, ≥60 và ≥3× phần kỹ thuật thuần của 11_EXECUTION_PLAN (52 dòng) → 3,1×
