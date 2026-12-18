from playwright.sync_api import sync_playwright
import re
U='http://127.0.0.1:8099/'
VOZ="""(()=>{window.ditos=[];window.modo=window.modo||'ok';class U{constructor(t){this.text=t}};window.SpeechSynthesisUtterance=U;let fila=[],cur=null;
const vs=window.VZ||[{lang:'pt-PT',name:'Helia',localService:true},{lang:'pt-BR',name:'Maria',localService:true},{lang:'pt-BR',name:'Microsoft Francisca Online (Natural)',localService:false},{lang:'en-GB',name:'a',localService:true},{lang:'en-US',name:'Microsoft Ana Online (Natural)',localService:false},{lang:'en-US',name:'Zira',localService:true}];
const s={get speaking(){return !!cur},get pending(){return fila.length>0},getVoices:()=>vs,cancel(){const c=cur;cur=null;fila=[];if(c&&c.onerror)setTimeout(()=>c.onerror({error:'canceled'}),0)},
speak(u){cur=u;if(window.MUDA){ditos.push(['muda',u.voice&&u.voice.name]);setTimeout(()=>{cur=null;u.onend&&u.onend()},0);return}if(window.FALHA&&u.voice&&!u.voice.localService){setTimeout(()=>{cur=null;u.onerror({error:'network'})},10);return}ditos.push([u.lang,u.voice&&u.voice.name,u.text]);setTimeout(()=>{if(cur!==u)return;u.onstart&&u.onstart();setTimeout(()=>{if(cur!==u)return;cur=null;u.onend&&u.onend()},window.DUR||60)},5)}};
Object.defineProperty(window,'speechSynthesis',{value:s})})()"""
WIN='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
AND='Mozilla/5.0 (Linux; Android 14; SM-A15) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'
with sync_playwright() as p:
    b=p.chromium.launch(); erros=[]
    def pag(w=360,h=640,ua=AND,antes='',voz=True,tema=None):
        c=b.new_context(viewport=dict(width=w,height=h),service_workers='block',user_agent=ua,has_touch=ua==AND,is_mobile=ua==AND); pg=c.new_page(); pg.set_default_timeout(6000)
        pg.on('pageerror',lambda e:erros.append(str(e)))
        pg.add_init_script(antes+';'+(VOZ if voz else '')+(f";localStorage.setItem('hub-theme','{tema}')" if tema else '')); return pg
    D=lambda pg:pg.evaluate('ditos.splice(0)')
    T=lambda pg,ms=900:(pg.wait_for_timeout(ms),D(pg))[1]
    G=['quiz','foguete','palavra','mapa','mercadinho','relogio','lixo','cacapalavras','ingles2','duelo']
    for g in G:
        pg=pag(); pg.goto(U+g+'/'); assert pg.locator('#cartaoEdge').count()==0; pg.click('#ouvirJogo'); d=T(pg,1500); print('\n##',g,'instruções',len(d),'|',' '.join(x[2] for x in d)[:150]); assert all(x[1]=='Microsoft Francisca Online (Natural)' for x in d)
        pg.wait_for_function("document.getElementById('ouvirJogo').textContent.includes('Ouvir')")
        if g=='relogio': pg.click('[data-v=montar]')
        if g=='mapa': pg.click('[data-v=sigla]')
        if g=='mercadinho': pg.click('[data-v=troco]')
        pg.click('#comecar'); print('  início:',[x[2] for x in T(pg)])
        if g in('quiz','mapa'): pg.locator('.resp').first.click()
        if g=='relogio': pg.click('#pronto')
        if g=='mercadinho':
            for _ in 1,2: pg.locator('#carteira .din').first.click(); pg.click('#pronto') 
        if g=='foguete': pg.locator('.num').first.click()
        if g=='lixo': pg.locator('.lx').first.click()
        if g=='ingles2': pg.locator('.fig').first.click()
        if g=='duelo': pg.click('#pular')
        if g=='palavra':
            for l in 'AEIOUBCDFGHJKLMNPQRSTVXZ':
                if pg.is_hidden('#teclado'): break
                if pg.is_enabled('#t'+l): pg.click('#t'+l)
            
        print('  resposta:',[x[2] if x[0]=='pt-BR' else x for x in T(pg,1500)])
        pg.click('#vozD' if g=='duelo' else '#narraBtn'); D(pg); 
        if pg.is_visible('#proxima') if pg.locator('#proxima').count() else False: pg.click('#proxima'); d=T(pg); assert g=='ingles2' or not d,(g,d)
        pg.reload(); assert 'desl' in pg.get_attribute('#narraBtn','class')
        pg=pag(320,568,tema='light'); pg.goto(U+g+'/'); pg.wait_for_timeout(150); o=pg.evaluate('document.documentElement.scrollWidth-innerWidth'); pg.screenshot(path=f'/tmp/t/n-{g}.png'); assert o==0,(g,o)
    # quiz: relógio espera a leitura; final lido
    pg=pag(antes='window.DUR=700'); pg.goto(U+'quiz/'); pg.click('#comecar'); pg.wait_for_timeout(2000); a=pg.evaluate("document.getElementById('barraI').style.transform"); print('\nbarra parada lendo:',a); assert a=='scaleX(1)'
    pg=pag(antes='window.DUR=5'); pg.goto(U+'relogio/'); pg.click('#comecar')
    for i in range(10): pg.locator('.resp').first.click(); pg.click('#proxima')
    D(pg); print('final:',[x[2] for x in T(pg,1500)])
    # internet falhou: usa a voz local
    pg=pag(antes='window.FALHA=1'); pg.goto(U+'mapa/'); pg.click('#comecar'); print('sem a voz da internet:',T(pg))
    pg=pag(antes="window.VZ=[{lang:'en-US',name:'z',localService:true}]"); pg.goto(U+'mapa/'); pg.click('#ouvirJogo'); print('sem português:',pg.inner_text('#recadoVoz'),T(pg))
    pg=pag(antes='window.MUDA=1'); pg.goto(U+'mapa/'); pg.click('#comecar'); print('muda:',T(pg),pg.inner_text('#recadoVoz')); pg.screenshot(path='/tmp/t/muda.png'); pg.click('#ufMG path'); assert not T(pg,700); pg.evaluate('MUDA=0'); pg.click('#narraBtn'); pg.click('#narraBtn'); print('voltou:',T(pg))
    pg=pag(antes='window.MUDA=1'); pg.goto(U+'ingles2/'); pg.click('#comecar'); pg.wait_for_timeout(300); print('inglês mudo:',pg.inner_text('#palavra'))
    # Edge
    for nome,ua in(('Chrome Windows',WIN),('Edge',WIN+' Edg/143.0.0.0'),('Mac',WIN.replace('Windows NT 10.0; Win64; x64','Macintosh; Intel Mac OS X 10_15_7'))):
        pg=pag(1280,800,ua); pg.goto(U+'mapa/'); n=pg.locator('#cartaoEdge').count(); print(nome,'cartão',n,pg.locator('#edgeAbrir').get_attribute('href') if pg.locator('#edgeAbrir').count() else '-')
        if n:
            pg.screenshot(path='/tmp/t/edge-'+nome[:3]+'.png')
            pg.click('#edgeFechar'); pg.goto(U+'lixo/'); assert pg.locator('#cartaoEdge').count()==0
    print('ERROS',erros)
