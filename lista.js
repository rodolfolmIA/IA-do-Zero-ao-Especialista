// A tela da lista do mês (vitrine.js e projetos.js) e da equipe da casa (equipe.js): nas aulas de Skills, de Agentes e de GitHub, e na página #lista.
// Aqui não há dado nenhum: para mudar a lista, mude vitrine.js ou projetos.js.
window.LISTA=({$,$$,E,X,copia,app,ico,zipa})=>{
const V=window.VITRINE,Q=window.EQUIPE,P=V.P;
const DE={Anthropic:'da Anthropic',Vercel:'da Vercel',Canva:'da Canva','Mercado Pago':'do Mercado Pago',VoltAgent:'da VoltAgent','Tribe AI':'da Tribe AI','este curso':'deste curso',...P.DE},de=x=>DE[x.de]||'de '+x.de;
const tipo=x=>x.t==='projeto'?`Projeto ${de(x)}, licença ${x.ex.lic.split(',')[0]}`:x.qt?`${x.t==='conjunto'?'Conjunto':'Time'} com ${x.qt} ${x.t==='conjunto'?'skills':'agentes'}, ${de(x)}`:`${V.TIPO[x.t]}${x.t==='time'?',':''} ${de(x)}`;
// as três partes da lista: o que muda de uma para a outra
const ONDE=['Onde você usa o Claude?',[['','Tanto faz'],['app','Site ou aplicativo'],['code','Claude Code']]];
const PT={
 skills:{so:'Skills',nome:'skills e conjuntos',leitor:'Skills e conjuntos de skills',h:'#lista',aula:'skills',ico:'chave',estas:'Comece por estas',todas:'Todas',q:ONDE,
  tit:'As melhores skills do momento',sub:`A lista de ${V.mes}, por tipo de projeto. Cada ficha segue os cinco passos da bancada: diz quando usar, o cuidado, o primeiro pedido e como saber se valeu.`,
  fer:['kit','Monte o seu kit com esta lista'],lingua:'As instruções destas skills estão em inglês, e o Claude responde em português.'},
 agentes:{so:'Agentes',nome:'agentes e times',leitor:'Agentes e times de agentes',h:'#lista-agentes',aula:'agentes',ico:'avental',estas:'Comece por estes',todas:'Todos',q:ONDE,
  tit:'Os melhores agentes do momento',sub:`A lista de ${V.mes}. Agente tem chave na mão: antes do que ele faz, olhe o que ele alcança.`,
  fer:['agente','Faça o seu na Fábrica de agente'],lingua:'As instruções destes agentes estão em inglês, e o Claude responde em português. Só a equipe da casa foi escrita em português.'},
 projetos:{so:'Projetos',nome:'projetos do GitHub',leitor:'Projetos do GitHub',h:'#lista-projetos',aula:'github',ico:'tubo',estas:'Comece por estes',todas:'Todos',q:['Como você quer usar?',P.USO],
  tit:'Os melhores projetos do GitHub no momento',sub:`A lista de ${V.mes}. São programas abertos, feitos por outras pessoas, que completam o que o Claude faz. Cada ficha segue os cinco passos da bancada e diz o que a licença deixa fazer.`,
  fer:['raiox','Passe um projeto no Raio X'],lingua:`${P.itens.filter(x=>x.pt).length} dos ${P.itens.length} têm português, inteiro ou em parte. Nos outros, cole a página no Claude e peça a tradução.`}};
const PARTES=Object.keys(PT),ST=Object.fromEntries(PARTES.map(k=>[k,{p:'comece',o:''}]));   // o filtro continua o mesmo entre a aula e a página
const total=k=>V.doTipo(k).length;
const quais=(k,s=ST[k])=>(s.p==='comece'?V.comece[k].map(V.acha):V.filtra(k,{proj:s.p==='todas'?'':s.p})).filter(x=>!s.o||x.onde.includes(s.o));
const fichas=(nome,ops,v)=>`<div class="b-op">${ops.map(([k,t])=>`<label><input type="radio" name="${nome}" value="${k}"${k===v?' checked':''}><span>${E(t)}</span></label>`).join('')}</div>`;

/* ---------- uma gaveta: fechada, diz o que é; aberta, segue os cinco passos ---------- */
const alcance=x=>`<span class="g-al">${V.alcance(x).map(a=>`<span class="p${a.p}">${E(a.n)}</span>`).join('')}</span>`;
const frente=(n,sub,f,al)=>`<summary><span class="g-n"><b>${E(n)}</b><small>${E(sub)}</small></span><span class="g-f">${E(f)}</span>${al}<span class="g-px" aria-hidden="true"></span></summary>`;
const gaveta=x=>`<details class="g-i" id="lista-${x.id}" data-id="${x.id}">${frente(x.n,tipo(x),x.f,alcance(x))}<div class="g-d"></div></details>`;
const PASSO=(a,b,c)=>`<div><dt>${a}</dt><dd><b>${b}</b> ${c}</dd></div>`,mi=s=>s[0].toLowerCase()+s.slice(1),sai=(u,t)=>`<a href="${E(u)}" target="_blank" rel="noopener">${E(t)}</a>`;
const bolha=(t,cls='')=>`<div class="pr${cls}"><div>${E(t)}</div><button type="button" data-cop>Copiar pedido</button></div>`;
const lista=(l,ord)=>`<${ord?'ol':'ul'}>${l.map(t=>`<li>${t}</li>`).join('')}</${ord?'ol':'ul'}>`;
const comando=l=>`<div class="g-cm"><pre tabindex="0"><code>${l.map(E).join('\n')}</code></pre><button type="button" data-cod>Copiar comando${l.length>1?'s':''}</button></div>`;
function instala(x){const i=V.instala(x),app=x.onde.includes('app'),code=x.onde.includes('code'),l=[];
  if(i.casa)return`<h3>Como pôr no Claude</h3><p><b>Sem instalar:</b> abra uma conversa nova e cole a versão para o chat.</p><p><b>No aplicativo, em tarefas:</b> baixe o pacote. Em Plugins, toque em Adicionar e em “Fazer upload do plugin”.</p><p><b>No Claude Code:</b> guarde os arquivos em <code>.claude/agents/</code>.</p><div class="ops"><button type="button" class="bx" data-ezip hidden>Baixar a equipe (.zip)</button><button type="button" data-ver>Ver os seis, um por um</button></div><p class="av" role="status"></p>`;
  if(i.vem)l.push(`<p>${E(i.vem)}</p>`);
  if(app&&i.app.length)l.push(`<p><b>No site e no aplicativo</b></p>${lista(i.app.map(E),1)}${i.zip?`<p><a href="${E(i.zip)}" target="_blank" rel="noopener">Baixar o .zip da fonte</a></p>`:''}`);
  if(code&&i.cod.length)l.push(`<p><b>No Claude Code</b></p>${comando(i.cod)}`);
  if(code&&i.ped)l.push(`<p><b>${app?'No Claude Code':'Peça ao Claude Code'}</b></p>${bolha(i.ped,' g-pd')}`);
  if(i.obs)l.push(`<p class="nota">${E(i.obs)}</p>`);
  if(!app)l.push('<p class="nota">Funciona no Claude Code, que também roda dentro do aplicativo do computador.</p>');
  else if(/^(agente|time)$/.test(x.t))l.push('<p class="nota">No aplicativo, agentes trabalham nas tarefas, e não no chat.</p>');
  return`<h3>Como pôr no Claude</h3>${l.join('')}<p><a href="${E(i.ver)}" target="_blank" rel="noopener">${E(i.verT)}</a></p>`}
// projeto do GitHub: por onde começar e o que a licença deixa fazer
const comecar=x=>`<h3>Por onde começar</h3>${lista(x.ini.map(E),1)}<p>${[x.site&&sai(x.site,'Página oficial'),sai(V.codigo(x),'Ver no GitHub')].filter(Boolean).join('<br>')}</p>`;
const licenca=x=>{const[,deixa,pede,at]=V.licenca(x);return`<h3>Licença: ${E(x.ex.lic)}</h3>${lista([['Deixa',deixa],['Pede em troca',pede],['Atenção',at]].map(([a,b])=>`<b>${a}:</b> ${E(mi(b))}`))}`};
const dentro=x=>{const n=V.numeros(x),pj=x.t==='projeto',so=x.selo==='anthropic'||x.selo==='curso'||/^comunidade/.test(x.de);return`<div class="g-e"><p><b>Por que entrou.</b> ${E(x.pq)}</p>${pj?`<p class="g-m"><b>Com o Claude.</b> ${E(x.cl)}</p>`:''}<dl class="g-p">${PASSO('Riscar','Use quando:',E(mi(x.r)))}${PASSO('Separar','Cuidado.',E(x.s))}${PASSO('Provar','Primeiro pedido',bolha(x.p)+(x.sem?`<p>${E(x.sem)}</p>`:''))}${PASSO('Medir','Valeu se:',E(mi(x.m)))}${PASSO('Assinar','Decida:','fica, ajusta ou sai. Anote a data em que vai rever.')}</dl></div>
  <div class="g-l">${pj?comecar(x):''}${x.traz?`<h3>O que traz${pj?', entre outras coisas':x.qt>x.traz.length?`, entre ${x.qt}`:''}</h3>${lista(x.traz.map(([a,b])=>`<code>${E(a)}</code> ${E(b)}`))}`:''}<h3>${pj?'O que pede de você':'O que alcança'}</h3>${lista(V.alcance(x).map(a=>`<b>${E(a.n)}.</b> ${E(a.d)}`))}${pj?licenca(x):instala(x)}<p class="nota">Quem faz: ${E(x.de)}${so?'':', '+E(V.SELO[x.selo])}.${x.pt?x.pt===2?' Uma parte está em português.':' Tem português.':''}${n.length?` Em ${V.visto}: ${E(n.join(', '))}.`:''}</p></div>`};

/* ---------- a lista com os filtros ---------- */
const filtro=(k,s=ST[k],T=PT[k])=>`<div class="g-fi"><fieldset class="b-c"><legend>Qual é o seu projeto?</legend>${fichas('g-p-'+k,[['comece',T.estas],...V.PROJ,['todas',T.todas]],s.p)}</fieldset><fieldset class="b-c"><legend>${E(T.q[0])}</legend>${fichas('g-o-'+k,T.q[1],s.o)}</fieldset></div>`;
const conta=(k,n)=>`${n} de ${total(k)} ${PT[k].nome}${/^(comece|todas)$/.test(ST[k].p)?'':', do que mais serve para o que menos serve'}. Abra uma linha para ver o cuidado e o primeiro pedido.`;
const vazio='<p class="g-v">Nada na lista para essa combinação. Escolha “Tanto faz” ou outro projeto.</p>';
const corpo=k=>{const l=quais(k);return l.map(gaveta).join('')||vazio};
const velha=()=>V.vencida()?`<p class="s-viu g-ve">A última revisão foi em ${V.visto}. Antes de instalar, confira a página de cada item na fonte.</p>`:'';
const tabela=k=>`<div class="g" data-lista="${k}">${velha()}${filtro(k)}<p class="nota" role="status">${conta(k,quais(k).length)}</p><div class="g-ls">${corpo(k)}</div></div>`;
function ligaTabela(d){const k=d.dataset.lista,s=ST[k],ls=$('.g-ls',d);
  $('.g-fi',d).onchange=e=>{s[e.target.name[2]]=e.target.value;ls.innerHTML=corpo(k);$('[role=status]',d).textContent=conta(k,quais(k).length)};
  abre(ls,i=>dentro(V.acha(i.dataset.id)))}
// o miolo de cada gaveta só é montado quando ela abre
function abre(d,faz){d.addEventListener('toggle',e=>{const i=e.target,m=$('.g-d',i);if(!i.open||!m||m.firstChild)return;m.innerHTML=faz(i);$$('.bx',m).forEach(b=>b.hidden=!X.podeBaixar())},true);
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=b.closest('.g-i');
    if('cop'in b.dataset)return copia(b,b.previousElementSibling.textContent);if('cod'in b.dataset)return copia(b,$('code',b.parentNode).textContent);
    if('ezip'in b.dataset)return baixa(b,...zipDaEquipe());
    if('ver'in b.dataset){const q=$('#equipe');if(!q)return location.hash='#lista-equipe';q.scrollIntoView();$('h2',q).focus({preventScroll:true})}
    if('md'in b.dataset){const a=Q.daCasa(i.dataset.e);return baixa(b,a.nome+'.md',Q.montaAgente(a).md)}
    if('cmd'in b.dataset)return copia(b,Q.montaAgente(Q.daCasa(i.dataset.e)).md);if('cola'in b.dataset)return copia(b,Q.montaAgente(Q.daCasa(i.dataset.e)).cola)})}
const zipDaEquipe=()=>{const[n,l]=Q.equipeZip();return[n,zipa(l)]};
async function baixa(b,nome,dado){const av=$('.av',b.closest('.ops').parentNode);try{await X.salvaArq(nome,dado);av.textContent='Arquivo pronto.'}catch(x){av.textContent=X.erroArq(x,'Não foi possível salvar aqui. Use “Copiar” e cole em um arquivo de texto.')}}

/* ---------- blocos das aulas ---------- */
const bloco=(k,T=PT[k])=>`<section class="g-b" id="lista-do-mes"><h2 class="p-t" tabindex="-1">${T.tit}</h2><p>${T.sub}</p>${tabela(k)}<div class="ops g-ir"><button type="button" class="pri" data-ir="${T.fer[0]}">${T.fer[1]}</button><a class="bt" href="${T.h}">Como escolhemos e o que mudou</a></div><p class="nota">Revista em ${V.visto}. ${T.lingua}</p></section>`;
// a tabela das licenças: na aula "GitHub do zero" e na página dos projetos. O texto mora em projetos.js, o mesmo das fichas e do Raio X
const licencas=()=>`<h2 class="p-t" tabindex="-1">O que cada licença deixa você fazer</h2><p>Público não quer dizer livre. Quem manda é o arquivo LICENSE, na primeira página do repositório. Da que pede menos para a que pede mais:</p>${X.tab(['Licença','Deixa você','Pede em troca','Atenção'],Object.values(P.LIC))}<p class="nota">É um resumo para orientar, e não um parecer. Vai vender ou distribuir? Leia a licença inteira e procure quem entende de contrato.</p>`;
const chaves=a=>a.ch.includes('web')?['Busca na web',1]:['Só lê',0];
const equipe=()=>`<section class="g-b" id="equipe"><h2 class="p-t" tabindex="-1">A equipe da casa: seis agentes prontos</h2><p>Em português, para o trabalho de qualquer pessoa. Nenhum tem a chave de mudar arquivo. Use hoje: copie a versão para o chat e cole em uma conversa nova.</p><div class="g-ls">${Q.EQUIPE.map(a=>{const[c,p]=chaves(a);return`<details class="g-i" id="equipe-${a.nome}" data-e="${a.nome}">${frente(a.t,V.PAPEL[a.pap]==='Confere'?'Confere o que está pronto':'Faz uma parte do trabalho',a.m,`<span class="g-al"><span class="p${p}">${c}</span></span>`)}<div class="g-d"></div></details>`}).join('')}</div><div class="ops g-ir"><button type="button" class="bx" data-ezip hidden>Baixar os seis em um pacote (.zip)</button></div><p class="av" role="status"></p></section>`;
const miolo=a=>{const{md}=Q.montaAgente(a);return`<div class="g-e"><p><b>Para usar no chat.</b> Copie, abra uma conversa nova, cole e anexe o material. A conversa nova não viu como você fez, e é isso que ajuda.</p><div class="ops"><button type="button" class="pri" data-cola>Copiar a versão para o chat</button></div><p class="g-m"><b>Para chamar no Claude Code ou em uma tarefa</b></p>${bolha(a.p)}<p class="g-m"><b>A prova, antes de confiar.</b> ${E(a.prova)}</p></div><div class="g-l"><h3>${E(a.nome)}.md</h3><pre class="g-md" tabindex="0"><code>${E(md)}</code></pre><div class="ops"><button type="button" data-cmd>Copiar o arquivo</button><button type="button" class="bx" data-md hidden>Baixar</button></div><p class="av" role="status"></p><p class="nota">No Claude Code, guarde em <code>.claude/agents/</code>.</p></div>`};
// liga tudo o que estiver na tela: chamada pela aula e pela página
function liga(){$$('[data-lista]').forEach(ligaTabela);const q=$('#equipe');if(q){abre(q,i=>miolo(Q.daCasa(i.dataset.e)));$$('.bx',q).forEach(b=>b.hidden=!X.podeBaixar())}}

/* ---------- página: a lista inteira, a régua e o que mudou ---------- */
function pagina(h){const id=h.slice(6),x=V.acha(id),k=x?V.parte(x):/^(agentes|equipe)$/.test(id)?'agentes':id==='projetos'?'projetos':'skills',T=PT[k],G=V.regua(k),pj=k==='projetos';let z=0;const cor=()=>z++%2?'sup w':'w';
  if(x&&!quais(k).includes(x))ST[k]={p:'todas',o:''};
  app.innerHTML=`<div class="cab w"><section class="g-cb"><div style="display:block"><h1>A lista do mês</h1><p>As melhores skills, os melhores agentes e os melhores projetos do GitHub de ${V.mes}: para quê, com que cuidado e por onde começar.</p><p><b>Revista em ${V.visto}.</b></p></div>${ico(T.ico)}</section></div>
  <div class="${cor()}"><section><div class="g-ab" role="navigation" aria-label="Partes da lista">${PARTES.map(a=>`<a href="${PT[a].h}"${a===k?' aria-current="page"':''}>${PT[a].so}<small>${total(a)} na lista</small></a>`).join('')}</div><h2 class="leitor">${T.leitor}</h2>${tabela(k)}<div class="ops g-ir"><a class="bt pri" href="#bancada-${T.fer[0]}">${T.fer[1]}</a><a class="bt" href="#aula-${T.aula}">Abrir a aula</a></div><p class="nota">${T.lingua}</p></section></div>
  ${k==='agentes'?`<div class="${cor()}">${equipe()}</div>`:pj?`<div class="${cor()}"><section class="g-b">${licencas()}</section></div>`:''}
  <div class="${cor()}"><section><h2>Como escolhemos</h2><ol class="g-cr">${G.criterios.map(c=>`<li><div><b>${E(c[0])}</b><p>${E(c[1])}</p></div></li>`).join('')}</ol><p class="s-viu g-ve"><b>O limite desta lista.</b> ${E(G.limite)}</p></section></div>
  <div class="${cor()}"><section><h2>Como a lista se atualiza</h2><div class="pt g-tr"><div><h3>1. O robô vigia</h3><p>Todo começo de mês, um programa visita a fonte de cada item: ${pj?'a licença mudou, o projeto parou, foi arquivado?':'mudou o arquivo, a licença, o que ele alcança?'} Ele só avisa.</p></div><div><h3>2. O Claude propõe</h3><p>Lê as mudanças, procura o que apareceu de novo e escreve uma proposta: entra, sai ou muda, com o motivo.</p></div><div><h3>3. Uma pessoa aprova</h3><p>Nada muda aqui sem o “sim” de quem responde pelo curso. É o mesmo passo que você usa com o Claude: quem assina é gente.</p></div></div>
  <h3 class="g-h3">${pj?'E os projetos que você usa?':'E o seu kit?'}</h3><p>Faça o mesmo uma vez por mês. Este pedido revê o que você já usa:</p>${bolha(G.REVER,' g-rv')}${pj?'':'<p class="nota">Para comparar com calma, use a <a href="#doc-ficha-com-e-sem">ficha com e sem</a>, na biblioteca.</p>'}</section></div>
  <div class="${cor()}"><section><h2>O que mudou</h2><ol class="g-hi">${V.hist.map(hist).join('')}</ol><h2 class="g-h3">Ficaram de fora, e por quê</h2><dl class="g-fo">${G.fora.map(([a,b,u])=>`<div><dt>${u&&u[0]!=='#'?sai(u,a):E(a)}</dt><dd>${E(b)}${u&&u[0]==='#'?` <a href="${E(u)}">Abrir a aula</a>`:''}</dd></div>`).join('')}</dl><h2 class="g-h3">Fontes</h2><ul class="lk">${G.fonte.map(f=>`<li>${sai(f[1],f[0])}</li>`).join('')}</ul></section></div>`;
  liga();$('.g-rv button').onclick=e=>copia(e.target,G.REVER);
  const alvo=x?$('#lista-'+CSS.escape(x.id)):id==='equipe'?$('#equipe'):null;if(x)alvo.open=true;return alvo}
const hist=h=>{const l=[...h.entrou.map(n=>`<li><b>Entrou:</b> ${E(n)}</li>`),...h.saiu.map(([n,m])=>`<li><b>Saiu:</b> ${E(n)}. ${E(m)}</li>`),...h.mudou.map(m=>`<li><b>Mudou:</b> ${E(m)}</li>`)];return`<li><b>${h.em}. ${E(h.t)}</b>${h.nota?`<p>${E(h.nota)}</p>`:''}${l.length?`<ul>${l.join('')}</ul>`:''}</li>`};
return{bloco,equipe,licencas,liga,pagina,_t:{quais,ST,tipo}}};
