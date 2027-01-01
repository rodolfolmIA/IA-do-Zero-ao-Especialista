// Dezessete pessoas no domingo. A conta da carne feita na tela, conferida no papel e testada com o dedo engordurado.
{const quintal=()=>fundo('#cfe3c9',pontos('#bdd7b6',-60,-60,44,32,21,8))+O.morros(588,'#9dbf97',5),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),
 PV=['#8d5a3b','#f0c8a0','#c98d62','#6f452c','#ecb48c','#a8693f'],CB=['#1d120c','#5b3a22','#8d8a82','#2a1a12','#8a3f1d'],TP=['cacho','curto','chanel','topete','coque','black','liso'],RP=[C.tom,C.am,C.azu,C.ros,C.fol,C.pap,C.ceu],
 gt=(i,t=0,o={})=>O.gente({pele:PV[(i*5+1)%6],cabelo:CB[(i*3)%5],tipo:TP[(i*4)%7],roupa:RP[(i*3+1)%7],boca:i%3?0:1,pisca:pisca(t+i*.63),...o}),CRI={pele:'#c98d62',cabelo:'#2a1a12',tipo:'curto',roupa:C.am,boca:1},ADU={pele:'#8d5a3b',cabelo:'#1d120c',tipo:'chanel',roupa:C.tom,brinco:C.am},
 calc=(q=1,grande=0,t=0,ap=0)=>O.celular(`<path d="M10 14H230V74H10Z" fill="${C.ver}"/>`+txt('Churrasco',120,58,32,{a:'middle',cor:C.pap})+[['Adultos','12'],['Crianças','5']].map(([a,b],i)=>txt(a,26,116+i*50,26,{f:'l'})+txt(b,212,116+i*50,34,{a:'end'})).join('')+`<path d="M22 190H218V256H22Z" fill="#ffe9a8"/>`+(q?txt('5,8 kg',120,238,44,{a:'middle',cor:C.ver}):'')+(grande?`<path d="M18 ${322+ap*5}H222V${392+ap*5}H18Z" fill="${ap?'#3f6b3f':C.fol}"/>`+txt('Calcular',120,368+ap*5,34,{a:'middle',cor:C.pap}):`<path d="M176 274h40v20h-40z" fill="${C.fol}"/>`),240,430,C.pap,61);
CENAS['artifacts-exemplo']=[
// 1. a pergunta que acaba com amizades
(t,s)=>{const[dm,p17,qc]=s.d,a=s.q('dezessete')-.3,b=s.q('acabou')-.2,c=s.q('quanto')-.35,n=Math.floor(17*lim((t-a)/1.300));
  return voo(t,[520,344,1.100],[a,640,344,1.040,1.200],[c,700,344,1.060,.7])(quintal()
   +bota(t,{x:850,y:238,w:370,h:350,t0:s.c+.02,de:'dir',dur:.36,sd:4},()=>O.churrasqueira(t))+bota(t,{x:78,y:78,w:150,h:150,g:-4,t0:s.c+.1,de:'esq',dur:.3,sd:5},()=>em(0,0,O.calendario('dom',C.ver,46),0,1.060))
   +lista(n,i=>{const l=i<9?0:1,x=70+(l?i-9:i)*82+l*40,y=l?346:216,h=a+i*.076;return bota(t,{x,y:y+(t>b?Math.sin(t*9+i*2)*4:0),w:90,h:120,t0:h,de:'baixo',dur:.2,sd:i+2,mudo:i%4>0},()=>em(0,0,gt(i,t,t>b?{boca:[3,2,4][i%3]}:{}),0,.400))})
   +(t>a?poeTira(t,a+.2,p17,62,480,88,-2,'cima',{cor:C.am}):'')+(t>c?poeTira(t,c,qc,88,620,474,-2,'baixo',{cor:C.tom,tin:C.pap}):''))},
// 2. descrever em vez de programar
(t,s)=>{const L=s.d,a=s.q('código')-.3,b=s.q('descrevi')-.5,h=[s.q('Quem')-.25,s.q('entra')-.45,s.q('sai')-.45];
  return voo(t,[500,344,1.110],[h[0],640,344,1.040,.9])(claro()+O.madeira(596)
   +(t<b+.4?bota(t,{x:240,y:120,w:520,h:420,g:-2,t0:s.c+.02,t1:b,para:'baixo',de:'esq',dur:.34,sd:3},()=>O.janela(510,410,{barra:C.pet,cor:C.noi},lista(7,i=>`<path d="M${30+[0,30,60,60,30,60,0][i]} ${34+i*44}h${[150,220,170,240,120,190,90][i]}" stroke="${[C.tom,C.am,C.ceu,C.pap][i%4]}" stroke-width="14" stroke-linecap="round"/>`)))+(t>a?xis(t,a,498,330,120,{cor:C.ver,esp:26}):''):'')
   +(t>b?bota(t,{x:80,y:84,w:690,h:510,g:-1,t0:b,de:'dir',dur:.36,sd:5},()=>peca(corta(680,496,7,2),C.am,L.map(([x,y],i)=>t>h[i]?txt(x+':',38,84+i*156,58,{cor:C.ver})+mao(y.slice(0,Math.ceil(y.length*lim((t-h[i]-.15)/.7))),38,146+i*156,56,C.tin,-.5,'start'):'').join(''))):'')
   +(t>h[0]+.2?bota(t,{x:850,y:70,w:360,h:170,t0:h[0]+.2,de:'dir',dur:.3,sd:4},()=>em(0,0,O.celular(em(40,70,gt(1,t),0,.500)+em(100,110,gt(3,t),0,.450)+em(30,190,gt(4,t),0,.450),200,330),0,.500)+[0,1,2].map(i=>em(130+i*78,20+i%2*16,gt(i+5,t),0,.440)).join('')):'')
   +(t>h[1]+.2?bota(t,{x:860,y:252,w:340,h:170,t0:h[1]+.2,de:'dir',dur:.3,sd:6},()=>em(0,0,O.gente({...ADU,pisca:pisca(t)}),0,.560)+em(160,48,O.gente({...CRI,pisca:pisca(t+1)}),0,.400)+`<path d="M276 84h60m-24-24l24 24l-24 24" fill="none" stroke="${C.fol}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`):'')
   +(t>h[2]+.2?bota(t,{x:850,y:446,w:370,h:130,t0:h[2]+.2,de:'dir',dur:.3,sd:7},()=>em(0,14,O.bife(1.050))+em(140,16,O.pao(),0,.620)+em(262,0,`<path d="M14 0H42V26Q56 36 56 54V124H0V54Q0 36 14 26Z" fill="${C.fol}" stroke="${C.pap}" stroke-width="5"/><path d="M0 64H56V98H0Z" fill="${C.pap}"/>`)):''))},
// 3. a regra da conta, com os botões de mudar
(t,s)=>{const[g4,g2,qm]=s.d,a=s.q('quatrocentos')-.45,b=s.q('duzentos')-.45,c=s.q('quero')-.4,v=t>c+.4?Math.sin((t-c)*2.600):0,Z=(x,p,h,g,tam,i)=>t>h?bota(t,{x,y:96,w:440,h:380,g:i?1:-1,t0:h,de:i?'dir':'esq',dur:.34,sd:i+4},()=>peca(corta(430,370,i+5,2),i?C.ceu:C.pap,em(30,110,O.gente({...p,pisca:pisca(t+i)}),0,i?.660:.900)+em(i?246:232,[130,110][1-i],O.bife(tam*(1+v*.14)))+txt(g,i?316:314,308,66,{a:'middle',cor:C.ver}))):'';
  return voo(t,[400,344,1.120],[b,640,344,1.040,.8])(areia()+O.madeira(594)+(t<a+.2?poeTira(t,s.c+.06,'a regra',90,420,240,-2,'perto',{cor:C.tin,tin:C.am,t1:a-.05,para:'cima'}):'')
   +Z(150,ADU,a,g4,1.420,0)+Z(680,CRI,b,g2,.900,1)
   +(t>c?[0,1].map(i=>em(200+i*530,506,peca(corta(340,64,i+3,1.800),C.pap,`<path d="M34 32H306" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/><circle cx="${n1(170+v*90)}" cy="32" r="22" fill="${C.fol}"/>`))).join('')+poeTira(t,c,qm,56,640,66-4,-1.500,'cima',{cor:C.am}):''))},
// 4. na tela e na mão
(t,s)=>{const[a8,k1,tt,bt]=s.d,a=s.q('apareceu')-.3,b=s.q('mão')-.5,h=[s.q('Doze')-.2,s.q('Cinco')-.2,s.q('Cinco',1)-.3],c=s.q('Bateu')-.3,es=(x,y,h0,z,cor=C.tin)=>t>h0?mao(x.slice(0,Math.ceil(x.length*lim((t-h0)/.8))),44,y,z,cor,-.6,'start'):'';
  return voo(t,[330,344,1.120],[b-.1,690,344,1.040,.9])(claro()+O.madeira(594)
   +bota(t,{x:150,y:84,w:310,h:510,g:-2,t0:a,de:'perto',dur:.3,sd:4},()=>em(0,0,calc(t>a+.7?1:0,1),0,1.140))+(t>a+.7&&t<b?O.brilho(t,[[130,120,24],[470,200,28],[450,480,20]],C.am):'')
   +(t>b?bota(t,{x:570,y:76,w:620,h:500,g:1,t0:b,de:'dir',dur:.36,sd:6},()=>peca(corta(610,490,7,2),C.pap,lista(9,i=>`<path d="M0 ${64+i*50}H610" stroke="${C.ceu}" stroke-width="3"/>`)+`<path d="M34 0V490" stroke="${C.ros}" stroke-width="4"/>`+es('12 × 400 g = '+a8,112,h[0],62)+es('5 × 200 g = '+k1,212,h[1],62)+(t>h[2]?`<path d="M44 248H${44+Math.round(480*lim((t-h[2])/.3))}" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`:'')+es(tt,344,h[2]+.25,96,C.ver))):'')
   +(t>h[0]&&t<c?(()=>{const i=t>h[2]+.25?2:t>h[1]?1:0,q=lim((t-h[i])/.8);return em(mist(620,[1080,1020,860][i],q),[190,292,430][i]+Math.sin(t*26)*3*(q<1),O.lapis(C.am),-40,.950)})():'')
   +(t>c?poeTira(t,c,bt,92,1010,470,-7,'perto',{cor:C.fol,tin:C.pap}):''))},
// 5. o dedo engordurado
(t,s)=>{const[mi,pe,fa]=s.d,a=s.q('testei')-.4,b=s.q('minúsculo')-.5,c=s.q('maior')-.5,d=s.q('Agora')-.35,G=t>c+.9,tap=t>d+.3&&Math.floor((t-d)*3)%2===0,dx=t<b?Math.sin(t*3)*20:t<c?Math.sin(t*11)*34:0,px=mist(770,t>d?690:800,suave(lim((t-d)/.4))),py=mist(t<c?392:420,t>d?500:440,suave(lim((t-d)/.4)));
  return voo(t,[640,344,1.080],[b,660,352,1.100,.7],[c-.1,640,344,1.050,.7])(quintal()
   +bota(t,{x:490,y:70,w:300,h:540,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>em(0,0,calc(1,G?1:0,t,tap?1:0),0,1.200))
   +(t>a?em(px+dx,py,O.dedo('#e6b08a',C.azu),mist(14,-7,suave(lim((t-d)/.4))),1.060)+[0,1,2].map(i=>{const u=(t*1.300+i*.33)%1;return`<path d="M${n1(px+dx+30+i*40)} ${n1(py+70+u*90)}q-9 14 0 22q9-8 0-22z" fill="${C.am}" opacity="${n1((1-u)*100)/100}"/>`}).join(''):'')
   +(t>b&&t<c+.2?risca(t,b,.4,laco(718,402,52,34,8),{cor:C.ver,esp:9})+poeTira(t,b+.1,mi,48,284,250,-4,'esq',{cor:C.ver,tin:C.pap,t1:c,para:'esq'}):'')
   +(t>c?bota(t,{x:60,y:170,w:380,h:190,t0:c,de:'esq',dur:.32,sd:6},()=>O.recado(t,'Você',pe,370,{z:52})):'')+(t>d?poeTira(t,d,fa,54,250,420,-3,'esq',{cor:C.fol,tin:C.pap})+(t>d+.5?certo(t,d+.5,930,300,60,{esp:23}):''):''))},
// 6. do grupo para a brasa
(t,s)=>{const L=s.d,a=s.q('discussão')-.5,b=s.q('virou')-.2,h=[s.q('Diga')-.25,s.q('confira')-.35,s.q('teste')-.35];
  return voo(t,[760,344,1.090],[h[0]-.1,640,344,1.030,.9])(quintal()
   +bota(t,{x:870,y:232,w:370,h:360,t0:s.c+.02,de:'dir',dur:.36,sd:4},()=>O.churrasqueira(t))+bota(t,{x:640,y:258,w:310,h:330,t0:s.c+.12,de:'baixo',dur:.36,sd:5},()=>em(0,0,busto('exemplo',t),0,1.040))
   +(t<h[0]?[0,1,2].map(i=>{const k=s.c+.3+i*.35,m=t>b+.2;return t>k?bota(t,{x:[330,410,280][i],y:[90,196,336][i],w:300,h:96,t0:k,t1:h[0]-.05,para:'esq',de:'esq',dur:.26,sd:i+3},()=>O.balao(m?['oba!','eu levo o pão','que horas?'][i]:['é pouco!','é muito!','e a bebida?'][i],[240,300,260][i],40,m?C.am:C.pap,C.tin,i%2?'dir':'esq',i+2)):''}).join(''):'')
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,62,[280,340,320][i],82+i*118,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join(''))}];
CENAS['artifacts-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['artifacts-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>quintal()+em(40,236,O.churrasqueira(1.2),0,1.040)+em(930,160,calc(1,1),4,1),x:()=>em(420,46,tira('Quanto de',104,C.am,C.tin,4).s,-2)+em(470,190,tira('carne?',112,C.tom,C.pap,6).s,1.500)};}
