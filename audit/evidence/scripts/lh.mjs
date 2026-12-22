import fs from 'node:fs';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import lighthouse, { startFlow } from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { serve } from './server.mjs';

const ROOT = process.env.APP_ROOT || '/home/user/qsu';
const server = await serve(ROOT, 8124);
const url = 'http://127.0.0.1:8124/';
const exe = await chromium.executablePath();
const args = chromium.args.filter((a) => a !== '--disable-web-security');
const summary = {};

for (const [name, config, flags] of [['mobile', undefined, {}], ['desktop', desktopConfig, {}]]) {
  const browser = await puppeteer.launch({ executablePath: exe, args, headless: 'shell' });
  const page = await browser.newPage();
  const res = await lighthouse(url, { output: 'json', logLevel: 'error', ...flags }, config, page);
  const lhr = res.lhr;
  fs.writeFileSync(`/tmp/work/lh-${name}.json`, JSON.stringify(lhr));
  const a = lhr.audits;
  summary[name] = {
    lighthouse: lhr.lighthouseVersion,
    scores: Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])),
    FCP: a['first-contentful-paint']?.displayValue,
    LCP: a['largest-contentful-paint']?.displayValue,
    TBT: a['total-blocking-time']?.displayValue,
    CLS: a['cumulative-layout-shift']?.displayValue,
    bytes: a['total-byte-weight']?.displayValue,
    failed: Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'manual').map((x) => `${x.id}=${x.score}${x.displayValue ? ' (' + x.displayValue + ')' : ''}`),
  };
  await browser.close();
}

// User flow: the subject click (bank download + parse) on a mobile profile.
{
  const browser = await puppeteer.launch({ executablePath: exe, args, headless: 'shell' });
  const page = await browser.newPage();
  const flow = await startFlow(page, { name: 'select-subject' });
  await flow.navigate(url);
  await flow.startTimespan({ name: 'choose OS subject' });
  await page.click('.subject-card[data-subject="os"]');
  await page.waitForFunction(() => document.getElementById('bankStatus').classList.contains('is-ready'), { timeout: 120000 });
  await new Promise((r) => setTimeout(r, 1500));
  await flow.endTimespan();
  const result = await flow.createFlowResult();
  const t = result.steps[1].lhr.audits;
  summary.timespanSelectOS = { TBT: t['total-blocking-time']?.displayValue, INP: t['interaction-to-next-paint']?.displayValue, mainThread: t['mainthread-work-breakdown']?.displayValue, bootup: t['bootup-time']?.displayValue, longTasks: t['long-tasks']?.details?.items?.length };
  await browser.close();
}
server.close();
console.log(JSON.stringify(summary, null, 1));
