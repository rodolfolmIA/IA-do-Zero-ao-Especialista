// O maior cliente avisa que vai atrasar: a pergunta, a descida abaixo de zero, as três saídas e a conta que fecha.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 agua=(t,y)=>`<path d="M-60 ${y}${lista(18,i=>`Q${i*80-20} ${n1(y+(i%2?-10:10)*Math.cos(t*3))} ${i*80+20} ${y}`)}V800H-60Z" fill="#4a98a7" opacity=".62"/>`;
CENAS['financeiro-exemplo']=[
// 1. o aviso
(t,s)=>{const[sg,ts]=s.d,a=s.q('cliente')-.5,b=s.q('três')-.4,c=s.q('agora')-.3,tr=t>a&&t<a+.9?Math.sin(t*60)*5:0;
  return voo(t,[380,344,1.090],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(250,240,bota(t,{x:-130,y:-130,w:260,h:260,t0:s.c+.02,de:'cima',dur:.3,sd:4},()=>em(130,130,O.relogio(9.001+lim((t-s.c)/8)*.06,124))))+poeTira(t,s.c+.3,sg,50,272,440,-2,'esq',{cor:C.am})
   +em(470,470,bota(t,{x:0,y:0,w:130,h:130,t0:s.c+.15,de:'baixo',dur:.3,sd:5},()=>e2(O.xicara(),1.260)))
   +(t>a?em(650+tr,110,bota(t,{x:0,y:0,w:240,h:470,t0:a,de:'baixo',dur:.3,sd:6},()=>e2(O.celular(`<rect width="200" height="400" fill="${C.ceu}"/>`+em(90,90,peca(roda(44,5),C.tom,txt('!',0,24,70,{a:'middle',cor:C.pap})))+txt('Rede Bom',90,196,30,{a:'middle'})+txt('Preço',90,232,30,{a:'middle'})),1.200)))+(t<c?em(560,150,O.recado(t,'cliente','Vou pagar depois.',330,{z:44,n:Math.floor((t-a-.3)*14)})):''):'')
   +(t>b?[1,2,3].map(i=>em(800+i*104,402,bota(t,{x:0,y:0,w:110,h:120,g:i%2?3:-3,t0:b+i*.14,de:'cima',dur:.22,sd:i+3},()=>e2(O.calendario('+'+i,C.ver,52),.740)))).join('')+poeTira(t,b+.3,ts,40,1056,560,-1.500,'baixo',{cor:C.tom,tin:C.pap}):'')
   +(t>c?em(920,86,bota(t,{x:0,y:0,w:310,h:310,t0:c,de:'dir',dur:.32,sd:7},()=>busto('exemplo',t,fala(t)))):''))},
// 2. a pergunta
(t,s)=>{const[qp,rp]=s.d,a=s.q('pergunta')-.5,b=s.q('abaixo')-.3,c=s.q('resposta')-.3,d=s.q('quatro')-.9,bad=i=>i>0&&i<4;
  return voo(t,[520,344,1.070],[c-.2,640,344,1.040,.9])(areia()+O.madeira(604)
   +em(90,100,O.recado(t,'eu',qp.replace('R$ ','R$\u00a0'),820,{z:46,n:Math.floor((t-s.c-.1)*21)}))
   +lista(6,i=>em(70+i*194,372,bota(t,{x:0,y:0,w:170,h:180,t0:s.c+.1+i*.09,de:'baixo',dur:.28,sd:i+4},()=>peca(corta(168,176,i+5,2),t>c&&bad(i)&&t>c+i*.16?C.tom:C.pap,txt('semana',84,52,34,{a:'middle',f:'l',cor:t>c+i*.16&&bad(i)?C.pap:C.tin})+txt(String(i+1),84,138,88,{a:'middle',cor:t>c+i*.16&&bad(i)?C.pap:C.tin})))))
   +(t>a&&t<c?em(980,96,bota(t,{x:0,y:0,w:240,h:250,t0:a,t1:c,para:'dir',de:'dir',dur:.3,sd:6},()=>e2(O.calculadora('?',52),.960))):'')
   +(t>d?poeTira(t,d,rp,46,1060,170,-3,'perto',{cor:C.ver,tin:C.am}):''))},
// 3. abaixo de zero
(t,s)=>{const[v2,v3,v4,v5]=s.d,h=[s.q('dois')-.4,s.q('três')-.4,s.q('quatro')-.4,s.q('cinco',1)-.4],da=s.q('data')-.5,X=[170,470,770,1070],y=v=>430-v*12.500,A=[26,22.45,12.35,12.55],D=[9.2,5.65,-4.45,12.55],V=[v2,v3,v4,v5],k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.6)):0),0)-1,i0=Math.max(0,Math.min(2,Math.floor(k))),f=Math.max(0,k)-i0,cx=mist(X[i0],X[i0+1],Math.min(1,f)),cy=y(mist(D[i0],D[i0+1],Math.min(1,f)));
  return voo(t,[520,344,1.070],[h[2],650,344,1.040,1])(claro()+agua(t,430)+O.madeira(618)
   +`<path d="M40 430H1250" stroke="${C.tin}" stroke-width="4" stroke-dasharray="6 10"/>`+txt('zero',1176,420,34,{f:'l'})
   +`<path d="M${X[0]} ${y(A[0])}L${X[1]} ${n1(y(A[1]))}L${X[2]} ${n1(y(A[2]))}L${X[3]} ${n1(y(A[3]))}" fill="none" stroke="${C.cin}" stroke-width="9" stroke-dasharray="20 14"/>`+txt('antes',214,98,34,{f:'l',cor:'#8a8373'})
   +(k>-.95?`<path d="M${X[0]} ${n1(y(D[0]))}${lista(Math.max(0,i0+(k>0?0:0)),j=>`L${X[j+1]} ${n1(y(D[j+1]))}`)}L${n1(cx)} ${n1(cy)}" fill="none" stroke="${C.ver}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`+em(cx-42,cy-78+(k<0?-200*(-k):0),e2(O.cofre(t*160),.350)):'')
   +V.map((v,i)=>t>h[i]+.5?poeTira(t,h[i]+.5,v,46,[196,486,770,1076][i],[y(D[0])+34,y(D[1])+40,y(D[2])+30,y(D[3])+44][i],[-2,2,-1,1][i],'perto',{cor:i===2?C.ver:i===3?C.fol:C.pap,tin:i>1?C.pap:C.tin}):'').join('')
   +lista(4,i=>txt('sem '+(i+2),X[i],588,32,{a:'middle',f:'l',cor:C.pap}))+(t>da?poeTira(t,da,'problema de data',52,840,120,-2,'perto',{cor:C.am}):''))},
// 4. três saídas
(t,s)=>{const L=s.d,h=[s.q('Receber')-.4,s.q('Combinar')-.4,s.q('reforço')-.5],j=s.q('juros')-.4,X=[46,446,846];
  return voo(t,[520,344,1.070],[h[2]-.2,645,344,1.030,1])(esc()+O.madeira(604)
   +X.map((x,i)=>`<path d="M${x+60} -40V100M${x+310} -40V100" stroke="${C.cin}" stroke-width="8"/>`+em(x,90,bota(t,{x:0,y:0,w:380,h:180,g:[-1,1,-1][i],t0:s.c+.04+i*.14,de:'cima',dur:.32,sd:i+4},()=>peca(corta(372,172,i+6,2),t>h[i]?[C.fol,C.fol,C.tom][i]:C.cin,t>h[i]?quebra(L[i],46,330,`700 46px ${TIT}`).map((l,q,A)=>txt(l,186,(A.length>1?76:100)+q*52,46,{a:'middle',cor:C.pap})).join(''):txt('saída '+(i+1),186,106,58,{a:'middle',cor:C.pap}))))).join('')
   +(t>h[0]?em(110,330,bota(t,{x:0,y:0,w:250,h:130,g:-4,t0:h[0]+.3,de:'baixo',dur:.28,sd:4},()=>O.cedula('50%','#8fc29a')))+poeTira(t,h[0]+.5,'de graça',44,232,510,-2,'baixo',{cor:C.pap}):'')
   +(t>h[1]?em(566,316,bota(t,{x:0,y:0,w:150,h:160,g:4,t0:h[1]+.3,de:'baixo',dur:.28,sd:5},()=>e2(O.calendario('sem 6',C.ver,38),1.120)))+poeTira(t,h[1]+.5,'só pede prazo',44,636,510,1.500,'baixo',{cor:C.pap}):'')
   +(t>h[2]?em(880,330,bota(t,{x:0,y:0,w:150,h:150,t0:h[2]+.3,de:'baixo',dur:.28,sd:6},()=>e2(O.cofre(0),.640)))+(t>j?lista(4,i=>em(1060,520-i*17,bota(t,{x:0,y:-36,w:130,h:60,t0:j+i*.12,de:'cima',dur:.18,sd:i+3,mudo:i%2},()=>em(0,36,O.moedas(1)))))+poeTira(t,j+.2,'juros',54,1036,556,-2,'perto',{cor:C.am}):''):''))},
// 5. a conta que fecha
(t,s)=>{const[n1a,m1,m2,tt]=s.d,a=s.q('duas')-.9,b=s.q('Metade')-.4,c=s.q('fornecedor')-.5,d=s.q('Dez')-.4,e=s.q('mínimo')-.5,L=[[n1a,a,C.ver],[m1,b,C.fol],[m2,c,C.fol]],n=.02+.28*suave(lim((t-b)/.7))+.45*suave(lim((t-c)/.8)),y=h=>h-14-n*(h-40);
  return voo(t,[420,344,1.090],[c-.1,640,344,1.040,.9])(rosa()+O.madeira(604)
   +em(190,70,bota(t,{x:0,y:0,w:380,h:420,t0:s.c+.15,de:'baixo',dur:.34,sd:5},()=>peca(corta(374,410,6,1.500),C.pap,L.map(([v,h,cor],i)=>t>h?mao(v,340,78+i*78,62,cor,0,'end'):'').join('')+(t>d-.2?`<path d="M30 262H344" stroke="${C.tin}" stroke-width="6"/>`:'')+(t>d?txt(tt,344,352,74,{a:'end',cor:'#2f5a34'}):''))))
   +em(160,452,bota(t,{x:0,y:0,w:440,h:170,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>recorta(`<path d="M20 0H420Q440 0 440 20V170H0V20Q0 0 20 0Z" fill="${C.tin}"/><path d="M40 -12H400V14H40Z" fill="#3a3833"/>`)+lista(12,i=>`<path d="M${34+(i%6)*64} ${34+(i/6|0)*62}h46v44h-46Z" fill="${i===11?C.tom:i%6===5?C.am:C.cin}"/>`)))
   +em(730,130,bota(t,{x:0,y:0,w:340,h:470,t0:s.c+.25,de:'dir',dur:.34,sd:6},()=>`<path d="M12 ${n1(y(470))}${lista(8,i=>`Q${n1(12+(i+.5)*39.500)} ${n1(y(470)+(i%2?-7:7)*Math.cos(t*4))} ${n1(12+(i+1)*39.500)} ${n1(y(470))}`)}V460H12Z" fill="${n>.71?C.fol:'#4a98a7'}"/>`+recorta(`<path d="M0 0H14V456H326V0H340V470H0Z" fill="#5b6d76"/>`)))
   +`<path d="M690 281H1110" stroke="${C.ver}" stroke-width="9" stroke-dasharray="24 15"/>`+poeTira(t,s.c+.6,'mínimo',38,1146,316,-2,'dir',{cor:C.ver,tin:C.pap})+(t>e?certo(t,e,900,390,80,{cor:C.pap,esp:32}):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('barato')-.5,s.q('confira')-.35],v=s.q('laboratório')-.6;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[310,340,375][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(600,400,bota(t,{x:0,y:0,w:190,h:200,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.calculadora('?',52),.760))):''))}];
CENAS['financeiro-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['financeiro-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(90,290,e2(O.celular(`<rect width="200" height="400" fill="${C.ceu}"/>`+em(90,120,peca(roda(54,5),C.tom,txt('!',0,28,84,{a:'middle',cor:C.pap})))),.760),-6)+em(930,266,busto('exemplo',1,0)),x:()=>em(110,34,tira('O cliente vai atrasar.',104,C.tom,C.pap,4).s,-2)+em(360,166,tira('E a folha?',104,C.am,C.tin,6).s,1.500)};}
