const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const context = vm.createContext({nimcet:false,subjects:{}});
for (const file of ['data/questions.js','data/syllabus.js','scripts/questions.js','data/plan.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
}
const {days,units,questions,planPractice} = vm.runInContext(
  '({days:CUET_PLAN,units,questions,planPractice})',context);
const lessons = days.filter(d=>d.syllabus);
const subjectOf = d=>units[d.syllabus[0]-1].subject;
const paper = year=>[...questions.values()].filter(q=>!q.paper&&q.year===year).map(q=>q.id);

test('the 30-day plan covers all 106 syllabus units once in 24 subject lessons',()=>{
  assert.deepEqual(Array.from(days,d=>d.day),Array.from({length:30},(_,i)=>i+1));
  assert.equal(lessons.length,24);
  assert.equal(units.length,106);
  const ids=lessons.flatMap(d=>d.syllabus);
  assert.deepEqual([...ids].sort((a,b)=>a-b),Array.from({length:106},(_,i)=>i+1));
  for(const lesson of lessons) {
    assert.ok(lesson.syllabus.length>0);
    assert.ok(lesson.syllabus.every(id=>units[id-1].subject===subjectOf(lesson)),lesson.title);
  }
  assert.deepEqual(['cs','math','reasoning'].map(s=>lessons.filter(d=>subjectOf(d)===s).length),[11,8,5]);
});

test('each of the 225 recent questions maps to exactly one lesson of its subject',()=>{
  const expected=[2024,2025,2026].flatMap(paper);
  const assigned=lessons.flatMap(d=>d.recent);
  assert.equal(assigned.length,225);
  assert.deepEqual([...assigned].sort(),expected.sort());
  for(const lesson of lessons) {
    assert.ok(lesson.recent.length>0);
    for(const id of lesson.recent)assert.equal(questions.get(id).subject,subjectOf(lesson),id);
  }
});

test('lesson practice keeps 2026 in reserve and excludes legacy and other subjects',()=>{
  for(const lesson of lessons) {
    const ids=planPractice(lesson);
    assert.ok(ids.length>0);
    assert.equal(new Set(ids).size,ids.length,lesson.title);
    for(const id of ids) {
      const q=questions.get(id);
      assert.ok(q?.unit,id);
      assert.equal(q.subject,subjectOf(lesson),id);
      assert.ok(q.year>=2022&&q.year<=2025,id);
    }
    for(const id of lesson.recent) {
      if(questions.get(id).year<2026)assert.ok(ids.includes(id),id);
    }
  }
});

test('timed checkpoints reuse earlier lessons and then the complete three papers',()=>{
  assert.deepEqual(Array.from(days.filter(d=>d.timed),d=>d.day),[7,14,21,28,29]);
  for(const [day,count] of [[7,15],[14,25]]) {
    const ids=planPractice(days[day-1]);
    const covered=new Set(lessons.filter(d=>d.day<day).flatMap(d=>d.practice));
    assert.equal(ids.length,count);
    assert.equal(new Set(ids).size,count);
    for(const id of ids)assert.ok(covered.has(id),id);
  }
  for(const [day,year] of [[21,2024],[28,2025],[29,2026]]) {
    assert.deepEqual([...planPractice(days[day-1])],paper(year));
  }
});

function finalReview(saved) {
  const before=structuredClone(saved);
  context.read=(key,fallback)=>saved[key]??fallback;
  const ids=[...planPractice(days[29])];
  assert.deepEqual(saved,before);
  return ids;
}

test('Day 30 provides a mixed fallback when no missed questions are saved',()=>{
  const ids=finalReview({});
  assert.equal(ids.length,12);
  assert.equal(new Set(ids).size,12);
  assert.deepEqual(new Set(ids.map(id=>questions.get(id).subject)),new Set(['cs','math','reasoning']));
  assert.ok(ids.every(id=>questions.get(id).year<2026));
  const correct=Object.fromEntries(paper(2026).map(id=>[id,questions.get(id).answer]));
  assert.deepEqual(finalReview({history:[{planDay:29,ids:paper(2026),answers:correct}]}),ids);
});

test('Day 30 prioritises latest mock misses and skips, then wrong practice answers, capped at 12',()=>{
  const wrong=id=>(questions.get(id).answer+1)%4;
  const [miss,skip,right]=paper(2026);
  const [practice,solved]=lessons[0].practice;
  const history=[
    {planDay:28,ids:paper(2025),answers:{}},
    {planDay:29,ids:[miss,skip,right],answers:{[miss]:wrong(miss),[right]:questions.get(right).answer}},
    {planDay:29,ids:paper(2026),answers:{}}
  ];
  const answers={[practice]:wrong(practice),[solved]:questions.get(solved).answer};
  assert.deepEqual(finalReview({history,answers}),[miss,skip,practice]);
  assert.deepEqual(finalReview({answers}),[practice]);
  assert.deepEqual(finalReview({history:history.slice(-1),answers}),paper(2026).slice(0,12));
});
