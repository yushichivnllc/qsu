---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.88
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Không có GOAL/credential nào từ người dùng; yêu cầu ràng buộc duy nhất là giữ nguyên app đã merge và chỉ đề xuất.
**Bằng chứng:** 12 nguồn rà soát (`S01–S12`); PR #41 [E1].
**Việc cần làm:** xung đột ảnh↔brand ghi ở mục 2, không tự phân xử.

# 03 — Requirements (P3, 12 nguồn)

| Nguồn | Loại | Nội dung | Grade |
|---|---|---|---|
| S01 README | EXPLICIT | 8 khóa; Học/Flashcard/Trắc nghiệm; thêm khóa = thư mục + đăng ký + generator | [E1] |
| S02 docs | EXPLICIT | Một theme poster cố định, không theme-picker; cấm shadow/bo góc (`styles` header) | [E1] |
| S03 issues | LATENT | Chưa truy vấn issue mở trong run này | [E4] |
| S04 PR | EXPLICIT | PR #41: `prog` sang C + audit v14, đã merge `00acb67` | [E1] |
| S05 comment | EXPLICIT | “Edit the source; ques.md generated” | [E1] `app.js:1–2` |
| S06 tests | EXPLICIT | Gate 8 thẻ, deck 3.000/môn, ngân hàng khớp generator | [E1] 35 Node + 63 Python |
| S07 config | IMPLICIT | `COURSE_IDS`, `DECK_SIZE=3000` là cấu hình duy nhất | [E1] `app.js:3,32` |
| S08 release | LATENT | Không changelog riêng | [E4] |
| S09 commits | EXPLICIT | Mỗi khóa mới = 1 tính năng + PR | [E1] git log |
| S10 peer | IMPLICIT | Bài có mã mẫu chạy được (freeCodeCamp/Odin) | [E5] `02` mục 3 |
| S11 chuẩn | IMPLICIT | WCAG 2.2 AA: reflow 320, tap ≥44, input ≥16px | [E3] thước audit |
| S12 GOAL | — | Trống → RESEARCH, không deploy, không redesign | [E1] §01 |

## Xung đột (không collapse)

- **C1 — Ảnh (tím phủ + thẻ kem bo tròn) ↔ SYSTEM gốc (không shadow/bo góc, một theme):** áp ảnh = đổi hue-family + shape-family → ngoài existing-range, cần consent. Đề xuất ở `08`, không áp dụng.
- **C2 — Chuẩn ≤6 breakpoint đặt tên ↔ thực tế ≥9 mốc desktop-first (F-05):** chuẩn hoá là thay đổi hệ thống; đợt này chỉ tài liệu hoá (§12).
- **C3 — Peer norm “mã chạy được” ↔ Try-it chỉ `web` (F-08):** lệch nội dung/runtime, không phải lỗi responsive. Ghi nhận ở `14`.

## Traceability R↔G↔P↔S

H1→G1 parity→`08` DIR-G→Gate/Học; H2→G2 taste→`05`→toàn cục; H3→G3 bảo trì→`11` Sprint 2; S11→G4 sàn cảm ứng/input→`12`.

**Vòng-2:** ① Tên: Truy vấn issues thật · Ý chính: thay S03 [E4] bằng dữ liệu · Chi phí: S · Rủi ro: API giới hạn · Điều kiện chọn: khi có lượt dư. ② Tên: Khảo sát device mix · Ý chính: analytics tối thiểu · Chi phí: M · Rủi ro: riêng tư · Điều kiện chọn: khi chủ sở hữu đồng ý. ③ Tên: Chốt GOAL deploy · Ý chính: hỏi đúng 1 câu §1-A2 nếu chuyển BUILD · Chi phí: S · Rủi ro: lộ credential qua chat · Điều kiện chọn: chỉ khi người dùng muốn lên site thật.
