// ENTRADA: tudo o que entra no orçamento passa por aqui: frase, voz, foto, PDF, arquivo do banco e texto colado.
// O aplicativo propõe e a pessoa confere. Nada entra sozinho: esse é o passo "Provar" do curso, dentro da tela.
(raiz=>{
'use strict';
const{E,D,H,h,ic,$,cfg,ctx,salva,guardaFila,avisa,folha,fecha,copia,TELAS,FACA,FORM,opc,selCat,selForma,valorCampo,lado,volta,formas,nomeForma,mostra,carimba,ensina,eu}=APP,C=CONTAS,G=GUARDA,L=LEITOR,R=C.reais;
const erro=(m,x)=>Object.assign(new Error(m),x);
const naFila=()=>E.fila.reduce((s,g)=>s+g.itens.length,0);

/* ---------- a tela Lançar ---------- */
const FRASES=['Gastei 45 e 90 na padaria, no débito','Geladeira em 10 vezes de 189 e 90 no cartão','Internet 99 e 90 vence todo dia 10','Recebi 350 de um serviço extra','Quanto ainda posso gastar no mercado?'];
TELAS.lancar=()=>{const n=naFila();return`<div class="topo"><h1>Lançar</h1></div><div class="estreita">${n?`<a class="bt cheio" style="margin:6px 0 14px" href="#conferir">${ic('certo')} ${n===1?'1 lançamento espera':n+' lançamentos esperam'} o seu OK</a>`:''}
  <form data-form="frase"><div class="diz"><label class="so-leitor" for="frase">Conte o gasto, do seu jeito</label><textarea id="frase" name="texto" data-k="frase" data-in="frase" placeholder="Gastei 45 e 90 na padaria, no débito">${h(E.frase||'')}</textarea></div>
  <button type="button" class="gema falar cheio" data-f="falar" id="falar">${ic('voz',26)}<span>Falar</span></button></form>
  <div id="entendi" aria-live="polite"></div>
  <section id="pronto"><h2>Ou traga pronto</h2><div class="modos">
    <label class="bt">${ic('foto',30)}Fotografar nota ou boleto<input type="file" accept="image/*" capture="environment" data-ch="arquivos"></label>
    <label class="bt">${ic('pdf',30)}PDF, extrato ou imagem<input type="file" multiple accept=".pdf,.ofx,.csv,.txt,application/pdf,text/csv,image/*" data-ch="arquivos"></label>
    <button data-f="colar">${ic('copia',30)}Colar aviso, boleto ou Pix</button><a class="bt" style="flex-direction:column;min-height:92px;font-size:16px" href="#lanc/novo">${ic('lapis',30)}Escrever à mão</a></div></section>
  <section class="exemplos"><h2>Frases que funcionam</h2>${FRASES.map(f=>`<button data-f="exemplo" data-t="${h(f)}">${h(f)}</button>`).join('')}</section></div>`};

/* ---------- o que o aplicativo entendeu ---------- */
const ficha=(t,falta)=>`<span${falta?' class="falta"':''}>${h(t)}</span>`;
function cartao(r){if(!r)return'';
  if(r.oque==='lista'||r.oque==='extrato')return`<div class="papel entendi"><p class="v" style="font-size:23px">Achei ${r.itens.length} ${r.itens.length===1?'lançamento':'lançamentos'}.</p><div class="botoes"><button class="forte" data-f="mandaConferir">Conferir ${r.itens.length===1?'':'todos'}</button></div></div>`;
  if(r.oque==='boleto')return`<div class="papel entendi"><p>${r.boleto.ok?'Boleto com os números certos':'<b class="ruim">Um número deste boleto não confere</b>'}</p><p class="v">${r.boleto.valor?R(r.boleto.valor):'Sem valor no código'}</p><div class="botoes"><button class="forte" data-f="mandaConferir">Conferir a conta</button></div></div>`;
  if(r.oque==='pix')return`<div class="papel entendi"><p>Pix para</p><p class="v" style="font-size:25px">${h(r.pix.nome||'nome não informado')}</p><div class="botoes"><button class="forte" data-f="mandaConferir">Conferir o Pix</button></div></div>`;
  const f=r.frase;if(!f)return'';if(f.tipo==='pergunta')return`<div class="papel entendi"><p style="font-size:21px;font-weight:650;line-height:1.3">${h(resposta(f))}</p></div>`;
  if(f.falta.includes('uma'))return`<div class="papel entendi"><p><b>Uma dívida por vez.</b> Diga com quem é, quanto falta, o juro e a parcela.</p></div>`;
  if(!f.valor&&f.tipo!=='pago')return`<div class="papel entendi"><p><b>Falta o valor.</b> Diga ou escreva quanto ${f.tipo==='conta'?'é':f.tipo==='divida'?'falta pagar':'foi'}.</p>${f.desc?`<div class="botoes"><button data-f="corrigeFrase">Completar à mão</button></div>`:''}</div>`;
  const v=f.valor||(E.itens.get(f.conta)||{}).parcela||(E.itens.get(f.conta)||{}).valor||0,b=[];
  if(f.tipo==='divida')b.push(ficha(f.juros===null?'falta o juro':`${String(f.juros).replace('.',',')}% ao mês`,f.juros===null),ficha(f.parcela?`parcela de ${R(f.parcela)}`:'falta a parcela',!f.parcela),...(f.restam?[ficha(f.restam===1?'falta 1':`faltam ${f.restam}`)]:[]));else if(f.tipo==='conta')b.push(ficha(f.repete==='mensal'?`todo dia ${f.dia}`:`vence ${C.dataBr(f.data)}`),ficha(C.nomeCat(f.cat||'casa')));else{b.push(ficha(APP.quando(f.data).replace(/^\S+, /,'')));if(f.tipo==='gasto'){if(f.cat)b.push(ficha(C.nomeCat(f.cat)));if(f.forma)b.push(ficha(nomeForma(f.forma)))}if(f.pessoa)b.push(ficha(APP.nomePessoa(f.pessoa)));if(f.parc)b.push(ficha(`${f.parc.de} vezes, total de ${R(f.total)}`))}
  const tit={gasto:'Gasto',entrada:'Entrada',conta:'Conta a pagar',pago:'Pagamento',divida:'Dívida'}[f.tipo];
  if(f.tipo==='divida')return`<div class="papel entendi"><p class="suave">${tit}</p><p class="v">${R(v)}</p><p style="font-size:19px;font-weight:650">${h(f.desc||'Sem nome')}</p><div class="fichas">${b.join('')}</div><div class="botoes"><button class="forte" data-f="guardaFrase">Abrir a ficha da dívida</button></div></div>`;
  return`<div class="papel entendi"><p class="suave">${tit}</p><p class="v">${v?R(v):'Sem valor'}</p><p style="font-size:19px;font-weight:650">${h(f.desc||'Sem nome')}</p><div class="fichas">${b.join('')}</div>${f.tipo==='gasto'&&!f.cat?`<label style="margin-top:12px">Em qual envelope?${selCat('','data-ch="catFrase"')}</label>`:''}
  <div class="botoes"><button class="forte" data-f="guardaFrase"${f.tipo==='gasto'&&!f.cat?' disabled':''}>${f.tipo==='pago'?'Carimbar como paga':f.tipo==='conta'?'Guardar conta':'Guardar'}</button><button data-f="corrigeFrase">Corrigir</button></div></div>`}
const resposta=f=>C.resposta(f,D(),H());
let demora=0;const deste=()=>H()+E.frase; // o que já foi entendido, e em que dia
function entendeAgora(porVoz){clearTimeout(demora);demora=0;const a=$('#entendi'),c=$('#frase');if(!a||!c)return;const t=c.value.trim();E.frase=c.value;E.achado=t?L.entende(t,ctx()):null;E.deste=deste();a.innerHTML=cartao(E.achado);const x=$('.exemplos');if(x)x.hidden=!!t;
  if(porVoz&&E.achado?.frase?.tipo==='pergunta')fala(resposta(E.achado.frase))}
// cada letra vai para a memória na hora: se a tela se redesenhar no meio da digitação, nada se perde. Entender espera uma pausa
FACA.frase=c=>{E.frase=c.value;clearTimeout(demora);demora=setTimeout(entendeAgora,220)};
FACA.exemplo=b=>{const c=$('#frase');c.value=b.dataset.t;entendeAgora();c.scrollIntoView({block:'center',behavior:'auto'})};
FACA.catFrase=s=>{const cat=s.value;if(demora)entendeAgora();if(!E.achado?.frase)return;E.achado.frase.cat=cat;E.achado.frase.escolhi=true;$('#entendi').innerHTML=cartao(E.achado);$('[data-f=guardaFrase]')?.focus()};
FORM.frase=()=>{entendeAgora();$('[data-f=guardaFrase]')?.focus()};
const novoLanc=(f,m)=>{const id=C.novoId(),o={id,t:'lanc',tipo:f.tipo==='entrada'?'entrada':'gasto',data:f.data,valor:f.valor,desc:f.desc||'',cat:f.tipo==='entrada'?(f.cat==='fora'?'fora':''):f.cat||'outros',forma:f.tipo==='entrada'?'':f.forma||'',pessoa:f.pessoa||eu(),origem:f.origem||'voz',criado:H(),...m};if(f.parc)o.parc={...f.parc,g:f.parc.n===1?id:undefined};if(f.ref)o.ref=f.ref;return o};
const novaConta=f=>({id:C.novoId(),t:'conta',nome:f.desc||'Conta',valor:f.valor||0,cat:f.cat&&f.cat!=='fora'?f.cat:'casa',repete:f.repete||'unica',dia:f.dia||+f.data.slice(8),...(f.repete==='mensal'?{desde:f.data.slice(0,7)>H().slice(0,7)?f.data.slice(0,7):H().slice(0,7)}:{data:f.data}),tipo:'fixa',forma:'',essencial:/\b(luz|energia|agua|gas|aluguel|condominio|saneamento)\b/.test(C.chao(f.desc)),pagos:{},criado:H(),...(f.codigo?{codigo:f.codigo}:{})});
FACA.guardaFrase=async()=>{if(demora){entendeAgora();const b=$('[data-f=guardaFrase]');if(!b||b.disabled)return}const f=E.achado?.frase;if(!f)return;if(f.tipo==='divida')return FACA.corrigeFrase();let lista,msg='',ver='';
  if(f.tipo==='pago'){const x=E.itens.get(f.conta),c=C.contasDoMes(D(),f.data.slice(0,7)).find(y=>y.id===x.id),mes=c&&!c.pago?c.data.slice(0,7):C.proximas(D(),H(),35).find(y=>y.id===x.id)?.data.slice(0,7)||f.data.slice(0,7);lista=[carimba(x,mes,{data:f.data,valor:f.valor||c?.valor||x.valor||x.parcela||0})];msg=`${x.nome} está paga`;E.bateu=x.id;ver='#contas'}
  else if(f.tipo==='conta'){lista=[novaConta(f)];msg=`${lista[0].nome} entrou nas contas`;ver='#contas'}
  else{const l=novoLanc(f),c=f.escolhi?ensina(l,''):null;lista=c?[l,c]:[l];msg=`${l.desc||C.nomeCat(l.cat)}, ${R(l.valor)}`;ver=l.tipo==='entrada'?'#inicio':'#envelope/'+l.cat}
  const antes=lista.map(x=>E.itens.get(x.id)||{...x,apagado:true}),frase=f;await salva(lista,true);E.frase='';E.achado=null;E.mes=(lista[0].data||H()).slice(0,7);mostra();entrou(frase,lista[0],msg,ver);
  avisa('Guardado.',{r:'Desfazer',f:()=>salva(antes)})};
// o único movimento ensaiado do aplicativo: o papel entra no envelope e a pessoa vê quanto ainda cabe
function entrou(f,l,msg,ver){const a=$('#entendi');if(!a)return;let resta='';if(l.t==='lanc'&&l.tipo==='gasto'){const e=C.resumo(D(),l.data.slice(0,7),H()).envelopes.find(x=>x.id===l.cat);if(e&&e.limite)resta=e.resta>=0?`Em ${e.nome}, ainda cabem <b>${R(e.resta)}</b>.`:`<span class="ruim">Em ${e.nome}, passou <b>${R(-e.resta)}</b> do limite.</span>`}
  a.innerHTML=`<div class="papel entrou"><div class="mini" aria-hidden="true"><svg viewBox="0 0 160 104"><path class="aba" d="M4 42 80 4l76 38z"/></svg><i></i><svg viewBox="0 0 160 104"><path class="corpo" d="M4 42l76 25 76-25v54q0 4-4 4H8q-4 0-4-4z"/></svg></div><p><b>${h(msg)}</b>${resta?`<br>${resta}`:''}<br><a href="${ver}">Ver</a></p></div>`}
FACA.corrigeFrase=()=>{const f=E.achado?.frase;if(!f)return;if(f.tipo==='divida'){E.rascunho={nome:f.desc,saldo:f.valor,parcela:f.parcela,juros:f.juros===null?'':f.juros,restam:f.restam||'',dia:f.dia||10};location.hash='divida/novo';E.frase='';return}if(f.tipo==='conta'){E.rascunho={nome:f.desc,valor:f.valor,cat:f.cat||'casa',repete:f.repete,dia:f.dia,data:f.data};location.hash='conta/novo'}else{E.rascunho={tipo:f.tipo==='entrada'?'entrada':'gasto',data:f.data,valor:f.total||f.valor,desc:f.desc,cat:f.cat,forma:f.forma,pessoa:f.pessoa||eu(),parc:f.parc};location.hash='lanc/novo'}E.frase=''};
FACA.mandaConferir=async()=>{const r=E.achado;E.frase='';E.achado=null;await enfileira(doTexto(r,'texto colado'))};

/* ---------- voz ---------- */
const Ouvido=raiz.SpeechRecognition||raiz.webkitSpeechRecognition,noIphoneInstalado=navigator.standalone===true;let ouvindo=null;
function fala(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/R\$ ?/g,'').replace(/(\d+)\.(\d{3})/g,'$1$2').replace(/(\d+),(\d\d)/g,(m,a,b)=>b==='00'?`${a} reais`:`${a} reais e ${+b} centavos`));u.lang='pt-BR';const v=speechSynthesis.getVoices().find(x=>/pt[-_]BR/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){/* sem voz: a resposta continua escrita na tela */}}
FACA.falar=()=>{const b=$('#falar'),c=$('#frase');if(ouvindo){ouvindo.stop();return}
  if(!Ouvido||noIphoneInstalado){c.focus();$('#entendi').innerHTML=`<div class="papel entendi"><p>Toque no <b>microfone do teclado</b> do celular e fale. O texto aparece aqui, e eu entendo do mesmo jeito.</p></div>`;return}
  const o=new Ouvido();o.lang='pt-BR';o.interimResults=true;o.continuous=false;o.maxAlternatives=1;let falou='',falha='';
  const volta=()=>{ouvindo=null;b.classList.remove('ouvindo');b.innerHTML=`${ic('voz',26)}<span>Falar</span>`};
  o.onstart=()=>{b.classList.add('ouvindo');b.innerHTML=`${ic('voz',26)}<span>Ouvindo. Toque para parar</span>`};
  o.onresult=e=>{falou=[...e.results].map(r=>r[0].transcript).join(' ').trim();c.value=falou;entendeAgora()};
  o.onerror=e=>{falha=e.error};
  o.onend=()=>{volta();if(falou){entendeAgora(true);return}const m={'not-allowed':'O microfone está bloqueado. Libere nas permissões do navegador, ou use o microfone do teclado.','service-not-allowed':'Este navegador não deixa ouvir. Use o microfone do teclado.','no-speech':'Não ouvi nada. Fale mais perto do celular.','audio-capture':'Não achei um microfone neste aparelho.',network:'Sem internet para ouvir. Escreva, ou use o microfone do teclado.'}[falha];if(m)$('#entendi').innerHTML=`<div class="papel entendi"><p>${m}</p></div>`};
  ouvindo=o;try{o.start()}catch(e){volta()}};

/* ---------- arquivos: foto, PDF, OFX, CSV ---------- */
// uma leitura vira um grupo na fila de conferência: {id,de,nome,doc,itens,...}
const grupo=(doc,itens,x)=>prepara({id:C.novoId(),doc,itens,chegou:H(),...x});
function doTexto(r,nome){if(!r)return null;if(r.oque==='extrato')return grupo(r.doc,r.itens,{nome,prova:prova(r),vence:r.vence,total:r.total,minimo:r.minimo});if(r.oque==='lista')return grupo('lista',r.itens,{nome});if(r.oque==='boleto')return grupo('conta',[L.contaDoBoleto(r.boleto,H())],{nome:'boleto'});
  if(r.oque==='pix')return grupo('pix',[{tipo:'gasto',data:H(),valor:r.pix.valor,desc:nomeBonito(r.pix.nome),cat:C.categoria(r.pix.nome,cfg().regras)||'',forma:(formas().find(f=>f.tipo==='pix')||{}).id||'pix',origem:'pix',falta:[]}],{pix:r.pix,nome:'Pix'});
  return r.frase&&r.frase.valor?grupo('lista',[r.frase],{nome}):null}
const nomeBonito=L.bonito;
const prova=r=>r.bate===null||r.bate===undefined?null:{bate:r.bate,soma:r.soma,total:r.total,dif:r.dif,ini:r.saldoIni,fim:r.saldoFim};
function doPdf(d,nome,x){const c=ctx(),r=L.documento(d.linhas,d.inteiras,c),k=L.conta(d.texto,{...c,...x}),q=L.cupom(d.texto,c),nota=q.valor>0&&r.itens.length>0&&L.umaCompra(d.texto,q,r);
  if(!nota&&(r.itens.length>1||r.itens.length&&r.bate))return grupo(r.doc,r.itens,{nome,prova:prova(r),vence:r.vence,total:r.total,minimo:r.minimo,futuras:r.futuras.length,codigo:k?.codigo||'',escaneado:d.escaneado});
  if(k&&(k.codigo||k.valor)&&!nota)return grupo('conta',[k],{nome});if(r.itens.length&&!nota)return grupo(r.doc,r.itens,{nome,prova:prova(r),vence:r.vence,total:r.total});
  return q.valor&&(nota||q.certeza!=='baixa')?grupo('cupom',[q],{nome}):null}
async function daFoto(f,aviso){let o=await OLHO.foto(f,aviso);const c=ctx(),mini=await OLHO.miniatura(f).catch(()=>null),x={nome:f.name||'foto',foto:mini};
  for(const t of o.codigos){const p=L.pix(t);if(p)return{...doTexto({oque:'pix',pix:p}),...x};const b=L.deBarras(t,H());if(b){const k=L.conta(o.texto,c);return grupo('conta',[k&&k.codigo===b.codigo||k&&k.valor===b.valor?{...k,codigo:b.codigo,certo:b.ok&&!k.alerta.length}:{...L.contaDoBoleto(b,H()),desc:k?.desc||''}],x)}}
  const bol=L.achaBoleto(o.texto,H());if(bol)return grupo('conta',[L.conta(o.texto,c)||L.contaDoBoleto(bol,H())],x);
  let q=L.cupom(o.texto,c);const nota=o.codigos.map(t=>L.qrNota(t)).find(Boolean);
  // sem certeza do total: lê de novo, agora supondo colunas, e fica com a leitura melhor
  if(q.certeza==='baixa'&&!(nota&&nota.valor)){const o2=await OLHO.foto(f,a=>aviso?.({...a,t:'Lendo de novo, com mais calma'}),'4'),q2=L.cupom(o2.texto,c);if(q2.valor&&(q2.certeza!=='baixa'||!q.valor))q=q2;else if(q2.valor&&q2.valor!==q.valor)q.outros=[...new Set([q2.valor,...q.outros])].slice(0,6);o=o.texto.length>o2.texto.length?o:o2}
  // foto de uma lista (extrato, fatura): mais de três linhas com data e valor, e não os itens de uma nota
  const r=L.extrato(o.texto.split('\n'),c);if(r.itens.length>3&&!L.umaCompra(o.texto,q,r))return grupo(r.doc,r.itens,{...x,prova:prova(r),vence:r.vence,total:r.total});
  if(nota){q.ref=nota.ref;q.link=nota.link;if(nota.valor){q.valor=nota.valor;q.data=nota.data||q.data;q.certeza='alta'}}
  if(!q.valor&&!q.ref)throw erro('Não achei o valor nesta foto. Tente de novo com mais luz, com a nota reta e ocupando a tela toda.');return grupo('cupom',[q],x)}
async function texto(f){const b=await f.arrayBuffer(),u=new TextDecoder('utf-8').decode(b);return u.includes('\ufffd')?new TextDecoder('windows-1252').decode(b):u}
async function leArquivo(f,aviso){const ini=new Uint8Array(await f.slice(0,5).arrayBuffer()),pdf=ini[0]===37&&ini[1]===80&&ini[2]===68&&ini[3]===70;if(f.size>30e6)throw erro('O arquivo passa de 30 MB. Baixe só o mês que você quer.');
  if(pdf){const b=await f.arrayBuffer();let senha='',m='';for(;;){try{const d=await OLHO.pdf(b,{senha,aviso}),g=doPdf(d,f.name,f.contexto);if(!g)throw erro('Abri o arquivo, mas não achei lançamentos nem conta para pagar.',{claude:true});return g}catch(e){if(!e.senha)throw e;m=e.message;senha=await pedeSenha(m,f.name);if(!senha)throw erro('',{cancelou:true});telaLendo()}}}
  if(/^image\//.test(f.type)||/\.(jpe?g|png|webp|heic)$/i.test(f.name))return daFoto(f,aviso);
  const t=await texto(f),c=ctx();if(/<OFX>|<STMTTRN>/i.test(t)){const r=L.ofx(t,c);if(r.itens.length)return grupo(r.doc,r.itens,{nome:f.name,prova:prova(r),vence:r.vence,total:r.total})}
  const v=L.csv(t,c);if(v.itens.length)return grupo(v.doc,v.itens,{nome:f.name,prova:prova(v)});const g=doTexto(L.entende(t,c),f.name);if(g)return g;throw erro(v.erro||'Não reconheci este arquivo. Use PDF, OFX, CSV ou foto.',{claude:true})}
function telaLendo(){folha('Lendo',`<div class="lendo"><p id="passo" role="status">Abrindo</p><progress id="barrinha" max="1" value="0" aria-label="Andamento da leitura"></progress><p class="suave peq">A leitura acontece aqui no aparelho. Nada é enviado. Na primeira vez, o aplicativo baixa o leitor, e isso demora um pouco mais.</p></div>`)}
const aviso=a=>{const p=$('#passo'),b=$('#barrinha');if(p&&p.textContent!==a.t)p.textContent=a.t;if(b)b.value=a.p};
function pedeSenha(m,nome){return new Promise(s=>{let feito=false;const fim=v=>{if(!feito){feito=true;s(v)}},d=folha('PDF com senha',`<form class="campos" id="fSenha"><p>${h(m)} Muitos bancos usam os primeiros números do CPF. A senha serve só para abrir agora: ela não fica guardada.</p><label>Senha de ${h(nome)}<input name="senha" type="password" autocomplete="off" required></label><button class="forte">Abrir o arquivo</button></form>`),f=$('#fSenha',d);
  f.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();fim(f.senha.value)});d.addEventListener('close',()=>fim(''),{once:true});f.senha.focus()})}
async function recebe(lista){lista=[...lista].filter(Boolean);if(!lista.length)return;telaLendo();const ruins=[];let n=0;for(const f of lista)try{const g=await leArquivo(f,aviso);if(g){E.fila.push(g);n++}}catch(e){if(!e.cancelou)ruins.push([f.name,e.message||'erro ao ler',e.claude])}
  await guardaFila().catch(()=>{});fecha();if(n)irConferir();
  if(ruins.length)folha('Não consegui ler',`${ruins.map(([a,m])=>`<p style="margin-top:8px"><b>${h(a)}</b><br>${h(m)}</p>`).join('')}<p style="margin-top:14px">O Claude costuma ler o que o aplicativo não consegue. Envie o arquivo a ele junto com o pedido pronto e cole a resposta aqui.</p><div class="botoes"><a class="bt forte" href="#claude/ler">Ver o pedido pronto</a><button data-f="fecha">Fechar</button></div>`)}
const irConferir=()=>{if(location.hash==='#conferir')mostra();else location.hash='conferir'};
async function enfileira(g){if(!g)return avisa('Não achei nada para anotar neste texto.');E.fila.push(g);await guardaFila().catch(()=>{});irConferir()}
FACA.arquivos=async i=>{const l=[...i.files];i.value='';await recebe(l)};
FACA.colar=async()=>{let t='';try{t=await navigator.clipboard.readText()}catch(e){/* sem permissão: a pessoa cola à mão */}if(t.trim())return recebeTexto(t);
  folha('Colar',`<form class="campos" data-form="colar"><label>Cole aqui <small>Serve aviso do banco, código de boleto, Pix copia e cola, lista de gastos ou resposta do Claude.</small><textarea name="t" required style="min-height:160px"></textarea></label><button class="forte">Ler o texto</button></form>`)};
FORM.colar=(f,v)=>{fecha();recebeTexto(v.t)};
async function recebeTexto(t){const r=L.entende(t,ctx());if(r&&r.oque==='frase'){const k=t.length>60?L.conta(t,ctx()):null;if(k)return enfileira(grupo('conta',[k],{nome:'texto colado'}));if(r.frase.valor){E.frase=t;if(APP.rota()[0]==='lancar')mostra();else location.hash='lancar';return}return avisa('Não achei valor neste texto.')}return enfileira(doTexto(r,'texto colado'))}

/* ---------- conferir ---------- */
// antes de mostrar, compara cada item com o que já está anotado
function prepara(g){const d=D(),livres=new Set([...d.lanc,...E.fila.flatMap(x=>x.itens.map(i=>({...i,id:'fila'})))]);
  g.itens=g.itens.filter(x=>x.tipo!=='pergunta').map((x,i)=>{const o={...x,desc:nomeBonito(x.desc),id:'novo'+i,usar:true,motivo:''};
    if(o.tipo==='pago'){const y=E.itens.get(o.conta)||{};return{...o,tipo:'gasto',valor:o.valor||y.valor||y.parcela||0,cat:y.cat||'casa',paga:{id:o.conta,mes:o.data.slice(0,7),nome:y.nome||o.desc},conta:undefined}}
    if(o.tipo==='conta'){const ja=d.contas.find(c=>c.codigo&&c.codigo===o.codigo||C.parecido(c.nome,o.desc)>=.5&&C.contasDoMes({contas:[c]},o.data.slice(0,7)).some(y=>Math.abs(C.dias(y.data,o.data))<=8));if(ja)o.ja=ja.id;return o}
    const p=C.contaPaga(o,d);if(p&&!p.pago){o.paga={id:p.id,mes:p.mes,nome:p.nome}}
    // cada lançamento já anotado explica uma linha só: dois cafés iguais no mesmo extrato continuam sendo dois
    const r=C.repetido(o,[...livres]),certo=r&&(r.igual||r.com.data===o.data&&C.parecido(r.com.desc,o.desc)>=.5);if(r&&(certo||r.com.origem!==o.origem)){livres.delete(r.com);o.usar=false;o.motivo=certo?'Já está anotado':`Parece com ${r.com.desc||'um lançamento'} do dia ${C.dataBr(r.com.data)}, que já está anotado`}
    if(p&&p.pago&&p.pago.valor===o.valor){o.usar=false;o.motivo=`${p.nome} já está carimbada como paga`}
    if(o.cat==='fora'&&!o.paga){o.usar=false;o.motivo=o.motivo||'Pagamento de fatura ou transferência: não é gasto novo'}
    return o});
  if(g.doc==='fatura'){const c=formas().filter(f=>f.tipo==='cartao');g.forma=g.forma||(c.length===1?c[0].id:'');g.poe=true}return g}
const TITULO={fatura:'Fatura do cartão',extrato:'Extrato do banco',lista:'Lista de lançamentos',cupom:'Nota fotografada',conta:'Conta para pagar',pix:'Pix para conferir'};
function caixaProva(g){const p=g.prova,n=g.itens.filter(x=>!(x.tipo==='entrada'&&x.cat==='fora')).length;if(!['fatura','extrato'].includes(g.doc))return'';
  if(!p)return`<div class="prova sem">${ic('info')}<p>Este documento não traz um total que eu consiga conferir. Compare a quantidade de linhas com o original.</p></div>`;
  if(p.bate)return`<div class="prova">${ic('certo')}<p><b>A soma bate.</b> ${g.doc==='fatura'?`As ${n} linhas de compra dão o total da fatura: ${R(p.total)}.`:`Do saldo de ${R(p.ini)} ao de ${R(p.fim)}, não falta nada.`}</p></div>`;
  return`<div class="prova nao">${ic('alerta')}<p><b>A soma não bate: ${p.dif>0?'faltam':'sobram'} ${R(Math.abs(p.dif))}.</b> Compare com o documento antes de guardar. Alguma linha pode ter ficado de fora ou ter sido lida errado.</p></div>`}
function linhaItem(x,k,i){const ent=x.tipo==='entrada',a=`data-g="${k}" data-i="${i}"`;return`<li class="item${x.usar?'':' sai'}"><input type="checkbox" data-ch="usa" ${a} data-k="u${k}-${i}"${x.usar?' checked':''} aria-label="Guardar ${h(x.desc||'item')}, ${R(x.valor)}"><button class="abre" data-f="ajusta" ${a} data-k="a${k}-${i}"><span class="d">${h(x.desc||'Sem nome')}</span><small class="suave" style="display:block;font-weight:400">${C.dataBr(x.data)}${x.parc?`, parcela ${x.parc.n} de ${x.parc.de}`:''}${x.tipo==='conta'?', conta a pagar':''}</small></button><span class="v${ent?' entra':''}">${ent?'+ ':''}${R(x.valor)}</span>
  ${x.usar&&x.tipo==='gasto'&&!x.paga?selCat(x.cat,`data-ch="catFila" ${a} data-k="c${k}-${i}" aria-label="Categoria de ${h(x.desc)}"`):''}${x.motivo?`<p class="obs">${h(x.motivo)}.</p>`:''}${x.usar&&x.paga?`<p class="obs">Paga a conta <b>${h(x.paga.nome)}</b> de ${C.nomeMes(x.paga.mes).replace(/ de \d+/,'')}. <button class="leve" style="min-height:44px;padding:4px" data-f="naoPaga" ${a}>Não é essa</button></p>`:''}</li>`}
function umaLista(g,k){const n=g.itens.filter(x=>x.usar).length,sem=g.itens.filter(x=>x.usar&&x.tipo==='gasto'&&!x.paga&&!x.cat).length,cart=formas().filter(f=>f.tipo==='cartao');
  return`${caixaProva(g)}<form data-form="guardaLista" data-g="${k}">${g.doc==='fatura'?`<div class="campos">${cart.length?`<label>De qual cartão?<select name="forma" data-ch="formaGrupo" data-g="${k}">${opc([...cart.map(f=>[f.id,f.nome]),['novo','Outro cartão']],g.forma||'')}</select></label>`:''}${!cart.length||g.forma==='novo'?`<label>Nome do cartão<input name="novoCartao" required maxlength="30" placeholder="Cartão da Ana"></label>`:''}${g.total&&g.vence?`<label class="marca"><input type="checkbox" name="poe"${g.poe?' checked':''}><span>Pôr a fatura em Contas: ${R(g.total)}, vence ${C.dataBr(g.vence)}</span></label>`:''}</div>`:''}
  <div class="papel" style="margin-top:16px;padding-block:6px"><ul>${g.itens.map((x,i)=>linhaItem(x,k,i)).join('')}</ul></div>${sem?`<p style="margin-top:12px">${sem===1?'1 gasto está sem categoria':sem+' gastos estão sem categoria'}. Escolha agora, ou ${sem===1?'ele vai':'eles vão'} para Outros.</p>`:''}
  <div class="botoes"><button class="forte"${n?'':' disabled'}>${n===0?'Nada marcado':n===1?'Guardar 1 lançamento':`Guardar ${n} lançamentos`}</button><button type="button" data-f="marcaTudo" data-g="${k}">${n===g.itens.length?'Desmarcar todos':'Marcar todos'}</button><button type="button" class="leve apaga" data-f="descarta" data-g="${k}">Descartar</button></div></form>`}
function umSo(g,k){const x=g.itens[0],conta=x.tipo==='conta';return`${g.foto?`<div class="lugarFila" data-g="${k}"></div>`:''}
  ${g.pix?`<div class="prova${g.pix.ok?' sem':' nao'}">${ic(g.pix.ok?'info':'alerta')}<p>${g.pix.ok?`<b>Quem recebe: ${h(nomeBonito(g.pix.nome)||'não informado')}</b>${g.pix.cidade?`, ${h(nomeBonito(g.pix.cidade))}`:''}. Compare com o nome que o seu banco mostrar antes de pagar.`:'<b>Este código Pix está quebrado ou foi alterado.</b> Não pague. Peça outro a quem vai receber.'}</p></div>`:''}
  ${conta?x.alerta?.length?`<div class="prova nao">${ic('alerta')}<p><b>${x.alerta.map(h).join(' ')}</b> Não pague antes de falar com quem emitiu a conta, por um telefone que você já conhece.</p></div>`:x.certo?`<div class="prova">${ic('certo')}<p><b>O código de barras confere</b> com o valor e o vencimento. No aplicativo do banco, veja se o nome de quem recebe é o mesmo do papel.</p></div>`:'':''}
  ${!conta&&!g.pix&&x.certeza==='baixa'?`<div class="prova nao">${ic('alerta')}<p><b>Não tenho certeza do valor.</b> Compare com a nota.</p></div>`:''}
  ${x.motivo?`<div class="prova sem">${ic('info')}<p>${h(x.motivo)}.</p></div>`:''}${x.ja?`<div class="prova sem">${ic('info')}<p>${h((E.itens.get(x.ja)||{}).nome||'Esta conta')} já está em Contas. Vou só atualizar o valor deste mês.</p></div>`:''}
  <form class="campos" data-form="guardaUm" data-g="${k}"><div class="dois"><label>Valor${valorCampo('valor',x.valor,`required data-k="v${k}"`)}</label><label>${conta?'Vencimento':'Dia'}<input type="date" name="data" required value="${x.data}"></label></div>
  ${x.outros?.length?`<div><p class="peq suave">Outros valores que li na nota:</p><div class="fichas">${x.outros.map(v=>`<button type="button" data-f="trocaValor" data-g="${k}" data-v="${v}" style="min-height:44px;padding:6px 12px">${R(v)}</button>`).join('')}</div></div>`:''}
  <label>${conta?'De quem é a conta':g.pix?'Para que é':'Onde foi'}<input name="desc" required maxlength="80" value="${h(x.desc||'')}"></label><div class="${conta?'':'dois'}"><label>Categoria${selCat(x.cat,'name="cat" required')}</label>${conta?'':`<label>Como pagou${selForma(x.forma)}</label>`}</div>
  ${conta&&!x.ja?`<label class="marca"><input type="checkbox" name="mensal"> Chega todo mês</label>`:''}${g.foto&&!conta?`<label class="marca"><input type="checkbox" name="foto" checked> Guardar a foto junto</label>`:''}
  <div class="botoes"><button class="forte">${conta?x.ja?'Atualizar a conta':'Guardar em Contas':'Guardar gasto'}</button>${x.codigo?`<button type="button" data-f="copia" data-t="${h(x.codigo)}">Copiar o código</button>`:''}${/^https:/.test(x.link||'')?`<a class="bt" href="${h(x.link)}" target="_blank" rel="noopener noreferrer">Abrir a nota no site da Fazenda</a>`:''}<button type="button" class="leve apaga" data-f="descarta" data-g="${k}">Descartar</button></div></form>`}
TELAS.conferir=()=>E.fila.length?`${volta('lancar','Lançar')}<h1>Conferir</h1><p class="estreita" style="margin-top:6px">Nada entra no orçamento sem o seu OK. Toque em um item para corrigir.</p><div class="estreita">${E.fila.map((g,k)=>`<section><h2>${TITULO[g.doc]||'Lançamentos'}</h2>${g.nome&&!['boleto','Pix'].includes(g.nome)?`<p class="peq">${h(g.nome)}</p>`:''}${['cupom','conta','pix'].includes(g.doc)?umSo(g,k):umaLista(g,k)}</section>`).join('')}</div>`:`${volta('lancar','Lançar')}<h1>Tudo conferido</h1><p style="margin:8px 0 16px">Não há nada esperando o seu OK.</p><a class="bt forte" href="#lancar">Lançar mais</a>`;

const item=b=>E.fila[b.dataset.g]?.itens[b.dataset.i];
const remenda=()=>{guardaFila().catch(()=>{});mostra()};
FACA.usa=i=>{item(i).usar=i.checked;remenda()};
FACA.naoPaga=b=>{const x=item(b);x.paga=null;if(x.cat==='fora')x.cat='';remenda()};
FACA.marcaTudo=b=>{const g=E.fila[b.dataset.g],t=g.itens.every(x=>x.usar);g.itens.forEach(x=>{x.usar=!t});remenda()};
FACA.formaGrupo=s=>{E.fila[s.dataset.g].forma=s.value;remenda()};
FACA.trocaValor=b=>{const f=b.closest('form'),x=E.fila[b.dataset.g].itens[0],v=+b.dataset.v;x.outros=[x.valor,...x.outros.filter(y=>y!==v)].filter(Boolean);x.valor=v;x.certeza='boa';f.elements.valor.value=R(v,true);const g=E.fila[b.dataset.g];g.itens[0]={...x,desc:f.elements.desc.value,data:f.elements.data.value,cat:f.elements.cat.value,forma:f.elements.forma?.value||''};remenda()};
// corrigiu um, corrige os iguais da mesma lista
FACA.catFila=s=>{const g=E.fila[s.dataset.g],x=item(s),k=C.chaveRegra(x.desc);x.cat=s.value;x.mudou=true;let n=0;if(k)for(const y of g.itens)if(y!==x&&y.tipo==='gasto'&&!y.mudou&&C.chaveRegra(y.desc)===k&&y.cat!==s.value){y.cat=s.value;n++}remenda();if(n)avisa(`Mudei também ${n===1?'outro igual':`outros ${n} iguais`}.`)};
FACA.ajusta=b=>{const x=item(b);folha('Corrigir',`<form class="campos" data-form="ajuste" data-g="${b.dataset.g}" data-i="${b.dataset.i}">${lado('tipo',[['gasto','Saiu'],['entrada','Entrou']],x.tipo==='entrada'?'entrada':'gasto')}<div class="dois"><label>Valor${valorCampo('valor',x.valor,'required')}</label><label>Dia<input type="date" name="data" required value="${x.data}"></label></div><label>Nome<input name="desc" maxlength="80" value="${h(x.desc)}"></label><div class="dois"><label>Parcela<input name="n" type="number" inputmode="numeric" min="1" max="60" value="${x.parc?.n||''}" placeholder="1"></label><label>de<input name="de" type="number" inputmode="numeric" min="1" max="60" value="${x.parc?.de||''}" placeholder="1"></label></div><button class="forte">Corrigir</button></form>`)};
FORM.ajuste=(f,v)=>{const x=item(f),val=C.centavos(v.valor);if(!val||val<0)return avisa('Escreva o valor. Exemplo: 45,90');const era=x.tipo;Object.assign(x,{valor:val,data:v.data,desc:v.desc.trim(),usar:true,motivo:''});if(x.tipo!=='conta')x.tipo=v.tipo;if(era!==x.tipo){x.paga=null;x.cat=x.tipo==='entrada'?'':C.categoria(x.desc,cfg().regras)}if(+v.de>1&&+v.n>=1&&+v.n<=+v.de)x.parc={n:+v.n,de:+v.de};else delete x.parc;
  const g=E.fila[f.dataset.g];if(g.prova){const s=g.itens.filter(y=>!(g.doc==='fatura'&&y.tipo==='entrada'&&y.cat==='fora')).reduce((a,y)=>a+(y.tipo==='entrada'?1:-1)*y.valor,0),alvo=g.doc==='fatura'?-g.prova.total:g.prova.fim-g.prova.ini;g.prova.dif=g.doc==='fatura'?s-alvo:alvo-s;g.prova.bate=Math.abs(g.prova.dif)<=1}fecha();remenda()};
const guardaAntes=l=>l.map(x=>E.itens.get(x.id)||{...x,apagado:true});
async function some(k){E.fila.splice(k,1);await guardaFila().catch(()=>{})}
FACA.descarta=async b=>{const k=+b.dataset.g,g=E.fila[k];await some(k);mostra();avisa('Descartado.',{r:'Desfazer',f:async()=>{E.fila.splice(k,0,g);remenda()}})};
FORM.guardaLista=async(f,v)=>{const k=+f.dataset.g,g=E.fila[k],c=cfg(),lista=[],regras={...c.regras};let formasN=c.formas||[],forma=g.forma||'',mudaCfg=false;
  if(g.doc==='fatura'){if(v.novoCartao!==undefined){forma=C.novoId();formasN=[...formasN,{id:forma,nome:v.novoCartao.trim(),tipo:'cartao',...(g.vence?{vence:+g.vence.slice(8)}:{})}];mudaCfg=true}else forma=v.forma||forma}
  const contas=new Map(),pega=id=>contas.get(id)||E.itens.get(id);let n=0;
  for(const x of g.itens.filter(y=>y.usar)){n++;if(x.tipo==='conta'){lista.push(novaConta(x));continue}const l=novoLanc(x,{pessoa:x.pessoa||'',forma:x.tipo==='entrada'?'':forma||x.forma||(/pix/.test(C.chao(x.desc))?(formas().find(y=>y.tipo==='pix')||{}).id||'pix':''),origem:x.origem||g.doc});
    if(x.paga&&pega(x.paga.id)){contas.set(x.paga.id,carimba(pega(x.paga.id),x.paga.mes,{data:x.data,valor:x.valor}));l.conta=x.paga.id;if(l.cat==='outros')l.cat='casa'}
    if(x.mudou&&x.cat&&C.categoria(x.desc,regras)!==x.cat){const q=C.chaveRegra(x.desc);if(q){regras[q]=x.cat;mudaCfg=true}}lista.push(l)}
  // a fatura entra em Contas como um boleto só. Ela não soma de novo, porque as compras já foram contadas uma a uma
  if(g.doc==='fatura'&&v.poe&&g.total&&g.vence){const m=g.vence.slice(0,7),a=D().contas.find(x=>x.tipo==='fatura'&&x.forma===forma),nome='Fatura '+(formasN.find(x=>x.id===forma)?.nome||'do cartão'),b=a||{id:C.novoId(),t:'conta',nome,cat:'outros',repete:'mensal',desde:m,tipo:'fatura',forma,pagos:{},valor:0,essencial:false,criado:H()};contas.set(b.id,{...b,dia:+g.vence.slice(8),valores:{...b.valores,[m]:g.total},...(g.codigo?{codigo:g.codigo}:{})})}
  lista.push(...contas.values());if(mudaCfg)lista.push({id:'cfg',t:'cfg',...c,formas:formasN,regras});const antes=guardaAntes(lista);await salva(lista,true);await some(k);const u=lista.filter(x=>x.t==='lanc').map(x=>x.data).sort().pop();if(u)E.mes=u.slice(0,7);
  if(E.fila.length)mostra();else location.hash='inicio';avisa(n===1?'1 lançamento guardado.':`${n} lançamentos guardados.`,{r:'Desfazer',f:async()=>{E.fila.splice(k,0,g);await salva(antes,true);await guardaFila();irConferir()}})};
FORM.guardaUm=async(f,v)=>{const k=+f.dataset.g,g=E.fila[k],x=g.itens[0],valor=C.centavos(v.valor);if(!valor||valor<0)return avisa('Escreva o valor. Exemplo: 45,90');const lista=[];let msg;
  if(x.tipo==='conta'){const a=x.ja&&E.itens.get(x.ja),m=v.data.slice(0,7);const n=a?a.repete==='mensal'?{...a,valores:{...a.valores,[m]:valor},...(x.codigo?{codigo:x.codigo}:{})}:{...a,valor,data:v.data,...(x.codigo?{codigo:x.codigo}:{})}:{...novaConta({...x,desc:v.desc.trim(),valor,data:v.data,dia:+v.data.slice(8),cat:v.cat,repete:v.mensal?'mensal':'unica'})};lista.push(n);msg=a?`${n.nome}: valor de ${C.nomeMes(m).replace(/ de \d+/,'')} atualizado.`:`${n.nome} entrou em Contas.`}
  else{const parc=x.parc?{...x.parc}:null,l=novoLanc({...x,tipo:'gasto',valor,data:v.data,desc:v.desc.trim(),cat:v.cat,forma:v.forma,parc});if(g.foto&&v.foto){l.foto=C.novoId();if(!E.exemplo)await G.arquivos.grava({id:l.foto,blob:g.foto,data:v.data}).catch(()=>{delete l.foto})}lista.push(l);const c=v.cat!==x.cat?ensina(l,x.cat):null;if(c)lista.push(c);msg=`${l.desc}, ${R(l.valor)}: guardado.`}
  const antes=guardaAntes(lista);await salva(lista,true);await some(k);E.mes=v.data.slice(0,7);if(E.fila.length)mostra();else location.hash=x.tipo==='conta'?'contas':'inicio';
  avisa(msg,x.tipo==='conta'?{r:'Pôr na agenda',f:()=>raiz.MAIS.folhaAgenda([C.contasDoMes(D(),v.data.slice(0,7)).find(c=>c.id===lista[0].id)])}:{r:'Desfazer',f:async()=>{E.fila.splice(k,0,g);await salva(antes,true);await guardaFila();irConferir()}})};

// depois de cada desenho da tela: mostra as fotos da fila e o cartão da frase que ficou no campo
let urls=[];function liga(m){urls.forEach(u=>URL.revokeObjectURL(u));urls=[];m.querySelectorAll('.lugarFila').forEach(e=>{const b=E.fila[e.dataset.g]?.foto;if(!b)return;const u=URL.createObjectURL(b);urls.push(u);e.innerHTML=`<img class="foto" alt="Foto que você enviou" src="${u}">`});
  if(!m.querySelector('#frase')||!E.frase)return;if(!E.achado||E.deste!==deste())return entendeAgora();$('#entendi').innerHTML=cartao(E.achado);const x=$('.exemplos');if(x)x.hidden=true}
raiz.ENTRADA={liga,recebe,recebeTexto,enfileira,grupo,doPdf,resposta,fala,naFila,leArquivo};
})(window);
