"""Deploy the alternative page without releasing unrelated working-copy changes."""
import argparse
import io
import os
from pathlib import Path
import re
import shlex
import subprocess
import tarfile

ROOT = Path(__file__).resolve().parents[1]

# This installer runs on the existing VPS, using its current route/public manifests.
INSTALL = r'''
import hashlib, io, json, os, shutil, subprocess, sys, tarfile, tempfile
from pathlib import Path
from datetime import datetime, timezone
root = Path(sys.argv[1])
protected = ['index.html', 'app.js', 'auth.js', 'style.css', 'server.py', 'legal/config.json', 'legal-manifest.json', 'privacy.html', 'privacy.en.html', 'terms.html', 'terms.en.html']
def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest() if p.is_file() else None
before = {n: digest(root/n) for n in protected}
if 'ROUTES' not in (root/'server.py').read_text():
    raise SystemExit('Live server does not support route registry; no files changed')
routes = json.loads((root/'routes.json').read_text())
manifest = json.loads((root/'public-files.json').read_text())
backup = Path('/var/backups/greek-verbs')/('alternative-'+datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ'))
backup.mkdir(parents=True)
with tempfile.TemporaryDirectory(prefix='greek-alternative-') as tmp:
    stage = Path(tmp)
    with tarfile.open(fileobj=io.BytesIO(sys.stdin.buffer.read()), mode='r:gz') as archive:
        for item in archive.getmembers():
            name = Path(item.name)
            if not item.isfile() or name.is_absolute() or '..' in name.parts or not (item.name in ('alternative.html','alternative.js','alternative-data.js') or item.name.startswith('assets/')):
                raise SystemExit('Invalid alternative bundle')
            target = stage/name
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(archive.extractfile(item).read())
    files = [str(p.relative_to(stage)) for p in stage.rglob('*') if p.is_file() and not (str(p.relative_to(stage)).startswith('assets/') and (root/p.relative_to(stage)).exists())]
    changed = files + ['routes.json','public-files.json']
    missing = []
    for name in changed:
        dest = root/name
        if dest.exists():
            copy = backup/name
            copy.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(dest,copy)
        else:
            missing.append(name)
    (backup/'new-files.json').write_text(json.dumps(missing))
    try:
        for name in files:
            dest=root/name
            dest.parent.mkdir(parents=True,exist_ok=True)
            shutil.copy2(stage/name,dest)
            dest.chmod(0o644)
        routes['/alternative']={'view':'alternative','file':'alternative.html'}
        for name in ['alternative.html','alternative.js','alternative-data.js']:
            if name not in manifest['files']: manifest['files'].append(name)
        (root/'routes.json').write_text(json.dumps(routes,ensure_ascii=False,indent=2)+'\n')
        (root/'public-files.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
        if any(digest(root/n)!=value for n,value in before.items()):
            raise RuntimeError('Protected live files changed')
        subprocess.run(['systemctl','restart','greek-verbs.service'],check=True)
        subprocess.run(['systemctl','is-active','--quiet','greek-verbs.service'],check=True)
    except Exception:
        for name in changed:
            if (backup/name).is_file(): shutil.copy2(backup/name,root/name)
            elif name in missing and (root/name).is_file(): (root/name).unlink()
        subprocess.run(['systemctl','restart','greek-verbs.service'],check=False)
        raise
print('Alternative published; protected main/legal files unchanged')
print('Backup: '+str(backup))
'''


HIDE = r'''
import hashlib, json, shutil, subprocess, sys
from pathlib import Path
from datetime import datetime, timezone
root = Path(sys.argv[1])
names = ['alternative.html','alternative.js','alternative-data.js']
routes = json.loads((root/'routes.json').read_text())
manifest = json.loads((root/'public-files.json').read_text())
backup = Path('/var/backups/greek-verbs')/('alternative-hidden-'+datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ'))
backup.mkdir(parents=True)
home = hashlib.sha256((root/'index.html').read_bytes()).digest()
for name in ['routes.json','public-files.json']+names:
    if (root/name).is_file(): shutil.copy2(root/name,backup/name)
try:
    routes.pop('/alternative',None)
    manifest['files'] = [n for n in manifest['files'] if n not in names]
    (root/'routes.json').write_text(json.dumps(routes,ensure_ascii=False,indent=2)+'\n')
    (root/'public-files.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    for name in names:
        if (root/name).is_file(): (root/name).unlink()
    subprocess.run(['systemctl','restart','greek-verbs.service'],check=True)
    subprocess.run(['systemctl','is-active','--quiet','greek-verbs.service'],check=True)
    assert hashlib.sha256((root/'index.html').read_bytes()).digest() == home
except Exception:
    for name in ['routes.json','public-files.json']+names:
        if (backup/name).is_file(): shutil.copy2(backup/name,root/name)
    subprocess.run(['systemctl','restart','greek-verbs.service'],check=False)
    raise
print('Alternative hidden. Main homepage unchanged. Backup: '+str(backup))
'''


def main():
    parser = argparse.ArgumentParser()
    for key in ('host', 'user', 'port', 'path'):
        parser.add_argument('--'+key, required=True)
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--hide', action='store_true')
    args = parser.parse_args()
    if args.hide:
        command = 'python3 -c '+shlex.quote(HIDE)+' '+shlex.quote(args.path)
        ssh = ['ssh','-p',args.port,'-o','StrictHostKeyChecking=ask','-o','ConnectTimeout=15',args.user+'@'+args.host,command]
        if os.environ.get('SSHPASS'): ssh = ['sshpass','-e']+ssh
        subprocess.run(ssh,check=True)
        return
    files = {'alternative.html', 'alternative.js', 'alternative-data.js'}
    html = (ROOT/'alternative.html').read_text()
    files.update(re.findall(r'(?:src=["\']|url\(["\']?)(assets/[^"\')\s]+)', html))
    for folder in ('assets/olympus/characters', 'assets/olympus/mascots'):
        files.update(str(p.relative_to(ROOT)) for p in (ROOT/folder).glob('*.png'))
    for name in sorted(files):
        path=ROOT/name
        if not path.is_file() or path.is_symlink() or not path.resolve().is_relative_to(ROOT):
            raise SystemExit('Missing or invalid alternative asset: '+name)
    print('Alternative-only: '+str(len(files))+' files; main app and legal bundle preserved', flush=True)
    if args.dry_run:
        print('\n'.join(sorted(files)))
        return
    archive = io.BytesIO()
    with tarfile.open(fileobj=archive, mode='w:gz') as bundle:
        for name in sorted(files): bundle.add(ROOT/name,arcname=name,recursive=False)
    command = 'python3 -c '+shlex.quote(INSTALL)+' '+shlex.quote(args.path)
    ssh = ['ssh','-p',args.port,'-o','StrictHostKeyChecking=ask','-o','ConnectTimeout=15',args.user+'@'+args.host,command]
    if os.environ.get('SSHPASS'): ssh = ['sshpass','-e']+ssh
    subprocess.run(ssh,input=archive.getvalue(),check=True)


if __name__ == '__main__':
    main()
