// Seis horas de luva e sem sinal: o protótipo, a equipe que desliza, uma tela por vez e o teste na prateleira.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu}],LUVA='#e0a526',
 cx=(cor,z=.620)=>e2(O.caixa('',cor,20,C.mae),z),COR=[C.am,C.tom,C.ceu,C.fol],
 est=(x,y,w,n,p)=>peca(`M${x} ${y}h20v${n*p+10}h-20ZM${x+w-20} ${y}h20v${n*p+10}h-20Z`,C.mae)+lista(n,i=>peca(`M${x} ${y+(i+1)*p-12}h${w}v22h-${w}Z`,C.mad)),
 sinal=(k=1)=>lista(4,i=>`<path d="M${i*26} ${80-i*20}H${i*26+18}V90H${i*26}Z" fill="${k?C.fol:C.cin}"/>`),
 item=(nome,n,cor)=>`<path d="M10 40H170V330H10Z" fill="${C.pap}" stroke="${C.cin}" stroke-width="4"/>`+em(44,56,cx(cor,.620))+txt(nome,90,178,26,{a:'middle',f:'l'})+txt(String(n),90,246,66,{a:'middle',cor:C.ver})+`<path d="M22 264H84V318H22Z" fill="${C.tom}"/><path d="M96 264H158V318H96Z" fill="${C.fol}"/>`+txt('-',53,306,46,{a:'middle',cor:C.pap})+txt('+',127,306,46,{a:'middle',cor:C.pap});
CENAS['apps-exemplo']=[
// 1. seis horas
(t,s)=>{const[h6,lv,ss]=s.d,a=s.q('seis')-.5,b=s.q('papel')-.4,c=s.q('luva')-.3,d=s.q('sinal')-.4,e=s.q('aplicativo')-.5,gh=6*suave(lim((t-a)/1.300));
  return voo(t,[420,344,1.090],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +bota(t,{x:0,y:0,w:600,h:610,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>est(50,110,500,2,244)+lista(8,i=>em(78+(i%4)*112,i<4?258:502,cx(COR[i%4],.640))))
   +(t>a&&t<e+.3?em(760,200,bota(t,{x:-110,y:-110,w:220,h:220,t0:a,t1:e,para:'cima',de:'cima',dur:.3,sd:5},()=>em(110,110,O.relogio(gh%12+.001,104))))+poeTira(t,a+.2,h6,90,1030,200,-2,'dir',{cor:C.tom,tin:C.pap,t1:e,para:'dir'}):'')
   +(t>b?em(620,360,bota(t,{x:0,y:0,w:170,h:220,g:-4,t0:b,de:'baixo',dur:.28,sd:3},()=>e2(O.folha(200,260,{tit:'estoque',linhas:6}),.840))):'')
   +(t>c?em(842,386,bota(t,{x:0,y:0,w:130,h:200,t0:c,de:'baixo',dur:.28,sd:5},()=>e2(O.aceno(LUVA,C.pet),1.080)))+poeTira(t,c+.1,lv,40,900,330,2,'perto',{cor:C.am}):'')
   +(t>d?em(1060,396,bota(t,{x:0,y:0,w:160,h:150,t0:d,de:'baixo',dur:.28,sd:6},()=>e2(sinal(0),1.400)))+xis(t,d+.3,1130,460,56,{esp:18})+poeTira(t,d+.1,ss,40,1120,330,-2,'perto',{cor:C.tin,tin:C.am}):'')
   +(t>e?poeTira(t,e,'que app aguenta?',66,920,180,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. quem usa
(t,s)=>{const[qm,bt]=s.d,a=s.q('cor')-.6,b=s.q('quem')-.3,c=s.q('botões')-.8,k=doze(lim((t-c)/.5));
  return voo(t,[420,344,1.100],[b-.2,640,344,1.040,.9])(areia()+O.madeira(604)
   +em(130,86,bota(t,{x:0,y:0,w:270,h:520,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.celular(`<path d="M0 0H200V60H0Z" fill="${C.cin}"/>`+txt('Contar',90,44,30,{a:'middle',cor:C.tin})+(k<1?`<g opacity="${n1(1-k)}">`+lista(3,i=>`<path d="M20 ${92+i*56}H160V${130+i*56}H20Z" fill="none" stroke="${C.tin}" stroke-width="3" stroke-dasharray="8 6"/>`)+`<path d="M30 282H76V306H30ZM104 282H150V306H104Z" fill="none" stroke="${C.tin}" stroke-width="3" stroke-dasharray="8 6"/></g>`:'')+(k>0?txt('12',90,140,76,{a:'middle',cor:C.ver})+em(90,216,`<g transform="scale(${n1(k)})"><path d="M-80 -52H80V52H-80Z" fill="${C.fol}"/>${txt('+',0,36,110,{a:'middle',cor:C.pap})}</g>`)+em(90,314,`<g transform="scale(${n1(k)})"><path d="M-80 -36H80V36H-80Z" fill="${C.tom}"/>${txt('-',0,30,100,{a:'middle',cor:C.pap})}</g>`):'')),1.300)))
   +(t>a&&t<b+.2?em(560,190,bota(t,{x:0,y:0,w:230,h:230,t0:a,t1:b,para:'dir',de:'dir',dur:.3,sd:5},()=>O.ferramenta('pincel',2.200)))+xis(t,a+.5,670,300,100,{esp:24,t1:b}):'')
   +(t>b?em(470,110,O.recado(t,'eu',qm,700,{z:54,n:Math.floor((t-b)*15),sd:4}))+em(1010,400,bota(t,{x:0,y:0,w:130,h:200,t0:b+.6,de:'baixo',dur:.3,sd:6},()=>e2(O.aceno(LUVA,C.pet),1.060))):'')
   +(t>c?poeTira(t,c+.1,bt,66,720,470,-2,'perto',{cor:C.am}):''))},
// 3. a equipe desliza
(t,s)=>{const[ds]=s.d,a=s.q('quieto')-.4,b=s.q('deslizar')-.6,c=s.q('desenho')-.8,d=s.q('Entrou')-.3,cyc=i=>suave(lim((t-b-i*1.050)/.5)),k=t>b?cyc(0)+cyc(1)+cyc(2):0,N=[['detergente',12],['esponja',30],['luva',8],['balde',5]],mx=t>b?(t-b)%1.050:0;
  return voo(t,[640,344,1.110],[b-.1,640,344,1.040,.9])(rosa()+O.madeira(604)
   +em(500,80,bota(t,{x:0,y:0,w:280,h:530,t0:s.c+.02,de:'cima',dur:.34,sd:4},()=>e2(O.celular(`<path d="M0 0H200V30H0Z" fill="${C.pet}"/>`+N.map(([n,q],i)=>{const X=(i-k)*190;return Math.abs(X)<200?em(X,0,item(n,q,COR[i])):''}).join('')),1.340)))
   +P.map((p,i)=>em([60,250,1010][i],[300,340,310][i],bota(t,{x:0,y:0,w:230,h:300,t0:s.c+.2+i*.12,de:i<2?'esq':'dir',dur:.3,sd:i+4},()=>e2(O.gente({...p,boca:1,olha:i<2?1:-1}),[1,.860,.980][i])))).join('')
   +(t>b&&t<c?em(mx<.6?mist(770,560,suave(lim(mx/.5))):mist(560,770,suave(lim((mx-.6)/.4))),mist(380,350,lim(mx*3)),O.dedo(LUVA,C.pet),14):'')
   +(t>a&&t<b+.2?em(820,120,bota(t,{x:0,y:0,w:250,h:120,t0:a,t1:b,para:'dir',de:'perto',dur:.26,sd:3},()=>em(120,60,tira('silêncio',50,C.tin,C.am,4).s,-3))):'')
   +(t>b+.2?poeTira(t,b+.2,ds,70,250,150,-3,'esq',{cor:C.am}):'')+(t>c?poeTira(t,c,'não estava',46,1080,108,2,'dir',{cor:C.pap,tin:C.ver})+poeTira(t,c+.2,'no desenho',46,1070,184,-2,'dir',{cor:C.pap,tin:C.ver}):'')+(t>d?em(798,290,bota(t,{x:0,y:0,w:230,h:90,g:-6,t0:d,de:'perto',dur:.22,sd:5},()=>O.marcaCarimbo('entrou',52,C.ver))):''))},
// 4. uma tela
(t,s)=>{const[u1,ma]=s.d,a=s.q('entrega')-.5,b=s.q('teste')-.5,c=s.q('avião')-.5,d=s.q('funciona')-.4,q=doze(lim((t-c)/.35));
  return voo(t,[420,344,1.090],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(70,150,bota(t,{x:0,y:0,w:520,h:330,t0:s.c+.04,de:'esq',dur:.34,sd:4},()=>O.terminal(t,['> plano','só a tela Contar',...(t>a?['> faça','pronto']:[]),...(t>b?['> teste']:[])],500,310)))
   +(t>a?em(690,92,bota(t,{x:0,y:0,w:270,h:510,t0:a,de:'baixo',dur:.34,sd:5},()=>e2(O.celular(`<path d="M0 0H200V60H0Z" fill="${C.pet}"/>`+txt('Contar',90,44,32,{a:'middle',cor:C.am})+txt(String(t>d?12+Math.floor((t-d)*4):12),90,150,84,{a:'middle',cor:C.ver})+`<path d="M12 180H168V262H12Z" fill="${C.fol}"/><path d="M12 276H168V340H12Z" fill="${C.tom}"/>`+txt('+',90,248,80,{a:'middle',cor:C.pap})+txt('-',90,328,72,{a:'middle',cor:C.pap})),1.290)))+poeTira(t,a+.2,u1,44,320,540,-2,'baixo',{cor:C.am}):'')
   +(t>c-.5?em(1040,200,bota(t,{x:0,y:0,w:140,h:220,t0:c-.5,de:'dir',dur:.28,sd:6},()=>e2(O.chaveLiga(q,C.am),1.450)))+poeTira(t,c-.3,ma,44,1108,146,2,'dir',{cor:C.tin,tin:C.am}):'')
   +(t>d?certo(t,d,1110,510,62,{esp:26}):''))},
// 5. três prateleiras
(t,s)=>{const[t6,p3]=s.d,a=s.q('seis')-.5,b=s.q('vale')-.5,c=s.q('sinal')-.4,d=s.q('três')-.6,e=s.q('Funcionou')-.3,Q=[12,30,8];
  return voo(t,[640,344,1.100],[b,640,344,1.040,.8])(areia()+O.madeira(604)
   +(t<b+.3?em(300,70,bota(t,{x:0,y:0,w:690,h:530,t0:s.c+.02,t1:b,para:'esq',de:'cima',dur:.34,sd:4},()=>peca(corta(680,520,6,2),C.pap,`<path d="M0 0H680V86H0Z" fill="${C.pet}"/>`+txt(t>a?t6:'plano, tela',340,62,56,{a:'middle',cor:C.am})+lista(6,i=>`<path d="M${40+(i%2)*320} ${116+(i/2|0)*130}h280v110h-280Z" fill="${t>a+.3+i*.24?'#c9dcb4':C.cin}" opacity="${t>a+.3+i*.24?1:.3}"/>`+txt(['conta','soma','sem rede','vazio','erro','volta'][i],66+(i%2)*320,184+(i/2|0)*130,42)+certo(t,a+.3+i*.24,280+(i%2)*320,170+(i/2|0)*130,24,{esp:13,mudo:i%2})))))  :'')
   +(t>b?bota(t,{x:0,y:0,w:640,h:620,t0:b,de:'esq',dur:.34,sd:5},()=>est(60,84,520,3,172)+lista(9,i=>em(96+(i%3)*124,[146,318,490][i/3|0],cx(COR[i%4],.620))))+em(736,110,bota(t,{x:0,y:0,w:250,h:480,t0:b+.2,de:'dir',dur:.32,sd:6},()=>e2(O.celular(`<path d="M0 0H200V60H0Z" fill="${C.pet}"/>`+em(22,10,e2(sinal(t<c?1:0),.420))+txt(String(t>d?Q[Math.min(2,Math.floor((t-d)/.55))]:0),90,170,92,{a:'middle',cor:C.ver})+`<path d="M12 200H168V282H12Z" fill="${C.fol}"/><path d="M12 294H168V346H12Z" fill="${C.tom}"/>`+txt('+',90,268,80,{a:'middle',cor:C.pap})),1.220))):'')
   +(t>c?xis(t,c+.1,796,150,38,{esp:15})+poeTira(t,c+.1,'sem sinal',42,1118,190,3,'dir',{cor:C.tin,tin:C.am}):'')
   +(t>d?Q.map((q,i)=>t>d+i*.55?em(470,112+i*172,bota(t,{x:0,y:0,w:110,h:80,t0:d+i*.55,de:'perto',dur:.22,sd:i+3},()=>em(50,40,tira(String(q),56,C.am,C.tin,i+3).s,-4))):'').join('')+poeTira(t,d+.2,p3,36,1118,300,-2,'dir',{cor:C.ceu}):'')+(t>e?certo(t,e,1118,440,70,{esp:28}):''))},
// 6. a meta tem medida
(t,s)=>{const[h6,h2,cr]=s.d,a=s.q('seis')-.5,b=s.q('duas')-.5,c=s.q('cronometrar')-.6,d=s.q('desejo')-.5,K=suave(lim((t-b)/1)),H=360*suave(lim((t-a)/.7));
  return voo(t,[440,344,1.090],[b,640,344,1.040,.9])(rosa()+O.madeira(604)
   +`<path d="M90 606V120" stroke="${C.tin}" stroke-width="6" stroke-linecap="round"/>`+lista(6,i=>`<path d="M80 ${544-i*60}H600" stroke="${C.tin}" stroke-opacity=".16" stroke-width="4"/>`)
   +(t>a?em(130,604-H,recorta(`<path d="M0 0H180V${n1(H)}H0Z" fill="${C.tom}"/>`))+poeTira(t,a+.5,h6,62,222,604-H-46,-2,'cima',{cor:C.pap,tin:C.ver}):em(130,590,recorta(`<path d="M0 0H180V14H0Z" fill="${C.tom}"/>`)))
   +(t>b?em(380,604-360+240*K,recorta(`<path d="M0 0H180V${n1(360-240*K)}H0Z" fill="${C.fol}"/>`))+poeTira(t,b+.8,h2,62,470,420,2,'perto',{cor:C.fol,tin:C.pap}):'')
   +(t>c?em(840,290,bota(t,{x:-150,y:-170,w:300,h:330,t0:c,de:'dir',dur:.32,sd:5},()=>em(150,170,recorta(`<path d="M-22 -166H22V-126H-22Z" fill="${C.tin}"/><path d="M84 -126L108 -102L90 -84L66 -108Z" fill="${C.tin}"/>`)+O.relogio(3+(t*.9)%1,128))))+poeTira(t,c+.2,cr,56,840,500,-2,'baixo',{cor:C.am}):'')
   +(t>d?em(1010,96,bota(t,{x:0,y:0,w:240,h:130,t0:d,de:'cima',dur:.34,sd:6},()=>O.nuvem(1.500)+txt('desejo',116,72,44,{a:'middle',cor:C.azu}))):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('tela')-.5,s.q('teste')-.35],v=s.q('lojas')-.6;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[370,350,370][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(430,426,bota(t,{x:0,y:0,w:260,h:190,t0:v,de:'baixo',dur:.28,sd:5},()=>[0,1].map(i=>em(i*130,0,e2(O.celular(`<rect width="200" height="400" fill="${[C.ceu,C.ros][i]}"/>`+em(40,120,O.ferramenta('caixa',1)),200,390),.450))).join(''))):''))}];
CENAS['apps-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['apps-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+bota(9,{x:0,y:0,w:10,h:10,t0:0,mudo:1},()=>'')+em(120,330,e2(O.aceno(LUVA,C.pet),1.400))+em(1010,250,e2(O.celular(item('luva',8,C.tom)),.880),5),x:()=>em(90,40,tira('De luva e sem sinal.',108,C.am,C.tin,4).s,-2)+em(300,190,tira('Que app aguenta?',88,C.tom,C.pap,6).s,1.500)};}
