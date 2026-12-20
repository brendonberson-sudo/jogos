/* Extras do JogosFlip: favoritos, recentes, conquistas, desafio do dia, avatar. Tudo salvo no aparelho. */
(()=>{
const L=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const hoje=()=>new Date(Date.now()-3*3600e3).toISOString().slice(0,10);
const ontem=()=>new Date(Date.now()-27*3600e3).toISOString().slice(0,10);
const st=()=>Object.assign({played:{},wins:0,best:{},days:[],daily:{},shared:0,favs:0,scoresIn:{}},L('jf.st',{}));
const AVAT=['🐱','🐶','🦊','🐼','🐸','🦁','🐵','🐰','🐯','🦄','🐧','🐙','🐢','🦖','🐝','🦉','🚀','⭐','⚽','🎮','👻','🤖','🍕','🌈'];
function seq(days){let n=0,d=new Date(Date.now()-3*3600e3);const set=new Set(days);
  if(!set.has(d.toISOString().slice(0,10)))d=new Date(d-864e5);
  while(set.has(d.toISOString().slice(0,10))){n++;d=new Date(d-864e5)}return n}
const ACH=[
 {id:'ini',i:'🎈',n:'Primeira partida',d:'Abra seu primeiro jogo',t:s=>Object.keys(s.played).length>=1},
 {id:'exp5',i:'🧭',n:'Explorador',d:'Jogue 5 jogos diferentes',t:s=>Object.keys(s.played).length>=5},
 {id:'exp10',i:'🌍',n:'Mestre dos jogos',d:'Jogue 10 jogos diferentes',t:s=>Object.keys(s.played).length>=10},
 {id:'pts',i:'🏁',n:'Na pontuação',d:'Termine uma partida com pontos',t:s=>Object.keys(s.scoresIn).length>=1},
 {id:'pts3',i:'🎯',n:'Craque',d:'Faça pontos em 3 jogos diferentes',t:s=>Object.keys(s.scoresIn).length>=3},
 {id:'rec',i:'📈',n:'Recorde pessoal',d:'Supere seu próprio recorde',t:s=>!!s.rec},
 {id:'win1',i:'🏅',n:'Primeira vitória online',d:'Vença uma partida online',t:s=>s.wins>=1},
 {id:'win5',i:'🥇',n:'Campeão',d:'Vença 5 partidas online',t:s=>s.wins>=5},
 {id:'win20',i:'👑',n:'Lenda',d:'Vença 20 partidas online',t:s=>s.wins>=20},
 {id:'seq3',i:'🔥',n:'3 dias seguidos',d:'Jogue 3 dias seguidos',t:s=>seq(s.days)>=3},
 {id:'seq7',i:'🌟',n:'Semana completa',d:'Jogue 7 dias seguidos',t:s=>seq(s.days)>=7},
 {id:'dia1',i:'📅',n:'Desafio cumprido',d:'Complete o desafio do dia',t:s=>Object.keys(s.daily).length>=1},
 {id:'dia5',i:'🏆',n:'Desafiante',d:'Complete 5 desafios do dia',t:s=>Object.keys(s.daily).length>=5},
 {id:'fav',i:'⭐',n:'Tenho favorito',d:'Marque um jogo como favorito',t:s=>s.favs>=1},
 {id:'sh',i:'📣',n:'Chamou os amigos',d:'Compartilhe um jogo',t:s=>s.shared>=1},
 {id:'conta',i:'🔑',n:'Jogador cadastrado',d:'Crie sua conta',t:s=>!!(window.Conta&&window.Conta.user)}
];
const E=window.Extra={ACH,AVAT};
E.favs=()=>L('jf.fav',[]);
E.isFav=s=>E.favs().includes(s);
E.toggleFav=s=>{let f=E.favs();const on=!f.includes(s);f=on?[...f,s]:f.filter(x=>x!==s);S('jf.fav',f);if(on){const t=st();t.favs++;S('jf.st',t)}return on};
E.recent=()=>L('jf.recent',[]);
E.played=slug=>{const r=[slug,...E.recent().filter(x=>x!==slug)].slice(0,6);S('jf.recent',r);
  const t=st();t.played[slug]=(t.played[slug]||0)+1;const h=hoje();if(!t.days.includes(h))t.days=[...t.days,h].slice(-60);S('jf.st',t)};
E.shared=()=>{const t=st();t.shared++;S('jf.st',t)};
E.win=()=>{const t=st();t.wins++;S('jf.st',t)};
/* pontuação: devolve {estrelas, recorde} */
E.score=(slug,score,daily)=>{const t=st();const ant=t.best[slug]||0;let rec=false,novo=false;
  if(score>0){t.scoresIn[slug]=1;if(score>ant){t.best[slug]=score;if(ant>0){t.rec=1;rec=true}}}
  if(daily&&daily.slug===slug&&score>0){const h=hoje(),prev=t.daily[h]||0,est=1+(rec?1:0);if(est>prev){t.daily[h]=est;novo=true}}
  S('jf.st',t);return{rec,novo,estrelas:t.daily[hoje()]||0}};
/* conquistas */
E.earned=()=>L('jf.ach',[]);
E.check=()=>{const s=st();const ja=E.earned();const nov=ACH.filter(a=>!ja.includes(a.id)&&a.t(s));
  if(nov.length)S('jf.ach',[...ja,...nov.map(a=>a.id)]);return nov};
E.stats=()=>{const s=st();return{streak:seq(s.days),wins:s.wins,jogos:Object.keys(s.played).length,dias:Object.keys(s.daily).length}};
/* desafio do dia */
E.daily=games=>{const l=games.filter(g=>g.ranking&&g.ready);if(!l.length)return null;
  const h=hoje();let x=0;for(const c of h)x=(x*31+c.charCodeAt(0))>>>0;const g=l[x%l.length];
  return{slug:g.slug,game:g,estrelas:st().daily[h]||0,data:h}};
E.avatar=()=>L('jf.avatar','😀');
E.setAvatar=a=>S('jf.avatar',a);
})();
