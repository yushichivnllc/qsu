# 01 · Hiện trạng repository

Nguồn: cây mã `main` @ `587610d` và GitHub API, ngày 22/12/2026. Bản clone là shallow, nên số liệu lịch sử lấy từ API.

## Tổng quan

| Mục | Giá trị |
|---|---|
| Sản phẩm | "Ôn Phòng": web tĩnh ôn trắc nghiệm 3 môn. HTML/CSS/JS thuần; generator Python chỉ dùng thư viện chuẩn |
| Chạy cục bộ | `python3 -m http.server 8000 --bind 0.0.0.0` (README) |
| Site | https://yushichivnllc.github.io/qsu/ (repo công khai) |
| Tạo repo / push gần nhất | 12/12/2026 / 18/12/2026 |
| Commit | 64: 35 commit thường (tên git yushichivnllc), 28 merge commit (tên git animeimg, cùng tài khoản GitHub), 1 của bot Arena |
| Pull request | 28, đều đã merge, 0 review; từ mở đến merge trung vị 1,4 phút (tối đa 49) |
| Issue, release, tag, star, fork | 0 |
| Ngôn ngữ (byte, theo GitHub) | CSS 162.894 · Python 81.571 · JavaScript 55.265 · HTML 21.573 |

## Cấu trúc

| Thành phần | Kích thước | Vai trò |
|---|---|---|
| `index.html` | 235 dòng, 21,6 KB | Trang duy nhất |
| `app.js` | 982 dòng, 48,2 KB | Toàn bộ logic |
| `styles/sky-study-poster.css` | 1.854 dòng, 124 KB | Stylesheet duy nhất được nạp |
| `src/*.tsv` | 300 / 100 / 200 ý nền | Nguồn sửa được (GDQP / Mạng / HĐH) |
| `src/*ques.md` | 9,6 / 4,3 / 10,5 MB | Ngân hàng sinh ra, app tải trực tiếp |
| `scripts/` | 3 generator, 1.209 dòng | Sinh và `--check` ngân hàng |
| `tests/` | 1 file JS (10 test), 3 file Python (16 test) | |
| `docs/` | 3 file | `RESEARCH_NOTES.md` được giao diện liên kết |
| `assets/` | 13 file | 5 đang dùng (1,27 MB), **8 không dùng (725 KB)**: `hp1`, `hp2`, `hp-both`, `hero`, `hero-sky-study` (JPG); `hero`, `network`, `gdqp` (SVG) |
| 26 file `*.css` ở thư mục gốc | 210 KB | Thử nghiệm cũ, **không được nạp** |

## Kiểm tra đã chạy (Python 3.11.2, Node 22.22.3)

| Lệnh | Kết quả |
|---|---|
| `node --check app.js` | đạt |
| `node --test tests/app.test.js` | 10/10 |
| `python3 -m unittest discover -s tests` | 16/16 |
| `python3 scripts/build_*question_bank.py --check` (3 file) | đạt, ngân hàng khớp TSV |

## Lịch sử phát triển

- Trong tuần 12–18/12 có ít nhất 12 lần đổi giao diện. Cả 35 commit thường sau commit gốc (không tính merge) đều sửa file giao diện; 30 trong số đó không chạm `src/` hay `scripts/`.
- Nhiều theme neon sau đó đã bị thay (ví dụ `08c37e5`, `75bf9d5`, `18f9c07`, `307a96d`), để lại các CSS không dùng ở thư mục gốc.
- PR lớn được merge rất nhanh: #28 (+121.022 dòng) merge sau 50 giây.

## Cấu hình GitHub

| Hạng mục | Trạng thái |
|---|---|
| Bảo vệ `main` / ruleset | Không có |
| Workflow | Chỉ `pages-build-deployment` tự động: 28/28 đạt, trung vị 44 giây |
| LICENSE, SECURITY.md, CONTRIBUTING, Code of Conduct, CHANGELOG | Không có |
| Description, topics | Trống; community health 14% |
| Nhánh `arena/*` đã merge còn lại | 28 |
| Dependabot alerts, secret scanning | Không đọc được (HTTP 403) |

## Ghi nhận nhỏ

- Slogan không thống nhất: README ghi "Học chắc, nhớ lâu", còn `<title>` và header ghi "Học vui, nhớ dai".
