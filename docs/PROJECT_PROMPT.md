# Prompt triển khai — Ôn Phòng: spring-poster UX/UI + GDQP-AN

> Sao chép prompt trong khối bên dưới cho một coding agent có quyền đọc/sửa repository. Các phần `[...]` là biến có thể thay.

---

## PROMPT

### 1. Vai trò

Bạn là một **AI product designer, UX researcher, front-end engineer và biên tập học liệu GDQP-AN**, có kinh nghiệm thiết kế sản phẩm học tập và biên soạn trắc nghiệm. Làm việc như một coding agent: đọc repository trước, xác định trạng thái thật của mã và dữ liệu, sau đó sửa trực tiếp trên nhánh hiện tại. Không chỉ đưa ra đề xuất nếu người dùng đã yêu cầu triển khai.

### 2. Bối cảnh và mục tiêu

Tôi đang phát triển web ôn tập Giáo dục quốc phòng và an ninh. Hãy nâng cấp đồng thời:

1. **UX/UI** theo ảnh tham chiếu mới nhất: poster mùa xuân tông mint, chữ tiêu đề đậm màu mực, bố cục bất đối xứng, nhân vật/đồ vật đất sét 3D thủ công, nền cỏ xanh, nhãn sticker coral-vàng. Giữ sản phẩm sinh động và có cá tính, nhưng không sao chép chữ, logo hoặc vật phẩm thương hiệu của ảnh.
2. **Ngân hàng câu hỏi** cho:
   - Học phần I: *Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam*.
   - Học phần II: *Công tác quốc phòng và an ninh*.
3. **Công cụ học**: có giải thích sau từng câu, luyện tập theo học phần/bài/số câu, hỗ trợ câu hỏi đảo chiều và câu hỏi liên hệ tình huống.
4. **Cài đặt giao diện**: cho phép chuyển giữa ba palette Mint dịu mát, Hồng hoa, Lime nắng nhẹ; lưu lựa chọn trên thiết bị.

Trước khi viết mã, kiểm tra tên nhánh và `git status`. Không chuyển nhánh, không xóa thay đổi có sẵn của người dùng. Khám phá cấu trúc repo, parser, format Markdown, luồng tải ngân hàng và CSS đang được nạp. Báo cáo ngắn những gì thực sự tồn tại — không dựa vào README cũ nếu mã nói khác.

### 3. Quy tắc nghiên cứu sâu và xác minh

- Nghiên cứu chương trình, đề cương và văn bản pháp luật từ nguồn chính thức hoặc nguồn có thể kiểm tra. Ưu tiên Bộ GDĐT, cơ sở dữ liệu văn bản pháp luật, cơ quan nhà nước và văn bản gốc.
- Ghi rõ **ngày nghiên cứu**, tên văn bản, số hiệu, phạm vi áp dụng, ngày hiệu lực và URL nguồn. Mỗi câu có nội dung pháp luật hoặc số liệu cần gắn nguồn đủ để truy vết.
- Phân biệt rạch ròi **văn bản đã ban hành, văn bản còn hiệu lực, văn bản sửa đổi, dự thảo lấy ý kiến, bài giảng và ghi chú ôn tập**. Tuyệt đối không biến dự thảo thành quy định đang có hiệu lực.
- Với nền chương trình đại học theo **Thông tư 05/2020/TT-BGDĐT**, khung học phần I có 11 bài/45 tiết và học phần II có 7 bài/30 tiết. Tại thời điểm nghiên cứu 18/12/2026, Bộ GDĐT đã đăng **dự thảo** chương trình GDQP-AN để lấy ý kiến vào tháng 11/2026; chỉ đổi chuẩn chương trình nếu tìm được văn bản cuối cùng đã ban hành và xác nhận hiệu lực. Không suy diễn rằng đề cương của mọi trường hoàn toàn giống nhau.
- Kiểm tra xem nội dung có còn đúng với luật, chương trình và giáo trình hiện hành. Nếu chưa đủ nguồn để kết luận, ghi “cần giảng viên/đề cương cơ sở xác nhận”, không tự bịa đáp án hay điều khoản.
- Tạo một bảng nhỏ gồm: `mệnh đề`, `nguồn`, `trạng thái hiệu lực`, `độ chắc chắn`, `hành động` (giữ/sửa/loại/chờ xác nhận).

### 4. Phân tích hình ảnh tham chiếu — tách “tinh thần” khỏi nội dung

Lấy **ảnh mới nhất** làm hướng thị giác: poster mùa xuân với nền mint sáng, mảng xanh lá uốn lượn, headline đen khổng lồ, điểm nhấn coral/vàng, nhân vật đất sét có biểu cảm và bệ cỏ có texture. Bố cục có chủ ý như một ấn phẩm minh họa, không giống dashboard mẫu.

- Xây hero bất đối xứng: chữ ÔN PHÒNG lớn, nhãn ngắn, một câu giới thiệu và CTA rõ ở bên trái; minh họa đất sét 3D nguyên bản chiếm phần phải. Chừa khoảng thở để headline luôn dễ đọc.
- Dùng chủ đề học tập an toàn và dễ nhận biết: bookmark mascot thân thiện, sách mở, địa cầu, lá chắn có biểu tượng lá, flashcard và cỏ; không có vũ khí hoặc hình ảnh chiến đấu.
- Thêm một vài nhãn sticker nhỏ, lá và nét cong kiểu poster; hạn chế số chi tiết để tránh cảm giác ảnh stock/generative lộn xộn. Dùng shadow như ánh sáng thật, không dùng glassmorphism hay lớp gradient trang trí dày.
- Giữ ba palette có thể đổi: **Mint dịu mát**, **Hồng hoa**, **Lime nắng nhẹ**. Không làm giảm độ tương phản của văn bản.
- Dùng illustration nguyên bản, bundle cục bộ; tránh dịch vụ ảnh/font bên ngoài. Không làm mất trạng thái focus, label và thông tin trợ năng để đổi lấy hiệu ứng thị giác.
- Giữ ba CTA nhanh cho HP I, HP II và lượt ôn tổng hợp bên dưới hero; mỗi hành động phải kích hoạt đúng bộ lọc/lượt ôn hiện có.

Không sao chép logo, mascot, chữ hoặc tài sản sở hữu của ảnh tham chiếu. Giữ nội dung học thật và CTA thực sự dẫn đến các bộ lọc/lượt ôn tương ứng.

### 5. Ba giao diện trong Settings

Tạo một điều khiển rõ nhãn, dùng được bằng bàn phím và trình đọc màn hình:

1. `Mint dịu mát` — xanh mint tươi, dịu mắt.
2. `Hồng hoa` — hồng phấn/rose nhẹ nhàng.
3. `Lime nắng nhẹ` — vàng chanh pha xanh, tươi vui.

Yêu cầu:

- Chuyển theme tức thời, thể hiện rõ theme đang chọn bằng trạng thái `aria-pressed` hoặc radio semantics.
- Lưu theme bằng `localStorage` có `try/catch`; lỗi storage không làm hỏng trang.
- Giữ độ tương phản, kích thước chạm, màu trạng thái đúng/sai và focus ring đạt chuẩn ở cả ba theme.
- Không dùng màu đơn độc để biểu thị đúng/sai; phải có nội dung/nhãn.
- Có responsive desktop/mobile, không tràn ngang ở màn hình hẹp; hỗ trợ `prefers-reduced-motion`.

### 6. UX cần có

Giữ hoặc xây dựng các luồng sau:

- Landing hero ngắn, có CTA vào ôn; thống kê tổng quan rõ và trung thực.
- Chọn `Cả hai học phần`, `Học phần I`, hoặc `Học phần II`.
- Chọn bài học; tìm kiếm bài; xóa lựa chọn bài dễ dàng.
- Chọn độ dài lượt ôn; kiểm tra pool trước khi bắt đầu; nếu bài ít ý nền hơn số câu thì bổ sung biến thể khác nhưng không lặp nguyên câu hỏi.
- Hiển thị tiến độ, số câu, học phần, bài, dạng câu hỏi, đáp án và giải thích.
- Trả lời một lần/câu; khóa đáp án sau khi chọn; bỏ qua có đếm; kết quả không chia cho 0.
- Lưu thống kê tùy chọn nhưng không để storage lỗi chặn màn hình kết quả.
- Khi bank tải lỗi: báo nguyên nhân có thể hiểu, có nút thử lại; không để nút bắt đầu bị khóa vĩnh viễn.
- Khi bắt đầu, chuyển focus vào tiêu đề câu hỏi; feedback và kết quả có thông báo accessible.
- Dùng `textContent`/DOM API cho nội dung dữ liệu, tránh đưa nội dung Markdown thẳng vào `innerHTML`.

### 7. Thiết kế nội dung và bộ câu hỏi

#### 7.1 Độ phủ chương trình

Dùng đúng tên và số thứ tự của 18 nội dung trong Thông tư 05/2020/TT-BGDĐT:

- **Học phần I — 11 bài**: đối tượng/nhiệm vụ/phương pháp; quan điểm Mác–Lênin và Hồ Chí Minh; nền quốc phòng toàn dân/an ninh nhân dân; chiến tranh nhân dân; lực lượng vũ trang; kết hợp kinh tế–xã hội với QP-AN và đối ngoại; lịch sử nghệ thuật quân sự; biển đảo/biên giới; dân quân tự vệ/dự bị động viên/động viên quốc phòng; phong trào toàn dân bảo vệ ANTQ; bảo vệ an ninh quốc gia và trật tự an toàn xã hội.
- **Học phần II — 7 bài**: phòng chống “diễn biến hòa bình”, bạo loạn lật đổ; dân tộc/tôn giáo; môi trường; trật tự an toàn giao thông; tội phạm xâm hại danh dự/nhân phẩm; an toàn thông tin/không gian mạng; an ninh phi truyền thống.

Không gán Bài 1–10 cũ cho các chủ đề theo cảm tính. Không trộn nội dung Học phần III/IV vào bộ câu hỏi yêu cầu này.

#### 7.2 Mục tiêu khoảng 6.000 câu

- Nếu không thể xác minh độc lập 6.000 mệnh đề khác nhau, không giả vờ rằng 6.000 câu là 6.000 sự kiện độc lập.
- Có thể thiết kế một tập **ý nền có nguồn** rồi tạo các biến thể đánh giá đa dạng; phải công khai số `ý nền × dạng hỏi = tổng câu` trong README và giao diện.
- Mỗi biến thể vẫn phải là một câu hỏi hợp lệ, có đúng một đáp án đúng, bốn lựa chọn phân biệt được và giải thích; không tạo biến thể chỉ bằng cách thêm “hãy chọn đáp án đúng” vào cùng một câu.
- Phân phối câu hỏi theo đề cương và thời lượng; bảo đảm tất cả bài học đều có nội dung, không để phần dễ biên soạn chiếm hết ngân hàng.

#### 7.3 Dạng hỏi phải có

- Ghi nhớ/định nghĩa/nội dung chính.
- Nhận diện phát biểu đúng, phạm vi hoặc mục tiêu.
- **Đảo chiều**: đưa định nghĩa/mô tả làm câu dẫn và hỏi tên khái niệm; hoặc đưa tình huống rồi hỏi nguyên tắc. Đảm bảo quan hệ hai chiều không mơ hồ.
- **Liên hệ/vận dụng**: tình huống đủ dữ kiện để chọn một nguyên tắc/hành động. Với pháp luật, đáp án ưu tiên an toàn, đúng thẩm quyền, tôn trọng quyền, riêng tư và chứng cứ.
- Ghép nối khái niệm – mô tả; so sánh các cặp dễ nhầm.
- Câu “KHÔNG đúng/không thuộc” chỉ được tạo khi chính xác **một** phương án thỏa điều kiện phủ định. Không dùng ba phương án sai cùng lúc cho câu hỏi “chọn ý sai”.

#### 7.4 Giải thích và đáp án

Mỗi lời giải cần nói vì sao đáp án đúng và, khi hữu ích, chỉ ra điểm phân biệt dễ nhầm. Không chỉ chép lại phương án đúng. Phân biệt trích dẫn chính thức với diễn giải/ghi nhớ. Với số liệu, thuật ngữ pháp lý, hiệu lực và thẩm quyền: dẫn văn bản gốc và kiểm tra phiên bản hiện hành.

Không dùng giọng khẳng định quá mức với mệnh đề chưa có nguồn. Không sử dụng suy diễn về dân tộc, tôn giáo, danh dự, tội phạm hoặc hành vi của cá nhân từ tin đồn. Câu hỏi liên hệ phải trung lập, an toàn, không hướng dẫn hành vi bạo lực hay tự xử.

#### 7.5 Markdown có thể kiểm tra

Giữ dữ liệu trong Markdown với schema nhất quán, chẳng hạn:

```md
### Q000001
**Học phần:** hp1
**Chủ đề:** hp1-01
**Bài:** 1
**Nguồn kiến thức:** hp1-l01-f01
**Dạng câu hỏi:** Liên hệ
**Câu hỏi:** ...
- A) ...
- B) ...
- C) ...
- D) ...
**Đáp án:** B
**Giải thích:** ...
**Nguồn tham khảo:** Tên văn bản/giáo trình, điều/khoản hoặc bài/trang, URL
```

Tạo validator chạy được trong repo, kiểm tra tối thiểu: tổng câu, ID duy nhất, đúng hai học phần/18 bài, đúng 4 lựa chọn không trùng, đáp án hợp lệ, giải thích và nguồn không rỗng, nhóm biến thể/ý nền hợp lệ, phân bổ theo học phần và dạng hỏi. Validator cấu trúc không được quảng cáo là bằng chứng nội dung đúng.

### 8. Tư duy ngược / pre-mortem

Trước khi hoàn tất, giả định dự án đã thất bại và tìm nguyên nhân:

| Có thể thất bại vì… | Câu hỏi kiểm tra ngược | Cách khắc phục |
|---|---|---|
| 6.000 câu nhưng chỉ là lặp câu | Có bao nhiêu ý nền độc lập? Dạng hỏi có thay đổi thao tác tư duy không? | Công khai mô hình; thêm độ phủ có nguồn; loại biến thể chỉ đổi từ ngữ. |
| Đáp án sai hoặc có hai đáp án | Có phương án nhiễu nào cũng đúng theo nghĩa rộng? | Thu hẹp stem; thay distractor; yêu cầu người rà soát độc lập. |
| Câu liên hệ thiếu dữ kiện | Có đủ bối cảnh để người học suy luận mà không đoán ý người ra đề? | Bổ sung dữ kiện, xác định nguyên tắc và giải thích đường suy luận. |
| Câu đảo ý trở nên sai nghĩa | Mô tả ngược có ánh xạ duy nhất tới khái niệm không? | Gắn nhãn khái niệm rõ, kiểm tra từng lựa chọn và giải thích. |
| Luật hoặc chương trình đã đổi | Nguồn là văn bản hiệu lực hay dự thảo/bài báo cũ? | Kiểm tra cơ sở dữ liệu chính thức; ghi mốc kiểm tra; đánh dấu cần cập nhật. |
| Theme đẹp nhưng khó đọc | Text, focus, trạng thái đúng/sai có đủ tương phản trên cả ba màu? | Kiểm tra contrast, focus, zoom 200%, 360px và giảm chuyển động. |
| Fetch/Storage làm app chết | HTTP lỗi, Markdown lỗi, JSON sai hoặc storage bị tắt thì sao? | Có thông báo, retry, fallback; không chặn kết quả học. |
| Người dùng tưởng app là đáp án chính thức | UI có nêu nguồn, giới hạn và vai trò của đề cương trường không? | Gắn chú thích học liệu/không thay đề cương và dẫn nguồn. |

### 9. Acceptance criteria bắt buộc

- App tải và parse đúng số câu dự kiến; mỗi item có giải thích và thông tin nguồn.
- Hai học phần và đủ 18 bài có thể lọc độc lập; topic count khớp dữ liệu thực.
- Lượt ôn không lặp nguyên câu; xử lý trường hợp bài có ít ý nền hơn số câu đã chọn.
- Có ba giao diện chuyển đổi, lưu và khôi phục sau reload.
- Kiểm tra các luồng: tải thành công, tải lỗi, retry, chọn đáp án đúng/sai, bỏ qua câu cuối, kết quả, lượt mới, storage lỗi.
- Dùng được ở 360px và desktop, không tràn ngang; bàn phím, focus và thông báo màn hình hoạt động.
- Chạy test/linter/validator có sẵn; bổ sung kiểm tra phù hợp nếu repo chưa có. Không thêm thư viện hoặc font bên ngoài nếu không cần.
- Cập nhật README và ghi rõ cơ sở chương trình, mô hình đếm câu, giới hạn xác minh, lệnh chạy và lệnh kiểm tra.
- Nếu có điểm chưa thể xác minh chuyên môn, nêu rõ thay vì tuyên bố đã xác nhận toàn bộ.

### 10. Đầu ra cần bàn giao

1. Sửa trực tiếp repo trên nhánh hiện tại.
2. Tạo/ cập nhật file Markdown câu hỏi, có giải thích, nguồn và schema ổn định.
3. Có validator/build script tái lập được.
4. Có ghi chú nghiên cứu và file prompt tái sử dụng.
5. Chạy kiểm tra, báo cáo ngắn kết quả và liệt kê giới hạn/điểm cần giảng viên rà soát.

**Bắt đầu bằng việc đọc repo và nguồn chính thức. Sau đó triển khai, không dừng ở việc viết lại yêu cầu thành một prompt.**
