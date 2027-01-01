// Os brigadeiros que sumiram: achar a causa sem procurar culpado, e sair com a lista do que repor.
{const et=(s,cor,w,z=46,h=84,tin=C.pap)=>peca(corta(w,h,s.length+4,1.700),cor,txt(s,w/2,h*.5+z*.34,z,{a:'middle',cor:tin})),
noite=()=>fundo('#33475c',memo('noi14',()=>lista(23,i=>`<path d="M${i*92-400} -300V900M-500 ${i*92-180}H1800" stroke="#3d536a" stroke-width="5"/>`))),
caixote=(div,doces,am=0)=>recorta(`<path d="M0 30H420V220H0Z" fill="#b5793f"/><path d="M0 30L30 0H390L420 30Z" fill="#8d5a2b"/>`)+`<path d="M18 44H402V204H18Z" fill="#7c4c25"/>`+(div?lista(3,i=>`<path d="M${114+i*96} 44V204" stroke="#d9a566" stroke-width="9"/>`)+`<path d="M18 124H402" stroke="#d9a566" stroke-width="9"/>`:'')+lista(doces,i=>{const x=66+(i%4)*96,y=86+Math.floor(i/4)*80,m=am&&[1,2,5,7].includes(i);return m?em(x+(i%2?9:-9),y+12,O.brigadeiro(32),i%2?28:-24,1.160,.560):em(x,y,O.brigadeiro(30))});
CENAS['minierp-estoque-exemplo']=[
// 1. trinta e quatro ou trinta
(t,s)=>{const[a,b,c]=s.d,di=s.q('diz')-.3,jo=s.q('joana')-.35,tr=s.q('conta')-.1,fa=s.q('faltam')-.3;
  return voo(t,[600,330,1.110],[jo,640,346,1.030,.9])(noite()
   +bota(t,{x:130,y:190,w:230,h:230,t0:s.c+.03,de:'cima',dur:.34,sd:3,t1:jo,para:'cima'},()=>em(115,115,O.relogio(7+doze(t)*.01,110)))
   +bota(t,{x:400,y:380,w:480,h:210,t0:s.c+.16,de:'baixo',dur:.34,sd:4},()=>O.vitrine(480))
   +(t>di?bota(t,{x:900,y:196,w:270,h:210,g:3,t0:di,de:'dir',dur:.32,sd:5},()=>peca(corta(264,204,7,1.900),C.pap,`<path d="M0 0H262V54H0Z" fill="${C.pet}"/>`+txt(a,131,39,36,{a:'middle',cor:C.pap})+txt(b,131,164,104,{a:'middle',cor:C.pet}))):'')
   +(t>jo?bota(t,{x:100,y:250,w:260,h:330,t0:jo+.1,de:'esq',dur:.34,sd:6},()=>em(0,0,O.tres('joana',t,{boca:3,olha:1}),0,1.060)):'')
   +(t>tr?bota(t,{x:350,y:196,w:220,h:150,t0:tr+.2,de:'baixo',dur:.28,sd:7},()=>O.balao(c,210,84,C.am,C.tin,'esq')):''))
   +(t>fa?poeTira(t,fa,'faltam 4',76,690,26,-2,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.4,'sábado, 19h',60,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:fa-.1,para:'cima'}))},
// 2. o pedido
(t,s)=>{const L=s.d.flat(),h=[s.q('liste')-.15,s.q('pergunta')-.4,s.q('testar')+.35,s.f(1)-.1];
  return voo(t,[560,344,1.060],[h[1],640,344,1.030,1])(O.madeira(-400)+O.pedido(t,s,L,h,[C.tin,C.tin,C.tin,C.ver],.62))},
// 3. duas perguntas
(t,s)=>{const[a,b]=s.d,pv=s.q('venda')-.5,na=s.q('não')-.2,se=s.q('segunda')-.3,cx=s.q('caixa')-.4,qu=s.q('quatro')-.3;
  return voo(t,[520,330,1.110],[se,640,346,1.030,1])(O.cortica()
   +bota(t,{x:120,y:190,w:500,h:110,g:-1.500,t0:s.c+.05,de:'esq',dur:.32,sd:3},()=>et('1. '+a,C.pap,500,44,104,C.tin))
   +(t>na?bota(t,{x:640,y:196,w:140,h:90,g:4,t0:na,de:'perto',dur:.24,sd:4},()=>et('não',C.cin,140,46,86,C.tin)):'')
   +(t>se?bota(t,{x:120,y:330,w:500,h:110,g:1,t0:se,de:'esq',dur:.32,sd:5},()=>et('2. '+b,C.pap,500,42,104,C.tin)):'')
   +(t>cx?bota(t,{x:740,y:320,w:430,h:230,g:1.500,t0:cx,de:'dir',dur:.34,sd:6},()=>caixote(0,8,1)):'')
   +(t>qu?[[902,418],[998,418],[902,498],[1094,498]].map(([x,y],i)=>risca(t,qu+i*.13,.24,laco(x,y,46,38,i+2),{cor:C.am,esp:8})).join(''):''))
   +(t>qu?poeTira(t,qu+.1,'4 amassados',66,820,26,-2,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.4,'uma pergunta por causa',56,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:qu-.1,para:'cima'}))},
// 4. uma linha nova
(t,s)=>{const[p,br,q,m,r]=s.d,pe=s.q('perda')-.35,qu=s.q('quatro')-.35,am=s.q('amassaram')-.35,cu=s.q('custo')-.35,tr=s.q('três')-.35;
  return voo(t,[520,336,1.110],[cu,640,346,1.030,1])(O.quadriculado()
   +bota(t,{x:120,y:180,w:1040,h:190,g:-.800,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.planilha([170,260,110,450],[[t>pe?p:'',t>qu?br:'',t>qu?q:'',t>am?m:''],['','','','']],{h:64,z:38,pinta:i=>i===0?'#fff0bd':''}))
   +(t>cu?lista(4,i=>bota(t,{x:130+i*110,y:424,w:100,h:110,t0:cu+i*.1,de:'baixo',dur:.24,sd:i+5},()=>em(48,48,O.brigadeiro(40),i%2?14:-10,1.060,.720)+txt('0,85',48,118,28,{a:'middle'}))):'')
   +(t>tr?bota(t,{x:640,y:408,w:420,h:140,g:-2,t0:tr,de:'dir',dur:.32,sd:9},()=>et('= '+r,C.am,420,86,136,C.tin)):''))
   +(t>cu?poeTira(t,cu,'pelo custo',66,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.35,'uma linha nova',60,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:cu-.1,para:'cima'}))},
// 5. a lista do que repor
(t,s)=>{const[N,D]=s.d,tr=s.q('três')-.4,qd=s.q('quantos')-.3,ag=s.q('aguenta')-.3,V=[.8,1.1,1.2],I=[()=>em(44,46,O.brigadeiro(38)),()=>em(0,14,O.fatia(),0,.520),()=>em(22,-6,O.suco(),0,.540)];
  return voo(t,[560,336,1.100],[qd,640,346,1.030,1])(O.cozinha()
   +N.map((n,i)=>t>tr+i*.16?bota(t,{x:110,y:180+i*128,w:420,h:112,t0:tr+i*.16,de:'esq',dur:.28,sd:i+3},()=>peca(corta(414,108,i+4,1.700),C.pap,em(14,6,I[i]())+txt(n,136,68,46))):'').join('')
   +(t>qd?`<path d="M560 168V560" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/><path d="M${560+440} 168V560" stroke="${C.ver}" stroke-width="6" stroke-dasharray="10 14"/>`+txt('1 dia',1000,592,32,{a:'middle',cor:C.ver})
     +V.map((v,i)=>{const k=qd+.1+i*.2,w=440*v*lim((doze(t)-k)/.5);return w>0?`<path d="M564 ${196+i*128}H${n1(564+w)}V${268+i*128}H564Z" fill="${v<1?C.ver:C.pet}"/>`+(t>ag?txt(D[i],n1(564+w-20),246+i*128,40,{a:'end',cor:C.pap}):''):''}).join(''):''))
   +poeTira(t,s.c+.35,t<qd?'o que repor':'o que repor',64,320,24,-1.500,'cima',{cor:C.tin,tin:C.am})+(t>qd?poeTira(t,qd,'quanto ainda dura',56,860,26,1.500,'dir',{cor:C.ver,tin:C.pap}):'')},
// 6. a pergunta
(t,s)=>{const L=s.d,um=s.q('um')-.4,I=[()=>em(90,92,O.brigadeiro(74)),()=>em(34,-4,O.suco(),0,1.080),()=>em(0,26,O.fatia(),0,1)];
  return voo(t,[640,336,1.080],[um,640,344,1.030,.9])(noite()
   +L.map((n,i)=>bota(t,{x:130+i*360,y:190,w:300,h:290,g:[-2,1,2][i],t0:s.c+.03+i*.13,de:'baixo',dur:.32,sd:i+3},()=>peca(corta(294,284,i+5,2),[C.am,C.ceu,C.ros][i],em(54,26,I[i]())+txt(n,147,258,44,{a:'middle'})))).join('')
   +(t>um?bota(t,{x:520,y:496,w:240,h:90,t0:um,de:'baixo',dur:.28,sd:8},()=>et('só um',C.ver,240,50,86)):''))
   +poeTira(t,s.c+.4,'hoje à noite',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 7. a caixa nova
(t,s)=>{const[a,b]=s.d,tr=s.q('trocada')-.35,dv=s.q('divisórias')-.35,co=s.q('contagem')-.3,ze=s.q('zero')-.35;
  return voo(t,[560,336,1.100],[dv,640,346,1.030,1])(O.cozinha('#cfe0d4','#e0ece3')
   +bota(t,{x:130,y:230,w:430,h:230,g:-3,t0:s.c+.03,de:'esq',dur:.34,sd:3,t1:tr,para:'esq'},()=>caixote(0,8,1))
   +(t>tr?bota(t,{x:130,y:200,w:600,h:330,t0:tr+.1,de:'baixo',dur:.34,sd:4},()=>em(0,0,caixote(1,t>dv?8:0),0,1.400)):'')
   +(t>co?bota(t,{x:800,y:210,w:360,h:150,g:2,t0:co,de:'dir',dur:.32,sd:5},()=>et('contagem',C.pap,360,56,146,C.pet)):'')
   +(t>ze?bota(t,{x:800,y:390,w:360,h:150,g:-2,t0:ze,de:'baixo',dur:.32,sd:6},()=>et(b,C.am,360,50,146,C.tin))+certo(t,ze+.35,1184,380,30,{esp:15}):''))
   +(t>tr?poeTira(t,tr+.15,a,68,430,24,-2,'cima',{cor:C.fol,tin:C.pap}):'')},
// 8. o laboratório
(t,s)=>{const[l,f]=s.d,de=s.q('decida')-.3,fe=s.q('feriado')-.4,ca=s.q('calcule')-.4;
  return voo(t,[640,336,1.080],[fe,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:120,y:200,w:280,h:360,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,busto('exemplo',t,0),0,1.040))
   +(t>de?bota(t,{x:470,y:210,w:330,h:120,g:-2,t0:de,de:'baixo',dur:.28,sd:4},()=>et('repor',C.ver,330,64,116))+bota(t,{x:470,y:360,w:330,h:120,g:2,t0:de+.14,de:'baixo',dur:.28,sd:5},()=>et('esperar',C.pet,330,64,116)):'')
   +(t>fe?bota(t,{x:880,y:190,w:260,h:290,g:4,t0:fe,de:'dir',dur:.32,sd:6,t1:ca+.3,para:'dir'},()=>em(0,0,O.calendario('25',C.ver,70),0,2)):'')
   +(t>ca+.3?bota(t,{x:860,y:200,w:310,h:300,g:-1.500,t0:ca+.35,de:'dir',dur:.32,sd:7},()=>peca(corta(304,294,9,1.900),C.pap,txt('o seu mínimo',152,58,38,{a:'middle',cor:C.pet})+['por dia','× espera','+ folga'].map((x,i)=>txt(x,40,124+i*62,40)+`<path d="M206 ${132+i*62}H270" stroke="${C.cin}" stroke-width="6"/>`).join(''))):''))
   +(t>fe&&t<ca+.3?poeTira(t,fe+.1,'cuidado: '+f,62,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap,t1:ca+.2,para:'cima'}):t<fe?poeTira(t,s.c+.4,l,62,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:fe,para:'cima'}):'')}];
CENAS['minierp-estoque-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo',6:'dir',7:'baixo'};
CENAS['minierp-estoque-exemplo'].capa={cena:0,t:s=>s.fim-.2};}
