/* Lista de jogos do portal. Para adicionar um jogo: crie a pasta games/<slug>/ com o index.html do jogo,
   adicione um item aqui e marque "ready": true. */
window.GAMES = [
  {
    "slug": "corre-andrew",
    "title": "Corre, Andrew!",
    "tag": "Ação",
    "desc": "Corrida infinita em 3D: pegue moedas e poderes, desvie de barreiras e buracos, enfrente o chefão e visite a Lua.",
    "cover": "covers/corre-andrew.jpg",
    "emoji": "🏃",
    "colors": [
      "#ff9a3c",
      "#ff3d77"
    ],
    "aspect": "9/16",
    "ready": true,
    "handshake": true,
    "unit": "m",
    "v": "20261221p",
    "ranking": true,
    "featured": true
  },
  {
    "slug": "xadrez-magico",
    "wins": true,
    "cover": "covers/xadrez-magico.jpg",
    "title": "Xadrez Mágico",
    "tag": "Estratégia",
    "desc": "Xadrez 3D divertido: cada captura vira uma brincadeira com bolhas, estrelas e confete!",
    "emoji": "♟️",
    "colors": [
      "#5b6cff",
      "#1d2250"
    ],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "nico-esquilo",
    "ranking": true,
    "unit": "pts",
    "cover": "covers/nico-esquilo.jpg",
    "title": "Nico, o Esquilo",
    "tag": "Aventura",
    "desc": "Plataforma de aventura: corra, pule e gire o rabo como hélice para planar! Junte bolotas e as letras B-O-L-O-T-A em 3 mundos.",
    "emoji": "🐿️",
    "colors": ["#6fc8ff", "#2f7a43"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "bolhao",
    "ranking": true,
    "unit": " pts",
    "cover": "covers/bolhao.jpg",
    "title": "Bolhão",
    "tag": "Ação",
    "desc": "Coma bolinhas para crescer e engula as bolhas menores, mas fuja das maiores! Divida a bolha para pegar os rivais.",
    "emoji": "🫧",
    "colors": ["#3fa9ff", "#12365e"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "quiz-relampago",
    "ranking": true,
    "unit": "pts",
    "cover": "covers/quiz-relampago.jpg",
    "title": "Quiz Relâmpago",
    "tag": "Quiz",
    "desc": "60 segundos para acertar o máximo de perguntas! Quanto mais rápido, mais pontos, e os combos valem muito.",
    "emoji": "⚡",
    "colors": ["#ffb020", "#7a1fa8"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "corrida-de-reflexos",
    "ranking": true,
    "unit": "pts",
    "cover": "covers/corrida-de-reflexos.jpg",
    "title": "Corrida de Reflexos",
    "tag": "Ação",
    "desc": "Toque quando a tela ficar verde e seja mais rápido que o robô Raio! São 5 rodadas.",
    "emoji": "🚦",
    "colors": ["#1f9d4a", "#0e2a47"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "cabo-de-guerra",
    "cover": "covers/cabo-de-guerra.jpg",
    "title": "Cabo de Guerra",
    "tag": "Ação",
    "desc": "Toque o mais rápido que puder e puxe a corda! Jogue contra o computador ou com um amigo no mesmo aparelho.",
    "emoji": "🪢",
    "colors": ["#3c82ff", "#2a8f3a"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "ligue-4",
    "wins": true,
    "cover": "covers/ligue-4.jpg",
    "title": "Ligue 4",
    "tag": "Estratégia",
    "desc": "Ligue 4 peças em linha antes do adversário! Jogue contra o computador, com um amigo ou online.",
    "emoji": "🔴",
    "colors": ["#2e63d6", "#1a2260"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "jogo-da-velha",
    "wins": true,
    "cover": "covers/jogo-da-velha.jpg",
    "title": "Velha Fantasma",
    "tag": "Estratégia",
    "desc": "O jogo da velha que nunca empata: só 3 peças por vez, e a mais antiga vira fantasma! Jogue contra o computador ou online.",
    "emoji": "👻",
    "colors": ["#7a4fe0", "#2a1a6b"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "damas-magicas",
    "wins": true,
    "cover": "covers/damas-magicas.jpg",
    "title": "Damas Mágicas",
    "tag": "Estratégia",
    "desc": "Damas com estrelas mágicas: termine uma captura numa ⭐ e sua peça vira dama! Contra o computador ou online.",
    "emoji": "👑",
    "colors": ["#3fa0ff", "#ff8f2e"],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "ferro-e-forca",
    "title": "Ferro & Força",
    "tag": "RPG",
    "desc": "RPG de crime em um mundo medieval: monte sua gangue e domine a cidade.",
    "emoji": "⚔️",
    "colors": [
      "#c0392b",
      "#3a1010"
    ],
    "aspect": "9/16",
    "ready": false
  },
  {
    "slug": "escolinha-da-matematica",
    "title": "Escolinha da Matemática",
    "tag": "Educativo",
    "desc": "Jogo de matemática com visual de sala de aula: 8 turmas, dos 5 anos à faculdade, com provas e boletim. Tire 6 para passar de ano!",
    "emoji": "🧮",
    "colors": [
      "#27ae60",
      "#0e4d3a"
    ],
    "aspect": "auto",
    "ready": true,
    "ranking": true,
    "unit": "pts",
    "cover": "covers/escolinha-da-matematica.jpg",
    "v": "20261221p"
  },
  {
    "slug": "tuck-pop",
    "cover": "covers/tuck-pop.jpg",
    "title": "Tuck Pop",
    "tag": "Quebra-cabeça",
    "desc": "Encaixe os blocos, complete linhas e veja tudo estourar! Modos clássico, relax, aventura e puzzle do dia.",
    "emoji": "🧩",
    "colors": [
      "#ff6b6b",
      "#ffd166"
    ],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "shooberry",
    "cover": "covers/shooberry.jpg",
    "title": "Shooberry",
    "tag": "Estratégia",
    "desc": "Cultive plantinhas amigas e espante os bichinhos do piquenique. Ninguém se machuca!",
    "emoji": "🍓",
    "colors": [
      "#ff8fab",
      "#7a1f3d"
    ],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "counter-call",
    "cover": "covers/counter-call.jpg",
    "title": "Counter Call",
    "tag": "Simulação",
    "desc": "Cuide de uma lanchonete 3D: faça os pedidos, monte a bandeja e sirva antes que a paciência acabe.",
    "emoji": "🍔",
    "colors": [
      "#ffb347",
      "#c44536"
    ],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "space-sky",
    "cover": "covers/space-sky.jpg",
    "title": "Space Sky",
    "tag": "Aventura",
    "desc": "Monte seu foguete e voe pelo sistema solar em 3D, visite planetas, conheça alienígenas e aprenda sobre o espaço. (em inglês)",
    "emoji": "🚀",
    "colors": [
      "#5b6cff",
      "#0b1030"
    ],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  },
  {
    "slug": "light-crossing",
    "cover": "covers/light-crossing.jpg",
    "title": "Light Crossing",
    "tag": "Aventura",
    "desc": "Construa uma vida aconchegante na Ilha Driftlight: faça amigos, pesque, decore sua casa e acenda o farol. (em inglês)",
    "emoji": "🏝️",
    "colors": [
      "#6ad1c4",
      "#1f5f6b"
    ],
    "aspect": "auto",
    "ready": true,
    "v": "20261221p"
  }
];
