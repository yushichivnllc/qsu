---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 13 — Critique (T2): tự phản biện + steelman

## 13.1 Steelman "do nothing" một cách nghiêm túc

Lập luận mạnh nhất cho hiện trạng: Học trong app này sinh ra để **ôn thi trắc nghiệm** — đọc định nghĩa nhanh, rồi flashcard/trắc nghiệm lặp lại cùng anchors. Người dùng đã quen nhịp này; thêm mã làm trang Học dài hơn, chậm hơn cho mục tiêu "ôn trước giờ thi", và câu hỏi trắc nghiệm (thứ đo được trong app) không đo kỹ năng viết mã. MDN và freeCodeCamp đã làm phần dạy-code tốt hơn bất kỳ khối `<pre>` tự chế nào.

Điểm lập luận này yếu: chính `course.js` của `web` hứa "Viết CSS… Dùng JavaScript…" (F-05) và GOAL của user nói thẳng "không phải tóm tắt". Nếu giữ tóm tắt, điều nhất quán phải làm là **sửa outcome xuống "Giải thích/Nhận diện…"** — đó cũng là một phương án hợp lệ, và nó nằm trong ASK: hoặc nâng nội dung lên đúng lời hứa, hoặc hạ lời hứa xuống đúng nội dung. Phương án A chọn hướng đầu; hướng thứ hai rẻ hơn và không bị bài này loại trừ — nó chỉ không đáp ứng chữ "phải có code" trong GOAL.

## 13.2 Tự phản biện 5 điểm vào chính tài liệu này

1. **EV ở 07 là thang tự đặt** — chỉ dùng để xếp hạng tương đối, không phải dự báo tiền bạc. Nếu độc giả thay thang, thứ hạng A vẫn đứng đầu nhờ regret thấp + two-way, nhưng con số 5,5 không nên được trích như một phép đo.
2. **Bottleneck singleton có thể bị tranh cãi** — nếu coi "không có kênh phản hồi của người dùng" (Why 5) mới là gốc, thì sửa schema vẫn đúng là điểm sửa thực tế rẻ nhất; hai tuyên bố không mâu thuẫn.
3. **Phép đếm codeLike theo regex** — sót mã viết dạng văn xuôi (ví dụ một lệnh SQL ngắn trong câu). Tuy nhiên backtick = 0 tuyệt đối và mẫu tay khẳng định kết luận không đổi.
4. **Chưa có bằng chứng người học** — toàn bộ phần "hiệu quả" là tiền đăng ký cho EXP-1, chưa phải kết quả. Tài liệu không được trích như đã chứng minh bài có mã tốt hơn ở population này.
5. **Điểm D8 = 3/5** — Brevity là chiều yếu nhất; bộ tài liệu dài vì acceptance checklist §9 đòi đủ 14 file. Nếu user chỉ cần quyết định, 00_EXEC_BRIEF một mình là đủ để hành động.

## 13.3 Lỗi tự bắt gặp trong lúc làm (ghi vào trace, như tiền lệ V10)

- 1 script đo đầu tiên lỗi cú pháp f-string (backslash trong biểu thức) — chạy lại bản đã sửa cho số ở 02. Không ảnh hưởng kết quả vì bản lỗi không in số nào.
- 1 lệnh `sed` trích CSS lỗi cú pháp — thay bằng `grep -n` trực tiếp. Không file nào bị sửa nhầm.
- Clone ban đầu shallow khiến `git log -- courses/web` ra rỗng — đã `fetch --unshallow` (90 commits) rồi mới kết luận về commit `387aca9`.

## 13.4 Điều sẽ làm khác nếu có Round 2

- Chạy browser đo màn Học thật (đếm pixel/chiều cao thẻ khi có `<pre>` mẫu) thay cho suy luận từ CSS (T-5).
- Đọc sâu 2–3 bài thật của freeCodeCamp/Odin để trích cấu trúc bài học cụ thể thay vì chỉ cấu trúc thư mục (T-4).
- Tìm một giảng viên/lớp học cho EXP-1 thay vì PROXY chuyên gia (T-1).

## 13.5 Exit gate

- [x] Steelman "do nothing" trình bày công bằng nhất có thể rồi mới bác bỏ bằng F-05/GOAL
- [x] Lỗi tự gây được khai báo, không giấu
