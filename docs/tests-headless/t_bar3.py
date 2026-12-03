from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':900,'height':560})
    pg.goto('http://localhost:8766/index.html',wait_until='commit',timeout=60000)
    out=[]
    for i in range(14):
        try: out.append(pg.evaluate("(document.getElementById('sc74Pct')||{textContent:'-'}).textContent.replace(/\\D+/g,'')||'-'"))
        except Exception as e: out.append('e')
        time.sleep(.35)
    print(out)
    b.close()
