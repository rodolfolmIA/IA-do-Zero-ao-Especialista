// O relógio corre das 14h às 16h. Duas transportadoras, um dado que faltava e três perguntas difíceis.
{const sala=()=>fundo('#b9cdb4',pontos('#a8bfa2',-60,-60,44,32,21,8)),escura=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),hora=(t,ini,fim,a,b)=>mist(ini,fim,lim((t-a)/(b-a))),canto=(t,s,a,b,x=1130,y=128,z=.82)=>em(x,y,O.relogio(hora(t,a,b,s.c,s.fim),100),0,z),cam1=(a,cor)=>O.caminhao(a,'',cor);
CENAS['boas-praticas-exemplo']=[
// 1. das duas às quatro
(t,s)=>{const[h1,h2,q]=s.d,a=s.q('quatro')-.35,b=s.q('empresa')-.3,k=suave(lim((doze(t)-a)/.9)),g=k*60*Math.PI/180;
  return voo(t,[640,330,1.120],[b,640,344,1.030,.9])(sala()+O.madeira(574,'#8d8a82','#7a776f')
   +(t<b+.4?bota(t,{x:430,y:86,w:420,h:420,t0:s.c+.02,t1:b,para:'cima',de:'perto',dur:.3,sd:3},()=>em(210,210,O.relogio(14+2*k,205)+(k>0?`<path d="M0 0L${n1(Math.sin(1.0472)*150)} ${n1(-Math.cos(1.0472)*150)}A150 150 0 0 1 ${n1(Math.sin(1.0472+g)*150)} ${n1(-Math.cos(1.0472+g)*150)}Z" fill="${C.ver}" opacity=".35"/>`:'')))+poeTira(t,s.c+.3,h1,80,330,150,-4,'esq',{cor:C.am,t1:b-.05,para:'esq'})+(t>a+.5?poeTira(t,a+.5,h2,80,950,350,4,'dir',{cor:C.tom,tin:C.pap,t1:b-.05,para:'dir'}):''):'')
   +(t>b?bota(t,{x:60,y:346,w:480,h:230,t0:b+.1,de:'esq',dur:.5,sd:5},()=>em(0,0,cam1(t<b+.7?t*400:0,C.cin),0,.770))+bota(t,{x:740,y:346,w:480,h:230,t0:b+.3,de:'dir',dur:.5,sd:6},()=>em(480,0,em(0,0,cam1(t<b+.9?-t*400:0,C.am),0,1).replace('<g transform="translate(0 0)">','<g transform="scale(-1 1)">'),0,.770)):'')
   +(t>b+.5?poeTira(t,b+.5,q,70,640,96,-1.500,'cima',{cor:C.tin,tin:C.am})+em(640,330,bota(t,{x:-70,y:-70,w:140,h:140,t0:b+.8,de:'perto',dur:.26,sd:2},()=>em(70,70,peca(roda(68,5,2),C.ver,txt('?',0,38,110,{a:'middle',cor:C.pap}))))):''))},
// 2. o pedido fraco e o forte
(t,s)=>{const[f,L]=s.d,a=s.q('dá')-.3,b=s.q('forte')-.35,h=[s.q('serve')-.55,s.q('entregar')-.4,s.q('provar')-.45];
  return voo(t,[420,344,1.120],[b-.1,700,344,1.040,.9])(sala()+canto(t,s,14.1,14.35)
   +bota(t,{x:110,y:170,w:390,h:300,g:-4,t0:s.c+.04,de:'esq',dur:.36,sd:3},()=>O.bilhete(t>a?f:'',380,270,C.pap,{z:60}))+(t>b?xis(t,b,300,316,90,{cor:C.ver,esp:20}):'')
   +(t>b?bota(t,{x:570,y:84,w:620,h:470,g:1,t0:b,de:'dir',dur:.38,sd:5},()=>peca(corta(520,460,7,2),C.am,L.map((x,i)=>{const[c,d]=x.split(': ');return t>h[i]?txt(c+':',34,76+i*138,54,{cor:C.ver})+txt(d,34,130+i*138,40,{f:'l'})+certo(t,h[i]+.3,466,62+i*138,24,{esp:13,s:i+2}):''}).join(''))):''))},
// 3. me pergunte antes
(t,s)=>{const[p,q]=s.d,a=s.q('se')-.15,b=s.q('Veio')-.3,c=s.q('Qual')-.25;
  return voo(t,[640,330,1.040],[b,640,344,1.040,.9])(sala()+canto(t,s,14.35,14.6)
   +(t<a-.1?poeTira(t,s.c+.04,'última linha',84,560,250,-2,'esq',{cor:C.am,t1:a-.35,para:'esq'}):'')
   +bota(t,{x:110,y:96,w:880,h:220,t0:a-.35,de:'esq',dur:.34,sd:4},()=>O.recado(t,'Você',p,860,{z:56,n:Math.floor((t-a)/.235)+1}))
   +(t>b?bota(t,{x:300,y:372,w:860,h:150,t0:b,de:'dir',dur:.34,sd:5},()=>O.recado(t,'Claude',t>c?q:'...',840,{z:68})):'')+(t>s.q('multa')-.1?sublinha(t,s.q('multa')-.1,586,486,210,{cor:C.ver,dupla:1}):''))},
// 4. o valor que não estava no contrato
(t,s)=>{const[ct,vc,v]=s.d,a=s.q('valor')-.2,b=s.q('Fui')-.3,c=s.q('Quatro')-.35;
  return voo(t,[430,330,1.180],[b,660,344,1.040,.8])(sala()+canto(t,s,14.6,14.9)+O.madeira(590)
   +bota(t,{x:130,y:64,w:490,h:530,g:-2,t0:s.c+.02,de:'esq',dur:.36,sd:4},()=>O.folha(480,510,{linhas:0,sd:6,x:txt(ct,34,76,54)+`<path d="M34 96H300" stroke="${C.tin}" stroke-width="5"/>`+lista(3,i=>`<path d="M34 ${146+i*36}h${[390,350,300][i]}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`)+(t>a?marca(t,a,24,256,420,92,{cor:C.am}):'')+txt('Multa de saída:',34,296,38,{f:'l'})+txt(vc,34,338,44,{cor:C.ver})+lista(3,i=>`<path d="M34 ${394+i*36}h${[380,300,210][i]}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`)}))
   +(t>b?bota(t,{x:700,y:290,w:160,h:300,g:8,t0:b,de:'baixo',dur:.34,sd:5},()=>O.celular(em(74,110,O.onda(3,C.fol,t,26,20,8)),160,300))+em(780,240,O.onda(3,C.tin,t,34,24,7)):'')
   +(t>c?bota(t,{x:850,y:262,w:340,h:130,g:-3,t0:c,de:'perto',dur:.28,sd:7},()=>tira(v,84,C.ver,C.pap,5).s):''))},
// 5. a tabela e uma conta refeita
(t,s)=>{const[L,ok]=[s.d.slice(0,4),s.d[4]],h=[s.c+.2,s.q('custo')-.4,s.q('atraso')-.35,s.q('multa')-.35],b=s.q('calculadora')-.45,c=s.q('Bateu')-.3,X=[36,420,640];
  return voo(t,[640,332,1.040],[b,660,344,1.030,.9])(sala()+canto(t,s,14.9,15.15)+O.madeira(594)
   +bota(t,{x:90,y:82,w:860,h:470,t0:s.c+.04,de:'baixo',dur:.38,sd:4},()=>peca(corta(850,460,7,2),C.pap,`<path d="M0 0H850V104H0Z" fill="${C.pet}"/>`+L.map((l,i)=>t>h[i]?l.map((x,j)=>txt(x,X[j],[70,186,300,414][i],[j?46:38,j?50:42][i?1:0],{cor:!i?(j===2?C.am:C.pap):j===2?C.fol:C.tin,f:j||!i?'':'l'})).join(''):'').join('')+[1,2].map(i=>`<path d="M24 ${104+i*116}H826" stroke="${C.cin}" stroke-width="4"/>`).join('')))
   +(t>b?bota(t,{x:960,y:290,w:220,h:300,g:5,t0:b,de:'dir',dur:.36,sd:6},()=>em(0,0,O.calculadora(t>b+.6?'4.000':'0'),0,1.140)):'')
   +(t>c?poeTira(t,c,ok,80,1066,486,-4,'perto',{cor:C.fol,tin:C.pap}):''))},
// 6. a crítica vem de outra conversa
(t,s)=>{const[cn,Q]=s.d,a=s.q('outra')-.35,b=s.q('página')-.5,c=s.q('três')-.4,h=i=>c+i*.55;
  return voo(t,[380,322,1.100],[c-.15,660,344,1.030,.9])(escura()
   +bota(t,{x:80,y:110,w:470,h:460,t0:a-.2,de:'esq',dur:.36,sd:4},()=>O.janela(460,440,{barra:C.tom},t>b?salta(t,b,.5,[230,-260],[110,42],0,()=>O.folha(240,300,{linhas:7,y0:84,passo:28,tit:'Página',sd:5})):''))
   +poeTira(t,a+.1,cn,56,310,62,-2,'cima',{cor:C.am})+(t>b?canto(t,s,15.15,15.5,508,512,.52):'')
   +Q.map((x,i)=>t>h(i)?bota(t,{x:590,y:84+i*168,w:600,h:150,g:[1,-1,1][i],t0:h(i),de:'dir',dur:.34,sd:i+5},()=>peca(corta(590,146,i+6,2),[C.pap,C.ceu,C.ros][i],quebra(x,44,530,`600 44px ${LEG}`).map((l,k)=>txt(l,30,60+k*52,44,{f:'l'})).join(''))):'').join(''))},
// 7. três respostas e um café
(t,s)=>{const[r3,h16]=s.d,a=s.q('três')-.35,b=s.q('sala')-.5,c=s.q('café')-.9,k=i=>a+i*.22;
  return voo(t,[500,344,1.080],[b,640,344,1.040,.9])(sala()+O.madeira(560)
   +[0,1,2].map(i=>bota(t,{x:110+i*30,y:110+i*136,w:400,h:110,g:[-2,1,-1][i],t0:s.c+.05+i*.06,de:'esq',dur:.3,sd:i+4,mudo:i>0},()=>peca(corta(390,106,i+5,2),[C.pap,C.ceu,C.ros][i],lista(2,j=>`<path d="M30 ${40+j*32}h${[230,150][j]}" stroke="${C.tin}" stroke-opacity=".4" stroke-width="11" stroke-linecap="round"/>`)))+(t>k(i)?certo(t,k(i),436+i*30,160+i*136,34,{esp:17,s:i+1}):'')).join('')
   +(t>b?bota(t,{x:640,y:96,w:280,h:470,t0:b,de:'dir',dur:.36,sd:8},()=>recorta(`<path d="M0 0H270V464H0Z" fill="${C.mae}"/><path d="M18 18H252V464H18Z" fill="${C.mad}"/>`)+`<circle cx="222" cy="250" r="14" fill="${C.am}"/>`+em(62,70,tira('Reunião',38,C.pap,C.tin,4,14).s))+em(780,42,''):'')
   +(t>b+.2?em(1080,190,bota(t,{x:-100,y:-100,w:200,h:200,t0:b+.2,de:'cima',dur:.3,sd:3},()=>em(100,100,O.relogio(15.800,96)))):'')
   +(t>c?bota(t,{x:960,y:388,w:230,h:180,t0:c,de:'dir',dur:.34,sd:5},()=>em(0,0,O.xicara(t),0,1.640)):''))},
// 8. prova, conta, crítica
(t,s)=>{const L=s.d,h=[s.q('Peça')-.25,s.q('refaça')-.3,s.q('crítica')-.5];
  return voo(t,[560,344,1.090],[h[2]-.1,650,344,1.030,.9])(escura()
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[62,62,50][i],[330,360,400][i],[92,232,380][i],[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +(t>h[0]+.2?bota(t,{x:800,y:72,w:180,h:220,g:4,t0:h[0]+.2,de:'dir',dur:.32,sd:4},()=>O.contrato('',{sd:5,linhas:5}).replace('<g','<g'),''):'')
   +(t>h[1]+.2?bota(t,{x:950,y:180,w:190,h:260,g:-5,t0:h[1]+.2,de:'dir',dur:.32,sd:5},()=>O.calculadora('4.000')):'')
   +(t>h[2]+.2?bota(t,{x:900,y:280,w:320,h:310,t0:h[2]+.2,de:'baixo',dur:.36,sd:6},()=>busto('exemplo',t)):''))}];
CENAS['boas-praticas-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['boas-praticas-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>sala()+O.madeira(590,'#8d8a82','#7a776f')+em(190,350,O.relogio(14.03,170))+em(790,350,O.caminhao(0,'',C.am),0,.760),x:()=>em(400,46,tira('Uma decisão',92,C.am,C.tin,4).s,-2)+em(470,178,tira('até as 16h',92,C.tom,C.pap,6).s,1.500)};}
