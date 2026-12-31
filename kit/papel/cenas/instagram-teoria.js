// Uma tábua vira mesa, banco e prateleira. Uma ideia vira cinco formatos.
{const FM=['Legenda','Carrossel','Vídeo','Story','Resposta'];
CENAS['instagram-teoria']=[
// 1. a mesma madeira, três usos
(t,s)=>{const[a,b,c,d]=s.d,me=s.q('mesa')-.45,ba=s.q('banco')-.45,pr=s.q('prateleira')-.45,ma=s.f(2)-.1,m=(a,b,t0,d=.4)=>mist(a,b,suave(lim((doze(t)-t0)/d)));
  const Y=t<me?404:t<ba?m(404,296,me):t<pr?m(296,440,ba):m(440,236,pr),g=t<me?-6*(1-lim((t-me+.4)/.4)):0,pe=t>me+.1&&t<pr?`<path d="M452 ${n1(Y+40)}V552M808 ${n1(Y+40)}V552" stroke="${C.mae}" stroke-width="26" stroke-linecap="round"/><path d="M464 ${n1(Y+72)}H796" stroke="${C.mae}" stroke-width="14"/>`:'';
  return voo(t,[640,350,1.120],[me,640,330,1.060,.8],[pr,640,320,1.080,.8],[ma,640,325,1.020,.9])(O.painel()+O.madeira(552)+recorta(pe)
   +(t>pr+.25?recorta([470,786].map(x=>`<path d="M${x} ${n1(Y+36)}V${n1(Y+126)}M${x} ${n1(Y+118)}L${x+54} ${n1(Y+44)}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round" fill="none"/>`).join('')):'')
   +(t>s.c+.05?bota(t,{x:400,y:0,w:460,h:44,t0:s.c+.05,de:'cima',dur:.4,sd:3},()=>em(0,Y,O.tabua(460,44,4),g)):'')
   +(t>me+.4&&t<ba?bota(t,{x:560,y:226,w:130,h:80,t0:me+.4,de:'cima',dur:.24,t1:ba-.05,para:'cima',sd:4},()=>em(0,0,O.xicara(),0,.9)):'')
   +(t>pr+.5?bota(t,{x:478,y:Y-136,w:90,h:140,t0:pr+.5,de:'cima',dur:.24,sd:5},()=>em(0,0,O.vaso(t),0,.5))+bota(t,{x:640,y:Y-74,w:120,h:80,t0:pr+.7,de:'cima',dur:.24,sd:6},()=>em(0,0,O.redondo(1),0,.7)):''))
   +[[a,me,ba],[b,ba,pr],[c,pr,ma]].map(([x,t0,t1],i)=>t>t0&&t<t1+.3?poeTira(t,t0+.2,x,76,[640,640,640][i],36,[-2,2,-2][i],['esq','dir','cima'][i],{cor:[C.am,C.ros,C.ceu][i],t1:t1-.05,para:'cima'}):'').join('')
   +(t>ma?poeTira(t,ma+.1,d,70,640,40,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 2. a mesma ideia, cinco formatos
(t,s)=>{const[a,L]=s.d,h=['legenda','carrossel','vídeo','story','resposta'].map(w=>s.q(w)-.25),mu=s.f(1)-.1,X=i=>86+i*226;
  return voo(t,[640,300,1.120],[mu,640,335,1.020,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +em(mist(400,470,suave(lim((doze(t)-mu)/.5))),mist(250,54,suave(lim((doze(t)-mu)/.5))),bota(t,{x:0,y:0,w:460,h:80,g:-1.500,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.tabua(460,80,4))+txt(a,230,58,58,{a:'middle',cor:C.pap})),0,mist(1,.74,suave(lim((doze(t)-mu)/.5))))
   +L.map((x,i)=>t>h[i]?bota(t,{x:X(i),y:168+(i%2)*14,w:204,h:280,g:[-2,1.500,-1,2,-1.500][i],t0:h[i],de:'cima',dur:.32,sd:i+4},()=>O.formato(i,'',{t})):t>mu+.1+i*.06?`<path d="${corta(196,266,i+51,1.300)}" transform="translate(${X(i)+2} ${170+(i%2)*14})" fill="#e8ab00" stroke="${C.pap}" stroke-width="4" stroke-dasharray="14 11"/>`:'').join('')
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i]+.08,x,38,X(i)+100,474+(i%2)*12,[1,-1,1.500,-1,1][i],'baixo',{cor:C.tin,tin:C.am}):'').join(''))},
// 3. para que serve
(t,s)=>{const[a,L,b]=s.d,h=[s.q('Vender')-.2,s.q('ensinar')-.25,s.q('aproximar')-.25],es=s.q('Escolha')-.15,te=s.q('tenta')-.3,X=[250,640,1030],cor=[C.ver,C.azu,C.fol];
  return voo(t,[640,300,1.140],[h[0],640,325,1.030,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +X.map((x,i)=>t>s.c+.1+i*.1?`<g opacity="${t>es&&i!==1?.35:1}">`+bota(t,{x:x-120,y:216,w:240,h:240,t0:s.c+.1+i*.1,de:'perto',dur:.3,sd:i+3,mudo:i>0},()=>em(120,120,O.alvo(118,t>h[i]?cor[i]:C.cin)))+'</g>':'').join('')
   +(t>es?bota(t,{x:640,y:200,w:130,h:140,t0:es+.1,de:'dir',dur:.2,sd:6},()=>em(0,136,O.dardo(C.am),0,1.250)):'')
   +(t>te?[0,2].map((k,i)=>{const q=lim((doze(t)-te-.1-i*.2)/.5);return q>0?em(X[k]+40,mist(330,520,q*q),O.dardo(C.cin),q*150,1):''}).join(''):''))
   +(t<h[0]?poeTira(t,s.c+.3,a,110,640,36,-2,'perto',{cor:C.tom,tin:C.pap,t1:h[0]-.05,para:'cima'}):'')+L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,X[i],474,[-1.500,1,-1][i],'baixo',{cor:t>es&&i!==1?C.cin:C.tin,tin:t>es&&i!==1?C.tin:C.am}):'').join('')
   +(t>es?poeTira(t,es,b,80,640,48,-2,'cima',{cor:C.am}):'')},
// 4. a ficha da marca
(t,s)=>{const[a,L,b]=s.d,h=[s.q('produto')-.25,s.q('preço')-.25,s.q('horário')-.25,s.q('comprar')-.4,s.q('dizer')-.45],sa=s.f(1)-.1;
  return voo(t,[430,330,1.080],[sa,640,330,1.020,.9])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +bota(t,{x:130,y:120,w:400,h:480,g:-1.500,t0:s.c+.08,de:'esq',dur:.42,sd:4},()=>em(0,0,O.diario(a,[],{w:360,h:430,cor:C.mae}),0,1.120)+L.map((x,i)=>t>h[i]?`<path d="${corta(312,58,i+61,1.100)}" transform="translate(56 ${100+i*70})" fill="${i===2?C.am:'#efe6d3'}"/>`+txt(x,74,140+i*70,34,{f:'l'})+`<path d="M340 ${128+i*70}l9 11 17-22" stroke="${C.fol}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:'').join(''))
   +(t>sa?FM.map((x,i)=>salta(t,sa+.1+i*.16,.5,[420,300],[620+(i%3)*196+(i>2?96:0),118+(i>2?226:0)],70,O.formato(i,b,{t}),{gira:-18,g:[-2,2,-1,1.500,-2][i],fica:1,som:1,z0:.3,z:.78})).join(''):''))},
// 5. a foto de verdade
(t,s)=>{const[a,b]=s.d,pa=s.q('pão')-.3,fo=s.q('forno')-.3,co=s.q('convence')-.25,pe=s.q('perfeita')-.4;
  return voo(t,[430,330,1.100],[pe,690,330,1.040,.8],[s.fim-1.400,640,330,1.020,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))+O.madeira(556)
   +bota(t,{x:90,y:150,w:330,h:410,g:-3,t0:s.c+.08,de:'esq',dur:.4,sd:3},()=>em(0,0,O.foto(em(-26,-10,O.forno(t,t>fo?1:.4),0,.7)+(t>pa?bota(t,{x:44,y:104,w:140,h:100,t0:pa,de:'baixo',dur:.3,sd:4},()=>O.redondo(1)):''),t>pa?'saiu agora':'',21),0,1.240))
   +(t>pe?`<g opacity="${t>s.fim-1.200?.55:1}">`+bota(t,{x:760,y:150,w:330,h:410,g:3,t0:pe,de:'dir',dur:.4,sd:5},()=>em(0,0,O.foto(`<path d="M0 0H226V206H0Z" fill="${C.ceu}"/>`+em(38,66,O.redondo(0),0,1)+O.brilho(t,[[34,44,22],[196,60,26],[186,170,18]]),'',22),0,1.240))+'</g>':'')
   +(t>co?risca(t,co,.6,laco(253,330,200,226,3,1.150),{cor:C.am,esp:12,s:3}):''))
   +poeTira(t,s.q('verdade')-.3,a,72,300,34,-2,'cima',{cor:C.am})+(t>pe?poeTira(t,pe+.1,b,48,930,56,2,'cima',{cor:C.tin,tin:C.pap}):'')},
// 6. três cuidados
(t,s)=>{const[a,L]=s.d,h=[s.q('aparece')-.35,s.q('Publicidade')-.2,s.q('cena')-.25],X=[56,444,832],D=[()=>`<clipPath id="pd"><path d="M20 20H330V206H20Z"/></clipPath><path d="M20 20H330V206H20Z" fill="${C.ceu}"/><g clip-path="url(#pd)">${em(66,22,O.gente({...PADARIA.padeiro,boca:1,pisca:pisca(t)}),0,.86)}</g><path d="M190 236H330" stroke="${C.cin}" stroke-width="4"/>`+risca(t,h[0]+.5,.6,[[196,232],[214,204],[226,236],[246,210],[262,234],[290,214],[322,228]],{cor:C.azu,esp:6,s:4,mudo:1})+txt('autorizo',24,236,34,{f:'l',cor:'#75726c'}),
     ()=>`<path d="${corta(312,58,62,1.100)}" transform="translate(20 22)" fill="${C.am}"/>`+txt('Publicidade',40,64,42)+lista(4,i=>`<path d="M24 ${112+i*32}H${310-(i*47%80)}" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`),
     ()=>`<clipPath id="ia"><path d="M20 20H330V236H20Z"/></clipPath><g clip-path="url(#ia)"><path d="M0 0H360V260H0Z" fill="${C.ceu}"/>${em(268,74,O.sol(46),0,.62)}<path d="M0 236L110 96L190 190L250 120L360 236Z" fill="${C.fol}"/><path d="M0 200Q170 170 360 214V260H0Z" fill="${C.pet}"/></g>`+em(26,176,peca(corta(204,50,63,1.100),C.tin,txt('feita com IA',102,35,31,{a:'middle',cor:C.am}),0))];
  return voo(t,[340,330,1.080],[h[1],640,330,1.060,.7],[h[2],820,330,1.060,.7],[s.fim-1.100,640,330,1,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +L.map((x,i)=>t>h[i]?bota(t,{x:X[i],y:140,w:356,h:380,g:[-1.500,1.200,-1.200][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.36,sd:i+4},()=>peca(corta(352,376,i+14,1.900),C.pap,D[i]()+quebra(x,34,320,`700 34px ${TIT}`).map((l,k,A)=>txt(l,176,(A.length>1?290:308)+k*42,34,{a:'middle'})).join(''))):t>s.c+.1+i*.1?`<path d="${corta(340,364,i+44,1.500)}" transform="translate(${X[i]+6} 146)" fill="#285f6a" stroke="${C.pap}" stroke-opacity=".6" stroke-width="4" stroke-dasharray="16 12"/>`:'').join(''))
   +poeTira(t,s.c+.12,a,64,640,24,-1.500,'esq',{cor:C.am})},
// 7. uma ideia, uma ficha, cinco formatos
(t,s)=>{const[a,b,c,d]=s.d,h=[s.c+.05,s.q('ficha')-.4,s.q('cinco')-.25],ex=s.f(1)-.1,se=s.q('sessenta')-.25,qu=s.q('quinta')-.3;
  return t<ex+.3?voo(t,[640,330,1.040])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+O.madeira(556)
     +bota(t,{x:80,y:400,w:300,h:60,g:-2,t0:h[0],de:'esq',dur:.34,t1:ex-.03,para:'esq',sd:3},()=>O.tabua(300,60,4))
     +(t>h[1]?bota(t,{x:450,y:240,w:240,h:290,g:-2,t0:h[1],de:'baixo',dur:.34,t1:ex-.03,para:'baixo',sd:4},()=>em(0,0,O.diario('Ficha',[['produto'],['preço'],['horário']],{w:300,h:360,cor:C.mae,z:44}),0,.8)):'')
     +(t>h[2]?FM.map((x,i)=>bota(t,{x:770+i*74,y:270+(i%2)*20,w:140,h:190,g:-8+i*4,t0:h[2]+i*.09,de:'dir',dur:.28,t1:ex-.03,para:'dir',sd:i+5,mudo:i%2},()=>em(0,0,O.formato(i,'',{t}),0,.68))).join(''):''))
     +poeTira(t,h[0]+.05,a,62,230,130,-2,'cima',{cor:C.tin,tin:C.am,t1:ex-.05,para:'cima'})+(t>h[1]?poeTira(t,h[1]+.05,b,62,570,130,1.500,'cima',{cor:C.tin,tin:C.am,t1:ex-.05,para:'cima'}):'')+(t>h[2]?poeTira(t,h[2]+.05,c,62,990,130,-1.500,'cima',{cor:C.tin,tin:C.am,t1:ex-.05,para:'cima'}):'')
   :voo(t,[640,330,1.040],[qu,700,330,1.060,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+bota(t,{x:110,y:170,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +(t>se?lista(60,i=>{const k=se+i*.018;return doze(t)>k?em(470+(i%10)*46,230+Math.floor(i/10)*42,O.redondo(i%2),0,.29):''}):'')
     +(t>qu?bota(t,{x:990,y:250,w:170,h:190,g:4,t0:qu,de:'cima',dur:.3,sd:7},()=>em(0,0,O.calendario('qui',C.tom,56),0,1.260)):''))
     +(t>se?poeTira(t,se+.1,d,84,700,84,-2,'perto',{cor:C.am}):'')}];
CENAS['instagram-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['instagram-teoria'].capa={cena:1,t:s=>s.fim-.3};}
