// Um Google de mentira, na memória, para provar a conta Google sem internet e sem conta de ninguém.
// Segue as regras que as páginas oficiais descrevem: com drive.file, o aplicativo só alcança o arquivo que criou com aquela pessoa ou que ela escolheu na janela.
module.exports=()=>{
const A=new Map(),T=new Map(),g={chamadas:[],falhas:[],vence:3600,recusa:false,fecha:false,A};let n=0;
const diz=(status,corpo)=>({ok:status<300,status,json:async()=>corpo}),nega=(s,r)=>diz(s,{error:{code:s,status:r,errors:[{reason:r}]}});
const alcanca=(a,e)=>a&&!a.apagado&&a.gente[e]&&a.abertos.has(e),linhas=(a,r)=>{const[,aba,de,col]=/^'?([^'!]+)'?!A(\d+)(?::([A-Z])\d*)?$/.exec(r)||[];return{l:a.abas[aba],de:+de,aba}};
g.token=(e,s=g.vence)=>{const t='t'+ ++n;T.set(t,{e,ate:Date.now()+s*1000});return t};g.expira=()=>T.clear();
g.fetch=async(url,o={})=>{const u=new URL(url),m=o.method||'GET',p=decodeURIComponent(u.pathname),b=o.body?JSON.parse(o.body):{};g.chamadas.push(`${m} ${u.host}${p}`);
  if(g.fora)throw new TypeError('Failed to fetch');
  if(g.falhas.length){const f=g.falhas.shift();return nega(f,f===429?'RESOURCE_EXHAUSTED':'backendError')}
  const t=T.get((o.headers?.Authorization||'').slice(7));if(!t||t.ate<Date.now())return nega(401,'UNAUTHENTICATED');const e=t.e;
  if(p==='/drive/v3/about')return diz(200,{user:{displayName:e.split('@')[0],emailAddress:e}});
  if(p==='/drive/v3/files')return diz(200,{files:[...A.values()].filter(a=>alcanca(a,e)&&!a.lixo&&a.marca.orcamentoDaFamilia==='1').map(a=>({id:a.id,name:a.nome,webViewLink:a.link,ownedByMe:a.dono===e}))});
  if(p==='/v4/spreadsheets'){const id='planilha'+ ++n,a={id,nome:b.properties.title,dono:e,gente:{[e]:'owner'},perm:{},abertos:new Set([e]),marca:{},abas:{},link:`https://docs.google.com/spreadsheets/d/${id}/edit`};for(const s of b.sheets)a.abas[s.properties.title]=[];A.set(id,a);return diz(200,{spreadsheetId:id,spreadsheetUrl:a.link})}
  let q=/^\/v4\/spreadsheets\/([^/:]+)\/values(:batchUpdate|\/(.+?)(:append)?)$/.exec(p);
  if(q){const a=A.get(q[1]);if(!alcanca(a,e))return nega(404,'NOT_FOUND');if(a.lixo)return nega(403,'PERMISSION_DENIED');
    if(q[2]===':batchUpdate'){if(b.valueInputOption!=='RAW')return nega(400,'RAW');for(const d of b.data){const{l,de}=linhas(a,d.range);d.values.forEach((v,i)=>l[de-1+i]=v)}return diz(200,{})}
    const{l,de,aba}=linhas(a,q[3]);if(!l)return nega(400,'INVALID_ARGUMENT');
    // o Google devolve a linha sem as células vazias do fim
    if(m==='GET'){const v=l.slice(de-1).map(x=>{x=[...x];while(x.length&&x.at(-1)==='')x.pop();return x});return diz(200,v.length?{range:q[3],values:v}:{range:q[3]})}
    if(u.searchParams.get('valueInputOption')!=='RAW')return nega(400,'RAW');const c=l.length+1;l.push(...b.values);return diz(200,{updates:{updatedRange:`${aba}!A${c}:I${l.length}`}})}
  q=/^\/drive\/v3\/files\/([^/]+)(\/permissions(?:\/(.+))?)?$/.exec(p);
  if(q){const a=A.get(q[1]);if(!alcanca(a,e))return nega(404,'notFound');
    if(q[2]&&m==='POST'){if(b.type!=='user')return nega(400,'aberto a qualquer pessoa');const k='p'+ ++n;a.gente[b.emailAddress]=b.role;a.perm[k]=b.emailAddress;return diz(200,{id:k})}
    if(q[2]&&m==='DELETE'){delete a.gente[a.perm[q[3]]];return diz(204)}
    if(m==='PATCH'){if(b.trashed!==undefined){if(a.dono!==e)return nega(403,'insufficientFilePermissions');a.lixo=b.trashed}Object.assign(a.marca,b.appProperties||{});return diz(200,{id:a.id})}
    return diz(200,{id:a.id,name:a.nome,webViewLink:a.link,trashed:!!a.lixo,ownedByMe:a.dono===e,capabilities:{canEdit:true,canShare:a.dono===e},permissions:Object.entries(a.perm).filter(([,x])=>a.gente[x]).map(([id,x])=>({id,emailAddress:x,role:a.gente[x]}))})}
  return nega(404,'ENDERECO')};
// a parte do navegador: a entrada e a janela de escolher arquivo, para a pessoa "e"
g.navegador=e=>({accounts:{oauth2:{initTokenClient:c=>({requestAccessToken:()=>setTimeout(()=>g.fecha?c.error_callback({type:'popup_closed'}):g.recusa?c.callback({error:'access_denied'}):c.callback({access_token:g.token(e),expires_in:g.vence,scope:c.scope}),1)}),hasGrantedAllScopes:(r,x)=>r.scope.includes(x),revoke:(t,ok)=>{T.delete(t);ok()}}},
  picker:{ViewId:{SPREADSHEETS:'s'},DocsViewMode:{LIST:'l'},Response:{ACTION:'action',DOCUMENTS:'docs'},Action:{PICKED:'picked',CANCEL:'cancel'},Document:{ID:'id'},DocsView:class{setFileIds(i){this.i=i;return this}setMode(){return this}},
    PickerBuilder:class{constructor(){return this.p=new Proxy(this,{get:(o,k)=>k==='build'?()=>({setVisible:()=>setTimeout(()=>{const a=A.get(o.v.i),t=T.get(o.t);if(a&&t&&a.gente[t.e]){a.abertos.add(t.e);o.c({action:'picked',docs:[{id:a.id}]})}else o.c({action:'cancel'})},1)}):v=>{if(k==='addView')o.v=v;if(k==='setCallback')o.c=v;if(k==='setOAuthToken')o.t=v;return o.p}})}}}});
return g};
