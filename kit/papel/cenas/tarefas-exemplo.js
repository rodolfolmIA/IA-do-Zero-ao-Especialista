// Quatorze recibos tortos toda sexta. Um pedido de três linhas, a pergunta do dólar e a tarde que voltou.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),tarde=()=>fundo('#f2cda0',pontos('#e8bd88',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 VR=['R$ 18','R$ 42','US$ 20','R$ 77','R$ 23','R$ 31','R$ 64','R$ 56','US$ 35','R$ 12','R$ 95','R$ 40','',''],rb=(i,z=1)=>em(0,0,O.recibo(i>11?'':VR[i],i+2,{borra:i>11?1:0,cor:i%4===1?'#fff3c9':undefined}),0,z),
 RD=(i)=>[90+(i%7)*160,i>6?330:96,(i*47)%44-22];
CENAS['tarefas-exemplo']=[
// 1. quatorze recibos
(t,s)=>{const[q14]=s.d,a=s.q('Foto')-.3,b=s.q('papel')-.3,c=s.q('nome')-.4,d=s.q('sexta')-.5,n=Math.floor(lim((t-s.c+.1)/1.500)*14),N=['IMG_0041','foto(3)','scan_novo','IMG_0057'];
  return voo(t,[640,300,1.120],[a,640,344,1.040,1])(areia()+O.madeira(604)
   +lista(n,i=>{const[x,y,g]=RD(i);return bota(t,{x,y,w:130,h:210,g:g+(t>a?Math.sin(t*2+i)*2:0),t0:s.c-.1+i*.107,de:'cima',dur:.2,sd:i+2,mudo:i%2},()=>rb(i))})
   +(t>b?em(330,400,bota(t,{x:-64,y:-64,w:130,h:130,t0:b,de:'cima',dur:.26,sd:3},()=>em(64,64,O.amassado(60),Math.sin(t*3)*8,1.100)))+em(980,210,bota(t,{x:-64,y:-64,w:130,h:130,t0:b+.16,de:'cima',dur:.26,sd:4},()=>em(64,64,O.amassado(60),0,.900))):'')
   +(t>c?N.map((x,i)=>bota(t,{x:[130,470,790,1000][i],y:[240,300,232,390][i],w:220,h:56,g:[-4,3,-3,5][i],t0:c+i*.1,de:'perto',dur:.2,sd:i+2,mudo:i%2},()=>peca(corta(206,50,i+2,1.500),C.noi,txt(x+'.jpg',103,35,27,{a:'middle',f:'l',cor:C.pap})))).join(''):'')
   +(t>s.c+1?poeTira(t,s.c+1,q14,92,640,490,-2,'perto',{cor:C.tom,tin:C.pap}):'')+(t>d?bota(t,{x:80,y:410,w:160,h:180,g:-5,t0:d,de:'esq',dur:.3,sd:6},()=>em(0,0,O.calendario('sex',C.ver,46),0,1.200)):''))},
// 2. o pedido em três linhas
(t,s)=>{const L=s.d,h=[s.q('planilha')-.4,s.q('apague')-.5,s.q('liste')-.3],C3=['data','loja','valor','categoria'],hc=C3.map(x=>s.q(x)-.2);
  return voo(t,[610,344,1.050],[h[1],640,344,1.040,.9])(claro()+O.madeira(604)
   +bota(t,{x:100,y:74,w:720,h:520,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>O.janela(710,510,{barra:C.pet},L.map((x,i)=>{const y=[26,220,330][i],ls=quebra(x,44,600,`700 44px ${TIT}`);return t>h[i]?`<path d="M24 ${y}H686V${y+(i?92:170)}H24Z" fill="${[C.am,'#f0c0b2',C.ceu][i]}"/>`+ls.map((l,k)=>txt(l.slice(0,Math.max(0,Math.ceil((t-h[i]-k*.8)*30))),48,y+60+k*58,44,{f:'l'})).join(''):''}).join('')))
   +(t>h[0]+.3?bota(t,{x:860,y:80,w:330,h:170,t0:h[0]+.3,de:'dir',dur:.3,sd:5},()=>peca(corta(330,160,5,1.800),C.pap,`<path d="M0 0H330V50H0Z" fill="${C.fol}"/><path d="M0 104H330M72 0V160M144 0V160M222 0V160" stroke="${C.cin}" stroke-width="4"/>`+C3.map((c,i)=>t>hc[i]?txt(c,[36,108,183,276][i],34,[26,26,26,25][i],{a:'middle',cor:C.pap,f:'l'}):'').join(''))):'')
   +(t>h[1]+.3?bota(t,{x:920,y:282,w:160,h:150,t0:h[1]+.3,de:'dir',dur:.3,sd:6},()=>em(0,0,O.lixeira(),0,.820))+xis(t,h[1]+.6,990,350,62,{cor:C.ver,esp:20}):'')+(t>h[2]+.3?bota(t,{x:900,y:456,w:220,h:150,t0:h[2]+.3,de:'dir',dur:.3,sd:7},()=>em(0,0,rb(12,.720),-7)+em(110,6,rb(13,.720),6)):''))},
// 3. a pergunta do dólar
(t,s)=>{const[pg,tc]=s.d,a=s.q('perguntou')-.4,b=s.q('dólar')-.4,c=s.q('Converto')-.3,d=s.q('total')-.4,e=s.q('errado')-.45;
  return voo(t,[420,330,1.120],[d-.1,640,344,1.040,.9])(esc()+O.madeira(604)
   +[2,8].map((k,i)=>bota(t,{x:100+i*190,y:322,w:170,h:260,g:[-7,6][i],t0:s.c+.05+i*.14,de:'baixo',dur:.32,sd:i+3},()=>rb(k,1.320))).join('')+(t>b?[170,368].map((x,i)=>risca(t,b+i*.16,.35,laco(x+8,[530,516][i],84,34,i+5),{cor:C.am,esp:9})).join(''):'')
   +(t>a?em(90,96,O.recado(t,'Claude',pg,600,{z:58,n:Math.floor((t-a)*14)})):'')
   +(t>d?bota(t,{x:770,y:96,w:420,h:480,g:1.500,t0:d,de:'dir',dur:.34,sd:6},()=>peca(corta(410,470,6,2),C.pap,txt('Total',34,66,48,{cor:C.ver})+[['R$','458'],['US$','55']].map(([m,v],i)=>txt(m,40,160+i*82,50,{f:'l',cor:i?C.ver:C.tin})+txt(v,370,160+i*82,58,{a:'end',cor:i?C.ver:C.tin})).join('')+`<path d="M34 278H376" stroke="${C.tin}" stroke-width="6"/>`+txt('= ?',370,358,80,{a:'end'})))+(t>e?bota(t,{x:822,y:492,w:340,h:80,g:-4,t0:e,de:'perto',dur:.26,sd:4},()=>tira('sem perguntar, errado',34,C.tom,C.pap,4).s):''):''))},
// 4. doze na planilha, dois à parte
(t,s)=>{const[d12,i2,or]=s.d,a=s.q('entraram')-.4,b=s.q('ilegíveis')-.45,c=s.q('avisou')-.35,d=s.q('originais')-.4,n=Math.floor(lim((t-s.c-.2)/1.700)*12);
  return voo(t,[430,344,1.090],[b,700,344,1.040,.9],[d,640,344,1.030,.7])(claro()+O.madeira(604)
   +bota(t,{x:90,y:72,w:560,h:520,g:-.8,t0:s.c+.02,de:'esq',dur:.34,sd:5},()=>peca(corta(550,510,6,2),C.pap,`<path d="M0 0H550V54H0Z" fill="${C.fol}"/>`+['data','loja','valor'].map((x,i)=>txt(x,[80,250,440][i],38,32,{a:'middle',cor:C.pap,f:'l'})).join('')+lista(13,i=>`<path d="M0 ${54+i*34}H550" stroke="${C.cin}" stroke-width="2.500"/>`)+lista(n,i=>`<path d="M36 ${71+i*34}h80M180 ${71+i*34}h${90+(i*37)%60}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`+txt(VR[i].replace('US$ 20','R$ 108').replace('US$ 35','R$ 189'),500,80+i*34,27,{a:'end',f:'l'}))))
   +(t>a+.5&&t<b+.2||t>b?poeTira(t,a+.5,d12,44,370,530,-1.500,'baixo',{cor:C.am}):'')
   +(t>b?bota(t,{x:730,y:92,w:450,h:240,g:1,t0:b,de:'dir',dur:.34,sd:6},()=>peca(corta(440,236,7,2),'#f0c0b2',em(26,24,rb(12,1),-4)+em(150,20,rb(13,1),4)+(t>c?txt('?',340,150,130,{a:'middle',cor:C.ver}):'')))+poeTira(t,b+.3,i2,54,980,330,-2,'baixo',{cor:C.tom,tin:C.pap}):'')
   +(t>d?bota(t,{x:760,y:404,w:230,h:190,t0:d,de:'baixo',dur:.34,sd:7},()=>em(0,0,O.pasta(C.am,'',30),0,1))+poeTira(t,d+.3,or,36,1078,462,2,'dir',{cor:C.fol,tin:C.pap})+certo(t,d+.6,1130,556,34,{esp:17}):''))},
// 5. só aí eu agendei
(t,s)=>{const[ts,av]=s.d,a=s.q('agendei')-.45,b=s.q('sexta')-.35,c=s.q('quatro')-.4,d=s.q('avise')-.35,sw=t>d?Math.sin(t*20)*Math.max(0,14-(t-d)*9):0;
  return voo(t,[480,344,1.100],[b,640,344,1.050,.9])(tarde()+O.madeira(604)
   +bota(t,{x:70,y:mist(232,232,0),w:330,h:370,t0:s.c+.02,de:'baixo',dur:.34,sd:3},()=>em(0,0,busto('exemplo',t),0,1.160))+(t<a+.1?certo(t,s.q('Gostei')-.1,520,260,70,{esp:28}):'')
   +(t>a?bota(t,{x:450,y:96,w:230,h:240,g:-3,t0:a,de:'cima',dur:.3,sd:4},()=>em(0,0,O.calendario('sex',C.ver,46),0,1.600)):'')+(t>c-.2?em(860,214,bota(t,{x:-118,y:-118,w:236,h:236,t0:c-.2,de:'perto',dur:.3,sd:5},()=>em(118,118,O.relogio(mist(12,16,suave(lim((t-c+.1)/.9))),112,C.pap)))):'')+(t>c+.5?poeTira(t,c+.5,ts,62,690,352,-2,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>d?em(520,504,bota(t,{x:-60,y:-70,w:120,h:140,t0:d,de:'baixo',dur:.28,sd:6},()=>em(60,70,`<g transform="rotate(${n1(sw)} 0 -60)">`+recorta(`<path d="M-52 40Q-36 20 -36 -14Q-36 -56 0 -56Q36 -56 36 -14Q36 20 52 40Z" fill="${C.am}"/><circle cy="52" r="14" fill="${C.mae}"/><circle cy="-62" r="10" fill="${C.mae}"/>`)+'</g>')))+bota(t,{x:610,y:446,w:580,h:120,g:1,t0:d+.15,de:'dir',dur:.32,sd:7},()=>peca(corta(570,104,7,2),C.pap,mao(av.slice(0,Math.ceil(av.length*lim((t-d-.3)/1))),30,66,50,C.tin,0,'start'))):''))},
// 6. a sexta que ganhou uma tarde
(t,s)=>{const L=s.d,h=[s.q('Teste')-.25,s.q('leia')-.3,s.q('agende')-.35],v=s.q('minha')-.4;
  return voo(t,[630,344,1.050],[v-.1,670,344,1.030,.9])(tarde()+em(1120,150,O.sol())+O.morros(604,'#c9a46a',5)+O.madeira(618)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[62,58,56][i],[330,340,350][i],82+i*114,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +(t>v?bota(t,{x:760,y:236,w:330,h:370,t0:v,de:'baixo',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t),0,1.160))+bota(t,{x:1080,y:470,w:150,h:130,t0:v+.2,de:'dir',dur:.3,sd:7},()=>em(0,0,O.xicara(t),0,1.080)):bota(t,{x:820,y:220,w:260,h:260,t0:s.c+.1,de:'dir',dur:.32,sd:4},()=>em(0,0,O.calendario('sex',C.ver,46),3,1.700))))}];
CENAS['tarefas-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['tarefas-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+lista(14,i=>{const x=i<7?20+(i%7)*52:870+(i%7)*50,y=250+(i%3)*84;return em(x,y,rb(i),(i*47)%50-25)}),x:()=>em(300,44,tira('14 recibos.',112,C.am,C.tin,4).s,-2)+em(330,190,tira('Toda sexta?',112,C.tom,C.pap,6).s,1.500)};}
