// Quem aprovou isso? O pedido em quatro linhas, as duas listas, o caminho da aprovação, o que quebra e os testes.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.azu}];
CENAS['microsoft-exemplo']=[
// 1. quem aprovou
(t,s)=>{const[q]=s.d,a=s.q('Chegou')-.4,b=s.q('paga')-.4,c=s.q('quem')-.4,vira=i=>Math.sin(t*3+i)*.9;
  return voo(t,[560,344,1.100],[c,640,344,1.040,.8])(claro()+O.madeira(604)
   +(t<c+.3?em(0,-420*suave(lim((t-c+.05)/.3)),em(150,mist(210,130,suave(lim((t-a)/.4))),O.recado(t,'mensagem','Pode comprar?',380,{z:54,n:Math.floor((t-s.c-.1)*12)}))+(t>a-1?em(860,mist(330,230,suave(lim((t-a)/.4))),O.recado(t,'resposta','ok',200,{z:54,n:Math.floor((t-a+1)*6)})):'')):'')
   +(t>a?em(500,280,bota(t,{x:0,y:0,w:290,h:330,t0:a,de:'cima',dur:.34,sd:4},()=>e2(O.caixa('',C.mad,34,C.mae),1.900)+(t>b?em(76,120,bota(t,{x:0,y:0,w:150,h:70,t0:b,de:'perto',dur:.22,sd:3},()=>O.marcaCarimbo('pago',46,C.ver)),-8):''))):'')
   +(t>c?[[160,0],[900,1],[1050,2]].map(([x,i])=>em(x,300,bota(t,{x:0,y:0,w:210,h:310,t0:c+i*.12,de:'baixo',dur:.28,sd:i+4},()=>e2(O.gente({...P[i],boca:3,olha:vira(i*2)}),i?.800:1))) ).join('')+poeTira(t,c,q,64,690,170,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. quatro linhas
(t,s)=>{const L=s.d,h=[s.q('tem')-.4,s.q('quero')-.35,s.q('regra')-.35,s.q('limite')-.35];
  return voo(t,[560,344,1.060],[h[2],640,344,1.030,.9])(areia()+O.madeira(604)
   +bota(t,{x:80,y:62,w:860,h:540,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>O.janela(850,530,{barra:C.pet},L.map(([q,o],i)=>{const y=12+i*116;return`<path d="M20 ${y}H830V${y+104}H20Z" fill="${t>h[i]?[C.ceu,C.am,'#f0c0b2','#c9dcb4'][i]:C.cin}" opacity="${t>h[i]?1:.22}"/>`+(t>h[i]?txt(q,42,y+68,46,{cor:C.ver})+mao(o.slice(0,Math.ceil((t-h[i]-.1)*24)),222,y+68,50,C.tin,0,'start'):'')}).join('')))
   +(t>h[2]+.3?em(980,150,bota(t,{x:0,y:0,w:240,h:120,g:5,t0:h[2]+.3,de:'dir',dur:.28,sd:5},()=>O.cedula('500','#8fc29a'))):'')+(t>h[3]+.2?em(1020,330,bota(t,{x:0,y:0,w:170,h:200,t0:h[3]+.2,de:'dir',dur:.28,sd:6},()=>e2(O.cofre(0),.700))):''))},
// 3. duas listas e um substituto
(t,s)=>{const[sl,ap,sb]=s.d,a=s.q('Uma')-.35,b=s.q('outra')-.4,c=s.q('férias')-.4,d=s.q('substituto')-.4,I=['cadeira','toner','luvas','lâmpada'],V=['R$ 480','R$ 320','R$ 95','R$ 640'];
  return voo(t,[440,344,1.080],[b-.1,650,344,1.030,.9])(rosa()+O.madeira(604)
   +em(60,120,bota(t,{x:0,y:0,w:530,h:470,g:-1,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>peca(corta(520,460,6,2),C.pap,`<path d="M0 0H520V82H0Z" fill="${C.tom}"/>`+txt(sl,260,58,52,{a:'middle',cor:C.pap})+I.map((x,i)=>t>a+i*.2?`<path d="M20 ${166+i*90}H500" stroke="${C.cin}" stroke-width="3"/>`+txt(x,34,146+i*90,44,{f:'l'})+txt(V[i],486,146+i*90,44,{a:'end'}):'').join(''))))
   +(t>b-.3?em(660,120,bota(t,{x:0,y:0,w:560,h:470,g:1,t0:b-.3,de:'dir',dur:.34,sd:5},()=>peca(corta(550,460,7,2),C.pap,`<path d="M0 0H550V82H0Z" fill="${C.azu}"/>`+txt(ap,275,58,52,{a:'middle',cor:C.pap})
     +[0,1].map(i=>t>b+.3+i*.2?em(36,104+i*176,e2(O.gente({...P[i?1:0],boca:1}),.480))+txt(['Compras','Oficina'][i],176,160+i*176,44)+(t>c&&!i?em(104,186,e2(O.guarda(C.tom,C.am),.300)):''):'').join('')
     +(t>d?[0,1].map(i=>em(412,104+i*176,bota(t,{x:0,y:0,w:120,h:150,t0:d+i*.2,de:'dir',dur:.24,sd:i+5},()=>e2(O.gente({...P[2],roupa:i?C.ceu:C.tom,boca:2}),.420)))).join(''):'')))):'')+(t>d?poeTira(t,d,sb,54,1080,556,-2,'baixo',{cor:C.am}):'')+(t>c?em(700,214,xis(t,c+.2,50,0,34,{esp:13})):''))},
// 4. passou de quinhentos
(t,s)=>{const[q5,ok,ga]=s.d,a=s.q('passou')-.4,b=s.q('Passou',1)-.4,c=s.q('responde')-.5,d=s.q('grava')-.5,e=s.q('avisa')-.4,k=suave(lim((t-s.c-.3)/.8)),k2=suave(lim((t-b)/.9)),k3=suave(lim((t-d)/.7));
  return voo(t,[400,344,1.090],[b-.1,660,344,1.030,.9])(claro()+O.madeira(604)
   +`<path d="M40 410H1260" stroke="${C.pap}" stroke-width="54"/><path d="M40 410H1260" stroke="${C.cin}" stroke-width="6" stroke-dasharray="22 18"/>`
   +em(390,410,bota(t,{x:-130,y:-130,w:270,h:270,t0:a-.3,de:'perto',dur:.28,sd:4},()=>em(130,130,peca('M0 -128L128 0L0 128L-128 0Z',C.am,txt('mais de',0,-22,34,{a:'middle',f:'l'})+txt('R$ 500?',0,30,52,{a:'middle',cor:C.ver})))))
   +em(760,214,bota(t,{x:0,y:0,w:210,h:400,t0:b,de:'dir',dur:.32,sd:5},()=>e2(O.celular(txt('Pedido',100,80,34,{a:'middle'})+txt('R$ 640',100,130,44,{a:'middle',cor:C.ver})+em(22,176,O.botao('Aprovar',C.fol,t>c&&t<c+.5?1:0,C.pap,30)),200,390),1)))
   +(t>c?em(mist(960,922,volta(lim((t-c)*2))),376,bota(t,{x:0,y:0,w:300,h:160,g:8,t0:c-.1,t1:d-.1,para:'dir',de:'dir',dur:.26,sd:6},()=>O.dedo('#c98d62',C.azu))):'')
   +em(t>d?mist(700,1040,k3):mist(mist(-90,92,k),610,k2),362,peca(corta(150,96,5,1.800),C.pap,txt('R$ 640',75,60,38,{a:'middle',cor:C.ver})))
   +(t>c+.3?poeTira(t,c+.3,ok,58,870,140,-3,'cima',{cor:C.fol,tin:C.pap}):'')+(t>d?poeTira(t,d,ga,44,1120,236,2,'dir',{cor:C.tom,tin:C.pap}):'')+(t>e?em(1080,480,bota(t,{x:0,y:0,w:120,h:130,t0:e,de:'baixo',dur:.24,sd:3},()=>e2(O.sino(C.am,Math.sin(t*18)*12),.840))):''))},
// 5. o que quebra
(t,s)=>{const[q,f1,f2,f3]=s.d,a=s.q('quebra')-1,h=[s.q('férias')-.6,s.q('Setor')-.35,s.q('exatos')-.5],X=[60,460,860];
  return voo(t,[640,300,1.080],[h[0],640,344,1.030,.9])(esc()+O.madeira(604)
   +(t<h[0]+.3?em(170,206,bota(t,{x:0,y:0,w:450,h:340,g:-2,t0:s.c+.05,t1:h[0],para:'baixo',de:'esq',dur:.34,sd:4},()=>O.planta('<path d="M50 60H190V150H50ZM250 60H390V150H250ZM150 210H290V290H150ZM190 105H250M220 105V210"/>')))+em(800,236,bota(t,{x:0,y:0,w:330,h:370,t0:s.c+.25,t1:h[0],para:'dir',de:'dir',dur:.34,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))):'')+(t>a?em(300,74,bota(t,{x:0,y:0,w:700,h:110,t0:a,de:'cima',dur:.3,sd:3},()=>peca(corta(690,100,3,2),C.am,mao(q.slice(0,Math.ceil((t-a)*20)),345,68,58,C.ver)))):'')
   +(t>a+.5?risca(t,a+.5,.6,[[400,216],[350,290],[430,350],[370,430],[410,530]],{cor:C.am,esp:11,t1:h[0]}):'')
   +[f1,f2,f3].map((x,i)=>t>h[i]?em(X[i],210,bota(t,{x:0,y:0,w:370,h:370,g:[-2,1,-1][i],t0:h[i],de:'baixo',dur:.3,sd:i+4},()=>peca(corta(360,360,i+6,2),[C.ceu,C.ros,'#c9dcb4'][i],txt(x,180,328,[42,34,42][i],{a:'middle'})+(i===0?em(98,36,e2(O.guardasol(),.720)):i===1?em(112,30,e2(O.cadeira(1),.560)):em(66,70,O.cedula('500','#8fc29a'))+`<path d="M30 214H330" stroke="${C.ver}" stroke-width="8" stroke-dasharray="18 12"/>`+txt('limite',180,258,38,{a:'middle',f:'l'}))))):'').join(''))},
// 6. quatro testes
(t,s)=>{const L=s.d,h=[s.q('Quinhentos')-.3,s.q('um')-.9,s.q('Sem')-.35,s.q('recusa')-.4],fim=s.q('motivo')-.2;
  return voo(t,[600,344,1.060],[h[2],640,344,1.030,.9])(areia()+O.madeira(604)
   +em(130,58,bota(t,{x:0,y:0,w:1030,h:548,t0:s.c+.02,de:'cima',dur:.34,sd:4},()=>peca(corta(1020,540,7,2),C.pap,`<path d="M0 0H1020V76H0Z" fill="${C.pet}"/>`+txt('Testes',510,56,52,{a:'middle',cor:C.am})
    +L.map(([q,r],i)=>t>h[i]?`<path d="M26 ${94+i*110}H994V${194+i*110}H26Z" fill="${[C.ceu,C.am,'#f0c0b2','#c9dcb4'][i]}"/>`+txt(q,50,160+i*110,50,{cor:i<2?C.ver:C.tin})+mao(r.slice(0,Math.ceil((t-h[i]-.3)*22)),420,160+i*110,54,C.tin,0,'start'):`<path d="M26 ${94+i*110}H994V${194+i*110}H26Z" fill="${C.cin}" opacity=".2"/>`).join(''))))
   +L.map((x,i)=>t>h[i]+1.200||t>fim+i*.1?certo(t,Math.min(h[i]+1.200,fim+i*.1),1080,200+i*110,30,{esp:15}):'').join(''))},
// 7. nome e data
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('pergunte')-.35,s.q('teste')-.35],v=s.q('nome')-.7;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[370,395,350][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.tom,C.am][i],tin:i===1?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(300,436,bota(t,{x:0,y:0,w:390,h:180,t0:v,de:'baixo',dur:.28,sd:5},()=>peca(corta(380,170,5,2),C.pap,txt('Aprovado por',30,52,34,{f:'l'})+mao('Ana, 12/03',30,116,62,C.azu,0,'start')+certo(t,v+.6,320,90,34,{esp:15})))):''))}];
CENAS['microsoft-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['microsoft-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(110,270,e2(O.gente({...P[0],boca:3,olha:1}),.980))+em(930,270,e2(O.gente({...P[1],boca:3,olha:-1}),.980)),x:()=>em(150,50,tira('Quem aprovou isso?',112,C.tom,C.pap,4).s,-2)};}
