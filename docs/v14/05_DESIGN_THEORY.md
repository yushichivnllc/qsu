---
edition: RESPONSIVE-PARITY | repo: https://github.com/yushichivnllc/qsu@ce33ee8 | goal: DEFAULT
mode: PROPOSE | date: 2026-12-26 | confidence: 0.86
tags: E1/E2/E3/E4/E5
---

# 05 — Design Theory (P4/P5)

## 1. Taste vocabulary (bắt buộc §5.4)

**TASTE = T12=8 (Ruckus), T9=7 (Craft), T7=6 (Editorial) · T5=5 (Confidence), T4=4 (Airiness).**

Why: poster “Lưới pixel” phải ồn đúng mức để tạo cá tính học đường, nhưng hệ thống thẻ/bài học cần tay nghề đều và giọng biên tập rõ để học lâu không mệt [E2, suy từ fingerprint §4].

## 2. Reference decomposition (7 layers/ref — chỉ chuyển cấu trúc)

### Ref A — Teenage Engineering OP-1 (2011) [E5]
- L1 Structure: lưới ô vuông kỷ luật, module hoá theo hàng/cột.
- L2 Rhythm: đều, nhịp bước rõ; L3 Color: nền tối + một họ accent chói.
- L4 Type: sans hẹp cho nhãn kỹ thuật; L5 Craft: viền cứng, không bo góc.
- L6 Mood: “workshop”; L7 Anti-copy: không copy logo/font/hex của hãng.
- Transfer: kỷ luật lưới + accent đơn cho từng môn của Ôn Phòng [E2].

### Ref B — Milton Glaser, Bob Dylan poster (1966) [E5]
- L1 Structure: chân dung + chữ lớn bất đối xứng; L2 Rhythm: dồn nén ở đầu trang.
- L3 Color: tương phản mạnh ít màu; L4 Type: display có cá tính, chữ thường nghiêm.
- L5 Craft: in ấn phẳng, mực đặc; L6 Mood: “pop”; L7 Anti-copy: không dùng hình/chữ nguyên tác.
- Transfer: một focal lớn mỗi màn + type display có giọng (Handjet) [E2].

### Ref C — Müller-Brockmann, Grid Systems in Graphic Design (1981) [E5]
- L1 Structure: lưới là luật, nội dung chiếm ô theo tỷ lệ; L2 Rhythm: đều đặn có chủ đích.
- L3 Color: tiết chế; L4 Type: thang chữ theo tỷ lệ; L5 Craft: khoảng trắng là cấu trúc.
- L6 Mood: “hệ thống”; L7 Anti-copy: không sao chép dàn trang cụ thể.
- Transfer: lưới 29px + measure/token hiện hữu làm xương sống [E1: CSS `:23–60`].

## 3. Anti-taste đã tránh (≥3 named)

- “SaaS Hero” — không headline+sub+CTA+illustration; gate mở thẳng lưới chọn môn [E1].
- “Bootstrap” — không Inter/system mặc định làm display; Handjet/Be Vietnam Pro tự host [E1: CSS `@font-face`].
- “Centered Everything” — poster lệch trục, ô mosaic bất đối xứng [E1: gate screenshot ở §12].
- Lưu ý trung thực: gate dùng **thẻ đồng dạng** — rủi ro AP02; giảm rủi ro bằng ô mosaic//statusbar bất đối xứng quanh lưới, không phải xoá lưới (§08 DIR-G1).

## 4. Ingredients C1–C8 theo P0 screen

| Screen | C1 Focus | C2 Tension | C3 Rhythm | C4 Balance | C5 Proportion | C6 Movement | C7 Space | C8 Articulation |
|---|---|---|---|---|---|---|---|---|
| Gate | fragmented | strong | regular | dynamic-asymmetric | 3:1 (poster/heading/cards) | serial | L2 (30–40%) | explicit-line |
| Học | single (bài hiện tại) | subtle | serial | tense-balanced | golden (nav hẹp : nội dung rộng) | serial | L2 | hard-edge |
| Luyện tập | single (thẻ/câu hiện tại) | subtle | regular | tense-balanced | 2:1 | serial | L2 | explicit-line |

Progression [E2]: **Static–regular** cho cả 3 màn — nội dung học cần dự đoán được; biến tấu chỉ ở mosaic gate.

## 5. Preservation fingerprint 9/9

| Mục | Hiện trạng phải giữ | Evidence |
|---|---|---|
| LAYOUT | Poster đen, lưới 1px, ô mosaic + lưới thẻ | [E1] CSS `:23–60`, gate QA |
| COMPONENTS | Subject card, module card, fact-card/code frame, flashcard, answer list | [E1] `index.html`, `app.js:1154` |
| IA | Gate → Giới thiệu → Học/Flashcard/Trắc nghiệm | [E1] `SCREEN_SECTIONS` trong `app.js` |
| BRAND | Handjet + Be Vietnam Pro; accent theo môn (prog `#3ddc97`) | [E1] CSS `:37, :70` |
| HIERARCHY | Tiêu đề display lớn, nhãn nhỏ caps có kỷ luật | [E1] CSS type tokens |
| FLOW | Chọn môn → mode → học/luyện; lưu tiến độ local | [E1] `app.js` progress keys |
| COPY-MEANING | Giọng tiếng Việt, sentence case cho nút | [E1] `index.html` |
| COUNTS | 8 môn; deck 3.000/môn; tổng gate 36.520/1.376 | [E1] F-01/F-02 |
| SYSTEM | Không shadow/bo góc; đúng/sai = màu + ký hiệu + chữ | [E1] CSS `:8–11` |

## 6. Signature moments

- **SIG-01 [Composition]** — Mosaic pixel ở gate quanh lưới 8 thẻ: lý do nhớ: nhận diện Ôn Phòng trong 1 giây [E1: screenshot gate].
- **SIG-02 [Detail]** — Khung “Ví dụ” + nút Chép mã + Tip vàng trong Học: lý do nhớ: bài học trông như trang tài liệu code thật [E1: F-14 + QA code=20].
- **SIG-03 [Interaction]** — Modal Try-it của môn `web` (iframe sandbox): lý do nhớ: bấm một nút là chạy mã ngay trong bài [E1: `app.js:1109`].

**P4/P5 exit: PASS** (taste 3+2 có số; ≥3 refs × 7 layers; fingerprint 9/9 có evidence).
