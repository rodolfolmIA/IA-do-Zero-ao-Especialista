// Vendeu bem e o caixa não acompanhou: as duas listas em zíper, as três exceções, os 17% e a mensagem que pede uma data.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}];
CENAS['faturamento-exemplo']=[
// 1. cadê
(t,s)=>{const[vj,cd]=s.d,a=s.q('caixa')-.4,b=s.q('Cadê')-.3,c=s.q('atrás')-.5;
  return voo(t,[520,344,1.090],[b,640,344,1.040,.8])(claro()+O.madeira(604)
   +bota(t,{x:60,y:110,w:640,h:480,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>peca(corta(630,470,6,2),C.pap,`<path d="M50 40V420H600" fill="none" stroke="${C.tin}" stroke-width="7"/>`+lista(4,i=>`<path d="M54 ${120+i*75}H596" stroke="${C.cin}" stroke-opacity=".6" stroke-width="4"/>`)))
   +risca(t,s.c+.3,.9,[[130,500],[240,430],[350,400],[470,290],[620,190]],{cor:C.fol,esp:15})+poeTira(t,s.c+.9,vj,44,330,210,-3,'cima',{cor:C.fol,tin:C.pap})
   +(t>a?risca(t,a,.9,[[130,506],[260,490],[380,500],[500,484],[620,494]],{cor:C.ver,esp:15})+poeTira(t,a+.5,'caixa',44,560,440,2,'baixo',{cor:C.tom,tin:C.pap}):'')
   +(t>b?poeTira(t,b,cd,58,950,150,-2,'dir',{cor:C.am}):'')+(t>b+.2?em(880,262,bota(t,{x:0,y:0,w:340,h:345,t0:b+.2,de:'dir',dur:.32,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.100))):'')+(t>c?em(mist(820,760,volta(lim((t-c)/.5)))+Math.sin(t*4)*14,420+Math.cos(t*4)*10,O.lupa(74,'','fe')):''))},
// 2. o zíper
(t,s)=>{const[pe,nt,sn]=s.d,a=s.q('pedidos')-.5,b=s.q('notas')-.5,c=s.q('número')-.5,d=s.q('bate')-.5,e=s.q('total')-.4,k=suave(lim((t-c)/.9)),F=[0,0,0,1,2,0,1,0];
  return voo(t,[640,344,1.100],[c,640,344,1.035,.9])(areia()+O.madeira(618)
   +lista(8,i=>{const y=140+i*58,ok=t>c+.9+i*.07,f=F[i],rd=ok&&f;return (t>s.c+.05+i*.06?em(mist(60,214,k),y,bota(t,{x:0,y:0,w:440,h:54,t0:s.c+.05+i*.06,de:'esq',dur:.24,sd:i+3,mudo:i%3},()=>recorta(`<path d="M0 0H${f===1?420:400}V14H426V38H${f===1?420:400}V52H0Z" fill="${rd?C.tom:ok?'#c9dcb4':C.ceu}"/>`)+txt('P-'+(301+i),24,39,36,{cor:rd?C.pap:C.tin})+`<path d="M170 27H${[330,300,350,320,340,310,330,300][i]}" stroke="${C.tin}" stroke-opacity=".4" stroke-width="10" stroke-linecap="round"/>`)):'')
     +(f!==1&&t>b+i*.05?em(mist(800,646,k),y,bota(t,{x:0,y:0,w:430,h:54,t0:b+i*.05,de:'dir',dur:.24,sd:i+4,mudo:i%3},()=>recorta(`<path d="M0 0H420V52H0V38H-4V14H0Z" fill="${rd?C.tom:ok?'#c9dcb4':C.am}"/>`)+txt('nota',34,38,34,{f:'l',cor:rd?C.pap:C.tin})+`<path d="M150 27H${[330,300,350,320,360,310,330,300][i]}" stroke="${C.tin}" stroke-opacity=".4" stroke-width="10" stroke-linecap="round"/>`)):'')+(rd&&f===1?`<path d="M650 ${y+4}H1060V${y+50}H650Z" fill="none" stroke="${C.ver}" stroke-width="5" stroke-dasharray="16 11"/>`:'')})
   +(t>a?poeTira(t,a,pe,40,300,92,-1.500,'cima',{cor:C.azu,tin:C.pap}):'')+(t>b?poeTira(t,b,nt,44,960,92,1.500,'cima',{cor:C.tom,tin:C.pap}):'')+(t>d?poeTira(t,d,sn,50,640,206,-3,'perto',{cor:C.ver,tin:C.am}):'')+(t>e?em(1010,500,bota(t,{x:0,y:0,w:230,h:100,g:-5,t0:e,de:'perto',dur:.22,sd:5},()=>O.marcaCarimbo('total',54,C.ver))):''))},
// 3. as três exceções
(t,s)=>{const[a1,a2,a3]=s.d,h=[s.q('Hotel')-.4,s.q('Loja')-.4,s.q('mais')-.5],v=s.q('virou')-.2,n=s.q('nota')-.4,X=[46,446,846];
  return voo(t,[520,344,1.070],[h[2]-.2,645,344,1.030,1])(rosa()+O.madeira(604)
   +X.map((x,i)=>em(x,76,bota(t,{x:0,y:0,w:386,h:520,g:[1,-1,1][i],t0:s.c+.04+i*.14,de:'cima',dur:.32,sd:i+4},()=>peca(corta(378,512,i+6,2),t>h[i]?[C.ceu,C.am,'#c9dcb4'][i]:C.pap,t>h[i]?quebra([a1,a2,a3][i],42,330,`700 42px ${TIT}`).map((l,j,A)=>txt(l,189,(A.length>1?436:460)+j*46,42,{a:'middle',cor:C.ver})).join(''):txt(String(i+1),189,330,220,{a:'middle',cor:C.cin}))))).join('')
   +(t>h[0]?em(76,106,bota(t,{x:0,y:0,w:200,h:330,t0:h[0],de:'baixo',dur:.3,sd:4},()=>e2(O.predio(C.ros,4),.780)))+(t>n?`<path d="M290 250H400V396H290Z" fill="none" stroke="${C.tin}" stroke-width="5" stroke-dasharray="16 11" stroke-dashoffset="${n1(-t*24)}"/>`+txt('?',345,350,84,{a:'middle',cor:C.ver}):''):'')
   +(t>h[1]?em(478,120,bota(t,{x:0,y:0,w:320,h:340,t0:h[1],de:'baixo',dur:.3,sd:5},()=>peca(corta(314,330,5,2),C.pap,txt('pedido',157,54,34,{a:'middle',f:'l'})+txt('2.810',157,126,80,{a:'middle',cor:C.azu})+txt('nota',157,186,34,{a:'middle',f:'l'})+(t>v?txt('2.180',157,262,80,{a:'middle',cor:C.ver}):''))))+(t>v+.3?risca(t,v+.3,.5,[[598,262],[690,350]],{cor:C.ver,esp:8})+risca(t,v+.45,.5,[[690,262],[598,350]],{cor:C.ver,esp:8}):''):'')
   +(t>h[2]?em(890,170,bota(t,{x:0,y:0,w:300,h:260,t0:h[2],de:'baixo',dur:.3,sd:6},()=>e2(O.caixa('',C.mad,30,C.mae),1.800)+txt('?',136,186,130,{a:'middle',cor:C.pap}))):''))},
// 4. dezessete por cento
(t,s)=>{const[vt,pc]=s.d,a=s.q('oito')-.4,b=s.q('Dezessete')-.3,c=s.q('Abri')-.3,d=s.q('certo')-.4,val=Math.round(8780*suave(lim((t-a)/1.600)));
  return voo(t,[420,344,1.080],[b,640,344,1.040,.9])(esc()+O.madeira(604)
   +(t>s.c+.1?em(60,130,bota(t,{x:0,y:0,w:470,h:180,g:-2,t0:s.c+.1,de:'esq',dur:.32,sd:4},()=>peca(corta(460,170,5,2),C.am,txt(t>a+1.700?vt:'R$ '+String(val).replace(/(\d)(\d{3})$/,'$1.$2'),230,116,92,{a:'middle',cor:C.ver})))):'')
   +lista(100,i=>{const x=600+(i%10)*62,y=96+(i/10|0)*49,q=s.c+.2+(i%10)*.03+(i/10|0)*.03;return t>q?`<path d="M${x} ${y}h54v42h-54Z" fill="${t>b+i*.03&&i<17?C.tom:'#a9793f'}" stroke="${C.pap}" stroke-width="2.500"/><path d="M${x+20} ${y}h14v16h-14Z" fill="${C.am}"/>`:''})
   +(t>b?poeTira(t,b+.3,pc,120,290,420,-4,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>c?[0,1,2].map(i=>em(700+i*170,230,bota(t,{x:0,y:0,w:160,h:200,g:[-5,2,5][i],t0:c+i*.14,de:'cima',dur:.24,sd:i+4},()=>peca(corta(152,190,i+4,2),C.pap,txt(['P-304','P-305','P-307'][i],76,50,38,{a:'middle'})+(t>d+i*.14?certo(t,d+i*.14,76,122,38,{esp:17}):`<path d="M24 92H128M24 122H112M24 152H120" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`))))).join(''):''))},
// 5. a mensagem
(t,s)=>{const[ms]=s.d,a=s.q('mensagem')-.4,b=s.q('agradece')-.3,c=s.q('data')-.3,d=s.q('parceiro')-.5;
  return voo(t,[640,344,1.090],[a,640,344,1.040,.8])(areia()+O.madeira(604)
   +(t<a+.2?em(440,160,bota(t,{x:0,y:0,w:330,h:330,g:-3,t0:s.c+.04,t1:a,para:'esq',de:'cima',dur:.3,sd:4},()=>peca(corta(390,260,6,2),C.pap,txt('saldo antigo',195,70,44,{a:'middle',f:'l'})+txt('R$ 2.000',195,170,82,{a:'middle',cor:C.ver})))):'')
   +(t>a?em(70,110,O.recado(t,'eu',ms.replace(/R\$ /g,'R$\u00a0'),720,{z:58,n:Math.floor((t-a)*17),marcas:[]})):'')
   +(t>b?risca(t,b+.2,.5,[[100,286],[230,293],[372,284]],{cor:C.fol,esp:12}):'')+(t>c?risca(t,c+.2,.4,[[292,438],[345,444],[402,436]],{cor:C.ver,esp:12}):'')+(t>c?em(1000,96,bota(t,{x:0,y:0,w:180,h:190,t0:c,de:'dir',dur:.28,sd:5},()=>e2(O.calendario('?',C.ver,80),1.260))):'')
   +em(900,mist(330,312,suave(lim((t-d)/.4))),bota(t,{x:0,y:0,w:290,h:330,t0:a-.2,de:'dir',dur:.32,sd:6},()=>e2(O.gente({...P[2],boca:t>d?2:1,olha:-1}),1.080))))},
// 6. a rotina
(t,s)=>{const L=s.d,h=[s.q('manhã')-.5,s.q('segunda')-.5,s.q('mês')-.6],f=s.q('furo')-.5,X=[46,446,846];
  return voo(t,[520,344,1.070],[h[2]-.2,645,344,1.030,1])(claro()+O.madeira(604)
   +X.map((x,i)=>em(x,70,bota(t,{x:0,y:0,w:386,h:380,g:[-1,1,-1][i],t0:s.c+.04+i*.14,de:'baixo',dur:.32,sd:i+4},()=>peca(corta(378,370,i+6,2),t>h[i]?[C.ceu,C.am,C.ros][i]:C.pap,t>h[i]?quebra(L[i],42,330,`700 42px ${TIT}`).map((l,j,A)=>txt(l,189,(A.length>1?292:312)+j*46,42,{a:'middle'})).join('')+(i===0?em(189,mist(260,140,volta(lim((t-h[0])/.7))),O.sol(54)):i===1?em(112,50,e2(O.calendario('seg',C.ver,54),1.200)):em(112,50,e2(O.calendario('30',C.azu,70),1.200))):'')))).join('')
   +recorta(`<path d="M-80 486H1400V552H-80Z" fill="#7f95a0"/>`)+`<path d="M-80 499H1400" stroke="#fff" stroke-opacity=".45" stroke-width="8"/>`+lista(14,i=>`<circle cx="${n1((t*170+i*100)%1400-60)}" cy="520" r="15" fill="${C.am}" stroke="#b98a00" stroke-width="4"/>`)
   +(t<f+.4?`<ellipse cx="900" cy="544" rx="28" ry="12" fill="${C.tin}"/>`+lista(3,i=>{const k=(t*1.200+i/3)%1;return em(876,546+k*k*44,`<g opacity="${n1(1-k)}">${e2(O.moedas(1),.400)}</g>`)}):'')+(t>f?em(830,474,bota(t,{x:0,y:0,w:150,h:96,g:-8,t0:f,de:'perto',dur:.24,sd:5},()=>recorta(`<path d="M0 10H140V80H0Z" fill="#e8c48f"/>`)+`<path d="M46 26H94V64H46Z" fill="#f4dfb8"/>`+lista(6,i=>`<circle cx="${14+(i%2)*112}" cy="${26+(i>>1)*19}" r="4" fill="${C.mad}"/>`))):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('exceções')-.5,s.q('corrija')-.35],v=s.q('laboratório')-.6;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[355,310,345][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(600,400,bota(t,{x:0,y:0,w:170,h:190,g:4,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.folha(200,250,{tit:'sua vez',linhas:5}),.760))):''))}];
CENAS['faturamento-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['faturamento-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>esc()+O.madeira(590)+lista(40,i=>{const x=90+(i%20)*55,y=440+(i/20|0)*60;return`<path d="M${x} ${y}h48v50h-48Z" fill="${i<7?C.tom:'#a9793f'}" stroke="${C.pap}" stroke-width="2.500"/>`}),x:()=>em(140,40,tira('R$ 8.780',150,C.am,C.ver,4).s,-2)+em(330,218,tira('que ninguém cobrou',78,C.tom,C.pap,6).s,1.500)};}
