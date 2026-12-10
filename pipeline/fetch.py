"""Download missing manifest scans from Yugipedia."""
import json
from pathlib import Path
import shutil
import sys
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from PIL import Image

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, atomic_path, card_cli

API = "https://yugipedia.com/api.php"


class Fetcher:
    def __init__(self):
        self.last_request = None

    def open(self, url):
        if self.last_request is not None:
            delay = self.last_request + 1.0 - time.monotonic()
            if delay > 0:
                time.sleep(delay)
        self.last_request = time.monotonic()
        request = Request(url, headers={"User-Agent": "card-research/1.0 (personal card artwork study)"})
        return urlopen(request, timeout=60)

    def fetch(self, entry, cards=CARDS):
        name = entry["source"]
        path = cards / "source-hd" / name
        if path.is_file():
            print(f"{entry['slug']}: skipped existing {name}")
            return
        params = {"action": "query", "format": "json", "prop": "imageinfo",
                  "titles": "File:" + name, "iiprop": "url", "redirects": "1"}
        with self.open(API + "?" + urlencode(params)) as response:
            data = json.load(response)
        pages = data.get("query", {}).get("pages", {}).values()
        url = next((info["url"] for page in pages for info in page.get("imageinfo", []) if info.get("url")), None)
        if not url:
            raise ValueError(f"Yugipedia did not return an image for {name}")
        with atomic_path(path) as temporary:
            with self.open(url) as response, temporary.open("wb") as output:
                shutil.copyfileobj(response, output)
            with Image.open(temporary) as downloaded:
                downloaded.verify()
        print(f"{entry['slug']}: downloaded {name}")


def main():
    fetcher = Fetcher()
    status = card_cli(fetcher.fetch, __doc__)
    back = json.loads((CARDS / "manifest.json").read_text(encoding="utf-8")).get("back")
    if back:   # card back shown by the viewer when a card is flipped
        try:
            fetcher.fetch({"slug": "card-back", "source": back})
        except (OSError, ValueError) as error:
            print(f"card-back: {error}", file=sys.stderr)
            status = 1
    return status


if __name__ == "__main__":
    sys.exit(main())
