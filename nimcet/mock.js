'use strict';
const drillSettings={math:[30,45],reasoning:[25,30],cs:[20,20],english:[15,15]};
const fullPattern={math:50,reasoning:40,cs:20,english:10};
function nimcetMocks(){
  const active=TOPICS.filter(t=>t.count);
  const chapters=[...new Set(active.map(t=>t.chapter))];
  const done=new Set(read('topics',[]));
  const available=QUESTIONS.filter(q=>done.has(q.unit)).length;
  return `<section class="mock-intro">
    <span class="blue">NIMCET • Full-length CBT</span>
    <h1>120 questions in 120 minutes</h1>
    <p>Mathematics 70 min · Reasoning 30 min · Computer Awareness &amp; English 20 min</p>
    <p>Try a 1,000-mark mixed mock or select a previous paper. Older papers keep their original subject counts.</p>
    <div class="row"><select id="source" aria-label="Choose a paper">
      <option value="mixed">Mixed mock · prioritise unseen questions</option>
      ${years.map(y=>`<option value="${y}" ${Number(params.get('year'))===y?'selected':''}>NIMCET ${y} paper</option>`).join('')}
    </select><button class="btn primary" data-test="full">Start full mock →</button></div>
    </section>
    <section class="panel previous"><h2>Subject drills</h2>
      <div class="mock-years">${Object.entries(drillSettings).map(([id,[n,minutes]])=>`<div>
        <b>${esc(subjects[id])}</b><p>${n} questions · ${minutes} minutes · ${markLabel({subject:id})}</p>
        <button class="btn" data-test="${id}">Start ${id==='cs'?'computer':id} drill →</button></div>`).join('')}</div>
      <div class="drills">
        <div><h2>Chapter drill</h2><p>Up to 20 questions</p>
          <select id="drill-chapter" aria-label="Choose a chapter">${chapters.map(ch=>`<option>${esc(ch)}</option>`).join('')}</select>
          <button class="btn" data-test="chapter">Start chapter drill →</button></div>
        <div><h2>Topic drill</h2><p>Up to 15 questions</p>
          <select id="drill-unit" aria-label="Choose a topic">${active.map(t=>`<option value="${t.id}">${esc(t.label)} (${t.count})</option>`).join('')}</select>
          <button class="btn" data-test="unit">Start topic drill →</button></div>
      </div>
      <div class="row spread custom-drill" id="completed">
        <div><h2>Review completed topics</h2>
        <p>${available} questions from your <a href="study.html">study tracker</a>. Mark a topic complete to include its questions.</p></div>
        <div class="row"><select id="drill-completed" aria-label="Maximum number of questions">
        ${[10,20,30,50].map(n=>`<option value="${n}">Up to ${n} questions</option>`).join('')}</select>
        <button class="btn" data-test="completed" ${available?'':'disabled'}>Start review →</button></div>
      </div>
    </section>`;
}
function buildNimcetTest(mode,value,history,completed=[]){
  const seen=new Set(history.flatMap(a=>a.ids));
  const fresh=(pool,count)=>{
    const newItems=pick(pool.filter(q=>!seen.has(q.id)),count);
    return newItems.concat(pick(pool.filter(q=>seen.has(q.id)),count-newItems.length));
  };
  let list,title,minutes,sections;
  if(mode==='full'){
    const mixed=value==='mixed';
    const groups=Object.entries(fullPattern).map(([subject,n])=>{
      const pool=QUESTIONS.filter(q=>q.subject===subject&&(mixed?q.unit:q.year===Number(value)));
      return mixed?fresh(pool,n):pool;
    });
    list=groups.flat();
    title=mixed?'NIMCET mixed mock':'NIMCET '+value+' paper';
    minutes=120;
    const m=groups[0].length,r=m+groups[1].length;
    sections=[
      {name:'Mathematics',first:0,end:m,until:70*60},
      {name:'Analytical & LR',first:m,end:r,until:100*60},
      {name:'Computer Awareness & English',first:r,end:list.length,until:120*60}
    ];
  }else if(mode==='completed'){
    const done=new Set(completed);
    list=fresh(QUESTIONS.filter(q=>done.has(q.unit)),Number(value));
    title='Completed topics';
    minutes=Math.ceil(list.length*1.2);
  }else if(mode==='unit'||mode==='chapter'){
    const pool=QUESTIONS.filter(q=>q.unit&&q[mode]===value);
    list=fresh(pool,mode==='chapter'?20:15);
    title=mode==='chapter'?value:list[0].topic;
    minutes=Math.ceil(list.length*1.2);
  }else{
    const [count,time]=drillSettings[mode];
    list=fresh(QUESTIONS.filter(q=>q.unit&&q.subject===mode),count);
    minutes=time;title=subjects[mode]+' drill';
  }
  return {title,ids:list.map(q=>q.id),duration:minutes*60,sections};
}
function previewNimcet(mode){
  const value=mode==='full'?$('#source').value:$('#drill-'+mode)?.value;
  const test=buildNimcetTest(mode,value,attempts,read('topics',[]));
  if(!test.ids.length){toast('No questions available. Choose a topic with past questions.');return;}
  const list=test.ids.map(id=>questions.get(id));
  const d=dialog(`<span class="blue">NIMCET CBT instructions</span><h2>${esc(test.title)}</h2>
    <p><b>${list.length} questions · ${score(list,{}).total} marks · ${test.duration/60} minutes</b></p>
    <p>${[...grouped(list,'subject')].map(([id,qs])=>`${esc(subjects[id])} · ${qs.length} questions · ${markLabel(qs[0])}`).join('<br>')}</p>
    ${test.sections?'<p>Move freely within each timed section. Mathematics lasts 70 minutes, reasoning lasts 30 minutes and the final two subjects share 20 minutes. When time runs out, the section locks and the next one opens.</p>':''}
    <p>Skipped questions score zero. Answers marked for review count. The clock keeps running if you leave and the test ends automatically at the time limit.</p>
    <div class="row"><button class="btn" data-close>Cancel</button><button id="begin" class="btn primary">Begin test →</button></div>`);
  $('#begin').onclick=()=>{
    d.close();
    runTest({...test,start:Date.now(),lang:'en',answers:{},flagged:[],index:0,visited:[]});
  };
}
