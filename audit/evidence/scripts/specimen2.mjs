import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import { serve } from './server.mjs';
const root = '/tmp/work/fonts';
const dir = `${root}/node_modules/@fontsource/handjet`;
let css = '';
for (const w of [500, 600, 700, 800]) {
  const sheet = fs.readFileSync(`${dir}/${w}.css`, 'utf8').replaceAll('./files/', '/node_modules/@fontsource/handjet/files/').replaceAll("font-family: 'Handjet'", `font-family: 'H${w}'`);
  css += sheet;
}
const rows = [500, 600, 700, 800].map((w) => `<section><div class="l">Handjet ${w}</div><div style="font-family:H${w};font-weight:${w};font-size:58px;line-height:55px">Form follows<br>digital function</div><div style="font-family:H${w};font-weight:${w};font-size:48px;line-height:50px">BẠN MUỐN ÔN MÔN NÀO?</div><div style="font-family:H${w};font-weight:${w};font-size:28px;line-height:28px">Câu 01/30 · Đúng 100% · 26.03</div></section>`).join('');
fs.writeFileSync(`${root}/specimen2.html`, `<!doctype html><meta charset="utf-8"><style>${css}body{margin:0;background:#000;color:#fff;display:grid;grid-template-columns:repeat(2,1fr);gap:1px}section{padding:14px 18px;outline:1px solid #333}.l{font:12px sans-serif;color:#C8F400;margin-bottom:6px}</style>${rows}`);
const s = await serve(root, 8131);
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args.filter((a) => a !== '--disable-web-security'), headless: 'shell' });
const page = await browser.newPage();
await page.setViewport({ width: 1000, height: 400 });
await page.goto('http://127.0.0.1:8131/specimen2.html', { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
const caps = await page.evaluate(async () => {
  const c = document.createElement('canvas').getContext('2d');
  return [500, 600, 700, 800].map((w) => { c.font = `${w} 100px H${w}`; const m = c.measureText('H'); return [w, m.actualBoundingBoxAscent]; });
});
console.log(JSON.stringify(caps));
await page.screenshot({ path: '/tmp/work/shots/specimen2.png', fullPage: true });
await browser.close(); s.close();
