"""Local prototype with the real local learning API, never a production entrypoint."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from server import Handler, ThreadingHTTPServer
from urllib.parse import urlsplit
EXTRA={'/alternative.html','/alternative.js','/alternative-data.js','/local-navigation.js','/grammar-calendar.js','/cards-local.js'}
class Preview(Handler):
    def public_path(self):
        return urlsplit(self.path).path in EXTRA or super().public_path()
if __name__=='__main__':
    ThreadingHTTPServer(('127.0.0.1',8768),Preview).serve_forever()
