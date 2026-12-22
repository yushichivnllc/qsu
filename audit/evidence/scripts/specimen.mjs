import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import { serve } from './server.mjs';
const root = '/tmp/work/fonts';
const fams = [['jersey-10','Jersey 10 (thiếu dấu Việt)'],['jersey-25','Jersey 25 (thiếu dấu Việt)'],['pixelify-sans','Pixelify Sans (thiếu dấu Việt)'],['handjet','Handjet'],['vt323','VT323'],['tiny5','Tiny5'],['be-vietnam-pro','Be Vietnam Pro (body)']];
let css = '';
for (const [f] of fams) for (const sub of ['latin','latin-ext','vietnamese']) {
  const p = `node_modules/@fontsource/${f}/files/${f}-${sub}-400-normal.woff2`;
  if (!fs.existsSync(`${root}/${p}`)) continue;
  const unicode = fs.readFileSync(`${root}/node_modules/@fontsource/${f}/400.css`, 'utf8').split('@font-face').find((b) => b.includes(`${f}-${sub}-400-normal.woff2`))?.match(/unicode-range:\s*([^;]+);/)?.[1];
  css += `@font-face{font-family:'${f}';src:url('/${p}') format('woff2');${unicode ? `unicode-range:${unicode};` : ''}}\n`;
}
const rows = fams.map(([f, label]) => `<section><div class="l">${label}</div><div style="font-family:'${f}';font-size:54px;line-height:55px">Form follows<br>digital function</div><div style="font-family:'${f}';font-size:44px;line-height:48px">BẠN MUỐN ÔN MÔN NÀO?</div><div style="font-family:'${f}';font-size:18px;line-height:24px">Tiến trình, bộ nhớ, file system và kernel. Đường truyền, giao thức, ổn định. 26.03 · 3.000 câu</div></section>`).join('');
fs.writeFileSync(`${root}/specimen.html`, `<!doctype html><meta charset="utf-8"><style>${css}body{margin:0;background:#000;color:#fff;font-family:sans-serif;display:grid;grid-template-columns:repeat(2,1fr);gap:1px}section{padding:14px 18px;outline:1px solid #333}.l{font:12px sans-serif;color:#C8F400;margin-bottom:6px}</style>${rows}`);
const s = await serve(root, 8130);
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args.filter((a) => a !== '--disable-web-security'), headless: 'shell' });
const page = await browser.newPage();
await page.setViewport({ width: 1000, height: 600 });
await page.goto('http://127.0.0.1:8130/specimen.html', { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: '/tmp/work/shots/specimen.png', fullPage: true });
await browser.close(); s.close();
