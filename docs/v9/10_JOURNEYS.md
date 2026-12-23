## 10_JOURNEYS.md — Ba luồng chính; polish không thêm hay bớt bước nào

### 1. Học một chủ đề

```mermaid
flowchart LR
  A[Chọn môn] --> B[Giới thiệu] --> C[Học]
  C --> D{Đọc xong chủ đề?}
  D -- Có --> E[Đánh dấu đã học]
  D -- Chưa --> C
  E --> F[Flashcard hoặc Trắc nghiệm của chủ đề]
  C -. lỗi tải .-> G[Báo lỗi, Thử lại] --> C
```

| Bước | Điểm vướng | Đã làm | Còn lại |
|---|---|---|---|
| Chọn môn | Nhãn và nút rơi dòng | P01, P02 | MON-C |
| Giới thiệu | Hàng chủ đề không giống nút | P09 | — |
| Học | Viền mục quá mờ, dòng dài | P13, P33 | HOC-A |

### 2. Ôn bằng Flashcard

```mermaid
flowchart LR
  A[Giới thiệu] --> B[Tải bộ thẻ] --> C[Mặt trước] --> D[Lật thẻ]
  D --> E{Nhớ không?}
  E -- Nhớ --> F[Đã thuộc] --> C
  E -- Chưa --> G[Chưa thuộc] --> C
  B -. quá 60 giây hoặc lỗi .-> H[Báo lỗi, Thử lại] --> B
```

| Bước | Điểm vướng | Đã làm | Còn lại |
|---|---|---|---|
| Tải bộ thẻ | GDQP chờ 4,5 giây trong điều kiện máy chậm giả lập | — | S6 |
| Chấm thẻ | Nhãn nút rơi 2 dòng ở 390 px | P19 giữ dấu ✓ đi cùng chữ | THE-A |

### 3. Làm trắc nghiệm

```mermaid
flowchart LR
  A[Tạo lượt] --> B[Chọn học phần, chủ đề, số câu] --> C[Câu hỏi]
  C --> D[Trả lời hoặc bỏ qua] --> E[Giải thích và nguồn]
  E --> F{Hết câu?}
  F -- Chưa --> C
  F -- Rồi --> G[Kết quả] --> H[Ôn lại câu sai và bỏ qua] --> C
```

| Bước | Điểm vướng | Đã làm | Còn lại |
|---|---|---|---|
| Chọn chủ đề | Chủ đề đang chọn khó nhận ra | P22 | — |
| Trả lời | Chữ cái nhảy khi có kết quả | P25 | — |
| Trả lời | Đoán được nhờ độ dài | — | S1 |
| Giải thích | Phải cuộn ở 1440×900 | P26 rút 10 px | LAM-B |

Tỷ lệ bỏ dở ở từng bước: [UNKNOWN: không có analytics].
