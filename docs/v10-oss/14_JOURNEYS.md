## 14_JOURNEYS.md — Bốn hành trình, đếm từng lần bấm, và chỗ người dùng phải cuộn nhiều nhất

**Mục lục:** 1 Bốn hành trình · 2 Học · 3 Flashcard · 4 Làm bài · 5 Kết quả · 6 So sánh · 7 Ba chỗ vơi · 8 Hành trình người bảo trì

**Viết tắt.** Đo bằng cách thao tác thật trên trình duyệt ở 1440×900 và 390×844, môn `oss`, ngày 25-12-2026. [E1 `evidence/v10/journeys.json`, `evidence/v10/cogload.json`]

---

### 1. Bốn hành trình, nhìn một lượt

```mermaid
journey
  title Bốn hành trình chính của người học
  sheet A · Học một chủ đề
    Mở trang: 5: người học
    Chọn môn (1 bấm): 5: người học
    Chọn "Học" (1 bấm): 5: người học
    Đọc 10 ý (cuộn 6,5 màn ở điện thoại): 2: người học
  sheet B · Lật thẻ
    Chọn môn (1 bấm): 5: người học
    Chọn "Flashcard" (1 bấm): 5: người học
    Tự trả lời rồi lật (1 bấm): 4: người học
    Đánh dấu đã thuộc (1 bấm): 4: người học
  sheet C · Làm một lượt 30 câu
    Chọn môn (1 bấm): 5: người học
    Chọn "Trắc nghiệm" (1 bấm): 5: người học
    Chọn cỡ 30 (1 bấm): 5: người học
    Bấm bắt đầu (1 bấm): 5: người học
    Trả lời 30 câu (30 bấm): 3: người học
    Xem kết quả (1 bấm): 5: người học
  sheet D · Ôn lại câu sai
    Xem danh sách câu sai (cuộn dài): 2: người học
    Bấm "Ôn lại 25 câu sai/bỏ qua" (1 bấm): 5: người học
```

---

### 2. Hành trình A — Học một chủ đề

| Bước | Bấm | Màn |
|---|---:|---|
| Mở `index.html` | 0 | cổng chọn môn, 7 thẻ |
| Bấm thẻ môn 07 | 1 | giới thiệu khoá |
| Bấm "Vào học →" | 2 | màn Học |
| **Tổng để tới chữ đầu tiên** | **2** | |

**Đo được trên màn Học:**

| Chỉ số | 1440 | 390 |
|---|---:|---:|
| Số chủ đề trong bộ chọn | 10 | 10 |
| Số ý kiến thức hiển thị cùng lúc | 10 | 10 |
| Số chữ | **1.376** | **1.372** |
| Số ký tự | 6.390 | 6.382 |
| Số phần tử tương tác | 19 | 10 |
| Số tiêu đề | 1 `h1` + 10 `h2` | như nhau |
| **Số màn phải cuộn** | **4,20** | **6,48** |

**Nhận xét.** Vào màn rất nhanh (2 bấm) — đó là điểm mạnh. Nhưng **toàn bộ 10 ý được đổ ra cùng lúc**, nên ở điện thoại người học phải cuộn **6,48 màn** mới hết chủ đề 1 trong 10. Đây là hành trình nặng nhất ứng dụng, và là lý do ĐX-02 tồn tại.

---

### 3. Hành trình B — Lật thẻ

| Bước | Bấm | Màn |
|---|---:|---|
| Bấm thẻ môn 07 | 1 | giới thiệu |
| Bấm "Lật thẻ →" | 2 | màn Flashcard, thẻ đầu tiên đã hiện |
| Bấm "Lật thẻ" | 3 | hiện đáp án |
| **Tổng để thấy đáp án đầu tiên** | **3** | |

**Trạng thái đo được trên màn Flashcard** (sau khi sửa hồi quy F01):

| Chỉ số | Trước khi sửa | Sau khi sửa |
|---|---|---|
| Vị trí | `Thẻ 1/2.980` | **`Thẻ 1/3.000`** |
| Vòng | `Vòng 1/60` | **`Vòng 1/30`** |
| Tiến độ đã thuộc | `Đã thuộc 0/3.000` | như nhau |
| Câu dẫn | "3.000 thẻ = 100 ý kiến thức × 30 cách hỏi." | như nhau |

**Đây là bằng chứng nhìn thấy được của bản sửa F01** — và cũng cho thấy vì sao lỗi đó tệ đến thế: màn hình **tự nói hai con số mâu thuẫn nhau** ngay trên cùng một dòng.

**Ma trận bấm ở 390 px:** 4 nút một hàng (`← Trước` · `Chưa thuộc` · `Đã thuộc ✓` · `Sau →`), trong đó **hai nút giữa xuống 2 dòng chữ**. Vùng chạm vẫn ≥44 px nên đạt, nhưng đây là chỗ chật nhất của màn này.

---

### 4. Hành trình C — Làm một lượt 30 câu

| Bước | Bấm | Cộng dồn |
|---|---:|---:|
| Bấm thẻ môn 07 | 1 | 1 |
| Bấm "Trắc nghiệm" | 1 | 2 |
| Chọn cỡ "30 gọn" | 1 | 3 |
| Bấm "Bắt đầu" | 1 | 4 |
| Trả lời 30 câu | 30 | 34 |
| Bấm "Xem kết quả →" | 1 | **35** |

**Đo được:**

| Chỉ số | 1440 | 390 |
|---|---:|---:|
| Tổng lần bấm để xong lượt 30 câu | **35** | **35** |
| Số phương án mỗi câu | 4 | 4 |
| Số chữ trên màn làm bài | 207 | 177 |
| **Số màn phải cuộn** | **1,00** | **1,35** |
| Lỗi console trong cả lượt | 0 | 0 |

**Nhận xét.** **35 lần bấm cho 30 câu** nghĩa là chỉ **5 lần bấm ngoài việc trả lời** — tỉ lệ rất tốt, và như nhau ở cả hai bề rộng. Màn làm bài vừa đúng một màn hình desktop, không phải cuộn. Đây là hành trình được thiết kế tốt nhất trong bốn hành trình.

**Một chỗ đáng khen nữa:** sau câu 30, nút đổi nhãn từ "Câu tiếp theo →" sang **"Xem kết quả →"** — người dùng không phải đoán.

---

### 5. Hành trình D — Xem kết quả và ôn lại

Xem bằng mắt ở `docs/v10-oss/evidence/after/shots/result-1440.png`:

| Thành phần | Có | Ở đâu |
|---|---|---|
| Tiêu đề kết quả **đổi theo điểm số** | ✅ | `app.js:719` — ≥80%: "Quá tốt — kiến thức vào guồng rồi!" · ≥55%: "Tiến bộ tốt, cứ giữ nhịp nhé!" · dưới 55%: "Mỗi lượt ôn là một bước tiến" |
| Câu tóm tắt "Bạn trả lời đúng X trên 30 câu…" + gợi ý bước tiếp theo | ✅ | `app.js:720-721` |
| Ba số: `% điểm đúng` · `x/30 trả lời đúng` · `đã bỏ qua` | ✅ | `index.html:445` |
| Ba nút: `Làm lượt mới` (`#again`) · `Ôn lại N câu sai/bỏ qua` (`#retryWrong`) · `Đổi chủ đề` (`#reviewSetup`) | ✅ | `index.html:446`, nhãn đặt ở `app.js:708` |
| Danh sách "Xem lại câu sai và câu bỏ qua", mỗi câu một dòng có nhãn `Sai` | ✅ | `index.html:447` |

**Đo được ở lượt thử:** 17% điểm đúng, 5/30 trả lời đúng, 0 bỏ qua — vì tôi bấm đại đáp án đầu tiên cho nhanh, không phải vì đề khó. Chính vì 17% < 55% nên tiêu đề hiện ra là nhánh thấp nhất, "Mỗi lượt ôn là một bước tiến" — một lựa chọn câu chữ **tử tế**, không mắng người học khi họ làm kém.

**Chỗ yếu:** danh sách câu sai **không gom theo chủ đề**, nên với 30 câu sai thì đó là 30 dòng liền nhau. Và màn kết quả dài — phải cuộn để xem hết. Đây là trừ điểm đã ghi ở `10_SCORES.md`.

---

### 6. Bảng so sánh bốn hành trình

| Hành trình | Bấm tối thiểu | Màn cuộn @390 | Tải chữ | Đánh giá |
|---|---:|---:|---|---|
| A · Học | **2** | **6,48** | 1.376 chữ | vào nhanh, **đọc nặng** |
| B · Flashcard | **3** | 1,51 | 268 chữ | **gọn và tốt**, từng sai con số (đã sửa) |
| C · Làm bài 30 câu | **35** (5 ngoài trả lời) | 1,35 | 177 chữ | **tốt nhất ứng dụng** |
| D · Kết quả → ôn lại | **1** (từ màn kết quả) | dài | danh sách | hành động đúng, nhưng **danh sách chưa gom nhóm** |

---

### 7. Ba chỗ vơi (friction) thật, xếp theo mức

| # | Chỗ vơi | Số đo | Mức | Sửa được bằng polish? |
|---|---|---|---|---|
| 1 | **Màn Học ở điện thoại phải cuộn 6,48 màn** cho một chủ đề | `cogload.json` | **P2** | **Không** — cần đổi cấu trúc, xem ĐX-02 |
| 2 | **Cổng ở 320×568 mất hẳn ô thống kê**, ở ≤899 px mất dòng "từ 1.176 ý kiến thức nền" | `styles/…:537`, `:648-651`, đo 11 khung nhìn | **P1** | **Có** — đây là lỗi đúng đắn, xem ĐX-07 |
| 3 | **Danh sách câu sai ở màn kết quả không gom theo chủ đề** | xem `result-1440.png` | P3 | **Không** — thêm cấu trúc, cần đồng ý |

**Ngoài ba chỗ trên, tôi không tìm thấy chỗ vơi nào đo được.** Đường vào mọi màn đều ≤3 lần bấm, không có màn nào phải cuộn ngang, không có nút nào dưới 44 px, và không có lỗi console nào trong bất kỳ hành trình nào.

---

### 8. Hành trình của người bảo trì — hành trình thứ năm, ít ai để ý

| Bước | Việc người bảo trì phải làm | Ma sát đo được |
|---|---|---|
| 1 | Clone repo | **clone nông 1 commit** trong sandbox — phải `git fetch --unshallow` mới nghiên cứu được (F09) |
| 2 | Biết repo có gì | **62 tệp tài liệu, 4 thế hệ**, 17 con số mâu thuẫn — không biết tin tệp nào (F03, F04) |
| 3 | Chạy kiểm thử | phải **gõ tay** 3 lệnh; không có CI (F06) |
| 4 | Thêm một môn | 3 nơi phải sửa, cộng **nơi thứ tư** là chỗ gọi `buildDeck` mà không ai biết cho tới hôm nay (F01) |
| 5 | Biết con số nào đúng | tổng đúng **30.520 / 1.176** không có trong tệp `.md` nào (F03) |

**Đây mới là hành trình tốn kém nhất của repo này, và nó không dành cho người học.** Ba chỗ vơi ở §7 là chuyện nhỏ so với năm bước ở đây.
