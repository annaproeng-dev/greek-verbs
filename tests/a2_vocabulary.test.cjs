const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=require('node:path').join(__dirname,'..');
const scope=vm.createContext({window:{},assert,fs});
vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),scope);
vm.runInContext(`
assert.equal(ALL_VERBS.length,196);
assert.equal(new Set(ALL_VERBS.map(v=>v.id)).size,ALL_VERBS.length);
assert.deepEqual(A2_LEARNING_SETS.map(s=>s.id),['core','additional']);
const assigned=A2_LEARNING_SETS.flatMap(s=>s.verbIds);
assert.equal(assigned.length,ALL_VERBS.length);assert.equal(new Set(assigned).size,ALL_VERBS.length);
for(const name of B1_DEFERRED_VERBS)assert(!ALL_VERBS.some(v=>v.greek===name),name);
for(const v of ALL_VERBS){
 assert(v.topics.length,v.greek+' has topics');
 assert(v.contexts.length,v.greek+' has contexts');
 assert(A2_LEARNING_SETS.find(s=>s.id===v.learningSet).verbIds.includes(v.id));
 assert(EXAM_PHRASES.some(p=>p.verbId===v.id),v.greek+' in phrasebook');
 assert(A2_CONTEXT_SITUATIONS.some(s=>s.verbIds.includes(v.id)),v.greek+' in situations');
}
const fingerprint=item=>Array.from(item.full.join('\\n')+'\\n'+item.lineSpeakers.join(',')+'\\n'+item.speakers.map(s=>s.gender).join(',')).reduce((v,c)=>Math.imul(v^c.codePointAt(0),16777619)>>>0,2166136261);
assert.equal(A2_CONTEXT_SITUATIONS.length,202);
assert.equal(new Set(SITUATIONS.map(s=>s.id)).size,SITUATIONS.length);
for(const s of A2_CONTEXT_SITUATIONS){
 const v=ALL_VERBS.find(v=>v.id===s.verbIds[0]);
 assert.equal(s.answers[0],v['conj_'+s.tense][s.person]);
 assert.equal(s.lines.join('').split('___').length-1,s.answers.length);
 const restored=s.lines[0].replace('___',s.answer);
 assert.equal(restored.charAt(0).toLocaleUpperCase('el-GR')+restored.slice(1),s.full[0]);
 assert.equal(s.translations.ru.length,s.full.length);assert.equal(s.translations.en.length,s.full.length);
 assert(fs.existsSync(s.image),s.image);
 const rec=SITUATION_RECORDINGS[s.id];assert(rec,s.id+' has audio');
 assert.equal(rec.fingerprint,fingerprint(s));
 const audio=fs.readFileSync(rec.src);assert(audio.length>1000);assert.equal(audio.subarray(4,8).toString(),'ftyp');
}
const by=name=>ALL_VERBS.find(v=>v.greek===name);
assert.equal(by('κρατάω / κρατώ').conj_past[3],'κρατήσαμε');
assert.equal(by('βρίσκομαι').conj_pres[3],'βρισκόμαστε');
assert.equal(by('κοιμάμαι').conj_past[3],'κοιμηθήκαμε');
assert.equal(by('ντύνομαι').conj_fut[4],'θα ντυθείτε');
assert.equal(by('γεννιέμαι').conj_past[3],'γεννηθήκαμε');
assert.equal(by('αρέσω').contexts[0].gr,'Μου αρέσει αυτή η μουσική.');
assert(by('παίρνω').contexts.some(c=>c.gr.includes('την κόρη μου από το σχολείο στις 13:05')));
assert(by('παίρνω').contexts.some(c=>c.gr.includes('τον γιο μου από το νηπιαγωγείο στις 13:05')));
assert.equal(by('λυπάμαι').contexts[0].gr,'Λυπάμαι που έγινε έτσι.');
for(const name of ['πρέπει','βρέχει','χιονίζει']){
 const v=by(name);assert(v.impersonal);
 for(const tense of ['pres','past','fut'])assert.deepEqual(v['conj_'+tense].map((form,i)=>form?i:null).filter(i=>i!==null),[2]);
}
this.summary={verbs:ALL_VERBS.length,contexts:A2_CONTEXT_SITUATIONS.length,sets:A2_LEARNING_SETS.map(s=>[s.id,s.verbIds.length])};
`,scope);
console.log('A2 vocabulary: '+JSON.stringify(scope.summary)+'; contexts, phrase coverage, deferred B1 verbs and audio pass.');
