"""Prepare a narrow release against the current live trainer, leaving API/data untouched."""
from pathlib import Path
import hashlib,json,re,urllib.request
ROOT=Path(__file__).resolve().parents[1]
STAGE=ROOT/'deploy/releases/home-20261202'
STAGE.mkdir(parents=True,exist_ok=True)
expected={}
for name in ['index.html','exam.html','assessment.html','verb.html','exam.js','exam.css']:
    with urllib.request.urlopen('https://greekmaster.com/'+name,timeout=25) as r:data=r.read()
    expected[name]=hashlib.sha256(data).hexdigest()
    (STAGE/('before-'+name)).write_bytes(data)
    text=data.decode('utf-8')
    if name.endswith('.html'):
        text=text.replace('</body>','<script src="site-navigation.js?v=20261202-home1" defer></script></body>')
        if name=='exam.html':
            text=re.sub(r'exam.js\?v=[^"\s]+','exam.js?v=20261202-home1',text)
            text=re.sub(r'exam.css\?v=[^"\s]+','exam.css?v=20261202-home1',text)
    if name=='exam.js':
        start=text.index('function examHomeHTML(){');end=text.index('\nfunction examSelector',start)
        block=text[start:end];lines=block.splitlines();banner=next(l for l in lines if '<div class="exam-mock-banner">' in l);lines.remove(banner)
        banner=banner.replace('<h2>${exL(\'Тренировочный экзамен\',\'Practice exam\')}</h2>','<span class="exam-paid-label">${exL(\'Платный доступ\',\'Paid access\')}</span><h2>${exL(\'Тренировочный экзамен\',\'Practice exam\')}</h2>')
        banner=banner.replace("exL('Начать →','Start →')","exL('Начать','Start')")
        insert=next((i for i,l in enumerate(lines) if 'exam-quick-card' in l or 'exam-skill-grid' in l),2);lines.insert(insert,banner)
        block='\n'.join(lines).replace('Object.entries(EXAM_MODULES).map',"Object.entries(EXAM_MODULES).filter(([id])=>id!=='grammar').map")
        block=block.replace("exL('Быстрая проверка твоей готовности к экзамену','Quick exam readiness check')","exL('Быстрая проверка готовности','Quick readiness check')")
        if 'exam-quick-card' not in block:
            block=block.replace('<div class="exam-skill-grid">','<a class="exam-quick-card" href="assessment.html">🎯 ${exL(\'Быстрая проверка готовности\',\'Quick readiness check\')}</a>\n <div class="exam-skill-grid">',1)
        text=text[:start]+block+text[end:]
    if name=='exam.css':
        text+='\n.exam-paid-label{display:inline-block;margin-bottom:8px;padding:4px 10px;border-radius:20px;background:var(--surface-hover);color:var(--accent);font-size:14px;font-weight:700}.exam-mock-banner{margin-top:0}\n'
    (STAGE/name).write_text(text)
home=(ROOT/'alternative.html').read_text()
home=re.sub(r'<div class="local-tag">.*?</div>\s*','',home)
home=home.replace('<meta name="robots" content="noindex, nofollow">','').replace('GreekMaster · локальная версия','GreekMaster — греческий для жизни и экзамена')
home=home.replace('alternative-data.js','home-data.js').replace('alternative.js?v=20261201-7','home.js?v=20261202-home1')
assert 'alternative.js' not in home
(STAGE/'home.html').write_text(home)
(STAGE/'home-data.js').write_bytes((ROOT/'alternative-data.js').read_bytes())
(STAGE/'home.js').write_text((ROOT/'alternative.js').read_text())
nav=(ROOT/'local-navigation.js').read_text()
nav=nav.replace(" if(!['127.0.0.1','localhost','::1'].includes(location.hostname))return;\n",'')
nav=nav.replace("'/alternative.html#/'","'/#/'")
# Keep old exercise DOM intact, while all visible navigation goes to the new home.
nav=nav.replace("document.body.append(nav);","document.body.append(nav);document.addEventListener('click',function(e){var b=e.target.closest('body > nav .nav-logo');if(b){e.preventDefault();e.stopImmediatePropagation();location.href='/';}},true);")
nav=nav.replace('Preview-only shell shared by legacy exercise pages. Never runs on the public site.','Shared navigation linking existing trainer pages to the new home.')
(STAGE/'site-navigation.js').write_text(nav)
(STAGE/'expected.json').write_text(json.dumps(expected,indent=2))
print('Prepared home shell and minimal patches to 6 live files. API, learning data and legal files excluded.')
