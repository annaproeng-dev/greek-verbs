const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.env.PROGRESS_APP||'app.js','utf8');
const fn=source.slice(source.indexOf('function trainingProgressHTML('),source.indexOf('function permanentPracticeHelp('));
const scope=vm.createContext({lang:'ru',answerSoundsEnabled:true});vm.runInContext(fn,scope);
const render=(n,total)=>vm.runInContext(`trainingProgressHTML(${n},${total})`,scope);
assert.match(render(0,6),/value="0"/);assert.match(render(3,6),/Выполнено 3 из 6/);assert.match(render(6,6),/value="6"/);
assert.match(render(99,6),/value="6"/);assert.match(render(-2,6),/value="0"/);assert.match(render(0,0),/max="1"/);
assert.match(render(3,6),/aria-label="Выполнено 3 из 6"/);
console.log('Shared completion progress: empty, partial, completed, bounds and accessibility OK');

for(const [fn,id] of [['renderConj','ex-conj'],['renderChange','ex-change']]){const start=source.indexOf('function '+fn+'() {');const end=source.indexOf('\nfunction ',start+1);assert(source.slice(start,end).includes("permanentPracticeHelp('"+id+"',item)"));}
console.log('Both exercise renderers expose reference help before an answer');
