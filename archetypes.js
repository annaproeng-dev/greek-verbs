const IMAGE_MAP={"characters/traveler": "assets/olympus/characters/traveler.png", "characters/scholar": "assets/olympus/characters/scholar.png", "mascots/zeus": "assets/olympus/mascots/zeus.png", "mascots/dionysus": "assets/olympus/mascots/dionysus.png", "mascots/hera": "assets/olympus/mascots/hera.png", "mascots/hephaestus": "assets/olympus/mascots/hephaestus.png", "characters/guardian": "assets/olympus/characters/guardian.png", "mascots/apollo": "assets/olympus/mascots/apollo.png", "characters/oracle": "assets/olympus/characters/oracle.png", "characters/sage": "assets/olympus/characters/sage.png", "characters/jester": "assets/olympus/characters/jester.png", "characters/ruler": "assets/olympus/characters/ruler-male.png", "characters/creator": "assets/olympus/characters/creator.png", "characters/warrior": "assets/olympus/characters/warrior-male.png", "characters/magician": "assets/olympus/characters/magician.png"};
const HEROES=[
{id:'traveler',name:'Странник',asset:'characters/traveler',tag:'В кафе',description:'Путешествуй и узнавай полезные фразы.',mission:'Закажи кофе',intro:'Выбери подходящий ответ и заверши небольшую сцену.',kind:'choice',items:[{q:'Ты хочешь заказать кофе. Что скажешь?',choices:['Θέλω έναν καφέ. — Я хочу кофе.','Θέλω νερό. — Я хочу воды.','Διαβάζω ένα βιβλίο. — Я читаю книгу.'],correct:0,hint:'Ищи слово καφέ — кофе.'}],win:'Отлично, кофе заказан!'},
{id:'scholar',name:'Учёный',asset:'characters/scholar',tag:'Открытие',description:'Изучай новые слова с подсказками.',mission:'Открой слово',intro:'Сначала запомни значение, а затем выбери перевод.',kind:'choice',items:[{q:'Что означает νερό?',study:'Запомни: νερό — вода',choices:['Вода','Кофе','Хлеб'],correct:0,hint:'Посмотри на подсказку: νερό — вода.'}],win:'Открытие сделано!'},
{id:'sage',name:'Мудрец',asset:'characters/sage',tag:'Повторение',description:'Повторяй знакомые слова в спокойном темпе.',mission:'Найди пары',intro:'Нажми на греческое слово, затем на его перевод.',kind:'pairs',pairs:[['νερό','вода'],['καφές','кофе'],['ψωμί','хлеб']],win:'Отличное повторение!'},
{id:'jester',name:'Шут',asset:'characters/jester',tag:'Игра',description:'Замечай забавную путаницу в словах.',mission:'Что перепуталось?',intro:'Найди пару с неверным переводом.',kind:'choice',items:[{q:'Какая пара неправильная?',choices:['νερό — вода','καφές — кофе','ψωμί — космический корабль 🚀'],correct:2,hint:'ψωμί — это хлеб, а не космический корабль.'}],win:'Путаница найдена!'},
{id:'ruler',name:'Правитель',asset:'characters/ruler',tag:'Личный план',description:'Ты сам решаешь, сколько заниматься сегодня.',mission:'Твой план на сегодня',intro:'Выбери комфортную цель и выполняй задания любых героев.',kind:'goal',win:'План выполнен!'},
{id:'creator',name:'Творец',asset:'characters/creator',tag:'Коллекция фраз',description:'Собирай полезные фразы по одной теме.',mission:'Коллекция «В кафе»',intro:'Выбери греческую фразу, а затем её перевод.',kind:'pairs',pairs:[['Θέλω καφέ','Я хочу кофе'],['Θέλω νερό','Я хочу воды'],['Ευχαριστώ','Спасибо']],win:'Коллекция собрана!'},
{id:'warrior',name:'Воин',asset:'characters/warrior',tag:'Три шага',description:'Попробуй себя в коротком испытании без таймера.',mission:'Первый шаг воина',intro:'Три простых вопроса. Победа — за завершение, даже если были ошибки.',kind:'choice',items:[{q:'Что означает ευχαριστώ?',choices:['Вода','Спасибо','Привет'],correct:1,hint:'ευχαριστώ — это «спасибо».'},{q:'Что означает νερό?',choices:['Вода','Кофе','Хлеб'],correct:0,hint:'νερό — это «вода».'},{q:'Что означает ναι?',choices:['Нет','Да','Спасибо'],correct:1,hint:'ναι означает «да».'}],win:'Испытание пройдено!'},
{id:'magician',name:'Маг',asset:'characters/magician',tag:'Волшебные пары',description:'Открывай волшебные пары слов.',mission:'Волшебные пары',intro:'Открывай по одной паре: выбери слово и его перевод.',kind:'pairs',pairs:[['γάτα','кошка'],['ήλιος','солнце'],['θάλασσα','море']],win:'Магия получилась!'}
];
HEROES.find(h=>h.id==='traveler').items=[
 {q:'Ты хочешь заказать кофе. Что скажешь?',choices:['Θέλω έναν καφέ.','Θέλω νερό.','Διαβάζω ένα βιβλίο.'],translations:['Я хочу кофе.','Я хочу воды.','Я читаю книгу.'],correct:0,hint:'Подсказка: καφέ — кофе.'},
 {q:'Ты просишь счёт. Что скажешь?',choices:['Καλημέρα.','Τον λογαριασμό, παρακαλώ.','Ευχαριστώ πολύ.'],translations:['Доброе утро.','Счёт, пожалуйста.','Большое спасибо.'],correct:1,hint:'Ищи слово λογαριασμό — счёт.'},
 {q:'Ты хочешь оплатить картой. Что спросишь?',choices:['Θέλω έναν καφέ.','Καλημέρα.','Μπορούμε να πληρώσουμε με κάρτα;'],translations:['Я хочу кофе.','Доброе утро.','Можно оплатить картой?'],correct:2,hint:'κάρτα — карта; πληρώσουμε — оплатить.'}
];
HEROES.find(h=>h.id==='traveler').intro='Три ситуации в кафе. Послушай фразы и переверни карточку, чтобы увидеть перевод.';
HEROES.find(h=>h.id==='scholar').items=[
 {q:'Что означает τσάι?',study:'Запомни: τσάι — чай',choices:['Чай','Молоко','Сок'],correct:0,hint:'В подсказке: τσάι — чай.'},
 {q:'Что означает πορτοκάλι?',study:'Запомни: πορτοκάλι — апельсин',choices:['Яблоко','Апельсин','Банан'],correct:1,hint:'В подсказке: πορτοκάλι — апельсин.'},
 {q:'Что означает μήλο?',study:'Запомни: μήλο — яблоко',choices:['Апельсин','Банан','Яблоко'],correct:2,hint:'В подсказке: μήλο — яблоко.'}
];
HEROES.find(h=>h.id==='jester').items=[
 {q:'Какая пара неправильная?',choices:['γάλα — молоко','τσάι — чай','μήλο — космический корабль 🚀'],correct:2,hint:'μήλο — это яблоко, а не космический корабль.'},
 {q:'Какая пара неправильная?',choices:['βιβλίο — книга','ήλιος — зонтик ☂️','γάτα — кошка'],correct:1,hint:'ήλιος — это солнце.'},
 {q:'Какая пара неправильная?',choices:['θάλασσα — подушка 🛏️','σκύλος — собака','σπίτι — дом'],correct:0,hint:'θάλασσα — это море.'}
];
HEROES.find(h=>h.id==='ruler').items=[
 {q:'Что означает καλημέρα?',choices:['Доброе утро','Спасибо','Спокойной ночи'],correct:0,hint:'καλημέρα — доброе утро.'},
 {q:'Что означает αντίο?',choices:['Пожалуйста','До свидания','Доброе утро'],correct:1,hint:'αντίο — до свидания.'},
 {q:'Что означает συγγνώμη?',choices:['Привет','Спасибо','Извините'],correct:2,hint:'συγγνώμη — извините.'}
];
HEROES.find(h=>h.id==='creator').pairs=[['Έναν καφέ, παρακαλώ.','Один кофе, пожалуйста.'],['Τον λογαριασμό, παρακαλώ.','Счёт, пожалуйста.'],['Μόνο με τυρί, παρακαλώ.','Только с сыром, пожалуйста.']];
HEROES.find(h=>h.id==='warrior').items=[
 {q:'Как сказать «спокойной ночи»?',choices:['καληνύχτα','καλημέρα','ευχαριστώ'],correct:0,hint:'καληνύχτα — спокойной ночи.'},
 {q:'Как сказать «до свидания»?',choices:['ναι','αντίο','νερό'],correct:1,hint:'αντίο — до свидания.'},
 {q:'Как сказать «извините»?',choices:['όχι','καφές','συγγνώμη'],correct:2,hint:'συγγνώμη — извините.'}
];
HEROES.find(h=>h.id==='warrior').intro='Победа — это наше общее дело. Вперёд!';

HEROES.find(h=>h.id==='traveler').items.push(
 {q:'Попроси воду в кафе.',choices:['Τον λογαριασμό, παρακαλώ.','Ένα νερό, παρακαλώ.','Ευχαριστώ πολύ.'],translations:['Счёт, пожалуйста.','Воду, пожалуйста.','Большое спасибо.'],correct:1,hint:'νερό — вода.'},
 {q:'Поприветствуй официанта утром.',choices:['Καλημέρα σας.','Καληνύχτα.','Τον λογαριασμό.'],translations:['Доброе утро.','Спокойной ночи.','Счёт.'],correct:0,hint:'Καλημέρα — доброе утро.'},
 {q:'Поблагодари официанта.',choices:['Θέλω νερό.','Τον λογαριασμό.','Ευχαριστώ πολύ.'],translations:['Я хочу воды.','Счёт.','Большое спасибо.'],correct:2,hint:'Ευχαριστώ — спасибо.'}
);
HEROES.find(h=>h.id==='scholar').items.push(
 {q:'Что означает γάλα?',study:'Запомни: γάλα — молоко',choices:['Молоко','Чай','Сок'],correct:0,hint:'γάλα — молоко.'},
 {q:'Что означает μπανάνα?',study:'Запомни: μπανάνα — банан',choices:['Яблоко','Банан','Апельсин'],correct:1,hint:'μπανάνα — банан.'},
 {q:'Что означает τυρί?',study:'Запомни: τυρί — сыр',choices:['Хлеб','Молоко','Сыр'],correct:2,hint:'τυρί — сыр.'}
);
HEROES.find(h=>h.id==='jester').items.push(
 {q:'Какая пара неправильная?',choices:['νερό — вода','καφές — кофе','ψωμί — шляпа 🎩'],correct:2,hint:'ψωμί — хлеб.'},
 {q:'Какая пара неправильная?',choices:['βιβλίο — книга','γάλα — самолёт ✈️','τυρί — сыр'],correct:1,hint:'γάλα — молоко.'},
 {q:'Какая пара неправильная?',choices:['καρέκλα — облако ☁️','τραπέζι — стол','πόρτα — дверь'],correct:0,hint:'καρέκλα — стул.'}
);
HEROES.find(h=>h.id==='ruler').items.push(
 {q:'Что означает καλό βράδυ?',choices:['Добрый вечер','Спасибо','Да'],correct:0,hint:'καλό βράδυ — добрый вечер.'},
 {q:'Что означает παρακαλώ?',choices:['Нет','Пожалуйста','До свидания'],correct:1,hint:'παρακαλώ — пожалуйста.'},
 {q:'Что означает εντάξει?',choices:['Кофе','Извините','Хорошо'],correct:2,hint:'εντάξει — хорошо.'}
);
HEROES.find(h=>h.id==='warrior').items.push(
 {q:'Как сказать «пойдём»?',choices:['πάμε','αντίο','καληνύχτα'],correct:0,hint:'πάμε — пойдём.'},
 {q:'Как спросить «Как дела?»',choices:['Ευχαριστώ','Τι κάνεις;','Καληνύχτα'],correct:1,hint:'Τι κάνεις; — как дела?'},
 {q:'Как сказать «добро пожаловать»?',choices:['συγγνώμη','καληνύχτα','καλώς ήρθες'],correct:2,hint:'καλώς ήρθες — добро пожаловать.'}
);
HEROES.find(h=>h.id==='sage').pairs.push(['μήλο','яблоко'],['τυρί','сыр'],['γάλα','молоко']);
HEROES.find(h=>h.id==='creator').pairs.push(['Καλημέρα σας.','Доброе утро.'],['Ευχαριστώ πολύ.','Большое спасибо.'],['Θέλω νερό.','Я хочу воды.']);
HEROES.find(h=>h.id==='magician').pairs.push(['σκύλος','собака'],['σπίτι','дом'],['βιβλίο','книга']);


// Третья тройка заданий для каждого героя.
HEROES.find(h=>h.id==='traveler').items.push(
 {q:'Попроси меню в кафе.',choices:['Ένα τσάι, παρακαλώ.','Τον κατάλογο, παρακαλώ.','Πού είναι η στάση;'],translations:['Чай, пожалуйста.','Меню, пожалуйста.','Где остановка?'],correct:1,hint:'κατάλογος — меню.'},
 {q:'Закажи чай.',choices:['Ένα τσάι, παρακαλώ.','Έναν χυμό, παρακαλώ.','Ένα νερό, παρακαλώ.'],translations:['Чай, пожалуйста.','Сок, пожалуйста.','Воду, пожалуйста.'],correct:0,hint:'τσάι — чай.'},
 {q:'Спроси, сколько это стоит.',choices:['Τι ώρα είναι;','Πού είναι;','Πόσο κάνει;'],translations:['Который час?','Где это?','Сколько стоит?'],correct:2,hint:'Πόσο κάνει; — Сколько стоит?'}
);
HEROES.find(h=>h.id==='scholar').items.push(
 {q:'Что означает χυμός?',study:'Запомни: χυμός — сок',choices:['Сок','Чай','Молоко'],correct:0,hint:'χυμός — сок.'},
 {q:'Что означает ψάρι?',study:'Запомни: ψάρι — рыба',choices:['Хлеб','Рыба','Сыр'],correct:1,hint:'ψάρι — рыба.'},
 {q:'Что означает ντομάτα?',study:'Запомни: ντομάτα — помидор',choices:['Яблоко','Картофель','Помидор'],correct:2,hint:'ντομάτα — помидор.'}
);
HEROES.find(h=>h.id==='jester').items.push(
 {q:'Какая пара неправильная?',choices:['λουλούδι — цветок','δέντρο — дерево','πουλί — велосипед 🚲'],correct:2,hint:'πουλί — птица.'},
 {q:'Какая пара неправильная?',choices:['βροχή — дождь','φεγγάρι — бутерброд 🥪','αέρας — ветер'],correct:1,hint:'φεγγάρι — луна.'},
 {q:'Какая пара неправильная?',choices:['ρολόι — слон 🐘','παπούτσι — ботинок','τσάντα — сумка'],correct:0,hint:'ρολόι — часы.'}
);
HEROES.find(h=>h.id==='ruler').items.push(
 {q:'Что означает ναι?',choices:['Да','Нет','Спасибо'],correct:0,hint:'ναι — да.'},
 {q:'Что означает όχι?',choices:['Доброе утро','Нет','Пожалуйста'],correct:1,hint:'όχι — нет.'},
 {q:'Что означает καλώς ήρθες?',choices:['Спокойной ночи','До свидания','Добро пожаловать'],correct:2,hint:'καλώς ήρθες — добро пожаловать.'}
);
HEROES.find(h=>h.id==='warrior').items.push(
 {q:'Как сказать «добрый вечер»?',choices:['καλησπέρα','καληνύχτα','αντίο'],correct:0,hint:'καλησπέρα — добрый вечер.'},
 {q:'Как пожелать приятного аппетита?',choices:['καλό ταξίδι','καλή όρεξη','καλημέρα'],correct:1,hint:'καλή όρεξη — приятного аппетита.'},
 {q:'Как пожелать хорошей поездки?',choices:['καληνύχτα','ευχαριστώ','καλό ταξίδι'],correct:2,hint:'καλό ταξίδι — счастливого пути.'}
);
HEROES.find(h=>h.id==='sage').pairs.push(['δέντρο','дерево'],['βροχή','дождь'],['λουλούδι','цветок']);
HEROES.find(h=>h.id==='creator').pairs.push(['Ένα τσάι, παρακαλώ.','Чай, пожалуйста.'],['Τον κατάλογο, παρακαλώ.','Меню, пожалуйста.'],['Πόσο κάνει;','Сколько стоит?']);
HEROES.find(h=>h.id==='magician').pairs.push(['φεγγάρι','луна'],['πουλί','птица'],['αστέρι','звезда']);

const PLAN_ITEMS=[['Что значит νερό?',['Вода','Кофе','Хлеб'],0],['Как по-гречески «спасибо»?',['Ευχαριστώ','Καλημέρα','Όχι'],0],['Что означает καφές?',['Вода','Кофе','Хлеб'],1],['Что значит ναι?',['Нет','Да','Спасибо'],1],['Что означает ψωμί?',['Молоко','Хлеб','Вода'],1],['Что означает όχι?',['Да','Привет','Нет'],2],['Что значит καλημέρα?',['Доброе утро','Спокойной ночи','До свидания'],0],['Что значит γράφω?',['Писать','Читать','Пить'],0],['Что значит διαβάζω?',['Читать','Пить','Говорить'],0],['Что значит μιλάω?',['Пить','Говорить','Писать'],1],['Что значит θέλω?',['Я хочу','Я читаю','Я пью'],0],['Что значит γάτα?',['Собака','Кошка','Море'],1],['Что значит ήλιος?',['Солнце','Море','Кошка'],0],['Что значит θάλασσα?',['Хлеб','Море','Солнце'],1],['Τον λογαριασμό, παρακαλώ.',['Счёт, пожалуйста.','Я хочу воды.','Доброе утро.'],0]];
const CHECKS={
 reading:{title:'Чтение',text:'Η Μαρία μένει στην Κύπρο. Κάθε πρωί πίνει καφέ σε ένα μικρό καφέ κοντά στο σπίτι της. Το απόγευμα πηγαίνει στη βιβλιοθήκη και διαβάζει ένα βιβλίο. Αύριο θα πάει στη θάλασσα με τη φίλη της.',questions:[
 ['Где живёт Мария?',['На Кипре','В Греции','В Италии'],0],['Что она пьёт утром?',['Кофе','Воду','Чай'],0],['Какое кафе?',['Маленькое','Большое','Закрытое'],0],['Куда она идёт после полудня?',['В библиотеку','В магазин','В школу'],0],['Что она там делает?',['Читает книгу','Покупает кофе','Пишет письмо'],0],['Куда она пойдёт завтра?',['К морю','В кафе','На работу'],0]]},
 listening:{title:'Аудирование',audio:'Καλημέρα. Θέλω έναν καφέ, παρακαλώ.',questions:[['Что хочет человек?',['Кофе','Воду','Чай'],0],['Как человек поздоровался?',['Καλημέρα','Ευχαριστώ','Όχι'],0],['Какое вежливое слово прозвучало?',['Παρακαλώ','Αντίο','Συγγνώμη'],0],['Сколько кофе заказали?',['Один','Два','Три'],0]]}
};
const KEY='greekmaster_archetype_quest_v3';const fresh=()=>({hero:'traveler',points:0,firstAnswers:{},completed:{},oracle:false,guardian:false,day:'',dailyDone:0,goal:null,seenIntro:false,skillResults:{}});
let state;try{state={...fresh(),...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{state=fresh();}const shared=window.parent!==window&&window.parent.getArchetypeShared?window.parent.getArchetypeShared():null;if(shared){state.points=shared.points;state.hero=shared.hero;}if(!HEROES.some(h=>h.id===state.hero))state.hero='traveler';
const dayKey=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function updateDay(){const today=dayKey();if(state.day!==today){state.day=today;state.dailyDone=0;state.goal=null;}}updateDay();
const heroBank=Object.fromEntries(HEROES.map(h=>[h.id,{items:h.items?.slice(),pairs:h.pairs?.slice()}]));state.questTurns ||= {};for(const h of HEROES){if(heroBank[h.id].items)h.items=heroBank[h.id].items.slice(0,3);if(heroBank[h.id].pairs)h.pairs=heroBank[h.id].pairs.slice(0,3);}let taskIds=[0,1,2];
let screen='intro',index=0,correct=0,attempted=false,chosen=null,done=[],left=null,pairError='',completedThisRun=false,flipped={},attempts=0,earned=0,checkSkill=null,checkAnswers=[],onboardingStep=0;
let progressLastKey='', progressLastValue=0, feedbackAudio=null;
function toggleFeedbackSound(){state.feedbackSound=state.feedbackSound===false;save();render()}
function playQuestSound(victory=false){
  if(state.feedbackSound===false)return;
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!AudioEngine)return;
  try {
    feedbackAudio ||= new AudioEngine();
    if(feedbackAudio.state==='suspended')feedbackAudio.resume();
    const now=feedbackAudio.currentTime;
    const notes=victory?[523.25,659.25,783.99]:[659.25,783.99];
    notes.forEach((frequency,i)=>{
      const oscillator=feedbackAudio.createOscillator(),gain=feedbackAudio.createGain();
      const start=now+i*.095;
      oscillator.type='sine';oscillator.frequency.value=frequency;
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.075,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+.18);
      oscillator.connect(gain);gain.connect(feedbackAudio.destination);oscillator.start(start);oscillator.stop(start+.19);
    });
  } catch (_) { /* Sound is optional; the exercise remains usable. */ }
}
function playVictory(){
  if(state.feedbackSound===false)return;
  try{const sound=new Audio('assets/olympus/sounds/nike-victory.wav');sound.volume=.7;const p=sound.play();if(p&&typeof p.catch==='function')p.catch(()=>playQuestSound(true));}
  catch{playQuestSound(true)}
}
function replayVictory(){if(state.feedbackSound===false){state.feedbackSound=true;save();render()}playVictory()}
function questProgress(){
  const h=hero(); let completed,total,key;
  if(screen==='quest'||screen==='questResult'){
    total=3;key='quest:'+h.id+':'+taskIds[0];
    completed=screen==='questResult'?3:(h.kind==='pairs'?done.length:index+(chosen===currentItem()?.correct?1:0));
  } else if(screen==='plan'||screen==='planResult'){
    total=state.goal||0; key='plan:'+dayKey()+':'+total;
    completed=screen==='planResult'?total:index+(chosen===currentItem()?.correct?1:0);
  } else {progressLastKey='';return ''}
  if(!total)return '';
  completed=Math.min(completed,total);
  const pct=Math.round(completed/total*100),previous=key===progressLastKey?Math.min(progressLastValue,pct):0;
  progressLastKey=key;progressLastValue=pct;
  const soundOn=state.feedbackSound!==false;
  return `<div class="quest-progress-wrap"><div class="quest-progress-top"><span>Выполнено <strong>${completed} / ${total}</strong></span><button class="quest-sound" type="button" aria-pressed="${soundOn}" onclick="toggleFeedbackSound()">${soundOn?'🔊 Звук включён':'🔇 Звук выключен'}</button></div><div class="quest-track" role="progressbar" aria-label="Выполнено заданий" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${completed}"><span class="quest-track-fill" style="--from:${previous}%;--to:${pct}%"></span></div></div>`;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}}function hero(){return HEROES.find(h=>h.id===state.hero)}function img(path){return IMAGE_MAP[path]||''}
function selectHero(id){if(!HEROES.some(h=>h.id===id))return;state.hero=id;if(window.parent!==window&&window.parent.selectProfileAvatar)window.parent.selectProfileAvatar(id);screen='intro';save();render()}
function renderHeroes(){document.getElementById('heroes').innerHTML=HEROES.map(h=>`<button class="hero-option ${state.hero===h.id?'selected':''}" type="button" onclick="selectHero('${h.id}')" aria-pressed="${state.hero===h.id}"><img src="${img(h.asset)}" alt=""><span>${h.name}</span></button>`).join('')}
function speak(text){
  const status=document.getElementById('audioStatus');
  const tell=message=>{if(status)status.textContent=message};
  if(!('speechSynthesis'in window)){tell('Озвучка недоступна в этом браузере.');return;}
  const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('el'));
  if(!voice){tell('Греческий голос не найден в этом браузере.');return;}
  window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='el-GR';u.voice=voice;u.rate=.85;u.onerror=()=>tell('Не удалось воспроизвести озвучку.');window.speechSynthesis.speak(u);
}
function greekText(value){return (String(value||'').match(/[\u0370-\u03ff\u1f00-\u1fff]+/g)||[]).join(' ')}
function speakQuestion(){const text=greekText(currentItem().q);if(text)speak(text)}
function speakChoice(i){const text=greekText(currentItem().choices[i]);if(text)speak(text)}
function speakPair(i){speak(hero().pairs[i][0])}

function flip(n){flipped[n]=!flipped[n];render()}
function award(key,ok){if(!Object.hasOwn(state.firstAnswers,key)){state.firstAnswers[key]=ok;if(ok){state.points++;earned++;}if(window.parent!==window&&window.parent.recordArchetypeAnswer){window.parent.recordArchetypeAnswer(key,ok);state.points=window.parent.getArchetypeShared().points;}save()}}
function recordCompleted(){updateDay();state.dailyDone++;save()}
function resetRun(){index=0;correct=0;attempted=false;chosen=null;done=[];left=null;pairError='';completedThisRun=false;flipped={};attempts=0;earned=0}
function setGoal(n){updateDay();if(n!==null&&![5,10,15].includes(n))return;state.goal=n;save();if(n!==null){screen='plan';resetRun()}else screen='intro';render();if(n!==null)window.scrollTo({top:0,behavior:'instant'})}
function startQuest(replay=false){const h=hero(),bank=heroBank[h.id];if((state.questTurns[h.id]||0)>=3&&!replay){if(!state.onboardingCompleted){startOnboarding();return}screen='exhausted';render();return}const offset=((state.questTurns[h.id]||0)%3)*3;taskIds=[offset,offset+1,offset+2];if(bank.items)h.items=bank.items.slice(offset,offset+3);if(bank.pairs)h.pairs=bank.pairs.slice(offset,offset+3);save();screen='quest';resetRun();render();window.scrollTo({top:0,behavior:'instant'})}
function currentItem(){if(screen==='plan'){let q=PLAN_ITEMS[index];return {q:q[0],choices:q[1],correct:q[2],hint:'Верный ответ: '+q[1][q[2]]};}return hero().items[index]}
function answer(n){let item=currentItem();if(!item||chosen===item.correct||n<0||n>=item.choices.length)return;let ok=n===item.correct;attempts++;if(!attempted){award((screen==='plan'?'plan:'+dayKey():'v3:'+hero().id)+':'+(screen==='plan'?index:taskIds[index]),ok);if(ok)correct++;attempted=true;}chosen=n;if(ok){const total=screen==='plan'?state.goal:hero().items.length;if(index+1<total)playQuestSound(false);recordCompleted();}else if(attempts>=3){chosen=item.correct;recordCompleted();}render()}
function next(){let item=currentItem();if(chosen!==item.correct)return;let count=screen==='plan'?state.goal:hero().items.length;if(index+1<count){index++;attempted=false;chosen=null;flipped={};attempts=0}else{playVictory();if(screen==='quest'){state.completed[hero().id]=true;state.questTurns[hero().id]=(state.questTurns[hero().id]||0)+1;if(state.questTurns[hero().id]===3&&!state.onboardingCompleted){onboardingStep=0;screen='onboarding';save();render();return}}screen=screen==='plan'?'planResult':'questResult';save()}render()}
function chooseLeft(i){if(screen!=='quest'||hero().kind!=='pairs'||done.includes(i))return;left=i;pairError='';render()}
function chooseRight(i){const h=hero();if(screen!=='quest'||h.kind!=='pairs'||left===null||done.includes(i))return;let ok=left===i;award('v3:'+h.id+':'+taskIds[left],ok);if(ok){if(done.length+1===h.pairs.length)playVictory();else playQuestSound(false);done.push(left);correct++;recordCompleted();left=null;pairError='';if(done.length===h.pairs.length){state.completed[h.id]=true;state.questTurns[h.id]=(state.questTurns[h.id]||0)+1;completedThisRun=true;if(state.questTurns[h.id]===3&&!state.onboardingCompleted){onboardingStep=0;screen='onboarding'}save()}}else pairError=`Подсказка: ${h.pairs[left][0]} — ${h.pairs[left][1]}. Попробуй ещё раз.`;render()}
function continueAfterWin(){screen='intro';render()}
function startOnboarding(){onboardingStep=0;screen='onboarding';render()}
function nextOnboarding(){onboardingStep++;if(onboardingStep>=4){state.onboardingCompleted=true;save();if(window.parent!==window&&window.parent.completeHeroOnboarding){window.parent.completeHeroOnboarding();return}if(!state.onboardingBonusAwarded){state.onboardingBonusAwarded=true;state.points++;save()}screen='intro'}render()}
function beginCheck(){screen='checkHome';checkSkill=null;render()}
function openSkill(skill){checkSkill=skill;checkAnswers=[];index=0;chosen=null;screen='checkSkill';render()}
function checkAnswer(n){if(chosen!==null)return;chosen=n;render()}
function nextCheck(){if(chosen===null)return;checkAnswers.push(chosen);if(index+1<CHECKS[checkSkill].questions.length){index++;chosen=null}else{const list=CHECKS[checkSkill].questions;let count=list.filter((q,i)=>q[2]===checkAnswers[i]).length;state.skillResults[checkSkill]={correct:count,total:list.length};save();screen='checkHome'}render()}
function assessment(){let skills=[['listening','🎧','Аудирование'],['reading','📖','Чтение'],['writing','✍️','Письмо'],['speaking','🗣️','Говорение']];return `<span class="quest-tag">Быстрая проверка · пример</span><h3>Проверь каждый навык</h3><p class="muted">Чтение и аудирование можно попробовать сейчас. Письмо и говорение пока можно пропустить.</p><div class="skill-list">${skills.map(([id,icon,label])=>{let r=state.skillResults[id];return `<div class="skill-row"><div><strong>${icon} ${label}</strong><br><span class="muted">${r?`${r.correct} из ${r.total} · ${Math.round(r.correct/r.total*100)}%`:'Пока не проверено'}</span></div>${CHECKS[id]?`<button class="secondary" onclick="openSkill('${id}')">${r?'Повторить':'Начать'}</button>`:'<span class="muted">Можно пропустить</span>'}</div>`}).join('')}</div><p class="footnote">Каждый навык оценивается отдельно. Для полной оценки нужен более подробный экзамен; общий балл пока не рассчитывается.</p>${document.body.dataset.page==='assessment'?'<a class="text-button" href="exam.html">← К подготовке A2</a>':'<button class="text-button" onclick="screen=\'intro\';render()">Вернуться к герою</button>'}`}
function questBody(){const h=hero();if(screen==='checkHome')return assessment();if(screen==='checkSkill'){const c=CHECKS[checkSkill],q=c.questions[index];return `<span class="quest-tag">${c.title} · ${index+1} / ${c.questions.length}</span><h3>${c.title}</h3>${c.text?`<div class="intro-box" lang="el">${c.text}</div>`:`<div class="intro-box"><button class="secondary" onclick="speak(CHECKS.listening.audio)">🔊 Послушать запись</button><p id="audioStatus" class="muted">Озвучка зависит от греческого голоса в браузере.</p></div>`}<p class="question">${q[0]}</p><div class="answer-grid">${q[1].map((a,i)=>`<button class="answer ${chosen===i?'pair-selected':''}" onclick="checkAnswer(${i})">${a}</button>`).join('')}</div><div class="actions" style="margin-top:16px">${chosen!==null?'<button class="primary" onclick="nextCheck()">Далее</button>':''}<button class="text-button" onclick="beginCheck()">Назад к навыкам</button></div>`}
if(screen==='common')return `<span class="quest-tag">Наш путь к Олимпу</span><h3>Общая цель для всех героев</h3><p>Даже если ты сменишь архетип — персонажа своего профиля — наша общая цель неизменна.</p><div class="intro-box">Все задания доступны с любым героем. Баллы, листья и открытые боги Олимпа сохраняются.</div><div class="actions"><button class="primary" onclick="startOnboarding()">Показать, как всё работает</button><button class="secondary" onclick="screen='intro';render()">Пропустить</button></div>`;
if(screen==='onboarding'){const steps=[['Карточки и слова','Открывай карточки, слушай слова и нажимай, чтобы увидеть перевод.'],['Практика и фразы','Выполняй задания, изучай фразы и пробуй ситуации из жизни.'],['Мой Олимп','Правильные ответы дают баллы. За каждые 10 баллов — лавровый лист, а новые боги ждут тебя на пути к Олимпу.'],['Подготовка к экзамену','Попробуй проверку чтения и аудирования; письмо и речь доступны для самопроверки.']];return `<span class="quest-tag">Знакомство с Гермесом · ${onboardingStep+1} / ${steps.length}</span><h3>${steps[onboardingStep][0]}</h3><div class="intro-box">${steps[onboardingStep][1]}</div><div class="actions"><button class="primary" onclick="nextOnboarding()">${onboardingStep===steps.length-1?'Начать':'Далее'}</button><button class="secondary" onclick="screen='intro';render()">Пропустить</button></div>`}
if(screen==='exhausted')return `<span class="quest-tag">Все задания пройдены</span><h3>Новые задания скоро появятся</h3><p class="muted">Ты уже выполнил все три тройки этого героя. Можешь выбрать другого героя или повторить задания для практики.</p><div class="actions"><button class="secondary" onclick="startQuest(true)">Повторить задания</button><button class="secondary" onclick="screen='intro';render()">Вернуться к герою</button></div>`;
if(screen==='intro'&&h.kind==='goal'){const p=state.goal===null?'Без цели':`${Math.min(state.dailyDone,state.goal)} / ${state.goal}`;return `<span class="quest-tag">Личный план</span><h3>Сколько заданий сделаем сегодня?</h3><p class="muted">Сначала попробуй три задания Правителя или выбери личный план на день.</p><div class="actions" style="margin-top:12px"><button class="secondary" onclick="startQuest()">Три задания Правителя</button></div><div class="intro-box"><strong>Сегодня: ${p}</strong>${state.goal!==null&&state.dailyDone>=state.goal?'<p>👑 План выполнен!</p>':''}</div><div class="actions">${[5,10,15].map(n=>`<button class="${state.goal===n?'primary':'secondary'}" onclick="setGoal(${n})">${n} заданий</button>`).join('')}<button class="secondary" onclick="setGoal(null)">Без цели</button></div><p class="footnote">Цель можно изменить. В новом дне её можно выбрать заново.</p>`}
if(screen==='intro')return `<span class="quest-tag">${h.tag}</span><h3>${h.mission}</h3><p class="muted">${h.intro}</p><div class="intro-box">${h.kind==='pairs'?'3 пары':h.items.length+(h.items.length===1?' задание':h.items.length<5?' задания':' заданий')} · 1 балл за верный ответ с первой попытки<br><span class="muted">После ошибки можно попробовать ещё раз.</span></div><button class="primary" onclick="startQuest()">Начать задание</button>`;
if(screen==='questResult'||screen==='planResult'||(screen==='quest'&&h.kind==='pairs'&&completedThisRun)){
 const isPlan=screen==='planResult',turns=state.questTurns[h.id]||0,remaining=Math.max(0,9-turns*3),hasNext=!isPlan&&turns<3;
 const invite=hasNext&&!state.onboardingCompleted?`<p class="onboarding-invite">${remaining===3?'Ещё 3 задания':'Ещё 6 заданий'} — и Гермес покажет, как всё работает.</p>`:'';
 const action=isPlan?`<button class="primary" onclick="setGoal(state.goal)">Повторить план</button>`:hasNext?`<button class="primary" onclick="startQuest()">Продолжить миссию →</button>`:'';
 const title=isPlan?'План выполнен!':h.win;
 return `<span class="quest-tag">Победа!</span><h3>${title}</h3>${invite}<div class="actions">${action}<button class="secondary" onclick="continueAfterWin()">Выбрать героя</button><button class="text-button" type="button" onclick="replayVictory()">🔊 Послушать звук победы</button></div>`;
}
if(screen==='quest'&&h.kind==='pairs'){const order=[1,2,0],active=h.id==='magician'?h.pairs.findIndex((_,i)=>!done.includes(i)):null;return `<span class="quest-tag">${h.tag} · ${done.length} / 3</span><h3>${h.mission}</h3><p class="muted">Выбери греческий текст, затем перевод.</p><div class="pair-columns"><div>${h.pairs.map((p,i)=>h.id==='magician'&&i!==active&&!done.includes(i)?'':`<div class="audio-choice"><button class="answer ${left===i?'pair-selected':''} ${done.includes(i)?'pair-done':''}" ${done.includes(i)?'disabled':''} onclick="chooseLeft(${i})">${p[0]} ${done.includes(i)?'✓':''}</button><button type="button" class="listen-small" onclick="speakPair(${i})" aria-label="Послушать греческую фразу">🔊</button></div>`).join('')}</div><div>${order.map(i=>`<button class="answer ${done.includes(i)?'pair-done':''}" ${done.includes(i)?'disabled':''} onclick="chooseRight(${i})">${h.pairs[i][1]} ${done.includes(i)?'✓':''}</button>`).join('')}</div></div><p class="feedback" role="status">${pairError||'Найди соответствующую пару.'}</p><button class="text-button" onclick="screen='intro';render()">Вернуться к герою</button>`}
const item=currentItem(),solved=chosen===item.correct,isTraveler=screen==='quest'&&h.id==='traveler',count=screen==='plan'?state.goal:h.items.length;
return `<span class="quest-tag">${screen==='plan'?'Мой план':h.tag} · ${index+1} / ${count}</span>${item.study?`<div class="intro-box">${item.study}</div>`:''}<p class="question">${item.q} ${greekText(item.q)?'<button type="button" class="listen-small" onclick="speakQuestion()" aria-label="Послушать греческие слова">🔊</button>':''}</p><div class="answer-grid">${item.choices.map((a,i)=>isTraveler?`<div class="phrase-card"><button type="button" class="phrase-flip" onclick="flip(${i})">${flipped[i]?item.translations[i]:a}<small>${flipped[i]?'Показать фразу':'Показать перевод'}</small></button><div class="phrase-actions"><button class="text-button" onclick="speak(currentItem().choices[${i}])">🔊 Слушать</button><button class="secondary" ${solved?'disabled':''} onclick="answer(${i})">Выбрать</button></div></div>`:`<div class="audio-choice"><button class="answer ${chosen===i?(solved?'correct':'wrong'):''}" ${solved?'disabled':''} onclick="answer(${i})">${a}</button>${greekText(a)?`<button type="button" class="listen-small" onclick="speakChoice(${i})" aria-label="Послушать греческие слова">🔊</button>`:''}</div>`).join('')}</div>${isTraveler?'<p class="footnote">Нажми на фразу, чтобы увидеть перевод.</p>':''}<p class="feedback" role="status">${chosen===null?'Выбери один ответ':solved?(attempts>=3?'Верный ответ показан.':'✓ Верно!'):item.hint+' Попробуй ещё раз.'}</p><div class="actions">${solved?`<button class="primary" onclick="next()">${index+1===count?'Посмотреть результат':'Дальше'}</button>`:''}<button class="text-button" onclick="screen='intro';render()">Вернуться к герою</button></div>`}
function pointsWord(n){const last=n%10,hundred=n%100;return hundred>=11&&hundred<=14?'баллов':last===1?'балл':last>=2&&last<=4?'балла':'баллов'}
function resultSummary(){
 const h=hero();if(!(screen==='questResult'||screen==='planResult'||screen==='quest'&&h.kind==='pairs'&&completedThisRun))return '';
 const left=Math.max(0,10-state.points),next=left?`До открытия Гермеса: ${left} ${pointsWord(left)}!`:'Гермес уже открыт!';
 return `<div class="completion result-summary"><strong>+${earned} ${pointsWord(earned)} — молодец!</strong><p>🌿 За каждые 10 баллов получаешь лавровый лист!</p><p>🏛️ ${next}</p></div>`;
}
function render(){document.body.classList.toggle('quest-active',['quest','plan','questResult','planResult','onboarding'].includes(screen));if(document.body.dataset.page==='assessment'){document.getElementById('assessmentView').innerHTML=questBody();return}updateDay();renderHeroes();let h=hero(),goal=state.goal===null?'Без цели':`${Math.min(state.dailyDone,state.goal)} / ${state.goal}`;document.getElementById('adventure').innerHTML=`<div class="hero-banner"><div class="hero-text"><div class="eyebrow">Твой герой</div><h2>${h.name}</h2><p>${h.description}</p></div><img src="${img(h.asset)}" alt="${h.name}"></div><div class="score-row"><span>Всего баллов <strong>${state.points}</strong></span><span>🌿 Лавровые листья <strong>${Math.floor(state.points/10)}</strong></span><span>План на сегодня <strong>${goal}</strong></span></div><div class="content">${resultSummary()}${questProgress()}${questBody()}<p id="audioStatus" class="footnote" role="status" aria-live="polite"></p></div>`;document.getElementById('oracle').className='panel oracle '+(state.oracle?'unlocked':'');document.getElementById('oracle').innerHTML=`<img src="${img('characters/oracle')}" alt="Оракул"><div><span class="badge">Титулы за репетицию</span><h2>Оракул и Страж Олимпа</h2><p>Оракул — минимум 60% хотя бы по одному навыку; Страж — минимум по двум. Титулы дополняют выбранный образ.</p><p>Быстрая проверка знакомит с форматом и не начисляет титулы.</p><a class="secondary" href="assessment.html" target="_top">Проверить навыки</a></div>`}
if(document.body.dataset.page==='assessment'||new URLSearchParams(location.search).get('check')==='1')beginCheck();else render();
