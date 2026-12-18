# coloca a instalação nova em todos os jogos e no portal, com identidade própria para cada um
import glob,re,json,sys
from swnovo import VELHO,NOVO
R='/home/claude/joguinhos/'; BL=open('instalar.html',encoding='utf8').read()
rd=lambda p:open(p,encoding='utf8').read()
def w(p,s): open(p,'w',encoding='utf8').write(s)
CURTO={'cacapalavras':'Caça-Palavras','duelo':'Quiz Dupla','relogio':'Que Horas?','mapa':'Mapa Brasil'}
for p in [R+'index.html']+sorted(glob.glob(R+'*/index.html')):
    d=p[:-10]; k=d[len(R):].strip('/'); m=json.loads(rd(d+'manifest.webmanifest'))
    m['id']=f'/{k}/' if k else '/'; m['short_name']=CURTO.get(k,m['short_name']); w(d+'manifest.webmanifest',json.dumps(m,ensure_ascii=False,indent=2)+'\n')
    h=rd(p); b=BL.replace('@@NAPP@@',m['name']).replace('@@HUB@@','false' if k else 'true').rstrip('\n')
    a=r"(?:<!-- Instalar como aplicativo -->.*?)?<script>\n?\(function\(\)\{\s*(?:var wrap=document|var \$=function\(i\)).*?serviceWorker\.register.*?</script>"
    assert len(re.findall(a,h,re.S))==1,p; h=re.sub(a,lambda _:b,h,count=1,flags=re.S)
    h=re.sub(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*',lambda x:x[1]+m['short_name'],h); w(p,h)
    s=rd(d+'sw.js')
    if "req.mode === 'navigate'" not in s: assert s.count(VELHO)==1; s=s.replace(VELHO,NOVO)
    if len(sys.argv)<2: s=re.sub(r"'v(\d+)'",lambda x:f"'v{int(x[1])+1}'",s,count=1); w(d+'sw.js',s)
