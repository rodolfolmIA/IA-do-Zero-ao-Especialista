// A primeira versão do Teco: uma tela, uma agenda inventada e cinco frases.
{const son=(t,o={})=>O.gente({...SONIA,pisca:pisca(t),...o});
CENAS['jarvis-exemplo']=[
// 1. o primeiro pedido
(t,s)=>{const[a,b,c]=s.d,fa=s.q('falar')-.25,di=s.q('dia')-.3,pe=s.f(2)-.1,D=['seg','ter','qua','qui','sex'];
  return voo(t,[500,330,1.140],[di,640,330,1.040,.8],[pe,600,330,1.080,.8])(O.listras('#6d8f8c','#7a9c99')+O.madeira(556)
   +em(66,404,O.vaso(t),0,.60)
   +bota(t,{x:230,y:210,w:280,h:340,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,son(t,{boca:t>di?1+Math.floor(t*5)%2:1,olha:1}),0,1.180))
   +(t>di&&t<pe+.3?D.map((x,i)=>bota(t,{x:560+i*112,y:392,w:104,h:112,g:i%2?2:-2,t0:di+i*.08,de:'baixo',dur:.26,t1:pe-.03,para:'baixo',sd:i+5,mudo:i%2},()=>peca(corta(102,110,i+15,1.200),C.pap,`<path d="${corta(102,32,i+25,.9)}" fill="${C.tom}"/>`+txt(x,51,25,25,{a:'middle',cor:C.pap})+txt('?',51,94,64,{a:'middle',cor:C.azu})))).join(''):'')
   +(t>s.q('eu')-.4?bota(t,{x:540,y:150,w:520,h:180,t0:s.q('eu')-.4,de:'perto',dur:.28,sd:6},()=>O.balao(b,500,58,t>pe?C.am:C.pap,C.tin,'esq',5)):''))
   +poeTira(t,s.c+.12,a,64,300,34,-2,'esq',{cor:C.tin,tin:C.am})+(t>pe?poeTira(t,pe,c,58,810,456,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 2. a tela
(t,s)=>{const[a,L]=s.d,pa=s.q('página')-.4,h=[s.q('botão')-.35,s.q('fazendo')-.8,s.q('escrita')-.8,s.q('parar')-.5],Y=[150,264,378,492];
  return voo(t,[430,330,1.100],[h[0],640,330,1.030,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:70,w:300,h:520,t0:s.c+.08,de:'baixo',dur:.44,sd:3},()=>em(0,0,O.celular(t>pa?`<path d="M0 0H200V390H0Z" fill="#efe6d3"/>`+txt(a,90,52,36,{a:'middle'})+(t>h[0]?em(90,150,O.toque(t<h[0]+.3?1:0,C.ver),0,.62):'')+(t>h[1]?`<path d="${corta(140,36,21,.9)}" transform="translate(20 206)" fill="${C.fol}"/>`+txt(['Ouvindo','Pensando','Falando'][Math.floor(t*.8)%3],90,231,25,{a:'middle',cor:C.pap}):'')+(t>h[2]?`<path d="${corta(152,70,22,.9)}" transform="translate(14 252)" fill="${C.pap}"/><path d="M26 274H150M26 292H132M26 310H104" stroke="${C.cin}" stroke-width="7" stroke-linecap="round"/>`:'')+(t>h[3]?`<path d="${corta(140,40,23,.9)}" transform="translate(20 328)" fill="${C.tin}"/>`+txt('Parar',90,356,28,{a:'middle',cor:C.pap}):''):`<path d="M0 0H200V390H0Z" fill="${C.ceu}"/><circle cx="90" cy="180" r="${n1(30+Math.sin(t*5)*6)}" fill="${C.pap}" opacity=".7"/>`,200,390),0,1.330))
   +L.map((x,i)=>t>h[i]?bota(t,{x:520,y:Y[i]-46,w:640,h:92,g:[-1,.8,-.8,1][i],t0:h[i],de:'dir',dur:.32,sd:i+5},()=>peca(corta(630,90,i+15,1.700),[C.am,C.ceu,C.pap,C.ver][i],txt(i+1,40,62,54,{a:'middle',cor:i===3?C.pap:C.tom})+txt(x,84,60,42,{cor:i===3?C.pap:C.tin}))):t>s.c+.2+i*.08?`<path d="${corta(620,84,i+45,1.400)}" transform="translate(524 ${Y[i]-42})" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="14 11"/>`:'').join(''))},
// 3. agenda inventada
(t,s)=>{const[a,b]=s.d,ve=s.q('verdade')-.4,fu=s.q('funcionar')-.4;
  return voo(t,[480,330,1.120],[ve,680,330,1.060,.8])(fundo(C.ros,pontos('#d99a86',-60,-60,44,32,21,8))+O.madeira(556)
   +bota(t,{x:150,y:150,w:380,h:400,g:-2,t0:s.c+.05,de:'cima',dur:.42,sd:3},()=>em(0,0,O.diario('Agenda',[['dentista de mentira'],['reunião inventada'],['café com ninguém']],{w:360,h:380,z:36})))
   +(t>ve?bota(t,{x:760,y:180,w:340,h:360,g:2,t0:ve,de:'dir',dur:.36,sd:4},()=>`<g opacity="${t>fu?1:.55}">`+em(0,0,O.diario('Agenda',[],{w:310,h:350,cor:C.azu}))+'</g>'+em(108,130,O.tranca(t>fu?1:0,t>fu?C.fol:C.am),0,1.340)):''))
   +poeTira(t,s.q('inventada')-.3,a,54,310,36,-2,'esq',{cor:C.am})+(t>ve?poeTira(t,ve+.1,b,50,930,50,2,'dir',{cor:C.tin,tin:C.pap}):'')},
// 4. cinco frases
(t,s)=>{const[a,L]=s.d,ci=s.q('cinco')-.25,p1=s.q('Passou')-.2,ve=s.q('Vê')-.25,np=s.q('Não')-.2,ok=i=>i<4&&t>p1+i*.16;
  return voo(t,[640,340,1.040],[ve,650,344,1.050,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +bota(t,{x:60,y:250,w:240,h:290,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:t>np?4:1,olha:1}),0,1.060))
   +L.map((x,i)=>t>ci+i*.13?bota(t,{x:350,y:156+i*82,w:720,h:76,g:[-.6,.5,-.5,.6,-.6][i],t0:ci+i*.13,de:'dir',dur:.3,sd:i+4,mudo:i%2},()=>peca(corta(716,74,i+14,1.700),i===4&&t>ve?C.am:C.pap,txt('“'+x+'”',30,51,42,{f:'l'}))):'').join('')
   +L.map((x,i)=>ok(i)?bota(t,{x:1082,y:156+i*82,w:74,h:74,t0:p1+i*.16,de:'perto',dur:.2,sd:i+9,mudo:i>0},()=>recorta(`<circle cx="36" cy="36" r="33" fill="${C.fol}"/>`)+`<path d="M20 36l12 13 22-26" stroke="${C.pap}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):i===4&&t>np?bota(t,{x:1082,y:484,w:74,h:74,t0:np,de:'perto',dur:.2,sd:15},()=>recorta(`<circle cx="36" cy="36" r="33" fill="${C.ver}"/>`)+`<path d="M24 24L48 48M48 24L24 48" stroke="${C.pap}" stroke-width="10" stroke-linecap="round"/>`):'').join(''))
   +poeTira(t,s.c+.12,a,62,640,22,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 5. dez, dois pontos, trinta
(t,s)=>{const[a,b,c]=s.d,te=s.q('Teco')-.3,el=s.f(1)-.1,me=s.q('Dez',1)-.2;
  return voo(t,[540,330,1.080],[el,700,330,1.080,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+O.madeira(556)
   +bota(t,{x:120,y:250,w:250,h:290,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:t<el||t>me?3:1,olha:1}),0,1.120))
   +em(560,190,`<g transform="scale(.9)">`+O.relogio(10.5,90)+'</g>')
   +(t>te?bota(t,{x:390,y:300,w:420,h:130,t0:te,de:'perto',dur:.28,sd:4},()=>O.balao(t>me?c:b,t>me?420:430,t>me?66:44,t>me?C.fol:C.pap,t>me?C.pap:C.tin,'esq',5)):'')
   +(t>te+1.2&&t<me?xis(t,te+1.250,600,370,96,{cor:C.ver,esp:18,s:4}):'')
   +(t>el?bota(t,{x:890,y:230,w:260,h:320,t0:el,de:'dir',dur:.36,sd:5},()=>em(0,0,son(t,{boca:t<me?1+Math.floor(t*6)%2:2,olha:-1}),0,1.120)):''))
   +(t>el?poeTira(t,el+.2,'fale como gente',58,860,60,2,'dir',{cor:C.tom,tin:C.pap}):poeTira(t,s.c+.15,'um tropeço',66,330,60,-2,'esq',{cor:C.tin,tin:C.am,t1:el-.05,para:'esq'}))},
// 6. um ajuste, três exemplos, o mesmo teste
(t,s)=>{const L=s.d,h=[s.q('ajuste')-.4,s.q('três')-.25,s.q('mesmo')-.25],as=s.f(1)-.1,X=[230,640,1050],I=['fenda','lapis','alvo'];
  return voo(t,[330,320,1.120],[h[1],600,320,1.080,.6],[h[2],650,330,1.030,.6],[as,640,330,1.020,.8])(O.painel()
   +X.map((x,i)=>t>h[i]?bota(t,{x:x-150,y:180,w:300,h:310,g:[-2,1.500,-1.500][i],t0:h[i],de:'baixo',dur:.34,sd:i+3},()=>peca(corta(296,306,i+13,1.900),[C.am,C.ceu,C.ros][i],em(78,40,O.ferramenta(I[i],1.400))+txt(L[i],148,250,38,{a:'middle'}))):t>s.c+.08+i*.1?`<path d="${corta(286,296,i+43,1.500)}" transform="translate(${x-145} 185)" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="16 12"/>`:'').join('')
   +(t>h[1]?seta(t,h[1]+.1,[386,330],[430,300],[480,330],{cor:C.pap,esp:12,s:3}):'')+(t>h[2]?seta(t,h[2]+.1,[796,330],[842,300],[892,330],{cor:C.pap,esp:12,s:4}):''))
   +(t>as?poeTira(t,as+.2,'o que melhorou?',66,640,54,-2,'perto',{cor:C.tom,tin:C.pap}):poeTira(t,s.c+.2,'uma coisa por vez',62,640,54,-1.500,'cima',{cor:C.am,t1:as-.05,para:'cima'}))},
// 7. o seu
(t,s)=>{const[a,b,L]=s.d,la=s.f(1)-.1,ci=s.q('cinco')-.3,N=['Panela','Bento','Dona Dica'];
  return t<la+.3?voo(t,[640,330,1.080])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))+O.madeira(556)+[0,1,2].map(i=>bota(t,{x:160+i*340,y:282,w:240,h:290,t0:s.c+.05+i*.2,de:'baixo',dur:.36,t1:la-.03,para:'baixo',sd:i+3},()=>em(0,0,O.teco(t+i*1.7,{modo:[0,3,1][i],cor:[C.am,C.azu,C.ros][i]}),0,1.080)+em(18,-62,peca(corta(210,60,i+31,1.200),C.pap,mao(N[i],105,44,46),(i-1)*3)))).join(''))
     +poeTira(t,s.c+.3,a,58,640,40,-1.500,'cima',{cor:C.tin,tin:C.am,t1:la-.05,para:'cima'})
   :voo(t,[640,330,1.040])(O.quadriculado()+bota(t,{x:300,y:120,w:680,h:480,g:-.8,t0:la+.05,de:'baixo',dur:.4,sd:5},()=>peca(corta(676,470,11,2),C.pap,L.map((x,i)=>t>ci+i*.2?bota(t,{x:30,y:26+i*86,w:610,h:74,t0:ci+i*.2,de:'dir',dur:.26,sd:i+6,mudo:i%2},()=>peca(corta(606,72,i+36,1.400),[C.am,C.ceu,C.ros,C.fol,C.ver][i],txt(i+1,36,52,48,{a:'middle',cor:i>2?C.pap:C.tin})+txt(x,76,50,42,{cor:i>2?C.pap:C.tin}),0)):`<path d="${corta(600,66,i+36,1.300)}" transform="translate(32 ${29+i*86})" fill="none" stroke="${C.cin}" stroke-width="4" stroke-dasharray="14 11"/>`).join(''))))
     +poeTira(t,la+.2,b,64,340,30,-2,'esq',{cor:C.am})}];
CENAS['jarvis-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'dir',5:'baixo',6:'dir'};
CENAS['jarvis-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
