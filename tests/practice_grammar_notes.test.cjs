const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('app.js','utf8');
const scope=vm.createContext({window:{},lang:'ru',assert});vm.runInContext(fs.readFileSync('data.js','utf8'),scope);
vm.runInContext(source.slice(source.indexOf('function practiceGrammarModel('),source.indexOf('function openPracticeHelp(')),scope);
vm.runInContext(`
const run=ALL_VERBS.find(v=>v.greek==='τρέχω');
const model=practiceGrammarModel(run,1);
assert.equal(model.rows[0].base,'τρέχ');assert.equal(model.rows[0].ending,'εις');
assert.equal(model.rows[1].augment,'έ');assert.equal(model.rows[1].base,'τρεξ');assert.equal(model.rows[1].ending,'ες');
assert.equal(model.rows[2].base,'τρέξ');assert.equal(model.rows[2].ending,'εις');
assert(model.notes.some(s=>s.includes('χ')&&s.includes('ξ')));
assert(!practiceGrammarModel(run,3).rows[1].augment);
assert(practiceGrammarModel(ALL_VERBS.find(v=>v.greek==='είμαι'),0).rows.every(row=>!row.parts));
for(const v of ALL_VERBS)for(let p=0;p<6;p++){
 const m=practiceGrammarModel(v,p);
 for(const row of m.rows)if(row.parts){
  const result=(row.key==='fut'?'θα ':'')+(row.augment||'')+row.base+row.ending+row.tail;
  assert.equal(result,row.form,v.greek+' / '+p+' / '+row.key);
 }
}
assert.match(practiceGrammarModel(run,1,false).type,/First conjugation/);
`,scope);
console.log('Grammar breakdowns: stem change, endings, augment, irregular forms and reconstruction for all verbs OK');
