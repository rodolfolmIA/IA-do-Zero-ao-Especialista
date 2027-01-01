// Bia e Carol: a dívida acabou, sobram cinquenta reais, e a conta mostra o degrau e o tempo.
{const sala=()=>O.listras('#8a7fa6','#978cb3')+O.madeira(552),bia=(t,o={})=>O.gente({...CASA2.bia,pisca:pisca(t),...o}),carol=(t,o={})=>O.gente({...CASA2.carol,pisca:pisca(t+1.400),...o});
CENAS['investir-exemplo']=[
// 1. a dívida acabou
(t,s)=>{const[a,d,p]=s.d,ca=s.q('dívida')-.45,ac=s.q('acabou')-.15,so=s.q('sobram')-.35;
  return voo(t,[640,352,1.090],[so,640,344,1.050,.8])(sala()
   +bota(t,{x:150,y:226,w:264,h:330,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,bia(t,{olha:1,boca:t>ac?1:0}),0,1.100))
   +bota(t,{x:870,y:226,w:264,h:330,t0:s.c+.14,de:'dir',dur:.38,sd:4},()=>em(0,0,carol(t,{olha:-1,boca:t>ac?1:0}),0,1.100))
   +(t>ca?bota(t,{x:512,y:220,w:260,h:340,g:-2,t0:ca,t1:so,para:'baixo',de:'cima',dur:.34,sd:5},()=>O.contrato('Cartão',{sd:6,linhas:6})+(t>ac?bota(t,{x:22,y:150,w:220,h:100,g:-12,t0:ac,de:'perto',dur:.2,sd:7},()=>`<path d="M4 4H212V92H4Z" fill="none" stroke="${C.ver}" stroke-width="10"/>`+txt(p,108,70,66,{a:'middle',cor:C.ver})):'')):'')
   +(t>so?bota(t,{x:508,y:172,w:270,h:130,g:-3,t0:so,de:'perto',dur:.26,sd:8},()=>em(0,0,O.cedula('50'),0,1.160)):''))
   +(t>so+.3?poeTira(t,so+.3,a,60,640,24,-1.500,'cima',{cor:C.tin,tin:C.am}):t<ca+.4?poeTira(t,s.c+.3,'Bia e Carol',66,640,26,-2,'cima',{cor:C.tin,tin:C.pap,t1:so-.1,para:'cima'}):'')},
// 2. o mês em quatro linhas
(t,s)=>{const[q,L,n]=s.d,h0=s.q('quatro')-.9,no=s.q('nome')-.3,nu=s.q('número')-.3,li=s.f(1)+.1;
  return voo(t,[700,340,1.080],[no-.1,620,340,1.030,.8])(O.quadriculado()
   +bota(t,{x:400,y:100,w:640,h:470,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>peca(corta(634,462,12,2),C.pap,txt(q,34,66,50)+`<path d="M34 86H590" stroke="${C.tin}" stroke-width="5"/>`
     +L.map((x,i)=>t>h0+i*.32?marca(t,h0+i*.32,30,112+i*62,8,44,{cor:C.am,d:.1,s:i+2})+txt(x,56,146+i*62,40,{f:'l'}):'').join('')
     +(t>li?bota(t,{x:30,y:364,w:500,h:76,g:-1,t0:li,de:'esq',dur:.3,sd:6},()=>peca(corta(492,72,14,1.600),C.ver,txt(n,24,49,42,{cor:C.pap}))):'')))
   +bota(t,{x:120,y:262,w:230,h:290,t0:s.c+.2,de:'esq',dur:.36,sd:4},()=>em(0,0,carol(t,{olha:1}),0,.960))
   +[['nome',no],['conta',nu]].map(([x,k],i)=>t>k?bota(t,{x:96+i*20,y:108+i*96,w:212,h:84,g:[-4,3][i],t0:k,de:'esq',dur:.28,sd:i+8},()=>peca(corta(204,78,i+15,1.600),C.pap,txt(x,22,54,46)))+xis(t,k+.4,262+i*20,148+i*96,26,{cor:C.ver,esp:14,s:i+2}):'').join(''))},
// 3. certa ou varia?
(t,s)=>{const[q,a,b]=s.d,pe=s.q('pergunta')-.2,ce=s.q('certa')-.35,va=s.q('varia')-.3,ma=s.q('maior')-.7,card=(x,nome,cor,k,M,z)=>t>k?bota(t,{x,y:196,w:500,h:366,g:x<600?-1:1,t0:k,de:x<600?'esq':'dir',dur:.36,sd:x},()=>peca(corta(494,358,x%9+3,2),cor,txt(nome,34,64,54)+M.map((n,i)=>em(30+i*58,330,O.moedas(n),0,.460)).join('')+(t>ma?bota(t,{x:314,y:338-230*z,w:180*z,h:230*z,t0:ma+(x>600?.25:0),de:'perto',dur:.28,sd:9},()=>em(0,0,O.pote('reserva',C.am,.7,32),0,z)):''))):'';
  return voo(t,[640,344,1.060],[ma,640,352,1.030,.9])(O.listras('#3b5f8a','#456b97')
   +card(120,a,C.ceu,ce,[6,6,6,6],.820)+card(664,b,C.ros,va,[9,3,12,5],1.240))
   +(t>pe?poeTira(t,pe,q,68,640,26,-2,'cima',{cor:C.pap}):bota(t,{x:560,y:60,w:160,h:200,t0:s.c+.05,t1:pe,para:'cima',de:'perto',dur:.24,sd:2},()=>txt('?',80,160,190,{a:'middle',cor:C.pap})))},
// 4. a conta da reserva
(t,s)=>{const[n,a,b,f]=s.d,cu=s.q('custa')-.3,ja=s.q('existem')-.35,fa=s.q('faltam')-.3,q=.25*suave(lim((doze(t)-ja-.1)/.6));
  return voo(t,[420,350,1.120],[cu-.2,640,344,1.030,.9])(O.cortica()
   +bota(t,{x:130,y:120,w:342,h:438,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>em(0,0,O.pote(n,C.am,q,34),0,1.900)+(t>fa?`<path d="M26 104H316V330H26Z" fill="none" stroke="${C.ver}" stroke-width="7" stroke-dasharray="18 13"/>`:''))
   +lista(4,i=>salta(t,ja+.05+i*.14,.4,[180+i*60,40],[260+i*24,470],40,()=>em(0,0,O.moedas(1),0,.500),{fica:0,som:'clique'}))
   +(t>cu-.15?bota(t,{x:600,y:116,w:540,h:450,g:1,t0:cu-.15,de:'dir',dur:.38,sd:5},()=>peca(corta(534,442,13,2),C.pap,txt('um mês',36,106,40,{f:'l'})+txt(a,500,110,62,{a:'end'})
     +(t>ja?txt('já existe',36,208,40,{f:'l'})+txt('− '+b,500,212,62,{a:'end',cor:C.pet}):'')+(t>fa?`<path d="M36 250H500" stroke="${C.tin}" stroke-width="7"/>`+bota(t,{x:30,y:286,w:476,h:112,g:-1,t0:fa,de:'perto',dur:.24,sd:7},()=>peca(corta(470,106,18,1.700),C.ver,txt(f,235,72,58,{a:'middle',cor:C.pap}))):''))):''))},
// 5. cem por mês (pergunta)
(t,s)=>{const[f,c]=s.d,ce=s.q('cem')-.4,me=s.q('mês')-.3;
  return voo(t,[520,350,1.100],[ce,640,344,1.030,.9])(sala()
   +bota(t,{x:120,y:150,w:315,h:402,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,O.pote('reserva',C.am,.25+.04*Math.max(0,Math.min(3,Math.floor((t-ce-.5)/.6))),34),0,1.750))
   +(t>ce?bota(t,{x:560,y:186,w:280,h:136,g:-4,t0:ce,de:'dir',dur:.34,sd:5},()=>em(0,0,O.cedula('100'),0,1.200))+lista(3,i=>salta(t,ce+.5+i*.6,.45,[620,200],[230,180],70,()=>em(0,0,O.cedula('100'),0,.560),{fica:0})):'')
   +(t>me?bota(t,{x:900,y:226,w:280,h:300,g:3,t0:me,de:'dir',dur:.36,sd:7},()=>em(0,0,O.calendario('?',C.pet,96),0,2.100)):'')
   +(t>ce+.4?bota(t,{x:520,y:372,w:360,h:96,g:2,t0:ce+.4,de:'baixo',dur:.3,sd:8},()=>peca(corta(354,90,15,1.700),C.am,txt(c,177,61,46,{a:'middle'}))):''))
   +poeTira(t,s.c+.2,f,68,820,30,-2,'cima',{cor:C.ver,tin:C.pap})},
// 6. três ritmos lado a lado
(t,s)=>{const[a,b,c]=s.d,R=[a,b,c],h=[s.q('cinquenta')-.35,s.q('cem')-.3,s.q('cento')-.35],ve=s.f(1)+.1,cor=[C.tom,C.am,C.fol];
  return voo(t,[640,340,1.030],[ve,664,350,1.020,1])(O.painel()
   +R.map(([v,n],i)=>{const y=150+i*140,k=Math.max(0,Math.min(n,Math.floor((t-h[i]-.3)/.95*n)));return(t>h[i]||t>s.c+.05+i*.14?bota(t,{x:86,y,w:226,h:96,g:[-2,1,-1][i],t0:Math.min(h[i],s.c+.05+i*.14),de:'esq',dur:.28,sd:i+3,mudo:i>0},()=>peca(corta(220,90,i+12,1.700),C.pap,txt(v,110,62,50,{a:'middle'}))):'')
     +lista(k,j=>`<path d="M${330+j*22} ${y+14}h18v66h-18z" fill="${cor[i]}"/>`)+(k>=n?bota(t,{x:n>30?1040:344+n*22,y:y+4,w:n>30?190:230,h:86,t0:h[i]+1.250,de:'perto',dur:.2,sd:i+8},()=>peca(corta(n>30?184:224,80,i+17,1.500),C.tin,txt(n+' meses',n>30?92:112,54,n>30?40:44,{a:'middle',cor:C.am}))):'')}).join('')
   +(t>ve?bota(t,{x:976,y:366,w:260,h:180,t0:ve,de:'dir',dur:.36,sd:11},()=>em(0,0,bia(t,{olha:-1,boca:1}),0,.620)+em(122,0,carol(t,{olha:-1,boca:1}),0,.620)):''))
   +poeTira(t,s.c+.2,'Até a reserva ficar pronta',58,640,24,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 7. preso por dois anos é falta de liquidez
(t,s)=>{const[p,r,l]=s.d,tr=s.q('três')-.35,er=s.q('erraram')-.3,di=s.q('dinheiro')-.35,nr=s.q('rendimento')-.5,fl=s.q('liquidez')-.5;
  return voo(t,[440,340,1.090],[di-.1,660,344,1.030,.9])(O.listras('#6d8f8c','#7a9c99')+O.madeira(560)
   +lista(3,i=>t>tr+i*.22?bota(t,{x:100,y:128+i*142,w:220,h:128,g:[-2,2,-1][i],t0:tr+i*.22,de:'esq',dur:.28,sd:i+3,mudo:i>0},()=>peca(corta(214,122,i+12,1.800),i===2&&t>er?C.ros:C.pap,txt(String(i+1),54,84,66,{a:'middle'})))+(i<2?certo(t,tr+.7+i*.22,234,194+i*142,30,{esp:14,s:i+2}):xis(t,er+.1,234,478,30,{cor:C.ver,esp:14})):'')
   +bota(t,{x:400,y:250,w:140,h:180,t0:s.c+.05,t1:di-.1,para:'cima',de:'perto',dur:.24,sd:2},()=>txt('3',70,150,190,{a:'middle',cor:C.pap}))
   +(t>di?bota(t,{x:430,y:150,w:306,h:402,t0:di,de:'baixo',dur:.38,sd:6},()=>em(0,0,O.pote('',C.am,.8,20),0,1.700)+`<path d="M6 150L300 250M6 250L300 150" stroke="#8d8a82" stroke-width="20"/><path d="M6 150L300 250M6 250L300 150" stroke="${C.tin}" stroke-width="20" stroke-dasharray="5 20"/>`+em(88,126,O.ferramenta('cadeado',1.350)))+bota(t,{x:420,y:118,w:330,h:82,g:-2,t0:di+.4,de:'cima',dur:.28,sd:8},()=>peca(corta(324,76,16,1.600),C.pap,txt(p,162,52,40,{a:'middle'}))):'')
   +(t>nr?bota(t,{x:810,y:220,w:370,h:96,g:2,t0:nr,de:'dir',dur:.32,sd:9},()=>peca(corta(364,90,17,1.700),C.pap,txt(r,24,61,46)))+(t>nr+.4?xis(t,nr+.4,1136,268,26,{cor:C.ver,esp:14}):''):''))
   +(t>fl?poeTira(t,fl,l,64,980,372,-3,'perto',{cor:C.ver,tin:C.pap}):'')},
// 8. laboratório: oito casos
(t,s)=>{const[a,L,o]=s.d,oi=s.q('oito')-.3,de=s.f(1)-.05;
  return voo(t,[560,344,1.080],[de,660,344,1.030,.9])(O.quadriculado()
   +[0,1,2,3].map(i=>bota(t,{x:620+i*150,y:470-i*78,w:152,h:200,t0:s.c+.1+i*.1,de:'baixo',dur:.3,sd:i+3,mudo:i>0},()=>peca(`M0 0H150V300H0Z`,[C.ver,C.tom,C.am,C.fol][i],txt('?',75,70,64,{a:'middle',cor:i===2?C.tin:C.pap})))).join('')
   +L.map((x,i)=>{const w=Math.round(mede(x,`700 42px ${TIT}`)+46);return t>oi+i*.26?bota(t,{x:96+(i%2)*40,y:172+i*96,w,h:80,g:[-2,1,-1,2][i],t0:oi+i*.26,de:'esq',dur:.28,sd:i+6,mudo:i>1},()=>peca(corta(w-4,76,i+14,1.600),[C.ceu,C.ros,C.pap,C.am][i],txt(x,w/2,52,42,{a:'middle'}))):''}).join('')
   +(t>de?seta(t,de+.1,[520,250],[600,190],[690,330],{cor:C.ver,esp:12}):''))
   +poeTira(t,s.c+.05,a,66,330,30,-2,'esq',{cor:C.tin,tin:C.am})+(t>oi+.5?poeTira(t,oi+.5,o,60,960,60,2,'perto',{cor:C.ver,tin:C.pap}):'')}];
CENAS['investir-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['investir-exemplo'].capa={cena:0,t:s=>s.fim-.25};}
