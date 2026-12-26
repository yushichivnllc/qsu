---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.88
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** GOAL trống + không credential → RESEARCH read-only; ảnh đính kèm là chuẩn thẩm mỹ để hiệu chuẩn taste, không phải lệnh redesign.
**Bằng chứng:** §0.3 định tuyến; ảnh PNG 736×1308 [E1].
**Việc cần làm:** đóng khung giả thuyết + tiêu chí đo trước khi kết luận (file này), rồi đo ở §13.

# 01 — Research Protocol (P0/P1)

## 1. Frame

- [E1] Repo `yushichivnllc/qsu` @ `00acb67` (merge PR #41); 8 khóa học, tổng 36.520 câu / 1.376 ý nền (`app.js:3` COURSE_IDS, `index.html` gate).
- [E1] [2] IMAGE: poster game pixel phong cách “GO! / Welcome To” — 736×1308 px, đọc pháp y ở `02` mục 4.
- [E1] GOAL trống → không có verb deploy/target/credential của người dùng; từ khoá consent §2.3 (redesign/tạo/build…) chỉ xuất hiện trong mẫu template, không tính là consent (I12).
- Hệ quả: **RESEARCH** — 16 file, không mutate code/UI/hosting; polish chỉ ở dạng đề xuất trong existing-range (§2.1).

## 2. Giả thuyết (≥3, chốt trước khi đo)

| ID | Giả thuyết | p tiên nghiệm | Tiêu chí phủ định |
|---|---|---|---|
| H1 | Hành trình chính (gate→giới thiệu→Học→Flashcard→Trắc nghiệm) hoàn thành ở XS→2XL | 0.75 [E3] | Fail ≥1 cấu hình 320–1920 → P0 |
| H2 | Ảnh tham chiếu tương thích dấu vân tay hiện tại (nền đen + lime pixel) ở mức cấu trúc, lệch ở màu tím/độ dày collage | 0.65 [E3] | Nếu lệch cả layout+brand → verdict phải nêu rõ xung đột |
| H3 | Rủi ro lớn nhất là bảo trì responsive (breakpoint vô danh), không phải lỗi người dùng hôm nay | 0.60 [E3] | Nếu QA lộ P0 → H3 bị phủ định |

## 3. P0 screens & tiêu chí đo (pre-registered, §9 E-4)

- Screens: Gate · Giới thiệu môn · Học · Flashcard · Trắc nghiệm (+ modal Try-it của `web`).
- Đo: 9 cấu hình §8 (320×568 … 1920×1080 + 2 proxy zoom 200%), tràn ngang, tap ≥44px, input ≥16px, orientation.
- Exit P0: task_type/signals ghi ở `00`; H1–H3 có tiêu chí phủ định rõ.

**Vòng-2:** ① Tên: Đo thiết bị thật · Ý chính: thay proxy zoom bằng iPhone/Android thật · Chi phí: M · Rủi ro: thiếu máy · Điều kiện chọn: khi có thiết bị. ② Tên: Perf budget đo thật · Ý chính: Lighthouse LCP/CLS/INP thay “unmeasured” · Chi phí: S · Rủi ro: số thấp làm xấu điểm · Điều kiện chọn: trước đợt ship bất kỳ. ③ Tên: A/B gate theo ảnh · Ý chính: thử hướng collage tím ở staging · Chi phí: L · Rủi ro: vỡ fingerprint · Điều kiện chọn: chỉ khi có consent redesign.
