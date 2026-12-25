## 03_DIAGNOSIS.md — 11 khoảng trống, màn Học là nơi nặng nhất, và 8 kiểu hỏng có thật

**Mục lục:** 1 Mười hai hạng mục · 2 Bảng khoảng trống · 3 Nielsen 10+5 · 4 Tải nhận thức từng màn · 5 Tám kiểu hỏng · 6 Điều đang tốt

Đo ngày 25-12-2026 trên `arena/fd3e9591-qsu`. Mọi con số là số đo trên trình duyệt hoặc trên tệp.

---

### 1. Mười hai hạng mục, mỗi hạng mục một kết luận

| # | Hạng mục | Kết luận | Bằng chứng |
|---|---|---|---|
| 1 | Đúng đắn chức năng | **Có lỗi P0 đã sửa**, còn 1 lỗi P0 về quy trình (PR #32) | F01, F02 |
| 2 | Kiểm thử | Mạnh về số lượng (86 test), **yếu về chủng loại**: không test nào canh con số giao diện hiển thị | F01 |
| 3 | Rõ ràng của mã | **Tốt** — 3,1% chú thích, chú thích nói *vì sao* chứ không nói *cái gì* | `app.js:1-2`, `:1274` |
| 4 | Nhất quán | **Kém ở tài liệu, tốt ở mã** — 17 con số sai, 4 thế hệ tài liệu | F03, F04 |
| 5 | Bảo toàn giao diện | **Đạt** — 15/15 bất biến còn nguyên | `06_POLISH_SPEC.md` |
| 6 | Thẩm mỹ | **Tốt và có chủ ý** — vuông tuyệt đối, phẳng tuyệt đối, 38 token | 0 `border-radius`, 0 `box-shadow` |
| 7 | Bố cục | **Tốt ở desktop, xấu đi ở 640–1024 px** sau khi thêm môn 07 | F07 |
| 8 | Trợ năng | **Tốt bất thường so với cỡ repo** — 0 lỗi axe, 0 lỗi tương phản, `forced-colors`, `reduced-motion`, sàn 44 px | §6 |
| 9 | Hiệu năng | Chưa đo lại lượt này — **[UNKNOWN: chưa chạy Lighthouse trong phiên này]** | — |
| 10 | Bảo mật | Bề mặt tấn công gần bằng 0: không máy chủ, không tài khoản, không dữ liệu người dùng rời máy | `localStorage` only |
| 11 | Vận hành | **Kém** — 0 CI, 0 release, 0 tag, 0 giấy phép | F06 |
| 12 | Nội dung | 30.520 câu, **chưa ai có chuyên môn duyệt** | R-21 [UNKNOWN] |

---

### 2. Bảng khoảng trống

| ID | Hạng mục | Khoảng trống | Bằng chứng | Mức | Độ sâu |
|---|---|---|---|---|---|
| G-01 | Đúng đắn | Bộ flashcard thiếu trên 6/7 môn so với số đã hứa | `app.js:1274`; đo 2.970/2.980/2.997 | **P0** | L5 |
| G-02 | Đúng đắn | PR #32 mở, merge vào là hỏng kiểm thử 22 và sai tổng trang chủ | `gh pr view 32`; 28 đạt / 1 hỏng | **P0** | L5 |
| G-03 | Vận hành | Không có CI; 86 kiểm thử chỉ chạy khi có người gõ | API `.github/workflows` → 404 | **P0** | L4 |
| G-04 | Nội dung | Không có giảng viên nào duyệt 30.520 câu | `README.md:253`; 0 issue | **P0** | L4 |
| G-05 | Nhất quán | 17 chỗ trong tài liệu ghi tổng số câu sai; tổng đúng không có trong `.md` nào | 17 vị trí / 12 tệp | **P1** | L4 |
| G-06 | Nhất quán | `README.md` tự mâu thuẫn trong 6 dòng về số kiểm thử | `:249` vs `:255` | **P1** | L4 |
| G-07 | Quy trình | 62 tài liệu quy trình / 55.400 chữ so với 2.672 dòng mã; mỗi thế hệ ghi thế hệ trước là cũ | kiểm kê tệp; `133e2da`, `a538197` | **P1** | L4 |
| G-08 | Bảo toàn | 26 tệp `.css` mồ côi, 210.471 byte, 0 tham chiếu | `ls *.css`; `index.html:14` | **P2** | L4 |
| G-09 | Bố cục | Dải 640–1024 px từ lưới kín 3×2 thành 4 hàng có 1 thẻ lẻ, cao thêm 332 px ở 768 | đo 12 bề rộng, 2 cây mã | **P2** | L4 |
| G-10 | Năng lực | `ques.md` chiếm 78,2% byte được theo dõi; `gdqp/ques.md` 12,5 MB | `git ls-files \| xargs wc -c` | **P2** | L4 |
| G-11 | Đúng đắn | Cổng **không hiện đủ tổng số** dưới 900 px; ở máy thấp (≤599 rộng **và** ≤700 cao) ẩn **cả ô thống kê**, người dùng không thấy con số nào | `styles/…:537`, `:648-651`, đo 11 khung nhìn | **P1** | L4 |

**11 khoảng trống — vượt dải S (8–10) đúng một mục, và tôi giữ mục thứ 11 vì nó là lỗi đúng đắn đo được.** 4 P0, 4 P1, 3 P2.

---

### 3. Nielsen 10+5, chấm trên bằng chứng

Thang 0–5. Chỉ chấm điều đo được hoặc đếm được; chỗ nào là ý kiến thì ghi rõ.

| # | Nguyên tắc | Điểm | Căn cứ |
|---|---|---:|---|
| 1 | Nhìn thấy trạng thái hệ thống | 5 | 6 vùng `role="status"`, 1 `role="alert"`; `#trackFill`, `#deckFill`, `#cardPosition` "Thẻ 1/3.000" |
| 2 | Khớp với thế giới thực | 5 | toàn bộ tiếng Việt, `lang="vi"`, thuật ngữ đúng chuyên ngành |
| 3 | Người dùng tự do và kiểm soát | 5 | nút quay lại ở mọi màn, `popstate`, Escape đóng menu, "Cài đặt lượt" |
| 4 | Nhất quán và chuẩn | 4 | 38 token, sàn 44 px, focus 3 px — **trừ** 2 chỗ `outline: none` không chú thích lý do |
| 5 | Phòng lỗi | 4 | `validateBank` chặn đề hỏng; `--check` chặn lệch — **nhưng** không gì chặn được con số hiển thị sai (F01) |
| 6 | Nhận ra hơn là nhớ | 5 | 7 thẻ môn hiện sẵn số câu và số ý; không có menu ẩn nào ngoài màn hình |
| 7 | Linh hoạt và hiệu quả | 5 | phím 1–4/a–d, 1/2 và Space ở Flashcard, ←/→, "Ôn lại 25 câu sai/bỏ qua" |
| 8 | Thẩm mỹ và tối giản | 4 | 0 bo góc, 0 đổ bóng là nhất quán; **trừ** màn Học 6.390 ký tự một mạch |
| 9 | Giúp nhận biết và sửa lỗi | 4 | thông báo lỗi nói rõ phải làm gì; **trừ** màn lỗi còn trống (đã ghi từ `docs/v9/07_SCORES.md`) |
| 10 | Trợ giúp và tài liệu | 3 | không có hướng dẫn trong ứng dụng; phải đọc README hoặc tự hiểu |
| 11 | **(+5) Trợ năng** | 5 | 0 lỗi axe trên 30 trạng thái, 0 lỗi tương phản, `forced-colors`, `reduced-motion`, sàn 44×102 |
| 12 | **(+5) Riêng tư** | 5 | không gửi gì đi đâu; mọi tiến độ nằm trong `localStorage` |
| 13 | **(+5) Hiệu năng cảm nhận** | 4 | không build, chạy tức thì; **trừ** `ques.md` lớn tải lần đầu — **[UNKNOWN: chưa đo Lighthouse]** |
| 14 | **(+5) Nội dung đáng tin** | 2 | **30.520 câu chưa ai có chuyên môn duyệt**; tỉ lệ đoán đúng bằng thuật toán chỉ nhìn chữ: oss 21,7% (`README.md:164`), đồ hoạ 31,5%, năm môn cũ 59–65% (`docs/v9-cg/07_SCORES.md:27`) |
| 15 | **(+5) Bảo toàn khi cải tiến** | 5 | 15/15 bất biến còn nguyên qua 4 lần thêm môn và 2 lần polish |

**Trung bình: 4,33 / 5.** Thấp nhất là **nội dung đáng tin (2)** — đúng như `docs/v9/07_SCORES.md` đã cảnh báo từ trước, và nó vẫn chưa được giải quyết.

---

### 4. Tải nhận thức từng màn (đo thật)

Đo bằng cách đếm phần tử tương tác, chữ, ký tự, tiêu đề và số màn phải cuộn. Môn `oss`, ngày 25-12-2026. [E1 `evidence/v10/cogload.json`]

| Màn | Tương tác | Chữ | Ký tự | Tiêu đề | Cuộn @1440 | Cuộn @390 |
|---|---:|---:|---:|---:|---:|---:|
| Chọn môn | 7 | 252 | 1.052 | 1 | 1,81 màn | 1,96 màn |
| Giới thiệu | 14 | 447 | 2.027 | 6 | 2,11 màn | 3,72 màn |
| **Học** | **19** | **1.376** | **6.390** | **11** | **4,20 màn** | **6,48 màn** |
| Flashcard | 11 | 284 | 1.180 | 1 | 1,43 màn | 1,51 màn |
| Tạo lượt | 21 | 183 | 742 | 2 | 1,33 màn | 2,17 màn |
| Làm bài | 7 | 207 | 875 | 2 | 1,00 màn | 1,35 màn |

**Đọc bảng này:**

```mermaid
flowchart LR
  G["Chọn môn<br/>1,8 màn cuộn · 7 nút"] --> C["Giới thiệu<br/>2,1 màn · 14 nút"]
  C --> S["Học<br/>4,2–6,5 màn · 1.376 chữ<br/>⚠ quá tải"]
  C --> F["Flashcard<br/>1,4 màn · 284 chữ · nhẹ"]
  C --> P["Tạo lượt<br/>1,3 màn · 21 nút · nhiều lựa chọn"]
  P --> Q["Làm bài<br/>1,0 màn · 207 chữ · gọn"]
  Q --> R["Kết quả<br/>cuộn dài, danh sách câu sai"]
```

1. **Màn Học là điểm nóng tải nhận thức rõ rệt**: 1.376 chữ và 6.390 ký tự trong một mạch, 11 tiêu đề, cao **6,48 màn điện thoại**. Đây là nơi duy nhất trong ứng dụng vượt xa các màn còn lại — gấp **6,8 lần** số chữ của màn Làm bài.
2. **Màn Tạo lượt có 21 phần tử tương tác** — nhiều nhất ứng dụng — nhưng chỉ 183 chữ, nên tải là *tải quyết định* chứ không phải tải đọc.
3. **Màn Làm bài là màn gọn nhất** (7 nút, 207 chữ, vừa đúng 1 màn hình desktop) — đúng như một màn làm bài phải thế.
4. Màn Giới thiệu ở 390 px cao **3,72 màn**, tức người dùng điện thoại phải cuộn gần bốn màn chỉ để đọc giới thiệu trước khi chọn chế độ.

---

### 5. Tám kiểu hỏng có thật

| # | Kiểu hỏng |触发 (điều kiện) | Hậu quả | Đã có | Còn thiếu |
|---|---|---|---|---|---|
| FM-1 | Gọi hàm dùng chung thiếu đối số mặc định | thêm tham số mới vào hàm có sẵn | sản phẩm sai trong khi kiểm thử xanh (F01) | kiểm thử hàm thuần | **kiểm thử đọc con số giao diện hiển thị** |
| FM-2 | Hai nguồn sự thật cho cùng một con số | tổng cổng ghi cứng trong HTML, đồng thời suy ra được từ `SUBJECTS` | lệch nhau, trang chủ nói dối (F03) | kiểm thử suy tổng (`tests/app.test.js:306`) | vẫn còn **17 bản sao con số trong tài liệu** |
| FM-3 | Tài liệu sinh song song thay vì cập nhật | mỗi vòng nghiên cứu viết bộ mới | 4 thế hệ, mâu thuẫn, không biết tin đâu (F04) | — | **một tệp sự thật duy nhất** |
| FM-4 | PR đúng lúc viết, sai lúc merge | repo đổi nhanh (7 môn trong 13 ngày) | merge vào là hỏng (F02) | — | **rà PR mở theo tuổi** |
| FM-5 | Giao diện thử nghiệm để lại trong repo | 38 commit đổi giao diện | 26 tệp chết, 210 KB gây nhiễu (F05, G-08) | `04_FEATURE_INVENTORY.md:37` từng ghi KILL | chưa ai xoá |
| FM-6 | Nội dung sinh hàng loạt không người duyệt | 30.520 câu sinh bằng script | đúng/sai học thuật chưa ai chịu trách nhiệm (G-04) | kiểm thử cấu trúc, kiểm thử đoán | **người có chuyên môn** |
| FM-7 | Cải thiện làm hỏng dải bề rộng khác | thêm môn thứ bảy | 640–1024 px xấu đi (G-09) | đo ở 12 bề rộng | chưa có ngưỡng "không được xấu đi" |
| FM-8 | Không có lưới an toàn tự động | 0 CI | mọi lỗi trên đều phải chờ có người tình cờ phát hiện | 86 kiểm thử chạy tay | **CI** |

**FM-1 và FM-2 là cùng một họ**, và nó đã cắn **ba lần** trong repo này: tổng cổng (PR #32), bộ thẻ (F01), số kiểm thử trong README (F10). Đây là kiểu hỏng đặc trưng của repo, không phải sự cố lẻ.

---

### 6. Điều đang tốt — và không nên bị làm hỏng

| Điều tốt | Số đo | Vì sao đáng giữ |
|---|---|---|
| Trợ năng | 0 axe / 30 trạng thái, 0 tương phản / 30 trạng thái, sàn nhỏ nhất 44×102 px, focus 3 px thấy ở cả 15 điểm dừng tab | tốt hơn phần lớn repo lớn hơn nhiều |
| Hệ token | 38 biến, khối `:root` gọn ở dòng 18–60 | một nguồn sự thật cho màu, chữ, nhịp, chuyển động |
| Chuyển động | `--dur: 120ms`, `--dur-slow: 240ms`, `--ease: cubic-bezier(.2,0,0,1)`, và `prefers-reduced-motion: reduce` tắt sạch | có hệ, không tuỳ tiện |
| Tương phản màu theo môn | `#f472b6` 7,93:1 trên nền trang | trên cả ngưỡng AAA |
| Chú thích mã | 48 dòng, giải thích *vì sao* — ví dụ `app.js:1275`, `app.js:1210` | người sau đọc được |
| Kiểm thử nội dung | 56 Python test canh cả tỉ lệ đoán theo độ dài và theo chữ chung | nghiêm ngặt hơn mức thường thấy |
| Chạy không cần gì | mở `index.html` là chạy, không build, không phụ thuộc, không máy chủ | lợi thế thật so với 3 repo bạn |
| Trung thực trong tài liệu cũ | `docs/v9/07_SCORES.md` tự ghi "cùng một tác nhân vừa sửa vừa chấm" và chấm `[LOW]` | thói quen tốt, nên giữ |
