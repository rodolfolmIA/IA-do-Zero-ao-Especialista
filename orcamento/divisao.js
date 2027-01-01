// DIVISÃO: o cartão "Como o mês se divide", a tela por dentro, a escolha da régua e o destino do dinheiro sem dono.
// A conta está em regua.js. Aqui fica só a tela. Nenhum texto daqui dá bronca: a régua se ajusta à casa, e não o contrário.
(raiz=>{
'use strict';
const{E,D,H,h,ic,$,cfg,salvaCfg,muda,avisa,folha,fecha,TELAS,FACA,FORM,selCat,valorCampo,volta,mesTopo,mostra}=APP,C=CONTAS,G=REGUA,R=C.reais,guardado=MAIS.guardado;
const TRES=['nec','des','fut'],LEG=[...TRES,'escolher','sem'],ORD=['nec','des','escolher','sem','fut'],mesDe=m=>C.nomeMes(m).replace(/ de \d+$/,''),cent=n=>String(Math.round(n))+'%';
// a pergunta que decide, a mesma da aula
const PERGUNTA={nec:'Se eu parar de pagar, a casa sente neste mês.',des:'Dá para esperar um mês sem prejuízo.',fut:'Deixa a casa mais livre daqui a um ano.'};
const doMes=()=>G.doMes(D(),E.mes,H());

/* ---------- a fita do mês em cima da régua ---------- */
// necessidades encostam no começo e futuro encosta no fim: cada ponta é lida contra o risco dela. Passou do que entra? A fita passa da régua
const pau=(q,de)=>{const a=q[0],b=q[0]+q[1],x=de?de[0]:a,y=de?de[0]+de[1]:b,n=[[a/2,x/2,q[0]],[(a+b)/2,(x+y)/2,q[1]],[(b+100)/2,(y+100)/2,q[2]]];return`<i style="left:${a}%;--de:${x}%"></i><i style="left:${b}%;--de:${y}%"></i>${n.map(([p,d,t])=>t>=8?`<b style="left:${p}%;--de:${d}%">${t}</b>`:'').join('')}`};
function regua(m){const base=Math.max(m.renda,m.nec+m.des+m.fut+m.escolher)||1,l=ORD.filter(k=>m[k]>0);
  return`<div class="regua" role="img" aria-label="${l.map(k=>`${G.NOME[k]}, ${cent(m.pct[k])}`).join('. ')}. A régua é ${G.nomeRegua(m.q)}."><div class="rg-fita">${l.map(k=>`<i class="p-${k}" style="width:${(m[k]/base*100).toFixed(2)}%"></i>`).join('')}</div><div class="rg-pau${E.reguaDe?' anda':''}" style="width:${(m.renda/base*100).toFixed(2)}%">${pau(m.q,E.reguaDe)}</div></div>`}
const legenda=(m,todas)=>`<dl class="linhas">${LEG.filter(k=>TRES.includes(k)||m[k]>0).map(k=>`<div><dt><i class="p-${k}"></i><span>${G.NOME[k]} <small class="suave">${cent(m.pct[k])}</small></span></dt><dd>${R(m[k])}</dd></div>`).join('')}${m.passou?`<div><dt class="ruim">Passa do que entra</dt><dd class="ruim">${R(m.passou)}</dd></div>`:''}</dl>`;

/* ---------- o passo do mês: um só, e some se a pessoa quiser ---------- */
const visto=()=>guardado('passoRegua')===H().slice(0,7);
function botao(b,classe){if(!b)return'';const[t,f,x]=b;return f==='limites'||f==='familia'?`<a class="bt ${classe}" href="#${f}">${h(t)}</a>`:`<button class="${classe}" data-f="${f}" data-k="passo"${x?` data-id="${h(x)}"`:''}>${h(t)}</button>`}
const passo=m=>m.modo==='foi'||visto()?null:G.passo(m);
FACA.passoDepois=()=>{guardado('passoRegua',H().slice(0,7));mostra();avisa('Combinado. O próximo passo aparece no mês que vem.')};

/* ---------- o cartão da tela Início ---------- */
function cartao(){const m=doMes();if(m.vazio||!m.pct)return'';const p=passo(m);
  return`<section><div class="cab"><h2>Como o mês se ${m.modo==='foi'?'dividiu':'divide'}</h2><a href="#regua">Ver por dentro</a></div><div class="papel" style="margin-top:12px">${regua(m)}${legenda(m)}${p?`<div class="passo"><p>${h(p.t)}</p>${p.b?`<div class="botoes">${botao(p.b,'forte')}<button class="leve" data-f="passoDepois">Agora não</button></div>`:''}</div>`:''}</div></section>`}

/* ---------- por dentro ---------- */
const MODO={combinado:'Vale o combinado: as contas, os limites dos envelopes, as dívidas e o que vai para Guardar.',gasto:'Vale o que já saiu. Com limites nos envelopes, a conta fica pronta no dia 1º.',foi:''};
const detalhe=(x,m)=>x.tipo==='conta'||x.tipo==='divida'?x.pago?'paga':`dia ${+x.data.slice(8)}`:x.tipo==='cat'?x.semLimite?`sem limite, já saíram ${R(x.saiu)}`:m.modo==='combinado'?x.saiu>x.valor?`já saíram ${R(x.saiu)}: passou ${R(x.saiu-x.valor)}`:x.saiu?`já saíram ${R(x.saiu)}`:'nada saiu ainda':'':x.tipo==='extra'?'além das parcelas':'todo mês';
function item(x,m){const i=x.tipo==='cat'?x.id:x.tipo==='conta'?'contas':x.tipo==='guardar'?'guardar':'dividas',s=detalhe(x,m),c=`<span class="ico">${ic(i,21)}</span><span class="d">${h(x.nome)}${s?`<small>${s}</small>`:''}</span><b>${x.semLimite?'':R(x.valor)}</b>`;
  return x.presa?`<li><div class="linhaP">${c}</div></li>`:`<li><button class="linhaP" data-f="parte" data-id="${x.tipo}:${h(x.id)}" data-k="parte:${h(x.id)}"><span class="so-leitor">Mudar de parte: </span>${c}${ic('fora',18)}</button></li>`}
function parte(m,k){const l=m.itens.filter(x=>x.parte===k),v=m[k],a=m.alvo?.[k]||0,mx=Math.max(v,a,1),dif=v-a,fut=k==='fut',ok=fut?dif>=0:dif<=0;if(k==='escolher'&&!l.length)return'';
  return`<section class="papel parte p3-${k}"><div class="cab"><h2><i class="p-${k}"></i>${G.NOME[k]}</h2><b>${R(v)}</b></div>${a||k!=='escolher'?`<div class="rg-alvo" aria-hidden="true"><i class="p-${k}" style="width:${(v/mx*100).toFixed(1)}%"></i><span style="left:${(a/mx*100).toFixed(1)}%"></span></div><p class="peq">${fut?'Na régua, pelo menos':'Na régua, até'} ${R(a)}. ${ok?`<b class="bom">${fut?'Em dia.':'Cabe.'}</b>`:`<b class="ruim">${fut?'Faltam':'Passa'} ${R(Math.abs(dif))}.</b>`}${m.modo==='combinado'?` Já saíram ${R(m.saiu[k])}.`:''}</p>`:'<p class="peq">Toque e diga em que parte cada um entra.</p>'}${l.length?`<ul>${l.map(x=>item(x,m)).join('')}</ul>`:`<p class="peq suave" style="margin-top:10px">${k==='des'?'Nada aqui. Um envelope para o que dá gosto também faz parte do plano.':k==='fut'?'Nada aqui ainda. Comece com um valor pequeno em Guardar.':'Nada aqui ainda.'}</p>`}</section>`}
function dentro(){const m=doMes(),topo=`${volta('inicio','Início')}<div class="topo"><h1>Como o mês se ${m.modo==='foi'?'dividiu':'divide'}</h1>${mesTopo()}</div>`,aviso=`<p class="peq seloDados" style="margin-top:22px">${ic('cadeado',22)}<span><b>${FICHA.aviso[0]}</b> Esta conta é feita no seu aparelho, e as regras da LGPD são respeitadas. <a href="#sobre">Veja como</a></span></p>`;
  if(m.vazio||!m.pct)return`${topo}<div class="papel vazio" style="margin-top:12px"><p>${m.vazio?'Ainda não há o que dividir neste mês. Anote as contas ou encha os envelopes.':'Diga quanto entra no mês para a régua aparecer.'}</p><a class="bt forte" href="#${m.vazio?'limites':'familia'}">${m.vazio?'Encher os envelopes':'Dizer quanto entra'}</a></div>${aviso}`;
  const p=passo(m),solto=m.semLimite.reduce((s,x)=>s+x.valor,0);
  return`${topo}<p class="suave" style="margin-top:4px;max-width:62ch">${m.modo==='foi'?`Vale o que saiu de verdade em ${mesDe(E.mes)}.`:MODO[m.modo]} ${m.usaMenor?`A base é ${R(m.renda)}, o menor mês dos últimos seis.${m.rendaMes>m.renda?` Neste mês entram ${R(m.rendaMes-m.renda)} a mais: dê um destino a eles antes de gastar.`:''}`:`A base é ${R(m.renda)}, o que entra no mês.`}</p>
  <div class="duas"><div><div class="papel" style="margin-top:14px">${regua(m)}${legenda(m)}${m.sem?`<div class="botoes"><button data-f="destino" data-k="destino">Dar um destino a ${R(m.sem)}</button></div>`:''}</div>${solto?`<div class="prova sem">${ic('info')}<p>Do dinheiro sem dono, <b>${R(solto)}</b> já saíram em ${m.semLimite.map(x=>h(x.nome)).join(', ')}, que não ${m.semLimite.length>1?'têm':'tem'} limite. <a href="#limites">Dar um limite</a></p></div>`:''}</div>
  <div>${p?`<div class="papel passo" style="margin-top:14px"><h2>O passo deste mês</h2><p>${h(p.t)}</p><div class="botoes">${botao(p.b,'forte')}${p.id==='certo'?'':'<button class="leve" data-f="passoDepois">Agora não</button>'}</div></div>`:''}<div class="papel casa" style="margin-top:14px"><div class="cab"><h2>A régua da casa</h2><a href="#regua/escolher">Mudar</a></div><p><b>${G.nomeRegua(m.q)}</b>: ${m.q[0]}% para necessidades, ${m.q[1]}% para desejos e ${m.q[2]}% para o futuro.</p></div></div></div>
  <div class="partes">${parte(m,'escolher')}${TRES.map(k=>parte(m,k)).join('')}</div>${m.livreDepois&&m.modo!=='foi'?`<p style="margin-top:20px;max-width:62ch">Quando as dívidas acabarem, <b>${R(m.livreDepois)}</b> por mês mudam de nome: de parcela para reserva.</p>`:''}${aviso}`}

/* ---------- mudar um envelope ou uma conta de parte ---------- */
const acha=id=>{const[t,...r]=id.split(':'),i=r.join(':');return doMes().itens.find(x=>x.tipo===t&&x.id===i)};
FACA.parte=b=>{const x=acha(b.dataset.id);if(!x)return;folha(x.nome,`<p>${x.tipo==='conta'?'Vale só para esta conta. Em que parte ela fica melhor?':'Vale para tudo o que entra neste envelope. Em que parte ele fica melhor?'}</p><div class="escolhas">${TRES.map(k=>`<button class="bilhete" data-f="poeParte" data-id="${h(b.dataset.id)}" data-p="${k}"${x.parte===k?' aria-current="true"':''}><span class="q"><b>${G.NOME[k]}</b>${x.parte===k?`<span class="v">${ic('certo',20)} hoje</span>`:''}</span><span class="suave">${PERGUNTA[k]}</span></button>`).join('')}</div>${x.tipo==='cat'?`<p style="margin-top:14px"><a href="#envelope/${h(x.id)}">Ver os gastos deste envelope</a></p>`:`<p style="margin-top:14px"><a href="#conta/${h(x.id)}">Editar esta conta</a></p>`}`)};
FACA.poeParte=async b=>{const x=acha(b.dataset.id),p=b.dataset.p;fecha();if(!x||x.parte===p)return;
  // a escolha igual à de nascença não fica guardada: assim, mudar o envelope ainda muda a conta que o segue
  let volta1;if(x.tipo==='cat'){const antes={...cfg().partes},n={...antes};if(C.PARTE[x.id]===p)delete n[x.id];else n[x.id]=p;volta1=()=>salvaCfg({partes:antes});await salvaCfg({partes:n})}
  else{const a=E.itens.get(x.id),antes=a.parte,pai=x.fatura?'':G.parteDe(x.cat||'casa',cfg().partes);volta1=()=>muda(x.id,{parte:antes});await muda(x.id,{parte:p===pai?undefined:p})}
  avisa(`${x.nome} agora está em ${G.NOME[p]}.`,{r:'Desfazer',f:volta1})};

/* ---------- a régua da casa ---------- */
const PARA=['Quando as necessidades levam até 55% do que entra.','Quando elas levam de 55% a 65%.','Quando elas levam de 65% a 75%. Serve para começar, e não para ficar.'];
async function poeRegua(q,mais){const antes=cfg().regua;E.reguaDe=G.vale(antes?.q)?antes.q:G.PRONTAS[0];await salvaCfg({regua:{...antes,...mais,q}});E.reguaDe=null;return antes}
FACA.usaRegua=async b=>{const q=b.dataset.id.split('/').map(Number),antes=await poeRegua(q);avisa(`A régua da casa agora é ${b.dataset.id}.`,{r:'Desfazer',f:()=>salvaCfg({regua:antes})})};
function escolher(){const m=doMes(),pronta=G.PRONTAS.some(q=>''+q===''+m.q),op=(v,t,corpo,marc,nota)=>`<label><input type="radio" name="q" value="${v}" data-ch="qualRegua"${marc?' checked':''}><b>${t}</b>${corpo}${nota?`<small>${nota}</small>`:''}</label>`,val=q=>{const y=G.reparte(m.renda,q);return`<p>${R(y[0])} para necessidades, ${R(y[1])} para desejos e ${R(y[2])} para o futuro.</p>`};
  return`${volta('regua','Como o mês se divide')}<h1>A régua da casa</h1><p style="margin-top:8px;max-width:62ch">São três partes: necessidades, desejos e futuro. A régua se ajusta à casa, e não o contrário.</p><form class="campos" data-form="regua"><fieldset><legend class="so-leitor">Qual régua usar</legend><div class="ordens reguas">${G.PRONTAS.map((q,i)=>op(G.nomeRegua(q),G.nomeRegua(q),`<div class="rg-pau" aria-hidden="true">${pau(q)}</div>${val(q)}`,''+q===''+m.q,`${PARA[i]}${m.regua&&''+m.regua===''+q?' <b class="bom">É a que combina com a sua casa hoje.</b>':''}`)).join('')}${op('nossa','Do nosso jeito','<p>Vocês escolhem os três números. Juntos, eles dão 100.</p>',!pronta)}</div></fieldset>
  <fieldset class="papel nossa"${pronta?' hidden':''}><legend class="so-leitor">Os três números, em porcentagem</legend><div class="tresN">${TRES.map((k,i)=>`<label>${G.NOME[k]}<input name="n_${k}" type="number" inputmode="numeric" min="0" max="100" value="${m.q[i]}" data-in="somaRegua"></label>`).join('')}</div><p id="somaRegua" role="status"></p></fieldset>
  ${m.menor?`<fieldset class="papel"><legend class="so-leitor">De que valor a conta parte</legend><h2 aria-hidden="true">A conta parte de</h2><label class="marca"><input type="radio" name="base" value="mes"${m.usaMenor?'':' checked'}><span>O que entra no mês <small>${R(m.rendaMes)}</small></span></label><label class="marca"><input type="radio" name="base" value="menor"${m.usaMenor?' checked':''}><span>O menor mês dos últimos seis <small>${R(m.menor)}. Bom para quem ganha diferente a cada mês</small></span></label></fieldset>`:''}<button class="forte">Usar esta régua</button></form>`}
FACA.qualRegua=i=>{const f=i.form;f.querySelector('.nossa').hidden=i.value!=='nossa';FACA.somaRegua(i)};
FACA.somaRegua=i=>{const f=i.form,s=TRES.reduce((t,k)=>t+(+f.elements['n_'+k].value||0),0),p=$('#somaRegua');p.innerHTML=s===100?'<b class="bom">A soma dá 100.</b>':s<100?`A soma dá ${s}. Faltam <b>${100-s}</b>.`:`A soma dá ${s}. Tire <b>${s-100}</b>.`};
FORM.regua=async(f,v)=>{const q=v.q==='nossa'?TRES.map(k=>Math.round(+v['n_'+k]||0)):String(v.q||'').split('/').map(Number);if(!G.vale(q)){f.elements.n_nec?.focus();avisa(`Os três números precisam dar 100. Agora dão ${q.reduce((a,b)=>a+(b||0),0)}.`);return}
  const antes=cfg().regua,de=G.vale(antes?.q)?antes.q:G.PRONTAS[0];await APP.salva({id:'cfg',t:'cfg',...cfg(),regua:{q,base:v.base||antes?.base||'mes'}},true);E.reguaDe=de;location.hash='regua';mostra();E.reguaDe=null;avisa(`A régua da casa agora é ${G.nomeRegua(q)}.`)};
TELAS.regua=arg=>arg==='escolher'&&D().cfg?.pronto&&doMes().pct?escolher():dentro();

/* ---------- um destino para o dinheiro sem dono ---------- */
const naFila=()=>{const v=DIVIDAS.vivas(),o=cfg().estrategia||'avalanche';return v.sort(C.ORDENS[o].f)[0]};
FACA.destino=()=>{const m=doMes(),d=naFila(),caro=d&&d.juros>=2;if(!m.sem)return;
  folha('Um destino para esse dinheiro',`<form class="campos" data-form="destino"><p>${R(m.sem)} estão sem dono neste mês. Mande tudo ou só uma parte. Dá para mudar depois.</p><label>Quanto por mês${valorCampo('valor',m.sem,'required')}</label><fieldset><legend>Para onde vai</legend>
  ${d?`<label class="marca"><input type="radio" name="para" value="divida"${caro?' checked':''}><span>A mais na dívida <small>Primeiro ${h(d.nome)}${d.juros?`, com juro de ${DIVIDAS.pct(d.juros)} ao mês`:''}</small></span></label>`:''}
  <label class="marca"><input type="radio" name="para" value="guardar"${caro?'':' checked'}><span>Guardar <small>${cfg().guardar?`Hoje são ${R(cfg().guardar)} por mês`:'Para o mês ruim e para os planos'}</small></span></label>
  <label class="marca"><input type="radio" name="para" value="envelope"><span>Um envelope <small>Aumenta o limite dele</small></span></label><label class="so-envelope" hidden>Qual envelope${selCat('mercado','name="cat"',false)}</label></fieldset><button class="forte">Dar este destino</button></form>`);
  // estas duas não são envelopes de gasto
  for(const o of document.querySelectorAll('#folha [name=cat] option'))if(['juros','guardar','fora'].includes(o.value))o.remove()};
document.addEventListener('change',e=>{if(e.target.name==='para'){const c=e.target.form.querySelector('.so-envelope');if(c)c.hidden=e.target.value!=='envelope'}});
FORM.destino=async(f,v)=>{const x=C.centavos(v.valor),c=cfg();if(!(x>0))return avisa('Escreva o valor. Exemplo: 150,00');const antes={extra:c.extra||0,guardar:c.guardar||0,limites:c.limites||{}};fecha();
  await salvaCfg(v.para==='divida'?{extra:antes.extra+x}:v.para==='envelope'?{limites:{...antes.limites,[v.cat]:(antes.limites[v.cat]||0)+x}}:{guardar:antes.guardar+x});
  avisa(`${R(x)} por mês agora têm destino: ${v.para==='divida'?'a mais na dívida':v.para==='envelope'?`envelope ${C.nomeCat(v.cat)}`:'Guardar'}.`,{r:'Desfazer',f:()=>salvaCfg(antes)})};

/* ---------- a última dívida acabou ---------- */
// o que saía todo mês para as dívidas: as parcelas das que acabaram no último mês e o valor a mais
const livrou=()=>{const q=D().dividas.filter(d=>d.quitada),m=q.map(d=>String(d.quitada)).sort().pop(),l=q.filter(d=>String(d.quitada)===m);return{l,valor:l.reduce((s,d)=>s+(d.parcela||0),0)+(cfg().extra||0)}};
// a parcela deste mês já saiu. O valor só passa para Guardar no mês que vem, para não sair duas vezes do mesmo mês
function acabou(){const{l,valor}=livrou(),m1=C.maisMes(H().slice(0,7),1);folha('A última dívida acabou',`<form class="campos" data-form="acabou"><p><b>${l.map(d=>h(d.nome)).join(' e ')}</b> ${l.length>1?'estão quitadas':'está quitada'}. Até aqui, ${R(valor)} por mês iam para as dívidas. A casa já vive sem esse dinheiro. Quer mandar para Guardar, a partir de ${mesDe(m1)}?</p><label>Quanto por mês${valorCampo('valor',valor,'required')}</label><button class="forte">Guardar todo mês</button><button type="button" class="leve" data-f="fecha">Agora não</button></form>`)}
FORM.acabou=async(f,v)=>{const x=C.centavos(v.valor);if(!(x>0))return avisa('Escreva o valor. Exemplo: 150,00');const m1=C.maisMes(H().slice(0,7),1);fecha();await salvaCfg({guardarVem:{desde:m1,valor:x}});avisa(`A partir de ${mesDe(m1)}, ${R(x)} por mês vão para Guardar.`,{r:'Desfazer',f:()=>salvaCfg({guardarVem:null})})};
// chegou o mês combinado: o valor entra no que a família guarda, e o combinado some. Apareceu outra dívida? O combinado espera
async function virou(){const g=cfg().guardarVem;if(E.exemplo||!g||H().slice(0,7)<g.desde||DIVIDAS.vivas().length)return;await salvaCfg({guardar:(cfg().guardar||0)+g.valor,extra:0,guardarVem:null,guardou:H().slice(0,7)})}
// a tela Dívidas, quando não resta nenhuma
FACA.guardaParcela=acabou;
const livre=()=>{const g=cfg().guardarVem;return g?`<p>A partir de ${mesDe(g.desde)}, <b>${R(g.valor)}</b> por mês vão para Guardar.</p><a class="bt" href="#familia">Mudar o valor</a>`:cfg().guardou?'<p>A parcela que saía todo mês agora vai para Guardar.</p><a class="bt forte" href="#regua">Ver como o mês se divide</a>':'<p>A parcela que saía todo mês agora pode ir para a reserva da família.</p><button class="forte" data-f="guardaParcela">Guardar esse valor</button>'};

// a mesma régua, pequena, na tela em que a pessoa enche os envelopes
const viva=m=>m.pct?`${regua(m)}<p class="leg">${LEG.filter(k=>TRES.includes(k)||m[k]>0).map(k=>`<span><i class="p-${k}"></i>${G.NOME[k]} ${cent(m.pct[k])}</span>`).join('')}</p>`:'';
raiz.DIVISAO={cartao,regua,viva,doMes,acabou,virou,livre};
})(window);
