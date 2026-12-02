from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
STAGE=ROOT/'deploy/releases/home-20261202'
class Handler(SimpleHTTPRequestHandler):
 def translate_path(self,path):
  rel=path.split('?',1)[0].lstrip('/') or 'home.html'
  if '..' in Path(rel).parts:return str(STAGE/'missing')
  candidate=STAGE/rel
  return str(candidate if candidate.is_file() else ROOT/rel)
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
ThreadingHTTPServer(('127.0.0.1',8780),Handler).serve_forever()
