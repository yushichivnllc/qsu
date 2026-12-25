## 09_EXECUTION_PLAN.md — Bảy việc, mỗi việc có người nhận, cỡ, cách kiểm và đường lùi

**Mục lục:** 1 Nguyên tắc · 2 Kế hoạch · 3 Phụ thuộc · 4 Nghiệm thu · 5 Đường lùi tổng

**Trạng thái hiện tại:** việc 1 **đã làm xong trên nhánh này**. Việc 2–7 **chưa làm**, chờ bạn cho phép.

---

### 1. Nguyên tắc xếp lịch

1. **Chức năng đúng trước, trải nghiệm sau, giao diện cuối** (I3).
2. Việc nào **không cần bạn đồng ý** thì làm trước; việc nào cần thì để sau cùng, kèm câu hỏi cụ thể.
3. Mỗi việc phải **hoàn nguyên được trong dưới 5 phút**. Việc nào không hoàn nguyên được thì phải nói rõ.
4. **Không viết thêm bộ tài liệu mới** cho tới khi việc 4 xong — nếu không thì chính kế hoạch này lại sinh ra thế hệ thứ sáu.

---

### 2. Kế hoạch

| # | Việc | Trụ cột | Ai nhận | Cỡ | Cần bạn? | Cách biết là xong | Đường lùi |
|---|---|---|---|---|---|---|---|
| **1** ✅ | **Sửa hồi quy bộ thẻ** — truyền `DECK_SIZE, subjectId` vào `buildDeck` | P_CORRECTNESS | Tôi | **xong, 5 phút** | Không | 7/7 môn hiện `Thẻ 1/3.000`; `node --test` 30/30; khói 77 trạng thái 0 lỗi | `git checkout 67b5901 -- app.js tests/app.test.js` |
| **2** | **Đưa việc 1 lên `main`** — push nhánh, mở PR, bạn merge | P_CORRECTNESS | Tôi, khi bạn cho phép | 5 phút | **Có** — bạn phải nói "đẩy đi" | `main` có `app.js:1277` đã sửa | `git revert <merge commit>` |
| **3** | **Đóng PR #32** kèm bình luận dẫn `evidence/v10/pr32-conflict.txt` | P_CORRECTNESS | Tôi, khi bạn cho phép | 5 phút | **Có** — hành động công khai trên GitHub | `gh pr list --state open` rỗng | `gh pr reopen 32` |
| **4** | **Sửa 17 chỗ tổng sai và `README.md:249`** | P_CONSISTENCY | Tôi | 30 phút | Không — sửa sai sự thật, không phải đổi nội dung | `grep -rn "15.000\|18.520\|21.520\|24.520" --include=*.md . \| grep -v v10-oss` rỗng; `node --test` 30/30 | `git checkout 67b5901 -- '*.md'` |
| **5** | **Thêm CI** chạy 30 Node + 56 Python + 7 `--check` mỗi PR | P_CAPABILITY | Tôi | 1 giờ | Không | cố tình hoàn nguyên `app.js:1277` trong nhánh thử → CI **đỏ** | xoá `.github/workflows/ci.yml` |
| **6** | **Một tệp `docs/SOURCE_OF_TRUTH.md`**, rồi cho bộ V10 trỏ về đó | P_CONSISTENCY | Tôi | 1 giờ | **Có** — vì nó thêm tệp thứ 63 | mọi con số chỉ còn **một** nơi định nghĩa | xoá tệp mới |
| **7** | **Mỗi môn 30 câu, mời người có chuyên môn đọc** | P_CORRECTNESS | **Bạn**, hoặc người bạn mời | 30 câu × 7 môn = 210 câu | **Có** — chỉ bạn mới mời được | có một bản nhận xét bằng chữ, có tên người đọc | không có gì để hoàn nguyên |

**Ngoài kế hoạch, chờ bạn trả lời `08_PROPOSALS.md`:** ĐX-01 (lưới cổng), ĐX-02 (mục lục màn Học), ĐX-04 (chú thích viền focus), ĐX-05 (`tabular-nums`).

---

### 3. Phụ thuộc

```mermaid
flowchart LR
  V1["1 · sửa bộ thẻ ✅"] --> V2["2 · đưa lên main"]
  V2 --> V5["5 · thêm CI"]
  V3["3 · đóng PR #32"] -.độc lập.-> V2
  V4["4 · sửa 17 số sai"] --> V6["6 · SOURCE_OF_TRUTH"]
  V6 --> VX["từ nay cập nhật tại chỗ,<br/>không sinh bộ tài liệu mới"]
  V7["7 · người duyệt nội dung"] -.độc lập, quan trọng nhất.-> V1
  P["08_PROPOSALS · ĐX-01…05"] -.chờ bạn trả lời.-> V4
```

| Quan hệ | Vì sao |
|---|---|
| 1 → 2 | bản sửa phải có trên nhánh rồi mới mở PR được |
| 2 → 5 | CI chỉ có nghĩa khi nó canh `main`; và phải có việc 1 trên `main` để thử "cố tình làm hỏng thì CI có đỏ không" |
| 4 → 6 | phải sửa hết số sai **trước**, rồi mới lập nguồn sự thật — nếu không thì nguồn sự thật chép lại số sai |
| 7 độc lập | không phụ thuộc gì, và là việc **duy nhất** tôi không làm thay bạn được |

---

### 4. Nghiệm thu — "xong" nghĩa là gì, đo bằng lệnh nào

| # | Lệnh nghiệm thu | Kỳ vọng |
|---|---|---|
| 1 | mở Flashcard ở cả 7 môn, đọc `#cardPosition` | `Thẻ 1/3.000` ×7 |
| 1 | `node --test tests/app.test.js` | `# pass 30`, `# fail 0` |
| 1 | hoàn nguyên `app.js:1277` rồi chạy lại | **phải có 1 đỏ** — chứng minh kiểm thử thật sự canh |
| 2 | `git log origin/main --oneline -1` | chứa commit sửa bộ thẻ |
| 3 | `gh pr list --state open` | rỗng |
| 4 | `grep -rn "24.520" --include=*.md . \| grep -v v10-oss` | rỗng |
| 4 | `grep -n "24/24\|38/38" README.md` | rỗng |
| 5 | hoàn nguyên `app.js:1277` trong nhánh thử, đẩy lên | CI **đỏ**; khôi phục → CI **xanh** |
| 6 | `grep -c "30.520" docs/SOURCE_OF_TRUTH.md` | ≥1, và mọi tệp khác **không còn định nghĩa lại** con số này |
| 7 | có tệp nhận xét của người đọc, ghi rõ đã đọc những câu nào | tồn tại, có tên người đọc |

**Cổng nghiệm thu chung, phải xanh sau mỗi việc chạm mã:**

```
node --test tests/app.test.js                   # 30/30
python3 -m unittest discover -s tests -q        # 56/56
python3 scripts/build_question_bank.py --check  # + 6 trình sinh còn lại, tất cả OK
node /tmp/work/smoke.mjs <repo> <out>           # 77 trạng thái · 0 console · 0 tràn · 0 axe · 0 tương phản
```

---

### 5. Đường lùi tổng — nếu mọi thứ hỏng cùng lúc

| Tình huống | Cách lùi | Thời gian |
|---|---|---|
| Bản sửa bộ thẻ gây lỗi ở đâu đó chưa lường | `git revert <commit sửa>` trên `main` | 2 phút |
| CI chặn nhầm mọi PR | xoá `.github/workflows/ci.yml` | 1 phút |
| Sửa tài liệu làm hỏng liên kết | `git checkout <commit trước> -- '*.md'` | 2 phút |
| Tệp `SOURCE_OF_TRUTH.md` gây nhầm lẫn | xoá tệp | 1 phút |
| Tất cả cùng lúc | `git reset --hard 67b5901` trên nhánh làm việc — **chỉ trên nhánh này, không đụng `main`** | 3 phút |

**Không có việc nào trong kế hoạch này là cửa một chiều**, trừ hai ngoại lệ đã ghi rõ:

- **Việc 7** (nhờ người duyệt nội dung) không có gì để hoàn nguyên — đó là việc đọc, không phải việc mã.
- **Imp-11, giấy phép repo** (không nằm trong kế hoạch 7 việc này): gỡ tệp `LICENSE` thì được, nhưng ai đã kịp dùng mã trong thời gian đó thì không thu lại được. Vì vậy nếu làm, phải nghĩ kỹ **trước**.

---

### 6. Cái kế hoạch này **cố tình không** có

| Không có | Vì sao |
|---|---|
| Mốc thời gian theo ngày | Tôi không biết bạn rảnh ngày nào, và bịa ra "thứ Tư" là con số không có căn cứ |
| Ước lượng bằng điểm story | Không có dữ liệu vận tốc nào trong repo để quy đổi |
| Việc "làm đẹp giao diện" | REDESIGN_CONSENT = NO, và đo đạc cho thấy không có phép polish thị giác nào cần làm ngay (`06_POLISH_SPEC.md` §3) |
| Viết bộ tài liệu V11 | việc 6 sinh ra chính là để **không** phải làm việc đó lần nữa |
