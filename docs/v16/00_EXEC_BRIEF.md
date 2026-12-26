task_type: RESEARCH (không credential hosting → không BUILD/deploy được theo §0.3)
signals: {
  hosting_creds: none
  verb: "Update ux/ui như image" (GOAL của người dùng; không phải verb deploy, không kèm credential)
  target: webapp hiện có trong repo (yushichivnllc/qsu@00acb67)
  admin_spec: no
  image_ref: yes
}
date: 2026-12-26 | confidence: 0.88

**BLUF:** Đã restyle toàn bộ giao diện theo ảnh: nền tím-xanh sâu có glow violet, header pill nổi, thẻ môn kem bo tròn bóng cứng kiểu thẻ game chọn nhân vật — chỉ sửa 1 file CSS, giữ nguyên DOM/IA/số liệu/hành vi.
**Bằng chứng:** screenshot `evidence/` (gate 1440/390, hero, Học) [E1-R-LOCAL]; Node 35/35 [E1]; QA 0 tràn ngang/0 lỗi trang.
**Việc cần làm:** xem demo live rồi duyệt; commit/PR khi người dùng yêu cầu lệnh rõ ràng.

# 00 — Exec Brief: Update UX/UI như image (run áp dụng)

## Định tuyến (§0.3 + §2.3)

- Không có credential (cPanel/FTP/SSH/API/PaaS) ⇒ không thể BUILD/deploy; không giả vờ đã deploy.
- GOAL “Update ux/ui như image tôi gửi” được hiểu là consent restyle repo hiện có [E3, ghi ASK-01 bên dưới], thực hiện bằng thay đổi reversible trong 1 file (`styles/sky-study-poster.css`), không đổi DOM order/số màn hình/số liệu.

## Đã thay đổi (chỉ `styles/sky-study-poster.css`)

- **Token:** nền/surface/line chuyển từ đen-xanh-olive sang tím-xanh sâu (`--c-bg #0a0614`, surface `#140d26/#1d1436`); thêm `--c-cream #f5f1e6`, `--c-cream-ink #1c1330`, `--c-violet-deep #17102a`, `--radius-card`, `--shadow-hard`, `--glow-violet` (dùng họ `--c-violet-*` đã có sẵn trong repo).
- **Nền tổng:** glow violet hai góc trên + nền tím sâu (bỏ lưới toàn thân vì tạo vệt sọc dọc).
- **Header:** pill nổi sticky, bo tròn full, blur + viền violet + bóng cứng; nút nav pill; nút menu tròn.
- **Thẻ môn (gate):** nổi trên lưới tím bằng margin, nền kem, bo góc 18px, viền mực đậm, bóng cứng; vùng icon là sân khấu tím sâu với icon accent; chữ mực đậm trên kem; nút hành động pill “Vào khóa học” đổ accent khi hover/focus.
- **Các bề mặt còn lại:** module card, study-mode, fact-card, answer, panel Try-it được bo góc 14–20px + bóng cứng nhẹ; nút `.button` pill hoá. Hero bo 24px.
- **Giữ nguyên:** `data-theme="poster"` (một theme cố định, test tiếp tục pass), mọi tính năng/đếm số (8 môn, 36.520 câu, deck 3.000), focus ring violet, reduced-motion cho hover lift.

## Kiểm chứng

- Node **35/35 pass** [E1] (gồm test “one fixed poster theme”).
- Trình duyệt (Chromium local): gate/hero/Học ở 1440px và 390px không tràn ngang, 0 lỗi console/page; Học mobile đủ 20 bài, nút Chép mã 65×44, 0 mục tiêu <44px [E1-R-LOCAL]. Ảnh: `evidence/ui16-gate1440.png`, `ui16-hero1440.png`, `ui16-study1440.png`, `ui16-gate390.png`, `ui16-study390.png`.
- Contrast các cặp mới ≥ 8:1 (ink-body trên nền 14.17:1, mực kem trên thẻ kem 15.7:1, mô tả trên kem 8.17:1) — tính từ hex token [E1].

## ASK / GAP

- ASK-01: “Update như image” được hiểu là consent restyle trong repo; nếu ý định là thay brand vĩnh viễn bằng tím/kem, cần xác nhận thêm (hiện vẫn là một theme poster duy nhất, đảo ngược bằng 1 commit).
- GAP-01: Chưa đo perf (LCP/CLS/INP) và thiết bị thật/iOS; GAP-02: chưa commit/PR (chờ lệnh rõ ràng như các đợt trước).

## Phase 2 (theo ảnh, đợt bổ sung cùng ngày)

- Header thành pill **sáng** (lavender trắng, chữ mực đậm, logo tím) giống thanh nav nổi trong ảnh; nút nav pill, hover tím/trắng.
- Cụm “Chọn cách học” thành 3 thẻ kem kiểu Lv1/2/3: thẻ đầu viền lime + badge dấu check tròn, tên môn màu tím đậm, nút pill.
- Nút “Vào khóa học” mặc định tím (#7c3aed, trắng 5.7:1), hover/focus đổ màu của môn; icon môn/hero thêm bóng sticker; thẻ môn nghiêng nhẹ ±0.6deg kiểu collage (thẳng lại khi hover/focus, tắt nâng khi reduced-motion).
- Rải pixel sparkle (chấm trắng/lime/tím/vàng) trên nền tím dọc trang. Ảnh phase 2: `evidence/ui17-gate1440.png`, `ui17-intro1440.png`, `ui17-gate390.png`, `ui17-intro390.png`; QA lại: 0 tràn ngang 4 màn, 0 mục <44px, 0 lỗi trang, Node 35/35.

**Vòng-2:** ① Tên: Commit + PR đợt restyle · Ý chính: đưa thay đổi lên review · Chi phí: S · Rủi ro: thấp · Điều kiện chọn: bạn ra lệnh. ② Tên: Nới restyle sang Flashcard/Quiz sâu hơn · Ý chính: thẻ flashcard kem, answer đã bo · Chi phí: M · Rủi ro: mỏi mắt khi học dài · Điều kiện chọn: bạn duyệt gate trước. ③ Tên: Hoàn nguyên 1 commit · Ý chính: `git revert` file CSS · Chi phí: S · Rủi ro: mất phong cách mới · Điều kiện chọn: không ưng bản tím.

## Phase 3 (đợt gửi lại ảnh + template BUILD-AND-DEPLOY)

Định tuyến theo template: `task_type: RESEARCH` (không có credential hosting nào trong GOAL — `hosting_creds: none`), `default_intent: TH2` (có [2] IMAGE, GOAL không nêu đích deploy cụ thể) + tiếp nối EXPLICIT “update style như image” ở phase 1–2. Vì không có credential nên **không deploy thật** (mode E/BUNDLE tương đương ở mức repo: sửa trong repo, demo local cổng 4173) — không tuyên bố đã lên hosting.

Thay đổi (vẫn chỉ `styles/sky-study-poster.css`, khối “Phase 3” cuối file), bám các chi tiết còn thiếu của ảnh poster dọc:

- **“GO!”** pixel trắng bóng cứng tím phía trên tiêu đề gate (`.subject-gate-heading h1::before`, cỡ .95em desktop / .8em mobile) — như chữ “GO!” góc trái trên trong ảnh.
- **Vệt lime dưới header pill** sáng (`box-shadow: 0 5px 0 var(--c-lime)`) — như đường lime dưới thanh nav trong ảnh; nút “Đổi môn” thành pill tím mặc định kiểu “LOGIN” (trắng trên `#7c3aed` = 5,7:1).
- **Mũi tên chuột trắng “↖”** chỉ vào ô bước “01 · Chọn môn” — như cursor trong ảnh chỉ vào khung “Welcome To …” (ẩn trên mobile).
- **Hàng coin vàng “● ● ●”** bám sau tiêu đề “Chọn cách học” — như coin trong ảnh (chỉ trang trí, pseudo-element).
- **Collage mạnh hơn:** thẻ môn nghiêng ±0,9deg, thẻ chẵn lệch dọc 8px (tắt lệch trên mobile); thẻ cách học thứ 2/3 nghiêng ±0,5deg, thẳng lại khi hover/focus.
- **Ô pixel vương vãi** trên nền (trắng/lime/tím, 10–14px, no-repeat theo vị trí dọc trang) — như các ô vuông rời quanh poster ảnh.

Lỗi đã gặp và sửa trong đợt: `--glow-violet` nở thành 2 lớp gradient, danh sách `background-size/position` thiếu 1 mục khiến lớp ô trắng cuối vòng lại thành phủ trắng 100%×520px (nền bị nhạt) — đã đếm lại bằng script (16 lớp = 16 mục) và sửa; một edit “GO!” bị rơi do hai edit song song cùng file — đã áp lại tuần tự và kiểm chứng bằng grep + ảnh chụp.

Không copy nhân vật/IP/tài sản của ảnh (controller 3D, cây, Switch, nhân vật game): chuyển thành dấu ấn CSS thuần (GO!/coin/cursor/ô pixel/bóng sticker icon sẵn có).

Kiểm chứng: QA 4 màn (gate/intro × 1440/390) `ov=false` cả 4, `small=0`, `errors=0` [E1-R-LOCAL]; Node **35/35 pass** [E1]. Ảnh: `evidence/ui18-gate1440.png`, `ui18-intro1440.png`, `ui18-gate390.png`, `ui18-intro390.png`. Giữ nguyên DOM/IA/flow/copy/counts (diff chức năng = 0, chỉ CSS).

**Vòng-2:** ① Tên: Commit + PR phase 1–3 · Ý chính: đưa toàn bộ restyle lên review · Chi phí: S · Rủi ro: thấp · Điều kiện chọn: bạn ra lệnh. ② Tên: Mascot/decor vùng hero sâu hơn bằng SVG tự vẽ · Ý chính: nhân vật pixel lớn chồng lên poster · Chi phí: M · Rủi ro: rối layout mobile · Điều kiện chọn: duyệt gate phase 3 trước. ③ Tên: Hoàn nguyên 1 commit · Ý chính: revert file CSS về trước phase 1 · Chi phí: S · Rủi ro: mất phong cách tím · Điều kiện chọn: không ưng hướng game poster.
