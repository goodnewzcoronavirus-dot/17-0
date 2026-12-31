import sys,asyncio,json;sys.path.insert(0,'/home/claude/t');from h import serve
from playwright.async_api import async_playwright
SETUP=open('gsetup.js').read();AN=open('ganim.js').read()
async def main():
    async with async_playwright() as pw:
        serve('/home/claude/hg',9143);b=await pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=await b.new_context(viewport={'width':640,'height':295},has_touch=True,is_mobile=True);p=await c.new_page();p.on('console',lambda m:print(m.text[:600]) if m.type=='log' else None);p.on('pageerror',lambda e:print('[err]',str(e)[:600]))
        await p.goto('http://127.0.0.1:9143/index.html');await p.wait_for_timeout(1500);await p.evaluate("localStorage.setItem('gridiron_3dq','0')");await p.reload();await p.wait_for_timeout(1500)
        await p.locator('#bPrac').tap();await p.wait_for_function("G&&G.phase==='set'",timeout=90000)
        await p.evaluate("()=>{loop=()=>{};M3D.noAdapt=1;clearTimeout(pracNext.h);window.NOOWN=1;window.ADV=()=>{};M3D.render(1/60)}")
        await p.evaluate(SETUP);await p.evaluate(open('arm.js').read());await p.evaluate(open('g3.js').read());print(await p.evaluate('REPORT()'));d=await p.evaluate('CLIPS()');s=json.dumps(d,separators=(',',':'));open('lite/clips.json','w').write(s);print({k:v['n'] for k,v in d.items()},len(s));await b.close()
asyncio.run(main())
