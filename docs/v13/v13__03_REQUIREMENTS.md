---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 03 — Requirements (P2 khai thác + P7 tổng hợp)

## 3.1 Khai thác 12 nguồn (S01–S12)

| Nguồn | Tín hiệu chính | Loại |
|---|---|---|
| S01 README | "`Học` — One topic at a time: every knowledge anchor with its answer, explanation, scenario and source" (`README.md:17`) — định nghĩa Học là **danh sách ý kiến thức**, không phải bài học | EXPLICIT |
| S02 docs/ | Các generation tài liệu trước (`docs/v9*`, `docs/v10-oss/`) đều mô tả Học như đọc ý nền (anchor) | IMPLICIT [E3] |
| S03 issues | 0 issues trên repo | — (rỗng) |
| S04 PR history | 39 PRs; PR #39 vừa merge (`5902dca`) sửa deck flashcard; không PR nào chạm cấu trúc bài học | EXPLICIT [E1] |
| S05 code comments | 0 TODO/FIXME trong `app.js`, `index.html`, generator `web` | EXPLICIT [E1] |
| S06 tests | Tests khoá cứng: mỗi môn đúng 3 file `{course.js, facts.tsv, ques.md}`, đúng `anchorCount`, script nạp trước `app.js` (`tests/app.test.js:292-303`) | EXPLICIT |
| S07 config/manifest | `factColumns` khai trong từng `course.js` — schema **theo môn**, đã có tiền lệ khác nhau (`gdqp`) [E1] | EXPLICIT |
| S08 release notes | Không có releases/tags | — (rỗng) |
| S09 commit messages | Môn `web` thêm ở một commit `387aca9` với facts dạng định nghĩa ngay từ đầu | EXPLICIT [E1] |
| S10 peer conventions | freeCodeCamp/Odin: bài học = đoạn mã + giải thích + kiểm chứng nhỏ [E5] | IMPLICIT |
| S11 domain norms | Môn lập trình được dạy bằng ví dụ chạy được rồi mới giải thích; outcome động từ hành động đòi hỏi thực hành | IMPLICIT [E3] |
| S12 user GOAL | "phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung" | EXPLICIT — **ưu tiên cao nhất** |

## 3.2 Xung đột ghi nhận (không collapse)

1. **S12 vs S01/S06:** GOAL đòi "bài học" trong khi README định nghĩa Học là danh sách ý, và tests khoá cấu trúc thư mục + số anchors. → Bài học phải **lớn lên từ anchor hiện có**, giữ nguyên counts, thay vì thay thế Học bằng một hệ mới. (Quyết định ở 07_OPTIONS_DECISION.)
2. **S12 vs giọng "tóm tắt là đủ":** câu hỏi trắc nghiệm hiện tại đo *nhận biết định nghĩa*; code trong bài học đo thêm *đọc hiểu mã*. Hai năng lực khác nhau — ngân hàng câu hỏi không tự động đo được phần mới. → Cần ít nhất vài câu dạng "đoạn mã này in ra gì?" trong giai đoạn sau (xem 09_EXPERIMENTS).

## 3.3 Yêu cầu tổng hợp (R-xx)

| ID | Yêu cầu | Nguồn | Falsifier |
|---|---|---|---|
| R-01 | Mỗi anchor của môn lập trình có **một đoạn mã tối thiểu chạy được** (hoặc nối được bằng 1 lệnh) minh hoạ đúng khái niệm | S12, S10, S11 | Anchor có code nhưng chạy lỗi/rỗng → fail |
| R-02 | Đoạn mã luôn đi kèm **giải thích nối tới output**: đọc mã → dự đoán kết quả → đối chiếu | S12 ("code và giải thích") | Code đứng một mình không có output → fail |
| R-03 | Cấu trúc hiển thị mỗi chủ đề đọc như **bài học**: mục tiêu ngắn → mã → giải thích → tình huống → nguồn. Giữ nguyên thứ tự thẻ, chỉ thêm khối mã trong thẻ sẵn có | S12 + bảo tồn UI | Phải đổi layout/màn hình mới → vi phạm, phải xin consent |
| R-04 | **Không phá vỡ** các khoá cứng: `anchorCount`, thư mục 3 file/môn, deck 3.000, generator tái tạo byte-identical | S06 | Bất kỳ test/generator nào đỏ vì thay đổi schema → chặn merge |
| R-05 | Code **không rò vào phương án nhiễu** làm tăng đoán mò (đo lại bằng `answer_leak.py`; ngưỡng: không môn nào tăng quá +5 điểm % so với mốc hiện tại) | S06 + F-12 | `web` tăng từ 64.9% lên >70% → chặn |
| R-06 | Phạm vi môn lập trình: **chính** = `web`; **thứ cấp** = `db` (SQL), `cg` (shader/thuật toán), `oss` (Git); `os`/`network` chỉ khi còn ngân sách; `gdqp` ngoài phạm vi | S12 mở rộng [ASM-01] | User phản đối phạm vi ở ASK cuối → điều chỉnh |
| R-07 | Môn Nhập môn lập trình (`prog`) **không có trên `main`** — phải quyết định riêng: viết lại từ đầu theo format bài học mới, hay bỏ | F-01/F-02 | Không quyết → không môn nào được gọi là "khóa nhập môn lập trình" |
| R-08 | Mọi đoạn mã phải **escape an toàn**: render bằng `textContent`, không `innerHTML`; kiểm thử độ dài/ký tự nguy hiểm trong generator | An toàn (P0 §6) | Có `<script>`/HTML sống lọt vào DOM → fail nghiêm trọng |
| R-09 | Mỗi bài trích **nguồn chuẩn** (MDN, ECMA, WHATWG…) như hiện nay, đặt cuối khối học | S02, `courses/web/course.js:53-62` | Code tự chế không nguồn → giảm độ tin |

## 3.4 Exit gate

- [x] 12 nguồn đã quét, nguồn rỗng khai báo thẳng
- [x] Xung đột S12↔S01/S06 ghi nhận, không tự hoà giải im lặng
- [x] Mỗi R có falsifier kiểm được (P10 sẽ đo)
