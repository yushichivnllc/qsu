---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 01 — Research Protocol (P0 FRAME)

## 0.1 Khung khởi động

| Ô nhập | Giá trị đã điền | Nguồn |
|---|---|---|
| [1] REPO | `https://github.com/yushichivnllc/qsu@5902dca`, branch `arena/483023f4-qsu` | [E1] branch note phiên + `git log` |
| [2] IMAGE | `NONE` — dùng UI hiện có làm reference | Fallback matrix §0.1 |
| [3] GOAL | "sửa lại tôi các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học nhé chứ không phải tóm tắt nội dung" | User message (S12) |

- **MODE:** RESEARCH + FIX PROPOSAL + ALWAYS-POLISH (nội dung) · UI giữ nguyên.
- **DOMAIN:** EdTech — ứng dụng ôn tập tĩnh tiếng Việt (7 môn trên `main`) [E1].
- **SCALE:** M về mặt đối tượng (data model + renderer + nội dung ≥3 môn), nhưng đầu ra của run này là tài liệu S-band: nghiên cứu và đề xuất, không sửa code.
- **REDESIGN_CONSENT = NO:** GOAL không chứa keyword YES nào của §2.3 ("sửa lại" thuộc nhóm NO: fix/sửa lỗi/cải thiện). Hệ quả: không đổi layout, không thêm màn hình, không sửa code trong run này (§8, I12).
- **Budget:** ≤300 files đọc, ≤6h [E3 tự khai — run thực tế đọc ~25 files, xem 02_EVIDENCE_LEDGER].

## 0.2 Câu hỏi nghiên cứu (RQ) — prior + kill-condition của từng RQ

| RQ | Câu hỏi | Prior (p) | Kill-condition |
|---|---|---|---|
| RQ1 | Nội dung Học của các môn lập trình hiện có code ở mức nào? | p=0,75: "gần như không có code, chỉ định nghĩa" | Nếu ≥30% anchors của `web` chứa đoạn mã chạy được → bỏ RQ1, hạ P0 |
| RQ2 | Schema + renderer có chỗ cho code không, hay phải đổi cấu trúc? | p=0,70: "không có field code; text thuần <p>" | Nếu `factColumns` đã có trường code ở môn nào → RQ2 đóng |
| RQ3 | Outcome đã hứa trong `course.js` có đòi hỏi kỹ năng viết code không? | p=0,65: "có — động từ hành động: dựng, viết, dùng" | Nếu outcomes chỉ dùng động từ nhận biết → xung đột outcome/nội dung bị gỡ |
| RQ4 | Thêm code có phá ngân hàng trắc nghiệm (độ dài, tái tạo byte-identical) không? | p=0,60: "có nguy cơ nếu code đi vào explanation" | Nếu generator tách bạch field hiển thị và field sinh câu → rủi ro thấp |
| RQ5 | Môn "Nhập môn lập trình" (đã từng làm ở phiên trước) có trên `main`/branch này không? | p=0,50: "không — commit chưa từng được push" | Nếu `courses/prog/` tồn tại trên HEAD → đóng RQ5 |

## 0.3 Giả thuyết tiên nghiệm (I4) — trước khi đọc nội dung trong run này

- **H1 (p=0,70):** `facts.tsv` của `web` toàn câu hỏi định nghĩa ("X dùng để làm gì?") với đáp án 1 câu ngắn; không có đoạn mã. → đo bằng regex backtick + đếm mẫu code-like trên cả 7 môn.
- **H2 (p=0,65):** Nguyên nhân gốc không phải người viết lười, mà là **schema 7 cột không có chỗ cho code** và `factNode` chỉ render `<p>` text — thêm code vào explanation sẽ vỡ cả generator lẫn giao diện. → đọc `parseFacts`, `factNode`, `build_web_question_bank.py`.
- **H3 (p=0,55):** "Bài học" trong kỳ vọng của người dùng ≈ một chuỗi có mục tiêu, ví dụ chạy được, giải thích từng đoạn, output quan sát được, và bài tập nhỏ — khác hẳn cấu trúc "Ý n/N" hiện tại. → đối chiếu peer (freeCodeCamp, Odin Project) [E5].
- **H4 (p=0,50):** Khóa `prog` của phiên trước không có trên branch này vì commit `80c41df` chưa bao giờ được push; nó chỉ tồn tại trong sandbox cũ. → `ls courses/`, `git ls-remote`, `git cat-file`.

## 0.4 Kỹ thuật áp dụng

- **T1 Pre-registration:** H1–H4 + kill-condition ở trên, viết trước khi đo (mục 0.2–0.3).
- **T2 Tam giác hoá:** mỗi phát hiện P0 cần ≥3 nguồn độc lập (file:line + số đo script + commit/PR). Xem 02_EVIDENCE_LEDGER.
- **T3 5-Why:** cho P0 ở `04_CAUSAL_DIAGNOSIS`.
- **T4 Git archaeology:** clone ban đầu shallow 1 commit [E1]; đã `git fetch --unshallow` → 90 commits, truy vết commit thêm môn `web` là `387aca9`.
- **T5 Peer:** freeCodeCamp + Odin Project qua GitHub API [E5] (đọc cấu trúc thư mục curriculum, không đọc toàn bộ bài).
- **T6 Steelman "do nothing":** ở `07_OPTIONS_DECISION` và `13_CRITIQUE`.

## 0.5 Exit gate P0

- [x] MODE/DOMAIN/SCALE/CONSENT xác định
- [x] 5 RQ, mỗi RQ có prior + kill-condition
- [x] Giả thuyết viết trước khi đo
