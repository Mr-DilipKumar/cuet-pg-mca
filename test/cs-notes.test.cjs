const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const katex=require('../assets/katex/katex.min.js');

const context=vm.createContext({});
for(const file of ['data/syllabus.js','data/cs-notes.js','scripts/cs-reader.js']){
  const source=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  vm.runInContext(source,context,{filename:file});
}
const {syllabus,notes,tables,algorithms,schedules}=vm.runInContext(
  '({syllabus:SYLLABUS,notes:CS_NOTES,tables:CS_TABLES,algorithms:CS_ALGORITHMS,schedules})',context);

test('each Computer Science syllabus item has explanations, a worked problem and an original quiz',()=>{
  const subjects=syllabus.flatMap(s=>s.chapters.flatMap(c=>c.topics.map(()=>s.id)));
  const expected=Array.from(subjects,(subject,i)=>subject==='cs'?i+1:0).filter(Boolean);
  assert.deepEqual(Object.keys(notes).map(Number),expected);
  const questions=new Set();
  for(const [id,{sections,problem,steps,quiz}] of Object.entries(notes)){
    assert.ok(sections.length>=2&&sections.every(([title,text])=>title&&text.length>80),id);
    assert.ok(problem&&steps.length>=3&&steps.every(step=>step.trim()),id);
    assert.ok(quiz.prompt&&quiz.why&&Number.isInteger(quiz.correct)&&quiz.choices[quiz.correct],id);
    assert.equal(new Set(quiz.choices).size,3,id);
    assert.ok(context.csSearch(id).includes(quiz.prompt),id);
    questions.add(quiz.prompt);
  }
  assert.equal(questions.size,expected.length);
});

test('Computer Science reference tables, pseudocode and inline mathematics are well formed',()=>{
  for(const [id,[caption,[headers,...rows]]] of Object.entries(tables)){
    assert.ok(notes[id]&&caption&&rows.length&&rows.every(r=>r.length===headers.length),id);
  }
  for(const [id,[title,code]] of Object.entries(algorithms)){
    assert.ok(notes[id]&&title&&code.includes('\n'),id);
  }
  for(const id of Object.keys(notes)){
    const parts=context.csSearch(id).split('$');
    assert.equal(parts.length%2,1,id);
    for(let i=1;i<parts.length;i+=2){
      assert.ok(parts[i].length>0,id);
      katex.renderToString(parts[i],{throwOnError:true,strict:'error',trust:false});
    }
  }
});

test('NAND circuit produces XOR and K-map pairs cover exactly the six minterms',()=>{
  for(const a of [0,1])for(const b of [0,1]){
    const {p,q,r,y}=context.nandValues(a,b);
    assert.deepEqual([p,q,r,y],[1-(a&b),1-(a&p),1-(b&p),a^b]);
  }
  const [header,...rows]=tables[51][1];
  const covered=[];
  for(const [a,...cells] of rows){
    for(const [i,cell] of cells.entries()){
      if(cell.startsWith('1'))covered.push(parseInt(a+header[i+1],2));
    }
  }
  assert.deepEqual(covered.sort(),[0,1,2,5,6,7]);
});

test('scheduling diagrams conserve CPU time and show the correct completion, response and wait',()=>{
  const expected={
    SRTF:[[12,6,3],[0,0,0],[5,1,0]],
    FCFS:[[7,11,12],[0,6,9],[0,6,9]],
    'RR · q = 2':[[12,9,5],[0,1,2],[5,4,2]]
  };
  for(const policy of Object.keys(schedules)){
    const {jobs,chart,time,mean}=context.scheduleMetrics(policy);
    assert.equal(time,12);
    const used=[0,0,0];
    for(const {index,start,duration} of chart){
      assert.ok(start>=jobs[index].arrival&&duration>0);
      used[index]+=duration;
    }
    assert.deepEqual(used,[7,4,1]);
    const actual=['finish','response','wait'].map(field=>Array.from(jobs,job=>job[field]));
    assert.deepEqual(actual,expected[policy]);
    assert.equal(mean,expected[policy][2].reduce((a,b)=>a+b)/3);
  }
});
