## 00_EXEC_SUMMARY.md — V4 GOAL: thêm khóa Cơ sở lập trình web

| Trường | Quyết định | Bằng chứng / confidence |
| --- | --- | --- |
| MODE | `GOAL` vì `[3]` có yêu cầu thêm khóa | [E1] user goal; [HIGH] |
| DOMAIN | `web`: static HTML/CSS/JavaScript study app | [E1] `index.html`, `app.js`; [HIGH] |
| SCALE | `M`: 24.520 câu sau thay đổi nằm trong băng 10–50K; ngưỡng 50 feature / 15 gap / 15 failure | [E2] tính từ `SUBJECTS`; [MED] |
| THE_BOTTLENECK | Khóa web chưa có một nguồn nội dung được validate và tích hợp theo cùng folder pattern; chỉ thêm card mà không có facts, bank, parser và tests sẽ không tạo được luồng học. | [E2] kiểm tra bốn course hiện có; [HIGH] |
| Cost of delay | `MED`: người học thiếu khóa web trong khi bốn khóa còn lại vẫn dùng được. | [E3] ước lượng chiến lược, không có analytics; [LOW] |

## Counterfactual — nếu không làm gì trong 6 tháng

| Kịch bản | Hệ quả | Kill-condition của quyết định làm khóa |
| --- | --- | --- |
| Giữ nguyên bốn khóa | Người học vẫn thiếu nội dung HTML/CSS/JavaScript/DOM/HTTP trong cùng ứng dụng; chi phí chuyển sang công cụ khác tăng. | Nếu sau triển khai có bằng chứng người dùng không cần khóa hoặc một khóa sẵn có đáp ứng đủ, đóng scope và không mở rộng thêm. |
| Chỉ thêm gate card | Card chết vì không có `facts.tsv`, `ques.md` và validation; đây là rủi ro cao hơn lợi ích UI. | Nếu không thể validate đủ 100 anchors và 3.000 items, dừng ở bản nghiên cứu thay vì phát hành card giả. |

## Kết quả đã triển khai

| Hạng mục | Kết quả | Bằng chứng |
| --- | --- | --- |
| Course | `web`, Môn 05, 2 học phần, 10 chủ đề | `courses/web/course.js`; [E1] |
| Nội dung | 100 anchors authored, mỗi chủ đề 10 anchor | `courses/web/facts.tsv`; [E1] |
| Bank | 3.000 items = 100 × 30; 200 Dễ + 800 Trung bình + 2.000 Nâng cao | `courses/web/ques.md`, generator `--check`; [E1] |
| Integration | Gate, icon, module cards, inference, counts, deck và exports | `app.js`, `index.html`, `styles/sky-study-poster.css`; [E1] |
| Tests | 22/22 Node, 29/29 Python, 5/5 generator checks | output các lệnh kiểm tra ngày 23/12/2026; [E1] |
| Browser | 0 console error, 0 page error, 0 axe violation, 0px overflow tại các màn hình/vport được kiểm | `audit/evidence/results/web_browser_smoke.json`; [E1] |
| Operations | Rollback web dry-run và `bash -n` đạt | `scripts/rollback_web_course.sh`; [E1] |

## RED_TEAM — 5 attack vectors

| Persona | Attack | Concrete fix | Falsify-condition |
| --- | --- | --- | --- |
| Competitor | Một khóa web nửa vời làm ứng dụng kém hơn sản phẩm có nội dung đầy đủ. | Dùng đúng folder pattern, đủ 10 chủ đề và ba chế độ học; không phát hành card rỗng. | Nếu bất kỳ course folder thiếu `course.js`/`facts.tsv`/`ques.md`, gate phải fail thay vì hiển thị card. |
| Hostile user | Gõ dữ liệu độc hại hoặc chọn ngân hàng bị sửa để làm sai đáp án. | Giữ dữ liệu tĩnh, output encoding trong nội dung hướng dẫn, validator bốn option và nguồn; không nhận input từ người dùng vào bank. | Nếu parser nhận option trùng/thiếu trường, test malformed input phải fail. |
| Security | Nội dung bảo mật bị hiểu sai hoặc secret bị đưa vào client. | Ghi rõ tài liệu ôn tập, không chứa secret; yêu cầu chuyên gia rà XSS/CSP/authorization. | Nếu có secret hoặc high-severity review chưa đóng, chặn dùng làm tài liệu chính thức. |
| Finance | 3.000 biến thể bị hiểu là 3.000 sự kiện độc lập, gây kỳ vọng sai và chi phí biên soạn. | Ghi rõ 100 anchors × 30 forms trong bank header, README và UI. | Nếu người dùng yêu cầu 3.000 facts độc lập, phải đổi scope trước khi biên soạn thêm. |
| Ops | Deploy thiếu file hoặc rollback làm hỏng branch. | Kiểm tra HTTP 200, generator checks và rollback dry-run; giữ `--apply` chưa chạy. | Nếu dry-run/apply test fail hoặc thiếu file, chặn release và khôi phục commit trước. |

## NON-GOALS

| Non-goal | Lý do / trạng thái |
| --- | --- |
| Backend framework, database server hoặc theme picker | Không có trong goal và không có evidence cần thiết; reuse static app. |
| Chứng nhận học thuật hoặc đề thi chính thức | 100 anchors cần chuyên gia rà soát; validator chỉ kiểm cấu trúc. |
| Lighthouse ≥90, coverage ≥80%, CVE=0, WCAG2.2 AA đầy đủ | [UNKNOWN: chưa có Lighthouse, coverage instrumentation, CVE scan hoặc audit WCAG đầy đủ]. |
| Production rollback <5 phút đã đo | [BLOCKED: chỉ có dry-run; chưa chạy rollback thật trên release]. |

> Trace: G01–G15 ↔ F01–F50 ↔ P01–P09 ↔ S0–S5 trong `10_TRACEABILITY_MATRIX.md`. Các mục chưa đo được giữ nguyên, không tự đánh dấu đạt.
