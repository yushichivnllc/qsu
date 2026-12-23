## 02_GAP_ANALYSIS.md — PHASE 3: 18 khoảng cách giữa repo hiện tại, mục tiêu GOAL và production-ready

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 1. Kết quả so sánh

| Gap ID | Category | Mô tả khoảng cách | Severity | Evidence | Impact | Mitigation đo được |
| --- | --- | --- | --- | --- | --- | --- |
| G01 | Features | 100 ý nền DB đã có nhưng chưa được giảng viên chuyên môn xác nhận học thuật | HIGH | `courses/db/facts.tsv:2-101`; `courses/db/ques.md` header ghi rõ là biến thể | Người học có thể tin vào đáp án sai | Rà **100/100 ý** bởi reviewer môn; ghi ngày/người duyệt trước khi gắn nhãn “chính thức” |
| G02 | Features | Tổng gate vẫn là hằng số HTML; thêm môn mới có thể khiến số liệu lệch nếu chỉ sửa một chỗ | MEDIUM | `index.html:60`; cấu hình tổng nằm ở `app.js:3-17` | Hiển thị sai quy mô khóa học | Giữ test suy ra tổng từ `SUBJECTS`; mục tiêu **0 lệch** sau mỗi lần thêm môn |
| G03 | Tests | Chưa có báo cáo coverage %; test hiện tại chủ yếu kiểm cấu trúc và parser | HIGH | `tests/app.test.js`; `tests/test_db_question_bank.py`; không có coverage config | Không chứng minh được coverage ≥80% | Chạy coverage tool được chọn; báo **x% dòng**, mục tiêu ≥80% hoặc ghi rõ ngoại lệ |
| G04 | Tests | 3.000 câu là biến thể, không phải 3.000 sự kiện độc lập; dễ bị hiểu nhầm khi đọc nhanh | HIGH | `courses/db/ques.md` header; `README.md:20`, `:89-107` | Kỳ vọng nội dung và đánh giá người dùng lệch | Giữ nhãn ở 3 nơi: bank header, README, UI source note; khảo sát **5/5 người dùng** hiểu đúng mô hình |
| G05 | Docs | Tài liệu sản phẩm có nhiều bản mô tả; cần kiểm tra đồng bộ khi thêm khóa | MEDIUM | `PROJECT_DESIGN.md:5-10`; `README.md:3-8` | Onboarding và bảo trì thiếu nhất quán nếu một bản bị bỏ sót | Kiểm tra **4/4 khóa** trong README và PROJECT_DESIGN trong **1 commit**; giữ checklist đồng bộ |
| G06 | CI/CD | Không có `.github/workflows` hoặc pipeline tự động; test chỉ chạy thủ công | HIGH | `find .github` trả về không có file; `README.md:171-183` | Lỗi có thể deploy mà không bị chặn | Thêm workflow chạy **20 Node + 24 Python + 4 generator checks**; yêu cầu **100% job xanh** |
| G07 | Perf | Ngân hàng DB lớn **5.444.056 byte**; parse/validate toàn bộ khi mở chế độ học tập | MEDIUM | `courses/db/ques.md`; `app.js:25`, `:744-751` | Chậm trên thiết bị yếu, tiêu tốn CPU | Đo load+parse trên **3 thiết bị**; đặt ngân sách **≤2.000 ms** hoặc chia nhỏ bank nếu vượt |
| G08 | Security | Chưa có dependency audit, secret scanning hay chính sách security header; không có dependency manifest để audit | HIGH | Không có `package.json`/lockfile; `app.js:722`, `:805-814` | Rủi ro supply chain/secret nếu bổ sung backend sau này | Chạy **0 critical CVE** khi có dependency; thêm CSP/security headers và secret scan trước production |
| G09 | a11y | Accent cyan mới đã có axe smoke 0 violation tại các màn hình được kiểm, nhưng chưa phải chứng nhận toàn bộ WCAG | MEDIUM | `styles/sky-study-poster.css:31`, `:57`, `:138`; `01_STYLE_AUDIT.md` bảng contrast | Có thể phát sinh lỗi tương phản hoặc focus ở trạng thái mới | Giữ axe **0 violation** ở **390px/1440px**; kiểm tra focus **100% nút** và các trạng thái chưa smoke |
| G10 | a11y | Chưa có bằng chứng screen reader và thiết bị thật cho luồng DB | MEDIUM | `README.md:185` giới hạn kiểm tra cũ cho ba khóa gốc | Người dùng bàn phím/screen reader có thể không tiếp cận được | Test **2 luồng** (flashcard, quiz) với **1 screen reader** và **2 thiết bị**; ghi kết quả theo WCAG 2.2 AA |
| G11 | i18n | Ứng dụng chỉ có `lang="vi"`, không có locale hoặc ngôn ngữ thay thế | LOW | `index.html:2`; không có i18n config | Không phục vụ người học không dùng tiếng Việt | Giữ scope tiếng Việt hoặc lập kế hoạch **2 locale** với translation review trước khi mở rộng |
| G12 | UX states | Có loading/error/retry nhưng chưa có trạng thái offline rõ ràng riêng | MEDIUM | `app.js:722-740`, `:1240-1270`; `index.html:263` | Người dùng offline chỉ thấy lỗi chung, khó phân biệt | Thêm thông báo offline và retry; test **1 trường hợp offline**, không mất lựa chọn môn |
| G13 | UX states | Lượt trắc nghiệm chưa hoàn thành nằm trong memory và mất khi reload | MEDIUM | `PROJECT_DESIGN.md` state model; `app.js` round state | Người học phải làm lại lượt khi reload | Nếu cần resume sau reload, thêm session storage versioned; test **1 reload** giữ hoặc giải thích rõ giới hạn |
| G14 | Design sys | Nhiều CSS gốc là experiment không được `index.html` nạp; dễ nhầm stylesheet khi bảo trì | LOW | `index.html` chỉ một `<link rel="stylesheet">`; README `:169` | Chỉnh nhầm file, theme không đồng nhất | Giữ **1 stylesheet production**; nếu xoá experiment thì làm commit riêng và kiểm **0 broken reference** |
| G15 | Design sys | Token cyan DB chưa có trong design-system audit cũ | MEDIUM | `audit/07B_DESIGN_SYSTEM.md` token list; CSS mới `:31` | Design system và code có thể drift | Bổ sung token vào audit; đối chiếu **100% token** với CSS và tính contrast **14,49:1** |
| G16 | Observability | Không có log, metric, trace hoặc alert cho lỗi tải ngân hàng | MEDIUM | Static app; không có observability config; `app.js:744-757` | Không biết môn/lỗi nào ảnh hưởng nhiều người dùng | Thêm error event tối thiểu với subject/error type; theo dõi **100% failed loads** trong môi trường thử |
| G17 | Legal | Thiếu `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`; quyền sử dụng nội dung/nguồn chưa được xác nhận | HIGH | `find` không tìm thấy các file; repo metadata `licenseInfo=null` | Không rõ giấy phép mã/nội dung/font | Chủ sở hữu chọn license và bổ sung **3 tài liệu**; rà **100%** nguồn nội dung trước xuất bản chính thức |
| G18 | Features/Perf | Gate đã có **0px overflow** ở **11 viewport**; chưa có ma trận overflow cho mọi màn hình ở mọi viewport | MEDIUM | `index.html:63-107`; CSS `:131`, `:477-526` | Tràn ngang hoặc CTA bị che ở màn hình nhỏ | Mở rộng smoke sang mọi màn hình tại **320–1440px**; giữ mục tiêu **0 horizontal overflow** |

## 2. Tổng hợp theo 12 nhóm bắt buộc

| Nhóm | Gap ID | Số gap |
| --- | --- | ---: |
| Features | G01, G02, G04, G18 | 4 |
| Tests | G03 | 1 |
| Docs | G05 | 1 |
| CI/CD | G06 | 1 |
| Perf | G07 | 1 |
| Security | G08 | 1 |
| a11y | G09, G10 | 2 |
| i18n | G11 | 1 |
| UX states | G12, G13 | 2 |
| Design sys | G14, G15 | 2 |
| Observability | G16 | 1 |
| Legal | G17 | 1 |
| **Tổng** | **G01–G18** | **18 gap** |

> Giả định liên quan: `[A02]`, `[A06]`–`[A11]`, `[A14]`–`[A17]`, `[A20]`–`[A22]`, `[A25]`. Mỗi mitigation là mục tiêu hoặc hành động, không khẳng định đã hoàn thành nếu chưa có kết quả đo.
