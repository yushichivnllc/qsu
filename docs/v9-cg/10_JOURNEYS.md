## 10_JOURNEYS.md — Ba luồng của khóa mới; dùng đúng các bước của năm môn cũ

### 1. Học một chủ đề

```mermaid
flowchart LR
  A[Chọn Môn 06] --> B[Giới thiệu] --> C[Học: 10 ý]
  C --> D[Đánh dấu đã học] --> E[Chủ đề sau]
  D --> F[Flashcard hoặc Trắc nghiệm của chủ đề]
  C -. lỗi tải .-> G[Thử lại] --> C
```

| Bước | Điểm vướng | Đã làm | Còn lại |
|---|---|---|---|
| Chọn môn | Thẻ đứng một mình ở hàng hai | P41 | MON-D |
| Giới thiệu | Header xuống 2 dòng trên điện thoại | P35, P36 | — |
| Học | Công thức lẫn trong câu | Viết không gạch dưới, nêu tên biến | HOC-D |

### 2. Ôn bằng Flashcard

```mermaid
flowchart LR
  A[Giới thiệu] --> B[Tải 3.000 thẻ] --> C[Mặt trước] --> D[Lật]
  D --> E{Nhớ không?}
  E -- Nhớ --> F[Đã thuộc] --> C
  E -- Chưa --> G[Chưa thuộc] --> C
  B -. lỗi hoặc quá 60 giây .-> H[Thử lại] --> B
```

| Bước | Điểm vướng | Đã làm | Còn lại |
|---|---|---|---|
| Vòng đầu | Dễ gặp lại một ý quá sớm | Vòng 1 đi qua đủ 100 ý trước khi lặp | — |
| Chấm thẻ | Nhãn nút rơi 2 dòng ở 390 px | — | THE-A |
| Quay lại hôm sau | Mất tiến độ | Đã thử: tải lại trang vẫn còn "Đã thuộc 1/3.000" | — |

### 3. Làm trắc nghiệm

```mermaid
flowchart LR
  A[Giới thiệu] --> B[Chọn học phần và số câu] --> C[Trả lời]
  C --> D[Đúng hoặc sai, giải thích, nguồn] --> E{Còn câu?}
  E -- Còn --> C
  E -- Hết --> F[Kết quả] --> G[Ôn lại câu sai]
```

| Bước | Điểm vướng | Đã làm | Còn lại |
|---|---|---|---|
| Chọn học phần | — | 2 học phần, mỗi phần 1.500 câu | — |
| Trả lời | Đoán được nhờ độ dài | Phương án dài nhất chỉ đúng 24,0% | K3 cho môn cũ |
| Đọc giải thích | Chữ báo sai hơi tối | P37 | LAM-B |

Cả ba luồng chạy được chỉ bằng bàn phím. [E2]
