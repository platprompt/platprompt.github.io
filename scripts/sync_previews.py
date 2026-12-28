"""Sync only portfolio thumbnails from an OpenWebX docs directory."""
import hashlib
from pathlib import Path
import re
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://platprompt.github.io/openwebx/covers/"
PATTERN = re.compile(r'<img (?:data-backup="[^"]+" )?src="(?:https://platprompt\.github\.io/openwebx/covers/|/covers/gallery/)([a-z0-9-]+?)(?:-[a-f0-9]{12})?\.(?:jpg|webp)(?:\?[^"]*)?"')


def sync(docs):
    folder = ROOT / 'covers/gallery'
    folder.mkdir(exist_ok=True, parents=True)
    landing = ROOT / 'repos/openwebx/index.html'
    home = ROOT / 'index.html'
    slugs = re.findall(r'class="work-card" href="/work/([a-z0-9-]+)/"', landing.read_text(encoding='utf8'))
    if not slugs or len(slugs) != len(set(slugs)):
        raise ValueError('Missing or duplicate work cards')
    paths = {}
    for slug in slugs:
        digest = hashlib.sha256((docs/'covers'/f'{slug}.webp').read_bytes()).hexdigest()[:12]
        name = f'{slug}-{digest}.jpg'
        src = docs/'previews'/name
        if not src.read_bytes().startswith(b'\xff\xd8'):
            raise ValueError(name)
        paths[slug] = ('/covers/gallery/'+name, ORIGIN+slug+'.webp?v='+digest)
    for thumb, _ in paths.values():
        shutil.copyfile(docs/'previews'/Path(thumb).name, folder/Path(thumb).name)
    for path in [home, landing] + [ROOT/'work'/s/'index.html' for s in slugs]:
        def image(match):
            small, large = paths[match[1]]
            primary, backup = (small, large) if path in (home, landing) else (large, small)
            return f'<img data-backup="{backup}" src="{primary}"'
        text = path.read_text(encoding='utf8')
        text, count = PATTERN.subn(image, text)
        if path == landing:
            if set(PATTERN.findall(text)) != set(slugs):
                raise ValueError(path)
        elif count != 1:
            raise ValueError(path)
        path.write_text(text.replace('site.js?v=covers80', 'site.js?v=preview2'), encoding='utf8')
    print(f'Checked {len(paths)} cards and their detail pages')


if __name__ == '__main__':
    sync(Path(sys.argv[1]))
