/* Contas e ranking (Supabase). Só apelido + senha, sem e-mail. */
(()=>{
const URL_='https://kjwoxdzdohjkljjpyqgv.supabase.co',KEY='sb_publishable_bir7KV5ZHCmI_vgAK4q-wg_R1oGGjgQ',DOM='@jogos-bbg.app';
const SK='bbg.sess',PK='bbg.pend';
const subs=[];let sess=null;
try{sess=JSON.parse(localStorage.getItem(SK))}catch(e){}
function save(s){sess=s;try{s?localStorage.setItem(SK,JSON.stringify(s)):localStorage.removeItem(SK)}catch(e){}subs.forEach(f=>f(sess))}
function fromTok(j){return{access_token:j.access_token,refresh_token:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,uid:j.user.id,nick:(j.user.user_metadata||{}).nick||'?'}}
async function raw(path,{body,token,method='POST'}={}){
  const h={apikey:KEY,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
  let r;try{r=await fetch(URL_+path,{method,headers:h,body:body?JSON.stringify(body):undefined})}catch(e){throw Object.assign(new Error('Sem internet'),{net:true})}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok)throw Object.assign(new Error((j&&(j.msg||j.message||j.error_description))||'erro'),{status:r.status,code:j&&(j.error_code||j.code),data:j});
  return j;
}
async function token(){
  if(!sess)throw new Error('login');
  if(sess.exp-Date.now()>60000)return sess.access_token;
  try{const j=await raw('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:sess.refresh_token}});save(fromTok(j));return sess.access_token}
  catch(e){if(!e.net)save(null);throw e}
}
const BAD=['porra','caralho','puta','merda','bosta','buceta','foda','fdp','vsf','pqp','nazi','hitler','sexo','pinto','piroca','viado','cuzao','cuzão','racis','arromb','estupr','droga','maconha','cocaina'];
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[0431_]/g,m=>({'0':'o','4':'a','3':'e','1':'i','_':''}[m]))}
function checkNick(n){
  if(!/^[A-Za-z0-9_]{3,12}$/.test(n))return'O apelido deve ter de 3 a 12 letras ou números, sem espaços nem acentos.';
  const x=norm(n);if(BAD.some(b=>x.includes(norm(b)))||x==='cu'||x.startsWith('cu')&&x.length<=4)return'Esse apelido não pode. Escolha outro!';
  return'';
}
function msg(e,mode){
  if(e.net)return'Sem internet. Tente de novo.';
  const m=(e.message||'').toLowerCase(),c=e.code||'';
  if(c==='user_already_exists'||m.includes('already registered'))return'Esse apelido já existe. Escolha outro!';
  if(c==='invalid_credentials'||m.includes('invalid login'))return'Apelido ou senha incorretos.';
  if(c==='weak_password'||m.includes('password'))return'A senha precisa ter pelo menos 6 caracteres.';
  if(e.status===429||c==='over_request_rate_limit'||c==='over_email_send_rate_limit')return'Muitas tentativas. Espere um pouco e tente de novo.';
  if(mode==='signup')return'Não deu para criar a conta. Tente outro apelido.';
  return'Algo deu errado. Tente de novo.';
}
async function signup(nick,pw){
  const e=checkNick(nick);if(e)throw new Error(e);
  if(pw.length<6)throw new Error('A senha precisa ter pelo menos 6 caracteres.');
  let j;try{j=await raw('/auth/v1/signup',{body:{email:nick.toLowerCase()+DOM,password:pw,data:{nick}}})}catch(x){throw new Error(msg(x,'signup'))}
  if(!j.access_token)return login(nick,pw);
  save(fromTok(j));await flush();return sess;
}
async function login(nick,pw){
  if(!nick||!pw)throw new Error('Digite o apelido e a senha.');
  let j;try{j=await raw('/auth/v1/token?grant_type=password',{body:{email:nick.toLowerCase()+DOM,password:pw}})}catch(x){throw new Error(msg(x,'login'))}
  save(fromTok(j));await flush();return sess;
}
function logout(){const t=sess&&sess.access_token;save(null);if(t)raw('/auth/v1/logout',{token:t}).catch(()=>{})}
async function del(){const t=await token();await raw('/rest/v1/rpc/delete_me',{token:t,body:{}});save(null)}
function pend(){try{return JSON.parse(localStorage.getItem(PK))||{}}catch(e){return{}}}
function setPend(g,s){const p=pend();if(!(p[g]>=s)){p[g]=s;try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}}}
async function flush(){const p=pend();for(const g in p){try{await submit(g,p[g],true)}catch(e){return}}try{localStorage.removeItem(PK)}catch(e){}}
async function submit(game,score,noPend){
  score=Math.floor(score);if(!(score>0))return null;
  if(!sess){setPend(game,score);return null}
  try{const t=await token();await raw('/rest/v1/rpc/submit_score',{token:t,body:{p_game:game,p_score:score}});raw('/rest/v1/rpc/submit_score_semana',{token:t,body:{p_game:game,p_score:score}}).catch(()=>{});return await myRank(game)}
  catch(e){if(!noPend&&!e.net&&e.status!==401)return null;if(!noPend)setPend(game,score);throw e}
}
async function myRank(game){const t=await token();const r=await raw('/rest/v1/rpc/my_rank',{token:t,body:{p_game:game}});return r&&r[0]||null}
async function top(game,n=20){return await raw('/rest/v1/rpc/top_scores',{body:{p_game:game,p_limit:n}})}
async function vitoria(game,partida,res){const t=await token();await raw('/rest/v1/rpc/reportar_resultado',{token:t,body:{p_jogo:game,p_partida:partida,p_resultado:res}})}
async function topW(game,n=20){return await raw('/rest/v1/rpc/top_vitorias',{body:{p_game:game,p_limit:n}})}
async function myW(game){const t=await token();const r=await raw('/rest/v1/rpc/my_wins',{token:t,body:{p_game:game}});return r&&r[0]||null}
async function topX(game,n,wins,week){return await raw('/rest/v1/rpc/'+(wins?(week?'top_vitorias_semana':'top_vitorias'):(week?'top_scores_semana':'top_scores')),{body:{p_game:game,p_limit:n}})}
async function myX(game,wins,week){const t=await token();const r=await raw('/rest/v1/rpc/'+(wins?(week?'my_wins_semana':'my_wins'):(week?'my_rank_semana':'my_rank')),{token:t,body:{p_game:game}});return r&&r[0]||null}
async function setAvatar(a){const t=await token();await raw('/rest/v1/rpc/set_avatar',{token:t,body:{p_av:a}})}
async function avatares(nicks){try{return await raw('/rest/v1/rpc/avatares',{body:{p_nicks:nicks}})}catch(e){return[]}}
window.Conta={topX,myX,setAvatar,avatares,vitoria,topW,myW,get user(){return sess},onChange:f=>subs.push(f),signup,login,logout,del,submit,top,myRank,checkNick,hasPending:()=>Object.keys(pend()).length>0};
if(sess)flush();
})();
