'use strict';
const year=params.get('year');
const paper=year==='all'?QUESTIONS:QUESTIONS.filter(q=>q.year===Number(year));
const bookUrl=y=>'cbt.html?tab=books&year='+y;
function archive(){
  main.innerHTML=intro('NIMCET <span>past papers</span>','20 years of solved papers with English and Hinglish explanations.','cbt.html?tab=mock','Start a timed mock')+`
    <section class="panel row spread archive"><div><span class="badge">2007–2026</span>
      <h2>All 2,400 questions</h2><p>Filter by subject, chapter, topic or difficulty. Bookmark questions for revision.</p></div>
      <div class="row"><a class="btn" href="${bookUrl('all')}">Create PDF</a><a class="btn primary" href="?year=all">Practise all →</a></div>
    </section>
    <section class="years">${[...grouped(QUESTIONS,'year')].map(([y,list])=>`
      <article class="panel year"><strong>${y}</strong><span>${list.length} questions</span>
        <span>${list.filter(q=>q.unit).length} in current syllabus</span>
        <a class="practice" href="?year=${y}">Practise ${y} →</a>
        <div class="spread"><a href="${bookUrl(y)}">PDF book</a><a href="cbt.html?tab=mock&year=${y}">Timed test</a></div>
      </article>`).join('')}</section>`;
}
function practice(){
  const saved=new Set(read('bookmarks',[])), answers=read('answers',{});
  const unit=TOPICS.find(t=>t.id===params.get('unit'));
  const requested=unit?.label||params.get('topic');
  // A syllabus topic can span more than one original exam section.
  const match=paper.find(q=>unit?q.unit===unit.id:q.topic===requested);
  let subject=params.get('subject')||'all';
  if(!Object.hasOwn(subjects,subject))subject='all';
  let lang=read('language','en'), batch=0, list=[];
  const size=20, opened=new Map();
  main.innerHTML=`
    <div class="solver">
      <div class="solver-bar spread">
        <div class="row"><a class="small-btn" href="pyqs.html">← Papers</a><h2>NIMCET ${year==='all'?'2007–2026':Number(year)}</h2>
        <a class="small-btn" href="${bookUrl(year)}">Make PDF</a></div>
        <div id="languages" class="chips">${chips(languages,lang,'lang')}</div>
      </div>
      <div id="subject-tabs" class="chips">${chips({all:'All subjects',...subjects},subject,'subject')}</div>
      <div class="panel paper-actions">
        <input id="search" type="search" aria-label="Search questions" placeholder="Search questions…">
        <select id="chapter" aria-label="Chapter"></select><select id="topic" aria-label="Topic"></select>
        <select id="level" aria-label="Difficulty"><option value="">All difficulties</option><option>Easy</option><option>Medium</option><option>Hard</option></select>
        <select id="syllabus" aria-label="Syllabus"><option value="">All syllabi</option><option value="active">Current syllabus</option><option value="legacy">Legacy topics</option></select>
        <select id="type" aria-label="Question features"><option value="">All questions</option><option value="saved">Bookmarks</option><option value="diagram">Diagrams</option><option value="repeated">Repeated</option><option value="shortcuts">Short tricks</option><option value="note">Exam notes & errata</option></select>
        <button class="small-btn" id="clear-filters">Clear filters</button>
      </div>
      <div class="solver-layout"><section id="list"><div class="pager row spread"></div><div id="cards"></div><div class="pager row spread"></div></section>
        <aside id="stats"></aside></div>
      <div class="mobile-score spread"></div>
    </div>`;
  const bySubject=()=>paper.filter(q=>subject==='all'||q.subject===subject);
  function fill(key,items,value=''){
    const select=$('#'+key);
    select.innerHTML='<option value="">All '+key+'s</option>'+[...grouped(items,key).keys()].sort().map(k=>'<option>'+esc(k)+'</option>').join('');
    select.value=value;
  }
  function topics(value){fill('topic',bySubject().filter(q=>!$('#chapter').value||q.chapter===$('#chapter').value),value);}
  function chapters(q){fill('chapter',bySubject(),q?.chapter);topics(q?.topic);}
  function stats(){
    const s=score(list,answers);
    const done=s.right+s.wrong;
    const reset='<button class="small-btn reset" '+(done?'':'disabled')+'>Reset answers</button>';
    $('#stats').innerHTML=`<section class="stat"><h3>Live score</h3><p>Filtered questions</p>
      <div class="percent">${s.marks} <small>/ ${s.total}</small></div>
      <div class="meter"><div style="width:${100*done/(list.length||1)}%"></div></div>
      ${Object.entries({Attempted:done,Correct:s.right,Incorrect:s.wrong,Remaining:s.skipped,Accuracy:s.accuracy+'%'}).map(([k,v])=>`<div class="spread">${k}<b>${v}</b></div>`).join('')}
      ${reset}</section>`;
    $('.mobile-score').innerHTML=`<b>${s.marks} / ${s.total} marks</b> ${done} tried ${reset}`;
  }
  function card(q){return questionCard(q,lang,answers,saved,opened.get(q.id));}
  function draw(){
    batch=Math.min(batch,Math.max(0,Math.ceil(list.length/size)-1));
    const start=batch*size, visible=list.slice(start,start+size);
    const controls=`<b>${start+1}–${start+visible.length} of ${list.length}</b>
      <div class="row"><button class="small-btn" data-step="-1" ${batch?'':'disabled'}>← Prev</button>
        <button class="small-btn" data-step="1" ${start+size>=list.length?'disabled':''}>Next →</button></div>`;
    $$('.pager').forEach(el=>el.innerHTML=list.length?controls:'');
    $('#cards').innerHTML=visible.map(card).join('')||'<div class="notice">No questions match. Clear filters or choose another paper.</div>';
    stats();
  }
  function filter(target){
    const query=$('#search').value.toLowerCase().trim(), mode=$('#syllabus').value, type=$('#type').value;
    const keys=['chapter','topic','level'].map(k=>[k,$('#'+k).value]);
    list=bySubject().filter(q=>keys.every(([k,v])=>!v||q[k]===v)&&
      (!mode||Boolean(q.unit)===(mode==='active'))&&
      (!type||(type==='saved'?saved.has(q.id):type==='shortcuts'?q.shortcuts.length:q[type]))&&
      (!query||[q.text.en,q.topic,q.chapter,q.category,q.year,...q.options.map(o=>o.en)].join(' ').toLowerCase().includes(query)));
    batch=Math.max(0,Math.floor(list.findIndex(q=>q.id===target)/size));
    draw();
    if(target)document.getElementById('q-'+target)?.scrollIntoView();
  }
  function choose(key,value){
    $$('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
  }
  $('#subject-tabs').onclick=e=>{
    if(!e.target.dataset.subject)return;
    subject=e.target.dataset.subject;choose('subject',subject);chapters();filter();
  };
  $('#languages').onclick=e=>{
    if(!e.target.dataset.lang)return;
    lang=e.target.dataset.lang;save('language',lang);choose('lang',lang);draw();
  };
  $('#clear-filters').onclick=()=>{
    subject='all';choose('subject',subject);chapters();
    $$('.paper-actions input,.paper-actions select').forEach(el=>el.value='');
    filter();
  };
  $('.paper-actions').onchange=e=>{
    if(e.target.id==='chapter')topics();
    if(e.target.tagName==='SELECT')filter();
  };
  $('#search').oninput=()=>filter();
  main.onclick=async e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.step){batch+=Number(b.dataset.step);draw();$('#list').scrollIntoView();return;}
    if(b.matches('.reset')){
      const d=dialog(`<h2>Reset answers?</h2><p>Clear answers for the ${list.length} filtered questions? Your bookmarks and mock tests will stay saved.</p>
        <div class="row"><button class="btn" data-close>Cancel</button><button class="btn primary" id="reset-confirm">Reset answers</button></div>`);
      $('#reset-confirm').onclick=()=>{list.forEach(q=>delete answers[q.id]);save('answers',answers);opened.clear();d.close();draw();};
      return;
    }
    const article=b.closest('article');
    if(!article)return;
    const id=article.dataset.id,q=questions.get(id);
    const {action,section,choice}=b.dataset;
    if(action==='share'){
      const href=new URL('pyqs.html?year='+q.year+'#q-'+id,location.href).href;
      try{await navigator.clipboard.writeText(href);toast('Question link copied');}
      catch{dialog('<h2>Question link</h2><input readonly value="'+esc(href)+'"><button class="btn" data-close>Close</button>');}
      return;
    }
    if(action==='bookmark'){
      if(saved.has(id))saved.delete(id);else saved.add(id);
      save('bookmarks',[...saved]);
      if($('#type').value==='saved'){list=list.filter(q=>saved.has(q.id));draw();return;}
    }else if(section){
      if(opened.get(id)===section)opened.delete(id);else opened.set(id,section);
    }else if(choice!==undefined){
      answers[id]=Number(choice);save('answers',answers);stats();
    }
    article.outerHTML=card(q);
  };
  chapters(match);filter(location.hash.slice(3));
}
if(paper.length)practice();else archive();
