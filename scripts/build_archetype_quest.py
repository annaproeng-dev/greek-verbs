from pathlib import Path
import base64,json,subprocess,tempfile
root=Path(__file__).resolve().parents[1]
source=(root/'prototypes/archetype-quest/index.html').read_text()
assets=['characters/traveler','characters/scholar','mascots/zeus','mascots/dionysus','mascots/hera','mascots/hephaestus','characters/guardian','mascots/apollo','characters/oracle']
images={}
with tempfile.TemporaryDirectory() as tmp:
 for i,name in enumerate(assets):
  dest=Path(tmp)/f'{i}.png'
  subprocess.run(['sips','-Z','480',str(root/'assets/olympus'/f'{name}.png'),'--out',str(dest)],check=True,stdout=subprocess.DEVNULL)
  images[name]='data:image/png;base64,'+base64.b64encode(dest.read_bytes()).decode()
source=source.replace('const HEROES=[','const IMAGE_MAP='+json.dumps(images)+';\nconst HEROES=[')
(root/'output/archetype-quest-v4.html').write_text(source)
