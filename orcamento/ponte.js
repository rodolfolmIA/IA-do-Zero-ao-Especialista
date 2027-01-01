// PONTE: liga o aplicativo à conta Google da própria família, por um pequeno programa (ponte/Codigo.gs) que mora na planilha dela.
// O endereço e a chave ficam só neste aparelho. Nada passa por servidor do curso: é o celular da família falando com o Google da família.
(raiz=>{
'use strict';
const{E,D,H,h,ic,$,cfg,avisa,TELAS,FACA,FORM,volta,mostra,ctx}=APP,C=CONTAS,G=GUARDA,L=LEITOR;
const URLBOA=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,200}\/exec$/,LOTE=300;
let P=null,rodando=false,relogio=null,sujos=new Set(),estado='';
const ligada=()=>!!P&&!E.exemplo;
const guarda=()=>P?G.arquivos.grava({id:'ponte',...P,sujos:[...sujos]}):G.arquivos.tira('ponte');
async function abre(){try{const x=await G.arquivos.le('ponte');if(x&&URLBOA.test(x.url)){const{sujos:s,id,...r}=x;P=r;sujos=new Set(s||[]);
    // a versão anterior do aplicativo pulava extratos e linhas do banco que outro aparelho mandou: busca tudo de novo, uma vez
    if(!(P.tipos>=2)){P.tipos=2;P.cursor=0}}}catch(e){/* sem banco */}}
const erro=m=>new Error(m);
async function chama(acao,dados={},limite=70000){if(!P)throw erro('O Google da família não está ligado.');const a=new AbortController(),t=setTimeout(()=>a.abort(),limite);let r;
  try{r=await fetch(P.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({chave:P.chave,acao,...dados}),redirect:'follow',credentials:'omit',referrerPolicy:'no-referrer',signal:a.signal})}
  catch(e){throw erro(navigator.onLine===false?'Sem internet agora. Tento de novo quando ela voltar.':e.name==='AbortError'?'O Google demorou demais. Tente de novo.':'Não consegui falar com a planilha da família. Confira se ela ainda está publicada.')}finally{clearTimeout(t)}
  let j;try{j=await r.json()}catch(e){throw erro('A planilha respondeu algo que não entendi. Publique de novo o código da ponte.')}
  if(!j||j.ok!==true){const m={chave:'A chave não vale mais. Peça um link novo na planilha da família.',espera:'Houve muitas tentativas com chave errada. Espere 15 minutos.',acao:'O código da planilha está antigo. Cole a versão nova.',semclaude:'A chave do Claude ainda não foi colocada na planilha.',agenda:'Falta ligar o serviço de agenda na planilha. Veja o guia.',gmail:'Falta ligar o serviço de Gmail na planilha. Veja o guia.',grande:'O arquivo é grande demais para a ponte.'}[j?.erro]||j?.erro||'erro desconhecido';throw erro(m)}
  return j}

/* ---------- dois celulares, um orçamento ---------- */
// o código antigo da planilha (versão 1) recusa, sem avisar, extrato, linha do banco e parcela. Esses registros esperam aqui até ela ser atualizada
const espera=x=>!(P.versao>=2)&&(x.t==='extrato'||x.t==='mov'||x.id.includes('.')),podem=()=>[...sujos].filter(i=>E.itens.has(i)&&!espera(E.itens.get(i))),presos=()=>[...sujos].filter(i=>E.itens.has(i)&&espera(E.itens.get(i))).length;
// manda o que mudou aqui, recebe o que mudou lá. Em cada registro vale a mudança mais nova
async function sincroniza(avisar){if(!ligada()||rodando)return;rodando=true;estado='';try{let voltas=0;
    // o relógio deste celular já esteve adiantado: traz a hora da mudança para agora
    const tarde=[...sujos].map(i=>E.itens.get(i)).filter(x=>x&&x.mudado>Date.now()+60000).map(x=>({...x,mudado:Date.now()}));if(tarde.length){await G.grava(tarde);tarde.forEach(x=>E.itens.set(x.id,x))}
    if(!(P.versao>=2)&&Date.now()-(P.viu||0)>36e5)await ola();
    for(;;){const ids=podem().slice(0,LOTE),itens=ids.map(i=>E.itens.get(i)).filter(G.valido),r=await chama('sincroniza',{desde:P.cursor||0,itens});if(!ligada())break;
      const j=G.junta([...E.itens.values()].filter(x=>!(P.primeira&&x.id==='cfg')),(r.itens||[]).filter(G.valido));if(P.primeira&&(r.itens||[]).some(x=>x.id==='cfg'))P.primeira=false;if(j.grava.length){await G.grava(j.grava);for(const x of j.grava)E.itens.set(x.id,x);E.v++}
      for(const x of itens)if(E.itens.get(x.id)?.mudado===x.mudado)sujos.delete(x.id);for(const i of[...sujos])if(!E.itens.has(i)||!G.valido(E.itens.get(i)))sujos.delete(i);
      P.cursor=r.cursor;P.ultima=Date.now();if(P.primeira&&!r.mais){P.primeira=false;if(E.itens.has('cfg'))sujos.add('cfg')}await guarda();if(j.grava.length&&!digitando())mostra();if(!r.mais&&!podem().length||++voltas>200)break}
    if(avisar){avisa('Os celulares estão iguais.');mostra()}}
  catch(e){estado=e.message;if(avisar)avisa(e.message)}finally{rodando=false;if(APP.rota()[0]==='google')mostra()}}
// não redesenha a tela enquanto alguém escreve: a mudança aparece na próxima
const digitando=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')||$('#folha').open;
function agenda(){if(!ligada())return;clearTimeout(relogio);relogio=setTimeout(()=>sincroniza(),3500)}
const sujar=ids=>{if(!P)return;ids.forEach(i=>sujos.add(i));guarda().catch(()=>{});agenda()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ligada()&&Date.now()-(P.ultima||0)>60000)sincroniza()});addEventListener('online',()=>sincroniza());

/* ---------- ligar por link ---------- */
const doTexto=t=>{const m=/#ponte=([^&\s]+)&chave=([\w-]{16,80})(?=\s|$)/.exec(t||'');if(!m)return null;let url='';try{url=decodeURIComponent(m[1])}catch(e){return null}return URLBOA.test(url)?{url,chave:m[2]}:null};
function doEndereco(){if(!/^#ponte=/.test(location.hash))return null;const x=doTexto(location.hash);history.replaceState(null,'',location.pathname+location.search+'#google');return x}
// no iPhone, o link do e-mail abre no Safari, que guarda dados separados do aplicativo instalado: por isso dá para colar
FORM.ligaLink=(f,v)=>{const x=doTexto(v.link);if(!x)return avisa('Este não é o link da ponte. Copie o endereço do botão que chegou no e-mail.');f.reset();oferece(x)};
function oferece(x){if(!x)return;E.oferta=x;APP.folha('Ligar este celular?',`<p>Este link liga o aplicativo à <b>planilha da família</b>, na conta Google de quem criou a ponte. Os lançamentos deste celular vão para lá, e os de lá vêm para cá.</p><p style="margin-top:10px">Só continue se você ou alguém da família gerou este link agora.</p><div class="botoes"><button class="forte" data-f="aceitaPonte">Ligar este celular</button><button data-f="fecha">Agora não</button></div>`)}
FACA.aceitaPonte=async()=>{const x=E.oferta;APP.fecha();if(E.exemplo){location.hash='sair';return}P={url:x.url,chave:x.chave,cursor:0,primeira:true,tipos:2};sujos=new Set(E.itens.keys());sujos.delete('cfg');try{await ola();location.hash='google';mostra();avisa('Ligado. Estou juntando os dados.');await sincroniza();if(!cfg().pronto)mostra()}catch(e){P=null;await guarda().catch(()=>{});mostra();avisa(e.message)}};
const ola=async()=>{const r=await chama('ola');const v=+r.versao||1;if(v>=2&&!(P.versao>=2))for(const x of E.itens.values())if(x.t==='extrato'||x.t==='mov'||x.id.includes('.'))sujos.add(x.id);
  P.versao=v;P.viu=Date.now();P.nome=r.nome||'';P.claude=!!r.claude;P.resumo=!!r.resumo;await guarda()};
const esquece=()=>{P=null;sujos=new Set();estado='';G.arquivos.tira('ponte').catch(()=>{})};
FACA.desliga=()=>{esquece();mostra();avisa('Desligado. Os dados continuam neste celular e na planilha.')};
FACA.sincro=async()=>{try{await ola()}catch(e){estado=e.message;mostra();return avisa(e.message)}sincroniza(true)};

/* ---------- contas que chegam por e-mail ---------- */
const deB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const remetente=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/["']/g,'').trim()||String(s||'').replace(/^.*?([^@<\s]+)@([\w-]+).*$/,'$2');
FACA.emails=async b=>{b.disabled=true;const p=$('#passoEmail');let achou=0,ruins=0;try{const x=await G.arquivos.le('vistos'),vistos=new Set(x?.ids||[]);p.textContent='Procurando no marcador "Contas da casa"';const r=await chama('emails',{dias:40}),l=(r.emails||[]).filter(e=>!vistos.has(e.id));
    for(const[i,e]of l.entries()){p.textContent=`Lendo ${i+1} de ${l.length}: ${e.assunto.slice(0,50)}`;const de=remetente(e.de),c={...ctx(),remetente:de,assunto:e.assunto};let g=null;
      for(const a of(e.anexos||[]).filter(a=>/pdf/i.test(a.tipo+a.nome)).slice(0,3)){try{const y=await chama('anexo',{mensagem:e.id,anexo:a.n}),f=new File([deB64(y.dados)],a.nome,{type:'application/pdf'});f.contexto={remetente:de,assunto:e.assunto};g=await ENTRADA.leArquivo(f)}catch(k){/* PDF com senha ou ilegível: tenta o texto do e-mail */}if(g)break}
      if(!g){const k=L.conta(e.texto||'',c);if(k)g=ENTRADA.grupo('conta',[k],{});else{const a=L.aviso(e.texto||'',c);if(a)g=ENTRADA.grupo('lista',[a],{})}}
      if(g){for(const x of[].concat(g)){x.nome=`E-mail: ${e.assunto}`.replace(/\d{6,}/g,'…').slice(0,90);E.fila.push(x)}achou++}else ruins++;vistos.add(e.id)}
    await G.arquivos.grava({id:'vistos',ids:[...vistos].slice(-800)});await APP.guardaFila();APP.fecha();if(achou){location.hash='conferir';avisa(`${achou} ${achou===1?'e-mail virou conta':'e-mails viraram contas'}. Confira antes de guardar.`)}else{mostra();avisa(l.length?`Li ${l.length}, mas não achei conta em ${ruins===1?'nenhum':'nenhum deles'}.`:'Nenhum e-mail novo no marcador.')}}
  catch(e){p.textContent='';avisa(e.message)}finally{b.disabled=false}};

/* ---------- agenda da família ---------- */
FACA.ponteAgenda=async b=>{b.disabled=true;try{const ev=MAIS.eventos(E.paraAgenda).map(e=>({...e,regra:e.mensal?A.regra(e.dia):''}));const r=await chama('agendar',{eventos:ev});APP.fecha();avisa(`${r.novos} ${r.novos===1?'aviso novo':'avisos novos'} e ${r.mudados} ${r.mudados===1?'atualizado':'atualizados'} na agenda Contas da casa.`)}catch(e){avisa(e.message)}finally{b.disabled=false}};
const A=AGENDA;

/* ---------- pedir ao Claude pela ponte ---------- */
FACA.lerClaude=async i=>{const f=i.files[0];i.value='';if(!f)return;const p=$('#passoClaude');try{if(f.size>9e6)throw erro('O arquivo passa de 9 MB. Mande menos páginas.');let b=f;if(/^image\//.test(f.type))b=await OLHO.miniatura(f,1800);p.textContent='O Claude está lendo. Costuma levar menos de um minuto.';const u=new Uint8Array(await b.arrayBuffer());let s='';for(let k=0;k<u.length;k+=32768)s+=String.fromCharCode(...u.subarray(k,k+32768));
    const r=await chama('ler',{tipo:/^image\//.test(b.type)?'image/jpeg':'application/pdf',dados:btoa(s)},120000),itens=L.doClaude(r.texto,ctx());if(!itens.length)throw erro('O Claude não achou lançamentos neste arquivo.');p.textContent='';await ENTRADA.enfileira(ENTRADA.grupo('lista',itens.map(x=>({...x,origem:'claude'})),{nome:'Lido pelo Claude: '+(f.name||'foto')}))}catch(e){p.textContent='';avisa(e.message)}};
FACA.resumoLiga=async c=>{try{await chama('resumo',{ligado:c.checked});P.resumo=c.checked;await guarda();avisa(c.checked?'Toda segunda de manhã, o resumo chega no e-mail de quem criou a planilha.':'Resumo desligado.')}catch(e){c.checked=!c.checked;avisa(e.message)}};

/* ---------- tela ---------- */
TELAS.google=()=>`${volta('mais','Mais')}<h1>Google da família</h1><div class="estreita">${ligada()?`<div class="prova${estado?' nao':''}">${ic(estado?'alerta':'certo')}<p><b>${estado?h(estado):'Ligado'}${!estado&&P.nome?` à planilha ${h(P.nome)}`:''}.</b> ${P.ultima?`Última troca às ${new Date(P.ultima).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}.`:''} ${podem().length?`${podem().length} ${podem().length===1?'mudança espera':'mudanças esperam'} para subir.`:''}</p></div>${presos()?`<div class="prova sem">${ic('alerta')}<p><b>O código da planilha é o antigo.</b> Os extratos do banco e as parcelas das compras ainda não vão para os outros aparelhos. Quem criou a planilha cola o código novo uma vez, no computador. <a href="ponte/guia.html#atualizar" target="_blank" rel="noopener">Ver como atualizar</a></p></div>`:''}
  <section class="papel"><h2>Celulares iguais</h2><p style="margin-top:6px">Quem tiver o link da planilha vê e lança no mesmo orçamento.</p><div class="botoes"><button class="forte" data-f="sincro">Juntar agora</button></div></section>
  <section class="papel"><h2>Contas do e-mail</h2><p style="margin-top:6px">Leio só as mensagens com o marcador <b>Contas da casa</b> do Gmail. Crie um filtro lá para marcar as contas sozinho.</p><div class="botoes"><button data-f="emails">${ic('email',20)} Procurar contas novas</button></div><p id="passoEmail" class="peq" role="status" style="margin-top:8px"></p></section>
  <section class="papel"><h2>Agenda</h2><p style="margin-top:6px">Os vencimentos vão para uma agenda chamada <b>Contas da casa</b>. No Google Agenda, você a compartilha com a família.</p><div class="botoes"><a class="bt" href="#agenda">${ic('agenda',20)} Escolher as contas</a></div></section>
  <section class="papel"><h2>Resumo toda segunda</h2><label class="marca" style="margin-top:6px"><input type="checkbox" data-ch="resumoLiga"${P.resumo?' checked':''}>Mandar por e-mail o que vence na semana e quanto já saiu</label></section>
  ${P.claude?`<section class="papel"><h2>Ler com o Claude</h2><p style="margin-top:6px">Para o documento que o aplicativo não conseguiu ler. O arquivo vai para a API do Claude, com a chave que vocês puseram na planilha, e tem custo por uso.</p><div class="botoes"><label class="bt" style="position:relative">${ic('balao',20)} Escolher foto ou PDF<input type="file" accept="image/*,application/pdf" data-ch="lerClaude" style="position:absolute;opacity:0;width:1px;height:1px;min-height:0"></label></div><p id="passoClaude" class="peq" role="status" style="margin-top:8px"></p></section>`:''}
  <section><h2>Desligar</h2><p>Este celular para de trocar dados. Nada é apagado.</p><div class="botoes"><button class="apaga" data-f="desliga" style="flex:0 1 auto">Desligar deste celular</button></div></section>`
  :`<p style="margin-top:8px">É opcional. Com um pequeno programa na planilha de vocês, o aplicativo ganha três coisas:</p><ul class="linhas papel" style="margin-top:12px"><li><span class="q">${ic('gente',22)}<span>Dois ou mais celulares no mesmo orçamento</span></span></li><li><span class="q">${ic('email',22)}<span>Contas que chegam no Gmail, prontas para conferir</span></span></li><li><span class="q">${ic('agenda',22)}<span>Vencimentos na agenda da família, todos de uma vez</span></span></li></ul>
  <section><h2>Como ligar</h2><ol class="passos"><li><span>Siga o <a href="ponte/guia.html" target="_blank" rel="noopener">guia da ponte</a>, no computador. Você copia um código para a sua planilha e autoriza na sua conta.</span></li><li><span>Na planilha, escolha <b>Orçamento</b>, <b>Ligar um celular</b>. O link chega no seu e-mail.</span></li><li><span>Abra o link <b>neste celular</b> e confirme.</span></li></ol><form class="campos" data-form="ligaLink" style="margin-top:18px"><label>O link abriu fora do aplicativo? <small>acontece no iPhone</small><input name="link" required autocomplete="off" placeholder="Cole o link aqui"></label><button class="forte">Ligar com este link</button></form><p class="peq suave" style="margin-top:12px">Os dados ficam na conta Google de vocês. O curso não recebe nada.</p></section>
  <section><h2>Sem instalar nada</h2><p>Dá para usar a agenda e o e-mail agora: ponha cada conta na <a href="#agenda">agenda do celular</a>, mande o <a href="#resumo">resumo por e-mail</a> ou peça ao <a href="#claude/email">Claude</a> para achar as contas no Gmail.</p></section>`}</div>`;

raiz.PONTE={abre,ligada,agenda,sincroniza,sujar,esquece,doEndereco,oferece,URLBOA,config:()=>P};
})(window);
