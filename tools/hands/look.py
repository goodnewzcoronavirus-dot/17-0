import sys,asyncio,base64;sys.path.insert(0,'/home/claude/t');from h import serve
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
# look.py port out  specs: clip:t:view  view = e (eyes) | f (front) | s (side)
PORT=int(sys.argv[1]);OUT=sys.argv[2];SP=sys.argv[3].split()
async def main():
    async with async_playwright() as pw:
        serve('/home/claude/hg',PORT);b=await pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=await b.new_context(viewport={'width':852,'height':393},has_touch=True,is_mobile=True);p=await c.new_page();p.on('pageerror',lambda e:print('[err]',str(e)[:900]));p.on('console',lambda m:print(m.text[:900]) if m.type=='log' else None)
        await p.goto(f'http://127.0.0.1:{PORT}/index.html');await p.wait_for_timeout(1500);await p.evaluate("localStorage.setItem('gridiron_3dq','1')");await p.reload();await p.wait_for_timeout(1500);await p.evaluate("M3D.tod='day'")
        await p.locator('#bPrac').tap();await p.wait_for_function("G&&G.phase==='set'",timeout=90000)
        await p.evaluate("()=>{loop=()=>{};M3D.noAdapt=1;clearTimeout(pracNext.h);window.NOOWN=1;window.ADV=()=>{};for(let i=0;i<40;i++){step(1/60);M3D.nodraw=1;M3D.render(1/60);M3D.nodraw=0}}")
        for q in('gsetup.js','arm.js','g3.js'):await p.evaluate(open(q).read())
        await p.evaluate("()=>{for(let i=0;i<4;i++)M3D.render(1e-6);M3D._.S.ball.visible=false}")
        ims=[]
        for s in SP:
            n,t,v=s.split(':')
            d=await p.evaluate("""([n,t,v])=>{const o=CL[n](t);DRAW3(o);BL.o.visible=!['mesh','down','stiff'].includes(n)&&!(n==='thr'&&t>.37);const C=M3D._.CAM,q=C.quaternion.clone();let u;const mk=TH.Matrix4;const at=new mk().makeTranslation(.05,-.18,-.30);if(v==='e'){C.rotateX(-.10);C.updateMatrixWorld();u=FIN(0)}else if(v==='f')u=FRONT(at,[.15,-.05,-1.75],34);else u=FRONT(at,[1.6,.02,-.25],34);C.quaternion.copy(q);C.updateMatrixWorld();return u}""",[n,float(t),v]);open('/tmp/_l.png','wb').write(base64.b64decode(d.split(',')[1]));i=Image.open('/tmp/_l.png').convert('RGB').resize((640,295));ImageDraw.Draw(i).text((6,6),s,fill='yellow');ims.append(i)
        o=Image.new('RGB',(1920,295*((len(ims)+2)//3)))
        for i,q in enumerate(ims):o.paste(q,(i%3*640,i//3*295))
        o.save(OUT,quality=88);await b.close()
asyncio.run(main())
