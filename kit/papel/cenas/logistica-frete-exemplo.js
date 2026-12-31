// Rota Certa cobra menos, Expresso Jatobá atrasa menos. O custo do atraso troca as duas de lugar.
{const RC=C.tom,EJ=C.fol,letra=(s,cor)=>txt(s.split(' ')[0],212,84,64,{a:'middle',cor})+txt(s.split(' ')[1],212,152,64,{a:'middle',cor});
CENAS['logistica-frete-exemplo']=[
// 1. qual sai mais barata?
(t,s)=>{const[a,b,c,d,e]=s.d,h=[s.q('Rota')-.25,s.q('Expresso')-.25],qu=s.f(2)-.15,q=i=>suave(lim((doze(t)-s.c-.1-i*.18)/.8));
  return voo(t,[640,320,1.020],[h[0],440,320,1.120,.8],[h[1],840,330,1.120,.8],[qu,640,330,1,.7])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,14,20,7))+O.morros(400,'#8fae86',3)+O.pista(506,2600,0,-700)
   +em(mist(-700,70,q(0)),268,O.caminhao(q(0)*700,letra(a,RC),C.pap),0,.86)+`<g transform="translate(${n1(mist(1980,1210,q(1)))} 268) scale(-.86 .86)">${O.caminhao(q(1)*700,`<g transform="translate(424 0) scale(-1 1)">${letra(b,EJ)}</g>`,C.mar)}</g>`
   +(t>h[0]+.5?poeTira(t,s.q('cobra')-.2,c,54,330,186,-2,'perto',{cor:C.am}):'')+(t>h[1]+.5?poeTira(t,s.q('atrasa')-.2,d,54,950,186,2,'perto',{cor:C.am}):''))
   +(t>qu?poeTira(t,qu+.05,e,88,640,30,-2,'perto',{cor:C.tin,tin:C.am}):'')},
// 2. só o frete: ganha a mais barata na etiqueta
(t,s)=>{const[a,V,b]=s.d,so=s.f(1)-.15,ga=s.q('ganha')-.25,ca=s.q('Caso')-.15,ai=s.q('Ainda')-.2,H=[256,296],n=Math.max(0,Math.floor((doze(t)-s.c-.15)*26));
  return voo(t,[640,330,1.060],[so,640,325,1,.8])(O.quadriculado()
   +(t<so+.3?lista(40,i=>n>i?bota(t,{x:176+(i%10)*94,y:176+Math.floor(i/10)*88,w:80,h:70,t0:s.c+.15+i/26,de:'perto',dur:.16,t1:so-.05+(i%7)*.02,para:'baixo',sd:i+3,mudo:i%4},()=>em(0,0,O.caixa(),0,.52)):''):'')
   +(t>so?`<path d="M210 548H1070" stroke="${C.tin}" stroke-width="8" stroke-linecap="round"/>`+V.map((v,i)=>{const q=suave(lim((doze(t)-so-.2-i*.25)/.5)),h=Math.max(8,H[i]*q);return em(290+i*380,546-h,peca(corta(250,Math.round(h),i+11,1.800),[RC,EJ][i],q>.9?txt(['Rota Certa','Expresso Jatobá'][i],125,h-24,i?31:38,{a:'middle',cor:C.pap}):''))+(q>.7?txt(v,415+i*380,530-h,58,{a:'middle'}):'')}).join(''):'')
   +(t>ga&&t<ai?risca(t,ga+.1,.5,laco(415,268,150,56,3,1.200),{cor:C.ver,esp:12,s:4,t1:ai}):''))
   +(t<so?poeTira(t,s.c+.1,a,68,640,44,-1.500,'esq',{cor:C.am,t1:so-.05,para:'cima'}):'')+(t>s.q('dois')-.25&&t<ca+.1?poeTira(t,s.q('dois')-.2,b,64,640,34,-2,'perto',{cor:C.am,t1:ca,para:'cima'}):'')
   +(t>ca?bota(t,{x:380,y:60,w:520,h:130,g:-5,t0:ca,de:'perto',dur:.26,t1:ai+.5,para:'cima',sd:8},()=>O.marcaCarimbo('Caso encerrado?',62,C.ver)):'')+(t>ai+.45?poeTira(t,ai+.5,'Ainda não',96,640,40,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 3. quanto custa um atraso
(t,s)=>{const[a,L,b]=s.d,h=[s.q('Cento')-.15,s.q('Cento',1)-.15,s.q('Sessenta',1)-.15],to=s.q('Quatrocentos')-.25,H=[150,132,62],cor=[C.am,C.ros,C.ceu],ic=['caixa','etiqueta','interfone'];
  return voo(t,[640,320,1.020],[h[0],600,340,1.050,.8],[to,680,330,1.020,.7])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))
   +`<path d="M250 566H1030" stroke="${C.pap}" stroke-width="7" stroke-linecap="round"/>`
   +L.map(([n,v],i)=>{const base=H.slice(0,i).reduce((p,q)=>p+q,0);return t>h[i]?bota(t,{x:300,y:560-base-H[i],w:300,h:H[i],t0:h[i],de:'cima',dur:.34,sd:i+4},()=>peca(corta(300,H[i]-2,i+13,1.600),cor[i],txt('R$ '+v,150,H[i]/2+20,58,{a:'middle'})))+poeTira(t,h[i]+.15,n,46,810,560-base-H[i]/2-32,[-1.500,1,-1][i],'dir',{cor:C.pap}):''}).join('')
   +(t>to?risca(t,to-.05,.35,[[276,560],[246,540],[246,396],[222,390],[246,384],[246,236],[276,216]],{cor:C.am,esp:10,s:5}):''))
   +(t<to?poeTira(t,s.c+.1,a,70,640,34,-2,'esq',{cor:C.tom,tin:C.pap,t1:to-.05,para:'cima'}):poeTira(t,to,b+' por atraso',88,680,34,-2,'perto',{cor:C.tom,tin:C.pap}))},
// 4. oito atrasos, ou dois
(t,s)=>{const[a,b,c,d]=s.d,h=[s.q('Rota')-.2,s.q('Expresso')-.2],n8=s.q('oito')-.35,n2=s.q('duas')-.25,so=s.f(2)-.15,N=[8,2],T=[n8,n2];
  return voo(t,[640,320,1.040],[h[0],600,280,1.080,.7],[h[1],620,370,1.080,.7],[so,640,325,1,.6])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +(t<h[0]+.35?bota(t,{x:510,y:200,w:260,h:260,t0:s.c+.1,de:'baixo',dur:.38,t1:h[0]-.02,para:'cima',sd:3},()=>em(130,130,O.atraso(124))):'')
   +[0,1].map(i=>t>h[i]?bota(t,{x:70,y:150+i*212,w:1140,h:190,g:[-.5,.5][i],t0:h[i],de:['esq','dir'][i],dur:.36,sd:i+4},()=>peca(corta(1140,184,i+15,2),C.pap,em(20,34,O.caminhao(0,'',[C.pap,C.mar][i]),0,.32)+txt(['Rota Certa','Jatobá'][i],128,168,34,{a:'middle',cor:[RC,EJ][i]})+lista(8,k=>k<N[i]?(t>T[i]+k*.09?em(300+k*84,92,O.atraso(36,C.ver)):''):`<circle cx="${300+k*84}" cy="92" r="30" fill="none" stroke="${C.cin}" stroke-width="5" stroke-dasharray="9 9"/>`))+(t>T[i]+.3?bota(t,{x:990,y:22,w:130,h:140,t0:T[i]+.3,de:'perto',dur:.24,sd:i+6},()=>txt([b,c][i],65,116,136,{a:'middle',cor:C.ver})):'')):'').join(''))
   +poeTira(t,s.c+.15,a,64,440,28,-1.500,'esq',{cor:C.tin,tin:C.pap})+(t>so?poeTira(t,so+.05,d,72,980,22,2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 5. trocou de lugar
(t,s)=>{const[V,b]=s.d,h=[s.c+.05,s.q('quinze')-.3],vi=s.q('virou')-.25,F1=[230,266],A=[58,14.500],q=suave(lim((doze(t)-vi)/.6)),X=[mist(290,670,q),mist(670,290,q)],y0=560;
  return voo(t,[640,330,1.040],[h[1],680,330,1.060,.7],[vi,640,330,1,.7])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+`<path d="M210 562H1070" stroke="${C.pap}" stroke-width="8" stroke-linecap="round"/>`
   +[0,1].map(i=>{const k=suave(lim((doze(t)-h[i])/.4)),z=suave(lim((doze(t)-h[i]-.4)/.3)),f=Math.max(6,F1[i]*k),at=Math.max(4,A[i]*z),ar=-Math.sin(q*3.14)*[40,90][i];return em(X[i],ar,em(0,y0-f,peca(corta(250,Math.round(f),i+11,1.800),[RC,EJ][i],k>.9?txt(['Rota Certa','Expresso Jatobá'][i],125,f-22,i?31:38,{a:'middle',cor:C.pap}):''))+(z>0?em(0,y0-f-at,peca(corta(250,Math.round(at)+3,i+21,1.200),C.ver,at>40?txt('atrasos',125,at/2+14,38,{a:'middle',cor:C.pap}):'')):'')+(z>.9?txt(V[i],125,y0-f-at-20,60,{a:'middle',cor:i===1&&t>vi?C.am:C.pap}):''))}).join('')
   +(t>vi+.6?em(mist(0,415,1),0,poeTira(t,vi+.6,'1º',70,0,104,-6,'perto',{cor:C.am})):''))
   +(t>vi?poeTira(t,vi+.75,b,56,860,34,2,'dir',{cor:C.tom,tin:C.pap}):'')},
// 6. o ponto de empate
(t,s)=>{const[a,b,c,d]=s.d,se=s.f(1)-.1,tr=s.q('trezentos')-.3,vo=s.q('volta')-.3,x=t<se?640+Math.sin(doze(t)*1.800)*60:t<vo?mist(640,420,suave(lim((doze(t)-se)/1.400))):mist(420,330,suave(lim((doze(t)-vo)/.4))),g=(x-640)/320;
  return voo(t,[640,320,1.040],[se,600,325,1.040,.8],[vo,520,330,1.080,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +`<path d="${corta(3000,900,72,3)}" transform="translate(640 -300)" fill="${EJ}"/><path d="${corta(1700,900,73,3)}" transform="translate(-1050 -300)" fill="${RC}"/>`
   +em(110,240,O.caminhao(0,letra('Rota Certa',RC),C.pap),0,t>vo?.58:.5)+em(800,240,O.caminhao(0,letra('Expresso Jatobá',EJ),C.pap),0,.5)
   +em(180,470,peca(corta(920,44,8,1.600),C.pap,lista(19,i=>`<path d="M${30+i*48} 6v${i===9?32:i%3?14:22}" stroke="${C.tin}" stroke-width="${i===9?9:5}"/>`)))
   +`<path d="M640 140V470" stroke="${C.pap}" stroke-width="7" stroke-dasharray="16 14"/>`+em(x,524,recorta(`<path d="M0-62L30-14V26H-30V-14Z" fill="${C.am}"/>`)))
   +poeTira(t,s.q('ponto')-.25,a,58,640,22,-1.500,'esq',{cor:C.tin,tin:C.pap})+(t>tr?poeTira(t,tr,b,80,640,112,-2,'perto',{cor:C.am}):'')+(t>se+.6?poeTira(t,se+.7,c,44,250,400,-2,'esq',{cor:C.pap}):'')+(t>se+1?poeTira(t,se+1.100,d,44,1010,400,2,'dir',{cor:C.pap}):'')},
// 7. a conta aberta, e o seu número
(t,s)=>{const[a,b,c]=s.d,us=s.q('use')-.2,la=s.f(1)-.1,mu=s.q('mude')-.2,tk=s.q('trocarem')-.3,v=lim((doze(t)-mu)/1.800),L=['320 × 40','8 × 400','12.800 + 3.200'],q=suave(lim((doze(t)-tk)/.5));
  return t<la+.3?voo(t,[560,330,1.060],[us,680,330,1.040,.8])(O.cortica()
    +bota(t,{x:150,y:130,w:560,h:420,g:-1.500,t0:s.c+.05,de:'baixo',dur:.4,t1:la-.03,para:'esq',sd:3},()=>peca(corta(560,410,9,2),C.pap,L.map((x,i)=>t>s.c+.5+i*.4?mao(x,50,96+i*92,70,[C.tin,C.tin,C.azu][i],0,'start'):'').join('')+(t>s.c+1.900?`<path d="M44 300H516" stroke="${C.tin}" stroke-width="6"/>`+mao('16.000',50,376,84,C.ver,0,'start'):''),0)+fita(280,4,-3))
    +(t>us?bota(t,{x:800,y:230,w:320,h:230,g:4,t0:us,de:'dir',dur:.36,t1:la-.03,para:'dir',sd:5},()=>O.bilhete('o seu número',310,220,C.am,{z:72,sd:7})):''))
    +poeTira(t,s.c+.15,a,58,440,28,-1.500,'esq',{cor:C.tin,tin:C.pap,t1:la-.05,para:'cima'})
   :voo(t,[640,325,1.020],[tk,640,320,1.060,.7])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))
    +bota(t,{x:120,y:130,w:1040,h:440,t0:la+.05,de:'baixo',dur:.4,sd:6},()=>peca(corta(1040,430,10,2),C.pap,`<path d="M90 356H950" stroke="${C.cin}" stroke-width="20" stroke-linecap="round"/><path d="M90 356H${n1(90+v*600)}" stroke="${C.tom}" stroke-width="20" stroke-linecap="round"/>`+em(90+v*600,356,recorta(`<circle r="34" fill="${C.am}"/>`))+em(mist(80,560,q),mist(70,120,q),O.caminhao(0,letra('Rota Certa',RC),C.pap),0,.56)+em(mist(560,80,q),mist(120,70,q),O.caminhao(0,letra('Expresso Jatobá',EJ),C.mar),0,.56)))+(t>mu?em(mist(1300,234+v*600,suave(lim((doze(t)-mu+.3)/.4))),446,O.dedo(),0,.9):''))
    +poeTira(t,la+.2,c,64,420,30,-2,'esq',{cor:C.am})}];
CENAS['logistica-frete-exemplo'].vira={1:'baixo',2:'dir',3:'dir',4:'baixo',5:'esq',6:'dir'};
CENAS['logistica-frete-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
