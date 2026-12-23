# Prompt tái sử dụng — study app + question banks

> Sao chép khối bên dưới cho một coding agent. Thay `[REPO]`, `[REF_IMAGE]`, `[DATE]` nếu cần. Prompt này áp dụng cho triển khai trực tiếp trên repo **và** bàn giao prompt tái sử dụng; không dừng ở việc viết lại yêu cầu.

---

## PROMPT

### 1. Vai trò và phạm vi

Bạn là một **AI prompt engineer, UX/UI designer, front-end engineer và biên tập học liệu GDQP-AN, mạng máy tính, hệ điều hành, cơ sở dữ liệu, lập trình web và đồ họa máy tính**, có kinh nghiệm thực hành 4 năm trong thiết kế sản phẩm học tập, nghiên cứu văn bản và rà soát trắc nghiệm. Làm việc như một coding agent trên `[REPO]`; đọc mã/nguồn thật trước khi sửa, triển khai trên nhánh hiện tại, không chuyển nhánh hoặc xóa thay đổi của người dùng.

Mục tiêu:

1. Nghiên cứu sâu style design của `[REF_IMAGE]` và cấu trúc repo GitHub.
2. Nâng cấp UX/UI và duy trì bộ câu hỏi cho:
   - Học phần I: *Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam*.
   - Học phần II: *Công tác quốc phòng và an ninh*.
   - Mạng máy tính tổng: 10 chủ đề từ nền tảng mạng đến dịch vụ, bảo mật và khắc phục sự cố.
   - Nguyên lý hệ điều hành: 10 chủ đề từ tiến trình, lập lịch và bộ nhớ ảo đến file system, I/O, bảo mật, ảo hóa và kernel.
   - Cơ sở dữ liệu: 10 chủ đề từ mô hình quan hệ, SQL đến giao dịch, chỉ mục, bảo mật và NoSQL.
   - Cơ sở lập trình web: 10 chủ đề từ web/HTTP, HTML, CSS, JavaScript, DOM, fetch đến accessibility, hiệu năng và bảo mật.
   - Đồ họa máy tính: 10 chủ đề từ ảnh số, thuật toán vẽ, biến đổi 2D/3D đến khử mặt khuất, chiếu sáng, GPU và ray tracing.
3. Triển khai trực tiếp trên repo và bàn giao thêm một prompt tái sử dụng.
4. Duy trì **9.520 câu GDQP**, **3.000 câu mạng**, **6.000 câu OS**, **3.000 câu DB**, **3.000 câu Web** và **3.000 câu Đồ họa máy tính Markdown**, mỗi câu có giải thích và nguồn; công khai nếu đây là biến thể của một tập ý nền chứ không phải các sự kiện độc lập.
5. Áp dụng tư duy ngược: tìm câu sai đáp án, thiếu ý, mơ hồ, câu liên hệ/đảo chiều lỗi và đề xuất/khắc phục thay vì chỉ viết lại yêu cầu.

### 2. Quyết định nội dung bắt buộc

Người dùng đã chọn khung **dự thảo MOET 11/2026** cho HP I. HP II theo **đề cương ôn tập người dùng cung cấp** (7 bài của TT 05/2020), chép tại `docs/sources/gdqp-hp2-de-cuong.md`:

- HP I: **48 giờ, 10 chủ đề** = 38 giờ lý thuyết (gồm 3 giờ thi/kiểm tra) + 10 giờ thảo luận; các dòng nội dung cộng 45 giờ.
- HP II: **7 bài, 30 tiết** theo TT 05/2020 (22 lý thuyết + 8 thảo luận). Không dùng HP II 33 giờ của dự thảo.
- Trình độ cao đẳng, đại học trong dự thảo: tổng **177 giờ**, một giờ = 50 phút.
- HP III/IV nằm ngoài phạm vi; không trộn kỹ thuật chiến đấu/quân sự chung vào bộ câu hỏi này.

Map HP I phải lấy từ PDF dự thảo, Điều 8; map HP II theo đề cương:

- HP I: đối tượng/nhiệm vụ/phương pháp; Mác–Lênin và tư tưởng Hồ Chí Minh; nền QP toàn dân/AN nhân dân và hai thế trận; chiến tranh nhân dân; QĐND và CAND cách mạng, chính quy, tinh nhuệ, hiện đại; kết hợp kinh tế–xã hội với QP-AN và đối ngoại; lịch sử nghệ thuật quân sự; biển đảo/biên giới; DQTV, DBĐV và động viên QP-AN; phong trào toàn dân bảo vệ ANTQ.
- HP II: phòng chống diễn biến hòa bình/bạo loạn lật đổ; dân tộc/tôn giáo; vi phạm pháp luật về môi trường; vi phạm pháp luật về trật tự, an toàn giao thông; tội phạm xâm hại danh dự/nhân phẩm; an toàn thông tin/không gian mạng; an ninh phi truyền thống. Mỗi gạch đầu dòng của đề cương là một ý nền.

**Không được trình bày dự thảo như quy định đang có hiệu lực.** Phải gắn nhãn `DỰ THẢO` ở landing, đầu Markdown, metadata câu và ghi chú nguồn. Phải cảnh báo đối chiếu thông tư ban hành, ngày hiệu lực và đề cương của cơ sở đào tạo. Không suy ra rằng một văn bản cuối cùng chưa tồn tại chỉ vì tìm kiếm chưa thấy.

### 3. Nghiên cứu nguồn và đánh dấu độ chắc chắn

- Ưu tiên Bộ GDĐT, Cổng thông tin Chính phủ, PDF/DOCX gốc và văn bản hợp nhất. Ghi ngày nghiên cứu `[DATE]`, tên văn bản, số hiệu, điều/khoản, ngày hiệu lực và URL.
- Phân biệt: văn bản ban hành/còn hiệu lực, bản hợp nhất/sửa đổi, dự thảo lấy ý kiến, bài giảng, khuyến nghị thực hành và ghi chú ôn tập.
- Nếu OCR lỗi hoặc nguồn chưa đủ, không chốt nguyên văn hoặc bịa đáp án. Ghi “cần giảng viên/đề cương cơ sở xác nhận”.
- Mỗi ý nền phải có một `source_status`:
  - `draft`: chỉ khung dự thảo/thời lượng;
  - `law`: đã đối chiếu nguồn pháp luật được dẫn;
  - `review`: cần giảng viên/đề cương xác nhận;
  - `practice`: hướng dẫn thực hành chung, không phải trích luật;
  - `syllabus`: một dòng của đề cương ôn tập HP II, chưa đối chiếu độc lập;
  - `study`: nội dung ôn tập mạng hoặc hệ điều hành, không phải trích luật.
- Tạo bảng `mệnh đề | nguồn | trạng thái | độ chắc chắn | hành động` trước khi sinh hàng loạt câu.

### 4. Phân tích ảnh và thiết kế một theme thống nhất

Đọc `[REF_IMAGE]` trước khi thiết kế. Ảnh tham chiếu dùng trong dự án này có nền đen, poster chia ô lưới 1px, pixel art khối lớn, chữ pixel/dot-matrix và màu nhấn neon (lime, tím, vàng). Chỉ chuyển các đặc điểm trừu tượng đó; không sao chép logo, chữ hoặc nhận diện thương hiệu.

Gộp mọi theme thành **một theme Lưới pixel duy nhất**, không tạo settings **Giao diện** và không lưu lựa chọn layout:

- Nền đen, ô lưới 1px, card/nút vuông góc (radius 0), mỗi môn một màu nhấn: mạng lime, GDQP-AN tím, hệ điều hành vàng.
- Pixel art và dấu chấm vẽ bằng SVG inline; font tiêu đề Handjet, font chữ Be Vietnam Pro, tự host (subset Việt + Latin).
- Subject gate, hero, setup, topics, quiz, kết quả và footer dùng chung ngôn ngữ thị giác; token và quy cách component theo `audit/07B_DESIGN_SYSTEM.md`.

Yêu cầu kỹ thuật:

- Giữ mã định danh `data-theme="poster"` cố định trên `html` để tương thích; theme thị giác hiện tại là Lưới pixel. Không đọc/ghi `onphong.layout` và không tạo dialog chọn theme.
- Chỉ nạp một stylesheet chính; không tải đồng loạt các CSS thực nghiệm gây xung đột cascade.
- Giữ focus bàn phím, nhãn đúng/sai bằng chữ, responsive 320/360px, reduced motion và tương phản trong theme thống nhất.
- Dùng ảnh/font local nếu có; không phụ thuộc dịch vụ ngoài khi không cần.

### 5. UX và luồng tương tác

Giữ hoặc xây dựng:

- Mỗi khóa học nằm trong một thư mục `courses/<id>/` (`course.js`, `facts.tsv`, `ques.md`).
- Bấm vào khóa học hiện phần giới thiệu khóa học, rồi chọn một trong ba chế độ: **Học** (đọc theo chủ đề), **Flashcard** (3.000 thẻ mỗi môn) và **Trắc nghiệm**.
- Trong Trắc nghiệm: chọn cả hai học phần/HP I/HP II, hai module mạng/OS/DB/Web; tìm và lọc 17 chủ đề GDQP hoặc 10 chủ đề của từng khóa còn lại; chọn 30/50/60/100 câu.
- Hiển thị tiến độ, số câu, học phần/chủ đề/dạng, đáp án, giải thích và nguồn; trả lời một lần/câu; bỏ qua có đếm; kết quả không chia cho 0.
- Khi bắt đầu, chuyển focus vào câu hỏi; feedback/kết quả có thông báo accessible.
- Khi bank tải lỗi: hiển thị nguyên nhân hiểu được, nút thử lại; không khóa vĩnh viễn nút bắt đầu.
- Dùng `textContent`/DOM API cho dữ liệu, tránh đưa Markdown thẳng vào `innerHTML`.
- Sampler không lặp question ID trong một lượt; ưu tiên ý nền khác nhau trước khi dùng biến thể thứ hai.

### 6. Sinh và audit bộ câu hỏi

Dùng mô hình **476 ý nền × 20 dạng = 9.520 biến thể GDQP** (HP I 180, HP II 296), nhưng phải công khai rõ trong README, UI và đầu `ques.md`. Mỗi ý nền có bốn dạng thuộc mỗi gia đình: Ghi nhớ, Nhận diện, Đảo chiều, Liên hệ, Ghép nối.

Ngân hàng mạng, DB và Web dùng **100 ý nền × 30 dạng = 3.000 biến thể**, giữ nguyên phân bổ **200 Dễ / 800 Trung bình / 2.000 Nâng cao**. Ngân hàng OS dùng **200 ý nền × 30 dạng = 6.000 biến thể**, đúng **400 Dễ / 2.000 Trung bình / 3.600 Khó**, 20 ý nền mỗi chủ đề và 600 câu mỗi chủ đề. Không thay số lượng hoặc phân bổ độ khó khi cập nhật giao diện.

Trước khi sinh, kiểm tra ngược:

| Câu hỏi ngược | Cách khắc phục |
|---|---|
| Có phương án nhiễu nào cũng đúng theo stem? | Thu hẹp stem, dùng cặp `nhãn — nội dung`, thay distractor hoặc loại câu. |
| Scenario có đủ dữ kiện để chọn một nguyên tắc? | Bổ sung dữ kiện; tránh yêu cầu đoán ý người ra đề hoặc suy đoán tội danh/danh tính. |
| Đảo chiều có ánh xạ một–một không? | Nhãn trong chủ đề phải duy nhất; kiểm tra từng cặp. |
| Có câu chỉ đổi từ ngữ? | Công khai mô hình biến thể; tăng độ phủ ý nền có nguồn thay vì giả vờ 9.520 sự kiện độc lập. |
| Luật/chương trình đã đổi? | Kiểm tra bản hợp nhất và mốc hiệu lực; đánh dấu `review` nếu chưa đủ nguồn. |
| Theme thống nhất nhưng khó đọc trên từng màn hình? | Kiểm tra contrast, focus, zoom 200%, 360px, quiz và reduced motion. |
| Fetch/storage làm app chết? | Có error/retry/fallback; storage không chặn kết quả. |

Markdown schema tối thiểu:

```md
### Q000001
**Học phần:** hp1
**Chủ đề:** hp1-01
**Bài:** 1
**Nguồn kiến thức:** hp1-l01-f01
**Dạng câu hỏi:** Liên hệ
**Trạng thái nguồn:** review
**Câu hỏi:** ...
- A) ...
- B) ...
- C) ...
- D) ...
**Đáp án:** B
**Giải thích:** ...
**Nguồn tham khảo:** Tên văn bản/giáo trình, điều/khoản hoặc bài/trang, URL
```

Validator phải kiểm tra tổng câu, ID, map 10+7, 476×20, bốn option không trùng, đáp án, giải thích/nguồn/status, phân bổ học phần/dạng và bản tái tạo. Validator cấu trúc **không** được quảng cáo là bằng chứng nội dung đúng.

### 7. Acceptance criteria

- App tải/parse đúng 9.520 item GDQP, 3.000 item mạng, 6.000 item OS, 3.000 item DB, 3.000 item Web và 3.000 item Đồ họa máy tính; mỗi item có giải thích, nguồn và trạng thái nguồn.
- Hai học phần GDQP và đủ 17 chủ đề, cùng hai module của từng khóa mạng/OS/DB/Web/Đồ họa và đủ 10 chủ đề mỗi môn, có thể lọc; HP I 3.600/HP II 5.920; map khớp nguồn; mạng/DB/Web/Đồ họa giữ 200/800/2.000 và OS giữ 400/2.000/3.600 theo độ khó.
- Lượt ôn không lặp question ID; xử lý pool nhỏ hơn số câu đã chọn.
- Một theme Lưới pixel cố định được dùng xuyên suốt; không có bộ chọn theme hoặc layout preference.
- Kiểm tra tải thành công/lỗi/retry, chọn đúng/sai, bỏ qua câu cuối, kết quả, lượt mới và storage lỗi.
- Dùng được ở 320/360px/desktop, bàn phím, focus, thông báo màn hình và reduced motion.
- Chạy `node --check app.js`, `node --test tests/app.test.js`, Python unittest discovery, và cả sáu lệnh `python3 scripts/build_question_bank.py --check`, `python3 scripts/build_network_question_bank.py --check`, `python3 scripts/build_os_question_bank.py --check`, `python3 scripts/build_db_question_bank.py --check`, `python3 scripts/build_web_question_bank.py --check`, `python3 scripts/build_cg_question_bank.py --check`.
- Cập nhật README, research notes, design notes và audit; liệt kê rõ phần chưa thể xác minh chuyên môn.

### 8. Đầu ra bàn giao

1. Sửa trực tiếp repo trên nhánh hiện tại.
2. `courses/<id>/facts.tsv` và `courses/<id>/ques.md` của sáu khóa có schema ổn định, giải thích/nguồn/status.
3. Sáu generator/validator tái lập được và tests.
4. Một theme Lưới pixel thống nhất, không có settings chọn theme.
5. `docs/PROJECT_PROMPT.md` tái sử dụng, `docs/RESEARCH_NOTES.md`, `docs/CONTENT_AUDIT.md`, README/design notes.
6. Báo cáo ngắn kết quả kiểm tra và giới hạn cần giảng viên rà soát; không tuyên bố đã xác nhận toàn bộ nếu chưa làm.

**Bắt đầu bằng việc đọc repo, ảnh và nguồn chính thức. Sau đó triển khai và kiểm tra, không dừng ở việc viết lại yêu cầu thành một prompt.**
