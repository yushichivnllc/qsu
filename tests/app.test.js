const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = require('../app.js');
const bankMarkdown = fs.readFileSync(path.join(__dirname, '..', 'src', 'ques.md'), 'utf8');
const networkBankMarkdown = fs.readFileSync(path.join(__dirname, '..', 'src', 'network-ques.md'), 'utf8');
const osBankMarkdown = fs.readFileSync(path.join(__dirname, '..', 'src', 'os-ques.md'), 'utf8');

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
  for (const id of ['hero', 'source-note', 'practice', 'topics', 'quiz']) {
    assert.match(html, new RegExp(`id="${id}"[^>]*\\shidden|hidden[^>]*id="${id}"`), `${id} starts hidden`);
  }
  assert.equal(app.SUBJECTS.network.bank, 'src/network-ques.md');
  assert.equal(app.SUBJECTS.gdqp.bank, 'src/ques.md');
  assert.equal(app.SUBJECTS.os.bank, 'src/os-ques.md');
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
