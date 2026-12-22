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

test('the browser parser and validator accept the generated 6,000-item bank', () => {
  const parsed = app.parseQuestionBank(bankMarkdown);
  assert.equal(parsed.length, 6000);
  assert.equal(app.validateBank(parsed), 300);
  assert.equal(app.TOPICS.length, 17);
  assert.equal(parsed.filter((q) => q.module === 'hp1').length, 3600);
  assert.equal(parsed.filter((q) => q.module === 'hp2').length, 2400);
  assert.ok(parsed.every((q) => q.why.length > 0 && q.reference.length > 0 && q.status));
});

test('the map has ten HP I topics and seven HP II topics with draft hours', () => {
  const hp1 = app.TOPICS.filter((topic) => topic.module === 'hp1');
  const hp2 = app.TOPICS.filter((topic) => topic.module === 'hp2');
  assert.equal(hp1.length, 10);
  assert.equal(hp2.length, 7);
  assert.equal(hp1.reduce((sum, topic) => sum + topic.hours, 0), 45);
  assert.equal(hp2.reduce((sum, topic) => sum + topic.hours, 0), 30);
  assert.equal(app.MODULES.hp1.hours, 48);
  assert.equal(app.MODULES.hp2.hours, 33);
  assert.ok(!app.TOPICS.some((topic) => topic.id === 'hp1-11'));
});

test('a round never repeats a question ID and uses available anchors first', () => {
  const parsed = app.parseQuestionBank(bankMarkdown);
  const pool = parsed.filter((q) => q.topic === 'hp2-03');
  const round = app.chooseRoundQuestions(pool, 30);
  assert.equal(round.length, 30);
  assert.equal(new Set(round.map((q) => q.id)).size, 30);
  assert.equal(new Set(round.map((q) => q.sourceId)).size, 18);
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
  assert.throws(() => app.validateBank(parsed.slice(0, 10)), /6.000/);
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

test('the initial page gates study content behind an explicit subject choice', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /id="subjectGate"/);
  assert.match(html, /data-subject="gdqp"/);
  assert.match(html, /data-subject="network"/);
  assert.match(html, /data-subject="os"/);
  assert.ok(html.indexOf('data-subject="network"') < html.indexOf('data-subject="gdqp"'), 'network is subject 01 and GDQP is subject 02');
  assert.ok(html.indexOf('data-subject="gdqp"') < html.indexOf('data-subject="os"'), 'OS is subject 03');
  for (const id of ['hero', 'modes', 'source-note', 'course', 'study', 'cards', 'practice', 'topics', 'quiz']) {
    assert.match(html, new RegExp(`id="${id}"[^>]*\\shidden|hidden[^>]*id="${id}"`), `${id} starts hidden`);
  }
  assert.match(html, /id="countOs1"/);
  assert.match(html, /id="countOs2"/);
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
  for (const [markdown, subjectId] of [[networkBankMarkdown, 'network'], [osBankMarkdown, 'os']]) {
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
  assert.deepEqual(Object.keys(app.SUBJECTS), ['network', 'gdqp', 'os']);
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
  for (const [id, markdown] of [['network', networkBankMarkdown], ['gdqp', bankMarkdown], ['os', osBankMarkdown]]) {
    const { anchorCount } = app.SUBJECTS[id];
    const deck = app.buildDeck(app.parseQuestionBank(markdown, id));
    assert.equal(deck.length, 3000, id);
    assert.equal(new Set(deck.map((card) => card.question.id)).size, 3000, `${id} has no repeated card`);
    for (let start = 0; start < deck.length; start += anchorCount) {
      const round = deck.slice(start, start + anchorCount);
      assert.equal(new Set(round.map((card) => card.question.sourceId)).size, anchorCount, `${id} round at ${start}`);
      assert.ok(round.every((card) => card.round === start / anchorCount + 1), id);
    }
    assert.equal(new Set(deck.slice(0, anchorCount).map((card) => card.question.type)).size, 5, `${id} mixes question types`);
  }
});
