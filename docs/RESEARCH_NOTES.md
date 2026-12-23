# Ghi chú nghiên cứu — Ôn Phòng / GDQP-AN

**Mốc nghiên cứu:** 18/12/2026 (UTC); Học phần II dựng lại ngày 22/12/2026 (mục 3.3). Tài liệu này ghi lại những gì nguồn đã đọc hỗ trợ; không phải ý kiến pháp lý và không thay đề cương của cơ sở đào tạo.

## 1. Ảnh tham chiếu và hướng thị giác

Ảnh tham chiếu mới nhất (22/12/2026) là poster nền đen chia ô lưới 1px, pixel art khối lớn, chữ pixel/dot-matrix và màu nhấn neon lime–tím–vàng. Chỉ các đặc điểm trừu tượng được chuyển sang sản phẩm; chi tiết phân tích ở `audit/07A_PHAN_TICH_ANH.md`, token và quy cách component ở `audit/07B_DESIGN_SYSTEM.md`.

Không sao chép logo, chữ hoặc nhận diện thương hiệu của ảnh tham chiếu. Toàn bộ pixel art là SVG inline vẽ riêng cho dự án; font Handjet và Be Vietnam Pro (SIL OFL, giấy phép kèm theo) được tự host trong `assets/fonts/`, không tải từ bên ngoài lúc runtime. Sản phẩm dùng **một theme Lưới pixel thống nhất** cho subject gate, hero, setup, topics, quiz, kết quả và footer; không có bộ chọn theme hoặc layout preference. Các ảnh `assets/poster-*` của theme Navy Diner cũ không còn được trang nào tham chiếu.

`index.html` chỉ nạp `styles/sky-study-poster.css`. Các CSS thực nghiệm ở root không được nạp đồng thời.

## 2. Kết quả đối chiếu repo trước/sau

Trước thay đổi, app là static HTML/CSS/JS, map cũ có 18 bài (HP I 11 bài, HP II 7 bài), 300 ý nền × 20 biến thể, và settings chỉ đổi ba palette. Generator dùng nguồn TT05/2020 và có một số câu dẫn Luật An ninh mạng 2018.

Sau thay đổi:

- Map là **10 chủ đề HP I** theo bảng Điều 8 của dự thảo và **7 bài HP II** theo TT 05/2020 (mục 3.3).
- `courses/gdqp/facts.tsv` có 476 dòng nguồn (HP I 180, HP II 296), 7 cột, gồm reference và `source_status`.
- `courses/gdqp/ques.md` được sinh lại: 9.520 biến thể, 476 nhóm × 20, HP I 3.600/HP II 5.920.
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

| HP | Mục | Nội dung (HP I: dự thảo; HP II: TT 05/2020) | Giờ/tiết* | Ý nền | Biến thể |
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
| II | 1 | Phòng, chống chiến lược “diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với cách mạng Việt Nam | 4 | 30 | 600 |
| II | 2 | Một số nội dung cơ bản về dân tộc, tôn giáo, đấu tranh phòng chống các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam | 6 | 41 | 820 |
| II | 3 | Phòng, chống vi phạm pháp luật về bảo vệ môi trường | 4 | 47 | 940 |
| II | 4 | Phòng, chống vi phạm pháp luật về bảo đảm trật tự an toàn giao thông | 4 | 47 | 940 |
| II | 5 | Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác | 4 | 40 | 800 |
| II | 6 | An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng | 4 | 51 | 1020 |
| II | 7 | An ninh phi truyền thống và các mối đe dọa an ninh phi truyền thống ở Việt Nam | 4 | 40 | 800 |

\* HP I: giờ theo dự thảo, các dòng nội dung cộng 45 giờ (dòng **Cộng** của bảng đã đưa 3 giờ thi/kiểm tra vào cột Lý thuyết: 38 lý thuyết + 10 thảo luận = 48). HP II: tiết theo TT 05/2020, cộng 30. HP III/IV nằm ngoài phạm vi được yêu cầu và không xuất hiện trong map app.

### 3.3 Học phần II theo đề cương ôn tập (22/12/2026)

Người dùng gửi 18 ảnh đề cương giấy (14 trang, 4 ảnh chụp trùng). Bản chép ở [`sources/gdqp-hp2-de-cuong.md`](sources/gdqp-hp2-de-cuong.md), đã soát lại với ảnh; ảnh gốc không đưa vào repo. Mỗi gạch đầu dòng là một ý nền: 30 + 41 + 47 + 47 + 40 + 51 + 40 = 296.

Giả định (nên xác nhận với trường):

- Trường đang dạy HP II theo đề cương này. 7 bài khớp bảng HP II của TT 05/2020 (đối chiếu bản đăng lại tại <https://gdqpantt.udn.vn/chuong-trinh-dao-tao-giao-duc-quoc-phong-an-ninh/>), không khớp HP II của dự thảo, nên 120 ý nền HP II soạn theo dự thảo được thay toàn bộ; bài 3 và 4 là môi trường và giao thông thay cho phòng thủ dân sự và tiềm lực khu vực phòng thủ. HP I giữ nguyên.
- Đáp án theo đúng câu chữ đề cương; viết tắt được viết đầy đủ và lỗi đánh máy được sửa trong `facts.tsv`, còn bản chép giữ nguyên và đánh dấu `[sic]`.
- `source_status=syllabus` nghĩa là theo đề cương, **chưa** đối chiếu từng ý với văn bản gốc. Giải thích và tình huống là phần biên soạn thêm, cũng cần rà soát.

Điểm cần lưu ý khi đối chiếu:

- Đề cương (trang 11) dẫn Nghị định 15/2020/NĐ-CP. Nghị định 174/2026/NĐ-CP đã thay từ 01/07/2026; quy tắc cá nhân chịu một phần hai mức phạt của tổ chức vẫn giữ (khoản 3 Điều 4). Nguồn đã đọc: <https://nhandan.vn/tang-muc-xu-phat-hang-loat-thu-doan-lua-dao-cong-nghe-cao-post973806.html> (bài báo, chưa đọc bản ký).
- Đề cương viết Viện kiểm sát “kiểm sát việc tuân theo pháp luật, giữ quyền công tố”; Hiến pháp 2013 (Điều 107) viết “thực hành quyền công tố, kiểm sát hoạt động tư pháp”.

## 4. Nguồn pháp luật đã đọc

### 4.1 Luật An ninh mạng 116/2025/QH15

- Trang metadata Chính phủ: <https://vanban.chinhphu.vn/?classid=1&docid=216499&orggroupid=1&pageid=27160>
- PDF: <https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat116-2025.pdf>
- Metadata đã xác nhận: ban hành 10/12/2025, hiệu lực 01/07/2026, người ký Trần Thanh Mẫn.
- Đã đọc các phần Điều 2, Điều 7–10 và các phần liên quan; OCR của PDF có lỗi, nên chỉ dùng các đoạn đã đối chiếu được. Không dùng các đoạn OCR mơ hồ về lưu trữ/chi nhánh để chốt câu chữ.
- Luật này từng là nguồn của các ý `hp2-06` soạn theo dự thảo; các ý đó đã được thay bằng đề cương (mục 3.3).

### 4.2 VBHN 132/2026/VBHN-LQ-VPQH — Luật Phòng thủ dân sự

- Landing: <https://vanban.chinhphu.vn/?docid=219574&pageid=27160>
- PDF hợp nhất: <https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/9/132-vbhn-vpqh.signed.pdf>
- Landing xác nhận ngày 18/09/2026, cơ quan Văn phòng Quốc hội, người ký Lê Quang Mạnh. Bản hợp nhất gồm Luật 18/2023/QH15 và các luật sửa đổi 98/2025, 116/2025, 145/2025, 14/2026.
- Đã đọc các điều liên quan: Điều 1–3 (phạm vi, định nghĩa, nguyên tắc), Điều 6–7 (thông tin, cấp độ), Điều 10 (hành vi bị nghiêm cấm), Điều 12 (kế hoạch), Điều 18–20 (biện pháp, chuẩn bị, thẩm quyền), Điều 32–36 (chỉ đạo, lực lượng, quyền/nghĩa vụ).
- Không còn ý nền nào dùng nguồn này sau khi HP II được dựng lại.
- Lưu ý footnote tại Điều 23: cụm “an toàn thông tin,” bị bãi bỏ theo khoản 15 Điều 43 Luật 116/2025 từ 01/07/2026, để lại biện pháp bảo đảm an ninh mạng. Không trích cụm cũ khi viết câu.

### 4.3 Các nguồn khác

TT05/2020, Hiến pháp 2013, Luật An ninh quốc gia 2004, Luật Biển Việt Nam 2012, UNCLOS 1982, Luật Dân quân tự vệ 2019, Luật Lực lượng dự bị động viên 2019, Luật Tín ngưỡng, tôn giáo 2016, Bộ luật Hình sự 2015 và các luật giao thông/môi trường cũ vẫn được nhắc trong reference của một số ý nền **chỉ để đối chiếu**, không được coi là đã kiểm tra trạng thái hiệu lực. Những ý nền này mang `review`; cần bản hợp nhất và đề cương trước khi dùng làm đáp án chính thức.

## 5. Bảng kiểm tra độ chắc chắn

| Mệnh đề | Nguồn | Trạng thái | Độ chắc chắn | Hành động |
|---|---|---|---|---|
| HP I 48 giờ, 10 chủ đề | PDF dự thảo MOET, Điều 8 | `draft` | Cao với nội dung dự thảo; thấp nếu dùng như quy định hiệu lực | Giữ nhãn dự thảo; kiểm tra thông tư cuối |
| 177 giờ, một giờ = 50 phút | PDF + thuyết minh dự thảo | `draft` | Cao với dự thảo | Không trình bày là thời lượng đang áp dụng |
| HP II 7 bài, 30 tiết | Bảng HP II của TT 05/2020 (bản đăng lại) và đề cương ôn tập | `syllabus` | Cao về cấu trúc | Đối chiếu đề cương của trường |
| Nội dung 296 ý HP II | Đề cương ôn tập bản chụp | `syllabus` | Cao về câu chữ đề cương; chưa đối chiếu độc lập về luật | Giảng viên rà soát |
| Nội dung học thuật/lich sử/đường lối | Giáo trình và đề cương cơ sở | `review` | Chưa đủ để chứng nhận độc lập | Giảng viên rà soát; không tự bịa nguồn |
| Khuyến nghị thực hành trong HP I | Kinh nghiệm chung | `practice` | Hướng dẫn chung | Đối chiếu tài liệu chuyên môn hiện hành |

## 6. Tư duy ngược đã áp dụng

(Mục 1–2 và 6 mô tả lần dựng HP II theo dự thảo; phần HP II đó đã được thay theo mục 3.3.)

1. **Câu sai đáp án:** thay map cũ, bỏ HP I bài 11 và hai chủ đề môi trường/giao thông không còn trong map dự thảo; thay cụm pháp luật mạng cũ bằng Luật 116 và các điều đã đọc.
2. **Thiếu ý:** bổ sung các ý nền riêng cho phòng thủ dân sự và tiềm lực khu vực phòng thủ địa phương; giữ đủ 17 chủ đề.
3. **Mơ hồ:** câu liên hệ dùng cặp `label — answer`; loại các scenario trùng nguyên văn đã phát hiện; validator kiểm tra trùng stem và định dạng cặp.
4. **Đảo chiều lỗi:** reverse items yêu cầu một nhãn khớp một mô tả; kiểm tra nhãn trong cùng chủ đề là duy nhất.
5. **Dự thảo bị trình bày như luật:** thêm cảnh báo ở header bank, landing, README và `source_status` cho từng câu.
6. **Ý nền siêu dữ liệu/lệch chủ đề:** thay các câu hỏi lại tên chủ đề bằng nội dung đối tượng, phương pháp, nguyên tắc và điều khoản liên quan; rút các ý an ninh quốc gia khỏi chủ đề nền QP-AN khi không còn bài riêng trong map dự thảo.
7. **Style chỉ đổi màu:** dùng một bộ token và component stylesheet chung cho toàn bộ setup, quiz và kết quả; kiểm tra `data-theme="poster"` và không tạo preset phụ.

Sau khi dựng lại HP II, `facts.tsv` có **296 `syllabus`** (HP II) và **166 `review`, 12 `draft`, 2 `practice`** (HP I). Con số này không phải chứng nhận học thuật; các ý `review` và `syllabus` vẫn cần giảng viên/đề cương xác nhận.

Chi tiết còn lại và giới hạn được ghi tại [`CONTENT_AUDIT.md`](CONTENT_AUDIT.md).

## 7. Nguồn Nguyên lý hệ điều hành

Ngân hàng OS dẫn các tài liệu tham khảo sau trong từng câu: *Operating System Concepts* của Silberschatz, Galvin và Gagne; *Modern Operating Systems* của Tanenbaum và Bos; POSIX.1-2017; tài liệu Linux, Windows Internals, Apple XNU và KVM; NIST SP 800-53 Rev. 5 và OWASP Top 10 cho phần bảo mật. Đây là nguồn biên soạn học liệu ôn tập, không phải trích dẫn pháp luật và không thay thế rà soát của giảng viên chuyên ngành.

## 8. Kiểm tra đã chạy

```sh
python3 scripts/build_question_bank.py --check
python3 scripts/build_network_question_bank.py --check
python3 scripts/build_os_question_bank.py --check
python3 scripts/build_db_question_bank.py --check
python3 scripts/build_web_question_bank.py --check
python3 scripts/build_cg_question_bank.py --check
node --check app.js
node --test tests/app.test.js
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Kết quả cục bộ (lần đầu, trước khi dựng lại HP II): validator 6.000 câu GDQP/300 ý nền/17 chủ đề, 3.000 câu mạng/100 ý nền/10 chủ đề và 6.000 câu OS/200 ý nền/10 chủ đề khớp bản tái tạo; **10/10 test Node, 16/16 test Python** và ba generator `--check` đạt. Chromium đã kiểm tra cổng ba môn tại 320/390/640/768/1280/1440px, setup OS tại 390/1440px và quiz/feedback OS tại 390px: không tràn ngang, ảnh JPG/SVG tải đủ, đúng/sai và kết quả hiển thị; chuyển môn OS → mạng → GDQP và reduced motion đạt, không có lỗi runtime/request. Luồng OS 30 câu hoàn toàn bằng bàn phím đã hoàn tất. Reflow 640px tương đương viewport CSS của desktop 1280px ở zoom 200% không tràn ngang và đạt axe. Axe-core WCAG A/AA báo 0 vi phạm ở gate/setup/quiz tại 390/1440px và gate/setup/quiz tại 640px. Ở 1280×720, 1366×768 và 768×720, CTA và ghi chú cổng chọn môn nằm trong màn hình đầu. Ngày 22/12/2026, sau khi dựng lại HP II: validator GDQP 9.520 câu/476 ý nền/17 chủ đề khớp bản tái tạo; 17/17 test Node và 19/19 test Python đạt; Chromium không thấy tràn ngang hay vi phạm axe ở 320–1440px. Vẫn cần rà soát của giảng viên độc lập cho 166 ý nền HP I `review`, 296 ý `syllabus` và 200 ý nền OS.

## 9. Nguồn Đồ họa máy tính (23/12/2026)

**Khung chương trình.** Mười chủ đề dựa trên phần chung của các đề cương đại học trong nước và khung CS2023: [Đại học Nông Lâm TP.HCM](https://fit.hcmuaf.edu.vn/fit-3897-1/vn/de-cuong-chi-tiet-mon-do-hoa-may-tinh.html), Đại học Kinh tế – Kỹ thuật Công nghiệp (HP36), Đại học Khoa học Tự nhiên TP.HCM và [ACM/IEEE-CS/AAAI CS2023](https://dl.acm.org/doi/pdf/10.1145/3664191). Đề cương của trường bạn có thể khác.

**Các điểm đã đối chiếu** (đọc trang hoặc đoạn trích kết quả tìm kiếm, chưa đọc toàn văn sách và bài báo gốc):

| Điểm kiến thức | Nguồn |
|---|---|
| Thứ tự đường ống, vị trí của xén, chia phối cảnh, thử độ sâu | [Khronos Wiki](https://wikis.khronos.org/opengl/Rendering_Pipeline_Overview) |
| Dải độ sâu Vulkan và OpenGL khác nhau | [Vulkan Guide](https://docs.vulkan.org/guide/latest/depth.html) |
| p₀ = 2Δy − Δx; đường tròn bắt đầu bằng 1 − r | [unseel.com](https://unseel.com/cs/bresenham-line), Bresenham 1965 |
| Cohen–Sutherland: AND khác 0 thì loại | [PMC9605407](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605407/) |
| Sutherland–Hodgman tạo cạnh trùng với đa giác lõm | [Schneider, Eurographics](https://diglib.eg.org/server/api/core/bitstreams/4258713d-2168-4dec-9046-e61f58e1c6a5/content) |
| Phép ghép over | [W3C Compositing](https://drafts.csswg.org/compositing-1/) |
| Độ chói tương đối tính trên giá trị tuyến tính | [W3C WAI](https://www.w3.org/WAI/GL/wiki/Relative_luminance) |
| MSAA tô bóng một lần mỗi pixel | [LearnOpenGL](https://learnopengl.com/Advanced-OpenGL/Anti-Aliasing) |
| Blinn–Phong cần số mũ lớn hơn 2–4 lần | [LearnOpenGL](https://learnopengl.com/Advanced-Lighting/Advanced-Lighting) |
| B-spline kiểm soát cục bộ; NURBS biểu diễn chính xác đường conic | [EECS 487, Michigan](https://web.eecs.umich.edu/~sugih/courses/eecs487/lectures/37-B-splines+NURBS.pdf), [arXiv 2606.31764](https://arxiv.org/html/2606.31764v1) |
| Reversed-Z cải thiện độ chính xác với số thực | [NVIDIA](https://developer.nvidia.com/blog/visualizing-depth-precision/) |
| Cây BSP cho thứ tự vẽ theo vị trí nhìn | [Fuchs, Kedem, Naylor 1980](https://dl.acm.org/doi/10.1145/800250.807481) |
| BVH chia theo vật, kd-tree chia theo không gian | [PBR Book](https://pbr-book.org/3ed-2018/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies) |

Mipmap tốn thêm khoảng một phần ba bộ nhớ là tổng 1/4 + 1/16 + 1/64 + … = 1/3. Các sách Foley & van Dam, Marschner & Shirley, Farin cùng IEC 61966-2-1 và ITU-R BT.709 được dẫn làm tài liệu đọc thêm; lần này chưa mở để đối chiếu số trang.
