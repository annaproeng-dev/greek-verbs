// Run with Node.js: node tests/practice_navigation.test.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');

for(const page of ['index.html','exam.html']){
  const html=fs.readFileSync(path.join(__dirname,'..',page),'utf8');
  assert(html.indexOf('<script src="b1-vocabulary.js')>=0 && html.indexOf('<script src="b1-vocabulary.js')<html.indexOf('<script src="app.js'),page+' must load vocabulary before the shared app');
}

const elements = new Map();
const node = id => {
  if (!elements.has(id)) elements.set(id, {
    value: '', checked: false, open: false, disabled: false, readOnly: false,
    textContent: '', dataset: {}, className: '', children: [],
    classList: {contains: name => name === 'active', toggle() {}, add() {}, remove() {}},
    appendChild(child) {this.children.push(child);}, prepend(child) {this.children.unshift(child);}, focus() {}, select() {}, setAttribute() {}, addEventListener() {}, removeAttribute() {}, pause() {this.paused=true;}, load() {}, play() {this.paused=false;return Promise.resolve();}, querySelector() { return null; }, querySelectorAll() { return []; }
  });
  return elements.get(id);
};
const timers = [];
const scope = vm.createContext({
  localStorage: {getItem() { return null; }, setItem() {}},
  window: {addEventListener() {}}, document: {createElement() { return {remove(){},focus(){}}; }, addEventListener() {}, dispatchEvent() {}, getElementById: node, querySelector: selector => selector==='body > nav'?null:node(selector), querySelectorAll() { return []; }},
  Event: function Event() {},
  setTimeout(fn) { timers.push(fn); return timers.length; }, clearTimeout() {},
  assert, timers
});
for (const file of ['data.js', 'b1-vocabulary.js', 'app.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), scope, {filename: file});
}

vm.runInContext(`
  selectedLearningSet='all';
  assert.equal(dictionaryVerbs().length,275);
  assert.equal(learningVerbs().length,196);
  assert.equal(B1_VERB_LIST.length,79);
  selectedLearningSet='b1';assert.equal(dictionaryVerbs().length,79);
  selectedLearningSet='additional';assert.equal(dictionaryVerbs().length,84);
  selectedLearningSet='all';
  assert.equal(b1DictionaryVerbs().length,275);
  assert.equal(new Set(b1DictionaryVerbs().map(v=>v.id)).size,275);
  assert(b1DictionaryVerbs().every(v=>v.imperfect), 'Every B1 entry has an imperfect');
  assert.equal(b1DictionaryVerbs().find(v=>v.greek==='κρατάω / κρατώ').imperfect,'κρατούσα');
  for(const verb of B1_VERB_LIST){
    assert(verb.past&&verb.future.startsWith('θα ')&&verb.imperfect,verb.greek+' dictionary forms');
    assert(!learningVerbs().some(v=>v.id===verb.id),verb.greek+' deferred practice');
  }
  const spend=B1_VERB_LIST.find(v=>v.greek==='ξοδεύω');
  assert.equal(spend.past,'ξόδεψα');assert.equal(spend.future,'θα ξοδέψω');assert.equal(spend.imperfect,'ξόδευα');
  renderSituation=()=>{};
  document.getElementById('practiceTopic').value='all';
  for(const set of A2_LEARNING_SETS){
    selectedLearningSet=set.id;practicePool=learningVerbs();situationCategory='all';
    assert.equal(practicePool.length,set.verbIds.length);
    assert(practicePool.every(v=>v.learningSet===set.id));
    const conjugations=buildCjItems(),changes=buildChangeItems(),gaps=buildFillItems();
    for(const v of practicePool){
      assert(conjugations.some(q=>q.v.id===v.id),v.greek+' conjugation');
      assert(changes.some(q=>q.v.id===v.id),v.greek+' tense changes');
      assert(gaps.some(q=>q.v.id===v.id),v.greek+' missing letters');
    }
    initSituation();
    assert(situationDeck.length);
    for(const v of practicePool)assert(situationDeck.some(s=>s.verbIds?.includes(v.id)),v.greek+' situation');
    assert(situationDeck.filter(s=>s.verbIds).every(s=>s.verbIds.every(id=>set.verbIds.includes(id))));
    if(set.id==='additional')assert(situationDeck.every(s=>s.kind==='context'));
    for(const task of conjugations.filter(q=>q.v.impersonal))assert.equal(task.p,2);
  }
  selectedLearningSet='all';assert.equal(learningVerbs().length,196);
  practicePool=[ALL_VERBS.find(v=>v.greek==='κρατάω / κρατώ')];
  document.getElementById('practiceTopic').value='verb:'+practicePool[0].id;
  initSituation();assert.equal(situationDeck.length,4);
  assert(situationDeck.every(s=>s.verbIds.includes(practicePool[0].id)));
`,scope);
console.log('Learning sets: all practice builders, contextual coverage, impersonal forms and single-verb filtering pass.');
