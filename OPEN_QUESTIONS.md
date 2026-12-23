## OPEN_QUESTIONS.md — Unknowns và verification plan

Đây là log các unknown, không phải yêu cầu hỏi người dùng. Mỗi mục có kill-condition để không biến giả định thành sự thật.

| ID | Unknown | Evidence | Why it matters | Verification | Owner | Kill-condition |
| --- | --- | --- | --- | --- | --- | --- |
| Q01 | [UNKNOWN: reference image không có trong input] | [E4] `[2] IMAGE` trống | Không thể khẳng định theme khớp ảnh | Khi có ảnh chính thức, đối chiếu 8 layers trong `02_STYLE_AUDIT.md` | Design | Ảnh mới cho thấy lệch → đổi tokens/screens |
| Q02 | [UNKNOWN: 100 web anchors chưa được chuyên gia xác nhận] | [E1] facts + structural validator | Answer có thể sai hoặc mơ hồ | Reviewer rà 100/100 anchors và ghi quyết định | Subject reviewer | Bất kỳ unresolved high item → chặn official use |
| Q03 | [UNKNOWN: syllabus, hours và edition của khóa web] | [E4] goal không cung cấp syllabus | Không thể khẳng định course map là chương trình chính thức | Đối chiếu đề cương trường/giáo trình trước khi xuất bản chính thức | PM + subject reviewer | Syllabus khác → cập nhật topics/references |
| Q04 | [UNKNOWN: LCP/CLS production] | [E4] chưa chạy Lighthouse | Payload tăng nhưng không suy ra trải nghiệm | Chạy Lighthouse trên production candidate | Ops | LCP/CLS vượt target đã đặt → tối ưu và đo lại |
| Q05 | [UNKNOWN: test coverage %] | [E4] không có instrumentation | 22/29 test pass không chứng minh ≥80% coverage | Thêm coverage runner và báo cáo | Dev | Coverage <80% → thêm test hoặc giữ DoD open |
| Q06 | [UNKNOWN: CI green và CVE=0] | [E4] không CI/dependency scan | Không có bằng chứng release/security | Thêm CI, dependency inventory và scan | Ops + security | CI fail hoặc CVE unresolved → block release |
| Q07 | [UNKNOWN: screen reader và real-device behavior] | [E4] chỉ có headless axe/smoke | Axe không thay thế trải nghiệm trợ năng/thiết bị thật | Manual test keyboard + screen reader + 2 devices | UX + QA | Bất kỳ blocked flow → sửa và retest |
| Q08 | [UNKNOWN: production rollback <5 phút] | [E1] dry-run pass; apply chưa chạy | Rollback có thể thất bại trên release | Chạy release drill trong môi trường an toàn | Ops | Dry-run/apply fail hoặc >300s → giữ blocked và fix |
| Q09 | [UNKNOWN: analytics reach/adoption/completion] | [E4] không có analytics | RICE reach và abandon prediction chưa có baseline | Cài event stream, đo 4 tuần | PM | Không có data → giữ RICE là estimate |
| Q10 | [UNKNOWN: official source editions/URLs cho web references] | [E3] reference titles được ghi, chưa kiểm từng edition/URL | Tài liệu có thể thay đổi hoặc dẫn chiếu sai | Kiểm tra MDN/WHATWG/ECMA/OWASP/WCAG trước official publication | Content reviewer | Source thay đổi → cập nhật facts/references và regenerate |

**Rule:** không đóng câu hỏi bằng giả định. Chỉ đóng khi có evidence hoặc quyết định explicitly chấp nhận rủi ro.
