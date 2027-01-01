// A cafeteria e a vaga no balcão. Três rodadas, e quem procura emprego passa de "não iria" a "eu iria".
{const beto=(t,o={})=>O.gente({pele:'#c98d62',cabelo:'#2a1a12',tipo:'topete',roupa:C.ceu,pisca:pisca(t),...o}),loja=()=>O.cozinha('#e6c29a','#efd0ae'),rua=()=>fundo('#9fc5c4',pontos('#8db6b5',-60,-60,44,32,21,8)),
 rod=(t,t0,x,cx=640,y=66,o={})=>poeTira(t,t0,x,62,cx,y,-2,'cima',{cor:C.tin,tin:C.am,...o}),dig=(s,f)=>{const p=s.split(' ').length;return(t,t0,t1)=>Math.max(0,Math.ceil((t-t0)/(t1-t0)*p))};
CENAS['conversar-exemplo']=[
// 1. precisa-se
(t,s)=>{const[pr,pe,r1]=s.d,a=s.q('procura')-.3,b=s.f(1)-.1,c=s.q('escreva')-.15;
  return voo(t,[640,360,1.100],[b,640,344,1.030,.9])(loja()
   +bota(t,{x:330,y:352,w:620,h:240,t0:s.c+.02,de:'baixo',dur:.38,sd:3},()=>O.balcao(6))+bota(t,{x:372,y:126,w:270,h:230,t0:s.c+.18,de:'esq',dur:.36,sd:5},()=>em(0,0,O.maquina(t),0,.900))
   +bota(t,{x:850,y:264,w:130,h:100,t0:s.c+.3,de:'dir',dur:.3,sd:6,mudo:1},()=>em(0,0,O.xicara(t),0,.920))
   +(t>a&&t<b+.3?bota(t,{x:680,y:84,w:330,h:150,g:-3,t0:a,t1:b-.05,para:'cima',de:'cima',dur:.34,sd:7},()=>reta('M70 0L165-60L260 0',C.tin,4)+peca(corta(330,126,8,2),C.am,txt(pr,165,84,60,{a:'middle'}))):'')
   +(t>b?rod(t,b+.05,r1,860,132):'')
   +(t>c?bota(t,{x:210,y:430,w:860,h:150,t0:c,de:'baixo',dur:.34,sd:9},()=>O.recado(t,'Você',pe,860,{z:54,n:dig(pe)(t,c,s.fim-.3)})):''))},
// 2. o cartaz que não chama ninguém
(t,s)=>{const[bu,vo]=s.d,a=s.q('buscamos')-.3,b=s.q('Você')-.3,P=['buscamos','profissional','dinâmico','e','proativo'].map(w=>s.q(w)-.1),n=P.filter(h=>t>h).length,w=bu.split(' ');
  return voo(t,[560,330,1.120],[b-.15,660,344,1.040,.8])(rua()+O.madeira(560,'#8d8a82','#7a776f')
   +bota(t,{x:150,y:70,w:640,h:430,g:-1,t0:s.c+.03,de:'cima',dur:.38,sd:4},()=>O.folha(640,420,{linhas:0,sd:9,x:fita(70,6,-14)+fita(570,6,12)+[[0,1],[1,2],[2,4],[4,5]].map(([i,j],k)=>n>i?txt(w.slice(i,Math.min(j,n)).join(' ')+(k===2&&n>3?'':''),320,112+k*84,70,{a:'middle',cor:k===2||k===3?C.ver:C.tin}):'').join('')}))
   +(t>b?bota(t,{x:850,y:196,w:300,h:375,t0:b,de:'dir',dur:.4,sd:5},()=>em(0,0,beto(t,{boca:3,olha:-1}),0,1.250)):'')
   +(t>b+.25?poeTira(t,b+.25,vo,70,1000,84,3,'cima',{cor:C.am}):''))},
// 3. seis mesas, das sete às dez, e quem eu quero alcançar
(t,s)=>{const[r2,m6,h710,pe,mp]=s.d,a=s.q('seis')-.35,b=s.q('correria')-.2,c=s.f(1)-.15,d=s.q('primeiro')-.3,e=s.q('mora')-.3,hr=7+3*suave(lim((doze(t)-s.q('sete'))/1.1));
  return voo(t,[640,344,1.060],[c,1810,344,1.060,1.100])(loja()+O.madeira(560)+em(1500,0,O.madeira(560,C.mad,C.mae,71))
   +rod(t,s.c+.1,r2,330)
   +lista(6,i=>t>a+i*.13?bota(t,{x:96+(i%3)*190,y:i<3?206:394,w:170,h:164,t0:a+i*.13,de:'baixo',dur:.3,sd:i+3,mudo:i%2},()=>em(0,0,O.mesinha([C.tom,C.fol,C.pet][i%3]),0,1.420)):'')
   +(t>a+.5?poeTira(t,a+.5,m6,58,800,84,-3,'dir',{cor:C.am}):'')
   +(t>b?bota(t,{x:760,y:258,w:280,h:280,t0:b,de:'dir',dur:.36,sd:8},()=>em(140,140,O.relogio(hr,140)))+poeTira(t,b+.4,h710,58,1060,172,3,'dir',{cor:C.tom,tin:C.pap}):'')
   +(t>c-.1?bota(t,{x:1420,y:140,w:360,h:440,t0:c+.1,de:'baixo',dur:.4,sd:9},()=>em(0,0,beto(t,{boca:0}),0,1.480)):'')
   +(t>d?poeTira(t,d,pe,58,1600,66,-2,'cima',{cor:C.am}):'')
   +(t>e?bota(t,{x:1960,y:214,w:288,h:360,t0:e,de:'dir',dur:.4,sd:6},()=>em(0,0,O.casinha(1),0,1.200))+poeTira(t,e+.3,mp,58,2110,124,3,'cima',{cor:C.fol,tin:C.pap})+risca(t,e+.5,.5,[[1800,520],[1860,486],[1920,500],[1966,540]],{cor:C.tin,esp:8}):''))},
// 4. o que não pode faltar
(t,s)=>{const[ti,a,b,c,j]=s.d,h=[s.q('salário'),s.q('horário'),s.q('dia')].map(x=>x-.3),d=s.q('Sem')-.25;
  return voo(t,[520,344,1.120],[d-.1,640,344,1.040,.8])(rua()
   +bota(t,{x:170,y:52,w:560,h:530,g:-1,t0:s.c+.02,de:'baixo',dur:.38,sd:4},()=>peca(corta(560,530,9,2),C.mae,em(28,46,O.folha(504,456,{linhas:0,sd:5,x:txt(ti,252,76,52,{a:'middle',cor:C.ver})+`<path d="M60 98H444" stroke="${C.ver}" stroke-width="5"/>`}))+`<path d="M200 0H360V52H200Z" fill="${C.cin}"/><circle cx="280" cy="16" r="9" fill="${C.tin}"/>`))
   +[a,b,c].map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,496,206+i*112,[-1.500,1,-1][i],'esq',{cor:[C.am,C.ceu,'#a9cfae'][i]})+certo(t,h[i]+.3,246,246+i*112,26,{esp:13,s:i+2}):'').join('')
   +(t>d?bota(t,{x:880,y:318,w:220,h:250,t0:d-.1,de:'dir',dur:.34,sd:6},()=>em(0,0,O.lixeira(),0,1.460))+(t<d+.75?salta(t,d+.15,.6,[760,150],[985,330],120,()=>t<d+.35?em(-110,-40,tira(j,54,C.pap,C.tin,3).s):O.amassado(50),{fica:0,gira:-160}):''):'')
   +(t>d+.5?xis(t,d+.6,985,214,54,{cor:C.ver,esp:18}):''))},
// 5. agora dá para ver o dia
(t,s)=>{const[,i2]=s.d,h=[s.c+.1,s.q('liga')-.35,s.q('conhece')-.3],f=s.q('Agora')-.25,nome=(x,y,o,n)=>em(x,y,O.gente({...o,pisca:pisca(t+x)}),0,.460)+em(x-4,y+112,tira(n,26,C.pap,C.tin,n.length,10).s);
  return voo(t,[640,300,1.080],[h[0],420,300,1.180,.9],[h[1]-.1,640,300,1.180,.7],[h[2]-.1,850,300,1.180,.7],[f-.1,640,350,1.030,.8])(loja()+O.madeira(560)
   +`<g transform="translate(640 62) scale(${mist(1,.76,suave(lim((doze(t)-f)/.5))).toFixed(3)}) translate(-640 -62)">`+[()=>em(130,118,O.relogio(4.667+2*suave(lim((doze(t)-s.c-.5)/(s.q('quarenta')-s.c-.2))),92)),()=>em(22,26,O.maquina(t>h[1]+.5?t:0),0,.780),()=>nome(28,34,{pele:'#f0c8a0',cabelo:'#d8d2c4',tipo:'curto',roupa:C.fol,oculos:1,boca:1},'Seu Nei')+nome(140,34,{pele:'#6f452c',cabelo:'#1d120c',tipo:'coque',roupa:C.tom,boca:1,brinco:1},'Dona Lia')].map((d,i)=>t>h[i]?bota(t,{x:130+i*350,y:70,w:320,h:340,g:[-3,1.500,-2][i],t0:h[i],de:['esq','cima','dir'][i],dur:.36,sd:i+4},()=>O.polaroide(em(20,20,d(),0,1),320,340)+(i||t>s.q('quarenta')-.2?mao(['6h40','liga a máquina','pelo nome'][i],160,318,44):'')):'').join('')+'</g>'
   +(t>f?bota(t,{x:470,y:300,w:270,h:340,t0:f,de:'baixo',dur:.4,sd:9},()=>em(0,0,beto(t,{boca:2}),0,1.120))+bota(t,{x:760,y:400,w:330,h:110,t0:f+.5,de:'dir',dur:.3,sd:5},()=>O.balao(i2,330,58,C.am,C.tin,'esq')):''))},
// 6. tesoura na mão: fica, sai, sobe
(t,s)=>{const[r3,fi,sa,so,sal]=s.d,h=[s.q('fica',1)-.25,s.q('sai',1)-.25,s.q('sobe')-.3],a=[s.q('fica',0),s.q('sai',0),s.q('muda')].map(x=>x-.3),q=suave(lim((doze(t)-h[2])/.7)),L=[['Você chega às 6h40...',C.pap,0],['6 mesas',C.pap,1],['um dia comum',C.pap,2],[sal,C.am,3],['venha fazer parte!',C.pap,4]],Y=i=>168+(i===3?3-2*q:i===1||i===2?i+q:i)*86;
  return voo(t,[640,344,1.040],[h[0]-.2,600,330,1.130,.9],[h[1]-.1,600,380,1.130,.7],[h[2]-.1,620,344,1.060,.8])(fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8))
   +rod(t,s.c+.08,r3,640,58)
   +bota(t,{x:330,y:150,w:600,h:452,t0:s.c+.05,de:'baixo',dur:.38,sd:3},()=>O.folha(600,452,{linhas:0,sd:7}))
   +[0,1,2,4,3].map(i=>{const[x,c]=L[i],fora=i===4&&t>h[1];return bota(t,{x:362,y:Y(i),w:536,h:70,t0:s.c+.15+i*.07,t1:fora?h[1]+.25:1e9,para:'dir',de:'baixo',dur:.34,sd:i+5,mudo:1},()=>peca(corta(536,68,i+21,1.800),i===3?C.am:i===0&&t>h[0]?'#cfe3c9':c==='x'?C.pap:'#efe6d3',txt(x,26,48,44)))}).join('')
   +[fi,sa,so].map((x,i)=>t>a[i]?poeTira(t,a[i],x,50,[200,1074,200][i],[196,488,410][i]-20,[-4,4,-3][i],i===1?'dir':'esq',{cor:[C.fol,C.ver,C.tom][i],tin:C.pap}):'').join('')
   +(t>h[0]?certo(t,h[0]+.15,846,202,28,{esp:14}):'')+(t>h[2]?seta(t,h[2]+.05,[252,440],[290,345],[346,288],{cor:C.am,esp:11}):''))},
// 7. não foi mágica
(t,s)=>{const[r,pm,co]=s.d,a=s.q('Três')-.3,b=s.q('Não')-.3,x=s.q('mágica')-.1,c=s.q('contexto')-.35;
  return voo(t,[640,344,1.060],[c-.15,640,344,1.030,.8])(rua()+O.madeira(566)
   +(t<b+.34?lista(3,i=>bota(t,{x:170+i*326,y:176,w:280,h:360,g:[-4,1,4][i],t0:a+i*.2,t1:b,para:'esq',de:'baixo',dur:.34,sd:i+4,mudo:i>0},()=>O.folha(280,360,{sd:i+3,linhas:i*3+2,y0:96,passo:29,cl:[C.cin,C.mos,C.fol][i],x:txt(`${i+1}ª`,24,74,58)})+(i===2?certo(t,a+1,210,306,30,{esp:15}):'')))+poeTira(t,s.q('menos')-.2,r,58,640,64,-2,'cima',{cor:C.am,t1:b,para:'cima'}):'')
   +(t>b?bota(t,{x:150,y:272,w:330,h:280,t0:b,de:'esq',dur:.38,sd:6},()=>em(0,0,O.cartola(),0,1.500))+em(360,226,O.varinha(),-32+Math.sin(t*3)*6,1.300)+O.brilho(t,[[290,176,22],[486,140,18],[236,236,16]])+(t>x?xis(t,x,320,390,120,{cor:C.ver,esp:24}):''):'')
   +(t>b+.3?poeTira(t,b+.3,pm,50,330,62,-2,'cima',{cor:C.pap}):'')
   +(t>c?poeTira(t,c,co,116,830,72,-3,'perto',{cor:C.tom,tin:C.pap,dur:.26})+bota(t,{x:690,y:262,w:300,h:305,t0:c+.1,de:'baixo',dur:.38,sd:7},()=>busto('exemplo',t)):''))}];
CENAS['conversar-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['conversar-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>loja()+em(-40,360,O.balcao(6),0,1.200)+em(40,128,O.maquina(1),0,.980)+em(880,250,beto(1,{boca:0,olha:-1}),0,1.350),x:()=>em(430,40,tira('Precisa-se',96,C.am,C.tin,4).s,-3)+em(486,176,tira('de quem?',80,C.tom,C.pap,6).s,2)};}
