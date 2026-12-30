'use strict';
const years = [...new Set(QUESTIONS.map(q=>q.year))].sort((a,b)=>b-a);
const paperId = q => q.paper || String(q.year);
const paperMeta = {
  '2026-s1': {title:'2026 · Shift 1', short:'2026 S1', badge:'29 Mar · Shift 1', label:'CUET-PG 2026 (29 Mar Shift 1)'}
};
const paperKeys = [...new Set(QUESTIONS.map(paperId))].sort((a,b)=>{
  const ya = Number(a.slice(0,4)), yb = Number(b.slice(0,4));
  return yb - ya || b.localeCompare(a);
});
const paperQuestions = key => QUESTIONS.filter(q=>paperId(q)===String(key));
const paperInfo = key => paperMeta[key] || {
  title:String(key), short:String(key),
  badge:Number(key)===2026?'SCQP09 · Archive':Number(key)<2024?'Earlier format':'SCQP09',
  label:'CUET-PG '+key+' Paper'
};
const nimcetMarks = {math:12,reasoning:6,cs:6,english:4};
const marksFor = q => nimcet ? nimcetMarks[q.subject] : 4;
const markLabel = q => '+'+marksFor(q)+' / −'+marksFor(q)/4;
const questions = new Map(QUESTIONS.map(q => [q.id,q]));
// Year papers use their original labels. The topic explorer follows the study syllabus.
const units = nimcet ? TOPICS : SYLLABUS.flatMap(s => s.chapters.flatMap((chapter,stage) =>
  chapter.topics.map(topic => ({subject:s.id,stage:stage+1,chapter:chapter.title,topic,shared:chapter.shared}))));
QUESTIONS.forEach(q=>{
  const item=nimcet ? null : units[q.unit-1];
  q.studyChapter=item?.chapter || q.chapter;
  q.studyTopic=item?.topic || q.topic;
});
const letters = 'ABCD';
const names = nimcet ? subjects : {...subjects, reasoning:'Thinking, Reasoning & Aptitude'};
const languages = nimcet ? {hi:'Hinglish',en:'English'} : {both:'Bilingual', en:'English', hi:'हिन्दी'};
function grouped(items,key) {
  const map = new Map();
  for (const q of items) {
    const value = q[key];
    if (!map.has(value)) map.set(value, []);
    map.get(value).push(q);
  }
  return map;
}
function score(list, answers) {
  let right=0, wrong=0, total=0, marks=0;
  for(const q of list) {
    const max=marksFor(q);
    total+=max;
    if (answers[q.id]===q.answer) {right++;marks+=max;}
    else if (Number.isInteger(answers[q.id])) {wrong++;marks-=max/4;}
  }
  return {right,wrong,skipped:list.length-right-wrong,marks,total,
    accuracy:Math.round(100*right/(right+wrong||1))};
}
function translate(item,lang) {
  if (lang==='hi') return formula(item.hi||item.en);
  const showHindi = lang==='both' && item.hi && item.hi.trim()!==item.en.trim();
  return formula(item.en)+(showHindi?`<span class="hindi" lang="hi">${formula(item.hi)}</span>`:'');
}
function promptText(q,lang) {
  let body=translate(q.text,lang);
  if(q.table) {
    const rows=q.table.map(row=>'<tr>'+row.map(cell=>'<td>'+formula(cell)+'</td>').join('')+'</tr>');
    body=body.replace('[TABLE]',()=>'<table class="question-table">'+rows.join('')+'</table>');
  }
  return `<div class="prompt">${body}</div>`+
    (q.diagram?`<img class="diagram" alt="${esc(q.diagram)}" src="${nimcet?'':'assets/'}diagrams/${q.id}.svg">`:'');
}
function choices(q,lang,selected,graded=false) {
  return `<div class="options">${q.options.map((o,i) => {
    const chosen = selected===i;
    const style = graded ? (i===q.answer?'correct':chosen?'incorrect':'') : chosen?'selected':'';
    return `<button type="button" class="option ${style}" data-choice="${i}" aria-pressed="${chosen}" ${graded?'disabled':''}>
      <b>${letters[i]}</b><span>${translate(o,lang)}</span></button>`;
  }).join('')}</div>`;
}
function explanation(q,lang,mode='solutions') {
  if(mode==='answer')return `<b>Correct answer · ${letters[q.answer]}</b><p>${translate(q.options[q.answer],lang)}</p>`;
  if (mode==='syllabus') return `<h4>${esc(names[q.subject])} › ${esc(q.chapter)}</h4>
    <p>${esc(q.topic)}</p><a class="more" href="syllabus.html#subject-${q.subject}">Open syllabus →</a>`;
  const methods = q[mode].map(step=>`${step.method_name||step.trick_name?`<h4>${esc(step.method_name||step.trick_name)} ${esc(step.estimated_time)}</h4>`:''}<p>${translate(step,lang)}</p>`).join('');
  return `<b>Answer ${letters[q.answer]}</b>${methods || '<p>See the step-by-step solution.</p>'}`;
}
function questionCard(q,lang,answers,saved,open='') {
  const a = answers[q.id], done = Number.isInteger(a);
  const actions=nimcet ? {solutions:'Solution',...(q.shortcuts.length?{shortcuts:'Short Trick'}:{}),...(q.formulas.length?{formulas:'Formula'}:{}),answer:'Show Answer'} : {solutions:'Solution',shortcuts:'Shortcut',syllabus:'Syllabus'};
  const value=marksFor(q);
  return `<article class="question" data-id="${q.id}" id="q-${q.id}">
    <div class="tools row"><button data-action="share" title="Copy question link" aria-label="Copy question link">${icon('share')}</button>
    <button data-action="bookmark" aria-label="Bookmark question ${q.n}" aria-pressed="${saved.has(q.id)}">${saved.has(q.id)?'★':'☆'}</button></div>
    <div class="row meta"><b>Q.${q.n}</b><span>${esc(q.paper?paperInfo(q.paper).short:q.year)}</span><span>${esc(q.subject==='other'?q.category:names[q.subject])}</span>
      <span>${esc(q.chapter)}</span><span>${esc(q.topic)}</span><span>${markLabel(q)} Marks</span>
      ${nimcet?`<span>${esc(q.level)}</span>${q.unit?'':'<span>Legacy</span>'}${q.repeated?'<span>Repeated</span>':''}`:''}</div>
    ${promptText(q,lang)}
    ${q.note?`<p class="correction">${esc(q.note)}</p>`:''}
    ${choices(q,lang,a,done)}
    ${done?`<p role="status" class="feedback ${a===q.answer?'correct':'incorrect'}">${a===q.answer?'Correct! +'+value+' marks':'Incorrect. −'+value/4+' mark'+(value===4?'':'s')+'. The correct answer is '+letters[q.answer]+'.'}</p>`:''}
    <div class="row methods">${Object.entries(actions).map(([key,label])=>
      `<button data-section="${key}" aria-expanded="${key===open}">${label}</button>`).join('')}</div>
    <div class="explain" ${open?'':'hidden'}>${open?explanation(q,lang,open):''}</div>
  </article>`;
}
