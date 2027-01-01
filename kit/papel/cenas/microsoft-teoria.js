// O sistema que já estava na gaveta: quatro peças, um caminho, quem desenha e quem guarda, e os três buracos.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 lis=(n=5,w=170,h=170)=>peca(corta(w,h,5,1.500),C.pap,`<path d="M0 0H${w}V30H0Z" fill="${C.fol}"/>`+lista(4,i=>`<circle cx="22" cy="${54+i*30}" r="8" fill="${i<n?C.fol:C.cin}"/><path d="M42 ${54+i*30}H${w-24-(i%2)*22}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="9" stroke-linecap="round"/>`)),
 raio=()=>recorta(`<path d="M86 0L10 96H66L44 180L134 72H78L104 0Z" fill="${C.tom}"/>`),
 bar=(k=1)=>recorta(`<path d="M0 0H170V170H0Z" fill="${C.pap}"/>`)+[70,120,94,142].map((h,i)=>`<path d="M${18+i*36} 158V${n1(158-h*k)}h26V158Z" fill="${[C.ceu,C.tom,C.am,C.fol][i]}"/>`).join('');
CENAS['microsoft-teoria']=[
// 1. já está na gaveta
(t,s)=>{const[nv,gv]=s.d,a=s.q('peças')-.5,b=s.q('gaveta')-.5;
  return voo(t,[560,344,1.100],[a,640,344,1.040,.9])(areia()+O.madeira(604)
   +(t<b+.3?em(470,130,bota(t,{x:0,y:0,w:330,h:300,t0:s.c+.05,t1:a,para:'esq',de:'cima',dur:.34,sd:4},()=>e2(O.caixa('',C.tom,30,C.ver),2.100)))+(t<a+.2?poeTira(t,s.c+.5,nv,60,630,470,-2,'baixo',{cor:C.am,t1:a,para:'esq'}):''):'')
   +(t>a?em(390,250,bota(t,{x:0,y:0,w:500,h:340,t0:a,de:'baixo',dur:.34,sd:5},()=>e2(O.gaveta('escritório','',C.mad,46),1.100)))+[()=>e2(lis(),.720),()=>e2(O.celular('',200,390),.330),()=>e2(raio(),.700),()=>e2(bar(),.720)].map((f,i)=>t>a+.5+i*.22?salta(t,a+.5+i*.22,.6,[600,330],[[130,330,830,1010][i],[150,96,96,160][i]],70,()=>f(),{som:i%2?'papel':'clique',fica:1}):'').join(''):'')
   +(t>b?poeTira(t,b,gv,54,615,190,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. as quatro
(t,s)=>{const L=s.d,h=[s.q('Listas')-.35,s.q('Apps')-.5,s.q('Automate')-.5,s.q('BI')-.5],ic=[()=>lis(),()=>e2(O.celular(`<path d="M0 0H200V96H0Z" fill="${C.azu}"/><path d="M24 130H176V186H24ZM24 206H176V262H24Z" fill="${C.ceu}"/><path d="M46 296H154V344H46Z" fill="${C.fol}"/>`,200,390),.460),()=>raio(),()=>bar(1)];
  return voo(t,[500,344,1.060],[h[2]-.2,660,344,1.030,1])(claro()+O.madeira(604)
   +L.map(([n,o],i)=>bota(t,{x:44+i*300,y:92,w:286,h:490,g:[1.500,-1,1,-1.500][i],t0:s.c+.05+i*.14,de:'cima',dur:.32,sd:i+4},()=>peca(corta(280,480,i+6,2),t>h[i]?['#c9dcb4',C.ceu,C.ros,C.am][i]:C.pap,t>h[i]?em([55,92,68,55][i],[40,40,36,40][i],ic[i]())+txt(n,140,288,[56,44,38,50][i],{a:'middle',cor:C.ver})+quebra(o,38,240,`700 38px ${TIT}`).map((l,j)=>txt(l,140,352+j*46,38,{a:'middle',f:'l'})).join(''):txt('?',140,280,140,{a:'middle',cor:C.cin})))).join(''))},
// 3. o caminho do pedido
(t,s)=>{const L=s.d,h=[s.q('pedido')-.4,s.q('aprova')-.7,s.q('gravada')-.5,s.q('aviso')-.5],X=[60,370,680,990],k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.6)):0),0)-1;
  return voo(t,[500,344,1.080],[h[2]-.2,655,344,1.030,1])(rosa()+O.madeira(604)
   +`<path d="M40 420H1260" stroke="${C.tin}" stroke-width="24"/>`+lista(16,i=>`<circle cx="${60+i*80}" cy="436" r="17" fill="${C.cin}" stroke="${C.tin}" stroke-width="5"/>`)
   +X.map((x,i)=>t>h[i]?em(x,110,bota(t,{x:0,y:0,w:230,h:210,t0:h[i],de:'cima',dur:.3,sd:i+4},()=>i===0?e2(lis(Math.floor((t-h[0])*3),220,180),1):i===1?em(20,0,e2(O.gente({pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.fol,boca:t>h[1]+1?2:1}),.680)):i===2?peca(corta(220,180,7,2),C.pap,txt('Ana, 12/03',110,62,38,{a:'middle',f:'l'})+em(30,86,e2(O.marcaCarimbo('ok',54,C.ver),.900),-6)):em(50,0,O.sino(C.am,Math.sin(t*17)*12)))):'').join('')
   +L.map((x,i)=>t>h[i]+.2?poeTira(t,h[i]+.2,x,46,X[i]+112,520,[-2,1,-1,2][i],'baixo',{cor:[C.ceu,C.am,C.pap,C.tom][i],tin:i===3?C.pap:C.tin}):'').join('')
   +(k>-.9?em(X[0]+50+Math.max(0,k)*310,338,peca(corta(120,76,5,1.800),C.am,`<path d="M18 26H100M18 50H${n1(80)}" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`),Math.sin(t*3)*2):''))},
// 4. quem desenha, quem guarda
(t,s)=>{const[x1,x2]=s.d,a=s.q('desenha')-.5,f=s.q('fórmulas')-.4,g=s.q('testes')-.4,b=s.q('guarda')-.5,r=s.q('roda')-.3,c=s.q('controla')-.3;
  return voo(t,[380,344,1.080],[b-.2,650,344,1.030,.9])(claro()+`<path d="M640 -60H1500V800H640Z" fill="#c9dcb4"/><path d="M632 -60H648V800H632Z" fill="${C.pap}"/>`+O.madeira(604)
   +em(90,170,bota(t,{x:0,y:0,w:450,h:340,g:-2,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>O.planta(`<path d="M50 70H190V160H50ZM250 70H390V160H250ZM150 210H290V290H150Z" stroke-dasharray="900" stroke-dashoffset="${n1(900*(1-lim((t-a+.3)/1.500)))}"/>`+(t>a+1?`<path d="M190 115H250M220 115V210"/>`:''))))
   +(t>f?em(110,500,bota(t,{x:0,y:0,w:250,h:90,g:-2,t0:f,de:'baixo',dur:.26,sd:5},()=>tira('= fórmula',44,C.pap,C.azu,3).s)):'')+(t>g?em(390,500,bota(t,{x:0,y:0,w:170,h:90,g:3,t0:g,de:'baixo',dur:.26,sd:6},()=>tira('testes',44,C.pap,C.fol,4).s)):'')
   +(t>a?poeTira(t,a,x1,50,320,112,-1.500,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>b?em(810,172,bota(t,{x:0,y:0,w:270,h:420,t0:b,de:'dir',dur:.34,sd:7},()=>e2(O.predio(C.ceu,4),.980)))+poeTira(t,b+.2,x2,42,945,112,1,'cima',{cor:C.fol,tin:C.pap}):'')
   +(t>r?em(1096,210,`<g transform="rotate(${n1(t*80%360)} 50 50)">`+O.ferramenta('engrenagem',1)+'</g>'):'')+(t>c?em(1094,350,bota(t,{x:0,y:0,w:110,h:130,t0:c,de:'perto',dur:.24,sd:3},()=>e2(O.tranca(0,C.am),.950))):''))},
// 5. falta uma peça
(t,s)=>{const[av,es]=s.d,a=s.q('avisar')-.4,b=s.q('esperar')-.4;
  return voo(t,[640,344,1.120],[b,640,344,1.040,.9])(esc()+O.madeira(604)
   +em(232,170,bota(t,{x:0,y:0,w:860,h:300,t0:s.c+.05,de:'baixo',dur:.34,sd:4},()=>em(0,0,O.encaixe(0,C.ceu),0,1)+`<path d="M200 0H400V200H200Z" fill="none" stroke="${C.pap}" stroke-width="8" stroke-dasharray="24 16"/>`.replace('M200 0H400V200H200Z','M292 6H514V194H292Z')+em(520,0,O.encaixe(2,C.fol),0,1)+txt('?',403,158,170,{a:'middle',cor:C.am})))
   +(t>a?em(70,110,bota(t,{x:0,y:0,w:130,h:150,t0:a,de:'perto',dur:.24,sd:3},()=>O.sino(C.am,Math.sin(t*17)*12)))+poeTira(t,a+.1,av,64,230,500,-3,'baixo',{cor:C.am}):'')
   +(t>b?em(1178,150,O.relogio(t*1.200,62,C.pap))+poeTira(t,b+.1,es,64,1040,500,2,'baixo',{cor:C.tom,tin:C.pap}):''))},
// 6. três buracos
(t,s)=>{const L=s.d,h=[s.q('grande')-.6,s.q('vence')-.6,s.q('fluxo')-.4],p=s.q('sai')-.35,z=s.q('para')-.3,X=[60,460,860];
  return voo(t,[520,344,1.070],[h[2]-.2,650,344,1.030,1])(rosa()+O.madeira(604)
   +X.map((x,i)=>bota(t,{x,y:80,w:370,h:510,g:[1,-1,1.500][i],t0:s.c+.05+i*.16,de:'cima',dur:.32,sd:i+4},()=>peca(corta(360,500,i+6,2),t>h[i]?[C.ceu,C.am,'#c9dcb4'][i]:C.pap,t>h[i]?txt(L[i],180,458,[44,38,46][i],{a:'middle',cor:C.ver}):`<ellipse cx="180" cy="240" rx="110" ry="62" fill="${C.tin}"/>`))).join('')
   +(t>h[0]?em(150,110,`<g>${lista(Math.min(22,Math.floor((t-h[0])*14)),i=>`<path d="M${(i%2)*6} ${i*15}h190v11h-190Z" fill="${i%2?C.pap:'#fff'}" stroke="${C.cin}" stroke-width="2"/>`)}</g>`):'')
   +(t>h[1]?em(560,130,bota(t,{x:0,y:0,w:170,h:190,t0:h[1],de:'perto',dur:.26,sd:5},()=>e2(O.calendario('30',C.ver,64),1.240)))+xis(t,h[1]+.7,640,240,60,{esp:22}):'')
   +(t>h[2]?em(t>p?mist(930,1350,suave(lim((t-p)/1))):930,130,bota(t,{x:0,y:0,w:150,h:200,t0:h[2],de:'perto',dur:.26,sd:6},()=>e2(O.gente({pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.tom,boca:1}),.620)))+em(1010,340,`<g transform="rotate(${n1((t>z?z:t)*110%360)} 50 50)">${O.ferramenta('engrenagem',1)}</g>`)+(t>z?xis(t,z,1060,390,50,{esp:18}):''):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('fluxo')-.35,s.q('dois')-.5],v=s.q('compra')-.6;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(areia()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[330,330,375][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:['#c9dcb4',C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(360,436,bota(t,{x:0,y:0,w:260,h:150,t0:v,de:'baixo',dur:.28,sd:5},()=>peca(corta(250,136,5,2),C.pap,txt('Pedido de',125,56,42,{a:'middle',cor:C.ver})+txt('compra',125,106,46,{a:'middle',cor:C.ver})))):''))}];
CENAS['microsoft-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['microsoft-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+em(60,330,e2(O.gaveta('escritório','',C.mad,46),.900))+em(900,230,lis(5,220,200),4)+em(1010,400,raio()),x:()=>em(70,40,tira('O sistema já está',104,C.am,C.tin,4).s,-1.500)+em(240,182,tira('na sua gaveta.',104,C.tom,C.pap,6).s,1.500)};}
