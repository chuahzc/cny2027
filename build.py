#!/usr/bin/env python3
"""Puts the files in src/ together into one page. Needs only Python 3.

    python3 build.py

Makes cloudflare/public/index.html, the page that Cloudflare serves. Run it after you
change anything in src/, then commit both.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
PAGE = ROOT / 'cloudflare' / 'public' / 'index.html'


def include(name: str) -> str:
    text = (SRC / name).read_text(encoding='utf-8')
    return re.sub(r'/\* @include ([\w.]+) \*/', lambda m: include(m.group(1)), text)


def main() -> None:
    # the 3D library is served from the same site, so an ad blocker or a slow outside service can't stop it
    page = include('page.html').replace('https://cdn.jsdelivr.net/npm/three@0.180.0/', './lib/three/')
    # cloudflare/src/worker.js swaps example.com for the real address
    share = '\n'.join([
        '<meta property="og:title" content="Hang a wish on the tree 羊年许愿树">',
        '<meta property="og:description" content="Write it on a red packet, throw it into the branches, and find the 12 zodiac animals.">',
        '<meta property="og:type" content="website">',
        '<meta property="og:url" content="https://example.com/cny/">',
        '<meta property="og:image" content="https://example.com/cny/share.jpg">',
        '<meta name="twitter:card" content="summary_large_image">',
    ])
    assert page.count('<!-- share -->') == 1 and page.count('<meta name="river-host" content="">') == 1
    page = page.replace('<!-- share -->', share).replace('<meta name="river-host" content="">', '<meta name="river-host" content="on">')
    PAGE.write_text(page, encoding='utf-8')
    print('made', PAGE.relative_to(ROOT), f'{len(page) // 1024} KB')


if __name__ == '__main__':
    main()
