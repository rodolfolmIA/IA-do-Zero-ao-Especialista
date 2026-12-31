/* PALCO DE PAPEL, O MOTOR: recorte, fita, letra que se move, rabisco, câmera, legenda e virada de página.
   quadro(t) desenha o instante t, sempre igual para o mesmo t. Os recortes prontos moram em objetos.js, e as cenas de cada vídeo em cenas/<vídeo>.js.
   Mudou uma linha daqui, todos os vídeos de papel ficam para gravar de novo. Recorte novo vai em objetos.js, que só pede a gravação de quem o usa. */
const C={pet:'#1f4c55',noi:'#14343c',tom:'#d8452b',am:'#ffc825',pap:'#f8f3e8',ceu:'#a3cdd4',tin:'#1b1a17',mad:'#a35f38',mae:'#7c4427',ver:'#b9260f',fol:'#5d7f55',cin:'#c9c2b2',ros:'#f0b7a4',mar:'#e8d9b8',azu:'#2e4a6b',mos:'#dfb044'};
const O={},CENAS={},TIT='"Familjen Grotesk"',LEG='Figtree',MAO='"Caveat Brush"';
const sem=n=>{let a=Math.imul(n+11,2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),doze=t=>Math.floor(t*12+1e-6)/12,suave=x=>x*x*(3-2*x),volta=x=>1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2),mist=(a,b,q)=>a+(b-a)*q,n1=x=>+x.toFixed(1),lista=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const guarda={},memo=(k,f)=>guarda[k]??=f();

/* ---------- papel ---------- */
// contorno cortado à tesoura: anda pela borda e treme um pouco. pol: por uma lista de pontos. roda: em volta de um centro
const pol=(pts,s=1,j=2,p=38,aberto)=>memo('g'+pts+[s,j,p],()=>{const r=sem(s),d=[];pts.forEach(([a,b],i)=>{if(aberto&&i===pts.length-1)return d.push(n1(a)+' '+n1(b));const[c,e]=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(c-a,e-b)/p));for(let k=0;k<n;k++)d.push(n1(a+(c-a)*k/n+(r()-.5)*2*j)+' '+n1(b+(e-b)*k/n+(r()-.5)*2*j))});return'M'+d.join('L')+(aberto?'':'Z')});
const corta=(w,h,s=1,j=2.2,p=38)=>pol([[0,0],[w,0],[w,h],[0,h]],s,j,p);
const roda=(r,s=1,j=1.6,n=22,ry=r)=>memo('r'+[r,s,j,n,ry],()=>{const q=sem(s);return'M'+Array.from({length:n},(_,i)=>{const a=i/n*6.2832,k=(q()-.5)*2*j;return n1(Math.cos(a)*(r+k))+' '+n1(Math.sin(a)*(ry+k))}).join('L')+'Z'});
// peça de papel: sombra dura, borda branca do corte e a cor
const peca=(d,cor,x='',b=5)=>`<path d="${d}" transform="translate(7 11)" fill="#071315" opacity=".16"/><path d="${d}" transform="translate(3 5)" fill="#071315" opacity=".26"/>${b?`<path d="${d}" fill="${C.pap}" stroke="${C.pap}" stroke-width="${b}" stroke-linejoin="round"/>`:''}<path d="${d}" fill="${cor}"/>${x}`;
// recorte de um desenho inteiro: a borda branca e a sombra acompanham a silhueta
const recorta=(s,b=1)=>`<g filter="url(#${b?'corte':'sombra'})">${s}</g>`;
const em=(x,y,s,g=0,z=1,zy=z)=>`<g transform="translate(${n1(x)} ${n1(y)})${g?` rotate(${+g.toFixed(2)})`:''}${z!==1||zy!==1?` scale(${+z.toFixed(4)} ${+zy.toFixed(4)})`:''}">${s}</g>`;
const fita=(x,y,g=0,w=92)=>em(x,y,`<path d="${corta(w,28,w,1.6,9)}" transform="translate(${-w/2} -14)" fill="#fff3cc" opacity=".78"/><path d="M${-w/2+6} -4h${w-12}" stroke="#fff" stroke-width="3" opacity=".35"/>`,g);
const fundo=(cor,x='')=>`<rect x="-2600" y="-1600" width="8000" height="4200" fill="${cor}"/>${x}`;
const pontos=(cor,x,y,n,m,p=17,r=4.6)=>memo('p'+[cor,x,y,n,m,p,r],()=>{let o='';for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=r*(1-(i+j)/(n+m));if(k>.7)o+=`<circle cx="${n1(x+i*p+(j%2)*p/2)}" cy="${n1(y+j*p*.86)}" r="${k.toFixed(1)}"/>`}return`<g fill="${cor}">${o}</g>`});
const reta=(d,cor,e=6,x='')=>`<path d="${d}" fill="none" stroke="${cor}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;

/* ---------- movimento ---------- */
// REG anota os sons (papel, folha, lapis, clique, carimbo, tecla) na primeira passada. Fora dela, não faz nada
let REG=null,TT=0;const ev=(t,tipo,d=.2)=>REG&&REG.set(tipo+t.toFixed(2),{t:+t.toFixed(3),tipo,d});
// entrada: a peça chega em 12 quadros por segundo e passa um pouco do lugar. Fora da hora, não existe
const LADO={cima:[0,-1],baixo:[0,1],esq:[-1,0],dir:[1,0],perto:[0,0]};
function entra(t,t0,de='cima',dur=.42,mudo){if(!mudo)ev(t0+dur*.45,'papel');const q=lim((doze(t)-t0)/dur);if(q<=0)return null;const f=1-volta(q),D=LADO[de];return{x:D[0]*1150*f,y:D[1]*620*f,g:de==='perto'?0:f*10,z:de==='perto'?1+f*.9:1}}
const viva=s=>(sem(s*31+Math.floor(TT*3))()-.5)*.55;
const poe=(m,x,y,w,h,g,s,sd=1)=>m?`<g transform="translate(${n1(x+m.x)} ${n1(y+m.y)}) rotate(${(g+m.g+viva(sd+w)).toFixed(2)} ${w/2} ${h/2})${m.z!==1?` translate(${w/2} ${h/2}) scale(${m.z.toFixed(3)}) translate(${-w/2} ${-h/2})`:''}">${s}</g>`:'';
const FIXO={x:0,y:0,g:0,z:1};
// peça com hora de entrar (t0) e de sair (t1). s pode ser função: só é chamada enquanto a peça está em cena
const bota=(t,{x,y,w,h,g=0,de='cima',t0=-9,dur=.42,t1=1e9,para='baixo',sd=1,mudo,z=1},s)=>{if(t>t1+.34)return'';const m=t0<0?{...FIXO}:entra(t,t0,de,dur,mudo);if(!m)return'';m.z*=z;if(t>t1){const q=lim((doze(t)-t1)/.3)**2,D=LADO[para];m.x+=D[0]*1300*q;m.y+=D[1]*760*q;m.g+=q*12*(D[0]||1);if(para==='perto'){m.z*=1-q;if(q>.96)return''}}return poe(m,x,y,w,h,g,typeof s==='function'?s():s,sd)};
// câmera: começa em [x, y, aproximação] e anda para cada [hora, x, y, aproximação, duração]. Parada, a imagem pesa pouco
const voo=(t,ini,...ks)=>{let[x,y,z]=ini;for(const[t0,X,Y,Z=z,d=.9]of ks){const q=suave(lim((t-t0)/d));if(q<=0)break;x=mist(x,X,q);y=mist(y,Y,q);z=mist(z,Z,q)}return s=>`<g transform="translate(640 310) scale(${z.toFixed(4)}) translate(${(-x).toFixed(2)} ${(-y).toFixed(2)})">${s}</g>`};
// peça que salta de um ponto a outro, em arco de altura h. gira = quanto roda no caminho. Antes de t0 não existe; depois de chegar, some se fica = 0
const salta=(t,t0,d,[x0,y0],[x1,y1],h,s,{gira=0,g=0,fica=1,som='papel',z0=1,z=1}={})=>{ev(t0+d*.8,som);const q=lim((doze(t)-t0)/d);if(t<t0||q>=1&&!fica)return'';const k=q*q*(3-2*q);return em(mist(x0,x1,k),mist(y0,y1,k)-Math.sin(k*3.1416)*h,typeof s==='function'?s():s,g+gira*(1-k),mist(z0,z,k))};
const cam=(t,tk,a,b)=>voo(t,a,[tk,...b]);

/* ---------- rabisco ---------- */
// a linha aparece no ritmo da mão e ferve um pouco
function risca(t,t0,d,pts,{cor=C.ver,esp=9,s=1,mudo,t1=1e9}={}){if(!mudo)ev(t0,'lapis',d);const q=lim((t-t0)/d);if(q<=0||t>t1)return'';const r=sem(s*97+Math.floor(TT*4)%3),p=pts.map(([x,y])=>[x+(r()-.5)*3,y+(r()-.5)*3]);let a=`M${n1(p[0][0])} ${n1(p[0][1])}`;
  for(let i=0;i<p.length-1;i++){const o=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;a+=`C${[b[0]+(c[0]-o[0])/6,b[1]+(c[1]-o[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]].map(n1).join(' ')}`}
  const T=(k,w,op)=>`<path d="${a}" ${k} pathLength="1" fill="none" stroke="${cor}" stroke-width="${n1(w)}" opacity="${op}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${q.toFixed(3)} 2"/>`;return T('',esp,1)+T('transform="translate(2 -2)"',esp*.45,.5)}
const laco=(cx,cy,rx,ry,s=1,v=1.9)=>memo('l'+[cx,cy,rx,ry,s,v],()=>{const r=sem(s),n=Math.round(v*14);return Array.from({length:n+1},(_,i)=>{const a=-2.2+i/14*6.2832,k=1+i/n*.1+(r()-.5)*.05;return[cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k]})});
const seta=(t,t0,a,b,c,o={})=>{const[x,y]=c,q=Math.atan2(y-b[1],x-b[0]),z=o.ponta||26;return risca(t,t0,.4,[a,b,c],o)+risca(t,t0+.36,.18,[[x+Math.cos(q+2.5)*z,y+Math.sin(q+2.5)*z],c,[x+Math.cos(q-2.5)*z,y+Math.sin(q-2.5)*z]],o)};
const xis=(t,t0,x,y,r,o={})=>risca(t,t0,.2,[[x-r,y-r*.9],[x+r*.1,y],[x+r,y+r]],{esp:12,...o})+risca(t,t0+.2,.2,[[x+r*.95,y-r],[x,y+r*.05],[x-r,y+r*.9]],{esp:12,...o,s:(o.s||1)+1});
const certo=(t,t0,x,y,r,o={})=>risca(t,t0,.3,[[x-r,y],[x-r*.3,y+r*.7],[x+r,y-r*.8]],{cor:C.fol,esp:12,...o});
const sublinha=(t,t0,x,y,w,o={})=>risca(t,t0,.4,[[x,y+3],[x+w*.35,y-3],[x+w*.7,y+1],[x+w,y-5]],{esp:11,...o})+(o.dupla?risca(t,t0+.34,.3,[[x+w*.97,y+9],[x+w*.6,y+16],[x+w*.3,y+14]],{esp:8,...o,s:(o.s||1)+1}):'');
// marca-texto: a tinta corre por baixo da palavra
const marca=(t,t0,x,y,w,h,{cor=C.am,d=.35,s=3,op=1}={})=>{const q=lim((doze(t)-t0)/d);if(q<=0)return'';ev(t0,'lapis',d);return`<path d="${corta(Math.max(6,Math.round(w*q)),h,s,2,18)}" transform="translate(${x} ${y})" fill="${cor}" opacity="${op}"/>`};

/* ---------- letra ---------- */
const ctx=document.createElement('canvas').getContext('2d'),mede=(s,f)=>memo('m'+f+s,()=>{ctx.font=f;return ctx.measureText(s).width});
const txt=(s,x,y,z,{cor=C.tin,a='start',f='',x:mais=''}={})=>`<text class="${f}" x="${n1(x)}" y="${n1(y)}" font-size="${z}" fill="${cor}" text-anchor="${a}" ${mais}>${s}</text>`;
const mao=(s,x,y,z,cor=C.tin,g=0,a='middle')=>`<text class="m" x="${x}" y="${y}" font-size="${z}" fill="${cor}" text-anchor="${a}" transform="rotate(${g} ${x} ${y})">${s}</text>`;
const quebra=(s,z,w,f=`600 ${z}px ${LEG}`)=>memo('q'+[s,z,w,f],()=>{const l=[];let a='';for(const p of s.split(' ')){const n=a?a+' '+p:p;if(a&&mede(n,f)>w){l.push(a);a=p}else a=n}l.push(a);return l});
// letra em tira de papel
const tira=(s,z,cor=C.am,tin=C.tin,sd=1,px=22)=>{const w=mede(s,`700 ${z}px ${TIT}`)+px*2,h=z*1.32;return{w,h,s:peca(corta(Math.round(w),Math.round(h),sd,2.6,30),cor,`<text x="${px}" y="${n1(h*.735)}" font-size="${z}" fill="${tin}">${s}</text>`,0)}};
const poeTira=(t,t0,s,z,cx,y,g,de,o={})=>{const r=tira(s,z,o.cor,o.tin,o.sd||s.length);return bota(t,{x:cx-r.w/2,y,w:r.w,h:r.h,g,de,t0,dur:o.dur||.34,t1:o.t1,para:o.para,sd:s.length},r.s)};
// número que anda de a até b
const conta=(t,t0,d,a,b)=>Math.round(mist(a,b,suave(lim((doze(t)-t0)/d)))).toLocaleString('pt-BR');

/* ---------- quem apresenta ---------- */
const cara=(b,p)=>(p?'<path d="M46 56h8M66 56h8" stroke="#1b1a17" stroke-width="2.600" stroke-linecap="round"/>':'<circle cx="50" cy="55" r="3.300" fill="#1b1a17"/><circle cx="70" cy="55" r="3.300" fill="#1b1a17"/>')+(b==2?'<ellipse cx="60" cy="75" rx="7.500" ry="5.500" fill="#4a120a"/><path d="M54 72.500q6-2 12 0v1.500H54z" fill="#fff"/>':b==1?'<ellipse cx="60" cy="74.500" rx="6" ry="2.800" fill="#4a120a"/>':'<path d="M53 73q7 5.500 14 0" fill="none" stroke="#4a120a" stroke-width="2.600" stroke-linecap="round"/>');
const DESENHA={
  teoria:(b,p)=>`<circle cx="60" cy="17" r="15" fill="#2a1a12"/><path d="M27 58C22 20 98 20 93 58q3 22-5 30H32q-8-8-5-30z" fill="#2a1a12"/><path d="M18 122q2-30 30-33h24q28 3 30 33z" fill="#b9260f"/><path d="M50 78h20v14q-10 9-20 0z" fill="#9a5f3c"/><path d="M38 52q0-22 22-22t22 22v8q0 25-22 25T38 60z" fill="#b87650"/><path d="M38 52q3-19 24-19 18 0 20 19-14-2-22-12-7 10-22 12z" fill="#2a1a12"/><circle cx="37" cy="66" r="3" fill="#fff"/><circle cx="83" cy="66" r="3" fill="#fff"/>${cara(b,p)}`,
  exemplo:(b,p)=>`<path d="M16 122q2-29 32-32h24q30 3 32 32z" fill="#2e4a6b"/><path d="M50 78h20v15q-10 8-20 0z" fill="#d39a74"/><path d="M37 50q0-21 23-21t23 21v11q0 25-23 25T37 61z" fill="#ecb48c"/><path d="M37 60q5 9 11 10 12-5 24 0 6-1 11-10v4q0 25-23 25T37 64z" fill="#6b3f22"/><path d="M35 52q-3-28 25-28 29 0 25 28-4-2-5-11-22 2-34-5-9 5-11 16z" fill="#6b3f22"/><g fill="none" stroke="#1b1a17" stroke-width="2.400"><circle cx="50" cy="55" r="8.500"/><circle cx="70" cy="55" r="8.500"/><path d="M58.500 54h3"/></g>${cara(b,p)}`};
const LUZ={teoria:C.am,exemplo:C.ceu},REDONDO={teoria:[5,1.1,34],exemplo:[6,.9,44]};
const retrato=(k,b,p)=>{const[s,j,n]=REDONDO[k];return`<path d="${roda(66,s,j,n)}" fill="${C.pap}" stroke="${C.pap}" stroke-width="6"/><clipPath id="c${k}"><path d="${roda(63,s,j,n)}"/></clipPath><g clip-path="url(#c${k})"><rect x="-70" y="-70" width="140" height="140" fill="${LUZ[k]}"/><g transform="translate(-66 -64) scale(1.1)">${DESENHA[k](b,p)}</g></g>`};
const pisca=t=>(t*10|0)%41<2,fala=t=>T.boca[Math.floor(t*10)]??0;
// a pessoa inteira do curso, recortada do peito para cima. Caixa 300 x 305
const busto=(k,t,falando=1)=>recorta(em(0,0,DESENHA[k](falando?fala(t):0,pisca(t)),0,2.5));

/* ---------- legenda: o papel de baixo, com a palavra falada marcada ---------- */
let T,V,PED=[];const FL=`600 31px ${LEG}`;
// frase longa vira duas ou mais tiras: corta na vírgula, ou no meio, e não deixa palavra sozinha
function reparte(l){const L=x=>mede(x.map(p=>p[0]).join(' '),FL),w=L(l);if(w<=640)return[l];let m=9,k=0;for(let i=1;i<l.length;i++){const a=L(l.slice(0,i)),b=L(l.slice(i)),v=/[,:]$/.test(l[i-1][0]),n=Math.abs(a-b)/w+(v?0:w>980?.45:9)+(Math.min(a,b)<170?1:0)+(!v&&l[i-1][0].length<4?.12:0);if(n<m){m=n;k=i}}return m>1&&w<=980?[l]:[...reparte(l.slice(0,k)),...reparte(l.slice(k))]}
function legendas(){PED=[];T.cenas.forEach((c,ci)=>{let l=[];const fecha=()=>{if(l.length)for(const x of reparte(l))PED.push({l:x,quem:V.quem[ci]});l=[]};for(const p of c.p){l.push(p);if(/[.?!]$/.test(p[0]))fecha()}fecha()})}
function legenda(t){let k=PED.findIndex((x,i)=>t<(PED[i+1]?.l[0][1]??1e9)-.06);const{l,quem}=PED[k];let x=0;const z=31,e=mede(' ',FL),w=l.reduce((s,p)=>s+mede(p[0],FL)+e,-e),x0=Math.max(196,680-w/2),o=[],m=[];
  for(const p of l){const a=mede(p[0],FL);if(t>=p[1]-.03&&t<p[2]+.02)m[0]=(`<path d="${corta(Math.round(a+14),42,p[0].length,2,16)}" transform="translate(${n1(x0+x-7)} 637)" fill="${C.am}"/>`);o.push(`<text class="l" x="${n1(x0+x)}" y="668" font-size="${z}" fill="${C.tin}">${p[0]}</text>`);x+=a+e}
  const L=Math.round(w+150);return`<g transform="translate(${n1(x0-118)} 618)">${peca(corta(L,78,Math.round(L/40),2.4),C.pap,'',0)}</g>`+m.join('')+o.join('')+em(x0-112,642,retrato(quem,fala(t),pisca(t)),Math.sin(Math.floor(t*4)*.42)*2.2,.98)}

/* ---------- quadro ---------- */
// a página vira rasgada. De onde ela vem: CENAS[id].vira={número da cena: 'dir' | 'esq' | 'baixo' | 'corte'}
const VEM=['dir','baixo','dir','esq','dir','baixo','dir','esq','dir'];
function rasgo(q,i,de){const r=sem(i*50),n=19,z=()=>(r()-.5)*46;
  if(de==='baixo'){const y=760*(1-suave(q))-40;return['M'+Array.from({length:33},(_,k)=>`${k*42-28} ${(y+z()).toFixed(0)}`).join('L')+'L1400 900L-80 900Z','0 -16','0 -7']}
  const e=de==='esq',x=e?1340*suave(q):1280*(1-suave(q))-60;return['M'+Array.from({length:n},(_,k)=>`${(x+z()).toFixed(0)} ${k*42-18}`).join('L')+(e?'L-200 760L-200-40Z':'L1500 760L1500-40Z'),e?'16 0':'-16 0',e?'7 0':'-7 0']}
let ULT='';
function desenha(t){TT=t;const L=CENAS[V.id];let i=T.cenas.findIndex((c,j)=>t<(T.cenas[j+1]?.ini??1e9)-.18);const c=T.cenas[i],a=i?c.ini-.18:0,de=L.vira?.[i]||VEM[i%VEM.length],q=i&&de!=='corte'?lim((doze(t)-a)/.42):1;let s=L[i](t,PASSO[i]);if(i&&de!=='corte')ev(a+.02,'folha',.4);
  if(q<1){const[d,f1,f2]=rasgo(q,i,de);s=L[i-1](t,PASSO[i-1])+`<path d="${d}" transform="translate(${f1})" fill="#071315" opacity=".3"/><path d="${d}" transform="translate(${f2})" fill="${C.pap}"/><clipPath id="vira"><path d="${d}"/></clipPath><g clip-path="url(#vira)">${s}</g>`}
  return s+legenda(t)}
// devolve 0 quando a imagem é igual à anterior: gerar.js aproveita a foto que já tem
function quadro(t){const s=desenha(t);if(s===ULT)return 0;ULT=s;document.getElementById('desenho').innerHTML=s;return 1}
// capa do vídeo: a cena escolhida, sem legenda. t: segundos antes do fim da cena (-.3) ou uma marca da fala (s=>s.q('palavra')+1)
const hora=c=>typeof c.t==='function'?c.t(PASSO[c.cena]):T.cenas[c.cena].fim+c.t;
function capa(){const L=CENAS[V.id],c=L.capa;TT=hora(c);ULT='';document.getElementById('desenho').innerHTML=(c.fundo?c.fundo():L[c.cena](hora(c),PASSO[c.cena]))+(c.x?c.x():'')}
function grao(){const g=document.getElementById('g').getContext('2d'),d=g.createImageData(1280,720),r=sem(5);for(let y=0;y<720;y++)for(let x=0;x<1280;x++){const i=(y*1280+x)*4,n=r(),b=Math.hypot((x-640)/760,(y-340)/470),v=255-n*n*20-Math.max(0,b-.62)*58;d.data[i]=v;d.data[i+1]=v;d.data[i+2]=v-3;d.data[i+3]=255}g.putImageData(d,0,0);g.globalAlpha=.05;g.strokeStyle='#3a2a18';for(let i=0;i<70;i++){g.beginPath();const x=r()*1280,y=r()*720;g.moveTo(x,y);g.quadraticCurveTo(x+r()*30-15,y+r()*30-15,x+r()*60-30,y+r()*60-30);g.stroke()}}
// o que cada cena recebe: c e fim (começo e fim), f(j) e ff(j) (começo e fim da frase j), q(palavra, qual) (hora em que ela é dita) e d (textos do roteiro)
let PASSO=[];const limpa=x=>x.replace(/[.,:;?!“”]/g,'').toLowerCase();
const passo=(c,i)=>({c:c.ini,fim:c.fim,d:V.d[i],f:j=>c.f[j][0],ff:j=>c.f[j][1],q:(s,n=0)=>{const l=c.p.filter(p=>limpa(p[0])===limpa(s));if(!l[n])throw new Error(`palavra que não está na cena ${i+1}: ${s}`);return l[n][1]}});
window.carrega=async(j,v)=>{await Promise.all([`700 40px ${TIT}`,FL,`40px ${MAO}`].map(f=>document.fonts.load(f)));T=j;V=v;if(!CENAS[v.id])throw new Error('sem cenas: '+v.id);if(CENAS[v.id].length!==T.cenas.length)throw new Error(`${v.id}: ${CENAS[v.id].length} cenas desenhadas e ${T.cenas.length} faladas`);PASSO=T.cenas.map(passo);grao();legendas();REG=new Map();for(let t=0;t<T.dur;t+=.1)desenha(t);const e=[...REG.values()].filter(x=>x.t<T.dur).sort((a,b)=>a.t-b.t);REG=null;ULT='';return{ev:e,fontes:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)}};
