// O frete olha o peso da balança e o peso do espaço. E o atraso, que ninguém anota, também tem preço.
CENAS['logistica-frete-teoria']=[
// 1. o cimento ganha na balança, o isopor ganha no caminhão
(t,s)=>{const[a,b,c]=s.d,ci=s.q('cimento')-.3,is=s.q('isopor')-.35,ba=s.f(1)-.05,ga=s.q('ganha')-.25,ca=s.f(2)-.15,q=suave(lim((doze(t)-ca-.1)/.6)),p=t<ga?Math.sin(doze(t)*3)*.1:-1*suave(lim((doze(t)-ga)/.35))+(t<ga+.9?Math.sin((t-ga)*14)*.12*(1-(t-ga)/.9):0),cx=s.q('lugar')-.3;
  return voo(t,[640,320,1.040],[ga,600,330,1.120,.7],[ca,640,320,1,.6])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +(t<ca+.35?bota(t,{x:300,y:140,w:680,h:420,t0:s.c+.05,de:'baixo',dur:.4,t1:ca-.03,para:'baixo',sd:3},()=>em(20,36,O.balanca(p,t>ci?em(-66,-156,O.cimento(),0,.62):'',t>is?em(-94,-150,O.isopor(300,240),0,.62):''),0,1.120)):'')
   +(t>=ca?O.pista(536,2600,q*700,-700)+em(mist(-900,180,q),160,O.caminhao(q*900,em(mist(-760,344,suave(lim((doze(t)-ca-.6)/.4))),88,O.cimento(),0,.33)+em(mist(-900,8,suave(lim((doze(t)-ca-.95)/.4))),-2,O.isopor(320,170))),0,1.420):''))
   +(t>ci&&t<ca?poeTira(t,ci+.1,a,60,300,40,-2,'esq',{cor:C.tom,tin:C.pap,t1:ca-.05,para:'cima'}):'')+(t>is&&t<ca?poeTira(t,is+.1,b,60,980,40,2,'dir',{cor:C.pap,t1:ca-.05,para:'cima'}):'')+(t>cx-.9?poeTira(t,cx-.8,c,66,640,28,-1.500,'perto',{cor:C.tin,tin:C.pap}):'')},
// 2. dois pesos, e vale o maior
(t,s)=>{const[a,b,c,d]=s.d,ba=s.q('balança')-.35,es=s.q('espaço')-.4,ma=s.q('maior')-.45,q=suave(lim((doze(t)-ma)/.5)),X=mist(640,430,q),n=Math.min(1,Math.max(0,(doze(t)-ba)/.7));
  return fundo(C.pet,pontos('#285f6a',-60,-60,30,32,21,8))+`<path d="${corta(2600,2400,76,4,60)}" transform="translate(${n1(X)} -700)" fill="${C.tom}"/>`
   +(t>s.c+.2?em(mist(320,215,q),330+620*(1-suave(lim((doze(t)-s.c-.2)/.4))),em(-140,60,peca('M20 0H260L280 150H0Z',C.cin,`<circle cx="140" cy="78" r="58" fill="${C.pap}" stroke="${C.tin}" stroke-width="6"/><path d="M140 78L${n1(140+Math.sin((n*70-60)/57.3)*42)} ${n1(78-Math.cos((n*70-60)/57.3)*42)}" stroke="${C.ver}" stroke-width="8" stroke-linecap="round"/>`))+em(-154,40,peca(corta(308,24,5,1.200),'#8d8a82'))+em(-84,-116,O.caixa('',C.mad),0,1.120),0,mist(1,.66,q)):'')
   +(t>es?em(mist(960,850,q),mist(330,322,q),recorta(`<path d="M-120-90L-60-150H150L90-90Z" fill="#fff"/><path d="M90-90L150-150V60L90 120Z" fill="#d6e2e4"/><path d="M-120-90H90V120H-120Z" fill="#f4f8f8"/>`)+[[[-120,152],[90,152]],[[120,132],[178,74]],[[-154,-90],[-154,120]]].map(([p,r],i)=>risca(t,es+.35+i*.18,.25,[p,r],{cor:C.am,esp:12,s:i+3,mudo:i>0})).join(''),0,mist(1,1.420,q)):'')
   +(t>ba?poeTira(t,ba+.05,a,q>.5?38:50,mist(320,215,q),q>.5?70:64,-2,'esq',{cor:C.pap}):'')+(t>es&&q<.5?poeTira(t,es+.05,b,50,960,64,2,'dir',{cor:C.am}):'')
   +(t>ma?poeTira(t,ma+.15,c,92,850,20,-2,'perto',{cor:C.am})+poeTira(t,ma+.7,d,58,1060,500,2,'dir',{cor:C.tin,tin:C.pap}):'')},
// 3. a cotação que não acaba na primeira linha
(t,s)=>{const[a,L,b]=s.d,h=[s.q('quilo')-.5,s.q('parte')-.2,s.q('fixa')-.4,s.q('agendar')-.15,s.q('voltar')-.15],n=h.filter(x=>t>x).length,H=130+h.reduce((m,x,i)=>m+94*suave(lim((doze(t)-x)/.3)),0),so=s.q('só')-.25;
  return voo(t,[640,250,1.120],[h[1],640,300,1.060,.8],[h[3],640,330,1,.8])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +em(350,40,peca(corta(580,Math.round(H/6)*6+8,9,2),C.pap,txt(a,34,66,52)+`<path d="M34 86H546" stroke="${C.tin}" stroke-width="5"/>`+L.map((x,i)=>t>h[i]+.12?`<path d="${corta(520,76,i+21,1.500)}" transform="translate(30 ${106+i*94})" fill="${[C.am,C.mar,C.ceu,C.ros,C.tom][i]}"/>`+txt(x,54,158+i*94,46,{cor:i===4?C.pap:C.tin})+em(498,144+i*94,recorta(`<circle r="25" fill="#d79f00"/><circle r="18" fill="${C.am}"/>`,0)+txt('$',0,10,28,{a:'middle'})):'').join('')))
   +em(330,20,peca(corta(620,44,31,1.600),C.tin)))
   +(t>so&&t<h[1]+.2?poeTira(t,so,b,54,640,352,-2,'perto',{cor:C.tin,tin:C.pap,t1:h[1]-.05,para:'baixo'}):'')},
// 4. o que fica embaixo da água
(t,s)=>{const[a,b,L]=s.d,cu=s.q('custo')-.3,h=[s.q('segunda')-.2,s.q('desconto')-.2,s.q('tempo')-.2],b1=Math.sin(doze(t)*1.500)*5;
  return voo(t,[640,220,1.160],[cu-.3,640,420,1,1.100])(fundo(C.ceu,pontos('#8fbfc7',-60,-160,44,14,20,7))
   +em(980,30,O.sol(44))+em(0,b1,recorta(`<path d="M470 300L560 150L640 96L716 178L770 160L830 300Z" fill="${C.pap}"/><path d="M640 96L668 200L640 300H716L716 178Z" fill="#dfe8ea"/>`))
   +`<path d="M-700 300Q-500 ${n1(290+b1)}-300 300T100 300T500 300T900 300T1300 300T1700 300T2100 300V1400H-700Z" fill="${C.azu}" opacity=".94"/>`
   +em(0,b1,recorta(`<path d="M400 306L880 306L960 420L900 600L760 730L640 780L500 720L380 590L330 430Z" fill="#7fb4c4"/><path d="M640 306L700 520L640 780L760 730L900 600L960 420L880 306Z" fill="#6aa2b4"/>`))
   +L.map((x,i)=>t>h[i]?bota(t,{x:400,y:404+i*92,w:480,h:80,g:[-1.500,1,-1][i],t0:h[i],de:['esq','dir','esq'][i],dur:.34,sd:i+3},()=>{const r=tira(x,52,[C.am,C.pap,C.ros][i],C.tin,i+4);return em(240-r.w/2,0,r.s)}):'').join(''))
   +(t<cu?poeTira(t,s.c+.15,a,58,640,20,-1.500,'cima',{cor:C.tin,tin:C.pap,t1:cu-.1,para:'cima'}):poeTira(t,cu+.35,b,74,640,24,-2,'perto',{cor:C.tom,tin:C.pap}))},
// 5. três viagens, ou uma volta só
(t,s)=>{const[a,b,c]=s.d,me=s.q('mesmo')-.35,di=s.q('dias')-.45,pg=s.q('pagam')-.1,ju=s.q('Juntas')-.2,P=[[800,170],[1000,290],[840,430]],O0=[190,330],cor=[C.ver,C.tin,C.azu],ida=(p,i)=>[[O0[0]+66,O0[1]],[430,O0[1]-60+i*70],[640,p[1]+(i-1)*14],[p[0]-34,p[1]-6]],vol=[[256,330],[470,250],[700,190],[800,170],[940,200],[1000,290],[950,380],[840,430],[620,440],[420,400],[256,350]],at=(l,q)=>{const k=Math.min(l.length-1.001,Math.max(0,q)*(l.length-1)),i=Math.floor(k);return[mist(l[i][0],l[i+1][0],k-i),mist(l[i][1],l[i+1][1],k-i)]};
  return voo(t,[560,320,1.040],[me,820,320,1.140,.9],[di,620,325,1,.8])(fundo('#dfe6cf',lista(9,i=>`<path d="M${-300+i*210} -300V1200" stroke="#fff" stroke-width="26"/>`)+lista(6,i=>`<path d="M-600 ${-60+i*150}H2200" stroke="#fff" stroke-width="26"/>`)+lista(28,i=>{const x=-280+(i%7)*210,y=-30+Math.floor(i/7)*150;return(i*7)%5?`<path d="${corta(128,80,i+3,1.600)}" transform="translate(${x+44} ${y+10})" fill="${['#c9d6ae','#d8cfae','#c4d2c9'][i%3]}"/>`:''}))
   +`<path d="${roda(210,7,7,30)}" transform="translate(900 300)" fill="${C.am}" opacity="${t>me?.42:0}"/>`
   +em(O0[0]-90,O0[1]-90,recorta(`<path d="M0 60L90 10L180 60V170H0Z" fill="${C.pet}"/><path d="M36 90H144V170H36Z" fill="${C.noi}"/>`))
   +(t>di&&t<ju+.2?P.map((p,i)=>risca(t,di+.1+i*.55,.4,ida(p,i),{cor:cor[i],esp:11,s:i+3,t1:ju})+(t<di+.6+i*.55&&t>di+.1+i*.55?em(...at(ida(p,i),(doze(t)-di-.1-i*.55)/.45).map((v,k)=>v-[60,40][k]),O.caminhao(t*400),0,.19):'')).join(''):'')
   +(t>ju?risca(t,ju+.1,1.300,vol,{cor:C.ver,esp:13,s:6})+em(...at(vol,(doze(t)-ju-.1)/1.350).map((v,k)=>v-[64,44][k]),O.caminhao(t*400),0,.2):'')
   +P.map((p,i)=>bota(t,{x:p[0]-34,y:p[1]-108,w:68,h:108,t0:s.c+.2+i*.12,de:'cima',dur:.32,sd:i+3,mudo:i>0},()=>em(34,108,O.alfinete(C.tom)))).join(''))
   +(t<di?(t>me?poeTira(t,me+.1,a,66,420,34,-2,'esq',{cor:C.tin,tin:C.pap,t1:di-.05,para:'cima'}):''):t<ju?poeTira(t,di,b,62,400,34,-2,'esq',{cor:C.pap,t1:ju-.05,para:'cima'})+(t>pg?lista(3,i=>bota(t,{x:90+i*110,y:470,w:120,h:70,t0:pg+i*.12,de:'cima',dur:.26,t1:ju-.05,para:'baixo',sd:i+5},()=>em(0,50,O.moedas(2),0,.8))):''):poeTira(t,ju+.05,c,70,400,34,-2,'perto',{cor:C.fol,tin:C.pap})+bota(t,{x:90,y:470,w:120,h:70,t0:ju+1.200,de:'cima',dur:.26,sd:5},()=>em(0,50,O.moedas(2),0,.8)))},
// 6. dez de teste, e a página oficial
(t,s)=>{const[a,b,c]=s.d,de=s.q('dez')-.25,fe=s.f(1)-.15,re=s.q('regras')-.25,an=s.q('ANTT')-.25,n=Math.max(0,Math.floor((doze(t)-de)/.13));
  return voo(t,[640,330,1.060],[de,640,340,1.020,.8],[fe,680,330,1.030,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +(t<fe+.35?O.pista(540,2600,suave(lim((doze(t)-s.c)/.7))*500,-700)+em(mist(-640,mist(300,240,suave(lim((doze(t)-de)/.4))),suave(lim((doze(t)-s.c)/.7)))+(t>fe-.05?(t-fe+.05)*2600:0),236,O.caminhao((t-s.c)*60,lista(10,i=>n>i?em(18+(i%5)*78,8+Math.floor(i/5)*84,O.caixa('',i%2?'#8a5535':C.mad),0,.5):''),C.ceu),0,1.120):'')
   +(t>fe?bota(t,{x:150,y:120,w:860,h:440,t0:fe,de:'baixo',dur:.4,sd:6},()=>O.janela(860,430,{end:'www.gov.br/antt',barra:C.azu,sd:34},txt('ANTT',36,82,72,{cor:C.azu})+[0,1,2,3].map(i=>`<path d="${corta(790,56,i+41,1.200)}" transform="translate(34 ${112+i*66})" fill="${t>re+.2+i*.16?C.am:'#ece5d5'}"/><path d="M62 ${140+i*66}H${[560,640,480,600][i]}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="13" stroke-linecap="round"/>`).join('')))+em(mist(1100,820,suave(lim((doze(t)-re)/.5))),mist(560,330+((doze(t)-re)*60)%180,suave(lim((doze(t)-re)/.5))),O.lupa(80,'<circle r="80" fill="#fff" opacity=".2"/>')):''))
   +(t<de?poeTira(t,s.c+.15,a,72,640,40,-2,'esq',{cor:C.tom,tin:C.pap,t1:de-.05,para:'cima'}):t<fe?poeTira(t,de,b,72,640,40,-1.500,'perto',{cor:C.tin,tin:C.pap,t1:fe-.05,para:'cima'}):poeTira(t,re,c,60,620,28,-1.500,'esq',{cor:C.tom,tin:C.pap}))},
// 7. a etiqueta e o mês inteiro
(t,s)=>{const[a,b,c]=s.d,ne=s.q('não')-.15,ex=s.f(1)-.15,tr=s.q('troca')-.2,q=suave(lim((doze(t)-tr-.15)/.55)),bal=Math.sin(doze(t)*2.400)*4;
  return t<ex+.3?voo(t,[640,320,1.040],[ne,760,320,1.080,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
    +bota(t,{x:110,y:150,w:520,h:400,g:-1.500,t0:s.c+.05,de:'esq',dur:.4,t1:ex-.03,para:'esq',sd:4},()=>peca(corta(520,390,9,2),C.pap,`<path d="${corta(520,80,19,1.500)}" fill="${C.tom}"/>`+lista(28,i=>`<path d="${corta(56,50,i+3,.9)}" transform="translate(${34+(i%7)*66} ${104+Math.floor(i/7)*66})" fill="${t>s.c+.5+i*.05?C.am:'#ece5d5'}"/>`)))
    +(t>ne-.5?bota(t,{x:800,y:210,w:320,h:200,g:bal,t0:ne-.45,de:'cima',dur:.38,t1:ex-.03,para:'dir',sd:5},()=>`<path d="M36 80Q60-40 130-260" stroke="${C.tin}" stroke-width="6" fill="none"/>`+em(0,0,O.etiqueta('kg',C.am,54),0,1.600))+(t>ne+.1?xis(t,ne+.15,970,290,90,{esp:24,s:4,t1:ex-.05}):''):''))
    +poeTira(t,s.c+.1,a,58,420,30,-1.500,'esq',{cor:C.am,t1:ex-.05,para:'cima'})+(t>ne?poeTira(t,ne+.05,b,54,960,470,2,'baixo',{cor:C.tin,tin:C.pap,t1:ex-.05,para:'baixo'}):'')
   :voo(t,[640,330,1.040],[tr,560,340,1.080,.7])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
    +em(120,400,peca(corta(250,150,7,1.800),C.pap,txt('2º',125,100,76,{a:'middle'})))+em(390,320,peca(corta(250,230,8,1.800),C.am,txt('1º',125,130,92,{a:'middle'})))
    +em(mist(400,130,q),mist(222,302,q)-Math.sin(q*3.14)*70,O.caminhao(0,'',C.pap),0,.36)+em(mist(130,400,q),mist(302,222,q)-Math.sin(q*3.14)*150,O.caminhao(0,'',C.fol),0,.36)
    +bota(t,{x:840,y:170,w:290,h:290,g:2,t0:ex+.15,de:'dir',dur:.4,sd:7},()=>em(145,145,retrato('exemplo',0,pisca(t)),0,2.100)))
    +(t>tr?poeTira(t,tr,c,54,470,40,-1.500,'esq',{cor:C.tin,tin:C.pap}):'')}];
CENAS['logistica-frete-teoria'].vira={1:'dir',2:'baixo',3:'baixo',4:'dir',5:'esq',6:'dir'};
CENAS['logistica-frete-teoria'].capa={cena:0,t:s=>s.q('ganha')+.5,x:()=>{const r=tira('Qual paga mais frete?',84,C.tin,C.am,9);return em(640-r.w/2,560,r.s,-1.500)}};
