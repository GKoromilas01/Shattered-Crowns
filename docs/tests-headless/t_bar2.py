from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':900,'height':560})
    pg.goto('http://localhost:8766/index.html',wait_until='commit',timeout=60000)
    time.sleep(1.0)
    print(pg.evaluate("(()=>{var e=document.elementFromPoint(450,424);var d=document.getElementById('sc74Boot');return JSON.stringify([e&&(e.id||e.tagName),!!d,d&&getComputedStyle(d).zIndex,d&&getComputedStyle(d).visibility,getComputedStyle(document.body).visibility,getComputedStyle(document.body).opacity,document.documentElement.className])})()"))
    b.close()
