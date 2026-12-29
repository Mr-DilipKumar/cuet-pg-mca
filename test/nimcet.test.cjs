const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const context=vm.createContext({
  nimcet:true,subjects:{},tab:'books',bookStudio:()=>{},read:(key,fallback)=>fallback
});
for(const file of ['nimcet/data/questions.js','nimcet/data/topics.js','nimcet/data/formulas.js',
  'nimcet/data/tricks.js','nimcet/data/flashcards.js','scripts/questions.js','nimcet/mock.js','scripts/cbt.js']){
  vm.runInContext(read(file),context,{filename:file});
}
const {bank,topics,years,formulas,tricks,cards,questions,score,build}=vm.runInContext(
  '({bank:QUESTIONS,topics:TOPICS,years,formulas:FORMULAS,tricks:TRICKS,cards:FLASHCARDS,questions,score,build:buildNimcetTest})',context);
const byId=id=>questions.get(id);

test('all 20 NIMCET papers have 120 complete questions with valid keys and local diagrams',()=>{
  assert.equal(bank.length,2400);
  assert.equal(questions.size,2400);
  assert.equal(years.length,20);
  for(let year=2007;year<=2026;year++){
    const paper=bank.filter(q=>q.year===year);
    assert.equal(paper.length,120);
    paper.forEach((q,i)=>{
      assert.equal(q.id,year+'-'+(i+1));
      assert.ok(q.text.en);
      assert.equal(q.options.length,4);
      assert.ok(q.options.every(o=>o.en));
      assert.ok(Number.isInteger(q.answer)&&q.options[q.answer],q.id);
      assert.ok(q.solutions[0].en&&q.solutions[0].hi,q.id);
      if(q.diagram)assert.match(read('nimcet/diagrams/'+q.id+'.svg'),/<svg/);
      assert.equal(q.text.en.includes('[TABLE]'),Boolean(q.table));
    });
  }
  assert.equal(bank.filter(q=>q.diagram).length,64);
});

test('syllabus links include cross-section questions and keep legacy records separate',()=>{
  assert.equal(new Set(topics.map(t=>t.id)).size,204);
  assert.equal(bank.filter(q=>!q.unit).length,121);
  assert.equal(topics.reduce((sum,t)=>sum+t.count,0),2279);
  for(const t of topics){
    const items=bank.filter(q=>q.unit===t.id);
    assert.equal(items.length,t.count,t.id);
    assert.equal(bank.filter(q=>q.chapter===t.chapter&&q.topic===t.label).length,t.count,t.id);
  }
  assert.equal(bank.filter(q=>q.unit==='MATH_STL_02B').length,15);
});

test('mixed mocks respect quotas, section times, unanswered scores and penalties',()=>{
  const a=build('full','mixed',[]);
  const list=a.ids.map(byId);
  assert.equal(a.duration,7200);
  assert.equal(new Set(a.ids).size,120);
  assert.ok(list.every(q=>q.unit));
  assert.deepEqual([...a.sections.map(s=>s.until)],[4200,6000,7200]);
  const weights={math:12,reasoning:6,cs:6,english:4};
  for(const [subject,n] of Object.entries({math:50,reasoning:40,cs:20,english:10})){
    const items=list.filter(q=>q.subject===subject);
    assert.equal(items.length,n);
    const q=items[0];
    assert.equal(score([q],{[q.id]:q.answer}).marks,weights[subject]);
    assert.equal(score([q],{[q.id]:(q.answer+1)%4}).marks,-weights[subject]/4);
  }
  assert.equal(score(list,{}).total,1000);
  assert.equal(score(list,{}).skipped,120);
  assert.ok(build('full','mixed',[a]).ids.every(id=>!a.ids.includes(id)));
});

test('year mocks keep all questions and calculate section limits from the original counts',()=>{
  for(const year of years){
    const a=build('full',String(year),[]);
    const paper=bank.filter(q=>q.year===year);
    assert.deepEqual(new Set(a.ids),new Set(paper.map(q=>q.id)));
    const list=a.ids.map(byId);
    const groups=[['math'],['reasoning'],['cs','english']];
    a.sections.forEach(({first,end},i)=>{
      assert.ok(end>first);
      assert.ok(list.slice(first,end).every(q=>groups[i].includes(q.subject)));
    });
    const correct=Object.fromEntries(list.map(q=>[q.id,q.answer]));
    assert.equal(score(list,correct).marks,score(paper,{}).total);
  }
});

test('short drills safely reuse a small completed topic pool',()=>{
  const topic=topics.find(t=>t.count>0&&t.count<10);
  const initial=build('unit',topic.id,[]);
  const repeated=build('completed','20',[initial],[topic.id]);
  assert.equal(initial.ids.length,topic.count);
  assert.deepEqual(new Set(repeated.ids),new Set(initial.ids));
  assert.ok(initial.ids.every(id=>byId(id).unit===topic.id));
});

test('NIMCET study collections and page resources are available',()=>{
  assert.equal(formulas.length,60);
  assert.equal(tricks.length,34);
  assert.equal(cards.length,48);
  for(const file of ['index','cbt','pyqs','study','topics','syllabus']){
    const html=read('nimcet/'+file+'.html');
    assert.match(html,/data-exam="nimcet"/);
    for(const [,url] of html.matchAll(/(?:href|src)="([^"?#]+)/g)){
      if(!url.startsWith('https:'))assert.ok(fs.existsSync(path.join(root,'nimcet',url)),url);
    }
  }
});
