"""Prepare current agreed home, preserving the live illustrated trainer."""
from pathlib import Path
import urllib.request,json,hashlib,re
ROOT=Path(__file__).resolve().parents[1];STAGE=ROOT/'deploy/releases/home-20261202';expected={}
for name in ['index.html','exam.html','assessment.html','verb.html','exam.js','exam.css','app.js','auth.js']:
 data=urllib.request.urlopen('https://greekmaster.com/'+name).read();expected[name]=hashlib.sha256(data).hexdigest();text=data.decode()
 if name.endswith('.html'):
  text=re.sub(r'site-navigation.js\?v=[^"\s]+','site-navigation.js?v=20261202-links2',text)
  text=re.sub(r'(app.js|auth.js)\?v=[^"\s]+',r'\1?v=20261202-cards2',text)
 if name=='app.js':
  local=(ROOT/'app.js').read_text();begin=local.index("  const restoreKey='greekFlashcardView';");end=local.index('  fcRevealed = false;',begin)
  text=text.replace('function renderFC() {\n','function renderFC() {\n'+local[begin:end])
  text=text.replace('fcSessionMarks.get(v.id)',"(progress.flashcards?.marks?.[v.id] || fcSessionMarks.get(v.id))")
  text=text.replace("fcSessionMarks.set(v.id,learning?'learning':'known');","fcSessionMarks.set(v.id,learning?'learning':'known');\n  progress.flashcards ||= {marks:{}};progress.flashcards.marks ||= {};progress.flashcards.marks[v.id]=learning?'learning':'known';")
  text=text.replace('renderPhrases();setupControls();','renderPhrases();setupControls();renderFC();')
 if name=='auth.js':text=text.replace('assessmentBonuses: {}}','assessmentBonuses: {}, flashcards: {marks:{}}}')
 (STAGE/name).write_text(text)
home=(ROOT/'alternative.html').read_text();home=re.sub(r'<div class="local-tag">.*?</div>\s*','',home);home=home.replace('<meta name="robots" content="noindex, nofollow">','').replace('GreekMaster · локальная версия','GreekMaster — греческий для жизни и экзамена');home=home.replace('alternative-data.js','home-data.js');home=re.sub(r'alternative.js\?v=[^"\s]+','home.js?v=20261202-links2',home);(STAGE/'home.html').write_text(home)
s=(ROOT/'alternative.js').read_text().replace('/alternative.html#/','/#/');s=s.replace('<p class="hint-line">Аккаунт — по желанию. В локальной версии синхронизация не подключена.</p>','');(STAGE/'home.js').write_text(s)
nav=(ROOT/'local-navigation.js').read_text().replace(" if(!['127.0.0.1','localhost','::1'].includes(location.hostname))return;\n",'').replace('/alternative.html#/','/#/');nav=nav.replace("returnTo.startsWith('/#/')","returnTo.startsWith('/#/')");(STAGE/'site-navigation.js').write_text(nav)
(STAGE/'expected.json').write_text(json.dumps(expected,indent=2))
print('Prepared current live illustrated cards with home and persistence fixes')
