'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const main = $('#main');
const page = document.body.dataset.page;
const nimcet = document.body.dataset.exam === 'nimcet';
const root = nimcet ? '../' : '';
const exam = nimcet ? 'NIMCET' : 'CUET-PG';
const storagePrefix = nimcet ? 'nimcet:' : 'cuet:';
const params = new URLSearchParams(location.search);
const tab = page === 'cbt' ? (['tracker','personal','predicted','books'].includes(params.get('tab')) ? params.get('tab') : 'mock') : page;
const hub = 'https://futureiqra.in/courses/mca-entrance-exam/';
const original = nimcet ? hub + 'nimcet/' : hub + 'CUET-PG/cbt.html?tab=' + tab;
const subjects = nimcet ? {math:'Mathematics', reasoning:'Analytical & LR', cs:'Computer Awareness', english:'General English'} : {math:'Mathematics', cs:'Computer Science & IT', reasoning:'Thinking & Reasoning', other:'Legacy Part A'};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const icons = {
  cap:'<path d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5"/>',
  math:'<path stroke-width="2.5" d="M12 5v14M5 12h14"/>',
  cs:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  reasoning:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  english:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h7"/>',
  check:'<path d="M22 11a10 10 0 1 1-6-9M22 4L12 14l-3-3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>',
  bolt:'<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  filter:'<path d="M2 3h20l-8 10v8l-4-2v-6z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 11 6-4m-6 6 6 4"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2.2" aria-hidden="true">${icons[name]}</svg>`;
const intro = (title, desc, link, action) => `<div class="intro spread">
  <div><div class="eyebrow">${icon('cap')}${nimcet?'NIMCET MCA • 2027':'CUET-PG MCA • SCQP09'}</div><h1>${title}</h1><p class="subtitle">${desc}</p></div>
  <a class="btn primary" href="${link}">${action} →</a></div>`;
const chips = (labels, current, key) => Object.entries(labels).map(([id,label]) =>
  `<button class="chip" data-${key}="${esc(id)}" aria-pressed="${id === current}">${esc(label)}</button>`).join('');
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(storagePrefix + key, JSON.stringify(value)); }
  catch { toast('Browser storage is unavailable. Changes will last only for this session.'); }
}
function toast(text) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role','status');
  el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 3000);
}
function dialog(html, className = '') {
  const el = document.createElement('dialog');
  el.className = className;
  el.innerHTML = html;
  el.addEventListener('close', () => el.remove());
  el.addEventListener('click', e => { if (e.target.closest('[data-close]')) el.close(); });
  document.body.append(el);
  el.showModal();
  return el;
}
function formula(text) {
  // Some logic questions use a literal dollar sign as a relation symbol.
  const source=String(text || '').replace(/\\\$/g,'\uE000').replace(/\\\((.+?)\\\)/g,(_,math)=>'$'+math+'$');
  return source.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map((part,i) => {
    if (i%2===0 || !window.katex) return esc(part.replaceAll('\uE000','$')).replace(/\n/g,'<br>');
    const block = part.startsWith('$$');
    const math=part.slice(block?2:1,block?-2:-1).replaceAll('\uE000','\\$');
    return katex.renderToString(math,{
      displayMode:block,throwOnError:false,strict:'ignore',trust:false,output:'htmlAndMathml'
    });
  }).join('');
}
function buildNav() {
  const links = {
    home:[exam,'index.html'], syllabus:['Syllabus','syllabus.html'], papers:['PYQs','pyqs.html'],
    mock:['Mock Test','cbt.html?tab=mock'], personal:['Personal CBT','cbt.html?tab=personal'],
    tracker:['2027 Tracker','cbt.html?tab=tracker'], books:['Book Studio','cbt.html?tab=books'],
    study:['Study tracker',nimcet?'study.html':'COURSE/course.html'], yield:['High-yield','topics.html'],
    plan:['30-Day Plan','plan.html'], notes:['Notes','notes.html']
  };
  const visible = nimcet ? ['syllabus','papers','mock','study','books','yield'] :
    page === 'study' ? ['syllabus','plan','notes','papers','study'] :
    page === 'cbt' ? ['syllabus','plan','notes','papers','mock','books'] :
    ['syllabus','plan','notes','papers','mock','personal','tracker','books'];
  const nav = ids => ids.map(id => `<a class="navlink" href="${links[id][1]}" ${tab===id?'aria-current="page"':''}>${links[id][0]}</a>`).join('');
  const start = page === 'study' ? '<a class="start" href="pyqs.html?year=2026">Practice 2026 →</a>' :
    '<a class="start" href="cbt.html?tab=mock">Start Mock Test →</a>';
  const account = page === 'cbt' ? `<a class="account" href="${original}" target="_blank" rel="noopener" title="Opens the original Future Iqra website">Sign in at Future Iqra ↗</a>` : '';
  const trail = page === 'cbt' ? `<span>/</span><b>${visible.includes(tab)?links[tab][0]:'Invite-Only Access'}</b>` : '';
  const credit = location.hostname.endsWith('.github.io')
    ? `<a class="source-credit" href="${hub}${nimcet?'nimcet':'CUET-PG'}/" title="Unofficial study copy. Visit the original Future Iqra course.">Unofficial · Original course ↗</a>`
    : '';
  $('#header').innerHTML = `
    <div class="trail"><div class="wrap"><a href="https://futureiqra.in/">Home</a><span>/</span><a href="${hub}">MCA Entrance Hub</a><span>/</span><a href="index.html">${exam}</a>${trail}${credit}</div></div>
    <div class="wrap navbar">
      <a href="index.html" class="brand"><img src="${root}assets/logo.png" alt="" width="38" height="38"><span>Future Iqra</span></a>
      <nav class="exams" aria-label="Choose exam">
        <a href="${root}index.html" ${nimcet?'':'aria-current="true"'}>CUET-PG</a>
        <a href="${root}nimcet/index.html" ${nimcet?'aria-current="true"':''}>NIMCET</a>
      </nav>
      <div class="desktop"><nav aria-label="Main">${nav(visible)}</nav>${start}${account}</div>
      <button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="drawer">${icon('menu')}</button>
    </div>
    <nav id="drawer" aria-label="Mobile navigation" hidden>${nav(['home',...visible])}${start}${account}</nav>`;
  const menu = $('#menu'), drawer = $('#drawer');
  const toggle = open => { drawer.hidden = !open; menu.setAttribute('aria-expanded', String(open)); };
  menu.onclick = () => toggle(drawer.hidden);
  document.addEventListener('click', e => { if (!e.target.closest('#header')) toggle(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hidden) { toggle(false); menu.focus(); }
  });
  matchMedia('(min-width:1151px)').addEventListener('change', () => toggle(false));
  $('#footer').innerHTML = `<div class="wrap">
    <a href="https://futureiqra.in/">© Future Iqra</a><a href="syllabus.html">Syllabus</a>
    ${nimcet?'':'<a href="plan.html">30-Day Plan</a><a href="notes.html">Notes</a>'}<a href="${links.study[1]}">Tracker</a><a href="pyqs.html">Solved PYQs</a>
    <a href="${nimcet?'../index.html':'nimcet/index.html'}">${nimcet?'CUET-PG':'NIMCET'}</a><a href="${hub}jeca/index.html">WB JECA</a></div>`;
  $$('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });
}
buildNav();
