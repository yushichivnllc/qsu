/*
 * Khóa học 07 · Phần mềm nguồn mở
 *
 * Thư mục này chứa toàn bộ khóa học:
 *   course.js  – giới thiệu khóa học, học phần, chủ đề và cấu hình (file này)
 *   facts.tsv  – dữ liệu biên soạn; chế độ Học đọc trực tiếp file này
 *   ques.md    – ngân hàng sinh ra từ facts.tsv; dùng cho Flashcard và Trắc nghiệm
 */
(function register(course) {
  if (typeof module === 'object' && module.exports) module.exports = course;
  else (window.ONPHONG_COURSES = window.ONPHONG_COURSES || []).push(course);
}({
  id: 'oss',
  number: '07',
  name: 'Phần mềm nguồn mở',
  short: 'Phần mềm nguồn mở',
  tag: 'PHẦN MỀM NGUỒN MỞ',

  // Giới thiệu khóa học
  kicker: 'PHẦN MỀM NGUỒN MỞ · 2026',
  summary: 'Từ khái niệm và lịch sử phần mềm tự do, các giấy phép bản quyền, cộng đồng và cách phát triển, đến Git, giấy phép thành phần và mô hình kinh doanh quanh phần mềm nguồn mở.',
  outcomes: [
    'Phân biệt phần mềm nguồn mở, phần mềm tự do, phần mềm miễn phí và phần mềm thương mại; nêu mười tiêu chí của Định nghĩa nguồn mở.',
    'Trình bày các mốc chính của phong trào phần mềm tự do và nguồn mở: GNU, Linux, FSF, OSI và sự tham gia của doanh nghiệp.',
    'Giải thích giấy phép MIT, BSD, Apache 2.0, GPL, LGPL, AGPL, MPL 2.0; nhận diện copyleft, giấy phép dễ dãi và rà soát tương thích giấy phép.',
    'Mô tả cách một dự án nguồn mở vận hành: cộng đồng, người duy trì, quản trị, quy tắc ứng xử và các cách đóng góp.',
    'Dùng được khái niệm về Git, nhánh, yêu cầu hợp nhất; đánh giá rủi ro giấy phép của thành phần và các mô hình kinh doanh dựa trên nguồn mở.'
  ],

  // Dữ liệu
  facts: 'courses/oss/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation', 'code'],
  requiresDifficulty: true,
  // Each question of this course belongs to one of five families, 600 items each: a definition, a situation, a
  // comparison, a licence decision and a worked case. The other courses share the five types of TYPE_ROTATION.
  questionTypes: ['Định nghĩa', 'Tình huống', 'So sánh', 'Chọn giấy phép', 'Vận dụng'],
  bank: 'courses/oss/ques.md',
  questionCount: 3000,
  anchorCount: 100,
  formsPerAnchor: 30,
  typeCount: 600,
  moduleCounts: { oss1: 1500, oss2: 1500 },
  difficultyCounts: { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 },
  questionsPerTopic: 300,
  minExplanationLength: 160,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 100 ý nền × 30 biến thể, dùng để luyện tập. Điều khoản giấy phép khác nhau giữa các bản và cách dạy mỗi trường mỗi khác; hãy đối chiếu văn bản giấy phép gốc và đề cương của bạn trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'HỌC PHẦN 1 + 2', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 100 ý nền', topicSubtitle: '10 chủ đề · 3.000 biến thể có giải thích' },

  modules: [
    { id: 'oss1', short: 'Học phần 1', name: 'Khái niệm, lịch sử, giấy phép và cộng đồng', tag: 'PHẦN MỀM NGUỒN MỞ · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'oss2', short: 'Học phần 2', name: 'Giấy phép thành phần, cộng tác và ứng dụng', tag: 'PHẦN MỀM NGUỒN MỞ · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'oss-01', module: 'oss1', lesson: 1, hours: null, title: 'Khái niệm phần mềm nguồn mở', short: 'Khái niệm', reference: 'Open Source Initiative — The Open Source Definition (OSD), https://opensource.org/osd; GNU — What is free software?, https://www.gnu.org/philosophy/free-sw.html; GNU — Various Categories of Free and Nonfree Software, https://www.gnu.org/philosophy/categories.html.' },
    { id: 'oss-02', module: 'oss1', lesson: 2, hours: null, title: 'Lịch sử phần mềm tự do và nguồn mở', short: 'Lịch sử', reference: 'GNU — Overview of the GNU System, https://www.gnu.org/gnu/gnu.html; Linux Kernel — About Linux, https://www.kernel.org/linux.html; Open Source Initiative — History of the OSI, https://opensource.org/about/history-of-the-open-source-initiative; Wikipedia — History of free and open-source software.' },
    { id: 'oss-03', module: 'oss1', lesson: 3, hours: null, title: 'Hệ điều hành nguồn mở', short: 'Hệ điều hành nguồn mở', reference: 'Debian — Debian FAQ, https://www.debian.org/doc/manuals/debian-faq/; Ubuntu — Release cycle, https://ubuntu.com/about/release-cycle; FreeBSD — About FreeBSD, https://www.freebsd.org/about/; The Linux Command Line (W. Shotts) — Basic Commands.' },
    { id: 'oss-04', module: 'oss1', lesson: 4, hours: null, title: 'Các giấy phép tự do thông dụng', short: 'Giấy phép thông dụng', reference: 'GNU — Various Licenses and Comments about Them, https://www.gnu.org/licenses/license-list.html; Apache Software Foundation — Apache License 2.0, https://www.apache.org/licenses/LICENSE-2.0; Open Source Initiative — Licenses & Standards, https://opensource.org/licenses.' },
    { id: 'oss-05', module: 'oss1', lesson: 5, hours: null, title: 'Bản quyền, copyleft và lựa chọn giấy phép', short: 'Bản quyền & chọn giấy phép', reference: 'Open Source Initiative — The Open Source Definition (OSD), https://opensource.org/osd; Free Software Foundation — Frequently Asked Questions about the GNU Licenses, https://www.gnu.org/licenses/gpl-faq.html; SPDX — License List, https://spdx.org/licenses/.' },
    { id: 'oss-06', module: 'oss2', lesson: 1, hours: null, title: 'Sử dụng giấy phép trong thực tế', short: 'Giấy phép thực tế', reference: 'Open Source Initiative — Licenses & Standards, https://opensource.org/licenses; Creative Commons — About The Licenses, https://creativecommons.org/share-your-work/cclicenses/; CERN — Open Hardware Licence, https://ohwr.org/cernohl; Eclipse Foundation — Eclipse Public License 2.0, https://www.eclipse.org/legal/epl-2.0/.' },
    { id: 'oss-07', module: 'oss2', lesson: 2, hours: null, title: 'Cộng đồng và quản trị dự án nguồn mở', short: 'Cộng đồng & quản trị', reference: 'Fogel, Producing Open Source Software (https://producingoss.com) — Open Source and the Basics; Contributor Covenant — Contributor Covenant Code of Conduct, https://www.contributor-covenant.org; Linux Foundation — About, https://www.linuxfoundation.org/about.' },
    { id: 'oss-08', module: 'oss2', lesson: 3, hours: null, title: 'Mô hình kinh doanh và hệ sinh thái nguồn mở', short: 'Kinh doanh & hệ sinh thái', reference: 'Open Source Initiative — Open Source Business Models, https://opensource.org; Red Hat — About, https://www.redhat.com/en/about; European Commission — Open Source Software Strategy 2020–2023, https://commission.europa.eu/about/departments-and-executive-digital-office/open-source-programme_en.' },
    { id: 'oss-09', module: 'oss2', lesson: 4, hours: null, title: 'Ứng dụng phần mềm nguồn mở trong tổ chức', short: 'Ứng dụng trong tổ chức', reference: 'Open Source Initiative — Open Source Definition, https://opensource.org/osd; European Commission — Interoperable Europe, https://interoperable-europe.ec.europa.eu; OpenSSF — Software Bill of Materials, https://openssf.org; OpenDoc Society — OpenDocument Format, https://opendocument.app.' },
    { id: 'oss-10', module: 'oss2', lesson: 5, hours: null, title: 'Công cụ cộng tác và kiểm soát phiên bản', short: 'Git & cộng tác', reference: 'Git — About Git, https://git-scm.com/about; Chacon & Straub, Pro Git (https://git-scm.com/book/en/v2) — Git Basics; Semantic Versioning 2.0.0, https://semver.org; GitHub Docs — About pull requests, https://docs.github.com/en/pull-requests.' }
  ]
}));
