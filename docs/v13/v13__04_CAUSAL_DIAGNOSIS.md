---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 04 — Causal Diagnosis (P6)

## 4.1 DAG (mũi tên = "góp phần gây ra")

```
Schema 7 cột không có field code ──┐
                                    ├──► facts.tsv chỉ chứa định nghĩa văn xuôi
Generator ép 7 cột, chép explanation vào 30 biến thể ──┘            │
                                                                      ▼
factNode render mọi trường bằng <p> textContent ──► Học đọc như danh sách "Ý n/N"
                                                                      │
Outcome hứa "Viết CSS / Dùng JavaScript" (course.js) ────────────────┤
                                                                      ▼
                                    Người học không thấy mã nào để đọc/bắt chước
                                                                      │
                                                                      ▼
                        P0-1: Môn lập trình không dạy được kỹ năng lập trình
```

## 4.2 Bottleneck singleton (đúng 1, có justification)

**`factColumns` không có trường `code` [ESTABLISHED CAUSE].** Justification: đây là điểm nghẽn duy nhất mà mọi đường sửa khác đều phải đi qua.

- Nếu chỉ **viết lại nội dung** (nhét mã vào `explanation`): mã thành một đoạn văn xuôi trong `<p>` (F-08), lại bị generator chép vào lời giải của cả 30 biến thể (F-10) — ngân hàng phình ra, và độ dài phương án bị lệch (F-12 đang ở 64.9% cho `web`).
- Nếu chỉ **sửa renderer**: không có dữ liệu mã để render (F-03: backtick = 0).
- Nếu chỉ **thêm trường `code` vào schema**: renderer hiện tại bỏ qua trường lạ — `factNode` không đọc nó (F-08).
- Ngược lại, **schema theo môn đã có tiền lệ** (`gdqp` khác cột, F-07) và `parseFacts` map cột theo khai báo của từng môn (`app.js:795`) — nên mở rộng schema là cánh cửa rẻ nhất, mỗi môn tự chọn.

## 4.3 5-Why cho P0-1

1. *Vì sao người học môn `web` không thấy code nào?* — Vì `facts.tsv` không chứa đoạn mã nào (backtick 0/100, F-03).
2. *Vì sao facts không chứa mã?* — Vì schema 7 cột không có chỗ cho nó, và mọi trường text đều bị generator dùng làm phương án/lời giải (F-07, F-10).
3. *Vì sao schema không có chỗ cho mã?* — Vì thiết kế gốc coi Học là "đọc ý kiến thức nền" để nuôi ngân hàng trắc nghiệm (S01, README dòng 17), không phải dạy kỹ năng.
4. *Vì sao thiết kế gốc như vậy?* — Vì môn đầu tiên (`network`) là môn khái niệm; khi thêm môn `web` ở commit `387aca9`, pattern 7 cột được nhân bản nguyên xi (F-11).
5. *Vì sao không ai sửa từ 2026-12-19 đến nay?* — Không có issue nào mô tả vấn đề này (0 issues, F-15); người dùng hiện tại là người đầu tiên nêu. **Root cause:** pattern dữ liệu của môn khái niệm bị áp cho môn kỹ năng, và không có kênh phản hồi nào bắt lỗi này.

## 4.4 Severity

| Gap | Severity | Lý do ([E1]) |
|---|---|---|
| **P0-1** Môn lập trình không có code; Học là tóm tắt định nghĩa dù outcome hứa kỹ năng hành động | P0 | Chặn primary journey của môn `web`: học xong vẫn không đọc/viết được một đoạn CSS/JS mẫu (F-03, F-05, F-06) |
| **P0-2** Không có đường dữ liệu/hiển thị cho code (schema + renderer + generator khoá chặt) | P0 | Mọi cách sửa nông đều vỡ generator hoặc thành văn xuôi (F-07, F-08, F-10) — phải sửa ở bottleneck |
| **P0-3** Môn Nhập môn lập trình không tồn tại trên `main`; commit cũ không khôi phục được | P0 (phạm vi) | `courses/prog/` vắng mặt, `80c41df` không phải object hợp lệ trong clone này (F-01, F-02) |
| P1-1 | Ngân hàng trắc nghiệm `web` (64.9%) và `db` (59.4%) đoán được quá dễ | F-12; có workaround (vẫn học được) nên P1, nhưng là ràng buộc khi thêm code |
| P1-2 | Không có câu hỏi dạng "đoạn mã này cho kết quả gì" — ngân hàng chỉ đo nhận biết định nghĩa | Mẫu Q001805 (F-04) |
| P2-1 | Tên gọi trên UI là "Ý n/N" thay vì ngôn ngữ bài học | F-09; đổi chữ là polish copy, không đổi cấu trúc |

## 4.5 Counterfactual "do nothing" 6 tháng

[Mức tin cậy: suy luận E2, p=0,70] Môn `web` tiếp tục là môn được giới thiệu bằng động từ hành động nhưng dạy bằng định nghĩa; người học quen "ôn thi trắc nghiệm" hơn "học lập trình". Nếu sau đó thêm môn `prog` theo pattern cũ, lỗi nhân đôi: hai môn lập trình đều không có mã. Chi phí sửa muộn ≈ chi phí sửa nay (nội dung 100 anchors chưa lớn), nhưng nợ kỳ vọng với người dùng tăng.

## 4.6 Exit gate P6

- [x] DAG có · bottleneck singleton duy nhất kèm justification · 5-Why cho P0-1
- [x] Mọi gap có severity + verify token
- [x] Counterfactual "do nothing" ghi rõ
