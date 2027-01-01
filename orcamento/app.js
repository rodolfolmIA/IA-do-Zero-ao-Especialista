// APP: o estado, os endereços das telas e as telas do dia a dia (início, contas, lançamentos e envelopes).
// As contas ficam em contas.js, a leitura em leitor.js, os dados em guarda.js, a entrada em entrada.js, o banco em concilia.js e extrato.js,
// as dívidas em dividas.js, a divisão do mês em regua.js e divisao.js, e o resto em mais.js.
(raiz=>{
'use strict';
const C=CONTAS,G=GUARDA,A=AGENDA,$=(s,p=document)=>p.querySelector(s);
// todo texto que veio de fora passa por aqui antes de ir para a tela: é o que impede uma nota maliciosa de virar código
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=C.reais,H=()=>raiz.HOJE_TESTE||C.hoje();

/* ---------- desenhos ---------- */
const TR={...FICHA.desenhos,
  recibo:'M5 3h14v18l-2.3-1.5-2.4 1.5-2.3-1.5L9.7 21l-2.4-1.5L5 21zM9 8h6M9 12h6M9 16h3', mais1:'M12 5v14M5 12h14',mais:'M5 12h.01M12 12h.01M19 12h.01',
  lapis:'M4 20l1-4L16.500 4.500l3 3L8 19zM14 7l3 3',
  email:'M3 6h18v12H3zM3 7l9 7 9-7',lixo:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5',
  cartao:'M3 6h18v12H3zM3 10h18M6 15h4',manda:'M12 15V4M8 8l4-4 4 4M5 13v7h14v-7',copia:'M9 9h11v11H9zM15 9V4H4v11h5',baixa:'M12 4v11M8 11l4 4 4-4M5 20h14',
  busca:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',barras:'M4 5v14M7 5v14M11 5v14M13 5v14M17 5v14M20 5v14',esq:'M15 5l-7 7 7 7',dir:'M9 5l7 7-7 7',fecha:'M6 6l12 12M18 6L6 18',alerta:'M12 4l9.500 16h-19zM12 10v4.500M12 17.200v.1',liga:'M9 15l6-6M8 11l-2 2a4 4 0 0 0 5.500 5.500l2-2M16 13l2-2A4 4 0 0 0 12.500 5.500l-2 2',ajuste:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.800v.1',som:'M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 0 1 0 6',
  mercado:'M4 5h2l2 11h10l2-8H7M10 20h.01M17 20h.01',comer:'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 0-3 3-3 6s1 4 3 4zM16 3v18',casa:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',transporte:'M5 16V9l2-4h10l2 4v7zM5 11h14M8 19v-3M16 19v-3M8 13.500h.01M16 13.500h.01',saude:'M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20zM9 12h6M12 9v6',escola:'M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5M21 9v6',lazer:'M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 8v2M14 13v1M14 17v1',pessoal:'M9 4l3 2 3-2 5 3-2 4-2-1v10H8V10l-2 1-2-4z',bichos:'M12 20c-3 0-5-1.500-5-3.500S9 12 12 12s5 2.500 5 4.500S15 20 12 20zM6 11h.01M9.500 7h.01M14.500 7h.01M18 11h.01',presentes:'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-4 0-5-4-2.500-4S12 7 12 7s0-4 2.500-4S16 7 12 7',outros:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',guardar:'M5 11a7 5.500 0 0 1 13-1l2 1v4l-2 1-1 3h-3v-2h-4v2H7l-1-3c-.700-1-1-3-1-5zM15 11h.01M8 8c1-1 3-1.500 5-1',fora:'M5 8h13M15 5l3 3-3 3M19 16H6M9 13l-3 3 3 3'};
const ic=(n,t=24)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${/^(mais)$/.test(n)?3.4:2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${TR[n]||TR.outros}"/></svg>`;

/* ---------- estado ---------- */
const E={itens:new Map(),fila:[],mes:H().slice(0,7),exemplo:false,bateu:'',busca:'',filtro:'',v:0};
let memo=null,memoV=-1;
// os dados na forma que contas.js espera, refeitos só quando algo muda
const dadosDe=itens=>{const v=[...itens.values()].filter(x=>!x.apagado),de=t=>v.filter(x=>x.t===t);return{cfg:itens.get('cfg')||null,lanc:de('lanc'),contas:de('conta'),dividas:de('divida'),extratos:de('extrato'),movs:de('mov')}};
function D(){if(memoV!==E.v){memo=dadosDe(E.itens);memoV=E.v}return memo}
const cfg=()=>D().cfg||{},ctx=()=>{const d=D(),c=cfg();return{hoje:H(),formas:c.formas||[],pessoas:c.pessoas||[],regras:c.regras||{},contas:d.contas,dividas:d.dividas.filter(x=>!x.quitada)}};
// grava no aparelho e redesenha. No exemplo, fica só na memória: os dados inventados nunca se misturam com os da família
async function salva(lista,quieto){const t=Date.now(),l=[].concat(lista).map((x,i)=>({...x,mudado:Math.max(t,(E.itens.get(x.id)?.mudado||0)+1)}));for(const x of l)E.itens.set(x.id,x);E.v++;
  if(!E.exemplo){try{await G.grava(l)}catch(e){avisa('Não deu para guardar: '+(e.name==='QuotaExceededError'?'o aparelho está sem espaço.':'o navegador recusou. Faça uma cópia de segurança.'));}raiz.PONTE?.sujar(l.map(x=>x.id))}
  if(!quieto)mostra();return l}
// marca como paga. Na dívida, o que passou dos juros do mês diminui o saldo
const{carimba,descarimba}=C;
// quem usa este celular fica só neste celular: não vai para a cópia nem para o outro aparelho
const eu=()=>{try{const x=localStorage.getItem('orcamento.eu')||'';return(cfg().pessoas||[]).some(p=>p.id===x)?x:''}catch(e){return''}};
const muda=(id,f)=>salva({...E.itens.get(id),...f}),salvaCfg=f=>salva({id:'cfg',t:'cfg',...cfg(),...f}),tira=id=>{const a=E.itens.get(id);return salva({...a,apagado:true}).then(()=>a)};
async function guardaFila(){if(!E.exemplo)await G.arquivos.grava({id:'fila',itens:E.fila})}

/* ---------- aviso e folha ---------- */
let relogio,desde=0;
const limpaAviso=()=>{clearTimeout(relogio);$('#aviso').innerHTML='';E.acao=null};
function avisa(t,acao){const a=$('#aviso');clearTimeout(relogio);desde=Date.now();a.innerHTML=`<div><span>${h(t)}</span>${acao?`<button data-f="acaoAviso">${h(acao.r)}</button>`:''}</div>`;E.acao=acao?.f;relogio=setTimeout(()=>{a.innerHTML=''},acao?8000:4500)}
document.addEventListener('focusin',e=>{if(e.target.matches('main input,main select,main textarea'))limpaAviso()});
function folha(titulo,html){const d=$('#folha');d.innerHTML=`<div><div class="fecha"><h2>${h(titulo)}</h2><button data-f="fecha" aria-label="Fechar">${ic('fecha')}</button></div>${html}</div>`;if(!d.open)d.showModal();return d}
const fecha=()=>{const d=$('#folha');if(d.open)d.close()};
const copia=async t=>{try{await navigator.clipboard.writeText(t);avisa('Copiado.')}catch(e){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();const k=document.execCommand('copy');x.remove();avisa(k?'Copiado.':'Selecione o texto e copie.')}};
// o menu de compartilhar do celular; no computador, copia o texto ou baixa o arquivo
async function manda({titulo,texto,arquivo}){const f=arquivo&&new File([arquivo.dados],arquivo.nome,{type:arquivo.tipo}),d={title:titulo};if(texto)d.text=texto;if(f&&navigator.canShare?.({files:[f]}))d.files=[f];
  if(navigator.share&&(!f||d.files)){try{await navigator.share(d);return true}catch(e){if(e.name==='AbortError')return false}}
  if(f)baixa(f);else await copia(texto);return true}
function baixa(f){const a=document.createElement('a'),u=URL.createObjectURL(f);a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}

/* ---------- pedaços que se repetem ---------- */
const opc=(l,v)=>l.map(([k,n])=>`<option value="${h(k)}"${k===v?' selected':''}>${h(n)}</option>`).join('');
const selCat=(v,attr='name="cat"',vazio=true)=>`<select ${attr}>${vazio?`<option value="">Escolha a categoria</option>`:''}${opc(C.CATS.map(c=>[c.id,c.nome]),v)}</select>`;
const formas=()=>cfg().formas||[],nomeForma=id=>(formas().find(f=>f.id===id)||{}).nome||{cartao:'Cartão',debito:'Débito',pix:'Pix',dinheiro:'Dinheiro'}[id]||'',nomePessoa=id=>((cfg().pessoas||[]).find(p=>p.id===id)||{}).nome||'';
const selForma=(v,attr='name="forma"')=>`<select ${attr}><option value="">Não sei</option>${opc((formas().length?formas():[{id:'cartao'},{id:'debito'},{id:'pix'},{id:'dinheiro'}]).map(f=>[f.id,f.nome||nomeForma(f.id)]),v)}</select>`;
const valorCampo=(n,v,extra='')=>`<input name="${n}" inputmode="decimal" autocomplete="off" placeholder="0,00" value="${v?R(v,true):''}" ${extra}>`;
const lado=(nome,l,v)=>`<div class="lado">${l.map(([k,t])=>`<label><input type="radio" name="${nome}" value="${k}"${k===v?' checked':''}>${t}</label>`).join('')}</div>`;
const volta=(para,rot)=>`<div class="topo"><a class="bt volta" href="#${para}">${ic('esq',20)} ${rot}</a></div>`;
const quando=d=>{const n=C.dias(d,H());return n===0?'Hoje':n===1?'Ontem':`${C.SEMANA[C.semana(d)].replace(/^./,x=>x.toUpperCase())}, ${C.dataBr(d)}`};
const mesTopo=(rota)=>`<div class="meses"><button data-f="mes" data-n="-1" data-k="m-" aria-label="Mês anterior">${ic('esq')}</button><b aria-live="polite">${h(C.nomeMes(E.mes).replace(/ de \d+$/,E.mes.slice(0,4)===H().slice(0,4)?'':' de '+E.mes.slice(0,4)).replace(/^./,x=>x.toUpperCase()))}</b><button data-f="mes" data-n="1" data-k="m+" aria-label="Próximo mês">${ic('dir')}</button></div>`;

function envelope(frac,base){const alt=33+Math.round(frac*54);// altura da nota em % do desenho: some atrás do corpo quando o dinheiro acaba
  return`<div class="env"><svg viewBox="0 0 400 322" aria-hidden="true"><path class="aba" d="M10 128 200 8l190 120z"/></svg>${frac>0?`<div class="nota" style="height:${alt}%" aria-hidden="true"><b>R$</b><b>R$</b><svg viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="2"><circle cx="23" cy="23" r="20"/><path d="M12 24l11-9 11 9v9H12z"/></svg></div>`:''}<svg class="frente" viewBox="0 0 400 322" aria-hidden="true"><path class="corpo" d="M10 128l190 68 190-68v176q0 10-10 10H20q-10 0-10-10z"/><path class="dobra" d="M14 311l76-59M386 311l-76-59"/></svg><div class="base">${base}</div></div>`}
function mini(e){const f=e.limite>0?Math.max(0,Math.min(1,e.resta/e.limite)):0,y=70-Math.round(f*52);
  return`<a href="#envelope/${e.id}"><div class="mini"><svg viewBox="0 0 160 104" aria-hidden="true"><path class="aba" d="M4 42 80 4l76 38z"/>${f>0?`<rect class="din" x="24" y="${y}" width="112" height="${92-y}" rx="2"/><rect class="din2" x="28" y="${y+4}" width="104" height="${88-y}" rx="1"/>`:''}<path class="corpo" d="M4 42l76 25 76-25v54q0 4-4 4H8q-4 0-4-4z"/></svg><span class="ico">${ic(e.id,22)}</span></div><span class="q">${h(e.nome)}</span>${e.limite?e.resta>=0?`<small>${R(e.resta)} de ${C.redondo(e.limite)}</small>`:`<small class="ruim"><b>passou ${R(-e.resta)}</b></small>`:`<small class="suave">gastou ${R(e.gasto)}, sem limite</small>`}</a>`}

// o boleto de cada conta. O canhoto leva a data; pago, recebe o carimbo
function boleto(c){const p=c.pago,a=C.dias(H(),c.data);return`<div class="bol${p?' pago':''}"><div class="canhoto"><b>${+c.data.slice(8)}</b><span>${C.nomeMes(c.data.slice(0,7),true)}</span></div><div class="meio"><h3>${h(c.nome)}<span>${c.valor?R(c.valor):'sem valor'}</span></h3>
  <p class="peq ${p?'':a<0?'ruim':'suave'}">${p?`<span class="carimbo${E.bateu===c.id?' bate':''}">PAGO</span> dia ${C.dataBr(p.data)}${c.folha?', no salário':''}`:c.folha?'Vem descontada do salário. O contracheque põe o carimbo':C.prazo(c.data,H())+(!C.util(c.data)&&a>=0?`, ${C.feriado(c.data)?'feriado':C.SEMANA[C.semana(c.data)]}: pague até ${C.dataBr(C.utilAntes(c.data))}`:'')}${c.naoSoma&&!c.folha?'. As compras já foram contadas':''}</p>
  <div class="faz">${p?`<button class="leve" data-f="naoPago" data-id="${h(c.id)}" data-m="${c.data.slice(0,7)}" data-k="np${h(c.id)}">Desfazer</button>`:c.folha?'':`<button data-f="paguei" data-id="${h(c.id)}" data-m="${c.data.slice(0,7)}" data-k="p${h(c.id)}">${ic('certo',18)} Paguei</button><button class="leve" data-f="agenda1" data-id="${h(c.id)}" data-m="${c.data.slice(0,7)}">Agenda</button>`}<a class="bt leve" href="#${c.tipo==='divida'?'divida':'conta'}/${h(c.id)}">Editar</a></div></div></div>`}
// devolução: gasto com valor negativo, que desconta da categoria
const itemLanc=l=>{const dev=l.valor<0,e=l.tipo==='entrada'||dev;return`<li class="item"><span class="ico">${ic(l.tipo==='entrada'?'manda':l.cat||'outros',21)}</span><a class="d" href="#lanc/${h(l.id)}">${h(l.desc||C.nomeCat(l.cat))}<small class="suave" style="display:block;font-weight:400">${[dev?'Devolução':'',l.tipo==='entrada'&&!l.cat?'Entrada':l.cat?C.nomeCat(l.cat):'Sem categoria',nomeForma(l.forma),l.parc?`parcela ${l.parc.n} de ${l.parc.de}`:'',nomePessoa(l.pessoa)].filter(Boolean).map(h).join(', ')}</small></a><span class="v${e?' entra':''}">${e?'+ ':''}${R(Math.abs(l.valor))}</span></li>`};

/* ---------- início ---------- */
const TELAS={};
const PARTES=[['contas','Contas da casa','fixas'],['dividas','Dívidas','div'],['gasto','Gastos do mês','gasto'],['guardar','Guardar','guardar']];
function recibo(r){r={...r,div:r.parcelas+r.extra};const sai=PARTES.reduce((s,p)=>s+r[p[2]],0),base=Math.max(r.entra,sai,1),larg=v=>`style="flex:${Math.max(v/base,.0001)}"`;
  return`<div class="recibo"><h2>A conta do mês</h2><div class="fita" aria-hidden="true">${PARTES.filter(p=>r[p[2]]>0).map(p=>`<i class="k-${p[0]}" ${larg(r[p[2]])}></i>`).join('')}${r.livre>0?`<i class="livre" ${larg(r.livre)}></i>`:''}</div>
  <dl class="linhas"><div><dt>Entra${r.recebido&&r.recebido<r.planejado?` <small class="suave">já caiu ${R(r.recebido)}</small>`:''}</dt><dd>${R(r.entra)}</dd></div>${PARTES.map(p=>`<div><dt><i class="k-${p[0]}"></i>${p[1]}</dt><dd>- ${R(r[p[2]])}</dd></div>`).join('')}<div class="tot"><dt>${r.livre>=0?'<i class="livre"></i>Livre':'Passou'}</dt><dd class="${r.livre<0?'ruim':''}">${R(Math.abs(r.livre))}</dd></div></dl></div>`}
function colunas(f){const max=Math.max(...f.map(x=>x.total),1),K=[['contas','contas','Contas'],['dividas','dividas','Dívidas'],['gasto','parceladas','Compras parceladas']];
  return`<ul class="cols" aria-label="Compromissos por mês">${f.map(x=>`<li><b>${x.total>=100000?(x.total/100000).toFixed(1).replace('.',',')+' mil':Math.round(x.total/100)}</b><span class="pilha">${K.filter(k=>x[k[1]]>0).map(k=>`<i class="k-${k[0]}" style="height:${(x[k[1]]/max*100).toFixed(1)}%"></i>`).join('')}</span>${C.nomeMes(x.mes,true)}</li>`).join('')}</ul><p class="leg">${K.map(k=>`<span><i class="k-${k[0]}"></i>${k[2]}</span>`).join('')}</p>
  <details><summary>Ver em tabela</summary><div class="rola"><table><thead><tr><th>Mês</th>${K.map(k=>`<th>${k[2]}</th>`).join('')}<th>Total</th></tr></thead><tbody>${f.map(x=>`<tr><td>${C.nomeMes(x.mes).replace(/ de \d+/,'')}</td>${K.map(k=>`<td>${R(x[k[1]],true)}</td>`).join('')}<td><b>${R(x.total,true)}</b></td></tr>`).join('')}</tbody></table></div></details>`}
TELAS.inicio=()=>{const d=D();if(!d.cfg?.pronto)return raiz.COMECO();
  const r=C.resumo(d,E.mes,H()),atual=H().slice(0,7),neste=E.mes===atual,frac=r.paraGastar>0?Math.max(0,Math.min(1,r.livre/r.paraGastar)):0,prox=neste?C.proximas(d,H(),7):r.abertas,fila=raiz.ENTRADA.espera();
  const rot=E.mes<atual?(r.livre>=0?'Sobrou':'Faltou'):r.livre<0?'Passou do que entra':neste?'Ainda dá para gastar':'Vai dar para gastar',sub=E.mes<atual?`em ${C.nomeMes(E.mes)}`:r.livre<0?'Veja abaixo onde dá para cortar':`${R(r.porDia)} por dia${neste?` até dia ${C.ultimo(E.mes)}`:''}`;
  return`<div class="topo"><p><b>${h(d.cfg.familia||'Nossa família')}</b></p>${mesTopo()}</div><div class="duas tresB"><div>
  ${envelope(frac,`<h1 class="so-leitor">Início</h1><p>${rot}</p><p class="num${r.livre<0?' ruim':''}">${R(Math.abs(r.livre))}</p><p class="suave">${sub}</p>`)}
  ${fila?`<a class="bt cheio gema" style="margin-top:16px" href="#conferir">${ic('certo')} ${fila}</a>`:''}${raiz.EXTRATO.noInicio()}${raiz.PASSOS?.()||''}${recibo(r)}
  <div class="botoes"><a class="bt" href="#mes">Ver o mês por dentro</a></div></div><div>
  <section><div class="cab"><h2>${neste?'Contas da semana':'Contas em aberto'}</h2><a href="#contas">Ver todas</a></div>${prox.length?`<ul>${prox.slice(0,4).map(c=>`<li>${boleto(c)}</li>`).join('')}</ul>${prox.length>4?`<p style="margin-top:10px"><a href="#contas">Mais ${prox.length-4}</a></p>`:''}`:`<p>${neste?'Nada vence nos próximos 7 dias.':'Nenhuma conta em aberto.'}</p>`}</section>
  <section><div class="cab"><h2>Envelopes</h2><a href="#limites">Mudar limites</a></div>${r.envelopes.length?`<div class="envs">${r.envelopes.map(mini).join('')}</div>`:`<div class="papel vazio"><p>Diga quanto cada tipo de gasto pode levar por mês. A nota de cada envelope afunda conforme o dinheiro sai.</p><a class="bt forte" href="#limites">Encher os envelopes</a></div>`}</section></div>
  <div>${raiz.DIVISAO.cartao()}<section><h2>O que já está comprometido</h2><p>Antes de parcelar, olhe os próximos meses.</p>${colunas(C.futuro(d,E.mes,6))}</section></div></div>`};

/* ---------- contas ---------- */
TELAS.contas=()=>{const d=D(),r=C.resumo(d,E.mes,H()),ab=r.contas.filter(c=>!c.pago),pg=r.contas.filter(c=>c.pago);
  return`<div class="topo"><h1>Contas</h1>${mesTopo()}</div><div class="estreita">${r.contas.length?`<p class="suave">${ab.length?`Faltam <b>${R(r.falta)}</b> em ${ab.length} ${ab.length===1?'conta':'contas'}.`:'Tudo pago neste mês.'}</p>`:''}
  <div class="botoes"><a class="bt forte" href="#conta/novo">${ic('mais1')} Nova conta</a><a class="bt" href="#agenda">${ic('agenda')} Avisos na agenda</a></div>
  ${r.contas.length?`${ab.length?`<section><h2>Em aberto</h2><ul style="margin-top:12px">${ab.map(c=>`<li>${boleto(c)}</li>`).join('')}</ul></section>`:''}${pg.length?`<section><h2>Pagas</h2><ul style="margin-top:12px">${pg.map(c=>`<li>${boleto(c)}</li>`).join('')}</ul></section>`:''}`:`<div class="papel vazio" style="margin-top:18px"><p>Anote aluguel, luz, internet e tudo o que vence. O aplicativo soma, avisa o que está perto e põe na agenda do celular.</p></div>`}</div>`};
TELAS.conta=id=>{const novo=id==='novo',c=novo?{repete:'mensal',dia:10,cat:'casa',tipo:'fixa',...E.rascunho}:E.itens.get(id);if(!c||c.apagado)return sumiu('contas');E.rascunho=null;const v=(c.valores||{})[E.mes]??c.valor;
  return`${volta('contas','Contas')}<h1>${novo?'Nova conta':h(c.nome)}</h1><form class="campos estreita" data-form="conta" data-id="${novo?'':h(id)}"><label>O que é<input name="nome" required maxlength="60" value="${h(c.nome||'')}" placeholder="Luz, aluguel, escola"></label>
  <div class="dois"><label>Valor${valorCampo('valor',v)}</label><label>Categoria${selCat(c.cat,'name="cat"',false)}</label></div>
  <fieldset><legend>Quando vence</legend>${lado('repete',[['mensal','Todo mês'],['unica','Uma vez só']],c.repete)}</fieldset>
  <div class="dois"><label class="so-mensal">Dia do mês<input name="dia" type="number" inputmode="numeric" min="1" max="31" value="${c.dia||10}"></label><label class="so-unica">Data<input name="data" type="date" value="${c.data||H()}"></label></div>
  <label class="marca"><input type="checkbox" name="essencial"${c.essencial?' checked':''}>Não pode atrasar: corta serviço ou tira a casa</label>
  ${formas().some(f=>f.tipo==='cartao')?`<label>É a fatura de um cartão?<select name="fatura"><option value="">Não</option>${opc(formas().filter(f=>f.tipo==='cartao').map(f=>[f.id,f.nome]),c.tipo==='fatura'?c.forma:'')}</select></label>`:''}
  ${!novo&&c.repete==='mensal'?`<fieldset><legend>Se o valor mudou, ele vale</legend>${lado('vale',[['mes','só em '+C.nomeMes(E.mes,true)],['sempre','daqui para a frente']],'mes')}</fieldset>`:''}
  <div class="botoes"><button class="forte">Guardar conta</button>${novo?'':`<button type="button" class="apaga" data-f="tira" data-id="${h(id)}" data-para="contas">${ic('lixo',20)} Apagar</button>`}</div></form>`};
const sumiu=para=>`${volta(para,'Voltar')}<h1>Isto não está mais aqui</h1><p style="margin-top:10px">Foi apagado neste ou em outro celular da família.</p>`;

/* ---------- lançamentos ---------- */
function listaDias(l){let dia='',s='';for(const x of l){if(x.data!==dia){if(dia)s+='</ul>';dia=x.data;const t=l.filter(y=>y.data===dia&&y.tipo!=='entrada'&&!['fora','guardar'].includes(y.cat)).reduce((a,y)=>a+y.valor,0);s+=`<p class="dia">${quando(dia)}${t>0?` <span class="suave" style="font-weight:400">gastou ${R(t)}</span>`:''}</p><ul class="papel" style="padding-block:4px">`}s+=itemLanc(x)}return s+(dia?'</ul>':'')}
const ordena=l=>l.slice().sort((a,b)=>a.data<b.data?1:a.data>b.data?-1:(b.mudado||0)-(a.mudado||0));
TELAS.lancamentos=()=>{const b=C.chao(E.busca).trim(),l=ordena(D().lanc.filter(x=>(b?true:x.data.slice(0,7)===E.mes)&&(!E.filtro||(E.filtro==='entrada'?x.tipo==='entrada':x.cat===E.filtro&&x.tipo!=='entrada'))&&(!b||C.chao([x.desc,C.nomeCat(x.cat),nomeForma(x.forma),nomePessoa(x.pessoa),R(x.valor,true)].join(' ')).includes(b))));
  return`${volta('mes','Mês')}<div class="topo"><h1>Lançamentos</h1>${b?'':mesTopo()}</div><div class="estreita"><div class="dois"><label>Procurar<input type="search" id="busca" data-k="busca" value="${h(E.busca)}" placeholder="padaria, Pix, 45,90"></label><label>Tipo<select data-ch="filtro" data-k="filtro"><option value="">Tudo</option>${opc([['entrada','Entradas'],...C.CATS.map(c=>[c.id,c.nome])],E.filtro)}</select></label></div>
  <p class="suave" style="margin-top:12px" role="status">${l.length===0?'Nada encontrado.':`${l.length} ${l.length===1?'lançamento':'lançamentos'}${b?' em todos os meses':''}.`}</p>${listaDias(l.slice(0,400))}</div>`};
TELAS.envelope=id=>{const c=C.CATS.find(x=>x.id===id);if(!c)return sumiu('inicio');const r=C.resumo(D(),E.mes,H()),e=r.envelopes.find(x=>x.id===id)||{id,nome:c.nome,limite:0,gasto:0,resta:0},l=ordena(D().lanc.filter(x=>x.data.slice(0,7)===E.mes&&x.cat===id&&x.tipo!=='entrada')),m=C.media(D(),E.mes).cats[id];
  return`${volta('inicio','Início')}<div class="topo"><h1>${h(c.nome)}</h1>${mesTopo()}</div><div class="estreita"><p style="font-size:19px;margin-top:6px">${e.limite?e.resta>=0?`Ainda cabem <b>${R(e.resta)}</b> de ${R(e.limite)}.`:`<b class="ruim">Passou ${R(-e.resta)}</b> do limite de ${R(e.limite)}.`:`Gastou <b>${R(e.gasto)}</b>. Este envelope não tem limite.`}</p>${m?`<p class="suave">Nos últimos meses, a média foi ${R(m)}.</p>`:''}<div class="botoes"><a class="bt" href="#limites">Mudar o limite</a></div>${l.length?listaDias(l):'<p style="margin-top:18px">Nenhum gasto aqui neste mês.</p>'}</div>`};
TELAS.lanc=id=>{const novo=id==='novo',l=novo?{tipo:'gasto',data:H(),pessoa:eu(),...E.rascunho}:E.itens.get(id);if(!l||l.apagado)return sumiu('lancamentos');E.rascunho=null;const ps=cfg().pessoas||[],banco=novo?'':raiz.EXTRATO.noBanco(l),tira=`<button type="button" class="apaga" data-f="tira" data-id="${h(id)}" data-para="lancamentos">${ic('lixo',20)} Apagar</button>`;
  if(l.valor<0)return`${volta('lancamentos','Lançamentos')}<h1>Devolução</h1><div class="estreita"><p style="margin-top:8px"><b>${h(l.desc)}</b>, ${R(-l.valor)}, no dia ${C.dataBr(l.data)}. Ela desconta de ${h(C.nomeCat(l.cat))}: o gasto do mês fica menor, e a renda não aumenta.</p>${banco}<div class="botoes">${tira}</div></div>`;
  return`${volta(novo?'lancar':'lancamentos',novo?'Lançar':'Lançamentos')}<h1>${novo?'Escrever à mão':'Lançamento'}</h1><form class="campos estreita" data-form="lanc" data-id="${novo?'':h(id)}">${lado('tipo',[['gasto','Gasto'],['entrada','Entrada']],l.tipo)}
  <div class="dois"><label>Valor${valorCampo('valor',l.valor,'required')}</label><label>Dia<input type="date" name="data" required value="${l.data}"></label></div><label>O que foi<input name="desc" maxlength="80" value="${h(l.desc||'')}" placeholder="Padaria, gasolina, farmácia"></label>
  <label class="so-gasto">Categoria${selCat(l.cat)}</label><label class="so-entrada">De onde veio<select name="renda"><option value="">Não sei</option>${opc(C.RECEITAS.map(r=>[r.id,r.nome]),l.cat)}</select></label><div class="dois"><label class="so-gasto">Como pagou${selForma(l.forma)}</label>${ps.length?`<label>De quem<select name="pessoa"><option value="">Da família</option>${opc(ps.map(p=>[p.id,p.nome]),l.pessoa||'')}</select></label>`:''}</div>
  ${novo||l.parc?`<label class="so-gasto">Parcelas <small>${novo?'O valor acima é o da compra inteira. Uma vez só? Deixe 1.':`Esta é a parcela ${l.parc.n} de ${l.parc.de}.`}</small>${novo?`<input type="number" name="vezes" inputmode="numeric" min="1" max="60" value="${l.parc?.de||1}">`:''}</label>`:''}
  ${l.foto?`<div id="lugarFoto" data-foto="${h(l.foto)}"></div>`:''}<div class="botoes"><button class="forte">Guardar</button>${novo?'':tira}</div></form><div class="estreita">${novo?'':raiz.HOLERITE.naEntrada(l)}${banco}</div>`};

/* ---------- limites e o mês por dentro ---------- */
TELAS.limites=()=>{const d=D(),r=C.resumo(d,E.mes,H()),m=C.media(d,E.mes),l=cfg().limites||{};
  return`${volta('inicio','Início')}<h1>Encher os envelopes</h1><div class="estreita"><p style="margin-top:8px">Depois das contas, das dívidas e do que vai guardar, sobram <b>${R(Math.max(0,r.paraGastar))}</b> por mês. Divida esse valor.</p>
  <form data-form="limites" class="campos" data-total="${r.paraGastar}"><div class="painel"><p class="papel" id="faltaDividir" role="status"></p><div id="reguaViva"></div></div>${C.CATS.filter(c=>!c.fora&&!c.plano&&c.id!=='juros').map(c=>`<label style="display:grid;grid-template-columns:38px 1fr 132px;gap:10px;align-items:center"><span class="ico" style="display:grid;place-items:center">${ic(c.id)}</span><span>${c.nome}${m.cats[c.id]?`<small>média de ${R(m.cats[c.id])}</small>`:''}</span>${valorCampo('l_'+c.id,l[c.id],`aria-label="Limite de ${c.nome}"`)}</label>`).join('')}
  <div class="botoes"><button class="forte">Guardar limites</button>${m.meses?`<button type="button" data-f="usaMedia">Usar a média dos ${m.meses===1?'últimos 30 dias':`últimos ${m.meses} meses`}</button>`:''}</div></form></div>`};
TELAS.mes=()=>{const d=D(),r=C.resumo(d,E.mes,H()),a=C.resumo(d,C.maisMes(E.mes,-1),H()),l=Object.entries(r.cats).sort((x,y)=>y[1]-x[1]),max=Math.max(...l.map(x=>x[1]),1),ant=C.nomeMes(C.maisMes(E.mes,-1)).replace(/ de \d+/,''),rec=Object.entries(r.receitas).sort((x,y)=>y[1]-x[1]);
  return`${volta('inicio','Início')}<div class="topo"><h1>O mês por dentro</h1>${mesTopo()}</div><div class="duas"><div>${recibo(r)}<div class="botoes"><button data-f="resumoMes">${ic('manda',20)} Enviar resumo</button><a class="bt" href="#claude/mes">${ic('balao',20)} Levar ao Claude</a></div></div>
  <div><section><h2>Para onde foi o dinheiro</h2>${l.length?`<ul class="barras" style="margin-top:8px">${l.map(([k,v])=>{const x=a.cats[k]||0,df=v-x;return`<li><a href="#envelope/${k}" style="text-decoration:none;display:block"><span class="q"><b>${h(C.nomeCat(k))}</b><b>${R(v)}</b></span><span class="t" style="display:block"><i style="width:${Math.max(0,v/max*100).toFixed(1)}%"></i></span>${x&&E.mes<=H().slice(0,7)?`<small class="suave">${df===0?`igual a ${ant}`:`${R(Math.abs(df))} a ${df>0?'mais':'menos'} que em ${ant}`}</small>`:''}</a></li>`}).join('')}</ul>`:'<p>Nenhum gasto neste mês.</p>'}</section>
  ${rec.length?`<section><h2>De onde veio</h2><ul class="linhas papel" style="margin-top:10px">${rec.map(([k,v])=>`<li><span>${h(k?C.nomeCat(k):'Sem categoria')}</span><span class="v">${R(v)}</span></li>`).join('')}</ul></section>`:''}
  <section><h2>Tudo o que entrou e saiu</h2><div class="botoes"><a class="bt" href="#lancamentos">${ic('busca',20)} Ver lançamentos</a></div></section></div></div>`};
function textoMes(m=E.mes){const d=D(),r=C.resumo(d,m,H()),l=Object.entries(r.cats).sort((x,y)=>y[1]-x[1]),n=t=>t.replace(/\u00a0/g,' ');
  return n(`${cfg().familia||'Nossa família'}: ${C.nomeMes(m)}\n\nEntra: ${R(r.entra)}\nContas da casa: ${R(r.fixas)}\nDívidas: ${R(r.parcelas+r.extra)}\nGuardar: ${R(r.guardar)}\nGastos: ${R(r.gasto)}\n${r.livre>=0?'Livre':'Passou'}: ${R(Math.abs(r.livre))}\n\nPara onde foi:\n${l.map(([k,v])=>`- ${C.nomeCat(k)}: ${R(v)}${(cfg().limites||{})[k]?` de ${R(cfg().limites[k])}`:''}`).join('\n')||'- nada anotado'}${(x=>x&&`\n\n${x}.`)(raiz.REGUA.linha(raiz.REGUA.doMes(d,m,H())))}\n\nContas em aberto:\n${r.abertas.map(c=>`- ${C.dataBr(c.data)} ${c.nome}: ${R(c.valor)}`).join('\n')||'- nenhuma'}`)}

/* ---------- ações ---------- */
const FACA={
  fecha,acaoAviso(){const f=E.acao;$('#aviso').innerHTML='';E.acao=null;f?.()},
  mes(b){E.mes=C.maisMes(E.mes,+b.dataset.n);mostra()},
  async paguei(b){const x=E.itens.get(b.dataset.id),m=b.dataset.m,c=C.contasDoMes(D(),m).find(y=>y.id===x.id);
    // valor que muda todo mês: pergunta quanto foi antes de carimbar
    folha('Paguei '+x.nome,`<form data-form="pago" data-id="${h(x.id)}" data-m="${m}" class="campos"><div class="dois"><label>Quanto foi${valorCampo('valor',c.valor,'required')}</label><label>Que dia<input type="date" name="data" value="${H()}" required></label></div><button class="forte">Carimbar como paga</button></form>`)},
  async naoPago(b){await salva(descarimba(E.itens.get(b.dataset.id),b.dataset.m))},
  agenda1(b){const c=C.contasDoMes(D(),b.dataset.m).find(y=>y.id===b.dataset.id);raiz.MAIS.folhaAgenda([c])},
  async tira(b){const a=await tira(b.dataset.id);location.hash=b.dataset.para;avisa(`${a.t==='lanc'?'Lançamento apagado':a.t==='conta'?'Conta apagada':'Dívida apagada'}.`,{r:'Desfazer',f:()=>salva({...a,apagado:undefined})})},
  usaMedia(){const m=C.media(D(),E.mes).cats;for(const i of document.querySelectorAll('[name^=l_]')){const v=m[i.name.slice(2)];if(v)i.value=R(Math.ceil(v/1000)*1000,true)}faltaDividir()},
  resumoMes(){raiz.MAIS.folhaResumo()},copia(b){copia(b.dataset.t||$(b.dataset.de).textContent)}};
const FORM={
  async conta(f,v){const id=f.dataset.id,a=id?E.itens.get(id):{id:C.novoId(),t:'conta',pagos:{},criado:H()},valor=C.centavos(v.valor)||0,nova={...a,nome:v.nome.trim(),cat:v.cat,repete:v.repete,essencial:!!v.essencial,tipo:v.fatura?'fatura':'fixa',forma:v.fatura||a.forma||''};
    if(v.repete==='mensal'){nova.dia=Math.min(31,Math.max(1,+v.dia||1));delete nova.data;if(!id)nova.desde=E.mes<H().slice(0,7)?E.mes:H().slice(0,7)}else{nova.data=v.data||H();nova.dia=+nova.data.slice(8)}
    if(!id||v.vale!=='mes'){nova.valor=valor;if(nova.valores)nova.valores=Object.fromEntries(Object.entries(nova.valores).filter(([m])=>m<E.mes))}else if(valor!==((a.valores||{})[E.mes]??a.valor))nova.valores={...a.valores,[E.mes]:valor};
    await salva(nova,true);if(nova.data)E.mes=nova.data.slice(0,7);location.hash='contas';avisa(id?'Conta guardada.':`${nova.nome} entrou nas contas.`,id?null:{r:'Pôr na agenda',f:()=>raiz.MAIS.folhaAgenda([C.contasDoMes(D(),E.mes).find(c=>c.id===nova.id)||C.contasDoMes(D(),C.maisMes(E.mes,1)).find(c=>c.id===nova.id)])})},
  async pago(f,v){const x=E.itens.get(f.dataset.id),n=carimba(x,f.dataset.m,{data:v.data,valor:C.centavos(v.valor)||0});
    E.bateu=x.id;fecha();await salva(n);E.bateu='';
    // ainda há dívida: a parcela que acabou ajuda na próxima da fila. Era a última: o dinheiro ganha outro destino
    if(n.quitada&&!x.quitada){if(D().dividas.some(d=>!d.quitada))avisa(`${x.nome} acabou. A parcela dela agora ajuda na próxima dívida.`);else raiz.DIVISAO.acabou()}},
  async lanc(f,v){const id=f.dataset.id,a=id?E.itens.get(id):{id:C.novoId(),t:'lanc',origem:'mao',criado:H()},valor=C.centavos(v.valor);if(!valor||valor<0)return avisa('Escreva o valor. Exemplo: 45,90');
    const n={...a,tipo:v.tipo,valor,data:v.data,desc:v.desc.trim(),cat:v.tipo==='entrada'?a.cat==='fora'?'fora':v.renda||'':v.cat||'outros',forma:v.tipo==='entrada'?'':v.forma||'',pessoa:v.pessoa||''},k=+v.vezes||1;
    if(!id&&k>1&&v.tipo==='gasto'){n.parc={n:1,de:k,g:n.id};n.valor=Math.round(valor/k)}
    const c=ensina(n,a.cat);await salva(c?[n,c]:n,true);E.mes=n.data.slice(0,7);location.hash=id?'lancamentos':'inicio';avisa(id?'Lançamento guardado.':`Guardado: ${n.desc||C.nomeCat(n.cat)}, ${R(n.valor)}${n.parc?` por mês, em ${k} vezes`:''}.`)},
  async limites(f,v){const l={};for(const k in v)if(k.startsWith('l_')){const x=C.centavos(v[k]);if(x>0)l[k.slice(2)]=x}await salvaCfg({limites:l});location.hash='inicio';avisa('Limites guardados.')}};
// a família corrige a categoria uma vez, e o aplicativo aprende o nome daquela loja
function ensina(n,antes){if(n.tipo==='entrada'||!n.cat||!n.desc||n.cat===antes)return null;const k=C.chaveRegra(n.desc),c=cfg();if(!k||C.categoria(n.desc,c.regras)===n.cat)return null;return{id:'cfg',t:'cfg',...c,regras:{...c.regras,[k]:n.cat}}}
function faltaDividir(){const f=$('[data-form=limites]');if(!f)return;const t=+f.dataset.total,l={};for(const i of f.querySelectorAll('[name^=l_]')){const v=C.centavos(i.value);if(v>0)l[i.name.slice(2)]=v}
  const s=Object.values(l).reduce((a,v)=>a+v,0),x=t-s,p=$('#faltaDividir');p.className='papel '+(x<0?'ruim':'');p.innerHTML=x===0?'<b>Todo o dinheiro já tem envelope.</b>':x>0?`Ainda falta dividir <b>${R(x)}</b>.`:`<b>Os envelopes passam ${R(-x)}</b> do que sobra. Diminua algum.`;
  // a divisão do mês acompanha o que a pessoa digita
  $('#reguaViva').innerHTML=raiz.DIVISAO.viva(raiz.REGUA.doMes({...D(),cfg:{...cfg(),limites:l}},E.mes,H(),'combinado'))}

/* ---------- desenho e navegação ---------- */
const BARRA=[['inicio','Início','inicio'],['contas','Contas','contas'],['lancar','Lançar','mais1'],['dividas','Dívidas','dividas'],['mais','Mais','mais']],DE={conta:'contas',agenda:'contas',lanc:'inicio',lancamentos:'inicio',envelope:'inicio',limites:'inicio',mes:'inicio',regua:'inicio',conferir:'lancar',divida:'dividas',trocar:'dividas',juros:'dividas',negociar:'dividas'};
const rota=()=>{const[t,...a]=decodeURIComponent(location.hash.slice(1)).split('/');return[TELAS[t]?t:'inicio',a.join('/')]};
let ultima='';
function mostra(){const[t,arg]=rota(),m=$('#tela'),k=document.activeElement?.dataset?.k,pos=document.activeElement?.selectionStart,nova=ultima!==t+'/'+arg,pronto=!!D().cfg?.pronto;
  m.innerHTML=(E.exemplo?`<div class="faixa"><span>Família inventada</span><a href="#sair">Usar os meus dados</a></div>`:'')+(pronto||['sobre','copia','google','instalar','dados'].includes(t)?TELAS[t](arg):TELAS.inicio());
  const at=t==='lanc'&&arg==='novo'?'lancar':DE[t]||(BARRA.some(b=>b[0]===t)?t:'mais'),b=$('#barra');b.hidden=!pronto;b.innerHTML=`<ul>${BARRA.map(([r,n,i])=>`<li><a href="#${r}"${r==='lancar'?' class="mais"':''}${at===r?' aria-current="page"':''}>${r==='lancar'?`<span>${ic(i,30)}</span>`:ic(i)}${n}</a></li>`).join('')}</ul>`;
  document.title=(m.querySelector('h1')?.textContent||'Início')+' | Orçamento da Família';liga(m);
  if(nova){ultima=t+'/'+arg;scrollTo(0,0);if(E.andou){const f=m.querySelector('#pergunta')||m.querySelector('h1')||m;f.setAttribute('tabindex','-1');f.focus({preventScroll:true})}}else if(k){const x=m.querySelector(`[data-k="${CSS.escape(k)}"]`);if(x){x.focus({preventScroll:true});if(pos!=null&&x.setSelectionRange)try{x.setSelectionRange(pos,pos)}catch(e){/* campo sem cursor */}}}
  E.andou=true}
// ligações que dependem do que está na tela: campos que aparecem conforme a escolha, foto guardada e soma dos limites
function liga(m){m.querySelectorAll('form').forEach(f=>troca(f));faltaDividir();const lf=m.querySelector('#lugarFoto');if(lf)G.arquivos.le(lf.dataset.foto).then(x=>{if(!x)return;const u=URL.createObjectURL(x.blob);lf.innerHTML=`<img class="foto" alt="Foto da nota deste lançamento" src="${u}">`});raiz.ENTRADA?.liga(m);raiz.MAIS?.liga(m);raiz.DIVIDAS?.liga(m)}
function troca(f){const r=f.elements.repete?.value,t=f.elements.tipo?.value;for(const[c,v]of[['.so-mensal',r==='mensal'],['.so-unica',r==='unica'],['.so-gasto',t!=='entrada'],['.so-entrada',t==='entrada']])if(/-(gasto|entrada)$/.test(c)?f.elements.tipo:f.elements.repete)f.querySelectorAll(c).forEach(e=>{e.hidden=!v})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b&&!b.disabled){e.preventDefault();FACA[b.dataset.f]?.(b,e)}else if(e.target.id==='folha')fecha()});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();FORM[f.dataset.form]?.(f,Object.fromEntries(new FormData(f)),e.submitter)});
document.addEventListener('change',e=>{const f=e.target.closest('form');if(f)troca(f);const c=e.target.dataset?.ch;if(c==='filtro'){E.filtro=e.target.value;mostra()}else if(c)FACA[c]?.(e.target,e)});
document.addEventListener('input',e=>{if(e.target.id==='busca'){E.busca=e.target.value;mostra()}else if(e.target.name?.startsWith('l_'))faltaDividir();else if(e.target.dataset?.in)FACA[e.target.dataset.in]?.(e.target,e)});
// o aviso da ação que acabou de acontecer fica; o de antes sai quando a pessoa muda de tela
addEventListener('hashchange',()=>{fecha();if(Date.now()-desde>900)limpaAviso();mostra()});

raiz.APP={E,D,dadosDe,H,h,ic,$,cfg,ctx,salva,muda,salvaCfg,tira,guardaFila,avisa,folha,fecha,copia,manda,baixa,TELAS,FACA,FORM,opc,selCat,selForma,valorCampo,lado,volta,mesTopo,sumiu,quando,formas,nomeForma,nomePessoa,boleto,mostra,rota,ensina,carimba,eu,textoMes,envelope,listaDias};
})(window);
