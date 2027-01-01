// A cozinha organizada: cada coisa em uma prateleira, cada fato em uma aba.
{const saco=(s,cor='#f3ead6')=>recorta(`<path d="M12 0H112L124 148Q62 162 0 148Z" fill="${cor}"/><path d="M12 2Q62 20 112 2L106-18H18Z" fill="${C.mae}"/>`)+txt(s,62,92,s.length>6?25:30,{a:'middle'}),
nicho=(nome,d='',w=360,h=370)=>recorta(`<path d="M0 0H${w}V${h}H0Z" fill="${C.mad}"/>`)+`<path d="M20 92H${w-20}V${h-26}H20Z" fill="#5a3820"/>`+(nome?txt(nome,w/2,64,46,{a:'middle',cor:C.pap}):'')+d,
loja=()=>recorta(`<path d="M0 90H560V400H0Z" fill="#f1e2c8"/><path d="M-14 60H574V130H-14Z" fill="${C.ver}"/>`)+lista(7,i=>`<path d="M${i*84-14} 130H${i*84+28}V168Q${i*84+7} 184 ${i*84-14} 168Z" fill="${C.pap}"/>`)+`<path d="M40 200H330V340H40Z" fill="#a9cbd6"/><path d="M390 200H510V400H390Z" fill="${C.pet}"/>`+em(70,226,O.potinho(),0,.760)+em(180,250,O.fatia(),0,.700);
CENAS['minierp-teoria']=[
// 1. a cozinha bagunçada
(t,s)=>{const[a,b]=s.d,ig=s.q('igual')-.3,di=s.q('dinheiro')-.45;
  return voo(t,[520,336,1.110],[ig,640,344,1.030,1])(O.cozinha()
   +bota(t,{x:110,y:198,w:660,h:336,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.estante(2,660,156))
   +[['café',140,200,-7],['?',270,202,9],['açúcar',410,196,-12],['?',560,206,15],['sal',150,354,13],['?',300,358,-8],['fermento',440,352,7],['?',590,362,-16]].map(([n,x,y,g],i)=>bota(t,{x,y,w:124,h:150,g,t0:s.c+.14+i*.07,de:i%2?'cima':'esq',dur:.24,sd:i+4,mudo:i%2},()=>saco(n,['#f3ead6','#dcc7a4','#e9dcc0'][i%3]))).join('')
   +bota(t,{x:850,y:178,w:300,h:390,t0:s.c+.1,de:'dir',dur:.36,sd:12},()=>em(0,0,O.tres('joana',t,{boca:t>di?4:3,olha:-1}),0,1.300))
   +(t>di?salta(t,di,.5,[1000,-120],[640,470],0,()=>em(-115,-56,O.cedula('?')),{g:-9,gira:120}):''))
   +poeTira(t,s.c+.34,a,72,t<di?640:640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:di-.1,para:'cima'})
   +(t>di?poeTira(t,di+.08,b,84,640,26,-2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 2. um fato, uma vez
(t,s)=>{const[a,b,pr,ve]=s.d,um=s.q('fato')-.3,vz=s.q('vez')-.35,mo=s.q('mora')-.5,lu=s.q('lugar')-.3,vd=s.q('venda')-.5,card=(x,cor,tin)=>peca(corta(250,116,x.length,1.800),cor,txt(x,125,78,52,{a:'middle',cor:tin}));
  return voo(t,[640,300,1.120],[mo,640,350,1.030,.9])(O.cozinha()
   +(t>mo?[0,1].map(i=>bota(t,{x:190+i*500,y:236,w:400,h:310,t0:mo+i*.12,de:'baixo',dur:.34,sd:i+20},()=>nicho('','',400,310)+`<path d="M20 20H380V284H20Z" fill="#5a3820"/>`)).join(''):'')
   +[[110,240,-6],[515,214,3],[900,248,7]].map(([x,y,g],i)=>i!==1||t<lu?bota(t,{x,y,w:250,h:116,g,t0:s.c+.03+i*.13,de:['esq','cima','dir'][i],dur:.28,sd:i+3,t1:i===1?1e9:vz+.15+i*.08,para:i?'dir':'esq'},()=>card(pr,C.am,C.tin)):'').join('')
   +(t>vz&&t<vz+1.300?xis(t,vz+.05,80,300,26)+xis(t,vz+.12,1196,306,26):'')
   +(t>=lu?salta(t,lu,.42,[515,214],[265,338],60,()=>card(pr,C.am,C.tin),{g:-2,gira:5}):'')
   +(t>vd?salta(t,vd,.45,[760,-160],[765,338],0,()=>card(ve,C.ver,C.pap),{g:2,gira:30}):''))
   +(t>um?poeTira(t,um,a,80,430,24,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>vz?poeTira(t,vz,b,80,850,30,1.500,'dir',{cor:C.ver,tin:C.pap}):'')},
// 3. três prateleiras para escrever
(t,s)=>{const L=s.d,h=[s.q('produtos')-.35,s.q('movimentos')-.35,s.q('contas')-.35],D=[()=>em(34,226,O.potinho(),0,.800)+em(144,262,O.fatia(),0,.620)+em(266,214,O.suco(),0,.700),
   q=>lista(3,i=>em(76+i*100+Math.sin(doze(q)*3+i)*5,196,O.brigadeiro(38)))+seta(q,h[1]+.5,[52,294],[180,322],[306,290],{cor:C.am,esp:12}),
   ()=>em(38,128,O.calendario('22',C.ver,54),-3,1)+em(190,120,peca(corta(128,176,9,1.400),C.pap,lista(4,i=>`<path d="M16 ${34+i*26}H${i%2?84:110}" stroke="${C.cin}" stroke-width="8"/>`)+txt('R$',64,158,34,{a:'middle',cor:C.ver})),4,1)];
  return voo(t,[640,352,1.100],[h[1],640,352,1.040,1])(O.cozinha()
   +L.map((n,i)=>bota(t,{x:72+i*388,y:172,w:360,h:370,t0:s.c+.03+i*.12,de:'baixo',dur:.32,sd:i+3},()=>nicho(t>h[i]?n:'',t>h[i]+.1?D[i](t):''))).join(''))
   +poeTira(t,s.c+.45,'você escreve',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 4. três que calculam
(t,s)=>{const L=s.d,h=[s.q('estoque')-.35,s.q('caixa')-.35,s.q('painel')-.35],ni=s.q('ninguém')-.4,es=s.q('estranho')-.5,er=s.q('erro')-.3,N=['Produtos','Movimentos','Contas'];
  return voo(t,[640,330,1.100],[es,640,366,1.020,.9])(fundo(C.am,pontos('#e9b012',-60,-60,44,32,21,8))
   +L.map((n,i)=>bota(t,{x:130+i*350,y:176,w:300,h:250,g:[-1.500,1,-1][i],t0:s.c+.03+i*.14,de:'cima',dur:.32,sd:i+3},()=>O.conta(t,t>h[i]?n:'',t>h[i]?[17,370,494][i]+(t<h[i]+.8?Math.floor(doze(t)*31)%9:0):'···',[C.pet,C.azu,C.ver][i],t>es&&i===1?0:1))).join('')
   +(t>ni&&t<es?bota(t,{x:690,y:330,w:200,h:240,t0:ni,de:'baixo',dur:.3,sd:9},()=>em(0,Math.sin(doze(t)*5)*8,O.dedo(),0,1))+xis(t,ni+.5,610,500,34):'')
   +(t>er?N.map((n,i)=>bota(t,{x:130+i*350,y:482,w:300,h:76,g:[1,-1,1.500][i],t0:er+i*.12,de:'baixo',dur:.28,sd:i+12},()=>peca(corta(296,72,i+12,1.500),C.pap,txt(n,148,50,40,{a:'middle'})))).join('')+seta(t,er+.45,[630,432],[600,456],[640,478],{cor:C.ver,esp:10}):''))
   +poeTira(t,s.c+.5,t<ni?'calculam sozinhas':'calculam sozinhas',62,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:es-.1,para:'cima'})
   +(t>es?poeTira(t,es,'número estranho?',62,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 5. o movimento contrário
(t,s)=>{const[A,B,m]=s.d,ap=s.q('apague')-.3,li=s.q('linha')-.4,si=s.q('menos')-.3,mo=s.q('motivo')-.4,hi=s.q('inteira')-.25;
  return voo(t,[520,340,1.120],[li,640,350,1.030,1])(O.cortica()
   +bota(t,{x:130,y:196,w:1010,h:300,g:-1,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.planilha([200,300,440],[[A[0],A[1],''],t>li?[B[0],t>si?B[1]:'',t>mo?m:'']:['','',''],['','','']],{h:88,z:42,pinta:(i,j)=>i===1&&t>li?'#fff0bd':''}))
   +(t>ap&&t<li+.2?bota(t,{x:800,y:200,w:210,h:96,g:-14,t0:ap,de:'dir',dur:.28,sd:8,t1:li-.1,para:'dir'},()=>recorta(`<path d="M0 0H140V90H0Z" fill="${C.ros}"/><path d="M136 0H210V90H136Z" fill="${C.azu}"/>`))+(t<li-.1?xis(t,ap+.25,1066,250,34):''):'')
   +(t>hi?certo(t,hi,1180,440,34,{esp:16}):''))
   +(t>ap?poeTira(t,ap+.1,'nada se apaga',76,640,28,-2,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.3,'errou uma venda?',66,640,30,-1.500,'cima',{cor:C.tin,tin:C.am,t1:ap-.1,para:'cima'}))},
// 6. a pergunta
(t,s)=>{const[a,b]=s.d,tr=s.q('três')-.4,px=s.q('pix')-.4;
  return voo(t,[600,336,1.080],[px,640,344,1.030,.9])(O.cozinha('#cfe0d4','#e0ece3')
   +bota(t,{x:230,y:170,w:250,h:310,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>em(0,0,O.tres('joana',t,{boca:2,olha:1}),0,1.060))
   +bota(t,{x:130,y:430,w:1030,h:210,t0:s.c+.1,de:'baixo',dur:.34,sd:4},()=>O.vitrine(1030))
   +lista(3,i=>t>tr+i*.16?salta(t,tr+i*.16,.4,[420,300],[540+i*136,284],70,()=>O.potinho([C.ver,C.am,C.azu][i]),{som:'clique'}):'')
   +(t>px?bota(t,{x:966,y:182,w:170,h:270,g:5,t0:px,de:'dir',dur:.34,sd:9},()=>em(0,0,O.celular(txt('Pix',85,120,56,{a:'middle',cor:C.pet})+(t>px+.4?certo(t,px+.4,85,180,26):''),170,270))):''))
   +poeTira(t,tr+.1,a,64,500,26,-1.500,'cima',{cor:C.tin,tin:C.am})+(t>px?poeTira(t,px+.1,b,58,980,30,2,'dir',{cor:C.pet,tin:C.pap}):'')},
// 7. o que ela não faz, e o que não guardar
(t,s)=>{const[nf,nc]=s.d,em_=s.q('emissor')-.4,co=s.q('contabilidade')-.4,cl=s.q('cliente')-.3,no=s.q('nome')-.3,F=['CPF','endereço','nº do cartão'];
  return voo(t,[420,330,1.100],[em_,640,344,1.030,1])(O.listras('#e7dcc4','#efe6d3')
   +(t<cl+.4?bota(t,{x:130,y:170,w:270,h:340,g:-3,t0:s.c+.03,de:'esq',dur:.36,sd:3,t1:cl,para:'esq'},()=>peca(corta(266,336,11,1.800),C.pap,txt(nf,133,58,38,{a:'middle',cor:C.ver})+lista(6,i=>`<path d="M26 ${96+i*32}H${i%2?180:238}" stroke="${C.cin}" stroke-width="9"/>`)+txt('R$',200,312,40,{a:'middle'})))
     +(t>em_?seta(t,em_,[420,300],[500,262],[590,290],{cor:C.ver,esp:12})+bota(t,{x:610,y:190,w:270,h:300,t0:em_+.1,de:'baixo',dur:.34,sd:4,t1:cl+.04},()=>recorta(`<path d="M0 90L135 0L270 90V300H0Z" fill="#e3d6bb"/>`)+`<path d="M34 120H62V270H34ZM100 120H128V270H100ZM160 120H188V270H160ZM214 120H242V270H214ZM0 270H270V300H0Z" fill="${C.cin}"/>`+txt('emissor',135,80,32,{a:'middle',cor:C.pet})):'')
     +(t>co?bota(t,{x:920,y:190,w:260,h:330,t0:co,de:'dir',dur:.34,sd:5,t1:cl+.08,para:'dir'},()=>em(0,0,O.gente({pele:'#c98a5e',cabelo:'#2a1a12',tipo:'chanel',roupa:C.azu,oculos:1,boca:2,pisca:pisca(t)}),0,1.080)):''):'')
   +(t>cl?bota(t,{x:400,y:170,w:480,h:230,g:-1,t0:cl+.1,de:'baixo',dur:.34,sd:6},()=>peca(corta(474,226,16,2),C.am,`<path d="M0 0H472V58H0Z" fill="${C.tin}"/>`+txt('cliente',26,42,36,{cor:C.pap})+txt('Lúcia',40,124,50)+txt('telefone',40,190,44)+(t>no?certo(t,no+.2,404,112,24)+certo(t,no+.5,404,178,24):''))):'')
   +(t>no?F.map((x,i)=>bota(t,{x:190+i*310,y:448,w:280,h:82,g:[-3,2,-2][i],t0:cl+.3+i*.1,de:'baixo',dur:.26,sd:i+8,t1:no+.7+i*.14},()=>peca(corta(276,78,i+30,1.500),C.pap,txt(x,138,54,38,{a:'middle',cor:C.tin})))).join(''):''))
   +(t<cl?poeTira(t,s.c+.35,'não emite nota',68,640,26,-2,'cima',{cor:C.ver,tin:C.pap,t1:cl-.1,para:'cima'}):poeTira(t,no,'só '+nc,68,640,26,-1.500,'cima',{cor:C.fol,tin:C.pap}))},
// 8. cinco produtos e a confeitaria
(t,s)=>{const[c5,tc]=s.d,ci=s.q('cinco')-.3,P=[()=>O.potinho(),()=>em(60,92,O.brigadeiro(52)),()=>em(0,20,O.fatia(),0,.900),()=>em(0,-28,O.bolo(),0,.780),()=>em(20,-34,O.suco())],X=[150,330,500,700,950],v=s.f(1)-.1;
  return voo(t,[640,330,1.080],[v,640,350,1.030,.9])(O.cozinha()
   +bota(t,{x:110,y:190,w:1060,h:190,t0:s.c+.03,de:'esq',dur:.34,sd:3,t1:v,para:'cima'},()=>O.estante(1,1060,210))
   +P.map((p,i)=>t>ci+i*.17&&t<v+.4?bota(t,{x:X[i],y:238,w:180,h:150,t0:ci+i*.17,de:'cima',dur:.26,sd:i+4,t1:v+.03*i,para:'cima'},p):'').join('')
   +(t>v?bota(t,{x:190,y:160,w:560,h:400,t0:v+.1,de:'baixo',dur:.38,sd:9},()=>loja()+txt(tc,280,110,52,{a:'middle',cor:C.pap}))+bota(t,{x:850,y:236,w:300,h:340,t0:v+.35,de:'dir',dur:.36,sd:10},()=>em(0,0,busto('exemplo',t,0),0,1.060)):''))
   +(t<v?poeTira(t,ci+.1,c5,78,640,28,-2,'cima',{cor:C.tin,tin:C.am,t1:v-.1,para:'cima'}):'')}];
CENAS['minierp-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['minierp-teoria'].capa={cena:2,t:s=>s.fim-.2};}
