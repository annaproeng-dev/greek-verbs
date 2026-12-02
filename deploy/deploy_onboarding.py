"""Publish only the restored onboarding on the new home (home.html + home.js).

Every other live file stays untouched. The installer refuses to run if the live
home.html / home.js differ from the 2026-12-02 release (someone changed them since),
keeps a backup in /var/backups/greek-verbs/onboarding-<time>, and rolls back if the
service does not come up.

Usage (same arguments as deploy_home.py):
  python3 deploy/deploy_onboarding.py --host HOST --user USER --port 22 --path /path/to/site [--dry-run]
"""
import argparse, io, os, shlex, subprocess, tarfile
from pathlib import Path

STAGE = Path(__file__).resolve().parent/'releases/home-20261202'
FILES = ['home.html', 'home.js']
# Digests of the files that are live right now (release home-20261202, checked 2026-12-02).
EXPECTED_LIVE = {
    'home.html': 'bbf5a1282590dc090d136262626778f17c11a2e706b9676b1967b4ad349ef3d2',
    'home.js': '9f9e5678e12075b54d21790588dead0c883072648ec43293607d85367653f138',
}

INSTALL = r'''
import hashlib, io, json, shutil, subprocess, sys, tarfile
from pathlib import Path
from datetime import datetime, timezone
root = Path(sys.argv[1]); expected = json.loads(sys.argv[2])
digest = lambda p: hashlib.sha256(p.read_bytes()).hexdigest() if p.is_file() else None
for name, value in expected.items():
    if digest(root/name) != value: raise SystemExit('Live '+name+' changed since the 2026-12-02 release; nothing installed')
incoming = {}
with tarfile.open(fileobj=io.BytesIO(sys.stdin.buffer.read()), mode='r:gz') as archive:
    for item in archive.getmembers():
        if not item.isfile() or item.name not in expected: raise SystemExit('Invalid bundle')
        incoming[item.name] = archive.extractfile(item).read()
backup = Path('/var/backups/greek-verbs')/('onboarding-'+datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ'))
backup.mkdir(parents=True)
for name in incoming: shutil.copy2(root/name, backup/name)
try:
    for name, data in incoming.items():
        (root/name).write_bytes(data); (root/name).chmod(0o644)
    subprocess.run(['systemctl','restart','greek-verbs.service'], check=True)
    subprocess.run(['systemctl','is-active','--quiet','greek-verbs.service'], check=True)
except Exception:
    for name in incoming: shutil.copy2(backup/name, root/name)
    subprocess.run(['systemctl','restart','greek-verbs.service'], check=False)
    raise
print('Onboarding published (home.html, home.js). Backup: '+str(backup))
'''

def main():
    p = argparse.ArgumentParser()
    for n in ('host', 'user', 'port', 'path'): p.add_argument('--'+n, required=True)
    p.add_argument('--dry-run', action='store_true'); args = p.parse_args()
    compile(INSTALL, 'onboarding-installer', 'exec')
    if args.dry_run:
        print('Onboarding-only release: '+', '.join(FILES)); return
    archive = io.BytesIO()
    with tarfile.open(fileobj=archive, mode='w:gz') as t:
        for name in FILES: t.add(STAGE/name, arcname=name, recursive=False)
    import json
    cmd = 'python3 -c '+shlex.quote(INSTALL)+' '+shlex.quote(args.path)+' '+shlex.quote(json.dumps(EXPECTED_LIVE))
    ssh = ['ssh', '-p', args.port, '-o', 'StrictHostKeyChecking=ask', '-o', 'ConnectTimeout=15', args.user+'@'+args.host, cmd]
    if os.environ.get('SSHPASS'): ssh = ['sshpass', '-e']+ssh
    subprocess.run(ssh, input=archive.getvalue(), check=True)

if __name__ == '__main__': main()
