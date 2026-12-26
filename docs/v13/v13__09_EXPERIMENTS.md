---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 09 — Experiments (P10): thí nghiệm tiền đăng ký

## EXP-1 (chính) — Pilot PA-A trên một chủ đề `web`

- **Prediction (tiền đăng ký):** Người học đọc anchor có mã (`web-07` DOM, 10 anchors) sẽ trả lời đúng các câu hỏi *đọc hiểu mã mới* (dạng "đoạn mã này cho kết quả gì?") cao hơn nhóm chỉ đọc bản tóm tắt hiện tại **ít nhất 10 điểm %**, và không giảm điểm ở câu nhận biết định nghĩa cũ.
- **Kill-condition:** If chênh lệch < +10 điểm % **hoặc** bất kỳ test/generator nào của repo đỏ vì cột `code` → **abandon Option A**, quay lại 07 và cân nhắc PA-B.
- **Thiết kế:** Hai biến thể của cùng 10 distractors/đáp án hiện có: (i) bản hiện tại; (ii) bản thêm `code` + explanation viết lại để nối từng dòng mã. Cùng làm 10 câu kiểm tra mới viết cho EXP-1 (không đưa vào bank chính thức ở giai đoạn pilot).
- **Đo:** % đúng câu đọc-mã, % đúng câu định nghĩa, thời gian đọc trung bình/anchor. Mẫu tối thiểu thực tế: lớp học của user nếu có; nếu không có người học thật, thay bằng kiểm tra chuyên gia (giảng viên chạy thử và chấm khả năng "viết lại được đoạn tương đương") — ghi rõ đây là PROXY chứ không phải MEASURED kết quả học [E4].
- **Thành công →** mở rộng 100 anchors của `web`, rồi `db`.

## EXP-2 — Kiểm tra không phá ngân hàng (tự động, không cần người học)

- **Prediction:** Sau khi thêm cột `code` cho `web`, `python3 scripts/build_web_question_bank.py --check` vẫn báo tái tạo khớp byte-identical và toàn bộ test suite xanh.
- **Kill-condition:** Bank khác 1 byte nào → dừng, vì `code` đã lọt vào generator trái thiết kế.

## EXP-3 — Chống đoán mò không tệ đi

- **Prediction:** `answer_leak.py` cho `web` không tăng quá 64.9% (mốc hiện tại [E1]) vì `code` không tham gia sinh phương án.
- **Kill-condition:** Tăng >5 điểm % → kiểm tra lại đường dữ liệu trước khi merge.

## 9.1 Red Team — 5 đòn tấn công giả định (P10)

| # | Đòn | Đáp án/phòng thủ |
|---|---|---|
| RT-1 | "Mã trong `<pre>` làm thẻ Học dài vô tận ở mobile" | `pre` cuộn ngang nội bộ + `overflow-wrap` sẵn có của `.fact-card`; smoke 390px là cổng bắt buộc (06 §6.5) |
| RT-2 | "Người viết nội dung nhét HTML/`<script>` vào cột code → XSS" | Render bằng `textContent` qua `textElement` (F-08) + test Python cấm ký tự điều khiển; `parseFacts` trim từng ô |
| RT-3 | "Code dài làm `validateBank`/`minExplanationLength` vỡ" | `code` không nằm trong `explanation`; các ngưỡng độ dài giữ nguyên; EXP-2 canh cổng này |
| RT-4 | "100 đoạn mã `web` chất lượng kém còn tệ hơn tóm tắt đúng" | Pilot 10 anchors + chuyên gia soát trước khi nhân rộng; mỗi đoạn mã trích nguồn MDN (R-09) |
| RT-5 | "Thêm cột 8 phá `facts.length !== anchorCount` và tests thư mục" | `parseFacts` kiểm số **dòng**, không kiểm số cột tuyệt đối theo môn (`app.js:795,800`); tests khoá 3 file/môn — PA-A giữ nguyên 3 file |

## 9.2 Pre-mortem (6 tháng sau khi thi công A)

- Khả năng 1: Mã viết theo cú pháp một thư viện/phiên bản, lệch giáo trình của trường → giảm nhẹ bằng R-09 (nguồn chuẩn + ghi chú phiên bản trong `sourceBody` khi thi công).
- Khả năng 2: Người học chỉ đọc mã, bỏ qua giải thích → EXP-1 đo cả câu định nghĩa để phát hiện.
- Khả năng 3: Môn thứ cấp (`cg`) ép mã giả vào trường `code` gây hiểu nhầm là code chạy được → với `cg` đặt nhãn "giả mã" trong chính nội dung mã.

## 9.3 Exit gate P10

- [x] Prediction + kill-condition viết trước khi thi công
- [x] 5 đòn Red Team kèm phòng thủ kiểm chứng được bằng test/smoke
