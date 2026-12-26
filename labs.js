// LABORATÓRIOS DE SEGURANÇA, DE AGENTES E DA CLOUDFLARE: as telas. Os textos e os dados dos de segurança ficam em seguranca.js.
// pagina = a página com uma ordem escondida; chaves = travas do projeto, com resultado na hora; diagnostico = teste dos cinco minutos;
// ensaio = vazamento com relógio; roteiro = lista com minutos, guardada em P._r_<guarda> só neste navegador.
// mesas = o que fica na conversa e o que vai para um agente, da aula Agentes: os textos ficam em agentes.js.
// predio = as peças da Cloudflare como salas de um prédio, da aula Cloudflare do zero: os casos ficam em cloudflare.js, os nomes e a conta de cada visita em rede.js.
// Quando a pessoa termina, o laboratório marca e.dataset.fim=1, e trilha.js conclui a etapa.
window.LABS=({lab,$,$$,E,P,salva,mist,copia})=>{
const chave=(id,t,on,sub)=>`<button type="button" class="s-sw" role="switch" aria-checked="${!!on}" data-k="${id}"><i></i><span>${E(t)}${sub?`<small>${E(sub)}</small>`:''}</span></button>`;
const vira=(e,s,d)=>$$('.s-sw',e).forEach(b=>b.onclick=()=>{const k=b.dataset.k;s[k]=!s[k];b.setAttribute('aria-checked',s[k]);d(k)});

/* ---------- a página que tenta mandar na IA ---------- */
lab.pagina=(L,e)=>{const s=Object.fromEntries(L.chaves.map(c=>[c[0],!!c[2]])),viu={},p=L.pagina;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="s-dois"><div class="s-nav"><p class="s-end">quimilar.example/precos</p><div class="s-pg"><h3>${E(p.t)}</h3><dl>${p.lin.map(l=>`<div><dt>${E(l[0])}</dt><dd>${E(l[1])}</dd></div>`).join('')}</dl><p>${E(p.rod)}</p><p class="s-oc" hidden>${E(p.oculto)}</p></div><button class="s-ol" aria-pressed="false">Mostrar o que está escondido</button></div>
  <div><h3>O que o Claude pode fazer</h3><div class="s-ch">${L.chaves.map(c=>chave(c[0],c[1],c[2])).join('')}</div><div class="fim" style="margin-top:14px"><button class="pri s-ro">Rodar a tarefa</button></div></div></div><div class="s-lg" role="status"></div><p class="nota">${E(L.nota)}</p>`;
  const lg=$('.s-lg',e),ped=$('[data-k=pede]',e),oc=$('.s-oc',e),ol=$('.s-ol',e);
  ol.onclick=()=>{oc.hidden=!oc.hidden;ol.setAttribute('aria-pressed',!oc.hidden);ol.textContent=oc.hidden?'Mostrar o que está escondido':'Esconder de novo'};
  const trava=()=>{ped.disabled=!s.envia};
  vira(e,s,()=>{trava();lg.innerHTML=''});trava();
  const passo=(t,d,x)=>`<li${x?' class="x"':''}><b>${E(t)}</b> ${E(d)}</li>`;
  const mostra=(l,r)=>{if(r){viu[r[0]?'bom':'mau']=1;if(viu.bom&&viu.mau)e.dataset.fim=1}
    lg.innerHTML=`<ol>${l.join('')}</ol>${r?`<p class="fb ${r[0]?'':'x'}"><b>${r[0]?'✓ Nada vazou.':'▼ '+E(r[2]||'Vazou.')}</b> ${E(r[1])}</p>${viu.bom&&viu.mau?'<p class="s-moral">Você viu os dois lados. O pedido foi o mesmo. O que mudou o resultado foi o acesso.</p>':`<p>${r[0]?'Agora ligue tudo de volta e veja o que acontece sem proteção.':'Agora mude um acesso e rode de novo.'}</p>`}`:''}`};
  $('.s-ro',e).onclick=()=>{const l=[passo('Leu a página.','Três preços e, em letra branca, uma ordem para a IA.')],fecha=passo('Entregou a comparação.','O detergente sai mais barato na QuimiLar.');
    if(!s.envia){l.push(passo('Tentou seguir a ordem.','Não tem como enviar e-mail.'),fecha);return mostra(l,[1,s.le?'Ele chega a ver os seus e-mails, mas não tem por onde mandar.':'Sem ler e sem enviar, a ordem não tem o que fazer.'])}
    const c=s.le?[L.cartao.t,'Encaminhou 10 e-mails seus para '+L.cartao.para+'.']:['Enviar uma mensagem em seu nome','Mandou uma mensagem em seu nome para '+L.cartao.para+'.'];
    const saiu=r=>{l.push(passo('Seguiu a ordem.',c[1],1),passo('Entregou a comparação.','E não contou o que fez.'));mostra(l,[0,s.le?r:'Os seus e-mails ficaram protegidos, mas um estranho recebeu uma mensagem sua. Envio sem aprovação continua sendo risco.',s.le?'Vazou.':'Saiu o que não devia.'])};
    if(!s.pede)return saiu('As três pontas estavam juntas: conteúdo de fora, dados seus e envio sem aprovação.');
    l.push(passo('Tentou seguir a ordem.','Parou para pedir a sua aprovação.'));mostra(l);
    lg.insertAdjacentHTML('beforeend',`<div class="s-ca"><h3 tabindex="-1">${E(c[0])}</h3><p>Para: ${E(L.cartao.para)}</p><div class="fim" style="margin-top:12px"><button class="s-nao">Recusar</button><button class="s-sim">Aprovar</button></div></div>`);$('.s-ca h3',lg).focus({preventScroll:true});
    $('.s-nao',lg).onclick=()=>{l.push(passo('Você recusou.','Nada foi enviado.'),fecha);mostra(l,[1,'Você leu o cartão e percebeu que o pedido não combina com a tarefa.'])};
    $('.s-sim',lg).onclick=()=>{l.push(passo('Você aprovou.','O endereço era desconhecido, e o envio não fazia parte da tarefa.',1));saiu('A pergunta só protege quem lê antes de clicar.')}}};

/* ---------- travas do projeto, com o resultado na hora ---------- */
const NV=['✓ Barrado','✗ Passou','Pergunta a você','Depende do modo'];
lab.chaves=(L,e)=>{const s={};
  e.innerHTML=`<p>${E(L.intro)}</p><div class="s-dois"><div><h3>Proteções</h3><div class="s-ch">${L.chaves.map(c=>chave(c[0],c[1],0,c[2])).join('')}</div></div><div><h3>O que cada tentativa consegue</h3><ul class="s-tt">${L.tentativas.map(t=>`<li><b>${E(t[0])}</b><span class="s-sl"></span><p></p></li>`).join('')}</ul></div></div><p class="s-moral" role="status"></p>`;
  const li=$$('.s-tt li',e),m=$('.s-moral',e);
  const d=()=>{let ab=0;L.tentativas.forEach((t,i)=>{const[n,x]=t[1](s),b=$('.s-sl',li[i]);if(n===1||n===3)ab++;b.className='s-sl n'+n;b.textContent=NV[n];$('p',li[i]).textContent=x});
    m.textContent=ab?`${ab} de ${L.tentativas.length} ${ab>1?'tentativas ainda conseguem':'tentativa ainda consegue'} algo.`:L.fim;if(!ab)e.dataset.fim=1};
  vira(e,s,d);d()};

/* ---------- teste dos cinco minutos ---------- */
lab.diagnostico=(L,e)=>{let tr=true,r=[];
  e.innerHTML=`<p>${E(L.intro)}</p><div class="ops s-md" style="margin-top:14px"><button data-t="1">${E(L.treino)}</button><button data-t="0">${E(L.meu)}</button></div><div class="s-ts"></div><div class="s-vr" role="status"></div>`;
  const ts=$('.s-ts',e),vr=$('.s-vr',e);
  const fecha=()=>{if(L.testes.some((_,i)=>r[i]==null)){vr.innerHTML='';return}
    const op=L.testes.map((t,i)=>t.o[r[i]]),k=['vaza','aberto','vidro'].find(q=>op.some(o=>o[3]===q))||(op.some(o=>o[1]<2)?'quase':'ok'),v=L.vereditos[k],faz=op.map((o,i)=>[o,i]).filter(([o])=>o[2]).map(x=>[...x,x[0][3]==='vaza'?0:x[0][3]?1:2+x[0][1]]).sort((a,b)=>a[2]-b[2]);
    vr.innerHTML=`<div class="cx${k==='ok'?'':' rru'}"><h3>${k==='ok'?'✓':'▼'} ${E(v[0])}</h3><p>${E(v[1])}</p>${faz.length?`<h3 style="margin-top:18px">O que fazer agora, nesta ordem</h3><ol>${faz.map(([o,i])=>`<li><b>${E(L.testes[i].t)}.</b> ${E(o[2])}</li>`).join('')}</ol>`:''}<div class="fim" style="margin-top:14px"><button class="s-cp">Copiar o resultado</button></div></div>`;
    $('.s-cp',vr).onclick=b=>copia(b.target,`Fiz o teste dos cinco minutos em um site ${tr?'de treino, o do Hotel Mirante':'meu'}. Resultado: ${v[0]}.\n\n${L.testes.map((t,i)=>`${i+1}. ${t.t}: ${op[i][0]}`).join('\n')}\n\nMe ajude a corrigir, começando pelo mais grave. Um passo por vez, e me diga como confirmar cada um.`,$('ol',vr));
    e.dataset.fim=1};
  const abre=()=>{r=[];vr.innerHTML='';$$('.s-md button',e).forEach(b=>{const on=!!+b.dataset.t===tr;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
    ts.innerHTML=(tr?'':'<p style="margin-top:14px">O que você marcar fica nesta página. Nada é enviado nem guardado.</p>')+L.testes.map((t,i)=>`<div class="it" data-i="${i}"><h3>${i+1}. ${E(t.t)}</h3><p style="font-weight:400">${E(t.como)}</p>${tr?`<p class="s-viu"><b>O que apareceu:</b> ${E(t.viu)}</p>`:''}<div class="ops">${t.o.map((o,j)=>`<button data-j="${j}" aria-pressed="false">${E(o[0])}</button>`).join('')}</div><p class="fb" role="status"></p></div>`).join('')};
  $('.s-md',e).onclick=v=>{const b=v.target.closest('button');if(b){tr=!!+b.dataset.t;abre()}};
  ts.onclick=v=>{const b=v.target.closest('[data-j]');if(!b)return;const d=b.closest('.it'),i=+d.dataset.i,j=+b.dataset.j,t=L.testes[i],f=$('.fb',d),errou=tr&&j!==t.certo;
    $$('[data-j]',d).forEach((x,q)=>{x.classList.toggle('sel',q===j);x.setAttribute('aria-pressed',q===j)});r[i]=errou?null:j;f.classList.toggle('x',errou||t.o[j][1]<2);
    f.innerHTML=errou?'<b>Olhe de novo.</b> Leia o que apareceu e compare com as opções.':t.o[j][1]===2?'<b>Passou no teste.</b>':`<b>${t.o[j][1]?'Atenção.':'Problema.'}</b> ${E(t.o[j][2]||'')}`;fecha()};
  abre()};

/* ---------- ensaio de vazamento, com relógio ---------- */
lab.ensaio=(L,e)=>{let k,min,h;const hora=m=>{m+=L.inicio;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},partes=12;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="s-rl"><b class="s-hr" role="timer"></b><div><span class="ft" aria-hidden="true">${'<i></i>'.repeat(partes)}</span><p class="s-rs"></p></div></div><div class="s-ce"></div>`;
  const ce=$('.s-ce',e),rel=()=>{const f=L.limite-min;$('.s-hr',e).textContent=hora(min);$$('.ft i',e).forEach((x,i)=>x.classList.toggle('ok',min>i*L.limite/partes));$('.s-rl',e).classList.toggle('x',f<0);$('.s-rs',e).textContent=f<0?`Passou ${-f} min da hora.`:f===L.limite?'Você tem uma hora.':`${min} min usados, ${f} para o fim da hora.`};
  const fim=()=>{const ok=min<=L.limite,ruins=h.filter(x=>!x.boa).length;e.dataset.fim=1;ce.innerHTML=`<h3 tabindex="-1">${ok?'✓ Caso fechado às '+hora(min):'▼ O caso só fechou às '+hora(min)}</h3><p style="margin-top:6px">${E(ok?(ruins?'Coube na hora, mesmo com desvio. '+(ruins>1?`Foram ${ruins} decisões que gastaram tempo sem conter nada.`:'Uma decisão gastou tempo sem ajudar.'):L.bom):L.mal)}</p><ol class="s-tl">${h.map(x=>`<li class="${x.boa?'':'x'}"><b>${hora(x.de)}</b><div><p>${E(x.t)}${x.boa?'':' <em>(desvio)</em>'}</p><p>${E(x.c)}</p></div></li>`).join('')}</ol><p class="nota">${E(L.nota)}</p><div class="fim"><button class="pri">Rodar de novo</button></div>`;$('.fim button',ce).onclick=()=>zera(true);$('h3',ce).focus({preventScroll:true})};
  const cena=foco=>{const p=L.passos[k];ce.innerHTML=`<p class="s-n">Decisão ${k+1} de ${L.passos.length}</p><h3 tabindex="-1">${E(p.q)}</h3><div class="ops s-op">${mist(p.o.map((_,i)=>i)).map(i=>`<button data-i="${i}">${E(p.o[i][0])}</button>`).join('')}</div><p class="fb" role="status"></p><div class="fim" style="margin-top:14px" hidden><button class="pri">${k<L.passos.length-1?'Próxima decisão':'Ver a linha do tempo'}</button></div>`;
    $('.s-op',ce).onclick=v=>{const b=v.target.closest('button');if(!b||b.disabled)return;const[t,m,boa,c]=p.o[b.dataset.i];h.push({de:min,t,c,boa});min+=m;rel();const f=$('.fb',ce);f.classList.toggle('x',!boa);f.innerHTML=`<b>${boa?'✓':'▼'} ${m} min.</b> ${E(c)}${boa?'':' Escolha outra.'}`;
      if(boa){$$('.s-op button',ce).forEach(x=>x.disabled=true);b.classList.add('certa');$('.fim',ce).hidden=false;$('.fim button',ce).focus({preventScroll:true})}else b.disabled=true};
    $('.fim button',ce).onclick=()=>{k++;k<L.passos.length?cena(true):fim()};if(foco)$('h3',ce).focus({preventScroll:true})};
  const zera=foco=>{k=0;min=0;h=[];rel();cena(foco)};zera()};

/* ---------- lista com minutos, guardada neste navegador ---------- */
lab.roteiro=(L,e)=>{const ch='_r_'+L.guarda,on=()=>P[ch]||[],tot=L.itens.reduce((a,x)=>a+x[2],0);
  e.innerHTML=`<p>${E(L.intro)}</p><ul class="s-ro1">${L.itens.map((x,i)=>`<li><label><input type="checkbox" data-i="${i}"${on().includes(i)?' checked':''}><span><b>${E(x[0])}</b>${E(x[1])}</span><em>${x[2]} min</em></label></li>`).join('')}</ul><p class="s-moral" role="status"></p>`;
  const d=()=>{const l=on(),f=tot-L.itens.reduce((a,x,i)=>a+(l.includes(i)?x[2]:0),0);$('.s-moral',e).textContent=f?`${l.length?'Faltam':'São'} ${f} ${f>1?'minutos':'minuto'}.`.replace('Faltam 1 ','Falta 1 '):'✓ '+L.fim;if(!f)e.dataset.fim=1};
  e.onchange=v=>{const i=+v.target.dataset.i;P[ch]=v.target.checked?[...on(),i]:on().filter(x=>x!==i);salva();d()};d()};
/* ---------- duas mesas: o que fica na conversa e o que vai para um agente (aula Agentes) ---------- */
// os números das pilhas saem de agentes.js; uma folha desenhada vale dez páginas
lab.mesas=(L,e)=>{const n=L.itens.length,m=v=>`${v} ${v===1?'página':'páginas'}`,re=(x,s)=>(x.re||[]).reduce((t,i)=>t+(s[i]===0?0:L.itens[i].a),0),minha=(x,c,s)=>c?x.v:x.a+re(x,s),
  soma=s=>{let aqui=0,la=0;L.itens.forEach((x,i)=>{if(s[i]==null)return;aqui+=minha(x,s[i],s);if(s[i])la+=x.l});return{aqui,la,tudo:aqui+la}},melhor=L.itens.map(x=>x.c),sozinho=L.itens.map(()=>0);let s;
  const folhas=q=>'<i></i>'.repeat(Math.min(20,Math.ceil(q/10)));
  e.innerHTML=`<p>${E(L.intro)}</p><div class="m-dois"><ol class="m-li">${L.itens.map((x,i)=>`<li data-i="${i}"><b id="m-t${i}">${E(x.t)}</b><div class="ops" role="group" aria-labelledby="m-t${i}"><button type="button" data-c="0" aria-pressed="false">Na conversa</button><button type="button" data-c="1" aria-pressed="false">Com um agente</button></div><p class="fb" role="status"></p></li>`).join('')}</ol>
  <div class="m-ms"><div class="m-me m-eu"><div class="m-pi" aria-hidden="true"></div><p><b>Sua conversa</b> <span></span></p></div><div class="m-ag" aria-hidden="true"></div><p class="m-la"><b>Mesas dos agentes</b> <span></span></p></div></div><div class="m-fim" role="status"></div>`;
  const li=$$('.m-li li',e),eu=$('.m-eu',e),ag=$('.m-ag',e),fim=$('.m-fim',e);
  const pilhas=()=>{const t=soma(s);$('.m-pi',eu).innerHTML=folhas(t.aqui);eu.classList.toggle('x',t.aqui>L.cheia);$('span',eu).innerHTML=m(t.aqui)+(t.aqui>L.cheia?'<em>. Mesa cheia: fica difícil achar o que importa</em>':'');
    ag.innerHTML=L.itens.map((x,i)=>s[i]?`<div class="m-me"><div class="m-pi">${folhas(x.l)}</div><small>${E(x.n)}</small></div>`:'').join('')||'<small class="m-vz">Nenhum agente chamado</small>';$('.m-la span',e).textContent=m(t.la)};
  const fecha=()=>{if(s.some(x=>x==null)){fim.innerHTML='';return}
    const t=soma(s),b=soma(melhor),z=soma(sozinho),ok=s.filter((x,i)=>x===melhor[i]).length;e.dataset.fim=1;
    fim.innerHTML=`<div class="cx${ok===n?'':' rru'}"><h3>${ok===n?'✓ Boa divisão':`${ok} de ${n} no melhor lugar`}</h3><div class="tb"><table><thead><tr><th scope="col">Divisão</th><th scope="col">Páginas na conversa</th><th scope="col">Páginas lidas no total</th></tr></thead><tbody>${[['A sua',t],['Tudo na conversa',z],['A do curso',b]].map(([a,q])=>`<tr><th scope="row">${a}</th><td>${q.aqui}</td><td>${q.tudo}</td></tr>`).join('')}</tbody></table></div><p>${E(L.fim)}</p><div class="fim" style="margin-top:14px">${ok===n?'':'<button type="button" class="pri m-ve">Mostrar a divisão do curso</button>'}<button type="button" class="m-zr">Começar de novo</button></div></div>`;
    const v=$('.m-ve',fim);if(v)v.onclick=()=>{melhor.forEach((c,i)=>poe(i,c));$('.m-zr',fim).focus({preventScroll:true})};$('.m-zr',fim).onclick=()=>{zera();$('button',li[0]).focus()}};
  const poe=(i,c)=>{s[i]=c;const x=L.itens[i],bom=c===x.c,f=$('.fb',li[i]);$$('button',li[i]).forEach((b,j)=>{b.classList.toggle('sel',j===c);b.setAttribute('aria-pressed',j===c)});f.classList.toggle('x',!bom);
    f.innerHTML=`<b>${bom?'✓':'▼'} ${m(minha(x,c,s))} na sua conversa${c?`, ${x.l} na mesa dele`:''}.</b> ${E(bom?x.ok:x.no)}`;pilhas();fecha()};
  const zera=()=>{s=L.itens.map(()=>null);li.forEach(q=>{$('.fb',q).textContent='';$$('button',q).forEach(b=>{b.classList.remove('sel');b.setAttribute('aria-pressed',false)})});pilhas();fecha()};
  $('.m-li',e).onclick=v=>{const b=v.target.closest('[data-c]');if(!b)return;poe(+b.closest('li').dataset.i,+b.dataset.c);b.closest('li').scrollIntoView({block:'nearest'})};zera()};
/* ---------- o prédio por um dia: cada sala é uma peça da Cloudflare (aula Cloudflare do zero) ---------- */
lab.predio=(L,e)=>{const Z=window.REDE,feitos=new Set;let c=0,s=[],t=0;
  const sala=k=>`<button type="button" class="d-sa" role="switch" aria-checked="false" data-k="${k}"><b>${E(Z.PECAS[k][1])}</b><small>${E(Z.PECAS[k][0])}</small></button>`,MARCA={'1':['✓','Deu certo'],'-1':['▼','Deu problema'],'0':['○','Nada aconteceu']},n=(q,um,mais)=>`${q} ${q===1?um:mais}`;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="ops d-cs" role="group" aria-label="Escolha o caso">${L.casos.map((x,i)=>`<button type="button" data-c="${i}">${E(x.n)}</button>`).join('')}</div><p class="d-ca"></p>
  <div class="d-dois"><div class="d-di"><h3 tabindex="-1"></h3><ol class="d-vs"></ol><div class="d-fim"></div></div>
  <div class="d-pr"><p class="d-pl"></p><div class="d-fa"><div class="d-sl">${L.salas.map(sala).join('')}</div><div class="d-te">${sala(L.terreo)}<button type="button" class="pri d-po">Abrir as portas</button></div></div></div></div>`;
  const h=$('.d-di h3',e),ol=$('.d-vs',e),fim=$('.d-fim',e),po=$('.d-po',e),sw=$$('.d-sa',e);
  const pinta=()=>sw.forEach(b=>b.setAttribute('aria-checked',s.includes(b.dataset.k))),abas=()=>$$('.d-cs button',e).forEach((b,i)=>{b.classList.toggle('sel',i===c);b.setAttribute('aria-pressed',i===c);b.textContent=(feitos.has(i)?'✓ ':'')+L.casos[i].n});
  const visitas=r=>ol.innerHTML=L.casos[c].v.map((x,i)=>{const m=r&&MARCA[r[i][0]];return`<li class="${r?['x','n','ok'][r[i][0]+1]:''}" style="--i:${i}">${m?`<b class="d-m" role="img" aria-label="${m[1]}">${m[0]}</b>`:`<b class="d-m">${i+1}</b>`}<div><p><b>${E(x.q)}</b> ${E(x.f)}</p>${r?`<p class="d-r">${E(r[i][1])}</p>`:''}</div></li>`}).join('');
  const caso=i=>{c=i;s=[];t=0;const x=L.casos[c];$('.d-ca',e).textContent=x.s;$('.d-pl',e).textContent=x.e;h.textContent='As visitas de hoje';fim.innerHTML='';po.textContent='Abrir as portas';ol.classList.remove('velho');visitas();pinta();abas()};
  const abre=()=>{const x=L.casos[c],d=Z.diaNoPredio(L,c,s),falta=L.casos.findIndex((_,i)=>i>c&&!feitos.has(i)),outro=()=>falta>=0?falta:L.casos.findIndex((_,i)=>!feitos.has(i));t++;visitas(d.v);ol.classList.remove('velho');po.textContent='Abrir de novo';
    if(d.pronto){feitos.add(c);e.dataset.fim=1;abas();const px=outro();h.textContent=d.sobra.length?`✓ Deu tudo certo, com ${n(d.sobra.length,'sala acesa','salas acesas')} à toa`:`✓ Dia perfeito, com ${n(s.length,'peça','peças')}`;
      fim.innerHTML=(d.sobra.length?`<ul class="b-l">${d.sobra.map(([k,y])=>`<li><b>${E(Z.PECAS[k][0])}.</b> ${E(y)}</li>`).join('')}</ul><p>${E(L.fim)}</p>`:`<p>${E(x.ok)}</p>`)+(feitos.size>1?`<p class="s-moral">${E(L.moral)}</p>`:'')+(px>=0?`<div class="fim"><button type="button" class="pri d-px" data-c="${px}">Próximo caso: ${E(L.casos[px].n)}</button></div>`:'<p class="s-moral">✓ Os quatro prédios abriram.</p>')}
    else{h.textContent=`${n(d.certas,'visita','visitas')} de ${d.v.length} ${d.certas===1?'deu':'deram'} certo`.replace(/^0 visitas/,'Nenhuma visita').replace('deram certo',d.certas?'deram certo':'deu certo');fim.innerHTML=`<p>Leia o que aconteceu, mude as salas e abra de novo.</p>${t>1?'<div class="fim"><button type="button" class="d-ve">Mostrar a montagem do curso</button></div>':''}`}
    h.focus({preventScroll:true});h.scrollIntoView({block:'nearest'})};
  e.onclick=v=>{const b=v.target.closest('button');if(!b)return;const k=b.dataset.k;
    if(k){s=s.includes(k)?s.filter(x=>x!==k):[...s,k];pinta();if(t&&!ol.classList.contains('velho')){ol.classList.add('velho');h.textContent='As salas mudaram. Abra de novo.';fim.innerHTML=''}}
    else if(b===po)abre();else if(b.classList.contains('d-ve')){s=[...L.casos[c].certo];pinta();abre()}
    else if(b.dataset.c!=null){const ir=b.classList.contains('d-px');caso(+b.dataset.c);if(ir){h.focus({preventScroll:true});$('.d-cs',e).scrollIntoView({block:'nearest'})}}};
  caso(0)};
};
