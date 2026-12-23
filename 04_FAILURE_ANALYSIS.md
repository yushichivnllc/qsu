## 04_FAILURE_ANALYSIS.md — PHASE 5: phân tích ngược 20 cách dự án có thể thất bại

> Lịch sử pha DB: tài liệu này mô tả phạm vi bốn khóa trước khóa Web. Phạm vi hiện tại năm khóa và bộ V4 nằm trong `00_EXEC_SUMMARY.md` và `10_TRACEABILITY_MATRIX.md`.


## 1. Câu hỏi trung tâm

- **Q1:** Nếu dự án thất bại, nó thất bại vì nội dung không đúng, khóa mới không tích hợp, hiệu năng suy giảm hoặc rollback không kịp—không phải vì thiếu một tính năng đẹp.
- **Q2:** Mỗi rủi ro phải có biện pháp đo được, chủ sở hữu và cách kiểm tra trước khi deploy.
- Quy ước: Xác suất/Impact là đánh giá định tính `Thấp/Trung bình/Cao`; đây là ước lượng, không phải tỷ lệ thống kê đã đo.

| # | Nhóm | Failure Mode | Xác suất | Impact | Mitigation đo được | Owner |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | ① Migration break prod | Đăng ký `db` thiếu script/card/count khiến khóa mới không mở được | Trung bình | Cao | Chạy **20 Node + 24 Python** và kiểm **4/4 khóa** trước deploy; rollback nếu bất kỳ test đỏ | AI engineer |
| 2 | ① Migration break prod | Generator và file `ques.md` lệch nhau sau sửa `facts.tsv` | Trung bình | Cao | Chạy **4 lệnh `--check`**; bắt buộc **0 diff** trước commit | Content engineer |
| 3 | ② Style mismatch | Cyan DB hoặc responsive 4 thẻ làm theme lệch/khó đọc | Trung bình | Trung bình | Đối chiếu **100% token** với CSS; axe ở **2 viewport**, mục tiêu **0 violation** | UI/UX |
| 4 | ② Style mismatch | Thêm CSS experiment khiến hai theme cùng nạp | Thấp | Trung bình | Kiểm **1 stylesheet** trong HTML; test không có `data-layout-choice` | UI/UX |
| 5 | ③ Perf regression | Parse **5,2 MiB** DB bank gây chậm trên thiết bị yếu | Trung bình | Cao | Đo **3 thiết bị**; ngân sách load+parse **≤2.000 ms**, nếu vượt thì chia bank | Perf engineer |
| 6 | ③ Perf regression | Gate tải toàn bộ ngân hàng thay vì lazy load | Thấp | Trung bình | Kiểm network: gate/giới thiệu request **0 course bank**; chỉ mode cần tải **1 file/môn** | Perf engineer |
| 7 | ④ Coverage = 0 | Test chỉ kiểm hình thức nên đáp án sai vẫn qua | Cao | Cao | Reviewer rà **100/100 ý nền**; ghi **10/10 chủ đề** được sign-off | Subject reviewer |
| 8 | ④ Coverage = 0 | Không đo coverage % nên DoD ≥80% không chứng minh được | Cao | Trung bình | Chạy coverage tool; xuất **x% dòng**, hoặc ghi rõ không đạt và không đánh dấu DoD xanh | QA |
| 9 | ⑤ User không adopt | Biến thể lặp khiến người học thấy nhàm và bỏ dùng | Trung bình | Trung bình | Khảo sát **5 người học**; mục tiêu **≥80%** hoàn thành một phiên 30 câu | Product |
| 10 | ⑤ User không adopt | Người dùng hiểu nhầm 3.000 câu là 3.000 sự kiện độc lập | Trung bình | Trung bình | Kiểm **5/5 người dùng** trả lời đúng mô hình 100×30 trước khi mở rộng nội dung | Product + content |
| 11 | ⑥ Dependency CVE | Bổ sung dependency sau này mà không audit | Thấp | Cao | Chạy dependency scan; mục tiêu **0 critical CVE**, **0 high CVE chưa waiver** | DevOps/security |
| 12 | ⑥ Dependency CVE | Secret hoặc token bị commit vào repo | Thấp | Cao | Chạy secret scan trên **100% diff**; chặn commit nếu có secret | DevOps/security |
| 13 | ⑦ Team burnout | Sinh/rà **3.000 biến thể** quá tải reviewer | Trung bình | Trung bình | Giới hạn **100 ý nền**, chia **2 reviewer**, mỗi reviewer **50 ý**; nghỉ giữa **2 phiên** | Product lead |
| 14 | ⑦ Team burnout | Thay đổi dồn nhiều lớp khiến debug kiệt sức | Trung bình | Trung bình | Chia **4 commit nhỏ**: data, generator, UI, tests/docs; mỗi commit chạy **1 suite** | AI engineer |
| 15 | ⑧ Infra cost spike | Static files lớn làm tăng bandwidth/cache khi nhiều người dùng | Thấp | Trung bình | Đặt budget **≤6 MiB/bank**, bật gzip/cache; đo **1 release** trước/sau | DevOps |
| 16 | ⑧ Infra cost spike | Thêm backend/analytics không cần thiết làm chi phí tăng | Thấp | Trung bình | Giữ static MVP; nếu thêm service phải có budget và tắt khi không dùng | Product + DevOps |
| 17 | ⑨ Repo thất truyền | Nguồn `facts.tsv` hoặc generator bị mất/lỗi mà bản generated vẫn chạy | Trung bình | Cao | Giữ Git history; backup **1 tag release**; test tái tạo **100%** bank từ source | Repo owner |
| 18 | ⑨ Repo thất truyền | Tài liệu giả định bị coi là bằng chứng học thuật | Trung bình | Cao | Gắn nhãn `ASSUMED`/`NEEDS PO VERIFICATION`; rà **100% giả định** trước public release | Product lead |
| 19 | ⑩ Rollback không kịp | Deploy lỗi và không có commit DB để revert | Trung bình | Cao | Yêu cầu commit trước deploy; dry-run script; mục tiêu rollback **<5 phút** | DevOps |
| 20 | ⑩ Rollback không kịp | Rollback làm mất công việc chưa commit | Thấp | Cao | Script từ chối working tree bẩn; kiểm revert trong **1 temporary worktree** trước khi chạm branch | DevOps |

## 2. Ba lớp ngăn chặn chính

| Lớp | Kiểm soát | Ngưỡng |
| --- | --- | --- |
| Trước commit | Generator `--check`, parser/validator, test deck | **4/4 bank**, **0 malformed item** |
| Trước deploy | Toàn bộ test, responsive/a11y smoke, review nội dung | **20 Node + 24 Python**; **0 critical violation** |
| Sau deploy | Theo dõi failed load và rollback | **1 failed load** kích hoạt điều tra; rollback target **<5 phút** |

> Giả định liên quan: `[A06]`–`[A08]`, `[A11]`–`[A18]`, `[A20]`, `[A22]`, `[A25]`. Xác suất và impact là ước lượng tư duy ngược, không phải số liệu thực nghiệm.
