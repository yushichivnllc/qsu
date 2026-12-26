---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.86
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Batch polish trong existing-range chỉ có 3 việc nhỏ đã biết từ audit trước; ảnh không tạo thêm polish hợp lệ nào vì lệch hue/shape family.
**Bằng chứng:** §2.1 đủ 5 điều kiện mới được gọi POLISH; `--measure`/`100vh` [E1].
**Việc cần làm:** áp khi có lượt sửa code riêng; run RESEARCH này không tự áp.

# 06 — Always-Polish Spec (I9)

## Nguồn polish (4 nguồn)

Current UI (QA 9/9, §13) · WCAG (contrast ≥8.6:1 mọi cặp chính, reflow 320 không tràn [E1]) · Peer (mã chạy trong bài — lệch nội dung, xem `14`) · Feedback người dùng: [E4] chưa có dữ liệu — GAP công bố.

## Batch (đều trong existing-range §2.1)

| ID | Việc | Vị trí | Trước → Sau | Vì sao hợp lệ |
|---|---|---|---|---|
| PL-01 | Thu measure footnote | `--measure` CSS `:55`, dùng `:461` | 84ch → 72–75ch | Giá trị trên thang đọc hiện có, đảo 1 commit |
| PL-02 | `100vh`→`100dvh` cho `.study-nav` | CSS `:445` (+fallback vh) | desktop sticky cao đúng khi mobile chrome đổi | Cùng token, không đổi layout |
| PL-03 | Comment đặt tên breakpoint vào vùng token | CSS `:23–73` | thêm chú thích XS/SM/MD/LG | Tài liệu thuần, 0 hành vi |

## Ngoài phạm vi (không polish kỳ này)

- Phủ tím/thẻ kem/bo tròn theo ảnh → thêm hue + shape family mới: vi phạm §2.1.2 ⇒ cần consent, chỉ đề xuất ở `08`.
- Đảo chiều desktop-first → vượt existing-range.
- Hiệu ứng collage/3D → thêm asset/font mới, không thuộc polish.

## Kill-switch

PL-01/PL-02 tách commit riêng; QA §13 chạy lại sau khi áp — tràn ở 320/768 hoặc lệch số cột → `git revert` 1 commit [E1 quy trình].

**Vòng-2:** ① Tên: Áp PL-01..03 · Ý chính: 3 việc nhỏ + QA lại · Chi phí: S · Rủi ro: thấp · Điều kiện chọn: được phép sửa code. ② Tên: Audit cỡ chữ phụ · Ý chính: rà font <12px toàn cục (K14) · Chi phí: S · Rủi ro: phát sinh việc · Điều kiện chọn: cùng đợt polish. ③ Tên: Bỏ polish, giữ nguyên · Ý chính: audit đã xanh · Chi phí: 0 · Rủi ro: drift 84ch/100vh còn đó · Điều kiện chọn: khi không muốn đụng CSS.
