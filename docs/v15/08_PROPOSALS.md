---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.86
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Đề xuất chính là giữ nguyên giao diện, chuẩn hoá token/breakpoint ở đợt sửa sau, và chỉ “mượn” cấu trúc collage của ảnh nếu sau này có consent.
**Bằng chứng:** fingerprint `05`; killers `12`; states mục 2.
**Việc cần làm:** không áp dụng mục nào trong run RESEARCH này.

# 08 — Proposals (P8)

## 1. Theo màn hình (DIR)

- **DIR-G (Gate):** giữ lưới 8 thẻ + mosaic; khi làm B: gom patch 899/599/400px về token có tên, giữ số cột. Kill: lệch cột ở 375/768.
- **DIR-H (Học):** giữ nav tĩnh trên mobile hiện tại cho đợt A; ở B biến nav thành khối thu gọn nút ≥48px. Nút Chép mã luôn hiện (không hover-only). Kill: nút <44px hoặc mất trạng thái chủ đề.
- **DIR-L (Luyện tập):** giữ nguyên; khoá cứng input ≥16px bằng test. Kill: input <16px.
- Từ ảnh chỉ mượn: nhịp sticker/pixel rải ở gate (existing-range nếu dùng đúng token lime/đen hiện có) — không mượn tím, thẻ kem, bo tròn hay render 3D.

## 2. Component × 9 trạng thái (§7.8–7.9, tóm tắt)

| Component | Đã rõ | Thiếu / n/a | Ghi chú |
|---|---|---|---|
| Button (thẻ môn, Chép mã) | default/hover/focus/active | loading n/a, disabled từng phần | tap 65×44 [E1-R] |
| Input (tìm chủ đề) | default/focus/error qua `aria` hiện có | readonly n/a | 16px chống zoom iOS |
| Card | default/hover/focus | selected qua `aria-pressed` | cấm hover-scale |
| Navigation | sticky desktop, static mobile | scroll-shadow chưa có | cân nhắc ở B |
| Modal (Try-it `web`) | open/focus/close | loading skeleton chưa rõ | cuộn trong khung |
| Toast/feedback | copy-confirm đổi chữ | undo n/a | delight nằm ngoài critical path |
| Table | n/a — repo không có bảng dữ liệu | — | ghi rõ, không bỏ trống |
| Empty/error | `setModeStatus` có thông báo + retry | empty đẹp chưa có | bổ sung khi sửa Học |

## 3. Token & a11y/perf (đề xuất đo lường)

- 3 tầng token như `05` mục 6; màu ghi kèm OKLCH; dark là mặc định duy nhất (không đảo RGB).
- Typography: ratio 1.25, body 16/1.6 sẵn đạt; bổ sung tabular-nums cho stats/số câu khi sửa CSS.
- A11y beyond AA: focus-visible 2px+offset, skip-link, landmark đã có khung — rà soát ở Sprint 1 (`11`).
- Perf: GAP chưa đo LCP/CLS/INP trong run này — không bịa số (§17).

**Vòng-2:** ① Tên: Áp DIR-G/H ở mức tài liệu · Ý chính: ghi token đặt tên · Chi phí: S · Rủi ro: thấp · Điều kiện chọn: Sprint 1. ② Tên: Mock C một màn · Ý chính: gate collage tím ở staging · Chi phí: M · Rủi ro: vỡ brand · Điều kiện chọn: consent. ③ Tên: Bỏ DIR-H drawer · Ý chính: giữ nav tĩnh · Chi phí: 0 · Rủi ro: trang dài · Điều kiện chọn: nếu ≤900px không phàn nàn.
