const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const context = vm.createContext({subjects:{},tab:'unit',nimcet:false});
for (const file of ['data/questions.js','data/syllabus.js','data/tracker.js','scripts/questions.js']) {
  vm.runInContext(read(file),context,{filename:file});
}
const {bank,syllabus,tracker,score,paperKeys,paperQuestions} = vm.runInContext('({bank:QUESTIONS, syllabus:SYLLABUS, tracker:TRACKER,score,paperKeys,paperQuestions})',context);

test('the six complete papers include bilingual choices, solutions, and diagrams', () => {
  assert.equal(bank.length,500);
  assert.equal(new Set(bank.map(q=>q.id)).size,500);
  assert.deepEqual([...paperKeys],['2026-s1','2026','2025','2024','2023','2022']);
  for (const key of paperKeys) {
    const paper=paperQuestions(key);
    assert.equal(paper.length,Number(key)<=2023?100:75);
    paper.forEach((q,i)=>{
      assert.equal(q.n,i+1);
      assert.ok(q.text.en && q.text.hi,q.id);
      assert.equal(q.options.length,4);
      assert.ok(q.options.every(o=>o.en && o.hi),q.id);
      assert.ok(q.options[q.answer]);
      assert.ok(q.solutions.length,q.id);
      if (q.diagram) assert.match(read('assets/diagrams/'+q.id+'.svg'),/<svg/);
    });
  }
  assert.equal(bank.filter(q=>q.diagram).length,42);
});
test('exam weightings and scores',()=>{
  const paper=paperQuestions('2026');
  const shift1=paperQuestions('2026-s1');
  assert.deepEqual(['math','cs','reasoning'].map(k=>paper.filter(q=>q.subject===k).length),[20,35,20]);
  assert.deepEqual(['math','cs','reasoning'].map(k=>shift1.filter(q=>q.subject===k).length),[20,35,20]);
  const s=score(paper,{'2026-1':1,'2026-2':0});
  assert.equal(s.marks,3);
  assert.equal(s.accuracy,50);
  assert.equal(s.skipped,73);
  assert.equal(score(paper,{}).accuracy,0);
  assert.equal(score(paper,Object.fromEntries(paper.map(q=>[q.id,q.answer]))).marks,300);
  assert.equal(score(shift1,Object.fromEntries(shift1.map(q=>[q.id,q.answer]))).marks,300);
});
test('archive explorer follows the reference syllabus and separates legacy entries',()=>{
  const counts=new Map();
  for(const q of bank) {
    assert.equal(q.unit===null,q.subject==='other');
    counts.set(q.studyChapter,(counts.get(q.studyChapter)||0)+1);
  }
  const stages=syllabus.flatMap(s=>s.chapters).map(c=>counts.get(c.title));
  assert.deepEqual([...stages.slice(0,8)],[32,57,37,38,24,83,45,44]);
  assert.equal(stages.reduce((a,n)=>a+n,0),471);
});
test('each checklist item has a distinct ID and all syllabus topics are present',()=>{
  const topics=s=>s.chapters.flatMap(c=>c.topics);
  assert.equal(new Set(tracker.flatMap(topics).map(t=>t.id)).size,65);
  assert.equal(syllabus.flatMap(topics).length,106);
});
test('local page scripts, styles and links resolve',()=>{
  for(const f of ['index.html','COURSE/course.html','cbt.html','pyqs.html','syllabus.html','plan.html','notes.html']) {
    for(const [,url] of read(f).matchAll(/(?:href|src)="([^"?#]+)/g)) {
      if(url==='../'||url.startsWith('https:'))continue;
      assert.ok(fs.existsSync(path.join(root,url)),url);
    }
  }
});
