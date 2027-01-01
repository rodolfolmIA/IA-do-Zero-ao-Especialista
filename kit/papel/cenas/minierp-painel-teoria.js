// A foto e o filme: o caixa mostra o dinheiro de agora, e o lucro mostra a semana inteira.
{const et=(s,cor,w,z=46,h=84,tin=C.pap)=>peca(corta(w,h,s.length+5,1.700),cor,txt(s,w/2,h*.5+z*.34,z,{a:'middle',cor:tin})),
cofre=(w=250,h=170,q=.5)=>`<path d="M20 20H${w-20}V${h}H20Z" fill="#cfe2e8"/>`+lista(Math.round(q*6),i=>em(w/2-58,h-66-i*17,O.cedula('10'),i%2?3:-3,.500)),
quadro=(i,t)=>[()=>em(26,26,O.fogao(t),0,.300),()=>em(50,24,O.bolo(),0,.400),()=>em(18,44,O.vitrine(330),0,.420),()=>em(40,24,O.cedula('10'),-6,.480)+em(64,76,O.cedula('10'),5,.480)][i%4]();
CENAS['minierp-painel-teoria']=[
// 1. a foto e o filme
(t,s)=>{const[a,b]=s.d,fo=s.c+.05,fi=s.q('filme')-.5,cx=s.q('caixa')-.35,lu=s.q('lucro')-.35;
  return voo(t,[420,330,1.160],[fi,640,346,1.030,.9])(fundo(C.am,pontos('#e9b012',-60,-60,44,32,21,8))
   +bota(t,{x:130,y:170,w:290,h:330,g:-5,t0:fo,de:'esq',dur:.36,sd:3},()=>O.polaroide(cofre(300,258,.9)+(t>cx?txt(a,150,302,50,{a:'middle'}):''),300,330))
   +(t>fi?bota(t,{x:480,y:200,w:700,h:230,g:1.500,t0:fi,de:'dir',dur:.4,sd:4},()=>`<svg x="0" y="-8" width="720" height="250" viewBox="0 -8 720 250"><g transform="translate(${n1(-((doze(t)*46)%190))} 0)">${O.filme(6,i=>quadro(i,t),190,150)}</g></svg>`):'')
   +(t>lu?bota(t,{x:784,y:446,w:260,h:92,g:-2,t0:lu,de:'baixo',dur:.28,sd:6},()=>et(b,C.ver,260,58,90)):''))
   +(t>cx?poeTira(t,cx,'uma foto',60,290,26,-2,'cima',{cor:C.tin,tin:C.am}):'')+(t>lu?poeTira(t,lu+.1,'um filme',60,830,28,1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 2. a venda de sexta
(t,s)=>{const[a,b]=s.d,se=s.q('sexta')-.4,lu=s.q('lucro')-.35,cx=s.q('caixa')-.35,ch=s.q('chegar')-.4;
  return voo(t,[480,336,1.110],[cx,640,346,1.030,1])(O.cortica()
   +bota(t,{x:130,y:190,w:300,h:310,g:-2,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>peca(corta(294,304,7,2),C.pap,`<path d="M0 0H292V70H0Z" fill="${C.ver}"/>`+(t>se?txt(a,146,50,46,{a:'middle',cor:C.pap}):'')+em(52,100,O.bolo(),0,.740)))
   +`<path d="M460 350H820" stroke="${C.pap}" stroke-width="10" stroke-dasharray="4 24" stroke-linecap="round" opacity="${t>cx?1:0}"/>`
   +(t>cx?bota(t,{x:850,y:190,w:300,h:310,g:2,t0:cx,de:'dir',dur:.34,sd:4},()=>peca(corta(294,304,8,2),C.pap,`<path d="M0 0H292V70H0Z" fill="${C.pet}"/>`+txt(b,146,48,40,{a:'middle',cor:C.pap})+(t>ch?em(34,130,O.cedula('10'),-4,.980):txt('?',146,214,120,{a:'middle',cor:C.cin})))):'')
   +(t>lu?bota(t,{x:190,y:470,w:200,h:80,g:-4,t0:lu,de:'baixo',dur:.26,sd:5},()=>et('lucro',C.ver,200,48,78)):'')+(t>ch?bota(t,{x:900,y:470,w:200,h:80,g:4,t0:ch,de:'baixo',dur:.26,sd:6},()=>et('caixa',C.pet,200,48,78)):''))
   +poeTira(t,s.c+.35,'a mesma venda, dois dias',58,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 3. farinha hoje, bolo depois
(t,s)=>{const[a,b]=s.d,cx=s.q('caixa')-.35,bo=s.q('bolo')-.4,ve=s.q('vendido')-.4;
  return voo(t,[480,336,1.110],[bo,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:130,y:200,w:250,h:280,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>em(0,24,recorta(`<path d="M12 0H212L232 240Q120 262 0 240Z" fill="#f3ead6"/><path d="M12 2Q112 32 212 2L202-24H22Z" fill="${C.mae}"/>`)+txt(a,116,140,50,{a:'middle'}),0,1))
   +(t>cx?bota(t,{x:150,y:476,w:210,h:80,g:-3,t0:cx,de:'baixo',dur:.26,sd:4},()=>et('caixa: hoje',C.pet,220,36,78)):'')
   +(t>bo?seta(t,bo-.1,[410,330],[480,280],[550,330],{cor:C.ver,esp:12})+bota(t,{x:570,y:210,w:270,h:240,t0:bo,de:'baixo',dur:.32,sd:5},()=>em(0,0,O.bolo(),0,1.040)):'')
   +(t>ve?seta(t,ve-.1,[860,330],[910,280],[950,320],{cor:C.ver,esp:12})+bota(t,{x:950,y:216,w:220,h:280,t0:ve,de:'dir',dur:.32,sd:6},()=>em(0,0,O.gente({pele:'#c98a5e',cabelo:'#2a1a12',tipo:'liso',roupa:C.azu,boca:2,pisca:pisca(t)}),0,.920))+bota(t,{x:950,y:486,w:210,h:80,g:3,t0:ve+.25,de:'baixo',dur:.26,sd:7},()=>et('lucro: aqui',C.ver,220,36,78)):''))
   +poeTira(t,s.c+.35,'comprou hoje',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 4. onde está o dinheiro
(t,s)=>{const[a,b]=s.d,se=s.q('sem')-.4,ca=s.q('caminho')-.5,pr=s.q('parada')-.35;
  return voo(t,[640,320,1.110],[ca,640,346,1.030,.9])(fundo(C.ceu,pontos('#a9cede',-60,-60,44,32,21,8))
   +bota(t,{x:460,y:196,w:360,h:180,t0:s.c+.03,de:'baixo',dur:.34,sd:3},()=>O.caixaReg(1)+(t<se+.2?lista(3,i=>em(24+i*114,84-Math.max(0,(doze(t)-se)*300),O.cedula('10'),90,.400)):''))
   +(t>ca?bota(t,{x:120,y:442,w:400,h:150,t0:ca,de:'esq',dur:.34,sd:4},()=>peca(corta(394,144,8,1.800),C.pap,`<path d="M30 104H364" stroke="${C.cin}" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/>`+em(30+((doze(t)*.45)%1)*200,26,O.cedula('10'),-3,.560))):'')
   +(t>pr?bota(t,{x:760,y:442,w:400,h:150,t0:pr,de:'dir',dur:.34,sd:5},()=>peca(corta(394,144,9,1.800),C.pap,`<path d="M20 116H374V132H20Z" fill="${C.mad}"/>`+lista(5,i=>em(24+i*70,22,O.potinho(),0,.620)))):''))
   +(t>se&&t<ca?poeTira(t,se,'lucro, e sem dinheiro?',60,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap,t1:ca-.1,para:'cima'}):'')+(t>ca?poeTira(t,ca+.1,a,54,320,316,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>pr?poeTira(t,pr+.1,b,54,960,316,2,'dir',{cor:C.ver,tin:C.pap}):'')},
// 5. a retirada
(t,s)=>{const[a,b]=s.d,ti=s.q('tirou')-.1,an=s.q('anote')-.3,re=s.q('retirada')-.35,pa=s.q('palpite')-.4,k=suave(lim((doze(t)-ti-.3)/.8));
  return voo(t,[500,336,1.110],[an,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:130,y:330,w:384,h:180,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>O.caixaReg(1))
   +em(200,300-k*120,em(0,0,O.cedula('50'),-6+k*8,1))+(t>ti?em(330,236-k*120,O.dedo(),0,.800):'')
   +(t>an?bota(t,{x:620,y:200,w:550,h:180,g:-1,t0:an,de:'dir',dur:.34,sd:4},()=>O.planilha([240,250],[[t>re?a:'',t>re+.3?b:''],['','']],{h:58,z:38,pinta:i=>i===0?'#fff0bd':''})):'')
   +(t>pa?bota(t,{x:660,y:420,w:460,h:120,g:2,t0:pa,de:'baixo',dur:.3,sd:6},()=>et('sem isso, palpite',C.ver,460,50,116)):''))
   +poeTira(t,s.c+.35,'foi para você?',60,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 6. a pergunta
(t,s)=>{const[p]=s.d,am=s.q('amassaram')-.35,pg=s.q('pago')-.5;
  return voo(t,[640,336,1.100],[pg,640,344,1.030,.9])(O.cozinha('#f0c8c0','#f6dad4')
   +lista(4,i=>{const k=suave(lim((doze(t)-am-i*.1)/.25));return bota(t,{x:190+i*240,y:240,w:200,h:200,t0:s.c+.03+i*.1,de:'cima',dur:.28,sd:i+3},()=>em(100,110+k*34,O.brigadeiro(80),(i%2?16:-14)*k,1+.160*k,1-.440*k))})
   +(t>pg?bota(t,{x:430,y:466,w:420,h:110,g:-3,t0:pg,de:'perto',dur:.28,sd:8},()=>et(p,C.fol,420,52,106)):''))
   +(t>am?poeTira(t,am,'amassaram',68,640,26,-2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 7. de cima para baixo
(t,s)=>{const[a,b,c,d,u]=s.d,L=[a,b,c,d],h=[s.q('vendas')-.3,s.q('lucro')-.3,s.q('caixa')-.3,s.q('repor')-.35],de=s.q('decisão')-.4,ci=s.q('cinco')-.3;
  return voo(t,[500,336,1.110],[de,640,346,1.030,1])(O.quadriculado()
   +bota(t,{x:130,y:166,w:460,h:410,g:-1,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>peca(corta(454,404,7,2),C.pap,L.map((x,i)=>`<path d="M24 ${98+i*96}H430" stroke="${C.cin}" stroke-width="4"/>`+(t>h[i]?txt(x,34,74+i*96,50)+certo(t,h[i]+.2,396,58+i*96,20,{esp:11}):'')).join('')))
   +(t>h[0]?em(628,196+96*Math.min(3,h.filter(k=>t>k).length-1),O.dedo(),0,.560):'')
   +(t>de?bota(t,{x:790,y:210,w:380,h:150,g:-2,t0:de,de:'dir',dur:.32,sd:5},()=>et(u,C.am,380,52,146,C.tin)):'')
   +(t>ci?lista(5,i=>bota(t,{x:770+i*82,y:410,w:72,h:72,t0:ci+i*.07,de:'baixo',dur:.2,sd:i+8,mudo:i%2},()=>peca(corta(68,68,i+8,1.400),C.cin,txt('?',34,50,46,{a:'middle',cor:C.pap}))))+risca(t,ci+.8,.3,[[760,500],[1180,396]],{cor:C.ver,esp:12}):''))
   +(t>de?poeTira(t,de+.1,'uma só',66,980,26,2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 8. cada pessoa vê a sua parte
(t,s)=>{const[a,b]=s.d,ve=s.q('vê')-.3,tu=s.q('tudo')-.4,v=s.f(1)-.1,di=s.q('discordaram')-.5;
  return voo(t,[640,336,1.080],[v,640,346,1.030,.9])(O.cozinha('#cfe0d4','#e0ece3')
   +(t<v+.3?bota(t,{x:130,y:210,w:220,h:280,t0:s.c+.03,de:'esq',dur:.32,sd:3,t1:v,para:'esq'},()=>em(0,0,O.gente({pele:'#f0c39b',cabelo:'#8a3f1d',tipo:'tranca',roupa:C.am,olha:1,boca:1,pisca:pisca(t)}),0,.920))+bota(t,{x:370,y:250,w:240,h:170,g:-2,t0:ve,de:'baixo',dur:.28,sd:4,t1:v,para:'esq'},()=>peca(corta(236,166,8,1.700),C.pap,`<path d="M0 0H234V48H0Z" fill="${C.ver}"/>`+txt(a,117,35,32,{a:'middle',cor:C.pap})+lista(3,i=>`<path d="M22 ${78+i*30}H${[200,150,180][i]}" stroke="${C.cin}" stroke-width="9"/>`)))
     +bota(t,{x:930,y:210,w:220,h:280,t0:s.c+.16,de:'dir',dur:.32,sd:5,t1:v+.05,para:'dir'},()=>em(0,0,O.tres('otavio',t,{boca:2,olha:-1}),0,.920))+(t>tu?[C.ver,C.pet,C.azu,C.fol].map((k,i)=>bota(t,{x:660+i*26,y:226+i*32,w:220,h:130,g:-3+i*2,t0:tu+i*.07,de:'baixo',dur:.24,sd:i+8,mudo:i%2,t1:v+.05,para:'dir'},()=>peca(corta(216,126,i+9,1.500),C.pap,`<path d="M0 0H214V40H0Z" fill="${k}"/>`+(i===3?txt(b,108,30,28,{a:'middle',cor:C.pap})+lista(4,j=>`<path d="M${26+j*46} 112V${[84,64,76,54][j]}" stroke="${C.ver}" stroke-width="26"/>`):'')))).join(''):''):'')
   +(t>v?bota(t,{x:170,y:226,w:300,h:340,t0:v+.1,de:'esq',dur:.34,sd:12},()=>em(0,0,busto('exemplo',t,0),0,1.080)):'')
   +(t>di?bota(t,{x:620,y:220,w:250,h:280,g:-4,t0:di-.3,de:'baixo',dur:.32,sd:13},()=>O.polaroide(cofre(250,196,.5)+txt('caixa',125,252,42,{a:'middle'}),250,280))+bota(t,{x:910,y:240,w:260,h:230,g:4,t0:di,de:'dir',dur:.32,sd:14},()=>O.filme(1,i=>quadro(1,t),230,150)+txt('lucro',128,268,42,{a:'middle',cor:C.tin})):''))
   +(t<v?poeTira(t,ve+.1,'cada um, a sua parte',58,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:v-.1,para:'cima'}):t>di?poeTira(t,di+.2,'qual está certo?',60,860,28,-1.500,'cima',{cor:C.ver,tin:C.pap}):'')}];
CENAS['minierp-painel-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['minierp-painel-teoria'].capa={cena:0,t:s=>s.fim-.2};}
