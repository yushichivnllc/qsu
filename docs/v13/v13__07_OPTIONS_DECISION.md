---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 07 — Options & Decision Analysis (P8)

P0 cần quyết: P0-1 (có code+giải thích trong bài) và P0-2 (đường dữ liệu). P0-3 xử lý riêng ở §7.3.

## 7.1 Không gian phương án cho P0-1/P0-2

| OPT | Mô tả | Ưu thế | Rủi ro chính |
|---|---|---|---|
| **A (khuyến nghị)** | Thêm cột `code` tuỳ chọn (cột 8) cho môn lập trình qua `factColumns` từng môn; `factNode` render `<pre class="fact-code">` nếu có; generator **không đọc** `code` → bank giữ nguyên | Đúng bottleneck (04 §4.2); reversible; không phá counts/tests; pilot 1 môn được ngay | Phải viết mới ~100 đoạn mã cho `web` (nội dung, không phải kỹ thuật) |
| B | Nhét mã vào `explanation` kèm dấu ```` ``` ````; renderer tách fence thành khối | Không đổi schema | Mã bị chép vào 30 biến thể/mỗi anchor (F-10): bank phình, lệch độ dài phương án, `web` vốn đã 64.9% đoán được (F-12) → vi phạm R-05 |
| C | File `lessons.tsv`/`.md` riêng song song `facts.tsv`; Học đọc lessons cho môn lập trình | Tách bạch hoàn toàn với bank | Hai nguồn sự thật cho cùng chủ đề; tiến độ "đã học", tests thư mục 3-file phải sửa; dễ lệch nhau theo thời gian |
| D | Chỉ thêm mã vào lời giải trắc nghiệm (sinh lại bank) | Không đổi màn Học | Người học chỉ thấy mã **sau khi trả lời** — không phải bài học; phải sinh lại 3.000 câu và đo chống đoán lại từ đầu |
| E | **Steelman "do nothing"**: tóm tắt là chủ đích (ôn thi), mã để MDN/loại ngoài lo | Tôn trọng định nghĩa Học hiện tại (S01); tốn 0 công | Mâu thuẫn trực diện với GOAL của user và với outcome "Viết CSS/Dùng JavaScript" (F-05) |

## 7.2 EV / regret / door-type

Thang giá trị dùng đơn vị "tuần-thí-nghiệm của một người" (thang tuỳ đặt, chỉ để xếp hạng — [E3]). p = xác suất đạt mục tiêu của GOAL sau khi triển khai.

| OPT | p(thành công) | Giá trị nếu đạt | Chi phí | EV = p×v − c | Regret nếu sai | Door |
|---|---|---|---|---|---|---|
| A | 0,85 | 10 | 3 | **5,5** | Thấp: bỏ cột 8, xoá khối render; bank chưa từng đổi | Two-way ✅ |
| B | 0,50 | 10 | 4 | 1,0 | Cao: đã sinh lại bank, phải khôi phục từ git | Gần one-way ❌ |
| C | 0,65 | 9 | 6 | −0,15 | Trung bình: nợ đồng bộ hai file | Two-way nhưng dính |
| D | 0,35 | 5 | 5 | −3,25 | Trung bình | Two-way |
| E | 0,05 | 0 | 0 | 0,05 | **Cao nhất về kỳ vọng người dùng**: GOAL không được đáp | — |

**Rule áp dụng:** two-way + EV > 0 → quyết ngay (A). A thắng cả về EV lẫn regret thấp nhất trong các phương án chạm tới GOAL. RICE (tie-breaker): A — Reach 7 · Impact 4 · Confidence 85 · Effort 3 → 7×4×0,85/3 ≈ 7,9 (cao nhất nhóm).

**Kill-condition cho A:** nếu pilot 1 chủ đề (09_EXPERIMENTS) cho thấy người học chưa đọc hiểu mã tốt hơn ≥10% so với nhóm chỉ đọc tóm tắt, hoặc có bất kỳ test/generator nào đỏ không sửa được trong 1 commit → bỏ A, quay lại bàn.

## 7.3 P0-3 — môn Nhập môn lập trình vắng mặt

| OPT | Mô tả | Đánh giá |
|---|---|---|
| A3-1 | Viết lại môn `prog` từ đầu **theo format bài học mới** (200 anchors × 30 dạng như bản đã mất, lần này có `code` ngay từ đầu) | Khuyến nghị nếu user vẫn muốn môn này; chi phí lớn nhất nhưng sạch nợ pattern cũ |
| A3-2 | Khôi phục commit `80c41df` | **Không khả thi** — object không tồn tại trong clone, chưa từng push (F-02) [E1] |
| A3-3 | Bỏ hẳn môn `prog`, chỉ nâng cấp `web` (+ thứ cấp) | Rẻ nhất; nhưng "khóa học nhập môn lập trình" mà user yêu cầu ở phiên trước sẽ không bao giờ xuất hiện |

## 7.4 Quyết định đề xuất (chưa thi công)

1. **Chốt A cho P0-1/P0-2**, pilot ở `web` (1 chủ đề trước, 10 anchors), mở rộng khi pilot đạt kill-condition ngược (tức không bị giết).
2. **P0-3 tách thành câu hỏi riêng** trong ASK cuối (00_EXEC_BRIEF) — vì A3-1 là one-way về công sức viết nội dung.
3. Thứ tự môn thứ cấp sau pilot đạt: `db` (SQL thiên nhiên có mã) → `cg` (shader/giả mã có điều kiện) → `oss` (lệnh Git). `os`/`network` cuối danh sách.

## 7.5 Exit gate P8

- [x] Mỗi P0 có 3–5 options · steelman "do nothing" (E) có mặt · EV + regret + door tính tường minh
- [x] Quyết định kèm kill-condition kiểm được
