"""Import the supplied scanned books without OCR changes to their text or images.

Page ranges are 1-based PDF page numbers, visually checked against each divider.
Only A2 and B1 are exposed; the books also contain other levels.
"""
import json
import zipfile
import subprocess
from pathlib import Path
import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path.home()/'Documents'/'учебники'
BOOKS = {
    'a2': ('A1-A2_KEG_Sbornik_ekzamenov_Kniga (2).pdf', {
        2015: [(191,198),(200,203),(205,206),(208,210)],
        2016: [(213,220),(222,225),(227,228),(230,232)],
        2017: [(235,242),(244,247),(249,250),(252,254)],
        2018: [(257,264),(266,269),(271,272),(274,276)],
    }),
    'b1': ('ТЕСТЫ В1-В2.pdf', {
        2015: [(11,18),(20,21),(23,24),(26,28)],
        2016: [(31,38),(40,41),(43,44),(46,48)],
        2017: [(51,58),(60,61),(63,64),(66,67)],
        2018: [(70,77),(79,80),(82,83),(85,87)],
    }),
}

def build():
    manifest = {'title':'Тесты по годам 2015–2018','source':'Κέντρο Ελληνικής Γλώσσας · сборники 2015–2018','tests':[]}
    for level, (filename, years) in BOOKS.items():
        path = next(SOURCE.rglob(filename))
        book = pymupdf.open(path)
        for year, ranges in years.items():
            test={'id':f'{level}-{year}','level':level,'year':year,'sections':[]}
            for kind,(first,last) in zip(['reading','listening','writing','speaking'],ranges):
                pages=[]
                for n in range(first,last+1):
                    dest=ROOT/'assets'/'exam-past'/level/str(year)/f'{n}.webp'
                    dest.parent.mkdir(parents=True,exist_ok=True)
                    if not dest.exists():
                        page=book[n-1]
                        pix=page.get_pixmap(matrix=pymupdf.Matrix(1600/page.rect.width,1600/page.rect.width))
                        im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
                        im.save(dest,'WEBP',quality=86)
                    pages.append({'pdfPage':n,'image':str(dest.relative_to(ROOT))})
                audio=[]
                if kind=='listening':
                    archive=next(SOURCE.rglob('audio_exetastika_A1-A2.zip' if level=='a2' else 'audio_exetastika_B1-B2.zip'))
                    with zipfile.ZipFile(archive) as z:
                        member=next(n for n in z.namelist() if Path(n).name==f'{level.upper()}_{year}.mp3')
                        target=ROOT/'assets'/'exam-past'/level/str(year)/'listening.m4a'
                        if not target.exists():
                            original=target.with_suffix('.mp3')
                            if not original.exists():original.write_bytes(z.read(member))
                            # Same source recording, compressed for local web playback.
                            subprocess.run(['/usr/bin/afconvert','-f','m4af','-d','aac','-b','64000','-c','1',str(original),str(target)],check=True)
                        original=target.with_suffix('.mp3')
                        if target.stat().st_size>1000 and original.exists():original.unlink()
                        audio=[str(target.relative_to(ROOT))]
                test['sections'].append({'id':kind,'pages':pages,'audio':audio})
            manifest['tests'].append(test)
    (ROOT/'exam-library.js').write_text('window.EXAM_LIBRARY='+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n')
    print(f"Imported {len(manifest['tests'])} tests, {sum(len(s['pages']) for t in manifest['tests'] for s in t['sections'])} original pages")

if __name__=='__main__':build()
