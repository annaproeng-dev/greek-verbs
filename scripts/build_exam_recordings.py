"""Render authored exam recordings with a Greek neural voice; never change source audio."""
import asyncio,json
from pathlib import Path
import edge_tts
ROOT=Path(__file__).resolve().parents[1]

async def main():
    scripts=json.loads((ROOT/'tmp'/'exam-audio-scripts.json').read_text())
    gate=asyncio.Semaphore(2)
    async def render(item):
        path=ROOT/item['path'];path.parent.mkdir(parents=True,exist_ok=True)
        if path.exists() and path.stat().st_size>1000:return
        async with gate:
            for attempt in range(3):
                try:
                    tmp=path.with_suffix('.partial.mp3')
                    await edge_tts.Communicate(item['text'],'el-GR-NestorasNeural',rate='-8%').save(str(tmp))
                    if tmp.stat().st_size<1000:raise ValueError('Empty recording')
                    tmp.replace(path);print('Recorded',path.name,flush=True);return
                except Exception:
                    if attempt==2:raise
                    await asyncio.sleep(2)
    await asyncio.gather(*(render(i) for i in scripts))
    (ROOT/'assets'/'exam-neural'/'credits.json').write_text(json.dumps({'voice':'el-GR-NestorasNeural','type':'AI-generated Greek speech','rate':'-8%','files':[i['path'] for i in scripts]},ensure_ascii=False,indent=2))
if __name__=='__main__':asyncio.run(main())
