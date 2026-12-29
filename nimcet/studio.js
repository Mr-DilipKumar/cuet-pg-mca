'use strict';
function bookStudio(){
  const modes={bank:'Question Bank',formulas:'Formula Book',tricks:'Short Trick Book'};
  const banks={bank:QUESTIONS,formulas:FORMULAS,tricks:TRICKS};
  let mode=Object.hasOwn(modes,params.get('mode'))?params.get('mode'):'bank',list=[],photo='';
  const selectedYear=Number(params.get('year'));
  const yearOptions=defaultYear=>[...years].reverse().map(y=>
    `<option ${y===(years.includes(selectedYear)?selectedYear:defaultYear)?'selected':''}>${y}</option>`).join('');
  const field=id=>$('#'+id).value;
  const checked=id=>$('#'+id).checked;
  main.innerHTML=`<div id="studio">
    <div class="book-head"><span class="blue">NIMCET • Book Studio</span><h1>Build your revision book</h1>
    <p>Choose a collection and personalise the cover. Select A4 and Save as PDF in the print dialog.</p></div>
    <div class="book-grid">
      <section class="panel editor">
        <div class="chips" id="modes">${chips(modes,mode,'mode')}</div>
        <div class="fields bank-only">
          <label>From year<select id="from">${yearOptions(years.at(-1))}</select></label>
          <label>To year<select id="to">${yearOptions(years[0])}</select></label>
          <label>Syllabus<select id="scope"><option value="">All topics</option><option value="active">Current syllabus</option><option value="legacy">Legacy topics</option></select></label>
        </div>
        <div class="fields"><label>Subject<select id="subject"></select></label><label>Chapter<select id="chapter"></select></label></div>
        <div class="fields"><label>Topic<select id="topic"></select></label></div>
        <div class="fields">
          <label>Cover name<input type="text" class="field" placeholder="Your name (optional)" maxlength="60" id="name"></label>
          <label>Cover style<select id="style"><option value="double">Double border</option><option value="minimal">Minimal</option><option value="none">No cover</option></select></label>
        </div>
        <div class="fields bank-only">
          <label>Group by<select id="sort"><option value="year">Year</option><option value="chapter">Chapter</option><option value="topic">Topic</option></select></label>
          <label>Solutions<select id="lang"><option value="">Questions only</option><option value="en">English</option><option value="hi">Hinglish</option></select></label>
        </div>
        <label class="check bank-only"><input id="key" type="checkbox" checked> Include answer key at the end</label>
        <details class="layout-options"><summary>Customise print layout</summary>
          <div class="fields"><label>Text size<select id="density"><option value="regular">Regular</option><option value="compact">Compact</option><option value="large">Large</option></select></label>
          <label>Binding<select id="gutter"><option value="standard">Standard</option><option value="double">Double-sided</option><option value="narrow">Narrow margins</option></select></label></div>
          <div class="fields"><label>Cover photo (optional)<input class="field" type="file" id="photo" accept="image/png,image/jpeg,image/webp"></label></div>
          <label class="check"><input id="index" type="checkbox"> Include contents</label>
          <label class="check"><input id="watermark" type="checkbox"> Include logo watermark</label>
          <label class="check bank-only"><input id="merge" type="checkbox"> Combine identical questions and show all source years</label>
        </details>
        <p id="book-total" aria-live="polite"></p>
        <button id="generate" class="btn primary">Print / Save as PDF</button>
      </section>
      <aside class="panel preview"><h3>Live cover preview</h3><div id="live"></div><p>A4 · Black and white · Two columns</p></aside>
    </div></div><div id="print-content"></div>`;
  function refine(items,key){
    const select=$('#'+key),previous=select.value;
    const values=[...grouped(items,key).keys()];
    select.innerHTML='<option value="">All '+key+'s</option>'+values.map(v=>`<option value="${esc(v)}">${esc(key==='subject'?subjects[v]:v)}</option>`).join('');
    if(!values.includes(previous))return items;
    select.value=previous;
    return items.filter(v=>v[key]===previous);
  }
  function cover(){
    if(field('style')==='none')return '';
    const range=field('from')===field('to')?field('from'):field('from')+'–'+field('to');
    const title=mode==='bank'?range:'2027 Edition';
    return `<div class="cover ${field('style')}"><div class="cover-in">
      <div class="spread cover-top"><b>FUTURE IQRA</b><span>MCA ENTRANCE · NIMCET</span></div>
      <div class="cover-title">
        <span>${title}</span><h2>NIMCET<br>${modes[mode]}</h2>
        <p>${esc(field('topic')||field('chapter')||subjects[field('subject')]||'All subjects')}</p>
        <div class="cover-stats"><div><b>${list.length}</b>Entries</div><div><b>${grouped(list,'subject').size}</b>Subjects</div>
        <div><b>${grouped(list,'chapter').size}</b>Chapters</div><div><b>${grouped(list,'topic').size}</b>Topics</div></div>
        ${field('name').trim()||photo?`<div class="student">${photo?'<img alt="" src="'+esc(photo)+'">':''} Prepared for <b>${esc(field('name')||'NIMCET aspirant')}</b></div>`:''}
      </div>
      <div class="spread cover-foot"><span>Unofficial study copy</span><b>futureiqra.in</b></div>
    </div></div>`;
  }
  function preview(){
    $('#live').innerHTML=cover()||'<p class="notice">Cover page turned off</p>';
  }
  function update(){
    $$('.bank-only').forEach(el=>el.hidden=mode!=='bank');
    list=banks[mode];
    if(mode==='bank')list=list.filter(q=>q.year>=Number(field('from'))&&q.year<=Number(field('to'))&&
      (!field('scope')||Boolean(q.unit)===(field('scope')==='active')));
    for(const key of ['subject','chapter','topic'])list=refine(list,key);
    if(mode==='bank'&&checked('merge')){
      const seen=new Map();
      for(const q of list){
        const key=JSON.stringify([q.text.en,q.options,q.answer,q.diagram,q.table]);
        if(!seen.has(key))seen.set(key,{...q,sources:[]});
        seen.get(key).sources.push(q.year+' Q'+q.n);
      }
      list=[...seen.values()];
    }
    $('#book-total').textContent=list.length?list.length+' '+(mode==='bank'?'questions':mode)+' selected':'No matching entries. Change the filters.';
    $('#generate').disabled=!list.length;
    preview();
  }
  $('#modes').onclick=e=>{
    if(!e.target.dataset.mode)return;
    mode=e.target.dataset.mode;
    $('#modes').innerHTML=chips(modes,mode,'mode');
    $('#chapter').value=$('#topic').value='';
    update();
  };
  $('.editor').onchange=e=>{
    if(Number(field('from'))>Number(field('to'))){
      if(e.target.id==='from')$('#to').value=field('from');else $('#from').value=field('to');
    }
    if(e.target.id==='photo'){
      if(photo)URL.revokeObjectURL(photo);
      const file=e.target.files[0];
      photo=file&&['image/png','image/jpeg','image/webp'].includes(file.type)?URL.createObjectURL(file):'';
    }
    update();
  };
  $('#name').oninput=preview;
  function entry(v,n){
    if(mode==='bank'){
      const options=v.options.map((o,i)=>`<div><b>${letters[i]}.</b> ${translate(o,'en')}</div>`).join('');
      return `<article><b>${n}. [${v.sources?v.sources.join(', '):v.year+' Q'+v.n}]</b> ${esc(v.topic)}
        ${promptText(v,'en')}<div class="print-options grid">${options}</div>
        ${v.note?'<p>'+esc(v.note)+'</p>':''}${field('lang')?explanation(v,field('lang')):''}</article>`;
    }
    const lines=mode==='formulas'?[['Formula',v.formula],['When to use',v.when_to_use],['Tip',v.tip]]:
      [['Pattern',v.pattern],['Trick',v.trick],['Time saved',v.time_saved],['Caution',v.caution]];
    return `<article><b>${n}. ${formula(v.title)}</b>${lines.map(([k,text])=>text?'<p><b>'+k+'</b> · '+formula(text)+'</p>':'').join('')}</article>`;
  }
  const output=$('#print-content');
  function cleanup(){
    document.body.classList.remove('printing');
    output.replaceChildren();
  }
  window.addEventListener('afterprint',cleanup);
  $('#generate').onclick=async()=>{
    const button=$('#generate');
    $('.editor').inert=true;
    try{
      const pages=document.createElement('div');
      pages.className='book-pages '+field('density');
      const binding=field('gutter');
      const margin=binding==='narrow'?'7mm':binding==='double'?'12mm 9mm 12mm 16mm':'12mm';
      const reverse=binding==='double'?'@page:left{margin:12mm 16mm 12mm 9mm}':'';
      output.innerHTML='<style>@page{size:A4;margin:'+margin+'}'+reverse+'</style>'+cover()+
        (checked('watermark')?'<img alt="" class="watermark" src="../assets/logo.png">':'');
      output.append(pages);
      const withKey=mode==='bank'&&checked('key');
      const keys=[];
      let n=0;
      const groups=grouped(list,mode==='bank'?field('sort'):'chapter');
      if(checked('index')){
        let first=1;
        pages.innerHTML='<h2>Contents</h2>'+[...groups].map(([label,items])=>{
          const start=first;
          first+=items.length;
          return `<div class="spread"><span>${esc(label)}</span><b>${start}–${first-1}</b></div>`;
        }).join('');
      }
      for(const [label,items] of groups){
        pages.insertAdjacentHTML('beforeend','<h2>'+esc(label)+'</h2>');
        for(let i=0;i<items.length;i+=20){
          button.textContent='Preparing '+(n+1)+' of '+list.length+'…';
          await new Promise(resolve=>setTimeout(resolve,0));
          pages.insertAdjacentHTML('beforeend',items.slice(i,i+20).map(v=>{
            n++;
            if(withKey)keys.push('<span>'+n+'. '+letters[v.answer]+'</span>');
            return entry(v,n);
          }).join(''));
        }
      }
      if(withKey)output.insertAdjacentHTML('beforeend','<section class="book-keys"><h2>Answer key</h2><div class="keys">'+keys.join('')+'</div></section>');
      document.body.classList.add('printing');
      await Promise.all($$('img',output).map(img=>img.decode()));
      await document.fonts.ready;
      window.print();
    }catch{
      cleanup();toast('Could not prepare the book. Try one chapter or year at a time.');
    }finally{
      $('.editor').inert=false;
      button.textContent='Print / Save as PDF';
    }
  };
  update();
}
