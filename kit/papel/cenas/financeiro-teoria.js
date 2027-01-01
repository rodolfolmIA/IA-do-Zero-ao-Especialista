// Vendeu muito e falta dinheiro na sexta: lucro e caixa, o nível da água, a semana que passou raspando e a conciliação.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu}],
 tq=(t,w,h,n,cor='#4a98a7')=>{const y=h-14-Math.max(0,n)*(h-40),p=(w-24)/8;return (n>.01?`<path d="M12 ${n1(y)}${lista(8,i=>`Q${n1(12+(i+.5)*p)} ${n1(y+(i%2?-7:7)*Math.cos(t*4))} ${n1(12+(i+1)*p)} ${n1(y)}`)}V${h-10}H12Z" fill="${cor}"/>`:'')+recorta(`<path d="M0 0H14V${h-14}H${w-14}V0H${w}V${h}H0Z" fill="#5b6d76"/>`)},
 gota=(t,x,y,q=5)=>lista(q,i=>{const k=(t*1.800+i/q)%1;return`<circle cx="${x+(i%2?7:-7)}" cy="${n1(y+k*120)}" r="8" fill="#4a98a7"/>`});
CENAS['financeiro-teoria']=[
// 1. vendeu bem, e na sexta
(t,s)=>{const[vb,sd]=s.d,a=s.q('muito')-.5,b=s.q('sexta')-.6,c=s.q('falta')-.4,d=s.q('equipe')-.5,e=s.q('pode')-.4,H=[90,150,210,290,370];
  return voo(t,[420,344,1.090],[b,640,344,1.040,.9])(areia()+O.madeira(604)
   +H.map((h,i)=>{const k=volta(lim((t-s.c-.08-i*.13)/.4));return em(70+i*92,604-h*k,recorta(`<path d="M0 0H76V${n1(Math.max(2,h*k))}H0Z" fill="${[C.ceu,C.am,C.fol,C.tom,C.fol][i]}"/>`))}).join('')+risca(t,s.c+.7,.6,[[80,480],[250,390],[360,330],[500,196]],{cor:C.ver,esp:11})
   +(t>a?poeTira(t,a,vb,66,290,130,-3,'perto',{cor:C.am}):'')
   +(t>b?em(620,90,bota(t,{x:0,y:0,w:160,h:170,g:4,t0:b,de:'cima',dur:.28,sd:5},()=>e2(O.calendario('sex',C.ver,56),1.220))):'')
   +(t>c?em(860,104,bota(t,{x:0,y:0,w:330,h:320,t0:c,de:'dir',dur:.32,sd:6},()=>recorta(`<path d="M0 0H330V290H0ZM26 290H84V318H26ZM246 290H304V318H246Z" fill="#5b6d76"/>`)+`<path d="M34 34H296V256H34Z" fill="#26323a"/>`+em(34,34,O.teia(170))))+poeTira(t,c+.2,sd,38,1038,448,-2,'baixo',{cor:C.tin,tin:C.am}):'')
   +(t>d?P.map((p,i)=>em(548+i*80,376,bota(t,{x:0,y:0,w:150,h:230,t0:d+i*.1,de:'baixo',dur:.26,sd:i+4},()=>e2(O.gente({...p,boca:3,olha:1}),.700)))).join(''):'')+(t>e?em(1172,548,bota(t,{x:-60,y:-60,w:120,h:120,t0:e,de:'perto',dur:.22,sd:3},()=>em(60,60,peca(roda(58,4),C.tom,txt('?',0,30,88,{a:'middle',cor:C.pap}))))):''))},
// 2. lucro e caixa
(t,s)=>{const[lv,cx]=s.d,a=s.q('lucro')-.4,n=s.q('nota')-.4,b=s.q('caixa')-.4,c=s.q('cai')-.5,d=s.q('mês')-.9;
  return voo(t,[400,344,1.080],[b-.2,640,344,1.040,.9])(claro()+`<path d="M640 -60H1500V800H640Z" fill="#f2dca0"/><path d="M630 -60H650V800H630Z" fill="${C.pap}"/>`+O.madeira(604)
   +em(80,246,bota(t,{x:0,y:0,w:300,h:360,t0:s.c+.05,de:'baixo',dur:.34,sd:4},()=>e2(O.gente({...P[1],boca:t>a?2:1}),1.190)))
   +(t>a?poeTira(t,a,lv,50,320,120,-2,'cima',{cor:C.ceu}):'')+(t>n?em(390,216,bota(t,{x:0,y:0,w:190,h:240,g:5,t0:n,de:'perto',dur:.28,sd:5},()=>e2(O.folha(200,250,{tit:'nota',linhas:5}),.940))):'')
   +(t>b?em(740,300,bota(t,{x:0,y:0,w:300,h:300,t0:b,de:'baixo',dur:.34,sd:6},()=>e2(O.cofre(t>c?t*140:0),1.260)))+poeTira(t,b+.1,cx,50,960,120,2,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>c?lista(4,i=>{const k=lim((t-c-i*.14)/.55);return em(1086+(i%2)*26,mist(-120,560-i*17,k*k),O.moedas(1))}):'')
   +(t>d?[1,2,3,4].map(i=>em(300+i*136,472,bota(t,{x:0,y:0,w:110,h:120,g:i%2?3:-3,t0:d+i*.13,de:'cima',dur:.22,sd:i+3},()=>e2(O.calendario('sem '+i,C.ver,34),.820)))).join(''):''))},
// 3. o nível da água
(t,s)=>{const[sh,en,sa,ps]=s.d,z=s.q('fluxo')-.5,a=s.q('saldo')-.5,b=s.q('entra')-.4,c=s.q('sai')-.4,d=s.q('sobrou')-.5,e=s.q('próxima')-.5,n=.45*suave(lim((t-a)/.6))+.36*suave(lim((t-b)/1))-.33*suave(lim((t-c)/1.100)),m=.48*suave(lim((t-d)/1));
  return voo(t,[480,344,1.080],[d-.3,650,344,1.030,.9])(rosa()+O.madeira(604)
   +em(290,176,bota(t,{x:0,y:0,w:350,h:420,t0:s.c+.05,de:'baixo',dur:.34,sd:4},()=>tq(t,350,420,n)))
   +recorta(`<path d="M40 84H430V166H392V124H40Z" fill="${C.fol}"/>`)+recorta(`<path d="M296 520V566H150V604H108V520Z" fill="${C.tom}"/>`)
   +(t>b&&t<c?`<path d="M402 166h18V${n1(582-n*380)}h-18Z" fill="#4a98a7" opacity=".9"/>`+gota(t,411,180):'')+(t>c&&t<c+1.700?gota(t,128,520,6):'')
   +(t>z&&t<a+.1?poeTira(t,z,'fluxo de caixa',54,760,210,-2,'perto',{cor:C.am,t1:a+.1,para:'dir'}):'')
   +(t>a+.1?poeTira(t,a+.1,sh,40,466,500,-1.500,'perto',{cor:C.pap}):'')+(t>b?poeTira(t,b,'+ '+en,58,170,200,-3,'esq',{cor:C.fol,tin:C.pap}):'')+(t>c?poeTira(t,c,'- '+sa,58,160,400,2,'esq',{cor:C.tom,tin:C.pap}):'')
   +(t>d-.4?em(860,176,bota(t,{x:0,y:0,w:350,h:420,t0:d-.4,de:'dir',dur:.34,sd:6},()=>tq(t,350,420,m)))+seta(t,d+.2,[660,408],[750,330],[846,402],{cor:C.ver,esp:12}):'')+(t>e?poeTira(t,e,ps,46,1034,128,-2,'cima',{cor:C.am}):''))},
// 4. passou raspando
(t,s)=>{const[mi,v3,v4,v5]=s.d,h=[s.q('três')-.5,s.q('quatro')-.6,s.q('raspando')-1.300],f=s.q('folha')-.3,mn=s.q('mínimo')-.5,rs=s.q('raspando')-.3,X=[60,470,880],V=[v3,v4,v5],N=[.863,mist(.863,.475,suave(lim((t-f)/1.200))),.483],Y=397;
  return voo(t,[500,344,1.070],[h[1]-.1,645,344,1.030,.9])(areia()+O.madeira(604)
   +X.map((x,i)=>em(x,150,bota(t,{x:0,y:0,w:330,h:450,t0:s.c+.04+i*.12,de:'baixo',dur:.34,sd:i+4},()=>tq(t+i,330,446,t>h[i]?N[i]*suave(lim((t-h[i])/.8)):0,i===1&&t>f?'#d9893a':i===2?'#d9a53a':'#4a98a7')+txt('semana '+(i+3),165,-22,42,{a:'middle',f:'l'})))+(t>h[i]+.5&&!(i===1&&t<f+1.800)?poeTira(t,i===1?f+1.800:h[i]+.5,V[i],52,x+165,506,[-2,1.500,-1][i],'perto',{cor:C.pap}):'')).join('')
   +(t>f&&t<f+1.700?P.map((p,i)=>em(520+i*84,mist(620,420,volta(lim((t-f-i*.08)/.35)))+(t>f+1.300?(t-f-1.300)*700:0),e2(O.gente({...p,boca:2}),.400))).join(''):'')
   +(t>mn?`<path d="M30 ${Y}H${n1(mist(30,1250,suave(lim((t-mn)/.7))))}" stroke="${C.ver}" stroke-width="9" stroke-dasharray="26 16"/>`+poeTira(t,mn+.3,mi,40,234,432,-1,'esq',{cor:C.ver,tin:C.pap}):'')
   +(t>rs?laco?risca(t,rs,.6,laco(635,382,172,46,3),{cor:C.ver,esp:9}):'':''))},
// 5. conciliar
(t,s)=>{const[ex,ct,d9,mv]=s.d,a=s.q('extrato')-.5,b=s.q('controle')-.5,c=s.q('nove')-.6,d=s.q('trocados')-.6,e=s.q('valor')-.5,f=s.q('dobro')-.4,E=['R$ 120','R$ 540','R$ 300','R$ 300','R$ 89'],K=['R$ 120',t>d+.3?'R$ 540':'R$ 450','R$ 300','','R$ 89'],
  fo=(x,tit,V,t0,cor)=>t>t0?em(x,86,bota(t,{x:0,y:0,w:330,h:510,t0,de:x<300?'esq':'dir',dur:.32,sd:x%7+3},()=>peca(corta(326,505,x%5+4,2),C.pap,`<path d="M0 0H326V80H0Z" fill="${cor}"/>`+txt(tit,163,57,48,{a:'middle',cor:C.pap})+V.map((v,i)=>`<path d="M20 ${98+i*80}H306V${166+i*80}H20Z" fill="${(i===1&&t>c)||(tit===ex&&(i===2||i===3)&&t>e)?C.am:C.cin}" opacity="${(i===1&&t>c)||(tit===ex&&(i===2||i===3)&&t>e)?1:.28}"/>`+txt(v,163,147+i*80,46,{a:'middle'})).join('')))):'';
  return voo(t,[440,344,1.090],[c-.2,640,344,1.040,.9])(claro()+O.madeira(604)
   +(t<a+.1?em(430,180,bota(t,{x:0,y:0,w:300,h:330,t0:s.c+.04,t1:a-.1,para:'cima',de:'cima',dur:.3,sd:5},()=>e2(O.calculadora(t>s.c+.5?String(417+Math.floor(t*2.500)*137%500):'?',52),1.300)))+(t>s.q('dados')-.4?poeTira(t,s.q('dados')-.4,'dado errado',46,210,290,-3,'esq',{cor:C.tom,tin:C.pap,t1:a-.1,para:'esq'})+seta(t,s.q('dados'),[330,360],[370,390],[416,360],{cor:C.ver,esp:10,t1:a-.1})+poeTira(t,s.q('dados')+.5,'conta errada',46,850,290,3,'dir',{cor:C.tin,tin:C.am,t1:a-.1,para:'dir'}):''):'')
   +fo(70,ex,E,a,C.azu)+fo(470,ct,K,b,C.pet)+[0,4,2].map((i,j)=>t>b+.5+j*.22&&!(i===2&&t>e)?certo(t,b+.5+j*.22,432,218+i*80,24,{esp:13}):'').join('')+(t>c?xis(t,c,432,298,22,{esp:13,t1:d+.3}):'')+(t>d+.5?certo(t,d+.5,432,298,24,{esp:13}):'')
   +(t>c?poeTira(t,c,d9,50,1020,150,-2,'dir',{cor:C.am})+mao('540 - 450 = 90',1020,278,50,C.ver,-2):'')
   +(t>e?poeTira(t,e,'mesmo valor,',46,1020,356,1.500,'dir',{cor:C.tom,tin:C.pap})+poeTira(t,e+.15,'mesmo dia',46,1020,430,-1.500,'dir',{cor:C.tom,tin:C.pap}):'')+(t>f?em(890,510,bota(t,{x:0,y:0,w:300,h:90,g:-4,t0:f,de:'perto',dur:.22,sd:5},()=>O.marcaCarimbo('em dobro?',50,C.ver))):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('mínimo')-.5,s.q('concilie')-.35],v=s.q('aviso')-.6;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,52,[330,345,385][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(560,410,bota(t,{x:0,y:0,w:230,h:180,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.balao('vou atrasar',230,38,C.pap,C.ver,'esq'),1))):''))}];
CENAS['financeiro-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['financeiro-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+[90,170,260,350].map((h,i)=>em(70+i*92,590-h,recorta(`<path d="M0 0H76V${h}H0Z" fill="${[C.ceu,C.am,C.tom,C.fol][i]}"/>`))).join('')+em(850,290,recorta(`<path d="M0 0H330V270H0ZM26 270H84V298H26ZM246 270H304V298H246Z" fill="#5b6d76"/>`)+`<path d="M34 34H296V236H34Z" fill="#26323a"/>`+em(34,34,O.teia(170))),x:()=>em(160,34,tira('Vendeu muito.',112,C.am,C.tin,4).s,-2)+em(330,166,tira('Cadê o dinheiro?',92,C.tom,C.pap,6).s,1.500)};}
