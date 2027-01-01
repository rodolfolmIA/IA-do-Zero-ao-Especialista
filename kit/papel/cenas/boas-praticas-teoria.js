// O painel dos dez hábitos: a cada hábito, uma luz acende. Nada de cartola.
{const PN=(acesas,x=0,y=0,z=1)=>em(x,y,recorta(`<path d="M0 0H700V330H0Z" fill="${C.noi}"/>`)+`<path d="M14 14H686V316H14Z" fill="none" stroke="#3b6169" stroke-width="5"/>`+lista(10,i=>em(84+(i%5)*133,98+Math.floor(i/5)*136,em(0,0,O.luz(acesas>i?1:0,i<4?C.am:i<8?C.ceu:'#a9cfae',''),0,.640)+txt(i+1,0,15,44,{a:'middle',cor:acesas>i?C.tin:'#7f979c'}))),0,z),pe=()=>O.painel(),num=(n,cor=C.am)=>peca(roda(38,n+3,1.200),cor,txt(n,0,18,50,{a:'middle'})),
 cart=(t,t0,n,x,y,g,de,tit,des,cor=C.pap,w=352,h=400)=>t>t0?bota(t,{x,y,w,h,g,t0,de,dur:.36,sd:n+2},()=>peca(corta(w,h,n+4,2),cor,em(50,52,num(n))+des+quebra(tit,46,w-50,`700 46px ${TIT}`).map((l,i,a)=>txt(l,w/2,h-28-(a.length-1-i)*50,46,{a:'middle'})).join(''))):'';
CENAS['boas-praticas-teoria']=[
// 1. nada de mágica: dez luzes
(t,s)=>{const[tr,ha,dz]=s.d,a=s.q('truques')-.3,b=s.q('hábitos')-.45,c=s.q('dez')-.5;
  return voo(t,[640,344,1.070],[b-.1,640,344,1.030,.8])(pe()
   +(t<b+.34?bota(t,{x:470,y:236,w:340,h:280,t0:s.c+.05,t1:b,para:'baixo',de:'baixo',dur:.36,sd:3},()=>em(0,0,O.cartola(),0,1.540)+em(250,-46,O.varinha(),-28+Math.sin(t*3)*7,1.200)+O.brilho(t,[[110,-60,22],[330,-120,18],[30,-20,14]]))+(t>a+.1?xis(t,a+.1,640,350,150,{cor:C.ver,esp:26}):'')+(t>a?poeTira(t,a,tr,62,640,66,-2,'cima',{cor:C.pap,t1:b-.05,para:'cima'}):''):'')
   +(t>b+.1?bota(t,{x:290,y:190,w:700,h:340,t0:b+.1,de:'baixo',dur:.4,sd:5},()=>PN(t>c?Math.floor((t-c)/.13)+1:0)):'')+(t>c+.3?poeTira(t,c+.3,dz,76,640,62,-2,'cima',{cor:C.am}):t>b+.2?poeTira(t,b+.2,ha,76,640,62,2,'cima',{cor:C.ceu,t1:c+.2,para:'cima'}):''))},
// 2. três antes do pedido
(t,s)=>{const[an,L]=s.d,h=[s.q('Comece')-.3,s.f(1)-.1,s.f(2)+.1],c=s.q('conta')-.3;
  return voo(t,[640,344,1.040],[h[0],380,350,1.160,.9],[h[1],640,350,1.160,.9],[h[2],900,350,1.160,.9],[s.fim-1.100,640,344,1.030,.9])(pe()
   +(t<h[0]+.4?poeTira(t,s.c+.1,an,84,640,240,-2,'perto',{cor:C.tin,tin:C.am,t1:h[0]-.05,para:'cima'}):'')
   +cart(t,h[0],1,90,96,-2,'esq',L[0],em(206,168,O.alvo(96))+(t>s.q('pronto')-.3?em(...(()=>{const q=suave(lim((doze(t)-s.q('pronto')+.3)/.25));return[mist(420,206,q),mist(20,168,q)]})(),O.dardo()):''))
   +cart(t,h[1],2,464,96,1,'cima',L[1],em(140,52,O.contrato('Original',{sd:4,linhas:6}),2,.640)+(t>s.q('resumo')-.4?em(24,150,peca(corta(120,120,7,2),C.am,lista(2,i=>`<path d="M18 ${40+i*26}h${[80,54][i]}" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`),0)+xis(t,s.q('resumo')-.1,60,60,52,{cor:C.ver,esp:15}),-6):''),C.ceu)
   +cart(t,h[2],3,838,96,2,'dir',L[2],(t>c?em(40,120,O.calculadora('25%'),-5,.560):'')+(t>s.q('página')-.3?em(150,70,O.folha(110,150,{linhas:4,y0:30,passo:26,m:14,sd:6}),4)+txt('p. 2',206,206,30,{a:'middle',cor:C.ver}):'')+(t>s.q('fonte')-.3?em(232,160,O.alfinete(C.ver,.900))+em(232,206,O.globo(36)):''),'#cfe3c9'))},
// 3. o quarto: conferir pelo risco
(t,s)=>{const[ti,L]=s.d,h=[s.q('nada')-.5,s.q('dinheiro')-.5,s.q('volta')-.5],r=[s.q('olhada')-.4,s.q('Refaça')-.2,s.q('pessoa')-.4],k=t>h[2]?0:t>h[1]?1:t>h[0]?2:-1;
  return voo(t,[500,344,1.060],[h[0]-.1,640,344,1.030,.9])(pe()
   +bota(t,{x:140,y:120,w:190,h:470,t0:s.c+.05,de:'esq',dur:.36,sd:3},()=>em(0,0,O.semaforo(k),0,1.400))+(t>s.c+.3?em(128,112,num(4)):'')
   +(t<h[0]+.3?poeTira(t,s.c+.3,ti,74,760,250,-2,'dir',{cor:C.am,t1:h[0]-.05,para:'dir'}):'')
   +[2,1,0].map((j,i)=>{const[x,y]=[L[i][0],L[i][1]],cy=[400,252,106][i];return t>h[i]?bota(t,{x:380,y:cy,w:800,h:130,t0:h[i],de:'dir',dur:.34,sd:i+4},()=>peca(corta(810,126,i+6,2),[ '#cfe3c9','#ffe08a','#f0b8a8'][i],txt(x,28,52,42,{f:'l'})+(t>r[i]?txt(y,28,106,54,{cor:[C.fol,C.tin,C.ver][i]}):''))):''}).join(''))},
// 4. quarenta pagamentos
(t,s)=>{const[q40]=s.d,a=s.q('quarenta')-.4,b=s.q('pagamentos')-.2;
  return voo(t,[640,344,1.060],[a,640,344,1.110,1.500])(pe()+O.madeira(574)
   +bota(t,{x:330,y:64,w:620,h:490,g:-1,t0:s.c+.04,de:'baixo',dur:.38,sd:4},()=>O.folha(620,480,{linhas:0,sd:6,x:lista(6,i=>t>s.c+.3+i*.2?`<path d="M40 ${120+i*52}h${[200,240,180,220,190,230][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`+txt('R$',360,132+i*52,34,{f:'l'})+`<path d="M420 ${120+i*52}h${[90,110,70,100,80,96][i]}" stroke="${C.tin}" stroke-width="13" stroke-linecap="round"/><path d="M552 ${104+i*52}h32v32h-32z" fill="none" stroke="${C.tin}" stroke-width="4"/>`:'')+txt('Pagamentos de hoje',40,70,48,{cor:C.ver})}))
   +(t>a?poeTira(t,a,q40,76,870,t<1e9?440:0,-4,'dir',{cor:C.am}):'')+(t>b?bota(t,{x:130,y:330,w:200,h:220,t0:b,de:'esq',dur:.34,sd:7},()=>em(20,10,O.ferramenta('carimbo',1.700))+txt('?',170,90,120,{cor:C.ver})):''))},
// 5. menor acesso, só o dado que usa
(t,s)=>{const[du,a1,a2,T]=s.d,h=[s.q('menor')-.5,s.f(1)-.05],c=s.q('pessoal')-.2;
  return voo(t,[640,344,1.040],[h[0],430,350,1.130,.9],[h[1],850,350,1.130,.9])(pe()
   +(t<h[0]+.3?poeTira(t,s.c+.1,du,76,640,240,-2,'perto',{cor:C.tin,tin:C.ceu,t1:h[0]-.05,para:'cima'}):'')
   +cart(t,h[0],5,130,84,-1.500,'esq',a1,lista(4,i=>em(178,118,em(-32,-30,O.chave(C.cin)),[140,112,86,58][i],1.050))+(t>h[0]+.7?xis(t,h[0]+.7,170,190,62,{cor:C.ver,esp:17}):'')+(t>h[0]+1?salta(t,h[0]+1,.35,[520,60],[344,112],50,()=>em(0,0,em(-32,-30,O.chave(C.am)),90,1.250),{som:'clique'})+certo(t,h[0]+1.400,352,318,26,{esp:14}):''),C.pap,440,420)
   +cart(t,h[1],6,640,84,1.500,'dir',a2,txt('Lia',130,76,52)+['CPF','endereço','pedido'].map((x,i)=>txt(x+':',44,148+i*56,42,{f:'l'})+`<path d="M${[140,240,200][i]} ${134+i*56}h${[190,110,130][i]}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`).join('')+(t>c?risca(t,c,.35,[[34,136],[170,128],[350,138]],{cor:C.tin,esp:44})+risca(t,c+.3,.35,[[34,192],[190,186],[370,194]],{cor:C.tin,esp:44,s:4}):'')+(t>c+.9?certo(t,c+.9,392,242,24,{esp:13}):''),C.pap,450,420))},
// 6. olhos novos, e outro caminho
(t,s)=>{const[on,mu]=s.d,a=s.c+.05,b=s.f(1)-.05,v=s.q('caminho')-.5,tr=[0,1,2].map(i=>s.q('três')-.1+i*.42),P=i=>[[700,490],[760,[400,330,260][i]],[870,[380,300,220][i]]];
  return voo(t,[420,350,1.130],[b,850,350,1.090,.9])(pe()
   +cart(t,a,7,130,84,-1.500,'esq',on,em(70,110,O.janela(300,190,{barra:C.pet},''),0,1)+(t>s.q('olhos')-.3?em(146,178,O.olho(),0,1.050):''),C.ceu,440,420)
   +cart(t,b,8,640,84,1.500,'dir',mu,[0,1,2].map(i=>t>tr[i]?risca(t,tr[i],.3,[[70,290],[150,[250,200,150][i]],[236,[250,190,124][i]]],{cor:C.azu,esp:10,s:i+2})+xis(t,tr[i]+.24,270,[250,186,118][i],20,{cor:C.ver,esp:9,s:i+5}):'').join('')+(t>v?risca(t,v,.7,[[70,290],[190,308],[330,296],[372,210],[392,120]],{cor:C.fol,esp:15})+em(394,112,O.alfinete(C.fol,.800)):''),C.pap,450,420))},
// 7. guardar e registrar
(t,s)=>{const[de,gu,re,L]=s.d,a=s.q('Guarde')-.35,b=s.f(1)-.05,h=['decidido','suposto','ficou'].map(w=>s.q(w)-.35);
  return voo(t,[420,350,1.120],[b,850,350,1.110,.9])(pe()
   +(t<a+.3?poeTira(t,s.c+.06,de,64,420,250,-2,'perto',{cor:C.tin,tin:'#a9cfae',t1:a-.05,para:'cima'}):'')
   +cart(t,a,9,130,84,-1.500,'esq',gu,em(66,56,O.gaveta('',t>a+.3?em(150,t>a+.9?60:10,O.bilhete('pedido',150,110,C.am,{z:40})):'',C.mad),0,.720),'#cfe3c9',440,420)
   +cart(t,b,10,640,84,1.500,'dir',re,L.map((x,i)=>t>h[i]?em(44+i*20,104+i*76,tira(x,46,[C.am,C.ceu,C.ros][i],C.tin,i+4).s,[-2,1,-1][i]):'').join(''),C.pap,450,420))},
// 8. acerte na mão, depois automatize
(t,s)=>{const[a1,a2]=s.d,a=s.q('acerte')-.4,b=s.q('automatize')-.6,v=s.q('Vasco')-.4,r=s.q('relógio')-.4;
  return voo(t,[640,344,1.050],[a,500,344,1.100,.8],[v-.1,660,344,1.030,.9])(pe()+O.madeira(584)
   +(t<a+.3?bota(t,{x:290,y:170,w:700,h:340,t0:-9,t1:a,para:'cima',sd:5},()=>PN(10)):'')
   +(t>a?poeTira(t,a,a1,84,430,96,-2,'esq',{cor:C.am})+bota(t,{x:150,y:400,w:240,h:170,t0:a+.2,de:'baixo',dur:.34,sd:3},()=>em(0,0,O.massa(t),0,.780)):'')
   +(t>b?poeTira(t,b,a2,84,470,240,1.500,'esq',{cor:C.tom,tin:C.pap})+bota(t,{x:560,y:400,w:220,h:180,t0:b+.2,de:'baixo',dur:.34,sd:4},()=>[[70,90,60],[160,70,44]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y}) rotate(${n1((i?-1.36:1)*doze(t)*80%360)})">${peca(pol(Array.from({length:32},(_,k)=>{const g=k/32*6.2832,l=k%4<2?r:r*.78;return[+(Math.cos(g)*l).toFixed(1),+(Math.sin(g)*l).toFixed(1)]}),2,.4,90),[C.cin,C.am][i],`<circle r="${r*.3}" fill="${C.pet}"/>`)}</g>`).join('')):'')
   +(t>v?bota(t,{x:850,y:250,w:330,h:335,t0:v,de:'dir',dur:.4,sd:6},()=>em(0,0,busto('exemplo',t),0,1.100)):'')+(t>r?em(1090,166,bota(t,{x:-90,y:-90,w:180,h:180,t0:r,de:'cima',dur:.3,sd:7},()=>em(90,90,O.relogio(14+(t-r)*.8,88)))):''))}];
CENAS['boas-praticas-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['boas-praticas-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>pe()+PN(10,40,300,.66)+em(880,250,O.semaforo(2),4,1.040)+em(1040,300,O.relogio(10.2,96)),x:()=>em(330,46,tira('10 hábitos',104,C.am,C.tin,4).s,-2)+em(290,196,tira('de quem usa bem',76,C.tom,C.pap,6).s,1.500)};}
