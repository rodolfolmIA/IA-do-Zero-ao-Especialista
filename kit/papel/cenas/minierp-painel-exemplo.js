// Lucro de um lado, caixa do outro: por que os dois números discordam e qual decisão cabe na semana.
{const et=(s,cor,w,z=46,h=84,tin=C.pap)=>peca(corta(w,h,s.length+6,1.700),cor,txt(s,w/2,h*.5+z*.34,z,{a:'middle',cor:tin})),
noite=()=>fundo('#33475c',memo('noi14b',()=>lista(23,i=>`<path d="M${i*92-400} -300V900M-500 ${i*92-180}H1800" stroke="#3d536a" stroke-width="5"/>`))),
placar=(tit,num,cor,w=340,h=224)=>peca(corta(w,h,tit.length+9,2),C.pap,`<path d="M0 0H${w-2}V66H0Z" fill="${cor}"/>`+txt(tit,w/2,48,46,{a:'middle',cor:C.pap})+txt(num,w/2,164,84,{a:'middle',cor:num==='?'?C.cin:cor})),
maq=()=>recorta(`<path d="M0 20Q0 0 20 0H150Q170 0 170 20V250H0Z" fill="${C.tin}"/>`)+`<path d="M18 22H152V104H18Z" fill="#cfe2e8"/>`+lista(9,i=>`<rect x="${24+(i%3)*44}" y="${122+Math.floor(i/3)*40}" width="34" height="28" rx="6" fill="${i===8?C.fol:C.cin}"/>`)+txt('ok',85,80,50,{a:'middle',cor:C.fol});
CENAS['minierp-painel-exemplo']=[
// 1. dois números que discordam
(t,s)=>{const[a,av,b,bv]=s.d,pa=s.q('painel')-.4,lu=s.q('quatrocentos')-.35,cx=s.q('caixa')-.4,tr=s.q('trezentos')-.35,ot=s.q('otávio')-.35,er=s.q('errou')-.5;
  return voo(t,[520,336,1.110],[cx,640,346,1.030,1])(noite()
   +bota(t,{x:130,y:424,w:740,h:210,t0:s.c+.03,de:'baixo',dur:.34,sd:3},()=>O.vitrine(740))
   +(t>pa?bota(t,{x:130,y:178,w:340,h:224,g:-2,t0:pa,de:'esq',dur:.32,sd:4},()=>placar(a,t>lu?av:'?',C.ver)):'')
   +(t>cx?bota(t,{x:530,y:178,w:340,h:224,g:2,t0:cx,de:'cima',dur:.32,sd:5},()=>placar(b,t>tr?bv:'?',C.pet)):'')
   +(t>ot?bota(t,{x:940,y:250,w:260,h:330,t0:ot,de:'dir',dur:.34,sd:6},()=>em(0,0,O.tres('otavio',t,{boca:3,olha:-1}),0,1.080)):''))
   +(t>er?poeTira(t,er,'a planilha errou?',62,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.35,'sábado à noite',60,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:er-.1,para:'cima'}))},
// 2. o pedido
(t,s)=>{const L=s.d.flat(),h=[s.q('explique')-.2,s.q('como')-.15,s.q('tivesse')-.1],to=s.q('totais')-.4,no=s.q('nome')-.4,fim=h[0]-.3;
  return voo(t,[560,344,1.060],[h[0],640,344,1.030,1])(O.madeira(-400)+O.pedido(t,s,L,t<fim?[99,99,99]:h,[C.ver,C.tin,C.tin])
   +(t>to?bota(t,{x:330,y:236,w:420,h:104,g:-2,t0:to,de:'esq',dur:.28,sd:5,t1:fim,para:'esq'},()=>et('só os totais',C.fol,420,54,102)):'')
   +(t>no?bota(t,{x:330,y:372,w:420,h:104,g:1.500,t0:no,de:'dir',dur:.28,sd:6,t1:fim+.04,para:'dir'},()=>et('nome de cliente',C.cin,420,48,102,C.tin)):'')
   +(t>to+.3&&t<fim?certo(t,to+.3,800,284,28,{esp:14}):'')+(t>no+.3&&t<fim?xis(t,no+.3,800,424,28):''))},
// 3. o que ainda vem do cartão
(t,s)=>{const[c,v,q]=s.d,ca=s.q('cartão')-.4,se=s.q('seiscentos')-.4,ch=s.q('chegam')-.3,tr=s.q('trinta')-.3,k=suave(lim((doze(t)-ch)/1.300)),dia=1+Math.floor(29*lim((doze(t)-ch)/Math.max(.7,tr+.5-ch)));
  return voo(t,[520,336,1.110],[ch,640,346,1.030,1])(fundo(C.ceu,pontos('#a9cede',-60,-60,44,32,21,8))+`<path d="M-500 540H1800V900H-500Z" fill="#8fb39a"/>`
   +bota(t,{x:120,y:250,w:220,h:330,t0:s.c+.03,de:'baixo',dur:.34,sd:3},()=>em(0,0,maq(),0,1.240))
   +`<path d="M370 500Q600 450 850 500" stroke="${C.pap}" stroke-width="9" stroke-dasharray="4 24" stroke-linecap="round" fill="none" opacity="${t>se?1:0}"/>`
   +(t>se?bota(t,{x:n1(370+k*100),y:n1(330-Math.abs(Math.sin(doze(t)*4))*8),w:350,h:130,g:-3,t0:se,de:'esq',dur:.32,sd:4},()=>et(v,C.am,350,64,128,C.tin)):'')
   +(t>ch-.2?bota(t,{x:880,y:200,w:260,h:290,g:3,t0:ch-.2,de:'dir',dur:.32,sd:5},()=>em(0,0,O.calendario(String(dia),C.ver,66),0,2)):''))
   +(t>tr?poeTira(t,tr,q,64,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):t>ca?poeTira(t,ca,'no '+c,66,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:tr-.1,para:'cima'}):'')},
// 4. o que saiu da prateleira
(t,s)=>{const[u,uv,c,cv]=s.d,sa=s.q('saiu')-.4,us=s.q('usaram')-.35,oi=s.q('oitocentos')-.2,co=s.q('compraram')-.35,du=s.q('duzentos')-.2,X=i=>24+(i%4)*96,Y=i=>39+Math.floor(i/4)*160,b=(y,v,nome,val,cor,k,m,fora)=>t>k?txt(nome,620,y-14,44)+`<path d="M620 ${y}H${n1(620+540*v*lim((doze(t)-k)/.6))}V${y+84}H620Z" fill="${cor}"/>`+(t>m?txt(val,fora?620+540*v+22:620+540*v-24,y+60,54,{a:fora?'start':'end',cor:fora?C.tin:C.pap}):''):'';
  return voo(t,[460,336,1.120],[us,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:110,y:190,w:420,h:330,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>O.estante(2,420,160)+lista(8,i=>t<sa+i*.13?em(X(i),Y(i),O.potinho(i%3===1?C.am:C.ver),0,.720):''))
   +lista(8,i=>t>sa+i*.13&&t<sa+i*.13+.6?salta(t,sa+i*.13,.55,[110+X(i)+47,190+Y(i)+54],[1000+i*30,-120],60,()=>em(-47,-54,O.potinho(i%3===1?C.am:C.ver),0,.720),{gira:120,fica:0,som:i%3===0}):'')
   +b(238,1,u,uv,C.ver,us,oi,0)+b(420,281.4/828.1,c,cv,C.fol,co,du,1))
   +(t>us?'':poeTira(t,sa,'já estava pronto',60,800,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:us-.1,para:'cima'}))+(t>us?poeTira(t,us+.1,'em ingredientes',60,860,26,1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 5. o Pix passa na frente
(t,s)=>{const[a,v]=s.d,px=s.q('pix')-.35,an=s.q('antes')-.15,me=s.q('metade')-.35,tr=s.q('trezentos')-.4,mm=s.q('mesmo')-.3,k=suave(lim((doze(t)-an)/.5)),al=Math.sin(k*3.14)*46,c1=130+k*310,c2=440-k*310;
  return voo(t,[500,336,1.110],[me,640,346,1.030,1])(O.cozinha('#cfe0d4','#e0ece3')
   +['1º','2º'].map((n,i)=>txt(n,265+i*310,486,80,{a:'middle',cor:i?C.mad:C.tin})).join('')
   +bota(t,{x:n1(c1),y:n1(210+al),w:270,h:190,g:-2,t0:s.c+.05,de:'esq',dur:.3,sd:3},()=>et('cartão',C.azu,270,62,188))
   +bota(t,{x:n1(c2),y:n1(210-al),w:270,h:190,g:2,t0:s.c+.16,de:'baixo',dur:.3,sd:4},()=>et('Pix',C.fol,270,90,188))
   +(t>me?bota(t,{x:800,y:390,w:360,h:170,t0:me,de:'dir',dur:.34,sd:6},()=>O.caixaReg(1)):'')
   +(t>tr-.2?lista(3,i=>salta(t,tr-.2+i*.16,.45,[640,300],[890+i*90,420],130,()=>em(-58,-28,O.cedula('10'),0,.500),{fica:0,som:i===0})):'')
   +(t>tr?bota(t,{x:780,y:206,w:400,h:150,g:-2,t0:tr,de:'cima',dur:.32,sd:7},()=>et(v,C.am,400,76,146,C.tin)):''))
   +(t>mm?poeTira(t,mm,'no mesmo dia',64,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,px,a,66,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:mm-.1,para:'cima'}))},
// 6. a pergunta: três ideias boas
(t,s)=>{const L=s.d,id=s.q('três')-.4,bo=s.q('boas')-.3,I=[()=>em(100,0,O.celular(txt('Pix',60,92,42,{a:'middle',cor:C.pet}),120,200),0,.860),()=>em(96,12,O.potinho(),0,1),()=>em(70,30,O.fatia(),0,.940)];
  return voo(t,[640,336,1.090],[bo,640,344,1.030,.9])(O.listras('#f3e3c4','#f8ecd4')
   +L.map((n,i)=>{const k=i?id+i*.22:s.c+.05;return t>k?bota(t,{x:120+i*358,y:200,w:326,h:300,g:[-2,1,2][i],t0:k,de:'baixo',dur:.32,sd:i+3},()=>peca(corta(320,294,i+6,2),[C.ceu,C.ros,C.am][i],em(0,24,I[i]())+txt(n,160,262,44,{a:'middle'}))):''}).join('')
   +(t>bo?lista(3,i=>certo(t,bo+i*.12,426+i*358,206,26,{esp:14,s:C.fol})):''))
   +poeTira(t,s.c+.4,'três ideias',66,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 7. o ritual na parede
(t,s)=>{const[f,m]=s.d,fo=s.q('folha')-.4,pa=s.q('parede')-.3,de=s.q('dez')-.35,jo=s.q('joana')-.4,ot=s.q('otávio')-.4,N=['Vendas','Lucro','Caixa','Repor'];
  return voo(t,[480,336,1.120],[jo,640,346,1.030,.9])(O.cozinha()
   +bota(t,{x:110,y:236,w:320,h:330,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>O.fogao(t))
   +(t>fo?bota(t,{x:466,y:180,w:330,h:380,g:-1.500,t0:fo,de:'baixo',dur:.34,sd:4},()=>peca(corta(324,374,9,2),C.pap,`<path d="M0 0H322V72H0Z" fill="${C.pet}"/>`+txt(f,162,50,44,{a:'middle',cor:C.pap})+N.map((x,i)=>`<path d="M30 ${100+i*68}H66V${136+i*68}H30Z" fill="none" stroke="${C.tin}" stroke-width="5"/>`+txt(x,88,134+i*68,44)).join(''))
     +(t>pa?`<path d="M118 -20H206V16H118Z" fill="${C.am}" opacity=".85"/>`:'')):'')
   +(t>jo?N.map((x,i)=>certo(t,jo+.3+i*.22,516,298+i*68,20,{esp:10})).join(''):'')
   +(t>de?bota(t,{x:850,y:184,w:300,h:100,g:3,t0:de,de:'dir',dur:.28,sd:5},()=>et(m,C.am,300,64,98,C.tin)):'')
   +(t>jo?bota(t,{x:826,y:316,w:200,h:250,t0:jo,de:'baixo',dur:.32,sd:6},()=>em(0,0,O.tres('joana',t,{boca:4,olha:-1}),0,.830)):'')
   +(t>ot?bota(t,{x:1030,y:316,w:200,h:250,t0:ot,de:'dir',dur:.32,sd:7},()=>em(0,0,O.tres('otavio',t,{boca:1,olha:-1}),0,.830)):''))
   +(t>de?poeTira(t,de+.2,'todo sábado',60,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 8. o laboratório
(t,s)=>{const[l,a,b,c]=s.d,h=[s.q('lucro')-.35,s.q('caixa')-.35,s.q('dois')-.35],de=s.q('despensa')-.5,qu=s.q('qual')-.35,w=Math.sin(doze(t)*2);
  return voo(t,[600,336,1.100],[h[0],640,346,1.030,1])(O.cozinha()
   +bota(t,{x:110,y:210,w:280,h:360,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,busto('exemplo',t,0),0,1.020))
   +[a,b,c].map((x,i)=>t>h[i]&&t<de+.4?bota(t,{x:430+i*250,y:380,w:230,h:150,g:[-1,1,-1][i],t0:h[i],de:'baixo',dur:.3,sd:i+4,t1:de+i*.04,para:'baixo'},()=>et(x,[C.ver,C.pet,C.fol][i],230,58,146))+(t<de?salta(t,h[i]+.3,.5,[640+i*60,170],[545+i*250,330],60,()=>em(-50,-36,et('?',C.pap,100,58,72,C.tin)),{g:i%2?6:-5,som:i===0}):''):'').join('')
   +(t>de?bota(t,{x:440,y:180,w:720,h:390,g:-.800,t0:de+.1,de:'dir',dur:.34,sd:8},()=>peca(corta(714,384,9,2),C.pap,txt('despensa',40,72,42)+`<path d="M270 58H670" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/><circle cx="${n1(470+w*150)}" cy="58" r="24" fill="${C.am}" stroke="${C.tin}" stroke-width="5"/>`
     +[[a,C.ver,.740],[b,C.pet,.620]].map(([x,k,v],i)=>txt(x,40,196+i*120,48)+`<path d="M200 ${148+i*120}H${n1(200+470*v)}V${222+i*120}H200Z" fill="${k}"/>`+(t>qu?txt('?',n1(200+235*v),206+i*120,66,{a:'middle',cor:C.pap}):'')).join(''))):''))
   +(t>qu?poeTira(t,qu,'qual deles cai?',62,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.35,l,62,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:qu-.1,para:'cima'}))}];
CENAS['minierp-painel-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo',6:'dir',7:'baixo'};
CENAS['minierp-painel-exemplo'].capa={cena:0,t:s=>s.fim-.2};}
