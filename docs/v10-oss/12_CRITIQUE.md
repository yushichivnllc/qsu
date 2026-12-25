## 12_CRITIQUE.md — Tự phản biện: 7 vòng, và chỗ tôi vẫn chưa hài lòng

**Viết tắt.** Bảy vòng phản biện theo bảy lăng kính, mỗi vòng một câu hỏi khó và một câu trả lời thật.

---

### Vòng 1 · Lăng kính Linear — "Có ai đọc hết 15 tệp này không?"

**Câu hỏi khó:** bạn yêu cầu 15 tệp, và tôi viết 15 tệp. Nhưng chính phát hiện F04 của tôi nói rằng **62 tệp tài liệu quy trình so với 2.672 dòng mã là một vấn đề**. Tôi vừa làm nó thành 77 tệp. Tôi có đang tự mâu thuẫn không?

**Trả lời thật:** **có, một phần.** `00_EXEC_BRIEF.md` nói "đừng sinh thế hệ tài liệu thứ năm", và rồi tôi sinh nó ra. Biện hộ của tôi: bạn yêu cầu rõ ràng, và I1 cấm hỏi lại. Nhưng biện hộ đó không xoá được mâu thuẫn. **Cách duy nhất để bộ này không trở thành một phần của vấn đề là việc 6 trong `09_EXECUTION_PLAN.md`** — lập một nguồn sự thật duy nhất, và từ đó cập nhật tại chỗ chứ không sinh bộ mới. Nếu bạn không làm việc 6, thì sau tôi sẽ có người viết bộ thứ sáu, và họ cũng sẽ mở đầu bằng câu "đừng sinh thế hệ thứ sáu".

---

### Vòng 2 · Lăng kính Stripe — "Con số nào trong bộ này bạn không nên tin?"

**Câu hỏi khó:** bộ tài liệu đầy con số. Con số nào yếu nhất?

**Trả lời thật:** **điểm Beauty và Layout trong `10_SCORES.md`.** Chúng do chính tôi chấm về chính việc mình làm, và tôi gắn [E5][LOW] cho đúng. Yếu thứ hai: **điểm "Lỗi, rỗng, menu" ở §2 `10_SCORES.md`** — tôi **không dựng lại được** trạng thái lỗi nào trong phiên này, nên con số 87/88 ở hàng đó là chép từ vòng trước, không phải đo. Tôi đã ghi [SINGLE-SOURCE: LOW CONF] nhưng vẫn nên nói lại ở đây: **đừng dùng con số đó để quyết định gì.**

Mọi con số khác — 2.672 dòng, 87 commit, 26 tệp CSS, 30.520 câu, 2.970/2.980/2.997, 17 chỗ tổng sai, 77 trạng thái 0 lỗi — đều có lệnh dựng lại được trong sổ dẫn chứng 34 mục.

---

### Vòng 3 · Lăng kính Art Director — "Giao diện này có thật sự đẹp không, hay chỉ là khác lạ?"

**Câu hỏi khó:** nền đen, chữ pixel, màu lime chói. Đẹp hay chỉ gây ấn tượng?

**Trả lời thật:** sau khi nhìn 7 màn, tôi nói: **đẹp, và đẹp có kỷ luật.** Bằng chứng không phải cảm tính mà là ba điều đo được: **0 `border-radius` và 0 `box-shadow`** trên toàn giao diện — nghĩa là không có chỗ nào "lỡ tay" bo góc cho mềm; **38 token màu** và không màu nào dùng sai chỗ; và **mỗi môn một màu riêng** nhưng tất cả đều đạt ít nhất 7,13:1 trên nền — nghĩa là sự chói loà đã được kiểm soát bằng số, không bằng mắt.

Chỗ tôi **không** ưng: ở 390 px, ô thống kê cổng bị bóp còn 73×68 px và chữ "biến thể câu hỏi" xuống thành ba dòng vụn — và ở 320×568 thì biến mất hẳn (F11). Đó là chỗ duy nhất tôi nhìn vào và thấy **vội**.

---

### Vòng 4 · Lăng kính Art Director, lần hai — "Bạn có đang nịnh không?"

**Câu hỏi khó:** `10_SCORES.md` cho Beauty trung bình 88,4. Điểm đó có quá cao không?

**Trả lời thật:** **có thể.** Tôi không có người ngoài để đối chiếu, và hai vòng trước cũng tự chấm mình ở mức 87–88 — tức là con số này **chưa bao giờ được kiểm chứng từ bên ngoài qua ba vòng liên tiếp**. Ba vòng, cùng một người chấm, cùng ra ~88. Đó là dấu hiệu của **thiên lệch neo**, không phải của sự ổn định.

Việc nên làm: **nhờ một người ngoài chấm 8 màn theo đúng rubric trong `10_SCORES.md` §2**. Nếu họ ra 75 thì hoá ra ba vòng qua chúng ta đã tự khen nhau. Tôi không tự làm được việc này.

---

### Vòng 5 · Lăng kính Art Director, lần ba — "Bỏ hết ràng buộc đi, bạn sẽ đổi gì?"

**Câu hỏi khó:** nếu REDESIGN_CONSENT là YES, bạn đổi gì đầu tiên?

**Trả lời thật:** **không phải màu, không phải chữ.** Tôi sửa F11 trước — cho dòng "từ 1.176 ý kiến thức nền" hiện lại ở màn hình hẹp, vì **ẩn một con số sự thật để cho vừa khung nhìn là đánh đổi sai**. Sau đó tôi đổi lưới cổng sang 4 cột (ĐX-01 PA-A). Sau nữa mới tới màn Học.

Thứ tự này không phải sở thích: nó là I3 — đúng đắn trước, rồi bố cục, rồi mới tới chuyện đọc có mệt hay không.

---

### Vòng 6 · Lăng kính Layout — "Bạn có thật sự giữ nguyên bố cục không?"

**Câu hỏi khó:** bạn nói 15/15 bất biến đạt. Chứng minh đi.

**Trả lời thật:** `git diff --stat` trên nhánh này là **`app.js` +3/−1 và `tests/app.test.js` +21**. **Không một dòng CSS nào bị sửa. Không một dòng `index.html` nào bị sửa.** Bốn tệp `docs/v9/` và 14 tệp `docs/v9-cg/` sạch. Đó là bằng chứng cơ học, không phải lời hứa.

Nhưng có **một chỗ ranh giới phải thú nhận**: bản sửa ở `app.js:1277` làm đổi **con số hiển thị trên màn Flashcard** từ "Thẻ 1/2.980 · Vòng 1/60" thành "Thẻ 1/3.000 · Vòng 1/30". Về mặt câu chữ của FP-8 (COUNTS), **số đếm hiển thị đã đổi**. Tôi cho rằng đó là **sửa lỗi đúng đắn**, không phải phá bảo toàn — vì 3.000 mới là con số mà `README.md:249` và màn giới thiệu vẫn luôn hứa. Nhưng tôi ghi ra đây để bạn có thể không đồng ý.

---

### Vòng 7 · Lăng kính Creative — "Nếu chỉ được giữ lại một tệp, giữ tệp nào?"

**Trả lời thật: `00_EXEC_BRIEF.md`.** Vì nó là tệp duy nhất bạn buộc phải đọc, và vì nó chứa hai thứ có giá trị thật của cả phiên này: **một lỗi P0 đã được tìm ra và sửa**, và **một PR đang mở mà merge vào sẽ làm hỏng sản phẩm**.

14 tệp còn lại là phần chứng minh. Nếu bạn không có thời gian, đọc `00_EXEC_BRIEF.md` rồi trả lời một dòng cho `08_PROPOSALS.md` §6 là đủ.

---

### Tổng kết tự phản biện

| Câu hỏi | Tôi hài lòng? |
|---|---|
| Có tìm ra gì thật không? | **Có** — 1 hồi quy P0 do chính tôi gây ra, 1 cái bẫy đang mở, 1 lỗi ẩn số trên điện thoại chưa ai thấy qua 4 vòng |
| Có trung thực về cái yếu không? | **Có** — 16 sai lầm của chính mình ghi ở `11_TRACE_LOG.md` §2, 8 mục chưa kiểm ghi ở §5 |
| Có tự mâu thuẫn không? | **Có, một phần** — vòng 1 ở trên. Tôi không giấu |
| Có chỗ nào còn nịnh không? | **Có thể** — vòng 4. Điểm Beauty/Layout chưa bao giờ được người ngoài kiểm chứng |
| Có giữ đúng lời "không đổi giao diện" không? | **Có, chứng minh được bằng `git diff`** — kèm một ngoại lệ đã thú nhận ở vòng 6 |
