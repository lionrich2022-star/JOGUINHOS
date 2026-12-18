from playwright.sync_api import sync_playwright
import re,sys
U='http://127.0.0.1:8099/'
with sync_playwright() as p:
    b=p.chromium.launch(); erros=[]
    def pag(w,h,tema=None):
        c=b.new_context(viewport=dict(width=w,height=h),device_scale_factor=1,service_workers='block'); pg=c.new_page(); pg.set_default_timeout(6000)
        pg.on('pageerror',lambda e:erros.append(str(e))); pg.on('requestfailed',lambda r:erros.append('falhou '+r.url))
        if tema: pg.add_init_script(f"localStorage.setItem('hub-theme','{tema}')")
        return pg
    med=lambda pg:pg.evaluate('[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]')
    src=open('/home/claude/fab/mapa/game.js',encoding='utf8').read()
    UF={m[0]:m[1:] for m in re.findall(r'^([A-Z]{2}):\["([^"]+)","([^"]+)"',src,re.M)}; assert len(UF)==27; N={v[0]:k for k,v in UF.items()}
    def uf(pg,k):
        pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(60); c=pg.evaluate("k=>{const t=document.querySelector('#uf'+k+' text'),m=t.getScreenCTM(),p=new DOMPoint(+t.getAttribute('x'),t.getAttribute('y')-4.5).matrixTransform(m);return [p.x,p.y]}",k); pg.mouse.click(*c)
    # MAPA
    pg=pag(360,640); pg.goto(U+'mapa/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/m0.png',full_page=True); pg.click('#comecar')
    for k in UF: uf(pg,k); assert UF[k][0]==pg.inner_text('#enun') and UF[k][1] in pg.inner_text('#saber')
    pg.screenshot(path='/tmp/t/m1.png'); print('mapa livre',med(pg)); pg.click('#sair')
    for modo in('ache','capital','sigla'):
        pg.click(f'[data-v={modo}]'); pg.click('#comecar')
        for i in range(10):
            t=pg.inner_text('#enun'); ruim=i==3
            if modo=='ache': k=N[re.sub(r'^(o|a) ','',t[10:-1])]; k2=next(x for x in UF if x!=k); uf(pg,k2 if ruim else k)
            else:
                alvo=pg.get_attribute('.uf.alvo','id')[2:]; c=UF[alvo][1 if modo=='capital' else 0]; assert pg.locator('.resp').count()==4
                o=[x for x in pg.locator('.resp').all_inner_texts() if x!=c]; pg.locator('.resp',has_text=re.compile('^'+(o[0] if ruim else c)+'$')).click()
            if i==0: pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/t/m-{modo}.png'); print(modo,t,med(pg))
            if ruim: pg.wait_for_timeout(400); pg.screenshot(path=f'/tmp/t/m-{modo}-e.png',full_page=True)
            pg.click('#proxima')
        assert 'Acertou 9 de 10' in pg.inner_text('#fimInfo'),pg.inner_text('#fimInfo'); pg.click('#outro')
    # MERCADINHO
    real=lambda t:int(re.sub(r'\D','',t))
    pg=pag(360,640); pg.goto(U+'mercadinho/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/k0.png',full_page=True)
    for modo in('pagar','troco'):
        for niv in'123':
            pg.click(f'[data-v={modo}]'); pg.click(f'#niveis [data-v="{niv}"]'); pg.click('#comecar')
            for i in range(8):
                L=[x.split('\n') for x in pg.locator('#compra div').all_inner_texts()]; L=[[real(x[-1]),' '.join(x)] for x in L]
                itens=sum(v for v,t in L if 'Total' not in t and 'pagou' not in t); pago=[v for v,t in L if 'pagou' in t]; tot=[v for v,t in L if 'Total' in t]
                assert not tot or tot[0]==itens; alvo=pago[0]-itens if pago else itens; assert alvo>0
                ns=sorted(((real(x.get_attribute('aria-label').split('R$')[1]),x) for x in pg.locator('#carteira .din').all()),key=lambda z:-z[0])
                if i==2:
                    for _ in 1,2: pg.click('#limpar') ; ns[0 if ns[0][0]!=alvo else 1][1].click(); pg.click('#pronto')
                else:
                    r=alvo; q=0
                    for v,x in ns:
                        while r>=v: x.click(); r-=v; q+=1
                    assert r==0 and q<=24,(alvo,q)
                    if i==0: pg.screenshot(path=f'/tmp/t/k-{modo}{niv}.png'); print(modo,niv,alvo,q,med(pg))
                    pg.click('#pronto'); assert 'Certinho' in pg.inner_text('#saber')
                if i==2 and niv=='3': pg.screenshot(path=f'/tmp/t/k-{modo}-e.png')
                pg.click('#proxima')
            assert 'Acertou 7 de 8' in pg.inner_text('#fimInfo'); pg.click('#outro')
    # RELOGIO
    pg=pag(360,640); pg.goto(U+'relogio/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/r0.png',full_page=True); fr=set()
    def lido():
        gh=float(re.search(r'\(([\d.]+)',pg.get_attribute('.ph','transform'))[1]); gm=float(re.search(r'\(([\d.]+)',pg.get_attribute('.pm','transform'))[1]); m=round(gm/6); h=round((gh-m/2)/30)or 12; return f'{h}:{m:02d}'
    for modo in('ler','montar'):
        for niv in'123':
            pg.click(f'[data-v={modo}]'); pg.click(f'#niveis [data-v="{niv}"]'); pg.click('#comecar')
            for i in range(10):
                if modo=='ler':
                    t=lido(); o=pg.locator('.resp').all_inner_texts(); assert len(set(o))==4 and t in o,(t,o); x=t if i!=4 else [z for z in o if z!=t][0]; 
                    if i==0: pg.screenshot(path=f'/tmp/t/r-ler{niv}.png'); print(modo,niv,med(pg))
                    pg.locator('.resp',has_text=re.compile(f'^{x}$')).click()
                else:
                    t=pg.inner_text('#enun').split()[-1]; h,m=map(int,t.split(':')); ps={'1':30,'2':15,'3':5}[niv]
                    if i!=4:
                        if i==1: # arrastar
                            import math
                            bx=pg.locator('#relogio').bounding_box(); s=min(bx['width'],bx['height']); cx,cy=bx['x']+bx['width']/2,bx['y']+bx['height']/2
                            def arr(a0,a1,r):
                                P=lambda a:(cx+math.sin(math.radians(a))*s/2*r,cy-math.cos(math.radians(a))*s/2*r)
                                pg.mouse.move(*P(a0)); pg.mouse.down(); d=(a1-a0)
                                for k in range(1,9): pg.mouse.move(*P(a0+d*k/8))
                                pg.mouse.up()
                            if m: arr(0,m*6,.7)
                            arr(m/2,(h%12)*30+m/2,.3)
                        else:
                            for _ in range(h%12): pg.click('[data-h="1"]')
                            for _ in range(m//ps): pg.click('[data-m="1"]')
                        if lido()!=t: print('DIFERENTE',i,niv,t,lido())
                    if i==0: pg.screenshot(path=f'/tmp/t/r-mon{niv}.png'); print(modo,niv,med(pg))
                    pg.click('#pronto')
                fr.add(pg.inner_text('#saber').split('\n')[-1]); 
                if i==4 and niv=='3': pg.wait_for_timeout(300); pg.screenshot(path=f'/tmp/t/r-{modo}-e.png')
                pg.click('#proxima')
            print(pg.inner_text('#fimInfo')); pg.click('#outro')
    print(list(fr)[:14])
    # LIXO
    I=dict(re.findall(r'\["[^"]+","([^"]+)","(\w+)"',open('/home/claude/fab/lixo/game.js',encoding='utf8').read().split('var DICA')[0].split('var IT=')[1])); print('itens',len(I))
    pg=pag(360,640); pg.goto(U+'lixo/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/l0.png',full_page=True)
    for niv in'123':
        pg.click(f'[data-v="{niv}"]'); pg.click('#comecar')
        for i in range(20):
            pg.wait_for_function(f"document.getElementById('num').textContent=='{i+1}/20'"); k=I[pg.inner_text('#rotulo')]
            if i==0: pg.wait_for_timeout(900); pg.screenshot(path=f'/tmp/t/l{niv}.png'); print('lixo',niv,med(pg))
            if i==1:
                z=pg.locator('#item').bounding_box(); y=pg.locator(f'.lx[data-k={k}]').bounding_box(); pg.mouse.move(z['x']+100,z['y']+40); pg.mouse.down(); pg.mouse.move(y['x']+30,y['y']+20,steps=5); pg.screenshot(path='/tmp/t/l-arr.png'); pg.mouse.up(); assert pg.inner_text('#seg').count('❤')==3
            elif i==2: pg.locator(f'.lx:not([data-k={k}])').first.click(); pg.wait_for_timeout(400); pg.screenshot(path=f'/tmp/t/l-e{niv}.png'); pg.click('#proxima')
            else: pg.click(f'.lx[data-k={k}]')
        pg.wait_for_selector('#fim:not([hidden])'); print(pg.inner_text('#fimInfo')); pg.click('#outro')
    pg.click('[data-v="3"]'); pg.click('#comecar')
    for _ in range(3): pg.wait_for_selector('#proxima:not([hidden])',timeout=9000); tx=pg.inner_text('#saber'); pg.click('#proxima')
    print(tx[:40],'|',pg.inner_text('#fimInfo'))
    for g in('mapa','mercadinho','relogio','lixo'):
        for w,h,t in((320,568,'light'),(1280,800,'light')):
            pg=pag(w,h,t); pg.goto(U+g+'/'); a=med(pg); 
            if g=='mapa': pg.click('[data-v=capital]')
            if g in('mercadinho','lixo'): pg.click('#niveis [data-v="3"]')
            pg.click('#comecar'); pg.wait_for_timeout(300); print(g,w,a,med(pg)); pg.screenshot(path=f'/tmp/t/{g}-{w}.png')
    pg=pag(360,640); pg.goto(U); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/t/hub.png'); print('cartoes',pg.locator('.card').count())
    print('ERROS',erros)
