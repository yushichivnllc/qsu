import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { serve } from './server.mjs';
const s1 = await serve('/home/user/qsu', 8125), s2 = await serve('/tmp/work/variant', 8126);
const exe = await chromium.executablePath();
const args = chromium.args.filter((a) => a !== '--disable-web-security');
for (const [label, port] of [['original', 8125], ['no-body-before', 8126]]) {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const browser = await puppeteer.launch({ executablePath: exe, args, headless: 'shell' });
    const page = await browser.newPage();
    const { lhr } = await lighthouse(`http://127.0.0.1:${port}/`, { output: 'json', logLevel: 'error', onlyCategories: ['performance'] }, desktopConfig, page);
    out.push({ perf: Math.round(lhr.categories.performance.score * 100), tbt: Math.round(lhr.audits['total-blocking-time'].numericValue) });
    await browser.close();
  }
  console.log(label, JSON.stringify(out));
}
s1.close(); s2.close();
