# Ghi chú nghiên cứu — Ôn Phòng / GDQP-AN

**Mốc nghiên cứu:** 18/12/2026 (UTC). Tài liệu này ghi lại những gì nguồn đã đọc hỗ trợ; không phải ý kiến pháp lý và không thay đề cương của cơ sở đào tạo.

## 1. Ảnh tham chiếu và hướng thị giác

Ảnh tham chiếu mới nhất dùng nền trắng với lưới navy, checkerboard navy–trắng, typography navy đậm và minh họa nét mực retro. Chỉ các đặc điểm trừu tượng được chuyển sang sản phẩm: bảng màu navy–trắng, lưới giấy, viền in cứng và minh họa tay vẽ local.

Không sao chép logo, chữ hoặc nhận diện thương hiệu của ảnh tham chiếu. Bộ ảnh local `assets/poster-hero-diner.jpg`, `assets/poster-network-diner.jpg`, `assets/poster-network-wide-diner.jpg`, `assets/poster-gdqp-wide-diner.jpg` và `assets/poster-os.svg` được tạo riêng cho dự án, không phải asset lấy từ ảnh. Không tải font/ảnh ngoài lúc runtime. Sản phẩm dùng **một theme Navy Diner thống nhất**:

- Nền trắng với lưới navy và checkerboard, chữ navy lớn, card/viền in cứng.
- Ảnh rộng cho card/module, ảnh riêng cho hero; CTA và quiz giữ bố cục quen thuộc, hero chuyển một cột ở tablet khi cần.
- Cùng một theme được dùng cho subject gate, hero, setup, topics, quiz, kết quả và footer; không có bộ chọn theme hoặc layout preference.

`index.html` chỉ nạp `styles/sky-study-poster.css`. Các CSS thực nghiệm ở root không được nạp đồng thời.

## 2. Kết quả đối chiếu repo trước/sau

Trước thay đổi, app là static HTML/CSS/JS, map cũ có 18 bài (HP I 11 bài, HP II 7 bài), 300 ý nền × 20 biến thể, và settings chỉ đổi ba palette. Generator dùng nguồn TT05/2020 và có một số câu dẫn Luật An ninh mạng 2018.

Sau thay đổi:

- Map là **10 chủ đề HP I + 7 chủ đề HP II**, đúng bảng Điều 8 của dự thảo.
- `src/facts.tsv` có 300 dòng nguồn, 7 cột, gồm reference và `source_status`.
- `src/ques.md` được sinh lại: 6.000 biến thể, 300 nhóm × 20, HP I 3.600/HP II 2.400.
- Parser của app kiểm tra đủ 17 chủ đề, trạng thái nguồn, bốn lựa chọn và phân bổ câu.
- `data-theme="poster"` được giữ cố định; không đọc/ghi `onphong.layout` và không có settings chọn theme.
- Câu liên hệ dùng cặp `nhãn — nội dung` để giảm trường hợp nhiều nguyên tắc đúng cùng lúc; validator kiểm tra định dạng này.

## 3. Nguồn chương trình được chọn

### 3.1 Dự thảo MOET 11/2026 — DỰ THẢO, chưa phải quy định hiệu lực

- Landing lấy ý kiến: <https://moet.gov.vn/tin-tuc/tin-tong-hop2/bo-gddt-lay-y-kien-du-thao-chuong-trinh-gdqpan.html?menuId=Article.News>
- PDF dự thảo đã đọc bảng Điều 8: <https://moet.gov.vn/upload/2007219/20261126/Du_thao_TT_Chuong_trinh_20.11_8ccaf.pdf>
- DOCX thuyết minh (nguồn bổ sung, chưa dùng để khẳng định đã đọc toàn văn): <https://moet.gov.vn/upload/2007219/20261126/Ban-thuyet-minh-Du-thao-Thong-tu-Chuong-trinh-GDQPAN_e46d8.docx>

Kết luận từ PDF dự thảo, đã đối chiếu các chunk Điều 2–8:

- Trình độ cao đẳng, đại học: **177 giờ**, bốn học phần; một giờ = **50 phút**.
- HP I: **48 giờ** = 38 giờ lý thuyết (gồm 3 giờ thi/kiểm tra) + 10 giờ thảo luận; 10 nội dung.
- HP II: **33 giờ** = 25 giờ lý thuyết (gồm 3 giờ thi/kiểm tra) + 8 giờ thảo luận; 7 nội dung.
- Trong bảng Điều 8, cột Lý thuyết của dòng **Cộng** đã bao gồm 3 giờ thi/kiểm tra. Không cộng thêm 3 giờ lần nữa; các dòng chủ đề nội dung lần lượt cộng 45 giờ và 30 giờ.
- Điều khoản chuyển tiếp của dự thảo nêu sẽ thay thế TT05/2020 khi thông tư có hiệu lực; ngày hiệu lực trong dự thảo còn để trống/dự kiến 2027. Không được suy ra văn bản đã có hiệu lực.
- Tìm kiếm đến mốc nghiên cứu chưa xác nhận được thông tư chính thức thay thế. Đây **không phải bằng chứng tuyệt đối** rằng văn bản chưa tồn tại; cần kiểm tra lại trước khi xuất bản chính thức.

### 3.2 Map 10+7 dùng trong app

| HP | Mục | Nội dung theo dự thảo | Giờ nội dung* | Ý nền | Biến thể |
|---|---:|---|---:|---:|---:|
| I | 1 | Đối tượng, nhiệm vụ, phương pháp nghiên cứu môn học | 2 | 19 | 380 |
| I | 2 | Quan điểm cơ bản của chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội và bảo vệ Tổ quốc | 5 | 17 | 340 |
| I | 3 | Xây dựng nền quốc phòng toàn dân, nền an ninh nhân dân, thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa | 6 | 25 | 500 |
| I | 4 | Chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa | 5 | 17 | 340 |
| I | 5 | Xây dựng Quân đội nhân dân Việt Nam và Công an nhân dân cách mạng, chính quy, tinh nhuệ, hiện đại | 4 | 15 | 300 |
| I | 6 | Kết hợp phát triển kinh tế – xã hội với tăng cường quốc phòng, an ninh và đối ngoại | 4 | 17 | 340 |
| I | 7 | Những vấn đề cơ bản về lịch sử nghệ thuật quân sự Việt Nam | 6 | 16 | 320 |
| I | 8 | Xây dựng và bảo vệ chủ quyền biển, đảo, biên giới quốc gia trong tình hình mới | 5 | 16 | 320 |
| I | 9 | Xây dựng lực lượng dân quân tự vệ, lực lượng dự bị động viên và động viên quốc phòng, an ninh | 4 | 16 | 320 |
| I | 10 | Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc | 4 | 22 | 440 |
| II | 1 | Phòng, chống chiến lược “diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với cách mạng Việt Nam | 6 | 18 | 360 |
| II | 2 | Đấu tranh phòng, chống các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam | 4 | 17 | 340 |
| II | 3 | Một số nội dung cơ bản của Luật Phòng thủ dân sự và kỹ năng thiết yếu trước các tình huống khẩn cấp | 4 | 18 | 360 |
| II | 4 | Xây dựng tiềm lực chính trị, tinh thần, kinh tế – xã hội trong khu vực phòng thủ địa phương | 4 | 16 | 320 |
| II | 5 | Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác | 4 | 17 | 340 |
| II | 6 | An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng | 4 | 17 | 340 |
| II | 7 | An ninh phi truyền thống và các mối đe dọa an ninh phi truyền thống ở Việt Nam | 4 | 17 | 340 |

\* Các dòng chủ đề nội dung cộng HP I 45 giờ, HP II 30 giờ. Dòng **Cộng** của bảng đã đưa 3 giờ thi/kiểm tra vào cột Lý thuyết: HP I 38 lý thuyết (gồm 3 giờ thi) + 10 thảo luận = 48; HP II 25 lý thuyết (gồm 3 giờ thi) + 8 thảo luận = 33. HP III/IV nằm ngoài phạm vi được yêu cầu và không xuất hiện trong map app.

## 4. Nguồn pháp luật đã đọc

### 4.1 Luật An ninh mạng 116/2025/QH15

- Trang metadata Chính phủ: <https://vanban.chinhphu.vn/?classid=1&docid=216499&orggroupid=1&pageid=27160>
- PDF: <https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat116-2025.pdf>
- Metadata đã xác nhận: ban hành 10/12/2025, hiệu lực 01/07/2026, người ký Trần Thanh Mẫn.
- Đã đọc các phần Điều 2, Điều 7–10 và các phần liên quan; OCR của PDF có lỗi, nên chỉ dùng các đoạn đã đối chiếu được. Không dùng các đoạn OCR mơ hồ về lưu trữ/chi nhánh để chốt câu chữ.
- Các ý nền mới ở `hp2-06` dẫn khoản 1–6 Điều 2, khoản 1 điểm c và khoản 2 điểm g Điều 7, Điều 8–10. Câu về email/mật khẩu/OTP được gắn `practice`, không giả vờ là trích luật.

### 4.2 VBHN 132/2026/VBHN-LQ-VPQH — Luật Phòng thủ dân sự

- Landing: <https://vanban.chinhphu.vn/?docid=219574&pageid=27160>
- PDF hợp nhất: <https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/9/132-vbhn-vpqh.signed.pdf>
- Landing xác nhận ngày 18/09/2026, cơ quan Văn phòng Quốc hội, người ký Lê Quang Mạnh. Bản hợp nhất gồm Luật 18/2023/QH15 và các luật sửa đổi 98/2025, 116/2025, 145/2025, 14/2026.
- Đã đọc các điều liên quan: Điều 1–3 (phạm vi, định nghĩa, nguyên tắc), Điều 6–7 (thông tin, cấp độ), Điều 10 (hành vi bị nghiêm cấm), Điều 12 (kế hoạch), Điều 18–20 (biện pháp, chuẩn bị, thẩm quyền), Điều 32–36 (chỉ đạo, lực lượng, quyền/nghĩa vụ).
- Lưu ý footnote tại Điều 23: cụm “an toàn thông tin,” bị bãi bỏ theo khoản 15 Điều 43 Luật 116/2025 từ 01/07/2026, để lại biện pháp bảo đảm an ninh mạng. Không trích cụm cũ khi viết câu.

### 4.3 Các nguồn khác

TT05/2020, Hiến pháp 2013, Luật An ninh quốc gia 2004, Luật Biển Việt Nam 2012, UNCLOS 1982, Luật Dân quân tự vệ 2019, Luật Lực lượng dự bị động viên 2019, Luật Tín ngưỡng, tôn giáo 2016, Bộ luật Hình sự 2015 và các luật giao thông/môi trường cũ vẫn được nhắc trong reference của một số ý nền **chỉ để đối chiếu**, không được coi là đã kiểm tra trạng thái hiệu lực. Những ý nền này mang `review`; cần bản hợp nhất và đề cương trước khi dùng làm đáp án chính thức.

## 5. Bảng kiểm tra độ chắc chắn

| Mệnh đề | Nguồn | Trạng thái | Độ chắc chắn | Hành động |
|---|---|---|---|---|
| HP I 48 giờ, 10 chủ đề; HP II 33 giờ, 7 chủ đề | PDF dự thảo MOET, Điều 8 | `draft` | Cao với nội dung dự thảo; thấp nếu dùng như quy định hiệu lực | Giữ nhãn dự thảo; kiểm tra thông tư cuối |
| 177 giờ, một giờ = 50 phút | PDF + thuyết minh dự thảo | `draft` | Cao với dự thảo | Không trình bày là thời lượng đang áp dụng |
| Định nghĩa/cấp độ phòng thủ dân sự, thẩm quyền cấp 1–3 | VBHN 132, Điều 2, 7, 20 | `law` | Cao với bản đã đọc | Dẫn đúng điều/khoản; kiểm tra bản hợp nhất mới |
| Khái niệm an ninh mạng, an ninh thông tin mạng, an ninh dữ liệu | Luật 116, Điều 2 | `law` | Cao với phần PDF đã đọc | Đối chiếu OCR trước khi trích nguyên văn |
| Nội dung học thuật/lich sử/đường lối | Giáo trình và đề cương cơ sở | `review` | Chưa đủ để chứng nhận độc lập | Giảng viên rà soát; không tự bịa nguồn |
| Email lừa đảo, mật khẩu, OTP, ứng phó tài khoản | Khuyến nghị thực hành | `practice` | Hướng dẫn chung | Đối chiếu tài liệu chuyên môn hiện hành |

## 6. Tư duy ngược đã áp dụng

1. **Câu sai đáp án:** thay map cũ, bỏ HP I bài 11 và hai chủ đề môi trường/giao thông không còn trong map dự thảo; thay cụm pháp luật mạng cũ bằng Luật 116 và các điều đã đọc.
2. **Thiếu ý:** bổ sung các ý nền riêng cho phòng thủ dân sự và tiềm lực khu vực phòng thủ địa phương; giữ đủ 17 chủ đề.
3. **Mơ hồ:** câu liên hệ dùng cặp `label — answer`; loại các scenario trùng nguyên văn đã phát hiện; validator kiểm tra trùng stem và định dạng cặp.
4. **Đảo chiều lỗi:** reverse items yêu cầu một nhãn khớp một mô tả; kiểm tra nhãn trong cùng chủ đề là duy nhất.
5. **Dự thảo bị trình bày như luật:** thêm cảnh báo ở header bank, landing, README và `source_status` cho từng câu.
6. **Ý nền siêu dữ liệu/lệch chủ đề:** thay các câu hỏi lại tên chủ đề bằng nội dung đối tượng, phương pháp, nguyên tắc và điều khoản liên quan; rút các ý an ninh quốc gia khỏi chủ đề nền QP-AN khi không còn bài riêng trong map dự thảo.
7. **Style chỉ đổi màu:** dùng một bộ token và component stylesheet chung cho toàn bộ setup, quiz và kết quả; kiểm tra `data-theme="poster"` và không tạo preset phụ.

Sau rà soát, `facts.tsv` có **239 `review`, 41 `law`, 13 `draft`, 7 `practice`**. Con số này không phải chứng nhận học thuật; các ý `review` vẫn cần giảng viên/đề cương xác nhận.

Chi tiết còn lại và giới hạn được ghi tại [`CONTENT_AUDIT.md`](CONTENT_AUDIT.md).

## 7. Nguồn Nguyên lý hệ điều hành

Ngân hàng OS dẫn các tài liệu tham khảo sau trong từng câu: *Operating System Concepts* của Silberschatz, Galvin và Gagne; *Modern Operating Systems* của Tanenbaum và Bos; POSIX.1-2017; tài liệu Linux, Windows Internals, Apple XNU và KVM; NIST SP 800-53 Rev. 5 và OWASP Top 10 cho phần bảo mật. Đây là nguồn biên soạn học liệu ôn tập, không phải trích dẫn pháp luật và không thay thế rà soát của giảng viên chuyên ngành.

## 8. Kiểm tra đã chạy

```sh
python3 scripts/build_question_bank.py --check
python3 scripts/build_network_question_bank.py --check
python3 scripts/build_os_question_bank.py --check
node --check app.js
node --test tests/app.test.js
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Kết quả cục bộ: validator 6.000 câu GDQP/300 ý nền/17 chủ đề, 3.000 câu mạng/100 ý nền/10 chủ đề và 6.000 câu OS/200 ý nền/10 chủ đề khớp bản tái tạo; **10/10 test Node, 16/16 test Python** và ba generator `--check` đạt. Chromium đã kiểm tra cổng ba môn tại 320/390/640/768/1280/1440px, setup OS tại 390/1440px và quiz/feedback OS tại 390px: không tràn ngang, ảnh JPG/SVG tải đủ, đúng/sai và kết quả hiển thị; chuyển môn OS → mạng → GDQP và reduced motion đạt, không có lỗi runtime/request. Luồng OS 30 câu hoàn toàn bằng bàn phím đã hoàn tất. Reflow 640px tương đương viewport CSS của desktop 1280px ở zoom 200% không tràn ngang và đạt axe. Axe-core WCAG A/AA báo 0 vi phạm ở gate/setup/quiz tại 390/1440px và gate/setup/quiz tại 640px. Ở 1280×720, 1366×768 và 768×720, CTA và ghi chú cổng chọn môn nằm trong màn hình đầu. Vẫn cần rà soát của giảng viên độc lập cho toàn bộ 239 ý nền GDQP `review` và 200 ý nền OS.
