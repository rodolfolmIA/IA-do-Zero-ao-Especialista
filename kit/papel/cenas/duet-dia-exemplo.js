// A quarta-feira do Vasco: nove itens em dez minutos, três que importam, três tarefas ditadas no carro, o cartão com 12% e a lista das 17h30.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 aviao=(cor=C.pap)=>recorta(`<path d="M0 46Q10 30 40 34L120 40L78 0H104L172 42Q206 44 216 58Q206 70 172 72L104 112H78L120 76L44 80L20 104H2L14 66Z" fill="${cor}"/>`);
CENAS['duet-dia-exemplo']=[
// 1. nove itens, dez minutos
(t,s)=>{const[h7,n9,m10]=s.d,b=s.q('nove')-.9,c=s.q('dez')-.5,d=s.q('tempo')-.5;
  return voo(t,[400,344,1.090],[b,640,344,1.035,.9])(claro()+O.madeira(604)
   +em(220,232,bota(t,{x:-150,y:-150,w:300,h:300,t0:s.c+.02,de:'cima',dur:.32,sd:4},()=>em(150,150,O.relogio(7.667+(t-s.c)*.012,138))))+poeTira(t,s.c+.3,h7,62,220,416,-3,'baixo',{cor:C.am})
   +em(446,70,bota(t,{x:0,y:0,w:290,h:530,t0:b-.5,de:'baixo',dur:.34,sd:5},()=>O.celular(lista(9,i=>{const k=volta(lim((t-b-i*.09)/.24));return k>0?`<path d="M16 ${22+i*50}H${n1(16+230*k)}V${62+i*50}H16Z" fill="${[C.ceu,C.am,C.ros][i%3]}"/>`:''}),286,524,C.pap,82)))+(t>b+.7?poeTira(t,b+.7,n9,56,596,236,-3,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>c-.3?em(890,262,bota(t,{x:0,y:0,w:330,h:345,t0:c-.3,de:'dir',dur:.32,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.100))):'')+(t>c?poeTira(t,c,m10,56,1040,92,2,'cima',{cor:C.ver,tin:C.pap}):'')+(t>d?txt('?',800,n1(330+Math.sin(t*8)*10),190,{a:'middle',cor:C.ver}):''))},
// 2. três dos nove
(t,s)=>{const[pg,...R]=s.d,a=s.q('três')-.5,h=[s.q('proposta')-.4,s.q('pauta')-.4,s.q('voo')-.4],b=h[0]-.9,M=[4,0,8],X=i=>60+(i%3)*150,Y=i=>246+(i/3|0)*116;
  return voo(t,[600,344,1.060],[b,640,344,1.035,.9])(areia()+O.madeira(618)
   +em(60,84,O.recado(t,'eu',pg,1020,{z:46,n:Math.floor((t-a+.9)*22)}))
   +lista(9,i=>{const f=M.indexOf(i),q=lim((t-b-.1-i*.05)/.7),sub=f>=0?suave(lim((t-h[f])/.5)):0;if(f<0&&q>=1)return'';const x=f>=0?mist(X(i),560,sub):X(i)-q*40,y=f>=0?mist(Y(i),236+f*122,sub):Y(i)+q*q*520;return em(x,y,bota(t,{x:0,y:0,w:136,h:106,g:f<0?q*30:0,t0:s.c+.1+i*.05,de:'esq',dur:.24,sd:i+3,mudo:i%3},()=>peca(corta(130,100,i+5,2),sub>0?[C.am,C.ceu,C.ros][f]:C.pap,sub>.4?em(18,4,e2(O.ferramenta(['prancheta','relogio','envelope'][f],1),.920)):`<path d="M20 34H106M20 62H84" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)))})
   +(t>b+.5?em(90,262,bota(t,{x:0,y:0,w:330,h:345,t0:b+.5,de:'baixo',dur:.34,sd:9},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.100))):'')
   +h.map((x,i)=>t>x+.3?poeTira(t,x+.3,R[i],54,930,246+i*122,[-1.500,1,-1][i],'dir',{cor:[C.am,C.ceu,C.ros][i]}):'').join('')+(t>h[2]+.5?em(mist(1290,1096,suave(lim((t-h[2]-.5)/1.200))),172-Math.sin(t*3)*6,e2(aviao(),.700),-6):''))},
// 3. no caminho
(t,s)=>{const L=s.d,h=[s.q('Rascunhar')-.3,s.q('Juntar')-.3,s.q('achar')-.3],z=s.q('limite')-.5,n=s.q('envie')-.5;
  return voo(t,[520,344,1.070],[h[1],640,344,1.035,.9])(claro()+em(1120,120,O.sol(50))
   +lista(5,i=>em(n1(((i*330-t*120)%1650+1650)%1650-200),300,e2(O.predio([C.ros,C.ceu,'#c9dcb4',C.am,C.ros][i],3),.560)))+recorta(`<path d="M-80 510H1400V800H-80Z" fill="#5b6d76"/>`)+lista(12,i=>`<path d="M${n1(((i*130-t*320)%1560+1560)%1560-140)} 574h66" stroke="${C.pap}" stroke-width="9"/>`)
   +em(430,352+Math.sin(t*14)*2,bota(t,{x:0,y:0,w:430,h:220,t0:s.c+.05,de:'esq',dur:.4,sd:4},()=>e2(O.carro(t*6,C.tom),1.200)))
   +h.map((x,i)=>t>x?em([60,420,800][i],[84,62,84][i],bota(t,{x:0,y:0,w:400,h:150,t0:x,de:'perto',dur:.26,sd:i+3},()=>O.balao(L[i],[350,370,370][i],46,[C.am,C.ceu,'#c9dcb4'][i],C.tin,i===2?'dir':'esq'))):'').join('')
   +(t>z?em(930,300,bota(t,{x:0,y:0,w:130,h:150,t0:z,de:'cima',dur:.26,sd:5},()=>e2(O.tranca(0),1.240))):'')+(t>n?poeTira(t,n,L[3],58,1010,462,-2,'perto',{cor:C.ver,tin:C.pap}):''))},
// 4. o cartão da proposta
(t,s)=>{const[mb,vl,dc,cb]=s.d,a=s.q('cartão')-.6,h=[s.q('recebe')-.5,s.q('valor')-.4,s.q('doze')-.5],c=s.q('combinado')-.4;
  return voo(t,[420,344,1.080],[h[1],640,344,1.035,.9])(rosa()+O.madeira(618)
   +em(80,66,bota(t,{x:0,y:0,w:640,h:530,t0:s.c+.1,de:'baixo',dur:.34,sd:4},()=>peca(corta(630,520,6,2),C.pap,`<path d="M0 0H630V80H0Z" fill="${C.pet}"/>`+txt('enviar proposta?',315,56,46,{a:'middle',cor:C.pap})
     +[mb,vl,dc].map((x,i)=>`<path d="M28 ${104+i*112}H602V${202+i*112}H28Z" fill="${t>h[i]?[C.ceu,'#c9dcb4',t>c?C.am:C.ros][i]:'#e7dfcc'}"/>`+(t>h[i]?em(40,106+i*112,e2(O.ferramenta(['envelope','balanca','lupa'][i],1),.900))+txt(x,150,170+i*112,48):`<path d="M150 ${153+i*112}H${[460,390,430][i]}" stroke="${C.cin}" stroke-width="20" stroke-linecap="round"/>`)).join('')+em(190,446,O.botao('permitir uma vez',C.fol,0,C.pap,32)))))
   +(t>h[2]+.4?risca(t,h[2]+.4,.6,laco(503,441,64,42,4),{cor:C.ver,esp:11}):'')
   +(t>s.c+.6?em(900,262,bota(t,{x:0,y:0,w:330,h:345,t0:s.c+.6,de:'dir',dur:.32,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.100))):'')+(t>c?em(800,80,bota(t,{x:0,y:0,w:440,h:150,g:-2,t0:c,de:'perto',dur:.26,sd:5},()=>peca(corta(430,140,9,3),C.am,txt(cb,215,86,45,{a:'middle'})))):''))},
// 5. a lista das 17h30
(t,s)=>{const L=s.d,a=s.q('lista')-.5,h=[s.q('proposta')-.5,s.q('orçamento')-.5,s.q('promessa')-.4],rt=s.q('retorno')-.5;
  return voo(t,[420,344,1.080],[a,640,344,1.035,.9])(areia()+em(1180,mist(130,210,lim((t-s.c)/8)),O.sol(56,C.tom))+O.madeira(618)
   +em(214,232,bota(t,{x:-150,y:-150,w:300,h:300,t0:s.c+.02,de:'esq',dur:.32,sd:4},()=>em(150,150,O.relogio(17.500,138))))+poeTira(t,s.c+.3,'17h30',60,214,416,-3,'baixo',{cor:C.tom,tin:C.pap})
   +em(420,74,bota(t,{x:0,y:0,w:800,h:520,t0:a,de:'baixo',dur:.34,sd:5},()=>peca(corta(790,510,7,2),C.pap,[0,1,2].map(i=>`<path d="M26 ${28+i*160}H764V${170+i*160}H26Z" fill="${t>h[i]?['#c9dcb4',C.am,C.ros][i]:'#e7dfcc'}"/>`+(t>h[i]?txt(['pronto','espera você','prometido'][i],166,72+i*160,32,{f:'l'})+(i<2||t>rt?txt(L[i],166,132+i*160,i===2?46:52):''):'')).join(''))))
   +(t>h[0]?certo(t,h[0]+.2,514,172,46,{esp:19}):'')+(t>h[1]?em(466,272,bota(t,{x:0,y:0,w:100,h:130,t0:h[1]+.1,de:'baixo',dur:.24,sd:3},()=>e2(O.gente({...P[0],boca:1}),.420))):'')+(t>h[2]?em(454,448,bota(t,{x:0,y:0,w:120,h:120,t0:h[2]+.1,de:'cima',dur:.24,sd:4},()=>`<g transform="rotate(${n1(Math.sin(t*20)*11)} 55 8)">${e2(O.sino(C.ver,0),.860)}</g>`)):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('delegue')-.35,s.q('leia')-.35],v=s.q('laboratório')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[375,370,300][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(560,424,bota(t,{x:0,y:0,w:170,h:180,g:3,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.calendario('qua',C.ver,54),1.200))):''))}];
CENAS['duet-dia-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['duet-dia-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(604)+em(230,440,O.relogio(7.667,138))+em(930,310,O.celular(lista(9,i=>`<path d="M14 ${16+i*36}H166V${44+i*36}H14Z" fill="${[C.ceu,C.am,C.ros][i%3]}"/>`),200,390,C.pap,83)),x:()=>em(150,36,tira('9 itens em',118,C.am,C.tin,4).s,-2)+em(340,172,tira('10 minutos?',118,C.tom,C.pap,6).s,1.500)};}
