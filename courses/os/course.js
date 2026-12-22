/*
 * Khóa học 03 · Nguyên lý hệ điều hành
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
  id: 'os',
  number: '03',
  name: 'Nguyên lý hệ điều hành',
  short: 'Hệ điều hành',
  tag: 'NGUYÊN LÝ HỆ ĐIỀU HÀNH',

  // Giới thiệu khóa học
  kicker: 'HỆ ĐIỀU HÀNH · 2026',
  summary: 'Từ tiến trình, luồng, lập lịch CPU và bộ nhớ đến hệ thống file, I/O, bảo mật, hệ phân tán và kiến trúc kernel.',
  outcomes: [
    'Phân biệt chương trình, tiến trình, luồng; hiểu chuyển ngữ cảnh, IPC, fork, exec và wait.',
    'Đồng bộ bằng mutex, semaphore, monitor; nhận diện và xử lý deadlock.',
    'So sánh FCFS, SJF, SRTF, Round Robin và lập lịch nhiều hàng đợi.',
    'Hiểu phân trang, phân đoạn, bộ nhớ ảo, page fault và thuật toán thay trang.',
    'Nắm hệ thống file, đĩa, RAID, cơ chế bảo vệ và kiến trúc kernel thực tế.'
  ],

  // Dữ liệu
  facts: 'courses/os/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation'],
  bank: 'courses/os/ques.md',
  questionCount: 6000,
  anchorCount: 200,
  formsPerAnchor: 30,
  typeCount: 1200,
  moduleCounts: { os1: 3000, os2: 3000 },
  difficultyCounts: { 'Dễ': 400, 'Trung bình': 2000, 'Khó': 3600 },
  questionsPerTopic: 600,
  minExplanationLength: 160,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 200 ý nền × 30 biến thể, dùng để luyện tập. Hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'NGUYÊN LÝ HỆ ĐIỀU HÀNH', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 200 ý nền', topicSubtitle: '10 chủ đề · 6.000 biến thể có giải thích' },

  modules: [
    { id: 'os1', short: 'Học phần 1', name: 'Tiến trình, luồng, lập lịch và quản lý bộ nhớ', tag: 'HỆ ĐIỀU HÀNH · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'os2', short: 'Học phần 2', name: 'Hệ thống file, I/O, bảo mật và kiến trúc hệ điều hành', tag: 'HỆ ĐIỀU HÀNH · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'os-01', module: 'os1', lesson: 1, hours: null, title: 'Quản lý tiến trình', short: 'Tiến trình', reference: 'Silberschatz, Galvin & Gagne, Operating System Concepts — Processes; POSIX.1-2017 (fork, exec, wait).' },
    { id: 'os-02', module: 'os1', lesson: 2, hours: null, title: 'Luồng và đồng bộ', short: 'Luồng & đồng bộ', reference: 'Silberschatz et al., Operating System Concepts — Threads and Process Synchronization; IEEE Std 1003.1-2017.' },
    { id: 'os-03', module: 'os1', lesson: 3, hours: null, title: 'Lập lịch CPU', short: 'Lập lịch CPU', reference: 'Silberschatz et al., Operating System Concepts — Scheduling; Tanenbaum & Bos, Modern Operating Systems — Scheduling.' },
    { id: 'os-04', module: 'os1', lesson: 4, hours: null, title: 'Quản lý bộ nhớ', short: 'Quản lý bộ nhớ', reference: 'Silberschatz et al., Operating System Concepts — Memory Management; Tanenbaum & Bos, Modern Operating Systems — Memory Management.' },
    { id: 'os-05', module: 'os1', lesson: 5, hours: null, title: 'Bộ nhớ ảo', short: 'Bộ nhớ ảo', reference: 'Silberschatz et al., Operating System Concepts — Virtual Memory; Tanenbaum & Bos, Modern Operating Systems — Virtual Memory.' },
    { id: 'os-06', module: 'os2', lesson: 1, hours: null, title: 'Hệ thống file', short: 'Hệ thống file', reference: 'Silberschatz et al., Operating System Concepts — File-System Interface and Implementation; POSIX.1-2017 — Files and Directories.' },
    { id: 'os-07', module: 'os2', lesson: 2, hours: null, title: 'I/O và lưu trữ', short: 'I/O & lưu trữ', reference: 'Silberschatz et al., Operating System Concepts — I/O Systems and Mass-Storage Structure; Tanenbaum & Bos, Modern Operating Systems — I/O and Disk Storage.' },
    { id: 'os-08', module: 'os2', lesson: 3, hours: null, title: 'Bảo vệ và bảo mật', short: 'Bảo vệ & bảo mật', reference: 'Silberschatz et al., Operating System Concepts — Protection and Security; NIST SP 800-53 Rev. 5; OWASP Top 10.' },
    { id: 'os-09', module: 'os2', lesson: 4, hours: null, title: 'Hệ phân tán, thời gian thực và ảo hóa', short: 'Phân tán, real-time & ảo hóa', reference: 'Tanenbaum & Bos, Modern Operating Systems — Distributed, Real-Time, Embedded Systems and Virtualization; KVM documentation.' },
    { id: 'os-10', module: 'os2', lesson: 5, hours: null, title: 'Kiến trúc và hệ điều hành thực tế', short: 'Kiến trúc & hệ điều hành thực tế', reference: 'Tanenbaum & Bos, Modern Operating Systems — Operating-System Structures; Linux, Windows Internals and Apple XNU documentation; POSIX.1-2017.' }
  ]
}));
