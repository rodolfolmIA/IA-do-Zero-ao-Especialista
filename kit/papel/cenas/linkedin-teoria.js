// Quem restaura não troca a madeira. O texto é da pessoa, e o Claude dá o acabamento.
{const tex=(w,n,y0,sd,cor=C.cin)=>lista(n,i=>`<path d="M26 ${y0+i*30}H${n1(w-30-((i*47+sd*13)%5)*w*.06)}" stroke="${cor}" stroke-width="9" stroke-linecap="round"/>`);
const po=(t,x,y)=>lista(7,i=>{const k=(doze(t)*1.600+i/7)%1;return`<circle cx="${n1(x+(i%2?1:-1)*(20+k*70))}" cy="${n1(y+30+k*k*150-(i%3)*18)}" r="${n1(7*(1-k)+2)}" fill="#e6c794" opacity="${n1(1-k*.8)}"/>`});
CENAS['linkedin-teoria']=[
// 1. lixar, encaixar, dar brilho
(t,s)=>{const[a,b]=s.d,li=s.q('lixa')-.3,br=s.q('brilho')-.25,tr=s.q('troca')-.35,q=lim((doze(t)-li)/(br-li+.2)),X=476+q*300;
  return voo(t,[630,360,1.120],[li,640,350,1.140,.9],[tr,640,325,1.020,.9])(O.painel()+O.madeira(552)
   +bota(t,{x:500,y:182,w:260,h:380,t0:s.c+.05,de:'cima',dur:.42,sd:3},()=>O.cadeira(0)+(q>0?`<clipPath id="cad"><path d="M-40-20H${n1(X-500)}V400H-40Z"/></clipPath><g clip-path="url(#cad)">${O.cadeira(1)}</g>`:''))
   +(t>li&&q<1?po(t,X,330)+em(X-75,300+Math.sin(doze(t)*9)*96,O.lixa()):'')+(q>=1?O.brilho(t,[[470,210,24],[800,300,30],[770,190,18],[486,420,16]],C.am):''))
   +(t>li&&t<tr+.1?poeTira(t,li+.1,a,56,640,28,-1.500,'cima',{cor:C.tin,tin:C.pap,t1:tr-.05,para:'cima'}):'')+(t>tr?poeTira(t,tr+.05,b,70,640,36,-2,'perto',{cor:C.am}):'')},
// 2. a frase que serve para todo mundo
(t,s)=>{const[a,b,c]=s.d,fr=s.q('Em')-.25,se=s.q('serve')-.2,hi=s.f(2)-.12,cl=s.q('Claude')-.25,P=[[40,120],[330,96],[640,110],[950,126],[110,330],[420,352],[730,344],[1000,322]];
  return voo(t,[640,330,1.060],[se,640,330,1,.6],[hi,640,320,1.080,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +(t>se&&t<hi+.6?P.map(([x,y],i)=>bota(t,{x,y,w:270,h:180,g:(i*7%5-2)*3,t0:se+i*.07,de:'cima',dur:.24,t1:hi-.05+(i%4)*.05,para:'baixo',sd:i+5,mudo:i%2},()=>peca(corta(266,176,i+5,1.700),C.pap,txt('Em um mundo',22,48,31,{f:'l'})+tex(266,4,80,i)))).join(''):'')
   +(t<se+.2?bota(t,{x:300,y:178,w:680,h:270,g:-1.500,t0:s.c+.1,de:'baixo',dur:.36,t1:se,para:'perto',sd:3},()=>peca(corta(676,266,9,2),C.pap,(t>fr?txt('Em um mundo',44,92,64,{f:'l'})+txt('cada vez mais',44,162,64,{f:'l'})+(t>fr+1?txt('dinâmico…',44,232,64,{f:'l'}):''):tex(676,5,70,3)))):'')
   +(t>hi?bota(t,{x:330,y:150,w:560,h:320,g:-2.500,t0:hi,de:'dir',dur:.38,sd:8},()=>O.bilhete('a sua história',550,310,C.am,{z:112,sd:6}))+em(760,360+Math.sin(doze(t)*8)*8,O.escreve(),0,1):'')
   +(t>cl?bota(t,{x:960,y:120,w:150,h:70,g:8,t0:cl,de:'cima',dur:.3,sd:9},()=>O.lixa())+O.brilho(t,[[930,190,20],[1130,220,26],[1010,250,14]],C.tom):''))
   +(t>se+.2&&t<hi?poeTira(t,se+.3,b,72,640,280,-2,'perto',{cor:C.ver,tin:C.pap,t1:hi-.05,para:'baixo'}):'')},
// 3. o guia de voz
(t,s)=>{const[a,L]=s.d,g=s.q('guia')-.25,h=[s.q('três')-.2,s.q('você')-.35,s.q('não')-.35],U=['bastidor','na prática','a equipe'],N=['sinergia','alavancar','disruptivo'];
  return voo(t,[640,330,1.060],[h[0],520,330,1.120,.8],[h[1],760,330,1.120,.8])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +bota(t,{x:270,y:128,w:740,h:470,g:-1,t0:s.c+.08,de:'baixo',dur:.42,sd:4},()=>em(0,0,O.caderno([0,1,2].map(i=>t>h[0]+i*.16?bota(t,{x:24+i*30,y:24+i*46,w:140,h:100,g:[-4,2,5][i],t0:h[0]+i*.16,de:'esq',dur:.28,sd:i+5},()=>peca(corta(136,96,i+7,1.300),[C.am,C.ros,C.ceu][i],lista(4,k=>`<path d="M14 ${22+k*18}H${118-(k*31%40)}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="6" stroke-linecap="round"/>`),0)):'').join('')+(t>h[1]?U.map((x,i)=>t>h[1]+i*.15?mao(x,244,48+i*30,31,'#3f6b3a',-2,'start'):'').join(''):'')+(t>h[2]?N.map((x,i)=>t>h[2]+i*.15?mao(x,244,150+i*32,31,C.ver,-2,'start')+`<path d="M238 ${140+i*32}L${250+x.length*15} ${133+i*32}" stroke="${C.ver}" stroke-width="5" stroke-linecap="round"/>`:'').join(''):'')),0,1.740)))
   +(t<g?poeTira(t,s.c+.15,'duas peças seguram a sua voz',54,640,40,-1.500,'esq',{cor:C.tin,tin:C.am,t1:g-.05,para:'cima'}):'')+poeTira(t,g,a,76,640,26,-2,'perto',{cor:C.am})+L.map((x,i)=>t>h[i]?poeTira(t,h[i]+.1,x,42,[330,960,960][i],[470,226,506][i],[-3,2,-1.500][i],['esq','dir','dir'][i],{cor:[C.tin,C.pap,C.ver][i],tin:[C.pap,C.tin,C.pap][i]}):'').join('')},
// 4. o caderno de fatos
(t,s)=>{const[a,K,R]=s.d,li=[s.q('número')-.35,s.q('origem')-.3],pe=s.q('cada')-.25,sa=s.q('sair')-.35,X=[34,452,622,850],W=[418,170,228,200];
  return voo(t,[560,320,1.080],[pe,740,330,1.080,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:110,y:176,w:1060,h:330,g:-.6,t0:s.c+.1,de:'baixo',dur:.4,sd:4},()=>peca(corta(1056,326,9,2),C.pap,`<path d="${corta(1056,84,12,1.400)}" fill="${C.pet}"/>`+K.map((x,i)=>i<1||t>[0,li[0],li[1],pe][i]?txt(x,X[i],56,38,{cor:i===3?C.am:C.pap}):'').join('')
     +R.map((l,r)=>`<path d="M20 ${204+r*108}H1036" stroke="${C.cin}" stroke-width="4"/>`+l.map((x,i)=>i<3?(i<1||t>li[i-1]+.15?txt(x,X[i],158+r*112,i===1?50:42,{f:'l'}):''):t>sa+r*.35?bota(t,{x:X[3]-6,y:104+r*112,w:170,h:78,g:r?3:-3,t0:sa+r*.35,de:'perto',dur:.24,sd:r+7},()=>peca(corta(168,76,r+17,1.500),r?C.ver:C.fol,txt(x,84,56,50,{a:'middle',cor:C.pap}))):'').join('')).join(''))))
   +poeTira(t,s.q('caderno')-.25,a,70,500,42,-2,'esq',{cor:C.tin,tin:C.am})+(t>pe?poeTira(t,pe+.1,'isso pode sair daqui?',52,850,520,1.500,'dir',{cor:C.tom,tin:C.pap}):'')},
// 5. três ajudantes, três chaves
(t,s)=>{const[a,N,K]=s.d,h=[s.q('pesquisa')-.35,s.q('escreve')-.35,s.q('revisa')-.35],ch=s.q('chave')-.35,X=[110,490,870],cor=[C.azu,C.fol,C.tom];
  return voo(t,[640,340,1.040],[h[0],600,340,1.040,.8],[h[1],640,335,1.050,.7],[h[2],680,340,1.040,.7])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))+O.madeira(540)
   +N.map((n,i)=>bota(t,{x:X[i]+30,y:222,w:240,h:290,t0:s.c+.1+i*.14,de:'baixo',dur:.38,sd:i+3},()=>em(0,0,O.vigia(t+i,{olha:t>h[i]?0:[1,0,-1][i],cor:cor[i],alerta:0}),0,1.180))+(t>ch?bota(t,{x:X[i]+200,y:330,w:130,h:60,g:-12,t0:ch+i*.12,de:'cima',dur:.3,sd:i+8,mudo:i>0},()=>em(0,0,O.chave([C.ceu,C.am,C.ros][i]),0,.8)):'')).join('')
   +N.map((n,i)=>t>h[i]?poeTira(t,h[i]+.05,n,54,X[i]+150,132,[-2,1.500,-1.500][i],'cima',{cor:C.am}):'').join('')+K.map((n,i)=>t>h[i]+.5?poeTira(t,h[i]+.55,n,36,X[i]+150,486,[1.500,-1,1.500][i],'baixo',{cor:C.pap}):'').join(''))
   +(t<h[0]?poeTira(t,s.c+.2,a,66,640,34,-1.500,'esq',{cor:C.am,t1:h[0]-.05,para:'cima'}):'')},
// 6. um vermelho trava
(t,s)=>{const[a,L,b]=s.d,h=[s.q('Número')-.2,s.q('nome')-.3,s.q('promessa')-.25],v=s.q('vermelho')-.2,vo=s.f(2)-.1;
  return voo(t,[560,330,1.060],[v,520,325,1.100,.6],[vo,640,325,1.020,.8])(fundo(C.ros,pontos('#d99a86',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:190,y:130,w:190,h:440,t0:s.c+.08,de:'baixo',dur:.42,sd:3},()=>`<path d="M78 380H112V460H78Z" fill="${C.tin}"/>`+em(0,0,O.semaforo(t>v?0:-1),0,1.180)))
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,x.length>20?46:52,840,166+i*108,[-1.500,1,-1][i],'dir',{cor:C.pap,t1:vo-.05+i*.05,para:'baixo'}):'').join('')
   +(t>vo?poeTira(t,vo+.1,b,72,800,150,-2,'perto',{cor:C.ver,tin:C.pap})+em(mist(760,620,suave(lim((doze(t)-vo-.3)/.5))),262,bota(t,{x:0,y:0,w:270,h:260,g:-4,t0:vo+.2,de:'perto',dur:.3,sd:8},()=>peca(corta(266,256,14,1.700),C.pap,tex(266,6,50,4)+`<path d="M26 110H200" stroke="${C.ver}" stroke-width="12" stroke-linecap="round"/>`))+em(330,190,O.lixa(),-14)):'')
   +poeTira(t,s.c+.15,a,56,640,30,-1.500,'esq',{cor:C.tin,tin:C.am})},
// 7. a madeira é sua
(t,s)=>{const[a,b,c]=s.d,ac=s.q('acabamento')-.3,ex=s.f(1)-.1,tr=s.q('três')-.3;
  return t<ex+.3?voo(t,[640,350,1.140],[ac,640,330,1.040,.9])(O.painel()+O.madeira(552)+bota(t,{x:510,y:178,w:260,h:380,t0:s.c+.03,de:'baixo',dur:.36,t1:ex-.03,para:'esq',sd:3},()=>O.cadeira(1))+O.brilho(t,[[480,220,24],[800,310,30],[780,200,18]],C.am)+(t>ac?bota(t,{x:850,y:476,w:150,h:76,t0:ac,de:'dir',dur:.3,sd:4},()=>O.lixa()):''))
     +poeTira(t,s.c+.1,a,70,300,60,-2,'esq',{cor:C.am,t1:ex-.05,para:'cima'})+(t>ac?poeTira(t,ac+.1,b,44,1010,330,2,'dir',{cor:C.pap,t1:ex-.05,para:'cima'}):'')
   :voo(t,[640,330,1.040],[tr,720,320,1.100,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+bota(t,{x:170,y:170,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +(t>tr?bota(t,{x:560,y:190,w:560,h:220,g:1.500,t0:tr,de:'perto',dur:.32,sd:6},()=>O.balao(c,540,82,C.pap,C.tin,'esq',5)):''))}];
CENAS['linkedin-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['linkedin-teoria'].capa={cena:0,t:s=>s.fim-.3};}
