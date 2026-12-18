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
  }
};

const TOPICS = [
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

const LAYOUTS = [
  { id: 'sky', name: 'Poster', short: 'Poster', description: 'Nền lưới cyan, tiêu đề lớn, minh họa sách 3D và quiz có thanh bên.', color: '#e9f8f5' },
  { id: 'editorial', name: 'Bài học', short: 'Sách', description: 'Trang tạp chí hồng–xanh, module ngang và đáp án hai cột.', color: '#fff3f8' },
  { id: 'focus', name: 'Tập trung', short: 'Gọn', description: 'Trang worksheet xanh nhạt, gọn và một cột đáp án.', color: '#f1f8ff' }
];
const STATUS_SHORT = { draft: 'Dự thảo', law: 'Nguồn luật đã đối chiếu', review: 'Cần đề cương xác nhận', practice: 'Hướng dẫn thực hành' };
const TYPE_ROTATION = ['Ghi nhớ', 'Nhận diện', 'Đảo chiều', 'Liên hệ', 'Ghép nối'];
const EXPECTED_QUESTION_COUNT = 6000;
const EXPECTED_ANCHOR_COUNT = 300;

let bank = [];
let bankState = 'loading';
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
let toastTimer = 0;
let pendingLaunch = false;
let loadingBank = false;

const $ = (id) => document.getElementById(id);
const topicFor = (id) => TOPICS.find((topic) => topic.id === id) || TOPICS[0];
const moduleFor = (id) => MODULES[id] || MODULES.hp1;
const formatNumber = (number) => Number(number || 0).toLocaleString('vi-VN');

function parseQuestionBank(markdown) {
  const headings = [...markdown.matchAll(/^### (Q\d{6})\s*$/gm)].map((match) => match[1]);
  const blocks = markdown.split(/^### Q\d{6}\s*$/m).slice(1);
  if (headings.length !== blocks.length) throw new Error('Ngân hàng có tiêu đề câu hỏi không hợp lệ.');
  return blocks.map((block, index) => {
    const moduleMatch = block.match(/^\*\*Học phần:\*\*\s*(hp[12])\s*$/m);
    const topicMatch = block.match(/^\*\*Chủ đề:\*\*\s*(hp[12]-\d{2})\s*$/m);
    const lessonMatch = block.match(/^\*\*Bài:\*\*\s*(\d+)\s*$/m);
    const sourceMatch = block.match(/^\*\*Nguồn kiến thức:\*\*\s*([^\r\n]+)$/m);
    const typeMatch = block.match(/^\*\*Dạng câu hỏi:\*\*\s*([^\r\n]+)$/m);
    const statusMatch = block.match(/^\*\*Trạng thái nguồn:\*\*\s*([^\r\n]+)$/m);
    const questionMatch = block.match(/^\*\*Câu hỏi:\*\*\s*(.+)$/m);
    const choices = [...block.matchAll(/^- ([ABCD])\)\s*(.+)$/gm)];
    const answerMatch = block.match(/^\*\*Đáp án:\*\*\s*([ABCD])\s*$/m);
    const explanationMatch = block.match(/^\*\*Giải thích:\*\*\s*(.+)$/m);
    const referenceMatch = block.match(/^\*\*Nguồn tham khảo:\*\*\s*(.+)$/m);

    if (!moduleMatch || !topicMatch || !lessonMatch || !sourceMatch || !typeMatch || !statusMatch || !questionMatch || choices.length !== 4 || !answerMatch || !explanationMatch || !referenceMatch) {
      throw new Error(`Câu hỏi ${index + 1} thiếu trường bắt buộc, trạng thái nguồn hoặc không có đủ bốn lựa chọn.`);
    }
    if (choices.map((choice) => choice[1]).join('') !== 'ABCD') {
      throw new Error(`Câu hỏi ${index + 1} cần đúng bốn lựa chọn theo thứ tự A, B, C, D.`);
    }
    const optionTexts = choices.map((choice) => choice[2].trim());
    if (new Set(optionTexts.map((text) => text.toLocaleLowerCase('vi'))).size !== 4) throw new Error(`Câu hỏi ${index + 1} có phương án trùng nhau.`);
    if (!STATUS_SHORT[statusMatch[1].trim()]) throw new Error(`Câu hỏi ${index + 1} có trạng thái nguồn không hợp lệ.`);
    if (!TYPE_ROTATION.includes(typeMatch[1].trim())) throw new Error(`Câu hỏi ${index + 1} có dạng không hợp lệ.`);

    return {
      id: `q-${headings[index].slice(1).toLowerCase()}`,
      module: moduleMatch[1],
      topic: topicMatch[1],
      lesson: Number(lessonMatch[1]),
      sourceId: sourceMatch[1].trim(),
      type: typeMatch[1].trim(),
      status: statusMatch[1].trim(),
      question: questionMatch[1].trim(),
      answers: optionTexts,
      correct: 'ABCD'.indexOf(answerMatch[1]),
      why: explanationMatch[1].trim(),
      reference: referenceMatch[1].trim()
    };
  });
}

function validateBank(parsed) {
  if (parsed.length !== EXPECTED_QUESTION_COUNT) {
    throw new Error(`Ngân hàng cần ${formatNumber(EXPECTED_QUESTION_COUNT)} câu; hiện tải được ${formatNumber(parsed.length)} câu.`);
  }
  const sourceGroups = new Map();
  const ids = new Set();
  const topicCounts = new Map();
  const moduleCounts = new Map();
  const typeCounts = new Map();
  parsed.forEach((question, index) => {
    const expectedId = `q-${String(index + 1).padStart(6, '0')}`;
    if (question.id !== expectedId || ids.has(question.id)) throw new Error(`Mã câu hỏi thiếu, trùng hoặc không liên tục tại ${expectedId}.`);
    ids.add(question.id);
    if (!TOPICS.some((topic) => topic.id === question.topic && topic.module === question.module && topic.lesson === question.lesson)) {
      throw new Error(`Câu ${question.id} có chủ đề/bài học không hợp lệ.`);
    }
    if (question.correct < 0 || question.correct > 3) throw new Error(`Câu ${question.id} có đáp án không hợp lệ.`);
    if (!sourceGroups.has(question.sourceId)) sourceGroups.set(question.sourceId, []);
    sourceGroups.get(question.sourceId).push(question);
    topicCounts.set(question.topic, (topicCounts.get(question.topic) || 0) + 1);
    moduleCounts.set(question.module, (moduleCounts.get(question.module) || 0) + 1);
    typeCounts.set(question.type, (typeCounts.get(question.type) || 0) + 1);
  });
  if (sourceGroups.size !== EXPECTED_ANCHOR_COUNT) throw new Error(`Cần ${EXPECTED_ANCHOR_COUNT} nhóm ý kiến thức; hiện có ${sourceGroups.size}.`);
  for (const [sourceId, questions] of sourceGroups) {
    if (questions.length !== 20) throw new Error(`Nhóm ${sourceId} cần 20 cách hỏi; hiện có ${questions.length}.`);
  }
  if (topicCounts.size !== TOPICS.length) throw new Error(`Cần đủ ${TOPICS.length} chủ đề; hiện có ${topicCounts.size}.`);
  if (moduleCounts.get('hp1') !== 3600 || moduleCounts.get('hp2') !== 2400) throw new Error('Phân bổ câu theo học phần không đúng 3.600/2.400.');
  for (const type of TYPE_ROTATION) if (typeCounts.get(type) !== 1200) throw new Error(`Dạng ${type} cần 1.200 câu.`);
  return sourceGroups.size;
}

function setBankStatus(state, message) {
  const status = $('bankStatus');
  status.classList.toggle('is-ready', state === 'ready');
  status.classList.toggle('is-error', state === 'error');
  status.querySelector('span:last-child').textContent = message;
}

function updateCounts() {
  const hp1 = bank.filter((question) => question.module === 'hp1').length;
  const hp2 = bank.filter((question) => question.module === 'hp2').length;
  $('questionCountIntro').textContent = formatNumber(bank.length || EXPECTED_QUESTION_COUNT);
  $('countAll').textContent = `${formatNumber(bank.length)} câu`;
  $('countHp1').textContent = `${formatNumber(hp1)} câu`;
  $('countHp2').textContent = `${formatNumber(hp2)} câu`;
  $('topicResultCount').textContent = `${TOPICS.filter((topic) => activeModule === 'all' || topic.module === activeModule).length} chủ đề`;
}

function setButtonLabel(button, text) {
  button.textContent = text;
}

function updateSelection() {
  document.querySelectorAll('.module-card').forEach((button) => {
    const active = button.dataset.module === activeModule;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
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
  const moduleName = activeTopic ? topicFor(activeTopic).short : (activeModule === 'all' ? 'cả hai học phần' : moduleFor(activeModule).short);
  $('selectionSummary').textContent = `Đang chọn: ${moduleName} · ${selectedMode} câu`;
  if (bankState === 'ready' && bank.length) {
    const available = getPool().length;
    $('startExam').disabled = available === 0;
    setButtonLabel($('startExam'), available < selectedMode ? `Bắt đầu ${available} câu →` : `Bắt đầu ${selectedMode} câu →`);
  }
}

function createTopicCards() {
  const grid = $('topicGrid');
  grid.replaceChildren();
  TOPICS.forEach((topic) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'topic-card';
    card.dataset.topic = topic.id;
    card.setAttribute('aria-pressed', 'false');

    const top = document.createElement('span');
    top.className = 'topic-card-top';
    const lesson = document.createElement('span');
    lesson.className = 'topic-lesson';
    lesson.textContent = `${moduleFor(topic.module).short.toUpperCase()} · CHỦ ĐỀ ${String(topic.lesson).padStart(2, '0')} · ${topic.hours} GIỜ (DỰ THẢO)`;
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
  $('quizTitle').textContent = topicId ? `Cùng ôn: ${topicFor(topicId).short}` : (moduleId === 'all' ? 'Một lượt ôn tổng hợp' : moduleFor(moduleId).short);
  const sourceCount = new Set(round.map((question) => question.sourceId)).size;
  $('quizSubtitle').textContent = `${round.length} câu · ${sourceCount} ý kiến thức khác nhau · xem giải thích và nguồn sau mỗi câu.`;
  $('sideQuestionCount').textContent = `${round.length} câu trong lượt`;
  $('quizLayout').hidden = false;
  $('resultPanel').hidden = true;
  renderQuestion();
  return true;
}

function launchQuiz() {
  if (!bank.length) {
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

function applyLayout(layoutId, persist = true) {
  const layout = LAYOUTS.find((item) => item.id === layoutId) || LAYOUTS[0];
  document.documentElement.dataset.layout = layout.id;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) themeColorMeta.setAttribute('content', layout.color);
  document.querySelectorAll('.layout-choice').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.layoutChoice === layout.id));
  });
  if ($('currentLayoutLabel')) $('currentLayoutLabel').textContent = layout.short;
  if (persist) {
    try {
      localStorage.setItem('onphong.layout', layout.id);
    } catch (error) {
      console.warn('Không lưu được bố cục:', error);
    }
  }
  return layout;
}

function bindControls() {
  document.querySelectorAll('.module-card').forEach((button) => {
    button.addEventListener('click', () => {
      activeModule = button.dataset.module;
      activeTopic = null;
      renderTopicVisibility();
      updateSelection();
    });
  });
  document.querySelectorAll('[data-jump-module]').forEach((button) => {
    button.addEventListener('click', () => {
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
  document.querySelectorAll('.layout-choice').forEach((button) => {
    button.addEventListener('click', () => {
      applyLayout(button.dataset.layoutChoice);
      showToast(`Đã chuyển sang bố cục ${LAYOUTS.find((item) => item.id === button.dataset.layoutChoice).name}.`);
    });
  });

  $('layoutButton').addEventListener('click', () => {
    const dialog = $('layoutDialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  });
  $('closeLayouts').addEventListener('click', () => {
    const dialog = $('layoutDialog');
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  });
  $('startExam').addEventListener('click', () => {
    if (!bank.length || bankState === 'error') initializeBank();
    else launchQuiz();
  });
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
  if (loadingBank) return;
  loadingBank = true;
  bankState = 'loading';
  $('startExam').disabled = true;
  $('startExam').setAttribute('aria-busy', 'true');
  setButtonLabel($('startExam'), 'Đang tải câu hỏi…');
  $('setupError').hidden = true;
  setBankStatus('loading', 'Đang tải ngân hàng câu hỏi…');
  try {
    const response = await fetch('src/ques.md');
    if (!response.ok) throw new Error(`Không tải được src/ques.md (${response.status}).`);
    const parsed = parseQuestionBank(await response.text());
    const anchors = validateBank(parsed);
    bank = parsed;
    bankState = 'ready';
    createTopicCards();
    updateCounts();
    updateSelection();
    setBankStatus('ready', `${formatNumber(bank.length)} câu · ${anchors} ý nền đã sẵn sàng`);
    $('startExam').disabled = false;
    $('startExam').removeAttribute('aria-busy');
    setButtonLabel($('startExam'), `Bắt đầu ${selectedMode} câu →`);
    const stats = safeReadStats();
    const personalProgress = stats.sessions ? ` · Bạn đã hoàn thành ${stats.sessions} lượt` : '';
    $('setupNote').textContent = `300 ý nền × 20 biến thể · Có câu đảo chiều, liên hệ, giải thích và nguồn${personalProgress}`;
    if (pendingLaunch) launchQuiz();
  } catch (error) {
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
    loadingBank = false;
  }
}

function initialize() {
  try {
    const savedLayout = localStorage.getItem('onphong.layout');
    applyLayout(savedLayout || 'sky', false);
  } catch (error) {
    console.warn('Không đọc được cài đặt bố cục:', error);
    applyLayout('sky', false);
  }
  createTopicCards();
  bindControls();
  initializeBank();
}

// Export pure parser/sampler functions for the repository's Node tests. The
// browser initializes only when a document exists.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MODULES, TOPICS, LAYOUTS, parseQuestionBank, validateBank, chooseRoundQuestions, applyLayout };
}
if (typeof document !== 'undefined') initialize();
