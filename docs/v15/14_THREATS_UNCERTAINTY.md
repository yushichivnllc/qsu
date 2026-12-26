---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.85
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Không có threat chặn journey; rủi ro thật nằm ở điểm mù thiết bị thật/perf và ở drift bảo trì nếu cứ vá breakpoint vô danh.
**Bằng chứng:** QA §13 [E1-R-LOCAL]; giả định ASM dưới đây [E3/E4].
**Việc cần làm:** EXP-1 (`09`) đóng điểm mù lớn nhất; mọi deploy thật phải qua quy trình credential riêng, không dùng đường chat.

# 14 — Threats & Uncertainty (T2)

## Giả định

| ID | Giả định | Posture | Nếu sai |
|---|---|---|---|
| ASM-01 | Chromium headless + proxy CSS px đại diện đủ cho Chrome/Android/iOS | [E4] UNVERIFIED | EXP-1 có thể lộ P1 zoom |
| ASM-02 | Ảnh là tham chiếu thẩm mỹ, không phải lệnh đổi brand sang tím | [E2] PLAUSIBLE | Nếu là lệnh redesign ngầm, vẫn thiếu consent rõ ràng + tài sản |
| ASM-03 | Không có credential nào được gửi trong GOAL này | [E1] đã đọc GOAL trống | Nếu có ngoài phiên này: coi như lộ, phải xoay vòng |
| ASM-04 | `prog` (nặng mã nhất) là ứng viên xấu nhất cho tràn — đo nó là đủ bảo thủ | [E2] | Vẫn nên đo chéo 1 môn có modal (`web`) ở EXP-1 |

## Threats

| ID | Threat / vector | Likelihood | Severity | Giảm thiểu | Kiểm chứng |
|---|---|---|---|---|---|
| T-1 | iOS zoom khi focus input | Thấp (đã 16px) | TB | EXP-1 | thiết bị thật |
| T-2 | `100vh` trên mobile chrome | Thấp (mobile đã static) | Thấp | PL-02 | QA lại sau áp |
| T-3 | Gate dài thêm khi có khóa 9+ | Cao theo thời gian | Thấp | cân nhắc thứ tự môn ở GOAL mới | đếm thẻ dưới fold |
| T-4 | Peer E5 cũ (2026-12-25) chưa fetch lại | TB | Thấp | fetch lại khi có lượt (`09`) | URL/title/năm mới |
| T-5 | Overclaim “200% pass” từ proxy | TB | TB | ghi “proxy” khắp nơi; EXP-1 | biên bản máy thật |
| T-6 | Credential bị dán vào chat ở nhiệm vụ sau | TB (hành vi) | Cao | §2.4/§16.10: không ghi/in/chụp; khuyên xoay vòng | tự audit grep = 0 hit trước ship |

## Unknowns / knowability (§9 E-7)

[E4]: device-mix thật · perf thật (LCP/CLS/INP) · hành vi >1920px · `forced-colors` với poster đen · cỡ chữ phụ <12px toàn cục · phản hồi người dùng thật. GAP: screenshot QA nằm ở `/tmp/work`, không thuộc snapshot repo.

**Vòng-2:** ① Tên: Đóng ASM-01 bằng EXP-1 · Ý chính: máy thật · Chi phí: S · Rủi ro: thiếu máy · Điều kiện chọn: có thiết bị. ② Tên: Fetch lại peer + ghi năm mới · Ý chính: làm mới E5 · Chi phí: S · Rủi ro: tốn lượt · Điều kiện chọn: đầu phiên sau. ③ Tên: Bỏ qua T-6 nếu không deploy · Ý chính: không credential thì không rủi ro · Chi phí: 0 · Rủi ro: hiểu lầm phạm vi · Điều kiện chọn: nhiệm vụ thuần research.
