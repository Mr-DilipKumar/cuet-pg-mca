'use strict';
const year = Number(params.get('year'));
const paperParam = params.get('paper');
const activePaper = paperParam && paperKeys.includes(paperParam) ? paperParam : years.includes(year) ? String(year) : '';
const byRecent = [...QUESTIONS].sort((a,b)=>b.year-a.year || paperId(b).localeCompare(paperId(a)) || a.n-b.n);
const categories = {all:'All subjects',math:subjects.math,cs:subjects.cs,reasoning:'Reasoning & Aptitude'};
const paperFilter = key => paperMeta[key] ? {paper:key} : {year:key};
function link(filters) {
  return 'pyqs.html?' + esc(new URLSearchParams(filters).toString());
}
function archive() {
  main.innerHTML = intro('Previous year <span>papers</span>',`${QUESTIONS.length} questions across ${paperKeys.length} papers. Choose a paper or practise a specific topic.`,'syllabus.html','Open syllabus') +
    `<div class="years">${paperKeys.map(key=>{
      const n = paperQuestions(key).length;
      const info = paperInfo(key);
      return `<a class="panel year" href="${link(paperFilter(key))}">
        <span class="badge">${esc(info.badge)}</span>
        <strong>${esc(info.short)}</strong><span>${n} MCQs • ${4*n} marks</span><span class="practice">Practise →</span></a>`;
    }).join('')}</div>
    <section class="block">
      <div class="heading">
        <div class="eyebrow">Official NTA SCQP09 Family Tree Hierarchy</div>
        <h2>Topic-wise <span>PYQ Explorer</span></h2>
        <p>All ${QUESTIONS.length} CUET-PG MCA PYQs (2022–2026) arranged by Subject → Chapter → Topic. Choose a branch or topic to practise bilingual questions with solutions and shortcuts.</p>
      </div>
      <div class="spread explorer">
        <div class="chips">${chips(categories,'all','subject')}</div>
        <input id="find" type="search" aria-label="Search chapter or topic" placeholder="Search chapter or topic (auto-expands branches)">
      </div>
      <div id="tree"></div>
    </section>`;
  let active='all';
  const topics = units.map((item,idx)=>({...item,id:idx+1,qs:byRecent.filter(q=>q.unit===idx+1)}));
  function showTree() {
    const query = $('#find').value.toLowerCase().trim();
    const visible = topics.filter(t=>(active==='all'||active===t.subject) &&
      [t.topic,t.chapter,names[t.subject],...t.qs.map(q=>q.topic)].join(' ').toLowerCase().includes(query));
    const count = list => list.reduce((sum,t)=>sum+t.qs.length,0);
    const legacy = active==='all' ? byRecent.filter(q=>!q.unit &&
      [q.category,q.chapter,q.topic].join(' ').toLowerCase().includes(query)) : [];
    let html = [...grouped(visible,'subject')].map(([id,items])=>{
      const title = id==='reasoning'?'Reasoning, Aptitude & Science':subjects[id];
      return `<details class="branch" ${id!=='reasoning'||query||active!=='all'?'open':''}>
        <summary>${esc(title)} <span class="source-tag">(NTA SCQP09 Hierarchy)</span><small>${count(items)} PYQs • ${items.length} Topics</small></summary>
        <div class="branches">${[...grouped(items,'chapter')].map(([chapter,group])=>
          `<details ${query?'open':''}><summary><span class="badge">Stage ${group[0].stage}</span> ${esc(chapter)} <small>${count(group)} PYQs • ${group.length} topics</small></summary>
          ${group.map(t=>`<button data-unit="${t.id}" ${t.qs.length?'':'disabled'}>
            <span>#${t.id} &nbsp; ${esc(t.topic)}</span><small>${t.qs.length} PYQs ${t.qs.length?' · Practise →':''}</small>
          </button>`).join('')}</details>`).join('')}
        </div></details>`;
    }).join('');
    if(legacy.length) html+=`<details class="branch" ${query?'open':''}>
      <summary>Legacy Part-A Archive (2022–2023 General English &amp; GA) <small>${legacy.length} PYQs</small></summary>
      <div class="branches">${[...grouped(legacy,'chapter')].map(([chapter,qs])=>
        `<a href="${link({year:'all',subject:'other',chapter})}">${esc(chapter)} <small>${qs.length} PYQs</small></a>`).join('')}</div></details>`;
    $('#tree').innerHTML = html || '<p class="notice">No topics match this search.</p>';
  }
  $('#tree').onclick=e=>{
    const btn=e.target.closest('[data-unit]');
    if (btn) topicDialog(topics[Number(btn.dataset.unit)-1]);
  };
  $('#find').oninput = showTree;
  $('.explorer .chips').onclick = e=>{
    if (!e.target.dataset.subject) return;
    active = e.target.dataset.subject;
    $('.explorer .chips').innerHTML = chips(categories,active,'subject');
    showTree();
  };
  showTree();
}

function topicDialog(item) {
  const answers=read('answers',{});
  let lang=read('language','both');
  const panel=dialog(`<div class="topic-head spread">
    <div><h2>${esc(item.topic)}</h2><p>${esc(names[item.subject])} › ${esc(item.chapter)} • ${item.qs.length} PYQs (2022–2026)</p></div>
    <div class="row"><div class="row topic-lang"></div><button class="chip" aria-label="Close" data-close>×</button></div>
    </div><div class="topic-scroll"></div>`,'topic-dialog');
  function card(q,i) {
    const picked=answers[q.id];
    const done=Number.isInteger(picked);
    return `<article class="question" data-idx="${i}">
      <div class="spread"><span><b>Q${i+1}.</b> ${esc(names[q.subject])} • ${esc(item.chapter)}</span><span class="badge">CUET-PG ${esc(q.paper?paperInfo(q.paper).short:q.year)} • ${esc(q.level)}</span></div>
      ${promptText(q,lang)}${choices(q,lang,picked,done)}
      ${done?`<p class="feedback ${picked===q.answer?'correct':'incorrect'}">${picked===q.answer?'Correct! +4 marks':'Incorrect. −1 mark'}</p>
       <div class="explain">${explanation(q,lang)}</div><details class="explain"><summary>Shortcut</summary>${explanation(q,lang,'shortcuts')}</details>`:''}
      </article>`;
  }
  function render() {
    $('.topic-lang',panel).innerHTML=chips(languages,lang,'medium');
    $('.topic-scroll',panel).innerHTML=item.qs.map(card).join('');
  }
  panel.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.dataset.medium){lang=btn.dataset.medium;save('language',lang);render();}
    if(btn.dataset.choice!==undefined) {
      const el=btn.closest('[data-idx]');
      const i=Number(el.dataset.idx), q=item.qs[i];
      answers[q.id]=Number(btn.dataset.choice);
      save('answers',answers);
      el.outerHTML=card(q,i);
    }
  };
  render();
}
function practice() {
  const planned=CUET_PLAN.find(d=>d.day===Number(params.get('plan'))&&!d.timed);
  const base = planned ? planPractice(planned).map(id=>questions.get(id)) :
    activePaper ? paperQuestions(activePaper) : byRecent;
  const validSubjects = Object.keys(subjects).filter(id=>base.some(q=>q.subject===id));
  const inUrl = params.get('subject');
  let subject = validSubjects.find(id=>[id,names[id],subjects[id]].includes(inUrl)) || 'all';
  let chapter = params.get('chapter') || '', topic = params.get('topic') || '';
  let bookmarkedOnly = params.get('saved')==='1';
  let lang = read('language','both');
  const saved = new Set(read('bookmarks',[]));
  const answers = read('answers',{});
  let current = [];
  main.innerHTML = `<section class="solver">
    <div class="spread solver-bar">
      <div class="row">${planned?
        `<a class="small-btn" href="plan.html?day=${planned.day}">← Day ${planned.day} plan</a>${planned.syllabus?`<a class="small-btn" href="notes.html?day=${planned.day}">Read notes</a>`:''}<h2>${esc(planned.title)} · ${base.length} PYQs</h2>`:
        `<a class="small-btn" href="pyqs.html">← All papers</a><h2>CUET-PG ${activePaper?esc(paperInfo(activePaper).title):'Topic-wise'} Solved Paper • SCQP09</h2>`}</div>
      <div class="row paper-actions">
        <div class="row" id="languages"></div>
        <input id="search" type="search" placeholder="Search questions or topics" aria-label="Search questions or topics">
        <button class="small-btn" id="filters">${icon('filter')} Filter</button>
      </div>
    </div>
    <div class="row" id="subject-tabs"></div><div id="applied"></div>
    <div class="solver-layout"><section id="cards"></section><aside id="stats"></aside></div>
    ${planned?`<a class="btn primary" href="plan.html?day=${planned.day}">Return to Day ${planned.day} →</a>`:''}
    <div class="mobile-score spread"><span></span><button class="small-btn" id="jump">Score &amp; Jump ▲</button></div>
  </section>`;
  function stats() {
    const s=score(current,answers);
    $('.mobile-score span').textContent = 'Acc: '+s.accuracy+'% ('+s.right+'/'+(s.right+s.wrong)+')';
    $('#stats').innerHTML = `<div class="stat">
      <b>Session Accuracy</b><div class="percent">${s.accuracy}%</div>
      <p>Score for this set &nbsp; <b>${s.marks} / ${s.total}</b></p>
      <div class="meter"><div style="width:${s.accuracy}%"></div></div>
      <p class="spread">Correct: <b style="color:var(--green)">${s.right}</b></p>
      <p class="spread">Wrong: <b style="color:#be123c">${s.wrong}</b></p>
      <p class="spread">Unattempted: <b>${s.skipped}</b></p>
      <button class="small-btn reset">Reset Answers</button>
    </div><div class="stat"><b>Quick Paper Navigation</b><p>Jump directly to any past year:</p>
      <div class="row">${paperKeys.map(key=>`<a class="chip ${activePaper===key?'active':''}" href="${link(paperFilter(key))}">${esc(paperInfo(key).short)}</a>`).join('')}</div>
    </div>`;
  }
  function render() {
    const term = $('#search').value.trim().toLowerCase();
    current = base.filter(q => (subject==='all'||subject===q.subject) && (!chapter||q.chapter===chapter) &&
      (!topic||q.topic===topic) && (!bookmarkedOnly||saved.has(q.id)) &&
      (!term||[q.chapter,q.topic,q.text.en,q.text.hi,'Q.'+q.n].join(' ').toLowerCase().includes(term)));
    $('#subject-tabs').innerHTML = chips({all:'All Subjects',...Object.fromEntries(validSubjects.map(s=>[s,subjects[s]]))},subject,'subject');
    $('#languages').innerHTML = chips(languages,lang,'lang');
    const filterText = [chapter,topic,bookmarkedOnly?'Bookmarked':''].filter(Boolean).join(' › ');
    $('#applied').innerHTML = filterText?`<div class="spread panel"><span>${esc(filterText)}</span><button class="small-btn" id="clear">✕ Clear</button></div>`:'';
    $('#cards').innerHTML = current.map(q=>questionCard(q,lang,answers,saved)).join('') || '<p class="notice">No matching questions. Adjust your filters or search.</p>';
    stats();
  }
  function update() {
    const options=activePaper && paperMeta[activePaper] ? {paper:activePaper} : {year:activePaper||'all'};
    if(planned)options.plan=planned.day;
    if (subject!=='all') options.subject=names[subject];
    if (chapter) options.chapter=chapter;
    if (topic) options.topic=topic;
    if (bookmarkedOnly) options.saved='1';
    history.replaceState(null,'','?'+new URLSearchParams(options));
    render();
  }
  function filterDialog() {
    const el=dialog(`<h2>Filter questions</h2><div class="filter-fields">
      <label>Subject<select id="choose-subject"></select></label>
      <label>Chapter<select id="choose-chapter"></select></label>
      <label>Topic<select id="choose-topic"></select></label>
      <label><input type="checkbox" id="only-saved" ${bookmarkedOnly?'checked':''}> Bookmarked questions only</label></div>
      <div class="row"><button class="btn" data-close>Cancel</button><button class="btn primary" id="apply">Apply filters</button></div>`);
    const sub=$('#choose-subject'), ch=$('#choose-chapter'), tp=$('#choose-topic');
    const options=(list,selected,all) => `<option value="">All ${all}</option>` + list.map(x=>`<option ${x===selected?'selected':''}>${esc(x)}</option>`).join('');
    sub.innerHTML=options(validSubjects.map(id=>names[id]),names[subject],'subjects');
    const scoped=()=>base.filter(q=>!sub.value||names[q.subject]===sub.value);
    function topics(value) {
      tp.innerHTML=options([...grouped(scoped().filter(q=>!ch.value||q.chapter===ch.value),'topic').keys()].sort(),value,'topics');
    }
    function chapters(value) {
      ch.innerHTML=options([...grouped(scoped(),'chapter').keys()].sort(),value,'chapters');
      topics('');
    }
    chapters(chapter); topics(topic);
    sub.onchange=()=>chapters('');
    ch.onchange=()=>topics('');
    $('#apply').onclick=()=>{
      subject=validSubjects.find(id=>names[id]===sub.value)||'all';
      chapter=ch.value; topic=tp.value; bookmarkedOnly=$('#only-saved').checked;
      el.close(); update();
    };
  }

  $('#search').oninput = render;
  $('#filters').onclick = filterDialog;
  $('#jump').onclick = () => dialog('<div class="spread"><h2>Score &amp; papers</h2><button class="chip" data-close>✕</button></div>'+$('#stats').innerHTML);
  document.addEventListener('click',async e=>{
    const btn=e.target.closest('button');
    if (!btn) return;
    const data=btn.dataset;
    if (data.subject || btn.id==='clear') {
      subject=data.subject||'all'; chapter=''; topic=''; bookmarkedOnly=false; update();
    }
    if (data.lang) {lang=data.lang; save('language',lang); render();}
    if (btn.classList.contains('reset')) {
      btn.closest('dialog')?.close();
      const d=dialog(`<h2>Reset answers?</h2><p>This clears your answers for the ${current.length} questions in this set. Bookmarks will be kept.</p>
        <div class="row"><button class="btn" data-close>Cancel</button><button class="btn primary" id="confirm-reset">Reset Answers</button></div>`);
      $('#confirm-reset').onclick=()=>{for(const q of current) delete answers[q.id]; save('answers',answers); d.close();render();};
    }
    const card=btn.closest('.question');
    if (!card) return;
    const q=questions.get(card.dataset.id);
    if (data.section) {
      const opening=btn.getAttribute('aria-expanded')==='false';
      $$('[data-section]',card).forEach(b=>b.setAttribute('aria-expanded',String(opening&&b===btn)));
      $('.explain',card).hidden=!opening;
      $('.explain',card).innerHTML=opening?explanation(q,lang,data.section):'';
    } else if (data.choice!==undefined) {
      answers[q.id]=Number(data.choice); save('answers',answers);
      card.outerHTML=questionCard(q,lang,answers,saved,$('[aria-expanded=true]',card)?.dataset.section);
      stats();
    } else if (data.action==='bookmark') {
      if(saved.has(q.id)) saved.delete(q.id); else saved.add(q.id);
      save('bookmarks',[...saved]);
      btn.textContent=saved.has(q.id)?'★':'☆';
      btn.setAttribute('aria-pressed',String(saved.has(q.id)));
      if (bookmarkedOnly) render();
    } else if (data.action==='share') {
      const url = new URL('pyqs.html?'+(q.paper?'paper='+encodeURIComponent(q.paper):'year='+q.year)+'#q-'+q.id,location.href);
      if (url.protocol==='file:') url.href='https://futureiqra.in/courses/mca-entrance-exam/CUET-PG/pyqs.html?year='+q.year;
      try {await navigator.clipboard.writeText(url.href);toast('Copied question link');}
      catch {dialog(`<h2>Question link</h2><input type="search" readonly value="${esc(url.href)}"><div class="row"><button class="btn" data-close>Close</button></div>`);}
    }
  });
  render();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
if (activePaper||params.get('year')==='all') practice();
else archive();
