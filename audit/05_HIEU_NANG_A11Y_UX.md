# 05 · Hiệu năng, accessibility và UX

**Điều kiện đo:** máy chủ tĩnh cục bộ có gzip, Chrome headless 158, Lighthouse 13.9.1, axe-core 4.14.1. Đây là số lab. Không có dữ liệu người dùng thật; trên Pages và thiết bị thật số tuyệt đối sẽ khác.

## 1. Tải trang lần đầu

| Chỉ số (Lighthouse) | Di động (mô phỏng) | Desktop |
|---|---|---|
| Điểm | Performance, Accessibility, Best practices, SEO đều 100 | Performance 75–88 |
| FCP / LCP | 0,9 s / 1,9 s | LCP 0,3 s |
| TBT / CLS | 10 ms / 0 | 290–610 ms / 0 (dao động lớn giữa các lần) |
| Dung lượng | 946 KiB | |

Lighthouse ước tính phí ảnh 573–635 KiB. Ngoài ra có 11 KiB CSS thừa, khoảng 300 ms chặn hiển thị, và ảnh thiếu `width`/`height`.

### LCP: đang tải sai thứ tự

- Phần tử LCP là ảnh thẻ môn đầu tiên, nhưng ảnh này bị `loading="lazy"` (`index.html:61`).
- Ảnh hero của khu **đang ẩn** lại được preload (`index.html:9`) và có sẵn `src` (dòng 95), nên tải 247 KB mà chưa ai thấy.

**Bản vá ba bước** (thử trên bản sao, không sửa repo):
1. Bỏ `<link rel="preload">` (dòng 9) và `src` tĩnh của `#heroImage` (dòng 95). `app.js:429` đã gán `src` khi chọn môn.
2. Bỏ `loading="lazy"` ở ba ảnh thẻ (dòng 61, 67, 73), thêm `fetchpriority="high"` cho ảnh đầu.
3. Chuyển hai ảnh ngang của thẻ sang WebP rộng 800 px, q80: 287 → 66 KB và 398 → 87 KB.

| Bản (trung vị 3 lần, di động) | Dung lượng | LCP mô phỏng | LCP throttle áp thật |
|---|---:|---:|---:|
| Hiện tại | 946 KiB | 1,84 s | 5,71 s |
| Chỉ bước 1–2 | 705 KiB | 3,23 s | 4,44 s |
| Cả bước 1–3 | **186 KiB** | **1,59 s** | **2,12 s** |

Đã kiểm: chọn môn xong ảnh hero vẫn hiện, 10/10 test JS đạt. Làm riêng bước 1–2 cho kết quả trái chiều giữa hai cách đo, vì vậy nên làm cả ba cùng lúc. Nếu sắp chuyển sang theme 07B (không dùng ảnh raster) thì không cần bản vá này.

Ảnh hero và ảnh thẻ Mạng (tải sau khi chọn môn) cũng giảm được: 247 → 81 KB và 336 → 75 KB khi chuyển WebP 800 px.

### TBT desktop

Lớp nền caro `body::before` (`sky-study-poster.css`, từ dòng 1604) là nguồn chính. Thử tắt riêng lớp này: Performance 75–78 → 87–94, TBT 532–631 → 202–305 ms.

## 2. Tải ngân hàng sau khi chọn môn

| Môn | Gốc / gzip | Sẵn sàng: desktop / CPU chậm 4× + 1,6 Mbps | Long task dài nhất |
|---|---|---|---|
| GDQP | 9,6 MB / ~328 KB | 372 / 2.861 ms | 89 / 624 ms |
| Mạng | 4,3 MB / ~147 KB | 152 / 2.097 ms | 0 / 276 ms |
| HĐH | 10,5 MB / ~310 KB | 293 / 2.784 ms | 113 / 604 ms |

Với cấu hình di động của Lighthouse, thao tác chọn môn HĐH có TBT 1.200 ms và INP 230 ms (ngưỡng tốt của [INP](https://web.dev/articles/vitals) là ≤200 ms). Nguyên nhân là tải, phân tích và kiểm tra cùng chạy trên main thread (`app.js:923-969`), và `fetch` không có timeout.

## 3. Accessibility

axe quét 5 trạng thái (cổng môn, cài đặt, quiz, phản hồi, kết quả) ở 1440 và 390 px. Chỉ có một lưu ý best-practice là `page-has-heading-one`: trừ màn cài đặt, không trạng thái nào có `h1` (`h1` nằm trong hero). Không lỗi console, không tràn ngang. Kiểm tay phát hiện thêm:

| Vấn đề | Liên quan | Bằng chứng | Sửa |
|---|---|---|---|
| Trả lời bằng Enter thì focus rơi về `body`; Tab tiếp theo nhảy tới "Bỏ qua câu này" | WCAG 2.4.3 | Đã tái hiện; nút bị `disabled` (`app.js:651`) | Chuyển focus sang phần giải thích hoặc nút "Câu tiếp theo" |
| Cuộn mượt bằng JS không tôn trọng `prefers-reduced-motion` | WCAG 2.3.3 (AAA) | `app.js:594, 728, 735, 775, 811, 849`; đã thử headless | Chọn `behavior` theo `matchMedia` |
| Chữ 7 px (slogan header, nhãn học phần và chủ đề trong quiz), 8 px "TIẾN ĐỘ"; 49 khai báo `font-size` ≤9 px | Khả năng đọc | Đo ở 390 px | Tối thiểu 12 px |
| Đáp án đúng chỉ khác hàng kẻ sọc ở độ đậm nền 1,05:1, còn lại nhờ dấu ✓ | WCAG 1.4.1 đạt nhờ ✓/×, nhưng tín hiệu yếu | CSS 1771–1780, `evidence/shots/feedback-1440.png` | Đổi viền và nền rõ hơn, thêm chữ "Đáp án đúng" |
| Nội dung live region được chèn khi khối còn `hidden` | Có thể không được đọc (chưa thử screen reader) | `app.js:670-671` | Bỏ `hidden` trước rồi mới chèn |
| Chữ cái A–D bị `aria-hidden`, nhưng phản hồi nói "đáp án B)" | Người dùng screen reader khó đối chiếu | `app.js:634` | Đưa chữ cái vào tên nút |
| `#gateStatus` có `role="status"` nhưng không bao giờ đổi | | `index.html:79` | Bỏ role hoặc dùng để báo trạng thái tải |

Kích thước chạm (đo ở 390 px) đạt [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html): hai phần tử thấp hơn 24 px là link "Lên đầu trang" (11 px, đạt theo ngoại lệ khoảng cách) và ô tìm kiếm (20 px, nhưng nhãn bao quanh cao 47 px). "Đổi môn", "Bỏ qua" (25 px) và "Cài đặt lượt ôn" (29 px) thấp hơn mức 44 px nên có.

## 4. UX

**Lỗi đã tái hiện trong trình duyệt:**

| Lỗi | Chi tiết | Sửa |
|---|---|---|
| Thẻ học phần hiện "0 câu" khi ngân hàng đang tải (cả 3 môn) | `updateCounts` so object `subject` với chuỗi (`app.js:346-352`) | So với `activeSubject` |
| Tìm chủ đề phân biệt dấu | "quốc phòng" ra 3 kết quả, "quoc phong" ra 0 (`app.js:483-495`) | Chuẩn hoá NFD, bỏ dấu, đổi đ → d ở cả hai phía |
| Không có kết quả thì lưới trống, chỉ còn bộ đếm "0 chủ đề" | | Thêm dòng gợi ý và nút xoá tìm kiếm |
| Bỏ chọn chủ đề, bộ lọc học phần vẫn còn | GDQP còn 10/17 chủ đề | Trả về "Tất cả" |
| Không có URL/lịch sử: nút Back rời khỏi app, tải lại thì mất lượt | | `history.pushState` theo màn, lưu lượt vào `sessionStorage` |

**Trải nghiệm:**
- "Cài đặt lượt ôn" hoặc đổi môn là mất lượt đang làm, không hỏi lại.
- Không xem lại được câu sai sau lượt. Không có phím 1–4.
- Thống kê đúng/sai được lưu nhưng không hiển thị.
- Di động 390×844: màn đầu của quiz chỉ thấy trọn đáp án A và B. Phần giải thích nằm dưới mép màn hình.
- Desktop: sau khi tự cuộn, header dính che phần trên của tiêu đề quiz.

**Đang làm tốt:** luồng ba bước rõ ràng, có tiến độ, giải thích kèm nguồn, có bỏ qua và làm lại, lỗi tải có nút thử lại.
