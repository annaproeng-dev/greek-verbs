const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope=vm.createContext({assert});vm.runInContext(fs.readFileSync('exam-grammar.js','utf8'),scope);
vm.runInContext(`
 assert.equal(A2_GRAMMAR.length,8);
 const ids=new Set();
 for(const topic of A2_GRAMMAR){
  assert.equal(topic.tasks.length,topic.id==='articles-mixed'?24:12);
  assert.equal(topic.title.ru.length>0,true);assert.equal(topic.title.en.length>0,true);
  for(const stage of ['choice','gap','input','context'])assert(topic.tasks.some(q=>q.stage===stage));
  for(const q of topic.tasks){
   assert(!ids.has(q.id));ids.add(q.id);
   assert(q.stem.includes('___'));
   assert(q.accepted.includes(q.answer));
   assert(q.explanation.ru&&q.explanation.en);
   if(q.options.length){assert(q.options.includes(q.answer));assert.equal(new Set(q.options).size,q.options.length);}
  }
 }
 assert.equal(ids.size,108);
`,scope);
console.log('Grammar: eight topics, 108 unique tasks, bilingual feedback, accepted variants and staged practice OK');
