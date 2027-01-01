// O bilhete na mesa de quem chegou hoje. As quatro peças que faltavam montam um quebra-cabeça.
{const nina=(t,o={})=>O.gente({pele:'#8d5a3b',cabelo:'#1d120c',tipo:'cacho',roupa:C.mos,brinco:1,pisca:pisca(t),...o}),sala=()=>fundo('#9fc5c4',pontos('#8db6b5',-60,-60,44,32,21,8)),mesa=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),X0=257,Y0=52,Z=1.32,
 COR=[C.ceu,C.am,C.ros,'#a9cfae'],ICO=[()=>em(20,16,O.padaria(),0,.190),()=>em(44,18,O.ferramenta('lapis',.620)),()=>em(20,46,O.ferramenta('esquadro',.560)),()=>em(46,16,O.escreve(),0,.260)],
 TX=[[176,62,145,106,246],[184,60,168,98,212],[170,92,145,128,240],[190,62,168,104,214]],
 peca4=(k,nome,corpo)=>O.encaixe(k,COR[k],ICO[k]()+txt(nome,TX[k][0],TX[k][1],37,{a:'middle'})+(corpo?quebra(corpo,22,TX[k][4],k===3?`24px ${MAO}`:`600 22px ${LEG}`).map((l,i)=>k===3?mao(l,TX[k][2],TX[k][3]+i*27,25):txt(l,TX[k][2],TX[k][3]+i*26,22,{a:'middle',f:'l'})).join(''):'')),
 lugar=k=>[X0+(k%2)*290*Z,Y0+(k>1?200*Z:0)],oco=k=>em(...lugar(k),O.encaixe(k,'','',1),0,Z),
 chega=(t,t0,k,nome,corpo,de)=>t>t0?bota(t,{x:lugar(k)[0],y:lugar(k)[1],w:383,h:264,t0,de,dur:.4,sd:k+3},()=>em(0,0,peca4(k,nome,corpo),0,Z)):oco(k),
 carta=(w,h,x='')=>O.folha(w,h,{linhas:0,sd:8,x});
CENAS['conversar-teoria']=[
// 1. primeiro dia, e um bilhete na mesa
(t,s)=>{const[dia,bi]=s.d,b=s.q('bilhete')-.35,av=s.q('avise')-.2;
  return voo(t,[850,304,1.110],[b-.2,600,344,1.040,.9],[av,430,392,1.460,1.100])(sala()
   +bota(t,{x:690,y:54,w:360,h:450,t0:s.c+.02,de:'baixo',dur:.4,sd:3},()=>em(0,0,nina(t,{boca:t>b?4:0,olha:t>b?-1:0}),0,1.500)+(t>s.q('primeiro')-.3?bota(t,{x:112,y:268,w:136,h:174,t0:s.q('primeiro')-.3,de:'cima',dur:.3,sd:6},()=>em(0,0,O.cracha(dia,C.ver,48),0,.910)):''))
   +O.madeira(498)+bota(t,{x:1060,y:396,w:170,h:130,t0:s.c+.2,de:'dir',dur:.34,sd:9,mudo:1},()=>em(0,0,O.xicara(t),0,1.250))
   +(t>b?bota(t,{x:250,y:292,w:360,h:250,g:-3,t0:b,de:'cima',dur:.42,sd:5},()=>em(0,0,O.bilhete(bi,330,236,C.am,{z:54}))):''))},
// 2. três perguntas sem resposta, e a carta que serve para todo mundo
(t,s)=>{const[a,b,c,car,ser]=s.d,h=[s.q('cliente')-.4,s.q('atraso')-.4,s.q('tom')-.5],l=s.q('adivinha')-.1,q=s.q('serve')-.3;
  return voo(t,[640,344,1.060],[l-.2,640,344,1.030,.9],[q+.1,640,350,1.080,1.200])(sala()
   +bota(t,{x:l<t?60:460,y:l<t?190:150,w:360,h:450,t0:-9,sd:3},()=>em(0,0,nina(t,{boca:t>l?3:4,olha:t>l?1:t>h[1]?1:-1}),0,1.500))+O.madeira(560)
   +[a,b,c].map((x,i)=>t>h[i]&&t<l+.34?poeTira(t,h[i],x,60,[300,980,640][i],[210,250,66][i],[-5,5,-1][i],['esq','dir','cima'][i],{cor:[C.am,C.pap,C.tom][i],tin:i===2?C.pap:C.tin,t1:l-.05,para:['esq','dir','cima'][i]}):'').join('')
   +(t>l?[2,1,0].map(i=>i&&t<q?'':bota(t,{x:470+(i===0?0:i===1?-26:330),y:i?120:84,w:430,h:470,g:[1,-7,8][i],t0:i?q+i*.12:l,de:i?'baixo':'dir',dur:.4,sd:i+7,mudo:i>1},()=>i?O.folha(400,450,{sd:i+4,linhas:9,y0:90,passo:36}):carta(430,470,quebra(car,38,370,`600 38px ${LEG}`).map((x,j)=>txt(x,32,86+j*54,38,{f:'l'})).join('')+lista(2,j=>`<path d="M32 ${382+j*36}h${[330,210][j]}" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`)))).join(''):'')
   +(t>q?bota(t,{x:452,y:392,w:620,h:92,g:-6,t0:q+.1,de:'perto',dur:.24,sd:4},()=>`<path d="${corta(606,84,9,2)}" fill="${C.pap}" opacity=".92"/>`+O.marcaCarimbo(ser,42,C.ver)):''))},
// 3. o tabuleiro vazio, e as duas primeiras peças
(t,s)=>{const[[n0,c0],[n1_,c1]]=s.d,q=s.q('quatro')-.3,a=s.q('Contexto')-.35,b=s.q('Tarefa')-.35;
  return voo(t,[640,344,1.020],[a-.1,470,214,1.620,.9],[b-.2,830,214,1.620,.9])(mesa()
   +[0,1,2,3].map(k=>t>q+k*.16?(k===0?chega(t,a,0,n0,c0,'esq'):k===1?chega(t,b,1,n1_,c1,'cima'):oco(k)):'').join('')
   +(t>s.c+.3&&t<a+.3?poeTira(t,s.c+.3,'Um bom pedido',84,640,268,-2,'cima',{cor:C.am,t1:a-.1,para:'cima'}):''))},
// 4. regras e exemplo
(t,s)=>{const[[n2,c2],[n3,c3]]=s.d,a=s.q('Regras')-.4,b=s.q('exemplo')-.4,f=s.q('escrever')+.5;
  return voo(t,[830,300,1.240],[a+.02,452,452,1.620,.8],[b-.15,836,452,1.620,.9],[f,640,338,1.050,1])(mesa()
   +[['Contexto','A Marina abre a padaria no dia 20. O forno atrasa 4 dias.'],['Tarefa','Escreva um e-mail que avise e tranquilize.']].map(([n,c],k)=>em(...lugar(k),peca4(k,n,c),0,Z)).join('')
   +chega(t,a,2,n2,c2,'esq')+chega(t,b,3,n3,c3,'dir'))},
// 5. certo, mas com um bigode emprestado
(t,s)=>{const[ce,np]=s.d,a=s.q('certo')-.35,b=s.q('parece')-.4;
  return voo(t,[470,340,1.120],[b-.2,640,344,1.040,1])(sala()+O.madeira(566)
   +bota(t,{x:190,y:70,w:430,h:500,g:-1.500,t0:s.c+.03,de:'baixo',dur:.4,sd:4},()=>carta(420,490,txt('Oi, Marina!',34,76,44)+lista(7,j=>`<path d="M34 ${124+j*42}h${[330,300,344,200,320,290,180][j]}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`)))
   +(t>a?poeTira(t,a,ce,54,330,486,-3,'esq',{cor:C.fol,tin:C.pap})+certo(t,a+.3,560,500,40,{esp:16}):'')
   +(t>b?bota(t,{x:172,y:196,w:470,h:290,t0:b,de:'cima',dur:.34,sd:7},()=>em(0,0,O.disfarce(),0,2.400)):'')
   +(t>b+.2?bota(t,{x:800,y:150,w:330,h:410,t0:b+.2,de:'dir',dur:.4,sd:3},()=>em(0,0,nina(t,{boca:3,olha:-1}),0,1.380)):'')
   +(t>b+.5?poeTira(t,b+.5,np,58,920,78,3,'cima',{cor:C.tom,tin:C.pap}):''))},
// 6. rascunho: fica, muda, de novo
(t,s)=>{const[ra,fi,mu]=s.d,a=s.q('rascunho')-.35,b=s.q('fica')-.3,c=s.q('muda')-.35,d=s.q('peça')-.15;
  return voo(t,[640,350,1.060],[b-.1,600,320,1.160,.9],[d,690,344,1.030,.9])(mesa()
   +bota(t,{x:380,y:60,w:470,h:520,g:-1,t0:s.c+.02,de:'baixo',dur:.4,t1:1e9,sd:4},()=>carta(470,520,lista(3,j=>lista(3,k=>`<path d="M44 ${78+j*158+k*38}h${[370,340,230][k]}" stroke="${j===2&&t>c+.3?'#e3b9ae':C.cin}" stroke-width="14" stroke-linecap="round"/>`))))
   +(t>a?bota(t,{x:470,y:218,w:330,h:110,g:-12,t0:a,de:'perto',dur:.22,t1:b-.1,para:'perto',sd:5},()=>O.marcaCarimbo(ra,64,C.ver)):'')
   +(t>b?risca(t,b+.05,.7,laco(606,178,226,76,3,1.15),{cor:C.fol,esp:11})+poeTira(t,b+.3,fi,62,238,134,-4,'esq',{cor:C.fol,tin:C.pap}):'')
   +(t>c?risca(t,c+.05,.5,[[410,452],[560,492],[700,446],[800,502]],{cor:C.ver,esp:13})+risca(t,c+.35,.4,[[800,452],[660,508],[520,462],[420,508]],{cor:C.ver,esp:13,s:4,mudo:1})+poeTira(t,c+.3,mu,62,244,440,4,'esq',{cor:C.ver,tin:C.pap}):'')
   +(t>d?bota(t,{x:846,y:104,w:330,h:440,g:5,t0:d,de:'dir',dur:.42,sd:8},()=>carta(330,430,lista(2,j=>lista(3,k=>`<path d="M36 ${78+j*128+k*36}h${[250,230,160][k]}" stroke="${j?C.am:C.cin}" stroke-width="13" stroke-linecap="round"/>`))))+certo(t,d+.5,1096,470,44,{esp:18}):''))},
// 7. o espelho que só elogia, e a lupa que procura
(t,s)=>{const[p,r,q3,L]=s.d,a=s.c+.05,b=s.q('elogio',0)-.3,e=s.q('elogio',1)-.3,c=s.q('três')-.35,f=s.q('procura')-.3,v=t>c;
  return voo(t,[640,344,1.050],[c-.1,660,344,1.040,.9])(fundo(v?'#9fc5c4':C.ros,pontos(v?'#8db6b5':'#e5a28e',-60,-60,44,32,21,8))
   +(t<c+.34?bota(t,{x:130,y:120,w:600,h:200,t0:a,t1:c,para:'esq',de:'esq',dur:.36,sd:3},()=>O.balao(p,600,60,C.am,C.tin,'esq'))
     +(t>e?bota(t,{x:700,y:346,w:420,h:170,g:2,t0:e,t1:c,para:'dir',de:'dir',dur:.34,sd:5},()=>O.balao(r,420,66,C.pap,C.tin,'dir')):'')
     +(t>b?lista(5,i=>bota(t,{x:[820,960,1090,880,1040][i],y:[120,70,150,230,250][i],w:70,h:70,t0:(i<2?b:e)+i*.09,t1:c,para:'cima',de:'cima',dur:.3,sd:i,mudo:i>0},()=>O.coracao(34+i%3*6))):'')
    :'')
   +(t>c?bota(t,{x:150,y:76,w:420,h:500,g:-1.500,t0:c,de:'esq',dur:.38,sd:4},()=>carta(420,500,txt('Meu plano',34,72,50)+lista(9,j=>`<path d="M34 ${118+j*40}h${[330,300,344,200,320,290,330,250,180][j]}" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`)))
     +poeTira(t,c+.25,q3,48,880,62,1.500,'cima',{cor:C.am})
     +L.map((x,i)=>{const h=f+i*.42;return t>h?risca(t,h+.05,.3,laco(360,[196,316,436][i],196,34,i+3,1.1),{cor:C.ver,esp:9})+poeTira(t,h+.1,x,62,880,[196,316,436][i]-44,[-2,2,-1][i],'dir',{cor:C.pap}):''}).join('')
     +(t>c+.3?em(...(()=>{const k=lim((t-f)/1.1)*2;return[mist(360,470,Math.abs(Math.sin(t*1.4))),t<f?196:mist(196,436,suave(k/2))]})(),O.lupa(70,'','l7')):''):''))},
// 8. as quatro juntas, e o Vasco
(t,s)=>{const h=s.d.map((x,i)=>s.q(['Contexto','tarefa','regras','exemplo'][i])-.3),v=s.q('Vasco')-.4,g=s.q('vaga')-.3;
  return voo(t,[640,344,1.020],[v-.1,690,350,1.030,.9])(mesa()
   +em(t>v?-150:0,0,s.d.map((x,k)=>chega(t,h[k],k,x,'',['esq','cima','esq','dir'][k])).join(''))
   +(t>v?bota(t,{x:890,y:196,w:330,h:330,t0:v,de:'dir',dur:.4,sd:5},()=>em(0,0,busto('exemplo',t),0,1.300)):'')
   +(t>g?poeTira(t,g,'vaga de emprego',46,1040,110,-3,'cima',{cor:C.am}):''))}];
CENAS['conversar-teoria'].vira={1:'dir',2:'baixo',3:'corte',4:'dir',5:'baixo',6:'dir',7:'baixo'};
CENAS['conversar-teoria'].capa={cena:3,t:s=>s.fim-.2,fundo:()=>sala()+em(60,214,nina(1,{boca:4,olha:1}),0,1.420)+O.madeira(590)+em(840,92,O.bilhete('Avise a cliente do atraso.',360,270,C.am,{z:60,g:-2}),3)+[0,1,2,3].map(k=>em(842+(k%2)*145,386+(k>1?100:0),O.encaixe(k,COR[k]),0,.5)).join(''),x:()=>em(196,40,tira('Um bom pedido',78,C.tin,C.pap,4).s,-2)+em(300,148,tira('tem 4 peças',78,C.tom,C.pap,6).s,1)};}
