const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),source=JSON.parse(fs.readFileSync(path.join(root,'scripts/content/klik-b1-lessons.json'),'utf8'));
const ctx=vm.createContext({window:{}});vm.runInContext(fs.readFileSync(path.join(root,'b1-lessons.js'),'utf8'),ctx);
assert.deepEqual(JSON.parse(JSON.stringify(ctx.window.B1_KLIK_LESSONS)),source.lessons,'Published vocabulary must match its reviewed source');
assert.equal(source.lessons.length,9);const ids=new Set();let entries=0;
for(const l of source.lessons){
 assert.equal(l.id,'b1-'+l.number);assert.equal(l.level,'B1');assert(l.words.length>=40,'Substantial vocabulary in each unit');
 const greek=new Set();for(const w of l.words){
  assert(!ids.has(w.id),'Unique stable card ids');ids.add(w.id);assert(!greek.has(w.greek),'No duplicate cards within a unit: '+w.greek);greek.add(w.greek);
  assert(['word','verb','phrase'].includes(w.kind));assert(l.sourcePages.includes(w.sourcePage),'Each item has a reviewed printed page');
  for(const key of ['greek','russian','english']){assert(w[key].trim());assert.equal(w[key],w[key].normalize('NFC'));}
  assert(/[α-ωΑ-Ωάέήίόύώϊϋΐΰ]/u.test(w.greek));entries++;
 }
 for(const kind of ['word','verb','phrase'])assert(l.words.some(w=>w.kind===kind));
 assert(l.example.greek&&l.example.russian&&l.example.english);
}
assert.equal(entries,467);
assert(JSON.parse(fs.readFileSync(path.join(root,'public-files.json'),'utf8')).files.includes('b1-lessons.js'));
console.log('Nine source-mapped B1 units, 467 bilingual entries, unique cards and published-data parity: OK');
