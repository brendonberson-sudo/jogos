(()=>{
const URL_='https://kjwoxdzdohjkljjpyqgv.supabase.co',KEY='sb_publishable_bir7KV5ZHCmI_vgAK4q-wg_R1oGGjgQ';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let ch=null,total=null,per={},top=[],topOk=null,last={};
const games=()=>window.GAMES||[];
const find=s=>games().find(g=>g.slug===s);
function view(){
  const el=$('side');if(!el)return;
  const on=total==null?'<span class="sv">—</span>':`<span class="sv">${total}</span>`;
  const txt=total==null?'Conectando…':(total===1?'pessoa online agora':'pessoas online agora');
  const now=Object.entries(per).filter(([s,n])=>n>0&&find(s)).sort((a,b)=>b[1]-a[1]).slice(0,3);
  let h=`<div class="sbox on"><div class="sdot"></div><div><div class="sbig">${on}</div><div class="sm">${txt}</div></div></div>`;
  if(now.length)h+=`<div class="sbox"><h3>🎮 Jogando agora</h3><ul class="sl">${now.map(([s,n])=>{const g=find(s);return `<li><button data-open="${esc(s)}"><span class="se">${esc(g.emoji)}</span><span class="st">${esc(g.title)}</span><b>${n}</b></button></li>`}).join('')}</ul></div>`;
  h+=`<div class="sbox"><h3>🔥 Mais jogados</h3>`;
  if(top.length)h+=`<ol class="sl rk">${top.map((t,i)=>{const g=find(t.slug);return `<li><button data-open="${esc(t.slug)}"><span class="sn">${i+1}</span><span class="se">${esc(g.emoji)}</span><span class="st">${esc(g.title)}</span><small>${t.total}</small></button></li>`}).join('')}</ol>`;
  else h+=`<p class="smut">${topOk===false?'Em breve por aqui!':'Os jogos mais jogados aparecem aqui quando a galera começar a jogar!'}</p>`;
  h+='</div>';
  el.innerHTML=h;
}
async function loadTop(){
  try{
    const r=await fetch(`${URL_}/rest/v1/jogadas?select=slug,total&order=total.desc&limit=12`,{headers:{apikey:KEY,Authorization:'Bearer '+KEY}});
    if(!r.ok)throw 0;const d=await r.json();
    top=d.filter(t=>{const g=find(t.slug);return g&&g.ready}).slice(0,5);topOk=true;
  }catch{topOk=false}
  view();
}
async function online(){
  try{
    const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
    const sb=createClient(URL_,KEY,{auth:{persistSession:false,autoRefreshToken:false}});
    const key=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2));
    ch=sb.channel('jf-online',{config:{presence:{key}}});
    ch.on('presence',{event:'sync'},()=>{
      const st=ch.presenceState();total=Object.keys(st).length;per={};
      for(const k in st){const g=st[k][0]&&st[k][0].g;if(g)per[g]=(per[g]||0)+1}
      view();
    });
    ch.subscribe(s=>{if(s==='SUBSCRIBED')ch.track({g:window.__cur||null})});
  }catch{total=null;view()}
}
window.Side={
  opened(slug){
    window.__cur=slug;try{ch&&ch.track({g:slug})}catch{}
    const n=Date.now();if(last[slug]&&n-last[slug]<30000)return;last[slug]=n;
    fetch(`${URL_}/rest/v1/rpc/registrar_jogada`,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify({p_slug:slug}),keepalive:true}).then(()=>setTimeout(loadTop,1500)).catch(()=>{});
  },
  closed(){window.__cur=null;try{ch&&ch.track({g:null})}catch{}}
};
view();loadTop();setInterval(loadTop,90000);
if('requestIdleCallback' in window)requestIdleCallback(online,{timeout:2500});else setTimeout(online,800);
})();
