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
  tag: 'NHẬP MÔN LẬP TRÌNH C',

  // Giới thiệu khóa học
  kicker: 'NHẬP MÔN LẬP TRÌNH C · 2026',
  summary: 'Khóa học lập trình C đầu tiên cho người mới bắt đầu: từ tư duy thuật toán và chương trình đầu tiên đến biến, toán tử, rẽ nhánh, vòng lặp, hàm, mảng, chuỗi và struct. Học xong, bạn viết được chương trình C hoàn chỉnh — biết biên dịch, kiểm thử và sửa lỗi cho chương trình của mình.',
  outcomes: [
    'Giải thích thuật toán, chương trình và quy trình viết — biên dịch — chạy một chương trình C, kèm kiểm thử các trường hợp biên.',
    'Khai báo biến, hằng số và dùng đúng kiểu int, float/double, char; nhập dữ liệu bằng scanf, in dữ liệu bằng printf và ép kiểu khi cần.',
    'Viết rẽ nhánh if/else/switch và vòng lặp for/while/do-while với điều kiện dừng đúng, tránh vòng lặp vô hạn và lỗi chia cho 0.',
    'Tổ chức chương trình bằng hàm có nguyên mẫu và giá trị trả về; lưu dữ liệu bằng mảng, chuỗi ký tự và struct, dùng con trỏ ở mức cơ bản.',
    'Áp dụng tìm kiếm, sắp xếp cơ bản và đệ quy; kiểm thử bằng assert, gỡ lỗi bằng printf và đọc/ghi file cho một chương trình C nhỏ hoàn chỉnh.'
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
  sourceBody: 'ngân hàng gồm 200 ý nền × 30 biến thể (6.000 câu), bộ flashcard 3.000 thẻ lấy từ ngân hàng; hãy đối chiếu giáo trình The C Programming Language (Kernighan & Ritchie) và chuẩn C trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'NHẬP MÔN LẬP TRÌNH C TỔNG', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 200 ý nền', topicSubtitle: '10 chủ đề · 6.000 biến thể có giải thích' },

  modules: [
    { id: 'prog1', short: 'Học phần 1', name: 'Nền tảng: biến, toán tử, rẽ nhánh và vòng lặp', tag: 'LẬP TRÌNH C · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'prog2', short: 'Học phần 2', name: 'Hàm, mảng, chuỗi, struct và thuật toán cơ bản', tag: 'LẬP TRÌNH C · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'prog-01', module: 'prog1', lesson: 1, hours: null, title: 'Tư duy thuật toán và chương trình', short: 'Thuật toán & chương trình', reference: 'Cormen et al., Introduction to Algorithms — phát triển và phân tích thuật toán; Kernighan & Ritchie, The C Programming Language — một chương trình C đầu tiên.' },
    { id: 'prog-02', module: 'prog1', lesson: 2, hours: null, title: 'Biến, kiểu dữ liệu và nhập/xuất trong C', short: 'Biến & nhập/xuất', reference: 'Kernighan & Ritchie, The C Programming Language — kiểu dữ liệu, khai báo biến và nhập/xuất cơ bản bằng printf/scanf.' },
    { id: 'prog-03', module: 'prog1', lesson: 3, hours: null, title: 'Toán tử và biểu thức', short: 'Toán tử & biểu thức', reference: 'Kernighan & Ritchie, The C Programming Language — toán tử và thứ tự ưu tiên; ISO/IEC 9899 — biểu thức.' },
    { id: 'prog-04', module: 'prog1', lesson: 4, hours: null, title: 'Rẽ nhánh if/else/switch', short: 'Rẽ nhánh', reference: 'Kernighan & Ritchie, The C Programming Language — Statements and Control Flow; ISO/IEC 9899 — câu lệnh lựa chọn (if/else/switch).' },
    { id: 'prog-05', module: 'prog1', lesson: 5, hours: null, title: 'Vòng lặp for, while và do-while', short: 'Vòng lặp', reference: 'Kernighan & Ritchie, The C Programming Language — Statements and Control Flow; ISO/IEC 9899 — câu lệnh lặp (for/while/do-while).' },
    { id: 'prog-06', module: 'prog2', lesson: 1, hours: null, title: 'Hàm và tổ chức chương trình', short: 'Hàm', reference: 'Kernighan & Ritchie, The C Programming Language — Functions and Program Structure; ISO/IEC 9899 — định nghĩa và khai báo hàm, phạm vi.' },
    { id: 'prog-07', module: 'prog2', lesson: 2, hours: null, title: 'Mảng và duyệt dữ liệu', short: 'Mảng', reference: 'Kernighan & Ritchie, The C Programming Language — Arrays; ISO/IEC 9899 — mảng và chỉ số.' },
    { id: 'prog-08', module: 'prog2', lesson: 3, hours: null, title: 'Chuỗi ký tự và xử lý văn bản', short: 'Chuỗi & văn bản', reference: 'Kernighan & Ritchie, The C Programming Language — Character Arrays and Pointers; thư viện string.h và ctype.h.' },
    { id: 'prog-09', module: 'prog2', lesson: 4, hours: null, title: 'Struct, enum, union và con trỏ cơ bản', short: 'Struct & con trỏ', reference: 'Kernighan & Ritchie, The C Programming Language — Structures và typedef; ISO/IEC 9899 — cấu trúc, kiểu liệt kê và con trỏ (giới thiệu).' },
    { id: 'prog-10', module: 'prog2', lesson: 5, hours: null, title: 'Thuật toán cơ bản, đệ quy và kiểm thử', short: 'Thuật toán & kiểm thử', reference: 'Cormen et al., Introduction to Algorithms — tìm kiếm/sắp xếp cơ bản; Kernighan & Ritchie, The C Programming Language — kiểm thử, gỡ lỗi và file bằng stdio.h.' }
  ]
}));
