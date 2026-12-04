#!/usr/bin/env python3
"""Build the approved performance patch from the owner's complete 0.93 HTML.

No art or music is regenerated. Standalone preserves embedded media; web writes
the original bytes to individual files so a film is fetched only when requested.
"""
import argparse
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def replace_script(html, sid, content):
    match = re.search(r'<script\b[^>]*\bid="' + re.escape(sid) + r'"[^>]*>', html)
    if not match:
        raise ValueError('Missing script ' + sid)
    end = html.index('</script>', match.end())
    return html[:match.end()] + content + html[end:]


def script_content(html, sid):
    match = re.search(r'<script\b[^>]*\bid="' + re.escape(sid) + r'"[^>]*>', html)
    if not match:
        raise ValueError('Missing script ' + sid)
    return html[match.end():html.index('</script>', match.end())]


def patch_main_loop(html):
    old = '}draw();advisorAutoCheck(now);requestAnimationFrame(frame)'
    if html.count(old) != 1:
        raise ValueError('Expected exactly one main drawing anchor')
    # Keep tick(), elapsed time and advisor checks outside the rendering gate.
    return html.replace(old, '}if(!window.sc94Performance||window.sc94Performance.shouldDraw(now))draw();advisorAutoCheck(now);requestAnimationFrame(frame)', 1)


def externalize_media(media, out):
    result = {}
    for kind, entries in media.items():
        if kind not in ('music', 'video'):
            raise ValueError('Unexpected media kind')
        result[kind] = {}
        for key, source in entries.items():
            if not re.fullmatch(r'[A-Za-z0-9_-]+', key):
                raise ValueError('Unsafe media key')
            if not source.startswith('data:'):
                result[kind][key] = source
                continue
            header, data = source.split(',', 1)
            if header not in ('data:video/webm;base64', 'data:audio/mpeg;base64'):
                raise ValueError('Unexpected media type: ' + header)
            suffix = 'webm' if kind == 'video' else 'mp3'
            rel = f'media/{kind}/{key}.{suffix}'
            path = out / rel
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(base64.b64decode(data, validate=True))
            result[kind][key] = rel
    return result


def write_web(html, web, version):
    web.mkdir(parents=True, exist_ok=True)
    media = externalize_media(json.loads(script_content(html, 'sc47Media')), web)
    html = replace_script(html, 'sc47Media', json.dumps(media, separators=(',', ':')))
    for sid, name in [('sc73Glb', 'glb.txt'), ('sc73People', 'people.txt')]:
        content = script_content(html, sid)
        path = web / 'data' / name
        path.parent.mkdir(exist_ok=True)
        path.write_text(content, encoding='utf-8')
        html = replace_script(html, sid, '')
        # Preserve the existing synchronous pre-render loading contract for models.
        fill = "<script>(function(i,u){var x=new XMLHttpRequest();x.open('GET',u,false);x.send();if(x.status&&x.status!==200)throw new Error('missing '+u);document.getElementById(i).textContent=x.responseText})('%s','data/%s?v=%s')</script>" % (sid, name, version)
        match = re.search(r'<script\b[^>]*\bid="' + sid + r'"[^>]*></script>', html)
        html = html[:match.end()] + fill + html[match.end():]
    (web / 'index.html').write_text(html, encoding='utf-8')
    (web / 'data/media.json').unlink(missing_ok=True)  # Superseded by the small inline URL catalogue.
    return media


def build(source, standalone, web, version='0.94.0'):
    html = source.read_text(encoding='utf-8')
    if "window.scGameVersion='0.93.0'" not in html:
        raise ValueError('Use the complete owner-uploaded 0.93 HTML as input')
    html = patch_main_loop(html)
    perf = (ROOT / 'src/v094/performance.js').read_text()
    html = html.replace('</head>', '<script id="sc94Performance">' + perf + '</script></head>', 1)
    html = replace_script(html, 'sc71DisplayPresentation', (ROOT / 'src/v071/presentation.js').read_text())
    game = (ROOT / 'src/v073/kit.js').read_text() + '\n' + (ROOT / 'src/v073/game3d.js').read_text().replace("import { makeKit } from './kit.js';\n", '', 1)
    html = replace_script(html, 'sc73Game', json.dumps(game).replace('</', '<\\/'))
    html = replace_script(html, 'sc47MediaLoader', (ROOT / 'src/v094/media-loader.js').read_text())
    # Version labels only, not saved-state/schema fields or embedded media.
    html = html.replace('0.93.0', version)
    standalone.parent.mkdir(parents=True, exist_ok=True)
    standalone.write_text(html, encoding='utf-8')
    media = write_web(html, web, version)
    print(json.dumps({'version': version, 'standalone_bytes': standalone.stat().st_size,
                      'web_html_bytes': (web / 'index.html').stat().st_size,
                      'films': len(media['video']), 'tracks': len(media['music'])}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('standalone', type=Path)
    parser.add_argument('web', type=Path)
    args = parser.parse_args()
    build(args.source, args.standalone, args.web)
