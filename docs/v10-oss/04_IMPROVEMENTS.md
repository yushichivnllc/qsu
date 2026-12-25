## 04_IMPROVEMENTS.md — 11 cải thiện trên 4 trụ cột; 3 cái P0 đều có việc làm được ngay thứ Hai

**Mục lục:** 1 Cách tính điểm · 2 Bảng cải thiện · 3 Chi tiết P0 · 4 Phản biện "không làm gì" · 5 Cái tôi đề nghị **không** làm

Nguyên tắc xếp hạng: **chức năng đúng trước, rồi mới tới trải nghiệm và giao diện** (I3). Vì vậy 3 cải thiện P0 đều thuộc `P_CORRECTNESS` và `P_CONSISTENCY`, không có cải thiện thẩm mỹ nào ở P0.

---

### 1. Cách tính điểm, ghi rõ để bạn kiểm lại được

**RICE** = (Reach × Impact × Confidence) / Effort, với:

- **Reach** = số người dùng hoặc số tệp bị chạm, quy về thang 1–10 (10 = mọi người dùng, mọi màn).
- **Impact** = 3 (rất lớn) · 2 (lớn) · 1 (vừa) · 0,5 (nhỏ).
- **Confidence** = 1,0 (đã đo) · 0,8 (có bằng chứng gián tiếp) · 0,5 (phỏng đoán).
- **Effort** = số giờ, quy về 1 (dưới 15 phút) · 2 (dưới 1 giờ) · 4 (nửa ngày) · 8 (một ngày).

**ROI** = RICE × Compounding (1 · 10 · 100) × (BlastRad ÷ 5) × Door_penalty (một chiều 0,5 · hai chiều 1,0).

Compounding = 100 khi cải thiện **ngăn lỗi trong tương lai**, 10 khi cải thiện **tích luỹ theo thời gian**, 1 khi chỉ **đúng một lần**.

---

### 2. Bảng cải thiện

| ID | Trụ cột | Phát biểu | Bằng chứng | Giả thuyết | Cách kiểm chứng sai (falsifier) | RICE | Comp | BlastRad | Cửa | Hoàn nguyên (<5 phút) | ROI | Mức |
|---|---|---|---|---|---|---:|---:|---:|---|---|---:|---|
| **Imp-01** | P_CORRECTNESS | Truyền môn vào `buildDeck` ở đường đi trình duyệt | F01, `app.js:1275` | Bảy môn sẽ hiện đúng `Thẻ 1/3.000` và số vòng về như trước #38 | Bất kỳ môn nào hiện khác 3.000 trong trình duyệt | 4,5 | 100 | 1 | hai chiều | hoàn nguyên 1 dòng `app.js:1275`, `git checkout -- app.js` | **90,0** | **P0 · đã làm** |
| **Imp-02** | P_CORRECTNESS | Đóng PR #32 kèm lý do đã dựng lại được | F02, `evidence/v10/pr32-conflict.txt` | Đóng PR làm hết một cái bẫy, không đổi gì trong sản phẩm | Nếu sau khi đóng vẫn còn PR mở nào ghi tổng cứng | 6,0 | 10 | 1 | hai chiều | `gh pr reopen 32` | **12,0** | **P0** |
| **Imp-03** | P_CONSISTENCY | Thêm một kiểm thử canh **mọi con số mà giao diện hiển thị** khớp với nguồn tính ra nó | F01 + F03 + F10 cùng một họ lỗi | Kiểm thử như vậy sẽ đỏ trên cây mã `67b5901` chưa sửa, và xanh sau khi sửa | Nếu thêm kiểm thử mà nó **xanh** trên `67b5901` thì giả thuyết sai — tức là lỗi F01 không bắt được theo cách này | 5,4 | 100 | 1 | hai chiều | xoá 1 khối `test(...)` trong `tests/app.test.js` | **108,0** | **P0** |
| **Imp-04** | P_CONSISTENCY | Sửa `README.md:249` và 17 chỗ ghi tổng sai trong tài liệu | F03, F10 | Sau khi sửa, `grep -rn "15.000\|18.520\|21.520\|24.520" --include=*.md` chỉ còn trong chính tài liệu V10 này | Nếu còn ≥1 tệp `.md` ngoài `docs/v10-oss` chứa tổng sai | 3,6 | 10 | 2 | hai chiều | `git checkout -- README.md` và các tệp `.md` | **14,4** | **P1** |
| **Imp-05** | P_CAPABILITY | Thêm CI chạy 30 Node + 56 Python + 7 `--check` mỗi PR | F06; 19/6/2 workflow ở 3 repo bạn | CI sẽ chặn được đúng hồi quy F01 nếu nó xảy ra lần nữa | Cố tình hoàn nguyên `app.js:1275` trong một nhánh thử: CI **phải đỏ**. Nếu CI vẫn xanh thì CI vô dụng | 4,5 | 100 | 2 | hai chiều | xoá `.github/workflows/ci.yml` | **180,0** | **P1** |
| **Imp-06** | P_CONSISTENCY | Lập một `docs/SOURCE_OF_TRUTH.md` duy nhất, các bộ khác trỏ về đó | F04, F03 | Người mới đọc 1 tệp thay vì 62 sẽ không còn tin nhầm con số cũ | Hỏi một người ngoài: "tổng số câu là bao nhiêu?" — nếu họ trả lời sai thì tệp này chưa đủ rõ | 3,0 | 100 | 2 | hai chiều | xoá tệp mới | **60,0** | **P1** |
| **Imp-07** | P_CORRECTNESS | Xin một người có chuyên môn duyệt mỗi môn 30 câu mẫu | G-04, R-21, `README.md:253` | Sẽ phát hiện ít nhất 1 câu sai về mặt học thuật trong 30.520 câu | Nếu người duyệt nói 30/30 câu đúng về chuyên môn thì giả thuyết sai (và đó là tin tốt) | 4,0 | 100 | 1 | hai chiều | không có gì để hoàn nguyên — đây là việc đọc | **80,0** | **P1** |
| **Imp-08** | P_CLARITY | Ghi chú thích lý do cho 2 chỗ `outline: none` | `styles/…:89`, `:370` | Thêm chú thích không đổi hành vi, mà người sau thôi thắc mắc | Nếu sau khi thêm mà hành vi focus đổi thì tôi đã làm sai | 1,5 | 1 | 1 | hai chiều | hoàn nguyên 2 dòng CSS | **0,3** | **P2** |
| **Imp-09** | P_CAPABILITY | Xoá 26 tệp `.css` mồ côi | G-08, F05, `04_FEATURE_INVENTORY.md:37` | Xoá 210.471 byte không làm đổi bất kỳ màn nào | Chạy lại khói 77 trạng thái: nếu bất kỳ màn nào đổi ảnh thì giả thuyết sai | 2,0 | 1 | 3 | hai chiều | `git revert <commit>` hoặc `git checkout 67b5901 -- '*.css'` | **1,2** | **P2 · cần bạn đồng ý** |
| **Imp-10** | P_CLARITY | Màn Học: thêm mục lục chủ đề dính và nút "thu gọn" **dạng đề xuất, chưa áp dụng** | §4 `03_DIAGNOSIS.md`: 6,48 màn cuộn ở 390 px | Người học tới được ý thứ 10 nhanh hơn mà không cuộn 6 màn | Đo: số lần cuộn để tới ý cuối không giảm thì đề xuất này vô ích | 3,0 | 10 | **4** | hai chiều | hoàn nguyên khối CSS/HTML thêm vào | **24,0** | **P2 · PROPOSE, cần đồng ý** |
| **Imp-11** | P_CAPABILITY | Giấy phép cho repo | `license: null`, so với GPL-3.0/MPL-2.0/AGPL-3.0 ở 3 repo bạn | Có giấy phép thì người khác dùng lại được hợp pháp | Không kiểm chứng sai được bằng đo — đây là quyết định pháp lý, không phải giả thuyết | 2,0 | 100 | 2 | **một chiều về pháp lý** | gỡ tệp `LICENSE` được, nhưng ai đã dùng trong lúc đó thì không thu lại được | **40,0** | **P1 · cần bạn chọn loại** |
| **Imp-12** | P_CHARISMA | Không đề xuất gì | — | — | — | — | — | — | — | — | — | **xem §5** |

**Sắp theo ROI:** Imp-05 (180,0) · Imp-03 (108,0) · Imp-01 (90,0) · Imp-07 (80,0) · Imp-06 (60,0) · Imp-11 (40,0) · Imp-10 (24,0) · Imp-04 (14,4) · Imp-02 (12,0) · Imp-09 (1,2) · Imp-08 (0,3).

*Lưu ý về ROI cao của Imp-05 và Imp-03:* chúng cao vì Compounding = 100 (ngăn lỗi tương lai) và BlastRad = 1–2 (gần như không thể làm hỏng sản phẩm). Đó chính là lý do I3 nói chức năng đúng phải đi trước.

---

### 3. Chi tiết ba cải thiện P0

#### Imp-01 — Truyền môn vào `buildDeck` · **ĐÃ LÀM trên nhánh này**

| Mục | Nội dung |
|---|---|
| Phát biểu | Đường đi trình duyệt phải gọi `buildDeck(questions, DECK_SIZE, subjectId)` |
| Bằng chứng | `app.js:1274` cũ; đo 3 cây mã: 3.000 → 2.970/2.980/2.997 → 3.000 [E1 `evidence/v10/deck-regression.txt`] |
| Giả thuyết | Truyền môn vào thì cả bảy môn hiện `Thẻ 1/3.000` và số vòng về 30/7/15/30/30/30/30 |
| **Falsifier** | Bất kỳ môn nào hiện khác `Thẻ 1/3.000` trong trình duyệt sau khi sửa |
| Đã kiểm | **Đạt cả 7 môn** [E1 `evidence/v10/smoke-all-courses.json`] |
| BlastRad | 1 — một dòng, chỉ trong `prepareCards` |
| Cửa | hai chiều |
| Hoàn nguyên | `git checkout 67b5901 -- app.js` — dưới 1 phút |
| **Việc thứ Hai** | Xin bạn cho phép đưa lên `main`; tôi chưa push |

#### Imp-02 — Đóng PR #32

| Mục | Nội dung |
|---|---|
| Phát biểu | Đóng PR #32 với một bình luận dẫn `evidence/v10/pr32-conflict.txt` |
| Bằng chứng | PR tạo 22-12, +6/−1, 2 tệp [E3]; áp diff → `28 đạt / 1 hỏng`, tổng thành 18.520 [E1] |
| Giả thuyết | Đóng PR không đổi gì trong sản phẩm mà bỏ được một cái bẫy |
| **Falsifier** | Nếu sau khi đóng vẫn còn PR nào khác ghi tổng số câu cứng trong HTML |
| BlastRad | 1 — không chạm mã |
| Cửa | hai chiều |
| Hoàn nguyên | `gh pr reopen 32` — dưới 1 phút |
| **Việc thứ Hai** | `gh pr close 32 --comment "…"` — cần bạn đồng ý vì đây là hành động công khai trên GitHub |

#### Imp-03 — Một kiểm thử canh mọi con số hiển thị

| Mục | Nội dung |
|---|---|
| Phát biểu | Thêm kiểm thử: mỗi con số hiện trên giao diện phải bằng con số tính ra từ cấu hình, và kiểm thử phải **đọc chính chuỗi mà trình duyệt hiển thị**, không chỉ gọi hàm thuần |
| Bằng chứng | Cùng một họ lỗi cắn 3 lần: tổng cổng (PR #32 → #37/#38), bộ thẻ (F01), số kiểm thử trong README (F10) |
| Giả thuyết | Kiểm thử như vậy **đỏ** trên `67b5901` chưa sửa và **xanh** sau khi sửa |
| **Falsifier** | Nếu viết xong mà nó **xanh trên `67b5901` chưa sửa** thì cách tiếp cận này không bắt được lỗi — và khi đó phải nói thẳng là Imp-03 vô dụng |
| Đã kiểm | Một nửa: kiểm thử số 30 tôi thêm **đã đỏ** khi hoàn nguyên `app.js:1275` và **xanh** khi có bản sửa [E1]. Phần "đọc chuỗi hiển thị trong trình duyệt" chưa viết — **[UNKNOWN: chưa làm]** |
| BlastRad | 1 — chỉ thêm tệp kiểm thử |
| Cửa | hai chiều |
| Hoàn nguyên | xoá khối `test(...)` mới — dưới 1 phút |
| **Việc thứ Hai** | Viết nốt phần kiểm thử khói đọc `#cardPosition`, `#subjectGate` totals, và con số kiểm thử trong README |

---

### 4. Phản biện "không làm gì" (T6) — cho từng cải thiện P0/P1

| Cải thiện | Nếu không làm thì sao? | Phán quyết |
|---|---|---|
| Imp-01 | Người học thấy "Thẻ 1/2.970" trong khi màn giới thiệu ghi "3.000 flashcard" — sản phẩm tự mâu thuẫn trước mắt người dùng, ở 6/7 môn | **Không làm không được.** Đã làm. |
| Imp-02 | PR #32 nằm đó, một ngày nào đó có người bấm merge vì nó trông vô hại; hôm đó trang chủ hiện 18.520 và kiểm thử đỏ, đúng vào lúc ai đó đang vội | **Nên làm.** Chi phí 5 phút, rủi ro 0. |
| Imp-03 | Không làm thì họ lỗi này **sẽ** cắn lần thứ tư — nó đã cắn ba lần theo cùng một cơ chế | **Nên làm.** Đây là cải thiện có ROI thật sự cao nhất về dài hạn. |
| Imp-04 | Không làm thì 17 con số sai tiếp tục được người sau chép lại; đã có tiền lệ: `01_STYLE_AUDIT.md` chép 21.520, rồi `docs/v9` chép 24.520 | **Nên làm**, nhưng không gấp bằng P0. |
| Imp-05 | Không làm thì mỗi lỗi phải chờ có người tình cờ chạy test. Chính F01 đã lọt qua một lần "kiểm chứng" của tôi | **Nên làm.** 1 giờ đổi lấy lưới an toàn thường trực. |
| Imp-06 | Không làm thì thế hệ tài liệu thứ năm, thứ sáu tiếp tục ra đời. Chính yêu cầu V10 này là bằng chứng | **Nên làm**, và nên làm **trước khi** viết thêm bất kỳ bộ tài liệu nào. |
| Imp-07 | Không làm thì 30.520 câu chưa ai có chuyên môn chịu trách nhiệm. Đây là rủi ro **lớn nhất** của sản phẩm, không phải rủi ro kỹ thuật | **Nên làm, và chỉ bạn mới làm được.** |
| Imp-09 | Không làm thì 210 KB tệp chết nằm đó. Hại ít, nhưng mỗi lần ai đó tìm "tệp CSS nào đang chạy" lại tốn thời gian — chính tôi đã mất công đếm | Làm cũng được, không làm cũng sống được. **Vì vậy nó là P2.** |

**Phản biện mạnh nhất cho "không làm gì cả":** repo này đang chạy tốt, 0 lỗi, 0 vi phạm axe, người dùng không kêu ca. Mọi cải thiện trên đây đều phục vụ **người bảo trì**, không phải người dùng hôm nay. Nếu bạn định dừng dự án ở đây, thì Imp-01 là đủ, và phần còn lại là tuỳ chọn. Tôi ghi rõ điều này để bạn quyết, thay vì để tôi quyết hộ.

---

### 5. Cái tôi đề nghị **không** làm

| Không làm | Vì sao |
|---|---|
| Đổi bảng màu, phông chữ, hay thêm bo góc/đổ bóng | REDESIGN_CONSENT = NO. Hơn nữa "0 bo góc, 0 đổ bóng" là đặc trưng có chủ ý của phong cách poster, thêm vào là phá |
| Sửa màu chủ đạo `--c-lime` | Ngoài phạm vi polish; hue là PROPOSE-only |
| Tự ý áp dụng phương án bố cục cổng chọn môn | Cần bạn đồng ý — xem `08_PROPOSALS.md` |
| Sinh lại 5 ngân hàng đề cũ để hạ tỉ lệ đoán 59–65% | `docs/v9/09_OPEN_QUESTIONS.md:9` đã cân nhắc và **hoãn** ("Áp dụng S1, sinh lại 6.000 câu? — Không"); `docs/v9/12_CRITIQUE.md:23` giải thích: đổi câu mà chưa ai đọc là rủi ro lớn hơn. Tôi đồng ý với quyết định đó |
| Viết thêm một bộ tài liệu song song với `docs/v9/` và `docs/v9-cg/` | Chính là vấn đề F04. Bộ V10 này là bộ cuối cùng tôi đề nghị viết theo lối cũ; từ đây nên cập nhật tại chỗ (Imp-06) |
| Xoá `style.css` (giao diện gốc 12-12) | Nó là **lịch sử duy nhất còn lại** của diện mạo ban đầu. Nếu xoá 26 tệp `.css`, đề xuất **giữ lại `style.css`** hoặc chuyển vào `docs/history/` |
