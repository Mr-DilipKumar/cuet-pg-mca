'use strict';

const topicList=SYLLABUS.flatMap(subject=>subject.chapters.flatMap(chapter=>
  chapter.topics.map(topic=>({subject:subject.id,chapter:chapter.title,topic}))));
const lessons=CUET_PLAN.filter(d=>d.syllabus).map(d=>({
  ...d,subject:topicList[d.syllabus[0]-1].subject
}));
const bookmarkIds=new Set(read('note-bookmarks',[]));
const personal=read('note-text',{});
const subjectNames={cs:'Computer Science',math:'Mathematics',reasoning:'Reasoning'};
const clean=text=>text.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const searchable=new Map();
for(const d of lessons){
  for(const id of d.syllabus){
    const t=topicList[id-1];
    searchable.set(id,clean([subjectNames[t.subject],t.chapter,t.topic,d.title,...CUET_NOTES[id]].join(' ')));
  }
}

const tabs={all:'All topics',...subjectNames,saved:'Bookmarks',mine:'My notes'};
let scope='all',selected=1,visible=[];
const padded=n=>String(n).padStart(2,'0');
const isPersonal=id=>Boolean(personal[id]?.trim());
const labelFor=d=>`Day ${d.day} · ${d.title}`;
function bookmarkIcon(id){
  return bookmarkIds.has(id)?'★':'☆';
}
function renderTable(id){
  if(!NOTE_TABLES[id])return '';
  const [caption,[headers,...rows]]=NOTE_TABLES[id];
  return `<div class="ref-table" tabindex="0" role="region" aria-label="${esc(caption)}"><table>
    <caption>${esc(caption)}</caption><thead><tr>${headers.map(value=>`<th scope="col">${formula(value)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([first,...values])=>`<tr><th scope="row">${formula(first)}</th>${values.map(value=>`<td>${formula(value)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}
function referenceLinks(d){
  const base=[
    ['NTA syllabus','https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2025/12/202512202087109989.pdf']
  ];
  if(d.subject==='cs'){
    if(d.syllabus.some(n=>n>=42&&n<=58))base.push(['Digital circuits','https://www.allaboutcircuits.com/textbook/digital/']);
    if(d.syllabus.some(n=>n>=59&&n<=74))base.push(['Operating Systems: Three Easy Pieces','https://pages.cs.wisc.edu/~remzi/OSTEP/']);
    if(d.day===5)base.push(['Deadlock examples','https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/7_Deadlocks.html']);
    if(d.syllabus.some(n=>n>=75))base.push(['Algorithms, 4th edition','https://algs4.cs.princeton.edu/']);
  }
  if(d.subject==='math'){
    const id=d.syllabus[0];
    base.push(id>=35?['OpenStax Statistics','https://openstax.org/details/books/introductory-statistics-2e']:
      id>=25?['OpenStax Calculus','https://openstax.org/details/books/calculus-volume-1']:
      ['OpenStax Precalculus','https://openstax.org/details/books/precalculus-2e']);
  }
  return '<div class="refs row"><b>Further reading</b>'+base.map(([text,href])=>`<a target="_blank" rel="noopener" href="${href}">${esc(text)} ↗</a>`).join('')+'</div>';
}
function topicCard(id,index,printing=false){
  const [title,concept,rule,prompt,solution,tip]=CUET_NOTES[id];
  return `<article class="note" id="${printing?'paper':'topic'}-${id}" tabindex="-1">
    <div class="spread note-title">
      <h3><span>${padded(index+1)}</span>${esc(title)}</h3>
      ${printing?'':`<button class="bookmark" data-save="${id}" aria-pressed="${bookmarkIds.has(id)}" aria-label="Bookmark ${esc(title)}" title="Bookmark this topic">${bookmarkIcon(id)}</button>`}
    </div>
    <p class="concept">${formula(concept)}</p>
    <div class="key-rule">${formula(rule)}</div>
    ${id===71?'':renderTable(id)}
    <div class="example"><h4>Try it</h4><p>${formula(prompt)}</p>
      ${printing?`<p class="solution"><b>Solution</b> · ${formula(solution)}</p>`:
        `<details><summary>Show working</summary><p class="solution">${formula(solution)}</p>${id===71?renderTable(id):''}</details>`}
      ${id===71&&printing?renderTable(id):''}
    </div>
    <p class="tip"><b>Exam tip</b> ${formula(tip)}</p>
    ${printing?'':`<details class="personal"><summary>${isPersonal(id)?'Edit my note':'+ Write a note'}</summary>
      <textarea rows="3" maxlength="4000" data-personal="${id}" aria-label="My note on ${esc(title)}" placeholder="Add your own example or a reminder…">${esc(personal[id])}</textarea>
      <small>Stored in this browser only. Personal text stays out of the printed notes.</small></details>`}
  </article>`;
}
main.innerHTML=`<section id="library">
  <div class="spread notes-intro">
    <div><div class="eyebrow">${icon('book')} CUET-PG MCA • SCQP09</div>
      <h1>Revision <span>notes</span></h1>
      <p>${topicList.length} topics across ${lessons.length} lessons, in the order of your <a href="plan.html">30-day plan</a>.</p>
    </div>
    <button class="btn" id="print-notes">Print / Save PDF</button>
  </div>
  <div class="spread filters">
    <div class="chips" id="note-tabs"></div>
    <input id="query" type="search" aria-label="Search revision notes" placeholder="Search paging, Bayes, AVL…">
  </div>
  <div class="notes-layout">
    <aside class="panel" id="lesson-menu">
      <div class="spread"><h2>Lessons</h2><span id="match-count" aria-live="polite"></span></div>
      <nav id="lesson-links" aria-label="Select lesson"></nav>
      <select id="lesson-picker" aria-label="Choose a lesson"></select>
    </aside>
    <section id="reader" tabindex="-1"></section>
  </div>
</section><div id="printed"></div>`;
function counts(){
  const total=Object.keys(personal).filter(isPersonal).length;
  return {...tabs,saved:'Bookmarks ('+bookmarkIds.size+')',mine:'My notes ('+total+')'};
}
function filters(){
  $('#note-tabs').innerHTML=chips(counts(),scope,'filter');
}
function matches(){
  const query=clean($('#query').value).split(' ');
  return lessons.filter(d=>!subjectNames[scope]||d.subject===scope).map(d=>({
    ...d,ids:d.syllabus.filter(id=>{
      if(scope==='saved'&&!bookmarkIds.has(id))return false;
      if(scope==='mine'&&!isPersonal(id))return false;
      const text=searchable.get(id)+' '+clean(personal[id]||'');
      return query.every(word=>text.includes(word));
    })
  })).filter(d=>d.ids.length);
}
function currentURL(day,topic){
  const query=new URLSearchParams();
  if(topic)query.set('topic',topic);
  else if(day)query.set('day',day);
  if(scope!=='all')query.set('filter',scope);
  // Keep search text, which may include personal reminders, out of HTTP requests.
  const search=$('#query').value.trim();
  return 'notes.html'+(query.size?'?'+query:'')+(search?'#'+new URLSearchParams({q:search}):'');
}
function refreshMenu(){
  const total=visible.reduce((n,d)=>n+d.ids.length,0);
  $('#match-count').textContent=total+' topic'+(total===1?'':'s');
  $('#lesson-picker').innerHTML=visible.map(d=>`<option value="${d.day}" ${d.day===selected?'selected':''}>${esc(labelFor(d))} (${d.ids.length})</option>`).join('');
  $('#lesson-picker').disabled=!total;
  $('#lesson-links').innerHTML=visible.map(d=>`
    <a href="${esc(currentURL(d.day))}" class="lesson-link ${d.subject}" data-lesson="${d.day}" ${d.day===selected?'aria-current="page"':''}>
      <span class="day-num">${padded(d.day)}</span><span><b>${esc(d.title)}</b>
      <small>${subjectNames[d.subject]} · ${d.ids.length} topic${d.ids.length>1?'s':''}</small></span>
    </a>`).join('');
  const nav=$('#lesson-links'),active=$('[aria-current]',nav);
  if(active&&(active.offsetTop<nav.scrollTop||active.offsetTop+active.offsetHeight>nav.scrollTop+nav.clientHeight)){
    nav.scrollTop=active.offsetTop-10;
  }
}
function reader(){
  const index=visible.findIndex(d=>d.day===selected);
  const d=visible[index];
  if(!d){
    const message=$('#query').value?'No topics match this search.':scope==='saved'?'Use the star on a topic to bookmark it for revision.':'Use “Write a note” on a topic to add a reminder here.';
    $('#reader').innerHTML=`<div class="panel no-results"><h2>No topics to show</h2><p>${message}</p><button class="btn" data-reset>Show all topics</button></div>`;
    return;
  }
  const link=(d,text)=>d?`<a class="btn" data-lesson="${d.day}" href="${esc(currentURL(d.day))}">${text}</a>`:'';
  const filtered=d.ids.length!==d.syllabus.length;
  $('#reader').innerHTML=`<div class="panel reading">
    <div class="spread reading-head"><div>
      <div class="row"><a class="badge" href="plan.html?day=${d.day}">Day ${padded(d.day)} plan ↗</a><small>${esc(subjects[d.subject])}</small></div>
      <h2>${esc(d.title)}</h2></div>
      <a class="btn primary" href="pyqs.html?year=all&amp;plan=${d.day}">Practise ${d.practice.length} PYQs →</a>
    </div>
    <div class="row note-jumps">${d.ids.map(id=>`<a href="${esc(currentURL(d.day,id))}" data-topic="${id}">${esc(CUET_NOTES[id][0])}</a>`).join('')}
      ${filtered?`<button class="chip" data-reset>Show full lesson</button>`:''}</div>
    ${d.ids.map((id,i)=>topicCard(id,i)).join('')}
    ${referenceLinks(d)}
    <div class="spread bottom-links">
      ${link(visible[index-1],'← Previous')}<a href="plan.html?day=${d.day}">Day ${d.day} plan</a>${link(visible[index+1],'Next lesson →')}
    </div></div>`;
  if(scope==='mine')$$('.personal').forEach(el=>el.open=true);
}
function render(preferred){
  visible=matches();
  selected=visible.find(d=>d.day===preferred)?.day||visible[0]?.day||0;
  filters();
  refreshMenu();
  reader();
}
function moveTo(el){
  el?.focus({preventScroll:true});
  el?.scrollIntoView({block:'start'});
}
function choose(day,topic){
  selected=day;
  history.pushState(null,'',currentURL(day,topic));
  if(!topic){refreshMenu();reader();}
  moveTo(topic?$('#topic-'+topic):$('#reader'));
}
function filter(scopeKey,day){
  scope=scopeKey;
  render(day);
  history.replaceState(null,'',currentURL(selected));
}
function loadNotes(){
  const url=new URLSearchParams(location.search);
  scope=Object.hasOwn(tabs,url.get('filter'))?url.get('filter'):'all';
  $('#query').value=new URLSearchParams(location.hash.slice(1)).get('q')||'';
  const topic=Number(url.get('topic'));
  const day=lessons.find(d=>d.syllabus.includes(topic))?.day||Number(url.get('day'));
  render(day);
  if(topic)moveTo($('#topic-'+topic));
}

$('#query').oninput=()=>filter(scope,selected);
$('#lesson-picker').onchange=e=>choose(Number(e.target.value));
$('#reader').oninput=e=>{
  const id=e.target.dataset.personal;
  if(!id)return;
  if(e.target.value.trim())personal[id]=e.target.value;
  else delete personal[id];
  save('note-text',personal);
  $('summary',e.target.closest('details')).textContent=isPersonal(id)?'Edit my note':'+ Write a note';
  $('[data-filter="mine"]').textContent=counts().mine;
};
$('#reader').addEventListener('toggle',e=>{
  if(e.target.classList.contains('personal')&&!e.target.open&&scope==='mine'){
    const id=$('textarea',e.target).dataset.personal;
    if(!isPersonal(id))render(selected);
  }
  if(e.target.matches('.example details'))$('summary',e.target).textContent=e.target.open?'Hide working':'Show working';
},true);
main.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const el=e.target.closest('a,button');
  if(!el)return;
  const data=el.dataset;
  if(data.lesson||data.topic){
    e.preventDefault();
    choose(Number(data.lesson)||selected,Number(data.topic));
  }else if(data.filter){
    filter(data.filter,selected);
  }else if(el.hasAttribute('data-reset')){
    $('#query').value='';
    filter('all',selected);
  }else if(data.save){
    const id=Number(data.save);
    if(bookmarkIds.has(id))bookmarkIds.delete(id);
    else bookmarkIds.add(id);
    save('note-bookmarks',[...bookmarkIds]);
    el.textContent=bookmarkIcon(id);
    el.setAttribute('aria-pressed',String(bookmarkIds.has(id)));
    $('[data-filter="saved"]').textContent=counts().saved;
    if(scope==='saved')render(selected);
  }
});

function preparePrint(list){
  $('#printed').innerHTML=list.map(d=>`<section class="print-lesson">
    <div class="spread"><b>CUET-PG MCA · SCQP09</b><span>Day ${d.day} · ${esc(subjects[d.subject])}</span></div>
    <h2>${esc(d.title)}</h2>${d.ids.map((id,i)=>topicCard(id,i,true)).join('')}
    </section>`).join('');
}
$('#print-notes').onclick=()=>{
  const group=visible.find(d=>d.day===selected);
  const options={
    lesson:[group?'Current lesson · '+group.syllabus.length+' topics':'Current lesson',group?[{...group,ids:group.syllabus}]:[]],
    filtered:['Matching topics · '+visible.reduce((s,d)=>s+d.ids.length,0),visible],
    all:['All '+topicList.length+' topics',lessons.map(d=>({...d,ids:d.syllabus}))]
  };
  const d=dialog(`<h2>Print revision notes</h2>
    <p>Includes the worked answers. Your personal text stays in this browser.</p>
    <div class="print-options">${Object.entries(options).filter(([key,[,list]])=>list.length&&(key!=='filtered'||scope!=='all'||$('#query').value)).map(([key,[text]])=>
      `<button class="btn" data-print="${key}">${text}</button>`).join('')}</div>
    <div class="row"><button class="btn" data-close>Cancel</button></div>`);
  d.onclick=async e=>{
    if(!e.target.dataset.print)return;
    const printSelection=options[e.target.dataset.print][1];
    d.close();
    preparePrint(printSelection);
    await document.fonts.ready;
    window.print();
  };
};
window.addEventListener('beforeprint',()=>{
  if(!$('#printed').children.length)preparePrint(visible.length?visible:lessons.map(d=>({...d,ids:d.syllabus})));
});
window.addEventListener('afterprint',()=>$('#printed').replaceChildren());
window.addEventListener('popstate',loadNotes);
loadNotes();
