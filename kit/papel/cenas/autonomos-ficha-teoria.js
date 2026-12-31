// O molde de papel vem antes da madeira: a ficha do assistente.
{const molde=(q=1)=>`<path d="M6 90Q0 30 60 12Q130-8 180 34Q214 64 262 40Q316 12 350 60Q376 104 330 140Q280 172 216 148Q160 128 112 156Q30 190 6 90Z" fill="${C.pap}" stroke="${C.tin}" stroke-width="5" stroke-dasharray="${q<1?`${Math.round(q*1100)} 1200`:'16 12'}"/>`;
CENAS['autonomos-ficha-teoria']=[
// 1. o molde
(t,s)=>{const[a,b,c]=s.d,co=s.q('corte')-.2,ma=s.q('madeira')-.3,mo=s.q('molde')-.35,q=lim((doze(t)-s.c-.4)/1.300);
  return voo(t,[640,316,1.03],[ma,640,300,1.120,.9])(O.painel()+[['serrote',120,40],['trena',1040,46],['martelo',1170,60]].map(([n,x,y],i)=>em(x,y,O.ferramenta(n,1.050),[-8,6,-4][i])).join('')+O.madeira(500)
   +bota(t,{x:230,y:300,w:820,h:210,g:-1,t0:s.c+.05,de:'baixo',dur:.4,sd:3},()=>O.tabua(820,200))
   +(t<ma+.2?bota(t,{x:250,y:236,w:640,h:60,t0:s.c+.35,de:'esq',dur:.5,t1:ma,para:'cima',sd:4},()=>recorta(`<path d="M0 0H${n1(60+q*620)}V44H0Z" fill="${C.am}"/>${lista(Math.floor((60+q*620)/34),i=>`<path d="M${12+i*34} 0v${i%5?14:24}" stroke="${C.tin}" stroke-width="4"/>`)}`)):'')
   +(t>co&&t<ma+.2?risca(t,co,.4,[[700,300],[704,380],[698,450],[702,504]],{cor:C.ver,esp:10,s:4,t1:ma}):'')
   +(t>mo?bota(t,{x:446,y:304,w:372,h:190,g:-3,t0:mo,de:'cima',dur:.4,sd:5},()=>recorta(molde(),0)):''))
   +(t<ma?poeTira(t,s.c+.2,a,68,360,60,-3,'esq',{cor:C.am})+poeTira(t,co,b,68,850,110,2,'dir',{cor:C.tom,tin:C.pap}):poeTira(t,mo+.2,c,92,640,96,-2,'perto',{cor:C.am}))},
// 2. um minuto ou a confiança
(t,s)=>{const[a,b,c,d]=s.d,pa=s.q('papel')-.5,mi=s.q('minuto')-.4,de=s.q('depois')-.3,co=s.q('confiança')-.3;
  return voo(t,[640,316,1.02],[pa,400,320,1.120,.8],[de,880,320,1.120,.8])(`${fundo(C.ceu,pontos('#fff',-60,-60,24,30,20,7))}<path d="${corta(2600,3000,73,4,60)}" transform="translate(640 -1000)" fill="${C.noi}"/>`
   +bota(t,{x:130,y:170,w:240,h:290,g:-3,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>O.folha(236,284,{linhas:6,tit:'Ficha',sd:6}))
   +(t>pa?risca(t,pa+.1,.4,[[156,300],[230,292],[330,300]],{cor:C.ver,esp:8,s:3})+bota(t,{x:250,y:296,w:240,h:250,t0:pa,de:'baixo',dur:.36,sd:4},()=>O.escreve()):'')
   +(t>mi?poeTira(t,mi,b,70,430,210,4,'perto',{cor:C.am}):'')
   +bota(t,{x:760,y:190,w:230,h:250,t0:s.c+.25,de:'dir',dur:.4,sd:5},()=>em(0,0,O.vigia(t,{alerta:t>de}),0,1.080))
   +(t>de?lista(5,i=>bota(t,{x:960+(i%3)*76,y:170+Math.floor(i/2)*92,w:110,h:80,g:(i*13)%20-10,t0:de+i*.13,de:'perto',dur:.24,sd:i+6,mudo:i%2},()=>recorta(`<path d="M0 0H104V70H0Z" fill="${C.pap}"/><path d="M0 0L52 40L104 0" stroke="${C.cin}" stroke-width="5" fill="none"/>`))):'')
   +(t>co?poeTira(t,co,d,66,930,466,-3,'perto',{cor:C.ver,tin:C.pap}):''))
   +poeTira(t,pa,a,52,270,30,-2,'esq',{cor:C.pap})+(t>de?poeTira(t,de+.15,c,52,1000,36,2,'dir',{cor:C.tom,tin:C.pap}):'')},
// 3. as cinco linhas
(t,s)=>{const[tit,N,D]=s.d,h=[1,2,3,4,5].map(i=>s.f(i)-.12),k=h.filter(x=>t>=x).length-1,e=(x,t0,d)=>x.slice(0,Math.ceil(lim((doze(t)-t0)/d)*x.length)),y=i=>112+i*82;
  return voo(t,[640,296,1],[h[0],640,290,1.040,.8],[h[2],640,300,1.060,.9],[h[4],640,306,1.050,.9])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,8))
   +bota(t,{x:220,y:24,w:840,h:540,g:-.6,t0:s.c+.05,de:'baixo',dur:.46,z:.93,sd:3},()=>peca(corta(840,532,17,2.400),C.pap,`<path d="${corta(840,86,18,1.600)}" fill="${C.pet}"/>`+txt(tit,36,60,50,{cor:C.am})
     +N.map((n,i)=>t>h[i]-.05?`<path d="${corta(230,60,i+21,1.600)}" transform="translate(30 ${y(i)-6})" fill="${k===i?C.am:C.mar}"/>`+txt(n,48,y(i)+38,42)+mao(e(D[i],h[i]+.2,.7),286,y(i)+40,44,[C.tom,C.azu,C.fol,C.mad,C.ver][i],0,'start')+`<path d="M286 ${y(i)+56}H800" stroke="${C.cin}" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>`:`<path d="M48 ${y(i)+26}H800" stroke="${C.cin}" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>`).join(''),0)+fita(420,2,-3)))},
// 4. a lista do nunca
(t,s)=>{const[a,b,c,d,o]=s.d,h=[1,2,3].map(i=>s.f(i)-.12);
  return voo(t,[640,320,1.02],[h[2],700,316,1.060,.8])(fundo(C.noi,pontos('#23505a',-60,-60,44,32,21,8))
   +bota(t,{x:90,y:170,w:260,h:290,t0:s.c+.1,de:'esq',dur:.4,sd:3},()=>em(0,0,O.vigia(t,{olha:t>h[2]?1:.4,alerta:t>h[2]&&t<h[2]+.8}),0,1.200))
   +[b,c,d].map((x,i)=>{const r=tira(x,i===2?42:62,[C.pap,C.pap,C.am][i],C.tin,i+5);return bota(t,{x:480,y:180+i*106,w:r.w,h:r.h,g:[-1.500,1,-1][i],t0:h[i],de:'dir',dur:.34,sd:i+5},r.s)+xis(t,h[i]+.2,430,180+i*106+r.h/2,26,{esp:12,s:i+3,mudo:i>0})}).join('')
   +(t>h[2]?bota(t,{x:560,y:490,w:470,h:90,g:-2,t0:h[2]+.5,de:'baixo',dur:.32,sd:9},()=>em(0,0,O.planilha([120,250],[['P-290',o]],{h:62,z:34,cab:0,pinta:(i,j)=>j===1?C.ros:0}))):''))
   +poeTira(t,s.c+.12,a,96,640,28,-2,'cima',{cor:C.ver,tin:C.pap})},
// 5. quando ele não sabe
(t,s)=>{const[a,b,c,d,e]=s.d,fa=s.f(1)-.1,da=s.q('Dado')-.2,li=s.q('lista')-.3,se=s.q('Sem')-.15,iv=s.q('inventa')-.2,ca=s.q('cala')-.2,cai=t>li?suave(lim((doze(t)-li)/.45)):0;
  return voo(t,[640,320,1.02],[li,760,330,1.080,.8],[se,640,320,1,.8])(fundo(C.mar,pontos('#e4d8bf',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 560)" fill="${C.ceu}"/>`)
   +bota(t,{x:110,y:220,w:240,h:270,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.vigia(t,{olha:t>da?.8:Math.sin(doze(t)*3)}),0,1.150))
   +(t>fa&&t<da+.2?[0,1,2].map(i=>bota(t,{x:360+i*90,y:150-i*34,w:110,h:120,g:[-12,4,14][i],t0:fa+i*.18,de:'perto',dur:.26,t1:da,para:'cima',sd:i+4,mudo:i>0},()=>txt('?',50,100,130-i*8,{a:'middle',cor:C.tom}))).join(''):'')
   +(t>da-.1?bota(t,{x:850,y:250,w:270,h:240,t0:da-.1,de:'dir',dur:.4,sd:5},()=>em(0,18,O.pasta(C.am,txt(b,120,122,50,{a:'middle'}),30),0,1.100)):'')
   +(t>da&&cai<1?em(mist(480,900,cai),mist(260,190,cai)-Math.sin(cai*3.14)*110,peca(corta(260,76,9,1.600),C.pap,txt('P-289',20,50,38)+`<path d="${corta(104,48,7,1)}" transform="translate(142 14)" fill="${C.ros}"/>`+mao('?',194,54,52,C.ver),0),mist(-3,14,cai)):'')
   +(t>iv?poeTira(t,iv,c,62,520,210,-4,'perto',{cor:C.ver,tin:C.pap})+xis(t,iv+.25,520,250,50,{esp:14,s:4}):'')+(t>ca?poeTira(t,ca,d,62,560,360,3,'perto',{cor:C.tin,tin:C.pap}):''))
   +(t>fa?poeTira(t,fa,a,60,640,34,-1.500,'esq',{cor:C.tin,tin:C.pap}):'')},
// 6. as chaves que ele não usa
(t,s)=>{const[a,b,c,d,e]=s.d,le=s.q('lê')-.2,ab=s.q('abrir')-.15,po=s.q('porta')-.25,X=[250,600,950],N=[b,c,d];
  return voo(t,[640,320,1.02],[le,430,330,1.120,.8],[ab,760,330,1.060,.8],[po,640,320,1,.8])(fundo('#e9c46a',pontos('#dfb044',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,75,3)}" transform="translate(-900 540)" fill="${C.mad}"/>`)
   +N.map((n,i)=>bota(t,{x:X[i],y:150,w:240,h:400,t0:s.c+.1+i*.14,de:'baixo',dur:.42,sd:i+3},()=>recorta(`<path d="M0 0H230V392H0Z" fill="${C.mae}"/><path d="M16 16H214V392H16Z" fill="${i===0&&t>le?C.am:[C.pet,C.azu,C.fol][i]}"/><circle cx="188" cy="210" r="11" fill="${C.pap}"/>`)+em(66,56,O.ferramenta(['prancheta','caixapostal','balanca'][i],1))+em(14,268,`<path d="${corta(204,54,i+9,1.400)}" fill="${C.pap}"/>`+txt(n,102,39,36,{a:'middle'})))+(i&&t>ab?bota(t,{x:X[i]+66,y:196,w:100,h:120,t0:ab+(i-1)*.22,de:'cima',dur:.28,sd:i+6},()=>O.tranca(0,C.ver)):'')).join('')
   +(t<ab+.4?em(mist(60,150,suave(lim((doze(t)-le)/.4))),300,O.chave(C.am),-8,1.150):em(150,300,O.chave(C.am),-8,1.150)))
   +(t<po?poeTira(t,s.c+.1,a,70,640,34,-2,'cima',{cor:C.tom,tin:C.pap}):poeTira(t,po,e,76,640,34,2,'cima',{cor:C.ver,tin:C.pap}))},
// 7. em voz alta, para quem chegou hoje
(t,s)=>{const[a,b,c]=s.d,pa=s.q('para')-.15,pe=s.q('perguntar')-.3,pr=s.q('pronto')-.45,fala=t<pe;
  return voo(t,[640,320,1.02],[pa,700,316,1.060,.9],[pr,640,320,1,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +bota(t,{x:130,y:226,w:260,h:300,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.gente({pele:'#c98a5e',cabelo:'#1d120c',tipo:'chanel',roupa:C.pet,brinco:C.am,boca:fala?Math.floor(t*6)%3:0,olha:1}),0,1.060))
   +bota(t,{x:330,y:340,w:190,h:240,g:6,t0:s.c+.2,de:'baixo',dur:.36,sd:4},()=>O.folha(180,220,{linhas:5,tit:'Ficha',sd:8}))
   +(fala?em(590,300,O.som(t,9,C.am,54)):'')
   +(t>pa?bota(t,{x:830,y:226,w:260,h:300,t0:pa,de:'dir',dur:.4,sd:5},()=>em(0,0,O.gente({pele:'#8a5535',cabelo:'#1d120c',tipo:'coque',roupa:C.am,gola:C.pet,boca:t>pe?1:0,olha:-1,pisca:pisca(t)}),0,1.060)):'')+`<path d="${corta(3000,500,77,3)}" transform="translate(-900 532)" fill="${C.pap}"/>`
   +(t>pe?certo(t,pe+.1,1090,250,56,{esp:20,s:3}):'')
   +(t>pr?bota(t,{x:440,y:236,w:400,h:210,g:-2,t0:pr,de:'perto',dur:.3,sd:7},()=>recorta(molde(),0)+txt(c,186,104,46,{a:'middle'})):''))
   +(t<pr?poeTira(t,s.c+.1,a,74,400,36,-2,'esq',{cor:C.am})+(t>pa?poeTira(t,pa+.15,b,48,900,120,2,'dir',{cor:C.pap}):''):'')}];
CENAS['autonomos-ficha-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['autonomos-ficha-teoria'].capa={cena:0,t:-.35};}
