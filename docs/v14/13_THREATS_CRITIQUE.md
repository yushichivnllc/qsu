---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 13 — Threats, Assumptions, Critique (T2)

## 1. Assumptions

| ID | Giả định | Posture | Nếu sai thì… |
|---|---|---|---|
| ASM-01 | Hoa tiêu đo bằng Chromium headless đại diện đủ cho Chrome/Android/iOS Safari | [E4] UNVERIFIED | EXP-2 thiết bị thật có thể lộ P1 zoom → mở fix riêng (kill-condition §07) |
| ASM-02 | Thứ tự môn ở gate (prog thứ 8) là chủ đích biên tập | [E2] PLAUSIBLE | Nếu là xếp theo ngày thêm môn, cân nhắc đưa môn mới lên đầu ở đợt GOAL mới |
| ASM-03 | Python không chạy được trong Try-it iframe là giới hạn đã biết, không phải lỗi | [E1] đã kiểm `app.js` `tryDocument` | Cần quyết định runtime riêng (Pyodide) — ngoài run này |
| ASM-04 | Không có traffic/analytics → không biết device mix thật | [E4] | EXP-3 trả lời sau; mọi ưu tiên viewport hiện tại là [E3] |

## 2. Threats T-1 — T-8 (đánh giá, không sửa)

| ID | Threat / vector | Likelihood | Severity | Mitigation tracking | Verification |
|---|---|---|---|---|---|
| T-1 | iOS Safari zoom khi focus input (giảm trải nghiệm) | Thấp (input đã 16px) | Trung bình | EXP-2 (§09) | Đo thiết bị thật |
| T-2 | `100vh` ở `.study-nav` trên trình duyệt mobile hỗ trợ kém | Thấp (mobile đã static) | Thấp | PL-02 (§06) | QA rows 4–7 giữ nguyên |
| T-3 | Gate dài thêm khi có môn thứ 9+ | Cao (theo thời gian) | Thấp (trung bình UX) | Ngưỡng trả lời ASM-02; cân nhắc sort ở GOAL mới | Đếm thẻ dưới fold khi thêm môn |
| T-4 | Peer refs (freeCodeCamp/Odin) chưa browse lại trong run này ([E5] từ 2026-12-25) | Trung bình | Thấp | Chạy lại khi viết GOAL mới | Kiểm GitHub stars/pushed mới nhất |
| T-5 | `--measure: 84ch` làm dòng footnote dài trên màn rộng | Cao (đã có) | Thấp | PL-01 | Đo lại sau khi sửa token |
| T-6 | QA proxy zoom ≠ zoom thật → overclaim “200% pass” | Trung bình | Trung bình | Ghi rõ “proxy” ở §12, EXP-2 | Biên bản thiết bị thật |
| T-7 | Bàn phím mobile che ô nhập (K09) chưa đo | Trung bình | Trung bình | EXP-2 bổ sung bước đi qua ô tìm kiếm | Ảnh chụp thiết bị thật |
| T-8 | Font <12px ở nơi chưa đo (K14) ảnh hưởng đọc lâu | Thấp | Thấp | Audit CSS cỡ chữ phụ trong Option B | Grep `font-size` các token nhỏ |

## 3. Internal critique (§11)

- **Điều bị bỏ qua:** toàn bộ nút phụ nhỏ ngoài màn Học (chip, nút lật thẻ) chưa đo tap — kết luận touch chỉ chắc cho màn Học [E4].
- **Giả định rủi ro nhất:** ASM-01 (headless ≈ thiết bị thật). Toàn bộ các điểm Responsive ≥9 dựa trên giả định này; EXP-2 là điểm yếu duy nhất có thể hạ điểm.
- **Peer bị bỏ qua:** chưa đối chiếu với một app học tập offline-first khác (vd. Anki)? — Anki không có web responsive cùng loại; freeCodeCamp/Odin là đủ cho chuẩn bài-học-có-mã [E5].

## 4. Open questions

- OQ-1: Có nên đưa môn mới lên đầu gate thay vì cuối? (liên quan ASM-02/G-05)
- OQ-2: Pyodide cho `prog` trong Try-it — chi phí tải WASM trên mobile chấp nhận được không? (ASM-03)
- OQ-3: Device mix thật là gì? (EXP-3)

## 5. Unknowns còn lại

- [E4] Hiệu năng tải font/mã trên máy yếu; hành vi `forced-colors` với poster đen; cỡ chữ phụ toàn cục <12px.

**Exit: PASS** (≥4 assumptions có posture; 8 threats kèm likelihood/severity/mitigation/verification).

## 6. T-2 — Đánh giá độc lập (Red Team)

**Phản biện 1 — “QA pass toàn bộ nên redesign là thừa.”**
Đồng ý về kết luận hành động (PRESERVE, Option A §07), nhưng *không* đồng ý về mức độ chắc chắn: QA pass trên **proxy** (headless + viewport thu nhỏ thay cho zoom thật) — bằng chứng mạnh cho 320–1920px, yếu hơn cho “200% thật” [E1+E4]. Đây chính là lý do EXP-2 tồn tại và vì sao điểm Zoom dừng ở 9.0 thay vì 9.5+.

**Phản biện 2 — “Breakpoint drift là vấn đề kỹ thuật nhàm chán, không liên quan người dùng.”**
Đúng một nửa: hôm nay người dùng không thấy drift. Nhưng DAG §04 cho thấy drift là *nguyên nhân hệ thống* khiến mỗi môn mới tốn thêm một vòng QA mò mốc — chi phí dồn về người bảo trì, và rủi ro lộ ở môn thứ 9 (gate dài, patch chồng patch). Đánh P1 bảo trì (không P0 người dùng) là đúng mức.

**Phản biện 3 — “Đo mỗi môn `prog` là không đủ đại diện.”**
Đúng một phần: `prog` là môn nặng code nhất (20 khối mã/chủ đề) nên là *ứng viên xấu nhất* cho tràn ngang — chọn nó để đo là thiên lệch có lợi cho an toàn. Nhưng Flashcard/Setup dùng chung khung với 7 môn còn lại (cùng `app.js`), nên kết quả mở rộng sang các môn khác là hợp lý [E2] — vẫn cần một lượt đo chéo 1 môn nhẹ (vd. `web` có Try-it) ở EXP-2.

**Red-team verdict:** Giữ nguyên phán quyết ở §00 khi EXP-2 chưa lộ P1; nếu EXP-2 fail trên thiết bị thật → hạ Responsiveness xuống ≤8.0, mở Sprint zoom-fix và hoãn mọi polish khác.
