"""Build the portable Olympus review file from the real app's components."""
from pathlib import Path
import base64
import json
import re
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parents[1]
app=(ROOT/'app.js').read_text()
auth=(ROOT/'auth.js').read_text()
data=(ROOT/'data.js').read_text()
characters=auth[auth.index('const CHARACTERS='):auth.index('\nfunction learningNotice')]
logic=app[app.index('function localDayKey('):app.index('\nfunction refreshActiveExercise')]
css=(ROOT/'style.css').read_text()

def encoded(path,mime):
    return f'data:{mime};base64,'+base64.b64encode(path.read_bytes()).decode()

# Keep the original fonts, and make the file usable without network or a server.
for font in (ROOT/'assets/fonts').glob('*'):
    if str(font.suffix) in ['.ttf','.woff','.woff2']:
        css=css.replace('assets/fonts/'+font.name,encoded(font,'font/'+font.suffix[1:]))
images={}
with tempfile.TemporaryDirectory() as temp:
    assets=[*(ROOT/'assets/olympus/characters').glob('*.png')]
    assets += [ROOT/'assets/olympus/mascots'/f'{id}.png' for id in ['hermes','athena','apollo','demeter','artemis','aphrodite','poseidon','hephaestus','ares','hera','dionysus','zeus','nike']]
    for i,asset in enumerate(assets):
        target=Path(temp)/f'{i}.png'
        subprocess.run(['sips','-Z','520',str(asset),'--out',str(target)],check=True,stdout=subprocess.DEVNULL)
        images[str(asset.relative_to(ROOT))]=encoded(target,'image/png')
setup=r'''
const appStorage={getItem:key=>localStorage.getItem('olympus_review_v2:'+key),setItem:(key,value)=>localStorage.setItem('olympus_review_v2:'+key,value)};
let lang=appStorage.getItem('language')||'ru';
const progress=JSON.parse(appStorage.getItem('progress')||'{"correct":18,"wrong":4,"activityDays":{},"byTense":{},"mistakes":{},"sessionProgress":0,"sessions":2}');
let rewardSoundOn=false,rewardVoiceOn=false,dialogueAudio=null;
const t=key=>key==='close'?(lang==='ru'?'Закрыть':'Close'):key;
function stopDialogue(){}
function renderAuth(){}
function saveProgress(){appStorage.setItem('progress',JSON.stringify(progress));}
function continueOnboardingAsGuest(){document.getElementById('welcomeDialog').close();demoTour();}
function demoTour(){document.getElementById('olympusDialog').close();window.OnboardingDemos.open({language:lang,onLanguage:l=>{lang=l;},onComplete:()=>showOlympus()});}
function demoExam(correct){recordExamOlympusResult(correct,12);olympusTab='gods';showOlympus();}
function demoLanguage(){lang=lang==='ru'?'en':'ru';appStorage.setItem('language',lang);showOlympus();}
function demoScore(n){const before=progress.correct;progress.correct=n;unlockedCharacters();saveProgress();showOlympus();checkOlympusMilestones(before,n);}
function demoWelcome(){document.getElementById('welcomeCharacters').innerHTML=embedImages(characterPicker(true));document.getElementById('welcomeDialog').showModal();}
'''
wrappers=r'''
function embedImages(html){return html.replace(/assets\/olympus\/(?:mascots|characters)\/[a-z-]+\.png/g,path=>PREVIEW_IMAGES[path]||path);}
const realOlympus=showOlympus;
showOlympus=function(refresh=false){realOlympus(refresh);const content=document.getElementById('olympusContent');content.innerHTML=embedImages(content.innerHTML);content.insertAdjacentHTML('beforeend',`<details class="review-controls"><summary>Предпросмотр · проверить состояния</summary><div><button onclick="demoLanguage()">RU / EN</button><button onclick="demoScore(0)">Старт</button><button onclick="demoScore(10)">10 ответов</button><button onclick="demoScore(30)">30 ответов</button><button onclick="demoScore(75)">75 ответов</button><button onclick="demoScore(1200)">Весь Олимп</button><button onclick="demoWelcome()">Онбординг</button><button onclick="demoExam(8)">Репетиция 8/12</button><button onclick="demoExam(11)">Репетиция 11/12</button></div></details>`);};
const realReward=showReward;
showReward=function(item){document.getElementById('olympusDialog').close();realReward(item);const content=document.getElementById('rewardContent');content.innerHTML=embedImages(content.innerHTML);};
demoWelcome();
'''
# Bundle the same onboarding used by the app, including its isolated styles.
tour=(ROOT/'onboarding-demos.js').read_text()
markup_match=re.search(r'root.innerHTML=(.*?);\n',tour)
markup=json.loads(markup_match.group(1))
markup=re.sub(r'<link[^>]+>',lambda _: '<style>'+(ROOT/'onboarding-demos.css').read_text()+'</style>',markup)
for path,uri in images.items():
 markup=markup.replace('/'+path,uri)
tour=tour[:markup_match.start(1)]+json.dumps(markup,ensure_ascii=False)+tour[markup_match.end(1):]
for kind in ['mascots','characters']:
 tour=tour.replace('src="/assets/olympus/'+kind+'/${id}.png"','src="${PREVIEW_IMAGES[\'assets/olympus/'+kind+'/\'+id+\'.png\']}"')
html='''<!doctype html><html lang="ru" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Мой Олимп — обновлённый дизайн</title><style>'''+css+'''
.preview-shell{max-width:1040px;margin:48px auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between}.preview-shell strong{color:var(--accent);letter-spacing:2px;font-size:13px}.review-controls{margin-top:28px;padding-top:16px;border-top:1px solid var(--border);font-size:10px;color:var(--muted)}.review-controls summary{cursor:pointer}.review-controls>div{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.review-controls button{padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--accent);font:inherit;cursor:pointer}#welcomeDialog{width:min(680px,calc(100% - 24px))}.welcome-top{display:flex;align-items:center;gap:22px}.welcome-top>img{width:110px;height:150px;object-fit:contain}.welcome-top h2{font-family:'Noto Serif',serif;margin-bottom:10px}.welcome-top p{font-size:13px;color:var(--muted)}#welcomeDialog .character-options{grid-template-columns:repeat(2,minmax(0,1fr))}#welcomeDialog .character-portrait{height:230px}
</style></head><body><div class="preview-shell"><strong>GREEK MASTER</strong><button class="tool-btn" onclick="showOlympus()">Мой Олимп</button></div><dialog id="olympusDialog" class="verb-dialog olympus-dialog"><div id="olympusContent"></div></dialog><dialog id="rewardDialog" class="verb-dialog reward-dialog"><div id="rewardContent"></div></dialog><dialog id="welcomeDialog" class="verb-dialog"><div class="welcome-top"><img src="'''+images['assets/olympus/mascots/hermes.png']+'''" alt="Гермес"><div><p class="olympus-eyebrow">ПЕРВЫЕ ШАГИ С ГЕРМЕСОМ</p><h2>Твоё путешествие начинается!</h2><p>Выбери героя, который отправится с тобой на Олимп. Его можно будет сменить в любой момент.</p></div></div><div id="welcomeCharacters"></div></dialog><script>const PREVIEW_IMAGES='''+json.dumps(images)+';'+setup+data[data.index('const OLYMPIANS ='):]+characters+logic+tour+wrappers+'</script></body></html>'
output=ROOT/'output/my-olympus-preview.html'
output.write_text(html)
(ROOT/'output/my-olympus-v2.html').write_text(html)
(ROOT/'output/my-olympus-onboarding.html').write_text(html)
print(f'Built {output.name}: {output.stat().st_size//1024} KB')
