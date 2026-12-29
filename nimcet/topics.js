'use strict';
const tracking=page==='study';
const ranking=page==='yield';
const checked=new Set(read('topics',[]));
const titles={
  study:['2027 Study <span>tracker</span>','Check off a topic when you finish it. Progress is saved in this browser.','syllabus.html','View syllabus'],
  syllabus:['Revised <span>NIMCET</span> 2026–27 Syllabus','Explore 204 topics in study order. Select a question count to practise across 20 past papers.','study.html','Open study tracker'],
  yield:['High-yield <span>topics</span>','Compare 20 years of papers. Recent marks are the average per year from 2022 to 2026 using current question weights.','pyqs.html?year=all','Practise all papers']
};
const progress=(name,items)=>{
  const count=items.filter(t=>checked.has(t.id)).length;
  const pct=Math.round(100*count/items.length);
  return `<div><div class="spread"><b>${esc(name)}</b><span>${count} / ${items.length} (${pct}%)</span></div>
    <div class="meter"><div style="width:${pct}%"></div></div></div>`;
};
function renderProgress(){
  if(!tracking)return;
  $('#progress').innerHTML=progress('Overall progress',TOPICS)+`<div class="four">${Object.entries(subjects).map(([id,label])=>
    progress(label,TOPICS.filter(t=>t.subject===id))).join('')}</div>
    <a class="more" href="cbt.html?tab=mock#completed">Practise completed topics →</a>`;
}
const subjectLabels=Object.fromEntries(Object.entries(subjects).map(([k,v])=>[k,v+' ('+TOPICS.filter(t=>t.subject===k).length+')']));
const grouping=ranking?{rank:'Priority',avg:'Recent marks',count:'Question frequency'}:
  {all:'All topics',practice:'Has questions',new:'New in 2026',pending:'To study',done:'Completed'};
main.innerHTML=intro(...titles[page])+(tracking?'<section id="progress" class="panel" aria-live="polite"></section>':'')+`
  <div class="panel controls row">
    <div id="filters" class="chips">${chips({all:'All 4 subjects (204)',...subjectLabels},'all','subject')}</div>
    <input id="search" type="search" aria-label="Search the syllabus" placeholder="Search chapters or topics">
    <select aria-label="${ranking?'Rank by':'Filter topics'}" id="mode">${Object.entries(grouping).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
  </div><div id="results"></div>`;
let selected='all';
function topicRow(t,i){
  const label=`<span class="topic-label"><strong>${esc(t.label)}</strong><small>${esc(ranking?subjects[t.subject]+' › '+t.chapter:t.topic+' · '+t.stage)}${t.added?' · New in 2026':''}</small></span>`;
  const link=t.count?`<a class="badge" href="pyqs.html?year=all&unit=${t.id}">${t.count} PYQ${t.count===1?'':'s'} →</a>`:'<span class="badge amber">No past questions</span>';
  return `<div class="topic-row" id="${t.id}">
    <span class="step">#${ranking?i+1:t.step}</span>
    ${tracking?`<label><input type="checkbox" value="${t.id}" ${checked.has(t.id)?'checked':''}>${label}</label>`:label}
    ${ranking?`<div class="topic-score"><b>${t.avg} marks/yr</b><small>${esc(t.level)}</small></div>`:''}${link}
  </div>`;
}
function render() {
  const query=$('#search').value.trim().toLowerCase();
  const mode=$('#mode').value;
  const filtered=TOPICS.filter(t=>(selected==='all'||t.subject===selected)&&
    [t.label,t.chapter,t.topic,subjects[t.subject]].join(' ').toLowerCase().includes(query) &&
    (mode!=='pending'||!checked.has(t.id))&&(mode!=='done'||checked.has(t.id))&&
    (mode!=='new'||t.added)&&(mode!=='practice'||t.count));
  const content=$('#results');
  if(!filtered.length){content.innerHTML='<p class="notice">No topics match these filters.</p>';return;}
  if(ranking) {
    content.innerHTML=`<section class="panel"><div class="spread"><h2>Topic ranking</h2><span class="badge">${filtered.length} topics</span></div>
      ${filtered.sort((a,b)=>b[mode]-a[mode]).map(topicRow).join('')}</section>`;
    return;
  }
  content.innerHTML=Object.entries(subjects).map(([key,name])=>{
    const items=filtered.filter(t=>t.subject===key);
    if(!items.length)return '';
    const chapters=[...new Set(items.map(t=>t.chapter))];
    return `<section class="subject" id="subject-${key}">
      <div class="subject-name"><div class="symbol">${icon(key)}</div>
      <div><h2>${esc(name)}</h2><p>${items.length} topics · ${chapters.length} chapters</p></div></div>
      ${chapters.map(ch=>{
        const list=items.filter(t=>t.chapter===ch);
        return `<details class="chapter" open><summary><strong>${esc(ch)}</strong><span class="badge">${list.length} topics</span></summary>
          ${list.map(topicRow).join('')}</details>`;
      }).join('')}</section>`;
  }).join('');
}
$('#filters').onclick=e=>{
  if(!e.target.dataset.subject)return;
  selected=e.target.dataset.subject;
  $$('[data-subject]').forEach(b=>b.setAttribute('aria-pressed',String(e.target===b)));
  render();
};
$('#results').onchange=e=>{
  if(!e.target.matches('input[type=checkbox]'))return;
  const {value,checked:done}=e.target;
  if(done)checked.add(value);else checked.delete(value);
  save('topics',[...checked]);
  renderProgress();
  if(['done','pending'].includes($('#mode').value))render();
};
$('#search').oninput=render;
$('#mode').onchange=render;
renderProgress();
render();
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
