'use strict';
const attempts = read('history', []);
const presets = {full:'Full Mock',math:'Math Drill',cs:'CS & DSA Drill',reasoning:'Reasoning Drill'};
const clockText = s => String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const subjectAnswer = (q,answers) => answers[q.id]===q.answer?'Correct':Number.isInteger(answers[q.id])?'Wrong':'Skipped';
function memberPage() {
  main.innerHTML = `<section class="access">
    <span class="blue">Invite-Only Premium Access</span>
    <h1>Predicted Mocks, Personal CBT &amp; 2027 Tracker</h1>
    <p>This workspace is available to approved Future Iqra CUET-PG 2027 members. Sign in on the original site, or try a free mock test here.</p>
    <div class="row"><a href="${original}" class="btn primary" target="_blank" rel="noopener">Sign in at Future Iqra ↗</a>
    <a href="cbt.html?tab=mock" class="btn">Open Free NTA PYQ Mock Tests →</a></div>
  </section>`;
}
function pick(list, count) {
  const shuffled = [...list];
  count=Math.min(count,shuffled.length);
  for(let i=0; i<count; i++) {
    const j=i+Math.floor(Math.random()*(shuffled.length-i));
    [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
  }
  return shuffled.slice(0,count);
}
function createTest(mode) {
  if(paperKeys.includes(String(mode))) return paperQuestions(mode);
  const sample=(subject,n)=>pick(QUESTIONS.filter(q=>q.subject===subject),n);
  return mode==='full'?[...sample('math',20),...sample('cs',35),...sample('reasoning',20)]:sample(mode,25);
}
function previewTest(mode,planned) {
  if(nimcet)return previewNimcet(mode);
  const list=planned?planned.practice.map(id=>questions.get(id)):createTest(mode);
  const title=planned?'Day '+planned.day+' · '+planned.title:presets[mode] || paperInfo(mode).label;
  const minutes=list.length*1.2;
  const d=dialog(`<span class="blue">CUET-PG • SCQP09 practice test</span>
    <h2>${esc(title)}</h2>
    <p><b>${list.length} Questions • ${list.length*4} Marks • ${minutes} Minutes • +4 / -1</b></p>
    <p><b>Marking scheme</b> &nbsp; A correct answer earns 4 marks. An incorrect answer costs 1 mark. Unanswered questions score 0.</p>
    <p>Use the palette to move between questions. Answers marked for review also count when you submit. You can switch languages at any time.</p>
    <p>The timer starts when you begin. The test submits automatically when time runs out.</p>
    <label>Choose your default medium &nbsp; <select id="medium"><option value="en">English</option><option value="hi">हिंदी</option></select></label>
    <div class="row"><button class="btn" data-close>Cancel</button><button id="begin" class="btn primary">I am ready to begin →</button></div>`);
  $('#begin').onclick=()=>{
    const medium=$('#medium').value;
    d.close();
    runTest({title,planDay:planned?.day,ids:list.map(q=>q.id),start:Date.now(),duration:minutes*60,lang:medium,answers:{},flagged:[],index:0,visited:[]});
  };
}
function resultFor(a) {
  const list=a.ids.map(id=>questions.get(id));
  return {list,...score(list,a.answers)};
}
function dashboard() {
  const ongoing = read('current-test',null);
  if (ongoing && ongoing.start+ongoing.duration*1000<=Date.now()) {runTest(ongoing);return;}
  const rows=attempts.map((a,i)=>{
    const s=resultFor(a);
    return `<tr><th>${esc(a.title)}</th><td>${s.marks} / ${s.total}</td><td>${s.accuracy}%</td>
      <td>${clockText(a.elapsed)}</td><td>${new Date(a.start).toLocaleDateString()}</td>
      <td><button class="small-btn" data-review="${i}">View analysis</button></td></tr>`;
  }).join('');
  main.innerHTML = `${ongoing?`<div class="panel spread resume"><b>In progress · ${esc(ongoing.title)}</b><button class="btn primary" id="resume">Resume test →</button></div>`:''}
    ${nimcet?nimcetMocks():`<section class="mock-intro">
      <div class="blue">Official NTA SCQP09 Pattern • Free Practice</div>
      <h1>Full-Length CUET-PG MCA CBT Mock (75 Qs • 300 Marks)</h1>
      <p>20 Mathematics + 35 Computer Science &amp; IT + 20 Reasoning &amp; Aptitude • 90 Minutes • +4 / -1 • Free Switching • Bilingual EN/HI.</p>
      <div class="row">${Object.entries(presets).map(([id,name])=>`<button class="btn ${id==='full'?'primary':''}" data-test="${id}">${id==='full'?'Start 75-Q Full Mock →':name+' (25 Qs)'}</button>`).join('')}</div>
    </section>
    <section class="panel previous">
      <h2>Official Previous Year Papers (2022–2026)</h2>
      <p>Attempt authentic NTA papers in full CBT mode with instant scores and bilingual solutions.</p>
      <div class="mock-years">${paperKeys.map(key=>{
        const n=paperQuestions(key).length;
        const info=paperInfo(key);
        return `<div><div class="spread"><b>${esc(info.label)}</b><span class="blue">${n} Qs</span></div>
        <p>${n*4} Marks • ${n*1.2} Mins • +4 / -1 • EN/HI</p><button data-test="${esc(key)}" class="btn">Start ${esc(info.short)} CBT →</button></div>`;
      }).join('')}</div>
    </section>`}
    <section class="analytics panel">
      <div class="row spread"><h2>Performance Analytics &amp; Progress Graphs</h2><span class="badge amber">Saved in this browser</span></div>
      <p>Track accuracy, scores, and performance by subject across your practice tests.</p>
      ${attempts.length?graphs():'<div class="empty-history">Submit your first test to see your scores, accuracy, and topics to review.</div>'}
    </section>
    <section class="panel"><h2>Your Free Mock &amp; Year Paper History</h2>
      <div class="table-wrap"><table><thead><tr><th>Mock Test</th><th>Score</th><th>Accuracy</th><th>Time</th><th>Date</th><th>Actions</th></tr></thead>
      <tbody>${rows||'<tr><td colspan="6">No tests taken yet.</td></tr>'}</tbody></table></div>
    </section>`;
  if (ongoing) $('#resume').onclick=()=>runTest(ongoing);
  $$('[data-test]').forEach(btn=>btn.onclick=()=>{
    if (ongoing) {
      const d=dialog('<h2>Test in progress</h2><p>Resume and submit or exit your current test before beginning another one.</p><div class="row"><button class="btn" data-close>Close</button><button class="btn primary" id="continue">Resume test →</button></div>');
      $('#continue').onclick=()=>{d.close();runTest(ongoing);};
    } else previewTest(btn.dataset.test);
  });
  $$('[data-review]').forEach(btn=>btn.onclick=()=>analysis(attempts[btn.dataset.review]));
}
function graphs() {
  const last=attempts.slice(0,6).reverse();
  const bySubject=Object.keys(subjects).map(k=>{
    let right=0,done=0;
    for(const a of attempts) {
      const list=a.ids.map(id=>questions.get(id)).filter(q=>q.subject===k);
      const s=score(list,a.answers);right+=s.right;done+=s.right+s.wrong;
    }
    return done?bar(subjects[k],Math.round(100*right/done)):'';
  }).join('');
  function bar(name,pct) {
    return `<div class="spread"><span>${esc(name)}</span><div class="meter"><div style="width:${pct}%"></div></div><b>${pct}%</b></div>`;
  }
  return `<div class="graphs"><div><b>Recent accuracy</b>${last.map(a=>bar(a.title,resultFor(a).accuracy)).join('')}</div>
    <div><b>Accuracy by subject</b>${bySubject||'<p>No answers recorded yet.</p>'}</div></div>`;
}
function runTest(state) {
  document.body.classList.add('testing');
  const list=state.ids.map(id=>questions.get(id));
  const {answers,flagged,visited}=state;
  let fontSize=16, timer, over=false;
  const elapsed=()=>Math.floor((Date.now()-state.start)/1000);
  let section={first:0,end:list.length,until:state.duration};
  const allowed=i=>i>=section.first&&i<section.end;
  main.innerHTML=`<section class="exam">
    <div class="exam-head spread">
      <h2>${nimcet?'NIMCET CBT':'CUET-PG SCQP09 CBT'}</h2>
      <div class="row">
        <label ${nimcet?'hidden':''}>View in &nbsp;<select id="language"><option value="en">English</option><option value="hi">हिंदी</option></select></label>
        <button class="small-btn" id="smaller">A−</button><button class="small-btn" id="larger">A+</button>
        <button class="small-btn" id="open-palette">Palette ▸</button>
      </div>
      <div class="row"><strong id="time"></strong><button class="btn" id="exit">Exit</button><button class="btn primary" id="submit">Submit Exam</button></div>
    </div>
    <p class="rule">${nimcet?'Skipped questions score zero. Answers marked for review count.':'In case of any discrepancy or ambiguity in the Hindi translation, the English version prevails.'}</p>
    <div class="exam-grid">
      <div class="panel exam-question">
        <div id="active"></div>
        <div class="row exam-buttons">
          <button class="btn" id="flag">Mark for Review &amp; Next</button><button class="btn" id="clear">Clear Response</button>
          <button class="btn" id="back">« Back</button><button class="btn primary" id="next">Save &amp; Next »</button>
        </div>
      </div>
      <aside class="panel palette"><div class="spread"><h3>Question Palette</h3><button class="chip" id="close-palette">✕</button></div>
        <div id="counts"></div><div id="numbers"></div>
      </aside>
    </div></section>`;
  const active=$('#active'), palette=$('.palette');
  $('#language').value=state.lang;
  function refresh() {
    save('current-test',state);
    const s=score(list,answers);
    $('#counts').innerHTML=`<span>Answered ${s.right+s.wrong}</span><span>Unanswered ${s.skipped}</span><span>For review ${flagged.length}</span>`;
    $('#numbers').innerHTML=list.map((q,i)=>{
      const status=Number.isInteger(answers[q.id])?'answered':visited.includes(i)?'visited':'';
      return `<button data-num="${i}" ${allowed(i)?'':'disabled'} class="${status} ${flagged.includes(i)?'flagged':''}" aria-current="${state.index===i}">${i+1}</button>`;
    }).join('');
  }
  function display(index) {
    if(!allowed(index))return;
    state.index=index;
    if(!visited.includes(index)) visited.push(index);
    const q=list[index];
    active.innerHTML=`<div class="spread"><b>Question ${index+1} of ${list.length}</b><span class="badge">${esc(subjects[q.subject])} · ${markLabel(q)}</span></div>
      ${promptText(q,state.lang)}${choices(q,state.lang,answers[q.id])}`;
    $('#back').disabled=index===section.first;
    $('#next').textContent=index===list.length-1?'Save & Submit':index===section.end-1?'Review section ↺':'Save & Next »';
    $('#flag').textContent=flagged.includes(index)?'Unmark & Next':'Mark for Review & Next';
    palette.classList.remove('open');
    refresh();
    window.scrollTo(0,0);
  }
  active.onclick=e=>{
    const btn=e.target.closest('[data-choice]');
    if(!btn)return;
    answers[list[state.index].id]=Number(btn.dataset.choice);
    $$('.option',active).forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
    refresh();
  };
  $('#numbers').onclick=e=>{if(e.target.dataset.num!==undefined) display(Number(e.target.dataset.num));};
  $('#language').onchange=e=>{state.lang=e.target.value;display(state.index);};
  $('#smaller').onclick=()=>active.style.fontSize=(fontSize=Math.max(13,fontSize-1))+'px';
  $('#larger').onclick=()=>active.style.fontSize=(fontSize=Math.min(24,fontSize+1))+'px';
  $('#open-palette').onclick=()=>palette.classList.toggle('open');
  $('#close-palette').onclick=()=>palette.classList.remove('open');
  $('#clear').onclick=()=>{delete answers[list[state.index].id];display(state.index);};
  $('#back').onclick=()=>display(state.index-1);
  const advance=()=>display(state.index+1===section.end?section.first:state.index+1);
  $('#next').onclick=()=>state.index===list.length-1?confirmEnd(false):advance();
  $('#flag').onclick=()=>{
    const i=flagged.indexOf(state.index);
    if(i>=0) flagged.splice(i,1); else flagged.push(state.index);
    if(state.index===list.length-1)display(state.index);else advance();
  };
  function confirmEnd(exit) {
    const s=score(list,answers);
    dialog(`<h2>${exit?'Exit this exam?':'Submit your answers?'}</h2>
      <p>${exit?'This attempt will be discarded.':(s.right+s.wrong)+' answered, '+s.skipped+' unattempted, '+flagged.length+' marked for review. Answers marked for review will count.'}</p>
      <div class="row"><button class="btn" data-close>Keep working</button><button id="end" class="btn primary">${exit?'Discard attempt':'Submit Exam'}</button></div>`);
    $('#end').onclick=()=>finish(exit);
  }
  function finish(exit=false) {
    if(over)return;
    over=true; clearInterval(timer); $('dialog')?.close();
    document.body.classList.remove('testing');
    save('current-test',null);
    if(exit) return dashboard();
    state.elapsed=Math.min(state.duration,Math.round((Date.now()-state.start)/1000));
    attempts.unshift(state);save('history',attempts);
    analysis(state);
  }
  $('#exit').onclick=()=>confirmEnd(true);
  $('#submit').onclick=()=>confirmEnd(false);
  function tick() {
    const seconds=elapsed();
    if(seconds>=state.duration) {finish();return;}
    if(state.sections&&(!section.name||seconds>=section.until)){
      section=state.sections.find(s=>seconds<s.until);
      $('dialog')?.close();
      $('.rule').textContent=section.name+' · Questions '+(section.first+1)+'–'+section.end+' · Section time remaining';
      display(allowed(state.index)?state.index:section.first);
    }
    $('#time').textContent=clockText(section.until-seconds);
  }
  if(!state.sections)display(state.index);
  timer=setInterval(tick,500);
  tick();
}
function analysis(a) {
  const s=resultFor(a);
  const rows=[...grouped(s.list,'subject')].map(([id,list])=>{
    const r=score(list,a.answers);
    return `<tr><th>${esc(subjects[id])}</th><td>${r.right} / ${list.length}</td><td>${r.wrong}</td><td>${r.skipped}</td><td>${r.marks}</td><td>${r.accuracy}%</td></tr>`;
  }).join('');
  const weak=[...new Set(s.list.filter(q=>subjectAnswer(q,a.answers)==='Wrong').map(q=>q.topic))];
  main.innerHTML=`<section class="panel results">
    <div class="spread row"><h1>Test Analysis</h1><div class="row"><button class="btn" id="return">← Back to Mock Tests</button><button class="btn primary" id="print-result">Print / Save PDF</button></div></div>
    <p>${esc(a.title)} • ${clockText(a.elapsed)} • ${new Date(a.start).toLocaleString()}</p>
    ${a.planDay?`<a class="more" href="plan.html?day=${Number(a.planDay)}">← Return to Day ${Number(a.planDay)}</a>`:''}
    <div class="notice"><h2>${s.marks} / ${s.total} marks · ${s.accuracy}% accuracy</h2>
      ${s.right} correct · ${s.wrong} wrong · ${s.skipped} skipped</div>
    <div class="table-wrap"><table><thead><tr><th>Subject</th><th>Correct / total</th><th>Wrong</th><th>Skipped</th><th>Marks</th><th>Accuracy</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${weak.length?`<h3>Topics to review</h3><div class="row">${weak.map(t=>`<a class="chip" href="pyqs.html?year=all&topic=${encodeURIComponent(t)}">${esc(t)} →</a>`).join('')}</div>`:''}
  </section>
  <div class="panel spread row"><h2>Question-by-Question Review</h2>
    <div id="review-chips" class="chips">${chips({All:'All',Wrong:'Wrong',Skipped:'Skipped',Correct:'Correct'},'All','show')}</div>
    <select aria-label="Review language" id="review-lang">${Object.entries(languages).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></div>
  <div id="review"></div>`;
  if(nimcet)$('#review-lang').value='en';
  let show='All';
  function render() {
    const lang=$('#review-lang').value;
    $('#review').innerHTML=s.list.map((q,i)=>{
      const status=subjectAnswer(q,a.answers);
      if(show!=='All'&&status!==show)return '';
      return `<article class="question"><b>Q.${i+1} · ${esc(q.topic)}</b> <span class="badge ${status==='Correct'?'':'amber'}">${status}</span>
        ${promptText(q,lang)}${choices(q,lang,a.answers[q.id],true)}
        <details class="explain"><summary>Solution · ${letters[q.answer]}</summary>${explanation(q,lang)}</details></article>`;
    }).join('') || '<p class="notice">No questions in this group.</p>';
  }
  $('#review-chips').onclick=e=>{
    if(!e.target.dataset.show)return;
    show=e.target.dataset.show;
    $$('[data-show]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.show===show)));
    render();
  };
  $('#review-lang').onchange=render;
  $('#return').onclick=()=>{dashboard();window.scrollTo(0,0);};
  $('#print-result').onclick=()=>window.print();
  render();window.scrollTo(0,0);
}

if(tab==='books') bookStudio();
else if(tab==='mock'||nimcet) {
  dashboard();
  const planned=!nimcet&&CUET_PLAN.find(d=>d.timed&&d.day===Number(params.get('plan')));
  if(planned&&$('.mock-intro')){
    if($('#resume'))toast('Resume and finish the current test before starting another.');
    else previewTest(null,planned);
  }
}else memberPage();
