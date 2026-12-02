/* Two written tense forms, retaining the source person and number. */
const SamePerson = {
  deck: [], index: 0, correct: 0, history: [],
  labels() { return {pres:t('pres_t'),past:t('past_t'),fut:t('fut_t')}; },
  build(pool) {
    const keys=['pres','past','fut'];
    const tasks=[];
    for(const v of pool) for(let p=0;p<6;p++) {
      if(!keys.every(k=>v['conj_'+k]?.[p]))continue;
      const source=keys[p%3];
      tasks.push({v,p,source,targets:keys.filter(k=>k!==source),attempted:[false,false],solved:[false,false],values:['',''],feedback:['','']});
    }
    for(let i=tasks.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tasks[i],tasks[j]]=[tasks[j],tasks[i]];}
    return tasks.slice(0,10);
  },
  parts(answer, person) {
    const form=answer.split(/\s*\/\s*/)[0].normalize('NFC');
    const endings=[['ομαι','μαι','ώ','ω','α','ουν'],['εσαι','σαι','εις','άς','είς','ες'],['εται','ται','ει','άει','ά','εί','ε','αν'],['όμαστε','μαστε','ούμε','ουμε','άμε','αμε'],['εστε','στε','είτε','ετε','άτε','ατε'],['ονται','νται','ούν','ουν','άνε','ανε','αν']][person];
    const ending=[...endings].sort((a,b)=>b.length-a.length).find(e=>form.endsWith(e)) || form.slice(-1);
    return {base:form.slice(0,-ending.length),ending};
  },
  sentences(v) {
    const examples={
      'βγαίνω':[
        ['Я выхожу из дома.','Βγαίνω από το σπίτι.'],
        ['Вчера мы вышли из дома.','Χθες βγήκαμε από το σπίτι.'],
        ['Завтра мы выйдем из дома.','Αύριο θα βγούμε από το σπίτι.']
      ],
      'φτιάχνω':[
        ['Мы готовим салат.','Φτιάχνουμε μια σαλάτα.'],
        ['Вчера мы приготовили салат.','Χθες φτιάξαμε μια σαλάτα.'],
        ['Завтра мы приготовим салат.','Αύριο θα φτιάξουμε μια σαλάτα.']
      ]
    };
    return examples[v.greek] || (v.ex_ru&&v.ex_gr?[[v.ex_ru,v.ex_gr]]:[]);
  },
  start(pool, keepHistory=false) { if(!keepHistory)this.history=[];this.deck=this.build(pool); this.index=0; this.correct=0; this.activeInputId=null; this.accentArmed=false; this.render(); },
  remember() {
    this.history.push({deck:this.deck,index:this.index,correct:this.correct});
  },
  previous() {
    const saved=this.history.pop();if(!saved)return;
    if(saved.deck!==this.deck)this.correct=saved.correct;
    this.deck=saved.deck;this.index=saved.index;
    const pool=[...new Set(this.deck.map(q=>q.v))];practicePool=pool;
    const topic=document.getElementById('practiceTopic');
    if(topic){
      const value=pool.length===1?'verb:'+pool[0].id:'all';
      if(![...topic.options].some(option=>option.value===value)){const option=document.createElement('option');option.value=value;option.textContent=pool[0].greek+' · '+verbTrans(pool[0]);topic.append(option);}
      topic.value=value;
    }
    const url=new URL(location.href);if(pool.length===1)url.searchParams.set('verb',pool[0].id);else url.searchParams.delete('verb');history.replaceState(history.state,'',url);
    this.activeInputId=null;this.accentArmed=false;this.render();
    document.getElementById('samePersonRoot')?.scrollIntoView({block:'start',behavior:'instant'});
  },
  advance() {
    const task=this.deck[this.index];if(!task)return;
    this.remember();
    if(!task.solved.every(Boolean))task.skipped=true;
    const previous=task.v.id;this.index++;
    if(!this.deck[this.index]?.visited&&this.deck[this.index]?.v.id===previous){const other=this.deck.findIndex((q,i)=>i>this.index&&q.v.id!==previous);if(other>=0)[this.deck[this.index],this.deck[other]]=[this.deck[other],this.deck[this.index]];}
    this.activeInputId=null;this.accentArmed=false;this.render();
    document.getElementById('samePersonRoot')?.scrollIntoView({block:'start',behavior:'instant'});
  },
  changeVerb() {
    const current=this.deck[this.index]?.v.id;
    const pool=ALL_VERBS.filter(v=>v.id!==current&&['pres','past','fut'].every(k=>v['conj_'+k]?.every(Boolean)));
    if(!pool.length)return;
    this.remember();
    const verb=pool[Math.floor(Math.random()*pool.length)];
    const topic=document.getElementById('practiceTopic');
    if(topic){let option=[...topic.options].find(o=>o.value==='verb:'+verb.id);if(!option){option=document.createElement('option');option.value='verb:'+verb.id;topic.append(option);}option.textContent=verb.greek+' · '+verbTrans(verb);topic.value=option.value;}
    const url=new URL(location.href);url.searchParams.set('verb',verb.id);history.replaceState(history.state,'',url);
    practicePool=[verb];this.start(practicePool,true);document.getElementById('samePersonRoot')?.scrollIntoView({block:'start',behavior:'instant'});
  },
  showKeyboard(open) {
    this.keyboardOpen=Boolean(open);
    const keyboard=document.getElementById('same-person-keyboard');if(keyboard)keyboard.hidden=!this.keyboardOpen;
    document.querySelector('.same-person-keyboard-toggle')?.setAttribute('aria-expanded',String(this.keyboardOpen));
  },
  bindKeyboard(input) {
    const reveal=()=>{
      if(!this.physicalTyping&&window.matchMedia?.('(hover: hover) and (pointer: fine)').matches){this.activeInputId=input.id;this.showKeyboard(true);}
    };
    input.addEventListener('mouseenter',reveal);
    input.addEventListener('focus',()=>{this.activeInputId=input.id;reveal();});
    input.addEventListener('blur',()=>{this.physicalTyping=false;});
    input.addEventListener('keydown',event=>{
      if(event.key.length===1||['Backspace','Delete','Enter'].includes(event.key)){this.physicalTyping=true;this.showKeyboard(false);}
    });
    input.addEventListener('paste',()=>{this.physicalTyping=true;this.showKeyboard(false);});
    input.addEventListener('input',event=>{if(event.isTrusted){this.physicalTyping=true;this.showKeyboard(false);}});
  },
  editKey(value,start,end,key,accent=false) {
    const marks={α:'ά',ε:'έ',η:'ή',ι:'ί',ο:'ό',υ:'ύ',ω:'ώ',ϊ:'ΐ',ϋ:'ΰ',Α:'Ά',Ε:'Έ',Η:'Ή',Ι:'Ί',Ο:'Ό',Υ:'Ύ',Ω:'Ώ'};
    if(key==='backspace'){if(start===end&&start>0)start=Array.from(value.slice(0,start)).slice(0,-1).join('').length;return {value:value.slice(0,start)+value.slice(end),caret:start,accent};}
    if(key==='accent'){
      const at=start===end?start-1:start,letter=value[at];
      if(at>=0&&marks[letter])return {value:value.slice(0,at)+marks[letter]+value.slice(at+1),caret:at+1,accent:false};
      return {value,caret:start,accent:!accent};
    }
    const text=accent?(marks[key]||key):key;
    return {value:value.slice(0,start)+text+value.slice(end),caret:start+text.length,accent:false};
  },
  typeKey(key) {
    const root=document.getElementById('samePersonRoot');
    let input=this.activeInputId?document.getElementById(this.activeInputId):null;
    if(!input||input.readOnly||!root.contains(input))input=root.querySelector('input:not([readonly]),textarea');
    if(!input)return;
    this.activeInputId=input.id;
    const edit=this.editKey(input.value,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,key,this.accentArmed);
    this.accentArmed=edit.accent;input.value=edit.value;input.focus({preventScroll:true});input.setSelectionRange(edit.caret,edit.caret);input.dispatchEvent(new Event('input',{bubbles:true}));
    const accent=root.querySelector('[data-key="accent"]');accent?.setAttribute('aria-pressed',String(this.accentArmed));
  },
  render() {
    const root=document.getElementById('samePersonRoot'),ru=lang==='ru';
    const task=this.deck[this.index];
    root.replaceChildren();
    const el=(tag,text,cls)=>{const node=document.createElement(tag);node.textContent=text;if(cls)node.className=cls;return node;};
    const back=el('button',ru?'← Назад':'← Back','tool-btn same-person-back');back.type='button';back.disabled=!this.history.length;back.onclick=()=>this.previous();
    root.append(el('h2',t('sub_forms'),'same-person-title'));
    if(!task){
      const progress=document.createElement('div');progress.innerHTML=trainingProgressHTML(this.deck.filter(q=>q.solved.every(Boolean)).length,this.deck.length);root.append(progress);
      root.append(el('p',this.deck.length?(ru?`Верно с первой попытки: ${this.correct} из ${this.deck.length*2}`:`Correct on first attempt: ${this.correct} of ${this.deck.length*2}`):t('empty_practice')));
      const skipped=this.deck.filter(q=>q.skipped).length;if(skipped)root.append(el('p',ru?`Пропущено заданий: ${skipped}`:`Skipped tasks: ${skipped}`));
      root.append(back);
      const restart=el('button',ru?'Ещё раз':'Try again','tool-btn');restart.onclick=()=>this.start(practicePool);root.append(restart);return;
    }
    const progress=document.createElement('div');progress.innerHTML=trainingProgressHTML(this.deck.filter(q=>q.solved.every(Boolean)).length,this.deck.length);root.append(progress);
    task.visited=true;
    const source=el('div','','same-person-source');
    const sourceTop=el('div','','same-person-source-top');
    sourceTop.append(el('span',(ru?'Дано · ':'Given · ')+this.labels()[task.source]));
    const reference=el('button',ru?'Справка':'Reference','tool-btn same-person-reference');reference.type='button';reference.setAttribute('aria-label',ru?'Справка по глаголу':'Verb reference');
    reference.onclick=()=>openPracticeHelp({v:task.v,p:task.p,tense:task.source},reference);sourceTop.append(reference);source.append(sourceTop);
    source.append(el('div',task.v['conj_'+task.source][task.p],'same-person-source-word'));
    const person=(ru?['я','ты','он / она','мы','вы','они']:['I','you','he / she','we','you','they'])[task.p];
    source.append(el('p',PERSONS[task.p]+' — '+person+' · '+verbTrans(task.v),'same-person-context'));
    const change=el('button',ru?'Сменить глагол ↻':'Change verb ↻','same-person-change');change.type='button';change.onclick=()=>this.changeVerb();if(typeof cardPracticeContext==='undefined'||cardPracticeContext?.scope!=='single')source.append(change);root.append(source);
    root.append(el('p',ru?'Сохрани лицо и число. Напиши две другие формы.':'Keep the person and number. Write the other two forms.','same-person-instructions'));
    task.hints ||= [false,false];
    task.targets.forEach((tense,i)=>{
      const form=document.createElement('form');form.className='same-person-field'+(task.solved[i]?' is-correct':task.feedback[i]?' has-error':'');
      const header=el('div','','same-person-answer-header');
      const label=el('label',this.labels()[tense]);label.htmlFor='same-person-answer-'+i;header.append(label);form.append(header);
      const answer=task.v['conj_'+tense][task.p];
      const parts=this.parts(answer,task.p);
      if(task.solved[i]) {
        const word=el('div','','same-person-hint');word.append(document.createTextNode(parts.base),el('strong',parts.ending),document.createTextNode(' ✓'));form.append(word);
      } else {
        const entry=el('div','','same-person-entry');
        const input=document.createElement('input');input.type='text';input.value=task.values[i];input.autocomplete='off';input.spellcheck=false;input.autocapitalize='none';input.lang='el';input.required=true;
        input.placeholder=ru?'Полная форма':'Full form';input.id='same-person-answer-'+i;this.bindKeyboard(input);
        input.setAttribute('aria-describedby','same-person-feedback-'+i);
        if(task.feedback[i])input.setAttribute('aria-invalid','true');
        input.oninput=()=>{task.values[i]=input.value;};entry.append(input);
        const check=el('button',ru?'Проверить':'Check','tool-btn');check.type='submit';
        const hint=el('button',ru?'Подсказка':'Hint','tool-btn');hint.type='button';
        hint.onclick=()=>{task.hints[i]=true;hintText.hidden=false;hint.disabled=true;};
        hint.disabled=task.hints[i];header.append(hint);entry.append(check);form.append(entry);
        const hintText=el('p',parts.base+'…','same-person-hint');hintText.hidden=!task.hints[i];form.append(hintText);
      }
      const feedback=el('span',task.feedback[i],'same-person-feedback');feedback.id='same-person-feedback-'+i;feedback.setAttribute('aria-live','polite');feedback.hidden=!task.feedback[i];form.append(feedback);
      form.onsubmit=event=>{event.preventDefault();if(task.solved[i])return;
        if(window.Subscriptions?.use)Subscriptions.use('change',Subscriptions.task(task),()=>{if(this.deck[this.index]===task)this.check(i);});else this.check(i);
      };
      root.append(form);
    });
    const keyboardToggle=el('button',ru?'⌨ Греческая клавиатура':'⌨ Greek keyboard','tool-btn same-person-keyboard-toggle');keyboardToggle.type='button';keyboardToggle.setAttribute('aria-expanded',String(Boolean(this.keyboardOpen)));keyboardToggle.setAttribute('aria-controls','same-person-keyboard');
    const keyboard=el('div','','same-person-keyboard');keyboard.id='same-person-keyboard';keyboard.hidden=!this.keyboardOpen;keyboard.setAttribute('role','group');keyboard.setAttribute('aria-label',ru?'Греческая клавиатура':'Greek keyboard');
    const keys=[...'αβγδεζηθικλμνξοπρστυφχψωςϊϋ','accent',' ','.',';','backspace'];
    keys.forEach(key=>{const caption=key==='accent'?'τόνος':key==='backspace'?'⌫':key===' '?(ru?'Пробел':'Space'):key;const button=el('button',caption,'same-person-key');button.type='button';button.dataset.key=key;button.setAttribute('aria-label',key==='backspace'?(ru?'Удалить букву':'Delete letter'):key==='accent'?(ru?'Ударение':'Accent'):caption);if(key==='accent')button.setAttribute('aria-pressed',String(Boolean(this.accentArmed)));button.onmousedown=event=>event.preventDefault();button.onclick=()=>this.typeKey(key);keyboard.append(button);});
    keyboardToggle.onclick=()=>{this.physicalTyping=false;this.showKeyboard(!this.keyboardOpen);};
    root.append(keyboardToggle,keyboard);
    const footer=el('div','','same-person-navigation');footer.append(back);
    const done=task.solved.every(Boolean);
    if(!done){const skip=el('button',ru?'Пропустить →':'Skip →','tool-btn same-person-skip');skip.type='button';skip.onclick=()=>this.advance();footer.append(skip);}
    if(done) {
      const notebook=el('div','','same-person-notebook');
      notebook.append(el('strong',ru?'Закрепи в тетради':'Practise in your notebook'));
      notebook.append(el('p',ru?'Запиши эти три формы в тетрадь и составь с ними простые предложения.':'Write these three forms in your notebook and make simple sentences with them.'));
      notebook.append(el('p',['pres','past','fut'].map(k=>task.v['conj_'+k][task.p]).join(' · '),'same-person-hint'));
      const sentences=this.sentences(task.v);
      if(sentences.length) {
        notebook.append(el('p',ru?'Переведи на греческий и сравни с примером ответа. Возможны и другие правильные варианты.':'Translate into Greek and compare with the example answer. Other correct translations are possible.'));
        task.sentenceDrafts ||= [];
        sentences.forEach(([russian,greek],i)=>{
          const label=el('label','','same-person-field');label.append(el('span',russian));
          const draft=document.createElement('textarea');draft.id='same-person-sentence-'+i;this.bindKeyboard(draft);draft.rows=2;draft.value=task.sentenceDrafts[i]||'';draft.lang='el';draft.spellcheck=false;
          draft.oninput=()=>{task.sentenceDrafts[i]=draft.value;};label.append(draft);notebook.append(label);
          const details=document.createElement('details');const summary=el('summary',ru?'Показать ответ':'Show answer');details.append(summary,el('p',greek,'same-person-model'));notebook.append(details);
        });
      }
      root.append(notebook);
      // Continue belongs after the optional notebook activity.
      const next=el('button',ru?'Далее →':'Next →','fill-submit');next.onclick=()=>this.advance();
      footer.append(next);
    }
    root.append(footer);
  },
  matches(given,expected) {
    const normalize=s=>stripAccents(s.normalize('NFC').trim().toLocaleLowerCase('el').replace(/\s+/g,' '));
    return expected.split(/\s*\/\s*/).some(answer=>normalize(answer)===normalize(given));
  },
  check(onlyIndex) {
    const task=this.deck[this.index];if(!task)return;
    task.targets.forEach((tense,i)=>{
      if((onlyIndex !== undefined && i !== onlyIndex)||task.solved[i])return;
      const answer=task.v['conj_'+tense][task.p];
      const ok=this.matches(task.values[i],answer);
      if(!task.attempted[i]){task.attempted[i]=true;if(ok)this.correct++;recordAnswer(task.v,tense,ok);}
      task.solved[i]=ok;
      task.feedback[i]=ok?(lang==='ru'?'✓ Верно':'✓ Correct'):(lang==='ru'?'Пока неверно. Проверь основу и окончание или открой справку.':'Not yet. Check the stem and ending or open the reference.');
    });
    if(task.solved.every(Boolean))task.skipped=false;
    this.render();
  }
};
