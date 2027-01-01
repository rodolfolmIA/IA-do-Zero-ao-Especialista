// A gangorra do preço: de um lado o que a venda custa, do outro o que o cliente paga.
{const parque=()=>fundo('#bcd9c4',pontos('#a9ccb3',-60,-60,44,32,21,8))+`<path d="M-500 520H1800V900H-500Z" fill="${C.fol}"/>`,et=(s,cor,w,z=46,h=84,tin=C.pap)=>peca(corta(w,h,s.length,1.700),cor,txt(s,w/2,h*.5+z*.34,z,{a:'middle',cor:tin})),
maq=q=>recorta(`<path d="M0 20Q0 0 20 0H150Q170 0 170 20V250H0Z" fill="${C.tin}"/>`)+`<path d="M18 22H152V104H18Z" fill="#cfe2e8"/>`+lista(9,i=>`<rect x="${24+(i%3)*44}" y="${122+Math.floor(i/3)*40}" width="34" height="28" rx="6" fill="${i===8?C.fol:C.cin}"/>`)+(q?txt('ok',85,80,50,{a:'middle',cor:C.fol}):'');
CENAS['minierp-vendas-teoria']=[
// 1. a gangorra
(t,s)=>{const[a,b]=s.d,la=s.q('lado')-.4,ou=s.q('outro')-.4,g=Math.sin(doze(t)*2.2)*5*(t<la?1:0)+(t>la?-9*suave(lim((doze(t)-la)/.4)):0)+(t>ou?9*suave(lim((doze(t)-ou)/.5)):0);
  return voo(t,[640,330,1.060],[la,640,356,1.020,.9])(parque()
   +bota(t,{x:240,y:330,w:800,h:220,t0:s.c+.03,de:'baixo',dur:.38,sd:3},()=>O.gangorra(g,t>la?O.peso('custa',C.ver,200,80,C.pap,40):em(-65,-150,O.potinho()),t>ou?O.peso('paga',C.am,200,80,C.tin,40):em(-100,-130,O.fatia(),0,1),800))
   +(t>la?bota(t,{x:60,y:196,w:400,h:84,g:-3,t0:la+.15,de:'esq',dur:.28,sd:5},()=>et(a,C.ver,400)):'')
   +(t>ou?bota(t,{x:740,y:196,w:480,h:84,g:3,t0:ou+.15,de:'dir',dur:.28,sd:6},()=>et(b,C.am,480,46,84,C.tin)):''))
   +poeTira(t,s.c+.35,'todo preço é uma gangorra',62,640,24,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 2. três pesos do lado do custo
(t,s)=>{const L=s.d,h=[s.q('ingrediente')-.4,s.q('taxa')-.4,s.q('parte')-.4],es=s.q('esquecer')-.3,bo=s.q('bom')-.3,k=h.filter(x=>t>x).length-(t>es+.3?1:0),g=9-suave(lim((doze(t)-h[0])/.4))*6-suave(lim((doze(t)-h[1])/.4))*6-suave(lim((doze(t)-h[2])/.4))*6+suave(lim((doze(t)-es-.3)/.4))*6;
  return voo(t,[520,360,1.120],[h[2],640,360,1.020,1])(parque()
   +em(240,330,O.gangorra(g,L.map((n,i)=>t>h[i]&&!(i===2&&t>es+.35)?em(0,-i*74-(t<h[i]+.25?(1-lim((doze(t)-h[i])/.25))*300:0),O.peso(n,[C.ver,C.azu,C.pet][i],[250,230,230][i],70,C.pap,34)):'').join(''),O.peso('preço',C.am,190,80,C.tin,40),800))
   +(t>es?salta(t,es+.3,.6,[330,150],[120,660],120,()=>em(-115,0,O.peso(L[2],C.pet,230,70,C.pap,34)),{gira:-160,fica:0}):''))
   +(t<es?poeTira(t,s.c+.3,'três pesos',66,860,26,1.500,'cima',{cor:C.tin,tin:C.am,t1:es-.1,para:'cima'}):poeTira(t,bo,'parece bom, e não é',62,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap}))},
// 3. a conta
(t,s)=>{const[cu,di,a,b]=s.d,c=s.q('custo')-.3,d=s.q('dividido')-.3,bo=s.q('bolo')-.4,oi=s.f(1)+1.9,re=s.q('mínimo')-.3;
  return voo(t,[560,330,1.100],[bo,640,346,1.030,1])(O.quadriculado()
   +(t>c?bota(t,{x:300,y:176,w:260,h:96,t0:c,de:'cima',dur:.28,sd:3},()=>et(t>bo+.4?a:cu,C.ver,260,58,96)):bota(t,{x:300,y:176,w:260,h:96,t0:s.c+.05,de:'esq',dur:.28,sd:3},()=>et('?',C.cin,260,58,96)))
   +`<path d="M160 306H700" stroke="${C.tin}" stroke-width="10" stroke-linecap="round" opacity="${t>s.c+.3?1:0}"/>`
   +(t>d?bota(t,{x:130,y:332,w:600,h:96,t0:d,de:'baixo',dur:.3,sd:4},()=>et(di,C.pet,600,46,96)):'')
   +(t>bo?bota(t,{x:800,y:190,w:160,h:180,t0:bo,de:'dir',dur:.32,sd:5},()=>em(0,0,O.potinho(),0,1.200)):'')
   +(t>re?bota(t,{x:760,y:402,w:380,h:130,g:-3,t0:re+.1,de:'baixo',dur:.32,sd:6},()=>et('R$ '+b,C.am,380,76,130,C.tin)):''))
   +poeTira(t,s.c+.35,'o menor preço',66,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 4. três campos
(t,s)=>{const L=s.d,h=[s.q('produto')-.35,s.q('quantidade')-.35,s.q('forma')-.35],re=s.q('resto')-.3,V=['Brigadeiro','6','Pix'];
  return voo(t,[520,336,1.100],[h[1],640,346,1.030,1])(O.cozinha('#cfe0d4','#e0ece3')
   +bota(t,{x:130,y:190,w:660,h:330,g:-1,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>peca(corta(654,324,12,2),C.pap,L.map((n,i)=>`<path d="M290 ${86+i*100}H622" stroke="${C.cin}" stroke-width="5"/>`+(t>h[i]?txt(n,34,76+i*100,40,{cor:C.pet})+mao(V[i],450,72+i*100,58,C.tin):'')).join('')))
   +(t>h[2]+.5?certo(t,h[2]+.5,742,234,26,{esp:13}):'')
   +lista(4,i=>bota(t,{x:850+i*86,y:318+i%2*12,w:150,h:200,t0:s.c+.2+i*.1,de:'dir',dur:.28,sd:i+5,mudo:i%2},()=>em(0,t>re?-Math.abs(Math.sin(doze(t)*4+i))*12:0,O.gente({pele:['#8a5535','#f0c39b','#c98a5e','#6b432c'][i],cabelo:['#1d120c','#8a3f1d','#2a1a12','#c9c4ba'][i],tipo:['black','liso','curto','coque'][i],roupa:[C.am,C.azu,C.ver,C.mos][i],olha:-1,boca:1,pisca:pisca(t+i)}),0,.640))))
   +poeTira(t,s.c+.35,'três campos bastam',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 5. o dinheiro que viaja
(t,s)=>{const[a,b]=s.d,px=s.q('pix')-.3,ca=s.q('cartão')-.35,de=s.q('depois')-.3,me=s.q('menor')-.35,K=lim((doze(t)-ca-.4)/Math.max(.6,de-ca)),z=t>me?.840:1;
  return voo(t,[560,320,1.100],[ca,640,350,1.020,1])(fundo(C.ceu,pontos('#a9cede',-60,-60,44,32,21,8))+`<path d="M-500 540H1800V900H-500Z" fill="#8fb39a"/>`
   +bota(t,{x:120,y:196,w:180,h:270,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>em(0,0,O.celular(txt('Pix',85,130,58,{a:'middle',cor:C.pet}),170,260)))
   +bota(t,{x:980,y:236,w:200,h:250,t0:s.c+.14,de:'dir',dur:.34,sd:4},()=>em(0,40,O.caixaReg(1),0,.560)+em(40,140,O.casinha(1,C.ver),0,.420))
   +(t>px+.3?salta(t,px+.3,.5,[330,300],[940,300],120,()=>em(-115,-56,O.cedula('10')),{g:-4,z:.9}):'')
   +(t>ca?bota(t,{x:120,y:300,w:180,h:270,t0:ca,de:'baixo',dur:.34,sd:5},()=>maq(t>ca+.4))+`<path d="M330 490Q640 430 950 490" stroke="${C.pap}" stroke-width="9" stroke-dasharray="4 24" stroke-linecap="round" fill="none"/>`+em(330+K*560,470-Math.sin(K*3.14)*40,em(-115*z,-56*z,O.cedula(t>me?'':'10','#e9c46a')+(t>me?txt('9,65',158,74,46,{a:'middle',cor:C.pet}):''),0,z),Math.sin(doze(t)*5)*4):''))
   +(t>px&&t<ca?poeTira(t,px,a,68,640,26,-1.500,'cima',{cor:C.pet,tin:C.pap,t1:ca-.1,para:'cima'}):'')+(t>ca?poeTira(t,ca+.1,b,68,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 6. a pergunta
(t,s)=>{const[a,b]=s.d,lu=s.q('lúcia')-.4,fe=s.q('festa')-.4,de=s.q('depois')-.4;
  return voo(t,[640,336,1.080],[fe,640,344,1.030,.9])(O.cozinha('#f0c8c0','#f6dad4')
   +bota(t,{x:180,y:180,w:300,h:390,t0:s.c+.06,de:'esq',dur:.36,sd:3},()=>em(0,0,O.gente({pele:'#e0a980',cabelo:'#b06a2e',tipo:'chanel',roupa:C.mos,brinco:C.ver,boca:2,olha:1,pisca:pisca(t)}),0,1.260))
   +bota(t,{x:600,y:330,w:460,h:210,t0:s.c+.2,de:'baixo',dur:.34,sd:4},()=>recorta(`<path d="M0 60H460V210H0Z" fill="${C.ros}"/><path d="M0 60H460L430 20H30Z" fill="#c9746c"/>`)+lista(5,i=>em(66+i*82,52,O.brigadeiro(32)))+`<path d="M210 60H250V210H210Z" fill="${C.ver}"/>`)
   +(t>de?bota(t,{x:770,y:190,w:150,h:150,t0:de,de:'cima',dur:.28,sd:6},()=>txt('?',75,130,150,{a:'middle',cor:C.ver})):''))
   +(t>lu?poeTira(t,lu+.1,b,60,330,26,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>fe?poeTira(t,fe,a,60,820,28,1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 7. cobrar é lembrar
(t,s)=>{const[m,pa]=s.d,le=s.q('lembrar')-.3,h=[s.q('foi')-.4,s.q('valor')-.4,s.q('data')-.4],ge=s.q('gentileza')-.3,ex=s.q('expor')-.3;
  return voo(t,[560,336,1.090],[h[0],640,346,1.030,1])(O.listras('#d9e6e0','#e6efe9')
   +bota(t,{x:150,y:164,w:330,h:400,g:-2,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.celular(t>le?em(20,40,O.balao(m,290,32,C.fol,C.pap,'esq')):'',330,400))
   +['o que foi','o valor','a data'].map((x,i)=>t>h[i]?bota(t,{x:570,y:180+i*116,w:330,h:88,g:[-1.500,1,-1][i],t0:h[i],de:'dir',dur:.28,sd:i+4},()=>et(x,[C.pet,C.ver,C.azu][i],330,46,88))+certo(t,h[i]+.25,950,222+i*116,24,{esp:13}):'').join('')
   +(t>ex?bota(t,{x:1052,y:330,w:190,h:220,t0:ex,de:'dir',dur:.32,sd:9},()=>recorta(`<path d="M0 60L150 0V180L0 120Z" fill="${C.cin}"/><path d="M-46 64H6V116H-46ZM30 130H76L90 220H44Z" fill="${C.tin}"/>`))+xis(t,ex+.35,1120,266,30):''))
   +(t>ge?poeTira(t,ge,pa,66,640,26,-1.500,'cima',{cor:C.fol,tin:C.pap}):poeTira(t,le,'cobrar é lembrar',66,700,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:ge-.1,para:'cima'}))},
// 8. a torta
(t,s)=>{const[a,b]=s.d,de=s.q('decide')-.4,v=s.f(1)-.1,to=s.q('torta')-.4,qu=s.q('quatro')-.3;
  return voo(t,[600,336,1.090],[v,640,346,1.030,.9])(O.cozinha()
   +(t<v+.4?bota(t,{x:200,y:190,w:360,h:260,t0:s.c+.03,de:'esq',dur:.34,sd:3,t1:v,para:'esq'},()=>O.conta(t,'a conta',t>s.c+1?'8,82':'···',C.pet))+(t>de?bota(t,{x:730,y:180,w:300,h:390,t0:de,de:'dir',dur:.34,sd:4,t1:v+.05,para:'dir'},()=>em(0,0,O.tres('joana',t,{boca:2,olha:-1}),0,1.240)):''):'')
   +(t>v?bota(t,{x:130,y:236,w:300,h:340,t0:v+.1,de:'esq',dur:.34,sd:5},()=>em(0,0,busto('exemplo',t,0),0,1.060)):'')
   +(t>to?bota(t,{x:560,y:230,w:380,h:260,t0:to,de:'baixo',dur:.34,sd:6},()=>em(0,0,O.fatia(),0,1.960))+bota(t,{x:930,y:210,w:230,h:100,g:5,t0:to+.2,de:'dir',dur:.28,sd:7},()=>et(a,C.am,230,48,96,C.tin)):''))
   +(t>v?(t>qu?poeTira(t,qu,'faltam '+b,70,700,26,-2,'cima',{cor:C.ver,tin:C.pap}):''):poeTira(t,de+.1,'quem decide é você',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:v-.1,para:'cima'}))}];
CENAS['minierp-vendas-teoria'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo',6:'dir',7:'baixo'};
CENAS['minierp-vendas-teoria'].capa={cena:1,t:s=>s.q('esquecer')-.45};}
