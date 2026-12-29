'use strict';
const tracking = page === 'study';
const sections = tracking ? TRACKER : SYLLABUS;
const checked = new Set(read('topics', []));
const labels = tracking
  ? {all:'All Subjects',math:subjects.math,cs:subjects.cs,reasoning:subjects.reasoning,shared:'Shared foundations',exclusive:'CUET Deep-Dive'}
  : {all:'All topics', shared:'Shared with NIMCET', exclusive:'CUET-PG focus'};
const input = tracking ? 'Search chapters or topics' : 'Search topics, e.g. AVL, matrices, paging';
const heading = tracking
  ? intro('Study <span>tracker</span>', 'Tick each topic as you finish it. Your progress is saved in this browser.', 'pyqs.html', 'Browse PYQs')
  : intro('MCA <span>syllabus</span>', 'Select a topic to read its revision notes, try a worked example and practise related questions.', 'COURSE/course.html', 'Open study tracker');
let filter = 'all';
let syllabusId=0;

function chapterCard(ch) {
  const badge = `<span class="badge ${ch.shared?'':'amber'}">${esc(ch.badge)}</span>`;
  const name = `<h3>${esc(ch.title)}</h3>`;
  const kind = ch.shared ? 'shared' : 'exclusive';
  if (!tracking) return `<article class="chapter" data-kind="${kind}">
    <div class="spread">${name}${badge}</div>
    <div class="row topics">${ch.topics.map(t => `<a class="topic" href="notes.html?topic=${++syllabusId}" title="Read revision notes">${esc(t)}</a>`).join('')}</div>
  </article>`;
  return `<details class="chapter" data-kind="${kind}" open>
    <summary><span class="row"><strong>${esc(ch.title)}</strong>${badge}</span></summary>
    <div class="checklist topics">${ch.topics.map(t=>`<label class="topic">
      <input type="checkbox" value="${esc(t.id)}" ${checked.has(t.id)?'checked':''}>
      <span>${esc(t.label)}</span><small class="badge ${ch.shared?'':'amber'}">${esc(t.tag)}</small>
    </label>`).join('')}</div>
  </details>`;
}
main.innerHTML = heading + (tracking?'<section id="progress" class="panel" aria-live="polite"></section>':'') +
  `<div class="panel row controls"><input type="search" aria-label="Search ${tracking?'tracker':'syllabus'}" placeholder="${input}">
    <div class="chips">${chips(labels,filter,'mode')}</div></div>
  <p class="notice" role="status" hidden>No ${tracking?'matching ':''}topics found. Try a different search or filter.</p>
  ${sections.map(s => `<section class="subject" id="subject-${s.id}">
    <div class="spread subject-title">
      <div class="subject-name">${tracking?'':`<div class="symbol">${icon(s.id)}</div>`}
        <div><h2>${esc(s.title)}</h2>${s.caption?`<p>${esc(s.caption)}</p>`:''}</div>
      </div>
      <span class="badge ${s.id==='cs'?'amber':''}">${esc(s.badge)}</span>
    </div>
    ${s.chapters.map(chapterCard).join('')}
  </section>`).join('')}`;

function updateProgress() {
  function stats(root, title) {
    const total = $$('input[type=checkbox]',root).length;
    const count = $$('input:checked',root).length;
    const percent = Math.round(100*count/total);
    return `<div><div class="spread"><strong>${title}</strong><span>${count} / ${total}${root===main?' topics completed':''} (${percent}%)</span></div>
      <div class="meter"><div style="width:${percent}%"></div></div></div>`;
  }
  $('#progress').innerHTML = stats(main,'Overall progress') +
    `<div class="three">${sections.map(s => stats($('#subject-'+s.id),subjects[s.id])).join('')}</div>`;
}
function applyFilter() {
  const query = $('input[type=search]').value.trim().toLowerCase();
  const match = el => el.textContent.toLowerCase().includes(query);
  $$('[data-mode]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.mode===filter)));
  for (const section of $$('.subject')) {
    const wholeSubject = match($('h2',section));
    for (const ch of $$('.chapter',section)) {
      const titleMatch = wholeSubject || match($('h3,strong',ch));
      const allowed = ['all', section.id.slice(8), ch.dataset.kind].includes(filter);
      for (const t of $$('.topic',ch)) t.hidden = !(titleMatch || match(t));
      ch.hidden = !allowed || !$('.topic:not([hidden])',ch);
      if (tracking && query && !ch.hidden) ch.open = true;
    }
    section.hidden = !$('.chapter:not([hidden])',section);
  }
  $('.notice').hidden = !!$('.subject:not([hidden])');
}
$('input[type=search]').oninput = applyFilter;
$('.controls .chips').onclick = e => {
  if (!e.target.dataset.mode) return;
  filter = e.target.dataset.mode;
  applyFilter();
};
if (tracking) {
  updateProgress();
  main.onchange = e => {
    if (!e.target.matches('[type=checkbox]')) return;
    const {value,checked:done} = e.target;
    if (done) checked.add(value);
    else checked.delete(value);
    save('topics',[...checked]);
    updateProgress();
  };
}
