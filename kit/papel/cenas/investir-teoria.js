// A muda de planta: guardar é a semente, investir é o vaso certo, e a planta sobe os quatro degraus.
{const horta=()=>fundo('#a9cfae',pontos('#98c19e',-60,-60,44,32,21,8))+O.madeira(548),semente=()=>`<ellipse rx="17" ry="12" fill="${C.mae}" stroke="${C.tin}" stroke-width="3" transform="rotate(-24)"/>`,moeda=(r=24)=>`<circle r="${r}" fill="#b98a00" cx="3" cy="4"/><circle r="${r}" fill="${C.am}"/><circle r="${r*.72}" fill="none" stroke="#b98a00" stroke-width="3"/>`;
CENAS['investir-teoria']=[
// 1. trinta reais, e um vaso em vez do banco
(t,s)=>{const[a]=s.d,ba=s.q('banco')-.5,va=s.q('vaso')-.55,q=.46*suave(lim((doze(t)-va-.45)/.9));
  return voo(t,[520,350,1.080],[ba-.2,700,344,1.030,.9])(horta()
   +lista(3,i=>bota(t,{x:130+i*62,y:250+i*26,w:230,h:112,g:-12+i*10,t0:s.c+.04+i*.14,de:'esq',dur:.34,sd:i+3,mudo:i>0},()=>em(0,0,O.cedula('10'),0,1.120)))
   +(t>ba?bota(t,{x:800,y:190,w:260,h:260,t0:ba,t1:va,para:'dir',de:'cima',dur:.34,sd:6},()=>em(0,0,O.ferramenta('predio',2.700))+xis(t,ba+.35,130,130,96,{cor:C.ver,esp:20})):'')
   +(t>va?bota(t,{x:800,y:126,w:275,h:425,t0:va,de:'baixo',dur:.4,sd:4},()=>em(0,0,O.muda(q,doze(t)),0,1.250)):''))
   +poeTira(t,s.c+.18,a,84,640,28,-2,'cima',{cor:C.tin,tin:C.am})},
// 2. separar a semente, plantar e regar
(t,s)=>{const[g,v,p]=s.d,iv=s.q('investir')-.3,pl=s.q('plantar')-.25,re=s.q('regar')-.4,ba=s.q('balde')-.35,q=t<pl+.6?0:mist(.1,.66,suave(lim((doze(t)-re)/Math.max(1,s.fim-re-.8))));
  return voo(t,[440,340,1.120],[iv-.2,600,344,1.030,.9],[re-.2,732,340,1.030,.9])(fundo('#e6c29a',pontos('#dcb386',-60,-60,44,32,21,8))+O.madeira(552)
   +bota(t,{x:120,y:212,w:266,h:340,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,O.pote(g,'#d9b98a',.3,36),0,1.480))
   +lista(5,i=>salta(t,s.c+.45+i*.17,.4,[420+i*30,40],[196+i*26,i%2?470:484],60,semente,{gira:160,som:i%2?'papel':'clique'}))
   +(t>iv?bota(t,{x:700,y:150,w:260,h:402,t0:iv,de:'baixo',dur:.4,sd:4},()=>em(0,0,O.muda(q,doze(t)),0,1.180)):'')
   +salta(t,pl,.55,[250,300],[830,392],190,semente,{fica:0,gira:240})
   +(t>re?bota(t,{x:816,y:62,w:280,h:200,g:-14,t0:re,de:'dir',dur:.38,sd:6},()=>O.regador())+(t>re+.45?em(832,150,O.gotas(doze(t),190,4)):''):'')
   +(t>ba?bota(t,{x:1080,y:366,w:190,h:186,t0:ba,de:'dir',dur:.34,sd:8},()=>recorta(`<path d="M14 40Q95-50 176 40" fill="none" stroke="${C.tin}" stroke-width="9"/><path d="M6 40H184L164 186H26Z" fill="#8d8a82"/><path d="M0 28H190V54H0Z" fill="#a8a59c"/>`)+xis(t,ba+.4,95,112,48,{cor:C.ver,esp:16})):''))
   +(t>iv+.3?poeTira(t,iv+.3,v,66,t>re?1010:1010,96,-2,'dir',{cor:C.fol,tin:C.pap,t1:re-.05,para:'cima'}):'')+(t>re+.2?poeTira(t,re+.2,p,72,350,70,-3,'perto',{cor:C.tin,tin:C.am}):'')},
// 3. três palavras
(t,s)=>{const L=s.d,h=['liquidez','risco','rendimento'].map(w=>s.q(w)-.35),c=[C.ceu,C.ros,C.am];
  return voo(t,[640,344,1.050],[h[1],640,340,1.020,1.200])(O.cortica()
   +L.map((x,i)=>t<h[i]?(t>s.c+.06+i*.16?bota(t,{x:96+i*372,y:150,w:344,h:410,t0:s.c+.06+i*.16,de:'perto',dur:.2,sd:i+20,mudo:i>0},()=>`<path d="${corta(338,412,i+30,2)}" fill="${C.pap}" fill-opacity=".16" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14"/>`+txt('?',169,250,150,{a:'middle',cor:C.pap})):''):bota(t,{x:92+i*372,y:146,w:352,h:428,g:[-1.500,1,-1][i],t0:h[i],de:['esq','cima','dir'][i],dur:.36,sd:i+4},()=>peca(corta(346,420,i+12,2),c[i],
     [()=>em(44,34,O.pote('',C.am,.5,20),0,.960)+salta(t,h[0]+.6,.5,[130,70],[278,214],70,()=>moeda(30))+salta(t,h[0]+.9,.5,[130,70],[262,162],80,()=>moeda(30)),()=>em(66,30,O.nuvem(1.400))+em(176,132,O.gotas(doze(t),104,7,'#3f86b0')),()=>em(92,22,O.muda(.2+.8*suave(lim((doze(t)-h[2]-.35)/1.100)),doze(t)),0,.700)][i]()
     +txt(x[0],173,322,56,{a:'middle'})+quebra(x[1],38,300,`600 38px ${LEG}`).map((l,j)=>txt(l,173,364+j*40,38,{a:'middle',f:'l'})).join('')))).join(''))
   +poeTira(t,s.c+.3,'Três palavras',68,640,22,-2,'cima',{cor:C.tin,tin:C.am})},
// 4. três chaves que não ficam ligadas juntas
(t,s)=>{const[L,j]=s.d,h=[s.q('sacar')-.25,s.q('risco')-.45,s.q('ganho')-.3],ex=s.q('existem')-.3,al=s.q('escondendo')-.6,lig=i=>suave(lim((doze(t)-h[i]-.25)/.2))*(i===1?1-suave(lim((doze(t)-ex)/.16)):1);
  return voo(t,[500,344,1.100],[ex-.2,560,340,1.060,.8],[al-.1,690,344,1.030,.9])(O.painel()
   +L.map((x,i)=>bota(t,{x:138+i*236,y:186,w:164,h:270,t0:s.c+.03+i*.1,de:'cima',dur:.3,sd:i+3,mudo:i>0},()=>em(0,0,O.chaveLiga(lig(i),i===1&&t>ex?C.ver:C.fol),0,1.750))+(t>h[i]?bota(t,{x:114+i*236,y:462,w:212,h:106,g:[-2,1.500,-1][i],t0:h[i],de:'baixo',dur:.28,sd:i+9,mudo:1},()=>peca(corta(206,100,i+14,1.600),C.pap,quebra(x,40,200,`700 40px ${TIT}`).map((l,k,a)=>txt(l,103,(a.length>1?44:62)+k*40,40,{a:'middle'})).join(''))):'')).join('')
   +(t>ex?xis(t,ex+.05,453,316,96,{cor:C.ver,esp:20}):'')
   +(t>al?bota(t,{x:880,y:226,w:280,h:360,t0:al,de:'dir',dur:.42,sd:12},()=>em(0,0,O.gente({pele:'#f0c8a0',cabelo:'#5b3a22',tipo:'topete',roupa:C.cin,boca:0,olha:-1,pisca:pisca(t)}),0,1.160)+em(30,114,O.disfarce(),0,1.100)):''))
   +(t>h[2]+.4?poeTira(t,h[2]+.4,j,74,t>al?560:520,26,-2,'cima',{cor:C.am,tin:C.tin}):'')},
// 5. os quatro degraus
(t,s)=>{const[L,o]=s.d,h=[s.q('fecha')-.3,s.q('acabou')-.35,s.q('reserva')-.3,s.q('objetivo')-.35],X=i=>130+i*256,Y=i=>560-(78+i*70),c=[C.ver,C.tom,C.am,C.fol],P=[0,1,2,3].map(i=>[X(i)+130,Y(i)]),[px,py]=pulo(t,h,P,.45,80),n=h.filter(k=>t>k+.4).length,q=[.16,.3,.5,.72,1][n];
  return voo(t,[560,346,1.060],[h[0],640,344,1.020,.8])(fundo('#8fb9c0',pontos('#7daab2',-60,-60,44,32,21,8))
   +L.map((x,i)=>bota(t,{x:X(i),y:Y(i),w:256,h:400,t0:s.c+.04+i*.13,de:'baixo',dur:.34,sd:i+3,mudo:i>0},()=>peca(`M0 0H254V400H0Z`,t>h[i]+.3?c[i]:'#6f8f95',txt(x,127,62,50,{a:'middle',cor:t>h[i]+.3&&i===2?C.tin:C.pap})))).join('')
   +(t>h[0]-.3?em(px-62,py-188,O.muda(q,doze(t)),0,.560):'')
   +[0,1,2].map(i=>t>h[i+1]?certo(t,h[i+1]+.05,X(i)+127,Y(i)-44,26,{cor:C.pap,esp:13,s:i+2}):'').join(''))
   +poeTira(t,s.c+.3,o,70,400,38,-3,'esq',{cor:C.tin,tin:C.am})},
// 6. a balança: o juro pesa mais
(t,s)=>{const[j,r,w]=s.d,ju=s.q('juro')-.3,pe=s.q('pesar')-.3,k=t<ju+.25?mist(0,.45,suave(lim((doze(t)-s.c-.5)/.4))):mist(.45,-1,suave(lim((doze(t)-ju-.25)/.3))*.45+suave(lim((doze(t)-pe)/.3))*.55);
  return voo(t,[640,356,1.060],[ju,620,360,1.080,1])(O.listras('#b36a5a','#bd7868')+O.madeira(566)
   +bota(t,{x:330,y:168,w:582,h:430,t0:s.c+.04,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.balanca(k,t>ju?bota(t,{x:-92,y:-128,w:184,h:128,t0:ju,de:'cima',dur:.28,sd:5},()=>recorta(`<path d="M-34-26Q92-26 0-26" fill="none"/><path d="M62 0q30-34 60 0" fill="none" stroke="${C.tin}" stroke-width="13"/><path d="M14 0H170L184 128H0Z" fill="${C.tin}"/>`)+quebra(j,36,150,`700 36px ${TIT}`).map((l,i)=>txt(l,92,58+i*38,36,{a:'middle',cor:C.pap})).join('')):'',em(-58,-18,O.moedas(2))),0,1.040))
   +(t>s.c+.6?bota(t,{x:800,y:214,w:260,h:80,g:3,t0:s.c+.6,de:'dir',dur:.3,sd:7},()=>peca(corta(254,74,8,1.600),C.fol,txt(r,127,52,42,{a:'middle',cor:C.pap}))):''))
   +poeTira(t,s.c+.16,w,64,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 7. contas em dia, pote vazio (pergunta)
(t,s)=>{const[a,b]=s.d,co=s.q('contas')-.35,di=s.q('dia')-.2,na=s.q('nada')-.45;
  return voo(t,[420,346,1.100],[na-.1,640,344,1.030,.9])(O.listras('#7d8fb5','#8a9bc0')+O.madeira(552)
   +['Luz','Água','Mercado'].map((x,i)=>bota(t,{x:110+i*128,y:150+i*18,w:210,h:280,g:-7+i*6,t0:i?co+i*.16:s.c+.04,de:'esq',dur:.34,sd:i+3,mudo:i>1},()=>O.folha(204,272,{sd:i+5,tit:x,linhas:5}))+(t>di?certo(t,di+i*.16,226+i*128,356+i*18,36,{esp:16,s:i+2}):'')).join('')
   +(t>na?bota(t,{x:800,y:174,w:288,h:378,t0:na,de:'baixo',dur:.38,sd:8},()=>em(0,0,O.pote('',C.am,0,30),0,1.600)+`<path d="M44 84L130 150M44 130L118 92M60 78Q70 110 48 126M84 74Q96 124 52 148" stroke="${C.cin}" stroke-width="3" fill="none"/>`):''))
   +(t>di+.3?poeTira(t,di+.3,a,54,330,470,-2,'baixo',{cor:C.fol,tin:C.pap}):'')+(t>na+.4?poeTira(t,na+.4,b,58,940,40,2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 8. no dia em que o dinheiro cai
(t,s)=>{const[a,,n]=s.d,ca=s.q('cai')-.35,po=s.q('pouco')-.3,ag=s.f(1)-.05,bi=s.q('bia')-.45;
  return voo(t,[440,344,1.120],[ag,660,340,1.030,.9])(horta()
   +bota(t,{x:110,y:206,w:250,h:270,g:-4,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,O.calendario('5',C.pet,80),0,1.900)+(t>ca?risca(t,ca,.4,laco(124,172,70,62,3),{cor:C.ver,esp:10}):''))
   +bota(t,{x:410,y:190,w:234,h:362,t0:s.c+.2,de:'baixo',dur:.38,sd:4},()=>em(0,0,O.muda(.3+.4*suave(lim((doze(t)-ca-.5)/2)),doze(t)),0,1.060))
   +lista(4,i=>salta(t,ca+.35+i*.42,.5,[240,250],[526,402],120,()=>moeda(22),{fica:0,gira:180}))
   +(t>bi?bota(t,{x:700,y:250,w:310,h:250,g:-3,t0:bi,de:'dir',dur:.36,sd:7},()=>peca(corta(304,244,12,1.800),C.pap,`<path d="M16 16H288V190H16Z" fill="${C.ceu}"/>`+`<svg x="16" y="16" width="272" height="174" viewBox="0 0 272 174">${em(8,10,O.gente({...CASA2.bia,pisca:pisca(t),boca:1}),0,.600)+em(122,10,O.gente({...CASA2.carol,pisca:pisca(t+1.400)}),0,.600)}</svg>`+txt(n,152,228,34,{a:'middle',f:'l'}))):'')
   +(t>ag?bota(t,{x:980,y:330,w:240,h:300,t0:ag+.1,de:'dir',dur:.4,sd:9},()=>em(0,0,busto('exemplo',t,0),0,.900)):''))
   +(t>po?poeTira(t,po,a,74,t>ag?400:420,34,-2,'cima',{cor:C.tin,tin:C.am}):'')}];
CENAS['investir-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['investir-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>horta()+lista(3,i=>em(140+i*62,250+i*26,O.cedula('10'),-12+i*10,1.120))+em(840,120,O.muda(.72,0),0,1.250)+poeTira(99,0,'Dá para investir com pouco?',74,640,34,-2,'cima',{cor:C.tin,tin:C.am})};}
