---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.86
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Taste giữ nguyên của repo (Ruckus/Playful/Craft) đã cùng họ với ảnh ở năng lượng pixel; đề xuất theo ảnh chỉ lấy cấu trúc, không lấy tím/thẻ kem.
**Bằng chứng:** fingerprint 9/9 (`02`); pháp y ảnh 7 lớp (`02` mục 4).
**Việc cần làm:** 3 hướng bố cục ở mục 4 chỉ để chấm/loại, không áp dụng vì thiếu consent.

# 05 — Design Theory (P4/P5)

## 1. Taste (hiệu chuẩn theo [2] IMAGE, §5.1–5.2)

**TASTE = T12=8 (Ruckus), T8=7 (Playful), T9=7 (Craft) · T6=6 (Tension), T5=5 (Confidence)** — trường phái: Playful Maximal × Tech Cyber.

Lý do: ảnh là collage game ồn có chủ đích; repo poster đen/lime cũng ồn đúng mức nhưng cần tay nghề đều để học lâu không mệt [E2]. Chuyển cấu trúc từ ảnh, không copy tài sản/màu tím của ảnh (anti-copy).

## 2. Anti-taste đã tránh (≥3)

SaaS Hero (không headline+CTA+illustration; gate mở thẳng lưới chọn môn) · Bootstrap Look (display Handjet tự host thay system font) · Centered Everything (mosaic lệch trục) · AP02 Z-pattern chết (lưới 8 thẻ có mosaic/statusbar phá nhịp).

## 3. Preservation fingerprint 9/9 (I10)

LAYOUT poster đen lưới 1px · COMPONENTS subject/module/fact card, flashcard, answer list · IA gate→giới thiệu→3 mode · BRAND Handjet + Be Vietnam Pro, lime/accent theo môn · HIERARCHY display lớn + nhãn caps · FLOW chọn môn→mode · COPY ý nghĩa tiếng Việt sentence-case cho nút · COUNTS 8 môn, deck 3.000, tổng 36.520/1.376 · SYSTEM không shadow/bo góc, đúng/sai = màu + ký hiệu + chữ. [E1: CSS/HTML/`app.js`]

## 4. Ba hướng bố cục cho Gate (≥3 hướng, khác ≥3/8 thành tố C1–C8)

| Hướng | Ingredients | Moves | Signature | Falsifier | Cost | Breakpoints |
|---|---|---|---|---|---|---|
| A PRESERVE (hiện tại) | C1 fragmented, C3 regular, C7 L2 | giữ mosaic + lưới thẻ | SIG-01 mosaic pixel | tràn ở 320px | S | XS→2XL đã đo |
| B Token hoá (giữ diện mạo) | như A + token đặt tên | gom patch max-width | không đổi thị giác | lệch số cột khi gom | M | XS/SM/MD/LG |
| C Collage theo ảnh | C1 fragmented, C6 branching, C7 L5 | chồng lớp, nghiêng sticker, tím phủ | poster game | vỡ SYSTEM/fingerprint | L | chỉ mobile đẹp |

C bị loại ở kỳ này: cần consent redesign (I12) + đổi hue/shape family (C1 ở `03`). Novelty (A 16/25, B 19/25, C 24/25 nhưng coherence thấp) — chấm ở `07`.

## 5. Signature moments (giữ nguyên)

SIG-01 mosaic pixel ở gate · SIG-02 khung Ví dụ + Chép mã + Tip trong Học · SIG-03 modal Try-it của `web` (sandbox) [E1].

## 6. Hệ token 3 tầng — ánh xạ hiện trạng (§5.8)

- Primitive (đã có rải rác): `--c-bg:#000000`, `--c-lime:#c8f401`, `--c-prog:#3ddc97`, spacing 4px grid.
- Semantic (đề xuất đặt tên, không đổi giá trị): `bg.primary`, `text.body/muted`, `action.primary` (= lime/accent theo môn), `state.success/warning/error`.
- Component (đề xuất): `subject-card.*`, `fact-code.*` tham chiếu semantic; component không gọi primitive trực tiếp.
- Typography ladder chọn **1.25** (tiết chế, hợp tải học tập dài); tracking/line-height theo §5.9; measure đích 65–75ch.

**Vòng-2:** ① Tên: Áp token semantic (tài liệu) · Ý chính: đặt tên không đổi giá trị · Chi phí: S · Rủi ro: nhầm khi sửa · Điều kiện chọn: Sprint 1. ② Tên: Mock hướng C ở staging · Ý chính: thử collage tím không đụng prod · Chi phí: L · Rủi ro: tốn công vô ích · Điều kiện chọn: có consent + GOAL rõ. ③ Tên: Bỏ hướng C · Ý chính: đóng chủ đề ảnh · Chi phí: 0 · Rủi ro: mất ý tưởng · Điều kiện chọn: nếu brand chốt “không tím”.
