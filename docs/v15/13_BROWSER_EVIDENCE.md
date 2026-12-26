---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.88
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Browser mode ON-LOCAL — Chromium thật đo toàn bộ journey khóa `prog` (nay là C) ở 9 cấu hình: 9/9 pass, 0 lỗi console/page, 0 tràn ngang.
**Bằng chứng:** biên nhận F-001 bên dưới [E1-R-LOCAL]; screenshot T1 lưu ngoài repo (`/tmp/work/qa15-*.png`).
**Việc cần làm:** GAP: screenshot không nằm trong snapshot repo; zoom thiết bị thật chưa đo (EXP-1).

# 13 — Browser Evidence (§15)

## Probe (§15.0b)

- P-A TOOL: puppeteer-core + @sparticuz/chromium cài trong phiên làm việc, launch OK [E1-R-LOCAL].
- P-B LOCAL: navigate localhost + eval + resize + screenshot OK.
- P-C NET: chỉ localhost (127.0.0.1:4173) trong run này; egress ngoài không probe — GAP công bố.
- P-D FS: ghi file báo cáo OK.
- → `browser_mode: ON-LOCAL` (runtime trên snapshot repo qua server tạm trong cùng phiên lệnh; server tắt sau khi đo).

## F-001 — Journey QA 9 cấu hình

Khâu: load → gate (8 thẻ) → chọn `prog` → giới thiệu chứa “lập trình C” → Học (20 bài, có `printf/#include`, nút Chép mã 65×44, 0 mục <44px) → Flashcard “3.000” → Setup “6.000” → Quiz trả lời có giải thích (rows 1–7). Proxy zoom rows 8–9 (188×334, 720×450 CSS px) đạt tới Setup, quiz không chạy — ghi rõ, không overclaim.

Kết quả: 9/9 `introC/study/codeC/cardsOk/bankOk=true`, `gateOv/studyOv=false`, `inputFont=16px`, `small=0`; orientation P→L giữ nguyên 20 bài, không tràn; errors = 0. Tái lập: cùng kết quả với các lượt QA trước trên cùng code (v14 + smoke C ở PR #41) — flake thấp [E2].

## Điểm Browser Evidence (§15.13): 88/100

Coverage 18/20 · Fidelity 18/20 · Reproducible 13/15 · Safety 15/15 (chỉ localhost, read-only) · Depth 12/15 (chưa perf trace/HAR) · Flake-free 12/15 (1 lần đo chính trong run này + đối chiếu lượt trước).

## Điểm mù áp dụng (§15.15)

Thiết bị thật/iOS Safari · zoom trình duyệt thật (chỉ proxy CSS px) · màn >1920 · perf (LCP/CLS/INP chưa đo).

**Vòng-2:** ① Tên: Lưu screenshot vào repo evidence · Ý chính: T1/T2 có trong snapshot · Chi phí: S · Rủi ro: dung lượng · Điều kiện chọn: khi cần nghiệm thu thị giác. ② Tên: Thêm perf trace · Ý chính: đóng GAP §10.7 · Chi phí: S · Rủi ro: số xấu · Điều kiện chọn: trước ship. ③ Tên: Elder device matrix · Ý chính: thêm máy thật · Chi phí: M · Rủi ro: thiếu máy · Điều kiện chọn: có thiết bị.
