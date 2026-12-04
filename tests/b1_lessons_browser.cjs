const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.env.B1_LESSON_BASE||'http://127.0.0.1:8791',key='gm_alternative_navigation_v4';
(async()=>{const browser=await chromium.launch({headless:true,channel:'chrome'});try{
 const context=await browser.newContext({viewport:{width:390,height:844}});
 await context.addInitScript(()=>{if(!localStorage.getItem('gm_alternative_navigation_v4'))localStorage.setItem('gm_alternative_navigation_v4',JSON.stringify({onboarded:true,level:'B1',words:[{greek:'η δοκιμή',russian:'проба'}]}));if(!localStorage.getItem('greekStudyLevel'))localStorage.setItem('greekStudyLevel','b1');});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
 const goto=async route=>{await page.goto(base+'/#/'+route);await page.locator('main h1').waitFor();};
 const store=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const overflow=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'No mobile horizontal overflow');
 await goto('lessons');assert.equal(await page.locator('main a[href^="#/lesson/b1-"]').count(),9);assert((await page.locator('main').innerText()).includes('ΚΛΙΚ B1'));
 const units=await page.evaluate(()=>B1_KLIK_LESSONS.map(l=>({id:l.id,total:l.words.length,wordCount:l.words.filter(w=>w.kind!=='phrase').length,verbs:l.words.filter(w=>w.kind==='verb').length,phrases:l.words.filter(w=>w.kind==='phrase').length})));
 for(const l of units){
  await goto('lesson/'+l.id);assert.equal(await page.locator('main a[href$="/grammar"]').count(),0,'B1 lesson does not point to unrelated grammar');await overflow();
  for(const [part,count] of [['words',l.wordCount],['verbs',l.verbs],['phrases',l.phrases]]){await goto('lesson/'+l.id+'/'+part);assert.equal(await page.locator('main article.saved-word').count(),count);await overflow();}
  await goto('cards/lesson/'+l.id);assert.equal(await page.locator('.proto-progress').getAttribute('aria-valuemax'),String(l.total));await page.locator('[data-review="flip"]').click();assert.equal(await page.locator('.proto-grades button').count(),3);await overflow();
 }
 console.log('All nine units: words, phrases, verbs, cards, mobile layout OK');
 await goto('lesson/b1-1/words');const first=await page.locator('article.saved-word strong').first().innerText();await page.locator('[data-b1-word-action="save"]').first().click();assert((await store()).words.some(w=>w.greek===first));
 await page.reload();assert(await page.locator('[data-b1-word-action="save"]').first().isDisabled());assert.equal((await store()).words.filter(w=>w.greek===first).length,1);assert((await store()).words.some(w=>w.greek==='η δοκιμή'));
 await page.evaluate(()=>{window.__spoken=[];window.speechSynthesis.cancel=()=>{};window.speechSynthesis.speak=u=>window.__spoken.push(u.text);});await page.locator('[data-b1-word-action="audio"]').first().click();assert.equal(await page.evaluate(()=>window.__spoken[0]),first);
 await goto('cards/lesson/b1-2');await page.locator('[data-review="skip"]').click();await page.reload();assert.equal(await page.locator('.proto-progress').getAttribute('aria-valuenow'),'1');
 await goto('lesson/b1-3/practice');await page.locator('[data-mode="quiz"]').click();await page.waitForURL('**/#/training');let s=await store();assert.equal(s.session.items.length,10);const firstBatch=s.session.items.map(w=>w.id);
 // Reload after an incorrect answer: one mistake, no duplicate attempt or progress loss.
 const correct=s.session.items[0].russian;const wrong=await page.locator('[data-answer]').evaluateAll((buttons,correct)=>buttons.map(b=>b.dataset.answer).find(x=>x!==correct),correct);await page.locator('[data-answer]').filter({hasText:wrong}).first().click();await page.reload();s=await store();assert(s.session.answered);assert.equal(s.mistakes.length,1);
 await page.locator('[data-action="next-question"]').click();
 for(let i=1;i<10;i++){s=await store();await page.locator('[data-answer]').evaluateAll((buttons,answer)=>buttons.find(b=>b.dataset.answer===answer).click(),s.session.items[i].russian);await page.locator('[data-action="next-question"]').click();}
 assert((await page.locator('main').innerText()).includes('9 / 10'));assert.equal((await store()).session.finished,true);
 await goto('lesson/b1-3/practice');await page.locator('[data-mode="quiz"]').click();s=await store();assert(s.session.items.every(w=>!firstBatch.includes(w.id)),'Next session reaches the next vocabulary batch');
 await goto('lesson/b1-4/practice');await page.locator('[data-mode="greek"]').click();s=await store();assert.equal(s.session.mode,'greek');await page.locator('[name="answer"]').fill(' '+s.session.items[0].greek.normalize('NFD')+' ');await page.locator('#answer-form button').click();assert((await page.locator('.feedback').innerText()).includes('Верно'));assert.equal((await store()).session.correct,1);
 await goto('lesson/b1-5/verbs');await page.locator('[data-train-source="lessonverbs"]').click();s=await store();assert(s.session.items.every(w=>w.kind==='verb'));
 await goto('lesson/b1-1');await page.locator('#topLvl').selectOption('A2');await page.waitForURL('**/#/lessons');assert.equal(await page.locator('main a[href^="#/lesson/b1-"]').count(),0);assert.equal(await page.locator('main a[href^="#/lesson/"]').count(),3);
 await goto('lesson/1/words');assert.equal(await page.locator('main .word-row').count(),3,'A2 demonstration retained');
 // A direct B1 bookmark restores its level, including in an A2 browser.
 await goto('lesson/b1-9');assert.equal(await page.locator('#topLvl').inputValue(),'B1');assert((await page.locator('main h1').innerText()).includes('Погода'));
 await page.setViewportSize({width:1400,height:1000});await goto('lessons');await overflow();
 await page.screenshot({path:'/tmp/greek-b1-materials-source/b1-lessons-desktop.png',fullPage:true});await page.setViewportSize({width:390,height:844});await goto('lesson/b1-1');await page.screenshot({path:'/tmp/greek-b1-materials-source/b1-lesson-mobile.png',fullPage:true});
 assert.deepEqual(errors,[]);console.log('Dictionary persistence, audio, card resume, training scoring/reload/rotation, Greek input, verb scope and A2/B1 isolation: OK');
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
