from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':900,'height':560})
    pg.goto('http://localhost:8766/index.html',wait_until='commit',timeout=60000)
    time.sleep(6)
    pg.screenshot(path='/tmp/bar.png')
    b.close()
