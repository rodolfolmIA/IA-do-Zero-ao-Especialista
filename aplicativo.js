// O APLICATIVO DENTRO DO CURSO: o ícone do assunto "Claude em casa", o cartaz na aula "O aplicativo da família", a faixa nas outras aulas do assunto e a página #aplicativo.
// O que o aplicativo faz, como instalar e o que acontece com os dados moram em orcamento/ficha.js. Aqui ficam o desenho e a frase de cada aula.
// Os dois vídeos que ensinam a instalar e a usar são gravados com as telas do próprio aplicativo (kit/filme.js e kit/palco-app.js).
// Regra: onde o aplicativo aparece, o aviso aparece junto (peças "aviso" e "linha"). kit/ficha.teste.js confere.
window.APLICATIVO=({C,$,$$,E,X,copia,app,tv,tempo})=>{
const F=window.FICHA,APP=window.MARCA.aplicativo,DEMO=APP+'?demo=1',NOVA='target="_blank" rel="noopener"',ASSUNTO='casa',AULA='app-familia';
const neg=s=>E(s).replace(/\*([^*]+)\*/g,'<b>$1</b>'),icone=t=>`<img src="orcamento/icones/icone.svg" width="${t}" height="${t}" alt="">`;
const tr=(n,t=24)=>`<svg class="apl-d" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${F.desenhos[n]}"/></svg>`;
// o que o aplicativo tem a ver com cada aula do assunto: [frase, tela que o exemplo abre]. Aula nova no assunto precisa de uma linha aqui
const NAS_AULAS={
orcamento:['Pratique esta aula nele: fale um gasto, fotografe uma nota e feche o mês com o extrato de treino, até o carimbo.','extratos'],
regua:['Encha os envelopes uma vez. O aplicativo divide o mês em três e mostra um passo por vez.','regua'],
investir:['Veja nele quanto custa um mês. É o primeiro número da sua reserva.','inicio'],
'investir-escolher':['Antes de decidir, veja nele quanto sobra de verdade no mês.','inicio'],
'investir-rotina':['Anote nele, em Guardar, o valor de cada mês.','inicio'],
dividas:['Monte nele a sua fila. Ele mostra em que mês cada dívida acaba e quanto de juro você deixa de pagar.','dividas'],
'app-familia':['Abra em outra aba e acompanhe esta aula passo a passo.','inicio'],
tv:['A TV foi parcelada? Anote a compra uma vez, e as parcelas entram sozinhas nos outros meses.','lancar'],
computador:['Conserto ou computador novo? Veja nele quanto ainda dá para gastar neste mês antes de decidir.','inicio'],
'casa-carro':['Peça, oficina, material de obra: fotografe a nota e saiba quanto a casa e o carro custam por mês.','mes'],
curiosidades:['Ele também nasceu de conversas com o Claude, uma parte por vez. Abra, mexa à vontade e imagine o seu.','inicio']};
const tem=a=>a.assunto===ASSUNTO;

/* ---------- peças ---------- */
const aviso=(link=true)=>`<p class="apl-n">${tr('cadeado',26)}<span><b>${F.aviso[0]}</b> ${F.aviso[1]}${link?' <a href="#aplicativo-dados" style="white-space:nowrap">Veja como</a>':''}</span></p>`;
const botoes=(tela='')=>`<div class="ops"><a class="bt pri" href="${APP}" ${NOVA}>Abrir o aplicativo</a><a class="bt" href="${DEMO}${tela?'#'+tela:''}" ${NOVA}>Ver com uma família inventada</a></div>`;
const onde=()=>`<ul class="apl-o">${F.onde.map(([d,a,b])=>`<li>${tr(d,30)}<span><b>${a}</b>${b}</span></li>`).join('')}</ul>`;
const telas=()=>`<div class="apl-f"><img class="pc" src="orcamento/telas/computador.webp" width="1200" height="750" loading="lazy" alt="O aplicativo no computador: quanto ainda dá para gastar, as contas da semana e os envelopes."><img class="ce" src="orcamento/telas/conferir.webp" width="390" height="780" loading="lazy" alt="O aplicativo no celular: a foto da nota ao lado do valor, do dia e da categoria que ele leu."></div>`;

/* ---------- página inicial: o ícone depois das aulas e, embaixo, só a linha do aviso ---------- */
const gancho=()=>`<li class="apl-g"><a href="${APP}" ${NOVA}>${icone(118)}<span>Abrir o aplicativo<small>Celular e computador</small></span></a></li>`;
const linha=()=>`<p class="apl-i">${tr('cadeado',22)}<span>Sobre o aplicativo: ${F.aviso[0][0].toLowerCase()+F.aviso[0].slice(1)} ${F.aviso[1]} <a href="#aplicativo-dados">Veja como</a></span></p>`;

/* ---------- a aula do aplicativo: o cartaz inteiro, com os dois vídeos ---------- */
const videos=a=>(a.videos||[]).map(([id,t],j)=>[id,t,j,window.VIDEOS?.[id]]).filter(x=>x[3]);
const cartaz=a=>`<div class="apl apl-h w" id="aplicativo-da-aula"><section><div class="apl-a"><div><div class="apl-t"><a href="${APP}" ${NOVA} aria-label="Abrir o aplicativo ${F.nome}">${icone(104)}</a><h2>${F.nome}</h2></div><p>${F.frase} ${E(NAS_AULAS[AULA][0])}</p>${onde()}${botoes()}</div>${telas()}</div>
  <ul class="apl-w">${videos(a).map(([id,t,j,v])=>`<li><button data-vd="${j}"><i><img src="v/${id}.jpg" width="1280" height="720" loading="lazy" alt=""><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6v36l29-18z" fill="currentColor"/></svg></i><span><b>${E(t)}</b>Vídeo de ${tempo(v.dur)}, ${E(window.MARCA.dupla)}</span></button></li>`).join('')}</ul>
  <ul class="apl-l">${F.destaques.map(([d,t,r])=>`<li><a href="#aplicativo-${r}">${tr(d)}<span>${E(t)}</span></a></li>`).join('')}</ul>
  <p class="apl-v"><a href="#aplicativo">Todos os recursos</a><a href="#aplicativo-instalar">Como instalar</a></p>${aviso()}</section></div>`;
// o vídeo escolhido no cartaz toca no lugar dele, na aula
const liga=a=>{if(a.id===AULA)$$('[data-vd]').forEach(b=>b.onclick=()=>{const h=$('#vx'+b.dataset.vd),d=$('video',h);(h.previousElementSibling||h).scrollIntoView();$('.pl',h).click();d.controls=true;d.focus({preventScroll:true})})};

/* ---------- as outras aulas do assunto: a faixa embaixo do título e o atalho na barra que acompanha a página ---------- */
const faixa=a=>{if(!tem(a))return'';if(a.id===AULA)return cartaz(a);const[t,tela]=NAS_AULAS[a.id]||['',''];
  return`<div class="apl apl-x w" id="aplicativo-da-aula"><section><a class="apl-q" href="${APP}" ${NOVA} aria-label="Abrir o aplicativo ${F.nome}">${icone(88)}</a><div><h2>${F.nome}, o aplicativo do curso</h2><p>${E(t)} Instala no celular e no computador.</p><div class="apl-k">${botoes(tela)}<p class="apl-v"><a href="#aplicativo">Todos os recursos</a><a href="#aplicativo-instalar">Como instalar</a></p></div></div>${aviso()}</section></div>`};
const atalho=a=>tem(a)?`<a class="apl-b" href="${APP}" ${NOVA} aria-label="Abrir o aplicativo ${F.nome}">${icone(30)}<span>Aplicativo</span></a>`:'';

/* ---------- a página #aplicativo ---------- */
const passos=x=>`${x.modos.map(m=>`<div><h3>${E(m.t)}</h3><ol>${m.p.map(p=>`<li><span>${neg(p)}</span></li>`).join('')}</ol></div>`).join('')}<p>${E(x.depois)}</p>${x.botao?`<p class="nota">${E(F.curto)}</p>`:''}`;
const fontes=l=>l.map(([t,u])=>`<a href="${E(u)}" ${NOVA}>${E(t)}</a>`).join(', ');
const aulas=()=>C.aulas.filter(a=>['orcamento','regua','dividas','investir','investir-escolher','investir-rotina','app-familia'].includes(a.id));
function pagina(h){const meu=F.aparelho(),q=F.qr.n+8;
  app.innerHTML=`<div class="apl apl-h w"><section><div class="apl-a"><div><div class="apl-t"><a href="${APP}" ${NOVA} aria-label="Abrir o aplicativo ${F.nome}">${icone(104)}</a><h1>${F.nome}</h1></div><p>${F.frase} Junta os gastos, as contas e as dívidas da casa em um lugar só.</p>${onde()}${botoes()}<p class="apl-v"><a href="#aplicativo-recursos">O que ele faz</a><a href="#aplicativo-instalar">Como instalar</a><a href="#aplicativo-lgpd">LGPD</a></p></div>${telas()}</div>${aviso()}</section></div>
  <div class="w" id="aplicativo-recursos"><section><h2>Tudo o que ele faz</h2><div id="apl-usar"></div><p class="apl-s" style="margin-top:34px">Agora, um por um. Cada link abre a tela no exemplo, com os números de uma família inventada. Nada do que você fizer ali fica guardado.</p><div class="apl-r">${F.recursos.map(r=>`<div id="aplicativo-${r.id}">${tr(r.ic,34)}<div><h3>${E(r.t)}</h3><ul>${r.l.map(x=>`<li>${E(x)}</li>`).join('')}</ul><p><a href="${DEMO}#${r.ver[1]}" ${NOVA}>${E(r.ver[0])}</a></p></div></div>`).join('')}</div><p class="apl-s" style="margin-top:32px">${E(F.mais)}</p></section></div>
  <div class="sup w" id="aplicativo-instalar"><section><h2>Instalar no celular e no computador</h2><p class="apl-s">Não passa por loja. Escolha o aparelho, siga os passos dele e instale antes de começar a anotar.</p>
   <div class="apl-in"><div><fieldset class="b-op apl-op"><legend>Em que aparelho?</legend>${F.instalar.map(x=>`<label><input type="radio" name="apl-ap" value="${x.id}"${x.id===meu?' checked':''}><span>${E(x.nome)}</span></label>`).join('')}</fieldset><div class="apl-p" role="status"></div></div>
   <div class="apl-e"><div class="apl-qr"><svg viewBox="-4 -4 ${q} ${q}" role="img" aria-label="QR Code com o endereço do aplicativo"><path fill="#fff" d="M-4-4h${q}v${q}H-4z"/><path fill="#10302a" d="${F.qr.d}"/></svg><p><b>Está no computador?</b> Aponte a câmera do celular para abrir o aplicativo nele.</p></div><p><b>Endereço do aplicativo</b><br><a class="apl-u" href="${APP}" ${NOVA}>${E(APP.replace('https://',''))}</a></p><button class="apl-cp">Copiar o endereço</button></div></div>
   <div class="apl apl-2"><h3>${E(F.dois[0])}</h3><p>${E(F.dois[1])}</p></div><h3 style="margin-top:36px">Veja a instalação em vídeo</h3><div id="apl-instalar"></div></section></div>
  <div class="w" id="aplicativo-dados"><section><h2>Quem vê os seus números</h2><p class="apl-s">Só quem abre o seu aparelho. O aplicativo não tem cadastro, propaganda nem medição de uso. Ele abre separado do curso, e o curso não recebe nada do que você anota.</p>${X.tab(['O quê','Onde fica','Quando sai do aparelho'],F.dados)}</section></div>
  <div class="sup w" id="aplicativo-lgpd"><section><h2>Como a LGPD é respeitada</h2>${F.lei.map(p=>`<p class="apl-s">${E(p)}</p>`).join('')}${X.tab(['O que a lei pede','Como o aplicativo faz','Na lei'],F.lgpd.map(([a,b,c])=>[a,b,c.replace(/ /g,'\u00a0')]))}<p class="nota">${E(F.nota)}</p></section></div>
  <div class="w"><section><h2>Aprenda com ele</h2><p class="apl-s">Três aulas usam o aplicativo do começo ao fim, e a terceira ensina a criar o seu com o Claude.</p><ul class="lk">${aulas().map(a=>`<li><a href="#aula-${a.id}"><b>${E(a.nome)}</b></a><br>${E(a.resumo)}</li>`).join('')}<li><a href="${E(window.MARCA.repositorio)}/tree/main/orcamento" ${NOVA}><b>O código do aplicativo</b></a><br>Aberto no GitHub, para conferir ou estudar.</li></ul>
   <p class="nota">Passos de instalar conferidos em ${E(F.visto)}, nestas páginas: ${fontes(F.fontes.instalar)}. Sobre os dados: ${fontes(F.fontes.dados)}. Nome de botão muda: se o seu for diferente, procure por “instalar” ou “tela inicial”.</p></section></div>`;
  tv($('#apl-usar'),AULA+'-usar');tv($('#apl-instalar'),AULA+'-instalar');
  const p=$('.apl-p'),mostra=id=>{p.innerHTML=passos(F.instalar.find(x=>x.id===id))};mostra(meu);
  $$('.apl-op input').forEach(i=>i.onchange=()=>mostra(i.value));$('.apl-cp').onclick=e=>copia(e.target,APP,$('.apl-u'));
  const alvo=h.slice(11);return alvo?document.getElementById('aplicativo-'+alvo):null}

return{gancho,linha,faixa,liga,atalho,pagina,aviso,tem,NAS_AULAS,ASSUNTO,AULA}};
