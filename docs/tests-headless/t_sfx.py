from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--autoplay-policy=no-user-gesture-required"])
    pg=b.new_page(viewport={'width':1280,'height':720})
    errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8766/index.html',timeout=240000)
    time.sleep(60)
    print('version',pg.evaluate("typeof scGameVersion!=='undefined'?scGameVersion:null"))
    # test decode of embedded mp3s independently
    r=pg.evaluate("""async()=>{const c=new (window.AudioContext||window.webkitAudioContext)();
      const m=document.documentElement.innerHTML.match(/const scWorkSfx=.{0,200}data:(\\{.*?\\})\\};return/s);
      if(!m)return 'nomatch';const d=JSON.parse(m[1]);let out={};
      for(const k in d){out[k]=[];for(const b of d[k]){const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);try{const x=await c.decodeAudioData(u.buffer);out[k].push(+x.duration.toFixed(2))}catch(e){out[k].push('ERR')}}}
      return out}""")
    print(r)
    print('errors',errs[:5])
    b.close()
