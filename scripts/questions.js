'use strict';
const years = [2026,2025,2024,2023,2022];
const questions = new Map(QUESTIONS.map(q => [q.id,q]));
// Year papers use their original labels. The topic explorer follows the study syllabus.
const units = SYLLABUS.flatMap(s => s.chapters.flatMap((chapter,stage) =>
  chapter.topics.map(topic => ({subject:s.id,stage:stage+1,chapter:chapter.title,topic,shared:chapter.shared}))));
QUESTIONS.forEach(q=>{
  const item=units[q.unit-1];
  q.studyChapter=item?.chapter || q.chapter;
  q.studyTopic=item?.topic || q.topic;
});
const letters = 'ABCD';
const names = {...subjects, reasoning:'Thinking, Reasoning & Aptitude'};
const languages = {both:'Bilingual', en:'English', hi:'हिन्दी'};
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
  let right = 0, wrong = 0;
  for (const q of list) {
    if (answers[q.id] === q.answer) right++;
    else if (Number.isInteger(answers[q.id])) wrong++;
  }
  return {right, wrong, skipped:list.length-right-wrong, marks:right*4-wrong,
    accuracy:Math.round(100*right/(right+wrong||1)),total:list.length*4};
}
function formula(text) {
  return String(text || '').split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map((part,i) => {
    if (i%2===0 || !window.katex) return esc(part).replace(/\n/g,'<br>');
    const block = part.startsWith('$$');
    return katex.renderToString(part.slice(block?2:1,block?-2:-1),{
      displayMode:block,throwOnError:false,strict:'ignore',trust:false,output:'htmlAndMathml'
    });
  }).join('');
}
function translate(item,lang) {
  if (lang==='hi') return formula(item.hi||item.en);
  const showHindi = lang==='both' && item.hi && item.hi.trim()!==item.en.trim();
  return formula(item.en)+(showHindi?`<span class="hindi" lang="hi">${formula(item.hi)}</span>`:'');
}
function promptText(q,lang) {
  return `<div class="prompt">${translate(q.text,lang)}</div>`+
    (q.diagram?`<img class="diagram" alt="${esc(q.diagram)}" src="assets/diagrams/${q.id}.svg">`:'');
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
  if (mode==='syllabus') return `<h4>${esc(names[q.subject])} › ${esc(q.chapter)}</h4>
    <p>${esc(q.topic)}</p><a class="more" href="syllabus.html#subject-${q.subject}">Open syllabus →</a>`;
  const methods = q[mode].map(step=>`<h4>${esc(step.method_name||step.trick_name)} ${esc(step.estimated_time)}</h4><p>${translate(step,lang)}</p>`).join('');
  return `<b>Answer ${letters[q.answer]}</b>${methods || '<p>See the step-by-step solution.</p>'}`;
}
function questionCard(q,lang,answers,saved,open='') {
  const a = answers[q.id], done = Number.isInteger(a);
  return `<article class="question" data-id="${q.id}" id="q-${q.id}">
    <div class="tools row"><button data-action="share" title="Copy question link" aria-label="Copy question link">${icon('share')}</button>
    <button data-action="bookmark" aria-label="Bookmark question ${q.n}" aria-pressed="${saved.has(q.id)}">${saved.has(q.id)?'★':'☆'}</button></div>
    <div class="row meta"><b>Q.${q.n}</b><span>${q.year}</span><span>${esc(q.subject==='other'?q.category:names[q.subject])}</span>
      <span>${esc(q.chapter)}</span><span>${esc(q.topic)}</span><span>+4 / -1 Marks</span></div>
    ${promptText(q,lang)}
    ${q.note?`<p class="correction">${esc(q.note)}</p>`:''}
    ${choices(q,lang,a,done)}
    ${done?`<p role="status" class="feedback ${a===q.answer?'correct':'incorrect'}">${a===q.answer?'Correct! +4 marks':'Incorrect. −1 mark. The correct answer is '+letters[q.answer]+'.'}</p>`:''}
    <div class="row methods">${Object.entries({solutions:'Solution',shortcuts:'Shortcut',syllabus:'Syllabus'}).map(([key,label])=>
      `<button data-section="${key}" aria-expanded="${key===open}">${label}</button>`).join('')}</div>
    <div class="explain" ${open?'':'hidden'}>${open?explanation(q,lang,open):''}</div>
  </article>`;
}
