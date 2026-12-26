---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 08 — Proposals (P8) — DIR/H/L/A

> Chưa áp dụng (PROPOSE mode). Mỗi proposal kèm fingerprint, kill-condition, hành vi touch/zoom và verify. Hệ breakpoint đề xuất dùng naming XS–2XL (§8.2) nhưng **không sửa hành vi** ở đợt này.

## DIR-G1 — Gate: giữ lưới 8 thẻ + mosaic; chỉ dụng token hoá sau này

- Thay đổi: không đổi layout. Khi làm Option B (§07): gom các patch gate ở 899/599/400px (CSS `:531, :536, :542`) về token đặt tên, giữ nguyên số cột hiển thị ở từng dải.
- Fingerprint: giữ 9/9 (§05) — components/COUNTS không đổi.
- Kill: nếu gom token làm lệch số cột ở 375px hoặc 768px (QA lại) → hoàn nguyên.
- Touch/Zoom: thẻ là `<button>` toàn thẻ (tap diện rộng); zoom 200% đã đo không tràn (F-04).
- Verify: QA §12 rows 1–9 gateOverflow=false + screenshot gate 390px.
- Tier: **L** (khi làm cùng Option B).

## DIR-H1 — Học: navigation chủ đề tách thành drawer trên mobile

- Hiện trạng [E1]: `.study-nav` trở thành `position: static` dưới 900px (CSS `:583`) — giảm rào cản kỹ thuật, đổi lại trang dài hơn.
- Đề xuất (Option B): dưới 900px, nav thành khối thu gọn có nút “Chủ đề” ≥44px mở/đóng; nội dung bài vẫn 20/20 (QA).
- Fingerprint: IA giữ nguyên; chỉ biến thể trình bày điều hướng.
- Kill: nút mở nav <44px cao hoặc mất trạng thái chủ đề đang chọn khi đóng → không áp.
- Touch/Zoom: nút-date chủ đề trên mobile là tap chính — phải ≥48px; zoom 200%: nav thu gọn càng có lợi.
- Verify: QA rows 1–3 (320/375/landscape) không tràn + đo tap nav ≥44px.
- Tier: **H** trong Option B; **không làm** ở Option A.

## DIR-H2 — Học: nút thao tác trên mã luôn hiện, không phụ thuộc hover

- Hiện trạng [E1]: nút Chép mã đo 65×44 ở mọi cấu hình (F-05); hover được bảo vệ bằng `@media (hover: hover)` (F-11).
- Đề xuất: giữ nguyên — khi làm Option B chỉ khóa cứng bằng test tap-target cho `.fact-action` ở `pointer: coarse` (§12 R-Matrix kèm mụcthêm); không đổi thị giác.
- Kill: nếu bản coarse hiện nút mờ/ẩn khi không hover → vi phạm, phải fix trước mọi polish khác.
- Touch/Zoom: mục tiêu tap chính trên mobile; zoom tăng kích thước hiển thị, không bé đi.
- Verify: [E1] QA `copyTap 65×44` ×9 + audit `pointer: coarse` CSS `:672`.

## DIR-L1 — Luyện tập: giữ nguyên; input 16px là bất biến

- Hiện trạng [E1]: input 16px, tap đạt sàn ở màn Học; setup đạt ở 9/9 (F-03/F-06).
- Đề xuất: không đổi; khi làm Option B cấm giảm font input dưới 16px (chống zoom iOS) bằng test.
- Kill: bất kỳ thay đổi nào làm `inputFont < 16px` → loại ngay.
- Touch/Zoom: zoom 200% proxy QA pass (rows 8–9); thiết bị thật ở EXP-2 (§09).
- Verify: QA `inputFont: 16px` + rows 8–9 không tràn.
- Tier: **L** (chỉ test khoá).

## A-1 — Accessibility additions

- A-1a [E1]: giữ “đúng/sai = màu + ký hiệu + chữ” (CSS `:8–11`) — không đổi.
- A-1b [E2]: khi áp PL-02 (dvh), kiểm `forced-colors` đã có sẵn ở CSS — không đổi token màu.
- A-1c [E2]: trang Học dài trên mobile (nav static) — cân nhắc “Về đầu trang” chỉ khi Option B làm DIR-H1; ngoài phạm vi Option A.

## L-1 — Layout additions

- Không thêm layout mới ở Option A. Ở Option B: hệ breakpoint đặt tên XS ≤600 / SM ≤900 / MD ≤1200 / LG ≤1920 / XL ≤2560 / 2XL >2560 (đánh dấu trên các mốc hiện hữu 600/900/1200/1920 — thuộc DIR-G1 §12).

**P8 exit: PASS** (mỗi G/H/L kèm fingerprint + kill + touch/zoom + verify; tier nằm trong H/L/A).
