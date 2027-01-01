// PÁGINAS PÚBLICAS: monta o que a busca encontra, a partir dos textos de apresenta-textos.js e dos dados do próprio curso.
//   node apresenta.js            escreve as páginas, o mapa do site, a página de endereço perdido e a legenda do vídeo
//   node apresenta.js imagens    desenha a prévia do link de cada página (só as que mudaram). Precisa de Node com Playwright
//   node apresenta.js cabeca     mostra, em JSON, o título e as linhas da entrada do site, para quem leva o curso ao GitHub
// O artifact não usa estas páginas: elas existem para o site. Mudou aula, tempo, assunto ou texto? Rode o primeiro comando de novo.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm'),b=require('./base.js'),{MARCA}=b,X=require('./apresenta-textos.js');
const REG=path.join(__dirname,'apresenta.json'),SITE=MARCA.site,YE='#ffc825';

/* ---------- dados do curso ---------- */
let D;
function dados(){if(D)return D;
  // o curso roda em um mundo à parte, com os mesmos arquivos e a mesma ordem da página: nada vaza para quem chamou
  const g={structuredClone,URL};g.window=g;vm.createContext(g);const fora=/^(config|acesso|convites|trilha|lista|bancada|relogio)\.js$/;
  for(const[,f]of b.le('index.html').matchAll(/<script src="([\w/-]+\.js)/g))if(!fora.test(f))vm.runInContext(b.le(f),g,{filename:f});
  const C=g.CURSO;MARCA.aplica(C);const por={};for(const a of C.aulas)por[a.id]=a;
  const min=C.aulas.reduce((s,a)=>s+a.min,0),meias=Math.round(min/30),horas=`cerca de ${meias>>1} horas${meias%2?' e meia':''}`;
  const R=require(path.join(b.raiz,'regras-mais.js'));
  return D={C,por,V:g.VIDEOS,FICHA:g.FICHA||require(path.join(b.raiz,'orcamento/ficha.js')),F:b.icones(),
    n:{...MARCA.fichas(),aulas:C.aulas.length,assuntos:C.assuntos.length,horas,videos:Object.keys(g.VIDEOS).length,ferramentas:(g.REGRASMAIS||R).FERRAS.length+1,menor:Math.min(...C.aulas.map(a=>a.min)),maior:Math.max(...C.aulas.map(a=>a.min))}}}
const T=s=>MARCA.texto(String(s),dados().n);
const E=s=>T(s).replace(/R\$ (?=\d)/g,'R$\u00a0').replace(/\b(artigo|art\.) (?=\d)/g,'$1\u00a0').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const limpo=s=>String(s).replace(/<[^>]+>/g,'').replace(/\{[^}]+\}/g,'');

/* ---------- cores: a do assunto misturada aqui, para valer em qualquer navegador ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mist=(a,c,p)=>rgb(a).map((v,i)=>Math.round(v*p+rgb(c)[i]*(1-p))),hex=v=>'#'+v.map(x=>x.toString(16).padStart(2,'0')).join('');
const folha=c=>`rgba(${mist(c,'#ffffff',.34).join(',')},.62)`;
const tons=c=>`--cor:${c};--folha:${folha(c)};--tom:${hex(mist(c,'#ffffff',.2))};--tomn:${hex(mist(c,'#191710',.42))}`;

/* ---------- estilo ---------- */
const CSS=L=>`@font-face{font-family:"Familjen Grotesk";font-weight:700;font-display:swap;src:url(${L}titulo.woff2) format("woff2")}
@font-face{font-family:Figtree;font-weight:300 900;font-display:swap;src:url(${L}texto.woff2) format("woff2")}
:root{color-scheme:light dark;--fundo:#fff;--tinta:#1b1a17;--suave:#5d584b;--am:#ffc825;--furo:#dfa600;--bil:#fff3cc;--linha:#ddd6c3}body{--marca:var(--tom)}
@media(prefers-color-scheme:dark){:root{--fundo:#191710;--tinta:#f5f0e1;--suave:#b9b19b;--am:#e3ab0c;--furo:#b98905;--bil:#2a2617;--linha:#463f2d}body{--marca:var(--tomn)}.au svg{background:var(--am);border-radius:14px;padding:8px}}
*{box-sizing:border-box;margin:0;min-width:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:20px}
body{font:400 18px/1.6 Figtree,system-ui,sans-serif;background:var(--fundo);color:var(--tinta);overflow-wrap:break-word}
h1,h2,h3,.ps li::before{font-family:"Familjen Grotesk",Figtree,system-ui,sans-serif;font-weight:700;letter-spacing:-.01em}
h1,h2,h3{text-wrap:balance}h1{font-size:clamp(33px,5vw,58px);line-height:1.04}h2{font-size:clamp(25px,2.9vw,34px);line-height:1.14}h3{font-size:20px;line-height:1.25}
a{color:inherit;text-underline-offset:3px;text-decoration-thickness:1px}a:hover{text-decoration-thickness:2px}
:focus-visible{outline:3px solid currentColor;outline-offset:3px;border-radius:4px}
.w{width:min(1120px,100% - 2*max(5vw,18px));margin-inline:auto}
.pula{position:absolute;left:-9999px}.pula:focus{left:12px;top:12px;z-index:9;background:#fff;color:#1b1a17;padding:10px 16px}
.topo{background:#1b1a17;color:#fff}.topo .w{display:flex;flex-wrap:wrap;gap:0 28px;align-items:center;padding:8px 0}
.topo a{text-decoration:none;padding:10px 0;font-size:17px}.topo a:hover{text-decoration:underline}.topo .nome{font:700 21px/1.2 "Familjen Grotesk",system-ui,sans-serif;margin-right:auto}
.topo nav{display:flex;flex-wrap:wrap;gap:0 24px}
.parede{color:#1b1a17;background:var(--am) radial-gradient(circle,var(--furo) 3px,transparent 3.7px) 0 0/34px 34px;padding:16px 0 48px}
.mig{font-size:16px;padding:0;margin-bottom:14px;list-style:none;display:flex;flex-wrap:wrap}.mig li+li::before{content:"/";padding:0 9px}.mig a,.mig span{display:inline-block;padding:8px 0}
.folha{background:var(--folha);border-radius:22px;padding:clamp(24px,4.4vw,54px);display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(24px,4.6vw,60px);align-items:center}
.folha.um{grid-template-columns:minmax(0,1fr)}
.resp{font-size:clamp(18px,1.75vw,21px);line-height:1.5;margin-top:20px;max-width:36em}
.gan{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 20px}
.g4{grid-template-columns:repeat(2,minmax(0,1fr));max-width:330px;margin-inline:auto}.gan svg{display:block;width:100%;height:auto;aspect-ratio:1;overflow:visible}
.bts{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.bt,.cp{font:700 17px/1.2 Figtree,system-ui,sans-serif;display:inline-flex;align-items:center;min-height:50px;padding:12px 22px;border-radius:10px;border:2px solid #1b1a17;background:#fff;color:#1b1a17;text-decoration:none;cursor:pointer}
.bt.pri{background:#b8250f;border-color:#b8250f;color:#fff}.bt:hover,.cp:hover{box-shadow:0 0 0 3px rgba(27,26,23,.22)}
.ut{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:20px clamp(28px,5vw,68px);padding:50px 0}.ut+.ut{border-top:1px solid var(--linha)}
.ut>div:first-child>p{color:var(--suave);margin-top:10px}.nt{color:var(--suave);margin-top:16px;font-size:17px;max-width:42em}
.ped{background:var(--bil);border-top:6px solid var(--cor);border-radius:4px 4px 14px 14px;padding:24px clamp(18px,3vw,30px)}
.ped p{white-space:pre-wrap}.ped mark{background:var(--marca);color:inherit;border-radius:4px;padding:1px 3px;margin:0 -3px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.cp{display:none;margin-top:20px}.js .cp{display:inline-flex}
table{border-collapse:collapse;width:100%;line-height:1.45}th,td{text-align:left;vertical-align:top;padding:14px 22px 14px 0;border-bottom:1px solid var(--linha)}thead th{border-bottom:3px solid var(--tinta);padding-top:0}tbody th{font-weight:700}
.sel{display:inline-block;width:20px;height:20px;border-radius:50%;vertical-align:-3px;margin-right:10px;box-shadow:inset 0 0 0 2px rgba(0,0,0,.3)}.cr tbody th{white-space:nowrap}.nb{white-space:nowrap}
.ps{list-style:none;padding:0;counter-reset:p;display:grid;gap:22px}.ps li{counter-increment:p;display:grid;grid-template-columns:44px minmax(0,1fr);gap:0 18px}.ps li::before{content:counter(p);font-size:42px;line-height:.9;grid-row:1/3}.ps b{line-height:1.35}
.ls{list-style:none;padding:0;margin:-7px 0}.ls label{display:grid;grid-template-columns:24px minmax(0,1fr);gap:14px;line-height:1.45;padding:7px 0;cursor:pointer}.ls input{width:24px;height:24px;margin:1px 0 0;accent-color:#b8250f}.ls+.cp{margin-top:26px}
.cta{display:none;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:18px;align-items:end}.js .cta{display:grid}.cta label{font-weight:700;font-size:16px;line-height:1.3}.cta input{display:block;width:100%;margin-top:8px;font:700 24px/1 Figtree,system-ui,sans-serif;padding:12px 14px;border:2px solid var(--tinta);border-radius:10px;background:var(--fundo);color:inherit}.cta output{grid-column:1/-1;font-size:20px}
.rge{display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:end}.js .rge{display:grid}.rge label{font-weight:700;font-size:16px;line-height:1.3}.rge span{display:flex;align-items:center;margin-top:8px;border:2px solid var(--tinta);border-radius:10px;background:var(--fundo);padding-left:14px;font-size:20px}.rge span:focus-within{outline:3px solid currentColor;outline-offset:3px}.rge input{width:100%;font:700 24px/1 Figtree,system-ui,sans-serif;padding:12px 14px 12px 10px;border:0;background:none;color:inherit;outline:0}
.rgc output{display:block;font-size:20px;line-height:1.45;margin:22px 0 20px}.rgc output b{display:block;font:700 27px/1.15 "Familjen Grotesk",system-ui,sans-serif;margin-top:4px}
.rgf{display:grid;grid-template-columns:50fr 30fr 20fr;transition:grid-template-columns .35s}.rgf i{font:700 25px/1 "Familjen Grotesk",system-ui,sans-serif;text-align:center;padding:21px 0;background:var(--p);color:var(--t)}.rgf i:first-child{border-radius:6px 0 0 0}.rgf i:last-child{border-radius:0 6px 0 0}
.rgp{height:30px;border-radius:0 0 6px 6px;background:repeating-linear-gradient(90deg,#8a4c2b 0 2px,transparent 2px 10%) 0 0/100% 17px no-repeat,repeating-linear-gradient(90deg,#8a4c2b 0 1px,transparent 1px 2%) 0 0/100% 9px no-repeat,#efd394}
.rgl{margin-top:20px;display:grid;gap:0}.rgl div{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--linha)}.rgl div::before{content:"";width:20px;height:20px;border-radius:5px;background:var(--p)}.rgl dd{margin:0;font-weight:700;font-size:20px;white-space:nowrap}.rgc .n{--p:#2f6a76;--t:#fff}.rgc .d{--p:#b8250f;--t:#fff}.rgc .f{--p:#ffc825;--t:#1b1a17}.rgc.sem .rgf,.rgc.sem .rgp,.rgc.sem .rgl{display:none}
.apr{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(24px,5vw,68px);align-items:center}
.au{list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px clamp(28px,4.6vw,60px);margin-top:30px}.au li{display:grid;grid-template-columns:66px minmax(0,1fr);gap:0 20px;grid-template-rows:auto auto 1fr}.au svg{width:66px;height:66px;overflow:visible;grid-row:1/4}.au small{font-size:16px;color:var(--suave)}.au p{line-height:1.45;margin-top:4px}
.fio{border-top:6px solid var(--cor)}.sec{padding:50px 0}.sec>.w>p{color:var(--suave);margin-top:8px}
.pg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px clamp(28px,5vw,68px);margin-top:28px}.pg p{margin-top:8px}
.fts{padding:0 0 0 20px;margin-top:14px;font-size:17px}.fts a,td a{display:inline-block;padding:5px 0}.fts a{vertical-align:top}
.placa{background:#1b1a17;color:#fff;border-radius:24px;padding:clamp(28px,5vw,58px);display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px clamp(28px,5vw,68px)}.placa h2{color:${YE};font-size:clamp(33px,4.6vw,54px);line-height:1.04}.placa ul{list-style:none;padding:0;display:grid;gap:16px}.placa .bt{border-color:#fff}
.parede.fim{padding:48px 0}
.ou{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 32px;margin-top:22px}.ou a{display:grid;grid-template-columns:18px minmax(0,1fr);gap:12px;padding:10px 0;text-decoration:none;font-weight:700;line-height:1.35}.ou a:hover{text-decoration:underline}.ou i{width:18px;height:18px;border-radius:5px;background:var(--cor);margin-top:3px}
.pe{background:#1b1a17;color:#e9e4d6;font-size:16px;line-height:1.55;padding:34px 0}.pe p+p{margin-top:10px}
.prog{columns:2;column-gap:22px;margin:26px 0 -22px}.prog section{break-inside:avoid;margin-bottom:22px;background:var(--folha);border-radius:18px;padding:28px clamp(20px,2.6vw,32px)}.prog h2{font-size:26px}.prog h2 a{display:inline-block;padding:4px 0}.prog p{margin-top:6px}.prog ul{list-style:none;padding:0;margin-top:16px;display:grid;gap:9px}.prog li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:12px;align-items:center;line-height:1.3}.prog li svg{width:34px;height:34px}.prog .bt{margin-top:22px}
.fone{display:block;width:min(100%,300px);height:auto;margin-inline:auto;border:9px solid #1b1a17;border-radius:34px;background:#1b1a17}.tls{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,2.1fr);gap:36px;margin-top:30px}.pc{width:100%;height:auto;border:8px solid #1b1a17;border-radius:14px;background:#1b1a17}.tls figcaption{margin-top:14px;text-align:center;line-height:1.4}
.avz{margin-top:22px;padding:16px 20px;background:rgba(255,255,255,.72);border-radius:12px;line-height:1.45}.sec .avz{background:var(--bil)}
.rec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:34px clamp(28px,5vw,68px);margin-top:28px}.rec ul{padding-left:20px;margin-top:10px}.rec li{margin-top:8px;line-height:1.45}
video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#1b1a17;border-radius:16px}.fl{display:grid;gap:12px;max-width:44em}.fl p b{margin-right:8px}
@media(max-width:860px){.folha,.ut,.placa,.apr{grid-template-columns:minmax(0,1fr)}.folha{gap:30px}.gan{grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;max-width:none;margin:0}.ut,.sec{padding:38px 0}.ou{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){body{font-size:17px}.prog{columns:1}.au,.pg,.rec,.tls{grid-template-columns:minmax(0,1fr)}.mig li:first-child{display:none}.mig li:nth-child(2)::before{display:none}.gan{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 26px}.g4{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.topo .nome{width:100%}.topo nav{gap:0 20px}.parede{padding-bottom:28px}.folha{border-radius:18px}
table.emp,.emp tbody,.emp tr,.emp td,.emp tbody th{display:block}.emp thead{position:absolute;left:-9999px}.emp tr{padding:16px 0;border-bottom:1px solid var(--linha)}.emp td,.emp tbody th{border:0;padding:0}.emp td::before{content:attr(data-t)": ";color:var(--suave)}.emp td{margin-top:4px}}
@media(max-width:480px){.ou{grid-template-columns:minmax(0,1fr)}.bt,.cp{width:100%;justify-content:center}.cta,.rge{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.rgf{transition:none}}
@media print{.topo,.parede,.cp,.fim,.bts,.cta,.rge{display:none!important}body{font-size:13pt;color:#000;background:#fff}.ut{display:block;break-inside:avoid;padding:14pt 0}.ut>div+div{margin-top:10pt}.so .ut:not(.imp),.so .sec,.so .pe{display:none}}
@media(forced-colors:active){.rgf i,.rgl div::before{forced-color-adjust:none}.folha,.prog section,.placa,.ped{border:1px solid CanvasText}}`;

/* ---------- programa da página: copiar, imprimir, a conta do estoque e a régua do mês. Sem ele, tudo continua legível ---------- */
const JS=`document.documentElement.classList.add('js');document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a==='imprimir'){document.body.classList.add('so');print();document.body.classList.remove('so');return}const t=b.previousElementSibling,v=b.textContent;try{await navigator.clipboard.writeText(t.textContent);b.textContent='Copiado. Cole na conversa com o Claude'}catch{const r=document.createRange();r.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selecionado. Agora copie pelo menu'}setTimeout(()=>b.textContent=v,4000)});document.querySelectorAll('.cta').forEach(c=>{const I=c.querySelectorAll('input'),o=c.querySelector('output'),n=i=>parseFloat(I[i].value.replace(',','.'))||0,q=i=>{const s=I[i].value.replace(/[^\\d.,]/g,''),d=/[.,](\\d{1,2})$/.exec(s);return(+(d?s.slice(0,d.index):s).replace(/[.,]/g,'')||0)+(d?+d[1].padEnd(2,'0')/100:0)},f=c.dataset.c==='preco'?()=>{const k=1-q(1)/100-q(2)/100;o.textContent=!q(0)?'Escreva o custo.':k<.01?'Juntas, a taxa e a parte da loja passam do preço inteiro.':'O menor preço é R$ '+(Math.round(q(0)/k*100)/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'.'}:()=>{const t=Math.ceil(n(0)*n(1)+n(2));o.textContent='Compre quando o saldo chegar a '+t.toLocaleString('pt-BR')+'.'};c.addEventListener('input',f);f()});const g=document.querySelector('.rgc');if(g){const I=g.querySelectorAll('input'),v=i=>{const s=I[i].value.replace(/[^\\d.,]/g,''),d=/[.,](\\d{1,2})$/.exec(s);return Math.min(1e11,(+(d?s.slice(0,d.index):s).replace(/[.,]/g,'')||0)*100+(d?+d[1].padEnd(2,'0'):0))},m=x=>'R$ '+(x/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),f=()=>{const r=v(0),n=v(1),p=r?n/r*100:0,q=p<=55?[50,30,20]:p<=65?[60,20,20]:p<=75?[70,20,10]:0,o=g.querySelector('output'),t=(a,b)=>{o.textContent=a;const e=document.createElement('b');e.textContent=b;o.append(e)};g.classList.toggle('sem',!r||!q);if(!r)return t('Falta o primeiro número.','Escreva quanto cai na conta por mês.');if(!q)return n>r?t('As contas da casa passam do que entra.','Primeiro, as contas que têm data.'):t('A casa precisa de '+Math.round(p)+'% do que entra.','Nenhuma régua ainda: procure uma conta grande para renegociar.');t(n?'A casa precisa de '+Math.round(p)+'% do que entra.':'Sem o segundo número, a conta usa a régua mais conhecida.','Comece pela régua '+q.join('/')+'.');g.querySelector('.rgf').style.gridTemplateColumns=q.map(x=>x+'fr').join(' ');const a=Math.round(r*q[0]/100),b=Math.round(r*q[1]/100);g.querySelectorAll('.rgf i').forEach((e,i)=>e.textContent=q[i]);g.querySelectorAll('dd').forEach((e,i)=>e.textContent=m([a,b,r-a-b][i]))};g.addEventListener('input',f);f()}`;
const SHA=s=>`'sha256-${crypto.createHash('sha256').update(s,'utf8').digest('base64')}'`;

/* ---------- pedaços ---------- */
const ic=i=>`<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#i-${i}"/></svg>`;
const simbolos=l=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${[...new Set(l)].map(i=>`<symbol id="i-${i}" viewBox="0 0 100 100" overflow="visible">${dados().F[i]}</symbol>`).join('')}</svg>`;
const pedido=s=>E(s).replace(/\[([^\]]+)\]/g,(m,x)=>`<mark>[${x}]</mark>`);
const reais=(c,x=2)=>'R$ '+(c/100).toFixed(x).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.'),PARTES=[['n','O que a casa precisa'],['d','Desejos'],['f','Futuro']];
const nota=u=>u.n?`<p class="nt">${E(u.n)}</p>`:'';
const BLOCO={
  pedido:u=>`<div class="ped"><p>${pedido(u.x)}</p><button class="cp" type="button">Copiar o pedido</button></div>${nota(u)}`,
  tabela:u=>`<table class="emp${u.cor?' cr':''}"><thead><tr>${u.cab.map(c=>`<th scope="col">${E(c)}</th>`).join('')}</tr></thead><tbody>${u.lin.map((l,i)=>`<tr>${l.map((c,j)=>j?`<td data-t="${E(u.cab[j])}">${E(c)}</td>`:`<th scope="row">${u.cor?`<span class="sel" style="background:${u.cor[i]}"></span>`:''}${E(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${nota(u)}`,
  passos:u=>`<ol class="ps">${u.l.map(([a,c])=>`<li><b>${E(a)}</b><span>${E(c)}</span></li>`).join('')}</ol>${nota(u)}`,
  // a régua do mês: a mesma escolha de orcamento/regua.js. O exemplo sai pronto no arquivo, e o programa refaz a conta
  regua:u=>{const M=REGUA(),q=M.qual(u.casa/u.renda*100),y=M.reparte(u.renda*100,q);return`<div class="rgc" role="group" aria-label="${E(u.t)}"><div class="rge">${[['Cai na conta por mês',u.renda],['A casa precisa de',u.casa]].map(([t,x])=>`<label>${E(t)}<span>R$<input inputmode="decimal" value="${reais(x*100,0).slice(3)}" autocomplete="off" maxlength="14"></span></label>`).join('')}</div><output aria-live="polite">A casa precisa de ${Math.round(u.casa/u.renda*100)}% do que entra.<b>Comece pela régua ${M.nomeRegua(q)}.</b></output><div aria-hidden="true"><div class="rgf" style="grid-template-columns:${q.map(x=>x+'fr').join(' ')}">${q.map((x,i)=>`<i class="${PARTES[i][0]}">${x}</i>`).join('')}</div><div class="rgp"></div></div><dl class="rgl">${PARTES.map(([c,t],i)=>`<div class="${c}"><dt>${t}</dt><dd>${reais(y[i])}</dd></div>`).join('')}</dl></div>${nota(u)}`},
  salarios:u=>{const M=REGUA();return BLOCO.tabela({cab:['Cai na conta','Necessidades, 50%','Desejos, 30%','Futuro, 20%'],lin:u.valores.map(v=>[v*100,...M.reparte(v*100,M.PRONTAS[0])].map(x=>reais(x,x%100?2:0)))})},
  lista:u=>`<ul class="ls">${u.l.map(x=>`<li><label><input type="checkbox"><span>${E(x)}</span></label></li>`).join('')}</ul>${u.imprime?'<button class="cp" type="button" data-a="imprimir">Imprimir só esta lista</button>':''}${nota(u)}`,
  preco:u=>`<div class="cta" data-c="preco" role="group" aria-label="Calcule o menor preço"><label>Custo do produto, em R$<input inputmode="decimal" value="4,10" autocomplete="off"></label><label>Taxa do cartão, em %<input inputmode="decimal" value="3,5" autocomplete="off"></label><label>Parte da loja, em %<input inputmode="decimal" value="50" autocomplete="off"></label><output aria-live="polite"></output></div><p>${E(u.n)}</p>`,
  conta:u=>`<div class="cta" role="group" aria-label="Faça a sua conta"><label>Saem por dia<input inputmode="decimal" value="${(u.valores||[6,5,12])[0]}" autocomplete="off"></label><label>Dias até a compra chegar<input inputmode="decimal" value="${(u.valores||[6,5,12])[1]}" autocomplete="off"></label><label>Reserva que você quer<input inputmode="decimal" value="${(u.valores||[6,5,12])[2]}" autocomplete="off"></label><output aria-live="polite"></output></div><p>${E(u.n)}</p>`};
const util=(u,s)=>`<section class="ut${u.imprime?' imp':''}"><div><h2>${E(u.t)}</h2>${u.s?`<p>${E(u.s)}</p>`:''}</div><div>${BLOCO[u.k](u)}${u.mais?`<p class="bts" style="margin-top:22px"><a class="bt" href="${s+u.mais[1]}">${E(u.mais[0])}</a></p>`:''}</div></section>`;
const REGUA=()=>require(path.join(b.raiz,'orcamento/regua.js')).REGUA||require(path.join(b.raiz,'orcamento/regua.js'));
const perguntas=l=>`<div class="sec"><div class="w"><h2>Perguntas de quem está chegando</h2><div class="pg">${l.map(([q,r])=>`<div><h3>${E(q)}</h3><p>${E(r)}</p></div>`).join('')}</div></div></div>`;
const fontes=l=>l?.length?`<div class="w"><section style="padding-bottom:46px"><h3>De onde vieram os fatos desta página</h3><ul class="fts">${l.map(([t,u])=>`<li><a href="${E(u)}">${E(t)}</a></li>`).join('')}</ul></section></div>`:'';
const convite=s=>{const c=X.CONVITE;return`<div class="parede fim" id="curso"><div class="w"><section class="placa"><div><h2>${E(c.t)}</h2><p style="margin-top:16px">${E(c.s)}</p></div><div><ul>${c.l.map(([a,x])=>`<li><b>${E(a)}</b> ${E(x)}</li>`).join('')}</ul><p class="bts"><a class="bt pri" href="${s}#pedir-acesso">${E(c.b[0])}</a><a class="bt" href="${s}">${E(c.b[1])}</a></p></div></section></div></div>`};
const assuntoPor=id=>dados().C.assuntos.find(a=>a.id===id),endereco=id=>`assuntos/${X.ASSUNTOS[id].url}/`;
const outros=(s,menos)=>`<div class="sec"><div class="w"><h2>${menos?'Outros assuntos do curso':'Os assuntos do curso'}</h2><ul class="ou">${dados().C.assuntos.filter(a=>a.id!==menos).map(a=>`<li><a href="${s}${endereco(a.id)}" style="--cor:${a.cor}"><i></i>${E(a.nome)}</a></li>`).join('')}</ul></div></div>`;

/* ---------- moldura da página ---------- */
const AMD=d=>d.split('-').reverse().join('/');
function pagina(p,corpo,{s,cor=YE,icones=[],ld=[],extra='',noindex=false,em='',capa=''}){
  const u=SITE+(p.url||''),L=s+'assuntos/letras/',img=SITE+(p.img||'previa.png'),ldt=ld.length?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':ld}).replace(/</g,'\\u003c')}</script>\n`:'';
  const csp=`default-src 'none'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; style-src 'unsafe-inline'; script-src ${SHA(JS)}; base-uri 'none'; form-action 'none'`;
  return`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${E(p.titulo)}</title>
${p.desc?`<meta name="description" content="${E(p.desc)}">\n`:''}${noindex?'<meta name="robots" content="noindex">\n':`<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${E(MARCA.curso)}">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${E(p.titulo)}">
<meta property="og:description" content="${E(p.desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${E(p.alt||'')}">
<meta name="twitter:card" content="summary_large_image">
`}<meta name="theme-color" content="#1b1a17">
<link rel="icon" href="${ICONE}">
<link rel="preload" href="${L}titulo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${L}texto.woff2" as="font" type="font/woff2" crossorigin>
${capa?`<link rel="preload" href="${capa}" as="image" fetchpriority="high">\n`:''}<style>${CSS(L)}</style>
${ldt}</head>
<body style="${tons(cor)}">
<a class="pula" href="#conteudo">Ir para o conteúdo</a>
${simbolos(icones)}
<header class="topo"><div class="w"><a class="nome" href="${s||'./'}">${E(MARCA.curso)}</a><nav aria-label="Páginas abertas"><a href="${s}${X.PROGRAMA.url}">Aulas</a><a href="${s}${X.VIDEO.url}">Vídeo</a><a href="${s}${X.APLICATIVO.url}">Aplicativo</a><a href="${s||'./'}">Entrar</a></nav></div></header>
<main id="conteudo">${corpo.replace(/>([^<]+)</g,(m,x)=>`>${x.replace(/\b([eE]-mails?)\b/g,'<span class="nb">$1</span>')}<`)}</main>
${extra}<footer class="pe"><div class="w"><p>${E(MARCA.aviso)}</p><p>${E(MARCA.outrasMarcas)}</p><p>${E(MARCA.direitos)} <a href="${s||'./'}#privacidade">Privacidade</a>. Esta página não usa cookie nem rastreador.${em?` Atualizada em ${AMD(em)}.`:''}</p></div></footer>
<script>${JS}</script>
</body>
</html>
`}
const ICONE=`data:image/svg+xml,${"%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='18' fill='%23ffc825'/%3E%3Cpath d='M22 24h46q10 0 14 18H60v8H22z' fill='%231b1a17'/%3E%3Cpath d='M36 50h16l3 32H33z' fill='%23b8250f'/%3E%3C/svg%3E"}`;
const trilha=(s,l)=>`<nav aria-label="Você está em"><ol class="mig">${l.map(([t,u],i)=>`<li>${i<l.length-1?`<a href="${u}">${E(t)}</a>`:`<span aria-current="page">${E(t)}</span>`}</li>`).join('')}</ol></nav>`;
const migLD=l=>({'@type':'BreadcrumbList',itemListElement:l.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name:T(name),item:SITE+item}))});
const cursoLD=()=>({'@type':'Course','@id':SITE+'#curso',name:MARCA.curso,description:T(X.ENTRADA.desc),url:SITE,inLanguage:'pt-BR',provider:{'@type':'Organization',name:MARCA.curso,url:SITE},hasCourseInstance:{'@type':'CourseInstance',courseMode:'online',courseWorkload:`PT${Math.floor(dados().C.aulas.reduce((x,a)=>x+a.min,0)/60)}H${dados().C.aulas.reduce((x,a)=>x+a.min,0)%60}M`}});

/* ---------- as páginas ---------- */
function doAssunto(a,em){const t=X.ASSUNTOS[a.id],d=dados(),s='../../',url=endereco(a.id),l=a.aulas.map(i=>d.por[i]),ics=[...new Set(l.map(x=>x.icone))],min=l.reduce((x,y)=>x+y.min,0);
  const p={...t,url,img:url+'previa.jpg',alt:`Parede de oficina amarela com as ferramentas do assunto ${a.nome} e o título: ${T(t.h1)}.`};
  const corpo=`<div class="parede"><div class="w">${trilha(s,[['Início',s],['Aulas',s+X.PROGRAMA.url],[a.nome,'']])}<section class="folha"><div><h1>${E(t.h1)}</h1><p class="resp">${E(t.resposta)}</p><p class="bts"><a class="bt pri" href="#usar">Ver o que dá para usar agora</a><a class="bt" href="#curso">Quero fazer o curso</a></p></div><ul class="gan g${Math.min(ics.length,6)}" aria-hidden="true">${ics.slice(0,6).map(i=>`<li>${ic(i)}</li>`).join('')}</ul></section></div></div>
<div class="w" id="usar">${t.uteis.map(u=>util(u,s)).join('')}</div>
<div class="sec fio"><div class="w"><h2>As ${l.length} aulas deste assunto</h2><p>${E(a.frase||'')} São ${min} minutos ao todo, com vídeo, prática e quiz em cada uma.</p><ul class="au">${l.map(x=>`<li>${ic(x.icone)}<h3>${E(limpo(x.nome))}</h3><small>${x.min} minutos</small><p>${E(limpo(x.resumo))}</p></li>`).join('')}</ul></div></div>
${perguntas(t.perguntas)}${fontes(t.fontes)}${convite(s)}${outros(s,a.id)}`;
  return{url,t:p,html:pagina(p,corpo,{s,cor:a.cor,icones:ics,em,ld:[migLD([['Início',''],['Aulas',X.PROGRAMA.url],[a.nome,url]])]})}}

function doPrograma(em){const t=X.PROGRAMA,d=dados(),s='../',p={...t,img:'previa.png',alt:`Parede de oficina amarela, cheia de ferramentas, com uma placa no meio: ${MARCA.curso}.`},ics=d.C.aulas.map(a=>a.icone);
  const corpo=`<div class="parede"><div class="w">${trilha(s,[['Início',s],['Aulas','']])}<h1>${E(t.h1)}</h1><p class="resp">${E(t.resposta)}</p><p class="bts"><a class="bt pri" href="#comeco">Por onde começar</a><a class="bt" href="#curso">Quero fazer o curso</a></p>
<div class="prog">${d.C.assuntos.map(a=>{const l=a.aulas.map(i=>d.por[i]);return`<section style="${tons(a.cor)}"><h2><a href="${s}${endereco(a.id)}">${E(a.nome)}</a></h2><p>${E(a.frase||'')}</p><ul>${l.map(x=>`<li>${ic(x.icone)}<span>${E(limpo(x.nome))}</span><span>${x.min} min</span></li>`).join('')}</ul></section>`}).join('')}</div></div></div>
<div class="w" id="comeco"><section class="ut"><div><h2>${E(t.comeco.t)}</h2><p>${E(t.comeco.s)}</p></div><div><table class="emp"><thead><tr><th scope="col">Você quer</th><th scope="col">Comece por</th></tr></thead><tbody>${t.comeco.lin.map(([q,id])=>`<tr><th scope="row">${E(q)}</th><td data-t="Comece por"><a href="${s}${endereco(id)}">${E(assuntoPor(id).nome)}</a></td></tr>`).join('')}</tbody></table></div></section></div>
<div class="fio" style="--cor:${YE}"></div>${perguntas(t.perguntas)}${convite(s)}`;
  return{url:t.url,t:p,html:pagina(p,corpo,{s,icones:ics,em,ld:[cursoLD(),migLD([['Início',''],['Aulas',t.url]])]})}}

const falas=()=>{const v=dados().V[X.VIDEO.id],quem=[];let q=[...v.q];return v.f.map(([c,x],i)=>{while(q.length&&q[0][0]<=i)quem[0]=q.shift()[1];return[c,T(x),MARCA.pessoas[quem[0]||v.v].nome]})};
function legenda(){const v=dados().V[X.VIDEO.id],h=x=>new Date(x*1000).toISOString().slice(11,23),f=falas();return'WEBVTT\n\n'+f.map(([c,x],i)=>`${h(c)} --> ${h((f[i+1]?.[0]??v.dur)-.05)}\n${x}\n`).join('\n')}
function doVideo(em){const t=X.VIDEO,d=dados(),v=d.V[t.id],s='../',p={...t,img:t.url+'previa.jpg',alt:'Parede de oficina amarela com uma placa: conheça o curso em menos de um minuto.'},f=falas(),g=[];for(const[,x,q]of f)g.length&&g.at(-1)[0]===q?g.at(-1)[1].push(x):g.push([q,[x]]);
  const ve=b.SELOS().videos[t.id].em.split('/').reverse().join('-');
  const corpo=`<div class="parede"><div class="w">${trilha(s,[['Início',s],['Vídeo','']])}<h1>${E(t.h1)}</h1><p class="resp" style="margin-bottom:26px">${E(t.resposta)}</p><video controls preload="none" playsinline width="1280" height="720" poster="../v/${v.a}.jpg"><source src="../v/${v.a}.mp4" type="video/mp4"><track kind="captions" srclang="pt-BR" label="Português" src="legenda.vtt"></video></div></div>
<div class="w"><section class="ut"><div><h2>O que eles dizem</h2><p>O texto inteiro do vídeo, para ler sem som.</p></div><div class="fl">${g.map(([q,x])=>`<p><b>${E(q)}:</b>${E(x.join(' '))}</p>`).join('')}</div></section></div>
${convite(s)}${outros(s)}`;
  return{url:t.url,t:p,html:pagina(p,corpo,{s,em,capa:`../v/${v.a}.jpg`,ld:[{'@type':'VideoObject',name:T(t.titulo),description:T(t.desc),thumbnailUrl:[SITE+`v/${v.a}.jpg`],uploadDate:ve+'T12:00:00-03:00',duration:`PT${Math.round(v.dur)}S`,contentUrl:SITE+`v/${v.a}.mp4`,inLanguage:'pt-BR',isFamilyFriendly:true,transcript:f.map(x=>x[1]).join(' ')},migLD([['Início',''],['Vídeo',t.url]])]})}}

function doAplicativo(em){const t=X.APLICATIVO,d=dados(),K=d.FICHA,s='../',cor=assuntoPor('casa').cor,p={...t,img:t.url+'previa.jpg',alt:'Tela do aplicativo Orçamento da Família ao lado do título: aplicativo de orçamento familiar, sem cadastro.'},forte=x=>E(x).replace(/\*([^*]+)\*/g,'<b>$1</b>');
  const foto=(n,alt,l)=>`<img class="fone" src="../orcamento/telas/${n}.webp" width="780" height="1560" alt="${E(alt)}"${l?' loading="lazy"':''}>`;
  const corpo=`<div class="parede"><div class="w">${trilha(s,[['Início',s],['Aplicativo','']])}<section class="folha"><div><h1>${E(t.h1)}</h1><p class="resp">${E(t.resposta)}</p><p class="avz"><b>${E(K.aviso[0])}</b> ${E(K.aviso[1])}</p><p class="bts"><a class="bt pri" href="../orcamento/">Abrir o aplicativo</a><a class="bt" href="../orcamento/?demo=1" rel="nofollow">Ver com uma família inventada</a></p></div><div>${foto(t.telas[0][0],t.telas[0][1])}</div></section></div></div>
<div class="sec"><div class="w"><h2>O que ele faz</h2><div class="rec">${K.recursos.map(r=>`<div><h3>${E(r.t)}</h3><ul>${r.l.slice(0,3).map(x=>`<li>${E(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></div>
<div class="sec fio"><div class="w"><h2>Por dentro</h2><div class="tls">${t.telas.slice(1).map(([n,x])=>`<figure>${foto(n,x,1)}<figcaption>${E(x)}</figcaption></figure>`).join('')}<figure style="align-self:center"><img src="../orcamento/telas/computador.webp" width="1200" height="750" class="pc" alt="O aplicativo em janela própria, no computador." loading="lazy"><figcaption>No computador, ele abre em janela própria.</figcaption></figure></div></div></div>
<div class="w">${util(t.semana,s)}</div>
<div class="sec fio"><div class="w"><h2>Como instalar</h2><p>Não passa por loja. Você abre o endereço e guarda o aplicativo no aparelho.</p><div class="rec">${K.instalar.map(i=>`<div><h3>${E(i.nome)}</h3>${i.modos.slice(0,1).map(m=>`<p style="margin-top:8px">${E(m.t)}</p><ol style="padding-left:20px;margin-top:6px">${m.p.map(x=>`<li>${forte(x)}</li>`).join('')}</ol>`).join('')}</div>`).join('')}</div></div></div>
${perguntas(t.perguntas)}<div class="w"><p class="avz" style="background:var(--bil);margin:0 0 46px"><b>${E(K.aviso[0])}</b> ${E(K.aviso[1])} O aplicativo vem com o curso e é aberto: não pede convite.</p></div>${convite(s)}${outros(s)}`;
  return{url:t.url,t:p,html:pagina(p,corpo,{s,cor,em,ld:[{'@type':'WebApplication',name:K.nome,url:SITE+'orcamento/',description:T(t.desc),applicationCategory:'FinanceApplication',operatingSystem:'Android, iOS, Windows, macOS',inLanguage:'pt-BR',offers:{'@type':'Offer',price:'0',priceCurrency:'BRL'}},migLD([['Início',''],['Aplicativo',t.url]])]})}}

// o método 50/30/20: a conta, as três partes, os salários prontos e o caminho para quem passou da metade
function doMetodo(em){const t=X.METODO,d=dados(),K=d.FICHA,s='../',a=assuntoPor('casa'),ics=['trena','balanca','relogio','regador'],p={...t,img:t.url+'previa.jpg',alt:`Parede de oficina amarela com uma trena, uma balança, um relógio e um regador, e o título: ${T(t.h1)}.`};
  const corpo=`<div class="parede"><div class="w">${trilha(s,[['Início',s],[a.nome,s+endereco('casa')],['Método 50/30/20','']])}<section class="folha"><div><h1>${E(t.h1)}</h1><p class="resp">${E(t.resposta)}</p><p class="bts"><a class="bt pri" href="#usar">Fazer a conta do meu mês</a><a class="bt" href="#aplicativo">Deixar o aplicativo fazer</a></p></div><ul class="gan g4" aria-hidden="true">${ics.map(i=>`<li>${ic(i)}</li>`).join('')}</ul></section></div></div>
<div class="w" id="usar">${t.uteis.map(u=>util(u,s)).join('')}</div>
<div class="sec fio" id="aplicativo"><div class="w apr"><div><h2>${E(t.app.t)}</h2><p style="margin-top:14px">${E(t.app.s)}</p><p class="avz"><b>${E(K.aviso[0])}</b> ${E(K.aviso[1])}</p><p class="bts"><a class="bt pri" href="${s}orcamento/">${E(t.app.b[0])}</a><a class="bt" href="${s+X.APLICATIVO.url}">${E(t.app.b[1])}</a></p></div><img class="fone" src="${s}orcamento/telas/regua.webp" width="780" height="1560" alt="${E(t.app.alt)}" loading="lazy"></div></div>
${perguntas(t.perguntas)}${fontes(t.fontes)}${convite(s)}${outros(s)}`;
  return{url:t.url,t:p,html:pagina(p,corpo,{s,cor:a.cor,icones:ics,em,ld:[migLD([['Início',''],[a.nome,endereco('casa')],['Método 50/30/20',t.url]])]})}}

function doMini(em){const t=X.MINI,d=dados(),s='../',a=assuntoPor('empresa'),ics=['avental','placa','gaveta','oculos'],p={...t,img:t.url+'previa.jpg',alt:`Parede de oficina com um avental, uma placa, uma gaveta e um par de óculos, e o título: ${T(t.h1)}.`};
  const corpo=`<div class="parede"><div class="w">${trilha(s,[['Início',s],[a.nome,s+endereco('empresa')],['MiniERP em planilha','']])}<section class="folha"><div><h1>${E(t.h1)}</h1><p class="resp">${E(t.resposta)}</p><p class="bts"><a class="bt pri" href="#usar">Ver as seis abas</a><a class="bt" href="#aulas">Conhecer as aulas</a></p></div><ul class="gan g4" aria-hidden="true">${ics.map(i=>`<li>${ic(i)}</li>`).join('')}</ul></section></div></div>
<div class="w" id="usar">${t.uteis.map(u=>util(u,s)).join('')}</div>
<div class="w" id="aulas">${util({k:'passos',t:'O que as quatro aulas do curso ensinam',s:'Cada uma tem dois vídeos, laboratório, exercício com gabarito e documento para levar.',l:['minierp','minierp-vendas','minierp-estoque','minierp-painel'].map(i=>[d.por[i].nome,d.por[i].resumo])},s)}</div>
${perguntas(t.perguntas)}${fontes(t.fontes)}${convite(s)}${outros(s)}`;
  return{url:t.url,t:p,html:pagina(p,corpo,{s,cor:a.cor,icones:ics,em,ld:[migLD([['Início',''],[a.nome,endereco('empresa')],['MiniERP em planilha',t.url]])]})}}

// endereço perdido: pode ser aberto em qualquer pasta, por isso os links levam o endereço inteiro
function perdida(){const t=X.PERDIDA,s=new URL(SITE).pathname,corpo=`<div class="parede"><div class="w"><section class="folha um"><div><h1>${E(t.h1)}</h1><p class="resp">${E(t.resposta)}</p><p class="bts"><a class="bt pri" href="${s}">Ir para o curso</a><a class="bt" href="${s}${X.PROGRAMA.url}">O que você aprende</a></p></div></section></div></div>${outros(s)}`;return pagina(t,corpo,{s,noindex:true})}

/* ---------- datas: a da página só muda quando o conteúdo dela muda ---------- */
const registro=()=>{try{return JSON.parse(fs.readFileSync(REG,'utf8'))}catch{return{paginas:{},imagens:{}}}};
const miolo=h=>b.resumo(h.replace(/<style>[\s\S]*?<\/style>|<script>[\s\S]*?<\/script>|<meta http-equiv[^>]*>/g,'').replace(/ Atualizada em [\d/]+\./,''));
const iso=()=>b.hoje().split('/').reverse().join('-');
function paginas(){const d=dados(),R=registro(),novo={},sai={};
  const faz=f=>{let r=f('0000-00-00');const m=miolo(r.html),v=R.paginas[r.url],em=v?.miolo===m?v.em:iso();r=f(em);novo[r.url]={miolo:m,em};sai[r.url+'index.html']=r.html;r.em=em;return r};
  const l=[faz(doPrograma),...d.C.assuntos.map(a=>faz(e=>doAssunto(a,e))),faz(doAplicativo),faz(doMetodo),faz(doMini),faz(doVideo)];
  const ent=b.resumo(JSON.stringify([X.ENTRADA,d.n.aulas])),ve=R.paginas['']?.miolo===ent?R.paginas[''].em:iso();novo['']={miolo:ent,em:ve};
  sai['404.html']=perdida();sai[X.VIDEO.url+'legenda.vtt']=legenda();
  sai['sitemap.xml']=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[['',ve],...l.map(r=>[r.url,r.em])].map(([u,e])=>`<url><loc>${SITE+u}</loc><lastmod>${e}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return{lista:l,arquivos:sai,registro:novo}}

/* ---------- a entrada do site, para quem leva o curso ao GitHub ---------- */
// a entrada sai desenhada no arquivo, pela mesma função que a desenha no navegador (porta, em acesso.js): quem tem internet lenta vê o campo do e-mail na hora, e quem não roda programa também lê
function entrada(){const d=dados(),nada=()=>{},peca=()=>({focus:nada,style:{},classList:{add:nada,remove:nada,toggle:nada}}),app={innerHTML:''},pta=peca();
  const g={setTimeout,clearTimeout,location:{hash:'',origin:'',pathname:''},localStorage:{getItem:()=>null,setItem:nada,removeItem:nada},addEventListener:nada,document:{body:peca(),addEventListener:nada}};g.window=g;
  Object.assign(g,{MARCA,OFICINA:{api:'https://exemplo'},CONVITES:()=>({})});vm.createContext(g);vm.runInContext(b.le('acesso.js'),g,{filename:'acesso.js'});
  g.ACESSO({C:d.C,E:s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),app,copia:nada,$$:()=>[],$:(s,e)=>s==='.ent.pronta'?null:s==='.pta'?pta:peca()}).porta(n=>`<svg viewBox="0 0 100 100" aria-hidden="true">${d.F[n]||d.F.chave}</svg>`);
  const a='<div class="cx pta"></div>',c='<section class="ent">';for(const x of[a,c])if(app.innerHTML.split(x).length!==2)throw Error('acesso.js mudou: não achei '+x);
  return app.innerHTML.replace(a,`<div class="cx pta">${pta.innerHTML}</div>`).replace(c,'<section class="ent pronta">')}
// antes de os programas chegarem: quem já entrou, ou veio por um convite ou para pedir acesso, vê só “Abrindo”; quem clica cedo demais recebe um aviso
const CEDO=()=>`(()=>{let s;try{s=localStorage.getItem('oficina-sessao')}catch{}const a=document.getElementById('app'),t='Só um instante: o curso ainda está abrindo.';if(s||/^#(admin|privacidade|sobre|pedir-acesso|convite=|pedido=)/.test(location.hash)){if(s)document.body.classList.remove('fora');a.innerHTML='<div class="painel w"><section class="ent"><div class="topo"><div><h1>${E(MARCA.curso)}</h1><p>Abrindo…</p></div></div></section></div>';return}const f=a.querySelector('form'),v=()=>{a.querySelector('.av').textContent=t};f.onsubmit=e=>{e.preventDefault();v()};f.querySelector('.jt').onclick=a.querySelector('.npd a').onclick=v})()`;
function cabeca(){const e=X.ENTRADA,alt=`Parede de oficina amarela, cheia de ferramentas, com uma placa no meio: ${MARCA.curso}. Aprenda a usar o Claude na prática.`,og=[['og:type','website'],['og:locale','pt_BR'],['og:url',SITE],['og:title',MARCA.curso],['og:description',T(e.desc)],['og:image',SITE+'previa.png'],['og:image:width','1200'],['og:image:height','630'],['og:image:alt',alt]];
  return{titulo:T(e.titulo),entrada:entrada(),cedo:CEDO(),aviso:E(MARCA.aviso),direitos:E(MARCA.direitos),verificado:E(dados().C.verificado),
    letras:['titulo','texto'].map(x=>`<link rel="preload" href="assuntos/letras/${x}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')+`\n<style>${CSS('assuntos/letras/').split('\n').slice(0,2).join('')}</style>`,
    linhas:[`<link rel="icon" href="${ICONE}">`,`<meta name="description" content="${E(e.desc)}">`,`<link rel="canonical" href="${SITE}">`,...(e.verifica?[`<meta name="google-site-verification" content="${E(e.verifica)}">`]:[]),...og.map(([a,c])=>`<meta property="${a}" content="${E(c)}">`),'<meta name="twitter:card" content="summary_large_image">',`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[cursoLD()]}).replace(/</g,'\\u003c')}</script>`],
    semprograma:`<noscript><style>.pta form,.npd{display:none}</style><div class="w" style="padding-top:30px;padding-bottom:30px"><h2>Seu navegador está sem JavaScript</h2><p>As aulas e o pedido de acesso precisam de JavaScript ligado no navegador. Estas páginas abrem sem ele:</p><ul><li><a href="${X.PROGRAMA.url}">O que você aprende</a></li>${dados().C.assuntos.map(a=>`<li><a href="${endereco(a.id)}">${E(X.ASSUNTOS[a.id].h1)}</a></li>`).join('')}<li><a href="${X.APLICATIVO.url}">${E(X.APLICATIVO.h1)}</a></li><li><a href="${X.METODO.url}">${E(X.METODO.h1)}</a></li><li><a href="${X.MINI.url}">${E(X.MINI.h1)}</a></li></ul></div></noscript>`}}

/* ---------- prévia do link: uma por página, com as ferramentas do assunto ---------- */
const dado=f=>'data:font/woff2;base64,'+fs.readFileSync(path.join(b.raiz,'assuntos/letras',f)).toString('base64');
function cartoes(){const d=dados(),l=d.C.assuntos.map(a=>({saida:endereco(a.id)+'previa.jpg',cor:a.cor,t:X.ASSUNTOS[a.id].h1,ic:[...new Set(a.aulas.map(i=>d.por[i].icone))].slice(0,6)}));
  return[...l,{saida:X.VIDEO.url+'previa.jpg',cor:YE,t:X.VIDEO.h1,ic:['lanterna','lapis','martelo','relogio','chave','lupa']},{saida:X.APLICATIVO.url+'previa.jpg',cor:assuntoPor('casa').cor,t:X.APLICATIVO.h1,tela:'orcamento/telas/inicio.webp',ic:[]},{saida:X.METODO.url+'previa.jpg',cor:assuntoPor('casa').cor,t:X.METODO.h1,ic:['trena','balanca','relogio','regador']},{saida:X.MINI.url+'previa.jpg',cor:assuntoPor('empresa').cor,t:X.MINI.h1,ic:['avental','placa','gaveta','oculos']}]}
const cartao=c=>`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>@font-face{font-family:T;src:url(${dado('titulo.woff2')})}@font-face{font-family:X;font-weight:300 900;src:url(${dado('texto.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${YE} radial-gradient(circle,#dfa600 4px,transparent 4.8px) 0 0/40px 40px;color:#1b1a17}
.f{position:absolute;left:40px;top:40px;right:40px;height:430px;border-radius:30px;background:${folha(c.cor)};display:grid;grid-template-columns:1fr ${c.ic.length===4||!c.ic.length?330:410}px;gap:36px;align-items:center;padding:0 48px}
h1{font:700 72px/1.03 T;letter-spacing:-.01em;text-wrap:balance}.g{display:grid;grid-template-columns:repeat(${c.ic.length===4?2:3},1fr);gap:24px}.g svg{width:100%;max-height:170px;overflow:visible;display:block}
.g img{width:250px;border:10px solid #1b1a17;border-radius:34px;display:block;position:absolute;right:88px;top:58px}.f{overflow:hidden}
.p{position:absolute;left:40px;right:40px;bottom:36px;height:88px;border-radius:20px;background:#1b1a17;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 48px;font:600 27px X}.p b{font:700 40px T;color:${YE}}</style></head><body>
<div class="f"><h1>${E(c.t)}</h1><div class="g">${c.ic.map(i=>`<svg viewBox="0 0 100 100">${dados().F[i]}</svg>`).join('')}${c.tela?`<img src="data:image/webp;base64,${fs.readFileSync(path.join(b.raiz,c.tela)).toString('base64')}">`:''}</div></div>
<div class="p"><b>${E(MARCA.curso)}</b><span>Curso independente, em português</span></div>
<script>document.fonts.ready.then(()=>{const h=document.querySelector('h1');let t=72;while(h.scrollHeight>370&&t>40)h.style.fontSize=(t-=2)+'px';document.body.dataset.pronta=1})</script></body></html>`;

/* ---------- conferência, usada por conferir.js ---------- */
function confere(){const{arquivos}=paginas(),R=registro(),er=[];
  for(const[f,t]of Object.entries(arquivos))if(!b.tem(f))er.push(f+' não existe');else if(b.le(f)!==t)er.push(f+': o curso ou o texto mudou depois que a página foi feita');
  const im=[];for(const c of cartoes()){const r=R.imagens[c.saida];if(!b.tem(c.saida))im.push(c.saida+' não existe');else if(r?.fonte!==b.resumo(cartao(c)))im.push(c.saida+': o título, a cor ou um desenho mudou');else if(r.saida!==b.arquivo(c.saida))im.push(c.saida+' não é a que o programa fez')}
  return{paginas:er,imagens:im}}

module.exports={dados,paginas,cabeca,entrada,cartoes,confere,legenda,T,SITE,X};
if(require.main===module)(async()=>{const q=process.argv[2];
  if(q==='cabeca')return console.log(JSON.stringify(cabeca()));
  if(q==='imagens'){const R=registro(),l=cartoes().filter(c=>R.imagens[c.saida]?.fonte!==b.resumo(cartao(c))||!b.tem(c.saida)||R.imagens[c.saida].saida!==b.arquivo(c.saida));if(!l.length)return console.log('Nenhuma imagem mudou.');
    const{chromium}=require('playwright'),n=await chromium.launch(),p=await n.newPage({viewport:{width:1200,height:630}});
    for(const c of l){await p.setContent(cartao(c));await p.waitForSelector('body[data-pronta]');fs.mkdirSync(path.dirname(path.join(b.raiz,c.saida)),{recursive:true});await p.screenshot({path:path.join(b.raiz,c.saida),type:'jpeg',quality:84});R.imagens[c.saida]={fonte:b.resumo(cartao(c)),saida:b.arquivo(c.saida)};console.log(c.saida,Math.round(fs.statSync(path.join(b.raiz,c.saida)).size/1024)+' KB')}
    await n.close();fs.writeFileSync(REG,JSON.stringify(R,null,1)+'\n');return}
  const r=paginas(),R=registro();for(const[f,t]of Object.entries(r.arquivos)){const c=path.join(b.raiz,f);fs.mkdirSync(path.dirname(c),{recursive:true});fs.writeFileSync(c,t)}
  R.paginas=r.registro;fs.writeFileSync(REG,JSON.stringify(R,null,1)+'\n');
  console.log(`${r.lista.length} páginas, mapa do site com ${r.lista.length+1} endereços, legenda e página de endereço perdido. A maior tem ${Math.round(Math.max(...r.lista.map(x=>Buffer.byteLength(x.html)))/1024)} KB.`)})();
