// Um painel que mostra a conta: a planilha é uma personagem de boca tapada que, enfim, responde.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const LIN=[['frutas','1.200'],['pães','980'],['leite','1.150'],['limpeza','850'],['total','4.180']],
 boca=(x,y,b,z=1)=>em(x,y,[`<path d="M-26-4q26 20 52 0" fill="none" stroke="${C.tin}" stroke-width="8" stroke-linecap="round"/>`,`<ellipse rx="26" ry="18" fill="${C.tin}"/><ellipse cy="8" rx="14" ry="7" fill="${C.tom}"/>`,'',`<path d="M-26 8q26-20 52 0" fill="none" stroke="${C.tin}" stroke-width="8" stroke-linecap="round"/>`][b],0,z),
 // a planilha que fala: rosto na faixa verde, números embaixo, cinco abas no pé
 plan=(t,{b=0,dx=0,dy=3,lin=LIN,pinta,abas=5,w=500,z=42,dorme=0}={})=>{const h=128+lin.length*62;return lista(abas,i=>em(14+i*96,h-10,peca(corta(90,54,i+3,1.400),[C.am,C.ceu,C.ros,C.mar,C.pap][i],txt(['Plan1','Plan2','cópia','final','final 2'][i],45,40,25,{a:'middle'}))))
  +peca(corta(w,h,21,1.600),C.pap,`<path d="M0 0H${w}V128H0Z" fill="${C.fol}"/>`+lin.map((l,i)=>{const y=128+i*62,k=pinta&&pinta(i);return(k?`<path d="M0 ${y}H${w}V${y+62}H0Z" fill="${k}"/>`:'')+`<path d="M0 ${y}H${w}" stroke="${C.cin}" stroke-width="3"/>`+txt(l[0],24,y+45,z,{f:'l'})+txt(l[1],w-24,y+46,z,{a:'end'})}).join('')+`<path d="M${n1(w*.52)} 128V${h}" stroke="${C.cin}" stroke-width="3"/>`+O.olhos(t,w*.36,w*.64,50,27,dx,dy,C.tin,dorme)+boca(w/2,100,b))},
 // só a cabeça dela, para caber em uma tela
 cabeca=(t,b=0,w=300,h=180,dx=0)=>`<path d="M0 0H${w}V${h*.58}H0Z" fill="${C.fol}"/><path d="M0 ${h*.58}H${w}V${h}H0Z" fill="${C.pap}"/><path d="M0 ${h*.79}H${w}M${w*.33} ${h*.58}V${h}M${w*.66} ${h*.58}V${h}" stroke="${C.cin}" stroke-width="4"/>`+O.olhos(t,w*.36,w*.64,h*.25,w*.07,dx,2)+boca(w/2,h*.45,b,w/440),
 fita2=()=>recorta(`<path d="M-104-26L104-32L98 24L-98 30Z" fill="${C.mar}"/>`)+`<path d="M-70-24L-60 24M-20-26L-10 26M36-28L46 24M84-28L90 20" stroke="#cdbb8d" stroke-width="4"/>`;
CENAS['office-excel-teoria']=[
// 1. chega uma planilha sem explicação
(t,s)=>{const L=s.d,p=s.q('planilha')-.55,ou=s.q('outra')-.4,ci=s.q('Cinco')-.3,ne=s.q('Nenhuma')-.3,q=s.q('desse')-.4,pe=s.q('perguntar')-.35;if(t>ci)[0,1,2,3,4].forEach(i=>t>ci+i*.13&&ev(ci+i*.13,'clique',.35));
  return voo(t,[640,344,1.035],[ci-.3,560,344,1.060,.8],[q,540,340,1.180,1.100])(areia()+O.madeira(604)
   +bota(t,{x:anda(t,[[q,890],[q+.7,720]]),y:290,w:290,h:320,t0:-9,sd:5},()=>quem(t,'teoria',1.060))
   +bota(t,{x:130,y:178,w:470,h:420,g:-1.500,t0:p,de:'cima',dur:.42,sd:4},()=>e2(plan(t,{b:t>ne+.1?2:3,dx:t>q?10:t>ou&&t<ci?-10:0,abas:Math.max(0,Math.min(5,Math.floor((t-ci)/.13)+1)),lin:[['aux','1.200'],['x 2','980'],['ver','1.150'],['???','850'],['','4.180']]}),.860)+(t>ne?em(215,86,fita2(),-5+(t>pe?Math.sin(t*16)*4:0),Math.max(.2,volta(lim((t-ne)/.25)))*.9):''))
   +bota(t,{x:14,y:400,w:110,h:190,t0:ou,t1:ci+.1,para:'baixo',de:'baixo',dur:.28,sd:7},()=>em(0,0,O.aceno('#8a5a3c',C.pet),Math.sin(t*12)*7))
   +poeTira(t,ci+.1,L[0],84,380,60,-3,'cima',{cor:C.am,t1:ne,para:'cima'})+poeTira(t,ne+.05,L[1],70,440,60,-2,'perto',{cor:C.tom,tin:C.pap,t1:q-.05,para:'cima'})
   +poeTira(t,pe,'?',150,690,186,9,'perto',{cor:C.pet,tin:C.pap}))},
// 2. a fita sai, e o painel encosta ao lado
(t,s)=>{const L=s.d,da=s.q('Dá')-.15,pn=s.q('painel')-.5,ex=s.q('explica')-.4,nu=s.q('número')-.35,ce=s.q('células')-.45,ac=s.q('acha')-.35,er=s.q('erro')-.5,Y=i=>160+(128+i*62+31)*.900,cor=i=>i===4?(t>nu?C.am:0):i===1&&t>ac+.3?'#f2b9ad':t>ce+i*.15?'#ffe9a8':0;
  return claro()+voo(t,[420,344,1.100],[pn,620,344,1.035,.8])(O.madeira(604)
   +[0,1,2,3].map(i=>O.via(`M560 ${n1(Y(i))}Q650 ${n1(Y(i))} 650 ${n1((Y(i)+Y(4))/2)}Q650 ${n1(Y(4))} 572 ${n1(Y(4))}`,i===1&&t>ac+.3?C.ver:C.mos,lim((t-ce-i*.15)/.4),9)).join('')
   +em(110,160,e2(plan(t,{b:t>da?t<da+.9||(t>ex&&Math.sin(t*9)>0)?1:0:2,dx:t>pn?9:0,pinta:cor}),.900))
   +(t<da+.02?em(335,250,fita2(),-5,.9):salta(t,da,.6,[335,250],[760,-120],120,()=>fita2(),{gira:200,fica:0}))
   +bota(t,{x:720,y:168,w:400,h:430,g:1,t0:pn,de:'dir',dur:.4,sd:6},()=>peca(corta(390,424,9,2),C.pap,`<path d="M0 0H390V80H0Z" fill="${C.tom}"/>`+txt('Claude',26,58,54,{cor:C.pap}))+(t>ex?em(26,104,O.balao('De onde vem 4.180?',330,42,C.ceu,C.tin,'dir')):'')+(t>ce+.3?em(26,262,tira('4 linhas',50,C.am,C.tin,4).s,-1):'')+(t>er-.1?em(26,344,tira('pães: 1.980',46,'#f2b9ad',C.ver,7).s,1):''))
   +poeTira(t,ex,L[0],76,330,66,-3,'cima',{cor:C.pet,tin:C.pap})+poeTira(t,ac,L[1],70,910,56,2,'cima',{cor:C.ver,tin:C.pap})
   +(t>ac?em(anda(t,[[ac,-60],[ac+.8,470],[ac+.9,470]]),Y(1)-6,O.bicho(t>ac+.9?0:t,C.ver,.720),t>ac+.9?Math.sin(t*30)*5:0)+em(anda(t,[[ac+.3,760],[er+.1,470]]),anda(t,[[ac+.3,520],[er+.1,Y(1)-4]]),O.lupa(70,O.bicho(t,C.ver,1),'le')):''))},
// 3. e se o frete subir?
(t,s)=>{const L=s.d,se=s.q('se',0)-.35,fr=s.q('frete')-.5,oi=s.q('oito')-.4,co=s.q('conta')-.3,T=[s.q('tabela')-.4,s.q('gráfico')-.4,s.q('modelo')-.35],f=s.q('fórmula')-.45,X=1280,k=suave(lim((t-fr)/1.900)),novo=[co-.25,co+.5],c=(a,b,h)=>t>h?b:a;novo.forEach(h=>t>h&&ev(h,'clique',.5));
  return voo(t,[620,344,1.035],[T[0]-.45,X+630,344,1.035,.9])(rosa()+`<path d="M560 700L760 590Q960 480 1080 420T1290 350Q1560 330 1800 700Z" fill="#c98f7d"/><path d="M560 700L760 590Q960 480 1080 420T1290 350Q1560 330 1800 700" fill="none" stroke="${C.pap}" stroke-width="12"/>`+O.madeira(604)+em(1500,0,O.madeira(604))
   +em(60,166,plan(t,{w:520,b:t>se&&t<se+.9?1:0,dx:9,abas:0,lin:[['vendas','42.000'],['produtos','26.000'],['frete',c('5.000','5.400',novo[0])],['sobra',c('11.000','10.600',novo[1])]],pinta:i=>{const h=[co,co+.15,novo[0],novo[1]][i];return t>h&&t<h+(i>1?99:.35)?i>1?C.am:'#ffe9a8':0}}))
   +em(mist(640,1010,k),mist(520,318,k)+Math.abs(Math.sin(t*13))*4,e2(O.caminhao(0,'',C.tom),.400),-25+k*2)
   +poeTira(t,se,L[0],130,900,72,-3,'perto',{cor:C.am,t1:oi,para:'cima'})+poeTira(t,oi+.05,L[1],130,860,72,3,'perto',{cor:C.tom,tin:C.pap})
   // tabela, gráfico e modelo
   +em(X,0,[0,1,2].map(i=>bota(t,{x:60+i*396,y:[176,190,176][i],w:360,h:290,g:[-2,1.500,-1.500][i],t0:T[i],de:'baixo',dur:.3,sd:i+4},()=>peca(corta(350,280,i+4,2),C.pap,[
      `<path d="M20 24H330V80H20Z" fill="${C.fol}"/>`+lista(3,j=>`<path d="M20 ${96+j*58}H330V${142+j*58}H20Z" fill="${j%2?C.pap:'#e5ecdb'}"/><path d="M38 ${119+j*58}h110M230 ${119+j*58}h82" stroke="${C.tin}" stroke-opacity=".5" stroke-width="13" stroke-linecap="round"/>`),
      lista(4,j=>{const a=[80,130,110,190][j]*volta(lim((t-T[1]-.25-j*.09)/.3));return`<path d="M${36+j*74} 250V${n1(250-a)}h54V250z" fill="${[C.ceu,C.am,C.ros,C.tom][j]}"/>`})+`<path d="M22 252H330" stroke="${C.tin}" stroke-width="8" stroke-linecap="round"/>`,
      `<path d="M92 90L175 190L258 90" fill="none" stroke="${C.tin}" stroke-width="8"/>`+em(22,36,tira('entra',44,C.ceu,C.tin,3).s)+em(212,36,tira('sai',44,C.ros,C.tin,4).s)+em(98,182,tira('sobra',50,C.am,C.tin,5).s)][i]))).join('')
     +poeTira(t,f,L[2],70,640,66,-1.500,'cima',{cor:C.fol,tin:C.pap})
     +bota(t,{x:280,y:490,w:720,h:96,g:-1,t0:f+.15,de:'baixo',dur:.28,sd:7},()=>peca(corta(710,90,8,1.800),C.pap,`<path d="M0 0H96V90H0Z" fill="${C.fol}"/>`+txt('fx',48,62,50,{a:'middle',cor:C.pap})+txt('= frete * 1,08'.slice(0,Math.max(0,Math.ceil((t-f-.35)*16))),124,63,56,{f:'l'})))))},
// 4. onde funciona e onde não
(t,s)=>{const L=s.d,T=[s.q('navegador')-.45,s.q('Windows')-.4,s.q('Mac')-.4],of=s.q('Office')-.5,cp=s.q('compra')-.35,n0=s.q('não',0)-.25,ce=s.q('celular')-.4,n1a=s.q('não',1)-.25,X=1280,XX=[60,466,872],
   tela=i=>[()=>O.janela(350,262,{end:'',barra:C.azu,sd:61},em(0,0,cabeca(t,0,350,214))),()=>e2(O.note(cabeca(t+1,0,428,258),460,290,C.pap,62),.780),()=>peca(corta(350,232,9,1.400),C.tin,em(14,14,cabeca(t+2,0,322,204)))+recorta(`<path d="M145 232H205L216 284H134Z" fill="${C.cin}"/><path d="M104 280H246V296H104Z" fill="${C.cin}"/>`)][i]();
  return voo(t,[640,344,1.035],[of,X+640,344,1.035,.9])(verde()+`<path d="M1260-700H4200V1500H1260Z" fill="#efc9bd"/>`+O.madeira(604)+em(1500,0,O.madeira(604))
   +(t<T[0]+.3?em(430,190,peca(corta(420,252,5,2),C.pap,cabeca(t,1,420,252))):'')
   +[0,1,2].map(i=>t>T[i]?bota(t,{x:XX[i],y:[140,136,128][i],w:360,h:300,g:[-1.500,1,-1][i],t0:T[i],de:i?'perto':'perto',dur:.3,sd:i+4},()=>tela(i))+poeTira(t,T[i]+.1,L[i],60,XX[i]+176,452,[-2,2,-2][i],'baixo',{cor:C.pap})+em(XX[i]+330,150,`<circle r="${n1(38*volta(lim((t-T[i]-.3)/.25)))}" fill="${C.fol}" stroke="${C.pap}" stroke-width="7"/>`+(t>T[i]+.45?`<path d="M-17 0l12 14 23-27" stroke="${C.pap}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:'')):'').join('')
   +em(X,0,em(110,150,recorta(`<path d="M10 0H410Q420 0 420 12V300Q420 312 410 312H10Q0 312 0 300V12Q0 0 10 0Z" fill="#d9cba8"/><path d="M150 312H270V348H150ZM96 346H324V372H96Z" fill="#c4b48c"/>`)+`<path d="M34 32H386V262H34Z" fill="#6d7a72"/>`+O.olhos(t,150,270,128,34,0,0,C.tin,1)+boca(210,200,3,1.200)+`<path d="M40 288H120" stroke="#b3a279" stroke-width="10" stroke-linecap="round"/><circle cx="376" cy="288" r="9" fill="#b3a279"/>`+e2(O.teia(150),1)+em(420,0,O.teia(110),90))
     +poeTira(t,of+.25,L[3],66,330,62,-2,'cima',{cor:C.pet,tin:C.pap})+poeTira(t,cp,'compra única',50,400,500,3,'baixo',{cor:C.mar})+xis(t,n0,320,310,120,{esp:36})
     +bota(t,{x:810,y:160,w:230,h:420,g:3,t0:ce,de:'dir',dur:.34,sd:6},()=>O.celular(em(0,0,cabeca(t,3,220,390)),220,410,C.pap,63))+poeTira(t,ce+.15,L[4],66,930,62,2,'cima',{cor:C.azu,tin:C.pap})+xis(t,n1a,925,370,116,{esp:36})))},
// 5. três passos para instalar
(t,s)=>{const L=s.d,T=[s.q('Suplementos')-.4,s.q('Procure')-.4,s.q('entre')-.4],cl=s.q('Página')-.1,A=s.q('Claude')-.3,ok=s.q('conta')-.2,fase=t>T[2]?2:t>T[1]?1:0,Y=[96,256,416];if(t>cl)ev(cl,'clique',.7);
  return claro()+voo(t,[900,344,1.160],[T[0]-.1,640,344,1.035,.8])(O.madeira(604)
   +em(660,100,O.janela(560,440,{tit:'planilha',barra:C.fol,sd:64},[
     ()=>['Arquivo','Página Inicial','Inserir'].map((x,i)=>(i===1?`<path d="M148 12H382V66H148Z" fill="${C.am}"/>`:'')+txt(x,[20,160,404][i],50,32,{f:'l'})).join('')+`<path d="M0 72H560" stroke="${C.cin}" stroke-width="5"/>`+lista(4,i=>`<path d="M${26+i*64} 100h46v46h-46z" fill="${C.cin}"/>`)+em(60,190,O.tecla('Suplementos',430,C.tom,t>cl&&t<cl+.2,66)),
     ()=>`<path d="M30 34H530V104H30Z" fill="#fff" stroke="${C.tin}" stroke-width="6"/>`+txt('Claude'.slice(0,Math.max(0,Math.ceil((t-T[1]-.25)*14)))+((t*3|0)%2?'|':''),50,86,50,{f:'l'})+(t>A+.2?em(30,134,peca(corta(500,170,7,1.800),'#fff',`<path d="M24 30H124V130H24Z" fill="${C.tom}"/>`+txt('Claude',150,76,54)+txt('da Anthropic',150,128,40,{f:'l'}))):'')+(t>T[1]+1?em(390,340,O.tecla('+',90,C.fol,0,60)):''),
     ()=>cabeca(t,t>ok?1:0,560,392)+bota(t,{x:330,y:90,w:200,h:290,t0:ok,de:'dir',dur:.3,sd:5},()=>peca(corta(200,284,8,2),C.pap,`<path d="M0 0H200V58H0Z" fill="${C.tom}"/>`+txt('Claude',18,42,38,{cor:C.pap})+`<path d="M20 90h150M20 124h110M20 158h140" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`))][fase]()))
   +(fase===0?em(anda(t,[[T[0],1260],[cl,1020]]),anda(t,[[T[0],560],[cl,390]]),O.cursor(1.100)):'')
   +T.map((h,i)=>t>h?em(92,Y[i]+50,`<circle r="${n1(44*volta(lim((t-h)/.25)))}" fill="${C.pet}" stroke="${C.pap}" stroke-width="7"/>`+txt(String(i+1),0,22,62,{a:'middle',cor:C.pap}))+(i===1?poeTira(t,h+.1,'Claude',66,290,Y[1]-34,2,'esq',{cor:C.am})+poeTira(t,A+.35,'da Anthropic',58,352,Y[1]+54,-1,'esq',{cor:C.am}):poeTira(t,h+.1,L[i],66,i?372:378,Y[i],[-2,0,-2][i],'esq',{cor:i?C.tom:C.ceu,tin:i?C.pap:C.tin})):'').join('')
   +(t>T[2]?bota(t,{x:690,y:372,w:150,h:200,t0:T[2]+.25,de:'cima',dur:.3,sd:3},()=>O.cracha('você',C.tom,44)):''))},
// 6. primeiro explique, depois corrija
(t,s)=>{const L=s.d,ou=s.q('ouro')-.35,T=[s.q('primeiro')-.3,s.q('depois')-.3],li=s.q('lista')-.4,mu=s.q('mude')-.55,ce=s.q('célula')-.3,bate=t>mu+.45&&t<mu+.75;if(bate)ev(mu+.45,'carimbo',.4);
  return areia()+voo(t,[900,344,1.160],[ou-.1,640,344,1.035,.8])(O.madeira(604)
   +em(780+(bate?Math.sin(t*50)*6:0),150,e2(plan(t,{b:t<T[1]?3:t>ce+.5?0:1,dx:t>li&&t<mu?-10:t>mu&&t<ce+.4?-6:0,dy:t>mu&&t<ce+.4?-10:3,abas:0,w:440,z:40,pinta:i=>i===1?'#f2b9ad':0}),.980))
   +(t>mu-.3?bota(t,{x:1080,y:262,w:110,h:130,t0:mu-.3,de:'perto',dur:.24,sd:5},()=>em(0,0,O.tranca(0,C.am),bate?Math.sin(t*50)*9:0)):'')
   +(t>ou?em(84,118,O.estrela(52*volta(lim((t-ou)/.3)),C.am),t*14):'')
   +poeTira(t,T[0],L[0],72,478,66,-2,'esq',{cor:C.am})+poeTira(t,T[1],L[1],72,430,184,1.500,'esq',{cor:C.fol,tin:C.pap})
   +bota(t,{x:100,y:308,w:500,h:280,g:-1,t0:li,de:'baixo',dur:.34,sd:7},()=>peca(corta(490,270,7,2),C.pap,['soma curta','preço repetido','data trocada'].map((x,i)=>t>li+.3+i*.22?em(50,54+i*80,O.bicho(t,[C.ver,C.am,C.fol][i],.480))+txt(x,104,70+i*80,50,{f:'l'}):'').join('')))
   +(t>mu-.05?em(anda(t,[[mu-.05,1420],[mu+.45,900],[mu+.7,960],[ce+.5,960],[ce+.9,1460]]),anda(t,[[mu-.05,90],[mu+.45,250],[mu+.7,210],[ce+.5,210],[ce+.9,40]]),O.ferramenta('chave',2),-20):'')+certo(t,ce+.35,560,330,62,{esp:26}))},
// 7. fecho
fecho(verde,'teoria',['Aprove','confira'],[250,330,384],62,'cinco',(t,o)=>bota(t,{x:400,y:430,w:260,h:180,t0:o,de:'baixo',dur:.28,sd:4},()=>em(110,70,O.lupa(66,O.bicho(t,C.ver,.900),'fe'))+em(240,132,O.bicho(t+1,C.am,.560),-30)))];
CENAS['office-excel-teoria'].vira={1:'corte',2:'dir',3:'baixo',4:'esq',5:'dir',6:'baixo'};
capa('office-excel-teoria',()=>areia()+O.madeira(604),['Pergunte',132,110,34,C.am,C.tin,-1.500],['à planilha',116,330,186,C.fol,C.pap,1.500],()=>em(46,352,e2(plan(1,{b:1,dx:8,lin:LIN.slice(0,2),abas:0}),.960),-2)+em(880,330,quem(1,'teoria',1.060)));}
