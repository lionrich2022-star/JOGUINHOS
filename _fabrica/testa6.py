from playwright.sync_api import sync_playwright
import re,random,time,sys
random.seed(2); SV="window.GIN_SERV={ws:'ws://127.0.0.1:8098/',http:'http://127.0.0.1:8098/b',k:'x'};Object.defineProperty(window,'speechSynthesis',{value:undefined});"
PK=sys.argv[1:] or ['gincana','turma','matematica','relampago','livros','numeros']
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    def pag(w,h,nome):
        c=b.new_context(viewport=dict(width=w,height=h),service_workers='block'); c.add_init_script(SV); g=c.new_page(); g.set_default_timeout(12000); g.on('pageerror',lambda e:er.append(nome+': '+str(e))); return g
    for pk in PK:
        U=f'http://127.0.0.1:8099/{pk}/'; tv=pag(1280,720,pk+' telao'); tv.goto(U); tv.click('#abrirTv'); tv.wait_for_selector('.sn'); cod=tv.inner_text('.sn')
        B=lambda t:tv.locator('#tvBarra button, #tvCorpo button',has_text=t).first.click(); shot=lambda n:tv.screenshot(path=f'/tmp/t/{pk}-{n}.png')
        F=[]
        for i,n in enumerate(['Ana','Bia','Caio','Davi']):
            f=pag(360,640,pk+' '+n); f.goto(U+'?s='+cod); f.fill('#nome',n); f.click('#entrar'); F.append(f)
        tv.wait_for_function("document.querySelectorAll('.nm').length==4"); B('Escolher'); tv.wait_for_selector('.menu'); shot('menu')
        modos=tv.locator('.mc strong').all_inner_texts(); res=[]
        for m in modos:
            tv.locator('.mc',has_text=m).click(); tv.wait_for_timeout(150)
            if m=='Corrida': B('Sortear')
            for x in ('5','10 s','3','5 s'):
                l=tv.locator('#tvCorpo .tb',has_text=re.compile('^'+x+'$'))
                if l.count(): l.first.click()
            if m in('Quiz','Verdadeiro ou Falso') and pk=='turma': tv.locator('#tvCorpo .tb',has_text='Todas').first.click()
            B('Começar')
            if m in('Quiz','Verdadeiro ou Falso','Quem Sou Eu?'):
                for r in range(2 if m=='Quem Sou Eu?' else 3):
                    tv.wait_for_function("(window.R=__gin())&&R.f==='perg'&&Date.now()>=R.ini",timeout=15000); c=tv.evaluate('(window.R=__gin()).lista[R.i].c')
                    if m=='Quem Sou Eu?': tv.wait_for_timeout(200)
                    for i,f in enumerate(F):
                        f.wait_for_selector('.cop:not([disabled])'); 
                        if r==0 and i==0: f.screenshot(path=f'/tmp/t/{pk}-c-{m[:4]}.png')
                        o=f.locator('.cop',has_text=re.compile('^.?'+re.escape(c)+'$')) if i<2 else f.locator('.cop').filter(has_not_text=re.compile('^.?'+re.escape(c)+'$'))
                        o.first.click()
                    tv.wait_for_selector('.certaG'); a=F[0].inner_text('.msgT'); assert a=='Acertou!',(pk,m,c,a)
                    if r==0: shot('r-'+m[:4])
                    if r<(1 if m=='Quem Sou Eu?' else 2): B('Próxima')
                res.append(m+' ok'); B('Parar por aqui') if tv.locator('#tvBarra button',has_text='Parar').count() else B('Terminar')
            elif m=='Mais Perto Ganha':
                for r in range(2):
                    tv.wait_for_function("(window.R=__gin())&&R.f==='num'&&Date.now()>=R.ini",timeout=15000); v=tv.evaluate('(window.R=__gin()).lista[R.i][2]')
                    for i,f in enumerate(F):
                        f.wait_for_selector('.numin'); f.fill('.numin',str(v).replace('.',',') if i==0 else str(round(v*(1+0.07*i)+i,1)).replace('.',','))
                        if r==0 and i==0: f.screenshot(path=f'/tmp/t/{pk}-c-num.png')
                        f.click('text=Enviar palpite')
                    tv.wait_for_selector('.certaG'); tv.wait_for_timeout(300); a=F[0].inner_text('.msgT'); assert a=='Na mosca!',(pk,v,a)
                    if r==0: shot('r-num'); F[2].screenshot(path=f'/tmp/t/{pk}-c-numr.png')
                    if r<1: B('Próxima')
                res.append('num ok'); B('Parar')
            elif m=='Aperte o Botão':
                B('Valendo'); F[1].wait_for_selector('#botaozao:not([disabled])'); F[1].click('#botaozao'); tv.wait_for_selector('.vez'); B('Acertou'); tv.wait_for_selector('#tvBarra >> text=Próxima rodada'); res.append('botão ok'); B('Terminar')
            else:
                tv.wait_for_timeout(5300); t0=time.time()
                while time.time()-t0<8:
                    for f in F:
                        try: f.locator('.cop:not([disabled])').nth(random.randint(0,3)).click(timeout=250)
                        except Exception: pass
                shot('p-'+m[:4]); B('Encerrar'); tv.wait_for_selector('.vez'); res.append(m+': '+tv.inner_text('.vez')); B('Outra')
            tv.wait_for_timeout(300)
            if not tv.locator('.menu').count(): B('Outra brincadeira')
            tv.wait_for_selector('.menu')
        B('Pódio'); tv.wait_for_timeout(3200); shot('podio'); print(pk,res)
    print('ERROS',er)
