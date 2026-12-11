"""Serve the viewer locally, exposing ONLY viewer/, cards/jobs/, cards/originals/, cards/pixi3d/ (rig configs), the manifest and the card back.

Never serve the repository root: it contains .env (API key) and the copyrighted source scans.
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import posixpath
import sys
from urllib.parse import unquote, urlsplit

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, ROOT


def allowed_paths():
    back = json.loads((CARDS / "manifest.json").read_text(encoding="utf-8")).get("back")
    files = {"/cards/manifest.json"} | ({f"/cards/source-hd/{back}"} if back else set())
    return ("/viewer/", "/cards/jobs/", "/cards/originals/", "/cards/pixi3d/"), files


def is_allowed(path, prefixes, files):
    path = posixpath.normpath(unquote(urlsplit(path).path))
    if ".." in path.split("/"):
        return False
    return path in files or any((path + "/").startswith(p) or path.startswith(p) for p in prefixes)


class Handler(SimpleHTTPRequestHandler):
    prefixes, files = allowed_paths()

    def send_head(self):
        path = posixpath.normpath(unquote(urlsplit(self.path).path))
        if path in ("/", "."):
            self.send_response(302)
            self.send_header("Location", "/viewer/")
            self.end_headers()
            return None
        if not is_allowed(self.path, self.prefixes, self.files):
            self.send_error(404)
            return None
        return super().send_head()

    def log_message(self, fmt, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8795)
    parser.add_argument("--host", default="127.0.0.1", help="keep loopback unless you know who can reach this port")
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), partial(Handler, directory=str(ROOT)))
    print(f"Viewer: http://{args.host}:{args.port}/viewer/")
    server.serve_forever()


if __name__ == "__main__":
    main()
