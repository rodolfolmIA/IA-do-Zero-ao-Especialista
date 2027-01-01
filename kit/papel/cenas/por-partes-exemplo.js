// O manual da Girassol: 36 páginas de uma vez espalham um engano. Um capítulo por vez segura o mesmo engano em 3 páginas.
{const esc=()=>fundo('#e8cf9a',pontos('#dfc185',-60,-60,44,32,21,8)),noite=()=>fundo(C.noi,pontos('#1f4650',-60,-60,44,32,21,8)),GE=[{pele:'#8d5a3b',cabelo:'#1d120c',tipo:'cacho',roupa:C.tom},{pele:'#f0c8a0',cabelo:'#5b3a22',tipo:'curto',roupa:C.fol},{pele:'#c98d62',cabelo:'#2a1a12',tipo:'chanel',roupa:C.ceu,brinco:1},{pele:'#6f452c',cabelo:'#1d120c',tipo:'curto',roupa:C.am,barba:1},{pele:'#ecb48c',cabelo:'#8d8a82',tipo:'coque',roupa:C.pet,oculos:1},{pele:'#a8693f',cabelo:'#2a1a12',tipo:'topete',roupa:C.ros}],
 cap=(i,st,w=80,h=104)=>peca(corta(w,h,i+3,1.300),st===2?'#e9b3a6':st===1?'#cfe3c9':C.pap,txt(i+1,w/2,48,40,{a:'middle',cor:st===2?C.ver:C.tin})+[0,1].map(k=>`<path d="M14 ${66+k*18}h${[w-28,w-44][k]}" stroke="${st===2?C.ver:C.cin}" stroke-width="7" stroke-linecap="round"/>`).join(''),0),
 pag=(w,h,tit,sd,x='')=>O.folha(w,h,{linhas:0,sd,x:(tit?txt(tit,30,64,46,{cor:C.ver})+`<path d="M30 82H${Math.min(w-30,230)}" stroke="${C.ver}" stroke-width="5"/>`:'')+x}),lin=(x,y,L,p=34,cor=C.cin,e=11)=>L.map((l,i)=>`<path d="M${x} ${y+i*p}h${l}" stroke="${cor}" stroke-width="${e}" stroke-linecap="round"/>`).join('');
CENAS['por-partes-exemplo']=[
// 1. seis pessoas em fevereiro
(t,s)=>{const[pf,ma,dz]=s.d,a=s.q('fevereiro')-.4,b=s.q('manual')-.4,c=s.q('doze')-.35;
  return voo(t,[440,344,1.120],[b-.2,660,344,1.030,.9])(esc()+O.madeira(574)
   +GE.map((g,i)=>t>s.c+.05+i*.17?bota(t,{x:70+(i%3)*190+(i>2?50:0),y:i<3?118:330,w:200,h:250,t0:s.c+.05+i*.17,de:'baixo',dur:.3,sd:i+3,mudo:i%2>0},()=>em(0,0,O.gente({...g,boca:i%3===1?1:0,pisca:pisca(t+i*.7)}),0,.840)):'').join('')
   +(t>a?bota(t,{x:640,y:84,w:160,h:170,g:5,t0:a,de:'dir',dur:.3,sd:6},()=>em(0,0,O.calendario('fev',C.ver,52),0,1.200)):'')
   +(t>b?bota(t,{x:860,y:150,w:320,h:420,g:3,t0:b,de:'dir',dur:.38,sd:5},()=>em(0,0,O.apostila(ma,'atendimento',C.tom),0,1.220)):'')
   +(t>c?poeTira(t,c,dz,58,1010,66,-2,'cima',{cor:C.tin,tin:C.am}):''))},
// 2. tudo de uma vez, e cinco capítulos errados
(t,s)=>{const[pg,d30,c5]=s.d,a=s.q('Vieram')-.1,b=s.q('páginas')-.3,c=s.q('prazo')-.3,d=s.q('cinco')-.4,M=[0,2,4,7,9],n=Math.floor(36*lim((t-a)/2.100));
  return voo(t,[440,344,1.100],[a+.6,640,344,1.040,1],[c-.2,640,344,1.060,.6])(esc()+O.madeira(574)
   +(t<c+.3?bota(t,{x:90,y:232,w:560,h:340,t0:s.c+.02,t1:c-.05,para:'esq',de:'esq',dur:.38,sd:4},()=>O.prensa(t>s.q('tudo')?doze(t)*300%360:0)):'')
   +(t>a&&t<c+.3?bota(t,{x:0,y:0,w:10,h:10,t0:-9,t1:c-.05,para:'dir',sd:2},()=>em(740,572,O.pilha(n,240,5,10))+(n<36?salta(t,a+Math.floor((t-a)/.18)*.18,.18,[560,470],[850,560-n*10],40,()=>peca(corta(150,18,4,1),C.pap,''),{fica:0}):'')):'')
   +(t>b?poeTira(t,b,pg,62,870,104,-2,'cima',{cor:C.am,t1:c-.05,para:'dir'}):'')
   +(t>c?lista(12,i=>{const k=M.indexOf(i),r=k>=0&&t>d-.5+k*.16;return bota(t,{x:100+(i%6)*184,y:164+Math.floor(i/6)*190,w:150,h:170,t0:c+i*.04,de:'baixo',dur:.28,sd:i+3,mudo:i%3>0},()=>em(0,0,cap(i,r?2:0),0,1.560)+(r?em(-14,104,tira(d30,40,C.ver,C.pap,i+3,14).s,-6):''))}):'')
   +(t>d+.5?poeTira(t,d+.5,c5,62,640,68,-1,'cima',{cor:C.ver,tin:C.pap}):''))},
// 3. quinze na política, trinta no manual
(t,s)=>{const[po,d15,ent,ma,fim]=s.d,a=s.q('quinze')-.35,b=s.q('contados')-.2,c=s.f(0)+.01,d=s.q('manual')-.35,e=s.q('trinta')-.3,f=s.q('descobri')-.3;
  return voo(t,[420,344,1.070],[d-.1,660,344,1.030,.9])(esc()+O.madeira(590)
   +bota(t,{x:120,y:64,w:470,h:520,g:-2,t0:s.c+.02,de:'esq',dur:.38,sd:4},()=>pag(460,500,po,6,lin(30,130,[380,340,260])+(t>a?marca(t,a,26,222,336,96,{cor:'#cfe3c9'}):'')+txt(d15,36,296,86,{cor:t>a?C.fol:C.tin})+(t>b?txt(ent,36,356,42,{f:'l'}):'')+lin(30,404,[390,300],34)))
   +(t>d?bota(t,{x:730,y:96,w:430,h:470,g:2,t0:d,de:'dir',dur:.38,sd:5},()=>pag(420,450,'Trocas',8,lin(30,130,[340,300])+(t>e?marca(t,e,26,190,306,98,{cor:'#f0c0b2'}):'')+txt('30 dias',36,264,78,{cor:t>e?C.ver:C.tin})+lin(30,330,[350,280,310,200],32)))+(t>e+.3?xis(t,e+.3,1120,326,44,{cor:C.ver,esp:17}):''):'')
   +(t>f?poeTira(t,f,fim,62,660,516,-2,'baixo',{cor:C.tin,tin:C.am}):''))},
// 4. recomeço: projeto inteiro, entrega pequena
(t,s)=>{const[A,B,H]=s.d,a=s.q('projeto')-.4,b=s.q('regras')-.5,c=s.q('entrega')-.5,bl=(L,y,t0,cor)=>t>t0?bota(t,{x:0,y:0,w:10,h:10,t0,de:'esq',dur:.3,sd:y},()=>peca(corta(760,L.length*58+34,y,1.800),cor,txt(L[0],28,58,46,{cor:C.ver})+L.slice(1).map((l,i)=>txt(l,i||L.length>2?28:28,58+(i+1)*54,46,{f:'l'})).join(''),0)):'';
  return voo(t,[600,300,1.120],[b,600,330,1.080,.7],[c-.1,640,350,1.040,.8])(fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8))
   +(t<a+.2?bota(t,{x:400,y:150,w:420,h:330,t0:s.c+.05,t1:a-.05,para:'dir',de:'perto',dur:.28,sd:4},()=>em(210,170,O.amassado(60),0,2.300)):'')
   +em(210,66,bl(A,3,a,C.pap))+em(210,216,bl(B,5,b,C.pap))+em(210,t>0?432:0,bl(H,7,c,C.am))
   +(t>c+.5?certo(t,c+.5,1030,492,46,{cor:C.am,esp:18}):''))},
// 5. o mesmo engano, agora em três páginas e com aviso
(t,s)=>{const[tr,p3,av]=s.d,a=s.q('capítulo')-.3,b=s.q('três')-.4,c=s.q('aviso')-.55;
  return voo(t,[480,344,1.120],[b-.1,560,344,1.060,.8],[c-.1,720,350,1.040,.8])(esc()+O.madeira(590)
   +(t<a+.3?bota(t,{x:300,y:80,w:380,h:470,g:-2,t0:s.c+.04,t1:a-.05,para:'esq',de:'baixo',dur:.34,sd:3},()=>pag(380,460,'Capítulos',5,lin(36,134,[260,220,280,190,250,230,270,200],38)))+(t<a?certo(t,s.q('aprovada')-.2,620,470,56,{esp:22}):''):'')
   +[2,1,0].map(i=>{const h=i?b+(2-i)*.14:a;return t>h?bota(t,{x:140+i*52,y:72+i*20,w:420,h:480,g:[-2,2,5][i],t0:h,de:i?'dir':'esq',dur:.36,sd:i+4,mudo:i>1},()=>i?O.folha(400,460,{sd:i+5,linhas:9,y0:84,passo:38}):pag(400,460,tr,6,lin(30,130,[330,290,310])+(t>s.q('engano')-.2?marca(t,s.q('engano')-.2,26,238,220,76,{cor:'#f0c0b2'}):'')+txt('30 dias',34,298,64,{cor:t>s.q('engano')-.2?C.ver:C.tin})+lin(30,352,[340,260,180],34))):''}).join('')
   +(t>b+.3?poeTira(t,b+.3,p3,60,500,t>c?528:528,-2,'baixo',{cor:C.fol,tin:C.pap}):'')
   +(t>c?bota(t,{x:760,y:116,w:420,h:330,g:3,t0:c,de:'dir',dur:.36,sd:7},()=>O.bilhete(av,420,320,C.am,{z:54,g:-1}))+risca(t,c+.5,.4,[[780,330],[640,352],[420,340]],{cor:C.ver,esp:9}):''))},
// 6. a lista de decisões, e os capítulos certos
(t,s)=>{const[de,L]=s.d,a=s.q('lista',0)-.5,h=['prazo','tamanho','desconto'].map((w,i)=>s.q(w)-.3),b=s.f(1)-.1,c=s.q('certo')-.9;
  return voo(t,[420,344,1.120],[b,660,344,1.030,.9])(esc()+O.madeira(590)
   +bota(t,{x:110,y:66,w:490,h:510,g:-2,t0:s.c+.1,de:'esq',dur:.38,sd:4},()=>peca(corta(480,500,6,2),C.pet,em(26,26,O.folha(428,448,{linhas:0,sd:5,x:txt(de,32,76,60,{cor:C.ver})+`<path d="M32 96H300" stroke="${C.ver}" stroke-width="5"/>`+L.map((x,i)=>{const k=Math.ceil(x.length*lim((t-h[i])/.55));return t>h[i]?mao(x.slice(0,k),32,176+i*92,46,C.azu,-1,'start'):''}).join('')}))))
   +(t>b?lista(12,i=>{const g=t>c+i*.09;return bota(t,{x:680+(i%4)*132,y:96+Math.floor(i/4)*152,w:110,h:140,t0:b+i*.05,de:'dir',dur:.3,sd:i+3,mudo:i%3>0},()=>em(0,0,cap(i,g?1:0),0,1.300)+(g?certo(t,c+i*.09,84,112,17,{esp:9,s:i+1}):''))}):''))},
// 7. o bastão passa da noite para a manhã
(t,s)=>{const[pa,L,cn]=s.d,a=s.q('mensagem')-.4,b=s.q('manhã')-.5,c=s.q('colei')-.1,d=s.q('ponto')-.4,cv=s.q('conversa')-.1;
  return voo(t,[330,344,1.120],[b,960,344,1.080,1.100])(noite()+`<g transform="translate(700 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="#e8cf9a"/></g>`
   +recorta(`<path d="M170 90A62 62 0 1 0 232 170A50 50 0 0 1 170 90Z" fill="${C.am}"/>`)+O.brilho(t,[[320,110,16],[420,180,11],[540,96,14],[96,240,10]])+(t>b?bota(t,{x:1080,y:54,w:150,h:150,t0:b+.2,de:'dir',dur:.34,sd:3,mudo:1},()=>em(75,75,O.sol())):'')
   +bota(t,{x:120,y:300,w:420,h:250,t0:s.c+.05,de:'baixo',dur:.36,sd:5},()=>O.janela(420,250,{barra:C.tom},lista(3,i=>`<path d="M${i%2?130:30} ${86+i*50}h${[250,250,200][i]}" stroke="${i%2?C.am:C.cin}" stroke-width="22" stroke-linecap="round"/>`)))
   +(t>b+.2?bota(t,{x:800,y:232,w:470,h:330,t0:b+.2,de:'baixo',dur:.36,sd:6},()=>O.janela(460,320,{barra:C.pet},(t>c+.9?`<path d="M30 250h270" stroke="${C.cin}" stroke-width="22" stroke-linecap="round"/>`:''))):'')
   +(t>a?(()=>{const q=suave(lim((t-c)/.8)),x=mist(210,856,q),y=mist(112,294,q)-Math.sin(q*3.14)*130;return bota(t,{x,y,w:350,h:180,g:mist(-3,1,q),t0:a,de:'cima',dur:.34,sd:7},()=>peca(corta(350,178,5,1.800),C.am,txt(pa,24,54,44,{cor:C.ver})+L.map((l,i)=>mao(l,24,104+i*48,36,C.tin,-1,'start')).join('')))})():'')
   +(t>cv?poeTira(t,cv,cn,52,880,96,-2,'cima',{cor:C.tom,tin:C.pap}):'')+(t>d?certo(t,d,1180,470,42,{esp:18}):''))},
// 8. inteiro, pequeno, anotado
(t,s)=>{const L=s.d,h=['Projeto','entrega','decisão'].map(w=>s.q(w)-.3),b=s.q('laboratório')-.4,c=s.q('tamanho')-.2,W=[520,250,380],q=.5+.5*Math.cos(Math.max(0,t-c)*1.700);
  return voo(t,[540,344,1.080],[b,640,344,1.030,.8])(esc()+O.madeira(590)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,70,390,80+i*118,[-2,1.500,-1][i],'esq',{cor:[C.am,C.tom,C.ceu][i],tin:i===1?C.pap:C.tin}):'').join('')
   +(t>h[0]+.2?bota(t,{x:800,y:76,w:300,h:390,g:3,t0:h[0]+.2,de:'dir',dur:.36,sd:5},()=>em(0,0,O.apostila('Manual','atendimento',C.tom),0,1.060)):'')
   +(t>b?bota(t,{x:170,y:466,w:820,h:100,t0:b,de:'baixo',dur:.34,sd:6},()=>peca(corta(820,96,8,2),C.pap,`<path d="M40 48H780" stroke="${C.cin}" stroke-width="16" stroke-linecap="round"/><path d="M40 48H${n1(mist(150,700,q))}" stroke="${C.fol}" stroke-width="16" stroke-linecap="round"/>`+em(mist(150,700,q),48,recorta(`<circle r="26" fill="${C.tom}"/>`)))):''))}];
CENAS['por-partes-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['por-partes-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>esc()+O.madeira(590)+em(70,150,O.apostila('Manual','atendimento',C.tom),-3,1.220)+lista(6,i=>em(800+(i%3)*140,300+Math.floor(i/3)*146,cap(i,i===0?2:0),0,1.240)),x:()=>em(440,44,tira('12 capítulos',88,C.am,C.tin,4).s,-2)+em(470,172,tira('um de cada vez',72,C.tom,C.pap,6).s,1.500)};}
