const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = require('../app.js');
const bankMarkdown = fs.readFileSync(path.join(__dirname, '..', 'src', 'ques.md'), 'utf8');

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

test('the app ships one fixed poster theme without a theme switcher', () => {
  assert.equal(app.THEME_ID, 'poster');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /data-theme="poster"/);
  assert.doesNotMatch(html, /data-layout-choice|layoutDialog|layoutButton|onphong\.layout/);
  assert.doesNotMatch(html, /neo-|aurora-/);
  assert.equal((html.match(/<link rel="stylesheet"/g) || []).length, 1);
});
