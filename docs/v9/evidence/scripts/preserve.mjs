// Usage: node preserve.mjs <beforeDir> <afterDir> [ignoreRegex]: compares the two report.json files written by capture.mjs.
// ignoreRegex drops the elements (and everything inside them) that were added on purpose, for example '-cg(-|$|\\.)|^script$'.
import fs from 'node:fs';
const [,,A,B,IGNORE]=process.argv; const drop=(nodes)=>{ if(!IGNORE) return nodes; const re=new RegExp(IGNORE); let skip=-1; return nodes.filter((n)=>{ if(skip>=0&&n.d>skip) return false; skip=re.test(n.k)?n.d:-1; return skip<0; }); }; const a=JSON.parse(fs.readFileSync(A+'/report.json')).states,b=JSON.parse(fs.readFileSync(B+'/report.json')).states;
let fail={count:[],order:[],hidden:[],cols:[],dir:[],ff:[],fs:[],fw:[],color:[],text:[]}; const rows=[];const pos=[],size=[];
for(const k of Object.keys(a)){ if(!b[k]){fail.count.push(k+' missing');continue;} const x=drop(a[k].nodes),y=drop(b[k].nodes); if(x.length!==y.length)fail.count.push(`${k} ${x.length}->${y.length}`);
 let mdx=0,mdw=0,mdh=0,wx,ww;
 const n=Math.min(x.length,y.length);
 for(let i=0;i<n;i++){const p=x[i],q=y[i]; const bk=p.k.replace(/\.is-focus\S*/,''); if(p.k!==q.k){fail.order.push(`${k} ${p.k} -> ${q.k}`);continue;}
  if(!!p.hidden!==!!q.hidden)fail.hidden.push(`${k} ${p.k}`); if(p.hidden)continue;
  for(const f of ['cols','dir','ff','fs','fw'])if(p[f]!==q[f])fail[f].push(`${p.k} ${p[f]}->${q[f]} @${k}`);
  if(p.c!==q.c)fail.color.push(`${p.k} ${p.c}->${q.c} @${k}`); if(p.t!==q.t)fail.text.push(`${p.k} "${p.t}"->"${q.t}" @${k}`);
  const dx=Math.abs(p.x-q.x),dw=Math.abs(p.w-q.w); if(dx>mdx){mdx=dx;wx=p.k;} if(dw>mdw){mdw=dw;ww=p.k;} mdh=Math.max(mdh,Math.abs(p.h-q.h));
 }
 const H=s=>Math.max(...s.map(o=>(o.d===0?o.h:0)||0)); rows.push([k,H(x),H(y),(H(y)-H(x)).toFixed(1),mdx.toFixed(1)+' '+(wx||''),mdw.toFixed(1)+' '+(ww||'')]);
}
for(const [k,v] of Object.entries(fail)){const u=[...new Set(v.map(s=>s.replace(/ @.*$/,'')))];console.log(`${k}: ${v.length} hits, ${u.length} unique`);u.slice(0,18).forEach(s=>console.log('   ',s.slice(0,200)));}
console.log('state | h before | h after | dh | max dx | max dw');rows.forEach(r=>console.log(r.join(' | ')));
