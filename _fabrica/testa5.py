from playwright.sync_api import sync_playwright
import re,random,subprocess,json,urllib.request,time
random.seed(4); U='http://127.0.0.1:8099/gincana/'
SV="window.GIN_SERV={ws:'ws://127.0.0.1:8098/',http:'http://127.0.0.1:8098/b',k:'x'};"
certas=json.loads(subprocess.check_output(['node','-e','const fs=require("fs");eval(fs.readFileSync("/home/claude/fab/perguntas.js","utf8").replace("var BANCO","globalThis.BANCO")+";"+fs.readFileSync("/home/claude/fab/gincana/biblia.js","utf8").replace("var QUEM","globalThis.QUEM"));const m={};Object.values(BANCO).flat().forEach(q=>m[q[1]]=q[2]);QUEM.forEach(q=>m["#"+q[0]]=q[2]);console.log(JSON.stringify(m))']))
G=lambda p:urllib.request.urlopen('http://127.0.0.1:8098/'+p).read().decode()
NO=['Ana','Davi','Lucas','Maria Clara','Pedro','Ana','Rute','João Victor']
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    def pag(w,h,nome):
        c=b.new_context(viewport=dict(width=w,height=h),service_workers='block'); c.add_init_script(SV+"Object.defineProperty(window,'speechSynthesis',{value:undefined});"); g=c.new_page(); g.set_default_timeout(9000); g.on('pageerror',lambda e:er.append(nome+': '+str(e))); return g
    tv=pag(1280,720,'telao'); tv.goto(U); tv.wait_for_timeout(200); tv.screenshot(path='/tmp/t/g-ini.png'); tv.click('#abrirTv'); tv.wait_for_timeout(500)
    cod=tv.inner_text('.sn'); shot=lambda n:tv.screenshot(path=f'/tmp/t/g-{n}.png'); B=lambda t:tv.locator('#tvBarra button, #tvCorpo button',has_text=t).first.click()
    print('sala',cod); F=[]
    for i,n in enumerate(NO):
        f=pag(360,640,'cel '+n)
        if i: f.goto(U+'?s='+cod)
        else: f.goto(U); f.screenshot(path='/tmp/t/c-ini.png',full_page=True); f.fill('#cod',cod)
        f.fill('#nome',n); f.click('#entrar'); F.append(f)
    tv.wait_for_function("document.querySelectorAll('.nm').length==8"); print(tv.locator('.nm').all_inner_texts()); F[7].wait_for_selector('.msgT:has-text("Você entrou")'); B('2 equipes'); F[0].wait_for_selector('.eqb'); F[0].click('.eqb.e1'); tv.wait_for_timeout(500); shot('sala'); F[0].screenshot(path='/tmp/t/c-eq.png')
    # sala errada
    x=pag(360,640,'errado'); x.goto(U); x.fill('#cod','0001'); x.fill('#nome','X'); x.click('#entrar'); x.wait_for_function("document.getElementById('erro').textContent.includes('Não achei')",timeout=20000); print('sala errada ok')
    B('Escolher'); tv.wait_for_timeout(300); shot('menu')
    # QUIZ
    B('Quiz'); tv.wait_for_timeout(200); shot('conf'); B('5'); B('10 s'); B('Começar')
    for r in range(5):
        tv.wait_for_selector('.alts',timeout=9000); q=tv.inner_text('.pg'); c=certas[q]
        for i,f in enumerate(F):
            f.wait_for_selector('.cop:not([disabled])'); 
            if r==0 and i==0: f.screenshot(path='/tmp/t/c-op.png'); shot('perg')
        if r==2: G('cai'); tv.wait_for_timeout(300)      # caiu a ligação de todo mundo
        if r==3: G('falha')                               # o envio falha algumas vezes
        o=list(range(8)); random.shuffle(o)
        for i in o:
            f=F[i]
            if r==1 and i==7: continue                    # um não responde: o tempo acaba
            op=f.locator('.cop',has_text=re.compile('.*'+re.escape(c)+'$')) if i!=3 and not(r==0 and i==5) else f.locator('.cop').filter(has_not_text=c).first
            op.first.click(no_wait_after=True)
        tv.wait_for_selector('.certaG',timeout=16000); tv.wait_for_timeout(500); 
        t=F[o[0] if o[0]!=3 else o[1]]; print(r,c,'|',tv.inner_text('.prim'),'|',re.sub(r'\s+',' ',tv.inner_text('.conf .exp >> nth=-1')),'|',t.inner_text('#celCorpo .msgT'))
        if r==1: shot('res'); F[3].screenshot(path='/tmp/t/c-err.png'); F[0].screenshot(path='/tmp/t/c-ok.png'); print('não respondeu:',F[7].inner_text('#celCorpo'))
        B('Próxima') if r<4 else B('Terminar')
    tv.wait_for_timeout(300); shot('placar'); print(tv.inner_text('.painel').replace('\n',' ')[:260]); pts=F[0].inner_text('#celPts')
    # celular recarrega e volta
    F[0].reload(); F[0].wait_for_selector('.msgT:has-text("telão")') if '?s=' in F[0].url else None
    F[1].reload(); F[1].wait_for_function("document.getElementById('celPts').textContent.includes('pts')"); print('voltou com',F[1].inner_text('#celPts'))
    if F[0].is_visible('#inicio'): F[0].fill('#cod',cod); F[0].click('#entrar'); F[0].wait_for_function("document.getElementById('celPts').textContent.includes('pts')"); assert F[0].inner_text('#celPts')==pts
    # QUEM
    B('Outra'); B('Quem Sou'); B('3'); B('Começar'); tv.wait_for_selector('.dica.v'); tv.wait_for_timeout(8500); shot('quem')
    d=tv.inner_text('.dica >> nth=0').split('dica: ')[1]; c=[k[1:] for k,v in certas.items() if k[0]=='#' and v[0]==d][0]
    for f in F: f.wait_for_selector('.cop:not([disabled])'); f.locator('.cop',has_text=c).first.click()
    tv.wait_for_selector('.certaG'); tv.wait_for_timeout(300); shot('quemr'); print('quem',c,tv.inner_text('.prim')); B('Parar por aqui')
    # BOTAO
    B('Aperte o'); B('Começar'); tv.wait_for_timeout(200); B('Valendo'); tv.wait_for_timeout(200); shot('botao'); F[2].wait_for_selector('#botaozao:not([disabled])'); F[2].screenshot(path='/tmp/t/c-bot.png')
    for i in(2,5,6): F[i].click('#botaozao')
    tv.wait_for_selector('.vez'); shot('vez'); a=tv.inner_text('.vez'); print(a,'|',tv.inner_text('.exp >> nth=-1'),'|',F[2].inner_text('.msgT')); B('Errou'); tv.wait_for_timeout(500); print('depois',tv.inner_text('.vez')); B('Acertou'); tv.wait_for_timeout(400); shot('botr'); print(F[5].inner_text('#celCorpo').replace('\n',' ')); B('Próxima'); B('Voltar')
    # CABO
    B('Cabo'); B('Começar'); tv.wait_for_timeout(1500); shot('cont'); n0=int(G('n')); t0=time.time(); [f.wait_for_selector('.cop',timeout=9000) for f in F]; F[4].screenshot(path='/tmp/t/c-puxa.png')
    lado=[f.evaluate("getComputedStyle(document.getElementById('celTopo')).getPropertyValue('--eq')") for f in F]; foto=0
    while time.time()-t0<60 and tv.locator('.cabo').count():
        for i,f in enumerate(F):
            try:
                q=f.inner_text('.cperg',timeout=300); bom=random.random()<(.95 if lado[i]==lado[0] else .6); os=f.locator('.cop:not([disabled])'); c=certas[q]
                (os.filter(has_text=c) if bom else os.filter(has_not_text=c)).first.click(timeout=300)
            except Exception: pass
        if not foto and time.time()-t0>9: shot('cabo'); foto=1
    tv.wait_for_timeout(700); shot('cabof'); print('cabo:',tv.inner_text('.vez'),'| msgs/s',round((int(G('n'))-n0)/(time.time()-t0),1),'|',F[0].inner_text('#celCorpo').replace('\n',' '))
    # telão recarrega no meio
    tv.reload(); print(tv.inner_text('#voltarSala')); tv.click('#voltarSala'); tv.wait_for_selector('.menu'); tv.wait_for_timeout(600)
    # CORRIDA
    B('Corrida'); tv.wait_for_timeout(200); shot('confc'); B('Começar'); tv.wait_for_timeout(5400); t0=time.time(); cor=[f for f in F if f.locator('.cop').count()]; print('corredores',len(cor),'torcida:',[f for f in F if f not in cor][0].inner_text('.msgT'))
    while time.time()-t0<70 and tv.locator('.pista').count():
        for i,f in enumerate(cor):
            try:
                q=f.inner_text('.cperg',timeout=300)
                if random.random()<.9-.2*i: f.locator('.cop:not([disabled])').filter(has_text=certas[q]).first.click(timeout=300)
            except Exception: pass
        if 5<time.time()-t0<7: shot('corrida')
    tv.wait_for_timeout(500); print('corrida:',tv.inner_text('.vez'),tv.inner_text('.conf .exp'))
    B('Outra'); B('Pódio'); tv.wait_for_timeout(3600); shot('podio'); print([f.inner_text('#celCorpo').replace('\n',' ')[:60] for f in F][:3]); F[0].screenshot(path='/tmp/t/c-fim.png')
    B('Encerrar a sala'); B('Tem certeza'); F[0].wait_for_function("document.getElementById('erro').textContent.includes('encerrada')"); print('encerrada ok'); print('ERROS',er)
