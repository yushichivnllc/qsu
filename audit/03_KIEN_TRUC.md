# 03 · Kiến trúc

## Sơ đồ

```
Soạn nội dung (máy tác giả)
  src/facts.tsv ─────────► scripts/build_question_bank.py ─────────► src/ques.md          (6.000 câu)
  src/network-facts.tsv ─► scripts/build_network_question_bank.py ─► src/network-ques.md  (3.000 câu)
  src/os-facts.tsv ──────► scripts/build_os_question_bank.py ──────► src/os-ques.md       (6.000 câu)

Lúc chạy (chỉ trong trình duyệt, không backend)
  index.html + styles/sky-study-poster.css + app.js
      │ chọn môn
      ▼
  fetch(src/…ques.md) → parseQuestionBank → validateBank → bankCache (bộ nhớ)
      │ bắt đầu
      ▼
  chooseRoundQuestions → renderQuestion ⇄ chooseAnswer → finishRound → localStorage['onphong.stats']

Hosting: GitHub Pages (kiểu legacy) phục vụ nguyên thư mục gốc của main.
```

Màn hình (cổng môn → cài đặt → quiz → kết quả) nằm chung một DOM, bật/tắt bằng `hidden` và class. Không có router.

## Bản đồ `app.js`

| Dòng | Nội dung |
|---|---|
| 1–206 | Dữ liệu môn, chủ đề, trình bày; biến trạng thái toàn cục (187–206) |
| 208–329 | Tiện ích, phân tích, kiểm tra ngân hàng |
| 331–495 | Trạng thái tải, số đếm, lựa chọn, thẻ học phần và chủ đề, tìm kiếm |
| 497–596 | Lấy mẫu và mở lượt |
| 598–744 | Hỏi đáp, thống kê, kết quả, toast |
| 746–827 | Cổng môn, chọn môn, đưa ngân hàng vào giao diện |
| 829–921 | Gắn sự kiện |
| 923–982 | Tải ngân hàng, khởi tạo, export cho test |

## Hợp đồng dữ liệu

Mỗi câu là một khối `### Q000001` gồm: học phần, chủ đề, bài, ý nền, dạng câu, độ khó (Mạng/HĐH), trạng thái nguồn, câu hỏi, bốn phương án, đáp án, giải thích, nguồn. `validateBank` (275–329) kiểm tổng số câu, ID liên tục, bản đồ chủ đề, số câu theo học phần/dạng/độ khó, số biến thể mỗi ý nền và độ dài giải thích tối thiểu (160 ký tự với Mạng/HĐH).

## Điểm tốt

- Không phụ thuộc lúc chạy, không cần bước build để triển khai.
- Sinh tái lập được: xáo trộn theo seed SHA-256, `--check` so khớp từng byte.
- Ngân hàng sai cấu trúc bị từ chối, không hiển thị quiz dở dang.
- `loadSequence` ngăn kết quả tải của môn cũ ghi đè môn mới.
- Nội dung đưa vào DOM bằng `textContent`.

## Vấn đề cấu trúc

| Vấn đề | Hệ quả | Hướng xử lý |
|---|---|---|
| Số lượng được ghi cứng ở ba nơi: `SUBJECTS` (102–158), hằng số trong generator, test | Thêm hoặc bớt một ý nền mà quên một nơi thì app từ chối cả môn | Generator xuất `data/subjects.json`; app và test đọc từ đó |
| Thêm một môn phải sửa nhiều chỗ: TSV, một generator mới (~400 dòng), `MODULES`, mảng chủ đề, `SUBJECTS`, `SUBJECT_PRESENTATION`, ID ghi cứng trong `updateCounts`, thẻ cổng và thẻ học phần trong HTML, test thứ tự cổng, ảnh | Chậm và dễ sót | Một generator theo cấu hình; render thẻ từ manifest |
| Hai generator Mạng và HĐH gần như trùng nhau (chỉ 110 dòng diff); bản đồ chủ đề lặp giữa Python và JS | Sửa lỗi phải làm hai, ba lần | Gộp |
| `app.js` một phạm vi toàn cục, logic trộn DOM | Chỉ phân tích và lấy mẫu test được ngoài trình duyệt | Tách `bank.js`, `session.js`, `ui.js` (ES module) khi sửa tới |
| CSS có 6 khối `:root` chồng nhau, 24 `@media`; lớp cuối (từ dòng 1559) ghi đè các lớp trước | Sửa một chỗ khó đoán kết quả | Thay bằng một lớp duy nhất khi làm theme mới (07B) |
| Mỗi môn một file lớn, phân tích trên main thread | Long task tới ~0,6 giây trên máy yếu (05) | Chỉ tách theo học phần hoặc dùng Web Worker nếu dữ liệu thực địa xác nhận |

## Không nên làm lúc này

- Thêm framework hay bundler: quy mô hiện tại chưa cần.
- Đổi sang JSON chỉ để nhẹ hơn: thử nén cho thấy chỉ giảm 16–39% so với Markdown đã gzip.
