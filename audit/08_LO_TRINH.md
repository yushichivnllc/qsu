# 08 · Lộ trình

Thứ tự ưu tiên: sửa cái đang **sai**, rồi dựng **lưới an toàn**, rồi nâng **chất lượng câu hỏi**, rồi UX và giao diện.

**Cỡ:** N = vài dòng, một file · V = nhiều file hoặc phải sinh lại ngân hàng · L = cần người soát nội dung hoặc thay giao diện.

## Đợt 0 · Sửa ngay

| # | Việc | Vị trí | Xong khi | Cỡ |
|---|---|---|---|---|
| 0.0 | **Chủ repo quyết định** chương trình GDQP (04 §5). Nên: đưa lại map TT 05 từ `d604fb8` làm mặc định, giữ map dự thảo làm lựa chọn | `src/facts.tsv`, `app.js` (`MODULES`, chủ đề, `SUBJECTS`), generator, test | Người học TT 05 ôn đủ 18 bài; mỗi map ghi rõ tên chương trình | V |
| 0.1 | Sửa 4 chuỗi nguồn RFC (9114, 9293, 7323) rồi sinh lại | `scripts/build_network_question_bank.py:25,30,32,34` | Không còn "RFC 9113 (HTTP/3)", "RFC 793", "RFC 1323"; `--check` và test đạt | N |
| 0.2 | Sửa lỗi "0 câu" khi đang tải | `app.js:346-352` dùng `activeSubject` | Thẻ học phần đúng số ở cả 3 môn, kể cả khi mạng chậm | N |
| 0.3 | Làm ngay, không chờ 0.0: ghi rõ đang theo dự thảo, hiện hành là TT 05/2020, liệt kê 3 bài bị thiếu. Sửa `Q000001` | `app.js` (`SUBJECTS`), `index.html`, `src/facts.tsv` | Người học thấy các thông tin này trước khi làm bài | N |
| 0.4 | Tìm chủ đề không phân biệt dấu, có thông báo khi rỗng | `app.js:483-495` | "quoc phong" ra cùng kết quả "quốc phòng" | N |
| 0.5 | Giữ focus sau khi trả lời; tôn trọng reduced motion | `app.js:644-675` và các `scrollIntoView` | Dùng được hoàn toàn bằng bàn phím | N |
| 0.6 | Thêm CSP (06) | `index.html` | Không có vi phạm trong console | N |
| 0.7 | Vá LCP 3 bước (05). **Bỏ qua** nếu làm đợt 4 ngay | `index.html`, `assets/` | LCP di động ≤2,5 s ở cấu hình throttle áp thật | N |

## Đợt 1 · Lưới an toàn

| # | Việc | Xong khi | Cỡ |
|---|---|---|---|
| 1.1 | Chủ repo đổi **Settings → Pages → Source = GitHub Actions**, rồi thêm workflow bên dưới | PR tự chạy test; push `main` chỉ deploy khi test đạt; site chạy đủ 3 môn | N |
| 1.2 | Ruleset cho `main`; xoá 28 nhánh `arena/*` đã merge (chủ repo) | Không push thẳng hay force-push được | N |
| 1.3 | LICENSE, SECURITY.md, description (chủ repo chọn giấy phép) | GitHub hiển thị giấy phép | N |
| 1.4 | Chép `bank_audit.py` và `guessability_gate.py` vào `tools/`, bật bước gate với trần 63/52/20 | CI đỏ nếu câu hỏi dễ đoán hơn hiện tại | N |
| 1.5 | 5 test khói bằng trình duyệt (04, mục 6) | Lỗi kiểu "0 câu" bị CI bắt | V |

### Workflow `.github/workflows/ci.yml`

Đã lint bằng actionlint. Các bước test đã chạy thử đạt trên bản sao của repo; bước gom file deploy đã chạy thử và app khởi động đủ 3 môn. Workflow **chưa chạy trên GitHub**. Ngưỡng độ phủ đặt sát mức hiện tại để không tụt.

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: '22'
      - uses: actions/setup-python@v7
        with:
          python-version: '3.11'
      - run: node --check app.js
      - name: Test JS kèm ngưỡng độ phủ
        run: >-
          node --test --experimental-test-coverage --test-coverage-include=app.js
          --test-coverage-lines=40 --test-coverage-branches=70 --test-coverage-functions=35
          tests/app.test.js
      - run: python -m pip install coverage==7.18.0
      - name: Test Python kèm ngưỡng độ phủ
        run: |
          coverage run --branch --source=scripts -m unittest discover -s tests -p 'test_*.py'
          coverage report --fail-under=70
      - name: Ngân hàng khớp nguồn TSV
        run: |
          python scripts/build_question_bank.py --check
          python scripts/build_network_question_bank.py --check
          python scripts/build_os_question_bank.py --check
      # Bật sau khi chép bank_audit.py và guessability_gate.py vào tools/:
      # - name: Chống đoán đáp án (trần hiện tại, siết dần)
      #   run: python tools/guessability_gate.py --root . --solver 63 --longest 52 --giveaway 20

  deploy:
    needs: test
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    concurrency:
      group: pages
      cancel-in-progress: false
    steps:
      - uses: actions/checkout@v7
      - name: Gom đúng các file của ứng dụng
        run: |
          mkdir -p _site/styles _site/assets _site/src _site/docs
          cp index.html app.js _site/
          cp styles/sky-study-poster.css _site/styles/
          cp assets/poster-hero-diner.jpg assets/poster-network-diner.jpg assets/poster-network-wide-diner.jpg assets/poster-gdqp-wide-diner.jpg assets/poster-os.svg _site/assets/
          cp src/ques.md src/network-ques.md src/os-ques.md _site/src/
          cp docs/RESEARCH_NOTES.md _site/docs/
      - uses: actions/upload-pages-artifact@v5
        with:
          path: _site
      - uses: actions/deploy-pages@v5
        id: deployment
```

## Đợt 2 · Chất lượng câu hỏi (giá trị lớn nhất cho người học)

| # | Việc | Xong khi | Cỡ |
|---|---|---|---|
| 2.1 | Chọn nhiễu từ cả chủ đề, xoay theo biến thể, cân độ dài và từ trùng; bỏ nhãn khỏi phương án Ghép nối (3 generator) | Gate đạt 45/30/1; soát mẫu không thấy câu hai đáp án đúng | V |
| 2.2 | Viết lại nhiễu ngắn của Mạng và HĐH (cột `distractors`) | Ghi nhớ/Nhận diện: dài nhất là đáp án ≤30% | L |
| 2.3 | Bỏ câu mở đầu trùng và phần "Rà soát" công thức; viết thêm cho 14 ý Mạng, 24 ý HĐH sẽ dưới 160 ký tự | Phản hồi không lặp; `os-ques.md` ≤250 KB gzip | V |
| 2.4 | Thay 10 ý nền hỏi về chính dự thảo bằng ý kiến thức | Không còn câu hỏi về số giờ, số chủ đề của dự thảo | V |
| 2.5 | Người có chuyên môn duyệt mẫu cả 3 môn (làm **sau** 2.1) | Có biên bản soát và tỷ lệ lỗi theo môn | L |
| 2.6 | Ôn theo chủ đề: hạn chế lặp một ý quá 2 lần trong một lượt | Lượt 50 câu của một chủ đề Mạng không lặp 5 lần một ý | N |

## Đợt 3 · UX

| # | Việc | Xong khi | Cỡ |
|---|---|---|---|
| 3.1 | URL và lịch sử theo màn; giữ lượt khi tải lại | Nút Back quay về màn trước; F5 không mất lượt | V |
| 3.2 | Xem lại câu sai cuối lượt, ôn lại riêng các câu đó | Có nút ở màn kết quả | V |
| 3.3 | Hiển thị đúng/sai theo môn từ dữ liệu đã lưu | Không mất số lượt cũ | N |
| 3.4 | Phím 1–4; hỏi trước khi bỏ lượt đang làm | Chọn đáp án được bằng phím; rời lượt có xác nhận | N |
| 3.5 | Trạng thái tải rõ ràng, timeout cho `fetch`; chỉ dùng Web Worker hoặc tách ngân hàng nếu đo thực địa thấy cần | Mạng treo thì có thông báo và nút thử lại | V |

## Đợt 4 · Design system 07B

| # | Việc | Xong khi | Cỡ |
|---|---|---|---|
| 4.1 | Stylesheet mới theo token, thay toàn bộ; sửa test theme cùng lúc | Đúng 07B; axe 0 vi phạm ở 5 trạng thái | L |
| 4.2 | Bỏ ảnh JPG và preload; tự host font; **thêm thư mục font vào danh sách deploy** | Không còn ảnh raster ở lần tải đầu; chữ nhỏ nhất ≥12 px | N |
| 4.3 | Commit riêng: xoá 26 CSS gốc và 8 ảnh không dùng | Test đạt, site không đổi | N |
| 4.4 | Kiểm ở 320/390/1280 px, reduced motion, zoom 200%, một screen reader | Không vỡ bố cục; đọc được phản hồi đúng/sai | V |

## Thước đo

| Chỉ số | Hiện tại | Mục tiêu |
|---|---|---|
| Bài của TT 05 (HP I–II) có trong ngân hàng GDQP | 15/18 | 18/18 |
| Đoán đúng chỉ bằng mẹo (GDQP/Mạng/HĐH) | 63/60/60% | ≤45% |
| Phương án dài nhất là đáp án | 25/52/48% | ≤30% |
| Câu lộ đáp án trong đề | 20/17/17% | ≤1% |
| LCP di động (throttle áp thật) | 5,7 s | ≤2,5 s |
| Chữ nhỏ nhất | 7 px | ≥12 px |
| Test giao diện trong CI | 0 | ≥5 |

## Chưa nên làm

Framework hay bundler; đổi định dạng ngân hàng chỉ để nhẹ hơn; PWA, tài khoản, analytics khi nội dung chưa được duyệt.
