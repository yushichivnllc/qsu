---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 14 — Screen-by-Screen Audits (P13)

## S1 — Gate chọn môn

- **Primary task:** chọn 1 trong 8 môn trong ≤5 giây.
- **Hierarchy test:** poster + tiêu đề lớn thắng; 8 thẻ đồng dạng xếp dưới [E1 QA].
- **Primary-action test:** CTA môn `prog` không nằm ở fold đầu (`firstFoldCta=false` [E1]) — xem G-05.
- **Mobile test:** 320–1920 pass, không tràn [E1].
- **Scores:** Concept 8.6 · Composition 8.8 · Responsiveness 9.3 [E2].
- **Keep:** mosaic pixel bất đối xứng (SIG-01 §05).
- **Change (Option B only):** token hoá các patch gate, không đổi số cột (§08 DIR-G1).
- **Kill:** bất kỳ thay đổi nào làm gate tràn ngang ở 320px hoặc mất thẻ.

## S2 — Giới thiệu môn (hero)

- **Primary task:** hiểu môn có bao nhiêu thẻ/câu và vào 3 mode.
- **Hierarchy test:** tiêu đề môn thắng số liệu phụ [E1: hero “Nhập môn lập trình” + stats].
- **Mobile test:** heroOk=true ở 9/9 [E1].
- **Scores:** Typography 9.0 · Color 9.2 · Hierarchy 9.0 [E2].
- **Keep:** số liệu thật lấy từ registry môn (không hardcode lệch nguồn) [E1: `course.js`].
- **Change:** không có ở Option A.
- **Kill:** số liệu hiển thị lệch với `course.js` (vd. “6.000 câu”).

## S3 — Học (bài học)

- **Primary task:** đọc bài + xem Ví dụ + Chép mã; với `web`: Chạy thử.
- **Hierarchy test:** khối mã + nút Chép mã nổi bật; nav chủ đề phụ [E1 QA].
- **Primary-action test:** tap Chép mã 65×44 ở 9/9 [E1].
- **Mobile test:** nav static dưới 900px (trang dài hơn, đánh đổi có chủ đích) [E1 CSS `:583`].
- **Touch/zoom:** cuộn mã trong khối (`overflow-x:auto` `:477`); zoom proxy pass [E1].
- **Scores:** Craft 8.7 · Accessibility 9.1 · Responsiveness 9.3 [E2].
- **Keep:** mẫu Ví dụ/Chép mã/Tip (SIG-02 §05).
- **Change (Option B):** DIR-H1 drawer nav; PL-02 dvh.
- **Kill:** mất nút Chép mã trên touch (hover-only) hoặc mã tràn thân trang.

## S4 — Flashcard

- **Primary task:** lật thẻ, đi qua deck 3.000.
- **Mobile test:** cardsOk=true 9/9, không tràn [E1].
- **Hierarchy test:** thẻ hiện tại thắng điều hướng [E2 từ QA + layout hiện hữu].
- **Scores:** Hierarchy 9.0 · Responsiveness 9.3 [E2].
- **Keep:** tiến độ “Thẻ x/3.000 · Vòng” (theo dõi được) [E1: QA tiền thân ở PR #40].
- **Change:** không có ở Option A. Nút phụ nhỏ chưa đo hết — xem §13.
- **Kill:** deck hiển thị lệch 3.000 hoặc mất tiến độ ở 320px.

## S5 — Setup + Quiz

- **Primary task:** chọn số câu/chế độ và trả lời kèm giải thích.
- **Mobile test:** bankOk=true 9/9; quiz trả lời được ở rows 1–7 [E1].
- **Touch/zoom:** input 16px (rows cả 9) [E1]; footnote dài 84ch → PL-01.
- **Scores:** Accessibility 9.1 · Responsiveness 9.3 [E2].
- **Keep:** đúng/sai = màu + ký hiệu + chữ (§05 SYSTEM).
- **Change:** PL-01 (measure) thuộc Sprint 1 §11.
- **Kill:** input <16px hoặc explanation mất ở 320px.

## S6 — Modal Try-it (chỉ môn `web`)

- **Primary task:** bấm Chạy thử → thấy output trong iframe sandbox.
- **Mobile test:** modal cuộn trong khung (`overflow-y:auto`, frame `62vh`) [E1 CSS `:482, :485`]; chưa đo tap riêng trên thiết bị thật [E4].
- **Scores:** Responsiveness 9.0 (chưa đo thiết bị thật) [E4].
- **Keep:** sandbox + escape `</script>` (an toàn) [E1: `app.js tryDocument`].
- **Change:** không có. Python cho `prog` là OPEN_QUESTION (ASM-03 §13).
- **Kill:** mã người dùng thoát sandbox hoặc tràn thân trang modal.

**P13 exit: PASS** (6 màn P0-chạm, mỗi màn đủ 8 mục bắt buộc).
