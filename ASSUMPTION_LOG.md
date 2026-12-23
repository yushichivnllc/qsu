## ASSUMPTION_LOG.md — Sổ giả định cho workflow, khóa DB và khóa web

Trạng thái: `ASSUMED` là quyết định hợp lý nhưng chưa được người dùng xác nhận; `NEEDS PO VERIFICATION` là chưa có bằng chứng đủ để khẳng định. Ngày nghiên cứu: **23/12/2026 UTC**.

- [A01] MODE="GOAL" vì `[3]` có yêu cầu thêm khóa Cơ sở dữ liệu | Căn cứ: nội dung `[3]` và quy tắc detect MODE | Nếu sai thì ưu tiên UX/default và cấu trúc kế hoạch phải đổi.
- [A02] ASSUMED — Không có style image trong nội dung phiên; dùng theme “Lưới pixel” hiện có của repo làm reference | Căn cứ: không có attachment; `styles/sky-study-poster.css:1-6`, `README.md:154-169` | Nếu sai thì toàn bộ token/screen diff phải đối chiếu lại ảnh chính thức.
- [A03] Project là static web app, không framework/build step | Căn cứ: `index.html:1-12`, `app.js:1-8`, không có `package.json` | Nếu sai thì API contract, build và CI phải thiết kế lại.
- [A04] Làm trên branch `arena/44075cd3-qsu` từ base `bea3543c625f96c653d82b0033d14cb53e3243fb` | Căn cứ: `git status --branch`, `git log -1` | Nếu sai thì migration và rollback phải trỏ đúng branch/commit.
- [A05] Khóa mới dùng id `db`, số Môn 04 và xếp sau OS để không đổi thứ tự ba khóa cũ | Căn cứ: `app.js:3`, `index.html:63-107`, quy ước số môn hiện có | Nếu sai thì gate order, tests và tài liệu phải cập nhật.
- [A06] Mô hình DB là 100 ý nền × 30 dạng = 3.000 câu; 10 chủ đề; 2 module × 1.500 câu; độ khó 200/800/2.000; 5 dạng × 600 câu | Căn cứ: goal khoảng 3.000 và khuôn network `scripts/build_network_question_bank.py` | Nếu sai thì generator, config, tests và deck phải thay đổi.
- [A07] Flashcard và trắc nghiệm dùng chung ngân hàng biến thể, không phải 3.000 sự kiện độc lập | Căn cứ: `app.js:778-810`, header `courses/db/ques.md`, README `:20` | Nếu sai thì cần biên soạn thêm nội dung độc lập và sửa kỳ vọng người dùng.
- [A08] ASSUMED/NEEDS PO VERIFICATION — 100 ý nền DB là tài liệu ôn tập biên soạn, chưa được chuyên gia xác nhận học thuật | Căn cứ: `courses/db/facts.tsv:2-101`; validator chỉ kiểm hình thức | Nếu sai thì phải sửa đáp án/nguồn trước khi dùng cho kỳ thi chính thức.
- [A09] Chọn accent DB cyan `#67e8f9` với chữ đen trên accent | Căn cứ: mẫu một accent/môn ở CSS `:53-57`, `:133-138`; contrast tính được **14,49:1** | Nếu sai thì đổi token và kiểm lại tương phản/design review.
- [A10] References DB dùng sách đại học, ISO SQL, PostgreSQL/MySQL, NIST/OWASP; chưa kiểm từng edition/URL | Căn cứ: `courses/db/course.js:45-64`, `courses/db/facts.tsv` | Nếu sai thì phải cập nhật source register và các reference tương ứng.
- [A11] RICE dùng Reach giả định **100 người/tuần**, Impact/Confidence/Effort là ước lượng | Căn cứ: không có analytics trong repo | Nếu sai thì thứ tự ưu tiên phải tính lại bằng dữ liệu thật.
- [A12] Mỗi sprint **2 tuần**; 5 phase GOAL theo thời lượng **2/3/8/4/3 tuần** | Căn cứ: workflow yêu cầu trong prompt | Nếu sai thì timeline và sprint plan phải điều chỉnh.
- [A13] LOC trong feature inventory là ước lượng/số dòng, không phải coverage | Căn cứ: không có instrumentation coverage | Nếu sai thì sizing và DoD coverage phải đo lại.
- [A14] Hiện không có runtime dependency bên ngoài | Căn cứ: static scripts, self-hosted fonts, không dependency manifest | Nếu sai thì dependency audit và supply-chain plan phải bổ sung.
- [A15] Tại thời điểm nghiên cứu chưa tìm thấy LICENSE, CONTRIBUTING, SECURITY.md hoặc CI workflow | Căn cứ: `find` mức 2 thư mục và `.github` | Nếu sai thì gap Legal/CI và roadmap phải cập nhật.
- [A16] Metadata GitHub tại nghiên cứu: **0 sao**, **0 fork**, `licenseInfo=null`, **0 release**, **0 issue mở**, **1 PR mở #32** | Căn cứ: `gh repo view`, `gh release list`, `gh issue list`, `gh pr list` | Nếu sai thì research report metadata phải sửa theo ảnh chụp mới.
- [A17] Chưa có screen reader, thiết bị thật hoặc Lighthouse riêng cho DB; đã có axe/overflow/console smoke | Căn cứ: `audit/evidence/results/db_browser_smoke.json` và audit cũ | Nếu sai thì các DoD UX/perf phải được đánh dấu đạt hoặc chưa đạt lại.
- [A18] Rollback script giả định operator đã commit công việc và working tree sạch trước `--apply` | Căn cứ: `scripts/rollback_db_course.sh` guard và temporary worktree | Nếu sai thì script phải thay đổi quy trình an toàn trước khi dùng.
- [A19] Static host phục vụ repo root qua HTTP và cho phép fetch các file `courses/` | Căn cứ: `README.md:37-45` | Nếu sai thì đường dẫn fetch/deployment phải đổi.
- [A20] Không có user analytics; các mục tiêu adoption và Reach là giả định | Căn cứ: không có analytics config | Nếu sai thì RICE và metrics user adoption phải thay bằng đo thực.
- [A21] Các CSS gốc ngoài `styles/sky-study-poster.css` là experiment không được nạp | Căn cứ: `index.html` chỉ một stylesheet link; `README.md:169` | Nếu sai thì kế hoạch dọn CSS phải đánh giá impact khác.
- [A22] Phạm vi DB gồm mô hình quan hệ/ER, chuẩn hóa, SQL, giao dịch, phục hồi, chỉ mục, bảo mật, phân tán và NoSQL | Căn cứ: goal khóa cơ sở dữ liệu tổng quát và mẫu 10 chủ đề của các khóa | Nếu sai thì topics/facts cần thu hẹp hoặc mở rộng.
- [A23] Không merge/close PR #32 trong phiên; test gate totals được viết tổng quát cho bốn khóa | Căn cứ: branch isolation và không có yêu cầu merge rõ ràng | Nếu sai thì có thể phát sinh conflict với PR #32 khi rebase/merge.
- [A24] Kết quả kiểm tại phiên: **20/20 Node**, **24/24 Python**, **4/4 generator checks** | Căn cứ: output các lệnh test và `--check` | Nếu sai thì README và self-critique phải cập nhật trước khi trả lời.
- [A25] Target rollback **<5 phút** là ngân sách, chưa phải thời gian đo production | Căn cứ: script có dry-run/worktree nhưng chưa chạy rollback thật trên release | Nếu sai thì DoD rollback vẫn phải giữ trạng thái chưa đạt.
- [A26] Lượt trắc nghiệm chưa hoàn thành chỉ nằm trong memory, không phục hồi sau reload | Căn cứ: `PROJECT_DESIGN.md` state model và state variables trong `app.js` | Nếu sai thì UX states và yêu cầu session persistence phải bổ sung.
- [A27] ASSUMED — Bố cục gate dùng 4 cột desktop, 2 cột tablet và 1 cột mobile với breakpoints 600/899/900/1199px | Căn cứ: cần hiển thị 4 thẻ mà vẫn đọc được; CSS `:131`, `:477-526` | Nếu sai thì responsive spec và visual regression phải đổi.
- [A28] ASSUMED — Headless Chromium smoke là bằng chứng đại diện cho luồng DB, không thay thế thiết bị thật/screen reader | Căn cứ: `audit/evidence/results/db_browser_smoke.json` | Nếu sai thì các kết luận UX/a11y phải giới hạn hoặc kiểm lại.
- [A29] ASSUMED — Ngưỡng RICE dùng P0 ≥150 điểm, P1 75–149 điểm, P2 <75 điểm | Căn cứ: quy ước ưu tiên trong `05_COMPLETION_PLAN.md` | Nếu sai thì P0/P1/P2 phải gán lại dù RICE không đổi.
- [A30] ASSUMED — 9 file `00`–`08` và ASSUMPTION_LOG đặt ở root repo, viết tiếng Việt như sản phẩm | Căn cứ: tên deliverable yêu cầu và ngôn ngữ prompt | Nếu sai thì phải di chuyển/dịch tài liệu mà không đổi bằng chứng.
- [A31] ASSUMED — Preview local dùng cổng 8000 và các package headless chỉ nằm trong `/tmp`, không thành dependency production | Căn cứ: `README.md:37-45`, môi trường test tạm | Nếu sai thì runbook/dependency manifest phải cập nhật.

## 3–5 giả định đầu tiên theo PHASE 0

| # | Giả định tóm tắt | Trạng thái |
| --- | --- | --- |
| 1 | MODE=GOAL | Đã chốt từ `[3]` |
| 2 | Static web app, không build step | Có bằng chứng repo |
| 3 | Thêm khóa theo folder pattern và giữ theme hiện có | ASSUMED |

> Mọi giả định trên là một phần của deliverable; khi có bằng chứng mới, cập nhật entry tương ứng thay vì xóa lịch sử.

## V4 web course assumptions (A32–A45)

Format: `[ID]|Assumption|Basis|Conf|VerifyCost|IfWrongImpact`. Lịch sử A01–A31 được giữ nguyên.

[A32]|MODE=GOAL vì goal thêm khóa web không trống|Basis: user input [3]|Conf: HIGH|VerifyCost: LOW|IfWrongImpact: phải đổi default UX và toàn bộ phase plan.
[A33]|Không có reference image; giữ theme Lưới pixel hiện có|Basis: input [2] không có attachment; CSS theme hiện có|Conf: MED|VerifyCost: MED|IfWrongImpact: phải đối chiếu lại 8 lớp design với ảnh chính thức.
[A34]|Course identity là id web, Môn 05, web1/web2 và web-01…web-10|Basis: quy ước ID/numbering của bốn course hiện có|Conf: MED|VerifyCost: LOW|IfWrongImpact: phải sửa gate, inference, module map và tests.
[A35]|Quy mô web là 100 anchors × 30 forms = 3.000 items, 10 topics, 2 modules|Basis: tái sử dụng pattern network/DB vì goal không chỉ định số lượng|Conf: MED|VerifyCost: MED|IfWrongImpact: phải regenerate facts, bank, config và tests.
[A36]|100 web anchors là study material, chưa được chuyên gia chứng nhận học thuật|Basis: facts.tsv authored và validator chỉ kiểm cấu trúc|Conf: HIGH|VerifyCost: HIGH|IfWrongImpact: phải chặn dùng làm đề thi chính thức và sửa nội dung/nguồn.
[A37]|Chọn accent web #fb923c với chữ đen|Basis: pattern một accent/course; contrast tính được 9,28:1|Conf: LOW|VerifyCost: LOW|IfWrongImpact: phải đổi token và kiểm contrast/visual review.
[A38]|Kết quả kiểm hiện tại là 22/22 Node, 29/29 Python và 5/5 generator checks|Basis: output các lệnh ngày 23/12/2026|Conf: HIGH|VerifyCost: LOW|IfWrongImpact: phải cập nhật README, plan và self-critique.
[A39]|Browser smoke chỉ đại diện cho các màn hình/viewport đã kiểm, không thay thế real device/screen reader/Lighthouse|Basis: audit/evidence/results/web_browser_smoke.json|Conf: HIGH|VerifyCost: MED|IfWrongImpact: phải giới hạn claim UX/a11y/performance.
[A40]|Baseline bytes/counts được tính từ git show base và file hiện tại|Basis: commit 1a6146c và wc -c/questionCount/anchorCount|Conf: HIGH|VerifyCost: LOW|IfWrongImpact: phải tính lại baseline metrics trong 01_RESEARCH_REPORT.
[A41]|Rollback web mới có dry-run, chưa có production apply timing|Basis: scripts/rollback_web_course.sh và output dry-run|Conf: HIGH|VerifyCost: HIGH|IfWrongImpact: DoD rollback <5 phút phải giữ blocked.
[A42]|SCALE=M dùng băng 10–50K question items và ngưỡng 50/15/15|Basis: 24.520 items sau thay đổi|Conf: MED|VerifyCost: LOW|IfWrongImpact: phải đổi số feature/gap/failure tối thiểu.
[A43]|CI, coverage, Lighthouse, CVE và full WCAG audit chưa có bằng chứng|Basis: không manifest/CI và chưa chạy các công cụ tương ứng|Conf: HIGH|VerifyCost: HIGH|IfWrongImpact: không được đánh dấu các DoD production là đạt.
[A44]|Bộ V4 00–11 và hai logs được thêm bên cạnh tài liệu DB lịch sử|Basis: tên deliverable mới trong prompt|Conf: HIGH|VerifyCost: LOW|IfWrongImpact: phải giữ lịch sử và cập nhật link/điều hướng tài liệu.
[A45]|RICE và ngưỡng P0/P1/P2 là ước lượng, không phải metric analytics|Basis: không có user analytics; công thức và giả định ghi trong 06_COMPLETION_PLAN.md|Conf: LOW|VerifyCost: MED|IfWrongImpact: phải tính lại ưu tiên khi có dữ liệu thật.
