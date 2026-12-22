# Ghi chú bằng chứng (dữ liệu thô cho các tài liệu audit)

Đo ngày 22/12/2026 trên `main` @ `587610d`. Đây **không** phải tài liệu bàn giao.

## Cách tái lập
- `scripts/bank_audit.py`, `fam.py`, `sim.py`, `sim2.py`: chạy bằng `python3`, chỉ cần thư viện chuẩn, đọc repo tại `/home/user/qsu`.
- `scripts/color.py`, `dots.py`, `type.py <ảnh>`: cần Pillow và NumPy.
- `scripts/*.mjs`: ghi lại cách đo. Cần `puppeteer-core`, `@sparticuz/chromium`, `lighthouse@13.9.1`, `axe-core@4.14.1`; đường dẫn `/tmp/work` phải sửa lại.

## Test và độ phủ
- `node --test`: 10/10. unittest: 16/16. Ba generator `--check` đạt.
- `app.js`: dòng 40,43%, nhánh 75,93%, hàm 36,17%. Python (branch) 73%. Không có test DOM/e2e.
- Ngưỡng ratchet đã chạy thử đạt: `node --test --experimental-test-coverage --test-coverage-include=app.js --test-coverage-lines=40 --test-coverage-branches=70 --test-coverage-functions=35`; `coverage report --fail-under=70`.

## Khả năng đoán đáp án không cần kiến thức (ngẫu nhiên = 25%)
| Chỉ số | GDQP | Mạng | HĐH |
|---|---|---|---|
| Solver mẹo | 62,9% | 59,5% | 60,0% |
| Stem lộ nhãn (đúng 100%) | 1.176 (19,6%) | 500 (16,7%) | 1.014 (16,9%) |
| Phương án dài nhất là đáp án | 25,0% | 52,0% | 48,4% |
| Đảo chiều: chọn phương án "lạ" | — | 70% | 85% |

- Mô phỏng `sim.py` (Ghép nối chỉ còn phần mô tả; nhiễu Đảo chiều của Mạng/HĐH chọn lại ngẫu nhiên trong chủ đề): 52,8 / 49,8 / 53,9%.
- Mô phỏng `sim2.py` (chọn nhiễu cân bằng độ dài và từ trùng stem, lấy từ cả chủ đề): 40,5 / 32,6 / 31,3%.
- Gốc lỗi: `scripts/build_network_question_bank.py:169-198` và `build_os_question_bank.py:169-198` lấy 3 anh em đầu tiên của chủ đề; prompt "Ghép “label”" lộ nhãn (`build_question_bank.py:151-191`, `build_os_question_bank.py:103-166`).

## Trình duyệt (lab, headless Chrome 158, server cục bộ)
- Mobile: Lighthouse 100×4, LCP 1,9 s. Desktop: performance 75, TBT 610 ms.
- Ảnh thừa 573–635 KiB. LCP là ảnh card lazy, trong khi ảnh hero đang ẩn lại được preload (`index.html:9,95`).
- A/B desktop, tắt `body::before` (`sky-study-poster.css:1604+`): performance 75–78 → 87–94; TBT 532–631 → 202–305 ms.
- Chọn môn HĐH (mobile): TBT 1.200 ms, INP 230 ms.
- Ngân hàng sẵn sàng, desktop / 4×CPU + 1,6 Mbps: GDQP 372 / 2.861 ms; Mạng 152 / 2.097 ms; HĐH 293 / 2.784 ms.
- axe: chỉ có `page-has-heading-one`. Không lỗi console, không tràn ngang.

## UX và mã
- Trả lời bằng Enter làm mất focus (`app.js:656-662`). Tìm chủ đề phân biệt dấu (`app.js:483-495`).
- `onphong.stats` không tách theo môn (`app.js:688-714, 823-825`). Nhánh `app.js:882-886` không đạt tới được.
- Fetch và parse trên main thread, không timeout/abort (`app.js:923-969`).
- Chữ nhỏ nhất 7 px (quiz 390 px); 49 khai báo `font-size` ≤ 9 px.
- Ở 390×844 chỉ thấy đáp án A, B trên màn đầu.
- Text ở panel giải thích xanh lá, lệch bảng màu navy (xem `shots/feedback-*.png`).

## GitHub (qua `gh`)
- 64 commit, 28 PR đều merge (trung vị 1,4 phút, 0 review). `main` không protected. Không có CI ngoài `pages-build-deployment` (28/28 đạt, trung vị 44 s).
- Không có LICENSE, SECURITY, CONTRIBUTING, description, topics. Community health 14%.
- 28 nhánh `arena/*` còn tồn tại. Dependabot alerts và secret scanning không đọc được (403).
- Pages kiểu legacy, phục vụ `main` `/`, không có `.nojekyll`: `docs/*.md` và ngân hàng (kèm đáp án) đều tải công khai được.

## Ảnh phong cách (736×920, ảnh gốc không lưu trong repo)
- Nền `#000000`; lime `#C8F401`; vàng `#FFFF01`; tím `#9D62FF` / `#B47DFF` / `#CB98FF`; chữ thân `#D5DEAB`; olive `#354003`; viền tag `#ABABA9`; lưới `#181818`.
- Lưới ô 203 px, lưới phụ 29 px, khối màu 50,75 px, chữ ma trận chấm 5×4 (chấm 12 px, bước 14,25 px). Bo góc 0, không đổ bóng.
- Contrast trên đen: trắng 21; lime 16,40; vàng 19,56; `#9D62FF` 5,62. **Không đạt:** trắng trên lime 1,28; trắng trên `#9D62FF` 3,73; lime trên `#9D62FF` 2,92.
- Đề xuất thêm: muted `#A3A89A` (8,62), error `#FF6B8B` (7,73), viền control `#7A8066` (4,66 trên `#0E1006`).
- Mù màu (ΔE76 deutan/protan): lime–vàng 13,1/8,9, nên không dùng làm cặp tín hiệu. Lime–hồng lỗi 67/96, nhưng tương phản sáng giữa hai màu chỉ 2,12:1, nên vẫn cần icon và chữ.
- Font (giả định, không nhận diện được font gốc): Handjet 600–700 và Be Vietnam Pro 400/600, cùng OFL-1.1, đủ tiếng Việt, khoảng 77 KB woff2.

## Nguồn ngoài đã tra
- WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Web Vitals: https://web.dev/articles/vitals, https://web.dev/articles/optimize-lcp
- Lighthouse: https://developer.chrome.com/docs/lighthouse/performance/performance-scoring, https://googlechrome.github.io/lighthouse-ci/docs/configuration.html (assertion mặc định lấy lần chạy tốt nhất, nên đặt `median`)
- Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages, https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- CSP qua `<meta>` không hỗ trợ `frame-ancestors`: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
- Test: https://nodejs.org/learn/test-runner/collecting-code-coverage, https://playwright.dev/docs/accessibility-testing
- GitHub: https://docs.github.com/en/code-security/getting-started/adding-a-security-policy-to-your-repository, https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/auto-update-actions
- PDPL Việt Nam 91/2025/QH15 (nguồn thứ cấp, cần kiểm tra pháp lý): https://english.luatvietnam.vn/legal-updates/the-latest-law-on-personal-data-protection-and-the-guiding-documents-892-106778-article.html
- Tết 2027: nghỉ 04–10/02/2027: https://e.vnexpress.net/news/news/vietnam-picks-7-day-tet-break-for-2027-over-10-day-option-5127825.html

## Chưa xác minh
- Field data (CrUX/RUM), thiết bị thật, screen reader thật, Cache-Control của Pages (nguồn thứ ba ghi `max-age=600`).
- Tính đúng học thuật của đáp án. Pháp lý (PDPL, bản quyền nguồn).

## GDQP so với TT 05/2020 (kiểm bổ sung 22/12/2026)
- TT 05 (HP I 11 bài, HP II 7 bài): https://gdqpantt.udn.vn/chuong-trinh-dao-tao-giao-duc-quoc-phong-an-ninh/
- App thiếu HP I bài 11, HP II bài 3 (môi trường) và 4 (giao thông); `docs/RESEARCH_NOTES.md` §6 ghi là chủ ý. `hp2-03` và `hp2-04` (680 câu) chỉ có trong dự thảo.
- Map TT 05 đủ 18 bài: `src/facts.tsv` tại commit `d604fb8` (xem bằng `gh api "repos/yushichivnllc/qsu/contents/src/facts.tsv?ref=d604fb8" -H "Accept: application/vnd.github.raw"`).
- `areas.py`: đen 37,9 / lime-vàng 27,6 / olive-glow 25,5 / tím-hồng 7,4 / trắng 1,6% (thay cho số ước lượng trước).
