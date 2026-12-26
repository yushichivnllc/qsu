---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.84
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Ba thí nghiệm rẻ nhất để đóng các điểm mù: zoom thiết bị thật, token hoá breakpoint, device-mix thật.
**Bằng chứng:** GAP ở `14` (zoom thật, XL, perf chưa đo).
**Việc cần làm:** EXP-1 thuộc Sprint 1; EXP-2/3 có điều kiện kích hoạt.

# 09 — Experiments (P9)

## EXP-1 — Zoom 200% + thiết bị thật

- **Giả thuyết:** iOS Safari/Android Chrome thật vẫn không tràn ngang ở zoom 200% (proxy 188/720 CSS px đã pass [E1-R-LOCAL]).
- **Chỉ số chính:** tràn ngang pass/fail; mất nội dung pass/fail. **Guardrail:** không đổi code khi đo.
- **Mẫu/thời lượng:** 1 iPhone + 1 Android + desktop Chrome 200%, 1 buổi, đủ journey P0.
- **Quyết định:** fail → mở P1 zoom, đó là kill-condition của Option A (`07`).
- **Khả thi/đạo đức:** cần máy thật; không thu thập dữ liệu cá nhân.

## EXP-2 — Token hoá breakpoint (Option B)

- **Giả thuyết:** gom patch về token XS–2XL (giữ số cột) làm điểm chạm khi thêm khóa giảm ≥30% [E3].
- **Chỉ số:** số mốc width phải chạm trước/sau. **Guardrail:** QA 9 cấu hình + 35 Node/63 Python xanh.
- **Mẫu:** thêm 1 khóa giả lập ở staging, đo 2 lần.
- **Quyết định:** giảm ≥30% và guardrail giữ → áp B; ngược lại giữ A.

## EXP-3 — Device mix thật (30 ngày)

- **Giả thuyết:** ≥70% lượt dùng từ mobile ≤480px [E3].
- **Chỉ số:** phân bố viewport width (chỉ viewport, không PII). **Guardrail:** không định danh người dùng.
- **Quyết định:** mobile áp đảo → đẩy B lên trước; desktop >50% → hoãn B.

**Vòng-2:** ① Tên: Chạy EXP-1 · Ý chính: đóng điểm mù zoom · Chi phí: S · Rủi ro: thiếu máy · Điều kiện chọn: có thiết bị. ② Tên: Chạy EXP-2 · Ý chính: đo lợi ích token · Chi phí: M · Rủi ro: công chìm · Điều kiện chọn: có khóa mới. ③ Tên: Bỏ EXP-3 · Ý chính: không analytics · Chi phí: 0 · Rủi ro: mù device-mix · Điều kiện chọn: app thuần tĩnh lâu dài.
