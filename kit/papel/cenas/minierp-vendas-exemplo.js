// A torta que falta quatro centavos: a conta do menor preço, as três saídas e a mensagem para a Lúcia.
{const et=(s,cor,w,z=46,h=84,tin=C.pap)=>peca(corta(w,h,s.length+2,1.700),cor,txt(s,w/2,h*.5+z*.34,z,{a:'middle',cor:tin})),P=[()=>em(0,0,O.potinho(),0,.620),()=>em(40,44,O.brigadeiro(36)),()=>em(0,10,O.fatia(),0,.520),()=>em(0,-2,O.bolo(),0,.400),()=>em(18,-8,O.suco(),0,.560)];
CENAS['minierp-vendas-exemplo']=[
// 1. todo mundo cobra isso
(t,s)=>{const[a,b]=s.d,do_=s.q('doze')-.35,mu=s.q('mundo')-.4,ot=s.q('otávio')-.35;
  return voo(t,[560,336,1.120],[ot,640,346,1.030,.9])(O.cozinha()
   +bota(t,{x:330,y:236,w:420,h:300,t0:s.c+.03,de:'baixo',dur:.36,sd:3},()=>em(0,0,O.fatia(),0,2.100))
   +(t>do_?bota(t,{x:650,y:186,w:270,h:112,g:5,t0:do_,de:'dir',dur:.28,sd:4},()=>et(a,C.am,270,60,110,C.tin)):'')
   +(t>mu&&t<ot+.1?lista(3,i=>bota(t,{x:[120,150,800][i],y:[200,330,360][i],w:210,h:100,t0:mu+i*.14,de:['esq','esq','dir'][i],dur:.26,sd:i+5,t1:ot,para:i<2?'esq':'dir'},()=>O.balao(a,210,38,C.pap,C.tin,i<2?'dir':'esq'))):'')
   +(t>ot?bota(t,{x:930,y:262,w:280,h:330,t0:ot,de:'dir',dur:.34,sd:9},()=>em(0,0,O.tres('otavio',t,{boca:3,olha:-1}),0,1.080)):''))
   +(t>mu?poeTira(t,mu+.1,t<ot?b:b,62,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 2. o pedido
(t,s)=>{const L=s.d.flat(),h=[s.f(1)-.1,s.q('produto')-.7,s.q('mostre')-.5],cu=s.q('custos')-.5,tx=s.q('taxa')-.4,me=s.q('metade')-.4,fim=h[0]-.25;
  return voo(t,[560,344,1.060],[h[0],640,344,1.030,1])(O.madeira(-400)+O.pedido(t,s,L,t<fim?[99,99,99]:h,[C.ver,C.tin,C.tin])
   +[['5 custos',C.ver,cu,300,220,-3],['a taxa',C.azu,tx,620,300,2],['metade para a loja',C.fol,me,380,410,-2]].map(([x,c,k,X,Y,g],i)=>t>k?bota(t,{x:X,y:Y,w:i===2?520:300,h:92,g,t0:k,de:'dir',dur:.28,sd:i+6,t1:fim+i*.04,para:'dir'},()=>et(x,c,i===2?520:300,48,90)):'').join(''))},
// 3. quatro passam, uma não
(t,s)=>{const[N,pa,re,mi]=s.d,q=s.q('quatro')-.3,to=s.q('torta')-.4,mn=s.q('mínimo')-.4,fa=s.q('faltam')-.3;
  return voo(t,[520,340,1.100],[to,640,350,1.030,1])(O.cortica()
   +N.map((n,i)=>bota(t,{x:110,y:164+i*82,w:620,h:78,t0:s.c+.03+i*.06,de:'esq',dur:.26,sd:i+3,mudo:i%2},()=>peca(corta(614,74,i+3,1.500),i===2&&t>to?'#ffe2dc':C.pap,`<svg x="16" y="2" width="110" height="70" viewBox="0 0 110 96">${P[i]()}</svg>`+txt(n,140,50,40))
     +(i!==2&&t>q+i*.15?bota(t,{x:470,y:12,w:130,h:52,t0:q+i*.15,de:'perto',dur:.2,sd:i+20,mudo:i%2},()=>peca(corta(128,50,i+9,1.200),C.fol,txt(pa,64,36,32,{a:'middle',cor:C.pap}))):'')
     +(i===2&&t>to?bota(t,{x:470,y:12,w:130,h:52,t0:to,de:'perto',dur:.22,sd:25},()=>peca(corta(128,50,19,1.200),C.ver,txt(re,64,36,32,{a:'middle',cor:C.pap}))):''))).join('')
   +(t>mn-.5?bota(t,{x:800,y:190,w:350,h:110,g:-2,t0:mn-.5,de:'dir',dur:.3,sd:30},()=>et('hoje: 12,00',C.am,350,52,108,C.tin)):'')
   +(t>mn?bota(t,{x:800,y:324,w:350,h:110,g:2,t0:mn,de:'dir',dur:.3,sd:31},()=>et('mínimo: '+mi,C.ver,350,48,108)):''))
   +(t>fa?poeTira(t,fa,'faltam 4 centavos',50,985,430,-2,'baixo',{cor:C.tin,tin:C.am}):'')+poeTira(t,s.c+.4,'o menor preço',58,640,22,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 4. três saídas
(t,s)=>{const L=s.d,re=s.q('repete')-.4,tr=s.q('três')-.4,h=[s.q('preço')-.45,s.q('custo')-.45,s.q('oferecer')-.35];
  return voo(t,[640,330,1.080],[tr,640,346,1.030,.9])(O.listras('#f3e3c4','#f8ecd4')
   +(t<tr+.3?lista(12,i=>{const k=i<2?s.c+.05+i*.1:re+(i-2)*.07;return t>k?bota(t,{x:150+(i%6)*168,y:190+Math.floor(i/6)*170,w:130,h:110,t0:k,de:'cima',dur:.22,sd:i+3,mudo:i%3>0,t1:tr-.1+i*.015,para:'baixo'},()=>em(0,0,O.fatia(),0,.640)+txt('−0,04',62,122,32,{a:'middle',cor:C.ver})):''}):'')
   +(t>tr?L.map((n,i)=>bota(t,{x:120+i*360,y:180,w:320,h:370,t0:tr+.05+i*.12,de:'baixo',dur:.32,sd:i+20},()=>recorta(`<path d="M0 0H320V370H0Z" fill="${C.mad}"/>`)+(t>h[i]?`<path d="M26 26H294V370H26Z" fill="${[C.am,C.ros,C.ceu][i]}"/>`+txt(n,160,92,50,{a:'middle'})+[()=>em(50,136,O.etiqueta('12,50',C.ver,40),0,1.150),()=>em(64,150,O.fatia(C.mar),0,1),()=>em(100,126,O.celular(txt('Pix',60,90,42,{a:'middle',cor:C.pet}),120,200))][i]():`<path d="M26 26H294V370H26Z" fill="${C.mae}"/><circle cx="262" cy="196" r="13" fill="${C.am}"/>`))).join(''):''))
   +(t<tr?poeTira(t,re,'em cada fatia',62,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap,t1:tr-.1,para:'cima'}):poeTira(t,tr+.1,'três saídas',66,640,26,-1.500,'cima',{cor:C.tin,tin:C.am}))},
// 5. doze e cinquenta
(t,s)=>{const[p,a,x,b,y]=s.d,dz=s.q('cinquenta')-.5,so=s.q('sobram')-.3,px=s.q('pix')-.3,no=s.q('noventa')-.6,bar=(Y,v,n,cor,k,mostra)=>`<path d="M250 ${Y}H${n1(250+lim((doze(t)-k)/.5)*v*104)}V${Y+84}H250Z" fill="${cor}"/>`+txt(n,230,Y+56,40,{a:'end'})+(mostra?txt('R$ '+[x,y][Y>300?1:0],n1(270+v*104),Y+60,56,{cor:C.tin}):'');
  return voo(t,[560,336,1.100],[so,640,346,1.030,1])(O.quadriculado()
   +bota(t,{x:980,y:164,w:160,h:110,t0:s.c+.03,de:'dir',dur:.34,sd:3},()=>em(0,0,O.fatia(),0,.820))
   +(t>dz?bota(t,{x:120,y:164,w:330,h:96,g:-2,t0:dz,de:'esq',dur:.28,sd:4},()=>et('R$ '+p,C.am,330,60,94,C.tin)):'')
   +(t>so?bar(290,6.46,a,C.ver,so,t>so+.6):'')+(t>px?bar(410,6.9,b,C.pet,px,t>no):''))
   +poeTira(t,s.c+.35,'quanto sobra?',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 6. a pergunta
(t,s)=>{const[q]=s.d,pe=s.q('pede')-.3;
  return voo(t,[640,336,1.080],[pe,640,344,1.030,.9])(O.cozinha('#cfe0d4','#e0ece3')
   +bota(t,{x:240,y:180,w:250,h:310,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>em(0,0,O.tres('otavio',t,{boca:2,olha:1}),0,1.040))
   +bota(t,{x:800,y:180,w:250,h:310,t0:s.c+.14,de:'dir',dur:.34,sd:4},()=>em(0,0,O.gente({pele:'#6b432c',cabelo:'#1d120c',tipo:'black',roupa:C.am,boca:t>pe?4:1,olha:-1,brinco:C.pap,pisca:pisca(t)}),0,1.040))
   +bota(t,{x:130,y:430,w:1030,h:210,t0:s.c+.08,de:'baixo',dur:.34,sd:5},()=>O.vitrine(1030))
   +(t>pe?bota(t,{x:520,y:176,w:270,h:150,t0:pe,de:'baixo',dur:.28,sd:6},()=>O.balao(q,290,46,C.pap,C.tin,'dir')):''))
   +poeTira(t,s.c+.4,'no balcão',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 7. a mensagem
(t,s)=>{const L=s.d,lu=s.q('lúcia')-.3,h=[s.f(1)-.1,s.q('ficaram')-.3,s.q('qualquer')-.3];
  return voo(t,[700,336,1.090],[h[0],640,346,1.030,1])(O.listras('#f6dad4','#fae6e1')
   +bota(t,{x:120,y:180,w:300,h:390,t0:s.c+.06,de:'esq',dur:.36,sd:3},()=>em(0,0,O.gente({pele:'#e0a980',cabelo:'#b06a2e',tipo:'chanel',roupa:C.mos,brinco:C.ver,boca:t>h[2]?1:2,olha:1,pisca:pisca(t)}),0,1.220))
   +bota(t,{x:480,y:194,w:690,h:376,g:-1,t0:s.c+.16,de:'dir',dur:.36,sd:4},()=>O.celular(L.map((x,i)=>t>h[i]?bota(t,{x:44,y:32+i*110,w:600,h:92,t0:h[i],de:'baixo',dur:.24,sd:i+6},()=>peca(corta(600,90,i+6,1.300),C.fol,txt(x[0],300,58,i===0?36:38,{a:'middle',cor:C.pap}))):'').join(''),690,376)))
   +poeTira(t,lu,'lembrar com carinho',62,820,26,-1.500,'cima',{cor:C.ver,tin:C.pap})},
// 8. o laboratório
(t,s)=>{const[l,e]=s.d,pr=s.q('pressa')-.3,qu=s.q('quatro')-.4,si=s.q('simulador')-.5,pd=s.q('produto')-.4;
  return voo(t,[640,336,1.080],[qu,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:120,y:200,w:280,h:360,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,busto('exemplo',t,0),0,1.040))
   +bota(t,{x:470,y:170,w:400,h:400,g:-2,t0:s.c+.14,de:'baixo',dur:.36,sd:4},()=>peca(corta(394,394,8,2),C.pap,`<path d="M0 0H392V62H0Z" fill="${C.pet}"/>`+txt(l,30,44,36,{cor:C.pap})+['Bolo de pote, 2','Torta, 4: 4,80','Bolo, 1: 85,00','Suco, 2: fiado'].map((x,i)=>mao(x,196,122+i*78,44,C.tin)).join('')))
   +(t>qu?em(700+Math.sin(doze(t)*1.4)*90,350+Math.cos(doze(t)*1.1)*70,O.lupa(74,'',14),0,.900):'')
   +(t>si-.6?bota(t,{x:910,y:230,w:260,h:260,g:2,t0:Math.max(si-.6,pd),de:'dir',dur:.32,sd:9},()=>peca(corta(254,254,9,1.800),C.am,txt('o seu',127,56,36,{a:'middle'})+[.35,.7,.5].map((q,i)=>`<path d="M30 ${104+i*50}H224" stroke="${C.tin}" stroke-width="7" stroke-linecap="round" opacity=".4"/><circle cx="${n1(30+194*(q+.14*Math.sin(doze(t)*2+i)))}" cy="${104+i*50}" r="15" fill="${C.ver}"/>`).join(''))):''))
   +(t>qu?poeTira(t,qu+.1,e,66,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,pr,'com pressa',62,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:qu,para:'cima'}))}];
CENAS['minierp-vendas-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo',6:'dir',7:'baixo'};
CENAS['minierp-vendas-exemplo'].capa={cena:0,t:s=>s.fim-.2};}
