const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const katex=require('../assets/katex/katex.min.js');

const context=vm.createContext({});
for(const file of ['syllabus','plan','notes']){
  const source=fs.readFileSync(path.join(__dirname,'..','data',file+'.js'),'utf8');
  vm.runInContext(source,context,{filename:file});
}
const {syllabus,days,notes,tables}=vm.runInContext(
  '({syllabus:SYLLABUS,days:CUET_PLAN,notes:CUET_NOTES,tables:NOTE_TABLES})',context);

test('every CUET syllabus topic has a unique note, example and solution in one study lesson',()=>{
  const count=syllabus.flatMap(s=>s.chapters.flatMap(c=>c.topics)).length;
  const expected=Array.from({length:count},(_,i)=>i+1);
  assert.deepEqual(Object.keys(notes).map(Number),expected);
  const lessons=days.filter(d=>d.syllabus);
  assert.deepEqual([...lessons.flatMap(d=>d.syllabus)].sort((a,b)=>a-b),expected);
  const titles=new Set();
  for(const [id,fields] of Object.entries(notes)){
    assert.equal(fields.length,6,id);
    assert.ok(fields.every(field=>typeof field==='string'&&field.trim().length),id);
    assert.ok(fields[3].includes('?')||fields[3].endsWith('.'),id);
    assert.ok(fields[4].length>30,id);
    titles.add(fields[0]);
  }
  assert.equal(titles.size,count);
});

test('inline formulas and all reference tables render with the local KaTeX library',()=>{
  const fields=Object.values(notes).flat();
  for(const [id,[caption,[header,...rows]]] of Object.entries(tables)){
    assert.ok(notes[id]&&caption&&rows.length>0,id);
    assert.ok(rows.every(row=>row.length===header.length),id);
    fields.push(...header,...rows.flat());
  }
  for(const field of fields){
    const parts=field.split('$');
    assert.equal(parts.length%2,1,field);
    for(let i=1;i<parts.length;i+=2){
      assert.ok(parts[i].length>0);
      katex.renderToString(parts[i],{throwOnError:true,strict:'error',trust:false});
    }
  }
});

test('logic table outputs and FIFO/LRU traces agree with the worked examples',()=>{
  const [, [, ...rows]]=tables[49];
  for(const row of rows){
    const [a,b,...actual]=row.map(Number);
    assert.deepEqual([...actual],[a&b,a|b,a^b,1-(a&b),1-(a|b),1-(a^b)]);
  }
  const trace=tables[71][1].slice(1);
  for(const [col,policy] of [[1,'FIFO'],[3,'LRU']]){
    const frames=[],last=[];
    for(const [i,row] of trace.entries()){
      const value=row[0], index=frames.indexOf(value);
      const slot=index!==-1?index:frames.length<3?frames.length:last.indexOf(Math.min(...last));
      if(index===-1||policy==='LRU')last[slot]=i;
      frames[slot]=value;
      assert.equal(row[col],frames.concat(Array(3-frames.length).fill('–')).join(' '));
      assert.equal(row[col+1],index===-1?'Fault':'Hit');
    }
  }
});
