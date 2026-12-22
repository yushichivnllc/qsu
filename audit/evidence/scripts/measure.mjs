import fs from 'node:fs';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { serve } from './server.mjs';

const ROOT = process.env.APP_ROOT || '/home/user/qsu';
const OUT = '/tmp/work/shots';
fs.mkdirSync(OUT, { recursive: true });
const axeSource = fs.readFileSync(new URL('./node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const server = await serve(ROOT, 8123);
const URL_ = 'http://127.0.0.1:8123/';
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args.filter((a) => a !== '--disable-web-security'), headless: 'shell' });
const result = { axe: {}, timings: {}, checks: {}, errors: [], requests: [] };

async function newPage(width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  page.on('pageerror', (e) => result.errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) result.errors.push(`console.${m.type()}: ${m.text()}`); });
  page.on('response', (r) => result.requests.push({ url: r.url().replace(URL_, '/'), status: r.status(), bytes: Number(r.headers()['content-length'] || 0), vp: width }));
  return page;
}

async function axe(page, label) {
  await page.addScriptTag({ content: axeSource });
  const out = await page.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') }));
  });
  result.axe[label] = out;
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function ready(page) {
  await page.waitForFunction(() => document.getElementById('bankStatus').classList.contains('is-ready'), { timeout: 120000 });
}

for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await newPage(w, h);
  await page.goto(URL_, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: `${OUT}/gate-${w}.png` });
  await axe(page, `gate-${w}`);
  result.checks[`overflow-gate-${w}`] = await overflow(page);
  await page.click('.subject-card[data-subject="os"]');
  await ready(page);
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/setup-${w}.png`, fullPage: true });
  await axe(page, `setup-${w}`);
  result.checks[`overflow-setup-${w}`] = await overflow(page);

  if (w === 1440) {
    // Topic select -> are other module's topics hidden afterwards?
    await page.evaluate(() => { document.querySelector('.topic-picker').open = true; });
    const before = await page.$$eval('.topic-card:not(.is-hidden)', (n) => n.length);
    await page.click('.topic-card[data-topic="os-01"]');
    const after = await page.$$eval('.topic-card:not(.is-hidden)', (n) => n.length);
    await page.click('.topic-card[data-topic="os-01"]');
    const deselected = await page.evaluate(() => ({ visible: document.querySelectorAll('.topic-card:not(.is-hidden)').length, summary: document.getElementById('selectionSummary').textContent }));
    result.checks.topicSelect = { visibleBefore: before, visibleAfterSelect: after, afterDeselect: deselected };
    await page.type('#topicSearch', 'zzzz');
    result.checks.topicEmptyState = await page.evaluate(() => ({ count: document.getElementById('topicResultCount').textContent, gridText: document.getElementById('topicGrid').innerText.trim().length }));
    await page.evaluate(() => { const s = document.getElementById('topicSearch'); s.value = ''; s.dispatchEvent(new Event('input')); });
    await page.click('.module-card[data-module="all"]');
  }

  await page.click('.mode-option[data-count="30"]');
  await page.click('#startExam');
  await page.waitForSelector('#quiz:not([hidden]) .answer');
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/quiz-${w}.png` });
  await axe(page, `quiz-${w}`);
  result.checks[`overflow-quiz-${w}`] = await overflow(page);
  // Keyboard answer: where does focus go afterwards?
  await page.focus('#answers .answer:nth-child(2)');
  await page.keyboard.press('Enter');
  await new Promise((r) => setTimeout(r, 300));
  result.checks[`focusAfterAnswer-${w}`] = await page.evaluate(() => { const a = document.activeElement; return a ? `${a.tagName}${a.id ? '#' + a.id : ''}.${a.className}` : 'null'; });
  await page.keyboard.press('Tab');
  result.checks[`focusAfterAnswerThenTab-${w}`] = await page.evaluate(() => { const a = document.activeElement; return `${a.tagName}${a.id ? '#' + a.id : ''}.${a.className}`; });
  await page.screenshot({ path: `${OUT}/feedback-${w}.png` });
  await axe(page, `feedback-${w}`);
  // finish the round
  for (let i = 0; i < 40; i++) {
    const done = await page.evaluate(() => !document.getElementById('resultPanel').hidden);
    if (done) break;
    const locked = await page.evaluate(() => !document.getElementById('nextBtn').disabled);
    if (locked) await page.click('#nextBtn');
    else await page.click('#answers .answer:nth-child(1)');
  }
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/result-${w}.png` });
  await axe(page, `result-${w}`);
  // browser Back mid-flow leaves the SPA entirely?
  result.checks[`historyLength-${w}`] = await page.evaluate(() => history.length);
  result.checks[`urlAfterFlow-${w}`] = page.url();
  await page.close();
}

// Bank load cost per subject: cold network, 4x CPU throttle (mid-tier phone), Slow-4G.
for (const subject of ['gdqp', 'network', 'os']) {
  for (const profile of ['desktop', 'mid-phone']) {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    await page.setViewport({ width: 390, height: 844 });
    const cdp = await page.createCDPSession();
    await page.goto(URL_, { waitUntil: 'networkidle0' });
    if (profile === 'mid-phone') {
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    }
    await page.evaluate(() => {
      window.__long = [];
      new PerformanceObserver((l) => window.__long.push(...l.getEntries().map((e) => e.duration))).observe({ type: 'longtask', buffered: false });
    });
    const t = await page.evaluate(async (s) => {
      const t0 = performance.now();
      document.querySelector(`.subject-card[data-subject="${s}"]`).click();
      await new Promise((res) => { const id = setInterval(() => { if (document.getElementById('bankStatus').classList.contains('is-ready')) { clearInterval(id); res(); } }, 25); });
      const ms = performance.now() - t0;
      await new Promise((r) => setTimeout(r, 300));
      const res = performance.getEntriesByType('resource').find((e) => e.name.includes('ques.md'));
      return { readyMs: Math.round(ms), fetchMs: Math.round(res.responseEnd - res.startTime), transferKB: Math.round(res.transferSize / 1024), decodedMB: +(res.decodedBodySize / 1048576).toFixed(2), longTasks: window.__long.length, longTaskTotalMs: Math.round(window.__long.reduce((a, b) => a + b, 0)), longestTaskMs: Math.round(Math.max(0, ...window.__long)), heapMB: +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) };
    }, subject);
    result.timings[`${subject}-${profile}`] = t;
    await context.close();
  }
}

await browser.close();
server.close();
fs.writeFileSync('/tmp/work/measure.json', JSON.stringify(result, null, 1));
console.log(JSON.stringify({ timings: result.timings, checks: result.checks, errors: result.errors.slice(0, 20) }, null, 1));
for (const [k, v] of Object.entries(result.axe)) console.log(k, v.length ? JSON.stringify(v) : 'no violations');
const byUrl = {};
for (const r of result.requests.filter((r) => r.vp === 1440)) byUrl[r.url] = [r.status, r.bytes];
console.log(JSON.stringify(byUrl));
