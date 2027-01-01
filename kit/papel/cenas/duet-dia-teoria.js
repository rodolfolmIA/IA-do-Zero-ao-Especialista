// Um dia inteiro com o Duet: o sol cruza a cena, o resumo cabe no celular, o cartão tem três linhas e a vassoura leva os avisos.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 faixas=k=>[['#f6dfa6',-80],['#cfe2e8',427],['#e9b595',853]].map(([c,x],i)=>{const q=volta(lim((k-i*.12)/.4));return q>0?`<path d="M${x} ${n1(-700+700*Math.min(1,q)-60)}h${i?428:508}v720h-${i?428:508}Z" fill="${c}"/>`:''}).join('');
CENAS['duet-dia-teoria']=[
// 1. o sol cruza o dia
(t,s)=>{const L=s.d,a=s.q('arrumado')-.6,b=s.q('Como')-.3,k=t-b,u=lim((t-b-.3)/Math.max(1.200,s.fim-b-.9)),X=mist(140,1130,u),Y=380-Math.sin(u*3.140)*186;
  return voo(t,[520,344,1.080],[b,640,344,1.035,.7])(claro()+(t>b?faixas(k):'')+(t>b+.3?em(X,Y+20,O.sol(56,u>.7?C.tom:C.am)):'')+O.madeira(604)
   +em(mist(80,460,suave(lim(k/.7))),mist(244,300,suave(lim(k/.7))),bota(t,{x:0,y:0,w:280,h:350,t0:s.c+.02,de:'baixo',dur:.32,sd:4},()=>e2(O.gente({...P[1],boca:t>a?2:1}),mist(1.180,.980,suave(lim(k/.7))))))
   +em(mist(430,700,suave(lim(k/.7))),mist(150,330,suave(lim(k/.7))),bota(t,{x:0,y:0,w:300,h:400,t0:s.c+.3,de:'cima',dur:.3,sd:5},()=>{const z=mist(1,.680,suave(lim(k/.7)));return e2(peca(corta(290,390,6,2),C.pap,txt('hoje',145,70,54,{a:'middle',cor:C.tom})+[0,1,2,3].map(i=>{const g=suave(lim((t-a+.2-i*.1)/.4));return`<g transform="translate(${n1((1-g)*[30,-24,40,-30][i])} ${n1((1-g)*[10,-8,14,-20][i])}) rotate(${n1((1-g)*[14,-18,10,-12][i])} 145 ${130+i*64})"><path d="M30 ${104+i*64}H260V${150+i*64}H30Z" fill="${[C.ceu,C.am,C.ros,'#c9dcb4'][i]}"/></g>`}).join('')),z)}))
   +(t<b&&t>s.c+.2?em(770,120,bota(t,{x:0,y:0,w:200,h:200,t0:s.c+.2,t1:b-.1,para:'dir',de:'dir',dur:.3,sd:3},()=>em(100,100,O.relogio(7,86)))):'')
   +L.map((x,i)=>t>b+.5+i*Math.max(.35,(s.fim-b-1.400)/3)?poeTira(t,b+.5+i*Math.max(.35,(s.fim-b-1.400)/3),x,48,[200,640,1070][i],[90,62,90][i],[-2,1,2][i],'cima',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join(''))},
// 2. o resumo no celular
(t,s)=>{const L=s.d,h=[s.q('vence')-.4,s.q('preparar')-.6,s.q('agenda')-.4],b=s.q('tela')-.5,c=s.q('decisões')-.5;
  return voo(t,[460,344,1.080],[h[0]+.2,640,344,1.035,.9])(areia()+O.madeira(618)
   +em(96,58,bota(t,{x:0,y:0,w:310,h:530,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>O.celular(txt('quarta',28,52,42,{cor:C.tom})+[0,1,2].map(i=>t>h[i]?`<path d="M20 ${86+i*112}H258V${184+i*112}H20Z" fill="${[C.ceu,C.am,C.ros][i]}"/><path d="M110 ${122+i*112}H236M110 ${150+i*112}H${[200,214,186][i]}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="11" stroke-linecap="round"/>`+em(30,98+i*112,e2(O.ferramenta(['relogio','lapis','morsa'][i],1),.700)):`<path d="M20 ${86+i*112}H258V${184+i*112}H20Z" fill="${C.cin}" opacity=".22"/>`).join('')+(t>c?`<path d="M20 426H258V484H20Z" fill="${C.tom}"/>`+txt('2 suas',139,468,40,{a:'middle',cor:C.pap}):''),310,530,C.pap,81)))
   +h.map((x,i)=>t>x?poeTira(t,x,L[i],58,[700,760,700][i],[92,214,336][i],[-2,1.500,-1][i],'dir',{cor:[C.ceu,C.am,C.ros][i]}):'').join('')
   +(t>h[2]+.3?[0,1].map(i=>em(950+i*120-(Math.sin(t*6)>0?8:0)*(i?-1:1),300+i*10,bota(t,{x:0,y:0,w:130,h:140,g:i?8:-8,t0:h[2]+.3+i*.1,de:i?'dir':'cima',dur:.24,sd:i+3},()=>O.calendario('10h',i?C.azu:C.ver,46)))).join(''):'')
   +(t>b?risca(t,b,.6,laco(250,318,186,262,4),{cor:C.fol,esp:11}):'')+(t>c?poeTira(t,c+.1,L[3],58,760,476,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 3. três lugares, uma memória
(t,s)=>{const L=s.d,h=[s.q('tarefas')-.4,s.q('prontos')-.6,s.q('canais')-.4],m=s.q('memória')-.5,X=[60,450,840],cor=[C.ceu,C.am,'#c9dcb4'];
  return voo(t,[460,344,1.070],[h[1],640,344,1.035,.9])(rosa()+O.madeira(618)
   +(t>m?X.map((x,i)=>{const g=suave(lim((t-m-i*.1)/.5)),x0=x+185,x1=[560,640,720][i];return`<path d="M${x0} 350V${n1(350+56*Math.min(1,g*2))}${g>.5?`L${n1(mist(x0,x1,(g-.5)*2))} ${n1(mist(406,470,(g-.5)*2))}`:''}" fill="none" stroke="#7f95a0" stroke-width="30" stroke-linejoin="round"/>`}).join(''):'')
   +X.map((x,i)=>em(x,74,bota(t,{x:0,y:0,w:376,h:290,g:[-1,1,-1][i],t0:s.c+.03+i*.13,de:'cima',dur:.32,sd:i+4},()=>peca(corta(368,282,i+6,2),t>h[i]?cor[i]:C.pap,(t>h[i]?i===0?em(119,20,O.ferramenta('prancheta',1.350)):i===1?em(108,34,e2(O.pasta(C.tom,'',''),.840)):[0,1,2].map(j=>em(40+j*98,46+(j%2)*26,O.balao('#',90,40,[C.tom,C.pap,C.pet][j],[C.pap,C.tin,C.pap][j],'esq'))).join(''):txt(String(i+1),184,200,170,{a:'middle',cor:C.cin}))+(t>h[i]?txt(L[i],184,250,44,{a:'middle'}):'')))) ).join('')
   +(t>m?em(400,462,bota(t,{x:0,y:0,w:490,h:110,t0:m+.4,de:'baixo',dur:.28,sd:5},()=>peca(corta(480,100,7,2),C.tom,txt(L[3],240,66,46,{a:'middle',cor:C.pap})))):''))},
// 4. as três linhas do cartão
(t,s)=>{const L=s.d,a=s.q('cartão')-.6,p=s.q('pare')-.3,h=[s.q('ação',1)-.4,s.q('recebe')-.5,s.q('número')-.4],ac=t>s.q('apagar')-.2?'apagar':t>s.q('remarcar')-.2?'remarcar':'enviar',nu=t>s.q('desconto')-.2?'10%':t>s.q('data')-.2?'dia 15':'R$ 900',k=h.reduce((q,x)=>q+(t>x?suave(lim((t-x)/.5)):0),0);
  return voo(t,[470,344,1.080],[h[0]-.2,640,344,1.035,.9])(claro()+O.madeira(618)
   +em(80,70,bota(t,{x:0,y:0,w:580,h:520,t0:Math.max(s.c+.05,a-.6),de:'baixo',dur:.34,sd:4},()=>peca(corta(570,510,6,2),C.pap,`<path d="M0 0H570V76H0Z" fill="${C.pet}"/><circle cx="40" cy="38" r="13" fill="${C.ver}"/><circle cx="78" cy="38" r="13" fill="${C.am}"/>`+txt('posso?',285,54,46,{a:'middle',cor:C.pap})
     +[0,1,2].map(i=>`<path d="M28 ${100+i*132}H542V${216+i*132}H28Z" fill="${t>h[i]?[C.am,C.ceu,C.ros][i]:'#e7dfcc'}"/>`+(t>h[i]?txt([ac,'cliente',nu][i],150,176+i*132,62):`<path d="M150 ${158+i*132}H${[430,390,410][i]}" stroke="${C.cin}" stroke-width="22" stroke-linecap="round"/>`)+em(42,110+i*132,e2(O.ferramenta(['carimbo','envelope','balanca'][i],1),.920))).join(''))))
   +(t<p+.2?em(756,290,bota(t,{x:0,y:0,w:270,h:310,t0:s.c+.05,t1:p,para:'dir',de:'dir',dur:.32,sd:6},()=>e2(O.vigia(t,{olha:-1}),1.300))):'')+(t>p&&t<h[0]+.2?em(860,180,bota(t,{x:0,y:0,w:190,h:300,t0:p,t1:h[0],para:'dir',de:'baixo',dur:.28,sd:5},()=>e2(O.aceno('#e0a878',C.fol),1.650))):'')
   +(t>h[0]?em(600+Math.sin(t*3)*5,mist(224,mist(224,490,(k-1)/2),1),O.lupa(66,'','dt')):'')
   +h.map((x,i)=>t>x?poeTira(t,x,L[i],64,[960,990,960][i],[130,262,394][i],[-2,1.500,-1][i],'dir',{cor:[C.am,C.ceu,C.ros][i]}):'').join(''))},
// 5. a rotina
(t,s)=>{const[rf,rt,hf,oe,nf]=s.d,a=s.q('fraca')-.5,b=s.q('veja')-.3,c=s.q('forte')-.5,h=[s.q('hora')-.3,s.q('entregar')-.5,s.q('fazer')-.6],e=s.q('sempre')-.4,w=Math.sin(t*9)*4;
  return voo(t,[360,344,1.090],[c-.2,640,344,1.035,.9])(areia()+O.madeira(618)
   +em(90,196,bota(t,{x:0,y:0,w:350,h:330,t0:Math.max(s.c+.05,a-.7),de:'esq',dur:.32,sd:4},()=>`<g transform="rotate(${n1(-3+w)} 170 0)">${e2(O.bilhete(t>b?'veja meus e-mails':'...',230,200,C.am,{z:46}),1.460)}</g>`+em(160,20,O.alfinete(C.ver))))+(t>a?poeTira(t,a,rf,50,262,76,-2,'cima',{cor:C.cin,tin:C.tin}):'')
   +(t<a+.3?em(620,320,bota(t,{x:-140,y:-140,w:280,h:280,t0:s.c+.05,t1:a,para:'dir',de:'perto',dur:.3,sd:5},()=>`<g transform="translate(140 140) rotate(${n1(t*150%360)})"><path d="M0 -104A104 104 0 1 1 -90 -52" fill="none" stroke="${C.fol}" stroke-width="32" stroke-linecap="round"/><path d="M-132 -66L-50 -90L-72 -8Z" fill="${C.fol}"/></g>`)):'')+(t>a+.4&&t<c?[0,1,2].map(i=>txt('?',500+i*74,300+Math.sin(t*3+i)*22,110,{cor:[C.ver,C.cin,C.azu][i]})).join(''):'')
   +em(560,150,bota(t,{x:0,y:0,w:660,h:440,t0:c,de:'dir',dur:.34,sd:6},()=>peca(corta(650,430,8,2),C.pap,[hf,oe,nf].map((x,i)=>`<path d="M24 ${24+i*134}H626V${142+i*134}H24Z" fill="${t>h[i]?[C.ceu,'#c9dcb4',C.ver][i]:'#e7dfcc'}"/>`+(t>h[i]?em(44,34+i*134,O.ferramenta(['relogio','caixa','cadeado'][i],1))+txt(x,176,102+i*134,58,{cor:i===2?C.pap:C.tin}):'')).join(''))))+(t>c?poeTira(t,c+.2,rt,54,880,70,2,'cima',{cor:C.fol,tin:C.pap}):'')
   +(t>e?risca(t,e,.6,laco(886,500,346,76,4),{cor:C.tin,esp:11}):''))},
// 6. a vassoura
(t,s)=>{const[tu,nq]=s.d,a=s.q('tudo')-.5,b=s.q('Diga')-.3,q=suave(lim((t-b)/1.100)),vx=mist(-60,1290,q);
  return voo(t,[600,344,1.060],[b,640,344,1.035,.7])(rosa()+O.madeira(604)
   +lista(21,i=>{const x=70+(i%7)*168+((i*37)%50),y=[150,300,440][i/7|0]+((i*23)%40),t0=s.c+.05+i*.09,sai=t>b&&vx>x-30&&i!==9&&i!==11;return t>t0?em(x+(sai?(vx-x+30)*1.100:0),y+(sai?-20:0),bota(t,{x:0,y:0,w:130,h:130,g:((i*7)%5-2)*4+(t<b?Math.sin(t*16+i)*3:0),t0,de:'cima',dur:.24,sd:i%7+2,mudo:i%3},()=>e2([()=>O.sino(C.am,0),()=>O.envelope(C.ceu,1),()=>O.balao('!',120,54,C.pap,C.ver,'esq')][i%3](),i%3===1?.800:.860))):''})
   +(t>a&&t<b+.5?poeTira(t,a,tu,76,640,270,-3,'perto',{cor:C.ver,tin:C.pap,t1:b,para:'cima'}):'')
   +(t>b&&q<1?em(vx,150,`<g transform="rotate(${n1(Math.sin(t*16)*9+10)} 60 60)">${e2(O.vassoura(C.tom),1.240)}</g>`):'')+(t>b+.7?poeTira(t,b+.7,nq,60,640,92,-1.500,'cima',{cor:C.fol,tin:C.pap}):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('cartão')-.35,s.q('rotina')-.35],v=s.q('quarta-feira')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[320,300,360][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(560,424,bota(t,{x:0,y:0,w:170,h:180,g:3,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.calendario('qua',C.ver,54),1.200))):''))}];
CENAS['duet-dia-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['duet-dia-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>faixas(9)+O.madeira(604)+em(90,330,e2(O.vigia(1,{olha:1}),1.180))+em(930,300,e2(O.gente({...P[1],boca:2,olha:-1}),1)),x:()=>em(210,36,tira('Um dia inteiro',110,C.am,C.tin,4).s,-2)+em(330,168,tira('com o Duet',110,C.tom,C.pap,6).s,1.500)};}
