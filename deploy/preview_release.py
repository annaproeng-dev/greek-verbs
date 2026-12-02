"""Local release preview with local API and current production static dependencies."""
import sys,urllib.request,urllib.error
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from server import Handler,ThreadingHTTPServer
from urllib.parse import urlsplit
STAGE=Path(__file__).resolve().parent/'releases/home-20261202'
class Preview(Handler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path.startswith('/api/'):return super().do_GET()
  if not self.allowed_request():return
  name=path.lstrip('/') or 'home.html'
  if name.startswith('before-') or name=='expected.json' or '..' in name:return self.send_error(404)
  file=STAGE/name
  if name in ['home.html','home.js','home-data.js','site-navigation.js','index.html','exam.html','assessment.html','verb.html','exam.js','exam.css','app.js','auth.js','style.css'] and file.is_file():
   data=file.read_bytes();kind=self.guess_type(name)
  else:
   try:
    with urllib.request.urlopen('https://greekmaster.com/'+name,timeout=20) as r:data=r.read();kind=r.headers.get('Content-Type','application/octet-stream')
   except urllib.error.HTTPError:return self.send_error(404)
  self.send_response(200);self.send_header('Content-Type',kind);self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
if __name__=='__main__':ThreadingHTTPServer(('127.0.0.1',8782),Preview).serve_forever()
