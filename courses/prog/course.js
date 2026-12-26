/*
 * Khóa học 08 · Nhập môn lập trình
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
  id: 'prog',
  number: '08',
  name: 'Nhập môn lập trình',
  short: 'Nhập môn lập trình',
  tag: 'NHẬP MÔN LẬP TRÌNH',

  // Giới thiệu khóa học
  kicker: 'NHẬP MÔN LẬP TRÌNH · 2026',
  summary: 'Từ tư duy thuật toán, biến và biểu thức đến rẽ nhánh, vòng lặp, hàm, list, chuỗi, dict và thuật toán cơ bản bằng Python.',
  outcomes: [
    'Giải thích thuật toán, chương trình, đầu vào/đầu ra và kiểm thử các trường hợp biên của bài toán.',
    'Dùng biến, kiểu dữ liệu, input/print, f-string và ép kiểu để xử lý số và chuỗi trong Python.',
    'Viết rẽ nhánh if/elif/else và vòng lặp for/while với điều kiện dừng đúng.',
    'Tổ chức chương trình bằng hàm, list, chuỗi, dict, set và tuple theo đúng cách truy cập dữ liệu.',
    'Áp dụng tìm kiếm, sắp xếp cơ bản, đệ quy và kiểm thử/gỡ lỗi cho một chương trình nhỏ.'
  ],

  // Dữ liệu
  facts: 'courses/prog/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation', 'code'],
  bank: 'courses/prog/ques.md',
  questionCount: 6000,
  anchorCount: 200,
  formsPerAnchor: 30,
  typeCount: 1200,
  moduleCounts: { prog1: 3000, prog2: 3000 },
  difficultyCounts: { 'Dễ': 400, 'Trung bình': 2000, 'Khó': 3600 },
  questionsPerTopic: 600,
  minExplanationLength: 160,
  requiresDifficulty: true,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 200 ý nền × 30 biến thể (6.000 câu), bộ flashcard 3.000 thẻ lấy từ ngân hàng; hãy đối chiếu giáo trình Python trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'NHẬP MÔN LẬP TRÌNH TỔNG', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 200 ý nền', topicSubtitle: '10 chủ đề · 6.000 biến thể có giải thích' },

  modules: [
    { id: 'prog1', short: 'Học phần 1', name: 'Nền tảng, biến, rẽ nhánh và vòng lặp', tag: 'NHẬP MÔN LẬP TRÌNH · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'prog2', short: 'Học phần 2', name: 'Hàm, cấu trúc dữ liệu và thuật toán cơ bản', tag: 'NHẬP MÔN LẬP TRÌNH · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'prog-01', module: 'prog1', lesson: 1, hours: null, title: 'Tư duy thuật toán và chương trình', short: 'Thuật toán & chương trình', reference: 'Cormen et al., Introduction to Algorithms — phát triển và phân tích thuật toán; Python Software Foundation, Python Tutorial.' },
    { id: 'prog-02', module: 'prog1', lesson: 2, hours: null, title: 'Biến, kiểu dữ liệu và nhập/xuất', short: 'Biến & nhập/xuất', reference: 'Python Software Foundation, The Python Language Reference; Python Tutorial — An Informal Introduction to Python.' },
    { id: 'prog-03', module: 'prog1', lesson: 3, hours: null, title: 'Toán tử và biểu thức', short: 'Toán tử & biểu thức', reference: 'Python Software Foundation, The Python Language Reference — Expressions; operator precedence.' },
    { id: 'prog-04', module: 'prog1', lesson: 4, hours: null, title: 'Rẽ nhánh if/elif/else', short: 'Rẽ nhánh', reference: 'Python Software Foundation, Python Tutorial — Control Flow Tools; The Python Language Reference — Compound statements.' },
    { id: 'prog-05', module: 'prog1', lesson: 5, hours: null, title: 'Vòng lặp for và while', short: 'Vòng lặp', reference: 'Python Software Foundation, Python Tutorial — Control Flow Tools; The Python Language Reference — Compound statements.' },
    { id: 'prog-06', module: 'prog2', lesson: 1, hours: null, title: 'Hàm và tổ chức chương trình', short: 'Hàm', reference: 'Python Software Foundation, Python Tutorial — Defining Functions; The Python Language Reference — Function definitions, scope and return.' },
    { id: 'prog-07', module: 'prog2', lesson: 2, hours: null, title: 'Danh sách và duyệt dữ liệu', short: 'Danh sách', reference: 'Python Software Foundation, Python Tutorial — Data Structures; Python Standard Library — list.' },
    { id: 'prog-08', module: 'prog2', lesson: 3, hours: null, title: 'Chuỗi và xử lý văn bản', short: 'Chuỗi & văn bản', reference: 'Python Software Foundation, Python Tutorial — Strings; Python Standard Library — String Methods.' },
    { id: 'prog-09', module: 'prog2', lesson: 4, hours: null, title: 'Dict, set, tuple và dữ liệu có cấu trúc', short: 'Dict, set & tuple', reference: 'Python Software Foundation, Python Tutorial — Data Structures; Python Standard Library — dict, set, tuple.' },
    { id: 'prog-10', module: 'prog2', lesson: 5, hours: null, title: 'Thuật toán cơ bản, đệ quy và kiểm thử', short: 'Thuật toán & kiểm thử', reference: 'Cormen et al., Introduction to Algorithms — searching/sorting cơ bản; Python Software Foundation, Python Standard Library — unittest.' }
  ]
}));
