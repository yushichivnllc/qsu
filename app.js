const topics=[{id:'all',name:'Tổng hợp',icon:'✦',lessons:'Bài 1–10'},{id:'war',name:'Chiến tranh & tư tưởng',icon:'✳',lessons:'Bài 1, 3'},{id:'war2',name:'Quốc phòng toàn dân',icon:'⌂',lessons:'Bài 2, 5'},{id:'war3',name:'Lực lượng vũ trang',icon:'✣',lessons:'Bài 4, 8'},{id:'war4',name:'Biển đảo & biên giới',icon:'⌁',lessons:'Bài 7'},{id:'war5',name:'An ninh & xã hội',icon:'◎',lessons:'Bài 9, 10'},{id:'war6',name:'Nghệ thuật quân sự',icon:'✧',lessons:'Bài 6'}];
let bank=[];
function parseQuestionBank(markdown){
 const blocks=markdown.split(/^### Q\d+\s*$/m).slice(1);
 return blocks.map((block,index)=>{
  const meta=block.match(/^\*\*Chủ đề:\*\*\s*(\S+)\s*\|\s*\*\*Bài:\*\*\s*(\d+)\s*\|\s*\*\*Nguồn kiến thức:\*\*\s*(\d+)/m);
  const question=block.match(/^\*\*Câu hỏi:\*\*\s*(.+)$/m);
  const choices=[...block.matchAll(/^- ([ABCD])\)\s*(.+)$/gm)];
  const answer=block.match(/^\*\*Đáp án:\*\*\s*([ABCD])\s*$/m);
  const explanation=block.match(/^\*\*Giải thích:\*\*\s*(.+)$/m);
  if(!meta||!question||choices.length!==4||!answer||!explanation)throw new Error(`Dữ liệu câu hỏi ${index+1} không đúng định dạng`);
  return {id:`q-${String(index+1).padStart(4,'0')}`,topic:meta[1],lesson:Number(meta[2]),sourceId:Number(meta[3])-1,question:question[1],answers:choices.map(choice=>choice[2]),correct:'ABCD'.indexOf(answer[1]),why:explanation[1]};
 });
}
let activeTopic='all',round=[],position=0,score=0,skipped=0,locked=false,selectedMode=30;
const $=id=>document.getElementById(id);const topicFor=id=>topics.find(t=>t.id===id)||topics[0];
function makeRound(topic='all',count=selectedMode){
 activeTopic=topic;const pool=topic==='all'?bank:bank.filter(q=>q.topic===topic);
 const grouped=new Map();pool.forEach(q=>{if(!grouped.has(q.sourceId))grouped.set(q.sourceId,[]);grouped.get(q.sourceId).push(q)});
 const sources=[...grouped.keys()].sort(()=>Math.random()-.5);const safeCount=Math.max(1,Math.min(Number(count)||1,sources.length));
 round=sources.slice(0,safeCount).map(sourceId=>{const variants=grouped.get(sourceId);return variants[Math.floor(Math.random()*variants.length)]});
 position=0;score=0;skipped=0;locked=false;
 if(!round.length){toast('Chủ đề này hiện chưa có câu hỏi. Hãy chọn chủ đề khác nhé.');return false}
 render();document.querySelectorAll('.topic-card').forEach(c=>c.classList.toggle('active',c.dataset.topic===topic));
 $('quizTitle').textContent=topic==='all'?'Bắt đầu lượt ôn tập':`Cùng ôn: ${topicFor(topic).name}`;
 $('quizSubtitle').textContent=`${sources.length} ý kiến thức trong chủ đề · lượt này gồm ${round.length} câu.`;return true;
}
function launchQuiz(topic='all'){if(!makeRound(topic,selectedMode))return;$('setup').hidden=true;$('quiz').hidden=false;document.body.classList.add('quiz-mode');$('quiz').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('questionText').focus({preventScroll:true}),250)}
function returnToSetup(){$('quiz').hidden=true;$('setup').hidden=false;document.body.classList.remove('quiz-mode');$('setup').scrollIntoView({behavior:'smooth',block:'center'})}
function render(){const q=round[position];if(!q)return;$('questionNumber').textContent=`CÂU ${String(position+1).padStart(2,'0')} / ${String(round.length).padStart(2,'0')}`;$('quizTopic').textContent=`${topicFor(q.topic).name.toUpperCase()} · BÀI ${q.lesson}`;$('questionText').textContent=q.question;$('explanation').textContent='';$('explanation').className='explanation';$('nextBtn').disabled=true;$('nextBtn').innerHTML='Tiếp tục <span>→</span>';locked=false;$('trackFill').style.width=`${position/round.length*100}%`;$('progressPct').textContent=`${Math.round(position/round.length*100)}%`;$('progressPct').parentElement.style.setProperty('--progress',`${position/round.length*100}%`);const root=$('answers');root.innerHTML='';q.answers.forEach((text,i)=>{const b=document.createElement('button');b.className='answer';b.innerHTML=`<span class="letter">${'ABCD'[i]}</span><span>${text}</span>`;b.onclick=()=>choose(i);root.appendChild(b)})}
function choose(i){if(locked)return;locked=true;const q=round[position];const buttons=[...document.querySelectorAll('.answer')];buttons.forEach((b,n)=>{b.disabled=true;if(n===q.correct)b.classList.add('correct');if(n===i&&i!==q.correct)b.classList.add('wrong');if(n===i)b.classList.add('selected')});if(i===q.correct)score++;$('explanation').textContent=(i===q.correct?'Đúng rồi! ':'Chưa chính xác — ')+q.why;$('explanation').className='explanation'+(i===q.correct?'':' bad');$('nextBtn').disabled=false;$('trackFill').style.width=`${(position+1)/round.length*100}%`;$('progressPct').textContent=`${Math.round((position+1)/round.length*100)}%`;$('progressPct').parentElement.style.setProperty('--progress',`${(position+1)/round.length*100}%`);$('nextBtn').innerHTML=position===round.length-1?'Xem kết quả <span>→</span>':'Tiếp tục <span>→</span>'}
function next(){if(!locked)return;if(position<round.length-1){position++;render()}else finish()}
function finish(){const pct=Math.round(score/round.length*100);$('questionNumber').textContent='LƯỢT ÔN HOÀN TẤT';$('quizTopic').textContent='KẾT QUẢ CỦA BẠN';$('questionText').textContent='';$('answers').innerHTML=`<div class="result"><div class="medal">${pct>=70?'✦':'✧'}</div><h3>${pct>=70?'Xuất sắc, bạn làm tốt lắm!':'Mỗi lần thử là một bước tiến!'}</h3><p>Bạn trả lời đúng <b>${score}/${round.length}</b> câu (${pct}%). ${skipped?`Đã bỏ qua ${skipped} câu. `:''}${pct>=70?'Kiến thức đang vào guồng rồi!':'Đọc lại phần giải thích rồi luyện thêm nhé.'}</p><button id="again">Làm lượt mới ↻</button></div>`;$('explanation').textContent='';$('nextBtn').disabled=true;$('trackFill').style.width='100%';$('progressPct').textContent='100%';$('progressPct').parentElement.style.setProperty('--progress','100%');$('again').onclick=()=>makeRound(activeTopic);saveBest(score,round.length)}
function saveBest(s,total){try{const old=JSON.parse(localStorage.getItem('onphong.stats')||'{"sessions":0,"correct":0,"total":0}');const stats={sessions:Number(old.sessions)||0,correct:Number(old.correct)||0,total:Number(old.total)||0};stats.sessions++;stats.correct+=Number(s)||0;stats.total+=Number(total)||0;localStorage.setItem('onphong.stats',JSON.stringify(stats));}catch(error){console.warn('Không thể lưu thống kê trên trình duyệt:',error)}}
function toast(text){const t=$('toast');t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
const topicGrid=$('topicGrid');
function populateTopics(){
 topicGrid.innerHTML='';
 topics.filter(t=>t.id!=='all').forEach(t=>{
  const count=bank.filter(q=>q.topic===t.id).length;
  const b=document.createElement('button');b.className='topic-card';b.dataset.topic=t.id;
  b.innerHTML=`<span class="topic-icon">${t.icon}</span><strong>${t.name}</strong><small>${count} câu hỏi · ${t.lessons}</small><em>↗</em>`;
  b.onclick=()=>launchQuiz(t.id);topicGrid.appendChild(b);
 });
}
function bindControls(){
 document.querySelectorAll('.mode-option').forEach(option=>option.addEventListener('click',()=>{
  selectedMode=Number(option.dataset.count);
  document.querySelectorAll('.mode-option').forEach(item=>{const active=item===option;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active))});
  $('startExam').innerHTML=`Bắt đầu bài ${selectedMode} câu <span>→</span>`;
 }));
 $('startExam').onclick=()=>launchQuiz('all');$('changeMode').onclick=returnToSetup;$('nextBtn').onclick=next;
 $('heroStart').onclick=()=>$('setup').scrollIntoView({behavior:'smooth',block:'center'});
 $('headerStart').onclick=()=>$('setup').scrollIntoView({behavior:'smooth',block:'center'});
 $('bannerStart').onclick=()=>$('setup').scrollIntoView({behavior:'smooth',block:'center'});
 $('skipBtn').onclick=()=>{if(locked)return;skipped++;if(position<round.length-1){position++;render();toast('Đã bỏ qua câu này — lượt ôn vẫn được giữ ✦')}else{finish();toast('Đã bỏ qua câu cuối — xem kết quả lượt ôn nhé ✦')}};
 $('hamb').onclick=()=>{const nav=document.querySelector('.top nav'),open=nav.classList.toggle('mobile-open');$('hamb').setAttribute('aria-expanded',String(open));$('hamb').setAttribute('aria-label',open?'Đóng menu':'Mở menu')};
 document.querySelectorAll('.top nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.top nav').classList.remove('mobile-open');$('hamb').setAttribute('aria-expanded','false');$('hamb').setAttribute('aria-label','Mở menu')}));
}
async function initialize(){
 const response=await fetch('src/ques.md');
 if(!response.ok)throw new Error(`Không thể tải src/ques.md (${response.status})`);
 bank=parseQuestionBank(await response.text());
 if(bank.length!==1000)throw new Error(`Ngân hàng cần đúng 1.000 câu (hiện có ${bank.length})`);
 populateTopics();makeRound('all',selectedMode);bindControls();
 $('startExam').disabled=false;$('startExam').innerHTML=`Bắt đầu bài ${selectedMode} câu <span>→</span>`;
}
$('startExam').disabled=true;$('startExam').setAttribute('aria-busy','true');
initialize().then(()=>{$('startExam').removeAttribute('aria-busy')}).catch(error=>{
 console.error(error);$('startExam').disabled=true;$('startExam').textContent='Chưa tải được bộ câu hỏi';
 const note=document.querySelector('.setup-note');if(note)note.textContent='Tải lại trang để thử kết nối với src/ques.md.';
});
