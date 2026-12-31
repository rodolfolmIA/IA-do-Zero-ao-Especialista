// De três palavras a uma ficha: Renata monta o Vigia peça por peça, e a lista de achados muda a cada uma.
{const ST={281:'Separado',282:'Estoque',284:'Pagamento',286:'Entregue',287:'Transporte',289:'?'};
// cartões de pedido em leque. l = códigos
const cartoes=(t,t0,l,x,y,p,cor=()=>C.pap)=>l.map((n,i)=>bota(t,{x:x+i*p,y:y+(i%2)*16,w:176,h:150,g:[-3,2,-1.500,2.500,-2][i%5],t0:t0+i*.12,de:'cima',dur:.3,sd:i+4},()=>peca(corta(172,140,n%7+3,1.800),cor(n,i),txt('P-'+n,86,62,46,{a:'middle'})+txt(ST[n],86,108,28,{a:'middle',f:'l'})))).join('');
// a peça nova da ficha, que entra pela esquerda
const pecaN=(t,t0,n,nome,s,w=760)=>poeTira(t,t0,`${n}. ${nome}`,64,250,30,-2,'esq',{cor:C.tom,tin:C.pap});
CENAS['autonomos-ficha-exemplo']=[
// 1. cuide dos pedidos
(t,s)=>{const[a,b]=s.d,cu=s.q('cuide')-.2,cl=s.q('Claude')-.2,na=s.q('Não')-.15;
  return voo(t,[640,320,1.02],[cl,660,330,1.050,.8],[na,560,300,1.140,.6])(fundo('#e0a26b',pontos('#d3935a',-60,-60,44,32,21,8))
   +bota(t,{x:90,y:226,w:250,h:300,t0:s.c+.05,de:'esq',dur:.42,sd:3},()=>em(0,0,O.gente({...GIRASSOL.renata,boca:t>na?3:t<cl?1:0,olha:1,pisca:pisca(t)}),0,1.050))+O.madeira(524)
   +bota(t,{x:400,y:80,w:700,h:150,g:-1,t0:cu,de:'cima',dur:.34,sd:4},()=>O.recado(t,'Você',a,560,{z:52,n:Math.floor((t-cu-.1)*4.500)}))
   +(t>cl?bota(t,{x:470,y:290,w:700,h:150,g:1,t0:cl,de:'dir',dur:.34,sd:5},()=>O.recado(t,'Claude',b,700,{z:48,n:Math.floor((t-cl-.1)*5.500)})):'')
   +(t>na?risca(t,na+.05,.4,[[500,352],[700,374],[900,350],[1130,372]],{cor:C.ver,esp:13,s:4})+risca(t,na+.4,.35,[[1130,392],[900,378],[640,396]],{cor:C.ver,esp:10,s:5,mudo:1}):''))},
// 2. a missão
(t,s)=>{const[n,m,L,en]=s.d,ac=s.q('Ache')-.2,ci=s.q('cinco')-.5,um=s.q('um')-.1;
  return voo(t,[640,320,1.02],[ci,640,360,1.080,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:154,w:1040,h:130,g:-.8,t0:ac,de:'dir',dur:.36,sd:3},()=>peca(corta(1040,116,8,2),C.pap,mao(m,36,78,54,C.tin,0,'start'),0))
   +(t>ci?cartoes(t,ci,L,150,330,200,x=>x===286?C.cin:C.pap):'')
   +(t>um?bota(t,{x:742,y:352,w:200,h:60,g:-8,t0:s.q('entregue')-.3,de:'perto',dur:.26,sd:6},()=>O.marcaCarimbo(en,34,C.fol))+xis(t,s.q('entregue')+.1,838,404,60,{esp:15,s:4}):''))
   +pecaN(t,s.c+.1,1,n)},
// 3. a regra
(t,s)=>{const[n,r,r2,v]=s.d,pa=s.q('Parado')-.2,en=s.q('Entregue')-.2,qu=s.q('quatro')-.4;
  return voo(t,[640,320,1.02],[qu,640,330,1.030,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:152,w:900,h:100,g:.6,t0:pa,de:'dir',dur:.36,sd:3},()=>peca(corta(900,92,9,2),C.pap,mao(r,34,64,46,C.tin,0,'start'),0))
   +(t>en?bota(t,{x:260,y:246,w:560,h:92,g:-1,t0:en,de:'esq',dur:.34,sd:4},()=>peca(corta(520,84,10,2),C.pap,mao(r2,34,58,44,C.ver,0,'start'),0)):'')
   +(t<qu?cartoes(t,s.c+.1,[281,282,284,286,287],150,370,200,x=>C.mar):[281,282,284,287].map((x,i)=>bota(t,{x:230+i*210,y:360+(i%2)*14,w:180,h:160,g:[-3,2,-2,2.500][i],t0:qu-.4,de:'cima',dur:.01,sd:i+4,mudo:1},()=>em(0,0,peca(corta(180,146,x%7+3,1.800),C.pap,txt('P-'+x,90,64,48,{a:'middle'})+txt(ST[x],90,112,29,{a:'middle',f:'l'}))))+certo(t,qu+.1+i*.14,400+i*210,370+(i%2)*14,30,{esp:13,s:i+3,mudo:i%2})).join('')+(t>qu+.6?poeTira(t,qu+.6,v,60,1080,250,3,'perto',{cor:C.fol,tin:C.pap}):'')))
   +pecaN(t,s.c+.1,2,n)},
// 4. o alcance
(t,s)=>{const[n,a,b,c,d]=s.d,le=s.q('Leia')-.15,di=s.q('diário')-.2,fi=s.q('financeiro')-.2,em2=s.q('email')-.2;return''},
// 5. o freio
(t,s)=>{const[n,r,l,p]=s.d,se=s.q('Se')-.15,te=s.q('terça-feira')-.25,pa=s.q('parou')-.15;
  return voo(t,[640,320,1.02],[te,620,340,1.060,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:154,w:860,h:110,g:-.6,t0:se,de:'dir',dur:.36,sd:3},()=>peca(corta(860,104,9,2),C.pap,mao(r,36,70,52,C.tin,0,'start'),0))
   +(t>te?bota(t,{x:170,y:336,w:380,h:250,g:-1,t0:te,de:'esq',dur:.4,sd:4},()=>em(0,0,O.planilha([120,190],[['P-281','Separado'],['P-282','Estoque'],['P-283','Separado']],{h:52,z:28,cab:0})+`<path d="${corta(356,56,7,1.400)}" transform="translate(0 -58)" fill="${C.ros}"/>`+txt(l,178,-20,36,{a:'middle',cor:C.ver}))):'')
   +bota(t,{x:640,y:280,w:230,h:260,t0:s.c+.3,de:'baixo',dur:.4,sd:5},()=>em(0,0,O.vigia(t,{olha:t>te?-1:0,alerta:t>pa}),0,1.120))
   +(t>pa?bota(t,{x:920,y:310,w:240,h:210,t0:pa-.1,de:'dir',dur:.34,sd:6},()=>em(0,0,O.emergencia(t>pa+.15?1:0),0,.8))+poeTira(t,s.q('avisou')-.25,p,52,840,540,-2,'baixo',{cor:C.am}):''))
   +pecaN(t,s.c+.1,4,n)},
// 6. a saída
(t,s)=>{const[n,b,x,d]=s.d,se=s.q('sem')-.3,li=s.q('lista')-.3,ap=s.q('apareceu')-.2,su=s.q('sumia')-.2,q=t>li?suave(lim((doze(t)-li)/.45)):0;
  return voo(t,[640,320,1.02],[ap,760,340,1.120,.9])(fundo(C.noi,pontos('#23505a',-60,-60,44,32,21,8))
   +bota(t,{x:760,y:220,w:300,h:260,t0:s.c+.3,de:'dir',dur:.4,sd:4},()=>em(0,20,O.pasta(C.am,txt(b,120,122,52,{a:'middle'}),30),0,1.250))
   +(t>se?em(mist(210,820,q),mist(270,150,q)-Math.sin(q*3.14)*110,bota(t,{x:0,y:0,w:180,h:150,t0:se,de:'cima',dur:.32,sd:5},()=>peca(corta(176,146,6,1.800),C.pap,txt('P-'+x,88,64,46,{a:'middle'})+`<path d="${corta(140,44,7,1)}" transform="translate(18 82)" fill="${C.ros}"/>`+mao(d,88,114,34,C.ver),0)),mist(-4,8,q)):'')
   +(t>ap?risca(t,ap+.1,.7,laco(908,226,130,104,7,1.200),{cor:C.am,esp:11,s:6}):'')
   +(t<ap&&t>li?'':''))
   +pecaN(t,s.c+.1,5,n)},
// 7. da frase à ficha
(t,s)=>{const[a,b,vc]=s.d,fi=s.q('ficha')-.4,le=s.q('Leva')-.1,la=s.f(2)-.1,N=['Missão','Regra','Alcance','Freio','Saída'];
  return voo(t,[640,320,1.02],[fi,700,320,1.050,.8],[la,660,326,1.020,.8])(fundo('#e0a26b',pontos('#d3935a',-60,-60,44,32,21,8))
   +bota(t,{x:90,y:226,w:330,h:120,g:-4,t0:s.c+.05,de:'esq',dur:.36,sd:3},()=>peca(corta(330,110,5,2),C.pap,mao('Cuide dos pedidos.',28,70,42,C.tin,0,'start'),0))
   +(t>fi-.3?seta(t,fi-.25,[430,300],[500,330],[570,300],{cor:C.ver,esp:13,s:4}):'')
   +(t>fi?bota(t,{x:600,y:110,w:470,h:450,g:1,t0:fi,de:'dir',dur:.4,sd:5},()=>peca(corta(460,440,17,2.200),C.pap,`<path d="${corta(460,70,18,1.600)}" fill="${C.pet}"/>`+txt('Vigia de pedidos',28,50,42,{cor:C.am})+N.map((n,i)=>{const h=fi+.35+i*.2;return t>h?`<path d="${corta(300,56,i+21,1.600)}" transform="translate(100 ${92+i*68})" fill="${[C.ros,C.am,C.ceu,C.tom,C.mar][i]}"/>`+txt(n,120,132+i*68,42)+certo(t,h+.05,62,112+i*68,20,{esp:10,s:i+3,mudo:i%2}):''}).join(''),0)):'')
   +(t>la?bota(t,{x:120,y:360,w:220,h:240,t0:la,de:'baixo',dur:.4,sd:7},()=>em(0,0,O.vigia(t,{olha:1}),0,1)):''))
   +(t<la?poeTira(t,s.c+.2,a,60,250,120,-3,'esq',{cor:C.tom,tin:C.pap})+(t>fi?poeTira(t,fi+.3,b,60,840,26,2,'dir',{cor:C.am}):''):poeTira(t,s.q('laboratório')-.2,vc,80,300,46,-3,'esq',{cor:C.am}))}];
// a cena 4 tem quatro portas: duas abertas, duas trancadas
CENAS['autonomos-ficha-exemplo'][3]=(t,s)=>{const[n,...N]=s.d,le=s.q('Leia')-.15,di=s.q('diário')-.2,fi=s.q('financeiro')-.2,ml=s.q('e-mail')-.2,H=[le,di,fi,ml];
  return voo(t,[640,320,1.02],[le,460,336,1.100,.8],[fi,830,336,1.100,.8])(fundo(C.ceu,pontos('#8cc0c9',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,75,3)}" transform="translate(-900 552)" fill="${C.pet}"/>`)
   +N.map((x,i)=>{const q=i<2?suave(lim((doze(t)-H[i]-.1)/.4)):0;return bota(t,{x:120+i*270,y:170,w:230,h:390,t0:s.c+.1+i*.1,de:'baixo',dur:.42,sd:i+3},()=>recorta(`<path d="M0 0H224V382H0Z" fill="${C.mae}"/><path d="M16 16H208V382H16Z" fill="${i<2?'#ffe9a8':C.tin}"/>`)+(i<2?em(62,130,O.ferramenta(['prancheta','livro'][i],1)):'')+`<g transform="translate(16 0) scale(${n1(Math.max(.16,1-q*.84)*100)/100} 1)">${recorta(`<path d="M0 16H192V382H0Z" fill="${[C.fol,C.tom,C.azu,C.pet][i]}"/><circle cx="168" cy="206" r="11" fill="${C.pap}"/>`)}</g>`+em(10,300,`<path d="${corta(204,54,i+9,1.400)}" fill="${C.pap}"/>`+txt(x,102,39,36,{a:'middle'})))+(i>1&&t>H[i]?bota(t,{x:120+i*270+60,y:210,w:100,h:120,t0:H[i],de:'cima',dur:.28,sd:i+6},()=>O.tranca(0,C.am)):'')}).join(''))
   +pecaN(t,s.c+.1,3,n)};
CENAS['autonomos-ficha-exemplo'].vira={1:'dir',2:'esq',3:'baixo',4:'dir',5:'esq',6:'baixo'};
CENAS['autonomos-ficha-exemplo'].capa={cena:6,t:s=>s.f(1)+.6};}
