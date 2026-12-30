'use strict';
const days = CUET_PLAN.map(d=>({
  ...d,
  subject:d.syllabus?units[d.syllabus[0]-1].subject:'review',
  minutes:d.day===30?60:120
}));
const labels={cs:'Computer Science',math:'Mathematics',reasoning:'Reasoning',review:'Revision'};
const weeks=['Week 1','Week 2','Week 3','Week 4','Final 2 days'];
const lessons=days.filter(d=>d.syllabus);
const ranked=[...lessons].sort((a,b)=>b.recent.length-a.recent.length||a.day-b.day);
const papers=[2024,2025,2026];
const recent=QUESTIONS.filter(q=>!q.paper&&papers.includes(q.year));
const share=n=>(100*n/recent.length).toFixed(1)+'%';
const dayNumber=n=>String(n).padStart(2,'0');
const weekOf=d=>Math.floor((d.day-1)/7);
const nextOpen=()=>days.find(d=>!completed.has(d.day));
const completed=new Set(read('plan-days',[]).filter(n=>days.some(d=>d.day===n)));
const subjectTotals=['cs','math','reasoning'].map(key=>({
  key, count:recent.filter(q=>q.subject===key).length, sessions:lessons.filter(d=>d.subject===key).length
}));
const subjectTag=d=>`<span class="tag ${d.subject}">${d.practice?.length===75?'Full mock':labels[d.subject]}</span>`;
const href=d=>d.timed?'cbt.html?tab=mock&plan='+d.day:'pyqs.html?year=all&plan='+d.day;
const yearCount=(d,y)=>d.recent.filter(id=>questions.get(id).year===y).length;
const duration=d=>d.minutes===60?'1 hour':'2 hours';
function weightage(){
  return `<section class="weightage panel" aria-label="Past paper weightage">
    <div class="weight-top spread"><h2>Past paper weightage</h2>
    <span>2024–2026 · ${recent.length} questions</span></div>
    <div class="weight-bar" aria-hidden="true">${subjectTotals.map(s=>`<div class="${s.key}" style="flex:${s.count}"></div>`).join('')}</div>
    <div class="weight-grid">${subjectTotals.map(s=>`<div class="${s.key}"><div class="subject-dot"></div><div>
      <strong>${labels[s.key]}</strong><small>${s.count} questions · ${s.sessions} study days</small></div>
      <b>${share(s.count)}</b></div>`).join('')}</div>
    <details id="weight-details">
      <summary>See topic rankings and how the plan works</summary>
      <div class="explanation"><p>The <a href="https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2025/12/202512202087109989.pdf" target="_blank" rel="noopener">NTA SCQP09 syllabus ↗</a> defines the subject areas. The plan covers all ${units.length} topics in <a href="syllabus.html">our syllabus</a>.</p>
        <p>Each question in the three 75-question papers counts once, under its main skill. The percentages describe past papers. The mix can change each year.</p>
        <p>The 24 study days follow those shares. Start with gates and Boolean algebra before circuits. Together they cover 23 questions. Learn processes before deadlocks and arrays before trees.</p>
        <p>Series and coding come first in reasoning, with 14 questions. Build on matrices and progressions in maths, then use algebra before calculus. Leave smaller groups such as probability and statistics for the last week.</p>
        <p>Selected 2022–23 questions give extra practice without affecting the weights. Six days cover review and tests.</p>
        <p>Use the 2024 and 2025 papers as timed repeats. This plan saves the 2026 paper for Day 29.</p></div>
      <div class="weight-table"><table><caption>Topic groups ranked by questions across the three papers</caption>
      <thead><tr><th>Topic group</th>${papers.map(y=>`<th>${y}</th>`).join('')}<th>Total</th><th>Share</th></tr></thead>
      <tbody>${ranked.map(d=>`<tr><th><a href="?day=${d.day}" data-day="${d.day}"><span>Day ${dayNumber(d.day)}</span> ${esc(d.title)}</a></th>
        ${papers.map(y=>`<td>${yearCount(d,y)}</td>`).join('')}<td><b>${d.recent.length}</b></td><td>${share(d.recent.length)}</td></tr>`).join('')}</tbody></table></div>
    </details>
  </section>`;
}
main.innerHTML=`<div class="plan-heading spread">
  <div><div class="eyebrow">${icon('calendar')} CUET-PG MCA • SCQP09</div>
    <h1>30-day <span>study plan</span></h1>
    <p>Start with digital logic. Study for about two hours a day, with six days for review and tests.</p></div>
  <section class="plan-progress" aria-label="Plan progress"></section>
  </div>${weightage()}
  <section id="schedule" aria-label="Daily study schedule">
    <div class="toolbar spread"><div class="chips" id="week-tabs"></div>
      <div class="row"><button class="btn" id="view"></button><button class="btn" id="print">Print / PDF</button></div></div>
    <div id="daily"><nav id="week-days" class="panel" aria-label="Choose a day"></nav>
      <article class="panel" id="detail" tabindex="-1"></article></div>
    <div id="overview" hidden></div>
  </section>
  <section id="print-plan"></section>`;

let active,overview;
function progress(){
  const n=completed.size, first=nextOpen();
  $('.plan-progress').innerHTML=`<div class="spread"><strong>${n} / 30 days complete</strong><b>${Math.round(n/30*100)}%</b></div>
    <div class="meter"><div style="width:${100*n/30}%"></div></div>
    <div class="spread"><small>Saved in this browser</small>
    ${first?`<a data-day="${first.day}" href="?day=${first.day}">${n?'Resume':'Start'} Day ${first.day} →</a>`:'<b>Plan complete ✓</b>'}</div>`;
}
function weekTabs(){
  $('#week-tabs').innerHTML=weeks.map((label,i)=>
    `<button class="chip" data-week="${i}" aria-pressed="${!overview&&weekOf(active)===i}">${label}</button>`).join('');
  $('#view').textContent=overview?'← Daily view':'All 30 days';
  $('#view').setAttribute('aria-pressed',String(overview));
}
function dayButton(d){
  const done=completed.has(d.day);
  return `<a class="day-button ${d.subject}${done?' done':''}" href="?day=${d.day}" data-day="${d.day}"
    ${active.day===d.day?'aria-current="step"':''}>
    <span class="num" aria-hidden="true">${dayNumber(d.day)}</span>
    <span><small>Day ${d.day} · ${d.practice?.length===75?'Full mock':labels[d.subject]}${done?' · Done':''}</small><strong>${esc(d.title)}</strong></span>
    <span class="arrow" aria-hidden="true">›</span></a>`;
}
function timing(d){
  if(d.syllabus)return ['25 min','25 min','25 min'];
  if(!d.timed)return ['20 min','25 min','15 min'];
  if(d.practice.length===75)return ['Before starting','90 min','30 min'];
  return d.day===7?['30 min','18 min','72 min']:['30 min','30 min','60 min'];
}
function steps(d){
  const times=timing(d);
  return `<ol class="study-steps">${d.steps.map(([skill,action],i)=>`
    <li><div><div class="spread"><h3>${esc(skill)}</h3><small>${times[i]}</small></div>
    <p>${esc(action)}</p></div></li>`).join('')}</ol>`;
}
function practiceBlock(d){
  const ids=planPractice(d);
  let caption,action;
  if(d.timed){
    const last=read('history',[]).find(a=>a.planDay===d.day);
    caption=ids.length+' questions · '+ids.length*1.2+' min · '+ids.length*4+' marks';
    if(last)caption+=' · Last score '+score(ids.map(id=>questions.get(id)),last.answers).marks;
    action=last?'Retake test':ids.length===75?'Start full mock':'Start timed test';
  }else{
    const answers=read('answers',{});
    const result=score(ids.map(id=>questions.get(id)),answers);
    caption=(ids.length-result.skipped)+' of '+ids.length+' tried · '+result.right+' correct';
    if(d.day===30)caption='Missed questions first, or a mixed set if there are no saved mistakes.';
    action=(d.day===30?'Review ':result.skipped?'Practise ':'Review ')+ids.length+' PYQs';
  }
  return `<div class="practice-block spread"><div><strong>${d.timed?'Timed practice':d.syllabus?'PYQ practice · 30 min':'Final practice'}</strong><p>${esc(caption)}</p></div>
    <div class="row">${d.syllabus?`<a class="btn" href="notes.html?day=${d.day}">${icon('book')} Read notes</a>`:''}
      <a class="btn primary" href="${href(d)}">${action} →</a></div></div>`;
}
function detail(d){
  const done=completed.has(d.day);
  return `<div class="line spread"><div class="row"><strong>Day ${dayNumber(d.day)}</strong>${subjectTag(d)}</div>
    <span>${icon('reasoning')} ${duration(d)}</span></div>
    <h2>${esc(d.title)}</h2>
    ${d.syllabus?`<div class="frequency"><b>${d.recent.length} of ${recent.length} questions (${share(d.recent.length)})</b> · ${papers.map(y=>y+' ('+yearCount(d,y)+')').join(' · ')}</div>`:
        '<div class="frequency">'+(d.day===29?'First use of the 2026 paper in this plan.':d.timed?'Retest your recall without notes.':'Keep this session light. Focus on your errors.')+'</div>'}
    ${steps(d)}${practiceBlock(d)}
    <div class="recap"><strong>${d.syllabus?'Review · 15 min':'Finish with this'}</strong> ${esc(d.review)}</div>
    ${d.syllabus?`<details class="linked"><summary>Covered syllabus topics (${d.syllabus.length})</summary>
      <ul>${d.syllabus.map(id=>'<li><a href="notes.html?topic='+id+'">'+esc(units[id-1].topic)+' →</a></li>').join('')}</ul>
      <a href="syllabus.html#subject-${d.subject}">Open ${labels[d.subject]} syllabus →</a></details>`:''}
    <div class="day-bottom spread">
      <label><input type="checkbox" id="day-check" ${done?'checked':''}> <span>${done?'Day '+d.day+' complete':'Mark day complete'}</span></label>
      <div class="row">${d.day>1?`<a class="btn" aria-label="Previous day" href="?day=${d.day-1}" data-day="${d.day-1}">←</a>`:''}
      ${d.day<30?`<a class="btn" href="?day=${d.day+1}" data-day="${d.day+1}">Next day →</a>`:'<button class="btn" data-all>All days</button>'}</div>
    </div>`;
}
function allDays(printing=false){
  return weeks.map((title,i)=>`<section class="full-week">
    <h2>${printing?'CUET-PG MCA · 30-day study plan · ':''}${title}</h2>
    ${days.filter(d=>weekOf(d)===i).map(d=>`
      <a class="overview-day" data-day="${d.day}" href="?day=${d.day}">
        <b>Day ${dayNumber(d.day)} ${completed.has(d.day)?'✓':''}</b>
        ${subjectTag(d)}
        <div><strong>${esc(d.title)}</strong>
        <p>${d.steps.map(([title])=>esc(title)).join(' → ')}</p>
        ${printing?'<p>'+esc(d.review)+'</p>':''}</div>
        <span>${d.syllabus?d.recent.length+' / '+recent.length+' Qs':d.timed?d.practice.length+' Q test':'Recap'}</span>
      </a>`).join('')}</section>`).join('');
}
function render(){
  progress();
  weekTabs();
  $('#daily').hidden=overview;
  $('#overview').hidden=!overview;
  if(overview)$('#overview').innerHTML=allDays();
  else{
    $('#week-days').innerHTML=days.filter(d=>weekOf(d)===weekOf(active)).map(dayButton).join('');
    $('#detail').innerHTML=detail(active);
  }
}
function selectDay(d,all=false,move=true){
  active=d;
  overview=all;
  history.pushState(null,'','?day='+d.day+(all?'&view=all':''));
  $('#weight-details').open=false;
  render();
  if(move){
    const target=!all&&matchMedia('(max-width:800px)').matches?$('#detail'):$('#schedule');
    target.scrollIntoView({block:'start'});
    if(!all)$('#detail').focus({preventScroll:true});
  }
}
function loadPlan(){
  const search=new URLSearchParams(location.search);
  active=days.find(d=>d.day===Number(search.get('day')))||nextOpen()||days[29];
  overview=search.get('view')==='all';
  render();
}
main.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const day=e.target.closest('[data-day]');
  if(day){
    e.preventDefault();
    selectDay(days[Number(day.dataset.day)-1]);
  }else if(e.target.dataset.week!==undefined){
    const group=days.filter(d=>weekOf(d)===Number(e.target.dataset.week));
    selectDay(group.find(d=>!completed.has(d.day))||group[0],false,false);
    $('#schedule').scrollIntoView();
  }else if(e.target.id==='view'||e.target.hasAttribute('data-all')){
    selectDay(active,!overview);
  }
});
$('#detail').onchange=e=>{
  if(e.target.id!=='day-check')return;
  if(e.target.checked)completed.add(active.day);
  else completed.delete(active.day);
  save('plan-days',[...completed]);
  progress();
  e.target.nextElementSibling.textContent=e.target.checked?'Day '+active.day+' complete':'Mark day complete';
  $('#week-days [aria-current]').outerHTML=dayButton(active);
};
window.addEventListener('popstate',loadPlan);
window.addEventListener('pageshow',e=>{if(e.persisted)loadPlan();});
window.addEventListener('beforeprint',()=>{$('#print-plan').innerHTML=allDays(true);});
$('#print').onclick=()=>window.print();
loadPlan();
