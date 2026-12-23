## 03_FEATURE_INVENTORY.md — PHASE 4: kiểm kê 68 tính năng, gồm toàn bộ luồng DB mới

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 1. Quy ước

- Sắp theo module rồi criticality `P0 → P1 → P2`; Action chỉ dùng `KEEP`, `REFACTOR`, `REBUILD`, `KILL`, `NEW`.
- LOC là ước lượng kích thước thay đổi hoặc số dòng dữ liệu, **không phải coverage**; các giá trị `≈` là ASSUMED theo `[A13]`.
- Status `EXISTING` là chức năng đã có, `DONE` là đã triển khai trong phiên, `NEEDS REVIEW` là cần kiểm duyệt chuyên môn.

| ID | Module | Feature | LOC | Status | Criticality | Action |
| --- | --- | --- | ---: | --- | --- | --- |
| F001 | Shell | Course gate và ẩn nội dung học trước khi chọn môn | ≈18 LOC | EXISTING | P0 | KEEP |
| F002 | Shell | Chọn môn và đặt `aria-pressed` | ≈12 LOC | EXISTING | P0 | KEEP |
| F006 | Shell | Skip link, focus visible và semantic controls | ≈8 LOC | EXISTING | P0 | KEEP |
| F003 | Shell | Điều hướng header Giới thiệu/Học/Flashcard/Trắc nghiệm | ≈20 LOC | EXISTING | P1 | KEEP |
| F004 | Shell | Browser Back/Forward theo màn hình | ≈25 LOC | EXISTING | P1 | KEEP |
| F005 | Shell | Menu responsive và Escape để đóng | ≈18 LOC | EXISTING | P1 | KEEP |
| F007 | Shell | Một theme poster cố định, không theme switcher | ≈5 LOC | EXISTING | P1 | KEEP |
| F008 | Shell | Toast và trạng thái hệ thống | ≈10 LOC | EXISTING | P2 | KEEP |
| F009 | Data | Registry bốn khóa trong `COURSE_IDS` | ≈4 LOC | DONE | P0 | REFACTOR |
| F010 | Data | Schema cấu hình khóa học | ≈20 LOC | EXISTING | P0 | KEEP |
| F011 | Data | Bản đồ chủ đề và module | ≈15 LOC | EXISTING | P0 | KEEP |
| F012 | Data | Parser `facts.tsv` và kiểm 7 cột | ≈14 LOC | EXISTING | P0 | KEEP |
| F013 | Data | Parser Markdown ngân hàng câu | ≈45 LOC | EXISTING | P0 | KEEP |
| F014 | Data | Validator counts, topics, modules, types và difficulty | ≈75 LOC | EXISTING | P0 | KEEP |
| F015 | Data | Cache và lazy load theo từng môn | ≈25 LOC | EXISTING | P1 | KEEP |
| F016 | Data | Tiến độ localStorage theo khóa học | ≈35 LOC | EXISTING | P1 | KEEP |
| F017 | Study | Bộ chọn chủ đề | ≈12 LOC | EXISTING | P0 | KEEP |
| F018 | Study | Thẻ ý nền: đáp án, giải thích, tình huống, nguồn | ≈20 LOC | EXISTING | P0 | KEEP |
| F024 | Study | Hiển thị nguồn và nhãn trạng thái | ≈20 LOC | EXISTING | P0 | KEEP |
| F019 | Study | Đánh dấu chủ đề đã học | ≈15 LOC | EXISTING | P1 | KEEP |
| F020 | Study | Chuyển chủ đề trước/sau | ≈10 LOC | EXISTING | P1 | KEEP |
| F021 | Study | Hiển thị tiến độ học | ≈12 LOC | EXISTING | P1 | KEEP |
| F022 | Study | Chuyển từ Học sang Flashcard theo chủ đề | ≈8 LOC | EXISTING | P1 | KEEP |
| F023 | Study | Chuyển từ Học sang Trắc nghiệm theo chủ đề | ≈8 LOC | EXISTING | P1 | KEEP |
| F025 | Cards | Dựng deck 3.000 thẻ từ ngân hàng | ≈35 LOC | EXISTING | P0 | KEEP |
| F026 | Cards | Round-robin qua mọi ý nền trước khi lặp dạng | ≈25 LOC | EXISTING | P0 | KEEP |
| F031 | Cards | Lật thẻ để xem đáp án | ≈12 LOC | EXISTING | P0 | KEEP |
| F032 | Cards | Đánh dấu thuộc/chưa thuộc | ≈15 LOC | EXISTING | P0 | KEEP |
| F027 | Cards | Lọc theo học phần | ≈12 LOC | EXISTING | P1 | KEEP |
| F028 | Cards | Lọc theo chủ đề | ≈12 LOC | EXISTING | P1 | KEEP |
| F029 | Cards | Chỉ hiển thị thẻ chưa thuộc | ≈8 LOC | EXISTING | P1 | KEEP |
| F033 | Cards | Thẻ trước/sau | ≈10 LOC | EXISTING | P1 | KEEP |
| F030 | Cards | Xáo trộn deck | ≈8 LOC | EXISTING | P2 | KEEP |
| F034 | Cards | Đặt lại tiến độ flashcard | ≈10 LOC | EXISTING | P2 | KEEP |
| F035 | Quiz | Module cards cho setup | ≈20 LOC | EXISTING | P0 | KEEP |
| F036 | Quiz | Lượt 30/50/60/100 câu | ≈10 LOC | EXISTING | P0 | KEEP |
| F038 | Quiz | Sampler không lặp question ID | ≈35 LOC | EXISTING | P0 | KEEP |
| F039 | Quiz | Khóa câu sau một lần trả lời | ≈12 LOC | EXISTING | P0 | KEEP |
| F040 | Quiz | Phản hồi và giải thích sau đáp án | ≈20 LOC | EXISTING | P0 | KEEP |
| F044 | Quiz | Result stats: đúng/sai/bỏ qua/phần trăm | ≈25 LOC | EXISTING | P0 | KEEP |
| F037 | Quiz | Tìm chủ đề bỏ dấu tiếng Việt | ≈15 LOC | EXISTING | P1 | KEEP |
| F041 | Quiz | Rà soát từng phương án sai | ≈15 LOC | EXISTING | P1 | KEEP |
| F042 | Quiz | Liên kết nguồn tham khảo | ≈20 LOC | EXISTING | P1 | KEEP |
| F043 | Quiz | Bỏ qua câu và đưa vào review | ≈10 LOC | EXISTING | P1 | KEEP |
| F045 | Quiz | Ôn lại câu sai | ≈15 LOC | EXISTING | P1 | KEEP |
| F046 | Quiz | Tiếp tục lượt đang làm trong phiên | ≈20 LOC | EXISTING | P1 | KEEP |
| F047 | Database | Đăng ký khóa `db` và `DB_TOPICS` | ≈4 LOC | DONE | P0 | NEW |
| F048 | Database | Thẻ môn 04 tại course gate | ≈12 LOC | DONE | P0 | NEW |
| F051 | Database | Hai module card `db1`/`db2` | ≈12 LOC | DONE | P0 | NEW |
| F052 | Database | 10 chủ đề CSDL | 10 chủ đề | DONE | P0 | NEW |
| F053 | Database | 100 ý nền biên soạn | 100 dòng | NEEDS REVIEW | P0 | NEW |
| F054 | Database | Ngân hàng 3.000 câu Markdown | 60.005 dòng | DONE | P0 | NEW |
| F055 | Database | Generator 100 ý × 30 dạng | ≈412 LOC | DONE | P0 | NEW |
| F056 | Database | Phân bổ 200 Dễ/800 Trung bình/2.000 Nâng cao | 3 chỉ số | DONE | P0 | NEW |
| F057 | Database | Năm dạng câu, mỗi dạng 600 câu | 5 loại | DONE | P0 | NEW |
| F058 | Database | Test parser/validator DB | 2 test | DONE | P0 | NEW |
| F059 | Database | Test deck DB qua mọi ý nền | 1 test | DONE | P0 | NEW |
| F060 | Database | Reproducibility check DB | 1 lệnh | DONE | P0 | NEW |
| F049 | Database | Icon pixel DB và hero icon | ≈3 LOC | DONE | P1 | NEW |
| F050 | Database | Accent cyan `#67e8f9` | ≈3 LOC | DONE | P1 | NEW |
| F061 | Quality | Test tổng gate suy ra từ mọi khóa | ≈5 LOC | DONE | P0 | NEW |
| F062 | Quality | Từ chối Markdown malformed thay vì nhận một phần | ≈10 LOC | EXISTING | P0 | KEEP |
| F066 | Quality | Rollback script với dry-run và worktree kiểm tra | ≈80 LOC | DONE | P0 | NEW |
| F063 | Quality | README bốn khóa và lệnh build/test | ≈10 dòng | DONE | P1 | NEW |
| F064 | Quality | Assumption log có căn cứ và ảnh hưởng nếu sai | 31 mục | DONE | P1 | NEW |
| F065 | Quality | Bộ 9 tài liệu research/design/roadmap | 9 tệp | DONE | P1 | NEW |
| F067 | Quality | Runbook static HTTP server | ≈5 lệnh | EXISTING | P1 | KEEP |
| F068 | Quality | Ràng buộc một stylesheet production | 1 link | EXISTING | P1 | KEEP |

## 2. Tổng hợp

| Nhóm | Số feature | Ghi chú |
| --- | ---: | --- |
| Shell | 8 | Giữ nguyên |
| Data | 8 | Có registry DB mới |
| Study | 8 | Dùng chung cho mọi khóa |
| Cards | 10 | Deck DB được kiểm bằng test chung |
| Quiz | 12 | Sampler và feedback dùng chung |
| Database | 14 | Phạm vi mới của goal |
| Quality | 8 | Gồm docs, tests và rollback |
| **Tổng** | **68 feature** | **≥50 feature** |

> Giả định liên quan: `[A05]`–`[A08]`, `[A13]`, `[A18]`, `[A24]`. Các feature `NEEDS REVIEW` không được coi là đã được kiểm duyệt học thuật.
