const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = require('../app.js');
const root = path.join(__dirname, '..');
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');
const bankMarkdown = read('courses', 'gdqp', 'ques.md');
const networkBankMarkdown = read('courses', 'network', 'ques.md');
const osBankMarkdown = read('courses', 'os', 'ques.md');
const dbBankMarkdown = read('courses', 'db', 'ques.md');
const webBankMarkdown = read('courses', 'web', 'ques.md');
const cgBankMarkdown = read('courses', 'cg', 'ques.md');

test('the browser parser and validator accept the generated 9,520-item bank', () => {
  const parsed = app.parseQuestionBank(bankMarkdown);
  assert.equal(parsed.length, 9520);
  assert.equal(app.validateBank(parsed), 476);
  assert.equal(app.TOPICS.length, 17);
  assert.equal(parsed.filter((q) => q.module === 'hp1').length, 3600);
  assert.equal(parsed.filter((q) => q.module === 'hp2').length, 5920);
  assert.ok(parsed.every((q) => q.why.length > 0 && q.reference.length > 0 && q.status));
});

test('the map has ten draft HP I topics and the seven HP II lessons of TT 05/2020', () => {
  const hp1 = app.TOPICS.filter((topic) => topic.module === 'hp1');
  const hp2 = app.TOPICS.filter((topic) => topic.module === 'hp2');
  assert.equal(hp1.length, 10);
  assert.equal(hp2.length, 7);
  assert.equal(hp1.reduce((sum, topic) => sum + topic.hours, 0), 45);
  assert.equal(hp2.reduce((sum, topic) => sum + topic.hours, 0), 30);
  assert.equal(app.MODULES.hp1.hours, 48);
  assert.equal(app.MODULES.hp2.hours, 30);
  assert.deepEqual(hp2.map((topic) => topic.hours), [4, 6, 4, 4, 4, 4, 4]);
  assert.match(hp2[2].title, /bảo vệ môi trường/);
  assert.match(hp2[3].title, /giao thông/);
  assert.ok(!app.TOPICS.some((topic) => topic.id === 'hp1-11'));
});

test('a round never repeats a question ID and uses available anchors first', () => {
  const parsed = app.parseQuestionBank(bankMarkdown);
  const pool = parsed.filter((q) => q.topic === 'hp2-03');
  const round = app.chooseRoundQuestions(pool, 60);
  assert.equal(round.length, 60);
  assert.equal(new Set(round.map((q) => q.id)).size, 60);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 47);
  const smallRound = app.chooseRoundQuestions(pool, pool.length + 100);
  assert.equal(smallRound.length, pool.length);
  assert.equal(new Set(smallRound.map((q) => q.id)).size, pool.length);
});

test('malformed Markdown is rejected instead of silently producing a partial quiz', () => {
  const parsed = app.parseQuestionBank(bankMarkdown);
  const malformed = bankMarkdown.replace(/^\*\*Trạng thái nguồn:\*\*.*$/m, '');
  const duplicateLetter = bankMarkdown.replace(/^- B\)/m, '- A)');
  assert.throws(() => app.parseQuestionBank(malformed), /thiếu trường|tiêu đề/);
  assert.throws(() => app.parseQuestionBank(duplicateLetter), /thứ tự A, B, C, D/);
  assert.throws(() => app.validateBank(parsed.slice(0, 10)), /9.520/);
});

test('the browser parser and validator accept the generated 3,000-item network bank', () => {
  const parsed = app.parseQuestionBank(networkBankMarkdown, 'network');
  assert.equal(parsed.length, 3000);
  assert.equal(app.validateBank(parsed, 'network'), 100);
  assert.equal(app.validateBank(parsed), 100, 'subject is inferred for the pure validator API');
  assert.equal(app.NETWORK_TOPICS.length, 10);
  assert.equal(parsed.filter((q) => q.module === 'net1').length, 1500);
  assert.equal(parsed.filter((q) => q.module === 'net2').length, 1500);
  assert.deepEqual(parsed.reduce((counts, q) => {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    return counts;
  }, {}), { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 });
  assert.ok(parsed.every((q) => q.answers.length === 4 && q.why.length >= 160 && q.reference.length > 0 && q.status === 'study'));
});

test('network rounds use the same unique-question sampler', () => {
  const parsed = app.parseQuestionBank(networkBankMarkdown, 'network');
  const pool = parsed.filter((q) => q.topic === 'net-04');
  const round = app.chooseRoundQuestions(pool, 30);
  assert.equal(round.length, 30);
  assert.equal(new Set(round.map((q) => q.id)).size, 30);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 10);
});

test('the browser parser and validator accept the generated 6,000-item OS bank', () => {
  const parsed = app.parseQuestionBank(osBankMarkdown, 'os');
  assert.equal(parsed.length, 6000);
  assert.equal(app.validateBank(parsed, 'os'), 200);
  assert.equal(app.validateBank(parsed), 200, 'subject is inferred for the pure validator API');
  assert.equal(app.OS_TOPICS.length, 10);
  assert.equal(parsed.filter((q) => q.module === 'os1').length, 3000);
  assert.equal(parsed.filter((q) => q.module === 'os2').length, 3000);
  assert.deepEqual(parsed.reduce((counts, q) => {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    return counts;
  }, {}), { 'Dễ': 400, 'Trung bình': 2000, 'Khó': 3600 });
  assert.ok(parsed.every((q) => q.answers.length === 4 && q.why.length >= 160 && q.reference.length > 0 && q.status === 'study'));
});

test('OS rounds use unique questions and reject a difficulty outside the OS map', () => {
  const parsed = app.parseQuestionBank(osBankMarkdown, 'os');
  const pool = parsed.filter((q) => q.topic === 'os-05');
  const round = app.chooseRoundQuestions(pool, 30);
  assert.equal(round.length, 30);
  assert.equal(new Set(round.map((q) => q.id)).size, 30);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 20);
  const wrongDifficulty = osBankMarkdown.replace(/^\*\*Độ khó:\*\* Khó$/m, '**Độ khó:** Nâng cao');
  const invalid = app.parseQuestionBank(wrongDifficulty, 'os');
  assert.throws(() => app.validateBank(invalid, 'os'), /độ khó không hợp lệ/);
});

test('the browser parser and validator accept the generated 3,000-item database bank', () => {
  const parsed = app.parseQuestionBank(dbBankMarkdown, 'db');
  assert.equal(parsed.length, 3000);
  assert.equal(app.validateBank(parsed, 'db'), 100);
  assert.equal(app.validateBank(parsed), 100, 'subject is inferred for the pure validator API');
  assert.equal(app.DB_TOPICS.length, 10);
  assert.equal(parsed.filter((q) => q.module === 'db1').length, 1500);
  assert.equal(parsed.filter((q) => q.module === 'db2').length, 1500);
  assert.deepEqual(parsed.reduce((counts, q) => {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    return counts;
  }, {}), { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 });
  assert.ok(parsed.every((q) => q.answers.length === 4 && q.why.length >= 160 && q.reference.length > 0 && q.status === 'study'));
});

test('database rounds use unique questions and reject an invalid difficulty', () => {
  const parsed = app.parseQuestionBank(dbBankMarkdown, 'db');
  const pool = parsed.filter((q) => q.topic === 'db-04');
  const round = app.chooseRoundQuestions(pool, 30);
  assert.equal(round.length, 30);
  assert.equal(new Set(round.map((q) => q.id)).size, 30);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 10);
  const wrongDifficulty = dbBankMarkdown.replace(/^\*\*Độ khó:\*\* Nâng cao$/m, '**Độ khó:** Khó');
  const invalid = app.parseQuestionBank(wrongDifficulty, 'db');
  assert.throws(() => app.validateBank(invalid, 'db'), /độ khó không hợp lệ/);
});

test('the browser parser and validator accept the generated 3,000-item web bank', () => {
  const parsed = app.parseQuestionBank(webBankMarkdown, 'web');
  assert.equal(parsed.length, 3000);
  assert.equal(app.validateBank(parsed, 'web'), 100);
  assert.equal(app.validateBank(parsed), 100, 'subject is inferred for the pure validator API');
  assert.equal(app.WEB_TOPICS.length, 10);
  assert.equal(parsed.filter((q) => q.module === 'web1').length, 1500);
  assert.equal(parsed.filter((q) => q.module === 'web2').length, 1500);
  assert.deepEqual(parsed.reduce((counts, q) => {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    return counts;
  }, {}), { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 });
  assert.ok(parsed.every((q) => q.answers.length === 4 && q.why.length >= 160 && q.reference.length > 0 && q.status === 'study'));
});

test('web rounds use unique questions and reject an invalid difficulty', () => {
  const parsed = app.parseQuestionBank(webBankMarkdown, 'web');
  const pool = parsed.filter((q) => q.topic === 'web-04');
  const round = app.chooseRoundQuestions(pool, 30);
  assert.equal(round.length, 30);
  assert.equal(new Set(round.map((q) => q.id)).size, 30);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 10);
  const wrongDifficulty = webBankMarkdown.replace(/^\*\*Độ khó:\*\* Nâng cao$/m, '**Độ khó:** Khó');
  const invalid = app.parseQuestionBank(wrongDifficulty, 'web');
  assert.throws(() => app.validateBank(invalid, 'web'), /độ khó không hợp lệ/);
});

test('the browser parser and validator accept the generated 3,000-item computer graphics bank', () => {
  const parsed = app.parseQuestionBank(cgBankMarkdown, 'cg');
  assert.equal(parsed.length, 3000);
  assert.equal(app.validateBank(parsed, 'cg'), 100);
  assert.equal(app.validateBank(parsed), 100, 'subject is inferred for the pure validator API');
  assert.equal(app.CG_TOPICS.length, 10);
  assert.equal(parsed.filter((q) => q.module === 'cg1').length, 1500);
  assert.equal(parsed.filter((q) => q.module === 'cg2').length, 1500);
  assert.deepEqual(parsed.reduce((counts, q) => {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    return counts;
  }, {}), { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 });
  assert.ok(parsed.every((q) => q.answers.length === 4 && q.why.length >= 160 && q.reference.length > 0 && q.status === 'study'));
});

test('computer graphics rounds use unique questions and reject an invalid difficulty', () => {
  const parsed = app.parseQuestionBank(cgBankMarkdown, 'cg');
  const pool = parsed.filter((q) => q.topic === 'cg-04');
  const round = app.chooseRoundQuestions(pool, 30);
  assert.equal(round.length, 30);
  assert.equal(new Set(round.map((q) => q.id)).size, 30);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 10);
  const wrongDifficulty = cgBankMarkdown.replace(/^\*\*Độ khó:\*\* Nâng cao$/m, '**Độ khó:** Khó');
  const invalid = app.parseQuestionBank(wrongDifficulty, 'cg');
  assert.throws(() => app.validateBank(invalid, 'cg'), /độ khó không hợp lệ/);
});

test('the initial page gates study content behind an explicit subject choice', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /id="subjectGate"/);
  assert.match(html, /data-subject="gdqp"/);
  assert.match(html, /data-subject="network"/);
  assert.match(html, /data-subject="os"/);
  assert.match(html, /data-subject="db"/);
  assert.match(html, /data-subject="web"/);
  assert.match(html, /data-subject="cg"/);
  assert.ok(html.indexOf('data-subject="network"') < html.indexOf('data-subject="gdqp"'), 'network is subject 01 and GDQP is subject 02');
  assert.ok(html.indexOf('data-subject="gdqp"') < html.indexOf('data-subject="os"'), 'OS is subject 03');
  assert.ok(html.indexOf('data-subject="os"') < html.indexOf('data-subject="db"'), 'Database is subject 04');
  assert.ok(html.indexOf('data-subject="db"') < html.indexOf('data-subject="web"'), 'Web is subject 05');
  assert.ok(html.indexOf('data-subject="web"') < html.indexOf('data-subject="cg"'), 'Computer Graphics is subject 06');
  for (const id of ['hero', 'modes', 'source-note', 'course', 'study', 'cards', 'practice', 'topics', 'quiz']) {
    assert.match(html, new RegExp(`id="${id}"[^>]*\\shidden|hidden[^>]*id="${id}"`), `${id} starts hidden`);
  }
  assert.match(html, /id="countOs1"/);
  assert.match(html, /id="countOs2"/);
  assert.match(html, /id="countDb1"/);
  assert.match(html, /id="countDb2"/);
  assert.match(html, /id="countWeb1"/);
  assert.match(html, /id="countWeb2"/);
  assert.match(html, /id="countCg1"/);
  assert.match(html, /id="countCg2"/);
});

test('the app ships one fixed poster theme without a theme switcher', () => {
  assert.equal(app.THEME_ID, 'poster');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /data-theme="poster"/);
  assert.doesNotMatch(html, /data-layout-choice|layoutDialog|layoutButton|onphong\.layout/);
  assert.doesNotMatch(html, /neo-|aurora-/);
  assert.equal((html.match(/<link rel="stylesheet"/g) || []).length, 1);
});

test('topic search folds Vietnamese diacritics', () => {
  assert.equal(app.foldText('Định tuyến QUỐC PHÒNG'), 'dinh tuyen quoc phong');
});

test('feedback drops the repeated answer sentence and separates per-option reviews', () => {
  for (const [markdown, subjectId] of [[networkBankMarkdown, 'network'], [osBankMarkdown, 'os'], [dbBankMarkdown, 'db'], [webBankMarkdown, 'web'], [cgBankMarkdown, 'cg']]) {
    for (const question of app.parseQuestionBank(markdown, subjectId)) {
      const trimmed = app.trimLead(question.why, 'ABCD'[question.correct], question.answers[question.correct]);
      assert.ok(!trimmed.startsWith('Đáp án đúng là'), question.id);
      assert.equal(app.splitExplanation(trimmed).reviews.length, 3, question.id);
    }
  }
  const [gdqp] = app.parseQuestionBank(bankMarkdown);
  assert.equal(app.trimLead(gdqp.why, 'ABCD'[gdqp.correct], gdqp.answers[gdqp.correct]), gdqp.why);
  assert.deepEqual(app.splitExplanation(gdqp.why), { main: gdqp.why, reviews: [] });
});

test('every course is one folder: introduction, facts and generated bank', () => {
  const html = read('index.html');
  assert.deepEqual(Object.keys(app.SUBJECTS), ['network', 'gdqp', 'os', 'db', 'web', 'cg']);
  for (const [id, subject] of Object.entries(app.SUBJECTS)) {
    assert.deepEqual(fs.readdirSync(path.join(root, 'courses', id)).sort(), ['course.js', 'facts.tsv', 'ques.md'], id);
    assert.equal(subject.facts, `courses/${id}/facts.tsv`);
    assert.equal(subject.bank, `courses/${id}/ques.md`);
    assert.ok(subject.summary.length > 0 && subject.outcomes.length > 0 && subject.sourceTitle && subject.sourceBody, id);
    assert.ok(subject.topics.every((topic) => subject.modules.includes(topic.module)), id);
    const script = html.indexOf(`src="courses/${id}/course.js`);
    assert.ok(script > 0 && script < html.indexOf('src="app.js'), `${id} registers before app.js`);
  }
});

test('the course gate shows the totals derived from every course', () => {
  const total = (key) => Object.values(app.SUBJECTS).reduce((sum, subject) => sum + subject[key], 0).toLocaleString('vi-VN');
  assert.ok(read('index.html').includes(`<b>${total('questionCount')}</b><span>biến thể câu hỏi</span><small>từ ${total('anchorCount')} ý kiến thức nền</small>`));
});

test('each course introduction offers the three study modes', () => {
  const html = read('index.html');
  const modes = [...html.matchAll(/class="study-mode" type="button" data-open="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(modes, ['study', 'cards', 'setup']);
});

test('the study mode reads every anchor of a course from its facts.tsv', () => {
  for (const [id, subject] of Object.entries(app.SUBJECTS)) {
    const tsv = read('courses', id, 'facts.tsv');
    const facts = app.parseFacts(tsv, id);
    assert.equal(facts.length, subject.anchorCount, id);
    for (const topic of subject.topics) assert.ok(facts.some((fact) => fact.topic === topic.id), `${id} ${topic.id}`);
    assert.ok(facts.every((fact) => fact.label && fact.answer && fact.explanation && fact.scenario), id);
    assert.throws(() => app.parseFacts(tsv.replace(/\n[^#\n][^\n]*/, ''), id), /ý nền/, `${id} rejects a missing row`);
    assert.throws(() => app.parseFacts(tsv.replace(/^([^#\n][^\t\n]*)\t/m, '$1 '), id), /cột/, `${id} rejects a broken row`);
  }
});

test('each course has a 3,000-card flashcard deck that goes through every anchor first', () => {
  assert.equal(app.DECK_SIZE, 3000);
  for (const [id, markdown] of [['network', networkBankMarkdown], ['gdqp', bankMarkdown], ['os', osBankMarkdown], ['db', dbBankMarkdown], ['web', webBankMarkdown], ['cg', cgBankMarkdown]]) {
    const { anchorCount } = app.SUBJECTS[id];
    const deck = app.buildDeck(app.parseQuestionBank(markdown, id));
    assert.equal(deck.length, 3000, id);
    assert.equal(new Set(deck.map((card) => card.question.id)).size, 3000, `${id} has no repeated card`);
    for (let start = 0; start < deck.length; start += anchorCount) {
      const round = deck.slice(start, start + anchorCount);
      assert.equal(new Set(round.map((card) => card.question.sourceId)).size, round.length, `${id} round at ${start}`);
      assert.ok(round.every((card) => card.round === start / anchorCount + 1), id);
    }
    // A short last round (GDQP: 3,000 is not a multiple of 476) still reaches the first and last topics.
    const lastRound = deck.filter((card) => card.round === deck.at(-1).round);
    const topics = app.SUBJECTS[id].topics;
    assert.ok(lastRound.some((card) => card.question.topic === topics[0].id), id);
    assert.ok(lastRound.some((card) => card.question.topic === topics.at(-1).id), id);
    assert.equal(new Set(deck.slice(0, anchorCount).map((card) => card.question.type)).size, 5, `${id} mixes question types`);
  }
});

test('progress saved before HP II was rebuilt keeps only the HP I marks', () => {
  const store = {
    'onphong.cards.gdqp': JSON.stringify({ known: ['q-000001', 'q-003600', 'q-003601'], last: 'q-004000' }),
    'onphong.study.gdqp': JSON.stringify({ done: ['hp1-02', 'hp2-03'], last: 'hp2-03' }),
    'onphong.cards.os': JSON.stringify({ known: ['q-005000'], last: 'q-005000' })
  };
  global.localStorage = { getItem: (key) => store[key] ?? null, setItem: (key, value) => { store[key] = value; } };
  try {
    const cards = app.readCardProgress('gdqp');
    assert.deepEqual([...cards.known], ['q-000001', 'q-003600']);
    assert.equal(cards.last, null);
    const study = app.readStudyProgress('gdqp');
    assert.deepEqual([...study.done], ['hp1-02']);
    assert.equal(study.last, null);
    assert.deepEqual([...app.readCardProgress('os').known], ['q-005000'], 'other courses are untouched');
    store['onphong.cards.gdqp'] = JSON.stringify({ known: ['q-005000'], last: 'q-005000', revision: 2 });
    assert.deepEqual([...app.readCardProgress('gdqp').known], ['q-005000'], 'marks saved after the rebuild are kept');
  } finally {
    delete global.localStorage;
  }
});
