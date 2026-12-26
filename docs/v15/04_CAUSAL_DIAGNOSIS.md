---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.88
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Không có P0; nút thắt duy nhất là hệ breakpoint vô danh desktop-first làm chi phí bảo trì tăng theo số khóa.
**Bằng chứng:** QA 9/9 [E1-R-LOCAL]; grep breakpoint [E1] (`02` F-05).
**Việc cần làm:** xử lý ở mức tài liệu/token dần (`08`, `11`), không đổi hành vi kỳ này.

# 04 — Causal Diagnosis (P6 rút gọn trong RESEARCH)

## DAG nguyên nhân

```text
Mỗi đợt thêm khóa vá thêm mốc max-width (ASSOCIATION [E1]: ≥9 mốc ở CSS)
  -> hành vi ở một viewport khó đoán từ tên mốc (PLAUSIBLE CAUSE [E2])
  -> regression chỉ lộ khi đo đủ dải máy (EVIDENCE: phải chạy QA 9 cấu hình)
  -> chi phí QA/bảo trì tăng theo số khóa (8 khóa, sẽ còn tăng)
```

## Bottleneck singleton

**Hệ breakpoint chưa được đặt tên/thành token** — cắt ngang cả 3 màn P0; các điểm lẻ (`100vh`, measure 84ch) là hệ quả cục bộ sửa bằng polish. Nếu chỉ sửa điểm lẻ mà không đặt tên hệ, drift quay lại ở khóa thứ 9 [E2].

## 5-Why (bảo trì)

Thiếu tên mốc → mỗi người vá đoán mốc phù hợp → văn hoá “giữ layout đã kiểm chứng, vá hẹp nhất” → theme chuẩn hoá ở màu/font nhưng chưa ở breakpoint → chưa từng audit responsive hệ thống (đợt `docs/v14` + run này là đầu tiên ở mức đó) [E2].

## Counterfactual “giữ nguyên 6 tháng”

- [E2] Người dùng hôm nay không gặp lỗi mới (QA xanh toàn dải đo).
- [E2] Chi phí dồn về bảo trì: gate dài thêm, patch chồng patch → P1 bảo trì, không P0.

## Gap table

| ID | Gap | Mức | Nhãn nhân quả | Evidence |
|---|---|---|---|---|
| G-01 | Không P0 chặn hành trình 320–1920 (kèm proxy zoom) | pass | ESTABLISHED | §13 [E1-R-LOCAL] |
| G-02 | Breakpoint drift ≥9 mốc vô danh | P1 | PLAUSIBLE | F-05 [E1] |
| G-03 | `.study-nav` còn `100vh` (desktop sticky) | P2 | ASSOCIATION | CSS `:445` [E1] |
| G-04 | `--measure: 84ch` > trần 75ch | P2 | ESTABLISHED (token) | CSS `:55` [E1] |
| G-05 | Ảnh tham chiếu lệch brand (tím/thẻ kem/3D) | P2 nếu theo đuổi | ASSOCIATION | `02` mục 4 [E2] |

**Vòng-2:** ① Tên: Token hoá breakpoint · Ý chính: đặt tên XS–2XL, giữ hành vi · Chi phí: M · Rủi ro: lệch số cột · Điều kiện chọn: khi thêm khóa 9. ② Tên: Chụp “trước” bằng screenshot bộ · Ý chính: baseline thị giác trước polish · Chi phí: S · Rủi ro: dung lượng · Điều kiện chọn: đầu Sprint 1. ③ Tên: Đo perf thật · Ý chính: đóng GAP perf · Chi phí: S · Rủi risk: số xấu · Điều kiện chọn: trước ship UI mới.
