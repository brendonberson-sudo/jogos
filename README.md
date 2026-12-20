# Brendon Berson Games — portal de jogos

Site estático (HTML + CSS + JS), sem servidor nem build. Funciona em qualquer hospedagem de arquivos:
Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger, etc. Basta enviar a pasta inteira.

## Estrutura
```
index.html        página do portal
style.css         visual
app.js            grade de jogos e popup
games.js          LISTA DE JOGOS (edite aqui)
covers/           imagens de capa
games/<slug>/     um jogo por pasta (cada um com seu index.html)
```

## Como adicionar um jogo
1. Crie a pasta `games/nome-do-jogo/` e coloque nela o `index.html` do jogo (e os arquivos extras, se houver).
2. Em `games.js`, adicione um item (ou mude `"ready": false` para `true`):
   - `slug`: nome da pasta · `title`, `tag` (categoria), `desc` · `emoji` e `colors` (capa gerada) ou `cover` (imagem em `covers/`)
   - `aspect`: `"9/16"` (jogo vertical, de celular), `"16/9"` (horizontal) ou `"auto"` (janela grande)
3. Envie de novo para a hospedagem.

Jogos que já estão no portal: **Corre, Andrew!** (pronto). **Xadrez de Guerra**, **Ferro & Força** e **Escolinha da Matemática**
aparecem como “Em breve”: coloque o `index.html` de cada um na pasta correspondente e troque `ready` para `true`.

## Detalhes
- O jogo abre em um popup (tela cheia no celular). Botões: reiniciar, tela cheia e fechar. `Esc` e o botão voltar do celular também fecham.
- Cada jogo tem link direto: `seusite.com/#jogo=corre-andrew`.
- O progresso dos jogos fica salvo no navegador de quem joga (localStorage).
- Para testar no computador com servidor local: `python3 -m http.server` dentro da pasta e abra `http://localhost:8000`.
- Em hospedagem com HTTPS, o controle por inclinação e a vibração do celular funcionam normalmente.
