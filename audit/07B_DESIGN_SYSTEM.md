# 07B · Design system theo ảnh phong cách

**Xem trước:** [`07B_preview.html`](07B_preview.html) (mở bằng trình duyệt, font đã nhúng).

Đã kiểm bằng axe-core ở 1280 và 390 px: 0 vi phạm, 67 phần tử chữ đạt tương phản, không nút nào nhỏ hơn 44 px. Còn 6 phần tử nằm trên nền lưới axe không tự đánh giá được; tính tay trên màu đường lưới, thấp nhất 7,29:1 (nhãn muted). Chưa thử screen reader hay thiết bị thật. Ảnh chụp ở `evidence/shots/preview-*.png`.

## Nguyên tắc

1. **Đọc trước, trang trí sau.** Không đặt chữ trên khối màu hay glow.
2. Mọi thứ bám lưới; bo góc 0; không đổ bóng.
3. Trạng thái luôn có **màu + biểu tượng + chữ**, không chỉ màu.
4. Khối, chấm, glow là trang trí (`aria-hidden`).
5. Chuyển động ngắn và tắt khi người dùng chọn giảm chuyển động.

## Token

```css
:root{
  --c-bg:#000000; --c-surface:#0E1006; --c-surface-2:#171A0B; --c-grid:#181818; --c-olive:#354003;
  --c-border:#7A8066; --c-tag-line:#ABABA9;
  --c-ink:#FFFFFF; --c-ink-body:#D5DEAB; --c-ink-muted:#A3A89A;
  --c-lime:#C8F401; --c-yellow:#FFFF01;
  --c-violet-600:#9D62FF; --c-violet-400:#B47DFF; --c-violet-300:#CB98FF;
  --c-error:#FF6B8B; --c-on-accent:#000000;
  --c-success:var(--c-lime); --c-danger:var(--c-error); --c-focus:var(--c-violet-400);
  --font-display:'Handjet','Be Vietnam Pro',system-ui,sans-serif;
  --font-body:'Be Vietnam Pro',system-ui,sans-serif;
  --fs-display:clamp(48px,10vw,80px); --fs-h2:clamp(32px,6vw,44px); --fs-question:clamp(20px,4.6vw,24px);
  --fs-body:16px; --fs-small:14px; --fs-label:12px;
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px; --s-7:48px;
  --radius:0; --tap:44px; --dur:120ms; --cell:29px;
}
@media (prefers-reduced-motion:reduce){:root{--dur:0ms}}
```

`--c-surface`, `--c-surface-2`, `--c-border`, `--c-ink-muted`, `--c-error` được **bổ sung**, không có trong ảnh.

## Màu và cách dùng

| Token | Dùng cho | Đo trên | Tương phản |
|---|---|---|---:|
| `--c-ink` | Tiêu đề, câu hỏi, đáp án | bg | 21,00 |
| `--c-ink-body` | Đoạn văn, giải thích | bg | 14,87 |
| `--c-ink-muted` | Nhãn phụ | surface | 7,87 |
| `--c-lime` | Hành động chính, trạng thái đúng | bg | 16,40 |
| `--c-on-accent` | Chữ trên lime, vàng, tím, hồng | lime | 16,40 |
| `--c-error` | Trạng thái sai | bg | 7,73 |
| `--c-focus` | Viền focus | bg | 7,32 |
| `--c-border` | Viền nút, đáp án, thẻ | surface | 4,66 |
| `--c-tag-line` | Viền tag | bg | 9,13 |
| `--c-yellow`, `--c-violet-600` | Khối trang trí | | |

**Cấm:** chữ trắng trên lime (1,28) hoặc trên tím `#9D62FF` (3,73); lime trên tím (2,92); chữ trên glow.

## Chữ

| Vai trò | Font | Cỡ | Line-height |
|---|---|---|---|
| Tiêu đề lớn, h2 | Handjet 600 | `--fs-display`, `--fs-h2` | 1 |
| Số thứ tự, A–D, độ dài lượt | Handjet 600 | 22–44 px | 1 |
| Câu hỏi | Be Vietnam Pro 600 | `--fs-question` | 1,4 |
| Đoạn văn, đáp án | Be Vietnam Pro 400 | 16 px | 1,5–1,6 |
| Nhãn phụ | Be Vietnam Pro 400 | 12 px (tối thiểu) | 1,4 |

- Handjet 600 và Be Vietnam Pro 400/600, subset `latin` + `vietnamese`: 77,5 KB woff2.
- Cả hai dùng giấy phép OFL-1.1: tự host, kèm file giấy phép, `font-display: swap`.
- Font gốc trong ảnh không nhận diện được; đây là lựa chọn thay thế.

## Thành phần

| Thành phần | Quy cách |
|---|---|
| Header | Ma trận chấm 5×4 + "ÔN PHÒNG" (Handjet) · tag · nút chính |
| Nút chính / phụ | Nền lime chữ đen / viền `--c-border` chữ trắng; cao ≥44 px; focus: viền tím 3 px, cách 2 px |
| Thẻ môn | Surface, viền 2 px, số lime, tên 20 px, thông tin phụ 12 px, nút phụ; không dùng ảnh |
| Chọn độ dài | 4 cột bằng nhau; mục đang chọn nền lime chữ đen (`aria-pressed`) |
| Tiến độ | Thanh 8 px, kèm số câu bằng chữ |
| Tag | Viền 1 px `--c-tag-line`, 12 px |
| Phản hồi | Viền trái 6 px lime hoặc hồng, nền surface-2, tiêu đề cùng màu, giải thích `--c-ink-body` |
| Toast | Nền trắng, chữ đen |
| Hero | Lưới 29 px, tối đa 3 khối; chữ không chồng khối; dưới 600 px các khối xếp một hàng trên cùng |
| Glow | Chỉ trang trí, không chứa chữ |

### Đáp án (lưới `36px | nội dung | trạng thái`, cao ≥56 px)

| Trạng thái | Viền | Nền | Ô chữ cái | Nhãn |
|---|---|---|---|---|
| Thường | 2 px `--c-border` | bg | viền | |
| Hover | 2 px trắng | surface-2 | viền | |
| Focus | thêm outline tím 3 px | | | |
| Đúng | 2 px lime, liền | surface-2 | lime, chữ đen | ✓ Đáp án đúng |
| Sai (đã chọn) | 2 px hồng, **đứt nét** | bg | hồng, chữ đen | × Bạn chọn |
| Còn lại | 2 px `--c-grid` | bg | mờ | chữ muted |

Dưới 600 px, nhãn trạng thái xuống dòng dưới nội dung để không bóp hẹp đáp án.

## Ánh xạ từ class hiện tại

| Hiện tại | Trong design system |
|---|---|
| `.subject-card`, `.module-card` | Thẻ môn (mục đang chọn: viền lime) |
| `.mode-option` | Chọn độ dài |
| `.answer`, `.correct`, `.wrong` | Đáp án |
| `.explanation`, `.is-wrong` | Phản hồi |
| `.button-dark`, `.button-outline` | Nút chính, nút phụ |
| `.quiz-tag`, `.question-type` | Tag |
| `.toast` | Toast |

## Khi triển khai

1. Thay cả stylesheet bằng một file theo token, không chồng thêm lớp mới.
2. Giữ `data-theme="poster"` và một stylesheet, hoặc sửa `tests/app.test.js:123-130` cùng lúc.
3. Bỏ 4 ảnh JPG diner và preload; tự host font (CSP `default-src 'self'` vẫn dùng được).
4. Xoá 26 CSS gốc và 8 ảnh không dùng trong một commit riêng.
5. Kiểm lại: axe ở 5 trạng thái; 320, 390, 1280 px; reduced motion; zoom 200%; một screen reader thật.
