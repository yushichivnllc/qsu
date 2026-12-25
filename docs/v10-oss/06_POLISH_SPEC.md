## 06_POLISH_SPEC.md — 12 phép trau chuốt, tất cả cộng thêm, không phép nào đụng vào cấu trúc

**Mục lục:** 1 Luật chơi · 2 Mười lớp, lớp nào có việc · 3 Bảng phép trau chuốt · 4 Cách tự kiểm sau khi áp

**Trạng thái:** REDESIGN_CONSENT = **NO**. Không có phép nào dưới đây được áp dụng vào nhánh này ngoài những gì đã ghi rõ ở cột "Đã áp".

---

### 1. Luật chơi

> Nằm **trong dải giá trị đang có** là polish. Một giá trị **mới** là redesign.

Mỗi phép dưới đây chỉ được dùng lại con số **đã có** trong `styles/sky-study-poster.css:18-60`. Không sinh màu mới, cỡ chữ mới, bo góc mới, đổ bóng mới.

**Ba câu hỏi phải trả lời "không" cho mỗi phép, nếu không thì đó là redesign:**

1. Phép này có thêm một phần tử vào DOM không?
2. Phép này có đổi vị trí tương đối của hai phần tử anh em không?
3. Phép này có đưa vào một giá trị chưa từng có trong `:root` không?

---

### 2. Mười lớp — lớp nào có việc thật

| # | Lớp | Có việc? | Căn cứ |
|---|---|---|---|
| 1 | Tương phản | **Không** | 0 lỗi / 30 trạng thái, mọi cặp đều đạt AA, nhiều cặp đạt AAA |
| 2 | Chữ (typography craft) | **Có, 1 phép** | thang cỡ có 10 bậc, trong đó 3 bậc rất gần nhau |
| 3 | Giãn cách | **Có, 2 phép** | vài chỗ dùng giá trị ngoài nhịp 4 px |
| 4 | Màu | **Không** | 38 biến, không có màu nào dùng sai chỗ |
| 5 | Đổ bóng | **Không, và cấm** | 0 `box-shadow` là đặc trưng |
| 6 | Viền | **Có, 1 phép** | 2 chỗ `outline: none` thiếu chú thích lý do |
| 7 | Biểu tượng | **Không** | 9 `<symbol>` trong `index.html:20-29` (2 `glyph-b`/`glyph-c` + 7 `icon-<môn>`), đều `aria-hidden="true" focusable="false"` ở nơi dùng |
| 8 | Chuyển động | **Không** | 120 ms / 240 ms / một đường cong, `reduced-motion` tắt sạch |
| 9 | Vi mô (microcopy) | **Có, 2 phép** | 2 câu chữ có thể rõ nghĩa hơn mà không đổi nghĩa |
| 10 | Quang học (optical) | **Có, 2 phép** | canh chỉnh nhỏ ở nút và ở số lớn |

**6 lớp không có việc.** Đây là kết quả thật, không phải né tránh: bốn vòng trước đã polish kỹ, và đo đạc xác nhận điều đó.

---

### 3. Bảng phép trau chuốt

Cột **"Trong dải?"** chứng minh phép đó là polish chứ không phải redesign.

| ID | Lớp | Ở đâu | Phép | Trong dải? | Bất biến bị chạm | Đã áp |
|---|---|---|---|---|---|---|
| **P-01** | Chữ | `.cell-stat p b` (`index.html:63`) | Thêm `font-variant-numeric: tabular-nums` cho số liệu lớn để các chữ số đều bề ngang | **Có** — đây là thuộc tính hiển thị chữ số, không đổi cỡ, không đổi phông. Nhưng nó **chưa từng có** trong tệp → **ranh giới, xem ghi chú dưới bảng** | FP-4 | **Chưa** |
| **P-02** | Giãn cách | `.study-topic` (`styles/…:445`) | `padding: 4px 8px` → `padding: 8px 8px` cho đủ một bậc nhịp | **Có** — `8px` đã dùng 59 lần trong tệp | FP-9 | Chưa |
| **P-03** | Giãn cách | `.syllabus-topic` (`styles/…:423`) | `gap: 12px` giữ nguyên; `padding: 8px` giữ nguyên — **không có gì để sửa**, ghi lại để khỏi ai sửa | — | — | Không cần |
| **P-04** | Viền | `styles/…:89` `main:focus { outline: none; }` | Thêm **chú thích** giải thích vì sao bỏ viền focus ở đây (nhận focus bằng script sau khi chuyển màn) | **Có** — chỉ thêm chú thích, không đổi một thuộc tính nào | không chạm gì | Chưa |
| **P-05** | Viền | `styles/…:370` `.result-panel:focus { outline: none; }` | như P-04 | **Có** | không chạm gì | Chưa |
| **P-06** | Vi mô | `index.html:63` "biến thể câu hỏi" | Giữ nguyên nghĩa; **đề nghị không đổi** — cụm này đã dùng thống nhất ở cổng và trong tài liệu | — | FP-7 | Không cần |
| **P-07** | Vi mô | `README.md:249` "Current results are **24/24 Node tests** and **38/38 Python tests**" | Sửa thành **30/30** và **56/56**, và "all seven generator reproducibility checks" | **Có** — đây là **sai sự thật**, sửa cho đúng, không phải đổi giọng | FP-7 | **Chưa — xem `09_EXECUTION_PLAN.md` việc 3** |
| **P-08** | Vi mô | 17 chỗ ghi tổng số câu sai trong tài liệu | Thay bằng tổng đúng **30.520 / 1.176** | **Có** — sửa sai sự thật | FP-7 | Chưa |
| **P-09** | Quang học | `.button` (`styles/…:99`) | `padding: 8px 24px` đang cho chữ cái trông hơi lệch lên trên khi có dấu tiếng Việt; thêm `padding-top: 9px` | **Có** — `9px` **chưa có** trong tệp → **ranh giới, xem ghi chú** | FP-9 | Chưa |
| **P-10** | Quang học | `#cardPosition` "Thẻ 1/3.000" | như P-01, `tabular-nums` để số khỏi nhảy khi tăng | như P-01 | FP-4 | Chưa |
| **P-11** | Chữ | `styles/…` thang cỡ 15 px (8 chỗ) và 14 px (8 chỗ) | **Đề nghị không gộp** — hai bậc này đang phân biệt thân bài với nhãn điều khiển, gộp là mất thông tin | — | FP-4 | Không cần |
| **P-12** | Chữ | toàn cục | **Đề nghị không thêm bậc trung gian giữa 20 và 30 px** — đó là giá trị mới | — | FP-4 | Không cần |

**Ghi chú về ranh giới, và tôi chọn phía an toàn.** P-01, P-09, P-10 dùng thuộc tính hoặc giá trị **chưa từng xuất hiện** trong tệp. Theo đúng câu chữ của I11 — "một giá trị mới là redesign" — ba phép này **không phải polish**. Vì vậy tôi **xếp chúng vào `08_PROPOSALS.md` chứ không phải polish**, và để chúng ở trạng thái "Chưa áp". Đây là chỗ tôi tự bắt mình theo đúng luật, chứ không nới luật cho tiện.

**Vậy phép nào thật sự là polish và nên làm ngay?**

| ID | Việc | Rủi ro | Đề nghị |
|---|---|---|---|
| P-02 | `.study-topic` đệm 4px→8px | gần 0, `8px` là giá trị có sẵn | Nên làm, nhưng lợi ích nhỏ — **P2** |
| P-04, P-05 | thêm 2 dòng chú thích CSS | 0, không đổi hành vi | **Nên làm** |
| P-07 | sửa số kiểm thử trong README | 0, và hiện tại README đang **nói sai** | **Nên làm, P1** |
| P-08 | sửa 17 tổng sai trong tài liệu | 0 | **Nên làm, P1** |

**Không có phép polish thị giác nào cần làm ngay.** Đó là kết luận trung thực sau khi đo: giao diện này đã ở trạng thái tốt, và việc còn lại là **sửa cho đúng sự thật**, không phải làm cho đẹp hơn.

---

### 4. Cách tự kiểm sau khi áp bất kỳ phép nào

Chạy đúng bốn bước này, theo thứ tự. Nếu bước nào đỏ thì hoàn nguyên, không sửa tại chỗ.

```mermaid
flowchart LR
  A["1 · chụp ảnh 12 màn × 1440 và 390<br/>trước khi sửa"] --> B["2 · áp đúng 1 phép"]
  B --> C["3 · chạy khói 77 trạng thái<br/>0 lỗi console · 0 tràn · 0 axe · 0 tương phản"]
  C --> D["4 · so dấu vân tay 9 mục ở 05_DESIGN_BRIEF §2"]
  D -->|"9/9 đạt"| E["giữ"]
  D -->|"bất kỳ mục nào lệch"| F["git checkout -- tệp đó"]
```

**Lệnh cụ thể đã dùng trong phiên này** (dựng lại được):

```
node --test tests/app.test.js                      # kỳ vọng 30/30
python3 -m unittest discover -s tests -q           # kỳ vọng 56/56
for c in network gdqp os db web cg oss; do
  python3 scripts/build_${c}_question_bank.py --check   # gdqp dùng build_question_bank.py
done
node /tmp/work/smoke.mjs <repo> <out>              # kỳ vọng 77 trạng thái, 0/0/0/0
node /tmp/work/gate2.mjs <repo> <out.json>         # kỳ vọng lưới không đổi
```

**Bẫy đã gặp và phải tránh** (ghi lại để người sau khỏi mất thời gian):

- **Một lần chạy trước/sau trên màn làm bài không phải bằng chứng** — ngân hàng đề lấy ngẫu nhiên. Phải chạy **cùng một cây mã hai lần** làm đối chứng.
- **Cuộn mượt làm sai số đo focus** — tắt hoặc chờ ổn định rồi hãy đo.
- **Thanh dính trong ảnh chụp toàn trang ở 390 px là lỗi của công cụ chụp**, không phải lỗi giao diện.
- **Hình học sẽ khác mỗi khi thêm một nút** — so theo đường dẫn phần tử, đừng so theo số lượng.
- **Chữ dài tiếng Việt đừng đếm bằng mắt** — `awk length()` đếm byte UTF-8, phải dùng Python.
