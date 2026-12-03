/* NODE_PATH=<bundled node_modules> node tests/exam_center.test.cjs */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const base=process.env.EXAM_PREVIEW_URL||'http://127.0.0.1:8783';
const context=vm.createContext({window:{}});
for(const name of ['exam-tasks.js','exam-training-data.js','exam-library.js','diagnostic-data.js'])vm.runInContext(fs.readFileSync(name,'utf8'),context);
const {EXAM_TRAINING:exams,EXAM_LIBRARY:library,DIAGNOSTIC_QUESTIONS:diagnostic,ExamTasks:T}=context.window;
assert.equal(exams.length,6);assert.equal(diagnostic.length,30);
assert.equal(diagnostic.filter(q=>q.topic==='vocab').length,0,'No isolated translation questions');
// Revised questions must not be erased again on every reload.
let memory=null;
function bootDiagnostic(){const root={innerHTML:'',addEventListener(){}};const c=vm.createContext({window:{DIAGNOSTIC_QUESTIONS:diagnostic,scrollTo(){}},document:{querySelector:()=>root},localStorage:{getItem:()=>memory,setItem(k,v){memory=v;}}});vm.runInContext(fs.readFileSync('diagnostic.js','utf8'),c);return c;}
const first=bootDiagnostic();vm.runInContext("state.answers[6]=1;state.answers[24]=1;state.index=24;state.screen='quiz';save()",first);
const second=bootDiagnostic();assert.equal(vm.runInContext('state.answers[6]',second),1);assert.equal(vm.runInContext('state.answers[24]',second),1);assert.equal(vm.runInContext('state.index',second),24);
for(const level of ['a2','b1'])assert.deepEqual(Array.from(exams.filter(e=>e.level===level).map(e=>e.number)),[1,2,3]);
for(const e of exams){
 const ids=new Set();for(const p of [...e.readings,...e.listening])for(const q of p.questions){assert(!ids.has(q.id));ids.add(q.id);if(q.options)assert(q.options.includes(q.answer));}
 const answers=Object.fromEntries([...e.readings,...e.listening].flatMap(p=>p.questions.map(q=>[q.id,q.answer])));
 assert.equal(T.score(e.readings,answers).points,25);assert.equal(T.score(e.listening,answers).points,25);
 for(const p of e.readings.filter(p=>p.kind==='fragment')){const a={};p.questions.forEach((q,i)=>assert(T.assignFragment(p,a,p.bank.indexOf(q.answer),String(i+1))));assert.equal(T.score([p],a).correct,p.questions.length);T.assignFragment(p,a,p.bank.indexOf(p.questions[0].answer),'2');assert.equal(a[p.questions[0].id],undefined,'One fragment cannot fill two gaps');}
}
const letterPack=exams.find(e=>e.id==='b1-1').readings.find(p=>p.id==='ads');const letterHTML=T.controls(letterPack,{});assert(letterHTML.includes('exam-letter-options'));assert.equal((letterHTML.match(/exam-letter-task/g)||[]).length,letterPack.questions.length);assert.equal((T.text(letterPack).match(/class="exam-advert"/g)||[]).length,6);
assert.equal(library.tests.length,8);
for(const t of library.tests){assert.equal(t.sections.length,4);for(const s of t.sections){for(const p of s.pages)assert(fs.existsSync(p.image));for(const src of s.audio)assert(fs.existsSync(src));}}

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const ctx=await browser.newContext({viewport:{width:1360,height:1000}});
 await ctx.addInitScript(()=>{localStorage.setItem('greekOnboarding:guest','done');localStorage.setItem('greekStorageNotice:v1','seen');localStorage.setItem('greekTrainerLang','ru');localStorage.setItem('greekStudyLevel','a2');localStorage.setItem('gm_entry_offer_v1','seen');localStorage.setItem('gm_alternative_navigation_v4',JSON.stringify({onboarded:true}));});
 await ctx.route('https://telegram.org/**',r=>r.fulfill({body:''}));
 const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/exam.html?module=grammar');
 await page.waitForSelector('.grammar-topic');
 await page.locator('[data-ex-action="home"]').click();
 assert.equal(new URL(page.url()).searchParams.get('module'),null);
 assert.equal(await page.locator('.exam-hub-grid .exam-center-card').count(),3);assert.equal(await page.locator('.exam-center-banner').count(),0);assert((await page.locator('.exam-access-plus').innerText()).includes('Plus'));await page.goto(base+'/exam.html?module=reading');await page.waitForSelector('[data-ex-action="home"]');
 await page.locator('[data-ex-action="home"]').click();
 assert(await page.getByRole('heading',{name:'Экзамен',exact:true}).isVisible());
 await page.reload();await page.getByRole('heading',{name:'Экзамен',exact:true}).waitFor();
 await page.locator('[data-center="past"]').click();await page.waitForSelector('.exam-prep-skills');assert.equal(await page.locator('[data-center="prep-skill"]').count(),4);await page.locator('[data-center="prep-skill"][data-section="speaking"]').click();await page.locator('.exam-speaking-choices a[href="exam.html?module=pictures"]').click();await page.waitForSelector('.exam-picture-layout');assert.equal(await page.locator('.exam-scene').count(),1);await page.locator('[data-ex-action="prep-speaking"]').click();await page.getByRole('heading',{name:'Подготовка к говорению',exact:true}).waitFor();await page.locator('[data-center="prep-tab"][data-tab="years"]').click();await page.waitForSelector('.exam-year-grid');
 assert.equal(await page.locator('.exam-year-card').count(),4);
 await page.locator('[data-center="level"][data-level="b1"]').click();
 await page.locator('[data-test="b1-2015"][data-section="reading"]').click();
 await page.locator('.past-page-image').waitFor();await page.locator('#pastNotes').fill('1 — 3');
 await page.locator('[data-center="past-section"][data-section="listening"]').click();
 assert((await page.locator('audio').getAttribute('src')).includes('b1/2015/'));
 await page.locator('[data-center="past-section"][data-section="reading"]').click();assert.equal(await page.locator('#pastNotes').inputValue(),'1 — 3');
 await page.screenshot({path:'tmp/exam-past-desktop.png',fullPage:true});
 await page.locator('[data-center="hub"]').click();await page.locator('[data-center="mock"]').click();await page.waitForSelector('[data-center="start"]');
 assert.equal(await page.locator('.exam-center-grid .exam-center-card').count(),3);
 await page.locator('[data-center="variant"][data-variant="2"]').click();await page.locator('[data-center="start"]').click();
 const answer=page.locator('[data-task-answer]').first();await answer.check();const value=await answer.getAttribute('value');
 assert.equal(await page.locator('.task-feedback').count(),0,'No immediate grading in mock');
 assert.equal(await page.locator('[data-ex-action="reading-audio"]').count(),0,'No reading audio in strict exam');
 await page.reload();await page.waitForSelector('#strictClock');assert.equal(await page.locator('[data-task-answer]:checked').first().getAttribute('value'),value);
 await page.locator('[data-center="finish-stage"]').click();assert(await page.locator('[data-center="play"]').first().isVisible());
 await page.locator('[data-center="finish-stage"]').click();await page.locator('[data-run-draft="letter"]').fill('Αυτό είναι ένα δοκιμαστικό κείμενο.');
 await page.reload();await page.waitForSelector('[data-run-draft="letter"]');assert((await page.locator('[data-run-draft="letter"]').inputValue()).includes('δοκιμαστικό'));
 await page.locator('[data-center="finish-stage"]').click();await page.locator('[data-center="finish-stage"]').click();assert(await page.getByText('Προσωπικό', {exact:true}).count()===0);assert((await page.locator('#examRoot').innerText()).includes('Письмо и говорение не получили автоматического балла'));
 await page.goto(base+'/assessment.html?level=b1');await page.waitForSelector('#immediateFeedback');await page.locator('#immediateFeedback').check();await page.locator('.skill-row button').first().click();
 const fragment=page.locator('[data-fragment]').first();await fragment.fill('1');await fragment.press('Tab');assert((await page.locator('.fragment-bank input').first().inputValue())==='1');
 await page.locator('[data-quick-check]').click();assert(await page.locator('.task-feedback').count()>0);await page.reload();await page.locator('.skill-row button').first().click();assert(await page.locator('.task-feedback').count()>0);
 await page.screenshot({path:'tmp/exam-quick-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:'tmp/exam-quick-mobile.png',fullPage:true});
 await page.goto(base+'/diagnostic.html');await page.waitForSelector('[data-action="start"]');await page.locator('[data-action="start"]').click();await page.locator('[data-choice="0"]').click();assert(await page.locator('[data-action="next"]').isEnabled());await page.locator('[data-action="next"]').click();await page.locator('[data-choice="1"]').click();await page.locator('[data-action="intro"]').click();assert((await page.locator('[data-action="start"]').innerText()).includes('Продолжить'));await page.reload();await page.locator('[data-action="start"]').click();assert((await page.locator('.meta').innerText()).includes('Вопрос 2'));assert.equal(await page.locator('[data-choice="1"]').getAttribute('aria-pressed'),'true');
 await page.screenshot({path:'tmp/diagnostic-mobile.png',fullPage:true});await page.goto(base+'/#/training-source');await page.waitForSelector('a.tile[href="assessment.html"]');await page.locator('a.tile[href="assessment.html"]').click();await page.getByRole('heading',{name:'Быстрая проверка знаний',exact:true}).waitFor();assert.equal(await page.locator('.quick-intro-card a').getAttribute('href'),'diagnostic.html');assert.deepEqual(errors,[]);
 await browser.close();console.log('PASS: 6 variants, grading, fragment assignments, 8 source tests, navigation, independent level state, mock drafts/reload, quick feedback, diagnostic resume, mobile layout.');
})().catch(e=>{console.error(e);process.exit(1)});
