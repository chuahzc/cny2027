#!/usr/bin/env python3
"""Puts the files in src/ together into one page. Needs only Python 3.

    python3 build.py

Makes three pages:
    site/index.html   for a web host with PHP. Everyone sees everyone's wishes.
    cloudflare/public/index.html   the same, for Cloudflare's free plan.
    docs/index.html   a preview for GitHub Pages. Wishes stay on the visitor's own device.

site/index.php fills in the real address for the picture and title that WhatsApp and
Facebook show. No PHP? Give the address yourself: python3 build.py https://your-site.com/cny/
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'


def include(name: str) -> str:
    text = (SRC / name).read_text(encoding='utf-8')
    return re.sub(r'/\* @include ([\w.]+) \*/', lambda m: include(m.group(1)), text)


def main() -> None:
    url = (sys.argv[1] if len(sys.argv) > 1 else 'https://example.com/cny/').rstrip('/') + '/'
    if not re.fullmatch(r'https?://[^\s"<>]+', url):
        sys.exit('Give the full address, such as https://your-site.com/cny/')
    # the 3D library is served from the same site, so an ad blocker or a slow outside service can't stop it
    page = include('page.html').replace('https://cdn.jsdelivr.net/npm/three@0.180.0/', './lib/three/')
    share = '\n'.join([
        '<meta property="og:title" content="Hang a wish on the tree 羊年许愿树">',
        '<meta property="og:description" content="Write it on a red packet, throw it into the branches, and find the 12 zodiac animals.">',
        '<meta property="og:type" content="website">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{url}share.jpg">',
        '<meta name="twitter:card" content="summary_large_image">',
    ])
    assert page.count('<!-- share -->') == 1 and page.count('<meta name="river-host" content="">') == 1
    site = page.replace('<!-- share -->', share).replace('<meta name="river-host" content="">', '<meta name="river-host" content="php">')
    cloudflare = site.replace("'api.php", "'api")
    assert cloudflare != site
    for path, text in ((ROOT / 'site' / 'index.html', site), (ROOT / 'cloudflare' / 'public' / 'index.html', cloudflare), (ROOT / 'docs' / 'index.html', page.replace('<!-- share -->\n', ''))):
        path.write_text(text, encoding='utf-8')
        print('made', path.relative_to(ROOT), f'{len(text) // 1024} KB')


if __name__ == '__main__':
    main()
