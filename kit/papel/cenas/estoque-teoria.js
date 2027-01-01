// Falta o que vende e sobra o que ninguém procura: a conta do ponto de pedido, a curva ABC e a contagem sem ver o saldo.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 garrafa=(cor=C.ceu)=>recorta(`<path d="M34 0H66V22H34Z" fill="${C.tom}"/><path d="M28 24H72Q100 40 100 74V170Q100 184 86 184H14Q0 184 0 170V74Q0 40 28 24Z" fill="${cor}"/>`)+`<path d="M8 86H92V140H8Z" fill="${C.pap}"/>`,
 prat=(y,w=1220)=>recorta(`<path d="M0 0H${w}V26H0Z" fill="${C.mad}"/>`)+`<path d="M0 5H${w}" stroke="#fff" stroke-opacity=".25" stroke-width="5"/>`;
CENAS['estoque-teoria']=[
// 1. o buraco e o pó
(t,s)=>{const[fa,so,qd]=s.d,a=s.q('falta')-.4,b=s.q('sobra')-.4,c=s.q('hora')-.5,X=[90,206,322,438];
  return voo(t,[420,344,1.090],[b-.1,640,344,1.040,.8])(claro()+O.madeira(604)
   +em(30,430,prat(0))+`<path d="M60 456V604M1220 456V604" stroke="${C.mad}" stroke-width="24"/>`
   +X.map((x,i)=>{const k=i<3?lim((t-(a-.5+i*.32))/.5):0;return k<1?em(x,mist(250,-240,suave(k)),bota(t,{x:0,y:0,w:100,h:184,t0:s.c+.02+i*.07,de:'baixo',dur:.28,sd:i+3,mudo:i%2},()=>garrafa())):''}).join('')
   +(t>a?[0,1,2].map(i=>t>a+.2+i*.32?`<path d="M${X[i]+4} 262H${X[i]+96}V426H${X[i]+4}Z" fill="none" stroke="${C.ver}" stroke-width="5" stroke-dasharray="16 11" stroke-dashoffset="${n1(-t*20)}"/>`:'').join('')+poeTira(t,a+.2,fa,64,270,120,-3,'cima',{cor:C.ver,tin:C.am}):'')
   +[0,1,2,3,4].map(i=>em(720+(i%3)*150+(i>2?75:0),i>2?202:318,bota(t,{x:0,y:0,w:150,h:130,t0:s.c+.25+i*.07,de:'dir',dur:.3,sd:i+5,mudo:i%2},()=>e2(O.caixa('',C.mad,20,C.mae),.960)))).join('')
   +(t>b?em(1070,196,O.teia(110))+[0,1,2,3,4,5].map(i=>`<circle cx="${740+i*82+Math.sin(t+i)*9}" cy="${n1(300-((t*18+i*29)%110))}" r="${5+i%3*2}" fill="#fff" opacity=".65"/>`).join('')+poeTira(t,b,so,64,930,108,2,'cima',{cor:C.cin,tin:C.tin}):'')
   +(t>c?poeTira(t,c,qd,60,640,496,-1.500,'perto',{cor:C.am}):''))},
// 2. a conta em peças
(t,s)=>{const[sd,de,re,pp]=s.d,h=[s.q('sai')-.4,s.q('dias')-.4,s.q('reserva')-.5],p=s.q('ponto')-.4,c=s.q('compre')-.5,X=[50,450,850],F=['x','+'];
  return voo(t,[420,344,1.080],[h[2]-.2,640,344,1.035,.9])(areia()+O.madeira(604)
   +X.map((x,i)=>em(x,96,bota(t,{x:0,y:0,w:360,h:290,g:[-1.500,1,-1][i],t0:s.c+.04+i*.12,de:'cima',dur:.3,sd:i+4},()=>peca(corta(352,282,i+6,2),t>h[i]?[C.ceu,C.am,'#c9dcb4'][i]:C.pap,t>h[i]?txt([sd,de,re][i],176,250,42,{a:'middle'})+(i===0?em(126,24,garrafa(C.pap))+`<path d="M244 120H316M296 98L318 120L296 142" stroke="${C.ver}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:i===1?em(106,26,e2(O.calendario(String(Math.min(10,Math.max(1,Math.floor((t-h[1])*7)))),C.ver,80),1.160)):em(100,42,e2(O.caixa('',C.tom,26),1.060))):txt('?',176,184,150,{a:'middle',cor:C.cin}))))).join('')
   +F.map((f,i)=>t>h[i+1]-.1?em(430+i*400,240,bota(t,{x:-46,y:-46,w:92,h:92,t0:h[i+1]-.1,de:'perto',dur:.22,sd:i+2},()=>em(46,46,peca(roda(42,3),C.tin,txt(f,0,20,64,{a:'middle',cor:C.am}))))):'').join('')
   +(t>p?poeTira(t,p,pp,76,620,440,-2,'baixo',{cor:C.tom,tin:C.pap}):'')+(t>c?em(930,mist(440,424,volta(lim((t-c)/.4))),bota(t,{x:0,y:0,w:240,h:140,t0:c,de:'perto',dur:.24,sd:6},()=>em(0,0,e2(O.botao('compre',C.fol,t>c+.5?1:0,C.pap,44),1.100)))):''))},
// 3. o gráfico do detergente
(t,s)=>{const[pd,dd,rv,cc]=s.d,a=s.q('doze')-.4,b=s.q('dez')-.4,c=s.q('quarenta')-.4,d=s.q('vezes')-.3,e=s.q('compre')-.4,f=s.q('acabar')-.5,X=v=>170+v*52,Y=v=>520-v*1.560,q=lim((t-a)/Math.max(1,e-a))*8.400,sal=260-q*12;
  return voo(t,[520,344,1.070],[d,640,344,1.035,.9])(claro()+O.madeira(604)
   +em(60,70,bota(t,{x:0,y:0,w:900,h:520,t0:s.c+.02,de:'esq',dur:.32,sd:4},()=>peca(corta(890,510,6,2),C.pap,`<path d="M100 30V450H870" fill="none" stroke="${C.tin}" stroke-width="7"/>`+lista(5,i=>`<path d="M100 ${450-i*94}H860" stroke="${C.cin}" stroke-opacity=".5" stroke-width="3"/>`))))
   +(t>c?`<path d="M166 ${Y(40)}H${n1(mist(166,920,lim((t-c)/.5)))}" stroke="${C.cin}" stroke-width="7" stroke-dasharray="18 12"/>`+poeTira(t,c+.2,rv,38,350,Y(40)+4,-1,'esq',{cor:'#c9dcb4'}):'')
   +(t>a?`<path d="M170 ${n1(Y(260))}L${n1(X(q))} ${n1(Y(sal))}" stroke="${C.azu}" stroke-width="15" stroke-linecap="round" fill="none"/>`+em(X(q)-26,Y(sal)-84,e2(garrafa(),.460)):'')+(t>a?poeTira(t,a,pd,42,720,104,-2,'cima',{cor:C.ceu}):'')
   +(t>b?[0,1,2,3,4,5,6,7,8,9].map(i=>t>b+i*.05?em(1000+(i%5)*48,110+(i/5|0)*52,`<path d="M0 0H42V46H0Z" fill="${C.pap}" stroke="${C.tin}" stroke-width="3"/><path d="M0 0H42V12H0Z" fill="${C.ver}"/>`):'').join('')+poeTira(t,b+.2,dd,46,1120,216,2,'dir',{cor:C.am}):'')
   +(t>d?em(980,292,bota(t,{x:0,y:0,w:280,h:150,g:-2,t0:d,de:'dir',dur:.28,sd:5},()=>peca(corta(270,140,7,2),C.tin,txt('12 x 10 + 40',135,56,40,{a:'middle',cor:C.pap})+(t>e-.5?txt('= 160',135,112,56,{a:'middle',cor:C.am}):'')))):'')
   +(t>e?`<path d="M166 ${n1(Y(160))}H${n1(mist(166,950,lim((t-e)/.5)))}" stroke="${C.ver}" stroke-width="10"/>`+poeTira(t,e+.3,cc,46,370,Y(160)+10,-1.500,'esq',{cor:C.ver,tin:C.pap}):'')
   +(t>f?em(1030,452,bota(t,{x:0,y:0,w:180,h:150,t0:f,de:'baixo',dur:.26,sd:6},()=>`<path d="M10 20H106V146H10Z" fill="none" stroke="${C.tin}" stroke-width="6" stroke-dasharray="14 10"/>`+txt('0',58,112,80,{a:'middle',cor:C.cin})))+xis(t,f+.3,1088,532,56,{esp:18}):''))},
// 4. a pirâmide ABC
(t,s)=>{const L=s.d,a=s.q('grupo')-.5,b=s.q('B',0)-.5,c=s.q('C',0)-.5,w=s.q('conte')-.4,G=[[C.tom,C.pap],[C.am,C.tin],[C.ceu,C.tin]],h=[a,b,c];
  return voo(t,[440,344,1.070],[c-.2,640,344,1.035,.9])(rosa()+O.madeira(604)
   +em(70,90,bota(t,{x:0,y:0,w:560,h:510,t0:s.c+.03,de:'baixo',dur:.34,sd:4},()=>[[280,0,172,148],[172,156,388,304],[64,312,496,460]].map(([x0,y0,x1,y1],i)=>{const k=i===0?`M280 0L388 148H172Z`:i===1?`M168 156H392L496 304H64Z`:`M60 312H500L556 500H4Z`;return recorta(`<path d="${k}" fill="${t>h[i]?G[i][0]:C.pap}"/>`)+txt('ABC'[i],280,[122,258,442][i],[72,92,120][i],{a:'middle',cor:t>h[i]?G[i][1]:C.cin})}).join('')))
   +h.map((x,i)=>t>x?[0,1,2,3,4,5,6,7,8,9,10,11].slice(0,[2,5,12][i]).map(j=>em(700+j*([56,50,44][i]),[120,284,448][i],bota(t,{x:0,y:0,w:44,h:44,t0:x+.2+j*.04,de:'perto',dur:.18,sd:j+2,mudo:j%4},()=>recorta(`<path d="M0 0H38V38H0Z" fill="${G[i][0]}"/>`)))).join('')+(t>(i===0?w:x+.4)?poeTira(t,i===0?w:x+.4,L[i].slice(3),48,[860,830,960][i],[172,336,500][i],[-1.500,1,-1][i],'dir',{cor:G[i][0],tin:G[i][1]}):''):'').join('')
   +(t>a+.5?em(1030,84,bota(t,{x:0,y:0,w:150,h:90,t0:a+.5,de:'cima',dur:.24,sd:5},()=>em(0,70,e2(O.moedas(4),.900))+em(66,70,e2(O.moedas(3),.900)))):''))},
// 5. o número escondido
(t,s)=>{const[sl,es,ca]=s.d,a=s.q('saldo',0)-.5,b=s.q('esconda')-.4,c=s.q('diferença')-.5,d=s.q('causa')-.5;
  return voo(t,[440,344,1.080],[a-.3,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(60,110,bota(t,{x:0,y:0,w:470,h:480,g:-1.500,t0:s.c+.03,de:'esq',dur:.32,sd:4},()=>e2(O.ferramenta('prancheta',1),4.700)))
   +(t>a?em(150,250,bota(t,{x:0,y:0,w:300,h:120,t0:a,de:'perto',dur:.24,sd:3},()=>peca(corta(292,110,4,2),C.pap,txt(sl,146,74,54,{a:'middle',cor:C.azu})))):'')
   +em(900,262,bota(t,{x:0,y:0,w:280,h:340,t0:s.c+.25,de:'dir',dur:.32,sd:6},()=>e2(O.gente({pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am,boca:t>b&&t<c?1:2,olha:-1}),1.120)))
   +(t>a+.5&&t<b+.3?poeTira(t,a+.5,'128, né?',52,1020,150,3,'perto',{cor:C.pap,t1:b,para:'cima'}):'')
   +(t>b?em(140,236,bota(t,{x:0,y:0,w:330,h:150,g:3,t0:b,de:'cima',dur:.28,sd:5},()=>peca(corta(320,140,8,3),C.am,txt('conte primeiro',160,84,44,{a:'middle'}))))+poeTira(t,b+.3,es,48,690,128,-2,'perto',{cor:C.tom,tin:C.pap,t1:d,para:'cima'}):'')
   +(t>c?lista(7,i=>t>c+i*.08?em(600+i*42,470,`<path d="M0 0V84" stroke="${i<5?C.tin:C.ver}" stroke-width="11" stroke-linecap="round"/>`):'')+risca(t,c+.4,.3,[[586,540],[700,486],[790,478]],{cor:C.tin,esp:11}):'')
   +(t>d?em(560+Math.sin(t*4)*12,268,O.lupa(78,txt('?',0,30,90,{a:'middle',cor:C.ver}),'et'))+poeTira(t,d+.2,ca,54,900,110,2,'cima',{cor:C.fol,tin:C.pap}):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('curva')-.35,s.q('contagem')-.4],v=s.q('depósito')-.7;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[330,300,410][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?[0,1,2,3,4,5].map(i=>em(436+(i%3)*104,i>2?424:510,bota(t,{x:0,y:0,w:100,h:88,t0:v+i*.08,de:'cima',dur:.22,sd:i+3,mudo:i%2},()=>e2(O.caixa('',[C.tom,C.ceu,C.am,C.fol,C.mad,C.ros][i],20),.640)))).join(''):''))}];
CENAS['estoque-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['estoque-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(604)+em(30,520,prat(0))+`<path d="M104 336H196V512H104ZM224 336H316V512H224Z" fill="none" stroke="${C.ver}" stroke-width="6" stroke-dasharray="16 11"/>`+em(344,334,garrafa())+em(780,404,e2(O.caixa('',C.mad,20,C.mae),.960))+em(930,404,e2(O.caixa('',C.mad,20,C.mae),.960))+em(1080,404,e2(O.caixa('',C.mad,20,C.mae),.960))+em(1000,290,e2(O.caixa('',C.mad,20,C.mae),.960)),x:()=>em(150,36,tira('Quando',130,C.am,C.tin,4).s,-2)+em(470,160,tira('comprar?',130,C.tom,C.pap,6).s,1.500)};}
