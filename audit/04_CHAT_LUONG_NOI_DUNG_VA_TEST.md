# 04 · Chất lượng nội dung và test

Phần này đo **hình thức** câu hỏi (có đoán được không, có lặp không, nguồn ghi đúng không). Độ đúng học thuật của đáp án chưa được kiểm.

## Quy mô

| Môn | Ý nền | Biến thể mỗi ý | Câu | Trạng thái nguồn |
|---|---:|---:|---:|---|
| GDQP-AN | 300 | 20 | 6.000 | 239 `review`, 41 `law`, 13 `draft`, 7 `practice` |
| Mạng máy tính | 100 | 30 | 3.000 | |
| Hệ điều hành | 200 | 30 | 6.000 | |

Biến thể chủ yếu đổi lời dẫn và dạng trình bày quanh cùng một ý: 15.000 câu tương ứng 600 ý kiến thức.

## 1. Đoán được đáp án mà không cần kiến thức

**Cách đo** (`evidence/scripts/bank_audit.py`): một "người đoán" chỉ dùng mẹo, theo thứ tự:
1. Đề nêu nhãn “X” và đúng một phương án là X (hoặc bắt đầu bằng "X —") thì chọn phương án đó.
2. Nếu không, chọn phương án trùng nhiều từ với đề nhất.
3. Nếu không, chọn phương án dài nhất. Trường hợp hoà tính như đoán bừa.

Đoán ngẫu nhiên cho 25%.

| Chỉ số | GDQP | Mạng | HĐH |
|---|---:|---:|---:|
| Người đoán bằng mẹo | **62,9%** | **59,5%** | **60,0%** |
| Câu lộ đáp án ngay trong đề (mẹo 1 đúng 100%) | 19,6% | 16,7% | 16,9% |
| Phương án dài nhất là đáp án, toàn ngân hàng | 25,0% | 52,0% | 48,4% |
| Như trên, chỉ Ghi nhớ và Nhận diện | ~25% | **89,5%** | **96,2%** |
| Câu Đảo chiều: chọn nhãn "lạ" (ít xuất hiện trong chủ đề) | — | 70% | 85% |

**Ví dụ** (`src/os-facts.tsv:3`, PCB dùng để làm gì?):

- ✓ Lưu ngữ cảnh và thông tin quản lý tiến trình
- Lưu toàn bộ file người dùng
- Điều khiển nguồn điện
- Lưu bảng định tuyến mạng

Đáp án dài hơn hẳn, và cả ba phương án nhiễu đều dễ loại.

### Nguyên nhân

| Dạng bị ảnh hưởng | Nguyên nhân | Mã |
|---|---|---|
| Ghi nhớ, Nhận diện của Mạng và HĐH (12/30 biến thể mỗi ý) | Nhiễu lấy từ cột `distractors` viết tay, rất ngắn: trung vị 18 so với 43 ký tự của đáp án (Mạng), 21 so với 63 (HĐH). Đáp án là phương án dài nhất ở 88% ý nền Mạng và 96% ý nền HĐH | `make_options`, `build_network_question_bank.py:169-198` và `build_os_question_bank.py:169-198`, nhánh `answer` |
| Đảo chiều, Liên hệ, Ghép nối của Mạng và HĐH | Luôn lấy 3 ý nền đầu tiên khác trong chủ đề. Mỗi ý chỉ có 3 bộ phương án cho 30 biến thể; 3 nhãn quen chiếm 90–95% nhiễu của câu Đảo chiều | cùng hàm, nhánh `label` và `pair` |
| Ghép nối, cả ba môn | Đề gọi tên nhãn, và chỉ một phương án mang nhãn đó | `variants_for` (`build_question_bank.py:151-191`; Mạng/HĐH `:103-166`) |

`docs/CONTENT_AUDIT.md` §2 mô tả phương án Ghi nhớ/Nhận diện là "mô tả của ý nền trong cùng chủ đề". Điều đó đúng với GDQP nhưng **không đúng với Mạng và HĐH**.

### Sửa được tới đâu

Mô phỏng (`evidence/scripts/sim2.py`): chọn nhiễu từ cả chủ đề, cân độ dài và độ trùng từ với đề, bỏ nhãn khỏi phương án Ghép nối.

| | GDQP | Mạng | HĐH |
|---|---:|---:|---:|
| Người đoán bằng mẹo | 40,5% | 32,6% | 31,3% |
| Dài nhất là đáp án | 21,0% | 29,7% | 28,3% |

Giới hạn: mô phỏng **không kiểm nghĩa**. Nhiễu lấy từ ý khác có thể tạo ra hai đáp án đúng, nên cần người soát mẫu.

Để không tái phát, `evidence/scripts/guessability_gate.py` dùng làm gate CI. Đã chạy thử: đạt với trần hiện tại (63/52/20%), trượt với ngưỡng mục tiêu (45/30/1%).

## 2. Lặp ý trong một lượt

`chooseRoundQuestions` (`app.js:514-543`) lấy mỗi ý nền một biến thể; hết ý thì lấp bằng biến thể còn lại. Khi ôn theo chủ đề, một chủ đề Mạng chỉ có 10 ý, nên lượt mặc định 50 câu lặp mỗi ý khoảng 5 lần (lượt 100 câu: 10 lần), với cùng bộ nhiễu. HĐH có 20 ý mỗi chủ đề, GDQP trung bình 17,6. Giao diện có ghi số ý khác nhau, nhưng việc lặp làm đáp án càng dễ nhớ theo mặt chữ.

## 3. Lời giải thích

- Cả 9.000 câu Mạng và HĐH mở đầu bằng "Đáp án đúng là X) …" (`explain()`, dòng 201–223). Khi trả lời sai, tiêu đề đã nói đúng câu đó (`app.js:665`), nên người học đọc hai lần.
- Phần "Rà soát từng phương án sai: B) … — không phải nội dung đúng của “X”" là công thức, không cho biết vì sao phương án sai.
- Giải thích chiếm khoảng 54% dung lượng mỗi câu Mạng/HĐH (GDQP 15%). Bỏ riêng phần rà soát giúp `network-ques.md` từ ~148 còn ~98 KB gzip, `os-ques.md` từ ~311 còn ~238 KB.
- Nếu bỏ cả câu mở đầu lẫn phần rà soát, 14/100 ý Mạng và 24/200 ý HĐH xuống dưới ngưỡng 160 ký tự của validator, cần viết thêm.
- GDQP có 1.199 lời giải thích khác nhau cho 6.000 câu.

## 4. Nguồn và độ chính xác

| Chuỗi hiển thị trong app | Số câu | Đối chiếu rfc-editor.org (22/12/2026) |
|---|---:|---|
| "RFC 9113 (HTTP/3)" | 300 | [RFC 9113](https://www.rfc-editor.org/info/rfc9113) là HTTP/2; HTTP/3 là [RFC 9114](https://www.rfc-editor.org/info/rfc9114) |
| "RFC 793" (TCP) | 600 | [Đã lỗi thời](https://www.rfc-editor.org/info/rfc793), thay bằng RFC 9293 |
| "RFC 1323" | 300 | [Đã lỗi thời](https://www.rfc-editor.org/info/rfc1323), thay bằng RFC 7323 |

Sửa tại `scripts/build_network_question_bank.py:25, 30, 32, 34` rồi sinh lại.

**Câu có hai đáp án hợp lý:** `Q000001` (GDQP) hỏi về kiểm chứng nguồn. Đáp án là A, nhưng C ("Kiểm tra cơ quan ban hành, ngày hiệu lực, phạm vi áp dụng…") cũng là cách kiểm chứng đúng.

CONTENT_AUDIT §4 đã lên kế hoạch cho giảng viên rà GDQP và HĐH; Mạng chưa có trong kế hoạch.

## 5. GDQP-AN lệch chương trình đang áp dụng

**Đây là rủi ro lớn nhất với người đang đi học.**

- Đang hiệu lực cho cao đẳng sư phạm và đại học: [Thông tư 05/2020/TT-BGDĐT](https://gdqpantt.udn.vn/chuong-trinh-dao-tao-giao-duc-quoc-phong-an-ninh/) (từ 01/07/2020), 4 học phần, 165 tiết.
- App theo khung **dự thảo** MOET 11/2026 (CĐ, ĐH: 177 giờ, 4 học phần theo `docs/RESEARCH_NOTES.md:40`). Đến đầu tháng 12/2026 dự thảo [vẫn đang lấy ý kiến](https://giaoducthoidai.vn/du-thao-chuong-trinh-giao-duc-quoc-phong-va-an-ninh-phu-hop-thuc-tien-post801685.html); ngày hiệu lực dự kiến là 2027.

| Nội dung | TT 05/2020 | Trong app |
|---|---|---|
| HP I bài 11: Bảo vệ an ninh quốc gia, bảo đảm trật tự an toàn xã hội (3/45 tiết) | Có | **Không có chủ đề** |
| HP II bài 3: Phòng, chống vi phạm pháp luật về bảo vệ môi trường (4/30 tiết) | Có | **Không có** |
| HP II bài 4: Phòng, chống vi phạm pháp luật về trật tự, an toàn giao thông (4/30 tiết) | Có | **Không có** |
| Luật Phòng thủ dân sự; tiềm lực khu vực phòng thủ (`hp2-03`, `hp2-04`) | Không có bài riêng | 680/2.400 câu HP II |

- Việc bỏ các bài trên là chủ ý để khớp map dự thảo (`docs/RESEARCH_NOTES.md` §6).
- README và giao diện cảnh báo đây là dự thảo, nhưng **không nói chương trình hiện hành là gì, cũng không nói phần nào bị thiếu**.
- **Bản theo TT 05 còn trong lịch sử git:** `src/facts.tsv` tại commit `d604fb8` có đủ 18 bài (HP I 11, HP II 7), 300 ý nền. Khi dùng lại cần rà các trích dẫn luật đã cũ (ví dụ Luật An ninh mạng 2018).
- HP III và IV của TT 05 phần lớn là thực hành nên không tính là thiếu sót lớn.

**Câu hỏi về chính dự thảo:** chủ đề `hp1-01` có 9/19 ý nền hỏi về số giờ, số chủ đề, tư cách pháp lý của dự thảo, thêm 1 ý ở `hp2-01`: tổng 200 câu. Chúng sẽ sai khi văn bản thay đổi, và khó xuất hiện trong đề thi.

## 6. Test hiện có

| Bộ | Kết quả | Độ phủ |
|---|---|---|
| `tests/app.test.js` (10 test) | đạt | `app.js`: dòng 40,4%, nhánh 75,9%, hàm 36,2% |
| 3 file Python (16 test) | đạt | `scripts/`: 73% (tính cả nhánh) |

**Đã phủ:** phân tích và kiểm tra 3 ngân hàng, bản đồ chủ đề, lấy mẫu không trùng, từ chối dữ liệu hỏng, cấu trúc HTML của cổng môn và theme.

**Chưa phủ:** mọi tương tác DOM (chọn môn, trả lời, kết quả, tìm kiếm, thống kê). Vì vậy lỗi "0 câu" lọt qua. Test theme so chuỗi trong HTML nên dễ gãy khi đổi giao diện.

**Đề xuất:**
1. Gate chống đoán mò (mục 1).
2. 5 test khói bằng trình duyệt: chọn từng môn và trả lời một câu; số đếm khi đang tải; tìm không dấu; focus sau khi trả lời.
3. Kiểm tra nguồn: chặn chuỗi RFC đã lỗi thời.
4. Giữ độ phủ không giảm bằng ngưỡng ratchet (08).
