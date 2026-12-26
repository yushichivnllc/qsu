---
edition: BUILD-AND-DEPLOY | task_type: RESEARCH | date: 2026-12-26 | confidence: 0.88
repo: yushichivnllc/qsu@00acb67 | branch: arena/3f11685a-qsu
---

**BLUF:** Repo là poster học tập pixel trên nền đen + lime (#c8f401) — cùng họ thẩm mỹ với ảnh ở cấu trúc, khác ở hue tím phủ đầy và mật độ collage 3D.
**Bằng chứng:** token CSS + QA runtime 9/9 (§13) [E1-R-LOCAL]; ảnh 736×1308 [E1].
**Việc cần làm:** giữ fingerprint; mọi ý “theo ảnh” chỉ vào mục đề xuất `08`.

# 02 — Evidence Ledger (P1/P2)

## 1. Findings

| ID | Finding | Grade | Verify |
|---|---|---|---|
| F-01 | 8 môn; `prog` nay dạy C (200 ý nền, 6.000 câu, deck 3.000) | [E1] | `app.js:3`; `courses/prog/course.js` summary C; QA `introC=true` 9/9 |
| F-02 | Brand: nền #000000, lime #c8f401, accent `prog` #3ddc97 | [E1] | CSS `:19`, `:31`, `:37`; body 16px/1.6 + `min-width:320px` `:77` |
| F-03 | Font tự host Handjet 600 + Be Vietnam Pro 400/600, `font-display:swap` | [E1] | CSS `:10–15` |
| F-04 | Hành trình đạt 9/9 cấu hình; 0 tràn ngang; tap Chép mã 65×44; input 16px | [E1-R-LOCAL] | §13 rows 1–9 |
| F-05 | Breakpoint thực tế: max-width 380/400/599/820/899/1199 + min-width 600/900/1200 (desktop-first, vô danh) | [E1] | grep CSS (mục 2) |
| F-06 | `--measure: 84ch` vượt trần 75ch; `.study-nav` dùng `100vh` | [E1] | CSS `:55`, `:445` |
| F-07 | Tương phản trên nền đen: lime 16.4:1, ink-body 14.87:1, muted 8.62:1, prog 11.88:1 | [E1] | tính từ hex token CSS |
| F-08 | Try-it chỉ cho `web`; Python/C không chạy mã trong iframe | [E1] | `app.js` `tryDocument`/`exampleNode` |
| F-09 | Ảnh tham chiếu: PNG 736×1308 — collage game dọc, tím điện + lime, thẻ trắng bo tròn, chữ pixel | [E1] | file ảnh đính kèm; đọc thị giác mục 4 |

## 2. Archaeology L1–L5 (§13.2)

- L1: `courses/<id>/{course.js,facts.tsv,ques.md}` ×8. L2: registry tập trung `app.js:3,16,32`.
- L3: `parseFacts`/`buildDeck`/`inferSubject` trong `app.js`. L4: mỗi khóa = 1 commit + PR (mới nhất `2be2896` đổi `prog` sang C, merge `00acb67`).
- L5 (văn hoá): [E2] “một theme poster + registry tối thiểu” — gốc của drift breakpoint F-05 và của việc token chưa phân tầng.

## 3. Peer repos (≥2, §13.1.3)

- [E5] freeCodeCamp — https://github.com/freeCodeCamp/freeCodeCamp — “freeCodeCamp.org's open-source codebase and curriculum” (GitHub, truy cập 2026-12-25, mang từ run trước, chưa fetch lại — GAP công bố ở `14`).
- [E5] The Odin Project — https://github.com/TheOdinProject/theodinproject — “The open curriculum for learning web development” (GitHub, 2026-12-25, như trên).

## 4. Ảnh tham chiếu — pháp y 7 lớp (§5.5) [E2 đọc thị giác]

1. **Palette:** nền đen hơi tím (OKLCH ≈ L0.12 C0.03 H290), tím điện ≈ #8B5CF6 (L0.55 C0.22 H290), lime #C8F401 (L0.88 C0.20 H100, trùng token repo), thẻ kem #F5F1E6, điểm hồng/magenta nhỏ.
2. **Typography:** pixel/display chunky (“GO!”, “¡JOIN US!”) + sans sạch cho nhãn; tỷ lệ display:body ≈ 4:1.
3. **Grid:** nền lưới blueprint + pixel rải rác; bố cục collage 1 cột dọc (điện thoại), không lưới cột nghiêm.
4. **Spacing:** mật độ L5 maximal (70–85%), phần tử chồng lớp, nghiêng sticker.
5. **Shape:** thẻ bo tròn 16–24px + pill; lẫn góc pixel cứng.
6. **Texture:** glow tím gradient, sparkle pixel, bóng mềm dưới thẻ, render 3D game.
7. **Mood:** ENERGETIC + PLAYFUL + TECHNICAL.

## 5. Triangulation

QA runtime (F-04) khớp CSS (F-06) khớp test đã merge PR #41 (35 Node/63 Python) → “không vỡ hành trình” 3 nguồn [E1+E2]. Độ tương thích ảnh↔repo: chung nền đen + lime + pixel (H2 đúng một nửa); lệch ở tím phủ diện rộng, thẻ kem bo tròn, render 3D — cả ba đều nằm ngoài existing-range nếu áp dụng.

**Vòng-2:** ① Tên: Fetch lại peer · Ý chính: cập nhật E5 bằng truy cập mới · Chi phí: S · Rủi ro: tốn lượt · Điều kiện chọn: trước GOAL build. ② Tên: Đo màu ảnh bằng công cụ · Ý chính: trích palette OKLCH tự động thay đọc thị giác · Chi phí: S · Rủi ro: không có PIL · Điều kiện chọn: khi xử lý ảnh. ③ Tên: Nguyên mẫu collage tím · Ý chính: mock gate theo ảnh ở staging · Chi phí: L · Rủi ro: vỡ brand · Điều kiện chọn: chỉ khi consent.
