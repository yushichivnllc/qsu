const MODULES = {
  hp1: {
    id: 'hp1',
    short: 'Học phần 1',
    name: 'Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam',
    tag: 'HỌC PHẦN 1',
    lessons: 11
  },
  hp2: {
    id: 'hp2',
    short: 'Học phần 2',
    name: 'Công tác quốc phòng và an ninh',
    tag: 'HỌC PHẦN 2',
    lessons: 7
  }
};

const TOPICS = [
  { id: 'hp1-01', module: 'hp1', lesson: 1, icon: '⌕', title: 'Đối tượng, nhiệm vụ, phương pháp nghiên cứu môn học', short: 'Đối tượng & phương pháp' },
  { id: 'hp1-02', module: 'hp1', lesson: 2, icon: '✦', title: 'Quan điểm Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội và bảo vệ Tổ quốc', short: 'Quan điểm Mác – Lênin & Hồ Chí Minh' },
  { id: 'hp1-03', module: 'hp1', lesson: 3, icon: '✳', title: 'Xây dựng nền quốc phòng toàn dân, an ninh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa', short: 'Quốc phòng toàn dân & an ninh nhân dân' },
  { id: 'hp1-04', module: 'hp1', lesson: 4, icon: '⚑', title: 'Chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa', short: 'Chiến tranh nhân dân' },
  { id: 'hp1-05', module: 'hp1', lesson: 5, icon: '⌂', title: 'Xây dựng lực lượng vũ trang nhân dân', short: 'Lực lượng vũ trang nhân dân' },
  { id: 'hp1-06', module: 'hp1', lesson: 6, icon: '↗', title: 'Kết hợp phát triển kinh tế, xã hội với tăng cường quốc phòng, an ninh và đối ngoại', short: 'Kinh tế – xã hội, quốc phòng & đối ngoại' },
  { id: 'hp1-07', module: 'hp1', lesson: 7, icon: '✧', title: 'Những vấn đề cơ bản về lịch sử nghệ thuật quân sự Việt Nam', short: 'Lịch sử nghệ thuật quân sự' },
  { id: 'hp1-08', module: 'hp1', lesson: 8, icon: '⌁', title: 'Xây dựng và bảo vệ chủ quyền biển, đảo, biên giới quốc gia trong tình hình mới', short: 'Biển, đảo & biên giới' },
  { id: 'hp1-09', module: 'hp1', lesson: 9, icon: '◈', title: 'Xây dựng lực lượng dân quân tự vệ, dự bị động viên và động viên quốc phòng', short: 'Dân quân tự vệ & dự bị động viên' },
  { id: 'hp1-10', module: 'hp1', lesson: 10, icon: '◎', title: 'Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc', short: 'Phong trào toàn dân bảo vệ ANTQ' },
  { id: 'hp1-11', module: 'hp1', lesson: 11, icon: '◉', title: 'Những vấn đề cơ bản về bảo vệ an ninh quốc gia và bảo đảm trật tự, an toàn xã hội', short: 'An ninh quốc gia & trật tự xã hội' },
  { id: 'hp2-01', module: 'hp2', lesson: 1, icon: '↯', title: 'Phòng, chống “diễn biến hòa bình”, bạo loạn lật đổ', short: 'Phòng, chống diễn biến hòa bình' },
  { id: 'hp2-02', module: 'hp2', lesson: 2, icon: '✿', title: 'Dân tộc, tôn giáo và đấu tranh phòng, chống việc lợi dụng vấn đề dân tộc, tôn giáo', short: 'Dân tộc & tôn giáo' },
  { id: 'hp2-03', module: 'hp2', lesson: 3, icon: '♻', title: 'Phòng, chống vi phạm pháp luật về bảo vệ môi trường', short: 'Bảo vệ môi trường' },
  { id: 'hp2-04', module: 'hp2', lesson: 4, icon: '↗', title: 'Phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông', short: 'Trật tự, an toàn giao thông' },
  { id: 'hp2-05', module: 'hp2', lesson: 5, icon: '♡', title: 'Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác', short: 'Danh dự & nhân phẩm' },
  { id: 'hp2-06', module: 'hp2', lesson: 6, icon: '⌘', title: 'An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng', short: 'An toàn thông tin & không gian mạng' },
  { id: 'hp2-07', module: 'hp2', lesson: 7, icon: '☼', title: 'An ninh phi truyền thống và các mối đe dọa ở Việt Nam', short: 'An ninh phi truyền thống' }
];

const THEME_IDS = ['purple', 'yellow', 'orange'];
const TYPE_ROTATION = ['Ghi nhớ', 'Nhận diện', 'Đảo chiều', 'Liên hệ', 'Ghép nối'];
const EXPECTED_QUESTION_COUNT = 6000;

let bank = [];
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

const $ = (id) => document.getElementById(id);
const topicFor = (id) => TOPICS.find((topic) => topic.id === id) || TOPICS[0];
const moduleFor = (id) => MODULES[id] || MODULES.hp1;
const formatNumber = (number) => Number(number || 0).toLocaleString('vi-VN');

function parseQuestionBank(markdown) {
  const blocks = markdown.split(/^### Q\d+\s*$/m).slice(1);
  return blocks.map((block, index) => {
    const moduleMatch = block.match(/^\*\*Học phần:\*\*\s*(hp[12])\s*$/m);
    const topicMatch = block.match(/^\*\*Chủ đề:\*\*\s*(hp[12]-\d{2})\s*$/m);
    const lessonMatch = block.match(/^\*\*Bài:\*\*\s*(\d+)\s*$/m);
    const sourceMatch = block.match(/^\*\*Nguồn kiến thức:\*\*\s*([^\r\n]+)$/m);
    const typeMatch = block.match(/^\*\*Dạng câu hỏi:\*\*\s*([^\r\n]+)$/m);
    const questionMatch = block.match(/^\*\*Câu hỏi:\*\*\s*(.+)$/m);
    const choices = [...block.matchAll(/^- ([ABCD])\)\s*(.+)$/gm)];
    const answerMatch = block.match(/^\*\*Đáp án:\*\*\s*([ABCD])\s*$/m);
    const explanationMatch = block.match(/^\*\*Giải thích:\*\*\s*(.+)$/m);
    const referenceMatch = block.match(/^\*\*Nguồn tham khảo:\*\*\s*(.+)$/m);

    if (!moduleMatch || !topicMatch || !lessonMatch || !sourceMatch || !typeMatch || !questionMatch || choices.length !== 4 || !answerMatch || !explanationMatch || !referenceMatch) {
      throw new Error(`Câu hỏi ${index + 1} thiếu trường bắt buộc hoặc không có đủ bốn lựa chọn.`);
    }
    const optionTexts = choices.map((choice) => choice[2].trim());
    if (new Set(optionTexts).size !== 4) throw new Error(`Câu hỏi ${index + 1} có phương án trùng nhau.`);

    return {
      id: `q-${String(index + 1).padStart(6, '0')}`,
      module: moduleMatch[1],
      topic: topicMatch[1],
      lesson: Number(lessonMatch[1]),
      sourceId: sourceMatch[1].trim(),
      type: typeMatch[1].trim(),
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
  for (const question of parsed) {
    if (!TOPICS.some((topic) => topic.id === question.topic && topic.module === question.module && topic.lesson === question.lesson)) {
      throw new Error(`Câu ${question.id} có chủ đề/bài học không hợp lệ.`);
    }
    if (ids.has(question.id)) throw new Error(`Mã câu hỏi bị lặp: ${question.id}.`);
    ids.add(question.id);
    if (!sourceGroups.has(question.sourceId)) sourceGroups.set(question.sourceId, []);
    sourceGroups.get(question.sourceId).push(question);
  }
  if (sourceGroups.size !== 300) throw new Error(`Cần 300 nhóm ý kiến thức; hiện có ${sourceGroups.size}.`);
  for (const [sourceId, questions] of sourceGroups) {
    if (questions.length !== 20) throw new Error(`Nhóm ${sourceId} cần 20 cách hỏi; hiện có ${questions.length}.`);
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
  const hp1 = bank.filter((question) => question.module === 'hp1').length;
  const hp2 = bank.filter((question) => question.module === 'hp2').length;
  $('heroQuestionCount').textContent = formatNumber(bank.length);
  $('countAll').textContent = `${formatNumber(bank.length)} câu`;
  $('countHp1').textContent = `${formatNumber(hp1)} câu`;
  $('countHp2').textContent = `${formatNumber(hp2)} câu`;
  $('topicResultCount').textContent = `${TOPICS.filter((topic) => activeModule === 'all' || topic.module === activeModule).length} bài học`;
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
  $('startExam').innerHTML = `Bắt đầu ${selectedMode} câu <span aria-hidden="true">→</span>`;
  if (bank.length) {
    const available = getPool().length;
    $('startExam').disabled = available === 0;
    if (available < selectedMode) $('startExam').textContent = `Bắt đầu ${available} câu`;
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
    const icon = document.createElement('span');
    icon.className = 'topic-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = topic.icon;
    const lesson = document.createElement('span');
    lesson.className = 'topic-lesson';
    lesson.textContent = `${topic.module.toUpperCase()} · BÀI ${String(topic.lesson).padStart(2, '0')}`;
    top.append(icon, lesson);

    const title = document.createElement('strong');
    title.textContent = topic.title;
    const count = document.createElement('small');
    const factCount = new Set(bank.filter((question) => question.topic === topic.id).map((question) => question.sourceId)).size;
    count.textContent = `${formatNumber(factCount)} ý nền · ${formatNumber(bank.filter((question) => question.topic === topic.id).length)} câu`;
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
    const matches = !search || `${topic.title} ${topic.short} ${topic.module} bài ${topic.lesson}`.toLocaleLowerCase('vi').includes(search);
    const show = inModule && matches;
    card.classList.toggle('is-hidden', !show);
    if (show) visible++;
  });
  $('topicResultCount').textContent = `${visible} bài học`;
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
  let typeOffset = Math.floor(Math.random() * TYPE_ROTATION.length);

  // First pass: sample different knowledge anchors and deliberately spread question modes.
  groups.forEach((variants, index) => {
    if (selected.length >= count) return;
    const type = TYPE_ROTATION[(index + typeOffset) % TYPE_ROTATION.length];
    let choices = variants.filter((question) => question.type === type);
    if (!choices.length) choices = variants;
    const question = choices[Math.floor(Math.random() * choices.length)];
    selected.push(question);
    used.add(question.id);
  });

  // A single lesson can contain fewer anchors than the chosen session size. Fill with
  // additional, non-repeating variants only after each available anchor has been sampled.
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
    toast('Chưa có câu hỏi trong lựa chọn này. Hãy chọn chủ đề khác.');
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
  $('quizSubtitle').textContent = `${round.length} câu · ${sourceCount} ý kiến thức khác nhau · xem giải thích ngay sau mỗi câu.`;
  $('sideQuestionCount').textContent = `${round.length} câu trong lượt`;
  $('quizLayout').hidden = false;
  $('resultPanel').hidden = true;
  renderQuestion();
  return true;
}

function launchQuiz() {
  if (!bank.length) {
    initializeBank();
    return;
  }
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
  $('quizTopic').textContent = `BÀI ${String(question.lesson).padStart(2, '0')}`;
  $('questionType').textContent = question.type.toLocaleUpperCase('vi');
  $('sourceNote').textContent = question.reference;
  $('questionText').textContent = question.question;
  $('explanation').replaceChildren();
  $('explanation').hidden = true;
  $('explanation').classList.remove('is-wrong');
  $('nextBtn').disabled = true;
  $('nextBtn').innerHTML = 'Chọn một đáp án <span aria-hidden="true">→</span>';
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
  if (index === question.correct) {
    heading.textContent = 'Chính xác!';
    body.textContent = question.why;
  } else {
    heading.textContent = `Chưa chính xác. Đáp án đúng là ${'ABCD'[question.correct]}) ${question.answers[question.correct]}.`;
    body.textContent = question.why;
    explanation.classList.add('is-wrong');
  }
  explanation.replaceChildren(heading, body);
  explanation.hidden = false;
  $('nextBtn').disabled = false;
  $('nextBtn').innerHTML = position === round.length - 1 ? 'Xem kết quả <span aria-hidden="true">→</span>' : 'Câu tiếp theo <span aria-hidden="true">→</span>';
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

function applyTheme(themeId) {
  const theme = THEME_IDS.includes(themeId) ? themeId : 'purple';
  document.documentElement.dataset.theme = theme;
  const themeColors = { purple: '#a48cf5', yellow: '#ffdf91', orange: '#ffad91' };
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) themeColorMeta.setAttribute('content', themeColors[theme]);
  document.querySelectorAll('.theme-choice').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
  });
  try {
    localStorage.setItem('onphong.theme', theme);
  } catch (error) {
    console.warn('Không lưu được giao diện:', error);
  }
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
  document.querySelectorAll('.theme-choice').forEach((button) => {
    button.addEventListener('click', () => applyTheme(button.dataset.themeChoice));
  });

  $('themeButton').addEventListener('click', () => $('themeDialog').showModal());
  $('startExam').addEventListener('click', () => {
    if (!bank.length) initializeBank();
    else launchQuiz();
  });
  $('heroStart').addEventListener('click', () => $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' }));
  $('headerStart').addEventListener('click', () => $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' }));
  $('bannerStart').addEventListener('click', () => $('practice').scrollIntoView({ behavior: 'smooth', block: 'center' }));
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
  $('startExam').disabled = true;
  $('startExam').setAttribute('aria-busy', 'true');
  $('startExam').textContent = 'Đang tải câu hỏi…';
  $('setupError').hidden = true;
  setBankStatus('loading', 'Đang tải ngân hàng câu hỏi…');
  try {
    const response = await fetch('src/ques.md');
    if (!response.ok) throw new Error(`Không tải được src/ques.md (${response.status}).`);
    const parsed = parseQuestionBank(await response.text());
    const anchors = validateBank(parsed);
    bank = parsed;
    createTopicCards();
    updateCounts();
    updateSelection();
    setBankStatus('ready', `${formatNumber(bank.length)} câu · ${anchors} ý nền đã sẵn sàng`);
    $('startExam').disabled = false;
    $('startExam').removeAttribute('aria-busy');
    $('startExam').innerHTML = `Bắt đầu ${selectedMode} câu <span aria-hidden="true">→</span>`;
    const stats = safeReadStats();
    const personalProgress = stats.sessions ? ` · Bạn đã hoàn thành ${stats.sessions} lượt` : '';
    $('setupNote').textContent = `20 biến thể cho mỗi ý nền · Có câu đảo chiều, liên hệ và giải thích${personalProgress}`;
  } catch (error) {
    console.error(error);
    setBankStatus('error', 'Chưa tải được ngân hàng câu hỏi');
    $('startExam').disabled = false;
    $('startExam').removeAttribute('aria-busy');
    $('startExam').textContent = 'Thử tải lại ngân hàng';
    $('setupError').textContent = `${error.message} Hãy kiểm tra kết nối, sau đó bấm “Thử tải lại ngân hàng”.`;
    $('setupError').hidden = false;
    $('setupNote').textContent = 'Không mất dữ liệu lựa chọn. Có thể tải lại ngân hàng bất cứ lúc nào.';
  }
}

function initialize() {
  try {
    const savedTheme = localStorage.getItem('onphong.theme');
    if (savedTheme) applyTheme(savedTheme);
  } catch (error) {
    console.warn('Không đọc được cài đặt giao diện:', error);
  }
  createTopicCards();
  bindControls();
  initializeBank();
}

initialize();
