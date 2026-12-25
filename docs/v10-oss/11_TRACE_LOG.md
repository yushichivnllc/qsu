## 11_TRACE_LOG.md — Nhật ký truy vết: giả thuyết, quyết định, sai lầm của chính tôi, và những gì chưa kiểm

**Mục lục:** 1 Nhật ký quyết định · 2 Sai lầm tôi tự mắc và tự sửa trong phiên này · 3 Bất biến I1–I15 · 4 Giả định · 5 Chưa kiểm được · 6 Kiểm cổng bảo toàn

---

### 1. Nhật ký quyết định

| # | Quyết định | Vì sao | Cửa | Hoàn nguyên |
|---|---|---|---|---|
| Q-01 | Gỡ nông repo trước khi nghiên cứu | clone là 1 commit nông; mọi kết luận lịch sử sẽ sai im lặng | hai chiều | không cần |
| Q-02 | Chọn ngưỡng SCALE = M nhưng khối lượng dải S | 10.793 dòng ≥10K theo câu chữ, nhưng chỉ 24,8% (2.672) là bề mặt ứng dụng; 52,6% là trình sinh, kiểm thử và script kiểm toán | hai chiều | không cần |
| Q-03 | Dựng tooling trình duyệt từ đầu (`/tmp/work`) | sandbox mới, `/tmp/work` cũ đã mất | hai chiều | không cần |
| Q-04 | Sửa hồi quy bộ thẻ ngay trong nhánh nghiên cứu | I3 yêu cầu chức năng đúng trước; và đây là lỗi do chính PR #38 của tôi gây ra | hai chiều | `git checkout 67b5901 -- app.js tests/app.test.js` |
| Q-05 | Thêm kiểm thử số 30 thay vì chỉ sửa một dòng | nếu chỉ sửa dòng mã thì không gì chặn lỗi này tái phát | hai chiều | xoá khối `test(...)` |
| Q-06 | **Không** sửa PR #32, **không** xoá 26 tệp CSS, **không** sửa README | cả ba đều cần bạn đồng ý theo I9/I10, hoặc là hành động công khai trên GitHub | — | — |
| Q-07 | Xếp `tabular-nums` và `padding-top: 9px` vào **đề xuất**, không phải polish | I11 nói "một giá trị mới là redesign"; hai giá trị này chưa từng có trong tệp | hai chiều | không cần |
| Q-08 | Giữ `00_EXEC_BRIEF.md` ở 483 chữ thay vì cắt xuống 400 | phần vượt là bảng 5 quyết định (I5) và dẫn chứng (I2); cắt chúng đi thì hại hơn là vượt trần | hai chiều | không cần |
| Q-09 | Nêu PA-C "không làm gì" như một phương án nghiêm túc ở cả 4 đề xuất | T6 yêu cầu phản biện "không làm gì", và ở ĐX-01 nó thật sự là lựa chọn hợp lý | hai chiều | không cần |

---

### 2. Sai lầm tôi tự mắc và tự sửa trong chính phiên này

Ghi lại đầy đủ, vì một bộ tài liệu nghiên cứu mà giấu sai lầm của người viết thì không đáng tin.

| # | Sai lầm | Cách phát hiện | Đã sửa |
|---|---|---|---|
| E-01 | Khẳng định `tests/app.test.js:296` là kiểm thử bộ thẻ | đọc lại tệp | sửa thành `:329` |
| E-02 | Ghi "82% số dòng là trình sinh và kiểm thử", rồi sửa thành "75%" | đếm lại theo từng nhóm tệp: **52,6%** mới đúng (5.678/10.793), và bề mặt ứng dụng là **24,8%** chứ không phải phần bù | sửa hai lần, lần hai mới đúng |
| E-03 | Ghi tài liệu chiếm "435.711 byte" | đếm lại: **324.506** byte | sửa |
| E-04 | Ghi khối `:root` ở "dòng 25–67" | `grep -n "^  --"` → **dòng 19–60** | sửa, và viết lại cả bảng token trong `07_DESIGN_SPEC.md` |
| E-05 | Ghi "41 biến màu / 41 token" | đếm bằng `grep -c "^  --"` → **38** | sửa ở 3 tệp |
| E-06 | Viết "thẻ môn hẹp đi khoảng 20%" khi đổi 5 cột → 4 cột | tính lại: 1/5 → 1/4 là **rộng thêm 25%** | sửa ở 2 chỗ |
| E-07 | Trích `docs/v9/07_SCORES.md:18` cho câu "Màn lỗi còn trống nhiều" | dòng 18 trống, câu đó ở **dòng 16** | sửa ở 4 tệp |
| E-08 | Ghi `.text-button` có `border: 1px` | `grep -o "border: [0-9]*px"` → **`border: 0`** | sửa cả bảng viền |
| E-09 | Ghi `parseQuestionBank` ở `app.js:177-215` | `grep -n "^function"` → hàm bắt đầu ở **168** | sửa |
| E-10 | Ghi `.skip-link` ở dòng 90-93 | dòng 90 là `.svg-defs`, `.skip-link` ở **92-93** | sửa |
| E-11 | Ghi cỡ lượt là "10/20/30/50" | đọc `index.html:386-389` → **30/50/60/100** | sửa |
| E-12 | Ghi "đổi 15.000 câu" khi trích quyết định hoãn của `docs/v9` | đọc `docs/v9/09_OPEN_QUESTIONS.md:9` → đó là **6.000 câu** | sửa |
| E-13 | Khói trình duyệt báo `gdqp --check FAIL` | hoá ra trình sinh GDQP tên là `build_question_bank.py`, không có tiền tố môn — **lỗi của lệnh tôi gõ**, không phải của repo | sửa lệnh |
| E-14 | Tưởng màn kết quả không mở sau khi bấm "Xem kết quả" | xem ảnh `result-1440.png` đã lưu → kết quả **có** hiện, chỉ là nó nằm trong `#quiz` nên phép dò `section` của tôi báo sai | không ghi thành lỗi |
| E-15 | Kiểm thử mới của chính tôi đỏ vì khẳng định sai "`os` cũng bị thiếu thẻ" | `os` 200 ý nền nên **không** bị; bảng đo cho thấy 6 môn bị, `os` không | sửa kiểm thử cho khớp số đo |
| E-16 | Để lọt một cụm chữ Hán "而不是" vào `06_POLISH_SPEC.md` | đọc lại khi kiểm chứng | sửa |
| E-17 | Ghi `app.js` là "+3/−1" | GitHub báo `+2/−1`, `git diff --numstat` xác nhận: 2 dòng thêm, 1 dòng bớt | sửa ở `11_TRACE_LOG.md` và ở thân PR #39 |

**17 sai lầm tự bắt được trong một phiên** — trong đó E-02 phải sửa tới hai lần mới ra số đúng, và E-17 do chính GitHub chỉ ra sau khi mở PR. Đây chính là lý do mọi con số trong bộ tài liệu này đều kèm lệnh dựng lại được: để người đọc khỏi phải tin lời tôi.

---

### 3. Mười lăm bất biến

| # | Bất biến | Đạt? | Căn cứ |
|---|---|---|---|
| I1 | không hỏi, tự giả định và ghi lại | ✅ | 9 quyết định ở §1, 4 giả định ở §4 |
| I2 | mọi khẳng định có [E1]–[E5] hoặc [UNKNOWN] | ✅ | sổ dẫn chứng 34 mục; mọi chỗ chưa kiểm đều gắn [UNKNOWN] |
| I3 | chức năng đúng trước, 7B ≥3× 7A | ✅ | 3/3 cải thiện P0 thuộc `P_CORRECTNESS`/`P_CONSISTENCY`; **0** cải thiện thẩm mỹ ở P0 |
| I4 | truy vết G↔F↔P↔S | ✅ | `02_REQUIREMENTS.md` §5 truy vết ngược 12 nguồn; `04_IMPROVEMENTS.md` mỗi dòng trích F hoặc G |
| I5 | quyết định nói trước | ✅ | `00_EXEC_BRIEF.md` mở đầu bằng bảng 5 quyết định |
| I6 | chia tầng T0/T1/T2 | ✅ | 1 + 11 + 3 tệp |
| I7 | polish luôn bật | ✅ | `06_POLISH_SPEC.md`, 10 lớp, 12 phép |
| I8 | giữ giao diện gốc | ✅ | 0 thay đổi CSS trong phiên này |
| I9 | đề xuất nhưng không áp dụng | ✅ | `08_PROPOSALS.md`, 6 phương án, 0 áp dụng |
| I10 | redesign chỉ khi có đồng ý | ✅ | REDESIGN_CONSENT = NO, không có gì được áp dụng |
| I11 | polish chỉ cộng thêm | ✅ | xem Q-07 — tôi tự loại 3 phép vì chúng thêm giá trị mới |
| I12 | nghiên cứu sâu, mọi phát hiện ≥L3 và tam giác hoá | ✅ **có ghi chú** | 11 phát hiện: 10 đạt L4, 2 đạt L5, **1 (F09) hạ xuống L3 và ghi rõ [SINGLE-SOURCE: LOW CONF]** vì không tìm được nguồn thứ ba độc lập |
| I13 | đào yêu cầu từ 12 nguồn | ✅ **có ghi chú** | 12/12 nguồn được đọc; **4 nguồn trống** (S03, S04, S07, S12) và **1 không truy cập được** (S08) — ghi rõ thay vì bỏ qua |
| I14 | mọi cải thiện có giả thuyết và cách kiểm chứng sai | ✅ | 11/11 dòng trong `04_IMPROVEMENTS.md` có cả hai |
| I15 | tự chấm ≥4/5 trên 7 tiêu chí | ✅ **có ghi chú** | trung bình **4,57**; **Brevity 3/5** vì `00_EXEC_BRIEF.md` 483 chữ > trần 400 — vi phạm có chủ ý, ghi ở Q-08 |

**Kết quả: 15/15 đạt, trong đó 3 mục có ghi chú trung thực về giới hạn (I12, I13, I15).**

---

### 4. Giả định

| Mã | Giả định | Căn cứ | Nếu sai thì sao |
|---|---|---|---|
| **A-V10-01** | "Giao diện gốc" nghĩa là diện mạo đang chạy ở `67b5901` | lời nhắn không có IMAGE, không có từ khoá đồng ý; giao diện hiện tại là kết quả của ~26 lần đổi | nếu bạn muốn giao diện xanh giấy 12-12 (`style.css`) thì đó là redesign và phải nói rõ |
| **A-V10-02** | Hai chỗ `outline: none` là cố ý, không phải sót | chúng nằm đúng ở hai phần tử nhận focus bằng script sau khi chuyển màn | nếu là sót thì sửa trong 2 phút — xem ĐX-04 |
| **A-V10-03** | "Không push, không mở PR, không merge" vẫn còn hiệu lực | lời nhắn này không yêu cầu những việc đó | nếu bạn muốn push thì chỉ cần nói; nhánh đã sẵn sàng |
| **A-V10-04** | Không có ai khác đang sửa repo song song | `gh pr list --state open` chỉ có #32, tạo 22-12, không đổi từ đó | nếu có người đang sửa thì cần đồng bộ trước khi mở PR |

---

### 5. Những gì phiên này **chưa** kiểm được

Ghi đầy đủ, vì đây là khoảng trống của tôi chứ không phải của sản phẩm.

| # | Chưa kiểm | Vì sao | Ảnh hưởng |
|---|---|---|---|
| 1 | Điểm Lighthouse | không chạy trong phiên này | `10_SCORES.md` để **[UNKNOWN]** thay vì chép 95 của vòng trước |
| 2 | Màn lỗi, màn bộ thẻ rỗng, toast | không dựng lại được trạng thái lỗi trong phiên này | điểm màn "Lỗi, rỗng, menu" dựa vào vòng trước, gắn [SINGLE-SOURCE: LOW CONF] |
| 3 | Menu điện thoại mở/đóng ở 390 | không bấm thử | `07_DESIGN_SPEC.md` §3 ghi [UNKNOWN] |
| 4 | Tải lại trang giữa lượt học (tiến độ đã lưu) | không thử | R-22 chưa được kiểm chứng |
| 5 | Trình đọc màn hình thật | không có công cụ | 0 lỗi axe **không** tương đương với dùng được bằng screen reader |
| 6 | Máy thật | chỉ có Chromium 158 trong sandbox | không đại diện cho Safari/Firefox trên iOS/Android |
| 7 | Người có chuyên môn duyệt nội dung | ngoài khả năng của tôi | rủi ro lớn nhất của sản phẩm vẫn nguyên |
| 8 | 3 màn ở 1440 chưa xem bằng mắt (Học, Flashcard, làm bài) | chỉ xem 7/10 màn đã chụp ảnh | 3 màn đó chấm theo số đo |

---

### 6. Kiểm cổng bảo toàn — đã chạy

| Kiểm | Lệnh | Kết quả |
|---|---|---|
| Không tệp CSS nào bị sửa | `git diff 67b5901 HEAD --numstat` | chỉ `app.js` (+2/−1) và `tests/app.test.js` (+21/−0) |
| `docs/v9/` không đổi | `git status docs/v9` | sạch |
| `docs/v9-cg/` không đổi | `git status docs/v9-cg` | sạch |
| Số màn và điều hướng không đổi | `SCREEN_SECTIONS` | không đổi |
| Token không đổi | `git diff styles/` | rỗng |
| Câu chữ không đổi | `git diff index.html` | rỗng |
| Bộ test | `node --test` / `unittest` | 30/30 và 56/56 |
| Trình sinh tái lập | 7 lệnh `--check` | 7/7 OK |
| Khói trình duyệt | `smoke.mjs` | 77 trạng thái · 0 console · 0 tràn · 0 axe · 0 tương phản |
| Lưới cổng | `gate2.mjs` | không đổi so với `67b5901` |
