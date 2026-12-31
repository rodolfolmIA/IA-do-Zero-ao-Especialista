// O botão vermelho: quatro jeitos de errar e seis passos, na ordem.
{const carta=(cor=C.pap,x='')=>recorta(`<path d="M0 0H150V100H0Z" fill="${cor}"/><path d="M0 0L75 58L150 0" stroke="${C.cin}" stroke-width="7" fill="none"/>`)+x;
const passo=(t,t0,s,cor=C.tom,tin=C.pap,o={})=>poeTira(t,t0,s,84,Math.max(300,44+tira(s,84,cor,tin).w/2),26,-2,'esq',{cor,tin,...o});
CENAS['autonomos-falha-teoria']=[
// 1. grande, vermelho, perto da mão
(t,s)=>{const[a,b,c,d]=s.d,ve=s.q('vermelho')-.25,gr=s.q('grande')-.25,pe=s.q('perto')-.2,na=s.f(1)-.1,pr=s.q('projeto')-.35;
  return voo(t,[640,316,1.02],[ve,800,330,1.160,.8],[pr,640,320,1,.6])(t<pr?O.painel()+O.madeira(520)
   +bota(t,{x:110,y:206,w:420,h:330,t0:s.c+.05,de:'esq',dur:.44,sd:3},()=>O.serra(t<pe+.6?t*420:420*(pe+.6)))
   +bota(t,{x:640,y:260,w:300,h:260,t0:ve,de:'cima',dur:.34,sd:5},()=>O.emergencia(t>pe+.55?1:0))
   +(t>pe?em(mist(1300,890,suave(lim((doze(t)-pe)/.45))),mist(260,250,suave(lim((doze(t)-pe)/.45))),O.dedo('#8a5535',C.am),0,1.050):'')
   :`<rect x="-200" y="-200" width="1700" height="1200" fill="#27508a"/>`+lista(30,i=>`<path d="M${-200+i*56} -200V1000M-200 ${-200+i*56}H1500" stroke="#ffffff22" stroke-width="2"/>`)
     +em(430,190,`<g fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"><path d="M10 200H410V330H10Z"/><path d="M110 150H310V200H110Z"/><path d="M50 60Q50 10 210 10Q370 10 370 60V120Q370 150 210 150Q50 150 50 120Z"/><path d="M50 -30H370M50 -44V-16M370 -44V-16M450 10V330M436 10H464M436 330H464" stroke-width="4"/></g>`)+risca(t,pr+.3,.8,laco(640,290,250,160,6,1.150),{cor:C.am,esp:9,s:4})+em(960,420,O.ferramenta('esquadro',1.300),-8)+em(200,120,O.ferramenta('trena',1.250),8))
   +(t<pr?(t>ve?poeTira(t,ve+.1,b,72,900,40,2,'dir',{cor:C.ver,tin:C.pap}):'')+(t>gr?poeTira(t,gr,a,72,500,46,-3,'esq',{cor:C.am}):'')+(t>pe?poeTira(t,pe+.1,c,60,960,150,-2,'dir',{cor:C.pap}):''):poeTira(t,pr+.1,d,96,640,40,-2,'perto',{cor:C.am}))},
// 2. os quatro jeitos
(t,s)=>{const[a,N]=s.d,h=[2,3,4,5].map(i=>s.f(i)-.12),k=h.filter(x=>t>=x).length-1;
  return voo(t,[640,320,1.02],[h[0]-.2,420,330,1.060,.8],[h[2],860,330,1.060,.8],[s.fim-1.200,640,320,1,.8])(fundo(C.noi,pontos('#23505a',-60,-60,44,32,21,8))
   +(t<h[0]+.1?bota(t,{x:500,y:190,w:280,h:300,t0:s.c+.05,de:'baixo',dur:.4,t1:h[0]-.1,para:'baixo',sd:3},()=>em(0,0,O.vigia(t,{alerta:t>s.q('errar')-.1}),0,1.350)):'')
   +N.map((n,i)=>bota(t,{x:40+i*306,y:140,w:284,h:400,g:[-1.500,1,-1,1.500][i],t0:h[i],de:i%2?'cima':'baixo',dur:.36,z:k===i?1.030:1,sd:i+5},()=>peca(corta(284,392,i+40,2),[C.mar,C.am,C.ceu,C.ros][i],[
      ()=>em(70,70,O.calendario('ontem',C.mad,38),-4,1.120)+em(150,214,O.lupa(38)),
      ()=>em(42,64,carta(),-6)+em(96,166,carta(),5)+(t>h[1]+.4?txt('2x',210,92,66,{a:'middle',cor:C.ver}):''),
      ()=>em(40,40,O.vigia(t,{dorme:1}),0,1.020)+(t>h[2]+.4?txt('z',226,70,52,{cor:C.pet})+txt('z',252,42,38,{cor:C.pet}):''),
      ()=>em(46,40,O.folha(192,238,{linhas:5,sd:7}))+(t>h[3]+.45?`<path d="${corta(196,58,7,1.200)}" transform="translate(44 176)" fill="${C.ver}"/>`+mao('envie tudo!',142,216,38,C.pap):'')][i]()+`<path d="${corta(284,74,i+46,1.400)}" transform="translate(0 318)" fill="${C.tin}"/>`+txt(n,142,368,i===3?33:40,{a:'middle',cor:C.am}),0))).join(''))
   +poeTira(t,s.c+.15,a,74,640,28,-2,'cima',{cor:C.tom,tin:C.pap})},
// 3. pause
(t,s)=>{const[a,b]=s.d,pa=s.q('pause')-.2,ex=s.q('espera')-.6,no=s.q('não')-.1,ap=t>pa?lim((t-pa)/.12):0,par=t>pa?doze(pa):doze(t);
  return voo(t,[640,316,1.02],[pa-.35,480,350,1.200,.5],[ex,680,330,1.020,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 540)" fill="${C.pet}"/>`)
   +bota(t,{x:300,y:270,w:300,h:260,t0:s.c+.05,de:'baixo',dur:.4,sd:3},()=>O.emergencia(ap))
   +em(mist(1100,420,suave(lim((doze(t)-pa+.42)/.4))),mist(120,238,suave(lim((doze(t)-pa+.42)/.4)))+(t>pa?22:0),O.dedo('#c98a5e',C.am),0,1)
   +bota(t,{x:800,y:270,w:240,h:260,t0:s.c+.2,de:'dir',dur:.4,sd:4},()=>em(0,0,O.vigia(t,{dorme:t>pa}),0,1.180))
   +lista(5,i=>{const q=((par-s.c)*.32+i*.2)%1;return em(1010+q*300,mist(380,60,q),carta(i%2?C.pap:C.am),-12+i*5,.7)})
   +(t>ex?poeTira(t,ex,b,54,860,150,2,'dir',{cor:C.pap}):''))
   +(t>pa?passo(t,pa+.1,a,C.am,C.tin):'')},
// 4. meça e avise
(t,s)=>{const[a,b,c,d]=s.d,qu=s.q('quem')-.2,vz=s.q('quantas')-.2,av=s.f(1)-.1,tr=s.q('Três')-.15,G=[{pele:'#e6b08a',cabelo:'#6b3f22',tipo:'topete',roupa:C.fol,barba:'#6b3f22'},{pele:'#8a5535',cabelo:'#1d120c',tipo:'tranca',roupa:C.ros,brinco:C.am},{pele:'#c98e64',cabelo:'#d8d2c6',tipo:'careca',roupa:C.ceu,oculos:1,rugas:1}];
  return voo(t,[640,320,1.02],[qu,640,340,1.060,.8],[av,640,320,1,.7])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +(t<av+.2?G.map((g,i)=>bota(t,{x:170+i*330,y:210,w:240,h:300,t0:Math.max(s.c+.1,qu-.2)+i*.14,de:'baixo',dur:.38,t1:av-.05,para:'baixo',sd:i+4},()=>em(0,0,O.gente({...g,pisca:pisca(t+i)}),0,1)+(t>vz+i*.18?em(196,-6,`<circle r="46" fill="${C.ver}"/>`+txt('2x',0,17,48,{a:'middle',cor:C.pap})):''))).join('')+bota(t,{x:120,y:520,w:1040,h:60,t0:s.q('meça')-.2,de:'esq',dur:.5,t1:av-.05,para:'esq',sd:8},()=>`<path d="${corta(1040,50,9,1.200)}" fill="${C.pap}"/>`+lista(34,i=>`<path d="M${18+i*30} 4v${i%5?16:28}" stroke="${C.tin}" stroke-width="4"/>`)):'')
   +(t>av?bota(t,{x:250,y:150,w:780,h:360,g:-1,t0:tr-.1,de:'baixo',dur:.38,sd:9},()=>em(0,0,O.recado(t,'Você',d,720,{z:62,n:Math.floor((t-tr)*8)}))):''))
   +(t<av?passo(t,s.q('meça')-.15,a,C.tom,C.pap,{t1:av-.05,para:'cima'})+(t>qu?poeTira(t,qu,b,46,860,46,2,'dir',{cor:C.pap,t1:av-.05,para:'dir'}):''):passo(t,av+.05,c,C.tin,C.am))},
// 5. a causa e o limite
(t,s)=>{const[a,b,c,d,e,f]=s.d,qm=s.q('mudou')-.2,ul=s.q('último')-.15,es=s.f(1)-.1,li=s.q('linha')-.2,ma=s.f(2)-.1,na=s.q('não',0)-.1,L=['Leia a lista','Compare com ontem',f,'Prepare o resumo'],folha=(q,falta,w=360)=>peca(corta(w,300,q+11,2),C.pap,L.map((x,i)=>i===2?(falta?`<path d="${corta(w-50,50,7,1.200)}" transform="translate(26 176)" fill="none" stroke="${C.ver}" stroke-width="5" stroke-dasharray="12 10"/>`+(t>li?mao(x.slice(0,Math.ceil(lim((doze(t)-li)/.9)*x.length)),40,212,37,C.ver,0,'start'):''):mao(x,40,212,37,C.fol,0,'start')):`<path d="M36 ${74+i*46}H${[240,290,0,220][i]}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`).join('')+`<path d="M36 256H230" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`);
  return voo(t,[640,320,1.02],[ul,500,330,1.050,.8],[es,800,330,1.070,.8],[ma,700,330,1.020,.8])(fundo(C.mar,pontos('#e4d8bf',-60,-60,44,32,21,8))
   +bota(t,{x:150,y:232,w:380,h:320,g:-1.500,t0:Math.max(s.c+.2,qm-.5),de:'esq',dur:.4,sd:4},()=>folha(1,0))+bota(t,{x:700,y:232,w:380,h:320,g:1.500,t0:Math.max(s.c+.4,qm-.3),de:'dir',dur:.4,sd:5},()=>folha(2,1))
   +(t>ul?poeTira(t,ul,b,44,330,176,-2,'baixo',{cor:C.fol,tin:C.pap}):'')+(t>qm?poeTira(t,qm+.1,c,46,900,176,2,'baixo',{cor:C.tin,tin:C.pap}):'')
   +(t>li&&t<ma?em(712+Math.ceil(lim((doze(t)-li)/.9)*14)*21,356,O.escreve(),0,.8):''))
   +(t<es?passo(t,s.q('causa')-.4,a,C.am,C.tin,{t1:es-.05,para:'cima'}):passo(t,es+.05,d,C.tom,C.pap))
   +(t>ma?poeTira(t,ma+.05,e,56,880,516,-2,'dir',{cor:C.pap})+(t>na?risca(t,Math.max(ma+.6,s.fim-1.500),.35,[[640,566],[880,540],[1120,556]],{cor:C.ver,esp:14,s:5}):''):'')},
// 6. volte um degrau
(t,s)=>{const[a,b,c]=s.d,en=s.q('ensaie')-.15,co=s.q('conte')-.15,P=[[420,299],[705,204]],q=suave(lim((doze(t)-s.q('degrau')+.35)/.5)),n=Math.floor(lim((doze(t)-co)/1.200)*10);
  return voo(t,[640,320,1.02],[en,560,330,1.060,.8],[co,640,350,1.030,.8])(fundo(C.ceu,pontos('#fff',-60,-60,40,28,20,7)+`<path d="${corta(3000,600,73,3)}" transform="translate(-900 566)" fill="#7fb0b9"/>`)
   +em(260,222,O.degraus([q>.5?0:1],[1,1,1]),0,.95)+em(mist(P[1][0],P[0][0],q)-90,mist(P[1][1],P[0][1],q)-Math.sin(q*3.140)*50-30,O.vigia(t),q>0&&q<1?-10:0,.72)
   +(t>en?bota(t,{x:70,y:220,w:180,h:140,g:-5,t0:en,de:'esq',dur:.34,sd:5},()=>carta(C.pap,em(52,46,O.tranca(0,C.am),0,.8))):'')
   +lista(10,i=>t>co-.2?em(330+i*66,566,`<circle r="24" fill="${i<n?C.am:'#5f929c'}"/>`+(i<n?`<path d="M-11 1l7 9 15-19" stroke="${C.tin}" stroke-width="7" fill="none" stroke-linecap="round"/>`:'')):''))
   +passo(t,s.c+.05,a,C.tom,C.pap)+(t>s.q('degrau')-.3?poeTira(t,s.q('degrau')-.3,b,54,860,34,2,'dir',{cor:C.pap}):'')+(t>co?poeTira(t,co,c,58,960,106,-3,'dir',{cor:C.am}):'')},
// 7. a lista ao lado do botão
(t,s)=>{const[N,b]=s.d,h=['Pausar','medir','avisar','achar','corrigir','ensaiar'].map(x=>s.q(x)-.12),la=s.q('lado')-.3;
  return voo(t,[560,306,1.020],[h[3],560,306,1.040,.8],[la,700,306,1,.9])(O.painel()
   +bota(t,{x:220,y:26,w:480,h:560,g:-1,t0:s.c+.02,de:'baixo',dur:.36,sd:3},()=>peca(corta(470,548,17,2.200),C.pap,N.map((n,i)=>t>h[i]?`<path d="${corta(400,72,i+21,1.500)}" transform="translate(36 ${26+i*84})" fill="${[C.tom,C.am,C.ceu,C.ros,C.mar,C.am][i]}"/>`+txt(`${i+1}. ${n}`,60,78+i*84,48):`<path d="M60 ${64+i*84}H380" stroke="${C.cin}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>`).join(''),0)+fita(180,4,-3))
   +bota(t,{x:820,y:260,w:320,h:290,t0:s.c+.4,de:'dir',dur:.4,sd:5},()=>O.emergencia(0)))
   +(t>la?poeTira(t,la,b,58,930,130,3,'dir',{cor:C.am}):'')}];
CENAS['autonomos-falha-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'dir',5:'esq',6:'baixo'};
CENAS['autonomos-falha-teoria'].capa={cena:2,t:s=>s.q('pause')+.15,x:()=>{const r=tira('E se ele errar?',88,C.am,C.tin,9);return em(84,30,r.s,-2)}};}
