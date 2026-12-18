cd /home/claude/fab/gincana; Q=$(python3 - <<'P'
import re
s=open('/tmp/qr/package/dist/qrcode.js',encoding='utf8').read(); i=s.index('var qrcode = function()'); s=s[i:]
s=re.sub(r'^\s*//.*\n','',s,flags=re.M); j=s.index('(function (factory)') if '(function (factory)' in s else len(s); open('/tmp/qr/q.js','w').write('/* QR Code Generator, Copyright (c) 2009 Kazuhiko Arase, licença MIT */\n'+re.sub(r'\n\s*','\n',s[:j]))
P
); cat ../perguntas.js biblia.js /tmp/qr/q.js rede.js jogo.js > game.js; wc -c game.js; node --check game.js
