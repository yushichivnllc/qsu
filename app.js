const MODULES = {
  hp1: {
    id: 'hp1',
    short: 'Học phần I',
    name: 'Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam',
    tag: 'HỌC PHẦN I',
    lessons: 10,
    hours: 48
  },
  hp2: {
    id: 'hp2',
    short: 'Học phần II',
    name: 'Công tác quốc phòng và an ninh',
    tag: 'HỌC PHẦN II',
    lessons: 7,
    hours: 33
  },
  net1: {
    id: 'net1',
    short: 'Học phần 1',
    name: 'Nền tảng và hạ tầng mạng máy tính',
    tag: 'MẠNG · HỌC PHẦN 1',
    lessons: 5,
    hours: null
  },
  net2: {
    id: 'net2',
    short: 'Học phần 2',
    name: 'Dịch vụ, ứng dụng và an toàn mạng',
    tag: 'MẠNG · HỌC PHẦN 2',
    lessons: 5,
    hours: null
  },
  os1: {
    id: 'os1',
    short: 'Học phần 1',
    name: 'Tiến trình, luồng, lập lịch và quản lý bộ nhớ',
    tag: 'HỆ ĐIỀU HÀNH · HỌC PHẦN 1',
    lessons: 5,
    hours: null
  },
  os2: {
    id: 'os2',
    short: 'Học phần 2',
    name: 'Hệ thống file, I/O, bảo mật và kiến trúc hệ điều hành',
    tag: 'HỆ ĐIỀU HÀNH · HỌC PHẦN 2',
    lessons: 5,
    hours: null
  }
};

const GDQP_TOPICS = [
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
  { id: 'hp2-01', module: 'hp2', lesson: 1, hours: 6, title: 'Phòng, chống chiến lược “diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với cách mạng Việt Nam', short: 'Phòng, chống diễn biến hòa bình' },
  { id: 'hp2-02', module: 'hp2', lesson: 2, hours: 4, title: 'Đấu tranh phòng, chống các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam', short: 'Dân tộc & tôn giáo' },
  { id: 'hp2-03', module: 'hp2', lesson: 3, hours: 4, title: 'Một số nội dung cơ bản của Luật Phòng thủ dân sự và kỹ năng thiết yếu trước các tình huống khẩn cấp', short: 'Phòng thủ dân sự' },
  { id: 'hp2-04', module: 'hp2', lesson: 4, hours: 4, title: 'Xây dựng tiềm lực chính trị, tinh thần, kinh tế – xã hội trong khu vực phòng thủ địa phương', short: 'Tiềm lực khu vực phòng thủ' },
  { id: 'hp2-05', module: 'hp2', lesson: 5, hours: 4, title: 'Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác', short: 'Danh dự & nhân phẩm' },
  { id: 'hp2-06', module: 'hp2', lesson: 6, hours: 4, title: 'An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng', short: 'An toàn thông tin & mạng' },
  { id: 'hp2-07', module: 'hp2', lesson: 7, hours: 4, title: 'An ninh phi truyền thống và các mối đe dọa an ninh phi truyền thống ở Việt Nam', short: 'An ninh phi truyền thống' }
];

const NETWORK_TOPICS = [
  { id: 'net-01', module: 'net1', lesson: 1, hours: null, title: 'Mô hình và nền tảng mạng', short: 'Mô hình & nền tảng' },
  { id: 'net-02', module: 'net1', lesson: 2, hours: null, title: 'Tầng vật lý và đường truyền', short: 'Vật lý & đường truyền' },
  { id: 'net-03', module: 'net1', lesson: 3, hours: null, title: 'Tầng liên kết và Ethernet', short: 'Liên kết & Ethernet' },
  { id: 'net-04', module: 'net1', lesson: 4, hours: null, title: 'Địa chỉ IP và subnet', short: 'Địa chỉ IP & subnet' },
  { id: 'net-05', module: 'net1', lesson: 5, hours: null, title: 'Định tuyến và IP', short: 'Định tuyến & IP' },
  { id: 'net-06', module: 'net2', lesson: 1, hours: null, title: 'Tầng vận chuyển', short: 'Tầng vận chuyển' },
  { id: 'net-07', module: 'net2', lesson: 2, hours: null, title: 'DNS và tên miền', short: 'DNS & tên miền' },
  { id: 'net-08', module: 'net2', lesson: 3, hours: null, title: 'HTTP và ứng dụng web', short: 'HTTP & ứng dụng web' },
  { id: 'net-09', module: 'net2', lesson: 4, hours: null, title: 'Bảo mật mạng', short: 'Bảo mật mạng' },
  { id: 'net-10', module: 'net2', lesson: 5, hours: null, title: 'Hiệu năng và khắc phục sự cố', short: 'Hiệu năng & sự cố' }
];

const OS_TOPICS = [
  { id: 'os-01', module: 'os1', lesson: 1, hours: null, title: 'Quản lý tiến trình', short: 'Tiến trình' },
  { id: 'os-02', module: 'os1', lesson: 2, hours: null, title: 'Luồng và đồng bộ', short: 'Luồng & đồng bộ' },
  { id: 'os-03', module: 'os1', lesson: 3, hours: null, title: 'Lập lịch CPU', short: 'Lập lịch CPU' },
  { id: 'os-04', module: 'os1', lesson: 4, hours: null, title: 'Quản lý bộ nhớ', short: 'Quản lý bộ nhớ' },
  { id: 'os-05', module: 'os1', lesson: 5, hours: null, title: 'Bộ nhớ ảo', short: 'Bộ nhớ ảo' },
  { id: 'os-06', module: 'os2', lesson: 1, hours: null, title: 'Hệ thống file', short: 'Hệ thống file' },
  { id: 'os-07', module: 'os2', lesson: 2, hours: null, title: 'I/O và lưu trữ', short: 'I/O & lưu trữ' },
  { id: 'os-08', module: 'os2', lesson: 3, hours: null, title: 'Bảo vệ và bảo mật', short: 'Bảo vệ & bảo mật' },
  { id: 'os-09', module: 'os2', lesson: 4, hours: null, title: 'Hệ phân tán, thời gian thực và ảo hóa', short: 'Phân tán, real-time & ảo hóa' },
  { id: 'os-10', module: 'os2', lesson: 5, hours: null, title: 'Kiến trúc và hệ điều hành thực tế', short: 'Kiến trúc & hệ điều hành thực tế' }
];

// TOPICS remains the original GDQP map for backwards compatibility with the
// existing question-bank tools. ALL_TOPICS is used by the subject UI.
const TOPICS = GDQP_TOPICS;
const ALL_TOPICS = [...GDQP_TOPICS, ...NETWORK_TOPICS, ...OS_TOPICS];
const SUBJECTS = {
  gdqp: {
    id: 'gdqp',
    name: 'Giáo dục quốc phòng và an ninh',
    short: 'GDQP-AN',
    tag: 'GDQP-AN',
    bank: 'src/ques.md',
    modules: ['hp1', 'hp2'],
    topics: GDQP_TOPICS,
    questionCount: 6000,
    anchorCount: 300,
    formsPerAnchor: 20,
    typeCount: 1200,
    moduleCounts: { hp1: 3600, hp2: 2400 },
    sourceTitle: 'Lưu ý nguồn:',
    sourceBody: 'nội dung theo dự thảo chương trình GDQP-AN của Bộ GDĐT (11/2026), chưa phải văn bản đang có hiệu lực. Hãy đối chiếu thông tư ban hành và đề cương của trường trước kỳ thi.'
  },
  network: {
    id: 'network',
    name: 'Mạng máy tính tổng',
    short: 'Mạng máy tính',
    tag: 'MẠNG MÁY TÍNH',
    bank: 'src/network-ques.md',
    modules: ['net1', 'net2'],
    topics: NETWORK_TOPICS,
    questionCount: 3000,
    anchorCount: 100,
    formsPerAnchor: 30,
    typeCount: 600,
    moduleCounts: { net1: 1500, net2: 1500 },
    sourceTitle: 'Lưu ý nội dung:',
    sourceBody: 'ngân hàng gồm 100 ý nền × 30 biến thể, dùng để luyện tập. Hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.',
    difficultyCounts: { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 },
    questionsPerTopic: 300,
    minExplanationLength: 160
  },
  os: {
    id: 'os',
    name: 'Nguyên lý hệ điều hành',
    short: 'Hệ điều hành',
    tag: 'NGUYÊN LÝ HỆ ĐIỀU HÀNH',
    bank: 'src/os-ques.md',
    modules: ['os1', 'os2'],
    topics: OS_TOPICS,
    questionCount: 6000,
    anchorCount: 200,
    formsPerAnchor: 30,
    typeCount: 1200,
    moduleCounts: { os1: 3000, os2: 3000 },
    sourceTitle: 'Lưu ý nội dung:',
    sourceBody: 'ngân hàng gồm 200 ý nền × 30 biến thể, dùng để luyện tập. Hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.',
    difficultyCounts: { 'Dễ': 400, 'Trung bình': 2000, 'Khó': 3600 },
    questionsPerTopic: 600,
    minExplanationLength: 160
  }
};

const SUBJECT_PRESENTATION = {
  gdqp: {
    allNumber: 'I+II', allTag: 'DỰ THẢO 2026', allKicker: 'HỌC PHẦN I + II', allTitle: 'Cả hai học phần', allSummary: 'Ôn tổng hợp · 300 ý nền',
    wideImage: 'assets/poster-gdqp-wide-diner.jpg?v=navy-diner-1', heroKicker: 'GDQP-AN · 2026',
    heroDescription: 'Hai học phần · một nhịp học rõ ràng.', heroCta: 'Tiếp tục ôn GDQP-AN', heroImage: 'assets/poster-hero-diner.jpg?v=navy-diner-1',
    topicSubtitle: '17 chủ đề · 6.000 biến thể có giải thích'
  },
  network: {
    allNumber: 'N', allTag: '3.000 CÂU', allKicker: 'MẠNG MÁY TÍNH TỔNG', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 100 ý nền',
    wideImage: 'assets/poster-network-wide-diner.jpg?v=navy-diner-1', heroKicker: 'MẠNG MÁY TÍNH · 2026',
    heroDescription: 'Từ nền tảng đến thực hành · mỗi câu một bước tiến.', heroCta: 'Bắt đầu ôn Mạng máy tính', heroImage: 'assets/poster-network-diner.jpg?v=navy-diner-1',
    topicSubtitle: '10 chủ đề · 3.000 biến thể có giải thích'
  },
  os: {
    allNumber: 'N', allTag: '6.000 CÂU', allKicker: 'NGUYÊN LÝ HỆ ĐIỀU HÀNH', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 200 ý nền',
    wideImage: 'assets/poster-os.svg', heroKicker: 'HỆ ĐIỀU HÀNH · 2026',
    heroDescription: 'Từ tiến trình đến kernel · mỗi câu một lớp kiến thức.', heroCta: 'Bắt đầu ôn Hệ điều hành', heroImage: 'assets/poster-os.svg',
    topicSubtitle: '10 chủ đề · 6.000 biến thể có giải thích'
  }
};

const THEME_ID = 'poster';
const STATUS_SHORT = { draft: 'Dự thảo', law: 'Nguồn luật đã đối chiếu', review: 'Cần đề cương xác nhận', practice: 'Hướng dẫn thực hành', study: 'Nội dung ôn tập' };
const TYPE_ROTATION = ['Ghi nhớ', 'Nhận diện', 'Đảo chiều', 'Liên hệ', 'Ghép nối'];
const DIFFICULTIES = ['Dễ', 'Trung bình', 'Nâng cao', 'Khó'];
const EXPECTED_QUESTION_COUNT = 6000;
const EXPECTED_ANCHOR_COUNT = 300;

let bank = [];
let bankState = 'idle';
let bankCache = new Map();
let activeSubject = null;
let activeModule = 'all';
let activeTopic = null;
let selectedMode = 50;
let round = [];
let position = 0;
let score = 0;
let skipped = 0;
let locked = false;
let sessionModule = 'all';
let sessionTopic = null;
let sessionSubject = null;
let toastTimer = 0;
let pendingLaunch = false;
let loadingBank = false;
let loadSubject = null;
let loadSequence = 0;

const $ = (id) => document.getElementById(id);
const topicFor = (id) => ALL_TOPICS.find((topic) => topic.id === id) || topicsForSubject()[0] || GDQP_TOPICS[0];
const moduleFor = (id) => MODULES[id] || MODULES.hp1;
const formatNumber = (number) => Number(number || 0).toLocaleString('vi-VN');

function topicsForSubject(subjectId = activeSubject) {
  return subjectId && SUBJECTS[subjectId] ? SUBJECTS[subjectId].topics : [];
}

function inferSubject(parsed) {
  if (!parsed.length) return 'gdqp';
  const first = parsed[0];
  if (first.module && first.module.startsWith('net') || first.topic && first.topic.startsWith('net-')) return 'network';
  if (first.module && first.module.startsWith('os') || first.topic && first.topic.startsWith('os-')) return 'os';
  return 'gdqp';
}

function parseQuestionBank(markdown, subjectId = null) {
  const headings = [...markdown.matchAll(/^### (Q\d{6})\s*$/gm)].map((match) => match[1]);
  const blocks = markdown.split(/^### Q\d{6}\s*$/m).slice(1);
  if (headings.length !== blocks.length) throw new Error('Ngân hàng có tiêu đề câu hỏi không hợp lệ.');
  return blocks.map((block, index) => {
    const moduleMatch = block.match(/^\*\*Học phần:\*\*\s*([a-z0-9]+)\s*$/m);
    const topicMatch = block.match(/^\*\*Chủ đề:\*\*\s*([a-z0-9-]+)\s*$/m);
    const lessonMatch = block.match(/^\*\*Bài:\*\*\s*(\d+)\s*$/m);
    const sourceMatch = block.match(/^\*\*Nguồn kiến thức:\*\*\s*([^\r\n]+)$/m);
    const typeMatch = block.match(/^\*\*Dạng câu hỏi:\*\*\s*([^\r\n]+)$/m);
    const difficultyMatch = block.match(/^\*\*Độ khó:\*\*\s*([^\r\n]+)$/m);
    const statusMatch = block.match(/^\*\*Trạng thái nguồn:\*\*\s*([^\r\n]+)$/m);
    const questionMatch = block.match(/^\*\*Câu hỏi:\*\*\s*(.+)$/m);
    const choices = [...block.matchAll(/^- ([ABCD])\)\s*(.+)$/gm)];
    const answerMatch = block.match(/^\*\*Đáp án:\*\*\s*([ABCD])\s*$/m);
    const explanationMatch = block.match(/^\*\*Giải thích:\*\*\s*(.+)$/m);
    const referenceMatch = block.match(/^\*\*Nguồn tham khảo:\*\*\s*(.+)$/m);
    const moduleId = moduleMatch ? moduleMatch[1] : '';
    const requiresDifficulty = subjectId === 'network' || subjectId === 'os' || moduleId.startsWith('net') || moduleId.startsWith('os');

    if (!moduleMatch || !topicMatch || !lessonMatch || !sourceMatch || !typeMatch || !statusMatch || !questionMatch || choices.length !== 4 || !answerMatch || !explanationMatch || !referenceMatch || requiresDifficulty && !difficultyMatch) {
      throw new Error(`Câu hỏi ${index + 1} thiếu trường bắt buộc, trạng thái nguồn, độ khó hoặc không có đủ bốn lựa chọn.`);
    }
    if (choices.map((choice) => choice[1]).join('') !== 'ABCD') {
      throw new Error(`Câu hỏi ${index + 1} cần đúng bốn lựa chọn theo thứ tự A, B, C, D.`);
    }
    const optionTexts = choices.map((choice) => choice[2].trim());
    if (new Set(optionTexts.map((text) => text.toLocaleLowerCase('vi'))).size !== 4) throw new Error(`Câu hỏi ${index + 1} có phương án trùng nhau.`);
    if (!STATUS_SHORT[statusMatch[1].trim()]) throw new Error(`Câu hỏi ${index + 1} có trạng thái nguồn không hợp lệ.`);
    if (!TYPE_ROTATION.includes(typeMatch[1].trim())) throw new Error(`Câu hỏi ${index + 1} có dạng không hợp lệ.`);
    if (difficultyMatch && !DIFFICULTIES.includes(difficultyMatch[1].trim())) throw new Error(`Câu hỏi ${index + 1} có độ khó không hợp lệ.`);

    return {
      id: `q-${headings[index].slice(1).toLowerCase()}`,
      module: moduleMatch[1],
      topic: topicMatch[1],
      lesson: Number(lessonMatch[1]),
      sourceId: sourceMatch[1].trim(),
      type: typeMatch[1].trim(),
      difficulty: difficultyMatch ? difficultyMatch[1].trim() : null,
      status: statusMatch[1].trim(),
      question: questionMatch[1].trim(),
      answers: optionTexts,
      correct: 'ABCD'.indexOf(answerMatch[1]),
      why: explanationMatch[1].trim(),
      reference: referenceMatch[1].trim()
    };
  });
}

function validateBank(parsed, subjectId = null) {
  const resolvedSubject = subjectId || inferSubject(parsed);
  const subject = SUBJECTS[resolvedSubject];
  if (!subject) throw new Error(`Môn học không hợp lệ: ${resolvedSubject}.`);
  if (parsed.length !== subject.questionCount) {
    throw new Error(`Ngân hàng ${subject.short} cần ${formatNumber(subject.questionCount)} câu; hiện tải được ${formatNumber(parsed.length)} câu.`);
  }
  const sourceGroups = new Map();
  const ids = new Set();
  const topicCounts = new Map();
  const moduleCounts = new Map();
  const typeCounts = new Map();
  const difficultyCounts = new Map();
  const expectedTopics = new Map(subject.topics.map((topic) => [topic.id, topic]));
  const expectedDifficulties = subject.difficultyCounts || {};
  parsed.forEach((question, index) => {
    const expectedId = `q-${String(index + 1).padStart(6, '0')}`;
    if (question.id !== expectedId || ids.has(question.id)) throw new Error(`Mã câu hỏi thiếu, trùng hoặc không liên tục tại ${expectedId}.`);
    ids.add(question.id);
    const expectedTopic = expectedTopics.get(question.topic);
    if (!expectedTopic || expectedTopic.module !== question.module || expectedTopic.lesson !== question.lesson || !subject.modules.includes(question.module)) {
      throw new Error(`Câu ${question.id} có chủ đề/bài học không hợp lệ cho môn ${subject.short}.`);
    }
    if (question.correct < 0 || question.correct > 3) throw new Error(`Câu ${question.id} có đáp án không hợp lệ.`);
    if (subject.difficultyCounts && !Object.keys(expectedDifficulties).includes(question.difficulty)) throw new Error(`Câu ${question.id} thiếu hoặc có độ khó không hợp lệ cho môn ${subject.short}.`);
    if (!subject.difficultyCounts && question.difficulty) throw new Error(`Câu ${question.id} không được gắn độ khó cho môn ${subject.short}.`);
    if (question.why.length < (subject.minExplanationLength || 0)) throw new Error(`Câu ${question.id} cần giải thích chi tiết hơn.`);
    if (!sourceGroups.has(question.sourceId)) sourceGroups.set(question.sourceId, []);
    sourceGroups.get(question.sourceId).push(question);
    topicCounts.set(question.topic, (topicCounts.get(question.topic) || 0) + 1);
    moduleCounts.set(question.module, (moduleCounts.get(question.module) || 0) + 1);
    typeCounts.set(question.type, (typeCounts.get(question.type) || 0) + 1);
    if (question.difficulty) difficultyCounts.set(question.difficulty, (difficultyCounts.get(question.difficulty) || 0) + 1);
  });
  if (sourceGroups.size !== subject.anchorCount) throw new Error(`Cần ${subject.anchorCount} nhóm ý kiến thức; hiện có ${sourceGroups.size}.`);
  for (const [sourceId, questions] of sourceGroups) {
    if (questions.length !== subject.formsPerAnchor) throw new Error(`Nhóm ${sourceId} cần ${subject.formsPerAnchor} cách hỏi; hiện có ${questions.length}.`);
  }
  if (topicCounts.size !== subject.topics.length) throw new Error(`Cần đủ ${subject.topics.length} chủ đề; hiện có ${topicCounts.size}.`);
  for (const [module, count] of Object.entries(subject.moduleCounts)) {
    if (moduleCounts.get(module) !== count) throw new Error(`Phân bổ câu theo học phần không đúng: ${module} cần ${formatNumber(count)}.`);
  }
  if (moduleCounts.size !== Object.keys(subject.moduleCounts).length) throw new Error('Ngân hàng có học phần ngoài môn đã chọn.');
  for (const type of TYPE_ROTATION) if (typeCounts.get(type) !== subject.typeCount) throw new Error(`Dạng ${type} cần ${formatNumber(subject.typeCount)} câu.`);
  if (subject.difficultyCounts) {
    for (const [difficulty, count] of Object.entries(expectedDifficulties)) {
      if (difficultyCounts.get(difficulty) !== count) throw new Error(`Độ khó ${difficulty} cần ${formatNumber(count)} câu.`);
    }
    if (difficultyCounts.size !== Object.keys(expectedDifficulties).length) throw new Error(`Ngân hàng ${subject.short} có độ khó ngoài danh sách đã khai báo.`);
  }
  if (subject.questionsPerTopic) {
    for (const topic of subject.topics) if (topicCounts.get(topic.id) !== subject.questionsPerTopic) throw new Error(`Chủ đề ${topic.id} cần ${formatNumber(subject.questionsPerTopic)} câu.`);
  }
  return sourceGroups.size;
}

function setBankStatus(state, message) {
  const status = $('bankStatus');
  status.classList.toggle('is-ready', state === 'ready');
  status.classList.toggle('is-error', state === 'error');
  status.querySelector('span:last-child').textContent = message;
}

function updateCounts() {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  const hp1 = bank.filter((question) => question.module === 'hp1').length;
  const hp2 = bank.filter((question) => question.module === 'hp2').length;
  const net1 = bank.filter((question) => question.module === 'net1').length;
  const net2 = bank.filter((question) => question.module === 'net2').length;
  const os1 = bank.filter((question) => question.module === 'os1').length;
  const os2 = bank.filter((question) => question.module === 'os2').length;
  $('questionCountIntro').textContent = subject ? formatNumber(bank.length || subject.questionCount) : '3';
  $('heroProofText').textContent = subject ? ` biến thể · ${subject.topics.length} chủ đề` : ' môn học · chọn môn để bắt đầu';
  $('countAll').textContent = `${formatNumber(bank.length || (subject ? subject.questionCount : 0))} câu`;
  $('countHp1').textContent = `${formatNumber(hp1 || (subject === 'gdqp' ? 3600 : 0))} câu`;
  $('countHp2').textContent = `${formatNumber(hp2 || (subject === 'gdqp' ? 2400 : 0))} câu`;
  $('countNet1').textContent = `${formatNumber(net1 || (subject === 'network' ? 1500 : 0))} câu`;
  $('countNet2').textContent = `${formatNumber(net2 || (subject === 'network' ? 1500 : 0))} câu`;
  $('countOs1').textContent = `${formatNumber(os1 || (subject === 'os' ? 3000 : 0))} câu`;
  $('countOs2').textContent = `${formatNumber(os2 || (subject === 'os' ? 3000 : 0))} câu`;
  renderTopicVisibility();
}

function setButtonLabel(button, text) {
  button.textContent = text;
}

function updateSelection() {
  document.querySelectorAll('.module-card').forEach((button) => {
    const active = button.dataset.module === activeModule;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
    const action = button.querySelector('.module-go');
    if (action) action.textContent = active && activeSubject ? 'Đã chọn' : 'Chọn';
  });
  document.querySelectorAll('.mode-option').forEach((button) => {
    const active = Number(button.dataset.count) === selectedMode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.topic-card').forEach((button) => {
    const active = button.dataset.topic === activeTopic;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('clearTopic').hidden = !activeTopic;
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  const moduleName = !subject ? 'chưa chọn môn' : activeTopic ? topicFor(activeTopic).short : activeModule === 'all' ? `cả ${subject.modules.length} học phần` : moduleFor(activeModule).short;
  $('selectionSummary').textContent = `Đang chọn: ${moduleName} · ${selectedMode} câu`;
  const start = $('startExam');
  if (subject && bankState === 'ready' && bank.length) {
    const available = getPool().length;
    start.disabled = available === 0;
    start.removeAttribute('aria-busy');
    setButtonLabel(start, available < selectedMode ? `Bắt đầu ${available} câu →` : `Bắt đầu ${selectedMode} câu →`);
  } else {
    const canRetry = subject && bankState === 'error';
    start.disabled = !canRetry;
    if (bankState === 'loading') start.setAttribute('aria-busy', 'true');
    else start.removeAttribute('aria-busy');
    if (!subject) setButtonLabel(start, 'Chọn môn để bắt đầu');
    else if (bankState === 'error') setButtonLabel(start, 'Thử tải lại ngân hàng');
    else setButtonLabel(start, 'Đang tải câu hỏi…');
  }
}

function renderModuleCards() {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  document.querySelectorAll('.module-card').forEach((card) => {
    const module = card.dataset.module;
    card.hidden = !subject || module !== 'all' && !subject.modules.includes(module);
  });
  if (!subject) return;
  const presentation = SUBJECT_PRESENTATION[subject.id];
  const allCard = document.querySelector('.module-card-all');
  allCard.querySelector('.module-number').textContent = presentation.allNumber;
  allCard.querySelector('.module-tag').textContent = presentation.allTag;
  allCard.querySelector('.module-kicker').textContent = presentation.allKicker;
  allCard.querySelector('.module-copy strong').textContent = presentation.allTitle;
  allCard.querySelector('.module-copy small:not(.module-kicker)').textContent = presentation.allSummary;
  allCard.querySelector('.module-art img').src = presentation.wideImage;
  const brand = allCard.querySelector('.module-brand');
  const brandSmall = document.createElement('small');
  brandSmall.textContent = subject.short.toUpperCase();
  brand.replaceChildren(document.createTextNode('ÔN PHÒNG'), brandSmall);
}

function updateSubjectLabels() {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  if (!subject) return;
  const presentation = SUBJECT_PRESENTATION[subject.id];
  $('heroKickerSubject').textContent = presentation.heroKicker;
  $('heroSubjectDescription').textContent = presentation.heroDescription;
  $('heroCtaText').textContent = presentation.heroCta;
  $('heroImage').src = presentation.heroImage;
  $('practiceKickerText').textContent = `CHỌN HỌC PHẦN · ${subject.short.toUpperCase()}`;
  $('sourceNoticeTitle').textContent = subject.sourceTitle;
  $('sourceNoticeBody').textContent = subject.sourceBody;
  $('draftFootnote').hidden = subject.id !== 'gdqp';
  $('curriculumNote').hidden = subject.id !== 'gdqp';
  $('topicSummaryTitle').textContent = `Danh sách ${subject.topics.length} chủ đề`;
  $('topicSummarySubtitle').textContent = presentation.topicSubtitle;
}

function createTopicCards() {
  const grid = $('topicGrid');
  grid.replaceChildren();
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  if (!subject) {
    renderTopicVisibility();
    return;
  }
  subject.topics.forEach((topic) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'topic-card';
    card.dataset.topic = topic.id;
    card.setAttribute('aria-pressed', 'false');

    const top = document.createElement('span');
    top.className = 'topic-card-top';
    const lesson = document.createElement('span');
    lesson.className = 'topic-lesson';
    lesson.textContent = topic.hours ? `${moduleFor(topic.module).short.toUpperCase()} · CHỦ ĐỀ ${String(topic.lesson).padStart(2, '0')} · ${topic.hours} GIỜ (DỰ THẢO)` : `${moduleFor(topic.module).short.toUpperCase()} · CHỦ ĐỀ ${String(topic.lesson).padStart(2, '0')}`;
    top.append(lesson);

    const title = document.createElement('strong');
    title.textContent = topic.title;
    const count = document.createElement('small');
    const topicQuestions = bank.filter((question) => question.topic === topic.id);
    const factCount = new Set(topicQuestions.map((question) => question.sourceId)).size;
    count.textContent = bank.length ? `${formatNumber(factCount)} ý nền · ${formatNumber(topicQuestions.length)} câu` : 'Đang tải dữ liệu';
    const arrow = document.createElement('span');
    arrow.className = 'topic-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    card.append(top, title, count, arrow);
    card.addEventListener('click', () => {
      activeModule = topic.module;
      activeTopic = activeTopic === topic.id ? null : topic.id;
      renderTopicVisibility();
      updateSelection();
    });
    grid.appendChild(card);
  });
  renderTopicVisibility();
}

function renderTopicVisibility() {
  const search = $('topicSearch').value.trim().toLocaleLowerCase('vi');
  let visible = 0;
  document.querySelectorAll('.topic-card').forEach((card) => {
    const topic = topicFor(card.dataset.topic);
    const inModule = activeModule === 'all' || topic.module === activeModule;
    const matches = !search || `${topic.title} ${topic.short} ${topic.module} chủ đề ${topic.lesson}`.toLocaleLowerCase('vi').includes(search);
    const show = inModule && matches;
    card.classList.toggle('is-hidden', !show);
    if (show) visible++;
  });
  $('topicResultCount').textContent = `${visible} chủ đề`;
}

function getPool() {
  if (!activeSubject) return [];
  return bank.filter((question) => {
    if (activeTopic) return question.topic === activeTopic;
    return activeModule === 'all' || question.module === activeModule;
  });
}

function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function chooseRoundQuestions(pool, count) {
  const grouped = new Map();
  pool.forEach((question) => {
    if (!grouped.has(question.sourceId)) grouped.set(question.sourceId, []);
    grouped.get(question.sourceId).push(question);
  });
  const groups = shuffle([...grouped.values()]);
  const selected = [];
  const used = new Set();
  const typeOffset = Math.floor(Math.random() * TYPE_ROTATION.length);

  groups.forEach((variants, index) => {
    if (selected.length >= count) return;
    const type = TYPE_ROTATION[(index + typeOffset) % TYPE_ROTATION.length];
    let choices = variants.filter((question) => question.type === type);
    if (!choices.length) choices = variants;
    const question = choices[Math.floor(Math.random() * choices.length)];
    selected.push(question);
    used.add(question.id);
  });

  if (selected.length < count) {
    const remaining = shuffle(pool.filter((question) => !used.has(question.id)));
    for (const question of remaining) {
      selected.push(question);
      if (selected.length >= count) break;
    }
  }
  return shuffle(selected).slice(0, count);
}

function makeRound(moduleId = activeModule, topicId = activeTopic, count = selectedMode) {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  if (!subject || !subject.modules.includes(moduleId) && moduleId !== 'all' || topicId && !subject.topics.some((topic) => topic.id === topicId)) {
    showToast('Hãy chọn môn và chủ đề hợp lệ trước khi bắt đầu.');
    return false;
  }
  const pool = bank.filter((question) => {
    if (topicId) return question.topic === topicId;
    return moduleId === 'all' || question.module === moduleId;
  });
  if (!pool.length) {
    showToast('Chưa có câu hỏi trong lựa chọn này. Hãy chọn chủ đề khác.');
    return false;
  }
  const actualCount = Math.min(Number(count) || 30, pool.length);
  round = chooseRoundQuestions(pool, actualCount);
  if (!round.length) return false;
  position = 0;
  score = 0;
  skipped = 0;
  locked = false;
  sessionModule = moduleId;
  sessionTopic = topicId;
  sessionSubject = activeSubject;
  $('quizTitle').textContent = topicId ? `Cùng ôn: ${topicFor(topicId).short}` : moduleId === 'all' ? `Một lượt ôn ${subject.short}` : moduleFor(moduleId).short;
  const sourceCount = new Set(round.map((question) => question.sourceId)).size;
  $('quizSubtitle').textContent = `${round.length} câu · ${sourceCount} ý kiến thức khác nhau · xem giải thích và nguồn sau mỗi câu.`;
  $('sideQuestionCount').textContent = `${round.length} câu trong lượt`;
  $('quizLayout').hidden = false;
  $('resultPanel').hidden = true;
  renderQuestion();
  return true;
}

function launchQuiz() {
  if (!activeSubject) {
    showSubjectGate(true);
    showToast('Hãy chọn một môn trước khi bắt đầu ôn tập.');
    return;
  }
  if (!bank.length || bankState !== 'ready') {
    pendingLaunch = true;
    initializeBank();
    return;
  }
  pendingLaunch = false;
  if (!makeRound(activeModule, activeTopic, selectedMode)) return;
  document.body.classList.add('is-quiz');
  $('quiz').hidden = false;
  $('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => $('questionText').focus({ preventScroll: true }), 220);
}

function updateProgress(completed = false) {
  const ratio = completed ? 1 : (position + (locked ? 1 : 0)) / Math.max(round.length, 1);
  const percentage = Math.round(ratio * 100);
  $('trackFill').style.width = `${percentage}%`;
  $('progressPct').textContent = `${percentage}%`;
  $('progressRing').style.setProperty('--progress', `${percentage}%`);
}

function renderQuestion() {
  const question = round[position];
  if (!question) return;
  locked = false;
  $('questionNumber').textContent = `CÂU ${String(position + 1).padStart(2, '0')} / ${String(round.length).padStart(2, '0')}`;
  $('quizModule').textContent = moduleFor(question.module).tag;
  $('quizTopic').textContent = `CHỦ ĐỀ ${String(question.lesson).padStart(2, '0')}`;
  $('questionType').textContent = question.type.toLocaleUpperCase('vi');
  $('questionDifficulty').textContent = question.difficulty ? question.difficulty.toLocaleUpperCase('vi') : '';
  $('sourceNote').textContent = `${question.sourceId} · ${STATUS_SHORT[question.status]}`;
  $('sourceNote').title = question.reference;
  $('questionText').textContent = question.question;
  $('explanation').replaceChildren();
  $('explanation').hidden = true;
  $('explanation').classList.remove('is-wrong');
  $('nextBtn').disabled = true;
  setButtonLabel($('nextBtn'), 'Chọn một đáp án →');
  $('skipBtn').disabled = false;
  updateProgress(false);

  const answers = $('answers');
  answers.replaceChildren();
  question.answers.forEach((text, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.setAttribute('aria-hidden', 'true');
    letter.textContent = 'ABCD'[index];
    const answerText = document.createElement('span');
    answerText.textContent = text;
    button.append(letter, answerText);
    button.addEventListener('click', () => chooseAnswer(index));
    answers.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (locked) return;
  const question = round[position];
  if (!question || index < 0 || index > 3) return;
  locked = true;
  if (index === question.correct) score++;
  [...$('answers').querySelectorAll('.answer')].forEach((button, answerIndex) => {
    button.disabled = true;
    if (answerIndex === question.correct) button.classList.add('correct');
    if (answerIndex === index && index !== question.correct) button.classList.add('wrong');
    if (answerIndex === index) button.setAttribute('aria-pressed', 'true');
  });

  const explanation = $('explanation');
  const heading = document.createElement('strong');
  const body = document.createElement('span');
  const source = document.createElement('small');
  if (index === question.correct) {
    heading.textContent = 'Chính xác!';
    body.textContent = question.why;
  } else {
    heading.textContent = `Chưa chính xác. Đáp án đúng là ${'ABCD'[question.correct]}) ${question.answers[question.correct]}.`;
    body.textContent = question.why;
    explanation.classList.add('is-wrong');
  }
  source.textContent = `Nguồn: ${question.reference}`;
  explanation.replaceChildren(heading, body, source);
  explanation.hidden = false;
  $('nextBtn').disabled = false;
  setButtonLabel($('nextBtn'), position === round.length - 1 ? 'Xem kết quả →' : 'Câu tiếp theo →');
  updateProgress(false);
}

function nextQuestion() {
  if (!locked) return;
  if (position < round.length - 1) {
    position++;
    renderQuestion();
    $('questionText').focus({ preventScroll: true });
  } else {
    finishRound();
  }
}

function safeReadStats() {
  try {
    const parsed = JSON.parse(localStorage.getItem('onphong.stats') || '{}');
    return {
      sessions: Math.max(0, Number(parsed.sessions) || 0),
      correct: Math.max(0, Number(parsed.correct) || 0),
      total: Math.max(0, Number(parsed.total) || 0),
      skipped: Math.max(0, Number(parsed.skipped) || 0)
    };
  } catch (error) {
    console.warn('Không đọc được thống kê đã lưu:', error);
    return { sessions: 0, correct: 0, total: 0, skipped: 0 };
  }
}

function saveRoundStats() {
  try {
    const stats = safeReadStats();
    stats.sessions += 1;
    stats.correct += score;
    stats.total += round.length;
    stats.skipped += skipped;
    localStorage.setItem('onphong.stats', JSON.stringify(stats));
  } catch (error) {
    console.warn('Không lưu được thống kê (có thể trình duyệt đã tắt lưu trữ):', error);
  }
}

function finishRound() {
  const percent = Math.round((score / Math.max(round.length, 1)) * 100);
  $('quizLayout').hidden = true;
  $('resultPanel').hidden = false;
  $('resultPercent').textContent = `${percent}%`;
  $('resultCorrect').textContent = `${score}/${round.length}`;
  $('resultSkipped').textContent = String(skipped);
  $('resultTitle').textContent = percent >= 80 ? 'Quá tốt — kiến thức vào guồng rồi!' : percent >= 55 ? 'Tiến bộ tốt, cứ giữ nhịp nhé!' : 'Mỗi lượt ôn là một bước tiến!';
  $('resultCopy').textContent = `Bạn trả lời đúng ${score} trên ${round.length} câu${skipped ? ` và đã bỏ qua ${skipped} câu` : ''}. Dành một chút thời gian xem lại các giải thích rồi thử thêm lượt nữa.`;
  $('questionNumber').textContent = 'LƯỢT ÔN ĐÃ HOÀN TẤT';
  updateProgress(true);
  saveRoundStats();
  $('resultPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('resultPanel').focus({ preventScroll: true });
}

function returnToSetup() {
  $('quiz').hidden = true;
  document.body.classList.remove('is-quiz');
  $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2300);
}

function showSubjectGate(scroll = false) {
  loadSequence++;
  loadingBank = false;
  loadSubject = null;
  activeSubject = null;
  activeModule = 'all';
  activeTopic = null;
  bank = [];
  bankState = 'idle';
  pendingLaunch = false;
  round = [];
  $('subjectGate').hidden = false;
  $('hero').hidden = true;
  $('source-note').hidden = true;
  $('practice').hidden = true;
  $('topics').hidden = true;
  $('quiz').hidden = true;
  $('topicSearch').value = '';
  document.body.classList.remove('is-quiz', 'subject-selected');
  document.body.classList.add('subject-pending');
  delete document.body.dataset.subject;
  document.querySelectorAll('.subject-card').forEach((button) => button.setAttribute('aria-pressed', 'false'));
  renderModuleCards();
  createTopicCards();
  updateCounts();
  updateSelection();
  setBankStatus('idle', 'Chưa chọn môn');
  $('setupError').hidden = true;
  if (scroll) {
    $('subjectGate').scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => $('subjectGateTitle').focus({ preventScroll: true }), 220);
  }
}

function selectSubject(subjectId) {
  const subject = SUBJECTS[subjectId];
  if (!subject) return;
  loadSequence++;
  loadingBank = false;
  loadSubject = null;
  activeSubject = subjectId;
  activeModule = 'all';
  activeTopic = null;
  bank = bankCache.get(subjectId) || [];
  bankState = bank.length ? 'ready' : 'idle';
  pendingLaunch = false;
  $('subjectGate').hidden = true;
  $('hero').hidden = false;
  $('source-note').hidden = false;
  $('practice').hidden = false;
  $('topics').hidden = false;
  $('quiz').hidden = true;
  $('topicSearch').value = '';
  document.body.classList.remove('is-quiz', 'subject-pending');
  document.body.classList.add('subject-selected');
  document.body.dataset.subject = subjectId;
  document.querySelectorAll('.subject-card').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.subject === subjectId)));
  updateSubjectLabels();
  renderModuleCards();
  createTopicCards();
  updateCounts();
  updateSelection();
  $('setupError').hidden = true;
  if (bank.length) applyBank(bank, subjectId);
  else initializeBank();
  $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function applyBank(parsed, subjectId, anchors = null) {
  if (activeSubject !== subjectId) return;
  bank = parsed;
  bankState = 'ready';
  const anchorCount = anchors === null ? validateBank(parsed, subjectId) : anchors;
  createTopicCards();
  updateCounts();
  updateSelection();
  setBankStatus('ready', `${formatNumber(bank.length)} câu · ${anchorCount} ý nền đã sẵn sàng`);
  const stats = safeReadStats();
  const personalProgress = stats.sessions ? ` · Bạn đã hoàn thành ${stats.sessions} lượt` : '';
  $('setupNote').textContent = `${formatNumber(SUBJECTS[subjectId].anchorCount)} ý nền × ${SUBJECTS[subjectId].formsPerAnchor} biến thể · Có câu đảo chiều, liên hệ, giải thích và nguồn${personalProgress}`;
  if (pendingLaunch) launchQuiz();
}

function bindControls() {
  document.querySelectorAll('.subject-card').forEach((button) => {
    button.addEventListener('click', () => selectSubject(button.dataset.subject));
  });
  document.querySelectorAll('.module-card').forEach((button) => {
    button.addEventListener('click', () => {
      if (!activeSubject) return;
      activeModule = button.dataset.module;
      activeTopic = null;
      renderTopicVisibility();
      updateSelection();
    });
  });
  document.querySelectorAll('[data-jump-module]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!activeSubject) return;
      activeModule = button.dataset.jumpModule;
      activeTopic = null;
      renderTopicVisibility();
      updateSelection();
      $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  document.querySelectorAll('.mode-option').forEach((button) => {
    button.addEventListener('click', () => {
      selectedMode = Number(button.dataset.count);
      updateSelection();
    });
  });
  $('startExam').addEventListener('click', () => {
    if (!activeSubject) {
      showSubjectGate(true);
      return;
    }
    if (!bank.length || bankState === 'error') initializeBank();
    else launchQuiz();
  });
  $('changeSubject').addEventListener('click', () => showSubjectGate(true));
  $('changeMode').addEventListener('click', returnToSetup);
  $('nextBtn').addEventListener('click', nextQuestion);
  $('skipBtn').addEventListener('click', () => {
    if (locked) return;
    skipped++;
    if (position < round.length - 1) {
      position++;
      renderQuestion();
      $('questionText').focus({ preventScroll: true });
      showToast('Đã bỏ qua câu này — lượt ôn vẫn được giữ.');
    } else {
      finishRound();
    }
  });
  $('again').addEventListener('click', () => {
    if (sessionSubject && sessionSubject !== activeSubject) {
      selectSubject(sessionSubject);
      pendingLaunch = true;
      return;
    }
    activeModule = sessionModule;
    activeTopic = sessionTopic;
    updateSelection();
    launchQuiz();
  });
  $('reviewSetup').addEventListener('click', returnToSetup);
  $('clearTopic').addEventListener('click', () => {
    activeTopic = null;
    activeModule = 'all';
    renderTopicVisibility();
    updateSelection();
  });
  $('topicSearch').addEventListener('input', renderTopicVisibility);

  document.querySelectorAll('.main-nav a, .header-cta, .hero-search').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!activeSubject) {
        event.preventDefault();
        showSubjectGate(true);
      }
    });
  });
  $('menuToggle').addEventListener('click', () => {
    const open = $('mainNav').classList.toggle('is-open');
    $('menuToggle').setAttribute('aria-expanded', String(open));
    $('menuToggle').setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    $('menuToggle').textContent = open ? '×' : '☰';
  });
  document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
    $('mainNav').classList.remove('is-open');
    $('menuToggle').setAttribute('aria-expanded', 'false');
    $('menuToggle').setAttribute('aria-label', 'Mở menu');
    $('menuToggle').textContent = '☰';
  }));
}

async function initializeBank() {
  const subjectId = activeSubject;
  if (!subjectId) {
    updateSelection();
    return;
  }
  if (bankCache.has(subjectId)) {
    applyBank(bankCache.get(subjectId), subjectId);
    return;
  }
  if (loadingBank && loadSubject === subjectId) return;
  const sequence = ++loadSequence;
  loadingBank = true;
  loadSubject = subjectId;
  bankState = 'loading';
  $('startExam').disabled = true;
  $('startExam').setAttribute('aria-busy', 'true');
  setButtonLabel($('startExam'), 'Đang tải câu hỏi…');
  $('setupError').hidden = true;
  setBankStatus('loading', `Đang tải ngân hàng ${SUBJECTS[subjectId].short}…`);
  try {
    const response = await fetch(SUBJECTS[subjectId].bank);
    if (!response.ok) throw new Error(`Không tải được ${SUBJECTS[subjectId].bank} (${response.status}).`);
    const parsed = parseQuestionBank(await response.text(), subjectId);
    const anchors = validateBank(parsed, subjectId);
    bankCache.set(subjectId, parsed);
    if (sequence !== loadSequence || activeSubject !== subjectId) return;
    applyBank(parsed, subjectId, anchors);
  } catch (error) {
    if (sequence !== loadSequence || activeSubject !== subjectId) return;
    console.error(error);
    bankState = 'error';
    pendingLaunch = false;
    setBankStatus('error', 'Chưa tải được ngân hàng câu hỏi');
    $('startExam').disabled = false;
    $('startExam').removeAttribute('aria-busy');
    setButtonLabel($('startExam'), 'Thử tải lại ngân hàng');
    $('setupError').textContent = `${error.message} Hãy kiểm tra kết nối, sau đó bấm “Thử tải lại ngân hàng”.`;
    $('setupError').hidden = false;
    $('setupNote').textContent = 'Không mất dữ liệu lựa chọn. Có thể tải lại ngân hàng bất cứ lúc nào.';
  } finally {
    if (sequence === loadSequence) {
      loadingBank = false;
      loadSubject = null;
    }
  }
}

function initialize() {
  document.documentElement.dataset.theme = THEME_ID;
  bindControls();
  showSubjectGate(false);
}

// Export pure parser/sampler functions for the repository's Node tests. The
// browser initializes only when a document exists.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MODULES, TOPICS, GDQP_TOPICS, NETWORK_TOPICS, OS_TOPICS, ALL_TOPICS, SUBJECTS, THEME_ID, parseQuestionBank, validateBank, chooseRoundQuestions };
}
if (typeof document !== 'undefined') initialize();
