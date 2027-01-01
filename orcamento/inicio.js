// INICIO: abre o banco, traz os dados, anota as parcelas do mês, recebe o que foi compartilhado e liga o funcionamento sem internet.
(raiz=>{
'use strict';
const{E,D,H,$,avisa,mostra,TELAS,FACA}=APP,C=CONTAS,G=GUARDA;
MAIS.tema(MAIS.guardado('tema'));

// compras parceladas: a parcela do mês entra sozinha, sem ninguém digitar de novo
async function parcelasDoMes(){const p=C.parcelasFaltando(D().lanc,H().slice(0,7)).filter(x=>!E.itens.has(x.id));if(!p.length)return;await APP.salva(p,true);avisa(p.length===1?`A parcela de ${p[0].desc} já está no mês.`:`${p.length} parcelas deste mês já estão anotadas.`)}
// o número no ícone do aplicativo: contas vencidas ou que vencem até amanhã
function selo(){try{const n=C.proximas(D(),H(),1).length;if(!E.exemplo)n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch(e){/* o navegador não tem selo */}}
// o que outro aplicativo mandou para cá pelo botão Compartilhar (o sw.js guardou no cache)
async function recebidos(){if(!('caches'in raiz))return;const c=await caches.open('orcamento-recebidos'),k=await c.keys();if(!k.length)return;const l=[];let texto='';for(const q of k){const r=await c.match(q),n=decodeURIComponent(r.headers.get('X-Nome')||'');if(n==='texto')texto=await r.text();else l.push(new File([await r.blob()],n||'arquivo',{type:r.headers.get('Content-Type')||''}));await c.delete(q)}
  history.replaceState(null,'','#lancar');mostra();if(l.length)await ENTRADA.recebe(l);else if(texto.trim())await ENTRADA.recebeTexto(texto.trim())}
TELAS.receber=()=>{queueMicrotask(()=>recebidos().catch(e=>avisa('Não consegui abrir o que chegou: '+e.message)));return'<h1>Recebendo</h1>'};
TELAS.falar=()=>{queueMicrotask(()=>{history.replaceState(null,'','#lancar');mostra();$('#frase')?.focus();if(MAIS.INSTALADO()&&!MAIS.IOS)FACA.falar()});return'<h1>Lançar</h1>'};

async function abre(){const oferta=PONTE.doEndereco();
  try{await G.abre();for(const x of await G.todos())E.itens.set(x.id,x);E.fila=(await G.arquivos.le('fila'))?.itens||[];await HOLERITE.abre();E.v++}catch(e){avisa('Não consegui abrir os dados deste aparelho: '+e.message)}
  await PONTE.abre();
  if(new URLSearchParams(location.search).has('demo'))MAIS.entraExemplo(location.hash.slice(1));else{mostra();await DIVISAO.virou().catch(()=>{});await parcelasDoMes().then(()=>mostra()).catch(()=>{});G.firma()}
  selo();if(oferta)PONTE.oferece(oferta);else PONTE.sincroniza();
  if(G.semBanco()&&!E.exemplo)avisa('Este navegador não deixa guardar dados. O que você anotar some ao fechar. Saia da janela anônima.')}
// o dia virou com o aplicativo aberto: refaz a tela
let dia=H();document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(H()!==dia){dia=H();E.mes=dia.slice(0,7);if(!E.exemplo){parcelasDoMes().catch(()=>{});DIVISAO.virou().catch(()=>{})}mostra()}selo()});

if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').then(r=>{const oferece=w=>{if(navigator.serviceWorker.controller)avisa('Há uma versão nova do aplicativo.',{r:'Atualizar',f:()=>{w.postMessage('assume')}})},nova=w=>w?.addEventListener('statechange',()=>{if(w.state==='installed')oferece(w)});if(r.waiting)oferece(r.waiting);nova(r.installing);r.addEventListener('updatefound',()=>nova(r.installing));let troca=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(troca||!raiz.TINHA_SW)return;troca=true;location.reload()});raiz.TINHA_SW=!!navigator.serviceWorker.controller;caches.keys().then(k=>{const v=k.find(x=>x.startsWith('orcamento-casca-'));if(v)raiz.VERSAO=v.slice(16)}).catch(()=>{})}).catch(()=>{/* sem funcionamento sem internet, o resto funciona */});
raiz.PRONTO=abre();
})(window);
