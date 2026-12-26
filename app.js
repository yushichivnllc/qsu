// Each course lives in courses/<id>/: course.js holds its introduction and topic map,
// facts.tsv feeds the Học mode, ques.md feeds Flashcard and Trắc nghiệm.
const COURSE_IDS = ['network', 'gdqp', 'os', 'db', 'web', 'cg', 'oss', 'prog'];
const COURSES = typeof module === 'object' && module.exports
  ? COURSE_IDS.map((id) => require(`./courses/${id}/course.js`))
  : window.ONPHONG_COURSES || [];
const SUBJECTS = Object.fromEntries(COURSES.map((course) => [course.id, { ...course, modules: course.modules.map((item) => item.id) }]));
const MODULES = Object.fromEntries(COURSES.flatMap((course) => course.modules.map((item) => [item.id, item])));
const GDQP_TOPICS = SUBJECTS.gdqp.topics;
const NETWORK_TOPICS = SUBJECTS.network.topics;
const OS_TOPICS = SUBJECTS.os.topics;
const DB_TOPICS = SUBJECTS.db.topics;
const WEB_TOPICS = SUBJECTS.web.topics;
const CG_TOPICS = SUBJECTS.cg.topics;
const OSS_TOPICS = SUBJECTS.oss.topics;
const PROG_TOPICS = SUBJECTS.prog.topics;

// TOPICS remains the original GDQP map for backwards compatibility with the
// existing question-bank tools. ALL_TOPICS is used by the subject UI.
const TOPICS = GDQP_TOPICS;
// Every course is listed once in COURSE_IDS; its topics and question types come from its own course.js.
const ALL_TOPICS = COURSE_IDS.flatMap((id) => SUBJECTS[id].topics);

const THEME_ID = 'poster';
const STATUS_SHORT = { draft: 'Dự thảo', law: 'Nguồn luật đã đối chiếu', review: 'Cần đề cương xác nhận', practice: 'Hướng dẫn thực hành', syllabus: 'Theo đề cương ôn tập', study: 'Nội dung ôn tập' };
const TYPE_ROTATION = ['Ghi nhớ', 'Nhận diện', 'Đảo chiều', 'Liên hệ', 'Ghép nối'];
const DIFFICULTIES = ['Dễ', 'Trung bình', 'Nâng cao', 'Khó'];
const EXPECTED_QUESTION_COUNT = 9520;
const EXPECTED_ANCHOR_COUNT = 476;
const FETCH_TIMEOUT_MS = 60000;
const REVIEW_MARKER = ' Rà soát từng phương án sai: ';
const DECK_SIZE = 3000;
const ALL_QUESTION_TYPES = Object.freeze([...new Set(['Ghi nhớ', 'Nhận diện', 'Đảo chiều', 'Liên hệ', 'Ghép nối', ...COURSES.flatMap((course) => (course.questionTypes || []))])]);
// A pool of questions can reach the pure samplers without a declared subject, so the map is optional.
const questionTypesOf = (subject) => (subject && subject.questionTypes) || TYPE_ROTATION;

// Which sections each screen shows.
const SCREEN_SECTIONS = {
  gate: ['subjectGate'],
  course: ['hero', 'modes', 'source-note', 'course'],
  study: ['study'],
  cards: ['cards'],
  setup: ['source-note', 'practice', 'topics'],
  quiz: ['quiz']
};
const SCREEN_HEADINGS = { course: 'heroTitle', study: 'studyTitle', cards: 'cardsTitle', setup: 'practiceTitle' };

let bank = [];
let bankState = 'idle';
const bankCache = new Map();
const factsCache = new Map();
const deckCache = new Map();
const requests = new Map();
let currentScreen = 'gate';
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
let roundFinished = false;
let reviewRound = false;
let misses = [];
let toastTimer = 0;
let pendingLaunch = false;
let studyTopic = null;
let cardFilter = { module: 'all', topic: '', unknownOnly: false, shuffled: false };
let cardList = [];
let cardIndex = 0;
let cardFlipped = false;
let cardProgress = { known: new Set(), last: null };

const $ = (id) => document.getElementById(id);
const topicFor = (id) => ALL_TOPICS.find((topic) => topic.id === id) || topicsForSubject()[0] || GDQP_TOPICS[0];
const moduleFor = (id) => MODULES[id] || MODULES.hp1;
const formatNumber = (number) => Number(number || 0).toLocaleString('vi-VN');
// Vietnamese search without diacritics: "quoc phong" finds "quốc phòng".
const foldText = (text) => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLocaleLowerCase('vi');
const scrollBehavior = () => (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
const hasRound = (subjectId) => Boolean(subjectId && round.length && sessionSubject === subjectId);

// The feedback heading already names the correct option, so drop that opening sentence.
function trimLead(why, letter, answer) {
  for (const lead of [`Đáp án đúng là ${letter}) “${answer}”`, `Đáp án đúng là ${letter}) cặp “${answer}”`]) {
    if (!why.startsWith(lead)) continue;
    const rest = why.slice(lead.length);
    if (rest.startsWith('. ')) return rest.slice(2);
    if (rest.startsWith(' vì ')) return `Vì ${rest.slice(4)}`;
  }
  return why;
}

// Network, OS, Database, Web and Computer Graphics explanations end with a per-option review; show it on demand.
function splitExplanation(why) {
  const [main, ...rest] = why.split(REVIEW_MARKER);
  const reviews = rest.join(REVIEW_MARKER).replace(/\.$/, '').split(/;\s+(?=[ABCD]\) )/).filter(Boolean);
  return { main, reviews };
}

function textElement(tag, className, text = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

const sourceLabel = (url) => {
  const { hostname, pathname } = new URL(url);
  const type = /\.(pdf|docx)$/i.exec(pathname);
  return `${hostname}${type ? `\u00a0(${type[1].toUpperCase()})` : ''}\u00a0↗`;
};

// GDQP-AN references join several sources and long raw URLs: one line per source, short links.
function referenceNode(reference) {
  const node = textElement('small', 'reference');
  reference.split(' | ').forEach((part, index) => {
    const line = textElement('span', 'reference-part');
    if (!index) line.append('Nguồn: ');
    part.split(/(https:\/\/[^\s\]]*[^\s\].,;)])/).forEach((piece, pieceIndex) => {
      if (pieceIndex % 2 === 0) {
        line.append(piece);
        return;
      }
      const link = textElement('a', '', sourceLabel(piece));
      link.href = piece;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      line.append(link);
    });
    node.append(line);
  });
  return node;
}

function explanationNodes(question) {
  const { main, reviews } = splitExplanation(trimLead(question.why, 'ABCD'[question.correct], question.answers[question.correct]));
  const body = textElement('span', 'explanation-body', main);
  if (!reviews.length) return [body];
  const details = textElement('details', 'option-review');
  const list = textElement('ul');
  list.append(...reviews.map((review) => textElement('li', '', review)));
  details.append(textElement('summary', '', 'Rà soát các phương án sai'), list);
  return [body, details];
}

function topicsForSubject(subjectId = activeSubject) {
  return subjectId && SUBJECTS[subjectId] ? SUBJECTS[subjectId].topics : [];
}

function inferSubject(parsed) {
  if (!parsed.length) return 'gdqp';
  const first = parsed[0];
  if (first.module && first.module.startsWith('net') || first.topic && first.topic.startsWith('net-')) return 'network';
  // 'oss' also starts with 'os', so the longer prefix is tested first and with its hyphen.
  if (first.module && first.module.startsWith('oss') || first.topic && first.topic.startsWith('oss-')) return 'oss';
  if (first.module && first.module.startsWith('os') || first.topic && first.topic.startsWith('os-')) return 'os';
  if (first.module && first.module.startsWith('db') || first.topic && first.topic.startsWith('db-')) return 'db';
  if (first.module && first.module.startsWith('web') || first.topic && first.topic.startsWith('web-')) return 'web';
  if (first.module && first.module.startsWith('cg') || first.topic && first.topic.startsWith('cg-')) return 'cg';
  if (first.module && first.module.startsWith('prog') || first.topic && first.topic.startsWith('prog-')) return 'prog';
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
    // A course states `requiresDifficulty` in its course.js; without a declared subject the module id decides,
    // the way it did when the courses were listed by hand. GDQP is the one bank that carries no difficulty.
    const owner = SUBJECTS[subjectId];
    const requiresDifficulty = owner && typeof owner.requiresDifficulty === 'boolean'
      ? owner.requiresDifficulty
      : ['net', 'os', 'db', 'web', 'cg', 'oss', 'prog'].some((prefix) => moduleId.startsWith(prefix));

    if (!moduleMatch || !topicMatch || !lessonMatch || !sourceMatch || !typeMatch || !statusMatch || !questionMatch || choices.length !== 4 || !answerMatch || !explanationMatch || !referenceMatch || requiresDifficulty && !difficultyMatch) {
      throw new Error(`Câu hỏi ${index + 1} thiếu trường bắt buộc, trạng thái nguồn, độ khó hoặc không có đủ bốn lựa chọn.`);
    }
    if (choices.map((choice) => choice[1]).join('') !== 'ABCD') {
      throw new Error(`Câu hỏi ${index + 1} cần đúng bốn lựa chọn theo thứ tự A, B, C, D.`);
    }
    const optionTexts = choices.map((choice) => choice[2].trim());
    if (new Set(optionTexts.map((text) => text.toLocaleLowerCase('vi'))).size !== 4) throw new Error(`Câu hỏi ${index + 1} có phương án trùng nhau.`);
    if (!STATUS_SHORT[statusMatch[1].trim()]) throw new Error(`Câu hỏi ${index + 1} có trạng thái nguồn không hợp lệ.`);
    if (!ALL_QUESTION_TYPES.includes(typeMatch[1].trim())) throw new Error(`Câu hỏi ${index + 1} có dạng không hợp lệ.`);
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
  for (const type of questionTypesOf(subject)) if (typeCounts.get(type) !== subject.typeCount) throw new Error(`Dạng ${type} cần ${formatNumber(subject.typeCount)} câu.`);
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
  status.classList.toggle('is-loading', state === 'loading');
  status.classList.toggle('is-ready', state === 'ready');
  status.classList.toggle('is-error', state === 'error');
  status.querySelector('span:last-child').textContent = message;
}

function updateCounts() {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  // Before the bank arrives, show the declared module size instead of 0.
  const moduleTotal = (id) => bank.filter((question) => question.module === id).length || (subject && subject.moduleCounts[id]) || 0;
  $('countAll').textContent = `${formatNumber(bank.length || (subject ? subject.questionCount : 0))} câu`;
  // Each module names its own counter in course.js; there is no list to extend when a course is added.
  // The "Tất cả" card carries data-module="all" too, and its counter was set just above from the
  // whole bank, so it is skipped here: it has no entry in moduleCounts of its own.
  document.querySelectorAll('.module-card[data-module]').forEach((card) => {
    if (card.dataset.module === 'all') return;
    const count = card.querySelector('.module-card-foot b');
    if (count) count.textContent = `${formatNumber(moduleTotal(card.dataset.module))} câu`;
  });
  renderTopicVisibility();
}

function setButtonLabel(button, text) {
  button.textContent = text;
}

function updateSelection() {
  // A chosen topic highlights its module without changing the module filter.
  const highlightedModule = activeTopic ? topicFor(activeTopic).module : activeModule;
  document.querySelectorAll('.module-card').forEach((button) => {
    const active = button.dataset.module === highlightedModule;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
    const action = button.querySelector('.module-go');
    if (action) action.textContent = active && activeSubject ? '✓ Đã chọn' : 'Chọn';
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
    button.querySelector('.topic-arrow').textContent = active ? '✓' : '↗';
  });
  $('clearTopic').hidden = !activeTopic;
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  const moduleName = !subject ? 'chưa chọn môn' : activeTopic ? topicFor(activeTopic).short : activeModule === 'all' ? `cả ${subject.modules.length} học phần` : moduleFor(activeModule).short;
  $('selectionSummary').textContent = `Đang chọn: ${moduleName} · ${selectedMode} câu`;
  const canResume = hasRound(activeSubject) && !roundFinished;
  $('resumeBtn').hidden = !canResume;
  if (canResume) setButtonLabel($('resumeBtn'), `Tiếp tục lượt đang làm · câu ${position + 1}/${round.length}`);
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
  const presentation = subject.setup;
  const allCard = document.querySelector('.module-card-all');
  allCard.querySelector('.module-number').textContent = presentation.allNumber;
  allCard.querySelector('.module-tag').textContent = presentation.allTag;
  allCard.querySelector('.module-kicker').textContent = presentation.allKicker;
  allCard.querySelector('.module-copy strong').textContent = presentation.allTitle;
  allCard.querySelector('.module-copy small:not(.module-kicker)').textContent = presentation.allSummary;
}

function updateSubjectLabels() {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  if (!subject) return;
  // The pill cuts a long course name with an ellipsis on small screens; the title keeps the whole name readable.
  $('headerSubject').textContent = subject.short;
  $('headerSubject').title = subject.name;
  $('practiceKickerText').textContent = `TRẮC NGHIỆM · ${subject.short.toUpperCase()}`;
  $('sourceNoticeTitle').textContent = subject.sourceTitle;
  $('sourceNoticeBody').textContent = subject.sourceBody;
  $('studyFootnote').textContent = `${subject.sourceTitle} ${subject.sourceBody}`;
  $('cardsFootnote').textContent = `${subject.sourceTitle} ${subject.sourceBody}`;
  $('draftFootnote').hidden = subject.id !== 'gdqp';
  $('curriculumNote').hidden = subject.id !== 'gdqp';
  $('topicSummaryTitle').textContent = `Danh sách ${subject.topics.length} chủ đề`;
  $('topicSummarySubtitle').textContent = subject.setup.topicSubtitle;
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
    const owner = moduleFor(topic.module);
    lesson.textContent = `${owner.short.toUpperCase()} · CHỦ ĐỀ ${String(topic.lesson).padStart(2, '0')}${topic.hours ? ` · ${topic.hours} ${owner.hourUnit.toUpperCase()}` : ''}`;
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
      activeTopic = activeTopic === topic.id ? null : topic.id;
      updateSelection();
    });
    grid.appendChild(card);
  });
  renderTopicVisibility();
}

function renderTopicVisibility() {
  const search = foldText($('topicSearch').value.trim());
  let visible = 0;
  const cards = document.querySelectorAll('.topic-card');
  cards.forEach((card) => {
    const topic = topicFor(card.dataset.topic);
    const inModule = activeModule === 'all' || topic.module === activeModule;
    const matches = !search || foldText(`${topic.title} ${topic.short} ${topic.module} chủ đề ${topic.lesson}`).includes(search);
    const show = inModule && matches;
    card.classList.toggle('is-hidden', !show);
    if (show) visible++;
  });
  $('topicResultCount').textContent = `${visible} chủ đề`;
  $('topicEmpty').hidden = !cards.length || visible > 0;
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

function chooseRoundQuestions(pool, count, subjectId = activeSubject) {
  const grouped = new Map();
  pool.forEach((question) => {
    if (!grouped.has(question.sourceId)) grouped.set(question.sourceId, []);
    grouped.get(question.sourceId).push(question);
  });
  const groups = shuffle([...grouped.values()]);
  const selected = [];
  const used = new Set();
  const types = questionTypesOf(SUBJECTS[subjectId]);
  const typeOffset = Math.floor(Math.random() * types.length);

  groups.forEach((variants, index) => {
    if (selected.length >= count) return;
    const type = types[(index + typeOffset) % types.length];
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
  const questions = chooseRoundQuestions(pool, actualCount);
  if (!questions.length) return false;
  sessionModule = moduleId;
  sessionTopic = topicId;
  sessionSubject = activeSubject;
  reviewRound = false;
  startRound(questions, topicId ? `Cùng ôn: ${topicFor(topicId).short}` : moduleId === 'all' ? `Một lượt ôn ${subject.short}` : moduleFor(moduleId).short);
  return true;
}

function startRound(questions, title) {
  round = questions;
  position = 0;
  score = 0;
  skipped = 0;
  locked = false;
  roundFinished = false;
  misses = [];
  $('quizTitle').textContent = title;
  const sourceCount = new Set(round.map((question) => question.sourceId)).size;
  $('quizSubtitle').textContent = `${round.length} câu · ${sourceCount} ý kiến thức khác nhau · xem giải thích và nguồn sau mỗi câu.`;
  $('sideQuestionCount').textContent = `${round.length} câu trong lượt`;
  $('quizLayout').hidden = false;
  $('resultPanel').hidden = true;
  renderQuestion();
}

function showQuiz({ record = true } = {}) {
  renderScreen('quiz');
  if (record) recordScreen('quiz');
  $('quiz').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  window.setTimeout(() => (roundFinished ? $('resultPanel') : $('questionText')).focus({ preventScroll: true }), 220);
}

function retryMisses() {
  if (!misses.length) return;
  reviewRound = true;
  startRound(shuffle(misses.map((miss) => miss.question)), 'Ôn lại câu sai');
  showQuiz();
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
  showQuiz();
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
  $('sourceNote').textContent = STATUS_SHORT[question.status];
  $('sourceNote').title = question.reference;
  $('questionText').textContent = question.question;
  $('explanation').replaceChildren();
  $('explanation').classList.remove('is-wrong');
  $('quizPanel').classList.remove('is-answered');
  $('nextBtn').disabled = true;
  setButtonLabel($('nextBtn'), 'Chọn một đáp án →');
  $('skipBtn').disabled = false;
  updateProgress(false);
  updateLiveScore();

  const answers = $('answers');
  answers.replaceChildren();
  question.answers.forEach((text, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.textContent = 'ABCD'[index];
    const answerText = document.createElement('span');
    answerText.className = 'answer-text';
    answerText.textContent = text;
    button.append(letter, answerText);
    button.addEventListener('click', () => chooseAnswer(index));
    answers.appendChild(button);
  });
}

function updateLiveScore() {
  const answered = position + (locked ? 1 : 0) - skipped;
  $('liveScore').textContent = `Đúng ${score} · Sai ${Math.max(answered - score, 0)} · Bỏ qua ${skipped}`;
}

function chooseAnswer(index) {
  if (locked) return;
  const question = round[position];
  if (!question || index < 0 || index > 3) return;
  locked = true;
  const isCorrect = index === question.correct;
  if (isCorrect) score++;
  else misses.push({ question, chosen: index });
  [...$('answers').querySelectorAll('.answer')].forEach((button, answerIndex) => {
    button.disabled = true;
    if (answerIndex === index) button.setAttribute('aria-pressed', 'true');
    if (answerIndex === question.correct) {
      button.classList.add('correct');
      button.appendChild(textElement('span', 'answer-state', '✓ Đáp án đúng'));
    } else if (answerIndex === index) {
      button.classList.add('wrong');
      button.appendChild(textElement('span', 'answer-state', '× Bạn chọn'));
    }
  });

  const explanation = $('explanation');
  const heading = textElement('strong', '', isCorrect ? 'Chính xác!' : `Chưa chính xác. Đáp án đúng là ${'ABCD'[question.correct]}) ${question.answers[question.correct].replace(/\.$/, '')}.`);
  explanation.classList.toggle('is-wrong', !isCorrect);
  explanation.replaceChildren(heading, ...explanationNodes(question), referenceNode(question.reference));
  $('quizPanel').classList.add('is-answered');
  $('skipBtn').disabled = true;
  $('nextBtn').disabled = false;
  setButtonLabel($('nextBtn'), position === round.length - 1 ? 'Xem kết quả →' : 'Câu tiếp theo →');
  updateProgress(false);
  updateLiveScore();
  // Disabling the chosen answer would drop keyboard focus to <body>.
  $('nextBtn').focus({ preventScroll: true });
  explanation.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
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

function renderReview() {
  $('reviewList').replaceChildren(...misses.map(({ question, chosen }) => {
    const item = textElement('details', 'review-item');
    const summary = textElement('summary');
    summary.append(textElement('span', chosen === null ? 'review-tag is-skipped' : 'review-tag', chosen === null ? 'Bỏ qua' : 'Sai'), textElement('span', '', question.question));
    const detail = textElement('div', 'review-detail');
    if (chosen !== null) detail.append(textElement('p', 'review-yours', `× Bạn chọn: ${'ABCD'[chosen]}) ${question.answers[chosen]}`));
    detail.append(
      textElement('p', 'review-correct', `✓ Đáp án đúng: ${'ABCD'[question.correct]}) ${question.answers[question.correct]}`),
      ...explanationNodes(question),
      referenceNode(question.reference)
    );
    item.append(summary, detail);
    return item;
  }));
  $('reviewBlock').hidden = !misses.length;
  $('retryWrong').hidden = !misses.length;
  setButtonLabel($('retryWrong'), `Ôn lại ${misses.length} câu sai/bỏ qua`);
}

function finishRound() {
  roundFinished = true;
  const percent = Math.round((score / Math.max(round.length, 1)) * 100);
  $('quizLayout').hidden = true;
  $('resultPanel').hidden = false;
  $('resultPercent').textContent = `${percent}%`;
  $('resultCorrect').textContent = `${score}/${round.length}`;
  $('resultSkipped').textContent = String(skipped);
  $('resultTitle').textContent = percent >= 80 ? 'Quá tốt — kiến thức vào guồng rồi!' : percent >= 55 ? 'Tiến bộ tốt, cứ giữ nhịp nhé!' : 'Mỗi lượt ôn là một bước tiến!';
  const nextStep = misses.length ? 'Xem lại các câu bên dưới rồi thử thêm lượt nữa.' : 'Thử lượt dài hơn hoặc một chủ đề khác nhé.';
  $('resultCopy').textContent = `Bạn trả lời đúng ${score} trên ${round.length} câu${skipped ? ` và đã bỏ qua ${skipped} câu` : ''}. ${nextStep}`;
  $('questionNumber').textContent = 'LƯỢT ÔN ĐÃ HOÀN TẤT';
  updateProgress(true);
  renderReview();
  // Re-answering just-missed questions would inflate the saved accuracy.
  if (!reviewRound) saveRoundStats();
  $('resultPanel').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  $('resultPanel').focus({ preventScroll: true });
}

function renderSetupNote() {
  const subject = activeSubject ? SUBJECTS[activeSubject] : null;
  if (!subject || bankState !== 'ready') return;
  const stats = safeReadStats();
  const accuracy = stats.total ? `, đúng ${Math.round((stats.correct / stats.total) * 100)}%` : '';
  const personalProgress = stats.sessions ? ` · Bạn đã hoàn thành ${stats.sessions} lượt${accuracy}` : '';
  $('setupNote').textContent = `${formatNumber(subject.anchorCount)} ý nền × ${subject.formsPerAnchor} biến thể · Có câu đảo chiều, liên hệ, giải thích và nguồn${personalProgress}`;
}

// ---------- Data loading ----------

async function fetchText(url) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    // Revalidate: a cached data file from before a deploy would fail the new code's counts.
    const response = await fetch(url, { signal: controller.signal, cache: 'no-cache' });
    if (!response.ok) throw new Error(`Máy chủ chưa gửi được dữ liệu môn học (mã ${response.status}).`);
    return await response.text();
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('Tải dữ liệu quá lâu (quá 60 giây).');
    if (error instanceof TypeError && /failed to fetch/i.test(error.message)) {
      throw new Error('Không kết nối được máy chủ hoặc tệp dữ liệu không tồn tại.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

// One request per file: callers that arrive while it is loading share it, and a failed one can be retried.
function loadOnce(url, read) {
  if (!requests.has(url)) {
    requests.set(url, fetchText(url).then(read).catch((error) => {
      requests.delete(url);
      throw error;
    }));
  }
  return requests.get(url);
}

async function loadBank(subjectId) {
  const parsed = await loadOnce(SUBJECTS[subjectId].bank, (text) => {
    const questions = parseQuestionBank(text, subjectId);
    validateBank(questions, subjectId);
    return questions;
  });
  bankCache.set(subjectId, parsed);
  return parsed;
}

async function loadFacts(subjectId) {
  const facts = await loadOnce(SUBJECTS[subjectId].facts, (text) => parseFacts(text, subjectId));
  factsCache.set(subjectId, facts);
  return facts;
}

// The Học mode reads the editable source file; comment and blank lines are skipped.
function parseFacts(tsv, subjectId) {
  const subject = SUBJECTS[subjectId];
  const topicIds = new Set(subject.topics.map((topic) => topic.id));
  const lines = tsv.split(/\r?\n/).filter((line) => line.trim() && !line.trimStart().startsWith('#'));
  const facts = lines.map((line, index) => {
    const cells = line.split('\t').map((cell) => cell.trim());
    if (cells.length !== subject.factColumns.length) throw new Error(`Dòng dữ liệu ${index + 1} của môn ${subject.short} cần ${subject.factColumns.length} cột.`);
    const fact = Object.fromEntries(subject.factColumns.map((column, i) => [column, cells[i]]));
    if (!topicIds.has(fact.topic) || !fact.label || !fact.answer) throw new Error(`Dòng dữ liệu ${index + 1} của môn ${subject.short} thiếu chủ đề, tên hoặc nội dung.`);
    return fact;
  });
  if (facts.length !== subject.anchorCount) throw new Error(`Môn ${subject.short} cần ${subject.anchorCount} ý nền; hiện tải được ${facts.length}.`);
  return facts;
}

// About 3.000 cards per course, taken from the quiz bank. Round 1 asks about every anchor once,
// round 2 asks each of them another way, and so on, so no anchor repeats before all were seen.
function buildDeck(questions, size = DECK_SIZE, subjectId = null) {
  const anchors = new Map();
  const types = subjectId && SUBJECTS[subjectId] ? questionTypesOf(SUBJECTS[subjectId]) : ALL_QUESTION_TYPES;
  questions.forEach((question) => {
    if (!anchors.has(question.sourceId)) anchors.set(question.sourceId, types.map(() => []));
    anchors.get(question.sourceId)[types.indexOf(question.type)].push(question);
  });
  const groups = [...anchors.values()];
  if (!groups.length) return [];
  const deck = [];
  for (let pass = 0; deck.length < size; pass++) {
    const before = deck.length;
    // The last round may be short: spread its cards across the whole list, not just the first topics.
    const count = Math.min(size - deck.length, groups.length);
    for (let slot = 0; slot < count; slot++) {
      const anchorIndex = Math.floor((slot * groups.length) / count);
      const question = groups[anchorIndex][(anchorIndex + pass) % types.length][Math.floor(pass / types.length)];
      if (question) deck.push({ question, round: pass + 1 });
    }
    if (deck.length === before) break;
  }
  return deck;
}

// ---------- Saved progress ----------

function readStore(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch (error) {
    console.warn('Không đọc được tiến độ đã lưu:', error);
    return {};
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Không lưu được tiến độ (có thể trình duyệt đã tắt lưu trữ):', error);
  }
}

// Progress saved before a course rebuilt part of its content must not mark the new items as learned.
function readProgress(kind, subjectId, field) {
  const saved = readStore(`onphong.${kind}.${subjectId}`);
  let items = Array.isArray(saved[field]) ? saved[field] : [];
  let last = typeof saved.last === 'string' ? saved.last : null;
  const revision = SUBJECTS[subjectId] && SUBJECTS[subjectId].progressRevision;
  if (revision && saved.revision !== revision.id) {
    const unchanged = kind === 'cards'
      ? (id) => id <= revision.lastKeptQuestion
      : (id) => !String(id).startsWith(revision.changedTopicPrefix);
    items = items.filter(unchanged);
    if (last && !unchanged(last)) last = null;
  }
  return { [field]: new Set(items), last };
}

const revisionId = (subjectId) => SUBJECTS[subjectId].progressRevision && SUBJECTS[subjectId].progressRevision.id;

const readStudyProgress = (subjectId) => readProgress('study', subjectId, 'done');
const readCardProgress = (subjectId) => readProgress('cards', subjectId, 'known');

function saveStudyProgress(done, last) {
  writeStore(`onphong.study.${activeSubject}`, { done: [...done], last, revision: revisionId(activeSubject) });
}

function saveCardProgress() {
  writeStore(`onphong.cards.${activeSubject}`, { known: [...cardProgress.known], last: cardProgress.last, revision: revisionId(activeSubject) });
}

// ---------- Screens ----------

function renderScreen(screen) {
  currentScreen = screen;
  Object.values(SCREEN_SECTIONS).flat().forEach((id) => {
    $(id).hidden = !SCREEN_SECTIONS[screen].includes(id);
  });
  document.body.classList.toggle('is-quiz', screen === 'quiz');
  document.querySelectorAll('.main-nav [data-open]').forEach((button) => {
    if (button.dataset.open === screen) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
}

function openScreen(screen, { record = true } = {}) {
  if (!activeSubject) {
    showSubjectGate(true);
    return;
  }
  if (screen !== 'setup') pendingLaunch = false;
  renderScreen(screen);
  if (record) recordScreen(screen);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (screen === 'course') renderCourse();
  if (screen === 'study') prepareStudy();
  if (screen === 'cards') prepareCards();
  if (screen === 'setup') {
    updateSelection();
    renderSetupNote();
    if (!bank.length) initializeBank();
  }
  $(SCREEN_HEADINGS[screen]).focus({ preventScroll: true });
}

// One history entry per screen, so the browser's Back button moves inside the app.
function recordScreen(screen) {
  const current = window.history.state;
  if (current && current.screen === screen && current.subject === activeSubject) return;
  window.history.pushState({ screen, subject: activeSubject }, '');
}

function showHistoryScreen(state) {
  if (!state || !state.screen) return;
  if (state.screen === 'gate') {
    if (activeSubject) showSubjectGate(true, { record: false });
    return;
  }
  const screen = state.screen === 'quiz' && !hasRound(state.subject) ? 'setup' : state.screen;
  if (activeSubject !== state.subject) selectSubject(state.subject, { record: false, screen: screen === 'quiz' ? 'setup' : screen });
  if (screen === 'quiz') showQuiz({ record: false });
  else if (currentScreen !== screen) openScreen(screen, { record: false });
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2300);
}

function showSubjectGate(scroll = false, { record = true } = {}) {
  activeSubject = null;
  activeModule = 'all';
  activeTopic = null;
  bank = [];
  bankState = 'idle';
  pendingLaunch = false;
  renderScreen('gate');
  $('topicSearch').value = '';
  document.body.classList.remove('subject-selected');
  document.body.classList.add('subject-pending');
  delete document.body.dataset.subject;
  $('headerSubject').textContent = '';
  $('headerSubject').removeAttribute('title');
  document.querySelectorAll('.subject-card').forEach((button) => button.setAttribute('aria-pressed', 'false'));
  renderModuleCards();
  createTopicCards();
  updateCounts();
  updateSelection();
  setBankStatus('idle', 'Chưa chọn môn');
  $('setupError').hidden = true;
  if (record) recordScreen('gate');
  if (scroll) {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    window.setTimeout(() => $('subjectGateTitle').focus({ preventScroll: true }), 220);
  }
}

function selectSubject(subjectId, { record = true, screen = 'course' } = {}) {
  if (!SUBJECTS[subjectId]) return;
  activeSubject = subjectId;
  activeModule = 'all';
  activeTopic = null;
  bank = bankCache.get(subjectId) || [];
  bankState = bank.length ? 'ready' : 'idle';
  pendingLaunch = false;
  studyTopic = null;
  cardFilter = { module: 'all', topic: '', unknownOnly: false, shuffled: false };
  $('topicSearch').value = '';
  document.body.classList.remove('subject-pending');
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
  else setBankStatus('idle', 'Chưa tải ngân hàng');
  openScreen(screen, { record });
}

// ---------- Course introduction ----------

function renderCourse() {
  const subject = SUBJECTS[activeSubject];
  $('heroNumber').textContent = `MÔN ${subject.number}`;
  $('heroKickerSubject').textContent = subject.kicker;
  $('heroTitle').textContent = subject.name;
  $('heroSubjectDescription').textContent = subject.summary;
  const stats = [[subject.anchorCount, 'ý kiến thức'], [subject.topics.length, 'chủ đề'], [DECK_SIZE, 'flashcard'], [subject.questionCount, 'câu trắc nghiệm']];
  $('heroStats').replaceChildren(...stats.map(([value, label]) => {
    const item = textElement('li');
    item.append(textElement('b', '', formatNumber(value)), ` ${label}`);
    return item;
  }));
  $('studyProgress').textContent = `Đã học ${readStudyProgress(activeSubject).done.size}/${subject.topics.length} chủ đề`;
  $('cardsProgress').textContent = `Đã thuộc ${formatNumber(readCardProgress(activeSubject).known.size)}/${formatNumber(DECK_SIZE)} thẻ`;
  $('quizProgress').textContent = hasRound(activeSubject) && !roundFinished ? `Đang làm dở: câu ${position + 1}/${round.length}` : `${formatNumber(subject.questionCount)} câu có giải thích`;
  $('courseOutcomes').replaceChildren(...subject.outcomes.map((outcome) => textElement('li', '', outcome)));
  $('courseSyllabus').replaceChildren(...subject.modules.map((moduleId) => {
    const item = moduleFor(moduleId);
    const block = textElement('div', 'syllabus-module');
    const list = textElement('ol');
    subject.topics.filter((topic) => topic.module === moduleId).forEach((topic) => {
      const button = textElement('button', 'syllabus-topic');
      button.type = 'button';
      button.append(textElement('span', 'syllabus-number', String(topic.lesson)), textElement('span', '', topic.title));
      button.addEventListener('click', () => {
        studyTopic = topic.id;
        openScreen('study');
      });
      const row = textElement('li');
      row.append(button);
      list.append(row);
    });
    block.append(textElement('p', 'syllabus-kicker', item.hours ? `${item.short} · ${item.hours} ${item.hourUnit}` : item.short), textElement('h4', '', item.name), list);
    return block;
  }));
}

// "Học" and "Flashcard" load their own data: show progress or a retry button in place.
function setModeStatus(mode, message, failed = false) {
  const status = $(`${mode}Status`);
  status.hidden = !message;
  status.classList.toggle('is-error', failed);
  status.querySelector('span').textContent = message || '';
  status.querySelector('button').hidden = !failed;
  $(`${mode}Body`).hidden = Boolean(message);
}

// ---------- Học ----------

function renderStudyNav() {
  const subject = SUBJECTS[activeSubject];
  const { done } = readStudyProgress(activeSubject);
  $('studySelect').replaceChildren(...subject.modules.map((moduleId) => {
    const group = document.createElement('optgroup');
    group.label = moduleFor(moduleId).short;
    subject.topics.filter((topic) => topic.module === moduleId).forEach((topic) => {
      const option = textElement('option', '', `${done.has(topic.id) ? '✓ ' : ''}${topic.lesson}. ${topic.short}`);
      option.value = topic.id;
      group.append(option);
    });
    return group;
  }));
  $('studySelect').value = studyTopic;
  $('studyTopics').replaceChildren(...subject.modules.flatMap((moduleId) => {
    const list = textElement('ul');
    subject.topics.filter((topic) => topic.module === moduleId).forEach((topic) => {
      const button = textElement('button', 'study-topic');
      button.type = 'button';
      if (topic.id === studyTopic) button.setAttribute('aria-current', 'true');
      button.classList.toggle('is-done', done.has(topic.id));
      button.append(textElement('span', 'study-topic-number', done.has(topic.id) ? '✓' : String(topic.lesson)), textElement('span', '', topic.short));
      if (done.has(topic.id)) button.append(textElement('span', 'sr-only', '(đã học)'));
      button.addEventListener('click', () => showStudyTopic(topic.id));
      const row = textElement('li');
      row.append(button);
      list.append(row);
    });
    return [textElement('p', 'study-module', moduleFor(moduleId).short), list];
  }));
}

// Môn lập trình khai báo thêm cột 'code' trong factColumns: các dòng mã nối bằng \n trong ô TSV.
// Cột này chỉ để hiển thị ở chế độ Học — generator bỏ qua nên ngân hàng câu hỏi không đổi.
function decodeFactCode(fact) {
  return fact && fact.code ? fact.code.replace(/\\n/g, '\n').trim() : '';
}

function sentenceSteps(text) {
  const parts = String(text || '').replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ0-9“"])/u)
    .map((part) => part.trim()).filter((part) => part.length > 1);
  return parts.length ? parts : [String(text || '')];
}

function stepsNode(text) {
  const steps = sentenceSteps(text);
  if (steps.length < 2) return textElement('p', 'fact-explanation', text);
  const list = textElement('ol', 'fact-steps');
  steps.forEach((step) => list.append(textElement('li', '', step)));
  return list;
}

const TRY_FIXTURE = '<p id="demo" style="white-space:pre-wrap;font-family:monospace"></p>'
  + '<button id="save" type="button">Lưu</button> '
  + '<input id="ten" value="An"> <input id="email" type="email" required>'
  + '<ul id="danhSach"><li>Mục 1</li><li>Mục 2</li></ul>'
  + '<form id="f"><input name="q" value="DOM"><button type="submit">Tìm</button></form>'
  + '<h1 class="card">Tiêu đề mẫu</h1>'
  + '<div class="container"><div class="card">Thẻ mẫu</div><div class="hop">Hộp mẫu</div></div>'
  + '<div class="grid"><div>Ô 1</div><div>Ô 2</div><div>Ô 3</div></div>';

// Dựng tài liệu chạy thử cho một đoạn mã HTML/CSS/JS của môn web.
function tryDocument(code) {
  const snippet = String(code || '').trim();
  const page = (body) => `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Chạy thử</title></head><body>${body}</body></html>`;
  if (snippet.startsWith('<')) {
    return snippet.includes('<html') ? snippet : page(snippet);
  }
  if (!/\b(const|let|var|function|console\.|document\.)\b/.test(snippet) && /[^{]+\{[^}]*:/s.test(snippet)) {
    return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><style>${snippet}</style></head><body>${TRY_FIXTURE}</body></html>`;
  }
  const declared = new Set([...snippet.matchAll(/\b(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g)].map((m) => m[1]));
  const prelude = [
    ['diem', /diem\.(map|filter|reduce)/.test(snippet) ? '[7, 8, 9]' : '8'],
    ['lop', "'CNTT1'"], ['siSo', '12'], ['sv', "{ ten: 'An', diem: 9 }"],
    ['lopA', "['An', 'Bình']"], ['lopB', "['Chi']"],
    ['btn', "document.getElementById('save')"], ['danhSach', "document.getElementById('danhSach')"],
    ['form', "document.getElementById('f')"], ['input', "document.getElementById('ten')"],
    ['res', "{ ok: true, status: 200, json: async () => ({ lop: 'CNTT1', diem: 9 }) }"],
    ['xuLyGui', "e => { if (e && e.preventDefault) e.preventDefault(); }"],
    ['taiDiem', "async () => ({ lop: 'CNTT1', diem: 9 })"]
  ].filter(([name]) => !declared.has(name)).map(([name, value]) => `window.${name} = ${value};`).join('\n');
  const capture = "window.addEventListener('error', e => { var d = document.getElementById('demo'); if (d) d.textContent += 'Lỗi: ' + e.message + '\\n'; });\n"
    + "['log', 'table', 'info', 'warn'].forEach(k => { var o = console[k].bind(console); console[k] = function () { o.apply(console, arguments); var d = document.getElementById('demo'); if (d) { try { d.textContent += Array.prototype.map.call(arguments, String).join(' ') + '\\n'; } catch (_) {} } }; });";
  const safe = snippet.replace(/<\/script/gi, '<\\/script');
  // Nhiều đoạn mã chỉ khai báo biến/hàm mà không in gì: hiển thị thêm các tên quen thuộc nếu có.
  const showNames = [...declared].filter((n) => ['chuoi', 'dat', 'obj', 'text', 'msg', 'tatCa', 'hopLe', 'same', 'chacChan', 'root', 'u', 'sv', 'ten', 'kq', 'diem', 'lop', 'siSo'].includes(n));
  const tail = `${JSON.stringify(showNames)}.forEach(function (k) { try { var v = eval(k); if (v !== undefined) console.log(k + ' =', (v && typeof v === 'object') ? JSON.stringify(v) : String(v)); } catch (e) {} });\n`
    + "[['tinhTrungBinh', [7, 9]], ['lonHon', [7, 9]], ['cong', [3, 4]], ['taoBoDem', []]].forEach(function (pair) { try { var f = eval(pair[0]); if (typeof f === 'function') { var v = f.apply(null, pair[1]); console.log(pair[0] + ' =', (v && typeof v === 'object') ? JSON.stringify(v) : String(v)); } } catch (e) {} });";
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Chạy thử</title></head><body>${TRY_FIXTURE}<script>${capture}\n${prelude}\n${safe}\n${tail}<\/script></body></html>`;
}

let tryOpener = null;
function openTryIt(code, label) {
  $('tryItTitle').textContent = `Chạy thử — ${label}`;
  $('tryFrame').srcdoc = tryDocument(code);
  $('tryIt').hidden = false;
  $('tryItClose').focus();
}

function closeTryIt() {
  $('tryIt').hidden = true;
  $('tryFrame').removeAttribute('srcdoc');
  if (tryOpener) tryOpener.focus();
  tryOpener = null;
}

function exampleNode(code, label) {
  const box = textElement('div', 'fact-example');
  const head = textElement('div', 'fact-example-head');
  const actions = textElement('span', 'fact-example-actions');
  const copy = textElement('button', 'text-button fact-action', 'Chép mã');
  copy.type = 'button';
  copy.addEventListener('click', async () => {
    let copied = false;
    try { await navigator.clipboard.writeText(code); copied = true; }
    catch {
      const area = textElement('textarea', '');
      area.value = code;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;opacity:0';
      document.body.append(area);
      area.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      area.remove();
    }
    showToast(copied ? 'Đã chép đoạn mã' : 'Chưa chép được — hãy chọn đoạn mã rồi chép tay');
  });
  actions.append(copy);
  if (activeSubject === 'web') {
    const run = textElement('button', 'text-button fact-action', '▶ Chạy thử');
    run.type = 'button';
    run.addEventListener('click', () => { tryOpener = run; openTryIt(code, label); });
    actions.append(run);
  }
  head.append(textElement('span', 'fact-example-title', 'Ví dụ'), actions);
  box.append(head, textElement('pre', 'fact-code', code));
  return box;
}

function lessonIntroNode(subject, facts) {
  const intro = textElement('article', 'fact-card lesson-intro');
  const hasCode = facts.some((fact) => decodeFactCode(fact));
  const text = hasCode
    ? `Bài này gồm ${facts.length} phần. Mỗi phần có một kết luận ngắn, đoạn mã minh hoạ, lời giải thích từng bước và tình huống áp dụng. Hãy đọc mã, dự đoán kết quả rồi đối chiếu.`
    : `Bài này gồm ${facts.length} phần. Mỗi phần có một kết luận ngắn, lời giải thích từng bước và tình huống thực tế để đối chiếu.`;
  intro.append(textElement('p', 'fact-number', 'Bài học'), textElement('p', 'fact-intro-text', text));
  const goals = textElement('ul', 'fact-goals');
  facts.forEach((fact) => goals.append(textElement('li', '', fact.label)));
  intro.append(textElement('p', 'fact-goals-title', 'Trong bài này:'), goals);
  return intro;
}

function factNode(fact, index, total) {
  const article = textElement('article', 'fact-card fact-lesson');
  article.append(textElement('p', 'fact-number', `Bài ${index + 1}/${total}`), textElement('h2', '', fact.label));
  if (fact.prompt) article.append(textElement('p', 'fact-prompt', fact.prompt));
  const code = decodeFactCode(fact);
  if (code) article.append(exampleNode(code, fact.label));
  const answer = textElement('p', 'fact-answer');
  answer.append(textElement('b', '', 'Kết luận: '), fact.answer);
  article.append(answer);
  if (fact.explanation) article.append(stepsNode(fact.explanation));
  if (fact.scenario) {
    if (code) {
      const tip = textElement('div', 'fact-tip');
      tip.append(textElement('b', '', 'Tình huống: '), fact.scenario);
      article.append(tip);
    } else {
      const box = textElement('div', 'fact-example');
      const head = textElement('div', 'fact-example-head');
      head.append(textElement('span', 'fact-example-title', 'Tình huống thực tế'));
      box.append(head, textElement('p', 'fact-example-text', fact.scenario));
      article.append(box);
    }
  }
  if (fact.status) article.append(textElement('span', 'fact-status', STATUS_SHORT[fact.status] || fact.status));
  if (fact.reference) article.append(referenceNode(fact.reference));
  return article;
}

function renderStudy() {
  const subject = SUBJECTS[activeSubject];
  const topic = subject.topics.find((item) => item.id === studyTopic);
  const facts = factsCache.get(activeSubject).filter((fact) => fact.topic === topic.id);
  const { done } = readStudyProgress(activeSubject);
  setModeStatus('study', null);
  $('studyTitle').textContent = topic.title;
  $('studyMeta').textContent = `${moduleFor(topic.module).short} · Chủ đề ${topic.lesson} · ${facts.length} bài · Đã học ${done.size}/${subject.topics.length} chủ đề`;
  renderStudyNav();
  const nodes = [lessonIntroNode(subject, facts), ...facts.map((fact, index) => factNode(fact, index, facts.length))];
  // Network and OS cite their sources per topic rather than per idea.
  if (topic.reference) nodes.push(referenceNode(topic.reference));
  $('studyFacts').replaceChildren(...nodes);
  const index = subject.topics.indexOf(topic);
  $('studyPrev').disabled = index === 0;
  $('studyNext').disabled = index === subject.topics.length - 1;
  $('studyDone').setAttribute('aria-pressed', String(done.has(topic.id)));
  $('studyDone').textContent = done.has(topic.id) ? '✓ Đã học' : 'Đánh dấu đã học';
}

function showStudyTopic(topicId) {
  studyTopic = topicId;
  saveStudyProgress(readStudyProgress(activeSubject).done, topicId);
  renderStudy();
  window.scrollTo({ top: 0, behavior: 'instant' });
  $('studyTitle').focus({ preventScroll: true });
}

function stepStudyTopic(delta) {
  const { topics } = SUBJECTS[activeSubject];
  const next = topics[topics.findIndex((topic) => topic.id === studyTopic) + delta];
  if (next) showStudyTopic(next.id);
}

function toggleStudied() {
  const { done } = readStudyProgress(activeSubject);
  if (done.has(studyTopic)) done.delete(studyTopic);
  else done.add(studyTopic);
  saveStudyProgress(done, studyTopic);
  renderStudy();
}

async function prepareStudy() {
  const subjectId = activeSubject;
  const subject = SUBJECTS[subjectId];
  $('studySubject').textContent = subject.short;
  if (!studyTopic) {
    const { last } = readStudyProgress(subjectId);
    studyTopic = subject.topics.some((topic) => topic.id === last) ? last : subject.topics[0].id;
  }
  if (!factsCache.has(subjectId)) {
    $('studyTitle').textContent = 'Học';
    $('studyMeta').textContent = '';
    setModeStatus('study', 'Đang tải bài học…');
    try {
      await loadFacts(subjectId);
    } catch (error) {
      console.error(error);
      if (activeSubject === subjectId) setModeStatus('study', `${error.message} Hãy kiểm tra kết nối rồi thử lại.`, true);
      return;
    }
    if (activeSubject !== subjectId || currentScreen !== 'study') return;
  }
  renderStudy();
}

// ---------- Flashcard ----------

function fillCardFilters() {
  const subject = SUBJECTS[activeSubject];
  const option = (value, text) => {
    const element = textElement('option', '', text);
    element.value = value;
    return element;
  };
  $('cardModule').replaceChildren(option('all', `Cả ${subject.modules.length} học phần`), ...subject.modules.map((id) => option(id, moduleFor(id).short)));
  $('cardModule').value = cardFilter.module;
  const topics = subject.topics.filter((topic) => cardFilter.module === 'all' || topic.module === cardFilter.module);
  $('cardTopic').replaceChildren(option('', 'Tất cả chủ đề'), ...topics.map((topic) => option(topic.id, `${moduleFor(topic.module).short} · ${topic.lesson}. ${topic.short}`)));
  $('cardTopic').value = cardFilter.topic;
  $('cardUnknownOnly').setAttribute('aria-pressed', String(cardFilter.unknownOnly));
  $('cardShuffle').setAttribute('aria-pressed', String(cardFilter.shuffled));
}

// Rebuild the visible cards after a filter change, keeping the current card when it still matches.
function refreshCards(keepId = cardProgress.last) {
  const matches = deckCache.get(activeSubject).filter(({ question }) => (
    (cardFilter.module === 'all' || question.module === cardFilter.module)
    && (!cardFilter.topic || question.topic === cardFilter.topic)
    && (!cardFilter.unknownOnly || !cardProgress.known.has(question.id))
  ));
  cardList = cardFilter.shuffled ? shuffle(matches) : matches;
  const kept = cardList.findIndex((card) => card.question.id === keepId);
  const unknown = cardList.findIndex((card) => !cardProgress.known.has(card.question.id));
  cardIndex = kept >= 0 ? kept : Math.max(unknown, 0);
  cardFlipped = false;
  renderCard();
}

function renderCard() {
  const deck = deckCache.get(activeSubject);
  const card = cardList[cardIndex];
  const knownCount = deck.filter(({ question }) => cardProgress.known.has(question.id)).length;
  $('cardKnownCount').textContent = `Đã thuộc ${formatNumber(knownCount)}/${formatNumber(deck.length)}`;
  $('deckFill').style.width = `${(knownCount / deck.length) * 100}%`;
  $('flashcard').hidden = !card;
  $('deckEmpty').hidden = Boolean(card);
  document.querySelector('.deck-controls').hidden = !card;
  document.querySelector('.deck .kbd-hint').hidden = !card;
  ['cardUnknown', 'cardFlip', 'cardKnown'].forEach((id) => { $(id).disabled = !card; });
  $('cardPrev').disabled = !card || cardIndex === 0;
  $('cardNext').disabled = !card || cardIndex === cardList.length - 1;
  if (!card) {
    $('cardPosition').textContent = 'Thẻ 0/0';
    $('cardRound').textContent = '';
    return;
  }
  const { question, round: cardRound } = card;
  const known = cardProgress.known.has(question.id);
  $('cardPosition').textContent = `Thẻ ${formatNumber(cardIndex + 1)}/${formatNumber(cardList.length)}`;
  $('cardRound').textContent = `Vòng ${cardRound}/${deck[deck.length - 1].round}`;
  $('cardTag').textContent = `${moduleFor(question.module).short} · ${topicFor(question.topic).short}`;
  $('cardState').textContent = known ? '✓ Đã thuộc' : 'Chưa thuộc';
  $('cardState').classList.toggle('is-known', known);
  $('flashcard').classList.toggle('is-flipped', cardFlipped);
  $('cardQuestion').textContent = question.question;
  $('cardBack').hidden = !cardFlipped;
  $('cardHint').hidden = cardFlipped;
  if (cardFlipped) {
    const answer = question.answers[question.correct];
    const { main } = splitExplanation(trimLead(question.why, 'ABCD'[question.correct], answer));
    $('cardAnswer').textContent = answer;
    $('cardWhy').textContent = main;
    $('cardSource').replaceChildren(textElement('span', 'fact-status', STATUS_SHORT[question.status]), referenceNode(question.reference));
  }
  $('cardFlip').textContent = cardFlipped ? 'Ẩn đáp án' : 'Lật thẻ';
  cardProgress.last = question.id;
  saveCardProgress();
}

function flipCard() {
  if (!cardList[cardIndex]) return;
  cardFlipped = !cardFlipped;
  renderCard();
}

function stepCard(delta) {
  if (!cardList[cardIndex + delta]) return;
  cardIndex += delta;
  cardFlipped = false;
  renderCard();
}

function markCard(known) {
  const card = cardList[cardIndex];
  if (!card) return;
  if (known) cardProgress.known.add(card.question.id);
  else cardProgress.known.delete(card.question.id);
  saveCardProgress();
  if (known && cardFilter.unknownOnly) {
    cardList.splice(cardIndex, 1);
    cardIndex = Math.max(Math.min(cardIndex, cardList.length - 1), 0);
  } else if (cardIndex < cardList.length - 1) {
    cardIndex++;
  } else {
    showToast('Đã đến thẻ cuối của lựa chọn này.');
  }
  cardFlipped = false;
  renderCard();
}

async function prepareCards() {
  const subjectId = activeSubject;
  const subject = SUBJECTS[subjectId];
  $('cardsSubject').textContent = subject.short;
  const forms = DECK_SIZE / subject.anchorCount;
  const mix = Number.isInteger(forms)
    ? `${formatNumber(DECK_SIZE)} thẻ = ${formatNumber(subject.anchorCount)} ý kiến thức × ${forms} cách hỏi.`
    : `${formatNumber(DECK_SIZE)} thẻ từ ${formatNumber(subject.anchorCount)} ý kiến thức, mỗi ý ${Math.floor(forms)}–${Math.ceil(forms)} cách hỏi.`;
  $('cardsLede').textContent = `${mix} Vòng 1 đi qua mọi ý một lần, các vòng sau hỏi lại theo cách khác.`;
  if (!deckCache.has(subjectId)) {
    setModeStatus('cards', `Đang tạo bộ ${formatNumber(DECK_SIZE)} thẻ…`);
    try {
      // The subject decides the question types a round cycles through; without it the deck comes up short.
      deckCache.set(subjectId, buildDeck(await loadBank(subjectId), DECK_SIZE, subjectId));
    } catch (error) {
      console.error(error);
      if (activeSubject === subjectId) setModeStatus('cards', `${error.message} Hãy kiểm tra kết nối rồi thử lại.`, true);
      return;
    }
    if (activeSubject !== subjectId) return;
    if (bankState !== 'ready') applyBank(bankCache.get(subjectId), subjectId);
    if (currentScreen !== 'cards') return;
  }
  setModeStatus('cards', null);
  cardProgress = readCardProgress(subjectId);
  fillCardFilters();
  refreshCards();
}

// ---------- Trắc nghiệm setup ----------

function applyBank(parsed, subjectId) {
  if (activeSubject !== subjectId) return;
  bank = parsed;
  bankState = 'ready';
  createTopicCards();
  updateCounts();
  updateSelection();
  setBankStatus('ready', `${formatNumber(bank.length)} câu · ${SUBJECTS[subjectId].anchorCount} ý nền đã sẵn sàng`);
  renderSetupNote();
  if (pendingLaunch) launchQuiz();
}

async function initializeBank() {
  const subjectId = activeSubject;
  if (!subjectId || bankState === 'loading') return;
  bankState = 'loading';
  updateSelection();
  $('setupError').hidden = true;
  setBankStatus('loading', `Đang tải ngân hàng ${SUBJECTS[subjectId].short}…`);
  try {
    const parsed = await loadBank(subjectId);
    if (activeSubject === subjectId) applyBank(parsed, subjectId);
  } catch (error) {
    if (activeSubject !== subjectId) return;
    console.error(error);
    bankState = 'error';
    pendingLaunch = false;
    updateSelection();
    setBankStatus('error', 'Chưa tải được ngân hàng câu hỏi');
    $('setupError').textContent = `${error.message} Hãy kiểm tra kết nối, sau đó bấm “Thử tải lại ngân hàng”.`;
    $('setupError').hidden = false;
    $('setupNote').textContent = 'Lựa chọn của bạn vẫn được giữ. Bạn có thể tải lại bất cứ lúc nào.';
  }
}

// ---------- Controls ----------

function handleCardKey(event) {
  if ($('cardsBody').hidden || !cardList.length) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    stepCard(event.key === 'ArrowLeft' ? -1 : 1);
    return;
  }
  if (event.repeat) return;
  if (event.key === '1' || event.key === '2') {
    event.preventDefault();
    markCard(event.key === '2');
  } else if ((event.key === ' ' || event.key === 'Enter') && !event.target.closest('button, a, summary')) {
    // Focused buttons and links keep their own Space/Enter behaviour.
    event.preventDefault();
    flipCard();
  }
}

function bindModeControls() {
  $('studySelect').addEventListener('change', () => showStudyTopic($('studySelect').value));
  $('studyPrev').addEventListener('click', () => stepStudyTopic(-1));
  $('studyNext').addEventListener('click', () => stepStudyTopic(1));
  $('studyDone').addEventListener('click', toggleStudied);
  $('tryItClose').addEventListener('click', closeTryIt);
  $('tryIt').addEventListener('click', (event) => { if (event.target === $('tryIt')) closeTryIt(); });
  $('studyRetry').addEventListener('click', prepareStudy);
  $('studyToCards').addEventListener('click', () => {
    cardFilter = { ...cardFilter, module: 'all', topic: studyTopic };
    openScreen('cards');
  });
  $('studyToQuiz').addEventListener('click', () => {
    activeModule = 'all';
    activeTopic = studyTopic;
    renderTopicVisibility();
    openScreen('setup');
  });

  $('cardModule').addEventListener('change', () => {
    cardFilter = { ...cardFilter, module: $('cardModule').value, topic: '' };
    fillCardFilters();
    refreshCards();
  });
  $('cardTopic').addEventListener('change', () => {
    cardFilter = { ...cardFilter, topic: $('cardTopic').value };
    refreshCards();
  });
  for (const [id, key] of [['cardUnknownOnly', 'unknownOnly'], ['cardShuffle', 'shuffled']]) {
    $(id).addEventListener('click', () => {
      cardFilter = { ...cardFilter, [key]: !cardFilter[key] };
      fillCardFilters();
      refreshCards();
    });
  }
  // After a mouse or touch tap, focus returns to the card so that Space flips the next one.
  const onTap = (id, action) => $(id).addEventListener('click', (event) => {
    action();
    if (event.detail) $('flashcard').focus({ preventScroll: true });
  });
  onTap('cardPrev', () => stepCard(-1));
  onTap('cardNext', () => stepCard(1));
  onTap('cardFlip', flipCard);
  onTap('cardUnknown', () => markCard(false));
  onTap('cardKnown', () => markCard(true));
  $('flashcard').addEventListener('click', (event) => {
    if (!event.target.closest('a, button, summary') && !String(window.getSelection())) flipCard();
  });
  $('cardsRetry').addEventListener('click', prepareCards);
  $('cardReset').addEventListener('click', () => {
    if (!window.confirm(`Xóa toàn bộ đánh dấu “đã thuộc” của môn ${SUBJECTS[activeSubject].short}?`)) return;
    cardProgress = { known: new Set(), last: null };
    saveCardProgress();
    refreshCards();
  });
}

function bindControls() {
  document.querySelectorAll('.subject-card').forEach((button) => {
    button.addEventListener('click', () => selectSubject(button.dataset.subject));
  });
  document.querySelectorAll('[data-open]').forEach((button) => {
    button.addEventListener('click', () => openScreen(button.dataset.open));
  });
  document.querySelectorAll('[data-gate]').forEach((button) => {
    button.addEventListener('click', () => showSubjectGate(true));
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
  $('changeMode').addEventListener('click', () => openScreen('setup'));
  $('resumeBtn').addEventListener('click', () => showQuiz());
  $('retryWrong').addEventListener('click', retryMisses);
  $('nextBtn').addEventListener('click', nextQuestion);
  $('skipBtn').addEventListener('click', () => {
    if (locked) return;
    skipped++;
    misses.push({ question: round[position], chosen: null });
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
    // launchQuiz waits for the bank itself if it has not arrived yet.
    if (sessionSubject && sessionSubject !== activeSubject) selectSubject(sessionSubject, { screen: 'setup' });
    activeModule = sessionModule;
    activeTopic = sessionTopic;
    updateSelection();
    launchQuiz();
  });
  $('reviewSetup').addEventListener('click', () => openScreen('setup'));
  $('clearTopic').addEventListener('click', () => {
    activeTopic = null;
    updateSelection();
  });
  $('topicSearch').addEventListener('input', renderTopicVisibility);
  $('clearSearch').addEventListener('click', () => {
    $('topicSearch').value = '';
    renderTopicVisibility();
    $('topicSearch').focus();
  });
  bindModeControls();

  // In-page links scroll without adding history entries (Back is for screens).
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = $(link.getAttribute('href').slice(1));
      if (!target) return;
      target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      if (target.id === 'main') target.focus({ preventScroll: true });
    });
  });
  const setMenu = (open) => {
    $('mainNav').classList.toggle('is-open', open);
    $('menuToggle').setAttribute('aria-expanded', String(open));
    $('menuToggle').setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    $('menuToggle').textContent = open ? '×' : '☰';
  };
  $('menuToggle').addEventListener('click', () => setMenu(!$('mainNav').classList.contains('is-open')));
  document.querySelectorAll('.main-nav button').forEach((button) => button.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('tryIt').hidden) {
      closeTryIt();
      return;
    }
    if (event.key === 'Escape' && $('mainNav').classList.contains('is-open')) {
      setMenu(false);
      $('menuToggle').focus();
      return;
    }
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.target.closest('input, textarea, select')) return;
    if (currentScreen === 'cards') {
      handleCardKey(event);
      return;
    }
    if (currentScreen !== 'quiz' || $('quizLayout').hidden) return;
    if (event.repeat) {
      // A held Enter must not answer and then skip past the explanation.
      if (event.key === 'Enter' && event.target.closest('button')) event.preventDefault();
      return;
    }
    if (event.key.length !== 1) return;
    const key = event.key.toLowerCase();
    const index = '1234'.includes(key) ? '1234'.indexOf(key) : 'abcd'.indexOf(key);
    if (index < 0 || locked) return;
    event.preventDefault();
    chooseAnswer(index);
  });
  window.addEventListener('popstate', (event) => showHistoryScreen(event.state));
}

function initialize() {
  document.documentElement.dataset.theme = THEME_ID;
  window.history.scrollRestoration = 'manual';
  window.history.replaceState({ screen: 'gate', subject: null }, '');
  bindControls();
  showSubjectGate(false);
}

// Export pure parser/sampler functions for the repository's Node tests. The
// browser initializes only when a document exists.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MODULES, TOPICS, GDQP_TOPICS, NETWORK_TOPICS, OS_TOPICS, DB_TOPICS, WEB_TOPICS, CG_TOPICS, OSS_TOPICS, PROG_TOPICS, ALL_TOPICS, SUBJECTS, THEME_ID, DECK_SIZE, parseQuestionBank, validateBank, chooseRoundQuestions, parseFacts, buildDeck, foldText, trimLead, splitExplanation, readCardProgress, readStudyProgress, decodeFactCode, sentenceSteps, tryDocument };
}
if (typeof document !== 'undefined') initialize();
