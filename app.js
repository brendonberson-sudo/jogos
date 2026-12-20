(()=>{
const $=id=>document.getElementById(id);
let GAMES=[],cat='Todos',term='',cur=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const grad=g=>`linear-gradient(135deg,${g.colors[0]},${g.colors[1]})`;
const url=g=>`games/${g.slug}/index.html`;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3200)}
function hero(){
  const g=GAMES.find(x=>x.featured&&x.ready)||GAMES.find(x=>x.ready);const h=$('hero');
  if(!g){h.hidden=true;return}
  h.hidden=false;
  h.innerHTML=`<div class="bg" style="background-image:${g.cover?`url(${g.cover})`:grad(g)}"></div><div class="in"><span class="kick">EM DESTAQUE</span><h1>${esc(g.title)}</h1><p>${esc(g.desc)}</p><button class="play" data-open="${g.slug}">▶ Jogar agora</button></div>`;
}
function chips(){
  const cats=['Todos',...new Set(GAMES.map(g=>g.tag))];
  $('chips').innerHTML=cats.map(c=>`<button class="chip ${c===cat?'on':''}" role="tab" aria-selected="${c===cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}
function grid(){
  const l=GAMES.filter(g=>(cat==='Todos'||g.tag===cat)&&(g.title+' '+g.desc+' '+g.tag).toLowerCase().includes(term));
  $('empty').hidden=l.length>0;
  $('grid').innerHTML=l.map(g=>`<button class="card ${g.ready?'':'soon'}" data-open="${g.slug}" aria-label="${g.ready?'Jogar ':''}${esc(g.title)}${g.ready?'':' (em breve)'}">
    ${g.ready?'':'<span class="ribbon">EM BREVE</span>'}
    <div class="cov" style="background-image:${g.cover?`url(${g.cover})`:grad(g)}">${g.cover?'':`<span class="em">${g.emoji}</span>`}<span class="tag">${esc(g.tag)}</span><span class="pl">▶</span></div>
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
  cur=g;$('mTitle').textContent=g.title;$('mIcon').textContent=g.emoji;
  const f=$('mFrame');f.querySelector('iframe')?.remove();$('spin').classList.remove('off');
  const fr=document.createElement('iframe');fr.title=g.title;fr.allow='autoplay; fullscreen; accelerometer; gyroscope; vibrate; gamepad';fr.allowFullscreen=true;
  f.querySelector('.fail')?.remove();clearTimeout(open.t1);clearTimeout(open.t2);
  fr.addEventListener('load',()=>{if(g.handshake){open.t2=setTimeout(()=>{if(!$('modal').hidden&&cur===g)fail(g)},12000)}else open.t1=setTimeout(()=>$('spin').classList.add('off'),600)});
  $('mTab').href=url(g);fr.src=url(g);f.appendChild(fr);
  size(g);$('modal').hidden=false;document.body.classList.add('lock');
  if(push)history.pushState({g:slug},'','#jogo='+slug);
  setTimeout(()=>fr.focus(),50);
}
addEventListener('message',e=>{if(e.data==='game-ready'&&cur){clearTimeout(open.t2);$('spin').classList.add('off')}});
function fail(g){
  const d=document.createElement('div');d.className='fail';
  d.innerHTML=`<b style="font-size:20px">O jogo demorou para responder</b><p>Seu navegador pode estar bloqueando os gráficos 3D dentro do popup. Tente abrir o jogo em uma aba própria. No Brave, desative os Shields (ícone do leão) para este site.</p><a href="${url(g)}" target="_blank" rel="noopener">Abrir em nova aba</a>`;
  $('mFrame').appendChild(d);
}
function close(back=true){
  if($('modal').hidden)return;
  $('modal').hidden=true;document.body.classList.remove('lock');$('mFrame').querySelector('iframe')?.remove();cur=null;
  if(back&&location.hash.startsWith('#jogo='))history.back();
}
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]');if(o){open(o.dataset.open);return}
  const c=e.target.closest('[data-cat]');if(c){cat=c.dataset.cat;chips();grid()}
});
$('q').addEventListener('input',e=>{term=e.target.value.trim().toLowerCase();grid()});
$('mClose').onclick=()=>close();$('mBack').onclick=()=>close();
$('mReload').onclick=()=>{const f=$('mFrame').querySelector('iframe');if(f){$('spin').classList.remove('off');f.src=f.src}};
$('mFull').onclick=()=>{const f=$('mFrame').querySelector('iframe');if(!f)return;(f.requestFullscreen||f.webkitRequestFullscreen||(()=>toast('Tela cheia não disponível neste aparelho')) ).call(f)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden&&!document.fullscreenElement)close()});
addEventListener('popstate',()=>{if(!$('modal').hidden)close(false);else if(location.hash.startsWith('#jogo='))open(location.hash.slice(6),false)});
addEventListener('resize',()=>{if(cur&&!$('modal').hidden)size(cur)});
GAMES=window.GAMES||[];hero();chips();grid();
if(location.hash.startsWith('#jogo='))open(location.hash.slice(6),false);
})();
