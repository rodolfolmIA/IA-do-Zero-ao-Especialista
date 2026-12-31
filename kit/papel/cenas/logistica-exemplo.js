// Renata junta três planilhas em uma, calcula o prazo e acha o erro antes de contar.
{const PZ=['P-309','P-310','P-311','P-312','P-313','P-314','P-315','P-316','P-317','P-318','P-319','P-320'];
CENAS['logistica-exemplo']=[
// 1. três planilhas, três histórias
(t,s)=>{const[a,N,L,b]=s.d,h=[s.q('venda'),s.q('expedição'),s.q('transportadora')].map(x=>x-.3),ne=s.q('nenhuma')-.2,X=i=>372+i*292;
  return voo(t,[560,320,1.060],[h[1],640,320,1.040,.8],[ne,700,330,1.030,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +bota(t,{x:70,y:230,w:260,h:310,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.gente({...GIRASSOL.renata,boca:t>ne?4:0,olha:1,pisca:pisca(t)}),0,1.060))+O.madeira(526)
   +N.map((n,i)=>t>h[i]?bota(t,{x:X(i),y:172,w:272,h:290,g:[-2,1.500,-1.500][i],t0:h[i],de:'cima',dur:.36,sd:i+4},()=>peca(corta(270,286,i+15,1.800),C.pap,`<path d="${corta(270,62,i+25,1.300)}" fill="${[C.tom,C.pet,C.fol][i]}"/>`+txt(n,135,45,38,{a:'middle',cor:C.pap})+lista(3,j=>`<path d="M24 ${[96,234,262][j]}H${[230,206,180][j]}" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`)+`<path d="${corta(250,90,i+35,1.300)}" transform="translate(10 118)" fill="${t>ne?C.ros:'#efe6d3'}"/>`+[()=>txt(L[0][0],22,156,40)+txt(L[0][1],22,194,31,{f:'l'}),()=>mao(L[1][0],22,158,46,C.azu,0,'start')+mao(L[1][1],22,198,40,C.azu,0,'start'),()=>txt(L[2][0],22,154,33,{f:'l'})+txt(L[2][1],22,194,33,{f:'l'})][i]())):'').join('')
   +(t>ne+.3?[0,1].map(i=>bota(t,{x:615+i*292,y:388,w:76,h:76,t0:ne+.3+i*.16,de:'perto',dur:.24,sd:i+3},()=>recorta(`<circle cx="38" cy="38" r="37" fill="${C.ver}"/>`)+txt('≠',38,60,64,{a:'middle',cor:C.pap}))).join(''):''))
   +poeTira(t,s.q('três')-.2,a,70,300,34,-2,'esq',{cor:C.tin,tin:C.am})+(t>ne?poeTira(t,ne+.1,b,78,800,484,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 2. o pedido e a frase que salva
(t,s)=>{const[a,b,c]=s.d,ju=s.c+.2,fr=s.f(1)-.15,su=s.q('sumir')-.2,co=s.f(2)-.1,ab=s.q('Conferir')-.25;
  return voo(t,[560,250,1.080],[fr,600,300,1.050,.8],[co,700,330,1.020,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +(t>ju?bota(t,{x:70,y:40,w:780,h:170,g:-.8,t0:ju,de:'esq',dur:.36,sd:4},()=>em(0,0,O.recado(t,'Renata',a,740,{z:42,n:Math.floor((t-ju)*3.200)+1}))):'')
   +(t>fr?bota(t,{x:90,y:256,w:900,h:260,g:.8,t0:fr,de:'esq',dur:.36,sd:5},()=>em(0,0,O.recado(t,'Renata',b,860,{z:46,n:Math.floor((t-fr)*3.900)+1,marcas:[[7,9,su]],cor:C.am,id:'a frase que salva'}))):'')
   +(t>co?bota(t,{x:690,y:356,w:560,h:260,g:1.500,t0:co,de:'baixo',dur:.38,z:.86,sd:6},()=>peca(corta(560,190,19,1.700),C.pap,lista(3,i=>lista(4,j=>`<path d="${corta(118,40,i*4+j+3,1)}" transform="translate(${26+j*130} ${22+i*54})" fill="${i===0?C.pet:'#e6dfcf'}"/>`)))+em(30,186,peca('M0 0H210L190 62H20Z','#e6dfcf',`<path d="M50 32H160" stroke="#b9ad93" stroke-width="12" stroke-linecap="round"/>`))+(t>ab?em(250,186+(t<ab+.2?14:0),peca('M0 0H270L248 72H22Z',C.tom,txt(c,135,49,48,{a:'middle',cor:C.pap}))):'')):''))},
// 3. doze, e ninguém de fora
(t,s)=>{const[a,b]=s.d,ni=s.f(1)-.15,n=Math.min(12,Math.max(0,Math.floor((doze(t)-s.c-.2)/.13)));
  return voo(t,[640,330,1.080],[ni,640,320,1,.7])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +PZ.map((p,i)=>bota(t,{x:88+(i%6)*188,y:166+Math.floor(i/6)*164,w:160,h:140,g:(i*7)%5-2,t0:s.c+.2+i*.13,de:'cima',dur:.26,sd:i+3,mudo:i%2},()=>O.caixa(p,i%3===1?'#8a5535':C.mad,36))).join(''))
   +bota(t,{x:380,y:24,w:520,h:130,t0:s.c+.1,de:'perto',dur:.3,sd:3},()=>{const r=tira(n<2?'1 pedido':n+a.slice(2),94,C.am,C.tin,12);return em(260-r.w/2,0,r.s)})+(t>ni?poeTira(t,ni+.05,b,58,640,478,-1.500,'baixo',{cor:C.pap}):'')},
// 4. a estrada de quatro dias úteis
(t,s)=>{const[a,b,D,c,e]=s.d,sa=s.q('saiu')-.2,te=s.q('terça')-.15,h=[s.q('Quarta')-.1,s.q('quinta')-.1,s.q('sexta')-.1,s.q('segunda')-.35],M=[1000,1500,2000,3150],ps=[[sa,460],[te,560],[h[0],M[0]],[h[1],M[1]],[h[2],M[2]],[h[3],M[3]]];
  let x=60;for(const[t0,v]of ps)x=mist(x,v,suave(lim((doze(t)-t0)/(v===M[3]?.7:.5))));
  const w=x-500,no=(X,g)=>em(X-w,0,g);
  return voo(t,[640,330,1.040],[h[0],640,320,1.080,.8],[h[3]+.5,640,320,1,.6])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,14,20,7)+em(-w*.25,0,O.nuvem(1)+em(900,60,O.nuvem(1.300))))+em(-w*.45%130,0,O.morros(420,'#8fae86',3,2900,-700))+O.pista(452,3000,w,-700)
   +no(150,em(0,170,recorta(`<path d="M0 90L190 0L380 90V290H0Z" fill="${C.pet}"/><path d="M60 130H320V290H60Z" fill="${C.noi}"/>`)+txt('Girassol',190,84,38,{a:'middle',cor:C.am})))
   +D.map((d,i)=>no(M[i]+10,em(-O.larguraNome(d,54)/2+230,190,O.placaNome(d,t>h[i]?i===3?C.tom:C.fol:C.pet,54,260))+(t>h[i]+.3?recorta(`<circle cx="230" cy="148" r="36" fill="${C.am}"/>`)+txt(i+1,230,166,52,{a:'middle'}):''))).join('')
   +no(2370,[0,1].map(i=>em(i*250,0,`<path d="M20 330h16v130h-16zM190 330h16v130h-16z" fill="#8d8a82"/>`+em(0,330,O.faixa(226,'',i+6))+em(48,216,O.calendario(['20','21'][i],'#8d8a82',58)))).join(''))
   +no(M[3]+430,em(0,120,recorta(`<path d="M0 40H270V340H0Z" fill="${C.ros}"/><path d="M-14 14H284V48H-14Z" fill="${C.mae}"/><path d="M104 250H166V340H104Z" fill="${C.tin}"/>${lista(6,i=>`<path d="M${28+(i%3)*80} ${76+Math.floor(i/3)*82}h54v56h-54z" fill="${C.am}"/>`)}`))+em(135-O.larguraNome(e,34)/2,80,O.placaNome(e,C.tin,34,30,C.am)))
   +em(390,330,O.caminhao(x*1.200,txt(a,212,130,100,{a:'middle'})),0,.6))
   +(t<h[0]?poeTira(t,te-.1,b,64,900,40,2,'dir',{cor:C.am,t1:h[0]-.05,para:'cima'}):'')+(t>h[2]+.35&&t<h[3]+.5?poeTira(t,h[2]+.35,c,60,900,40,-2,'dir',{cor:C.tin,tin:C.pap,t1:h[3]+.1,para:'cima'}):'')},
// 5. procure, e não corrija
(t,s)=>{const[a,b,L]=s.d,pr=s.c+.2,na=s.q('não',1)-.15,h=[s.q('Chegou')-.15,s.q('Entrega')-.15,s.q('Frete')-.15],D=[()=>em(22,34,O.calendario('21',C.fol,56),-4)+em(166,34,O.calendario('22',C.tom,56),4)+txt('chegou',87,208,32,{a:'middle',f:'l'})+txt('saiu',231,208,32,{a:'middle',f:'l'}),()=>em(24,38,O.calendario('dom',C.tin,52),-3,1.060)+em(196,50,O.ferramenta('porta',1.260)),()=>em(38,44,O.etiqueta('1.260',C.am,54),-4,1.240)];
  return voo(t,[640,300,1.060],[h[0],630,322,1.020,.8],[h[2],650,322,1.020,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +(t>pr?bota(t,{x:80,y:34,w:800,h:120,g:-.8,t0:pr,de:'esq',dur:.36,sd:4},()=>em(0,0,O.recado(t,'Renata',a,780,{z:46,n:Math.floor((t-pr)*3.200)+1}))):'')
   +L.map((x,i)=>t>h[i]?bota(t,{x:62+i*394,y:208,w:360,h:340,g:[-1.500,1,-1][i],t0:h[i],de:'baixo',dur:.36,sd:i+5},()=>peca(corta(356,332,i+17,1.800),C.pap,em(18,8,D[i]())+`<path d="${corta(356,86,i+27,1.300)}" transform="translate(0 246)" fill="${C.tin}"/>`+quebra(x,34,330,`700 34px ${TIT}`).map((l,j,q)=>txt(l,178,(q.length>1?280:300)+j*36,34,{a:'middle',cor:C.pap})).join(''))+em(326,18,O.alfinete(C.ver,.62))):'').join(''))
   +(t>na?bota(t,{x:880,y:40,w:340,h:120,g:5,t0:na,de:'perto',dur:.26,sd:7},()=>O.marcaCarimbo(b,58,C.pap)):'')},
// 6. dez, oito, oitenta por cento
(t,s)=>{const[a,b,c,d,e]=s.d,de=s.q('Dez')-.2,oi=s.q('Oito')-.2,pc=s.q('Oitenta')-.25,ru=s.f(2)-.15,q=suave(lim((doze(t)-ru)/1.500));
  return voo(t,[560,320,1.060],[pc,680,320,1.020,.8],[ru,660,350,1.040,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +PZ.slice(0,10).map((p,i)=>bota(t,{x:70+(i%5)*136,y:180+Math.floor(i/5)*150,w:130,h:112,g:(i*7)%5-2,t0:s.c+.1+i*.05,de:'cima',dur:.28,sd:i+3,mudo:i%3},()=>em(0,0,O.caixa('',t>oi+.5&&(i===4||i===8)?'#8e1f0c':t>oi?C.fol:C.mad),0,.84))+(t>oi+.3?i===4||i===8?em(134+(i%5)*136,250+Math.floor(i/5)*150,O.atraso(30)):certo(t,oi+.1+i*.05,134+(i%5)*136,252+Math.floor(i/5)*150,26,{cor:C.pap,esp:12,s:i,mudo:i%3}):'')).join('')
   +`<path d="M50 306H770M50 456H770" stroke="${C.mae}" stroke-width="16" stroke-linecap="round"/>`
   +(t>pc?bota(t,{x:810,y:170,w:380,h:250,g:3,t0:pc,de:'perto',dur:.3,sd:8},()=>peca(corta(376,240,9,2.200),C.am,txt(d,188,172,160,{a:'middle'}))):'')
   +(t>ru?em(mist(-420,700,q),478,O.caminhao(q*900,em(46,60,O.caixa('','#8a5535'),0,.95)+em(220,60,O.caixa('','#8a5535'),0,.95),C.mar),0,.42):''))
   +(t<de?poeTira(t,s.c+.1,a,60,420,40,-1.500,'esq',{cor:C.pap,t1:de-.05,para:'cima'}):poeTira(t,de,b,60,300,40,-1.500,'esq',{cor:C.pap}))+(t>oi?poeTira(t,oi,c,60,790,40,1.500,'dir',{cor:C.fol,tin:C.pap}):'')+(t>ru+.5?poeTira(t,s.q('fora')-.7,e,48,360,500,-1.500,'esq',{cor:C.tin,tin:C.pap}):'')},
// 7. primeiro a base, depois o painel
(t,s)=>{const[a,b,c]=s.d,ba=s.c+.15,pa=s.q('painel')-.35,la=s.f(1)-.1,ac=s.q('Ache')-.3,E=[[250,300],[520,400],[700,280],[900,420],[1040,320]],k=Math.max(0,(doze(t)-la-.5)*1.100),i=Math.min(4,Math.floor(k)),m=suave(lim((k-i)*1.800)),P=j=>j<0?[1300,200]:E[j],lx=mist(P(i-1)[0],P(i)[0],m),ly=mist(P(i-1)[1],P(i)[1],m);
  return t<la+.3?voo(t,[640,360,1.080],[pa,640,310,1,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
    +(t>ba?bota(t,{x:240,y:400,w:800,h:160,t0:ba,de:'baixo',dur:.36,t1:la-.03,para:'baixo',sd:4},()=>peca(corta(800,150,9,2),C.mad,lista(3,r=>lista(8,q=>`<path d="${corta(90,38,r*8+q+3,1)}" transform="translate(${20+q*96} ${14+r*44})" fill="${r?'#8a4f2d':C.mae}"/>`)))):'')
    +(t>pa?bota(t,{x:330,y:150,w:620,h:260,t0:pa,de:'cima',dur:.4,t1:la-.03,para:'cima',sd:5},()=>peca(corta(616,254,10,2),C.noi,em(120,126,O.medidor(.8*lim((t-pa-.3)/.6),88))+[70,120,100,160].map((h,j)=>`<path d="${corta(62,Math.round(h*lim((t-pa-.3-j*.08)/.4)+4),j+3,1)}" transform="translate(${270+j*80} ${212-h*lim((t-pa-.3-j*.08)/.4)})" fill="${[C.am,C.tom,C.ceu,C.fol][j]}"/>`).join(''))):''))
    +poeTira(t,ba+.1,a,60,350,34,-2,'esq',{cor:C.tin,tin:C.pap,t1:la-.05,para:'cima'})+(t>pa?poeTira(t,pa+.1,b,60,920,34,2,'dir',{cor:C.tom,tin:C.pap,t1:la-.05,para:'cima'}):'')
   :voo(t,[640,330,1.060],[ac,640,330,1,.8])(O.quadriculado()+bota(t,{x:130,y:170,w:1020,h:370,t0:la+.2,de:'baixo',dur:.36,sd:6},()=>O.planilha([180,250,250,290],[0,1,2,3,4,5].map(()=>['','','','']),{h:58,z:28,pinta:(r,j)=>j%2?'#f0eadb':0})+lista(6,r=>lista(4,j=>`<path d="M${70+[0,180,430,680][j]} ${88+r*58}h${[110,160+(r*37%50),150,190-(r*29%60)][j]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)))
     +E.map(([x,y],j)=>k>j+.6?recorta(`<circle cx="${x}" cy="${y}" r="24" fill="${C.ver}"/>`)+txt(j+1,x,y+12,34,{a:'middle',cor:C.pap}):'').join('')+em(lx,ly,O.lupa(66,'<circle r="66" fill="#fff" opacity=".22"/>')))
     +poeTira(t,la+.3,c,68,520,36,-2,'esq',{cor:C.tom,tin:C.pap})}];
CENAS['logistica-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['logistica-exemplo'].capa={cena:0,t:s=>s.fim-.35};}
