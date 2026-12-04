"""Verify the actual local HTML download equals the Python-built standalone."""
from pathlib import Path
import hashlib
from playwright.sync_api import sync_playwright
root=Path('/workspace/deliverables')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(accept_downloads=True)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('http://localhost:8767/__updater',lambda route:route.fulfill(content_type='text/html',body=(root/'update-shattered-crowns-0.95.html').read_text()))
    page.goto('http://localhost:8767/__updater')
    page.locator('#file').set_input_files(str(root/'shattered-crowns-0.94/index.html'))
    with page.expect_download(timeout=120000) as event:page.locator('#build').click()
    download=event.value;download.save_as('/tmp/sc95-updater-output.html')
    assert not errors,errors
    sha=lambda path:hashlib.sha256(Path(path).read_bytes()).hexdigest()
    a,b=sha('/tmp/sc95-updater-output.html'),sha(root/'shattered-crowns-0.95/index.html')
    assert a==b,(a,b)
    print('PASS: local updater downloads byte-identical complete0.95',a)
    browser.close()
