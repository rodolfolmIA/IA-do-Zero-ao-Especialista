// "Marca um café com a Neide amanhã às três." O Teco repete tudo, espera o sim e recusa um golpe.
{const son=(t,o={})=>O.gente({...SONIA,pisca:pisca(t),...o}),cozinha=()=>O.listras('#6d8f8c','#7a9c99')+O.madeira(540),amassa=t=>em(56,0,son(t,{boca:1+Math.floor(t*6)%2,olha:1}),0,1.180)+em(-10,214,O.massa(t,SONIA.pele,SONIA.roupa),0,1);
CENAS['jarvis-acao-exemplo']=[
// 1. mãos na massa
(t,s)=>{const[a]=s.d,te=s.q('Teco')-.3,am=s.q('amanhã')-.2;
  return voo(t,[430,330,1.120],[te,620,320,1.060,.8])(cozinha()
   +bota(t,{x:150,y:170,w:420,h:420,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,amassa(t)))
   +bota(t,{x:900,y:262,w:250,h:280,t0:s.c+.25,de:'dir',dur:.4,sd:4},()=>em(0,0,O.teco(t,{modo:t>te?1:0,olha:-1}),0,1.120))
   +(t>te?bota(t,{x:470,y:84,w:540,h:170,t0:te,de:'perto',dur:.28,sd:5},()=>O.balao(a,520,46,C.pap,C.tin,'esq',5)):''))
   +poeTira(t,s.c+.2,'mãos na massa',60,310,34,-2,'esq',{cor:C.am,t1:te-.05,para:'cima'})},
// 2. o que ele ouviu e o que ele supôs
(t,s)=>{const L=s.d,h=[s.q('quem')-.35,s.q('dia')-.3,s.q('tarde')-.45,s.q('hora')-.5],su=s.q('supôs')-.4;
  return voo(t,[640,344,1.040],[su,640,352,1.050,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +L.map((x,i)=>{const X=[80,650,80,650][i],Y=[156,156,368,368][i];return t>h[i]?bota(t,{x:X,y:Y,w:550,h:196,g:[-1,1,1,-1][i],t0:h[i],de:i%2?'dir':'esq',dur:.34,sd:i+3},()=>peca(corta(540,190,i+13,1.900),x[2]?C.pap:C.am,(i===0?em(16,14,O.gente({...NEIDE,pisca:pisca(t)}),0,.55):i===1?em(26,24,O.calendario('19',C.ver,60),0,1):i===2?em(90,96,`<g transform="scale(.76)">`+O.relogio(15,90)+'</g>'):em(38,42,O.ferramenta('trena',1.040)))+txt(x[0],178,68,38,{cor:C.mae})+txt(x[1],178,130,x[1].length>12?48:54)+(x[2]?`<path d="M458 48l18 20 34-42" stroke="${C.fol}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''))):`<path d="${corta(532,182,i+43,1.500)}" transform="translate(${X+4} ${Y+4})" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="16 12"/>`}).join(''))
   +poeTira(t,s.c+.1,t>su?'os dois de baixo, ele supôs':'o que ele ouviu',52,640,24,-1.500,'cima',{cor:t>su?C.ver:C.tin,tin:t>su?C.pap:C.am})},
// 3. ele repete tudo (pergunta)
(t,s)=>{const[a]=s.d,te=s.f(1)-.15,nao=s.q('Não')-.3,po=s.q('Posso')-.3,P=[['Terça, 19 de janeiro',s.q('Terça')-.2],['três da tarde',s.q('três')-.2],['café com a Neide',s.q('café')-.2],['por uma hora',s.q('uma')-.3],['sem mandar convite',nao],['Posso marcar?',po]];
  return voo(t,[560,330,1.080],[te,640,330,1.040,.8],[po,700,350,1.080,.8])(cozinha()
   +bota(t,{x:80,y:210,w:300,h:330,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:t>te?3:2,olha:1}),0,1.340))
   +bota(t,{x:450,y:80,w:680,h:510,g:.8,t0:s.c+.25,de:'dir',dur:.42,sd:4},()=>peca(corta(670,500,14,2),C.pap,P.map(([x,k],i)=>t>k?em(28,22+i*78,peca(corta(612,68,i+15,1.400),i===5?C.am:i===4?C.ceu:'#efe6d3',txt(x,24,47,42)+(i<4?`<path d="M548 34l14 16 28-34" stroke="${C.fol}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:'')),t<k+.18?1.500:0):`<path d="${corta(606,62,i+35,1.200)}" transform="translate(31 ${25+i*78})" fill="none" stroke="${C.cin}" stroke-width="4" stroke-dasharray="14 11"/>`).join(''))))},
// 4. "não, às quatro"
(t,s)=>{const[a,b]=s.d,na=s.q('não')-.3,re=s.f(1)-.1,ou=s.q('outro')-.3,p=suave(lim((doze(t)-na-.5)/.7));
  return voo(t,[420,330,1.110],[re,680,330,1.040,.8])(cozinha()
   +bota(t,{x:130,y:200,w:290,h:350,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,son(t,{boca:t>na&&t<re?1+Math.floor(t*6)%2:0,olha:1}),0,1.200))
   +(t>na&&t<re+.3?bota(t,{x:400,y:120,w:380,h:130,t0:na,de:'perto',dur:.26,sd:4},()=>O.balao(a,370,56,C.am,C.tin,'esq',5)):'')
   +(t<re+.3?bota(t,{x:560,y:280,w:220,h:220,t0:s.c+.3,de:'cima',dur:.34,t1:re-.03,para:'baixo',sd:5},()=>em(110,110,`<g transform="scale(1.080)">`+O.relogio(15+p,90)+'</g>')):'')
   +(t>re?bota(t,{x:900,y:240,w:260,h:310,t0:re,de:'dir',dur:.36,sd:6},()=>em(0,0,O.teco(t,{modo:3,olha:-1}),0,1.160))+[['Terça, 19','planta'],['quatro da tarde','relogio'],['com a Neide','encaixe'],['uma hora','trena']].map(([x,ic],i)=>t>re+.25+i*.22?bota(t,{x:460,y:152+i*102,w:420,h:94,g:[-1,.8,-.8,1][i],t0:re+.25+i*.22,de:'dir',dur:.28,sd:i+7,mudo:i%2},()=>peca(corta(410,92,i+17,1.700),i===1?C.am:C.pap,em(12,6,O.ferramenta(ic,.80))+txt(x,108,60,42))):'').join(''):''))
   +(t>re?poeTira(t,re+.1,b,60,670,30,-1.500,'cima',{cor:C.tin,tin:C.am}):'')},
// 5. sim, marcado, desfaz isso
(t,s)=>{const[a,b,c]=s.d,si=s.q('sim')-.25,ma=s.q('Marcado')-.2,vo=s.f(1)-.1,de=s.q('desfaz')-.3;
  return voo(t,[430,330,1.110],[ma,640,330,1.060,.7],[vo,760,330,1.080,.8])(cozinha()
   +bota(t,{x:120,y:200,w:290,h:350,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,son(t,{boca:t>si?2:0,olha:1}),0,1.200))
   +(t>si&&t<vo?bota(t,{x:380,y:130,w:220,h:130,t0:si,de:'perto',dur:.24,sd:4},()=>O.balao(a,210,68,C.fol,C.pap,'esq',5)):'')
   +(t>ma-.3?bota(t,{x:500,y:270,w:300,h:290,g:-2,t0:ma-.3,de:'baixo',dur:.34,sd:5},()=>em(18,0,O.calendario('19',C.ver,60),0,1.960)+(t>ma+.1?em(-14,226,peca(corta(290,86,51,1.700),C.fol,txt(b,145,60,52,{a:'middle',cor:C.pap})),-6):'')):'')
   +(t>vo?bota(t,{x:900,y:250,w:250,h:300,t0:vo,de:'dir',dur:.36,sd:6},()=>em(0,0,O.teco(t,{modo:3,olha:-1}),0,1.120)):'')
   +(t>de?bota(t,{x:580,y:110,w:380,h:130,t0:de,de:'perto',dur:.26,sd:7},()=>O.balao(c,370,58,C.pap,C.tin,'dir',5)):''))},
// 6. o golpe
(t,s)=>{const[a,b]=s.d,av=s.f(1)-.1,pa=s.q('para',1)-.25,nu=s.q('nunca')-.4;
  return voo(t,[480,330,1.100],[av,680,330,1.060,.8])(fundo('#7d95a0',pontos('#889fa9',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:120,y:140,w:540,h:350,g:-2,t0:s.c+.1,de:'esq',dur:.4,sd:3},()=>peca(corta(530,340,13,2),C.pap,`<path d="${corta(530,70,14,1.300)}" fill="${C.tin}"/>`+txt('Loja (?)',24,48,38,{cor:C.pap})+quebra(a,46,480,`700 46px ${TIT}`).map((l,i)=>txt(l,26,134+i*56,46,{cor:C.ver})).join('')))
   +bota(t,{x:830,y:230,w:290,h:330,t0:s.c+.3,de:'dir',dur:.4,sd:4},()=>em(0,0,O.teco(t,{modo:t>av?4:2,olha:-1}),0,1.300))
   +(t>nu?bota(t,{x:250,y:250,w:420,h:170,t0:nu,de:'perto',dur:.2,sd:5},()=>em(200,80,O.marcaCarimbo(b.toUpperCase(),92,C.ver),-10)):''))
   +(t>av&&t<nu+3?poeTira(t,av+.15,'o Teco avisa, e para',54,680,42,-1.500,'cima',{cor:C.am}):'')},
// 7. fim do dia
(t,s)=>{const[a,b,c]=s.d,h=[s.c+.06,s.q('golpe')-.35,s.q('pão')-.3],la=s.f(1)-.1,si=s.q('sim')-.3,no=s.q('não')-.3;
  return t<la+.3?voo(t,[640,330,1.050])(cozinha()
     +[a,b,'o pão no forno'].map((x,i)=>t>h[i]?bota(t,{x:[70,450,840][i],y:150,w:370,h:380,g:[-2,1.500,-1.500][i],t0:h[i],de:'baixo',dur:.34,t1:la-.03,para:'cima',sd:i+3},()=>peca(corta(360,370,i+13,2),[C.pap,C.am,C.ros][i],(i===0?em(100,50,O.xicara(t),0,1.500):i===1?em(110,36,O.tranca(0,C.ver),0,1.420):em(82,26,O.forno(t,1,em(110,120,O.pao(),0,.9)),0,.46))+quebra(x,42,330,`700 42px ${TIT}`).map((l,j)=>txt(l,180,272+j*46,42,{a:'middle'})).join(''))):'').join(''))
   :voo(t,[640,330,1.040])(O.quadriculado()+bota(t,{x:480,y:184,w:320,h:360,t0:la+.05,de:'baixo',dur:.4,sd:7},()=>em(0,0,O.teco(t,{modo:3}),0,1.420))
     +(t>si?bota(t,{x:130,y:250,w:300,h:180,t0:si,de:'esq',dur:.3,sd:8},()=>em(0,0,O.botao('Sim',C.fol,0,C.pap,34),0,2.200)):'')+(t>no?bota(t,{x:880,y:250,w:300,h:180,t0:no,de:'dir',dur:.3,sd:9},()=>em(0,0,O.botao('Não',C.ver,0,C.pap,34),0,2.200)):''))
     +poeTira(t,la+.2,c,64,640,30,-2,'cima',{cor:C.tin,tin:C.am})}];
CENAS['jarvis-acao-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'dir',5:'esq',6:'baixo'};
CENAS['jarvis-acao-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
