'use strict';
function bookStudio() {
  const modes={bank:'Question Bank',solved:'Solved PYQ Book',guide:'Formula & Concept Guide'};
  const listOptions=items=>Object.entries(items).map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('');
  const select=(id,label,items={})=>`<label>${label}<select id="${id}">${listOptions(items)}</select></label>`;
  const checks=[
    ['cover','Include Branded Single-Page Cover Page','A4 frame with Future Iqra branding and student details.'],
    ['index','Include Compact Index / Table of Contents','List every section with question ranges and counts.'],
    ['key','Include Section-Wise Compact Answer Key','Print the answers at the end.'],
    ['merge','Merge Repeated PYQs','Combine questions with matching text and options.'],
    ['tags','Show Year & Topic Tag on Each Question','Include the year and topic beside each question.'],
    ['watermark','Include Centered Future Iqra Logo Watermark','Add a faint black-and-white logo to the printed pages.']
  ];
  let mode='bank', list=[], photo='';
  main.innerHTML=`<div id="studio">
    <div class="book-head"><h2>Printable Book Studio (Minimum-Page B&amp;W Ink-Saver)</h2>
      <p>Create a two-column A4 question bank, solved paper collection, or revision guide with a custom cover.</p>
      <button id="omr" class="btn">Print 75-Q NTA OMR Sheet</button>
    </div>
    <div class="book-grid">
      <div class="panel editor">
        <div id="modes" class="chips">${chips(modes,mode,'mode')}</div>
        <div class="fields">${select('from','From Year')}${select('to','To Year')}</div>
        <div class="fields">
          ${select('sort','Arrange Questions By',{chapter:'Chapter-Wise (Recommended)',year:'Year-Wise (2026 → 2022)',topic:'Subject & Topic-Wise'})}
          ${select('scope','Syllabus Scope',{active:'2027 Active SCQP09 Only',all:'All PYQs (Include Legacy Part-A)'})}
        </div>
        <div class="fields">
          ${select('subject','Subject')}${select('chapter','Chapter')}${select('topic','Topic')}
        </div>
        <div class="fields">
          ${select('lang','Print Language Medium',{both:'Bilingual (English + हिंदी)',en:'English Only',hi:'हिंदी Only'})}
          ${select('packing','Options Packing (Page Saver)',{grid:'Auto-Smart Grid (1-line / 2×2)',stack:'Stacked List (1 Option Per Line)'})}
        </div>
        <div class="fields">
          <label>Student Name (on Cover)<input class="field" id="student" maxlength="60" placeholder="e.g., Dilshan Alam"></label>
          <label>Custom Subtitle (Optional)<input class="field" id="subtitle" maxlength="100" placeholder="Auto-filled from selected scope"></label>
        </div>
        <div class="fields">
          ${select('border','Cover Border Style',{classic:'Classic Academic Frame',double:'Double-Rule Exam Edition',minimal:'Minimalist Thin Line'})}
          <label>Student Photo (on Cover)<input class="field" id="photo" type="file" accept="image/png,image/jpeg,image/webp"></label>
        </div>
        ${checks.map(([id,title,detail])=>`<label class="check"><input id="${id}" type="checkbox" ${id==='watermark'?'':'checked'}>
          <span><b>${title}</b><small>${detail}</small></span></label>`).join('')}
        <div class="fields">
          ${select('density','Page Density & Typography',{compact:'Ultra-Compact (8.4pt)',regular:'Standard Print (9.2pt)',large:'Large Readable (10.2pt)'})}
          ${select('gutter','Binding Gutter Margin',{narrow:'Zero-Waste Narrow (7mm)',single:'Single-Sided Print (Left 16mm)',double:'Double-Sided Booklet (16mm)'})}
        </div>
        <button id="generate" class="btn primary">Generate Print-Ready A4 PDF Book →</button>
      </div>
      <aside class="panel preview">
        <h3>Live Full-A4 Publisher Cover Preview</h3>
        <div id="live"></div>
        <p id="book-total" aria-live="polite"></p>
        <p><b>Minimum-Page Tip</b> &nbsp; Use compact type and narrow margins. Choose Save as PDF in your browser’s print dialog to keep a digital copy.</p>
      </aside>
    </div>
  </div><div id="print-content"></div>`;
  const value=id=>$('#'+id).value;
  const checked=id=>$('#'+id).checked;
  $('#from').innerHTML=[...years].reverse().map(y=>`<option>${y}</option>`).join('');
  $('#to').innerHTML=years.map(y=>`<option>${y}</option>`).join('');
  function refine(items,key,title) {
    const el=$('#'+key), prev=el.value;
    const field=key==='chapter'?'studyChapter':key==='topic'?'studyTopic':key;
    const scope=units.filter(t=>(key==='subject'||!value('subject')||value('subject')===t.subject) &&
      (key!=='topic'||!value('chapter')||value('chapter')===t.chapter));
    const distinct=[...new Set([...scope.map(t=>t[key]),...grouped(items,field).keys()])];
    el.innerHTML=`<option value="">All ${title} (${distinct.length})</option>`+
      distinct.map(k=>`<option value="${esc(k)}" ${prev===k?'selected':''}>${esc(key==='subject'?subjects[k]:k)}</option>`).join('');
    return items.filter(q=>!el.value||q[field]===el.value);
  }
  function cover() {
    const range=value('from')+'–'+value('to');
    const name=esc(value('student').trim()||'CUET-PG 2027 Aspirant');
    const subtitle=esc(value('subtitle').trim()||value('topic')||value('chapter')||subjects[value('subject')]||'All SCQP09 Subjects');
    const language={both:'EN + HI',hi:'HI',en:'EN'}[value('lang')];
    return `<div class="cover ${value('border')}"><div class="cover-in">
      <div class="spread cover-top"><div><b>FUTURE IQRA • CUET-PG 2027 (SCQP09)</b><br>www.futureiqra.in • Official NTA MCA Pattern</div><img src="assets/logo.png" alt=""></div>
      <div class="cover-title">
        <span>${value('sort').toUpperCase()}-WISE • ${range} • ${language}</span>
        <h2>CUET-PG SCQP09 ${modes[mode]}</h2><div>${range} • ${subtitle}</div>
        <div class="cover-stats"><div><b>${list.length}</b>PYQs</div><div><b>${grouped(list,'studyChapter').size}</b>Chapters</div><div><b>+4 / -1</b>NTA Marking</div><div><b>${language}</b>Medium</div></div>
        <p>✓ Two-column A4 layout &nbsp; ✓ Formulas and diagrams</p>
        <div class="student"><img src="${photo || 'assets/logo.png'}" alt=""><div>PREPARED EXCLUSIVELY FOR<br><b>${name}</b><br>Target CUET-PG 2027 • JNU / DU / BHU MCA</div></div>
      </div>
      <div class="spread cover-foot"><span>Future Iqra<br>SCQP09 MCA Studio</span><b>futureiqra.in</b></div>
    </div></div>`;
  }
  function update() {
    if (+value('from')>+value('to')) $('#to').value=value('from');
    let items=QUESTIONS.filter(q=>q.year>=+value('from')&&q.year<=+value('to')&&(value('scope')==='all'||q.subject!=='other'));
    for(const [key,label] of [['subject','Subjects'],['chapter','Chapters'],['topic','Topics']]) items=refine(items,key,label);
    items.sort((a,b)=>b.year-a.year||paperId(b).localeCompare(paperId(a))||a.n-b.n);
    if(checked('merge')) {
      const unique=new Map();
      for(const q of items) {
        const key=JSON.stringify([q.text.en,q.options.map(o=>o.en),q.answer]);
        if(!unique.has(key)) unique.set(key,{...q,years:[q.year]});
        else unique.get(key).years.push(q.year);
      }
      items=[...unique.values()];
    }
    const key=value('sort');
    if(key!=='year') items.sort((a,b)=>(a.unit||999)-(b.unit||999));
    list=items;
    $('#live').innerHTML=checked('cover')?cover():'<div class="notice">Cover page turned off</div>';
    $('#book-total').textContent=list.length ? list.length+' questions selected • '+modes[mode] : 'No questions match. Try another topic or year range.';
    $('#generate').disabled=!list.length;
  }
  $('#modes').onclick=e=>{
    if (!e.target.dataset.mode) return;
    mode=e.target.dataset.mode;
    $('#modes').innerHTML=chips(modes,mode,'mode');
    update();
  };
  $('.editor').oninput=e=>{
    if(e.target.id==='to' && +value('to')<+value('from')) $('#from').value=value('to');
    if(e.target.id==='photo') {
      if(photo) URL.revokeObjectURL(photo);
      const file=e.target.files[0];
      photo=file&&['image/png','image/jpeg','image/webp'].includes(file.type)?URL.createObjectURL(file):'';
    }
    update();
  };
  function printQuestion(q,n) {
    const lang=value('lang');
    const tag=checked('tags')?`[${(q.years||[q.paper?paperInfo(q.paper).short:q.year]).join(', ')}] ${esc(q.topic)}`:'';
    const options=q.options.map((o,i)=>`<div><b>${letters[i]}.</b> ${translate(o,lang)}</div>`).join('');
    const compact=mode==='guide';
    return `<article><b>${n}. ${tag}</b>
      ${compact?`<strong> ${esc(q.topic)}</strong>`:promptText(q,lang)+`<div class="print-options ${value('packing')}">${options}</div>`}
      ${mode==='solved'?explanation(q,lang):''}
      ${compact?(q.shortcuts.length?q.shortcuts:q.solutions).map(t=>`<p>${translate(t,lang)}</p>`).join(''):''}</article>`;
  }
  async function print(html,omr=false) {
    const output=$('#print-content');
    const margins=omr?'12mm':value('gutter')==='narrow'?'7mm':'10mm 9mm 10mm 16mm';
    const back=!omr&&value('gutter')==='double'?'@page:left{margin:10mm 16mm 10mm 9mm}':'';
    output.innerHTML=`<style>@page{size:A4;margin:${margins}}${back}</style>${html}`;
    document.body.classList.add('printing');
    await Promise.all($$('img',output).map(img=>img.decode().catch(()=>{})));
    await document.fonts.ready;
    window.print();
  }
  window.addEventListener('afterprint',()=>{
    document.body.classList.remove('printing');
    $('#print-content').replaceChildren();
  });
  $('#generate').onclick=()=>{
    const key={chapter:'studyChapter',topic:'studyTopic',year:'year'}[value('sort')];
    let start=1;
    const sections=[...grouped(list,key)].map(([label,items])=>{
      const part={label:esc(label),items,start,range:start+'–'+(start+items.length-1)};
      start+=items.length;
      return part;
    });
    const toc=sections.map(s=>`<div class="spread"><span>${s.label}</span><b>${s.range}</b></div>`).join('');
    const content=sections.map(s=>`<h2>${s.label}</h2>${s.items.map((q,i)=>printQuestion(q,s.start+i)).join('')}`).join('');
    const answers=sections.map(s=>`<h3>${s.label}</h3><div class="keys">${s.items.map((q,i)=>`<span>${s.start+i}.${letters[q.answer]}</span>`).join('')}</div>`).join('');
    print(`${checked('watermark')?'<img class="watermark" alt="" src="assets/logo.png">':''}
      ${checked('cover')?cover():''}
      <div class="book-pages ${value('density')}">
      ${checked('index')?`<h2>Contents</h2>${toc}`:''}${content}</div>
      ${checked('key')&&mode!=='guide'?'<div class="book-keys"><h2>Answer Key</h2>'+answers+'</div>':''}`);
  };
  $('#omr').onclick=()=>print(`<section class="omr"><h1>CUET-PG SCQP09 · OMR Answer Sheet</h1>
    <p>Name ______________________________ &nbsp; Date ______________ &nbsp; Score ______ / 300</p>
    <p>Fill one circle per question. Each correct answer earns 4 marks. Each wrong answer costs 1 mark.</p>
    <div>${Array.from({length:75},(_,i)=>`<div><b>${i+1}</b><span>A</span><span>B</span><span>C</span><span>D</span></div>`).join('')}</div></section>`,true);
  update();
}
