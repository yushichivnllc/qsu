task_type: RESEARCH
signals: {
  hosting_creds: none
  verb: none (GOAL trống; verb deploy trong mẫu template không tính là GOAL của người dùng)
  target: none
  admin_spec: no
  image_ref: yes
}
browser_mode: ON-LOCAL | probe: P-A=puppeteer-core+chromium OK | P-B=localhost navigate/eval/screenshot OK | P-C=external not probed (chỉ localhost trong run này) | P-D=write OK
date: 2026-12-26 | repo: yushichivnllc/qsu@00acb67 | confidence: 0.88

**BLUF:** RESEARCH read-only — app hiện tại đạt parity đo được (9/9, Responsive 86/100), ảnh chỉ hiệu chuẩn taste; khuyến nghị PRESERVE + polish nhỏ, không redesign, không deploy.
**Bằng chứng:** QA runtime F-001 (`13`) [E1-R-LOCAL]; token/breakpoint grep [E1]; ảnh 736×1308 [E1].
**Việc cần làm:** Sprint 1 = PL-01..03 + EXP-1 khi được phép sửa code (`11`); mọi việc lớn cần GOAL/consent mới.

# 00 — Exec Brief (sinh sau cùng)

## Verdict

**RESEARCH hoàn tất — giữ nguyên UI (Option A), chỉ đề xuất.** Không sửa code, không deploy trong run này; không có credential nào xuất hiện hay bị ghi lại.

## Bằng chứng cốt lõi (≤5 dòng)

- [E1-R-LOCAL] Journey gate→giới thiệu C→Học (mã C)→Flashcard→Trắc nghiệm đạt 9/9 cấu hình (320×568 → 1920×1080 + proxy zoom), 0 tràn ngang, 0 lỗi console/page.
- [E1] Brand đen/lime (#c8f401) + pixel cùng họ với ảnh ở cấu trúc; lệch ở tím diện rộng, thẻ kem bo tròn, render 3D.
- [E1] Hai điểm lệch kỹ thuật nhỏ: `--measure: 84ch`, `100vh` ở `.study-nav` → PL-01/PL-02.
- [E1] Rủi ro chính là bảo trì: ≥9 mốc breakpoint desktop-first vô danh (P1, không P0).

## Điểm số (§10, `10`)

Responsive 86/100 · Browser Evidence 88/100 · Taste 83/100 · ORI ≈ 8.4/10 · D1–D8 đều ≥4 (Brevity 3.6).

## Top-3 việc tiếp theo

1. Sprint 1: áp PL-01..03 + chạy EXP-1 (zoom thiết bị thật) — `11`.
2. Khi thêm khóa thứ 9: kích hoạt Option B (token hoá breakpoint).
3. Chỉ mở redesign-theo-ảnh hoặc BUILD/deploy khi người dùng đưa GOAL + consent + credential qua kênh an toàn (không qua chat công khai) và chạy đúng §16.

## SECURITY NOTICE

- Run này: `cpanel_cred_seen: no`, `admin_pass_seen: no` — GOAL trống, không có mật khẩu nào được thấy/ghi.
- Nếu ở phiên sau credential được dán vào chat: coi như đã lộ, phải xoay vòng sau khi dùng; tuyệt đối không ghi vào file/log/ảnh (I47).

## ASK / GAP còn mở

- ASK-01: Có consent redesign theo ảnh hay không? (chưa có → chỉ đề xuất)
- ASK-02: Có thiết bị thật để chạy EXP-1 không?
- GAP-01: Perf (LCP/CLS/INP) chưa đo · GAP-02: >1920px và zoom iOS thật chưa đo · GAP-03: screenshot QA ở `/tmp/work`, ngoài snapshot repo · GAP-04: peer [E5] chưa fetch lại trong run này.

## Tự đánh giá cuối (§18)

8 chiều D1–D8 đạt cổng (≥4, Brevity ≥3) · 7 construct ≥75 · Browser Evidence 88 (mode ON-LOCAL) · Design Review/Perf/Smoke 15/15: **không áp dụng** vì task_type RESEARCH (không ship UI) — ghi rõ để không overclaim.

**Vòng-2:** ① Tên: Sprint 1 polish + EXP-1 · Ý chính: đóng GAP zoom/perf · Chi phí: 1–2 ngày · Rủi ro: thấp · Điều kiện chọn: được sửa code. ② Tên: Option B token hoá · Ý chính: cắt drift breakpoint · Chi phí: M · Rủi ro: lệch cột · Điều kiện chọn: thêm khóa mới. ③ Tên: Nhiệm vụ BUILD mới · Ý chính: dựng + deploy site theo ảnh khi có credential thật · Chi phí: L · Rủi ro: credential/đích sai · Điều kiện chọn: GOAL rõ ràng + consent.
