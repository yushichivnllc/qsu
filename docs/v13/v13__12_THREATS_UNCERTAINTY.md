---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 12 — Threats, Assumptions (ASM-xx), Open Questions (T2)

## 12.1 Giả định đã ghi (A2 — assume rồi log, không hỏi giữa run)

| ID | Giả định | Hệ quả nếu sai |
|---|---|---|
| ASM-01 | "Khóa học liên quan đến lập trình" = `web` (chính), `db`/`cg`/`oss` (thứ cấp), `os`/`network` (cuối), `gdqp` (ngoài) | Nếu user chỉ muốn `web` (+`prog` nếu viết lại) thì phạm vi giảm, kế hoạch rẻ hơn — không gây hại |
| ASM-02 | "Bài học" = cấu trúc ở 05 §5.2 (mục tiêu → mã → giải thích → tình huống → nguồn) trong fact-card sẵn có | Nếu user muốn trang bài độc lập dài như textbook → PA-C hoặc hệ lessons riêng, cần consent + ngân sách khác hẳn |
| ASM-03 | Ngôn ngữ minh hoạ cho môn `prog` (nếu viết lại) là Python (như bản đã mất ở phiên trước) | Đổi ngôn ngữ chỉ đổi nội dung, không đổi kiến trúc |
| ASM-04 | Chưa có người học thật sẵn sàng cho EXP-1 | EXP-1 lùi thành EXP chuyên gia (PROXY) — ghi rõ ở 09 |
| ASM-05 | Ngân hàng trắc nghiệm giữ nguyên ở giai đoạn 1–3 (R-04) | Nếu user muốn câu đọc-mã ngay → thêm giai đoạn 5 vào đợt đầu, phải đo chống đoán lại |

## 12.2 Threats to validity

| Threat | Mức | Giảm thiểu đã làm / còn thiếu |
|---|---|---|
| **T-1 Chưa đo người học thật** — toàn bộ lập luận "hiệu quả" hiện là suy luận từ cấu trúc + peer | Cao | EXP-1 tiền đăng ký là cổng bắt buộc trước khi nhân rộng; không tuyên bố hiệu quả học khi chưa có số |
| **T-2 Định nghĩa "code" trong phép đếm** — regex backtick/codeLike có thể sót mã dạng thuần văn (ví dụ SQL viết thường) | Trung bình | Đã đối chiếu mẫu tay 3 anchors `web` (F-06) và mẫu ngân hàng (F-04); kết luận đứng vững ngay cả khi sót vài % |
| **T-3 Clone shallow lúc đầu phiên** — lịch sử bị cắt 1 commit, có thể bỏ sót commit sửa facts | Thấp | Đã unshallow lên 90 commits và truy vết commit thêm `web` = `387aca9` (F-15) |
| **T-4 Peer chỉ đọc qua API** — cấu trúc thư mục, không đọc sâu từng bài của freeCodeCamp/Odin | Trung bình | Chỉ dùng peer để xác nhận *hướng tổ chức* (mã tách khỏi bài kiểm), không sao chép chi tiết |
| **T-5 Không chạy browser trong run này** — khẳng định về layout là từ CSS/tokken tĩnh | Trung bình | Mọi claim thị giác gắn nhãn HEURISTIC (10); cổng smoke 390/1440 đặt ở giai đoạn thi công (06 §6.5) |
| **T-6 Môn `prog` đã mất không khôi phục được** — phạm vi thật của GOAL có thể gồm môn này | Cao (nêu ở P0-3) | Khai báo thẳng ở F-01/F-02 và ASK; không giả vờ môn còn tồn tại |

## 12.3 Open questions (E-7 — không mặc định im lặng)

1. User có muốn màn Học đổi tên "Ý" → "Bài" với môn có code không? (copy-meaning, P2-1)
2. Với `cg`, đoạn mã minh hoạ nên là GLSL thật, WebGL tối thiểu, hay giả mã có nhãn? (ảnh hưởng R-01)
3. Có lớp học/người học thật cho EXP-1 không, hay chỉ chuyên gia chấm?
4. Môn `prog` viết lại theo A3-1 có nằm trong ngân sách đợt này không?

## 12.4 Coverage gap (A4)

- Files đọc: ~25 (dưới ngưỡng 300) · Thời gian: 1 phiên · Token: trong ngân sách.
- Chưa làm (đã khai): browser measurement, đo người học, đọc sâu curriculum peer, rà soát chuyên môn từng đoạn mã mẫu (vì chưa có mã nào để rà).

## 12.5 Exit gate

- [x] ≥2 threats cho mỗi P0 (P0-1: T-1, T-2 · P0-2: EXP-2/RT-3 ở 09 · P0-3: T-6)
- [x] ASM-01…05 + 4 open questions công khai
