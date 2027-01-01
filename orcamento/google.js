// CONTA GOOGLE: o motor de "Entrar com o Google". Uma planilha da própria pessoa é o diário da família: cada mudança entra como linha nova, no fim, e nenhuma linha antiga é reescrita.
// Pede uma permissão só, drive.file: o aplicativo alcança o arquivo que ele criou ou que a pessoa escolheu na janela do Google, e mais nenhum.
// Nada do Google é carregado antes do toque. A chave de entrada fica só na memória e some ao fechar. Este arquivo não tem tela.
(raiz=>{
'use strict';
const ESCOPO='https://www.googleapis.com/auth/drive.file',FOLHAS='https://sheets.googleapis.com/v4/spreadsheets',DRIVE='https://www.googleapis.com/drive/v3',MARCA='orcamentoDaFamilia',LOTE=300;
const ABAS=['Leia primeiro','Mês a mês','Dados'],COLUNAS=['Data','Tipo','Descrição','Valor','Categoria','Pessoa','Código','Hora','Registro'];
const TIPOS={cfg:'Ajustes da família',lanc:'Lançamento',conta:'Conta fixa',divida:'Dívida',extrato:'Extrato',mov:'Linha do banco'};
const LEIA=[['Orçamento da Família'],['Este arquivo foi criado pelo aplicativo, no Google Drive de quem entrou. Ele junta os aparelhos da família.'],['Quem vê: a pessoa dona e quem ela convidou. O curso não recebe nada.'],['Não mexa na aba Dados. Cada linha é uma mudança, e o aplicativo lê de cima para baixo. Para corrigir, use o aplicativo.'],['Para parar: no aplicativo, Mais, Conta Google, Sair. Para apagar: mande este arquivo para a lixeira do Drive.']];
let cod={cliente:'',chave:'',projeto:''},token='',vence=0,pausa=1000;
const erro=(codigo,detalhe='')=>Object.assign(new Error(codigo),{codigo,detalhe}),dorme=ms=>new Promise(r=>setTimeout(r,ms));
const ajusta=x=>{cod={...cod,...x};if(x.pausa!==undefined)pausa=x.pausa},vale=()=>!!token&&Date.now()<vence;

/* ---------- entrada ---------- */
const carregados={};
const carrega=src=>carregados[src]=carregados[src]||new Promise((ok,ruim)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=ok;s.onerror=()=>{delete carregados[src];s.remove();ruim(erro('SEM_PROGRAMA'))};document.head.append(s)});
// primeiro toque: traz o programa do Google. O segundo toque abre a janela, porque o navegador só deixa abrir janela na hora do toque
const prepara=()=>carrega('https://accounts.google.com/gsi/client');
// devolve por quantos segundos a entrada vale. Com "de", o Google já sugere a mesma conta
const entra=({de,quieto}={})=>new Promise((ok,ruim)=>{const o=raiz.google?.accounts?.oauth2;if(!o)return ruim(erro('SEM_PROGRAMA'));
  o.initTokenClient({client_id:cod.cliente,scope:ESCOPO,...(de?{login_hint:de}:{}),callback:r=>{if(r.error)return ruim(erro(r.error==='access_denied'?'RECUSOU':'GOOGLE',r.error));if(!o.hasGrantedAllScopes(r,ESCOPO))return ruim(erro('RECUSOU','drive.file'));token=r.access_token;vence=Date.now()+(+r.expires_in-60)*1000;ok(+r.expires_in)},error_callback:e=>ruim(erro({popup_closed:'FECHOU',popup_failed_to_open:'JANELA_PRESA'}[e.type]||'GOOGLE',e.type))}).requestAccessToken(quieto?{prompt:''}:{})});
// sair daqui: esquece a chave. Com "tudo", o Google também esquece a permissão
const sai=tudo=>new Promise(ok=>{const t=token;token='';vence=0;if(tudo&&t&&raiz.google?.accounts?.oauth2)raiz.google.accounts.oauth2.revoke(t,()=>ok());else ok()});

/* ---------- conversa com o Google ---------- */
async function pede(url,{m='GET',corpo,vezes=5}={}){for(let i=0;;i++){if(!vale())throw erro('VENCEU');let r;
  try{r=await raiz.fetch(url,{method:m,headers:{Authorization:'Bearer '+token,...(corpo?{'Content-Type':'application/json'}:{})},...(corpo?{body:JSON.stringify(corpo)}:{}),credentials:'omit',referrerPolicy:'no-referrer'})}catch(e){throw erro('SEM_INTERNET')}
  if(r.ok)return r.status===204?null:r.json();
  let j={};try{j=await r.json()}catch(e){/* resposta sem texto */}const motivo=j.error?.errors?.[0]?.reason||j.error?.status||'';
  if(r.status===401){token='';throw erro('VENCEU')}
  // passou do limite, ou o Google tropeçou: espera e tenta de novo, dobrando o intervalo
  if((r.status===429||r.status>=500||/rateLimit|RESOURCE_EXHAUSTED/i.test(motivo))&&i<vezes-1){await dorme(pausa*2**i);continue}
  throw erro(r.status===404||r.status===403?'FORA':r.status===429?'MUITOS':'GOOGLE',`${r.status} ${motivo}`.trim())}}
const quem=async()=>{const u=(await pede(`${DRIVE}/about?fields=user(displayName,emailAddress)`)).user;return{nome:u.displayName||'',email:u.emailAddress||''}};

/* ---------- a planilha ---------- */
const CAMPOS='id,name,webViewLink,trashed,ownedByMe,capabilities(canEdit,canShare),permissions(id,emailAddress,role)';
const acha=async()=>(await pede(`${DRIVE}/files?q=${encodeURIComponent(`appProperties has { key='${MARCA}' and value='1' } and trashed=false`)}&orderBy=createdTime&pageSize=10&fields=files(id,name,webViewLink,ownedByMe)`)).files||[];
const situacao=id=>pede(`${DRIVE}/files/${id}?fields=${encodeURIComponent(CAMPOS)}`);
async function cria(nome='Orçamento da Família'){const p=await pede(FOLHAS,{m:'POST',corpo:{properties:{title:nome,locale:'pt_BR',timeZone:'America/Sao_Paulo'},sheets:ABAS.map((title,i)=>({properties:{title,index:i,gridProperties:{rowCount:i===2?1000:200,columnCount:i===2?COLUNAS.length:8,...(i?{frozenRowCount:1}:{})}}}))}}),id=p.spreadsheetId;
  await pede(`${DRIVE}/files/${id}?fields=id`,{m:'PATCH',corpo:{appProperties:{[MARCA]:'1'}}});
  await pede(`${FOLHAS}/${id}/values:batchUpdate`,{m:'POST',corpo:{valueInputOption:'RAW',data:[{range:`'${ABAS[0]}'!A1`,values:LEIA},{range:'Dados!A1',values:[COLUNAS]}]}});
  return{id,link:p.spreadsheetUrl}}
// um registro do aplicativo vira uma linha que a pessoa entende, com o registro inteiro na última coluna
const linha=x=>[x.data||x.mes||'',TIPOS[x.t]||x.t,x.apagado?'Apagado':String(x.desc||x.nome||''),Number.isFinite(x.valor)?x.valor/100:'',x.cat||'',x.quem||'',x.id,new Date(x.mudado).toISOString(),JSON.stringify(x)];
// o texto vai como texto (RAW): uma descrição que começa com "=" não vira conta
async function poe(id,itens){for(let i=0;i<itens.length;i+=LOTE)await pede(`${FOLHAS}/${id}/values/${encodeURIComponent('Dados!A1:I1')}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS&fields=updates.updatedRange`,{m:'POST',corpo:{majorDimension:'ROWS',values:itens.slice(i,i+LOTE).map(linha)}})}
// lê da última linha conhecida em diante. Se ela não é mais a mesma, alguém mexeu na aba: lê tudo de novo
async function le(id,{lida=1,marca=''}={}){const pega=async de=>(await pede(`${FOLHAS}/${id}/values/${encodeURIComponent(`Dados!A${de}:I`)}?majorDimension=ROWS&valueRenderOption=UNFORMATTED_VALUE`)).values||[],selo=l=>l?`${l[6]}|${l[7]}`:'';
  let v=await pega(Math.max(1,lida)),inteira=lida<=1;
  if(!inteira&&selo(v[0])!==marca){v=await pega(1);inteira=true;lida=1}
  if(inteira&&String(v[0]?.[6])!==COLUNAS[6])throw erro('MEXERAM');
  const novas=v.slice(1),itens=[];for(const l of novas){try{const x=JSON.parse(l[8]);if(raiz.GUARDA.valido(x))itens.push(x)}catch(e){/* linha editada à mão: fica de fora */}}
  const fim=Math.max(1,lida)+novas.length;return{itens,lida:fim,marca:novas.length?selo(novas.at(-1)):inteira?selo(v[0]):marca}}
// uma volta: lê o que é novo, junta com o aparelho e manda o que mudou aqui. O cursor só anda com o que foi lido, e por isso nada escapa quando dois gravam ao mesmo tempo
// o diário traz várias versões do mesmo registro: fica a mais nova. Empate no mesmo milésimo? Os dois aparelhos escolhem a mesma, pela ordem do texto
const maisNova=(a,x)=>!a||x.mudado>a.mudado||x.mudado===a.mudado&&JSON.stringify(x)>JSON.stringify(a);
async function volta(id,onde,aqui,sujos){const r=await le(id,onde),m=new Map(aqui.map(x=>[x.id,x])),u=new Map();for(const x of r.itens)if(maisNova(u.get(x.id),x))u.set(x.id,x);
  const grava=[...u.values()].filter(x=>maisNova(m.get(x.id),x)),j={grava,novos:grava.filter(x=>!m.has(x.id)).length,mudados:grava.filter(x=>m.has(x.id)).length},ja=new Set(grava.map(x=>x.id)),manda=[...sujos].filter(i=>m.has(i)&&!ja.has(i)).map(i=>m.get(i)).filter(raiz.GUARDA.valido);
  return{grava:j.grava,novos:j.novos,mudados:j.mudados,onde:{lida:r.lida,marca:r.marca},manda,envia:async()=>{if(manda.length)await poe(id,manda);return manda.map(x=>x.id)}}}
const historico=async(id,codigo)=>(await le(id)).itens.filter(x=>x.id===codigo).sort((a,b)=>b.mudado-a.mudado);

/* ---------- convite ---------- */
const convida=async(id,email)=>(await pede(`${DRIVE}/files/${id}/permissions?sendNotificationEmail=false&fields=id`,{m:'POST',corpo:{type:'user',role:'writer',emailAddress:email}})).id;
const desconvida=(id,perm)=>pede(`${DRIVE}/files/${id}/permissions/${perm}`,{m:'DELETE'});
const lixeira=id=>pede(`${DRIVE}/files/${id}?fields=id`,{m:'PATCH',corpo:{trashed:true}});
// quem recebeu o convite mostra ao Google qual arquivo o aplicativo pode abrir. Só a janela do Google faz isso
const janela=()=>carrega('https://apis.google.com/js/api.js').then(()=>new Promise((ok,ruim)=>raiz.gapi.load('picker',{callback:ok,onerror:()=>ruim(erro('SEM_PROGRAMA'))})));
const escolhe=id=>new Promise((ok,ruim)=>{if(!vale())return ruim(erro('VENCEU'));const k=raiz.google.picker,v=new k.DocsView(k.ViewId.SPREADSHEETS).setFileIds(id).setMode(k.DocsViewMode.LIST);
  new k.PickerBuilder().setAppId(cod.projeto).setDeveloperKey(cod.chave).setOAuthToken(token).setOrigin(location.origin).setLocale('pt-BR').setTitle('Escolha o Orçamento da Família').addView(v).setCallback(d=>{const a=d[k.Response.ACTION];if(a===k.Action.PICKED)ok(d[k.Response.DOCUMENTS][0][k.Document.ID]);else if(a===k.Action.CANCEL)ruim(erro('FECHOU'))}).build().setVisible(true)});

raiz.CONTA={ESCOPO,ABAS,COLUNAS,ajusta,vale,prepara,entra,sai,quem,acha,situacao,cria,linha,poe,le,volta,historico,convida,desconvida,lixeira,janela,escolhe,pede};
if(typeof module==='object')module.exports=raiz.CONTA;
})(typeof window==='object'?window:globalThis);
