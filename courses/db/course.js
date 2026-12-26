/*
 * Khóa học 04 · Cơ sở dữ liệu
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
  id: 'db',
  number: '04',
  name: 'Cơ sở dữ liệu',
  short: 'Cơ sở dữ liệu',
  tag: 'CƠ SỞ DỮ LIỆU',

  // Giới thiệu khóa học
  kicker: 'CƠ SỞ DỮ LIỆU · 2026',
  summary: 'Từ mô hình dữ liệu, mô hình quan hệ và thiết kế ER, chuẩn hóa và SQL đến giao dịch, phục hồi, chỉ mục, bảo mật và CSDL phân tán/NoSQL.',
  outcomes: [
    'Phân biệt DBMS với hệ thống file, hiểu schema, instance, tính độc lập dữ liệu và kiến trúc ba mức.',
    'Đọc mô hình quan hệ, khóa chính/ngoại, đại số quan hệ và vẽ sơ đồ ER với lực lượng liên kết.',
    'Chuẩn hóa tới 3NF/BCNF, viết SQL (SELECT, JOIN, GROUP BY, subquery) và dùng ràng buộc toàn vẹn.',
    'Giải thích ACID, tuần tự hóa, khóa hai pha, deadlock, log/WAL và thuật toán phục hồi ARIES.',
    'Dùng chỉ mục B+ tree, tối ưu truy vấn, phân quyền, chống SQL injection; so sánh CSDL phân tán và NoSQL.'
  ],

  // Dữ liệu
  facts: 'courses/db/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation', 'code'],
  bank: 'courses/db/ques.md',
  questionCount: 3000,
  anchorCount: 100,
  formsPerAnchor: 30,
  typeCount: 600,
  moduleCounts: { db1: 1500, db2: 1500 },
  difficultyCounts: { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 },
  questionsPerTopic: 300,
  minExplanationLength: 160,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 100 ý nền × 30 biến thể, dùng để luyện tập. Hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'CƠ SỞ DỮ LIỆU TỔNG', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 100 ý nền', topicSubtitle: '10 chủ đề · 3.000 biến thể có giải thích' },

  modules: [
    { id: 'db1', short: 'Học phần 1', name: 'Nền tảng, mô hình dữ liệu và SQL', tag: 'CSDL · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'db2', short: 'Học phần 2', name: 'Giao dịch, quản trị và CSDL hiện đại', tag: 'CSDL · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'db-01', module: 'db1', lesson: 1, hours: null, title: 'Giới thiệu CSDL và mô hình dữ liệu', short: 'Giới thiệu CSDL', reference: 'Elmasri & Navathe, Fundamentals of Database Systems — chương 1; Silberschatz, Korth & Sudarshan, Database System Concepts — chương 1.' },
    { id: 'db-02', module: 'db1', lesson: 2, hours: null, title: 'Mô hình quan hệ và đại số quan hệ', short: 'Mô hình quan hệ', reference: 'Elmasri & Navathe — chương 6 (The Relational Data Model); C. J. Date, An Introduction to Database Systems.' },
    { id: 'db-03', module: 'db1', lesson: 3, hours: null, title: 'Thiết kế ER và mô hình thực thể – liên kết', short: 'Thiết kế ER', reference: 'Elmasri & Navathe — chương 7 (ER Model); Silberschatz et al., Database System Concepts — chương 7.' },
    { id: 'db-04', module: 'db1', lesson: 4, hours: null, title: 'Chuẩn hóa và phụ thuộc hàm', short: 'Chuẩn hóa', reference: 'Elmasri & Navathe — chương 11 (Functional Dependencies and Normalization); C. J. Date, An Introduction to Database Systems.' },
    { id: 'db-05', module: 'db1', lesson: 5, hours: null, title: 'Ngôn ngữ SQL cơ bản', short: 'SQL cơ bản', reference: 'Elmasri & Navathe — chương 8 (SQL); ISO/IEC 9075 (SQL standard); PostgreSQL và MySQL documentation.' },
    { id: 'db-06', module: 'db2', lesson: 1, hours: null, title: 'Giao dịch và điều khiển đồng thời', short: 'Giao dịch & đồng thời', reference: 'Silberschatz et al., Database System Concepts — chương 16–17 (Transactions, Concurrency Control); Elmasri & Navathe — chương 17–18.' },
    { id: 'db-07', module: 'db2', lesson: 2, hours: null, title: 'Phục hồi và tính bền vững', short: 'Phục hồi', reference: 'Silberschatz et al., Database System Concepts — chương 18 (Recovery); Elmasri & Navathe — chương 19 (Database Recovery Techniques).' },
    { id: 'db-08', module: 'db2', lesson: 3, hours: null, title: 'Chỉ mục và tối ưu truy vấn', short: 'Chỉ mục & tối ưu', reference: 'Silberschatz et al., Database System Concepts — chương 12–14 (Indexing, Query Processing, Query Optimization); Elmasri & Navathe — chương 14–16.' },
    { id: 'db-09', module: 'db2', lesson: 4, hours: null, title: 'Bảo mật và phân quyền CSDL', short: 'Bảo mật CSDL', reference: 'Silberschatz et al., Database System Concepts — chương 21 (Database Security); NIST SP 800-53 Rev. 5; OWASP SQL Injection Prevention Cheat Sheet.' },
    { id: 'db-10', module: 'db2', lesson: 5, hours: null, title: 'CSDL phân tán và NoSQL', short: 'Phân tán & NoSQL', reference: 'Silberschatz et al., Database System Concepts — chương 22–23 (Distributed Databases, NoSQL); Gilbert & Lynch, Brewer’s CAP (2002); MongoDB và Apache Cassandra documentation.' }
  ]
}));
