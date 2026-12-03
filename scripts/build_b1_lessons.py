"""Build the browser vocabulary data from reviewed, page-mapped B1 selections."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
source=json.loads((ROOT/'scripts/content/klik-b1-lessons.json').read_text())
(ROOT/'b1-lessons.js').write_text('/* Vocabulary selected and reviewed against ΚΛΙΚ B1. Source: scripts/content/klik-b1-lessons.json. */\nwindow.B1_KLIK_LESSONS = '+json.dumps(source['lessons'],ensure_ascii=False,indent=2)+';\n')
print('Built',len(source['lessons']),'B1 units')
