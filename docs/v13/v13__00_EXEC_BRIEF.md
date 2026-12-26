---
version: V13 | repo: https://github.com/yushichivnllc/qsu@5902dca (branch arena/483023f4-qsu) | goal: sửa lại các khóa học liên quan đến lập trình phải có code và giải thích, mỗi khóa có các bài học chứ không phải tóm tắt nội dung | mode: PROPOSE (content) + ALWAYS-POLISH
date: 2026-12-25 | confidence: 0.82 | tags: E1/E2/E3/E4/E5
---

# 00 — Exec Brief (T0)

## Verdict

**Đúng như anh/chị nói: các môn lập trình hiện tại chỉ có tóm tắt định nghĩa, không có bài học nào có code — và nguyên nhân gốc là dữ liệu không có chỗ cho code.** Backtick trong `facts.tsv` của cả 7 môn = **0** [E1]; môn `web` hứa học viên "**Viết** CSS / **Dùng** JavaScript" (`courses/web/course.js:22-26`) nhưng cả 100 anchors chỉ trả lời định nghĩa 1–2 câu. Khuyến nghị: **thêm một cột `code` tuỳ chọn cho môn lập trình, hiển thị trong thẻ học hiện có, giữ nguyên ngân hàng trắc nghiệm** (phương án A, pilot `web` trước). Run này chỉ nghiên cứu + đề xuất (REDESIGN_CONSENT = NO), **chưa sửa dòng code/nội dung nào** — bộ tài liệu `docs/v13/` là sản phẩm duy nhất.

## Ba phát hiện quyết định

| # | Phát hiện | Bằng chứng |
|---|---|---|
| 1 | Không có code ở bất cứ đâu của môn lập trình: facts 0 backtick, `ques.md` 0 fenced block, mẫu `querySelector` chỉ có định nghĩa xuôi | [E1] `02_EVIDENCE_LEDGER` F-03/F-04/F-06 |
| 2 | Điểm nghẽn là cấu trúc: schema 7 cột không có field code + `factNode` chỉ render `<p>` text + generator chép explanation vào 30 biến thể — nhét mã vào explanation sẽ phá bank | [E1] F-07/F-08/F-10; `04_CAUSAL_DIAGNOSIS` §4.2 |
| 3 | Môn **Nhập môn lập trình không có trên `main`**: commit `prog` phiên trước chưa từng được push và không khôi phục được trong clone này — phải viết lại, không "khôi phục" được | [E1] F-01/F-02 (`ls courses/`, `git cat-file`) |

## Top-3 moves (Monday actions)

1. **Duyệt phương án A và pilot `web-07`** (10 anchors có mã, cổng tự động EXP-2/EXP-3 ở `09_EXPERIMENTS`) — owner: agent, 1 PR nếu đạt cổng.
2. **Quyết số phận môn `prog`**: viết lại theo format bài học mới (khuyến nghị nếu còn muốn môn này) hoặc bỏ hẳn — xem ASK.
3. **Nhân rộng theo thứ tự** `web` → `db` (SQL) → `oss` (lệnh Git) → `cg` (chỉ mã thật), mỗi môn 1 commit + test riêng như `06_POLISH_SPEC` §6.5.

**Polish delta hôm nay: 0** (đặc tả `.fact-code` ở `06_POLISH_SPEC` sẵn sàng, áp dụng cùng commit thi công đầu tiên — không thêm font/hue/shadow).

## ASK (duy nhất, post-run)

Anh/chị duyệt **phương án A** (cột `code` + khối mã trong thẻ, ngân hàng giữ nguyên, pilot `web` trước) **và** môn Nhập môn lập trình sẽ **viết lại từ đầu theo format bài học mới** chứ không khôi phục bản cũ (vốn không còn trên GitHub)?

## Round-2 options

| # | Hypothesis | Cost | Confidence | Kill-condition | Time |
|---|---|---|---|---|---|
| R2-1 | Đo người học thật (EXP-1): nhóm có mã thắng ≥10 điểm % câu đọc-mã | Cần lớp/chuyên gia ~1 ngày | p=0,45 (phụ thuộc nguồn người) | Chênh lệch <10 điểm % → bỏ A, xét PA-B | 1 tuần |
| R2-2 | Thi công PA-A cho trọn `web` rồi đo smoke + chống đoán | ~100 đoạn mã + 1 commit ống | p=0,85 | Bất kỳ cổng test/generator đỏ không sửa trong 1 commit | 2–3 ngày làm việc |
| R2-3 | Viết lại môn `prog` 200 anchors có code từ đầu | Lớn nhất (generator + nội dung + test) | p=0,70 | Phải sửa counts/deck đã khoá để vừa format → dừng xin duyệt lại | 1–2 tuần |

## Đọc tiếp

Phương án & EV: `07_OPTIONS_DECISION` · Đặc tả khối mã: `06_POLISH_SPEC` · Thí nghiệm giết/chứng: `09_EXPERIMENTS` · Rủi ro & giả định: `12_THREATS_UNCERTAINTY` · Kế hoạch tuần tự: `11_EXECUTION_PLAN`.
