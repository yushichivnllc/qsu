---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.86
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Chọn A (PRESERVE + polish nhỏ) — hành trình đã xanh 9/9, đổi diện mạo theo ảnh tốn kém và cần consent chưa có.
**Bằng chứng:** QA §13 [E1-R-LOCAL]; EV/regret dưới đây [E3 có neo §3].
**Việc cần làm:** giữ B làm phương án mở; C chỉ mở khi GOAL nói rõ redesign/deploy.

# 07 — Options & Decision (P7)

## A — PRESERVE ALL + PL-01..03 (STEELMAN)

- [E1] Journey đạt 9/9 cấu hình, 0 tràn, tap/input đạt sàn — không có lỗi người dùng để sửa bằng redesign.
- [E1] Fingerprint 9/9 nhất quán, vừa khoá bằng PR #39/#41; theme poster là tài sản nhận diện.
- [E2] Chi phí ≈ 0.5 ngày polish; mọi đổi layout phải QA lại 8 môn × 9 cấu hình.
- Giữ nguyên là đúng khi chưa có dữ liệu thiết bị thật cho thấy mobile/zoom đang hỏng.

## B — Chuẩn hoá token/breakpoint (không đổi diện mạo)

Đặt tên XS–2XL, gom patch, semantic token hoá; giữ nguyên số cột/pixel hiển thị. Lợi: cắt nút thắt `04`. Chi phí M, rủi ro thấp-trung bình.

## C — Redesign theo ảnh (collage tím/game)

Lợi: mới lạ, bắt trend. Chi phí L (3–5 ngày + asset), rủi ro cao: vỡ fingerprint + SYSTEM không shadow/bo góc + cần tài sản 3D. **Không có consent trong GOAL trống ⇒ không áp dụng (I12).**

## Reversal test

> Nếu UI hiện tại đã đạt mọi tiêu chí (QA xanh, tap/input đạt, không tràn), tôi có khuyến nghị redesign không? **Không** — khuyến nghị A, mở B khi chạm thay đổi mobile tiếp theo, C chỉ khi có từ khoá consent.

## EV / regret / door

| Option | p | EV /5 | Regret nếu sai | Door |
|---|---|---|---|---|
| A | 0.92 | 4.6 | Thấp: drift chậm | two-way |
| B | 0.78 | 3.9 | Thấp–TB: công chìm | two-way |
| C | 0.50 | 2.5 | Cao: vỡ layout đã kiểm chứng | one-way tạm |

Kill-condition của A: thiết bị thật lộ tràn/zoom fail → chuyển B + fix zoom; xuất hiện GOAL deploy/redesign rõ ràng → mở lại C như nhiệm vụ mới.

**Vòng-2:** ① Tên: Chọn B có điều kiện · Ý chính: kích hoạt khi thêm khóa 9 · Chi phí: M · Rủi ro: lệch cột · Điều kiện chọn: thêm môn. ② Tên: Thử C ở staging · Ý chính: mock 1 màn gate · Chi phí: M · Rủi ro: lạc hướng · Điều kiện chọn: consent. ③ Tên: Đóng băng A · Ý chính: không đụng UI · Chi phí: 0 · Rủi ro: drift · Điều kiện chọn: không có thay đổi mobile.
