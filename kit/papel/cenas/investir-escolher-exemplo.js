// A mensagem que promete dobrar o dinheiro passa por seis perguntas e não responde a nenhuma.
{const carol=(t,o={})=>O.gente({...CASA2.carol,pisca:pisca(t),...o}),colega=(t,o={})=>O.gente({pele:'#6b432c',cabelo:'#1d120c',tipo:'coque',roupa:C.fol,brinco:C.am,pisca:pisca(t+.9),...o}),recadoPapel=(w,h,L,z,x='')=>peca(corta(w,h,9,1.800),C.pap,`<path d="M0 0H${w-6}V58H0Z" fill="${C.fol}"/><circle cx="36" cy="30" r="16" fill="${C.pap}"/>`+L.map((l,i)=>txt(l,28,110+i*z*1.24,z,{f:'l'})).join('')+x);
CENAS['investir-escolher-exemplo']=[
// 1. a mensagem chega
(t,s)=>{const[L,q,v]=s.d,ms=s.q('dobre')-.4,co=s.f(2)+.1,ve=s.q('trabalho')-.2;
  return voo(t,[560,346,1.070],[co,640,344,1.040,.9])(O.listras('#b98a6a','#c4987a')+O.madeira(560)
   +bota(t,{x:120,y:96,w:360,h:510,g:-2,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>O.celular(`<rect width="360" height="510" fill="#dfe9df"/><rect width="360" height="64" fill="${C.fol}"/><circle cx="46" cy="36" r="17" fill="${C.pap}"/>`+(t>ms?bota(t,{x:22,y:96,w:318,h:232,t0:ms,de:'perto',dur:.22,sd:5},()=>peca(corta(312,226,7,1.500),C.pap,L.map((l,i)=>t>ms+.3+i*.55?txt(l,18,50+i*50,30,{f:'l'}):'').join(''))):`<circle cx="60" cy="130" r="9" fill="${C.cin}"/><circle cx="92" cy="130" r="9" fill="${C.cin}"/><circle cx="124" cy="130" r="9" fill="${C.cin}"/>`),360,510))
   +bota(t,{x:850,y:236,w:264,h:330,t0:s.c+.2,de:'dir',dur:.38,sd:4},()=>em(0,0,carol(t,{olha:-1,boca:t>ms+.5?4:0}),0,1.100))
   +(t>co?bota(t,{x:506,y:204,w:330,h:88,g:-3,t0:co,de:'esq',dur:.3,sd:8},()=>peca(corta(324,82,15,1.600),C.pap,txt(q,162,53,33,{a:'middle'}))):''))
   +(t>ve?poeTira(t,ve,v,78,880,30,-2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 2. corta o nome e o telefone
(t,s)=>{const[L,o]=s.d,no=s.q('nome')+.1,te=s.q('telefone')+.2,so=s.f(1)+.05,cai=[no,te];
  return voo(t,[640,344,1.100],[so,640,350,1.040,.9])(O.cortica()
   +bota(t,{x:380,y:270,w:520,h:300,t0:s.c+.03,de:'baixo',dur:.36,sd:3},()=>peca(corta(514,294,12,1.800),C.pap,lista(5,i=>`<path d="M36 ${56+i*46}h${[420,360,440,300,390][i]}" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`)))
   +L.map((x,i)=>bota(t,{x:380,y:112+i*80,w:520,h:84,t0:s.c+.12+i*.08,de:'cima',dur:.3,t1:cai[i]+.3,para:i?'dir':'esq',sd:i+4,mudo:i>0},()=>peca(corta(514,80,i+14,1.500),C.ros,txt(x,36,54,44)+`<path d="M${i?290:210} 40h${i?180:240}" stroke="${C.ver}" stroke-width="14" stroke-linecap="round" opacity=".55"/>`))).join('')
   +cai.map((k,i)=>t>k-.5&&t<k+.5?em(mist(330,900,lim((doze(t)-k+.4)/.7)),150+i*80,O.ferramenta('estilete',1.300),30):'').join('')
   +(t>so?bota(t,{x:420,y:196,w:440,h:96,g:-1.500,t0:so,de:'perto',dur:.26,sd:7},()=>peca(corta(434,90,16,1.700),C.am,txt(o,217,60,46,{a:'middle'}))):''))
   +(t>te+.4?poeTira(t,te+.4,'sem dados pessoais',62,640,40,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 3. o pedido, em três partes
(t,s)=>{const L=s.d,h=[s.q('responda')-.35,s.q('faltou')-.3,s.q('devo')-.9];
  return voo(t,[560,340,1.060],[h[1],640,344,1.030,1])(O.listras('#3b5f8a','#456b97')
   +L.map((l,i)=>t>h[i]?bota(t,{x:130,y:126+i*152,w:1010,h:140,g:[-1,.8,-.6][i],t0:h[i],de:['esq','dir','esq'][i],dur:.34,sd:i+4},()=>peca(corta(1002,134,i+12,1.900),[C.pap,C.am,C.ros][i],`<circle cx="74" cy="67" r="40" fill="${C.tin}"/>`+txt(String(i+1),74,86,54,{a:'middle',cor:C.pap})+l.map((x,j,a)=>txt(x,150,(a.length>1?58:84)+j*52,46)).join(''))):t>s.c+.05+i*.16?bota(t,{x:136,y:132+i*152,w:990,h:126,t0:s.c+.05+i*.16,de:'perto',dur:.2,sd:i+20,mudo:i>0},()=>`<path d="${corta(984,120,i+30,2)}" fill="none" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14" opacity=".8"/>`+txt(String(i+1),68,82,58,{a:'middle',cor:C.pap})):'').join(''))
   +poeTira(t,s.c+.3,'O pedido',62,640,20,-2,'cima',{cor:C.tin,tin:C.am})},
// 4. seis perguntas, seis falhas
(t,s)=>{const[L,n,r,z]=s.d,h=[s.q('risco')-.35,s.q('saque')-.25,s.q('custo')-.25,s.q('garantia')-.25,s.q('registro')-.25,s.q('inflação')-.25],nr=s.q('resposta')-.2,fi=s.q('todas')-.5;
  return voo(t,[600,344,1.050],[h[1]-.3,640,344,1.030,.9])(O.painel()
   +bota(t,{x:190,y:92,w:660,h:492,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>peca(corta(654,486,13,2),C.pap,L.map((x,i)=>txt(x,36,64+i*77,46)+(i?`<path d="M24 ${14+i*77}H628" stroke="${C.cin}" stroke-width="3" opacity=".6"/>`:'')+(t>h[i]?bota(t,{x:330,y:16+i*77,w:280,h:66,g:[-1.500,1,-1,1.500,-1,1][i],t0:h[i],de:'dir',dur:.22,sd:i+5},()=>peca(corta(274,62,i+15,1.400),i?C.ver:t>nr?C.ver:C.ros,txt(i?n:r,137,45,38,{a:'middle',cor:i||t>nr?C.pap:C.tin}))):'')).join('')))
   +(t>fi?bota(t,{x:920,y:210,w:270,h:270,g:-7,t0:fi,de:'perto',dur:.24,sd:9},()=>peca(roda(128,15,4,24),C.am,txt('0',0,28,150,{a:'middle',cor:C.ver})+txt('de 6',0,84,48,{a:'middle'}),4).replace('<g','<g transform="translate(135 135)"')):'')
   +(t>h[1]-.2&&t<fi?bota(t,{x:904,y:236,w:264,h:330,t0:h[1]-.2,t1:fi-.1,para:'dir',de:'dir',dur:.34,sd:8},()=>em(0,0,carol(t,{olha:-1,boca:3}),0,1.060)):''))},
// 5. quatro frases (pergunta)
(t,s)=>{const[L,q]=s.d,si=s.q('sinais')-.3,qu=s.q('quatro')-.35;
  return voo(t,[640,344,1.080],[qu,640,350,1.040,.9])(O.listras('#8e5a86','#9a6892')
   +L.map((x,i)=>{const X=124+(i%2)*530,Y=146+Math.floor(i/2)*212,k=si+i*.2;return t>k?bota(t,{x:X,y:Y,w:500,h:190,g:[-1.500,1,1,-1.500][i],t0:k,de:i%2?'dir':'esq',dur:.3,sd:i+4,mudo:i>1},()=>peca(corta(494,184,i+12,1.900),[C.pap,C.ceu,C.ros,C.am][i],em(24,44,O.ferramenta('campainha',.960))+quebra(x,48,330,`700 48px ${TIT}`).map((l,j,a)=>txt(l,144,(a.length>1?80:108)+j*54,48)).join(''))):''}).join('')
   +bota(t,{x:570,y:190,w:140,h:200,t0:s.c+.04,t1:si,para:'cima',de:'perto',dur:.22,sd:2},()=>em(-10,20,O.ferramenta('campainha',1.700))))
   +(t>qu?poeTira(t,qu,q,68,640,28,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 6. a mensagem para a colega
(t,s)=>{const[L,f,a]=s.d,en=s.q('enganada')-.4,aj=s.q('ajuda')-.4,ul=s.q('última')-.3;
  return voo(t,[420,346,1.120],[aj,640,344,1.040,.9])(O.listras('#6d8f8c','#7a9c99')+O.madeira(560)
   +bota(t,{x:110,y:236,w:264,h:330,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,colega(t,{olha:1,boca:t>en?3:0}),0,1.100))
   +(t>en?bota(t,{x:360,y:160,w:150,h:150,t0:en,t1:aj,para:'cima',de:'perto',dur:.22,sd:4},()=>txt('?',75,130,160,{a:'middle',cor:C.am})):'')
   +(t>aj?bota(t,{x:440,y:140,w:690,h:280,g:-1,t0:aj,de:'dir',dur:.36,sd:5},()=>recadoPapel(684,272,t>aj+.4?L.slice(0,1+Math.min(2,Math.floor((t-aj-.4)/.5))):[],42)):'')
   +(t>ul?bota(t,{x:440,y:440,w:740,h:96,g:1,t0:ul,de:'baixo',dur:.3,sd:6},()=>peca(corta(734,90,15,1.700),C.am,txt(f,367,60,42,{a:'middle'}))):''))
   +(t>s.q('acusar')-.4?poeTira(t,s.q('acusar')-.4,a,62,800,34,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 7. se o dinheiro já foi
(t,s)=>{const[q,L,o]=s.d,h=[s.q('pare')-.3,s.q('conteste')-.3,s.f(1)-.05],ho=s.q('hoje')-.25;
  return voo(t,[640,344,1.050],[h[1],640,346,1.030,1])(O.cortica()
   +L.map((x,i)=>{const X=96+i*372;return t>h[i]?bota(t,{x:X,y:150,w:350,h:404,g:[-1.500,1,-1][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.34,sd:i+4},()=>peca(corta(344,398,i+12,2),[C.ros,C.ceu,C.am][i],
      [()=>em(172,142,`<path d="${[0,1,2,3,4,5,6,7].map(k=>{const a=(k+.5)*.7854;return(k?'L':'M')+n1(Math.cos(a)*104)+' '+n1(Math.sin(a)*104)}).join('')}Z" fill="${C.ver}" stroke="${C.pap}" stroke-width="8"/>`+txt('PARE',0,22,62,{a:'middle',cor:C.pap})),()=>em(104,26,O.celular(`<rect width="140" height="230" fill="${C.pap}"/><path d="M18 40h104M18 66h70" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/><path d="M12 124H128V172H12Z" fill="${C.ver}"/>`+txt('contestar',70,155,23,{a:'middle',cor:C.pap}),140,230)),()=>em(86,46,O.caixa('provas',C.mad,34),0,1.150)][i]()
      +quebra(x,42,310,`700 42px ${TIT}`).map((l,j,a)=>txt(l,172,(a.length>1?316:340)+j*46,42,{a:'middle'})).join(''))):t>s.c+.05+i*.14?bota(t,{x:X+6,y:156,w:338,h:390,t0:s.c+.05+i*.14,de:'perto',dur:.18,sd:i+20,mudo:i>0},()=>`<path d="${corta(332,384,i+30,2)}" fill="${C.pap}" fill-opacity=".14" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14"/>`+txt(String(i+1),166,240,130,{a:'middle',cor:C.pap})):''}).join('')
   +(t>ho?bota(t,{x:960,y:96,w:210,h:96,g:7,t0:ho,de:'perto',dur:.2,sd:9},()=>peca(corta(204,90,17,1.700),C.ver,txt(o,102,64,60,{a:'middle',cor:C.pap}))):''))
   +poeTira(t,s.c+.2,q,68,560,26,-2,'cima',{cor:C.tin,tin:C.am})},
// 8. laboratório: cinco sinais
(t,s)=>{const[a,c]=s.d,ci=s.q('cinco')-.3,ac=s.f(1)-.05,P=[[330,210],[560,300],[420,380],[600,450],[350,500]],[lx,ly]=pulo(t,P.map((_,i)=>s.c+.6+i*.62),P,.5,26);
  return voo(t,[500,346,1.080],[ac,640,346,1.030,.9])(O.quadriculado()
   +bota(t,{x:200,y:112,w:560,h:460,g:-1,t0:s.c+.05,de:'baixo',dur:.38,sd:3},()=>recadoPapel(554,452,[],40,lista(7,i=>`<path d="M36 ${104+i*50}h${[430,380,460,300,420,350,240][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)))
   +P.map(([x,y],i)=>t>s.c+1.050+i*.62?bota(t,{x:x-24,y:y-62,w:60,h:70,t0:s.c+1.050+i*.62,de:'cima',dur:.2,sd:i+5,mudo:i%2},()=>recorta(`<path d="M20 4L58 20L26 38V68H18V4Z" fill="${C.ver}"/>`)):'').join('')
   +(t>s.c+.5?em(lx,ly,O.lupa(74,'','l8')):'')
   +(t>ac?bota(t,{x:870,y:246,w:264,h:330,t0:ac,de:'dir',dur:.36,sd:8},()=>em(0,0,carol(t,{olha:-1,boca:1}),0,1.060)):''))
   +poeTira(t,s.c+.05,a,66,t>ac?330:330,26,-2,'esq',{cor:C.tin,tin:C.am})+(t>ci?poeTira(t,ci,c,68,940,70,2,'perto',{cor:C.ver,tin:C.pap}):'')}];
CENAS['investir-escolher-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['investir-escolher-exemplo'].capa={cena:0,t:s=>s.fim-.2};}
