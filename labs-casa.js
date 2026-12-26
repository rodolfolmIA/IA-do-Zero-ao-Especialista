// LABORATÓRIOS DO ASSUNTO CLAUDE EM CASA: só as telas. Os textos e os casos ficam em familia.js e casa.js.
// falaapp = a pessoa escreve ou fala um gasto, e o motor de verdade do aplicativo (orcamento/leitor.js e orcamento/contas.js) responde aqui mesmo.
// corrida = a fila das dívidas, mês a mês. Nenhuma conta é feita aqui: tudo sai de CONTAS.plano.
// controle = uma TV com defeito e um controle remoto. detetive = exames que só olham, causa e ação. verdade = recortes para conferir.
// Quando a pessoa termina, o laboratório marca e.dataset.fim=1, e trilha.js conclui a etapa.
{const antes=window.LABS;
window.LABS=f=>{antes(f);const{lab,$,$$,E}=f,C=window.CONTAS,Z=window.LEITOR,R=c=>C.reais(c).replace(/\u00a0/g,' '),calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- fale com o aplicativo (aula Orçamento da família) ---------- */
const TIT={gasto:'Gasto',entrada:'Entrada',conta:'Conta a pagar',pago:'Pagamento',divida:'Dívida'},ENV=['<svg viewBox="0 0 160 104"><path class="a" d="M4 42 80 4l76 38z"/></svg>','<svg viewBox="0 0 160 104"><path d="M4 42l76 25 76-25v54q0 4-4 4H8q-4 0-4-4z"/></svg>'];
lab.falaapp=(L,e)=>{const h=L.hoje,mes=h.slice(0,7),D={cfg:L.cfg,lanc:[],contas:[],dividas:[]},feitas=[],Ouvido=window.SpeechRecognition||window.webkitSpeechRecognition;let f=null,sem=false,agora=0,ouvindo=null;
  const forma=i=>(D.cfg.formas.find(x=>x.id===i)||{}).nome||'',quando=d=>d===h?'hoje':d===C.soma(h,-1)?'ontem':`${C.SEMANA[C.semana(d)]}, ${C.dataBr(d)}`;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="f-dois"><div class="f-mi"></div>
  <div class="f-ap" role="group" aria-label="Tela de treino do aplicativo"><div class="f-to"><b>Lançar</b><span>${E(C.SEMANA[C.semana(h)])}, ${+h.slice(8)} de ${E(C.MESES[+h.slice(5,7)-1])}</span></div>
  <form novalidate><label for="f-fr">Diga ou escreva um gasto</label><input id="f-fr" autocomplete="off" enterkeyhint="done" placeholder="Farmácia 32 reais ontem no débito"><div class="f-bo">${Ouvido?'<button type="button" class="f-voz">Falar</button>':''}<button class="f-en">Entender</button></div></form>
  <div class="f-ca" role="status"></div><div class="f-li"></div></div><div class="f-ok"></div></div><div class="f-fim" role="status"></div>`;
  const mi=$('.f-mi',e),ca=$('.f-ca',e),li=$('.f-li',e),ok=$('.f-ok',e),fim=$('.f-fim',e),fr=$('#f-fr',e),n=L.missoes.length;
  const missao=foco=>{agora=L.missoes.findIndex((_,i)=>!feitas.includes(i));const x=L.missoes[agora];
    mi.innerHTML=`<span class="f-pg" role="img" aria-label="${feitas.length} de ${n} missões feitas">${L.missoes.map((_,i)=>`<i class="${feitas.includes(i)?'on':i===agora?'ag':''}"></i>`).join('')}</span>${x?`<p class="f-nu">Missão ${agora+1} de ${n}</p><h3 tabindex="-1">${E(x.q)}</h3><p>Escreva do seu jeito, na tela do aplicativo.</p><div class="fim"><button type="button" data-exemplo>Usar um exemplo</button></div>`:`<h3 tabindex="-1">✓ As ${n} missões estão feitas</h3><p>O aplicativo continua ligado. Tente uma frase difícil e veja onde ele tropeça.</p>`}`;
    ok.innerHTML=feitas.length?`<h3>O que você viu</h3><ul>${feitas.map(i=>`<li><b>${E(L.missoes[i].q)}.</b> ${E(L.missoes[i].ok)}</li>`).join('')}</ul>`:'';
    if(!x&&!fim.innerHTML){e.dataset.fim=1;fim.innerHTML=`<p class="s-moral">${E(L.moral)}</p>${L.ir?`<div class="fim"><a class="bt pri" href="${E(L.ir[1])}" target="_blank" rel="noopener">${E(L.ir[0])}</a></div>`:''}`}
    if(foco)$('h3',mi).focus({preventScroll:true})};
  // a frase cumpriu o que alguma missão pedia? A da vez tem preferência
  const serve=(p,x)=>p.tipo===x.tipo&&(!p.valor||x.valor>0)&&(!p.cat||!!x.cat&&!sem)&&(!p.semcat||sem)&&(!p.forma||!!x.forma)&&(!p.outrodia||x.data!==h)&&(!p.parc||!!x.parc)&&(!p.repete||x.repete===p.repete)&&(p.parc||!x.parc);
  const cumpre=x=>{const i=[agora,...L.missoes.map((_,j)=>j)].find(j=>j>=0&&!feitas.includes(j)&&serve(L.missoes[j].pede,x));if(i==null)return false;feitas.push(i);return true};
  const aviso=(t,b)=>ca.innerHTML=`<div class="f-pa"><p>${t}</p>${b||''}</div>`;
  const cartao=()=>{const x=f;if(!x.valor&&x.tipo!=='pago')return aviso(`<b>Falta o valor.</b> Diga quanto ${x.tipo==='conta'?'é':x.tipo==='divida'?'falta pagar':'foi'}.`);
    if(x.tipo==='divida')return aviso(`<b>É uma dívida${x.desc?`: ${E(x.desc)}`:''}, de ${R(x.valor)}.</b> No aplicativo, esta frase abre a ficha da dívida. A próxima aula cuida dela.`);
    const b=x.tipo==='conta'?[x.repete==='mensal'?`todo dia ${x.dia}`:`vence ${C.dataBr(x.data)}`]:[quando(x.data)];if(x.cat&&x.tipo!=='entrada'&&x.tipo!=='pago')b.push(C.nomeCat(x.cat));if(x.forma&&x.tipo==='gasto')b.push(forma(x.forma));if(x.parc)b.push(`${x.parc.de} vezes, total de ${R(x.total)}`);
    ca.innerHTML=`<div class="f-pa"><p class="f-t2">${TIT[x.tipo]}</p><p class="f-va">${x.valor?R(x.valor):E((D.contas.find(c=>c.id===x.conta)||{}).nome||'')}</p><p class="f-de">${E(x.desc||'Sem nome')}</p><p class="f-fi">${b.map(t=>`<span>${E(t)}</span>`).join('')}</p>${x.tipo==='gasto'&&sem?`<label class="f-qe">Em qual envelope?<select><option value="">Escolha</option>${C.CATS.filter(c=>!c.fora&&!c.plano).map(c=>`<option value="${c.id}"${c.id===x.cat?' selected':''}>${E(c.nome)}</option>`).join('')}</select></label>`:''}<div class="f-bo"><button type="button" class="f-en" data-guarda${x.tipo==='gasto'&&!x.cat?' disabled':''}>${x.tipo==='pago'?'Marcar como paga':'Guardar'}</button><button type="button" data-muda>Mudar a frase</button></div></div>`};
  const entende=()=>{const t=fr.value.trim();f=null;if(!t){aviso('Escreva uma frase com o valor e o lugar.');return}
    const r=Z.entende(t,{hoje:h,formas:D.cfg.formas,pessoas:[],regras:{},contas:D.contas,dividas:[]});
    if(r.oque!=='frase')return aviso('<b>Ele também lê isso.</b> Lista, boleto, Pix e extrato colado vão para a tela Conferir do aplicativo. Aqui, treine com uma frase.');
    f=r.frase;sem=(f.falta||[]).includes('cat');
    if(f.tipo==='pergunta'){const vazio=!D.lanc.length;aviso(`<b class="f-re">${E(C.resposta(f,D,h))}</b>`,vazio?'<p>Guarde um gasto antes, para ele ter o que responder.</p>':'');if(!vazio&&cumpre(f))missao();return}
    cartao();$('[data-guarda]:not([disabled]),select',ca)?.focus({preventScroll:true});ca.scrollIntoView({block:'nearest'})};
  const pinta=()=>{const l=D.lanc,g=l.filter(x=>x.tipo==='gasto').reduce((s,x)=>s+x.valor,0);li.innerHTML=l.length||D.contas.length?`<h3>Guardado aqui</h3><ul>${[...l.map(x=>[C.dataBr(x.data),x.desc||C.nomeCat(x.cat),x.tipo==='entrada'?'Entrada':C.nomeCat(x.cat)+(x.parc?`, 1 de ${x.parc.de}`:''),x.valor]),...D.contas.map(x=>[`dia ${x.dia}`,x.nome,Object.keys(x.pagos).length?'Conta paga':x.repete==='mensal'?'Conta de todo mês':'Conta a pagar',x.valor])].reverse().map(x=>`<li><span>${x[0]}</span><b>${E(x[1])}<small>${E(x[2])}</small></b><span>${R(x[3])}</span></li>`).join('')}</ul>${g?`<p>Gastos do mês: <b>${R(g)}</b></p>`:''}`:''};
  const guarda=()=>{const x=f,id=C.novoId();let resta='';if(!x)return;
    if(x.tipo==='conta')D.contas.push({id,nome:x.desc||'Conta',valor:x.valor,cat:x.cat||'casa',dia:x.dia||+x.data.slice(8),repete:x.repete||'unica',data:x.data,pagos:{},...(x.repete==='mensal'?{desde:mes}:{})});
    else if(x.tipo==='pago'){const c=D.contas.find(y=>y.id===x.conta);if(c)c.pagos[mes]={data:x.data,valor:x.valor||c.valor}}
    else{D.lanc.push({id,tipo:x.tipo,data:x.data,valor:x.valor,desc:x.desc,cat:x.tipo==='entrada'?'':x.cat,forma:x.forma,parc:x.parc});const v=C.resumo(D,mes,h).envelopes.find(y=>y.id===x.cat);if(x.tipo==='gasto'&&v&&v.limite)resta=v.resta>=0?` Em ${v.nome}, ainda cabem ${R(v.resta)}.`:` Em ${v.nome}, passou ${R(-v.resta)} do limite.`}
    const deu=cumpre(x);f=null;fr.value='';ca.innerHTML=`<div class="f-gu"><span class="f-ev" aria-hidden="true">${ENV[0]}<i></i>${ENV[1]}</span><p><b>${x.tipo==='pago'?'Conta paga':'Guardado'}: ${E(x.desc||'')}${x.valor?`, ${R(x.valor)}`:''}.</b>${E(resta)}${deu?'':` A missão ${agora+1?`da vez pede outra coisa: ${E(L.missoes[agora].q[0].toLowerCase()+L.missoes[agora].q.slice(1))}`:'já foi'}.`}</p></div>`;if(!deu&&agora<0)$('p',ca.firstChild).innerHTML=`<b>Guardado: ${E(x.desc||'')}, ${R(x.valor)}.</b>${E(resta)}`;pinta();missao(true)};
  $('form',e).onsubmit=v=>{v.preventDefault();entende()};
  ca.onchange=v=>{if(v.target.tagName==='SELECT'&&f){f.cat=v.target.value;cartao();$('[data-guarda]:not([disabled]),select',ca).focus({preventScroll:true})}};
  mi.onclick=v=>{if(v.target.closest('[data-exemplo]')){fr.value=L.missoes[agora].ex;entende()}};
  ca.onclick=v=>{const b=v.target.closest('button');if(!b)return;if(b.dataset.guarda!=null)guarda();else if(b.dataset.muda!=null){fr.focus();fr.select()}};
  const vz=$('.f-voz',e);if(vz)vz.onclick=()=>{if(ouvindo){ouvindo.stop();return}
    const o=new Ouvido;let falou='',falha='';o.lang='pt-BR';o.interimResults=true;ouvindo=o;vz.textContent='Ouvindo. Toque para parar';vz.classList.add('on');
    o.onresult=v=>{falou=[...v.results].map(r=>r[0].transcript).join(' ');fr.value=falou};o.onerror=v=>{falha=v.error||'erro'};
    o.onend=()=>{ouvindo=null;vz.textContent='Falar';vz.classList.remove('on');if(falou)entende();else aviso(falha==='no-speech'?'Não ouvi nada. Fale mais perto.':'Esta página não conseguiu ouvir. Escreva a frase ou, no celular, toque no microfone do teclado.')};
    try{o.start()}catch{o.onend()}};
  missao()};

/* ---------- a corrida das dívidas (aula Sair das dívidas) ---------- */
lab.corrida=(L,e)=>{const V=L.dividas,maior=Math.max(...V.map(d=>d.saldo)),de=i=>V.find(d=>d.id===i),K=C.comparar(V,L.extra),voltas=[];let fila=[],r=null,m=0,anda=0;
  const vezes=(q,um,mais)=>`${q} ${q===1?um:mais}`,mm=q=>vezes(q,'mês','meses'),pct=j=>String(j).replace('.',',')+'%',nomes=l=>l.map(i=>de(i).nome).join(', ');
  e.innerHTML=`<p>${E(L.intro)}</p><div class="k-pa"></div><div class="k-fi"></div>`;const pa=$('.k-pa',e),fi=$('.k-fi',e);
  const para=()=>{clearInterval(anda);anda=0};
  const monta=foco=>{para();r=null;m=0;
    pa.innerHTML=`<h3 tabindex="-1">Toque nas dívidas na ordem em que elas vão receber a sobra</h3><p>A sobra é de ${R(L.extra)} por mês. Quando uma acaba, a parcela dela também vai para a próxima.</p><ol class="k-es">${V.map(d=>{const k=fila.indexOf(d.id);return`<li><button type="button" data-d="${d.id}" aria-pressed="${k>=0}"><i>${k>=0?k+1:''}</i><span><b>${E(d.nome)}</b><small>Faltam ${R(d.saldo)}, com parcela de ${R(d.parcela)}</small></span><span class="k-ju"><b>${pct(d.juros)} ao mês</b><small>${R(Math.round(d.saldo*d.juros/100))} de juro no 1º mês</small></span></button></li>`}).join('')}</ol><p class="k-av" role="status">${fila.length===V.length?`Sua fila: ${E(nomes(fila))}.`:fila.length?`${fila.length} de ${V.length} na fila.`:'Ninguém na fila ainda.'}</p><div class="fim" style="margin-top:14px"><button type="button" class="pri" data-ir${fila.length<V.length?' disabled':''}>Começar a corrida</button>${fila.length?'<button type="button" data-limpa>Limpar a fila</button>':''}</div>`;
    if(foco)$('h3',pa).focus({preventScroll:true})};
  const corre=()=>{r=C.plano(V,{extra:L.extra,fila});m=0;
    pa.innerHTML=`<h3 tabindex="-1" class="k-mes"></h3><p class="k-re" role="status"></p><ol class="k-ra">${fila.map((i,k)=>`<li data-d="${i}"><div class="k-no"><b><i>${k+1}</i>${E(de(i).nome)}</b><span class="k-sa"></span></div><div class="k-ba" aria-hidden="true"><i></i></div><p class="k-nt"></p></li>`).join('')}</ol><div class="fim"><button type="button" class="pri" data-q="1">Um mês</button><button type="button" data-q="uma">Até uma acabar</button><button type="button" data-q="fim">Até o fim</button><button type="button" data-refaz>Refazer a fila</button></div>`;
    pinta();$('h3',pa).focus({preventScroll:true})};
  const pinta=()=>{const l=m?r.linhas[m-1]:null,alvo=fila.find(i=>!r.fim[i]||r.fim[i]>m),j=r.linhas.slice(0,m).reduce((s,x)=>s+Object.values(x.juros).reduce((a,b)=>a+b,0),0),p=r.linhas.slice(0,m).reduce((s,x)=>s+Object.values(x.pago).reduce((a,b)=>a+b,0),0);
    $('.k-mes',pa).textContent=m?`Mês ${m}`:'Mês 0: a largada';$('.k-re',pa).textContent=m?`Já saíram ${R(p)}. Desse valor, ${R(j)} foram só juros.`:`A soma das dívidas é ${R(r.serie[0])}.`;
    $$('.k-ra li',pa).forEach(x=>{const i=x.dataset.d,d=de(i),s=l?l.saldo[i]:d.saldo,ac=r.fim[i]&&r.fim[i]<=m;x.className=ac?'ac':i===alvo?'al':'';$('.k-ba i',x).style.width=100*s/maior+'%';$('.k-sa',x).innerHTML=ac?`<em>Paga no mês ${r.fim[i]}</em>`:R(s);
      $('.k-nt',x).textContent=ac?(alvo?'A parcela dela agora ajuda a próxima.':''):l?`Neste mês: ${R(l.pago[i])} pagos, ${R(l.juros[i])} de juro.${i===alvo?' É dela a sobra.':''}`:i===alvo?'Recebe a sobra primeiro.':`Parcela de ${R(d.parcela)}.`})};
  const chega=()=>{para();e.dataset.fim=1;const k=fila.join();if(!voltas.some(v=>v.fila.join()===k))voltas.push({fila:[...fila],r});
    const ig=(a,b)=>a.meses===b.meses&&a.juros===b.juros,b=K[K.maisBarato],pv=x=>x.passos[0],dif=r.juros-b.juros,ant=pv(b).mes-pv(r).mes,li=(n,x,s)=>[`${n}${s?`<small>${E(s)}</small>`:''}`,`${E(pv(x).nome)}, mês ${pv(x).mes}`,mm(x.meses),R(x.juros)];
    const lin=[...voltas.map((v,i)=>li(voltas.length>1?`Sua ${i+1}ª fila`:'Sua fila',v.r,nomes(v.fila))),li(C.ORDENS.avalanche.nome,K.avalanche),li(C.ORDENS.bola.nome,K.bola),li('Só as parcelas',K.minimo,'a sobra vira gasto')];
    fi.innerHTML=`<div class="cx k-cx"><h3 tabindex="-1">${ig(r,b)?`✓ Tudo pago em ${mm(r.meses)}, pelo menor juro`:`Tudo pago em ${mm(r.meses)}, com ${R(r.juros)} de juros`}</h3><p>${ig(r,b)?`Foram ${R(r.juros)} de juros. Nenhuma outra fila sai mais barata do que esta para a família.`:`São ${R(dif)} a mais que na fila mais barata.${ant>0?` Em troca, a primeira vitória veio ${mm(ant)} antes.`:' E a primeira vitória não veio antes.'}`} Pagando só as parcelas, seriam ${mm(K.minimo.meses)} e ${R(K.minimo.juros)} de juros.</p><div class="tb"><table><thead><tr>${['Caminho','Primeira que acaba','Tudo pago em','Juros'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${lin.map((x,i)=>`<tr${i<voltas.length?' class="k-eu"':''}>${x.map((c,q)=>q?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>${voltas.length>1?`<p class="s-moral">${E(L.moral)}</p>`:'<p>Agora mude a fila e veja o que cada escolha custa.</p>'}<div class="fim" style="margin-top:14px"><button type="button" class="pri" data-refaz>Tentar outra fila</button></div></div>`;
    $$('[data-q]',pa).forEach(x=>x.disabled=true);$('h3',fi).focus({preventScroll:true});fi.scrollIntoView({block:'nearest'})};
  const passo=()=>{m++;pinta();if(m>=r.meses){chega();return true}return r.passos.some(x=>x.mes===m)?'uma':false};
  e.onclick=v=>{const b=v.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
    if(D.d){fila=fila.includes(D.d)?fila.filter(i=>i!==D.d):[...fila,D.d];monta();$(`[data-d="${D.d}"]`,pa).focus({preventScroll:true})}
    else if(D.limpa!=null){fila=[];monta(true)}
    else if(D.ir!=null){fi.innerHTML='';corre()}
    else if(D.refaz!=null){fila=[];fi.innerHTML='';monta(true);pa.scrollIntoView({block:'nearest'})}
    else if(D.q){para();if(D.q==='1'){passo();return}
      const ate=D.q==='uma'?x=>!!x:x=>x===true;if(calmo()){while(!ate(passo()));return}
      if(!ate(passo()))anda=setInterval(()=>{if(!e.isConnected||ate(passo()))para()},420)}};
  monta()};

/* ---------- o controle remoto (aula TV, som e internet) ---------- */
// L.ajustes: [id, nome, valores do bom ao pior, com o que ele mexe]. No atraso do som, o valor certo é o alvo do caso. L.casos[i].onde: linha do grupo "tv" de fatos.js
const TREM='<g id="t-tr"><path d="M0 0h58v18H0zM62 0h58v18H62z" fill="#c8442f"/><path d="M124 0h34q14 2 18 18h-52z" fill="#e2583f"/><path d="M6 4h8v7H6zM19 4h8v7h-8zM32 4h8v7h-8zM45 4h8v7h-8zM68 4h8v7h-8zM81 4h8v7h-8zM94 4h8v7h-8zM107 4h8v7h-8zM130 4h9v7h-9zM144 4h9v7h-9zM158 4h8l5 7h-13z" fill="#ffd76a"/></g>';
const CENA=`<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#22345c"/><circle cx="222" cy="42" r="16" fill="#f6ecc9"/><path d="M0 112 46 80l44 28 58-40 62 44 46-24 64 26v66H0z" fill="#16233f"/><path d="M0 118h320v9H0z" fill="#5b6c91"/><path d="M0 127h320v53h-20v-20a20 20 0 0 0-40 0v20h-24v-20a20 20 0 0 0-40 0v20h-24v-20a20 20 0 0 0-40 0v20h-24v-20a20 20 0 0 0-40 0v20H44v-20a20 20 0 0 0-40 0v20H0z" fill="#41506f"/><g class="t-tm" transform="translate(0 100)">${TREM}${[1,2,3,4].map(i=>`<use class="t-g${i}" href="#t-tr" x="${-13*i}"/>`).join('')}</g><rect class="t-az" width="320" height="180" fill="#2f6bff"/><g font-family="Figtree,system-ui,sans-serif" font-weight="700" fill="#fff" stroke="#0c1424" stroke-width="3" paint-order="stroke"><text x="313" y="17" font-size="12" text-anchor="end">21:40</text><text x="160" y="172" font-size="12.5" text-anchor="middle">A última ponte fecha às dez.</text></g></svg>`;
lab.controle=(L,e)=>{const AJ=L.ajustes,N=Object.fromEntries(AJ.map(a=>[a[0],a])),tv=window.FATOS.grupos.find(g=>g.id==='tv').lin,Q=L.casos.length;let c=0,v={},ini={},guarda=null,foto=0,feito=0,mud=0,fotos=0;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="t-dois"><div class="t-la"><div class="t-qx"><p class="t-nu"></p><h3 tabindex="-1"></h3></div><div class="t-fx"><div class="t-tv"><div class="t-te">${CENA}</div></div><div class="t-so" role="img"></div><p class="t-st" role="status"></p></div><div class="t-fi"></div></div>
  <div class="t-co" role="group" aria-label="Controle remoto, com o menu da TV"><i class="t-le" aria-hidden="true"></i><ul></ul><div class="t-bo"><button type="button" data-foto></button><button type="button" data-fab>Restaurar de fábrica</button></div></div></div>`;
  const te=$('.t-te',e),so=$('.t-so',e),st=$('.t-st',e),fi=$('.t-fi',e),co=$('.t-co',e),ul=$('ul',co),h=$('h3',e),K=()=>L.casos[c],alvo=()=>K().alvo||0,bom=k=>k==='sin'?v.sin===alvo():k==='tela'?v.tela<2:v[k]===0,sobra=()=>AJ.filter(([k])=>k!==K().k&&v[k]!==ini[k]);
  new ResizeObserver(()=>e.style.setProperty('--t-topo',(document.querySelector('.tri')?.offsetHeight||64)+'px')).observe(e); // no celular, a TV fica presa logo abaixo da barra da aula
  const barra=(n,t)=>`<span>${t}</span><span class="t-ba">${Array.from({length:8},(_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')}</span>`;
  const pinta=()=>{te.style.cssText=`--z:${[1,1.03,1.2][v.tela]};--b:${[1,.68,.34][v.eco]*[1,1.05,1.16][v.modo]};--s:${[1,1.15,1.9][v.modo]};--a:${[0,.05,.26][v.modo]}`;te.dataset.m=v.mov;
    const voz=[7,4,2][v.som],mus=[3,5,7][v.som],d=alvo()-v.sin,fora=d?`${Math.abs(d)} ${Math.abs(d)===1?'passo':'passos'} ${d>0?'antes':'depois'} da boca`:'junto com a boca';
    so.innerHTML=barra(voz,'Voz')+barra(mus,'Música')+`<span>A voz sai</span><span class="t-fo${d?' x':''}">${fora}</span>`;so.setAttribute('aria-label',`Som: voz ${voz} de 8, música ${mus} de 8. A voz sai ${fora}.`);
    ul.innerHTML=AJ.map(([k,n,o])=>{const x=v[k]!==ini[k];return`<li${x?' class="mu"':''}><div><b>${E(n)}</b>${x&&foto&&!feito?`<button type="button" class="t-vo" data-v="${k}">Era ${E(o[ini[k]])}. Voltar</button>`:''}</div><div class="t-va" role="group" aria-label="${E(n)}"><button type="button" data-k="${k}" data-d="-1" aria-label="${E(n)}: opção anterior"${feito||v[k]===0?' aria-disabled="true"':''}>‹</button><span>${E(o[v[k]])}</span><button type="button" data-k="${k}" data-d="1" aria-label="${E(n)}: próxima opção"${feito||v[k]===o.length-1?' aria-disabled="true"':''}>›</button></div></li>`}).join('');
    const b=$('[data-foto]',co);b.textContent=foto?'✓ Menu fotografado':'Fotografar o menu';b.setAttribute('aria-disabled',!!(foto||feito));$('[data-fab]',co).setAttribute('aria-disabled',!!feito)};
  const caso=foco=>{const x=K();ini=Object.fromEntries(AJ.map(([k])=>[k,x.ini[k]||0]));v={...ini};foto=feito=0;guarda=null;fi.innerHTML='';$('.t-dois',e).classList.remove('ok');$('.t-nu',e).textContent=`Queixa ${c+1} de ${Q}. ${x.de}`;h.textContent=x.q;st.textContent='Olhe a TV e o som. Depois, mude um ajuste no controle.';st.className='t-st';pinta();if(foco){h.focus({preventScroll:true});$('.t-dois',e).scrollIntoView({block:'start'})}};
  const resolve=()=>{const x=K(),f=tv[x.onde],ult=c===Q-1;feito=1;pinta();st.textContent='';$('.t-dois',e).classList.add('ok');fi.innerHTML=`<div class="cx"><h3 tabindex="-1">✓ Era o ajuste ${E(N[x.k][1])}</h3><p>${E(x.ok)}</p><p class="t-na"><b>Na sua TV:</b> ${E(f[1])}.</p>${ult?`<p class="s-moral">${E(L.moral)}</p><p>Foram ${mud} mudanças para ${Q} queixas. Você fotografou o menu antes de mexer em ${fotos||'nenhuma'}${fotos?' delas':''}.</p>`:''}<div class="fim" style="margin-top:14px">${ult?'<button type="button" data-de>Fazer de novo</button>':'<button type="button" class="pri" data-px>Próxima queixa</button>'}</div></div>`;if(ult)e.dataset.fim=1;$('h3',fi).focus({preventScroll:true});fi.scrollIntoView({block:'nearest'})};
  const diz=(t,k)=>{st.textContent=t;st.className='t-st'+(k?' '+k:'')};
  const julga=(k,a)=>{const x=K(),s=sobra(),nm=N[k][1],vl=N[k][2][v[k]],cab=`${nm}: ${vl}. `;
    if(bom(x.k)&&!s.length)return resolve();
    const volte=s.length===1?`Agora falta voltar ${s[0][1]} ao que era.`:`Agora falta voltar ${s.length} ajustes ao que eram.`,mem=foto?'':' Sem a foto do menu, vai de memória.';
    if(k===x.k){if(bom(k))return diz(cab+'A queixa sumiu. '+volte+mem,'am');
      if(k==='sin')return diz(cab+(v.sin>alvo()?'Passou do ponto: agora a voz sai depois da boca.':Math.abs(alvo()-v.sin)<Math.abs(alvo()-a)?'Chegou mais perto. Mais um passo.':'Ficou mais longe.'));
      return diz(cab+(v[k]<a?'Melhorou, mas ainda dá para notar.':'Piorou. Tente para o outro lado.'))}
    if(v[k]===ini[k])return diz(cab+'Voltou ao que era.'+(bom(x.k)?' '+volte:''));
    diz(`${cab}Esse ajuste mexe com ${N[k][3]}, e a queixa é outra. ${s.length>1?`Já são ${s.length} mudanças ao mesmo tempo: se melhorar, você não vai saber qual delas foi.`:'Volte ao valor de antes e tente outro.'}`,s.length>1?'vm':'')};
  const poe=(k,n)=>{const a=v[k];if(n<0||n>=N[k][2].length||n===a)return;v[k]=n;mud++;co.classList.remove('pi');void co.offsetWidth;co.classList.add('pi');pinta();julga(k,a)};
  e.onclick=y=>{const b=y.target.closest('button');if(!b||b.getAttribute('aria-disabled')==='true')return;const D=b.dataset,foca=s=>$(s,co)?.focus({preventScroll:true});
    if(D.k){poe(D.k,v[D.k]+ +D.d);if(!feito)foca(`[data-k="${D.k}"][data-d="${D.d}"]`)}
    else if(D.v){poe(D.v,ini[D.v]);if(!feito)foca(`[data-k="${D.v}"][data-d="1"]`)}
    else if(D.foto!=null){foto=1;if(!sobra().length&&v[K().k]===ini[K().k])fotos++;pinta();diz(sobra().length||v[K().k]!==ini[K().k]?'Foto tirada. Ainda bem que aqui o treino lembra dos valores de antes. Em casa, a foto vem primeiro.':'Foto tirada. Agora você sabe voltar.','ok');foca('[data-foto]')}
    else if(D.fab!=null){guarda={...v};v={modo:2,mov:2,tela:1,eco:1,som:1,sin:0};pinta();diz('','');st.className='t-st vm';st.innerHTML='<b>A TV voltou a ser como saiu da loja.</b> Foram embora as contas, os aplicativos e a senha do Wi-Fi. E as queixas aumentaram, porque a TV de loja vem com cor forte e movimento liso. <button type="button" data-des>Desfazer, só aqui no treino</button>'}
    else if(D.des!=null){v=guarda;pinta();diz('Desfeito. Em uma TV de verdade, esse botão não existe.');foca('[data-foto]')}
    else if(D.px!=null){c++;caso(true)}else if(D.de!=null){c=mud=fotos=0;caso(true)}};
  caso()};

/* ---------- o detetive do computador (aula Computador e celular) ---------- */
// casos: {n, q queixa, d dados, x:[[exame, minutos, resultado]], prova:[exames que mostram a causa], causas:[[nome, exame que responde, por que não]], acoes:[[o que fazer, o que acontece]], med}. A primeira causa e a primeira ação são as certas
lab.detetive=(L,e)=>{const Q=L.casos.length,mistura=l=>{const o=l.map((x,i)=>[x,i]);for(let i=o.length;--i;){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o};let c=0,vistos=[],causa=0,acao=0,oc=[],oa=[],conta=[];
  e.innerHTML=`<p>${E(L.intro)}</p><div class="o-ca"></div>`;const q=$('.o-ca',e),gasto=()=>vistos.reduce((s,i)=>s+L.casos[c].x[i][1],0),mn=n=>`${n} ${n===1?'minuto':'minutos'}`;
  const relogio=()=>{const g=gasto(),t=Math.max(L.tempo,g);return`<p class="o-re${g>L.tempo?' x':''}"><span aria-hidden="true">${Array.from({length:t},(_,i)=>`<i${i<g?' class="on"':''}></i>`).join('')}</span><b>${g?`${mn(g)} de exame`:`${mn(L.tempo)} para examinar`}</b></p>`};
  const exames=()=>L.casos[c].x.map(([n,m,r],i)=>`<li${vistos.includes(i)?' class="on"':''}>${vistos.includes(i)?`<div><b>${E(n)}</b><small>${mn(m)}</small></div><p>${E(r)}</p>`:`<button type="button" data-x="${i}"${causa?' disabled':''}><b>${E(n)}</b><small>${mn(m)}</small></button>`}</li>`).join('');
  const caso=foco=>{const x=L.casos[c];vistos=[];causa=acao=0;oc=mistura(x.causas);oa=mistura(x.acoes);
    q.innerHTML=`<p class="o-nu">Caso ${c+1} de ${Q}: ${E(x.n)}</p><h3 tabindex="-1">${E(x.q)}</h3><p>${E(x.d)}</p><div class="o-dois"><div><h4>Exames: só olham</h4><div class="o-rl"></div><ul class="o-ex"></ul></div><div><h4>Qual é a causa?</h4><div class="ops o-cs">${oc.map(([y,i])=>`<button type="button" data-c="${i}">${E(y[0])}</button>`).join('')}</div><p class="o-st" role="status">Faça os exames que quiser, na ordem que quiser. Depois, diga a causa.</p><div class="o-ac"></div></div></div>`;pinta();if(foco){$('h3',q).focus({preventScroll:true});q.scrollIntoView({block:'start'})}};
  const pinta=()=>{$('.o-rl',q).innerHTML=relogio();$('.o-ex',q).innerHTML=exames()},diz=t=>$('.o-st',q).textContent=t;
  e.onclick=y=>{const b=y.target.closest('button');if(!b||b.disabled)return;const D=b.dataset,x=L.casos[c];
    if(D.x){vistos.push(+D.x);pinta();const l=$$('.o-ex>li',q)[+D.x];l.tabIndex=-1;l.focus({preventScroll:true});diz(gasto()>L.tempo?'Passou dos dez minutos. Exame demorado fica para quando os rápidos não respondem.':vistos.some(i=>x.prova.includes(i))?'Algum destes números chama a atenção?':'Anotado. Este está dentro do normal?')}
    else if(D.c){const[n,ex,nao]=x.causas[+D.c];
      if(+D.c){diz(ex!=null&&vistos.includes(ex)?`${n}? ${nao}`:`${n}? Pode ser, mas nenhum exame feito até aqui mostra isso.${ex!=null?` Quem responde é o exame “${x.x[ex][0]}”.`:''}`);return}
      if(!vistos.some(i=>x.prova.includes(i))){diz(`${n}? Bom palpite. Qual exame prova? Faça antes de mexer em qualquer coisa.`);return}
      causa=1;pinta();$$('.o-cs button',q).forEach(k=>{k.disabled=true;if(k===b)k.classList.add('sel')});diz(`Isso. ${x.pq}`);
      $('.o-ac',q).innerHTML=`<h4 tabindex="-1">O que fazer primeiro?</h4><div class="o-as">${oa.map(([z,i])=>`<button type="button" data-a="${i}">${E(z[0])}</button>`).join('')}</div><p class="o-sa" role="status"></p>`;$('.o-ac h4',q).focus({preventScroll:true});$('.o-ac',q).scrollIntoView({block:'nearest'})}
    else if(D.a){const s=$('.o-sa',q),z=x.acoes[+D.a];
      if(+D.a){b.classList.add('x');b.disabled=true;acao++;s.className='o-sa x';s.textContent=z[1];return}
      const ult=c===Q-1,min=Math.min(...x.prova.map(i=>x.x[i][1]));conta.push([x.n,gasto(),min,acao]);$$('.o-as button',q).forEach(k=>k.disabled=true);b.classList.add('sel');s.className='o-sa';s.textContent=z[1];
      $('.o-ac',q).insertAdjacentHTML('beforeend',`<div class="cx o-me"><h4 tabindex="-1">✓ Antes e depois</h4><p>${E(x.med)}</p>${ult?`<div class="tb"><table><thead><tr>${['Caso','Você gastou','O exame que bastava','Mexeu errado'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${conta.map(k=>`<tr><th scope="row">${E(k[0])}</th><td>${mn(k[1])}</td><td>${mn(k[2])}</td><td>${k[3]?k[3]+(k[3]===1?' vez':' vezes'):'nenhuma'}</td></tr>`).join('')}</tbody></table></div><p class="s-moral">${E(L.moral)}</p>`:''}<div class="fim" style="margin-top:14px">${ult?'<button type="button" data-de>Fazer de novo</button>':'<button type="button" class="pri" data-px>Próximo caso</button>'}</div></div>`);if(ult)e.dataset.fim=1;$('.o-me h4',q).focus({preventScroll:true});$('.o-me',q).scrollIntoView({block:'nearest'})}
    else if(D.px!=null){c++;caso(true)}else if(D.de!=null){c=0;conta=[];caso(true)}};
  caso()};

/* ---------- verdade ou exagero (aula O que já fizeram com o Claude) ---------- */
// recortes: [manchete, 0 aconteceu | 1 com um porém | 2 não aconteceu, o que houve, [rótulo, link]?]
const SELO=['Aconteceu','Tem um porém','Não aconteceu'];
lab.verdade=(L,e)=>{const F=L.recortes,n=F.length,r=[];
  e.innerHTML=`<p>${E(L.intro)}</p><div class="h-jo"></div>`;const j=$('.h-jo',e);
  const abre=foco=>{const i=r.length,x=F[i];j.innerHTML=`<p class="h-nu">Recorte ${i+1} de ${n}</p><div class="h-pa"><h3 tabindex="-1">${E(x[0])}</h3></div><div class="ops h-op">${SELO.map((s,k)=>`<button type="button" data-r="${k}">${s}</button>`).join('')}</div><div class="h-re" role="status"></div>`;if(foco){$('h3',j).focus({preventScroll:true});j.scrollIntoView({block:'nearest'})}};
  const fecha=()=>{const c=r.filter((k,i)=>k===F[i][1]).length;e.dataset.fim=1;j.innerHTML=`<h3 tabindex="-1">Você acertou ${c} de ${n}</h3><ul class="h-li">${F.map((x,i)=>`<li><b>${r[i]===x[1]?'✓':'✗'} ${E(x[0])}</b><span>${SELO[x[1]]}${r[i]===x[1]?'':`. Você disse: ${SELO[r[i]].toLowerCase()}`}</span></li>`).join('')}</ul><p class="s-moral">${E(L.moral)}</p><div class="fim"><button type="button" data-de>Ler os recortes de novo</button></div>`;$('h3',j).focus({preventScroll:true});j.scrollIntoView({block:'start'})};
  e.onclick=y=>{const b=y.target.closest('button');if(!b)return;const D=b.dataset;
    if(D.r){const x=F[r.length],k=+D.r;r.push(k);$$('.h-op button',j).forEach((z,q)=>{z.disabled=true;if(q===k)z.classList.add('sel')});
      $('.h-re',j).innerHTML=`<p class="h-se s${x[1]}">${SELO[x[1]]}</p><p><b>${k===x[1]?'Você acertou.':'Não foi bem assim.'}</b> ${E(x[2])}</p>${x[3]?`<p class="h-fo">Leia na fonte: <a href="${E(x[3][1])}" target="_blank" rel="noopener">${E(x[3][0])}</a></p>`:''}<div class="fim"><button type="button" class="pri" data-px>${r.length===n?'Ver o resultado':'Próximo recorte'}</button></div>`;$('[data-px]',j).focus({preventScroll:true});$('.h-re',j).scrollIntoView({block:'nearest'})}
    else if(D.px!=null)r.length===n?fecha():abre(true);else if(D.de!=null){r.length=0;abre(true)}};
  abre()};
}}
