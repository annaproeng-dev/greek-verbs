"""Publish the prepared home shell and minimal navigation patches on the existing VPS."""
import argparse,io,json,os,shlex,subprocess,tarfile
from pathlib import Path
from deploy_alternative import INSTALL as BASE_INSTALL
ROOT=Path(__file__).resolve().parents[1]
STAGE=ROOT/'deploy/releases/home-20261202'
FILES=['home.html','home.js','home-data.js','site-navigation.js','index.html','exam.html','assessment.html','verb.html','exam.js','exam.css','app.js','auth.js']
INSTALL=BASE_INSTALL.replace("protected = ['index.html', 'app.js', 'auth.js',",'protected = [').replace("('alternative.html','alternative.js','alternative-data.js')",repr(tuple(FILES+['expected.json'])))
INSTALL=INSTALL.replace("files = [str(p.relative_to(stage))", "expected = json.loads((stage/'expected.json').read_text())\n    for name, value in expected.items():\n        if digest(root/name) != value: raise SystemExit('Live file changed since preparation: '+name+'; nothing installed')\n    files = [str(p.relative_to(stage))")
INSTALL=INSTALL.replace("if p.is_file() and not", "if p.is_file() and p.name != 'expected.json' and not")
INSTALL=INSTALL.replace("('alternative-'","('home-'")
INSTALL=INSTALL.replace("routes['/alternative']={'view':'alternative','file':'alternative.html'}", "routes.pop('/alternative',None)\n        routes['/']={'view':'home','file':'home.html'}")
INSTALL=INSTALL.replace("for name in ['alternative.html','alternative.js','alternative-data.js']:","for name in "+repr(FILES)+":")
INSTALL=INSTALL.replace("print('Alternative published; protected main/legal files unchanged')", "print('New home published at /. Existing trainer core, API and legal files preserved.')")

def main():
 p=argparse.ArgumentParser()
 for n in ('host','user','port','path'):p.add_argument('--'+n,required=True)
 p.add_argument('--dry-run',action='store_true');args=p.parse_args()
 compile(INSTALL,'home-installer','exec')
 for name in FILES+['expected.json']:
  if not (STAGE/name).is_file():raise SystemExit('Missing prepared file: '+name)
 if args.dry_run:
  print('Home-only release: '+', '.join(FILES));return
 archive=io.BytesIO()
 with tarfile.open(fileobj=archive,mode='w:gz') as t:
  for name in FILES+['expected.json']:t.add(STAGE/name,arcname=name,recursive=False)
 cmd='python3 -c '+shlex.quote(INSTALL)+' '+shlex.quote(args.path)
 ssh=['ssh','-p',args.port,'-o','StrictHostKeyChecking=ask','-o','ConnectTimeout=15',args.user+'@'+args.host,cmd]
 if os.environ.get('SSHPASS'):ssh=['sshpass','-e']+ssh
 subprocess.run(ssh,input=archive.getvalue(),check=True)
if __name__=='__main__':main()
