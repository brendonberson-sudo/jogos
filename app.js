(()=>{
const $=id=>document.getElementById(id);
let GAMES=[],cat='Todos',term='',cur=null,ready=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const grad=g=>`linear-gradient(135deg,${g.colors[0]},${g.colors[1]})`;
const url=g=>`games/${g.slug}/index.html?v=${g.v||1}`;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3200)}
function hero(){
  const g=GAMES.find(x=>x.featured&&x.ready)||GAMES.find(x=>x.ready);const h=$('hero');
  if(!g){h.hidden=true;return}
  h.hidden=false;
  h.innerHTML=`<div class="bg" style="background-image:${g.cover?`url(${g.cover})`:grad(g)}"></div><div class="in"><span class="kick">EM DESTAQUE</span><h1>${esc(g.title)}</h1><p>${esc(g.desc)}</p><button class="play" data-open="${g.slug}">▶ Jogar agora</button></div>`;
}
function chips(){
  const cats=['Todos',...(window.Extra&&Extra.favs().length?['⭐ Favoritos']:[]),...new Set(GAMES.map(g=>g.tag))];
  $('chips').innerHTML=cats.map(c=>`<button class="chip ${c===cat?'on':''}" role="tab" aria-selected="${c===cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}
function grid(){
  const l=GAMES.filter(g=>(cat==='Todos'||(cat==='⭐ Favoritos'?Extra.isFav(g.slug):g.tag===cat))&&(g.title+' '+g.desc+' '+g.tag).toLowerCase().includes(term));
  $('empty').hidden=l.length>0;
  $('grid').innerHTML=l.map(g=>`<button class="card ${g.ready?'':'soon'}" data-open="${g.slug}" aria-label="${g.ready?'Jogar ':''}${esc(g.title)}${g.ready?'':' (em breve)'}">
    ${g.ready?'':'<span class="ribbon">EM BREVE</span>'}
    <div class="cov" style="background-image:${g.cover?`url(${g.cover})`:grad(g)}">${g.cover?'':`<span class="em">${g.emoji}</span>`}${g.ready&&window.Extra?`<span class="fav ${Extra.isFav(g.slug)?'on':''}" data-fav="${g.slug}" role="button" aria-label="Favorito">${Extra.isFav(g.slug)?'★':'☆'}</span>`:''}<span class="tag">${esc(g.tag)}</span><span class="pl">▶</span></div>
    <div class="info"><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p></div></button>`).join('');
}
/* ---------- popup ---------- */
function size(g){
  const box=$('mBox');box.style.width=box.style.height='';
  if(innerWidth<=640)return;
  const vh=innerHeight*.94-52,vw=innerWidth*.96;let w,h;
  if(g.aspect&&g.aspect!=='auto'){const[x,y]=g.aspect.split('/').map(Number),r=x/y;h=Math.min(vh,980);w=h*r;if(w>vw){w=vw;h=w/r}}
  else{w=Math.min(vw,1180);h=Math.min(vh,w*.62)}
  box.style.width=Math.round(w)+'px';box.style.height=Math.round(h+52)+'px';
}
function open(slug,push=true){
  const g=GAMES.find(x=>x.slug===slug);if(!g)return;
  if(!g.ready){toast(`“${g.title}” chega em breve!`);return}
  cur=g;ready=false;$('mTitle').textContent=g.title;$('mIcon').textContent=g.emoji;
  const f=$('mFrame');f.querySelector('iframe')?.remove();$('spin').classList.remove('off');
  const fr=document.createElement('iframe');fr.title=g.title;fr.allow='autoplay; fullscreen; accelerometer; gyroscope; vibrate; gamepad';fr.allowFullscreen=true;
  f.querySelector('.fail')?.remove();clearTimeout(open.t1);clearTimeout(open.t2);
  fr.addEventListener('load',()=>{if(ready){$('spin').classList.add('off')}else if(g.handshake){open.t2=setTimeout(()=>{if(!$('modal').hidden&&cur===g&&!ready)fail(g)},12000)}else open.t1=setTimeout(()=>$('spin').classList.add('off'),600)});
  $('mTab').href=url(g);fr.src=url(g);f.appendChild(fr);
  size(g);$('modal').hidden=false;document.body.classList.add('lock');
  if(push)history.pushState({g:slug},'','#jogo='+slug);
  setTimeout(()=>fr.focus(),50);
  window.Side&&Side.opened(slug);
  if(window.Extra){Extra.played(slug);ach();home()}
}
addEventListener('message',e=>{
  if(e.data==='game-ready'&&cur){ready=true;clearTimeout(open.t2);$('spin').classList.add('off');$('mFrame').querySelector('.fail')?.remove();return}
  const d=e.data,fr=$('mFrame').querySelector('iframe');
  if(d&&d.type==='vitoria'&&d.resultado==='v'&&cur&&fr&&e.source===fr.contentWindow&&d.game===cur.slug&&window.Extra){Extra.win();ach()}
  if(d&&d.type==='vitoria'&&cur&&fr&&e.source===fr.contentWindow&&d.game===cur.slug&&cur.wins&&C.user&&/^[a-z0-9]{6,12}$/.test(d.partida)&&(d.resultado==='v'||d.resultado==='d'))C.vitoria(d.game,d.partida,d.resultado).then(()=>d.resultado==='v'&&toast('🏅 Vitória registrada no ranking!')).catch(()=>{});
  if(d&&d.type==='score'&&cur&&fr&&e.source===fr.contentWindow&&d.game===cur.slug){const sc=Math.floor(+d.score||0);if(window.Extra&&sc>0){const r=Extra.score(cur.slug,sc,Extra.daily(GAMES));if(r.novo)toast('📅 Desafio do dia cumprido! '+'⭐'.repeat(r.estrelas));else if(r.rec)toast('📈 Novo recorde pessoal!');ach();home()}onScore(cur,sc)}
});
function fail(g){
  const d=document.createElement('div');d.className='fail';
  d.innerHTML=`<b style="font-size:20px">O jogo demorou para responder</b><p>Seu navegador pode estar bloqueando os gráficos 3D dentro do popup. Tente abrir o jogo em uma aba própria. No Brave, desative os Shields (ícone do leão) para este site.</p><a href="${url(g)}" target="_blank" rel="noopener">Abrir em nova aba</a>`;
  $('mFrame').appendChild(d);
}
function close(back=true){
  if($('modal').hidden)return;
  $('modal').hidden=true;document.body.classList.remove('lock');$('mFrame').querySelector('iframe')?.remove();cur=null;hideHint();window.Side&&Side.closed();
  if(back&&location.hash.startsWith('#jogo='))history.back();
}
document.addEventListener('click',e=>{
  const fv=e.target.closest('[data-fav]');if(fv){e.stopPropagation();const on=Extra.toggleFav(fv.dataset.fav);toast(on?'⭐ Adicionado aos favoritos':'Removido dos favoritos');if(!on&&cat==='⭐ Favoritos'&&!Extra.favs().length)cat='Todos';chips();grid();ach();return}
  const o=e.target.closest('[data-open]');if(o){open(o.dataset.open);return}
  const c=e.target.closest('[data-cat]');if(c){cat=c.dataset.cat;chips();grid()}
});
$('q').addEventListener('input',e=>{term=e.target.value.trim().toLowerCase();grid()});
$('mClose').onclick=()=>close();$('mBack').onclick=()=>close();
$('mReload').onclick=()=>{const f=$('mFrame').querySelector('iframe');if(f){$('spin').classList.remove('off');f.src=f.src}};
$('mFull').onclick=()=>{const f=$('mFrame').querySelector('iframe');if(!f)return;(f.requestFullscreen||f.webkitRequestFullscreen||(()=>toast('Tela cheia não disponível neste aparelho')) ).call(f)};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;for(const id of['auth','rank','perf'])if(!$(id).hidden){hide(id);return}if(!$('modal').hidden&&!document.fullscreenElement)close()});
addEventListener('popstate',()=>{if(!$('modal').hidden)close(false);else if(location.hash.startsWith('#jogo='))open(location.hash.slice(6),false)});
addEventListener('resize',()=>{if(cur&&!$('modal').hidden)size(cur)});

/* ---------- conta e ranking ---------- */
const C=window.Conta||{user:null,onChange(){},top:async()=>{throw 0},myRank:async()=>null,submit:async()=>null,logout(){},signup:async()=>{throw new Error('Recarregue a página (Ctrl+F5).')},login:async()=>{throw new Error('Recarregue a página (Ctrl+F5).')},del:async()=>{}};let mode='login';
const show=id=>{$(id).hidden=false};const hide=id=>{$(id).hidden=true};
const medal=n=>n===1?'🥇':n===2?'🥈':n===3?'🥉':n;
const fmt=n=>Number(n).toLocaleString('pt-BR');
const unit=g=>g&&g.unit?' '+g.unit:' pontos';
function paintAcc(){
  const u=C.user,b=$('bAcc');
  $('accT').textContent=u?(window.Extra?Extra.avatar():'😀')+' '+u.nick:'Entrar';b.classList.toggle('in',!!u);b.setAttribute('aria-label',u?'Minha conta':'Entrar');
}
function authView(){
  const u=C.user;$('aOut').hidden=!!u;$('aIn').hidden=!u;
  if(u){$('aHi').textContent='Olá, '+u.nick+'! 👋';$('aSub').textContent='Você está conectado. Suas pontuações entram no ranking automaticamente.'}
}
function setMode(m){
  mode=m;$('tLogin').classList.toggle('on',m==='login');$('tSign').classList.toggle('on',m==='sign');
  $('aInfo').hidden=m!=='sign';$('aGo').textContent=m==='sign'?'Criar conta':'Entrar';$('aTitle').textContent=m==='sign'?'Criar conta':'Entrar';
  $('aPass').autocomplete=m==='sign'?'new-password':'current-password';$('aErr').textContent='';
}
function openAuth(m){setMode(m||'login');authView();show('auth');if(!C.user)setTimeout(()=>$('aNick').focus(),60)}
$('bAcc').onclick=()=>openAuth('login');
$('tLogin').onclick=()=>setMode('login');$('tSign').onclick=()=>setMode('sign');
$('aEye').onclick=()=>{const p=$('aPass');p.type=p.type==='password'?'text':'password'};
$('aForm').onsubmit=async e=>{
  e.preventDefault();const n=$('aNick').value.trim(),p=$('aPass').value,er=$('aErr'),b=$('aGo');er.textContent='';
  if(mode==='sign'&&!$('aOk').checked){er.textContent='Peça para um adulto responsável ler e marque a caixinha.';return}
  b.disabled=true;const t=b.textContent;b.textContent='Aguarde…';
  try{mode==='sign'?await C.signup(n,p):await C.login(n,p);$('aPass').value='';hide('auth');toast(mode==='sign'?'Conta criada! Bem-vindo, '+C.user.nick+' 🎉':'Bem-vindo de volta, '+C.user.nick+'!');if(cur)hideHint()}
  catch(x){er.textContent=x.message}
  finally{b.disabled=false;b.textContent=t}
};
$('aOutBtn').onclick=()=>{C.logout();hide('auth');toast('Você saiu da conta.')};
$('aDel').onclick=async()=>{
  if(!confirm('Excluir sua conta e todas as suas pontuações do ranking? Isso não pode ser desfeito.'))return;
  try{await C.del();hide('auth');toast('Conta excluída.')}catch(e){toast('Não deu para excluir agora. Tente de novo.')}
};
$('aRankBtn').onclick=()=>{hide('auth');openRank(cur&&cur.slug)};
C.onChange(()=>{paintAcc();authView()});paintAcc();
document.addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(x)hide(x.dataset.x)});
/* ranking */
let rg=null,wk=0;
function openRank(slug){
  const l=GAMES.filter(g=>(g.ranking||g.wins)&&g.ready);if(!l.length){toast('O ranking chega em breve!');return}
  rg=(l.find(g=>g.slug===slug)||l[0]).slug;
  $('rTabs').innerHTML=l.map(g=>`<button class="chip ${g.slug===rg?'on':''}" data-rg="${g.slug}">${esc(g.emoji)} ${esc(g.title)}</button>`).join('');
  $('rSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.wk===wk));show('rank');loadRank();
}
document.addEventListener('click',e=>{const w=e.target.closest('[data-wk]');if(w){wk=+w.dataset.wk;$('rSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===w));loadRank();return}const t=e.target.closest('[data-rg]');if(t){rg=t.dataset.rg;$('rTabs').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===t));loadRank()}});
async function loadRank(){
  const g=GAMES.find(x=>x.slug===rg),L=$('rList'),M=$('rMsg'),me=$('rMe'),mine=rg;
  L.innerHTML='';M.textContent='Carregando…';me.hidden=true;
  let rows;try{rows=await C.topX(rg,20,!!g.wins,!!wk)}catch(e){if(mine===rg)M.textContent=wk?'O ranking da semana chega em breve!':'Não deu para carregar o ranking agora.';return}
  if(mine!==rg)return;
  const u=C.user;let av={};try{(await C.avatares(rows.map(r=>r.nick))||[]).forEach(a=>av[a.nick]=a.avatar)}catch(e){}
  if(mine!==rg)return;
  L.innerHTML=rows.map(r=>`<li class="${u&&r.nick===u.nick?'mine':''}"><span class="n">${medal(+r.rank)}</span><span class="nm">${av[r.nick]?av[r.nick]+' ':''}${esc(r.nick)}</span><span class="sc">${fmt(r.best)}${esc(g.wins?(+r.best===1?' vitória':' vitórias'):unit(g))}</span></li>`).join('');
  M.textContent=rows.length?(u?'':'Crie uma conta para aparecer aqui!'):'Ninguém no ranking ainda. Seja o primeiro!';
  if(u){try{const m=await C.myX(rg,!!g.wins,!!wk);if(mine===rg&&m){me.hidden=false;me.textContent=`Você: ${m.rank}º lugar · ${fmt(m.best)}${g.wins?' vit.':unit(g)}`}else if(mine===rg){me.hidden=false;me.textContent=g.wins?'Vença uma partida online para entrar no ranking!':'Jogue para entrar no ranking!'}}catch(e){}}
}
$('bRank').onclick=()=>openRank(cur&&cur.slug);$('mRank').onclick=()=>openRank(cur&&cur.slug);
/* pontuação vinda do jogo */
function hideHint(){$('hint').hidden=true;clearTimeout(hideHint.t)}
async function onScore(g,score){
  if(!g.ranking||!(score>0))return;
  if(!C.user){
    await C.submit(g.slug,score);
    const h=$('hint');h.textContent='🏆 Crie uma conta para salvar sua pontuação!';h.hidden=false;h.onclick=()=>{hideHint();openAuth('sign')};
    clearTimeout(hideHint.t);hideHint.t=setTimeout(hideHint,9000);return;
  }
  try{const r=await C.submit(g.slug,score);if(r)toast(`🏆 Você está em ${r.rank}º lugar no ranking (${fmt(r.best)}${unit(g)})`)}
  catch(e){toast('Não deu para enviar sua pontuação. Ela será enviada depois.')}
}

/* ---------- extras: desafio, recentes, conquistas, perfil ---------- */
function ach(){if(!window.Extra)return;const n=Extra.check();n.forEach((a,i)=>setTimeout(()=>toast('🎖️ Conquista: '+a.n+'!'),i*3300))}
function home(){
  if(!window.Extra)return;
  const d=Extra.daily(GAMES),D=$('daily');
  if(d){const e=d.estrelas;D.hidden=false;D.innerHTML=`<div class="dl"><b>📅 Desafio do dia</b><p>Jogue uma partida de <b>${esc(d.game.title)}</b> até o fim. Supere seu recorde e ganhe a 2ª estrela!</p></div><div class="dr"><span class="st">${e>=1?'⭐':'☆'}${e>=2?'⭐':'☆'}</span><button class="play sm" data-open="${d.slug}">${e?'Jogar de novo':'▶ Jogar'}</button></div>`}else D.hidden=true;
  const r=Extra.recent().map(s=>GAMES.find(g=>g.slug===s)).filter(g=>g&&g.ready);
  $('recent').hidden=!r.length;
  $('rrow').innerHTML=r.map(g=>`<button class="mini" data-open="${g.slug}"><span class="mc" style="background-image:${g.cover?`url(${g.cover})`:grad(g)}"></span><span>${esc(g.title)}</span></button>`).join('');
}
function perfil(){
  const E=Extra,earned=E.earned(),s=E.stats();
  $('pBody').innerHTML=`<div class="avs"><b>Meu avatar${C.user?'':' (entre na conta para aparecer no ranking)'}</b><div class="avg">${E.AVAT.map(a=>`<button data-av="${a}" class="${a===E.avatar()?'on':''}">${a}</button>`).join('')}</div></div>
  <div class="stt"><span>🔥 ${s.streak} dia(s) seguidos</span><span>🏅 ${s.wins} vitórias online</span><span>🎮 ${s.jogos} jogos</span><span>📅 ${s.dias} desafios</span></div>
  <b>Conquistas ${earned.length}/${E.ACH.length}</b><div class="ag">${E.ACH.map(a=>`<div class="ac ${earned.includes(a.id)?'on':''}"><i>${a.i}</i><span>${esc(a.n)}</span><small>${esc(a.d)}</small></div>`).join('')}</div>`;
}
$('bPerf').onclick=()=>{ach();perfil();show('perf')};
document.addEventListener('click',e=>{const a=e.target.closest('[data-av]');if(!a)return;Extra.setAvatar(a.dataset.av);if(C.user)C.setAvatar(a.dataset.av).catch(()=>{});paintAcc();perfil()});
$('mShare').onclick=()=>{if(!cur)return;const u=location.origin+location.pathname+'#jogo='+cur.slug;const t=`Vem jogar ${cur.title} no JogosFlip! 🎮 ${u}`;
  if(window.Extra){Extra.shared();ach()}
  if(navigator.share){navigator.share({title:cur.title,text:t}).catch(()=>{})}else window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')};
GAMES=window.GAMES||[];hero();chips();grid();home();ach();
if(location.hash.startsWith('#jogo='))open(location.hash.slice(6),false);
})();
