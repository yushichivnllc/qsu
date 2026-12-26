/*
 * Khóa học 05 · Cơ sở lập trình web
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
  id: 'web',
  number: '05',
  name: 'Cơ sở lập trình web',
  short: 'Lập trình web',
  tag: 'LẬP TRÌNH WEB',

  // Giới thiệu khóa học
  kicker: 'LẬP TRÌNH WEB · 2026',
  summary: 'Từ cách trình duyệt và máy chủ trao đổi dữ liệu, HTML, CSS, JavaScript đến DOM, HTTP/fetch, accessibility, hiệu năng và bảo mật.',
  outcomes: [
    'Giải thích luồng request–response, URL, HTTP và vai trò của trình duyệt, máy chủ trong một trang web.',
    'Dùng HTML ngữ nghĩa, thuộc tính, liên kết, hình ảnh và biểu mẫu để dựng tài liệu dễ tiếp cận.',
    'Viết CSS với selector, hộp, flexbox, grid, media query và bố cục responsive.',
    'Dùng JavaScript, DOM, sự kiện, function, object, mảng, module, Promise và fetch để xử lý tương tác.',
    'Áp dụng keyboard accessibility, tối ưu hiệu năng, HTTPS, CSP và các thực hành chống XSS cơ bản.'
  ],

  // Dữ liệu
  facts: 'courses/web/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation', 'code'],
  bank: 'courses/web/ques.md',
  questionCount: 3000,
  anchorCount: 100,
  formsPerAnchor: 30,
  typeCount: 600,
  moduleCounts: { web1: 1500, web2: 1500 },
  difficultyCounts: { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 },
  questionsPerTopic: 300,
  minExplanationLength: 160,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 100 ý nền × 30 biến thể, dùng để luyện tập. Hãy đối chiếu tài liệu HTML, CSS, JavaScript và hướng dẫn bảo mật trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'LẬP TRÌNH WEB TỔNG', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 100 ý nền', topicSubtitle: '10 chủ đề · 3.000 biến thể có giải thích' },

  modules: [
    { id: 'web1', short: 'Học phần 1', name: 'Nền tảng HTML, CSS và JavaScript', tag: 'LẬP TRÌNH WEB · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'web2', short: 'Học phần 2', name: 'DOM, HTTP, accessibility và bảo mật', tag: 'LẬP TRÌNH WEB · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'web-01', module: 'web1', lesson: 1, hours: null, title: 'Web, trình duyệt và HTTP', short: 'Web & HTTP', reference: 'MDN Web Docs — How the Web works; RFC 9110 (HTTP Semantics); WHATWG URL Standard.' },
    { id: 'web-02', module: 'web1', lesson: 2, hours: null, title: 'HTML ngữ nghĩa và cấu trúc tài liệu', short: 'HTML ngữ nghĩa', reference: 'WHATWG HTML Living Standard; MDN Web Docs — HTML reference.' },
    { id: 'web-03', module: 'web1', lesson: 3, hours: null, title: 'CSS selector, cascade và hộp', short: 'CSS & hộp', reference: 'MDN Web Docs — CSS reference; W3C CSS specifications; CSS Box Model.' },
    { id: 'web-04', module: 'web1', lesson: 4, hours: null, title: 'Bố cục flexbox, grid và responsive', short: 'Bố cục & responsive', reference: 'MDN Web Docs — CSS layout and responsive design; W3C Media Queries; CSS Flexbox and Grid specifications.' },
    { id: 'web-05', module: 'web1', lesson: 5, hours: null, title: 'JavaScript cú pháp và kiểu dữ liệu', short: 'JavaScript cơ bản', reference: 'ECMA-262 (ECMAScript specification); MDN Web Docs — JavaScript Guide.' },
    { id: 'web-06', module: 'web2', lesson: 1, hours: null, title: 'Hàm, object, mảng và module', short: 'Hàm & dữ liệu', reference: 'ECMA-262; MDN Web Docs — functions, arrays, objects and ECMAScript modules.' },
    { id: 'web-07', module: 'web2', lesson: 2, hours: null, title: 'DOM, sự kiện và biểu mẫu', short: 'DOM & biểu mẫu', reference: 'WHATWG HTML Living Standard; MDN Web Docs — DOM and events; Constraint Validation API.' },
    { id: 'web-08', module: 'web2', lesson: 3, hours: null, title: 'HTTP, fetch, JSON và async', short: 'HTTP & async', reference: 'MDN Web Docs — Fetch API; ECMA-262 Promise; RFC 9110; ECMA-404 JSON.' },
    { id: 'web-09', module: 'web2', lesson: 4, hours: null, title: 'Accessibility và hiệu năng', short: 'A11y & hiệu năng', reference: 'W3C WCAG 2.2; MDN Web Docs — accessibility; web.dev performance guidance.' },
    { id: 'web-10', module: 'web2', lesson: 5, hours: null, title: 'Bảo mật và triển khai web', short: 'Bảo mật & triển khai', reference: 'OWASP Top 10; OWASP XSS Prevention Cheat Sheet; MDN Content Security Policy; HTTPS/TLS guidance.' }
  ]
}));
