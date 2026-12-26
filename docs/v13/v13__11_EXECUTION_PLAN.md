---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 11 — Execution Plan (chỉ thi công sau khi user duyệt ASK)

Owner mặc định: agent trên branch này, mỗi giai đoạn 1 commit có thể revert độc lập.

## Giai đoạn 0 — Duyệt (Monday)

- [ ] User trả lời ASK ở 00_EXEC_BRIEF: (i) duyệt phương án A pilot `web`? (ii) số phận môn `prog` (A3-1 viết lại / A3-3 bỏ)?

## Giai đoạn 1 — Đường ống dữ liệu + hiển thị (1 commit, không viết nội dung)

1. `courses/web/course.js`: thêm `'code'` vào `factColumns` (cột 8).
2. `courses/web/facts.tsv`: thêm cột rỗng cho 100 dòng (giữ nguyên 7 cột cũ byte-identical prefix).
3. `app.js` `factNode`: nếu `fact.code` → chèn `textElement('pre','fact-code', fact.code)` sau prompt, trước answer.
4. `styles/sky-study-poster.css`: thêm đúng 2 rules ở 06 §6.2.
5. Tests: Node test render/escape như 06 §6.5; Python test `web` đếm cột.
- **Cổng:** `node --check app.js` · `node --test tests/app.test.js` · Python suite · 7 generator `--check` · EXP-2/EXP-3 xanh.

## Giai đoạn 2 — Pilot nội dung `web-07` DOM (1 commit)

1. Viết `code` cho 10 anchors của `web-07`; sửa `explanation` để nối mã→kết quả (giữ ≥160 ký tự như cũ).
2. Chạy EXP-1 nếu có người học/chuyên gia; chưa có thì dừng ở cổng tự động EXP-2/EXP-3 và chờ đánh giá.
- **Cổng:** kill-condition EXP-1 không kích hoạt.

## Giai đoạn 3 — Nhân rộng

1. `web` 90 anchors còn lại (theo chủ đề, một commit/chủ đề để revert từng phần).
2. `db`: cột `code` chứa SQL chạy được (kèm lược đồ tối thiểu trong scenario khi cần).
3. `oss`: cột `code` chứa dòng lệnh Git + output kỳ vọng.
4. `cg`: chỉ khi có mã thật (GLSL/WebGL tối thiểu); còn lại để trống tường minh, không giả mã đội lốt.
5. `os`, `network`: chỉ khi ngân sách còn; `gdqp` không tham gia.

## Giai đoạn 4 — (Tuỳ quyết định P0-3) Môn `prog`

Nếu chọn A3-1: dựng `courses/prog/` **theo format mới ngay từ đầu** — 10 chủ đề × 20 anchors, mỗi anchor có `code` Python ngắn chạy được + explanation nối mã; generator mới (modeled theo `build_cg_question_bank.py` như phiên trước đã làm nhưng nay mất file — viết lại), rollback script, test Python riêng. Đây là một PR riêng, không gộp với giai đoạn 1–3.

## Giai đoạn 5 — Câu hỏi đọc-mã (sau khi bài học ổn định)

Thêm dạng câu "đoạn mã này cho kết quả gì?" vào ngân hàng của môn đã có code — chỉ sau khi đo chống đoán mò lại (R-05), vì mã trong phương án làm lệch độ dài (bài học đắt giá từ F-12).

## Rollback

Mỗi giai đoạn 1 commit (`git revert` từng commit). Riêng cột `code` là additive: revert 1 commit giai đoạn 1 là mất tính năng, bank `ques.md` chưa từng thay đổi nên không cần khôi phục dữ liệu.

## Exit gate

- [x] Mỗi bước có cổng kiểm tự động + điều kiện dừng
- [x] Không bước nào phá counts/deck/bank đã khoá (R-04)
