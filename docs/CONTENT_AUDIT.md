# Content audit — rà soát theo tư duy ngược

Mục tiêu của audit không phải chỉ kiểm tra Markdown parse được. Một câu có thể đúng cấu trúc nhưng vẫn sai đáp án, có hai đáp án hoặc dùng nguồn đã lỗi thời. Audit này ghi rõ những gì đã sửa và những gì còn cần người có chuyên môn xác nhận.

## 1. Các lỗi đã tìm và cách khắc phục

> Bảng là nhật ký cộng dồn. Các dòng về map HP II, phòng thủ dân sự, tiềm lực địa phương và Luật 116 mô tả lần dựng HP II theo dự thảo; ngày 22/12/2026 HP II đã được dựng lại theo đề cương ôn tập (dòng “HP II soạn theo dự thảo…”).

| Rủi ro | Bằng chứng tìm thấy | Khắc phục trong repo | Kiểm tra còn lại |
|---|---|---|---|
| Map cũ không khớp lựa chọn dự thảo | HP I cũ có 11 bài; HP II cũ có môi trường/giao thông | Đổi map sang 10+7 theo Điều 8 dự thảo; loại `hp1-11` khỏi `TOPICS` | Kiểm tra thông tư ban hành trước khi dùng chính thức |
| Ý nền siêu dữ liệu/lệch chủ đề | Một số câu hỏi lại tên chủ đề hoặc đưa ý an ninh quốc gia vào chủ đề nền QP-AN | Thay bằng đối tượng/phương pháp/nguyên tắc và điều khoản liên quan; giữ nhãn `review` khi chưa đủ nguồn | Giảng viên rà soát các ý mới thay thế |
| Cộng giờ thi hai lần | Bản ghi cũ viết 38 + 10 + 3 và 25 + 8 + 3 | Đối chiếu PDF Điều 8: 38 lý thuyết đã gồm 3 giờ thi + 10 thảo luận = 48; 25 lý thuyết đã gồm 3 giờ thi + 8 thảo luận = 33 | Không cộng thêm 3 giờ lần nữa |
| Dự thảo bị hiểu nhầm thành luật hiệu lực | Header/README cũ chỉ nói chung chung | Thêm cảnh báo ở landing, đầu `ques.md`, reference và `source_status=draft` | Không bỏ nhãn khi tái sử dụng prompt |
| Nguồn mạng cũ | `hp2-06` cũ dẫn Luật An ninh mạng 2018 | Thay bằng các định nghĩa/điều khoản Luật 116 đã đọc; hướng dẫn thực hành tách thành `practice` | Đối chiếu OCR và bản hợp nhất trước khi trích nguyên văn |
| Chủ đề mới thiếu nội dung | HP II bài 3–4 mới chưa có ý nền phù hợp | Thêm 18 ý nền phòng thủ dân sự và 16 ý nền tiềm lực địa phương, có điều/khoản nguồn | Giảng viên xác nhận cách giải thích học thuật |
| Câu liên hệ có nhiều nguyên tắc plausibly đúng | Scenario chung và options chỉ là nhãn | Đổi options liên hệ sang cặp `nhãn — nội dung`; sửa các scenario trùng nguyên văn | Rà soát ngữ nghĩa từng tình huống, đặc biệt các ý `review` |
| Đảo chiều không một–một | Nhãn cũ có thể trùng hoặc mô tả quá rộng | Nhãn trong từng chủ đề được validator yêu cầu duy nhất; reverse options lấy từ cùng chủ đề | Kiểm tra thủ công các định nghĩa chuyên ngành |
| Biến thể chỉ đổi lời dẫn | Template cũ lặp | Giữ mô hình 300×20 nhưng công khai rõ; thêm kiểm tra trùng stem, đủ bốn option, đủ 20 biến thể/ý nền | Đây vẫn là biến thể luyện tập, không phải 6.000 sự kiện độc lập |
| OS trùng stem do dùng lại scenario/nhãn | Validator phát hiện các stem trùng giữa *Aging*/*Starvation* và hai nhãn *Contiguous allocation* | Tách scenario của *Aging*, đổi nhãn file allocation thành *Contiguous file allocation*, sinh lại và kiểm tra đủ 6.000 stem riêng | Giảng viên OS rà soát ngữ nghĩa 200 ý nền và tính không mơ hồ của các biến thể |
| HP II soạn theo dự thảo không khớp đề cương người học | Đề cương 7 bài theo TT 05/2020, bài 3–4 là môi trường và giao thông | Thay 120 ý HP II bằng 296 ý, mỗi ý một dòng đề cương; trạng thái `syllabus` | Xác nhận trường dùng đề cương này; đối chiếu văn bản gốc |
| Phương án nhiễu cũng đúng | Vài dòng đề cương trong cùng bài gần nghĩa nhau (ví dụ xử lý cuộc gọi giả danh và kiểm chứng trước khi chuyển tiền) | `CONFUSABLE_LABELS`: không đặt các cặp này làm nhiễu cho nhau | Rà thủ công, chưa chứng minh đã hết |
| Đề cương dẫn văn bản đã thay | Trang 11 dẫn NĐ 15/2020 | Giải thích và nguồn ghi thêm NĐ 174/2026 | Kiểm tra các dẫn chiếu khác |
| Nhiều theme làm giao diện phân mảnh | Settings cũ có nhiều palette/layout | Gộp thành một theme Lưới pixel thống nhất (nền đen, ô lưới, pixel art SVG, font tự host) và structural CSS | Đã kiểm tra bằng Chromium headless 320–1440px gồm reflow 640px, bàn phím, reduced motion và axe-core; còn đối chiếu nội dung học thuật |

## 2. Reverse audit cho từng dạng câu

### Ghi nhớ / Nhận diện

- **Câu hỏi ngược:** nếu bỏ đáp án đúng, có phương án nào khác cũng trả lời đúng cùng stem không?
- **Biện pháp:** stem gắn với một `label` cụ thể; options là các mô tả của ý nền trong cùng chủ đề; validator không cho phép option trùng.
- **Giới hạn:** một số option là sự thật ở một ngữ cảnh khác. Chúng chỉ được coi là sai khi stem yêu cầu mô tả đúng `label` được nêu. Đây là điểm cần giảng viên rà soát, không được quảng cáo là đã chứng minh không mơ hồ.

### Đảo chiều

- **Câu hỏi ngược:** mô tả có ánh xạ duy nhất tới một khái niệm không?
- **Biện pháp:** nhãn trong cùng chủ đề là duy nhất; đáp án là nhãn, không phải một câu mô tả có thể khớp nhiều tên.
- **Giới hạn:** các khái niệm gần nghĩa trong giáo trình vẫn cần người chuyên môn đối chiếu.

### Liên hệ

- **Câu hỏi ngược:** tình huống có đủ dữ kiện để chọn một nguyên tắc mà không phải đoán ý người ra đề không?
- **Biện pháp:** options là cặp đầy đủ `label — answer`, giúp loại các cặp khác nhãn; scenario được viết theo hướng an toàn, hợp pháp, tôn trọng quyền riêng tư.
- **Giới hạn:** một số scenario vẫn có thể liên quan nhiều hơn một nguyên tắc. Các câu này cần rà soát thủ công trước khi dùng làm đề thi chính thức; validator chỉ bảo đảm định dạng.

### Ghép nối

- **Câu hỏi ngược:** có cặp nào khác cũng đúng với đề mục không?
- **Biện pháp:** đúng một cặp mang đúng `label` và `answer`; các cặp khác mang nhãn khác.
- **Giới hạn:** không thay thế việc kiểm tra nghĩa của từng cặp.

## 3. Kiểm tra tự động và giới hạn của nó

`scripts/build_question_bank.py --check` kiểm tra:

- đúng 9.520 block và ID liên tục;
- đúng 476 nhóm ý nền × 20;
- đúng 17 chủ đề theo map 10+7 và phân bổ HP I 3.600/HP II 5.920;
- đúng 1.904 câu mỗi dạng;
- bốn lựa chọn theo đúng thứ tự A–D, không trùng, đáp án hợp lệ;
- giải thích, reference và `source_status` không rỗng;
- stem không trùng nguyên văn;
- câu liên hệ có bốn cặp `label — answer`;
- file hiện có khớp bản tái tạo từ `facts.tsv`.

`scripts/build_network_question_bank.py --check` và `scripts/build_os_question_bank.py --check` lần lượt kiểm tra 3.000 câu mạng (100×30) và 6.000 câu OS (200×30), gồm map chủ đề/module, đủ bốn lựa chọn, đáp án khớp ý nền, giải thích/nguồn, stem riêng, phân bổ dạng và độ khó. OS phải đúng **400 Dễ + 2.000 Trung bình + 3.600 Khó**, mỗi chủ đề 600 câu và mỗi module 3.000 câu.

`scripts/build_db_question_bank.py --check` kiểm tra **3.000 câu CSDL (100×30)**, 10 chủ đề, hai module 1.500 câu, đủ bốn lựa chọn, đáp án khớp ý nền, giải thích/nguồn, stem riêng, năm dạng 600 câu và **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Đây vẫn là biến thể ôn tập, chưa phải bằng chứng học thuật.

`scripts/build_web_question_bank.py --check` kiểm tra **3.000 câu lập trình web (100×30)**, 10 chủ đề, hai module 1.500 câu, đủ bốn lựa chọn, đáp án khớp ý nền, giải thích/nguồn, stem riêng, năm dạng 600 câu và **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Nội dung web cần rà soát học thuật và bảo mật trước khi dùng chính thức.

`scripts/build_cg_question_bank.py --check` kiểm tra **3.000 câu đồ họa máy tính (100×30)** theo cùng mô hình, và thêm ba quy tắc chống đoán đáp án: phương án nhiễu dài 0,7–1,4 lần đáp án và đáp án là phương án dài nhất ở tối đa 35/100 ý nền; đề không nêu tên khái niệm khi chỉ một phương án mang tên đó; các khái niệm bao hàm nhau hoặc cùng hợp một tình huống không đứng chung một câu. Đo ngày 23/12/2026: luôn chọn phương án dài nhất chỉ đúng **24,0%** (đoán ngẫu nhiên là 25%), trong khi con số này là 52,0% ở mạng, 48,4% ở OS, 58,4% ở CSDL và 56,3% ở web. Bốn ngân hàng đó chưa được sửa.

**Validator không thể chứng minh:** đáp án học thuật đúng, nguồn có còn hiệu lực, một tình huống chỉ có một cách hiểu, hoặc một câu không có hai đáp án hợp lý. Những hạn chế này được ghi rõ trong UI/README thay vì che đi.

Kiểm thử tự động hiện tại gồm **24/24 Node**, **38/38 Python** và sáu generator `--check`. Chromium đã kiểm tra các khóa gốc, smoke riêng khóa DB và Web ở intro, Học, Flashcard, setup, quiz và result tại 1440px/390px; Web còn kiểm mobile menu. Web smoke ghi **0 console error**, **0 page error**, **0px overflow**, **0 axe violation** tại các màn hình được kiểm; bằng chứng tại `audit/evidence/results/web_browser_smoke.json` (DB: `audit/evidence/results/db_browser_smoke.json`). Đây là kiểm thử tự động, không thay thế rà soát học thuật, screen reader, thiết bị thật hoặc kiểm tra trực quan thủ công.

## 4. Công việc còn cần trước khi dùng làm đề thi chính thức

1. Giảng viên/người biên soạn GDQP-AN rà soát **166 ý nền `review`** (HP I, ưu tiên đường lối, lịch sử, biển đảo) và **296 ý `syllabus`** (HP II, ưu tiên số liệu, dẫn chiếu luật, giải thích và tình huống).
2. Đối chiếu bản hợp nhất hiện hành của Hiến pháp, các luật được nhắc trong reference cũ; không suy ra hiệu lực từ snippet tìm kiếm.
3. Đọc lại PDF Luật 116 bằng bản in/scan rõ hơn trước khi trích nguyên văn các đoạn OCR chưa rõ.
4. Kiểm tra thông tư MOET cuối cùng và đề cương của từng cơ sở đào tạo; cập nhật map nếu văn bản ban hành khác dự thảo.
5. Kiểm thử trực quan thủ công theme Lưới pixel ở 360px, desktop, quiz, zoom 200% trên trình duyệt thật, bàn phím và `prefers-reduced-motion`. Kiểm thử Chromium tự động đã bao phủ các viewport và reflow 640px nêu trên; vẫn nên xác nhận thêm zoom thật và rà soát trực quan thủ công.
6. Giảng viên/người biên soạn Nguyên lý hệ điều hành rà soát toàn bộ **200 ý nền OS**, ưu tiên các định nghĩa near-synonym, tình huống lập lịch/thay thế trang và các phát biểu về kiến trúc kernel; không suy ra rằng validator đã chứng minh tính học thuật.
7. Giảng viên/người biên soạn Cơ sở dữ liệu rà soát toàn bộ **100 ý nền DB**, ưu tiên định nghĩa near-synonym, SQL, giao dịch/phục hồi, chỉ mục và các phát biểu CAP/NoSQL; validator không chứng minh tính học thuật.
8. Giảng viên/người biên soạn Cơ sở lập trình web rà soát toàn bộ **100 ý nền Web**, ưu tiên HTML/CSS/JavaScript, DOM, fetch/async, accessibility và các phát biểu XSS/CSP/authorization; validator không chứng minh tính học thuật hay bảo mật.
9. Giảng viên/người biên soạn Đồ họa máy tính rà soát toàn bộ **100 ý nền**, ưu tiên quy ước vectơ cột/hàng, chiều trục y, dải NDC, công thức Bresenham và chiếu sáng, vì các giáo trình dùng quy ước khác nhau. Mười điểm dễ sai nhất đã được đối chiếu nguồn (`docs/RESEARCH_NOTES.md` mục 9), nhưng đó không phải phản biện của người có chuyên môn.

Cho đến khi hoàn tất các bước trên, sản phẩm nên được dùng như **học liệu ôn tập có nguồn và có giới hạn**, không phải đáp án chính thức của kỳ thi.
