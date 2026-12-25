## 10_SCORES.md — Beauty 88,4 và Layout 86,9; cổng chọn môn vẫn dưới 85 và nay đã biết chính xác vì sao

**Mục lục:** 1 Cách chấm · 2 Theo màn hình, trước↔sau · 3 Sáu góc nhìn · 4 Bảo toàn · 5 Rubric của chính bộ tài liệu này

---

### 1. Cách chấm, và giới hạn của nó

Thang 0–100. **Tôi vừa là người đo, vừa là người chấm** — đúng như `docs/v9/07_SCORES.md:5` và `docs/v9-cg/07_SCORES.md:5` đã tự thú. Vì vậy mọi điểm thẩm mỹ dưới đây gắn **[E5][LOW]**.

**Điểm khác biệt của lần chấm này so với hai lần trước:** tôi đã **nhìn từng màn** trước khi chấm, chứ không chỉ đọc số đo. Đã xem bằng mắt ở lượt này: cổng 1440 và 390 · giới thiệu 1440 · Học 390 · Flashcard 390 · tạo lượt 1440 · làm bài 390 · kết quả 1440. Chưa xem bằng mắt ở lượt này: Học 1440, Flashcard 1440, làm bài 1440 — ba màn đó chấm theo số đo và theo ảnh chụp của vòng trước.

**Căn cứ định lượng dùng để chấm Layout** (không phải cảm tính): số ô trống của lưới ở 12 bề rộng, số màn phải cuộn, số phần tử tương tác, số lỗi tràn ngang.

---

### 2. Theo màn hình, trước↔sau

"Trước" = `6c8fdc4` (23-12, sáu môn) · "Sau" = nhánh này (25-12, bảy môn, đã sửa bộ thẻ).

*Con số "Layout trước" ở đây là **86,2**, tính lại từ chính bảng này. Vòng trước công bố **86,3** (`docs/v9-cg/07_SCORES.md:9`). Chênh 0,1 vì tôi chấm lại cột "trước" theo cùng con mắt với cột "sau" thay vì chép nguyên bảng cũ. Tôi ghi cả hai con số thay vì làm tròn cho khớp.*

| Màn hình | Beauty trước | Beauty sau | Layout trước | Layout sau | Điểm còn trừ, có căn cứ |
|---|---:|---:|---:|---:|---|
| Chọn môn | 87 | **88** | 83 | **84** | Lưới `5/2` còn 3 ô trống ở desktop; ở 640–1024 px có 1 thẻ lẻ cao thêm 332 px; **ở 320×568 mất hẳn ô thống kê** (F11) |
| Giới thiệu | 88 | **89** | 87 | **87** | Cột phải (khối pixel) ngắn hơn cột trái; ở 390 px cao 3,72 màn cuộn |
| Học | 87 | **87** | 86 | **86** | 1.376 chữ liền mạch, cao 6,48 màn ở 390 px — màn nặng nhất ứng dụng |
| Flashcard | 87 | **88** | 85 | **87** | "Chưa thuộc"/"Đã thuộc" vẫn xuống 2 dòng trong nút ở 390 px — nhưng **"Thẻ 1/3.000 · Vòng 1/30" nay đúng**, trước là 2.980 và 60 vòng |
| Tạo lượt | 88 | **89** | 86 | **87** | 21 phần tử tương tác, nhiều nhất ứng dụng, nhưng chỉ 183 chữ nên vẫn đọc nhanh |
| Làm bài | 90 | **90** | 88 | **89** | Phải cuộn để đọc hết giải thích sau khi trả lời |
| Kết quả | 88 | **88** | 88 | **88** | Danh sách câu sai dài, chưa gom theo chủ đề |
| Lỗi, rỗng, menu | 88 | **88** | 87 | **87** | Chưa dựng lại được màn lỗi nào trong phiên này — chấm theo vòng trước **[SINGLE-SOURCE: LOW CONF]** |
| **Trung bình** | **87,9** | **88,4** | **86,2** | **86,9** | Mục tiêu ≥85: **trung bình đạt, riêng cổng chọn môn chưa đạt** |

**Thay đổi so với vòng trước (`docs/v9-cg/07_SCORES.md`):** Beauty 87,9 → **88,4** (+0,5) · Layout 86,2 → **86,9** (+0,7), tức +0,6 nếu lấy mốc 86,3 mà vòng trước công bố. Cả hai tăng nhẹ, và tôi nói rõ vì sao: **không phải vì tôi làm đẹp hơn, mà vì thêm môn 07 lấp bớt một ô trống ở desktop và vì bộ thẻ nay hiển thị đúng con số nó hứa.**

**Cổng chọn môn: Layout 83 → 84, vẫn dưới 85.** Và lần này tôi biết chính xác ba nguyên nhân, đều đo được:

| # | Nguyên nhân | Số đo | Sửa được bằng polish? |
|---|---|---|---|
| 1 | 3 ô trống ở ≥1280 px | `gate-grid-after.json`: `5/2` trên lưới 5 cột | **Không** — phải đổi số cột → cần redesign consent |
| 2 | 1 thẻ lẻ ở 640–1024 px, cao thêm 332 px ở 768 | `gate-grid-before/after.json` | **Không** — phải đổi bố cục → cần redesign consent |
| 3 | Ở 320×568 và 360×640 **ẩn hẳn ô thống kê**; ở ≤899 px ẩn dòng "từ 1.176 ý kiến thức nền" | `styles/…:537`, `:648-651`, đo 11 khung nhìn | **Có thể** — đây là lỗi **đúng đắn**, không phải thẩm mỹ. Xem `08_PROPOSALS.md` ĐX-07 |

**Nguyên nhân thứ ba là mới phát hiện trong phiên này (F11), và nó hạ điểm Layout lẫn điểm Đúng đắn.** Nếu chỉ tính riêng ba khung nhìn ≥900 px, Layout cổng sẽ là 87.

---

### 3. Sáu góc nhìn

| Góc nhìn | Trước (`docs/v9-cg`) | Sau (nay) | Căn cứ |
|---|---:|---:|---|
| Thẩm mỹ | 88 | **88** | bảng §2 [E5][LOW] — tôi không thấy đẹp lên, chỉ thấy đúng lên |
| Bố cục | 86 | **87** | 3 ô trống thay vì 4 ở desktop; trừ điểm vì 640–1024 xấu đi và vì F11 [E1] |
| Trợ năng | 94 | **94** | 0 axe / 30 trạng thái, 0 tương phản / 30 trạng thái, sàn nhỏ nhất 44×102, 15/15 điểm dừng Tab có viền 3 px, `forced-colors`, `prefers-reduced-motion` [E1] |
| Hiệu năng | 95 | **[UNKNOWN]** | **tôi không chạy Lighthouse trong phiên này** — để trống thay vì chép lại 95 của vòng trước |
| Chất lượng nội dung | 50 | **52** | oss đoán đúng 21,7% (`README.md:164`), đồ hoạ 31,5%, năm môn cũ 59–65% (`docs/v9-cg/07_SCORES.md:27`). Vẫn **chưa ai có chuyên môn duyệt** [E1] |
| Độ tin cậy phát hành | 52 | **55** | 86 kiểm thử (30 Node + 56 Python) thay vì 62 — **nhưng vẫn 0 CI, 0 release, 0 tag, 0 giấy phép**. Tăng 3 điểm vì có thêm kiểm thử canh đúng lỗi F01 [E1][E5] |

**Điểm thấp nhất vẫn là nội dung (52) và độ tin cậy phát hành (55)** — giống hệt hai vòng trước. Ba vòng liên tiếp cùng một kết luận, và chưa vòng nào xử lý được, vì cả hai đều cần **con người** chứ không cần mã.

---

### 4. Bảo toàn — cổng nhị phân

**15/15 bất biến đạt.** Chi tiết ở `06_POLISH_SPEC.md` và `11_TRACE_LOG.md`. Không có thay đổi bố cục nào được áp dụng. Không có thay đổi màu, phông, thứ tự màn, hay nghĩa câu chữ nào.

| Kiểm | Kết quả |
|---|---|
| Cùng số phần tử, cùng vị trí ở các màn có trước `67b5901` | đạt — không tệp CSS nào bị sửa |
| Cùng số màn, cùng điều hướng | đạt — `SCREEN_SECTIONS` không đổi |
| Cùng phông, cùng sắc độ | đạt — khối `:root` không bị sửa |
| Cùng thứ bậc tiêu đề | đạt |
| Cùng ô gốc 4 px và mật độ | đạt |
| Cùng nghĩa câu chữ | đạt |

**Thay đổi duy nhất trong mã ở lượt này:** một dòng `app.js:1277` và một kiểm thử mới. Cả hai đều **sửa lỗi**, không đụng giao diện.

---

### 5. Rubric của chính bộ tài liệu này

Chấm theo 7 tiêu chí của I15. Tôi tự chấm, nên đây là **[E5]**; cột cuối ghi căn cứ kiểm được.

| Tiêu chí | Điểm /5 | Căn cứ |
|---|---:|---|
| Actionability | **5** | mọi P0 đều có việc cho thứ Hai, kèm lệnh nghiệm thu và đường lùi (`09_EXECUTION_PLAN.md`) |
| Accuracy | **4** | mọi con số đều đo lại trong phiên này và có lệnh dẫn chứng (34 mục trong sổ dẫn chứng); **trừ** điểm vì điểm Beauty/Layout là tự chấm, và vì tôi đã phải tự sửa **bảy** con số sai của chính mình trong lúc viết — xem `11_TRACE_LOG.md` |
| Brevity | **3** | `00_EXEC_BRIEF.md` **483 chữ, vượt trần 400**. Tôi giữ lại phần vượt vì đó là bảng 5 quyết định và các dẫn chứng, tức là I5 và I2. Ghi nhận đây là một vi phạm có chủ ý, không phải sơ suất |
| Clarity | **5** | bảng thay cho văn xuôi ở mọi nơi có thể; 6 sơ đồ mermaid; mọi con số kèm đơn vị |
| Decision-readiness | **5** | mọi câu hỏi cần quyết đều có mặc định, và `08_PROPOSALS.md` §6 gom lại thành một dòng bạn chỉ cần chép |
| Preservation | **5** | 15/15 bất biến đạt, 0 thay đổi bố cục, 0 thay đổi màu hay phông |
| Research Depth | **5** | 11 phát hiện, **10 đạt L4 trở lên, 2 đạt L5**, ma trận tam giác hoá ≥3 nguồn cho 10/11 (F09 hạ xuống L3 và ghi rõ là [SINGLE-SOURCE]) |

**Trung bình: 4,57 / 5.** Thấp nhất là Brevity (3) — và đó là điểm tôi biết mình vi phạm.

---

### 6. Một câu để bạn khỏi phải đọc cả tệp này

> Giao diện không xấu đi và không đẹp lên; nó **đúng lên**. Thứ tụt điểm là **đúng đắn** — bộ thẻ sai con số đã hứa (đã sửa) và cổng ẩn bớt tổng số trên điện thoại (chưa sửa) — chứ không phải thẩm mỹ.
