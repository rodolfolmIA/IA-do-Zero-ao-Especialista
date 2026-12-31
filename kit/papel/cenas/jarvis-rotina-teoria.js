// O rádio da manhã conta o dia em meio minuto. O resto fica no jornal.
{const carta=(s,cor,tin=C.tin,w=300)=>peca(corta(w,190,s.length+7,1.700),C.pap,`<path d="M0 0L${w/2} 92L${w} 0" fill="none" stroke="${C.cin}" stroke-width="6"/><path d="${corta(w-44,64,s.length+17,1.200)}" transform="translate(22 104)" fill="${cor}"/>`+txt(s,w/2,149,34,{a:'middle',cor:tin}));
CENAS['jarvis-rotina-teoria']=[
// 1. o rádio e o jornal
(t,s)=>{const[a,b]=s.d,me=s.q('meio')-.25,jo=s.f(1)-.1,le=s.q('jornal')-.4;
  return voo(t,[480,330,1.140],[jo,680,330,1.060,.8])(O.listras('#d99a5b','#e2a869')+O.madeira(540)
   +em(98,300,O.xicara(t),0,1.050)
   +bota(t,{x:210,y:250,w:420,h:290,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.radio(t,t<jo+.3?1:0),0,1.440))
   +(t<jo+.2?[0,1,2].map(i=>{const p=((doze(t)-s.c)*.55+i*.33)%1;return em(700+p*180,300-p*70+Math.sin(p*7+i)*12,`<g opacity="${n1(Math.sin(p*Math.PI)*100)/100}">`+txt('♪',0,0,70,{cor:C.tin})+'</g>')}).join(''):'')
   +(t>le?bota(t,{x:800,y:150,w:300,h:390,g:4,t0:le,de:'dir',dur:.38,sd:4},()=>em(0,0,O.jornal('Jornal'),0,1.160)):''))
   +(t>me?poeTira(t,me,a,72,430,54,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>le?poeTira(t,le+.2,b,50,930,56,2,'dir',{cor:C.tom,tin:C.pap}):'')},
// 2. meio minuto, 60 palavras
(t,s)=>{const[a,b]=s.d,me=s.q('meio')-.25,se=s.q('sessenta')-.25,pa=s.f(1)-.1,ou=s.q('outra')-.4;
  return voo(t,[430,330,1.120],[se,640,330,1.050,.8],[pa,760,330,1.090,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))+O.madeira(556)
   +bota(t,{x:110,y:240,w:260,h:290,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:3,olha:1}),0,1.180))
   +(t>me?bota(t,{x:430,y:190,w:240,h:240,t0:me,de:'cima',dur:.34,sd:4},()=>em(115,115,recorta(`<circle r="106" fill="${C.pap}"/><path d="M0 0V-92A92 92 0 0 1 0 92Z" fill="${C.am}"/><circle r="106" fill="none" stroke="${C.tin}" stroke-width="9"/>`)+`<path d="M0 0L${n1(Math.sin(lim((doze(t)-me)/Math.max(.5,pa-me))*Math.PI)*82)} ${n1(-Math.cos(lim((doze(t)-me)/Math.max(.5,pa-me))*Math.PI)*82)}" stroke="${C.ver}" stroke-width="9" stroke-linecap="round"/>`)):'')
   +(t>se&&t<pa+.3?lista(60,i=>{const k=se+.05+i*.022;return doze(t)>k?`<path d="M${n1(740+(i%10)*40)} ${238+Math.floor(i/10)*40}h${22+(i*7%10)}" stroke="${[C.tin,C.tom,C.azu][i%3]}" stroke-width="13" stroke-linecap="round" opacity="${t<pa?1:.3}"/>`:''}):'')
   +(t>pa?bota(t,{x:850,y:230,w:270,h:320,t0:pa,de:'dir',dur:.36,sd:5},()=>em(0,0,O.gente({pele:'#b87650',cabelo:'#2a1a12',tipo:'liso',roupa:C.fol,boca:0,olha:t>ou-.6?1:-1,pisca:pisca(t)}),0,1.100)):'')
   +(t>ou?bota(t,{x:930,y:84,w:200,h:130,t0:ou,de:'perto',dur:.26,sd:6},()=>recorta(`<path d="M30 96Q-6 90 10 58Q14 26 56 32Q78 2 114 20Q156 8 166 46Q200 66 172 92Q150 112 118 100Q86 118 58 100Z" fill="${C.pap}"/><circle cx="60" cy="126" r="9" fill="${C.pap}"/><circle cx="78" cy="146" r="6" fill="${C.pap}"/>`)+em(66,28,O.ferramenta('geladeira',.62))):''))
   +(t>me?poeTira(t,me+.1,a,66,550,44,-2,'cima',{cor:C.tin,tin:C.am}):'')+(t>se&&t<pa?poeTira(t,se+.1,b,58,920,120,2,'perto',{cor:C.pap,t1:pa-.05,para:'cima'}):'')},
// 3. três perguntas
(t,s)=>{const[a,L,b]=s.d,h=['hoje','Muda','Pede'].map(w=>s.q(w)-.3),nao=s.f(1)-.1,fo=s.q('fora')-.4,X=[226,640,1054];
  return voo(t,[640,330,1.030],[nao,640,344,1.040,.8])(O.painel()
   +L.map((x,i)=>t>h[i]?bota(t,{x:X[i]-190,y:170,w:380,h:250,g:[-2,1,-1.500][i],t0:h[i],de:'cima',dur:.34,sd:i+3},()=>peca(corta(372,246,i+13,1.900),[C.am,C.ceu,C.ros][i],em(136,24,O.ferramenta(['relogio','chave','campainha'][i],1.020))+txt(x,186,206,i===2?40:42,{a:'middle'}))):t>s.c+.08+i*.1?`<path d="${corta(362,238,i+43,1.500)}" transform="translate(${X[i]-185} 174)" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="16 12"/>`:'').join('')
   +(t>nao?X.map((x,i)=>{const k=nao+.05+i*.22;return doze(t)>k?bota(t,{x:x+76,y:140,w:120,h:120,t0:k,de:'perto',dur:.2,sd:i+7,mudo:i===2},()=>recorta(`<circle cx="60" cy="60" r="52" fill="${C.ver}"/>`)+`<path d="M38 38L82 82M82 38L38 82" stroke="${C.pap}" stroke-width="15" stroke-linecap="round"/>`):''}).join(''):''))
   +poeTira(t,s.c+.12,a,60,640,30,-1.500,'cima',{cor:C.tin,tin:C.am})+(t>fo?poeTira(t,fo,b,68,640,494,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 4. juntar as pontas
(t,s)=>{const[E,K,c]=s.d,en=s.q('Entrega')-.3,es=s.q('escola')-.3,se=s.f(1)-.1,ju=s.q('Juntos')-.3,px=h=>250+(h-13)*156,p=t>ju?suave(lim((doze(t)-ju)/.4)):0;
  return voo(t,[640,330,1.060],[ju,760,340,1.100,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +`<path d="M210 520H1130" stroke="${C.tin}" stroke-width="10" stroke-linecap="round"/>`+[13,14,15,16,17,18].map(h=>`<path d="M${px(h)} 506V534" stroke="${C.tin}" stroke-width="8"/>`+txt(h+'h',px(h),574,34,{a:'middle'})).join('')
   +em(110,390,O.sol(46))
   +(t>en?bota(t,{x:px(14),y:200,w:px(18)-px(14),h:120,t0:en,de:'esq',dur:.4,sd:3},()=>em(0,p*68,peca(corta(px(18)-px(14),112,13,1.900),C.am,em(18,8,O.ferramenta('caixapostal',.92))+txt(E[0],126,56,42)+txt(E[1],126,96,32,{cor:C.mae})))):`<path d="${corta(px(18)-px(14)-8,106,43,1.500)}" transform="translate(${px(14)+4} 204)" fill="none" stroke="${C.mae}" stroke-width="4" stroke-dasharray="16 12"/>`)
   +(t>es?bota(t,{x:px(17)-30,y:372,w:290,h:120,t0:es,de:'dir',dur:.36,sd:4},()=>em(0,-p*14,peca(corta(282,112,14,1.900),C.ceu,txt(K[0],22,52,42)+txt(K[1],22,94,36,{cor:C.azu})+em(182,14,O.ferramenta('campainha',.86))))):'')
   +(t>ju?`<path d="M${px(17)-24} 172V526" stroke="${C.ver}" stroke-width="9" stroke-dasharray="20 14"/>`:''))
   +(t>ju?poeTira(t,ju+.15,c,58,820,72,-2,'perto',{cor:C.ver,tin:C.pap}):t>se?poeTira(t,se,'separados: dois avisos',52,640,72,-1.500,'cima',{cor:C.pap,t1:ju-.05,para:'cima'}):'')},
// 5. menor acesso, e o e-mail estranho
(t,s)=>{const[a,b]=s.d,le=s.q('ler')-.3,me=s.q('menor')-.2,ai=s.f(1)-.1,as=s.q('assistente')-.3;
  return voo(t,[430,330,1.120],[ai,700,330,1.080,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:140,y:230,w:330,h:320,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.diario('Agenda',[['10h30 dentista'],['17h escola']],{w:310,h:310,z:36,cor:C.tom})))
   +(t>le?em(mist(520,250,suave(lim((doze(t)-le)/.7))),mist(300,390,suave(lim((doze(t)-le)/.7))),O.lupa(84,txt('ler',0,18,58,{a:'middle',cor:C.tom})),-8):'')
   +(t>me?bota(t,{x:384,y:206,w:130,h:150,t0:me+.2,de:'perto',dur:.24,sd:4},()=>em(0,0,O.tranca(0,C.am),0,1.200)):'')
   +(t>ai?bota(t,{x:640,y:176,w:480,h:330,g:3,t0:ai,de:'dir',dur:.38,sd:5},()=>peca(corta(470,320,15,2),C.pap,`<path d="M0 0L235 150L470 0" fill="none" stroke="${C.cin}" stroke-width="7"/>`+(t>as?quebra(b,48,400,`700 48px ${TIT}`).map((l,i)=>txt(l,235,214+i*56,48,{a:'middle',cor:C.ver})).join(''):''))):''))
   +(t>me?poeTira(t,me,a,66,330,40,-2,'esq',{cor:C.am}):'')},
// 6. código na tela, e o que ficou de fora
(t,s)=>{const[a,b,c]=s.d,na=s.q('tela')-.3,vi=s.q('visita')-.4,fi=s.f(1)-.1,de=s.q('deixei')-.3;
  return voo(t,[450,330,1.100],[vi,560,330,1.050,.8],[fi,760,330,1.080,.8])(O.listras('#8a5a44','#946450')+O.madeira(556)
   +bota(t,{x:120,y:158,w:300,h:400,g:-2,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.celular(`<path d="M0 0H200V390H0Z" fill="#efe6d3"/>`+(t>s.c+.4?`<path d="${corta(158,110,21,1)}" transform="translate(10 90)" fill="${C.am}"/>`+txt(a.split(' ')[0],89,130,32,{a:'middle'})+txt(a.split(' ')[1],89,180,48,{a:'middle',cor:C.ver}):'')+lista(4,i=>`<path d="M16 ${240+i*30}H${150-(i*41%60)}" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`),200,390),0,1.020))
   +(t>vi&&t<fi+.3?bota(t,{x:560,y:240,w:560,h:310,t0:vi,de:'dir',dur:.38,t1:fi-.03,para:'dir',sd:4},()=>em(0,90,O.sofa(),0,.74)+em(60,-20,O.gente({pele:'#e6b08a',cabelo:'#8d8a82',tipo:'curto',roupa:C.fol,olha:-1,boca:1,pisca:pisca(t)}),0,.8)+em(280,-20,O.gente({pele:'#6b432c',cabelo:'#1d120c',tipo:'black',roupa:C.am,olha:-1,boca:0,pisca:pisca(t+1)}),0,.8)):'')
   +(t>fi?bota(t,{x:840,y:250,w:260,h:290,t0:fi,de:'dir',dur:.36,sd:5},()=>em(0,0,O.teco(t,{modo:3,olha:-1}),0,1.180)):'')
   +(t>de?bota(t,{x:400,y:180,w:450,h:140,t0:de,de:'perto',dur:.26,sd:6},()=>O.balao(c,450,48,C.am,C.tin,'dir',5)):''))
   +(t>na?poeTira(t,na,b,50,t>fi?430:640,34,-1.500,'cima',{cor:C.tin,tin:C.pap}):'')},
// 7. as três ideias e o exemplo
(t,s)=>{const L=s.d.slice(0,3),h=[s.c+.1,s.q('três')-.25,s.q('aviso')-.3],ex=s.f(1)-.1,so=s.q('Sônia')-.4;
  return t<ex+.3?voo(t,[640,330,1.050])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+L.map((x,i)=>t>h[i]?bota(t,{x:[70,460,850][i],y:170,w:360,h:310,g:[-2,1.500,-1.500][i],t0:h[i],de:'baixo',dur:.34,t1:ex-.03,para:'esq',sd:i+3},()=>peca(corta(352,300,i+13,2),[C.pap,C.ceu,C.ros][i],em(122,34,O.ferramenta(['relogio','lupa','caixa'][i],1.180))+quebra(x,44,320,`700 44px ${TIT}`).map((l,j)=>txt(l,176,212+j*48,44,{a:'middle'})).join(''))):'').join(''))
   :voo(t,[640,330,1.040],[so,670,330,1.040,.8])(O.listras('#6d8f8c','#7a9c99')+O.madeira(556)+bota(t,{x:120,y:160,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +bota(t,{x:560,y:214,w:280,h:330,t0:so,de:'baixo',dur:.36,sd:6},()=>em(0,0,O.gente({...SONIA,boca:1,olha:1,pisca:pisca(t)}),0,1.160))
     +bota(t,{x:900,y:270,w:240,h:280,t0:so+.2,de:'dir',dur:.34,sd:7},()=>em(0,0,O.teco(t,{modo:1,olha:-1}),0,1.120)))
     +poeTira(t,so+.1,s.d[3],64,940,70,2,'perto',{cor:C.tin,tin:C.am})}];
CENAS['jarvis-rotina-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['jarvis-rotina-teoria'].capa={cena:0,t:s=>s.fim-.3};}
