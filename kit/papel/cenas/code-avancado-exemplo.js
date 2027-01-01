// O primeiro dia do Claude na Loja Sol: o bilhete curto, o rolo que arruma e o mistério do frete.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 nova=(t,b=1,o=0)=>O.gente({pele:'#a9714b',cabelo:'#1d1512',tipo:'coque',roupa:C.am,boca:b,olha:o,brinco:1}),
 torto=(y0,k,w=420)=>lista(8,i=>{const d=[0,46,12,70,-8,38,60,6][i],g=[0,3,-4,5,-3,4,-5,2][i],x=40+mist(d,[0,26,26,52,26,0,26,0][i],k(i)),L=[210,160,250,130,220,150,120,190][i];return`<path d="M${n1(x)} ${y0+i*48}h${L}" transform="rotate(${n1(mist(g,0,k(i)))} ${n1(x)} ${y0+i*48})" stroke="${k(i)>.9?C.fol:C.tin}" stroke-opacity="${k(i)>.9?.9:.5}" stroke-width="16" stroke-linecap="round"/>`});
CENAS['code-avancado-exemplo']=[
// 1. primeiro dia
(t,s)=>{const[lj,d1]=s.d,a=s.q('conhece')-.5,b=s.q('virtual')-.5,c=s.q('igual')-.5;
  return voo(t,[440,344,1.100],[b,640,344,1.030,.9])(claro()+O.madeira(604)
   +bota(t,{x:130,y:190,w:300,h:420,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>em(0,0,nova(t,t>a?3:2,t>a?Math.sin(t*2.400):0),0,1.400)+em(206,250,O.cracha(d1,C.tom,34),4,.660))
   +(t>a?[[470,110,'?'],[540,230,'?'],[470,350,'?']].map(([x,y],i)=>bota(t,{x,y,w:100,h:110,g:[-8,6,-4][i],t0:a+i*.14,t1:b,para:'cima',de:'perto',dur:.22,sd:i+3},()=>peca(corta(96,106,i+3,1.500),[C.am,C.ros,C.ceu][i],txt('?',48,82,86,{a:'middle',cor:C.ver})))).join(''):'')
   +(t>b?bota(t,{x:620,y:84,w:560,h:500,t0:b,de:'dir',dur:.34,sd:6},()=>O.janela(550,440,{barra:C.pet},`<path d="M0 0H550V92H0Z" fill="${C.am}"/>`+txt(lj,275,66,62,{a:'middle',cor:C.ver})+lista(6,i=>em(30+(i%3)*172,112+(i/3|0)*146,peca(corta(150,128,i+3,1),[C.ceu,C.ros,'#c9dcb4'][i%3],`<path d="M46 34H104L96 84H54Z" fill="${C.pap}"/><path d="M58 34Q58 16 75 16Q92 16 92 34" fill="none" stroke="${C.tin}" stroke-width="6"/>`))))):'')
   +(t>c?bota(t,{x:850,y:340,w:180,h:220,g:-5,t0:c,de:'cima',dur:.3,sd:5},()=>em(0,0,O.cracha('Claude',C.tom,34),0,1.100)):''))},
// 2. o CLAUDE.md
(t,s)=>{const L=s.d,h=[s.q('centavos')-1,s.q('pasta')-.4,s.q('onde')-.4],c=s.q('armadilha')-.3,z=s.q('curtinho')-.35;
  return voo(t,[430,344,1.080],[h[0]-.3,640,344,1.030,.9])(areia()+O.madeira(604)
   +bota(t,{x:80,y:66,w:640,h:530,g:-.6,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>peca(corta(630,524,6,2),C.pap,`<path d="M0 0H630V86H0Z" fill="${C.tom}"/>`+txt('CLAUDE.md',315,62,56,{a:'middle',cor:C.pap})+lista(3,i=>`<path d="M40 ${200+i*132}H590" stroke="${C.cin}" stroke-width="4"/>`)+L.map((x,i)=>t>h[i]?mao(x.slice(0,Math.ceil((t-h[i])*22)),42,184+i*132,58,[C.ver,C.tin,C.azu][i],0,'start'):'').join('')))
   +(t>z?poeTira(t,z,'curtinho',70,970,220,-3,'dir',{cor:C.am,t1:c,para:'dir'}):'')
   +(t>c&&t<h[1]+.1?bota(t,{x:770,y:120,w:400,h:190,g:-3,t0:c,t1:h[1],para:'dir',de:'dir',dur:.3,sd:5},()=>em(0,0,O.etiqueta('R$ 50',C.am,50),0,1.700))+(t>h[0]+.3?bota(t,{x:780,y:360,w:400,h:190,g:2,t0:h[0]+.3,t1:h[1],para:'dir',de:'dir',dur:.3,sd:6},()=>em(0,0,O.etiqueta('5000',C.ceu,54),0,1.700)):''):'')
   +(t>h[1]?bota(t,{x:800,y:150,w:330,h:260,t0:h[1],t1:h[2],para:'baixo',de:'dir',dur:.3,sd:6},()=>em(0,0,O.pasta(C.am,'migracoes',30),0,1.300)+em(120,90,O.tranca(0,C.tom),0,.900)):'')
   +(t>h[2]+.05?bota(t,{x:820,y:130,w:300,h:420,t0:h[2]+.05,de:'dir',dur:.3,sd:7},()=>O.apostila('README','a história','#2f5a34',46)):''))},
// 3. o rolo que passa atrás
(t,s)=>{const[sq,fm]=s.d,a=s.q('Editou')-.4,b=s.q('formatador')-.3,c=s.q('arrumando')-.2,d=s.q('esquecer')-.5,r=lim((t-b)/1.700),k=i=>suave(lim((r*9-i-.6)/.8));
  return voo(t,[560,344,1.080],[b,640,344,1.040,.9])(rosa()+O.madeira(604)
   +bota(t,{x:330,y:66,w:470,h:530,t0:s.c+.1,de:'baixo',dur:.34,sd:4},()=>peca(corta(460,520,7,2),C.pap,`<path d="M0 0H460V64H0Z" fill="${C.pet}"/>`+torto(118,k)))
   +(t>a&&t<b+.2?bota(t,{x:600,y:250,w:260,h:260,t0:a,t1:b,para:'dir',de:'dir',dur:.28,sd:5},()=>O.escreve('#b87650',C.fol)):'')
   +(t>b-.1&&r<1.01?em(330,mist(130,520,r),bota(t,{x:-20,y:-50,w:520,h:120,t0:b-.1,de:'esq',dur:.24,sd:6},()=>recorta(`<path d="M-10 -26H480V26H-10Z" fill="${C.am}"/><path d="M480 -8H540V8H480Z" fill="${C.tin}"/><path d="M520 -8H540V90H520Z" fill="${C.tin}"/>`)+`<path d="M${n1((t*260)%60)} -26v52M${n1((t*260)%60+120)} -26v52M${n1((t*260)%60+240)} -26v52M${n1((t*260)%60+360)} -26v52" stroke="${C.mae}" stroke-width="7" opacity=".6"/>`)):'')
   +(t>a?poeTira(t,a,sq,42,206,140,-4,'esq',{cor:C.ceu}):'')+(t>c?poeTira(t,c,fm,70,1000,220,3,'dir',{cor:C.fol,tin:C.pap}):'')+(t>d?certo(t,d,1000,400,70,{esp:28}):''))},
// 4. o mistério do frete
(t,s)=>{const[q,c1,c2,c3,ra]=s.d,a=s.c+.15,b=s.q('procurar')-.6,h=[s.q('carrinho')-.3,s.q('checkout')-.3,s.q('e-mail')-.3],e=s.q('usava')-.5,P=[[120,330],[510,350],[900,330]],ic=['caixa','trena','envelope'];
  return voo(t,[640,330,1.090],[h[0]-.2,640,344,1.030,.9])(O.cortica()
   +bota(t,{x:330,y:108,w:620,h:130,g:-1,t0:a,de:'cima',dur:.32,sd:3},()=>peca(corta(610,118,5,2),C.am,mao(q.slice(0,Math.ceil(Math.max(0,t-s.q('onde')+.3)*20)),62,80,58,C.tin,0,'start'))+em(26,14,O.alfinete(C.ver,1)))
   +(t>b&&t<h[0]+.3?em(mist(240,1040,(Math.sin(t*2.200)+1)/2),400+Math.sin(t*3.600)*50,bota(t,{x:-90,y:-90,w:260,h:260,t0:b,t1:h[0],para:'baixo',de:'baixo',dur:.26,sd:4},()=>O.lupa(90,'','av'))):'')
   +P.map(([x,y],i)=>t>h[i]+.15?reta(`M${640+(i-1)*60} 226L${x+130} ${y+8}`,C.ver,6):'').join('')
   +P.map(([x,y],i)=>t>h[i]?bota(t,{x,y,w:260,h:210,g:[-3,2,-1][i],t0:h[i],de:'perto',dur:.26,sd:i+4},()=>peca(corta(256,204,i+4,2),i===2&&t>e?'#f0c0b2':C.pap,em(78,18,O.ferramenta(ic[i],1))+txt([c1,c2,c3][i],128,176,46,{a:'middle'}))+em(118,-12,O.alfinete(C.azu,1))):'').join('')
   +(t>e?poeTira(t,e,ra,48,1020,566,-3,'baixo',{cor:C.tom,tin:C.pap})+em(906,336,O.teia(110)):''))},
// 5. a loja inteira e três linhas
(t,s)=>{const[lj,t3]=s.d,a=s.q('recebeu')-.5,b=s.q('três')-.3,c=s.q('erro')-.4,n=Math.round(40*lim((t-s.c)/1.100));
  return voo(t,[330,344,1.090],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +[[90,1],[270,.82],[420,.93]].map(([x,k],i)=>em(x,604,O.pilha(Math.max(1,Math.round(n*k)),170,i+3))).join('')+(t>s.c+.9?poeTira(t,s.c+.9,lj,60,350,110,-2,'cima',{cor:C.am}):'')
   +(t>a?bota(t,{x:770,y:230,w:380,h:290,g:2,t0:a,de:'dir',dur:.32,sd:6},()=>peca(corta(370,270,6,2),C.pap,lista(3,i=>t>b+i*.25?`<path d="M36 ${70+i*68}h${[290,240,i===2&&t>c?180:200][i]}" stroke="${i===2&&t>c?C.ver:C.tin}" stroke-opacity="${i===2&&t>c?1:.65}" stroke-width="20" stroke-linecap="round"/>`:''))):'')
   +(t>b?poeTira(t,b,t3,70,960,160,-2,'cima',{cor:C.tom,tin:C.pap}):'')+(t>c?risca(t,c,.5,laco(900,438,160,50,4),{cor:C.ver,esp:10})+em(1090,470,bota(t,{x:-40,y:-40,w:120,h:120,t0:c+.2,de:'perto',dur:.26,sd:3},()=>peca(roda(50,3,2),C.am,txt('!',0,32,90,{a:'middle',cor:C.ver})))):''))},
// 6. da casa
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('automatize')-.35,s.q('investigue')-.35],v=s.q('segundo')-.4,w=s.q('casa')-.5;
  return voo(t,[600,344,1.050],[v-.1,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[60,60,60][i],[368,388,376][i],110+i*122,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?bota(t,{x:260,y:474,w:420,h:130,t0:v,de:'baixo',dur:.3,sd:5},()=>em(0,0,tira(t>w?'da casa':'2º dia',70,C.fol,C.pap,5).s,-2)):''))}];
CENAS['code-avancado-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['code-avancado-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(90,236,nova(0,2),0,1.250)+em(290,450,O.cracha('1º dia',C.tom,34),4,.560)+em(820,230,O.janela(380,330,{barra:C.pet},`<path d="M0 0H380V84H0Z" fill="${C.am}"/>`+txt('Loja Sol',190,60,54,{a:'middle',cor:C.ver}))),x:()=>em(130,44,tira('Primeiro dia de trabalho',86,C.am,C.tin,4).s,-1.500)};}
