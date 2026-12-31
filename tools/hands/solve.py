import sys,asyncio,json;sys.path.insert(0,'/home/claude/t');from h import serve
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as pw:
        port=int(sys.argv[2]) if len(sys.argv)>2 else 9145
        serve('/home/claude/hg',port);b=await pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=await b.new_context(viewport={'width':640,'height':295},has_touch=True,is_mobile=True);p=await c.new_page();p.on('pageerror',lambda e:print('[err]',str(e)[:900]));p.on('console',lambda m:print(m.text[:1500]) if m.type=='log' else None)
        await p.goto(f'http://127.0.0.1:{port}/index.html');await p.wait_for_timeout(1500);await p.evaluate("localStorage.setItem('gridiron_3dq','0')");await p.reload();await p.wait_for_timeout(1500)
        await p.locator('#bPrac').tap();await p.wait_for_function("G&&G.phase==='set'",timeout=90000)
        await p.evaluate("()=>{loop=()=>{};M3D.noAdapt=1;clearTimeout(pracNext.h);window.NOOWN=1;window.ADV=()=>{};M3D.render(1/60)}")
        await p.evaluate(open('gsetup.js').read());print(await p.evaluate(open('arm.js').read()))
        
        for q in sys.argv[1].split(','):print(await p.evaluate(open(q).read() if q.endswith('.js') else q))
        await b.close()
asyncio.run(main())
