'use strict';
const sections = [
  ['math','Mathematics','Mathematics',50,70,12],
  ['reasoning','Reasoning','Reasoning & Ability',40,30,6],
  ['cs','Computer','Computer Awareness',20,20,6],
  ['english','English','General English',10,20,4]
];
$('#breakdown').innerHTML=sections.map(([,name,,n,,mark])=>`<div>
  <div class="meter"><div style="width:${n*mark/6}%"></div></div>
  <div class="spread">${name}<strong>${n*mark}</strong></div></div>`).join('');
$('#subjects').innerHTML=sections.map(([id,,name,n,time,mark])=>`
  <a href="pyqs.html?year=all&subject=${id}">
    <div class="symbol">${icon(id)}</div><h3>${name}</h3><strong>${n*mark}</strong>
    <p>${n} Questions • ${time} min${time===20?' (shared)':''}</p>
    <span class="badge">Correct +${mark} · Wrong −${mark/4}</span>
  </a>`).join('');
const quick=[
  ['book','2026–27 Syllabus','Explore all 204 topics and open past questions.','syllabus.html'],
  ['english','PYQ Archive (2007–2026)','Solve 2,400 questions across 20 papers.','pyqs.html'],
  ['reasoning','Mock Test CBT Portal','Choose a full paper, subject, chapter or topic drill.','cbt.html?tab=mock'],
  ['check','2027 Study Tracker','Tick off topics and track progress in this browser.','study.html'],
  ['bolt','High-Yield Topics','See which topics accounted for the most marks.','topics.html'],
  ['book','Book & Formula Studio','Create a question bank, formula book or shortcut guide.','cbt.html?tab=books'],
  ['math','Rapid Formula Flashcards','Revise each subject with 48 two-sided cards.','#flashcards'],
  ['cs','Score Strategy','Set a target and try the score simulator.','#strategy'],
  ['cap','CUET-PG MCA','Switch to CUET-PG for papers, mock tests and study tools.','../index.html']
];
$('#quick').innerHTML=quick.map(([key,title,desc,url])=>`<a class="panel" href="${url}">
  <div class="symbol">${icon(key)}</div><div><h3>${title}</h3><p>${desc}</p></div></a>`).join('');
$('#priority').innerHTML=[...TOPICS].sort((a,b)=>b.rank-a.rank).slice(0,6).map((t,i)=>
  `<a href="pyqs.html?year=all&unit=${t.id}"><b>${i+1}. ${esc(t.label)}</b>
    <div>${esc(subjects[t.subject])} › ${esc(t.chapter)}</div>
    <span class="badge">${t.level}</span> ~${t.avg} marks/yr</a>`).join('');
const targets={700:[36,26,17,8],600:[30,23,14,7],500:[25,20,11,5]};
$('#sliders').innerHTML=sections.map(([id,,name,n,,mark],i)=>`
  <label><span class="spread">${name} (+${mark}) <b></b></span>
    <input type="range" aria-label="${name}" value="${[35,25,16,7][i]}" min="0" max="${n}" step="1"></label>`).join('');
function simulate(preset) {
  let score=0;
  $('#contribution').innerHTML=$$('#sliders input').map((slider,i)=>{
    if(preset)slider.value=targets[preset][i];
    const value=Number(slider.value)*sections[i][5];
    score+=value;
    $('b',slider.parentElement).textContent=slider.value+' / '+slider.max+' ('+value+' marks)';
    return `<span title="${sections[i][1]} ${value}" style="width:${value/10}%"></span>`;
  }).join('');
  $('#projected').textContent=score;
  $$('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===preset)));
}
$('#sliders').oninput=()=>simulate();
$$('[data-preset]').forEach(b=>b.onclick=()=>simulate(b.dataset.preset));
simulate();

const groups={all:'All Formulas',math:'Mathematics',reasoning:'Reasoning',cs:'Computer',english:'English'};
const cardsIn=group=>FLASHCARDS.filter(c=>group==='all'||c.subject===group);
$('#card-filter').innerHTML=chips(Object.fromEntries(Object.entries(groups).map(([key,name])=>
  [key,name+' ('+cardsIn(key).length+')'])),'all','cardgroup');
let deck=[...FLASHCARDS],at=0,back=false;
function showCard() {
  const card=deck[at];
  $('#flash').classList.toggle('flipped',back);
  $('#flash').innerHTML=`<span class="spread"><b>${esc(card.label)}</b><span>${back?'Answer & trick':'Concept'} · Flip ↻</span></span>
    <span class="flash-text">${formula(back?card.back:card.front)}</span><small>Future Iqra • NIMCET 2027</small>`;
  $('#position').textContent='Card '+(at+1)+' / '+deck.length;
}
function move(step) {
  back=false;
  at=(at+step+deck.length)%deck.length;
  showCard();
}
$('#card-filter').onclick=e=>{
  const key=e.target.dataset.cardgroup;
  if(!key)return;
  $$('[data-cardgroup]').forEach(b=>b.setAttribute('aria-pressed',String(b===e.target)));
  deck=cardsIn(key);at=0;move(0);
};
$('#flash').onclick=()=>{back=!back;showCard();};
$('#prev').onclick=()=>move(-1);
$('#next').onclick=()=>move(1);
$('#shuffle').onclick=()=>{
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];
  }
  at=0;move(0);
};
$('#download').onclick=async()=>{
  try {
    const canvas=await html2canvas($('#flash'),{scale:2,logging:false});
    const link=document.createElement('a');
    link.download='NIMCET-'+deck[at].subject+'-'+(at+1)+(back?'-answer':'')+'.png';
    link.href=canvas.toDataURL('image/png');link.click();
  } catch {toast('The card could not be exported.');}
};
$('#share').onclick=async()=>{
  const url=new URL('index.html?card='+(FLASHCARDS.indexOf(deck[at])+1)+'#flashcards',location.href).href;
  try{
    if(navigator.share)await navigator.share({title:deck[at].label,url});
    else {await navigator.clipboard.writeText(url);toast('Card link copied');}
  }catch(err){if(err.name!=='AbortError')toast('Could not share this card.');}
};
const requested=Number(params.get('card'))-1;
if(Number.isInteger(requested)&&deck[requested])at=requested;
showCard();
