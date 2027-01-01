// Escovar os dentes: tem hora, é rápido e o resultado vem com os anos. A rotina de guardar também.
{const moeda=(r=24)=>`<circle r="${r}" fill="#b98a00" cx="3" cy="4"/><circle r="${r}" fill="${C.am}"/><circle r="${r*.72}" fill="none" stroke="#b98a00" stroke-width="3"/>`,azulejo=()=>fundo('#a9cbd6',memo('azul13',()=>{let o='';for(let i=-4;i<18;i++)o+=`<path d="M${i*92} -300V900M-500 ${i*92-180}H1800" stroke="#c6dfe6" stroke-width="5"/>`;return o})),eu=(t,o={})=>O.gente({pele:'#8a5535',cabelo:'#1d120c',tipo:'tranca',roupa:C.am,pisca:pisca(t),...o});
CENAS['investir-rotina-teoria']=[
// 1. escovar os dentes
(t,s)=>{const[a,b]=s.d,te=s.q('hora')-.35,an=s.q('anos')-.5,v=Math.sin(doze(t)*9)*16;
  return voo(t,[500,346,1.100],[te,640,344,1.040,.9])(azulejo()+`<path d="M-500 560H1800V900H-500Z" fill="#e9e2d2"/>`
   +bota(t,{x:150,y:120,w:380,h:440,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>recorta(`<path d="M0 30Q0 0 30 0H350Q380 0 380 30V440H0Z" fill="${C.pap}"/>`)+`<path d="M18 30Q18 18 30 18H350Q362 18 362 30V440H18Z" fill="#cfe6ee"/><path d="M40 190L160 40M60 250L240 40" stroke="#fff" stroke-width="12" opacity=".6"/>`+em(62,118,eu(t,{boca:2}),0,1.070))
   +bota(t,{x:282+v,y:382,w:390,h:70,g:6,t0:s.c+.35,de:'dir',dur:.34,sd:4},()=>`<g transform="translate(390 0) scale(-1 1)">${O.escova()}</g>`)
   +(t>te?bota(t,{x:840,y:190,w:280,h:280,t0:te,de:'dir',dur:.36,sd:5},()=>em(140,140,O.relogio(7+doze(t)*.02,132))):''))
   +poeTira(t,s.c+.3,a,68,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})
   +(t>te+.6?poeTira(t,te+.6,b,52,980,488,-2,'baixo',{cor:C.ver,tin:C.pap}):'')},
// 2. o automático
(t,s)=>{const[d,a,g]=s.d,au=s.q('automático')-.35,ca=s.q('cai')-.35,sa=s.q('sai')-.5,uv=s.q('uma')-.3,n=Math.max(0,Math.min(4,Math.floor((t-sa-.5)/.34)+1));
  return voo(t,[640,344,1.080],[ca,640,346,1.030,1])(O.painel()
   +bota(t,{x:100,y:196,w:260,h:280,g:-3,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,O.calendario('5',C.ver,82),0,2))
   +`<path d="M364 330H520M724 330H860" stroke="${C.am}" stroke-width="12" stroke-dasharray="4 24" stroke-linecap="round" opacity="${t>au?1:0}"/>`
   +bota(t,{x:534,y:196,w:180,h:300,t0:s.c+.16,de:'cima',dur:.36,sd:4},()=>em(0,0,O.chaveLiga(suave(lim((doze(t)-au-.25)/.2)),C.fol),0,1.960))
   +bota(t,{x:870,y:176,w:288,h:368,t0:s.c+.28,de:'dir',dur:.36,sd:5},()=>em(0,0,O.pote(g,C.am,.3+n*.12,34),0,1.600))
   +lista(3,i=>salta(t,ca+.1+i*.18,.42,[150+i*60,-90],[170+i*52,260],0,()=>moeda(30),{fica:0,som:'clique'}))
   +lista(4,i=>salta(t,sa+.1+i*.34,.55,[250,330],[1010,230],170,()=>moeda(28),{fica:0,gira:300,som:'clique'})))
   +(t>au+.25?poeTira(t,au+.25,a,66,640,30,-2,'cima',{cor:C.tin,tin:C.am}):'')
   +(t>uv?poeTira(t,uv,'uma decisão só',50,624,520,-1.500,'baixo',{cor:C.fol,tin:C.pap}):'')},
// 3. o ano em uma tira
(t,s)=>{const[an,d2,co,d10,L]=s.d,um=s.q('dois')-.5,tr=s.q('três')-.4,h=[s.q('prazo')-.3,s.q('custo')-.3,s.q('objetivo')-.35],M='JFMAMJJASOND'.split('');
  return voo(t,[640,330,1.050],[tr,640,344,1.030,1])(O.cortica()
   +M.map((m,i)=>{const g=i%3===2&&t>tr+Math.floor(i/3)*.14;return bota(t,{x:70+i*96,y:g?196:214,w:90,h:g?140:106,t0:s.c+.03+i*.04,de:'cima',dur:.24,sd:i+3,mudo:i%3>0},()=>peca(corta(86,g?134:102,i+12,1.400),g?C.am:C.pap,txt(m,43,46,38,{a:'middle',cor:C.tin})+(t>um+.2+i*.08?certo(t,um+.2+i*.08,43,76,15,{esp:8,s:i+2}):'')+(g?em(43,112,O.relogio(3,17)):'')))}).join('')
   +(t>um?bota(t,{x:96,y:118,w:330,h:78,g:-2,t0:um,de:'esq',dur:.28,sd:16},()=>peca(corta(324,72,16,1.500),C.pap,txt(an,20,50,42)+txt(d2,304,50,42,{a:'end',cor:C.ver}))):'')
   +(t>tr?bota(t,{x:780,y:112,w:390,h:78,g:2,t0:tr,de:'dir',dur:.28,sd:17},()=>peca(corta(384,72,17,1.500),C.am,txt(co,20,50,42)+txt(d10,364,50,42,{a:'end',cor:C.ver}))):'')
   +L.map((x,i)=>t>h[i]?bota(t,{x:130+i*350,y:392,w:320,h:150,g:[-2,1,-1][i],t0:h[i],de:'baixo',dur:.3,sd:i+18},()=>peca(corta(314,144,i+18,1.800),[C.ceu,C.ros,C.fol][i],em(18,24,O.ferramenta(['relogio','balanca','alvo'][i],.940))+txt(x,124,90,46,{cor:i===2?C.pap:C.tin}))):'').join(''))},
// 4. de perto assusta, de longe dá para ver o plano
(t,s)=>{const[a,b]=s.d,at=s.q('atrapalha')-.2,lo=s.q('longe')-.5,V=[[80,500],[150,470],[210,488],[280,430],[340,446],[410,380],[450,366],[500,452],[552,470],[610,392],[680,352],[740,372],[810,300],[880,320],[950,262],[1020,280],[1100,214],[1190,190]],k=mist(.42,1,suave(lim((doze(t)-lo)/1.400))),n=Math.max(2,Math.round(V.length*(t<lo?.5:k)));
  return voo(t,[478,408,3],[at,482,420,2.700,1],[lo,640,350,1.030,1.300])(O.quadriculado()
   +(t>lo+.2?`<path d="M70 520L1200 190" stroke="${C.fol}" stroke-width="16" stroke-dasharray="6 30" stroke-linecap="round" opacity=".75"/>`:'')
   +risca(t,s.c-.1,.5,V.slice(0,n),{cor:C.ver,esp:t<lo?9:12})
   +(t>at&&t<lo+.3?em(560,358,O.gente({pele:'#8a5535',cabelo:'#1d120c',tipo:'tranca',roupa:C.am,boca:4,olha:-1}),0,.290):'')
   +(t>lo+1?em(930,372,eu(t,{boca:1,olha:-1}),0,.720):''))
   +(t<lo?poeTira(t,s.c+.3,a,74,640,30,-2,'cima',{cor:C.ver,tin:C.pap,t1:lo-.1,para:'cima'}):poeTira(t,lo+.5,b,68,480,34,-2,'cima',{cor:C.fol,tin:C.pap}))},
// 5. uma gota mantém a planta viva
(t,s)=>{const[v,m]=s.d,se=s.q('separe')-.3,go=s.q('gota')-.35,viva=s.q('viva')-.3,q=.34+.1*suave(lim((doze(t)-viva)/.6));
  return voo(t,[560,346,1.100],[go,600,344,1.050,.9])(fundo('#e6c29a',pontos('#dcb386',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:420,y:136,w:275,h:425,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>em(0,0,t<viva?`<g transform="rotate(${n1(7*(1-suave(lim((doze(t)-go-.6)/.5))))} 110 216)">${''}</g>`+O.muda(q,doze(t)*(t<viva?.2:1),t<viva?'#a06a52':'#b5532a'):O.muda(q,doze(t)),0,1.250))
   +(t>se?bota(t,{x:136,y:300,w:230,h:120,g:-5,t0:se,de:'esq',dur:.32,sd:5},()=>em(0,0,O.cedula('10'),0,1.080)):'')
   +(t>go?bota(t,{x:640,y:86,w:300,h:210,g:-10,t0:go,de:'dir',dur:.36,sd:6},()=>em(0,0,O.regador(),0,1.060))+lista(3,i=>salta(t,go+.5+i*.75,.5,[664,170],[566,372],0,()=>`<path d="M0-22q-20 30 0 42q20-12 0-42Z" fill="#3f86b0" stroke="${C.pap}" stroke-width="3"/>`,{fica:0,som:'clique'})):''))
   +(t>se+.4?poeTira(t,se+.4,m,70,t>go?330:640,t>go?34:34,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 6. usar e repor a reserva
(t,s)=>{const[r,u,p]=s.d,us=s.q('use')-.3,er=s.q('era')-.3,re=s.q('reponha')-.35,ob=s.q('objetivo')-.5,n=t<us+.3?0:Math.min(5,Math.floor((t-us-.3)/.16)+1),m=t<re+.3?0:Math.min(5,Math.floor((t-re-.3)/.2)+1);
  return voo(t,[440,346,1.100],[us,640,344,1.030,.9])(O.listras('#7d9a8a','#8ba697')+O.madeira(560)
   +`<ellipse cx="270" cy="584" rx="${n1(190*(1-.8*lim((t-er)/.6)))}" ry="18" fill="#8fd0ee" opacity=".9"/>`
   +bota(t,{x:130,y:230,w:290,h:340,g:t<us+1?Math.sin(doze(t)*26)*1.500:0,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,O.ferramenta('geladeira',3.100)))
   +(t>er?certo(t,er,360,250,44,{esp:18,s:4}):xis(t,s.c+.5,360,250,38,{cor:C.ver,esp:18}))
   +bota(t,{x:770,y:170,w:306,h:392,t0:s.c+.3,de:'dir',dur:.38,sd:4},()=>em(0,0,O.pote(r,C.am,.9-n*.13+m*.13,34),0,1.700))
   +lista(5,i=>salta(t,us+.1+i*.16,.5,[920,260],[280,330],170,()=>moeda(30),{fica:0,gira:-300,som:'clique'}))
   +lista(5,i=>salta(t,re+.1+i*.2,.45,[720+i*80,-80],[880+i*20,230],0,()=>moeda(30),{fica:0,som:'clique'})))
   +(t>re?poeTira(t,re,p,80,600,40,-2,'cima',{cor:C.fol,tin:C.pap}):t>us?poeTira(t,us,u,80,600,40,-2,'cima',{cor:C.tin,tin:C.am,t1:re-.1,para:'cima'}):'')},
// 7. a última parcela (pergunta)
(t,s)=>{const[u,p]=s.d,ul=s.q('última')-.3,pa=s.q('paga')-.15,conf=lista(26,i=>{const k=lim((doze(t)-pa)/1.500),a=i*2.399,r=(120+i*17%260)*k;return t>pa&&k<1?`<path d="M0 0h16v10h-16z" fill="${[C.am,C.tom,C.ceu,C.fol,C.ros][i%5]}" transform="translate(${n1(430+Math.cos(a)*r)} ${n1(300+Math.sin(a)*r*.7+k*k*190)}) rotate(${n1(i*40+k*400)})"/>`:''});
  return voo(t,[460,346,1.100],[pa+.3,640,344,1.040,1])(O.listras('#3b5f8a','#456b97')+O.madeira(560)
   +bota(t,{x:270,y:128,w:330,h:430,g:-2,t0:s.c+.03,de:'baixo',dur:.38,sd:3},()=>em(0,0,O.contrato('Dívida',{sd:6,linhas:7}),0,1.260)+(t>ul?bota(t,{x:12,y:186,w:320,h:80,g:2,t0:ul,de:'esq',dur:.28,sd:5},()=>peca(corta(314,74,14,1.500),C.am,txt(u,157,52,42,{a:'middle'}))):'')+(t>pa?bota(t,{x:36,y:286,w:260,h:116,g:-9,t0:pa,de:'perto',dur:.18,sd:6},()=>`<path d="M4 4H252V108H4Z" fill="${C.pap}" stroke="${C.ver}" stroke-width="11"/>`+txt(p,128,84,80,{a:'middle',cor:C.ver})):''))
   +conf+(t>pa+.4?bota(t,{x:760,y:236,w:300,h:146,g:4,t0:pa+.4,de:'dir',dur:.34,sd:8},()=>em(0,0,O.cedula('?'),0,1.300))+bota(t,{x:740,y:410,w:350,h:84,g:-2,t0:pa+.7,de:'baixo',dur:.28,sd:9},()=>peca(corta(344,78,16,1.600),C.pap,txt('livre todo mês',172,53,42,{a:'middle'}))):''))},
// 8. a próxima revisão
(t,s)=>{const[a,n]=s.d,ma=s.q('agenda')-.5,ag=s.f(1)-.05,fm=s.q('família')-.4;
  return voo(t,[460,346,1.120],[ag,640,340,1.040,.9])(O.quadriculado()
   +bota(t,{x:130,y:176,w:320,h:340,g:-3,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,O.calendario('',C.pet,70),0,2.400)+em(160,200,O.relogio(10+doze(t)*.05,72))+(t>ma?risca(t,ma,.4,laco(160,200,96,92,3),{cor:C.ver,esp:12}):''))
   +(t>fm?bota(t,{x:560,y:206,w:330,h:270,g:3,t0:fm,de:'cima',dur:.34,sd:6},()=>peca(corta(324,264,12,1.800),C.pap,`<path d="M16 16H308V206H16Z" fill="${C.ceu}"/><svg x="16" y="16" width="292" height="190" viewBox="0 0 292 190">${em(10,10,O.gente({...MOREIRA.ana,pisca:pisca(t),boca:1}),0,.640)+em(134,10,O.gente({...MOREIRA.davi,pisca:pisca(t+1.400)}),0,.640)}</svg>`+txt(n,162,246,34,{a:'middle',f:'l'}))):'')
   +(t>ag?bota(t,{x:940,y:300,w:260,h:320,t0:ag+.1,de:'dir',dur:.4,sd:9},()=>em(0,0,busto('exemplo',t,0),0,.980)):''))
   +poeTira(t,s.c+.3,a,70,400,36,-2,'cima',{cor:C.tin,tin:C.am})}];
CENAS['investir-rotina-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['investir-rotina-teoria'].capa={cena:0,t:s=>s.fim-.25};}
