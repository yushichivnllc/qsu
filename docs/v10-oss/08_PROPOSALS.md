## 08_PROPOSALS.md — Bốn khoảng trống, mỗi cái ba phương án; **không phương án nào được áp dụng**

**Mục lục:** 1 Cách đọc · 2 ĐX-01 lưới cổng · 3 ĐX-02 màn Học · 4 ĐX-03 nguồn sự thật · 5 ĐX-04 viền focus và các phép ranh giới · 6 Bảng tổng hợp để bạn quyết

**Trạng thái: PROPOSE. REDESIGN_CONSENT = NO.** Không có dòng mã nào trong tài liệu này đã được áp dụng. Mỗi phương án kèm: làm gì · được gì · mất gì · cỡ · cửa · hoàn nguyên · và **cần bạn đồng ý ở mức nào**.

---

### 1. Cách đọc

Mỗi phương án được gắn một mức đồng ý cần có:

| Mức | Nghĩa |
|---|---|
| **P** | polish — tôi tự làm được, không cần hỏi |
| **Đ** | đề xuất — cần bạn nói "đồng ý" cho đúng phương án đó |
| **R** | redesign — cần bạn dùng đúng từ khoá đồng ý ("làm lại UI", "đổi bố cục", "sắp xếp lại"…) |

---

### 2. ĐX-01 — Cổng chọn môn có ô trống

**Vấn đề, đo được.** Thêm môn thứ bảy làm lưới xấu đi ở dải 640–1024 px: từ `2/2/2` kín (0 ô trống) thành `2/2/2/1` (**1 ô trống**, cao thêm **332 px** ở 768 px). Ở 1280–1920 px thì **tốt lên**: từ `5/1` (4 ô trống) thành `5/2` (3 ô trống), chiều cao giữ nguyên 949 px. [E1 `evidence/v10/gate-grid-{before,after}.json`]

`docs/v9-cg/07_SCORES.md:9` đã ghi đúng vấn đề này từ trước: "Hàng hai trống 4/5 trên máy tính", và chấm Layout cổng **83/100** — dưới ngưỡng 85.

| | **PA-A · "Bốn cột ở máy tính"** | **PA-B · "Thẻ cuối chiếm hết hàng"** | **PA-C · "Không làm gì"** |
|---|---|---|---|
| Làm gì | Đổi `grid-template-columns` ở ≥1280 từ 5 cột sang **4 cột** → 7 thẻ thành `4/3`, còn 1 ô trống; ở 640–1024 giữ 2 cột | Cho thẻ môn cuối cùng chiếm trọn hàng lẻ ở 640–1024 (`grid-column: 1 / -1`) | Giữ nguyên hiện trạng |
| Được gì | Ô trống desktop 3 → 1; ở 2 cột vẫn còn 1 ô trống | Bỏ hẳn thẻ lẻ ở 640–1024; desktop giữ nguyên 3 ô trống | Không rủi ro, không tốn công |
| Mất gì | Thẻ môn **rộng thêm 25%** ở desktop (1/5 → 1/4 bề ngang); **đổi LAYOUT (FP-1)** | Thẻ cuối **to hơn hẳn** 6 thẻ kia — phá tính đều của FP-8; **đổi LAYOUT** | Ô trống còn đó, Layout cổng giữ 83 |
| Cỡ | ~15 phút, 1 khối `@media` | ~10 phút, 1 quy tắc | 0 |
| Cửa | hai chiều | hai chiều | — |
| Hoàn nguyên | xoá khối `@media` — 1 phút | xoá 1 dòng — 1 phút | — |
| Cần đồng ý | **R** ("đổi bố cục") | **R** ("đổi bố cục") | không cần |
| Tôi nghiêng về | **PA-A** | | |

**Vì sao tôi nghiêng về PA-A:** nó giải quyết đúng chỗ `docs/v9-cg/07_SCORES.md:9` đã phàn nàn, chỉ đổi một con số trong một truy vấn media, và giữ nguyên mọi thứ khác. **Nhưng nó vẫn là đổi bố cục, nên tôi không làm.**

**Phản biện cho PA-C ("không làm gì"):** 3 ô trống trên nền đen tuyền **không phải lỗi thị giác** — nền lưới `--grid-lines` vẫn chạy đều qua chỗ trống, nên nó đọc như "chỗ thở" chứ không như "thiếu". Và 640–1024 là dải ít người dùng hơn hẳn điện thoại và desktop. Nếu bạn định không cấp redesign consent, PA-C là lựa chọn hợp lý, không phải lựa chọn kém.

---

### 3. ĐX-02 — Màn Học quá tải

**Vấn đề, đo được.** Màn Học: **1.376 chữ, 6.390 ký tự, 11 tiêu đề, 19 phần tử tương tác**, cao **4,20 màn cuộn** ở 1440 và **6,48 màn** ở 390 px — gấp **6,8 lần** số chữ của màn Làm bài (207 chữ). [E1 `evidence/v10/cogload.json`]

| | **PA-A · "Mục lục dính"** | **PA-B · "Thu gọn từng ý"** | **PA-C · "Chia 10 ý thành 10 trang"** |
|---|---|---|---|
| Làm gì | Thêm một thanh mục lục 10 dòng dính ở đầu màn Học, nhảy tới từng `h2` | Mỗi ý (`h2` + đoạn) thành một `<details>` mở sẵn, người học tự thu gọn | Mỗi lần chỉ hiện 1 ý, có nút trước/sau |
| Được gì | Tới ý thứ 10 bằng 1 lần bấm thay vì cuộn 6 màn | Người học tự kiểm soát lượng chữ | Mỗi màn chỉ ~140 chữ, tải nhận thức thấp nhất |
| Mất gì | Thêm một khối vào DOM; chiếm ~120 px chiều cao khả dụng | Thêm 10 phần tử tương tác nữa (19 → 29) — **có thể làm tải nặng hơn** | **Phá FLOW (FP-6)**, phá thói quen "đọc một mạch để ôn", và cần trạng thái mới |
| Cỡ | ~1 giờ | ~45 phút | ~3 giờ |
| Cửa | hai chiều | hai chiều | **một chiều về thói quen người dùng** |
| Hoàn nguyên | gỡ khối mục lục — 5 phút | gỡ `<details>` — 5 phút | khó: người dùng đã quen |
| Cần đồng ý | **Đ** nếu chỉ thêm mục lục không dính; **R** nếu đổi LAYOUT | **R** (đổi cấu trúc bên trong màn) | **R** + cân nhắc kỹ |
| Tôi nghiêng về | **PA-A, bản không dính** | | |

**Vì sao tôi nghiêng về PA-A bản không dính:** nó thêm một danh sách liên kết neo ngay dưới `h1`, **không đổi vị trí** của bất kỳ phần tử nào đang có, không thêm trạng thái, và bỏ đi được trong 5 phút. Bản *không dính* là điểm mấu chốt: `position: sticky` đã từng gây lỗi khi chụp ảnh ở 390 px trong các vòng trước.

**Cảnh báo trung thực:** PA-B có phản ứng ngược. Tăng từ 19 lên 29 phần tử tương tác trên một màn đã nặng là đi ngược mục tiêu. Tôi nêu nó ra vì đề bài yêu cầu ≥2 phương án, chứ **tôi không khuyến nghị**.

---

### 4. ĐX-03 — Bốn thế hệ tài liệu, 17 con số sai, không có nguồn sự thật

**Vấn đề, đo được.** 62 tệp tài liệu quy trình (~55.400 chữ / 324.506 byte) so với 2.672 dòng mã ứng dụng; **17 chỗ** ghi 4 tổng số câu sai; tổng đúng **30.520 / 1.176** không có trong tệp `.md` nào; `README.md` tự mâu thuẫn trong 6 dòng. [E1]

| | **PA-A · "Một tệp sự thật"** | **PA-B · "Xoá tài liệu cũ"** | **PA-C · "Sửa tại chỗ, không thêm bộ mới"** |
|---|---|---|---|
| Làm gì | Tạo `docs/SOURCE_OF_TRUTH.md` chứa mọi con số; các tệp khác trỏ về đó bằng liên kết, không chép số nữa | Chuyển `audit/`, 23 tệp gốc, `docs/v9/`, `docs/v9-cg/` vào `docs/history/` và đánh dấu lỗi thời | Sửa 17 chỗ sai và `README.md:249` ngay tại chỗ; từ nay mỗi lần đổi số thì sửa tại chỗ |
| Được gì | Hết cảnh 4 giá trị cùng tồn tại; người mới biết tin đâu | Gọn gốc repo; 62 tệp còn 1 chỗ | Không thêm tệp nào, không di chuyển gì |
| Mất gì | Thêm 1 tệp (62 → 63); phải có người giữ nó | **Di chuyển 62 tệp là thay đổi lớn**; làm hỏng mọi liên kết cũ; và `docs/v9/` + `docs/v9-cg/` đang được yêu cầu giữ nguyên | Không giải quyết tận gốc: vẫn còn 4 thế hệ song song |
| Cỡ | ~1 giờ | ~2 giờ + sửa liên kết | ~30 phút |
| Cửa | hai chiều | **gần một chiều** (liên kết ngoài tới tệp cũ sẽ chết) | hai chiều |
| Hoàn nguyên | xoá 1 tệp | `git revert`, nhưng liên kết đã hỏng bên ngoài thì không | `git checkout` các tệp `.md` |
| Cần đồng ý | **Đ** | **Đ**, và **đụng vào phạm vi bạn đã khoá** (`docs/v9/` và `docs/v9-cg/` phải giữ nguyên) → tôi **không khuyến nghị** | **Đ** |
| Tôi nghiêng về | **PA-A + PA-C cùng lúc** | | |

**Lưu ý phạm vi quan trọng:** bạn đã yêu cầu `docs/v9/` không đổi và `docs/v9-cg/` không đổi ngoài script. PA-B **vi phạm yêu cầu đó**. Tôi nêu ra vì đề bài yêu cầu ≥2 phương án, và vì xoá bớt tài liệu cũ là ý tưởng hợp lý về mặt kỹ thuật — nhưng **nó mâu thuẫn với chỉ dẫn của bạn, nên tôi không làm và không khuyến nghị**.

**Đề nghị thật của tôi:** làm **PA-C trước** (sửa 17 chỗ sai, 30 phút, không thêm tệp nào), rồi **PA-A** (một tệp sự thật, và **bộ V10 này trỏ về đó** thay vì chép lại số). Và **đây là bộ tài liệu cuối cùng nên viết theo lối "mỗi vòng một bộ mới"**.

---

### 5. ĐX-04 — Viền focus và ba phép nằm ở ranh giới polish/redesign

| | **PA-A · "Chỉ ghi chú thích"** | **PA-B · "Bỏ hẳn `outline: none`"** | **PA-C · "Viền focus riêng, mảnh hơn"** |
|---|---|---|---|
| Làm gì | Thêm 2 dòng chú thích ở `styles/…:89` và `:370` giải thích vì sao bỏ viền focus ở `main` và `.result-panel` | Cho `main:focus` và `.result-panel:focus` hiện viền như mọi phần tử khác | Đặt `outline: 1px` cho riêng hai phần tử này |
| Được gì | Người sau thôi thắc mắc; **0 thay đổi hành vi** | Mọi phần tử nhận focus đều có dấu hiệu nhìn thấy — đúng WCAG 2.4.7 | Có dấu hiệu mà đỡ chói |
| Mất gì | Hai phần tử vẫn nhận focus mà không thấy gì | **Viền 3px tím sẽ hiện quanh toàn màn mỗi lần chuyển màn** — rất chói, và đó chính là lý do người ta đã tắt nó | `1px` là **giá trị mới** → redesign |
| Cỡ | 2 phút | 2 phút | 5 phút |
| Cửa | hai chiều | hai chiều | hai chiều |
| Cần đồng ý | **P** (chỉ thêm chú thích) | **Đ** | **R** (giá trị mới) |
| Tôi nghiêng về | **PA-A** | | |

**Ghi chú trung thực:** WCAG 2.4.7 (Focus Visible) yêu cầu mọi giao diện người dùng nhận focus đều có chỉ báo nhìn thấy được. `main` và `.result-panel` **vi phạm điều này về mặt câu chữ**. Nhưng chúng nhận focus **bằng script, không bằng Tab** — và tôi đã đo: **15/15 điểm dừng Tab ở cổng đều có viền 3px nhìn thấy**. Nên đây là vi phạm hình thức, không phải vi phạm trải nghiệm. PA-B "sửa" nó sẽ **làm trải nghiệm tệ đi**. Vì vậy tôi khuyến nghị PA-A và ghi nhận ngoại lệ này bằng văn bản.

**Ba phép ở ranh giới từ `06_POLISH_SPEC.md` — P-01, P-09, P-10** (`font-variant-numeric: tabular-nums` cho số liệu, và `padding-top: 9px` cho nút):

| | PA-A · Không làm | PA-B · Làm, và chấp nhận là giá trị mới |
|---|---|---|
| Được gì | Giữ đúng câu chữ I11; số liệu lớn vẫn nhảy bề ngang khi đổi từ 2.970 sang 3.000 | Số đứng yên khi tăng; chữ trong nút cân quang học hơn 1 px |
| Mất gì | Số nhảy nhẹ ở `#cardPosition` khi lật thẻ | `tabular-nums` và `9px` chưa từng có trong tệp → theo định nghĩa là redesign |
| Cần đồng ý | không cần | **Đ** (nhỏ, nhưng vẫn là giá trị mới) |
| Tôi nghiêng về | **PA-A cho `9px`** (lợi ích 1 px không đáng), **PA-B cho `tabular-nums`** (lợi ích thấy được, rủi ro 0) | |

---

### 6. Bảng tổng hợp để bạn quyết

| Mã | Vấn đề | Tôi nghiêng về | Mức đồng ý cần | Cỡ | Rủi ro nếu làm |
|---|---|---|---|---|---|
| ĐX-01 | Ô trống ở cổng | **PA-A** — 4 cột ở desktop | **R** — cần bạn nói "đổi bố cục" | 15 phút | thẻ môn rộng thêm 25% |
| ĐX-02 | Màn Học 6,48 màn cuộn | **PA-A bản không dính** — mục lục neo | **Đ** | 1 giờ | gần 0 |
| ĐX-03 | 62 tài liệu, 17 số sai | **PA-C rồi PA-A** — sửa tại chỗ, rồi một tệp sự thật | **Đ** | 1,5 giờ | gần 0 |
| ĐX-04 | Viền focus, 2 ngoại lệ | **PA-A** — chỉ chú thích | **P** | 2 phút | 0 |
| ĐX-05 | `tabular-nums` cho số liệu lớn | **PA-B** — làm | **Đ** | 10 phút | 0 |
| ĐX-06 | `padding-top: 9px` cho nút | **PA-A** — không làm | — | — | — |

**Bạn chỉ cần trả lời một dòng, ví dụ:** "ĐX-01 PA-A, ĐX-02 PA-A, ĐX-03 PA-C trước, ĐX-04 đồng ý, ĐX-05 đồng ý, ĐX-06 không" — và tôi làm đúng ngần đó, không hơn.

**Cho tới lúc bạn trả lời: không có gì trong tài liệu này được áp dụng.**
