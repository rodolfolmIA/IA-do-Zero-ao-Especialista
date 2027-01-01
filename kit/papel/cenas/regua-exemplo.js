// A Família Moreira separa o mês, põe em cima da régua e faz uma mudança só: dar destino ao dinheiro sem dono.
{const cozinha=()=>O.listras('#7d9a8a','#8ba697')+O.madeira(548),ana=(t,o={})=>O.gente({...MOREIRA.ana,pisca:pisca(t),...o}),davi=(t,o={})=>O.gente({...MOREIRA.davi,pisca:pisca(t+1.7),...o}),COR=[POTES[0],POTES[1],['#f8f3e8',C.tin],POTES[2]];
CENAS['regua-exemplo']=[
// 1. o mês anotado, e a pergunta
(t,s)=>{const[a,b]=s.d,an=s.q('anotaram')-.4,pe=s.q('pergunta')-.3,po=s.q('por')-.25;
  return voo(t,[640,350,1.080],[po,640,300,1.040,.9])(cozinha()
   +bota(t,{x:170,y:226,w:270,h:330,t0:s.c+.04,de:'esq',dur:.4,sd:3},()=>em(0,0,ana(t,{olha:1,boca:t>po?1+Math.floor(t*6)%2:0}),0,1.100))
   +bota(t,{x:850,y:226,w:270,h:330,t0:s.c+.16,de:'dir',dur:.4,sd:4},()=>em(0,0,davi(t,{olha:-1,boca:t>pe?4:0}),0,1.100))
   +(t>an?bota(t,{x:486,y:330,w:310,h:220,t0:an,de:'baixo',dur:.36,sd:5},()=>em(0,0,O.caderno([0,1].map(l=>lista(4,i=>`<path d="M${34+l*210} ${52+i*50}h${[140,110,150,96][(i+l)%4]}" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`)).join('')),0,.740)):'')
   +(t>an+.3?lista(3,i=>certo(t,an+.45+i*.22,520,400+i*46,13,{esp:8,s:i+2})):'')
   +(t>po?bota(t,{x:390,y:104,w:520,h:116,t0:po,de:'perto',dur:.26,sd:6},()=>O.balao(b,500,52,C.pap,C.tin,'esq',5)):''))
   +poeTira(t,s.c+.3,a,64,640,26,-2,'cima',{cor:C.tin,tin:C.am,t1:po-.1,para:'cima'})},
// 2. as contas entram no pote
(t,s)=>{const[L,n,p]=s.d,h=['Aluguel','luz','mercado','transporte'].map(w=>s.q(w)-.3),tu=s.q('transporte')+.55,de=s.f(1)+.1,cheio=h.reduce((q,k)=>q+.2*suave(lim((doze(t)-k-.5)/.3)),.1);
  return voo(t,[520,340,1.060],[de,720,330,1.060,.9])(cozinha()
   +bota(t,{x:700,y:150,w:330,h:400,t0:s.c+.05,de:'dir',dur:.4,sd:3},()=>em(0,0,O.pote(n,POTES[0][0],cheio,23),0,1.760))
   +L.map((x,i)=>{const w=Math.round(mede(x,`700 54px ${TIT}`)+56),c=()=>peca(corta(w,92,i+14,1.800),[C.am,C.ceu,C.ros,C.pap][i],txt(x,w/2,64,54,{a:'middle'}));return t<h[i]?'':t<h[i]+.45?bota(t,{x:110+(i%2)*60,y:150+i*96,w,h:92,g:[-2,1,-1,2][i],t0:h[i],de:'esq',dur:.24,sd:i+5},c):salta(t,h[i]+.45,.42,[110+(i%2)*60,150+i*96],[800,230],120,c,{z:.5,g:0,fica:0})}).join('')+(t>tu?bota(t,{x:190,y:262,w:240,h:300,t0:tu,de:'esq',dur:.36,sd:11},()=>O.casinha(1,C.ceu)):''))
   +(t>de?poeTira(t,de,p,100,300,96,-3,'perto',{cor:C.tin,tin:C.am}):'')},
// 3. a fita do mês, com um pedaço sem dono
(t,s)=>{const[L,r]=s.d,h=[s.c+.05,s.q('onze')-.5,s.q('oito')-.45,s.q('vinte')-.5],X=[120,754,868,952],W=[630,110,80,208],so=h[2],qu=s.q('quinhentos')-.3;
  return voo(t,[640,340,1.050],[so,880,344,1.260,1],[qu,780,344,1.060,.9])(O.painel()
   +L.map((x,i)=>t>h[i]?bota(t,{x:X[i],y:290,w:W[i],h:150,t0:h[i],de:['esq','cima','baixo','dir'][i],dur:.38,sd:i+4},()=>i===2?`<path d="${corta(W[i]-4,146,31,1.600)}" fill="${C.pap}" fill-opacity=".12" stroke="${C.pap}" stroke-width="5" stroke-dasharray="15 11"/>`+txt('?',W[i]/2,102,86,{a:'middle',cor:C.am}):peca(corta(W[i]-4,146,i+12,1.900),COR[i][0],i===0?txt(x[0],300,92,62,{a:'middle',cor:COR[i][1]}):'')):'').join('')
   +L.map((x,i)=>{const k=h[i]+.4,w=[160,136,110,136][i],cx=X[i]+W[i]/2;return t>k?bota(t,{x:cx-w/2,y:i===2?472:190,w,h:90,g:[-1,2,-3,1][i],t0:k,de:'perto',dur:.24,sd:i+8,mudo:1},()=>peca(corta(w,86,i+20,1.500),i===2?C.ver:C.pap,txt(x[1],w/2,61,54,{a:'middle',cor:i===2?C.pap:C.tin})))+(i%2?txt(x[0],i===1?848:cx,484,40,{a:i===1?'end':'middle',cor:C.pap}):''):''}).join(''))
   +(t>qu?poeTira(t,qu,r,76,640,28,-2,'perto',{cor:C.ver,tin:C.pap}):t>so+.1?poeTira(t,so+.1,L[2][0],62,640,24,-2,'cima',{cor:C.pap,t1:qu-.05,para:'cima'}):'')},
// 4. a régua desliza de 50 para 60
(t,s)=>{const[L,N,n]=s.d,pa=s.q('passam')-.3,se=s.q('sessenta')-.3,p2=s.q('passam',1)-.3,k=suave(lim((doze(t)-se)/.55)),A=mist(50,60,k),B=mist(30,20,k),larg=mist(113,13,k);
  return voo(t,[560,340,1.080],[pa,700,336,1.160,.8],[se,660,336,1.040,.8])(O.cortica()
   +bota(t,{x:140,y:392,w:1000,h:112,t0:s.c+.02,de:'esq',dur:.42,sd:3},()=>O.regua(A,B,N[t>se+.28?1:0]))
   +bota(t,{x:142,y:232,w:616,h:146,t0:s.c+.25,de:'cima',dur:.38,sd:4},()=>peca(corta(611,142,22,2),POTES[0][0],txt(n,244,92,62,{a:'middle',cor:C.pap}))+(t>pa?`<path d="M${611-larg} 2H611V141H${611-larg}Z" fill="${C.ver}"/>`:''))
   +(t>pa&&t<se+.2?seta(t,pa+.3,[930,150],[880,190],[768,238],{cor:C.tin,esp:11}):'')+(t>p2?seta(t,p2+.2,[930,150],[880,190],[768,238],{cor:C.tin,esp:11,s:4}):''))
   +(t>pa?poeTira(t,pa,L[0],70,900,60,-2,'dir',{cor:C.ver,tin:C.pap,t1:se,para:'dir'}):'')+(t>p2?poeTira(t,p2,L[1],70,900,60,-2,'dir',{cor:C.fol,tin:C.pap}):'')},
// 5. três caminhos (pergunta)
(t,s)=>{const[a,L]=s.d,h=[s.q('lazer')-.4,s.q('mercado')-.4,s.q('dono')-.5];
  return voo(t,[640,350,1.060],[h[1],640,344,1.030,1])(fundo('#8fb9c0',pontos('#7daab2',-60,-60,44,32,21,8))+O.madeira(566)
   +L.map((x,i)=>t>h[i]?bota(t,{x:110+i*366,y:170,w:330,h:380,g:[-1.800,1,-1][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.38,sd:i+4},()=>peca(corta(324,370,i+12,2),[C.ros,C.ceu,C.pap][i],em(102,34,O.ferramenta(['controle','caixa','lupa'][i],1.250))+txt(x[0],162,222,i===2?56:58,{a:'middle'})+`<path d="M60 250H264" stroke="${C.tin}" stroke-width="4"/>`+txt(x[1],162,316,54,{a:'middle',f:'l'}))):`<path d="${corta(300,344,i+30,2)}" transform="translate(${122+i*366} 184)" fill="none" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14" opacity=".8"/>`+(t>s.c+.5+i*.35?bota(t,{x:212+i*366,y:270,w:120,h:180,t0:s.c+.5+i*.35,de:'perto',dur:.22,sd:i+20},()=>txt('?',60,140,150,{a:'middle',cor:C.pap})):'')).join(''))
   +poeTira(t,s.c+.1,a,70,640,34,-2,'cima',{cor:C.tin,tin:C.am})},
// 6. o dinheiro ganha destino, e o jantar fica
(t,s)=>{const[a,b,c,v]=s.d,ma=s.q('dívida')-.35,ca=s.q('cartão')-.3,ja=s.f(1)-.1,foi=t<ma+.35?0:Math.min(8,Math.floor((t-ma-.35)/.11)+1);
  return voo(t,[520,350,1.120],[ma-.2,440,340,1.080,.8],[ja,664,340,1,.9])(cozinha()
   +bota(t,{x:76,y:160,w:330,h:390,g:-2,t0:ma-.1,de:'esq',dur:.38,sd:3},()=>em(0,0,O.contrato('Dívida',{sd:6,linhas:7}),0,1.150))
   +(t>ca?bota(t,{x:60,y:250,w:360,h:92,g:-3,t0:ca,de:'perto',dur:.24,sd:4},()=>peca(corta(354,88,16,1.800),C.ver,txt(a,177,60,46,{a:'middle',cor:C.pap}))):'')
   +(t>ca+.55?bota(t,{x:60,y:364,w:400,h:92,g:1.500,t0:ca+.55,de:'esq',dur:.3,sd:6},()=>peca(corta(394,88,17,1.800),C.am,txt(b,197,60,44,{a:'middle'}))):'')
   +bota(t,{x:580,y:350,w:140,h:210,t0:s.c+.05,t1:ma+1.300,de:'baixo',dur:.34,sd:5},()=>em(0,196,O.moedas(8-foi)))
   +(t<ma+.35?bota(t,{x:536,y:236,w:220,h:110,g:-3,t0:s.c+.35,t1:ma+.3,para:'cima',de:'perto',dur:.24,sd:15},()=>peca(corta(214,92,19,1.800),C.ver,txt(v,107,64,54,{a:'middle',cor:C.pap}))):'')
   +lista(foi,i=>salta(t,ma+.35+i*.11,.42,[580,546-(7-i)*17],[436+Math.sin(i*2.100)*4,546-i*17],150,()=>O.moedas(1),{fica:1,som:i%3?'papel':'clique'}))
   +(t>ja?bota(t,{x:780,y:300,w:340,h:250,t0:ja,de:'dir',dur:.4,sd:7},()=>em(170,150,O.prato(),0,1.600)):'')
   +(t>ja+.4?bota(t,{x:640,y:196,w:170,h:180,t0:ja+.4,de:'cima',dur:.34,sd:8},()=>em(0,0,O.calendario('sex',C.pet,56),0,1.150)):''))
   +(t>ja+.3?poeTira(t,ja+.5,c,70,990,66,-2,'dir',{cor:C.fol,tin:C.pap}):'')},
// 7. o aplicativo faz a conta
(t,s)=>{const[a,b,c]=s.d,so=s.q('sozinho')-.3,pa=s.q('passo')-.4,da=s.f(1)-.1,k=suave(lim((doze(t)-so)/.5)),w=[61,11,8,20];
  return voo(t,[330,352,1.180],[pa-.2,670,340,1.040,.9])(O.listras('#3b5f8a','#456b97')
   +bota(t,{x:150,y:118,w:330,h:480,g:-1.500,t0:s.c+.04,de:'baixo',dur:.42,sd:3},()=>O.celular(`<rect width="330" height="480" fill="#d3e8de"/>`+txt(a,26,88,28.500)+em(24,118,`<path d="${corta(282,232,31,1)}" fill="${C.pap}"/>`+(()=>{let x=16;return w.map((p,i)=>{const q=p*2.480*k,o=q<3?'':`<path d="M${n1(x)} 24H${n1(x+q-3)}V72H${n1(x)}Z" fill="${i===2?'none':COR[i][0]}" ${i===2?`stroke="${C.tin}" stroke-width="2.500" stroke-dasharray="6 5"`:''}/>`;x+=q;return o}).join('')})()+`<path d="M16 82H264V112H16Z" fill="#efd394" stroke="${C.tin}" stroke-width="2"/>`+lista(21,i=>`<path d="M${16+i*12.4} 82V${i%5?90:98}" stroke="${C.tin}" stroke-width="2"/>`)+`<path d="M140 78V116M214 78V116" stroke="${C.ver}" stroke-width="5"/>`+lista(3,i=>`<path d="M16 ${140+i*30}h18v14h-18z" fill="${[COR[0][0],COR[1][0],COR[3][0]][i]}"/><path d="M46 ${147+i*30}h${[110,74,62][i]}M206 ${147+i*30}h54" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`)),330,480))
   +(t>pa?bota(t,{x:560,y:176,w:580,h:190,g:1,t0:pa,de:'dir',dur:.38,sd:5},()=>peca(corta(570,184,14,2),C.pap,txt(b,30,66,48)+`<path d="M30 92H540" stroke="${C.tin}" stroke-width="4"/>`+em(30,112,O.botao('Usar 60/20/20',C.am,t>pa+1.100&&t<pa+1.400?1:0)))):'')
   +(t>da?bota(t,{x:560,y:410,w:600,h:124,g:-1,t0:da,de:'baixo',dur:.36,sd:6},()=>peca(corta(592,116,15,1.900),C.fol,em(18,12,O.ferramenta('cadeado',.94))+quebra(c,42,440,`700 42px ${TIT}`).map((l,i)=>txt(l,130,54+i*46,42,{cor:C.pap})).join(''))):''))},
// 8. laboratório
(t,s)=>{const[a,L,d]=s.d,se=s.q('separe')-.3,ca=s.q('casa')-.5,qm=s.f(1)-.05,N=['precisa','desejo','futuro'];
  return voo(t,[480,340,1.140],[se+.7,640,336,1.040,.7],[qm,720,336,1.060,.9])(O.quadriculado()
   +[0,1,2].map(i=>bota(t,{x:130+i*240,y:290,w:200,h:260,t0:s.c+.1+i*.14,de:'baixo',dur:.34,sd:i+3,mudo:i>0},()=>em(0,0,O.pote(N[i],POTES[i][0],t>se+.6+i*.35?.6:.25,30),0,1.080))).join('')
   +L.map((x,i)=>{const w=Math.round(mede(x,`700 44px ${TIT}`)+44),c=()=>peca(corta(w,76,i+14,1.600),[C.ceu,C.ros,C.am,C.pap][i],txt(x,w/2,53,44,{a:'middle'})),k=se+i*.35;return t<k?'':i<3?salta(t,k,.6,[130+i*240+(200-w)/2,-90],[130+i*240+(200-w)/2+10,330],0,c,{z:.84}):bota(t,{x:900,y:210,w,h:76,g:-4,t0:k,de:'dir',dur:.34,sd:9},c)}).join('')
   +(t>qm?bota(t,{x:856,y:320,w:330,h:230,t0:qm,de:'dir',dur:.36,sd:10},()=>em(0,10,ana(t,{olha:1}),0,.720)+em(150,10,davi(t,{olha:-1}),0,.720)):''))
   +poeTira(t,s.c+.05,a,66,430,40,-2,'esq',{cor:C.tin,tin:C.am})+(t>ca?poeTira(t,ca+.2,d,56,960,96,2,'perto',{cor:C.ver,tin:C.pap}):'')}];
CENAS['regua-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['regua-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
