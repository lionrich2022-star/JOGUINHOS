from playwright.sync_api import sync_playwright
import re,subprocess,json
U='http://127.0.0.1:8099/'
B=json.loads(subprocess.check_output(['node','-e','eval(require("fs").readFileSync("/home/claude/fab/perguntas.js","utf8")+";console.log(JSON.stringify(Object.fromEntries(Object.values(BANCO).flat().map(q=>[q[1],q[2]]))))")']))
P=json.loads(subprocess.check_output(['node','-e','const s=require("fs").readFileSync("/home/claude/fab/palavra/game.js","utf8");eval(s.slice(0,s.indexOf("var MAX="))+";globalThis.P=PAL");console.log(JSON.stringify(Object.fromEntries(Object.values(P).flatMap(t=>t[2]).map(p=>[p[1],p[0]]))))']))
import unicodedata
norm=lambda t:''.join(c for c in unicodedata.normalize('NFD',t) if not unicodedata.combining(c))
with sync_playwright() as p:
    b=p.chromium.launch(); erros=[]
    def pag(w,h,tema=None):
        c=b.new_context(viewport=dict(width=w,height=h),device_scale_factor=1,service_workers='block'); pg=c.new_page()
        pg.on('pageerror',lambda e:erros.append(str(e))); pg.on('console',lambda m:erros.append(m.text) if m.type=='error' else None)
        pg.on('requestfailed',lambda r:erros.append('falhou '+r.url))
        if tema: pg.add_init_script(f"localStorage.setItem('hub-theme','{tema}')")
        return pg
    larg=lambda pg:pg.evaluate('document.documentElement.scrollWidth-innerWidth')
    # QUIZ
    pg=pag(360,640); pg.goto(U+'quiz/'); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/t/q1.png',full_page=True); pg.fill('#nome','Wesley'); pg.click('#comecar')
    conta=0
    for i in range(10):
        q=pg.inner_text('#pergunta'); assert pg.inner_text('#num')==f'{i+1}/10'
        if i==0: pg.screenshot(path='/tmp/t/q2.png'); print('quiz altura',pg.evaluate('document.documentElement.scrollHeight'),larg(pg))
        if i==2: pg.click('#tirar'); assert pg.locator('.resp:disabled').count()==2
        if i==4: pg.click('#trocar'); assert pg.inner_text('#pergunta')!=q; q=pg.inner_text('#pergunta'); assert pg.is_disabled('#trocar')
        certa=B[q]; os=pg.locator('.resp:not([disabled])')
        if i==5:
            for k in range(os.count()):
                if os.nth(k).get_attribute('data-r')!=certa: os.nth(k).click(); break
            pg.wait_for_timeout(500); pg.screenshot(path='/tmp/t/q3.png')
        else:
            for k in range(os.count()):
                if os.nth(k).get_attribute('data-r')==certa: os.nth(k).click(); conta+=1; break
        pg.click('#proxima')
    print(pg.inner_text('#fimInfo'),'|',pg.inner_text('#fimRank')); assert 'Acertou 9 de 10' in pg.inner_text('#fimInfo'); pg.screenshot(path='/tmp/t/q4.png',full_page=True)
    pg.click('#outro'); pg.click('[data-v=biblia]'); pg.click('[data-v="0"]'); pg.click('#comecar'); assert pg.is_hidden('#barra') and 'Bíblia' in pg.inner_text('#selo')
    pg.goto(U); print('destaque',pg.inner_text('#lead-quiz')); 
    # tempo esgota
    pg=pag(390,844); pg.goto(U+'quiz/'); pg.click('#comecar'); pg.click('#ajudaBtn'); pg.wait_for_timeout(1500); t=pg.evaluate("document.getElementById('barraI').style.transform"); pg.screenshot(path='/tmp/t/q5.png'); pg.click('#ajudaFechar'); pg.wait_for_timeout(30300); print('pausa na ajuda',t,'| tempo:',pg.inner_text('#saber')[:45]); assert 'tempo acabou' in pg.inner_text('#saber')
    # maior texto
    pg=pag(320,568); pg.goto(U+'quiz/'); pg.click('#comecar'); print('quiz 320',larg(pg))
    # FOGUETE
    pg=pag(360,640); pg.goto(U+'foguete/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/f1.png',full_page=True); print('fog ini',larg(pg)); pg.click('[data-v="*"]'); pg.click('[data-v="3"]'); pg.click('#comecar'); tipos=set()
    def calc(t):
        a,o,c=re.match(r'(\d+) (.) (\d+)',t).groups(); a,c=int(a),int(c); tipos.add(o); return {'+':a+c,'−':a-c,'×':a*c,'÷':a//c if a%c==0 else None}[o]
    for i in range(47):
        pg.wait_for_function("document.getElementById('conta').textContent.endsWith('?')",timeout=5000); r=calc(pg.inner_text('#conta')); ts=pg.locator('.num').all_inner_texts(); assert len(set(ts))==4 and str(r) in ts,(r,ts)
        if i in(0,17,22,27,32,42): pg.wait_for_timeout(900); pg.screenshot(path=f'/tmp/t/f{i+10}.png')
        pg.locator('.num',has_text=re.compile(f'^{r}$')).click()
    print('tipos',tipos,pg.inner_text('#lugar'),pg.inner_text('#ac'),pg.evaluate('document.documentElement.scrollHeight'))
    pg.wait_for_function("document.getElementById('conta').textContent.endsWith('?')"); r=calc(pg.inner_text('#conta')); ts=pg.locator('.num'); k=[x for x in ts.all_inner_texts() if x!=str(r)][0]; pg.locator('.num',has_text=re.compile(f'^{k}$')).click(); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/t/f99.png')
    pg.wait_for_selector('#fim:not([hidden])',timeout=60000); print(pg.inner_text('#fimTit'),'|',pg.inner_text('#fimInfo')); pg.screenshot(path='/tmp/t/f100.png',full_page=True)
    # PALAVRA
    pg=pag(360,640); pg.goto(U+'palavra/'); pg.wait_for_timeout(200); pg.screenshot(path='/tmp/t/p1.png',full_page=True); pg.click('#comecar'); vistos=set()
    for i in range(86):
        d=pg.inner_text('#dica').split(': ',1)[1].rstrip('.'); w=P[d]; vistos.add(w)
        if i==0:
            er=[l for l in 'XWKYZ' if l not in norm(w)][:2]
            for l in er: pg.click('#t'+l)
            pg.click('#t'+norm(w)[0]); pg.wait_for_timeout(400); pg.screenshot(path='/tmp/t/p2.png'); print('pal altura',pg.evaluate('document.documentElement.scrollHeight'),larg(pg)); assert pg.inner_text('#bal')=='4'
        if len(w)>=12: pg.screenshot(path='/tmp/t/p5.png'); print(w,larg(pg))
        for l in dict.fromkeys(norm(w)):
            if pg.locator('#t'+l).is_enabled(): pg.keyboard.press(l.lower())
        assert 'Muito bem' in pg.inner_text('#recado'),w
        pg.click('#proxima')
    print('palavras',len(vistos)); d=pg.inner_text('#dica').split(': ',1)[1].rstrip('.'); w=P[d]
    for l in [l for l in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' if l not in norm(w)][:6]: pg.click('#t'+l)
    pg.wait_for_timeout(1400); pg.screenshot(path='/tmp/t/p3.png'); pg.click('#proxima'); print(pg.inner_text('#fimTit'),pg.inner_text('#fimInfo'))
    # claro e computador
    for k in('quiz','foguete','palavra'):
        pg=pag(1280,760,'light'); pg.goto(U+k+'/'); pg.click('#comecar'); pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/t/c-{k}.png')
    pg=pag(390,844); pg.goto(U); pg.wait_for_timeout(400); pg.screenshot(path='/tmp/t/hub.png'); print('cartoes',pg.locator('.card').count())
    # offline de verdade
    c=b.new_context(); pg=c.new_page(); pg.goto(U+'quiz/'); pg.evaluate('navigator.serviceWorker.ready.then(()=>1)'); pg.wait_for_timeout(1500); c.set_offline(True); pg.reload(); print('sem internet:',pg.inner_text('h1')); c.set_offline(False)
    pg.goto(U); pg.wait_for_function("caches.keys().then(k=>k.includes('joguinhos-hub-v29'))",timeout=60000); pg.wait_for_function("caches.open('joguinhos-hub-v29').then(c=>c.keys()).then(k=>k.length>400)",timeout=60000); print('guardados',pg.evaluate("caches.open('joguinhos-hub-v29').then(c=>c.keys()).then(k=>k.length)"))
    print('ERROS',erros); b.close()
