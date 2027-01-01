// Prova da conta Google: roda cada passo de verdade e escreve o que aconteceu. Nenhum e-mail entra no resultado copiado.
(()=>{
'use strict';
const C=CONTA,$=s=>document.querySelector(s),onde=new URLSearchParams(location.hash.slice(1)),convite=onde.get('convite'),linhas=[],vistos=new Set();
let cod={},email='',planilha=convite||'';
const DIZ={VENCEU:'a entrada venceu, entre de novo',RECUSOU:'a permissão não foi dada',FECHOU:'a janela foi fechada sem escolher',JANELA_PRESA:'o navegador não deixou a janela abrir',SEM_PROGRAMA:'o programa do Google não carregou',SEM_INTERNET:'sem resposta da internet, ou a página bloqueou o endereço',FORA:'o Google não deixou abrir o arquivo',MUITOS:'o Google pediu para esperar',MEXERAM:'a aba Dados foi alterada',GOOGLE:'o Google recusou o pedido'};
const nota=(bom,t)=>{linhas.push((bom?'ok':'FALHOU')+' | '+t);const li=document.createElement('li');li.textContent=(bom?'':'Falhou: ')+t;if(!bom)li.className='mal';$('#lista').append(li)};
const guarda=()=>{try{localStorage.setItem('prova-google',JSON.stringify({...cod,planilha:convite?'':planilha}))}catch(e){/* navegador sem memória */}};
document.addEventListener('securitypolicyviolation',e=>{const t=`${e.violatedDirective} ${String(e.blockedURI).slice(0,120)}`;if(!vistos.has(t)){vistos.add(t);nota(false,'a página bloqueou '+t)}});
const passo=(b,nome,f)=>async()=>{b.disabled=true;const t=performance.now();try{const r=await f();nota(true,`${nome}: ${r||'certo'} (${Math.round(performance.now()-t)} ms)`);return true}catch(e){nota(false,`${nome}: ${DIZ[e.codigo]||'erro da página'} [${e.codigo||e.message} ${e.detalhe||''}]`);return false}finally{b.disabled=false}};
const libera=()=>{for(const b of document.querySelectorAll('[data-p],#convite button'))b.disabled=!C.vale()||(['chegou'].includes(b.dataset.p)||b.form)&&!planilha};
const registro=(id,desc,valor)=>({id,t:'lanc',desc,valor,data:new Date().toISOString().slice(0,10),cat:'comer',mudado:Date.now()});
const aparelho=()=>{const u=navigator.userAgent,s=/iPhone|iPad/.exec(u)?.[0]||(/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':'outro'),n=/Edg/.test(u)?'Edge':/Firefox|FxiOS/.test(u)?'Firefox':/CriOS|Chrome/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'outro';return`${s}, ${n}, ${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'instalado na tela de início':'no navegador'}`};

/* os códigos vêm do formulário, da memória ou do link do convite */
try{cod=JSON.parse(localStorage.getItem('prova-google')||'{}')}catch(e){cod={}}
if(convite)cod={cliente:onde.get('c')||'',chave:onde.get('k')||'',projeto:onde.get('n')||''};else planilha=cod.planilha||'';
const f=$('#codigos');for(const k of['cliente','chave','projeto'])f.elements[k].value=cod[k]||'';
const prontos=()=>/^[\w-]+\.apps\.googleusercontent\.com$/.test(cod.cliente||'')&&/^\d{6,}$/.test(cod.projeto||'')&&(cod.chave||'').length>20;
const arma=()=>{C.ajusta(cod);$('#entrar').disabled=!prontos();$('#quem').textContent=prontos()?'Tudo pronto para entrar.':'Primeiro guarde os códigos.'};arma();
f.onsubmit=e=>{e.preventDefault();cod={cliente:f.elements.cliente.value.trim(),chave:f.elements.chave.value.trim(),projeto:f.elements.projeto.value.trim()};guarda();arma();$('#avisoCodigos').textContent=prontos()?'Códigos guardados neste navegador.':'Confira os três códigos. O ID do cliente termina em .apps.googleusercontent.com, e o número do projeto só tem algarismos.'};
if(convite){$('#dono').hidden=true;$('#convidado').hidden=false}

/* entrar: com um toque só, se o navegador deixar */
$('#entrar').onclick=async()=>{const b=$('#entrar');await passo(b,'Carregar o programa do Google',async()=>{await C.prepara()})();
  if(await passo(b,'Entrar',async()=>{const s=await C.entra();const q=await C.quem();email=q.email;return`vale ${Math.round(s/60)} minutos`})())$('#quem').textContent=`Entrou como ${email}.`;else $('#quem').textContent='Não entrou. Toque de novo.';libera()};
const P={
planilha:async()=>{const p=await C.cria('Orçamento da Família (teste)');planilha=p.id;guarda();const r=[registro('t1','Padaria inventada',1850),registro('t2','=1+1',200),registro('t3','Feira inventada',4200)];await C.poe(p.id,r);const l=await C.le(p.id),s=await C.situacao(p.id),h=await C.pede(`https://www.googleapis.com/drive/v3/files/${p.id}?fields=modifiedTime`);
  if(l.itens.length!==3)throw new Error(`voltaram ${l.itens.length} de 3`);if(l.itens[1].desc!=='=1+1')throw new Error('a descrição com igual mudou');$('#link').innerHTML='';const a=document.createElement('a');a.href=p.link;a.target='_blank';a.rel='noopener';a.textContent='Abrir a planilha de teste';$('#link').append(a);
  return`3 linhas gravadas e lidas, igual continua texto, ${s.ownedByMe?'a dona é a minha conta':'outra conta é dona'}, relógio com diferença de ${Math.round((Date.now()-Date.parse(h.modifiedTime))/1000)} s, achadas ${(await C.acha()).length}`},
escolher:async()=>{let antes='abriu sem escolher';try{await C.situacao(planilha)}catch(e){antes=`antes de escolher, ${e.codigo} ${e.detalhe}`}await C.janela();await C.escolhe(planilha);const s=await C.situacao(planilha),l=await C.le(planilha);await C.poe(planilha,[registro('c1','Linha de quem foi convidado',990)]);const d=await C.le(planilha);
  if(d.itens.length!==l.itens.length+1)throw new Error('a linha não apareceu');return`${antes}. Depois de escolher, leu ${l.itens.length} linhas e gravou uma. Pode editar: ${s.capabilities?.canEdit?'sim':'não'}`},
chegou:async()=>{const l=await C.le(planilha);if(!l.itens.some(x=>x.id==='c1'))throw new Error(`ainda não chegou, há ${l.itens.length} linhas`);return`a linha da outra pessoa chegou, ${l.itens.length} linhas no total`},
renovar:async()=>`vale mais ${Math.round(await C.entra({de:email,quieto:true})/60)} minutos`,
limpar:async()=>{let t='';if(!convite&&planilha){await C.lixeira(planilha);planilha='';t='planilha na lixeira, '}await C.sai(true);try{localStorage.removeItem('prova-google')}catch(e){/* */}$('#quem').textContent='Saiu. Para provar de novo, guarde os códigos outra vez.';return t+'permissão tirada e códigos apagados daqui'}};
const NOME={planilha:'Criar a planilha',escolher:'Abrir o convite',chegou:'Receber a linha',renovar:'Renovar a entrada',limpar:'Limpar'};
for(const b of document.querySelectorAll('[data-p]'))b.onclick=async()=>{await passo(b,NOME[b.dataset.p],P[b.dataset.p])();libera()};
$('#convite').onsubmit=async e=>{e.preventDefault();const b=$('#convite button'),m=$('#convite').elements.email.value.trim();if(!/^\S+@\S+\.\S+$/.test(m)){$('#avisoConvite').textContent='Escreva a conta Google da outra pessoa.';return}$('#avisoConvite').textContent='';
  if(await passo(b,'Convidar',async()=>{await C.convida(planilha,m);return'a planilha foi compartilhada com uma conta'})()){const u=`${location.origin}${location.pathname}#${new URLSearchParams({convite:planilha,c:cod.cliente,k:cod.chave,n:cod.projeto})}`,a=document.createElement('a');a.href=u;a.textContent=u;$('#link').replaceChildren('Mande este link para a outra pessoa: ',a)}libera()};
$('#copiar').onclick=async()=>{const t=['PROVA DA CONTA GOOGLE',new Date().toLocaleString('pt-BR'),aparelho(),convite?'papel: pessoa convidada':'papel: dona da planilha',...linhas].join('\n');try{await navigator.clipboard.writeText(t);$('#aviso').textContent='Resultado copiado. Cole na conversa.'}catch(e){const a=document.createElement('textarea');a.value=t;a.rows=10;a.style.width='100%';$('#aviso').replaceChildren('Selecione e copie:',a);a.select()}};
})();
