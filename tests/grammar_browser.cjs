// NODE_PATH=<bundled node_modules> node tests/grammar_browser.cjs
const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({viewport:{width:1400,height:1050}});
 await context.addInitScript(()=>{localStorage.setItem('greekOnboarding:guest','done');localStorage.setItem('greekStorageNotice:v1','seen');});
 await context.route('**/subscriptions.js',r=>r.fulfill({contentType:'text/javascript',body:'window.Subscriptions={plan:()=>"plus",require:()=>true,render(){}};'}));
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>typeof accountReady!=='undefined'&&accountReady&&!document.querySelector('.wrap').inert);
 await page.goto('http://localhost:8000/exam.html?module=grammar');await ready();await page.evaluate(()=>{setLang('ru');rewardSoundOn=false;rewardVoiceOn=false;});
 assert.equal(await page.locator('.grammar-topic').count(),8);
 await page.locator('[data-ex-action="grammar-topic"][data-topic="3"]').click();
 assert(await page.locator('.grammar-question').first().isVisible());
 await page.locator('[data-stage="learn"]').first().click();
 assert(await page.locator('.grammar-rules').isVisible());
 assert(await page.locator('[data-ex-action="grammar-audio"]').first().isVisible());
 assert.equal(await page.evaluate(()=>{let spoken='';window.speechSynthesis.speak=u=>spoken=u.text;document.querySelector('[data-ex-action="grammar-audio"]').click();return spoken;}),await page.evaluate(()=>A2_GRAMMAR[3].examples[0][0]));
 await page.locator('[data-stage="input"]').first().click();
 await page.fill('#grammar-gram-nouns-10','παιδιου');await page.locator('#grammar-gram-nouns-10').press('Enter');
 assert((await page.locator('[data-question="gram-nouns-10"]').innerText()).includes('ударение'));
 assert.equal(await page.evaluate(()=>progress.correct),0);
 await page.fill('#grammar-gram-nouns-10','παιδιού');await page.locator('#grammar-gram-nouns-10').press('Enter');assert.equal(await page.evaluate(()=>progress.correct),1);
 await page.evaluate(()=>examGrammarCheck('gram-nouns-10','παιδιού'));assert.equal(await page.evaluate(()=>progress.correct),1);
 await page.locator('[data-stage="gap"]').first().click();await page.selectOption('#grammar-gram-nouns-5','παιδιά');await page.locator('[data-ex-action="grammar-check"][data-key="gram-nouns-5"]').click();assert.equal(await page.evaluate(()=>progress.correct),2);
 // Solve every authored task through the exact scoring engine and inspect every stage.
 await page.evaluate(()=>{checkOlympusMilestones=()=>{};});
 for(let topic=0;topic<8;topic++)for(const stage of ['learn','choice','gap','input','context']){
  await page.evaluate(({topic,stage})=>{grammarTopic=topic;grammarStage=stage;renderExam();},{topic,stage});
  if(stage!=='learn')await page.evaluate(()=>{for(const [key,q] of [...examQuestions])examGrammarCheck(key,q.answer);});
 }
 assert.equal(await page.evaluate(()=>progress.correct),108);
 await page.evaluate(async()=>{await LearningStore.flush();});await page.reload();await ready();assert.equal(await page.evaluate(()=>progress.correct),108);
 await page.evaluate(()=>{examOpen('grammar');setLang('en');});assert((await page.locator('#examRoot h1').innerText()).includes('Grammar'));
 await page.evaluate(()=>{setLang('ru');document.querySelectorAll('.storage-notice button').forEach(b=>{if(b.textContent==='Понятно'||b.textContent==='Got it')b.click();});});await page.screenshot({path:'/tmp/a2-grammar-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});
 for(let i=0;i<8;i++){await page.evaluate(i=>{grammarTopic=i;grammarStage='learn';renderExam();},i);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Overflow in '+i);}
 await page.evaluate(()=>{grammarTopic=6;grammarStage='context';renderExam();});await page.screenshot({path:'/tmp/a2-grammar-mobile.png',fullPage:true});
 assert.equal(await page.evaluate(()=>grammarMatch(A2_GRAMMAR[1].tasks.find(q=>q.id==='articles-12'),'μία')),'correct');
 assert.equal(await page.evaluate(()=>grammarMatch(A2_GRAMMAR[6].tasks[11],'στις οχτώ και τέταρτο')),'correct');
 assert.deepEqual(errors,[]);await browser.close();console.log('Grammar: stages, exact/accents feedback, accepted variants, 108 shared rewards, no double scoring, reload, languages and mobile layouts OK');
})().catch(e=>{console.error(e);process.exit(1)});
