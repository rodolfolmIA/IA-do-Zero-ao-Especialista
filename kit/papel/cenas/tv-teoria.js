// A culpa é da TV? Três suspeitos, três fotos, uma mudança por vez. Foi o piloto do estilo.
CENAS['tv-teoria']=[
// 1. a sala e as três queixas
(t,s)=>{const[a,b]=s.d,nov=s.q('filme')-.05,mud=s.q('ninguém')-.05,per=s.q('culpa'),tr=s.q('trava')-.1,k=t<nov?0:t<mud?1:2,bal=k===1?Math.sin(doze(t)*3)*7:0;
  const dupla=`<rect width="504" height="278" fill="${k===1?C.ros:C.ceu}"/>${pontos(k===1?C.pap:'#fff',0,0,30,18)}${em(60+bal,66,O.perfil('#b87650','#2a1a12',C.ver),0,1.2)}<g transform="translate(${n1(446-bal)} 66) scale(-1.2 1.200)">${O.perfil('#ecb48c','#6b3f22','#2e4a6b')}</g>`;
  const tela=k===0?`<rect width="504" height="278" fill="#24525c"/>${em(252,150,`<path d="M-70 128Q-60 20 0 14Q60 20 70 128Z" fill="${C.tom}"/><circle cy="-26" r="42" fill="#b87650"/><path d="M-44-22Q-46-74 0-74Q46-74 44-22Q20-50-44-22Z" fill="#2a1a12"/>`,0,1.1)}${t>tr?O.defeito(t)+`<rect width="504" height="278" fill="${C.tin}" opacity=".35"/>`+em(252,139,O.gira(t)):''}`
   :k===1?dupla+mao('♥',252,Math.floor(t*4)%2?96:92,Math.floor(t*4)%2?84:74,C.ver):dupla+em(177,26,peca(corta(150,74,9,2),C.pap,risca(t,mud+.15,.5,[[18,30],[40,18],[56,40],[78,20],[96,42],[118,22],[134,34]],{cor:C.tin,esp:5,s:4})+risca(t,mud+.6,.4,[[22,54],[50,46],[70,58],[96,48],[128,56]],{cor:C.tin,esp:5,s:5}),0))+em(252,214,`<path d="M-34-12h18L6-34V34L-16 12h-18Z" fill="${C.pap}"/>`)+xis(t,mud+1,300,214,20,{esp:10,s:6});
  return voo(t,[640,320,1.02],[per-.35,640,268,1.3,.9])(O.listras()+O.madeira(520)
   +bota(t,{x:1010,y:150,w:150,h:400,t0:s.c+.05,de:'dir',sd:2},O.abajur)+bota(t,{x:120,y:250,w:170,h:300,t0:s.c+.12,de:'esq',sd:3},()=>O.vaso(t))
   +bota(t,{x:300,y:470,w:680,h:96,t0:s.c+.02,de:'baixo',sd:4,mudo:1},()=>peca(corta(680,92,12),C.mae,`<path d="M20 46h640" stroke="${C.mad}" stroke-width="4"/><circle cx="330" cy="26" r="5" fill="${C.am}"/><circle cx="350" cy="26" r="5" fill="${C.am}"/>`))
   +bota(t,{x:370,y:138,w:540,h:330,t0:s.c+.2,de:'cima',sd:5},()=>O.tv(tela)+`<path d="M200 330l-20 16h180l-20-16z" fill="${C.tin}"/>`)
   +risca(t,per-.25,.75,[[560,250],[566,196],[620,160],[690,170],[716,222],[690,270],[648,298],[640,346]],{cor:C.ver,esp:20,s:8})+risca(t,per+.5,.12,[[640,392],[643,397],[640,400]],{cor:C.ver,esp:26,s:9}))
   +bota(t,{x:0,y:0,w:1280,h:10,t0:s.c+.3,de:'baixo',dur:.5,sd:6},()=>`<g transform="translate(0 ${n1(lim((t-s.c)/9)*26)})">${O.costas(330,520,'#8a5535','#1d120c',{c:'cacho',b:C.am},1.06)}${O.costas(640,556,'#e6b08a','#8a5a2b',{c:'coque',b:C.ros},.82)}${O.costas(930,516,'#c98e64','#3a2a20',{c:'curto',b:C.ceu},1.1)}<path d="${corta(1130,190,90,3)}" transform="translate(74 596)" fill="#071315" opacity=".25"/><path d="${corta(1130,190,90,3)}" transform="translate(70 588)" fill="${C.tom}" stroke="${C.pap}" stroke-width="5"/></g>`)
   +poeTira(t,per-.32,a,82,416,60,-4,'esq')+poeTira(t,per+.04,b,82,820,84,3,'dir')},
// 2. os três suspeitos
(t,s)=>{const[ti,tit,qs]=s.d,sus=[s.q('ouvir')-.05,s.q('três')-.05,s.q('suspeitos')-.1],op=[2,4,6],per=[1,3,5];let v=-1;for(const i of[0,1,2])if(t>=s.f(op[i])-.05)v=i;const troca=v>=0&&v<2&&t>=s.f(per[v+1])-.1;
  const X=[92,484,876],des=[
   ()=>`<g transform="translate(74 56)">${[[0,0,C.ceu],[96,0,C.am],[0,96,C.fol],[96,96,C.tom]].map(([x,y,k],i)=>em(x,y,peca(corta(80,80,i+30,1.6),k,i===3?`<path d="M44 0L30 30L52 44L36 80" stroke="${C.pap}" stroke-width="6" fill="none"/>`:`<path d="M30 24L58 40L30 56Z" fill="${C.pap}"/>`,0))).join('')}</g>`,
   ()=>em(78,150,O.roteador(1,C.pet,C.ceu))+em(162,96,O.onda(3,C.ver,t,34,24,8)),
   ()=>em(42,66,O.tv(O.defeito(t,204,110)+`<rect width="204" height="110" fill="${C.tin}" opacity=".15"/>`,240,164,51))+`<path d="M120 236h84l14 18H106z" fill="${C.tin}"/>`];
  return voo(t,[640,330,1],[s.f(5)-.1,640,316,1.05,.9])(fundo(C.noi,lista(7,i=>`<path d="M-200 ${70+i*92}h1700" stroke="#23505a" stroke-width="${i%2?3:7}"/>${txt(190-i*10,18,62+i*92,22,{cor:'#3d707a'})}`)+pontos('#23505a',960,-40,22,16))
   +[0,1,2].map(i=>{const apaga=v>=0&&!troca&&v!==i,acha=v===i&&!troca;return bota(t,{x:X[i],y:176,w:312,h:360,g:[-2.4,1.2,-1][i],z:acha?1.06:1,t0:sus[i],de:'cima',dur:.45,sd:i+7},()=>peca(corta(312,360,i+80,2),C.mar,des[i]()+`<path d="${corta(276,60,i+84,2)}" transform="translate(18 284)" fill="${C.tin}"/>${txt(tit[i],156,325,36,{a:'middle',cor:C.pap})}`+(apaga?`<path d="${corta(312,360,i+80,2)}" fill="${C.noi}" opacity=".62"/>`:''),0)+fita(156,2,[-5,4,-3][i]))+(acha?risca(t,s.f(op[i])+.12,.7,laco(X[i]+156,360,200,212,i+3),{cor:C.am,esp:12,s:i+11}):'')}).join('')
   +(t<s.f(1)-.1?poeTira(t,s.c+.12,ti,84,640,30,-2,'esq'):''))
   +[0,1,2].map(i=>t>=s.f(per[i])-.12&&(i===2||t<s.f(per[i+1])-.12)?poeTira(t,s.f(per[i])-.12,qs[i],54,640,40,[-1.5,1.2,-1][i],i%2?'dir':'esq',{cor:[C.am,C.ceu,C.ros][i]}):'').join('')},
// 3. três fotos
(t,s)=>{const[a,b,leg,cod]=s.d,h=[s.q('tela')-.15,s.q('menu')-.15,s.q('etiqueta')-.15],X=[118,508,898];
  const den=[()=>`<rect width="226" height="206" fill="#24525c"/>${em(113,130,`<path d="M-46 90Q-40 20 0 14Q40 20 46 90Z" fill="${C.tom}"/><circle cy="-14" r="30" fill="#b87650"/>`)}`+O.defeito(t,226,206),()=>`<rect width="226" height="206" fill="#22313a"/>${s.d[4].map((n,i)=>`<text class="l" x="16" y="${44+i*46}" font-size="21" fill="${C.pap}">${n}</text><path d="M134 ${38+i*46}h74" stroke="#5b6d76" stroke-width="6" stroke-linecap="round"/><circle cx="${148+[26,44,52,14][i]}" cy="${38+i*46}" r="9" fill="${C.am}"/>`).join('')}`,()=>`<rect width="226" height="206" fill="${C.cin}"/><g transform="translate(24 30)"><path d="${corta(178,146,33,1.2)}" fill="${C.pap}"/>${txt(cod[0],14,36,24)}${txt(cod[1],14,72,34,{cor:C.ver})}${lista(22,i=>`<rect x="${n1(14+i*6.8)}" y="88" width="${i%3?2.5:4.5}" height="40" fill="${C.tin}"/>`)}</g>`];
  return voo(t,[640,336,1],[h[0],640,344,1.07,.9])(fundo(C.am,pontos('#e8ab00',-60,300,34,30,20,7)+`<path d="${corta(3000,240,72,3)}" transform="translate(-900 548)" fill="${C.pap}" opacity=".5"/>`)
   +[0,1,2].map(i=>t<h[i]?bota(t,{x:X[i],y:224,w:262,h:300,g:[4,-3,5][i],t0:s.c+.35+i*.16,de:'baixo',dur:.4,sd:i+12},()=>peca(corta(262,300,90+i*3,1.4),C.pap,`<path d="${corta(214,196,i+95,1)}" transform="translate(24 24)" fill="${C.mar}"/>`+mao(i+1,131,162,120,C.cin),0)):bota(t,{x:X[i],y:224,w:262,h:300,g:[-5,2.5,-3][i],t0:h[i],de:'perto',dur:.3,sd:i+12},()=>O.foto(den[i](),leg[i],90+i*3)+fita(131,2,[6,-4,5][i]))).join('')
   +[0,1,2].map(i=>risca(t,h[i]+.45,.4,laco(X[i]+[131,150,118][i],[330,362,318][i],[112,96,96][i],[80,30,46][i],i+21,1.15),{cor:C.ver,esp:8,s:i+31,mudo:i===1})).join(''))
   +poeTira(t,s.c+.1,a,70,470,46,-2.5,'esq',{cor:C.tin,tin:C.pap})+poeTira(t,s.q('três')-.1,b,56,1010,88,3,'dir',{cor:C.ver,tin:C.pap})},
// 4. a foto que desfaz
(t,s)=>{const[a,b,c1,c2,leg]=s.d,fo=s.q('Fotografe')+.55,bt=s.q('botão')-.1,mu=s.q('mude')-.1,so=s.q('só')-.1,q=suave(lim((doze(t)-mu-.2)/.5)),fl=t>=fo?lim(1-(doze(t)-fo)/.28):0,vals=[.45,.8,.9-.62*q,.35],V0=[.45,.8,.9,.35];ev(fo,'clique',.12);
  return voo(t,[640,330,1.03],[mu+.1,652,336,1.1,.9])(fundo(C.ceu,pontos('#fff',700,-60,34,26,20,7)+`<path d="${corta(3000,560,73,3)}" transform="translate(-900 510)" fill="#7fb0b9"/>`)
   +bota(t,{x:96,y:150,w:560,h:372,g:-1.5,t0:s.c+.05,de:'esq',dur:.4,sd:20},()=>O.tv(em(38,0,O.menuTV(vals,t>mu?2:-1,430),0,.84),560,372,52,'#10222a'))
   +bota(t,{x:540,y:250,w:300,h:420,g:7,t0:s.c+.3,de:'baixo',dur:.45,t1:bt-.1,para:'baixo',sd:21},()=>peca(corta(188,330,45,1.6),C.tin,`<g transform="translate(12 16)"><path d="${corta(164,270,46,1)}" fill="#22313a"/><g transform="translate(6 74) scale(.355)">${O.menuTV(V0,-1,430)}</g></g><circle cx="94" cy="308" r="13" fill="${C.pap}"/>`)+`<g fill="#b87650" stroke="${C.pap}" stroke-width="4"><path d="M176 150q42-6 44 14t-40 20zM176 192q46-6 48 14t-44 20zM176 236q42-6 44 14t-40 18zM2 210q-36-40-22-54t40 34z"/><path d="M30 326L168 326L196 520L40 520Z" /></g>`)
   +(t>=bt?bota(t,{x:806,y:190,w:262,h:300,g:4,t0:bt,de:'dir',dur:.4,sd:22},()=>O.foto(em(6,14,O.menuTV(V0,-1,430),0,.5),leg,96)+fita(131,2,-6))+seta(t,bt+.6,[1090,560],[1010,585],[962,512],{cor:C.ver,esp:12,s:41}):'')
   +risca(t,mu+.75,.6,laco(336,342,198,34,44,1.25),{cor:C.ver,esp:11,s:45}))
   +(fl?`<rect width="1280" height="720" fill="#fff" opacity="${n1(fl*9)/10}"/>`:'')
   +(t<bt?poeTira(t,s.q('Fotografe')-.05,a,58,640,36,-1.6,'esq'):t<mu?poeTira(t,bt,b,58,640,36,1.4,'dir',{cor:C.pap}):poeTira(t,mu,c1,62,440,36,-2,'esq')+poeTira(t,so-.25,c2,62,960,34,3,'dir',{cor:C.ver,tin:C.pap}))},
// 5. a casa e o roteador
(t,s)=>{const[a,b,c,d]=s.d,on=s.q('mora')-.2,ch=s.q('chão')-.1,al=s.q('alto')-.05,q=suave(lim((doze(t)-al)/.6)),x=214+q*204,y=454-q*174-Math.sin(q*3.14)*60,bom=t>al+.62;
  const quarto=(x,y,w,h,k,sd)=>`<path d="${corta(w,h,sd,1.4)}" transform="translate(${x} ${y})" fill="${k}"/>`;
  return voo(t,[620,330,1],[al-.1,640,322,1.1,.9])(fundo('#e9c46a',pontos('#dfb044',-80,-80,40,22,20,8)+`<path d="${corta(3000,520,74,3)}" transform="translate(-900 560)" fill="${C.fol}"/>`)
   +bota(t,{x:150,y:60,w:980,h:520,t0:s.c+.05,de:'baixo',dur:.45,sd:23},()=>peca('M-20 178L488-34L1000 178L980 196L980 520L0 520L0 196Z',C.pap,`<path d="M-20 178L488-34L1000 178L964 186L488 0L16 186Z" fill="${C.tom}"/>`+quarto(22,196,300,146,C.ros,31)+quarto(338,196,304,146,C.ceu,32)+quarto(658,196,300,146,C.mar,33)+quarto(22,358,300,146,C.mar,34)+quarto(338,358,304,146,C.ros,35)+quarto(658,358,300,146,C.ceu,36)
     +em(700,392,O.tv(bom?`<rect width="164" height="72" fill="${C.am}"/>${mao('♪',50,56,54,C.ver)}${mao('♥',112,54,46,C.ver)}`:O.defeito(t,164,72)+em(82,36,O.gira(t),0,.6),200,124,53))+em(392,330,peca(corta(196,16,37,1.2),C.mae,'',0))
     +`<path d="M60 340v-60h70v60M70 280v-26h50v26" fill="${C.pet}"/>`+em(748,250,`<path d="M0 90V30Q0 6 30 6H130Q160 6 160 30V90Z" fill="${C.pet}"/><path d="M-6 90V52H166V90Z" fill="${C.noi}"/>`)))
   +(bom?`<clipPath id="casa"><path d="M130 238L638 26L1150 238L1130 256L1130 564L150 564Z"/></clipPath><g clip-path="url(#casa)">${[0,1,2,3,4].map(i=>{const k=((doze(t)-al)*.42+i/5)%1;return`<circle cx="640" cy="340" r="${(40+k*520).toFixed(0)}" fill="none" stroke="${C.ver}" stroke-width="${(12-k*7).toFixed(1)}" stroke-dasharray="${(34+k*40).toFixed(0)} 14" opacity="${((1-k)*.85).toFixed(2)}"/>`}).join('')}</g>`:'')
   +bota(t,{x:150+x-8,y:60+y,w:170,h:50,t0:on,de:'cima',dur:.34,sd:5},()=>em(85,-54,bom?'':O.onda(2,'#8d6f6a',t,38,24,9))+O.roteador(1,C.tin))
   +(t>=ch&&t<al?xis(t,ch+.2,441,456,32,{esp:13,s:51}):'')
   +seta(t,al+.1,[424,446],[452,352],[540,350],{cor:C.ver,esp:12,s:53}))
   +(t<on?poeTira(t,s.c+.12,a,66,640,26,-1.6,'esq'):t<al?(t<ch?poeTira(t,on,b,62,640,26,1.4,'dir',{cor:C.pap}):poeTira(t,ch,c,62,640,26,-1.4,'esq',{cor:C.tin,tin:C.pap})):poeTira(t,al,d,58,640,26,1,'dir'))},
// 6. três frases e o convite
(t,s)=>{const f=s.f,su=s.q('coisa')-.05,va=f(3)-.1,E=[[C.am,C.tin,-3,150],[C.pap,C.tin,2,262],[C.tin,C.pap,-1.5,374]];
  const ic=[`<circle cx="42" cy="40" r="27" fill="${C.ceu}" stroke="${C.tin}" stroke-width="10"/><path d="M62 62L90 92" stroke="${C.tin}" stroke-width="15" stroke-linecap="round"/>`,`<path d="${corta(100,66,38,1.5)}" transform="translate(0 20)" fill="${C.tin}"/><path d="M30 20l8-14h26l8 14z" fill="${C.tin}"/><circle cx="50" cy="52" r="21" fill="${C.ceu}" stroke="${C.pap}" stroke-width="6"/>`,`<path d="M4 30h92M4 70h92" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/><circle cx="66" cy="30" r="15" fill="${C.ver}"/><circle cx="26" cy="70" r="12" fill="${C.cin}"/>`];
  const lado=t>=va?-suave(lim((doze(t)-va)/.4))*118:0;
  return voo(t,[640,330,1],[su-.1,640,326,1.05,.9])(fundo(C.tom,pontos('#c23a22',-80,-60,44,32,20,8))
   +`<g transform="translate(${n1(lado)} 0)">`+E.map(([k,n,g,y],i)=>{const r=tira(s.d[i],78,k,n,i+61);return bota(t,{x:676-r.w/2,y,w:r.w,h:r.h,g,t0:f(i)-.08,de:'perto',dur:.3,sd:i+31},r.s)+bota(t,{x:676-r.w/2-142,y:y-2,w:110,h:110,g:-g*2,t0:f(i)+.02,de:i%2?'dir':'esq',dur:.36,sd:i+35,mudo:1},()=>em(50,50,peca(roda(60,i+44),C.mar,'',0))+em(12,10,ic[i],0,.78))}).join('')
   +risca(t,su,.45,[[640,486],[760,478],[880,482],[1010,474]],{cor:C.am,esp:13,s:61})+risca(t,su+.4,.35,[[1006,488],[880,496],[760,494]],{cor:C.am,esp:9,s:62,mudo:1})+'</g>'
   +bota(t,{x:920,y:176,w:240,h:240,g:3,t0:va+.1,de:'dir',dur:.45,sd:40},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,1.9)+em(26,284,tira(s.d[3],38,C.am,C.tin,66).s,-3)))}];
CENAS['tv-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir'};
CENAS['tv-teoria'].capa={cena:0,t:s=>s.q('TV')+.35};
