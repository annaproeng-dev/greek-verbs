"""Publish the reviewed B1 vocabulary lessons over a verified live baseline."""
import argparse
import io
import json
from pathlib import Path
import shlex
import subprocess
import tarfile

FILES = ('home.html', 'home.js', 'b1-lessons.js')
INSTALL = r'''
import hashlib,io,json,os,shutil,subprocess,sys,tarfile,tempfile
from datetime import datetime,timezone
from pathlib import Path
root=Path(sys.argv[1])
allowed={'home.html','home.js','b1-lessons.js','expected.json'}
def digest(path):
 return hashlib.sha256(path.read_bytes()).hexdigest() if path.is_file() else None
with tempfile.TemporaryDirectory(prefix='greek-b1-lessons-') as tmp:
 stage=Path(tmp)
 with tarfile.open(fileobj=io.BytesIO(sys.stdin.buffer.read()),mode='r:gz') as archive:
  for item in archive.getmembers():
   if not item.isfile() or item.name not in allowed:raise SystemExit('Invalid lesson release member')
   (stage/item.name).write_bytes(archive.extractfile(item).read())
 expected=json.loads((stage/'expected.json').read_text())
 for name,value in expected.items():
  if name not in allowed or digest(root/name)!=value:raise SystemExit('Live file changed: '+name+'; nothing installed')
 manifest=json.loads((root/'public-files.json').read_text())
 backup=Path('/var/backups/greek-verbs')/('b1-lessons-'+datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ'))
 backup.mkdir(parents=True)
 names=['b1-lessons.js','home.js','home.html','public-files.json'];missing=[]
 for name in names:
  if (root/name).is_file():shutil.copy2(root/name,backup/name)
  else:missing.append(name)
 (backup/'new-files.json').write_text(json.dumps(missing))
 try:
  for name in names[:3]:
   temporary=root/(name+'.b1-release-tmp');temporary.write_bytes((stage/name).read_bytes());temporary.chmod(0o644);os.replace(temporary,root/name)
  if 'b1-lessons.js' not in manifest['files']:manifest['files'].append('b1-lessons.js')
  temporary=root/'public-files.json.b1-release-tmp';temporary.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n');temporary.chmod(0o644);os.replace(temporary,root/'public-files.json')
  subprocess.run(['systemctl','restart','greek-verbs.service'],check=True)
  subprocess.run(['systemctl','is-active','--quiet','greek-verbs.service'],check=True)
  for name in names[:3]:
   if digest(root/name)!=digest(stage/name):raise RuntimeError('Installed file verification failed: '+name)
 except Exception:
  for name in names:
   if (backup/name).is_file():shutil.copy2(backup/name,root/name)
   elif name in missing and (root/name).exists():(root/name).unlink()
  subprocess.run(['systemctl','restart','greek-verbs.service'],check=False)
  raise
 print('Published B1 vocabulary lessons. Backup: '+str(backup))
'''

def main():
 parser=argparse.ArgumentParser(description=__doc__)
 for name in ['host','user','port','path','stage','expected']:parser.add_argument('--'+name,required=True)
 parser.add_argument('--dry-run',action='store_true');args=parser.parse_args()
 stage=Path(args.stage);baseline=json.loads(Path(args.expected).read_text())
 expected={name:baseline[name] for name in FILES if name in baseline};expected.setdefault('b1-lessons.js',None)
 for name in FILES:
  if not (stage/name).is_file():raise SystemExit('Missing file: '+name)
 compile(INSTALL,'b1-lesson-installer','exec')
 if args.dry_run:
  print('Lesson release: '+', '.join(FILES)+'; existing live hashes will be verified');return
 buffer=io.BytesIO()
 with tarfile.open(fileobj=buffer,mode='w:gz') as archive:
  for name in FILES:archive.add(stage/name,arcname=name,recursive=False)
  data=json.dumps(expected).encode();info=tarfile.TarInfo('expected.json');info.size=len(data);archive.addfile(info,io.BytesIO(data))
 command='python3 -c '+shlex.quote(INSTALL)+' '+shlex.quote(args.path)
 subprocess.run(['ssh','-p',args.port,'-o','StrictHostKeyChecking=yes','-o','ConnectTimeout=15',args.user+'@'+args.host,command],input=buffer.getvalue(),check=True)
if __name__=='__main__':main()
