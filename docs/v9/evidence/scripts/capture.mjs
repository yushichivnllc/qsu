// Usage: node capture.mjs <appRoot> <outDir>
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
import puppeteer from 'puppeteer-core';
const [,, ROOT, OUT] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.md':'text/markdown; charset=utf-8','.tsv':'text/plain; charset=utf-8','.svg':'image/svg+xml' };
let failData = false, slowData = false;
const server = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0].replace(/\/$/, '/index.html')));
  if (/\.(tsv|md)$/.test(p) && failData) { s.writeHead(503).end(); return; }
  if (/\.(tsv|md)$/.test(p) && slowData) return; // never answers: loading state
  fs.readFile(p, (e, b) => e ? s.writeHead(404).end() : s.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }).end(b));
}).listen(0);
const BASE = `http://127.0.0.1:${server.address().port}/`;
const axeSrc = fs.readFileSync(new URL('./node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const browser = await puppeteer.launch({ executablePath: process.env.CHROMIUM, headless: 'shell', args: ['--no-sandbox','--disable-gpu','--hide-scrollbars','--force-color-profile=srgb'] });
const report = { states: {}, errors: [] };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const probe = () => {
  const lum = ([r,g,b]) => { const f = (c) => { c/=255; return c<=.03928? c/12.92 : ((c+.055)/1.055)**2.4; }; return .2126*f(r)+.7152*f(g)+.0722*f(b); };
  const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return m.length===3 ? [...m,1] : m; };
  const over = (a,b) => [0,1,2].map((i)=>a[i]*a[3]+b[i]*(1-a[3]));
  const bgOf = (el) => { let stack=[]; for (let n=el;n;n=n.parentElement){ const c=parse(getComputedStyle(n).backgroundColor); if(c[3]>0){stack.push(c); if(c[3]===1)break;} } let base=[0,0,0]; for(const c of stack.reverse()) base=over(c,base); return base; };
  const out = [];
  const walk = (el, depth) => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (cs.display === 'none') { out.push({ d: depth, k: key(el), hidden: 1 }); return; }
    const own = [...el.childNodes].filter((n)=>n.nodeType===3 && n.data.trim()).map((n)=>n.data.trim()).join(' ');
    const e = { d: depth, k: key(el), x: Math.round(r.x*10)/10, y: Math.round((r.y+scrollY)*10)/10, w: Math.round(r.width*10)/10, h: Math.round(r.height*10)/10 };
    if (own) { const fg=parse(cs.color), bg=bgOf(el); const l1=lum(over(fg,bg)), l2=lum(bg); Object.assign(e, { t: own.slice(0,90), ff: cs.fontFamily.split(',')[0].replace(/['"]/g,''), fs: cs.fontSize, fw: cs.fontWeight, lh: cs.lineHeight, ls: cs.letterSpacing, c: cs.color, cr: Math.round((Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)*100)/100, lines: Math.round(r.height/(parseFloat(cs.lineHeight)||1)*10)/10 }); }
    if (cs.display.includes('grid')) e.cols = cs.gridTemplateColumns.split(' ').filter((v)=>v.endsWith('px')).length;
    if (cs.display.includes('flex')) e.dir = cs.flexDirection;
    out.push(e);
    if (el.tagName === 'svg' || el.tagName==='SELECT') return;
    for (const c of el.children) walk(c, depth+1);
  };
  const key = (el) => el.tagName.toLowerCase() + (el.id?'#'+el.id:'') + [...el.classList].map((c)=>'.'+c).join('');
  walk(document.body, 0);
  return { nodes: out, height: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth-document.documentElement.clientWidth };
};

for (const [vw, vh] of [[1440,900],[768,1024],[390,844]]) {
  const mk = async () => {
    const ctx = await browser.createBrowserContext(); const page = await ctx.newPage();
    await page.setViewport({ width: vw, height: vh });
    page.on('pageerror', (e)=>report.errors.push(`${vw} pageerror ${e.message}`));
    page.on('console', (m)=>{ if(m.type()==='error' && !failData) report.errors.push(`${vw} ${m.text()}`); });
    await page.evaluateOnNewDocument(() => { let s=42; Math.random=()=>{ s=(s*1664525+1013904223)%4294967296; return s/4294967296; }; });
    await page.goto(BASE, { waitUntil:'networkidle0' }); await page.evaluate(()=>document.fonts.ready);
    return page;
  };
  const snap = async (page, name) => {
    await wait(350);
    const id = `${name}-${vw}`;
    const p = await page.evaluate(probe);
    await page.evaluate(axeSrc);
    const axe = await page.evaluate(async()=>{ const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}); return r.violations.map((v)=>`${v.id}×${v.nodes.length} ${v.nodes[0].target}`); });
    report.states[id] = { ...p, axe };
    await page.screenshot({ path: `${OUT}/${id}.png`, fullPage: true });
  };
  const click = (page, sel) => page.evaluate((s)=>document.querySelector(s).click(), sel);
  const page = await mk();
  await snap(page,'01-gate');
  await click(page,'.subject-card[data-subject="gdqp"]'); await snap(page,'02-intro-gdqp');
  await click(page,'.main-nav [data-open="study"]'); await page.waitForSelector('.fact-card'); await snap(page,'03-study');
  if (vw<900) { await page.click('#menuToggle'); await snap(page,'03-menu'); await page.click('#menuToggle'); }
  await click(page,'.main-nav [data-open="cards"]'); await page.waitForSelector('#cardsBody:not([hidden])',{timeout:60000}); await snap(page,'04-cards');
  await click(page,'#cardFlip'); await snap(page,'04-cards-back');
  await click(page,'.main-nav [data-open="setup"]'); await page.waitForSelector('#bankStatus.is-ready'); await snap(page,'05-setup');
  await page.evaluate(()=>{document.querySelector('.topic-picker').open=true;}); await click(page,'.topic-card'); await snap(page,'05-setup-topics');
  await page.type('#topicSearch','zzzz'); await snap(page,'05-setup-empty');
  await page.evaluate(()=>{const i=document.querySelector('#topicSearch'); i.value=''; i.dispatchEvent(new Event('input'));}); await click(page,'#clearTopic');
  await click(page,'[data-count="30"]'); await click(page,'#startExam'); await wait(500); await snap(page,'06-quiz');
  const correct = await page.evaluate(()=>round[position].correct);
  await click(page,`#answers .answer:nth-child(${(correct+1)%4+1})`); await wait(400); await snap(page,'06-quiz-wrong');
  await click(page,'#nextBtn'); const c2 = await page.evaluate(()=>round[position].correct); await click(page,`#answers .answer:nth-child(${c2+1})`); await wait(400); await snap(page,'06-quiz-right');
  await click(page,'#nextBtn'); await click(page,'#skipBtn');
  for (let i=3;i<30;i++){ const c=await page.evaluate(()=>round[position].correct); const pick=i%4===0?(c+1)%4:c; await click(page,`#answers .answer:nth-child(${pick+1})`); await click(page,'#nextBtn'); }
  await wait(2500); await page.evaluate(()=>{document.querySelector('.review-item').open=true;}); await snap(page,'07-result');
  for (const s of ['network','os','db','web','cg']) { if (!await page.$(`.subject-card[data-subject="${s}"]`)) continue; await page.evaluate((x)=>selectSubject(x),s); await snap(page,`02-intro-${s}`); }
  await page.evaluate(()=>{selectSubject('web'); openScreen('study');}); await page.waitForSelector('.fact-card'); await snap(page,'03-study-web');
  if (await page.$('.subject-card[data-subject="cg"]')) { // computer graphics course, all three modes with a full round
    const cg = await mk(); await click(cg,'.subject-card[data-subject="cg"]');
    await click(cg,'.main-nav [data-open="study"]'); await cg.waitForSelector('.fact-card'); await snap(cg,'10-cg-study');
    await click(cg,'.main-nav [data-open="cards"]'); await cg.waitForSelector('#cardsBody:not([hidden])',{timeout:60000}); await snap(cg,'10-cg-cards'); await click(cg,'#cardFlip'); await snap(cg,'10-cg-cards-back');
    await click(cg,'.main-nav [data-open="setup"]'); await cg.waitForSelector('#bankStatus.is-ready'); await snap(cg,'10-cg-setup');
    await click(cg,'[data-count="30"]'); await click(cg,'#startExam'); await wait(500); await snap(cg,'10-cg-quiz');
    for (let i=0;i<30;i++){ const c=await cg.evaluate(()=>round[position].correct); const pick=i%4===0?(c+1)%4:c; await click(cg,`#answers .answer:nth-child(${pick+1})`); if(i<2){ await wait(400); await snap(cg,i?'10-cg-quiz-right':'10-cg-quiz-wrong'); } await click(cg,'#nextBtn'); }
    await wait(2500); await snap(cg,'10-cg-result');
  }
  failData=true; const p2=await mk(); await click(p2,'.subject-card[data-subject="os"]'); await click(p2,'.main-nav [data-open="study"]'); await p2.waitForSelector('#studyStatus.is-error'); await snap(p2,'08-study-error');
  await click(p2,'.main-nav [data-open="setup"]'); await p2.waitForSelector('#bankStatus.is-error'); await snap(p2,'08-setup-error'); failData=false;
  slowData=true; const p3=await mk(); await click(p3,'.subject-card[data-subject="db"]'); await click(p3,'.main-nav [data-open="cards"]'); await snap(p3,'08-cards-loading'); slowData=false; await p3.close(); // otherwise its 60 s timeout is reported as an error
}
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report));
await browser.close(); server.close(); server.closeAllConnections();
const axe = Object.entries(report.states).filter(([,s])=>s.axe.length).map(([k,s])=>`${k}: ${s.axe.join('; ')}`);
console.log(Object.keys(report.states).length,'states; errors',report.errors.length,report.errors.slice(0,3),'; overflow',Object.entries(report.states).filter(([,s])=>s.overflow>0).map(([k])=>k),'\naxe:',axe.join('\n')||'0');
