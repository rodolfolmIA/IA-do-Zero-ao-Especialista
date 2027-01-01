// A luz da reserva: o estoque também precisa de um aviso antes de acabar.
{const et=(s,cor,w,z=46,h=84,tin=C.pap)=>peca(corta(w,h,s.length+3,1.700),cor,txt(s,w/2,h*.5+z*.34,z,{a:'middle',cor:tin})),
painelCarro=()=>fundo(C.pet,pontos('#2f6a76',-60,-60,44,32,21,8))+`<path d="M-500 470Q640 380 1800 470V900H-500Z" fill="${C.tin}"/>`,
fileira=(n,x0,y0,c=10,p=62,r=25)=>lista(n,i=>em(x0+(i%c)*p,y0+Math.floor(i/c)*p,O.brigadeiro(r)));
CENAS['minierp-estoque-teoria']=[
// 1. a luz acende antes
(t,s)=>{const[a]=s.d,lu=s.q('luz')-.5,es=s.q('estoque')-.4,q=mist(.62,.13,suave(lim((doze(t)-s.c-.2)/Math.max(.8,lu-s.c-.1))));
  return voo(t,[640,330,1.120],[es,640,346,1.030,.9])(painelCarro()
   +bota(t,{x:t>es?150:370,y:190,w:540,h:330,t0:s.c+.03,de:'baixo',dur:.38,sd:3},()=>em(0,0,O.tanque(q,t>lu&&(t<lu+.25||t>lu+.45)),0,t>es?1.250:1.500))
   +(t>es?bota(t,{x:680,y:200,w:480,h:300,t0:es,de:'dir',dur:.36,sd:4},()=>O.estante(1,480,210)+em(70,160,O.brigadeiro(38))+em(160,160,O.brigadeiro(38))+`<circle cx="400" cy="92" r="26" fill="${C.ver}"/><circle cx="400" cy="92" r="${n1(40+6*Math.sin(doze(t)*6))}" fill="${C.ver}" opacity=".3"/>`):''))
   +(t>lu?poeTira(t,lu+.1,t>es?'o estoque também':a,70,640,26,-2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 2. a conta do mínimo
(t,s)=>{const[a,b,c,m]=s.d,h=[s.q('saem')-.35,s.q('dias')-.4,s.q('folga')-.4],mi=s.q('mínimo')-.35,mu=s.q('multiplique')-.3;
  return voo(t,[640,320,1.120],[h[0],640,346,1.030,1])(O.cortica()
   +bota(t,{x:460,y:236,w:360,h:214,t0:s.c+.03,de:'baixo',dur:.32,sd:12,t1:h[0]-.12,para:'baixo'},()=>O.tanque(.12,doze(t)%.8<.5))
   +[[a,C.ver,110,300],[b,C.azu,520,300],[c,C.fol,920,240]].map(([x,cor,X,w],i)=>t>h[i]?bota(t,{x:X,y:200,w,h:200,g:[-2,1,2][i],t0:h[i],de:'baixo',dur:.32,sd:i+3},()=>peca(corta(w-6,194,i+5,1.900),C.pap,txt(x,(w-6)/2,166,38,{a:'middle',cor})+[()=>lista(3,k=>em(80+k*70,76,O.brigadeiro(30))),()=>em(147,74,O.relogio(3+doze(t),54)),()=>txt('+',117,112,110,{a:'middle',cor:C.fol})][i]())):'').join('')
   +(t>mu?bota(t,{x:424,y:250,w:84,h:90,t0:mu,de:'perto',dur:.24,sd:8},()=>txt('×',42,84,110,{a:'middle',cor:C.pap})):'')
   +(t>h[2]?seta(t,h[2]+.4,[330,424],[640,500],[940,424],{cor:C.pap,esp:10}):''))
   +(t>mi?poeTira(t,mi,m,80,640,24,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 3. trinta e oito mais doze
(t,s)=>{const[a,b,c]=s.d,tr=s.q('trinta')-.3,dz=s.q('doze')-.4,ci=s.q('cinquenta')-.4,ch=s.q('chegou')-.3,n=Math.round(38*lim((doze(t)-tr)/1.100)),k=Math.round(12*lim((doze(t)-dz)/.6));
  return voo(t,[560,336,1.090],[dz,640,346,1.030,1])(O.cozinha()
   +fileira(n,130,200,10,64,25)+(k?`<path d="M104 436H760V570H104Z" fill="${C.fol}" opacity=".22"/>`+fileira(k,130,466,10,64,25):'')
   +(t>tr+.5?bota(t,{x:830,y:190,w:170,h:110,g:-3,t0:tr+.5,de:'dir',dur:.28,sd:4},()=>et(a,C.ver,170,76,108)):'')
   +(t>dz+.3?bota(t,{x:1020,y:200,w:160,h:110,g:3,t0:dz+.3,de:'dir',dur:.28,sd:5},()=>et('+'+b,C.fol,160,70,108)):'')
   +(t>ci?bota(t,{x:850,y:340,w:310,h:180,g:-2,t0:ci,de:'baixo',dur:.32,sd:6},()=>et('= '+c,C.am,310,120,176,C.tin)):''))
   +(t>ch?poeTira(t,ch,'chegou a 50? já é hora',62,640,24,-1.500,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.35,'o mínimo do brigadeiro',58,640,24,-1.500,'cima',{cor:C.tin,tin:C.am,t1:ch-.1,para:'cima'}))},
// 4. conte antes
(t,s)=>{const[a,b]=s.d,co=s.q('antes')-.5,qu=s.q('quem')-.3,p=Math.floor((doze(t)*2.4)%8);
  return voo(t,[500,336,1.110],[co,640,346,1.030,1])(O.cozinha('#cfe0d4','#e0ece3')
   +bota(t,{x:110,y:210,w:600,h:300,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.estante(2,600,150)+lista(5,i=>em(50+i*106,26,O.potinho(),0,.740))+lista(6,i=>em(70+i*92,246,O.brigadeiro(32))))
   +em(170+(p%5)*106,(p<5?176:330),O.dedo(),-64,.560)
   +bota(t,{x:800,y:200,w:340,h:330,g:t>qu?0:2,t0:co+.1,de:'dir',dur:.34,sd:4},()=>peca(corta(334,324,9,2),t>qu?'#dfe8df':C.cin,t>qu?txt('planilha',167,70,44,{a:'middle',cor:C.pet})+txt('34',167,220,130,{a:'middle',cor:C.pet}):`<path d="M70 166Q167 84 264 166Q167 248 70 166Z" fill="${C.pap}"/><circle cx="167" cy="166" r="34" fill="${C.tin}"/><path d="M62 262L272 70" stroke="${C.ver}" stroke-width="18" stroke-linecap="round"/>`)))
   +(t>co?poeTira(t,co,a,66,400,26,-2,'esq',{cor:C.ver,tin:C.pap}):'')+(t>co+.6?poeTira(t,co+.6,b,60,960,28,1.500,'dir',{cor:C.tin,tin:C.am}):'')},
// 5. vale a prateleira
(t,s)=>{const[a,b,...M]=s.d,va=s.q('vale')-.3,an=s.q('anote')-.3,h=M.map(x=>s.q(x)-.35);
  return voo(t,[640,320,1.100],[an,640,346,1.030,.9])(O.cozinha()
   +bota(t,{x:130,y:184,w:470,h:130,g:-2,t0:s.c+.03,de:'esq',dur:.32,sd:3},()=>et(a,C.pap,470,56,126,C.pet))
   +bota(t,{x:680,y:184,w:470,h:130,g:2,t0:s.c+.2,de:'dir',dur:.32,sd:4},()=>et(b,C.am,470,56,126,C.tin))
   +(t>va?risca(t,va+.1,.4,laco(915,250,262,92,4),{cor:C.ver,esp:13}):'')
   +M.map((x,i)=>t>h[i]?bota(t,{x:130+i*350,y:380,w:320,h:190,g:[-2,1,2][i],t0:h[i],de:'baixo',dur:.3,sd:i+6},()=>peca(corta(314,184,i+7,1.900),[C.ros,C.ceu,C.fol][i],[()=>em(157,60,O.brigadeiro(40),0,1.200,.600),()=>em(92,6,O.calendario('20',C.ver,50),0,.800),()=>em(108,8,O.potinho(C.am),0,.740)][i]()+txt(x,157,166,42,{a:'middle',cor:i===2?C.pap:C.tin}))):'').join(''))
   +(t>va?poeTira(t,va+.2,'vale a contagem',64,640,24,-1.500,'cima',{cor:C.tin,tin:C.am}):'')},
// 6. a pergunta
(t,s)=>{const[n,a,b]=s.d,de=s.q('dez')-.4,mi=s.q('mínimo')-.4,mel=()=>recorta(`<ellipse cx="44" cy="40" rx="44" ry="34" fill="#6a3b1f"/>`)+`<path d="M10 36Q44 2 78 36" fill="none" stroke="#8d5a34" stroke-width="9" stroke-linecap="round"/>`;
  return voo(t,[560,336,1.090],[mi,640,344,1.030,.9])(O.cozinha('#f0c8c0','#f6dad4')
   +bota(t,{x:120,y:230,w:640,h:300,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.estante(2,640,150)+lista(10,i=>em(44+(i%5)*116,64+Math.floor(i/5)*150,mel())))
   +(t>de?bota(t,{x:840,y:220,w:300,h:120,g:-2,t0:de,de:'dir',dur:.3,sd:4},()=>et(a,C.am,300,68,116,C.tin)):'')
   +(t>mi?bota(t,{x:840,y:376,w:300,h:120,g:2,t0:mi,de:'dir',dur:.3,sd:5},()=>et(b,C.ver,300,54,116)):''))
   +poeTira(t,s.c+.35,n,70,440,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 7. prateleira cheia também custa
(t,s)=>{const[p]=s.d,ch=s.q('cheia')-.5,pa=s.q('parado')-.3,di=s.q('dinheiro')-.4,n=Math.min(15,Math.floor((t-s.c-.2)/.13));
  return voo(t,[640,336,1.100],[pa,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:170,y:184,w:940,h:420,t0:s.c+.03,de:'baixo',dur:.34,sd:3},()=>O.estante(3,940,134))
   +lista(Math.max(0,n),i=>bota(t,{x:204+(i%5)*178,y:190+Math.floor(i/5)*134,w:150,h:118,t0:s.c+.2+i*.13,de:'cima',dur:.2,sd:i+4,mudo:i%3>0},()=>em(8,0,O.caixa(t>di?'R$':'',i%2?C.mad:'#b5793f',46),0,.880))))
   +(t>pa?poeTira(t,pa,'dinheiro '+p,70,640,26,-2,'cima',{cor:C.ver,tin:C.pap}):'')},
// 8. sumiram quatro
(t,s)=>{const[a,b]=s.d,su=s.q('sumiram')-.3,v=s.f(1)-.1,jo=s.q('joana')-.4;
  return voo(t,[600,336,1.090],[v,640,346,1.030,.9])(O.cozinha()
   +(t<v+.3?bota(t,{x:330,y:220,w:640,h:300,t0:s.c+.03,de:'baixo',dur:.34,sd:3,t1:v,para:'baixo'},()=>O.vitrine(640)+(t>su?lista(4,i=>`<circle cx="${254+i*62}" cy="92" r="30" fill="none" stroke="${C.ver}" stroke-width="6" stroke-dasharray="9 9"/>`):'')):'')
   +(t>v?bota(t,{x:170,y:226,w:300,h:340,t0:v+.1,de:'esq',dur:.34,sd:5},()=>em(0,0,busto('exemplo',t,0),0,1.080)):'')
   +(t>jo?bota(t,{x:800,y:226,w:300,h:340,t0:jo,de:'dir',dur:.34,sd:6},()=>em(0,0,O.tres('joana',t,{boca:2,olha:-1}),0,1.080))+bota(t,{x:560,y:250,w:170,h:170,t0:jo+.2,de:'cima',dur:.3,sd:7},()=>em(85,85,O.lupa(70,em(0,0,O.brigadeiro(34)),15),-10,1)):''))
   +(t>su&&t<v?poeTira(t,su,'faltam 4',72,640,26,-2,'cima',{cor:C.ver,tin:C.pap,t1:v-.1,para:'cima'}):'')+(t>jo+.4?poeTira(t,jo+.4,'causa, e não culpado',58,640,26,-1.500,'cima',{cor:C.tin,tin:C.am}):'')}];
CENAS['minierp-estoque-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['minierp-estoque-teoria'].capa={cena:0,t:s=>s.fim-.2};}
