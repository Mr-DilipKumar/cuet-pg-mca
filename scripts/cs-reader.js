'use strict';

// Optional comparison tables and pseudocode follow the same syllabus IDs as the notes.
const CS_TABLES={
  44:['An eight-bit word can carry several meanings',[
    ['Representation','Range','Value of 11111111'],
    ['Unsigned','0 to 255','255'],['Sign-magnitude','−127 to 127','−127'],
    ['One’s complement','−127 to 127','Negative zero'],['Two’s complement','−128 to 127','−1']
  ]],
  45:['Reading binary32 exponent and fraction fields',[
    ['Exponent field','Fraction bits','Value class'],
    ['0','All zero','Signed zero'],['0','Any nonzero','Subnormal'],
    ['1–254','Any','Normal'],['255','All zero','Signed infinity'],['255','Any nonzero','NaN']
  ]],
  51:['K-map for the example. Each letter marks one pair of ones.',[
    ['A / BC','00','01','11','10'],['0','1 · P','1 · P','0','1 · Q'],['1','0','1 · R','1 · R','1 · Q']
  ]],
  52:['One-bit arithmetic with no incoming carry or borrow',[
    ['A','B','Sum','Carry','A − B bit','Borrow'],
    ['0','0','0','0','0','0'],['0','1','1','0','1','1'],['1','0','1','0','1','0'],['1','1','0','1','0','0']
  ]],
  54:['Inputs needed to cause a transition. X means either 0 or 1.',[
    ['Present → next','J','K','D','T'],['0 → 0','0','X','0','0'],['0 → 1','1','X','1','1'],
    ['1 → 0','X','1','0','1'],['1 → 1','X','0','1','0']
  ]],
  58:['Placement rules for a block numbered b',[
    ['Cache','Allowed locations','Selection'],
    ['Direct mapped','One line','b mod line count'],['Set associative','Any way in one set','b mod set count'],
    ['Fully associative','Any line','Compare tags across all lines']
  ]],
  61:['Shared resources within one process',[
    ['Resource','Typical scope'],['Program counter and registers','Per thread'],['Call stack','Per thread'],
    ['Code and global variables','Shared'],['Heap and open files','Shared']
  ]],
  64:['Bounded buffer with capacity 3, after each completed operation',[
    ['Operation','Empty','Full','Stored items'],['Start','3','0','0'],['Insert A','2','1','1'],['Insert B','1','2','2'],['Remove A','2','1','1'],['Insert C','1','2','2']
  ]],
  69:['Trial request by P for one unit of the first resource',[
    ['Process','Allocation before','Need before','Allocation after','Need after'],
    ['P','(1,0)','(1,2)','(2,0)','(0,2)'],['Q','(1,1)','(1,0)','(1,1)','(1,0)'],['R','(0,1)','(2,1)','(0,1)','(2,1)']
  ]],
  70:['Translating a 32-bit byte address with 4 KiB pages',[
    ['Bits','Field','During translation'],['31–12','20-bit virtual page','Look up the physical frame'],['11–0','12-bit offset','Copy unchanged']
  ]],
  72:['How file allocation changes random access',[
    ['Scheme','Find block i','Growth constraint'],['Contiguous','Start + i','Free space next to the extent'],
    ['Linked','Follow i links from the first block','One link per block'],
    ['Indexed','Read position i in the index','Capacity of the index structure']
  ]],
  76:['The dense matrix used in the CSR example',[
    ['Row / Column','0','1','2','3'],['0','0','5','0','8'],['1','0','0','0','0'],['2','6','0','0','0']
  ]],
  77:['Postfix scan with the stack top on the right',[
    ['Token read','Stack after the operation','Depth'],['A','A','1'],['B','A, B','2'],['+','(A+B)','1'],
    ['C D E','(A+B), C, D, E','4'],['/','(A+B), C, D/E','3'],['−','(A+B), (C−D/E)','2'],['×','(A+B) × (C−D/E)','1']
  ]],
  80:['Time cost with head and tail pointers and a known target node',[
    ['Operation','Singly linked','Doubly linked'],['Insert at head','O(1)','O(1)'],['Append at tail','O(1)','O(1)'],
    ['Remove the tail','O(n)','O(1)'],['Search by value','O(n)','O(n)']
  ]],
  87:['Repair at the first imbalanced ancestor',[
    ['Path','First rotation','Second rotation'],['LL','Right at ancestor','None'],['RR','Left at ancestor','None'],
    ['LR','Left at child','Right at ancestor'],['RL','Right at child','Left at ancestor']
  ]],
  90:['Costs for an adjacency matrix and plain unsorted neighbour lists',[
    ['Operation','Matrix','Lists'],['Space','O(V²)','O(V + E)'],['Test edge from u to v','O(1)','O(deg(u))'],
    ['Scan neighbours of u','O(V)','O(1 + deg(u))'],['Traverse all vertices and edges','O(V²)','O(V + E)']
  ]],
  92:['Searching for the first 5 in the worked array',[
    ['Low','High','Mid','Value','Next action'],['0','6','3','5','Save 3, move left'],['0','2','1','3','Move right'],
    ['2','2','2','5','Save 2, move left'],['2','1','—','—','Return 2']
  ]]
};

const CS_ALGORITHMS={
  60:['Successful process creation','child_id ← fork()\nif child_id = 0\n    fork()         // only the first child runs this\nfork()             // all three processes reach this call'],
  64:['One producer operation','wait(empty)\nlock(mutex)\ninsert(item)\nunlock(mutex)\nsignal(full)'],
  69:['Safety check with vector comparison','work ← available\nmark all processes unfinished\nwhile an unfinished i has need[i] ≤ work\n    work ← work + allocation[i]\n    mark i finished\nreturn whether every process finished'],
  76:['Read a single row i of a CSR matrix','for k from pointer[i] to pointer[i + 1] − 1\n    visit(column[k], value[k])'],
  77:['Postfix evaluation with binary operators','for token in expression\n    if token is an operand\n        push(token)\n    else\n        right ← pop()\n        left ← pop()\n        push(apply(token, left, right))\nreturn pop()'],
  78:['Enqueue with one reserved slot','next ← (rear + 1) mod N\nif next = front\n    report full and stop\nqueue[rear] ← item\nrear ← next'],
  79:['Sift a min-heap node down','while i has a child\n    j ← index of the smaller existing child\n    if heap[i] ≤ heap[j]\n        stop\n    swap heap[i] and heap[j]\n    i ← j'],
  80:['Reverse a singly linked list','previous ← null\ncurrent ← head\nwhile current ≠ null\n    next ← current.next\n    current.next ← previous\n    previous ← current\n    current ← next\nhead ← previous'],
  81:['Two half-size calls for powers of two','visit(n)\n    if n = 1\n        return\n    visit(n / 2)\n    visit(n / 2)'],
  84:['Postorder traversal','postorder(node)\n    if node is null\n        return\n    postorder(node.left)\n    postorder(node.right)\n    visit(node)'],
  86:['Search a BST with unique keys','while node ≠ null\n    if target = node.key\n        return node\n    if target < node.key\n        node ← node.left\n    else\n        node ← node.right\nreturn null'],
  89:['Find with path compression','find(x)\n    if parent[x] ≠ x\n        parent[x] ← find(parent[x])\n    return parent[x]'],
  91:['BFS from a single start vertex','mark start as seen\nenqueue(start)\nwhile queue is not empty\n    u ← dequeue()\n    for v in neighbours[u]\n        if v is unseen\n            mark v as seen\n            parent[v] ← u\n            enqueue(v)'],
  92:['First match with inclusive bounds','lo ← 0, hi ← n − 1, answer ← −1\nwhile lo ≤ hi\n    mid ← lo + floor((hi − lo) / 2)\n    if A[mid] < target\n        lo ← mid + 1\n    else\n        if A[mid] = target\n            answer ← mid\n        hi ← mid − 1\nreturn answer'],
  93:['Stable insertion sort','for i from 1 to n − 1\n    key ← A[i]\n    j ← i − 1\n    while j ≥ 0 and A[j] > key\n        A[j + 1] ← A[j]\n        j ← j − 1\n    A[j + 1] ← key'],
  94:['Lookup with linear probing','for i from 0 to m − 1\n    j ← (hash(key) + i) mod m\n    if slot[j] was never used\n        return absent\n    if slot[j] is occupied and its key matches\n        return slot[j].value\nreturn absent']
};

function csSearch(id){
  const note=CS_NOTES[id];
  if(!note)return '';
  const {sections,problem,steps,quiz}=note;
  return [...sections.flat(),problem,...steps,quiz.prompt,...quiz.choices,quiz.why,
    ...(CS_TABLES[id]||[]).flat(2),...(CS_ALGORITHMS[id]||[])].join(' ');
}

function nandValues(a,b){
  const nand=(x,y)=>1-(x&y);
  const p=nand(a,b),q=nand(a,p),r=nand(b,p);
  return {a,b,p,q,r,y:nand(q,r)};
}

function circuitDrawing(a,b){
  const values=nandValues(a,b);
  const signal=key=>values[key]?'#047857':'#64748b';
  const wire=(key,path)=>`<path d="${path}" stroke="${signal(key)}" fill="none" stroke-width="2.5"/>`;
  const gate=(key,x,y)=>`<g transform="translate(${x} ${y})">
    <path d="M0 -20 H42 A20 20 0 0 1 42 20 H0 Z" stroke="${signal(key)}" stroke-width="2" fill="${values[key]?'#dcfce7':'#f1f5f9'}"/>
    <circle cx="67" r="5" stroke="${signal(key)}" stroke-width="2" fill="#fff"/>
    <text x="29" y="5">${key.toUpperCase()}=${values[key]}</text></g>`;
  const description=Object.entries(values).map(([key,val])=>key.toUpperCase()+' = '+val).join(', ');
  return `<svg viewBox="0 0 408 158" role="img" aria-label="Four NAND gates. ${description}">
    ${wire('a','M48 33 H196 M58 33 V68 H85')}${wire('b','M48 125 H196 M58 125 V90 H85')}
    <circle cx="58" cy="33" r="4" fill="${signal('a')}"/><circle cx="58" cy="125" r="4" fill="${signal('b')}"/>
    <text x="24" y="38">A=${a}</text><text x="24" y="130">B=${b}</text>
    ${wire('p','M157 79 H176 M196 55 H176 V103 H196')}<circle cx="176" cy="79" r="4" fill="${signal('p')}"/>
    ${wire('q','M268 44 H292 V68 H321')}${wire('r','M268 114 H292 V90 H321')}
    ${gate('p',85,79)}${gate('q',196,44)}${gate('r',196,114)}${gate('y',321,79)}
  </svg><p>Output <b>Y = ${values.y}</b> · The inputs are ${values.y?'different':'equal'}.</p>`;
}

function circuit(printing){
  return `<figure class="cs-visual"><figcaption>Four NAND gates make XOR</figcaption>
    ${printing?'':`<div class="row cs-switch">Toggle an input
      <button data-bit="a" aria-pressed="false">A = 0</button><button data-bit="b" aria-pressed="true">B = 1</button></div>`}
    <div class="circuit" aria-live="polite">${circuitDrawing(0,1)}</div></figure>`;
}

// Each pair lists a process index and its running time for the worked problem.
const schedules={
  SRTF:[[0,1],[1,1],[2,1],[1,3],[0,6]],
  FCFS:[[0,7],[1,4],[2,1]],
  'RR · q = 2':[[0,2],[1,2],[2,1],[0,2],[1,2],[0,2],[0,1]]
};
function scheduleMetrics(policy){
  const jobs=[7,4,1].map((burst,arrival)=>({burst,arrival}));
  let time=0;
  const chart=schedules[policy].map(([index,duration])=>{
    const job=jobs[index],start=time;
    job.response??=start-job.arrival;
    time+=duration;
    job.finish=time;
    job.wait=time-job.arrival-job.burst;
    return {index,start,duration};
  });
  const mean=jobs.reduce((sum,job)=>sum+job.wait,0)/jobs.length;
  return {jobs,chart,time,mean};
}
function scheduleDrawing(policy){
  const {jobs,chart,time,mean}=scheduleMetrics(policy);
  const rows=jobs.map(({arrival,burst,finish,wait,response},i)=>['P'+(i+1),arrival,burst,finish,wait,response].map(String));
  return `<div class="cs-timeline" role="img" aria-label="${policy}. ${chart.map(s=>'P'+(s.index+1)+' from '+s.start+' to '+(s.start+s.duration)).join(', ')}">
    ${chart.map(s=>`<span class="job-${s.index}" style="flex:${s.duration}"><i>${s.start}</i>P${s.index+1}</span>`).join('')}
    <i>${time}</i></div>
    ${renderTable(65,[policy+' · Mean waiting time = '+Number(mean.toFixed(2)),[['Job','Arrival','Burst','Finish','Wait','Response'],...rows]])}
    ${policy.startsWith('RR')?'<p>Round robin uses two time units per turn. An arrival at a boundary joins the queue before the outgoing job.</p>':''}`;
}
function schedule(printing){
  return `<figure class="cs-visual"><figcaption>CPU timeline · Zero switch cost</figcaption>
    ${printing?'':`<div class="row cs-switch" role="group" aria-label="Scheduling policy">${Object.keys(schedules).map(policy=>
      `<button data-policy="${policy}" aria-pressed="${policy==='SRTF'}">${policy}</button>`).join('')}</div>`}
    <div class="schedule" aria-live="polite">${scheduleDrawing('SRTF')}</div></figure>`;
}

function treeFigure(id,printing){
  const graph=id===91,rotation=id===87;
  const title=graph?'Directed graph · Visit neighbours alphabetically':rotation?'AVL tree · A right-left rotation':'Binary tree reconstructed from preorder and inorder';
  const nodes=graph?
    [['A',25,72],['B',105,25],['C',105,119],['D',200,25],['E',200,119],['F',280,25]]:rotation?
    [[20,20,25],[40,62,72],[30,20,119],[20,146,25],[30,178,72],[40,210,119],[30,318,25],[20,278,72],[40,358,72]]:
    [['A',168,25],['B',88,72],['C',248,72],['D',48,119],['E',128,119],['F',208,119]];
  const edges=graph?[[0,1],[0,2],[1,3],[1,4],[2,4],[3,5]]:rotation?
    [[0,1],[1,2],[3,4],[4,5],[6,7],[6,8]]:[[0,1],[0,2],[1,3],[1,4],[2,5]];
  const marker=printing?'print-arrow':'arrow';
  const lines=edges.map(([from,to])=>{
    const [,x,y]=nodes[from],[,u,v]=nodes[to];
    const length=Math.hypot(u-x,v-y)-(graph?19:0);
    return `<line x2="${length}" transform="translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" stroke="#64748b" stroke-width="2" ${graph?`marker-end="url(#${marker})"`:''}/>`;
  }).join('');
  return `<figure class="cs-visual"><figcaption>${title}</figcaption>
    <svg viewBox="0 0 ${rotation?380:310} 144" role="img" aria-label="${title}. ${edges.map(([a,b])=>nodes[a][0]+' to '+nodes[b][0]).join(', ')}">
      ${graph?`<defs><marker id="${marker}" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5 Z" fill="#64748b"/></marker></defs>`:''}
      ${lines}${rotation?'<text x="105" y="77">→</text><text x="245" y="77">→</text>':''}
      ${nodes.map(([label,x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#e6faf1" stroke="#047857"/><text x="${x}" y="${y+5}">${label}</text>`).join('')}
    </svg></figure>`;
}

function csStudy(id,printing){
  const {sections,problem,steps}=CS_NOTES[id],code=CS_ALGORITHMS[id];
  const figure=id===49?circuit(printing):id===65?schedule(printing):[84,87,91].includes(id)?treeFigure(id,printing):'';
  return `<div class="cs-study">
    ${sections.map(([heading,text])=>`<h4>${esc(heading)}</h4><p>${formula(text)}</p>`).join('')}
    ${CS_TABLES[id]?renderTable(id,CS_TABLES[id]):''}
    ${code?`<figure class="cs-code"><figcaption>${esc(code[0])} · Pseudocode</figcaption><pre><code>${esc(code[1])}</code></pre></figure>`:''}
    <div class="cs-walk"><h4>Worked example</h4><p>${formula(problem)}</p>
      ${figure}<ol>${steps.map(step=>`<li>${formula(step)}</li>`).join('')}</ol></div>
    </div>`;
}
function csCheck(id,printing){
  const {prompt,choices,correct,why}=CS_NOTES[id].quiz;
  const answer=String.fromCharCode(65+correct);
  return `<section class="cs-check" data-quiz="${id}"><h4>Check your understanding</h4><p>${formula(prompt)}</p>
    <div class="cs-answers">${choices.map((choice,i)=>{
      const content=`<b>${String.fromCharCode(65+i)}</b>${formula(choice)}`;
      return printing?`<span>${content}</span>`:`<button data-answer="${i}" aria-pressed="false">${content}</button>`;
    }).join('')}</div>
    ${printing?`<p><b>Answer ${answer}.</b> ${formula(why)}</p>`:'<div role="status"></div>'}
    </section>`;
}

function handleCsClick(el){
  const {bit,policy,answer}=el.dataset;
  if(bit){
    const figure=el.closest('figure');
    const on=button=>Number(button.getAttribute('aria-pressed')==='true');
    const next=1-on(el);
    el.setAttribute('aria-pressed',String(Boolean(next)));
    el.textContent=bit.toUpperCase()+' = '+next;
    $('.circuit',figure).innerHTML=circuitDrawing(...$$('[data-bit]',figure).map(on));
  }else if(policy){
    const figure=el.closest('figure');
    for(const btn of $$('[data-policy]',figure))btn.setAttribute('aria-pressed',String(btn===el));
    $('.schedule',figure).innerHTML=scheduleDrawing(policy);
  }else if(answer!==undefined){
    const check=el.closest('[data-quiz]');
    const {correct,why}=CS_NOTES[check.dataset.quiz].quiz;
    const right=Number(answer)===correct;
    for(const btn of $$('[data-answer]',check)){
      btn.setAttribute('aria-pressed',String(btn===el));
      btn.classList.toggle('right',Number(btn.dataset.answer)===correct);
      btn.classList.toggle('wrong',btn===el&&!right);
    }
    const message=right?'Correct.':'The answer is '+String.fromCharCode(65+correct)+'.';
    $('[role=status]',check).innerHTML=`<b>${message}</b> ${formula(why)}`;
  }
}
