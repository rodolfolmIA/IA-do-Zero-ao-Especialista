// A fruta na feira: olhar, perguntar, descascar o rendimento e desconfiar da pirâmide.
{const feira=()=>fundo('#9fc4d6',pontos('#8db6ca',-60,-60,44,32,21,8))+`<path d="M-500 566H1800V900H-500Z" fill="#b9a58a"/>`,quem=(t,o={})=>O.gente({pele:'#8a5535',cabelo:'#1d120c',tipo:'tranca',roupa:C.am,pisca:pisca(t),...o}),cofre=(q,z=1)=>em(0,0,O.pote('reserva',C.am,q,32),0,z);
CENAS['investir-escolher-teoria']=[
// 1. a fruta no escuro
(t,s)=>{const[a,L]=s.d,ol=s.q('olha')-.3,h=[ol,s.q('cheira')-.3,s.q('pergunta')-.3];
  return voo(t,[560,350,1.060],[ol-.1,650,344,1.030,.9])(feira()
   +bota(t,{x:334,y:154,w:583,h:414,t0:s.c+.03,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.banca(),0,.940))
   +bota(t,{x:70,y:262,w:250,h:312,t0:s.c+.22,de:'esq',dur:.36,sd:4},()=>em(0,0,quem(t,{olha:1,boca:t>h[2]?1+Math.floor(t*6)%2:0}),0,1.040)+(t<ol+.3?em(0,t<ol?0:-160*lim((doze(t)-ol)/.3),`<path d="M54 92Q125 76 196 92V128Q125 116 54 128Z" fill="${C.tin}"/><path d="M190 96l40-16 6 20-38 18z" fill="${C.tin}"/>`):''))
   +L.map((x,i)=>{const w=Math.round(mede(x,`700 52px ${TIT}`)+48);return t>h[i]?bota(t,{x:946+i*12,y:170+i*118,w,h:90,g:[-4,2,-2][i],t0:h[i],de:'dir',dur:.28,sd:i+6},()=>peca(corta(w-4,86,i+14,1.700),[C.am,C.ros,C.pap][i],txt(x,w/2,60,52,{a:'middle'}))):''}).join(''))
   +poeTira(t,s.c+.3,a,68,640,24,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 2. as seis perguntas
(t,s)=>{const[L,m]=s.d,h=['perder','sacar','custa','garante','registro','inflação'].map(w=>s.q(w)-.55);
  return voo(t,[640,340,1.040],[s.f(2),640,350,1.030,1])(O.painel()
   +L.map((x,i)=>{const X=78+(i%3)*380,Y=150+Math.floor(i/3)*208;return t<h[i]?(t>s.c+.04+i*.09?bota(t,{x:X+6,y:Y+6,w:352,h:190,t0:s.c+.04+i*.09,de:'perto',dur:.18,sd:i+20,mudo:i%2},()=>`<path d="${corta(346,184,i+30,2)}" fill="${C.pap}" fill-opacity=".1" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14"/>`+txt('?',173,140,130,{a:'middle',cor:C.pap})):''):bota(t,{x:X,y:Y,w:364,h:202,g:[-2,1,-1,1.500,-1,2][i],t0:h[i],de:['esq','cima','dir','esq','baixo','dir'][i],dur:.3,sd:i+4},()=>peca(corta(358,196,i+12,2),[C.ros,C.ceu,C.am,C.pap,'#a9cfae',C.tom][i],quebra(x,48,336,`700 48px ${TIT}`).map((l,j,a)=>txt(l,179,(a.length>1?92:116)+j*54,48,{a:'middle',cor:i===5?C.pap:C.tin})).join('')))}).join(''))
   +poeTira(t,s.q('mesmas')-.3,m,64,640,22,-2,'cima',{cor:C.tin,tin:C.am})},
// 3. não diz também é resposta
(t,s)=>{const[o,n,a]=s.d,na=s.q('responde')-.4,es=s.q('escreva')+.35,an=s.q('pronta')-.5,lx=mist(380,560,(1-Math.cos(t*1.900))/2),ly=mist(240,450,(1-Math.cos(t*1.270))/2);
  return voo(t,[470,344,1.100],[na,640,340,1.040,.9])(O.cortica()
   +bota(t,{x:220,y:150,w:430,h:424,g:-2,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>O.folha(424,418,{sd:6,tit:o,linhas:10,y0:84,passo:31}))
   +(t<es?em(lx,ly,O.lupa(88,'','l1')):'')
   +(t>na?bota(t,{x:730,y:150,w:430,h:424,g:1.500,t0:na,de:'dir',dur:.36,sd:5},()=>peca(corta(424,418,14,2),C.pap,lista(6,i=>`<path d="M36 ${36+i*61}h38v38h-38z" fill="none" stroke="${C.tin}" stroke-width="5"/><path d="M100 ${56+i*61}h${[230,180,250,210,190,240][i]}" stroke="${i===3?C.ros:C.cin}" stroke-width="13" stroke-linecap="round"/>`))+lista(6,i=>i===3?'':certo(t,na+.35+i*.13,56,54+i*61,18,{esp:9,s:i+2}))):'')
   +(t>es?bota(t,{x:770,y:304,w:380,h:112,g:-5,t0:es,de:'perto',dur:.18,sd:7},()=>peca(corta(374,106,15,1.600),C.ver,txt(n,187,76,68,{a:'middle',cor:C.pap}))):''))
   +(t>an?poeTira(t,an,a,66,640,26,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 4. três guarda-chuvas
(t,s)=>{const L=s.d,h=[s.q('título')-.35,s.q('depósito')-.35,s.f(2)-.05],chuva=(x,w,y0,y1,n,k)=>lista(n,i=>{const q=((t*1.100+i*.37+k)%1+1)%1,X=x+(i*61+k*23)%w;return`<path d="M${n1(X-q*14)} ${n1(mist(y0,y1,q))}l-7 26" stroke="#d9eef7" stroke-width="5" stroke-linecap="round"/>`});
  return voo(t,[640,344,1.060],[h[1],640,344,1.030,1])(O.listras('#46606e','#516c7a')+`<path d="M-500 560H1800V900H-500Z" fill="#33454f"/>`
   +lista(3,i=>em(90+i*390,62+(i%2)*14,O.nuvem(1.500)))+chuva(70,1150,150,240,16,1)
   +L.map(([a,b],i)=>{const x=110+i*372,on=t>h[i];return(on&&i<2?'':'')+chuva(x+(i===0?0:10),i===2?270:280,240,i===2?440:250,i===2?9:0,i)+(i===0&&on?chuva(x-26,20,240,440,2,2)+chuva(x+300,20,240,440,2,3):i===1&&on?chuva(x-4,62,240,440,4,4)+chuva(x+244,62,240,440,4,5):on?'':chuva(x,290,240,440,9,i+6))
     +em(x+92,440,O.moedas(4))+(on&&i<2?bota(t,{x:x+(i?40:-6),y:176,w:i?230:310,h:i?250:336,t0:h[i],de:'cima',dur:.34,sd:i+4},()=>em(0,0,i?O.guarda(C.tom,'#e98a78'):O.guarda(C.fol,'#8db89a'),0,i?.740:1)):'')
     +(on?bota(t,{x:x-26,y:462,w:360,h:108,g:[-1,1,-1.500][i],t0:h[i]+.2,de:'baixo',dur:.28,sd:i+9,mudo:1},()=>peca(corta(354,102,i+15,1.700),i===2?C.ver:C.pap,txt(a,177,42,36,{a:'middle',cor:i===2?C.pap:C.tin})+txt(b,177,84,i===1?36:40,{a:'middle',cor:i===2?C.pap:C.pet}))):'')}).join(''))
   +poeTira(t,s.c+.15,'Quem garante?',64,640,22,-2,'cima',{cor:C.tin,tin:C.am})},
// 5. descascar o rendimento
(t,s)=>{const[r,L,o]=s.d,pr=s.q('bolso')-.5,h=[s.q('imposto')-.3,s.q('taxa')-.3,s.q('inflação')-.3],so=s.q('sobra')-.35,F='#4f8a96',n=h.filter(k=>t>k).length;
  return voo(t,[470,344,1.090],[pr,640,344,1.030,.9])(fundo(F,'')+O.madeira(566)
   +(t<so+.05?bota(t,{x:110,y:166,w:330,h:400,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>em(0,0,O.manga({casca:n<1,caroco:n>=1&&n<2?1:0,morde:n>2?F:0}),0,1.900)):salta(t,so,.55,[120,166],[874,176],70,()=>O.manga({casca:0,morde:F}),{z0:1.900,z:.900,fica:1,gira:-20}))
   +(t<pr+.2?'':bota(t,{x:800,y:300,w:320,h:300,t0:pr,de:'dir',dur:.36,sd:5},()=>O.bolso()))
   +L.map((x,i)=>{const w=Math.round(mede(x,`700 46px ${TIT}`)+110);return t>h[i]?salta(t,h[i],.4,[300,260],[486+(i%2)*26,176+i*106],60,()=>peca(corta(w,86,i+14,1.700),[C.tom,C.mad,C.ver][i],txt('−',30,60,56,{a:'middle',cor:C.pap})+txt(x,58,59,46,{cor:C.pap})),{z0:.4}):''}).join('')
   +(t>so+.5?bota(t,{x:822,y:392,w:280,h:84,g:-2,t0:so+.5,de:'perto',dur:.26,sd:9},()=>peca(corta(274,78,16,1.600),C.am,txt(o,137,54,44,{a:'middle'}))):''))
   +poeTira(t,s.c+.25,r,80,t>pr?640:600,28,-2,'cima',{cor:C.tin,tin:C.am})},
// 6. três truques e a pirâmide
(t,s)=>{const[L,p]=s.d,h=[s.q('risco')-.45,s.q('hoje')-.45,s.q('traga')-.3],pi=s.q('pirâmide')-1.100,cai=suave(lim((doze(t)-s.q('pirâmide')-.25)/.7));
  return voo(t,[460,344,1.090],[h[2],640,346,1.030,.9])(O.listras('#8e5a86','#9a6892')+O.madeira(572)
   +L.map((x,i)=>{const w=[380,350,440][i];return t>h[i]?bota(t,{x:90+i*26,y:118+i*150,w,h:140,g:[-3,2,-2][i],t0:h[i],de:'esq',dur:.28,sd:i+4},()=>O.balao(x,w,56,[C.am,C.pap,C.ros][i],C.tin,'esq',i+5)):t>s.c+.05+i*.12?bota(t,{x:96+i*26,y:132+i*150,w:w-40,h:96,t0:s.c+.05+i*.12,de:'perto',dur:.18,sd:i+20,mudo:i>0},()=>`<path d="${corta(w-50,92,i+30,2)}" fill="none" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14" opacity=".8"/>`):''}).join('')
   +(t>pi?em(716,212,lista(4,l=>{const k=pi+(3-l)*.2;return t>k?bota(t,{x:0,y:0,w:420,h:360,t0:k,de:'cima',dur:.26,sd:l+9,mudo:l%2},()=>em(0,0,lista(l+1,i=>{const r=((i*2+l)%3-1)*40*cai;return em(165-l*52+i*104+r*1.400,l*88+cai*(3-l)*58,recorta(`<path d="M0 92Q4 52 45 52Q86 52 90 92Z" fill="${[C.am,C.tom,C.ceu,C.fol,C.ros][(l*2+i)%5]}"/><circle cx="45" cy="29" r="25" fill="${['#b87650','#e0a980','#8a5535'][(l+i)%3]}"/>`),r)}))):''})):''))
   +(t>s.q('pirâmide')-.2?poeTira(t,s.q('pirâmide')-.2,p,72,930,40,-3,'perto',{cor:C.ver,tin:C.pap}):'')},
// 7. honesta, mas presa por dois anos (pergunta)
(t,s)=>{const[r,m]=s.d,re=s.q('resgate')-.4,do2=s.q('dois')-.3;
  return voo(t,[420,344,1.100],[do2+.2,640,344,1.030,.9])(O.cortica()
   +bota(t,{x:120,y:112,w:470,h:450,g:-1.500,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>O.folha(464,444,{sd:6,tit:'Oferta',linhas:3,y0:92,passo:34})+(t>re?bota(t,{x:24,y:216,w:420,h:190,t0:re,de:'perto',dur:.24,sd:5},()=>peca(corta(414,184,15,1.800),C.am,quebra(r,44,384,`700 44px ${TIT}`).map((l,i)=>txt(l,207,84+i*54,44,{a:'middle'})).join(''))):''))
   +(t>do2?bota(t,{x:880,y:176,w:288,h:368,t0:do2+.2,de:'dir',dur:.38,sd:7},()=>cofre(.6,1.600))+bota(t,{x:640,y:216,w:180,h:220,t0:do2+.5,de:'perto',dur:.24,sd:8},()=>txt('?',90,190,230,{a:'middle',cor:C.pap})):''))
   +(t>do2+.4?poeTira(t,do2+.4,m,56,960,40,2,'cima',{cor:C.tin,tin:C.am}):'')},
// 8. o Claude compara, você decide
(t,s)=>{const[L,v]=s.d,h=[s.q('lê')-.25,s.q('acha')-.3,s.q('faz')-.3],de=s.q('decide')-.6,ag=s.f(1)-.05;
  return voo(t,[480,344,1.090],[de,620,344,1.040,.8],[ag,660,346,1.030,.8])(O.quadriculado()
   +L.map((x,i)=>{const w=Math.round(mede(x,`700 50px ${TIT}`)+130);return t>h[i]||t>s.c+.04+i*.1?(t>h[i]?bota(t,{x:110,y:124+i*104,w,h:92,g:[-1,1,-1][i],t0:h[i],de:'esq',dur:.28,sd:i+4},()=>peca(corta(w-4,88,i+14,1.700),[C.ceu,C.ros,C.pap][i],em(10,8,O.ferramenta(['livro','lupa','trena'][i],.740))+txt(x,96,60,50))):bota(t,{x:114,y:128+i*104,w:380,h:84,t0:s.c+.04+i*.1,de:'perto',dur:.18,sd:i+20,mudo:i>0},()=>`<path d="${corta(374,80,i+30,2)}" fill="none" stroke="${C.cin}" stroke-width="5" stroke-dasharray="18 14"/>`)):''}).join('')
   +(t>de?bota(t,{x:110,y:448,w:540,h:110,g:-1.500,t0:de,de:'baixo',dur:.3,sd:8},()=>peca(corta(534,104,17,1.800),C.tin,txt(v,267,72,58,{a:'middle',cor:C.am}))):'')
   +(t>de+.1?bota(t,{x:t>ag?676:760,y:196,w:250,h:312,t0:de+.1,de:'dir',dur:.34,sd:9},()=>em(0,0,quem(t,{olha:-1,boca:1}),0,1.040)):'')
   +(t>ag?bota(t,{x:962,y:300,w:260,h:320,t0:ag+.1,de:'dir',dur:.4,sd:10},()=>em(0,0,busto('exemplo',t,0),0,.980)):''))}];
CENAS['investir-escolher-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['investir-escolher-teoria'].capa={cena:0,t:s=>s.fim-.25};}
