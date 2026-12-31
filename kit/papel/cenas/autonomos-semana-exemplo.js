// Cinco manhãs com o Vigia: um placar de cinco folhas enche um dia por vez, até a conta da sexta-feira.
{const D=['Seg','Ter','Qua','Qui','Sex'],N=[[8,4],[9,4],[9,2],[10,3],[10,2]],K=[C.fol,C.tom,C.ver,C.fol,C.fol];
// placar da semana, no alto à direita. k = dia de hoje
const placar=(t,k,t0)=>D.map((d,i)=>{const hoje=i===k,ja=i<k||(hoje&&t>t0);return em(830+i*84,18,`<path d="${corta(78,84,i+61,1.200)}" fill="${hoje?C.am:ja?C.pap:'#ffffff30'}"/>`+txt(d,39,32,27,{a:'middle',cor:ja||hoje?C.tin:C.pap})+(ja?`<circle cx="39" cy="57" r="13" fill="${K[i]}"/>`:''),hoje?-2:0)}).join('');
// fila de pedidos lidos. l = [código, marcado]
const fila=(t,t0,n,ap,{y=230,passo=.07,x0=70}={})=>lista(n,i=>{const c=i%5,r=Math.floor(i/5),a=ap.includes(i);return bota(t,{x:x0+c*138,y:y+r*142,w:126,h:126,g:(i*17)%7-3,t0:t0+i*passo,de:'baixo',dur:.28,sd:i+3,mudo:i%2},()=>`<path d="${corta(124,122,i%8+3,1.500)}" fill="${C.pap}"/><path d="M18 34H104M18 56H88M18 78H98" stroke="${C.cin}" stroke-width="8" stroke-linecap="round"/>`)});
const selo=(t,t0,i,cor,{y=230,x0=70}={})=>t>t0?em(x0+(i%5)*138+62,y+Math.floor(i/5)*142+62,`<path d="${corta(124,122,i%8+3,1.500)}" transform="translate(-62 -62)" fill="${cor}"/><path d="M-44-28H42M-44-6H26M-44 16H36" stroke="#0003" stroke-width="8" stroke-linecap="round"/>`,(i*17)%7-3,1+.18*(1-lim((t-t0)/.2))):'';
const RE=(t,boca,olha=-1)=>em(0,0,O.gente({...GIRASSOL.renata,boca,olha,pisca:pisca(t)}),0,1.040);
CENAS['autonomos-semana-exemplo']=[
// 1. segunda
(t,s)=>{const[a,b,c,d]=s.d,le=s.q('leu')-.2,ap=s.q('apontou')-.1,re=s.f(2)-.1,ce=s.q('certos')-.3,A=[0,1,3,6];
  return voo(t,[620,320,1.02],[le,560,336,1.080,.9],[re,680,330,1.020,.8])(fundo(C.mar,pontos('#e4d8bf',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 540)" fill="${C.fol}"/>`)
   +fila(t,le,8,A)+A.map((i,k)=>selo(t,ap+.15+k*.15,i,C.am)+(t>ce-.1+k*.14?certo(t,ce-.1+k*.14,70+(i%5)*138+92,230+Math.floor(i/5)*142+96,28,{esp:14,s:k+3,mudo:k%2}):'')).join('')
   +(t<re+.1?bota(t,{x:880,y:210,w:240,h:260,t0:s.c+.15,de:'dir',dur:.4,t1:re-.05,para:'dir',sd:4},()=>em(0,0,O.vigia(t,{olha:t>le?-1:0,dorme:t<s.c+.7}),0,1.180)):bota(t,{x:850,y:226,w:260,h:300,t0:re,de:'dir',dur:.4,sd:5},()=>RE(t,t>ce?1:0)+em(-40,300,`<path d="M0 0H330V90H0Z" fill="${C.fol}"/>`))))
   +placar(t,0,ce)+poeTira(t,s.c+.1,a,76,240,26,-2,'esq',{cor:C.am})+(t>le?poeTira(t,le+.1,b,50,170,132,1,'esq',{cor:C.pap}):'')+(t>ap?poeTira(t,ap+.1,c,50,430,136,-2,'esq',{cor:C.tin,tin:C.am}):'')},
// 2. terça: o pagamento chegou depois
(t,s)=>{const[a,b,c,d,e]=s.d,er=s.q('errado')-.2,pa=s.f(1)-.1,vi=s.q('oito')-.3,al=s.q('alarme')-.35,x=mist(230,1010,suave(lim((doze(t)-pa-.2)/Math.max(.6,vi-pa))));
  return voo(t,[640,320,1.02],[pa,620,340,1.040,.8],[vi,690,340,1.040,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +(t<pa+.1?[0,1,2,3].map(i=>bota(t,{x:90+i*200,y:210,w:176,h:180,g:[-3,2,-2,3][i],t0:s.c+.2+i*.12,de:'cima',dur:.32,t1:i===3?1e9:pa-.02,para:'cima',sd:i+4},()=>peca(corta(172,172,i+12,1.800),C.pap,em(20,14,O.ferramenta('campainha',.78))+txt(['P-281','P-282','P-287','P-284'][i],86,150,42,{a:'middle'})))+(t>er-.3?i===3?xis(t,er,776,300,64,{esp:20,s:4}):certo(t,er-.3+i*.1,150+i*200,410,30,{esp:14,s:i+3,mudo:i>0,t1:pa}):'')).join(''):'')
   +(t>pa?risca(t,pa,.5,[[150,430],[640,426],[1130,430]],{cor:C.tin,esp:10,s:3})+em(150,300,O.vigia(t,{olha:-1}),0,.6)+[[210,b],[900,c]].map(([X,h],i)=>t>(i?vi:pa+.2)?recorta(`<circle cx="${X}" cy="430" r="20" fill="${i?C.fol:C.tom}"/>`)+poeTira(t,i?vi:pa+.2,h,58,X,466,[-2,2][i],'baixo',{cor:i?C.pap:C.tin,tin:i?C.tin:C.pap}):'').join('')
     +(t>vi-.1?bota(t,{x:810,y:190,w:200,h:190,t0:vi-.1,de:'cima',dur:.38,sd:6},()=>peca(corta(196,184,15,1.800),C.pap,txt('P-284',98,50,42,{a:'middle'})+em(38,148,O.moedas(4)))):''):''))
   +placar(t,1,al)+poeTira(t,s.c+.1,a,76,200,26,-2,'esq',{cor:C.tom,tin:C.pap})+(t>vi+.2&&t<al?poeTira(t,s.q('entrou')>vi?s.q('entrou'):vi+.25,d,60,560,180,-3,'esq',{cor:C.fol,tin:C.pap,t1:al-.05,para:'cima'}):'')+(t>al?bota(t,{x:330,y:180,w:430,h:110,g:-7,t0:al,de:'perto',dur:.28,sd:8},()=>O.marcaCarimbo(e,62,C.ver)):'')},
// 3. quarta: o esquecido
(t,s)=>{const[a,b,c,d,e]=s.d,se=s.q('Será')-.1,ol=s.q('olhou')-.2,ac=s.q('achou')-.2,ca=s.q('calado')-.2,es=s.q('esquecido')-.35,A=[0,6],T=[2,4,8],q=lim((t-ol)/1.500)*3;
  const i=Math.min(2,Math.floor(q)),X=k=>70+(T[k]%5)*138+62,Y=k=>230+Math.floor(T[k]/5)*142+62,m=suave(lim((q-i)*2.200)),px=i?mist(X(i-1),X(i),m):X(0),py=i?mist(Y(i-1),Y(i),m):Y(0);
  return voo(t,[620,320,1.02],[ol,480,350,1.080,.8],[ac,620,360,1.100,.8],[es,760,340,1.060,.8])(fundo(C.ros,pontos('#d79186',-60,-60,44,32,21,8))
   +fila(t,s.c+.2,9,A,{passo:.05})+A.map((n,k)=>selo(t,s.c+1+k*.2,n,C.am)).join('')
   +(t>ac?selo(t,ac,8,C.ver)+bota(t,{x:700,y:250,w:420,h:240,g:2,t0:ac+.1,de:'dir',dur:.4,sd:6},()=>peca(corta(400,230,9,2),C.pap,txt('P-289',36,78,64)+txt('Data',36,150,38,{f:'l'})+`<path d="${corta(210,66,7,1.200)}" transform="translate(140 106)" fill="${C.ros}"/>`+mao(d,245,152,46,C.ver)+(t>ca?txt('avisou? não',36,204,36,{f:'l'}):''))):'')
   +(t>ol&&t<ac+.6?em(px,py,O.lupa(74,`<circle r="74" fill="#fff" opacity=".16"/>`)):''))
   +placar(t,2,es)+poeTira(t,s.c+.1,a,76,220,26,-2,'esq',{cor:C.tin,tin:C.pap})+poeTira(t,s.c+.8,b,44,240,134,1,'esq',{cor:C.pap,t1:ol-.05,para:'esq'})+(t>ol?poeTira(t,ol+.05,c,44,300,134,-1.500,'esq',{cor:C.am}):'')+(t>es?bota(t,{x:720,y:476,w:380,h:110,g:-4,t0:es,de:'perto',dur:.28,sd:8},()=>O.marcaCarimbo(e,64,C.ver)):'')},
// 4. quinta: a regra nova
(t,s)=>{const[a,b,c,d]=s.d,rg=s.q('regra')-.2,sd=s.f(1)-.1,li=s.q('lista')-.3,dz=s.f(2)-.1,q=t>li?suave(lim((doze(t)-li)/.45)):0,e=(x,t0,g)=>x.slice(0,Math.ceil(lim((doze(t)-t0)/g)*x.length));
  return voo(t,[640,320,1.02],[rg,470,330,1.080,.8],[li,820,340,1.080,.8],[dz,640,330,1,.8])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,8))
   +(t<dz+.2?bota(t,{x:90,y:160,w:520,h:330,g:-1.500,t0:s.c+.15,de:'esq',dur:.42,t1:dz-.05,para:'esq',sd:4},()=>peca(corta(510,320,17,2.200),C.pap,`<path d="${corta(510,72,18,1.500)}" fill="${C.pet}"/>`+txt('Regra',30,52,44,{cor:C.am})+`<path d="M34 118H470M34 160H420" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`+(t>rg?`<path d="${corta(452,66,7,1.300)}" transform="translate(26 196)" fill="${C.am}"/>`+mao(e(c,sd,1.300),44,242,41,C.tin,0,'start'):''),0)):'')
   +(t<dz+.2?bota(t,{x:760,y:260,w:300,h:260,t0:s.c+.4,de:'dir',dur:.4,t1:dz-.05,para:'dir',sd:5},()=>em(0,20,O.pasta(C.ceu,txt('Não sei',120,122,52,{a:'middle'}),30),0,1.200)):'')
   +(t>sd&&q<1?em(mist(620,830,q),mist(170,200,q)-Math.sin(q*3.140)*70,bota(t,{x:0,y:0,w:170,h:140,t0:sd+.2,de:'cima',dur:.3,sd:6},()=>peca(corta(166,134,6,1.700),C.pap,txt('P-289',83,58,44,{a:'middle'})+`<path d="${corta(134,42,7,1)}" transform="translate(16 74)" fill="${C.ros}"/>`+mao('sem data',83,104,32,C.ver),0)),mist(-4,8,q)):'')
   +(t>dz?fila(t,dz,10,[0,4,7],{x0:300,passo:.05})+[0,4,7].map((n,k)=>selo(t,dz+.9+k*.15,n,C.am,{x0:300})).join('')+[2,9].map((n,k)=>selo(t,s.q('dúvidas')-.2+k*.15,n,C.ceu,{x0:300})+(t>s.q('dúvidas')-.2+k*.15?txt('?',300+(n%5)*138+62,230+Math.floor(n/5)*142+86,72,{a:'middle'}):'')).join('')+bota(t,{x:60,y:270,w:220,h:240,t0:dz+.1,de:'esq',dur:.36,sd:8},()=>em(0,0,O.vigia(t,{olha:1}),0,1)):''))
   +placar(t,3,dz+1)+poeTira(t,s.c+.1,a,76,220,26,-2,'esq',{cor:C.am})+(t>rg&&t<dz?poeTira(t,rg,b,56,530,40,2,'esq',{cor:C.tom,tin:C.pap,t1:dz-.05,para:'cima'}):'')+(t>dz?poeTira(t,dz+.3,d,50,640,146,-1.500,'esq',{cor:C.pap}):'')},
// 5. sexta: a conta
(t,s)=>{const[a,b,c,d,e,f]=s.d,L=[s.f(1)-.1,s.f(2)-.1],no=s.f(3)-.1,cont=s.q('catorze')-.2;
  return voo(t,[640,320,1],[L[0],620,330,1.040,.8],[L[1],620,330,1.050,.8],[no,640,330,1,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +[0,1].map(r=>t>L[r]?poeTira(t,L[r],[b,d][r],46,[250,280][r],146+r*190,-1.500,'esq',{cor:[C.am,C.ceu][r]})+lista(15,i=>{const h=L[r]+.25+i*.07,z=14===i;return t>h?em(94+i*58,266+r*190,`<circle r="${n1(25*Math.min(1,(t-h)/.12+.4))}" fill="${z?C.ver:r?C.ceu:C.am}"/>`+(z?`<path d="M-9-9L9 9M9-9L-9 9" stroke="${C.pap}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M-10 1l7 8 14-18" stroke="${C.tin}" stroke-width="7" fill="none" stroke-linecap="round"/>`)):''})+(t>L[r]+1.300?poeTira(t,L[r]+1.300,[c,e][r],58,1062,224+r*190,[2,-2][r],'dir',{cor:C.pap}):''):'').join('')
   +(t>no?bota(t,{x:440,y:200,w:400,h:230,g:-4,t0:no,de:'perto',dur:.32,sd:9},()=>peca(corta(390,220,9,2.200),C.tom,txt(f,195,158,140,{a:'middle',cor:C.pap}),0)):''))
   +placar(t,4,no)+poeTira(t,s.c+.1,a,64,300,26,-2,'esq',{cor:C.tom,tin:C.pap})},
// 6. ainda não
(t,s)=>{const[a,b,c,d]=s.d,ai=s.q('Ainda')-.15,fa=s.f(1)-.1,es=s.q('esquecido')-.3,p=t>es?-1*suave(lim((doze(t)-es)/.5)):0;
  return voo(t,[640,320,1.02],[ai,560,330,1.060,.7],[es,760,330,1.040,.8])(fundo(C.ceu,pontos('#8cc0c9',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 556)" fill="${C.mar}"/>`)
   +(t<es+.2?em(150,236,O.degraus([0],[1,1,1]),0,.98)+em(210,t>ai?244:mist(244,196,Math.abs(Math.sin(doze(t)*4)))-0,O.vigia(t,{olha:.8}),0,.92)+(t>ai?bota(t,{x:460,y:180,w:300,h:150,g:-6,t0:ai,de:'perto',dur:.26,t1:es,para:'cima',sd:4},()=>O.marcaCarimbo(b,66,C.ver)):''):'')
   +(t>fa&&t<es?lista(10,i=>em(800+(i%5)*76,150+Math.floor(i/5)*76,`<circle r="28" fill="${i<5?C.am:'#ffffff70'}"/>`+(i<5?`<path d="M-11 1l7 9 15-19" stroke="${C.tin}" stroke-width="7" fill="none" stroke-linecap="round"/>`:''))):'')
   +(t>es?bota(t,{x:360,y:140,w:560,h:420,t0:es-.05,de:'baixo',dur:.4,sd:6},()=>em(0,30,O.balanca(p,em(-46,-96,O.ferramenta('campainha',.92)),em(-60,-132,O.vigia(t,{dorme:1}),0,.6))))+poeTira(t,es+.3,'alarme falso',40,330,150,-3,'esq',{cor:C.am}):''))
   +(t<es?poeTira(t,s.c+.1,a,70,420,34,-2,'esq',{cor:C.tin,tin:C.pap,t1:es-.05,para:'cima'})+(t>fa?poeTira(t,fa+.1,c,60,960,260,2,'dir',{cor:C.tom,tin:C.pap,t1:es-.05,para:'dir'}):''):poeTira(t,es+.2,d,62,760,34,2,'dir',{cor:C.ver,tin:C.pap}))},
// 7. baixe e faça
(t,s)=>{const[a,b]=s.d,ba=s.q('baixar')-.3,la=s.f(1)-.1;
  return voo(t,[640,320,1.02],[la,680,330,1.040,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:120,w:560,h:380,g:-1.500,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>O.planilha([110,130,150,140],[['Dia','Lidos','Avisos','Certos'],['Seg','8','4','4'],['Ter','9','4','3'],['Qua','9','2','2'],['Qui','10','3','3'],['Sex','10','2','2']],{h:54,z:30,cab:1,pinta:(i,j)=>i===2&&j===3?C.ros:i===Math.floor((t-s.c)*2)%7?C.am:0}))
   +(t>ba?seta(t,ba,[400,506],[404,546],[400,590],{cor:C.am,esp:18,s:4}):'')
   +bota(t,{x:830,y:210,w:270,h:300,t0:la,de:'dir',dur:.4,sd:5},()=>em(0,0,O.vigia(t,{olha:-1}),0,1.300)))
   +poeTira(t,s.c+.2,a,62,420,24,-2,'esq',{cor:C.am})+(t>la?poeTira(t,la+.2,b,80,960,84,3,'perto',{cor:C.pap}):'')}];
CENAS['autonomos-semana-exemplo'].vira={1:'dir',2:'dir',3:'dir',4:'dir',5:'baixo',6:'esq'};
CENAS['autonomos-semana-exemplo'].capa={cena:4,t:s=>s.f(3)+.5};}
