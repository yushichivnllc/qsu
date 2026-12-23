/*
 * Khóa học 02 · Giáo dục quốc phòng và an ninh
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
  id: 'gdqp',
  number: '02',
  name: 'Giáo dục quốc phòng và an ninh',
  short: 'GDQP-AN',
  tag: 'GDQP-AN',

  // Giới thiệu khóa học
  kicker: 'GDQP-AN · 2026',
  summary: 'Hai học phần về đường lối quốc phòng, an ninh và công tác quốc phòng, an ninh. Học phần I theo dự thảo chương trình của Bộ GDĐT (11/2026); Học phần II theo đề cương ôn tập 7 bài.',
  outcomes: [
    'Nắm quan điểm Mác – Lênin và tư tưởng Hồ Chí Minh về chiến tranh, quân đội và bảo vệ Tổ quốc.',
    'Hiểu nền quốc phòng toàn dân, an ninh nhân dân, chiến tranh nhân dân và lực lượng vũ trang.',
    'Nhớ khái niệm về chủ quyền biển, đảo, biên giới; dân quân tự vệ và dự bị động viên.',
    'Nhận diện, phòng chống “diễn biến hòa bình”, lợi dụng dân tộc, tôn giáo và xâm hại danh dự, nhân phẩm.',
    'Phòng, chống vi phạm về môi trường, giao thông, không gian mạng; nhận diện an ninh phi truyền thống.'
  ],

  // Dữ liệu
  facts: 'courses/gdqp/facts.tsv',
  factColumns: ['topic', 'label', 'answer', 'explanation', 'scenario', 'reference', 'status'],
  bank: 'courses/gdqp/ques.md',
  questionCount: 9520,
  anchorCount: 476,
  formsPerAnchor: 20,
  typeCount: 1904,
  moduleCounts: { hp1: 3600, hp2: 5920 },
  // HP II được dựng lại theo đề cương (12/2026): câu sau q-003600 và các chủ đề hp2-* đã đổi nội dung,
  // nên tiến độ lưu trước đó chỉ giữ phần HP I.
  progressRevision: { id: 2, lastKeptQuestion: 'q-003600', changedTopicPrefix: 'hp2-' },
  sourceTitle: 'Lưu ý nguồn:',
  sourceBody: 'Học phần I theo dự thảo chương trình GDQP-AN của Bộ GDĐT (11/2026), chưa phải văn bản đang có hiệu lực. Học phần II chép theo đề cương ôn tập, có thể còn dẫn văn bản đã được thay thế. Hãy đối chiếu đề cương của trường trước kỳ thi.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: 'I+II', allTag: 'TỔNG HỢP', allKicker: 'HỌC PHẦN I + II', allTitle: 'Cả hai học phần', allSummary: 'Ôn tổng hợp · 476 ý nền', topicSubtitle: '17 chủ đề · 9.520 biến thể có giải thích' },

  modules: [
    { id: 'hp1', short: 'Học phần I', name: 'Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam', tag: 'HỌC PHẦN I', lessons: 10, hours: 48, hourUnit: 'giờ (dự thảo)' },
    { id: 'hp2', short: 'Học phần II', name: 'Công tác quốc phòng và an ninh', tag: 'HỌC PHẦN II', lessons: 7, hours: 30, hourUnit: 'tiết (TT\u00a005/2020)' }
  ],
  topics: [
    { id: 'hp1-01', module: 'hp1', lesson: 1, hours: 2, title: 'Đối tượng, nhiệm vụ, phương pháp nghiên cứu môn học', short: 'Đối tượng & phương pháp' },
    { id: 'hp1-02', module: 'hp1', lesson: 2, hours: 5, title: 'Quan điểm cơ bản của chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội và bảo vệ Tổ quốc', short: 'Mác – Lênin & Hồ Chí Minh' },
    { id: 'hp1-03', module: 'hp1', lesson: 3, hours: 6, title: 'Xây dựng nền quốc phòng toàn dân, nền an ninh nhân dân, thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa', short: 'QP toàn dân & AN nhân dân' },
    { id: 'hp1-04', module: 'hp1', lesson: 4, hours: 5, title: 'Chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa', short: 'Chiến tranh nhân dân' },
    { id: 'hp1-05', module: 'hp1', lesson: 5, hours: 4, title: 'Xây dựng Quân đội nhân dân Việt Nam và Công an nhân dân cách mạng, chính quy, tinh nhuệ, hiện đại', short: 'QĐND & CAND' },
    { id: 'hp1-06', module: 'hp1', lesson: 6, hours: 4, title: 'Kết hợp phát triển kinh tế – xã hội với tăng cường quốc phòng, an ninh và đối ngoại', short: 'Kinh tế – xã hội & đối ngoại' },
    { id: 'hp1-07', module: 'hp1', lesson: 7, hours: 6, title: 'Những vấn đề cơ bản về lịch sử nghệ thuật quân sự Việt Nam', short: 'Lịch sử nghệ thuật quân sự' },
    { id: 'hp1-08', module: 'hp1', lesson: 8, hours: 5, title: 'Xây dựng và bảo vệ chủ quyền biển, đảo, biên giới quốc gia trong tình hình mới', short: 'Biển, đảo & biên giới' },
    { id: 'hp1-09', module: 'hp1', lesson: 9, hours: 4, title: 'Xây dựng lực lượng dân quân tự vệ, lực lượng dự bị động viên và động viên quốc phòng, an ninh', short: 'DQTV & động viên' },
    { id: 'hp1-10', module: 'hp1', lesson: 10, hours: 4, title: 'Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc', short: 'Phong trào toàn dân bảo vệ ANTQ' },
    { id: 'hp2-01', module: 'hp2', lesson: 1, hours: 4, title: 'Phòng, chống chiến lược “diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với cách mạng Việt Nam', short: 'Phòng, chống diễn biến hòa bình' },
    { id: 'hp2-02', module: 'hp2', lesson: 2, hours: 6, title: 'Một số nội dung cơ bản về dân tộc, tôn giáo, đấu tranh phòng chống các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam', short: 'Dân tộc & tôn giáo' },
    { id: 'hp2-03', module: 'hp2', lesson: 3, hours: 4, title: 'Phòng, chống vi phạm pháp luật về bảo vệ môi trường', short: 'Vi phạm môi trường' },
    { id: 'hp2-04', module: 'hp2', lesson: 4, hours: 4, title: 'Phòng, chống vi phạm pháp luật về bảo đảm trật tự an toàn giao thông', short: 'Vi phạm giao thông' },
    { id: 'hp2-05', module: 'hp2', lesson: 5, hours: 4, title: 'Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác', short: 'Danh dự & nhân phẩm' },
    { id: 'hp2-06', module: 'hp2', lesson: 6, hours: 4, title: 'An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng', short: 'An toàn thông tin & mạng' },
    { id: 'hp2-07', module: 'hp2', lesson: 7, hours: 4, title: 'An ninh phi truyền thống và các mối đe dọa an ninh phi truyền thống ở Việt Nam', short: 'An ninh phi truyền thống' }
  ]
}));
