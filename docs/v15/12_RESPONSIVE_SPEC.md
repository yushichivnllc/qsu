---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.88
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Hành trình đạt ở cả 9/9 cấu hình đo; hệ breakpoint hiện hữu là desktop-first nhiều mốc nhưng hành vi đúng — chuẩn hoá chỉ nên ở mức đặt tên/token.
**Bằng chứng:** QA runtime §13 [E1-R-LOCAL]; grep mốc [E1].
**Việc cần làm:** PL-01/PL-02 (`06`); GAP: >1920px và zoom thiết bị thật chưa đo.

# 12 — Responsive Spec (P12)

## 1. Breakpoint: hiện trạng → tên đề xuất (không đổi hành vi kỳ này)

| Dải | Mốc thực tế trong CSS | Dùng cho |
|---|---|---|
| XS ≤600 | 599/600, 400, 380 | gate 1–2 cột, nav tĩnh |
| SM ≤900 | 899/900 | `.study-nav` static |
| MD ≤1200 | 1199/1200 | lưới 2 cột |
| LG ≤1920 | (fluid, đã đo tới 1920) | poster rộng |
| XL/2XL | chưa có mốc | [E4] chưa đo |

## 2. Reflow pattern theo màn (RP §8)

Gate RP01 Stack · Giới thiệu RP01+RP07 Scale · Học RP02 Collapse (nav) + RP08 Scroll trong khối mã/nav · Flashcard RP06 Recap (thẻ giữa) · Trắc nghiệm RP01 · Modal Try-it RP08 cuộn trong khung.

## 3. QA matrix đã đo (chi tiết biên nhận ở `13`)

9/9 PASS: journey completable; 0 tràn ngang gate/study; giới thiệu C đúng; Học 20 bài + mã C; nút Chép mã 65×44; input 16px; rows proxy zoom (188/720 CSS px) không tràn (quiz không chạy ở 2 proxy); orientation giữ nguyên 20 bài.

## 4. 16 killers — trạng thái

K01 `100vh` một chỗ desktop → PL-02 · K02 input 16px PASS · K03 desktop-first (hành vi đạt) · K04 hover-only: không (hover được bảo vệ `@media (hover:hover)`) · K05 tràn ngang: không · K06 body <14px: chưa rà toàn cục [E4] · K07 measure 84ch → PL-01 · K08 tap <44: không thấy ở Học · K09 fixed > viewport: không · K10 sticky/fixed chồng: nav sticky có top-offset rõ · K11 ảnh thiếu aspect: không dùng ảnh nội dung lớn · K12 modal > viewport: modal cuộn trong · K13 tooltip hover: không có tooltip phụ thuộc hover · K14 drag không có tính năng kéo thả · K15 chuỗi không break: mã cuộn trong khối · K16 bảng >4 cột: không có bảng.

**Vòng-2:** ① Tên: Tài liệu hoá breakpoint · Ý chính: comment tên dải · Chi phí: S · Rủi ro: 0 · Điều kiện chọn: Sprint 1. ② Tên: Gom token thật · Ý chính: Option B · Chi phí: M · Rủi ro: lệch cột · Điều kiện chọn: thêm khóa. ③ Tên: Đo 2XL + thiết bị thật · Ý chính: đóng [E4] · Chi phí: S · Rủi ro: thiếu máy/màn · Điều kiện chọn: có thiết bị.
