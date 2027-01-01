// O dinheiro escorre de um pote só. Com três potes e uma régua de madeira, dá para ver qual transborda.
{const cozinha=()=>O.listras('#6d8f8c','#7a9c99')+O.madeira(552),moeda=(r=24)=>`<circle r="${r}" fill="#b98a00" cx="3" cy="4"/><circle r="${r}" fill="${C.am}"/><circle r="${r*.72}" fill="none" stroke="#b98a00" stroke-width="3"/>`+txt('$',0,r*.38,r*1.1,{a:'middle',cor:'#8a6600'});
CENAS['regua-teoria']=[
// 1. um pote só, e ele vaza
(t,s)=>{const[a,b]=s.d,so=s.q('some')-.2,tu=s.q('tudo')-.3,q=t<so?mist(.35,1,suave(lim((doze(t)-s.c-.2)/1.1))):mist(1,.12,lim((doze(t)-so)/(s.fim-so-.3)));
  return voo(t,[560,350,1.070],[so,720,350,1.060,1])(cozinha()
   +bota(t,{x:420,y:140,w:320,h:414,t0:s.c+.02,de:'baixo',dur:.38,sd:3},()=>em(0,0,O.pote(a,C.am,q,34),0,1.800)+`<path d="${roda(17,4,2.500,11)}" transform="translate(300 330)" fill="${C.tin}"/>`)
   +lista(5,i=>t<so+.5?salta(t,s.c+.25+i*.2,.42,[330+i*70,-70],[540+i*20,176],60,()=>moeda(26),{fica:0,gira:200}):'')
   +(t>so?lista(8,i=>{const k=(doze(t)-so)*.62-i*.125;if(k<=0)return'';const p=k%1,x=726+p*640,y=p<.25?474+Math.pow(p/.25,2)*92:566-Math.abs(Math.sin((p-.25)*16))*26*(1-p);return em(x,y,moeda(24),p*720)}):''))
   +(t>tu?poeTira(t,tu,b,66,900,70,-2,'dir',{cor:C.tin,tin:C.am}):'')},
// 2. três potes
(t,s)=>{const[a,L]=s.d,p0=s.q('três')-.45,h=[s.q('precisa')-.4,s.q('deseja')-.4,s.q('futuro')-.4];
  return voo(t,[560,330,1.040],[h[1],690,330,1.040,1.1])(cozinha()+`<path d="${corta(1060,26,61,2)}" transform="translate(110 548)" fill="${C.mae}"/>`
   +L.map((x,i)=>{const X=150+i*350,k=p0+i*.17;return t>k?bota(t,{x:X,y:186,w:290,h:364,t0:k,de:'cima',dur:.38,sd:i+4},()=>em(0,0,O.pote(t>h[i]+.1?x:'',POTES[i][0],.76*[.98,.6,.44][i]*suave(lim((doze(t)-h[i])/.6)),[23,28,30][i]),0,1.580)):`<path d="${corta(250,330,i+30,2)}" transform="translate(${X+18} 212)" fill="none" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14" opacity=".7"/>`}).join('')
   +L.map((_,i)=>t>h[i]+.25?bota(t,{x:256+i*350,y:142,w:78,h:78,t0:h[i]+.25,de:'perto',dur:.24,sd:i+9,mudo:1},()=>O.ferramenta(['chave','controle','regador'][i],.8)):'').join(''))
   +poeTira(t,s.c+.1,a,62,640,22,-2,'cima',{cor:C.tin,tin:C.am})},
// 3. a régua
(t,s)=>{const[a,L,N]=s.d,h=[s.q('metade')-.35,s.q('trinta')-.35,s.q('vinte')-.35],X=[140,640,940],W=[500,300,200];
  return voo(t,[440,340,1.100],[h[1]-.3,690,340,1.060,1],[h[2]+.5,640,336,1.030,.9])(O.cortica()
   +bota(t,{x:140,y:392,w:1000,h:112,t0:s.c+.04,de:'esq',dur:.44,sd:3},()=>O.regua(50,30,N))
   +L.map((x,i)=>t>h[i]?bota(t,{x:X[i]+4,y:236,w:W[i]-8,h:140,g:[-.4,.6,-.6][i],t0:h[i],de:'cima',dur:.36,sd:i+5},()=>peca(corta(W[i]-8,136,i+12,1.900),POTES[i][0],txt(x,(W[i]-8)/2,86,[54,52,46][i],{a:'middle',cor:POTES[i][1]}))):`<path d="${corta(W[i]-22,120,i+42,1.500)}" transform="translate(${X[i]+11} 246)" fill="none" stroke="${C.mae}" stroke-width="5" stroke-dasharray="18 14"/>`).join(''))
   +poeTira(t,s.c+.3,a,74,640,46,-2,'perto',{cor:C.ver,tin:C.pap})},
// 4. as duas perguntas (pergunta)
(t,s)=>{const[a,b,c,d]=s.d,pg=s.q('pergunte')-.3,pa=s.q('parar')-.2,se=s.q('sente')-.15,p2=s.f(1)-.1,ne=s.q('necessidade')-.35,es=s.q('esperar')-.5,de=s.q('desejo')-.35,fi=s.fim-1.050,treme=t>se&&t<se+.7?Math.sin(doze(t)*40)*5:0,
   per=(x,i,k)=>t>k?bota(t,{x:70,y:150+i*186,w:480,h:150,g:i?1:-1,t0:k,de:'esq',dur:.38,sd:i+3},()=>peca(corta(476,146,i+13,2),C.pap,quebra(x,50,430,`700 50px ${TIT}`).map((l,q)=>txt(l,238,64+q*54,50,{a:'middle'})).join(''))):'';
  return voo(t,[700,340,1.080],[pg,600,340,1.050,.9],[p2,640,340,1.030,.9])(fundo('#8fb9c0',pontos('#7daab2',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:640,y:176,w:200,h:260,g:-3,t0:s.c+.05,t1:p2,para:'cima',de:'cima',dur:.38,sd:5},()=>O.folha(200,260,{sd:8,linhas:5,y0:100,x:txt('Luz',24,62,54)})+(t>pa?xis(t,pa,100,140,64,{esp:13}):''))
   +bota(t,{x:900,y:262,w:240,h:300,t0:s.c+.2,t1:p2+.05,para:'dir',de:'dir',dur:.4,sd:6},()=>em(treme,0,O.casinha(t<se)))
   +per(a,0,pg)+per(b,1,es)
   +[[c[0],ne,0],[c[1],de,1]].map(([x,k,i])=>t>k?seta(t,k,[562,224+i*186],[592,208+i*186],[622,222+i*186],{cor:C.pap,esp:11,ponta:24})+bota(t,{x:636,y:168+i*186,w:330,h:112,g:i?-1.500:1.500,t0:k+.15,de:'perto',dur:.24,sd:i+8},()=>{const w=i?230:330;return peca(corta(w,106,i+15,1.900),POTES[i][0],txt(x,w/2,70,50,{a:'middle',cor:C.pap}))}):'').join('')
   +(t>fi?bota(t,{x:988,y:286,w:240,h:270,g:3,t0:fi,de:'cima',dur:.34,sd:10},()=>peca(corta(236,264,18,2),C.am,em(62,24,O.ferramenta('controle',1.150))+txt(d[0],118,186,54,{a:'middle'})+txt(d[1],118,234,36,{a:'middle',f:'l'}))):''))},
// 5. a parcela acaba e vira reserva
(t,s)=>{const[a,b,c,d]=s.d,mo=s.q('mora')-.3,ac=s.q('acaba')-.3,re=s.q('reserva')-.35,ap=s.q('apertar')-.45,tira=(x,cor,tin,sd,t0,z)=>bota(t,{x:742,y:474,w:216,h:72,g:sd%2?1:-1,t0,de:'perto',dur:.24,sd,z},()=>peca(corta(210,68,sd+4,1.500),cor,txt(x,105,49,42,{a:'middle',cor:tin})));
  return voo(t,[520,340,1.080],[ac,640,340,1.050,.9])(cozinha()
   +bota(t,{x:690,y:166,w:310,h:390,t0:s.c+.04,de:'dir',dur:.4,sd:3},()=>em(0,0,O.pote(a,C.am,t>re?mist(.72,.9,suave(lim((doze(t)-re)/.6))):t>mo+.5?.72:.3,34),0,1.680))
   +(t<mo+.05?bota(t,{x:220,y:180,w:270,h:340,g:-3,t0:s.c+.18,de:'esq',dur:.36,sd:4},()=>O.contrato(b,{sd:6,linhas:5})):salta(t,mo,.55,[220,180],[752,236],150,()=>O.contrato(b,{sd:6,linhas:5}),{gira:-20,g:0,z:.66,fica:0}))
   +(t>mo+.5&&t<re?tira(b,C.pap,C.tin,5,mo+.5):'')+(t>re?tira(c[1],C.fol,C.pap,12,re):'')
   +(t>mo+.7?lista(3,i=>bota(t,{x:150+i*156,y:196+(i%2)*26,w:140,h:150,g:[-3,2,-2][i],t0:mo+.7+i*.2,t1:ap+i*.06,para:'cima',de:'baixo',dur:.28,sd:i+7,mudo:i>0},()=>em(0,0,O.calendario(d[i],C.pet,50),0,1.060)+(t>(i<2?mo+1.100+i*.2:ac+.1)?em(122,132,peca(roda(25,i+5,1.500,14),C.fol,`<path d="M-11 1L-3 10L12-9" fill="none" stroke="${C.pap}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,3)):''))):'')
   +(t>ac+.2?bota(t,{x:214,y:400,w:330,h:96,g:-4,t0:ac+.2,t1:ap+.1,para:'baixo',de:'perto',dur:.22,sd:11},()=>peca(corta(320,92,17,1.800),C.ver,txt(c[0],160,64,56,{a:'middle',cor:C.pap}))):'')
   +(t>ap+.15?bota(t,{x:250,y:236,w:260,h:320,t0:ap+.15,de:'esq',dur:.36,sd:13},()=>em(0,0,O.casinha(1,C.ceu),0,1.060)):''))},
// 6. a régua muda, a casa fica
(t,s)=>{const[a,N,c]=s.d,pa=s.q('metade')-.3,se=s.q('sessenta')-.3,st=s.q('setenta')-.3,sv=s.q('serve')-.5,k1=suave(lim((doze(t)-se)/.5)),k2=suave(lim((doze(t)-st)/.5)),A=mist(mist(50,60,k1),70,k2),B=mist(30,20,k1),R=N[t>st+.25?2:t>se+.25?1:0];
  return voo(t,[540,340,1.060],[se,650,338,1.030,.9])(O.cortica()
   +bota(t,{x:140,y:392,w:1000,h:112,t0:s.c+.02,de:'esq',dur:.4,sd:3},()=>O.regua(A,B,R))
   +bota(t,{x:144,y:230,w:636,h:146,t0:s.c+.2,de:'cima',dur:.38,sd:4},()=>peca(corta(630,142,22,2),POTES[0][0],txt(c[0],300,90,58,{a:'middle',cor:C.pap}))+(t>pa&&A<62.800?`<path d="M${n1(A*10-4)} 2H628V140H${n1(A*10-4)}Z" fill="${C.ver}"/>`+(A<51?txt('!',564,106,104,{a:'middle',cor:C.pap}):''):''))
   +(t>st+.5?em(810,232,certo(t,st+.5,60,70,46,{esp:16})):'')+(t>sv+.2?bota(t,{x:976,y:222,w:130,h:160,t0:sv+.2,de:'perto',dur:.28,sd:7},()=>em(0,0,O.casinha(1,C.ceu),0,.5)):''))
   +(t<sv?poeTira(t,pa,a,62,640,44,-2,'cima',{cor:C.ver,tin:C.pap,t1:sv-.1}):poeTira(t,sv+.2,c[1],62,640,44,-2,'cima',{cor:C.tin,tin:C.am}))},
// 7. o líquido e uma mudança por mês
(t,s)=>{const[a,b,M]=s.d,de=s.q('descontos')-.4,um=s.f(1)-.1,ex=s.f(2)-.1;
  return voo(t,[420,340,1.100],[um,660,336,1.040,.9])(O.quadriculado()
   +bota(t,{x:110,y:130,w:400,h:400,g:-2,t0:s.c+.05,de:'esq',dur:.42,sd:3},()=>peca(corta(390,390,24,2),C.pap,`<path d="${corta(390,76,25,1.500)}" fill="${C.pet}"/>`+txt('contracheque',195,52,40,{a:'middle',cor:C.pap})+lista(4,i=>`<path d="M30 ${116+i*38}h${[210,180,230,150][i]}M${290} ${116+i*38}h70" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`)+`<path d="M30 268H360" stroke="${C.tin}" stroke-width="5"/>`+txt(a,32,330,46))+(t>de?risca(t,de,.6,laco(130,314,128,46,5),{esp:9}):''))
   +(t>um?M.map((x,i)=>bota(t,{x:604+i*196,y:178+(i%2)*20,w:160,h:172,g:[-2,2,-1][i],t0:um+i*.24,de:'cima',dur:.32,sd:i+6},()=>em(0,0,O.calendario(x,[C.ver,C.pet,C.fol][i],46),0,1.220)+(t>um+.8+i*.24?em(146,160,peca(roda(30,i+5,1.500,16),C.am,txt('1',0,16,46,{a:'middle'}),3)):''))).join(''):'')
   +(t>ex?bota(t,{x:944,y:370,w:230,h:260,t0:ex,de:'dir',dur:.4,sd:9},()=>em(0,0,busto('exemplo',t,0),0,.84))+bota(t,{x:576,y:430,w:350,h:100,t0:ex+.3,de:'esq',dur:.36,sd:10},()=>em(0,0,[[61,0],[11,1],[20,2]].map(([p,i],q)=>{const x=[0,61,80][q]*3.5;return`<path d="M${x} 0h${p*3.5-3}V44h-${p*3.5-3}Z" fill="${POTES[i][0]}"/>`}).join('')+em(0,48,O.regua(50,30,['50','30','20']),0,.35))):''))
   +(t>um+.1?poeTira(t,um+.1,b,54,880,50,-2,'cima',{cor:C.tin,tin:C.am}):'')}];
CENAS['regua-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo'};
// capa própria: os nomes dos potes ficam acima do botão de assistir, e o título fica abaixo dele
CENAS['regua-teoria'].capa={cena:1,t:s=>s.fim-.25,fundo:()=>O.listras('#6d8f8c','#7a9c99')+O.madeira(414)+['Necessidades','Desejos','Futuro'].map((x,i)=>em(166+i*344,92,O.pote(x,POTES[i][0],[.74,.45,.34][i],[23,28,30][i]),0,1.450)+em(262+i*344,50,O.ferramenta(['chave','controle','regador'][i],.7))).join('')+poeTira(99,0,'Três potes para o mês',76,640,578,-2,'baixo',{cor:C.am,tin:C.tin})};}
