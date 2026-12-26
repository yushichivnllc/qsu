---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 02 — Evidence Ledger

Mọi claim dưới đây đã kiểm lại được bằng verify token. Số đo chạy bằng script Python đọc thẳng `courses/*/facts.tsv` và `ques.md` trên HEAD `5902dca` (2026-12-25).

## 2.1 Phát hiện chính

| ID | Claim | Grade | Verify token |
|---|---|---|---|
| F-01 | Trên `main` hiện có **7 môn**, **không có `courses/prog/`**; branch đang đứng ở `5902dca` | [E1] | `ls courses/` → `cg db gdqp network os oss web`; `git log -1` → `5902dca` |
| F-02 | Commit `prog` ở phiên trước (`80c41df`) **không tồn tại** trong repo này: chưa từng được push, chỉ có ở sandbox cũ; remote branch cũ dừng ở `f8e0359` | [E1] | `git cat-file -t 80c41df` → `Not a valid object name`; `git ls-remote origin arena/fd3e9591-qsu` → `f8e0359…` |
| F-03 | **Backtick trong mọi `facts.tsv` = 0/7 môn**; hàng có nhắc từ khoá code của `web` là 69/100 nhưng đó là *nhắc tên* khái niệm, không phải đoạn mã | [E1] | Script đếm: `web backticks=0`, `rows chứa backtick 0/100`; mẫu: label `querySelector`, answer "Trả về phần tử đầu tiên khớp một CSS selector" — không có dòng mã nào |
| F-04 | **Fenced code block trong mọi `ques.md` = 0** ở cả 7 môn; ngân hàng trắc nghiệm cũng không chứa code chạy được | [E1] | `grep -c '```' courses/*/ques.md` → 0 ở cả 7 file; mẫu Q001805 (`web-07`, DOM) chỉ có khái niệm dạng chữ |
| F-05 | Outcome của môn `web` hứa kỹ năng **hành động**: "Dựng tài liệu", "**Viết** CSS…", "**Dùng** JavaScript, DOM, sự kiện, function…" — nhưng nội dung Học chỉ trả lời định nghĩa | [E1] | `courses/web/course.js:22-26` (outcomes) vs 3 mẫu fact ở F-03 |
| F-06 | Ba fact tiêu biểu của `web` đều là định nghĩa 1–2 câu, answer trung bình **54 ký tự**, explanation trung bình **145 ký tự** — đúng nghĩa đen của "tóm tắt nội dung" | [E1] | Script đo `avgAns=54 avgExpl=145` cho `web`; mẫu: `CSS selector`, `Array map`, `querySelector` |
| F-07 | Schema dữ liệu **không có trường code**: 6/7 môn dùng 7 cột `topic,label,prompt,answer,distractors,scenario,explanation`; chỉ `gdqp` khác thứ tự cột (có `reference,status`) — tiền lệ cho phép schema khác nhau theo môn | [E1] | `grep factColumns courses/*/course.js`; `app.js:795-796` map cột theo `subject.factColumns` |
| F-08 | Renderer Học (`factNode`) dựng mọi trường thành `<p>` textContent: label → prompt → answer → explanation → scenario. **Không có nhánh render code nào** | [E1] | `app.js:1076-1088` (`factNode`), `app.js:105` (`textElement` tạo node bằng text) |
| F-09 | Màn Học tự mô tả là danh sách "**Ý** n/N" theo chủ đề, meta ghi "· N ý ·", không có cấu trúc bài học (mục tiêu, ví dụ chạy, output, bài tập) | [E1] | `app.js:1078` (`Ý ${index+1}/${total}`), `app.js:1098` (studyMeta), `app.js:1091-1105` (`renderStudy`) |
| F-10 | Generator của `web` ép **đúng 7 cột**, đủ cả 6 trường text, đúng 3 distractors; explanation được chép vào lời giải của cả 30 biến thể | [E1] | `scripts/build_web_question_bank.py:72-80` (load_facts), `:46-53` (WebFact) |
| F-11 | `web` là môn lập trình "thật nhất" trên `main` (HTML/CSS/JS/DOM/fetch/async), thêm vào ở một commit duy nhất; 10 chủ đề đều mở ra được thành bài có code | [E1] | `git log --diff-filter=A -- courses/web/course.js` → `387aca9` "Add web programming fundamentals course"; topic map `courses/web/course.js:53-62` |
| F-12 | Mức đoán mò hiện tại (đo lại 2026-12-25): `web` đoán được **64.9%**, `db` 59.4%, `os` 60.0% — tức ngân hàng hiện tại đã "rò" sẵn; thêm code vào explanation mà không tách trường sẽ làm tình hình tệ hơn | [E1] | `python3 docs/v9-cg/evidence/scripts/answer_leak.py` (chạy lại trong run này) |
| F-13 | CSS của fact-card đã có khung trực quan cho một khối nhấn (border-left 6px, nền surface-2) ở `.fact-answer` — một khối code đặt trong thẻ sẽ hoà hợp mà không đổi layout | [E1] | `styles/sky-study-poster.css:451-462` |
| F-14 | Peer freeCodeCamp tổ chức curriculum thành các **step/challenge có code + test chạy kèm** (thư mục `curriculum/challenges/english/blocks/...`); Odin Project giữ curriculum dạng bài viết theo chủ đề kèm đoạn mã | [E5] | GitHub API 2026-12-25: `freeCodeCamp/freeCodeCamp` (460.561 stars, BSD-3-Clause) — https://github.com/freeCodeCamp/freeCodeCamp ; `TheOdinProject/curriculum` — https://github.com/TheOdinProject/curriculum |
| F-15 | Clone đầu phiên shallow (1 commit), đã unshallow thành **90 commits** để khảo cổ; 39 PRs, 1 đang mở (#32), 0 issues | [E1] | `.git/shallow`, `git rev-list --count HEAD` → 90; `gh pr list --state all` → 39 |

## 2.2 Cập nhật Bayesian (E-3)

| Giả thuyết | Prior | Posterior | Hướng |
|---|---|---|---|
| H1 — facts của `web` không có code | 0,70 | **0,95** | Tăng mạnh (F-03, F-04, F-06) |
| H2 — gốc rễ là schema + renderer, không phải người viết | 0,65 | **0,88** | Tăng (F-07, F-08, F-10) |
| H3 — "bài học" ≠ cấu trúc "Ý n/N" hiện tại | 0,55 | **0,85** | Tăng (F-05, F-09, F-14) |
| H4 — `prog` không có trên branch này | 0,50 | **0,98** | Tăng gần tuyệt đối (F-01, F-02) |

## 2.3 Tự audit citation (E-1.1)

- Mọi [E1] ở trên đều kèm file:line, SHA, hoặc lệnh đo có thể chạy lại — **số citation không verify được = 0**.
- [E5] chỉ dùng cho 2 repo peer, kèm URL + bằng chứng API ngày 2026-12-25.
- Chưa biết (gắn [E4] ở 12_THREATS): hiệu quả học thật của bài có code chưa được đo trên người học; số liệu trình duyệt không chạy lại trong run này.

## 2.4 Exit gate P1

- [x] Mọi finding ≥L3 (số đo + file:line + lịch sử commit) · P0 ≥ L4 (có cả nguyên nhân cấu trúc)
- [x] So sánh ≥2 peer repos (F-14)
- [x] Coverage gap khai báo: không đo người học, không chạy browser trong run này
