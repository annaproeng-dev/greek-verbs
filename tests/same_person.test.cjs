const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const scope=vm.createContext({window:{},assert,console,recorded:[],stripAccents:s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,''),recordAnswer:(v,t,ok)=>scope.recorded.push({id:v.id,t,ok}),lang:'ru'});
for(const file of ['data.js','same-person.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'..',file),'utf8'),scope);
vm.runInContext(`
SamePerson.render=()=>{};
const v=ALL_VERBS.find(v=>v.greek==='βγαίνω');
const deck=SamePerson.build([v]);
assert.equal(deck.length,6);
assert.equal(new Set(deck.map(q=>q.p)).size,6);
for(const q of deck){assert.equal(q.targets.length,2);assert(!q.targets.includes(q.source));assert(q.targets.every(k=>q.v['conj_'+k][q.p]));}
assert(SamePerson.matches('  ΘΑ   ΒΓΩ ','θα βγω'));
assert(SamePerson.matches('βγηκα','βγήκα'));
assert(!SamePerson.matches('βγήκες','βγήκα'));
SamePerson.deck=deck;SamePerson.index=0;SamePerson.correct=0;
assert.equal(SamePerson.parts('τρέχει',2).ending,'ει');
assert.equal(SamePerson.sentences(v).length,3);
const q=deck[0];q.values=q.targets.map(k=>v['conj_'+k][q.p]);q.values[1]='wrong';
SamePerson.check(0);assert.equal(recorded.length,1);assert(!q.attempted[1]);SamePerson.check(1);assert.equal(recorded.length,2);assert(q.solved[0]);assert(!q.solved[1]);assert.equal(SamePerson.correct,1);
q.values[1]=v['conj_'+q.targets[1]][q.p];SamePerson.check();assert(q.solved.every(Boolean));assert.equal(recorded.length,2);assert.equal(SamePerson.correct,1);
SamePerson.check();assert.equal(recorded.length,2);
for(const greek of ['είμαι','έχω','ξέρω'])assert.equal(SamePerson.build([ALL_VERBS.find(v=>v.greek===greek)]).length,6);
`,scope);
scope.document={getElementById(){return {scrollIntoView(){}};}};
vm.runInContext(`
const beforeSkip=recorded.length;
SamePerson.index=1;SamePerson.advance();
assert(deck[1].skipped);assert.equal(recorded.length,beforeSkip);
let edit=SamePerson.editKey('τρέχω',2,2,'α');assert.equal(edit.value,'τραέχω');assert.equal(edit.caret,3);
edit=SamePerson.editKey('τρέχω',1,4,'α');assert.equal(edit.value,'ταω');
edit=SamePerson.editKey('α',1,1,'accent');assert.equal(edit.value,'ά');
edit=SamePerson.editKey('',0,0,'accent');assert(edit.accent);
edit=SamePerson.editKey('',0,0,'ω',edit.accent);assert.equal(edit.value,'ώ');assert(!edit.accent);
edit=SamePerson.editKey('τρέχω',3,3,'backspace');assert.equal(edit.value,'τρχω');
edit=SamePerson.editKey('τρέχω',1,4,'backspace');assert.equal(edit.value,'τω');
assert.equal(SamePerson.editKey('θα',2,2,' ').value,'θα ');
`,scope);
console.log('Keyboard caret, selection, accent, deletion and unscored skip: OK');
console.log('Same-person forms: six persons, tense targets, normalization, retries and scoring OK');

scope.URL=URL;scope.location={href:'http://localhost:8000/?section=practice'};scope.history={state:null,replaceState(){}};
scope.document={getElementById(id){return id==='practiceTopic'?null:{scrollIntoView(){}};}};
vm.runInContext(`
SamePerson.deck=SamePerson.build([v]);SamePerson.index=0;SamePerson.correct=0;SamePerson.history=[];
const original=SamePerson.deck[0];original.values=['typed answer','second'];original.hints=[true,false];
const scoreBeforeBack=recorded.length;
SamePerson.advance();SamePerson.previous();
assert.equal(SamePerson.index,0);assert.equal(SamePerson.deck[0],original);
assert.equal(SamePerson.deck[0].values[0],'typed answer');assert(SamePerson.deck[0].hints[0]);
assert.equal(recorded.length,scoreBeforeBack);
SamePerson.changeVerb();assert.notEqual(SamePerson.deck[0].v.id,original.v.id);
SamePerson.previous();assert.equal(SamePerson.deck[0],original);assert.equal(recorded.length,scoreBeforeBack);
SamePerson.previous();assert.equal(SamePerson.deck[0],original);
`,scope);
console.log('Back restores skipped task, typed answers, hints and previous verb without rescoring: OK');
