# 06 · Bảo mật và vận hành

## Bề mặt tấn công

| Khía cạnh | Hiện trạng | Đánh giá |
|---|---|---|
| Backend, đăng nhập, cookie | Không có | Rủi ro thấp |
| Dữ liệu người dùng | Chỉ `localStorage['onphong.stats']` (4 số đếm) | Thấp |
| Chèn mã | Không có `innerHTML`, `eval`, `document.write`; nội dung đưa vào bằng `textContent` | Thấp |
| Tài nguyên bên thứ ba lúc chạy | Không có URL ngoài | Thấp |
| Content-Security-Policy | Không có | Nên thêm |
| Phụ thuộc | Không có lúc chạy; CI đề xuất dùng action chính thức theo tag major | Thấp; có thể ghim theo SHA |
| Bí mật trong repo | Không đọc được kết quả secret scanning (403) | Chủ repo cần kiểm |

**CSP đề xuất.** Đặt ngay sau `<meta charset>`:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
```

Đã thử trên bản sao: chọn cả 3 môn và trả lời câu hỏi, không có vi phạm nào, thanh tiến độ vẫn chạy. CSP qua `<meta>` [không hỗ trợ `frame-ancestors`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors), và GitHub Pages không cho đặt HTTP header.

## Những gì đang công khai

- Pages phục vụ mọi file trên `main`, gồm README, `docs/*.md` và ba ngân hàng **kèm đáp án**. Với web luyện tập thì chấp nhận được, nhưng không dùng ngân hàng này làm đề thi.
- Deploy theo danh sách cho phép (08) sẽ chỉ còn đưa lên các file của app. Repo vẫn công khai.

## Pháp lý và quyền riêng tư (cần người có chuyên môn xác nhận)

- Không có LICENSE, nên người khác không có quyền dùng lại mã hay câu hỏi.
- Nội dung dựa trên dự thảo, văn bản luật và giáo trình. Tình trạng bản quyền chưa được kiểm.
- Hiện không thu thập dữ liệu. Nếu thêm analytics có thu dữ liệu cá nhân, cần xét [Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP](https://english.luatvietnam.vn/legal-updates/the-latest-law-on-personal-data-protection-and-the-guiding-documents-892-106778-article.html) (hiệu lực từ 01/01/2026).

## Vận hành

| Hạng mục | Hiện trạng | Đề xuất |
|---|---|---|
| Deploy | Pages legacy từ `main` `/`; 28/28 đạt, trung vị 44 giây | Deploy bằng Actions, chỉ sau khi test đạt |
| Xem trước / staging | Không | PR chạy test; xem thử cục bộ |
| Rollback | Ngầm định là `git revert` | Ghi vào README |
| Giám sát | Không kiểm uptime, không log lỗi, không đo thực địa | Ít nhất kiểm uptime định kỳ |
| Bảo vệ nhánh | Không | Ruleset: bắt buộc PR và check `test`, chặn force-push và xoá. Nếu chỉ có một người thì không bắt buộc review |
| Nhánh thừa | 28 nhánh `arena/*` | Xoá sau khi xác nhận; bật tự xoá nhánh sau merge |
| Cập nhật action | Không | `dependabot.yml` (dưới đây) |
| Báo lỗ hổng | Không có SECURITY.md | Một file ngắn ghi cách liên hệ |

`.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
```
