from playwright.sync_api import sync_playwright
import re,json,subprocess
U='http://127.0.0.1:8099/'
B=json.loads(subprocess.check_output(['node','-e','eval(require("fs").readFileSync("/home/claude/fab/perguntas.js","utf8")+";console.log(JSON.stringify(Object.fromEntries(Object.values(BANCO).flat().map(q=>[q[1],q[2]]))))")']))
VOZ="""(()=>{window.ditos=[];class U{constructor(t){this.text=t}};window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-US',name:'x'}],cancel(){},speak(u){ditos.push(u.text);setTimeout(()=>{u.onstart&&u.onstart();setTimeout(()=>u.onend&&u.onend(),80)},20)}}})})()"""
with sync_playwright() as p:
    b=p.chromium.launch(); erros=[]
    def pag(w,h,tema=None,voz=False,toque=False):
        c=b.new_context(viewport=dict(width=w,height=h),service_workers='block',has_touch=toque); pg=c.new_page(); pg.set_default_timeout(7000)
        pg.on('pageerror',lambda e:erros.append(str(e))); pg.on('requestfailed',lambda r:erros.append('falhou '+r.url))
        if tema: pg.add_init_script(f"localStorage.setItem('hub-theme','{tema}')")
        if voz: pg.add_init_script(VOZ)
        return pg
    med=lambda pg:pg.evaluate('[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]')
    # CAÇA-PALAVRAS
    pg=pag(360,640); pg.goto(U+'cacapalavras/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/c0.png',full_page=True)
    ts=[x.get_attribute('data-v') for x in pg.locator('#temas .op').all()]; vistas=set()
    for niv in'123':
        for k,t in enumerate(ts):
            pg.click(f'[data-v={t}]'); pg.click(f'#niveis [data-v="{niv}"]'); pg.click('#comecar'); pg.evaluate('window.scrollTo(0,0)')
            L=pg.locator('.lt').all_inner_texts(); n={'1':8,'2':10,'3':12}[niv]; assert len(L)==n*n and all(re.match('^[A-Z]$',x) for x in L)
            ws=pg.evaluate("[...document.querySelectorAll('#lista li')].map(l=>l.textContent.normalize('NFD').replace(/[^A-Z]/g,''))"); assert len(ws)=={'1':6,'2':8,'3':10}[niv]
            if k==0: print('caça',niv,med(pg)); pg.screenshot(path=f'/tmp/t/c{niv}.png'); pg.click('#dica')
            for j,wd in enumerate(ws):
                ach=None
                for y in range(n):
                    for x in range(n):
                        for dx,dy in((1,0),(0,1),(1,1),(1,-1),(-1,0),(0,-1),(-1,-1),(-1,1)):
                            fx,fy=x+dx*(len(wd)-1),y+dy*(len(wd)-1)
                            if 0<=fx<n and 0<=fy<n and all(L[(y+dy*i)*n+x+dx*i]==wd[i] for i in range(len(wd))): ach=(x,y,fx,fy,dx,dy)
                assert ach,wd; x,y,fx,fy,dx,dy=ach; vistas.add((niv,dx,dy))
                c=lambda x,y:pg.evaluate("i=>{const r=document.getElementById('grade').children[i].getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",y*n+x)
                a,z=c(x,y),c(fx,fy)
                if j%2: pg.mouse.click(*a); pg.mouse.click(*z)
                else: pg.mouse.move(*a); pg.mouse.down(); pg.mouse.move(*z,steps=4); pg.mouse.up()
                assert pg.locator('#lista li.ok').count()==j+1,(niv,t,wd,ach)
                if k==0 and j==4: pg.screenshot(path=f'/tmp/t/cm{niv}.png')
            pg.wait_for_selector('#fim:not([hidden])')
            if k==0: print(pg.inner_text('#fimInfo')); pg.screenshot(path='/tmp/t/c9.png')
            pg.click('#outro')
    print('direções',sorted(vistas))
    # INGLES
    src=open('/home/claude/fab/ingles2/game.js',encoding='utf8').read()
    pg=pag(360,640,voz=True); pg.goto(U+'ingles2/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/i0.png',full_page=True)
    for modo in('ouvir','ler'):
        for t in [x.get_attribute('data-v') for x in pg.locator('#temas .op').all()]:
            pg.click(f'[data-v={t}]'); pg.click(f'[data-v={modo}]'); pg.evaluate('ditos.length=0'); pg.click('#comecar')
            for i in range(10):
                d=pg.evaluate('ditos[ditos.length-1]'); fs=[x.get_attribute('data-p') for x in pg.locator('.fig').all()]; assert len(set(fs))==4 and d in fs
                assert (pg.inner_text('#palavra')==d)==(modo=='ler')
                if i==0 and t in('cores','numeros','mistura') and modo=='ouvir': pg.screenshot(path=f'/tmp/t/i-{t}.png'); print('ingles',t,med(pg))
                x=d if i!=2 else [z for z in fs if z!=d][0]; pg.click(f'.fig[data-p="{x}"]'); assert d in pg.inner_text('#saber')
                if i in(0,2) and t=='animais': pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/t/i-r{i}.png')
                pg.click('#proxima')
            assert 'Acertou 9 de 10' in pg.inner_text('#fimInfo'); pg.click('#outro')
    pg=pag(360,640); pg.goto(U+'ingles2/'); pg.click('#comecar'); pg.wait_for_timeout(2800); pg.screenshot(path='/tmp/t/i-semvoz.png'); print('sem voz:',pg.inner_text('#palavra'),'|',pg.locator('#aviso').count())
    # DUELO
    pg=pag(360,640); pg.goto(U+'duelo/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/d0.png',full_page=True); pg.fill('#n1','Ana'); pg.fill('#n2','Davi'); pg.click('#comecar')
    alt=lambda l,r:pg.locator(f'{l} .alt[data-r="{r}"]')
    for i in range(11):
        q=pg.inner_text('#l1 .perg'); c=B[q]; err=[x.get_attribute('data-r') for x in pg.locator('#l1 .alt').all()]; err=[x for x in err if x!=c]; assert len(err)==3
        if i==0: pg.screenshot(path='/tmp/t/d1.png')
        if i==1: alt('#l1',err[0]).click(); assert pg.is_enabled('#l2 .alt'); pg.screenshot(path='/tmp/t/d2.png'); alt('#l2',c).click()
        elif i==2: alt('#l1',err[0]).click(); alt('#l2',err[1]).click(); assert 'Ninguém' in pg.inner_text('#l1 .aviso')
        elif i==3: pg.click('#pular')
        elif i==10: print(pg.inner_text('#num')); alt('#l2',c).click()
        else: alt('#l1' if i in(0,4,6) else '#l2',c).click() if i<9 else alt('#l1',c).click()
        if i==0: pg.screenshot(path='/tmp/t/d3.png'); pg.wait_for_timeout(5000)
        else: pg.click('#pular')
        if pg.is_visible('#fim'): break
    print(i,pg.inner_text('#fimTit'),pg.inner_text('#fimInfo')); pg.screenshot(path='/tmp/t/d4.png')
    # cabe tudo?
    for w,h in((320,568),(360,640),(412,915),(640,360),(1280,800)):
        pg=pag(w,h,'light' if w!=360 else None); pg.goto(U+'duelo/'); pg.click('[data-v="3"]')
        if w==412: pg.click('[data-v=lado]')
        ruim=0;tot=0
        for t in('geografia','historia','ciencias','animais','portugues','artes','esportes','biblia'):
            pg.click(f'[data-v={t}]'); pg.click('#comecar')
            for i in range(10):
                f=lambda:pg.evaluate("[...document.querySelectorAll('.lado')].some(l=>l.scrollHeight>l.clientHeight+1||l.scrollWidth>l.clientWidth+1||l.firstChild.offsetTop<l.offsetTop)")
                a=f(); pg.click('#pular'); z=f(); tot+=1; ruim+=a or z
                if (a or z) and ruim==1: pg.screenshot(path=f'/tmp/t/d-ruim{w}.png')
                if tot==3: pg.screenshot(path=f'/tmp/t/d-{w}.png')
                pg.click('#pular')
                if pg.is_visible('#fim'): break
            if not pg.is_visible('#fim'): pg.click('#sair')
            else: pg.click('#outro')
        print('duelo',w,h,'apertadas',ruim,'de',tot)
    pg.click('#comecar'); q=pg.inner_text('#l1 .perg'); k=[x.get_attribute('data-r') for x in pg.locator('#l2 .alt').all()].index(B[q]); pg.keyboard.press('7890'[k]); print('teclado',pg.inner_text('#l2 .topo b'))
    for g in('cacapalavras','ingles2'):
        for w,h in((320,568),(1280,800)):
            pg=pag(w,h,'light',voz=True); pg.goto(U+g+'/'); a=med(pg)
            if g[0]=='c': pg.click('#niveis [data-v="3"]')
            pg.click('#comecar'); pg.wait_for_timeout(300); print(g,w,a,med(pg)); pg.screenshot(path=f'/tmp/t/{g}-{w}.png')
    pg=pag(1280,800); pg.goto(U); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/t/hub.png'); print('cartoes',pg.locator('.card').count()); print('ERROS',erros)
