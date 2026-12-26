---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.86
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Sprint 1 chỉ gồm polish PL-01..03 + EXP-1; mọi thay đổi lớn (token hoá, theo ảnh) đều có điều kiện kích hoạt riêng.
**Bằng chứng:** `06` batch; `09` experiments.
**Việc cần làm:** không có việc deploy nào trong kế hoạch này vì không có credential/GOAL deploy.

# 11 — Execution Plan (P8)

## Sprint 1 (khi được phép sửa code)

| Việc | Nội dung | Ước lượng | Cổng kiểm chứng |
|---|---|---|---|
| PL-01/02/03 | `06` | 0.5–1 ngày | QA 9 cấu hình xanh, 35 Node/63 Python xanh |
| EXP-1 | zoom thiết bị thật | 0.5 ngày | biên bản 3 thiết bị |
| A11y pass | focus-visible/skip-link/heading outline rà soát | 0.5 ngày | keyboard-only journey chạy |

Week gate: EXP-1 fail → dừng polish, mở fix zoom riêng.

## Sprint 2 (chỉ khi kích hoạt Option B)

Token hoá breakpoint + semantic token (giữ diện mạo) + test khoá tap/input — 2–3 ngày, cổng QA như trên. Kích hoạt khi: thêm khóa thứ 9 hoặc EXP-3 cho tín hiệu mobile-deficit.

## Backlog (cần consent/GOAL mới)

Redesign theo ảnh (Option C) · Try-it cho C/Python bằng runtime trình duyệt (Pyodide/WASM — đo hiệu năng mobile) · build/deploy site mới khi có credential thật (khi đó chạy lại toàn bộ §16, không dùng template này làm shortcut).

## Definition of Done (mọi sprint sửa UI)

QA 9 cấu hình cho màn bị chạm + bộ test xanh + generator `--check` khớp + không đổi fingerprint 9/9 nếu không có quyết định redesign mới.

**Vòng-2:** ① Tên: Chạy Sprint 1 · Ý chính: polish + EXP-1 · Chi phí: 1–2 ngày · Rủi ro: thấp · Điều kiện chọn: được sửa code. ② Tên: Nhảy thẳng Sprint 2 · Ý chính: token hoá luôn · Chi phí: M · Rủi ro: lệch cột · Điều kiện chọn: thêm môn mới. ③ Tên: Mở nhiệm vụ BUILD mới · Ý chính: có credential + GOAL rõ rồi build/deploy đúng §16 · Chi phí: L · Rủi ro: credential lộ qua chat · Điều kiện chọn: người dùng cung cấp đích thật.
