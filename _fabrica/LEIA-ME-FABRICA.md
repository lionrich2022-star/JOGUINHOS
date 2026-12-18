# Fábrica dos joguinhos (guia para o Claude da outra conta)

Esta pasta guarda as peças que geram 11 jogos do portal: quiz, foguete, palavra, mapa, mercadinho,
relogio, lixo, cacapalavras, ingles2, duelo e gincana. Os outros 27 jogos são HTML feito à mão, direto na pasta de cada um.
Nos 11 jogos gerados, não edite o index.html à mão: edite as peças aqui e gere de novo.

## Como gerar
- Os scripts esperam o repositório em /home/claude/joguinhos e esta pasta em /home/claude/fab.
  Copie: `cp -r _fabrica /home/claude/fab` (ou ajuste o caminho R no começo de m2.py).
- `python3 m2.py <jogo> [<jogo> ...]` monta `<jogo>/index.html`, sw.js, manifesto e ícones (precisa de Playwright).
  Jogo novo: entra no dicionário J e no ICON de m2.py; o portal (index.html, sw.js e LEIA-ME.txt) é atualizado sozinho.
- Gincana: edite `gincana/jogo.js`, `rede.js`, `biblia.js`, `style.css` ou `corpo.html`, rode `bash gincana/junta.sh`
  (precisa de `npm pack qrcode-generator@2.0.4` extraído em /tmp/qr) e depois `python3 m2.py gincana`.
- Ao mudar arquivos, suba a versão do cache no sw.js do jogo e no sw.js do portal.

## Peças
- base.css, comum.js, comum2.js, ranking.js, narra.js e narra.css (narração com a voz do aparelho), instalar.html (botão Instalar), casca.html (modelo da página).
- perguntas.js: banco de perguntas (8 assuntos). gincana/biblia.js: mais perguntas da Bíblia e os personagens do Quem Sou Eu.
- instala_todos.py: aplica o botão Instalar e a identidade própria (id do manifesto) em todos os jogos.

## Gincana ao Vivo
- Tempo real pelo Supabase Realtime (só mensagens, nada é gravado no banco), projeto kryon-sistemas, chave pública.
  Plano gratuito: até 200 aparelhos juntos. Testado com 40 aparelhos pela internet de verdade.
- Testes locais: `node servidor-de-teste.js` (imita o Supabase na porta 8098; precisa de `npm i ws`) e `python3 testa5.py` (8 celulares + telão).
- O manual de como jogar está em gincana/corpo.html (bloco "manual").

## Publicar
O push na main nem sempre dispara a Vercel. Se não disparar, crie a publicação pelo conector da Vercel:
time team_aXS9QzszMw0wYpa7Yuc3bJJ7, projeto prj_Z4uJENp64ELYEDjkmLaomyEyN0o2,
gitSource {type: github, repoId 1471864481, ref main, sha do commit}, target production.
Site: https://jogos.kryonsystems.com.br

## Jogos ao vivo (mesmo motor da Gincana)
- gincana, turma (Desafio da Turma), matematica (Matemática Relâmpago), relampago (Bíblia Relâmpago), livros (Livros da Bíblia) e numeros (Números da Bíblia).
- O motor é um só: gincana/jogo.js (+ rede.js). Cada jogo muda só o objeto PAC (canal, assuntos, brincadeiras, textos), em pacotes/fazer.py.
- Conteúdo: pacotes/igreja.js (Verdadeiro ou Falso bíblico, números da Bíblia e gerador dos 66 livros), pacotes/escola.js (perguntas da escola, Quem Sou Eu da escola), pacotes/mat.js (gerador de matemática).
- Para mudar: edite, rode `python3 pacotes/fazer.py` e depois `python3 m2.py gincana turma matematica relampago livros numeros`.
- Teste: `node servidor-de-teste.js` e `python3 testa6.py` (joga todas as brincadeiras dos 6 jogos com 4 celulares).
