// O semáforo dos dados: os papéis andam sobre rodas até a conversa, e o sinal decide quem passa, quem lava e quem não vai.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const ST={pele:'#b87650',cabelo:'#2a1a12',tipo:'coque',roupa:C.ver,brinco:C.pap},GE=[GIRASSOL.renata,{pele:'#8a5638',cabelo:'#1b120d',tipo:'black',roupa:C.fol,gola:C.pap},GIRASSOL.paulo],
 // papel sobre rodas. g gira as rodas
 rodas=(s,w,cor=C.pap,tin=C.tin,z=46,g=0,h=112,x='')=>peca(corta(w,h,s.length+3,1.700),cor,txt(s,w/2,h*.63,z,{a:'middle',cor:tin})+x)+[w*.22,w*.78].map(a=>`<g transform="translate(${n1(a)} ${h+8}) rotate(${n1(g%360)})"><circle r="25" fill="${C.tin}" stroke="${C.pap}" stroke-width="3"/><path d="M0-17V17M-17 0H17" stroke="${C.cin}" stroke-width="6"/></g>`).join(''),
 conversa=(w=210,h=330)=>O.janela(w,h,{barra:C.tom,sd:77},em(22,28,peca(corta(w*.62,58,3,1.600),C.am,''))+em(w*.26,110,peca(corta(w*.62,84,5,1.600),C.pap,`<path d="M16 26h90M16 52h60" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`))+em(22,220,`<path d="M0 0H${w-50}V38H0Z" fill="#fff" stroke="${C.cin}" stroke-width="4"/>`)),
 // lava-rápido de dados
 lava=(t,on)=>recorta(`<path d="M0 0H330V60H0ZM0 50H44V372H0ZM286 50H330V372H286Z" fill="${C.azu}"/>`)+em(22,8,tira('limpeza',50,C.ceu,C.tin,5,6).s)+[[70,150],[260,150],[70,270],[260,270]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${n1(on?(i%2?-1:1)*t*420%360:0)})">${lista(8,k=>`<path d="M0 0L0-44" stroke="${[C.tom,C.am][k%2]}" stroke-width="13" stroke-linecap="round" transform="rotate(${k*45})"/>`)}<circle r="12" fill="${C.pap}"/></g>`).join(''),
 foto3=(z=1)=>e2(peca(corta(150,170,7,1.600),'#fff',`<path d="M12 12H138V128H12Z" fill="${C.mar}"/><path d="M12 12H138V30H12Z" fill="${C.tom}"/><path d="M24 48h70v22h-70zM52 82h74v30h-74z" fill="${C.pap}"/>`),z),
 mascara=(t,o)=>O.anda(t,{pele:'#d9a37c',cabelo:'#2b2b30',tipo:'topete',roupa:'#3b3b44',calca:C.tin,...o},'',0)+`<path d="M56 124q44-14 88 0v24q-44 12-88 0z" fill="${C.tin}"/><circle cx="82" cy="136" r="6" fill="#fff"/><circle cx="118" cy="136" r="6" fill="#fff"/>`;
CENAS['seguranca-diaria-teoria']=[
// 1. pare e olhe
(t,s)=>{const L=s.d,na=s.q('na')-.3,pa=s.q('pare')-.3,co=s.q('cor')-.65,T=Math.min(t,pa+.2),d=(T-s.c)*140+(t>pa+.2?Math.sin(lim((t-pa-.2)/.25)*3.1416)*16:0),X=[330,70,-170],g=(T-s.c)*330,k=t<pa?-1:t<co?0:[2,1,0][Math.floor((t-co)/.42)%3];if(t>pa)ev(pa+.1,'clique',.9);
  return claro()+voo(t,[500,344,1.120],[na,640,344,1.035,.9])(O.morros(540,'#b9cdb0',4,2600,-500)+O.pista(544,4200,0,-900)
   +em(1030,212,conversa())+poeTira(t,na+.1,'conversa',46,1130,142,-2,'cima',{cor:C.tom,tin:C.pap})+em(884,206,O.semaforo(k),t>pa&&t<pa+.3?Math.sin(t*50)*2:0)
   +bota(t,{x:490,y:206,w:310,h:340,t0:pa-.25,de:'baixo',dur:.28,sd:7},()=>quem(t,'teoria',1.020))+(t>pa-.05?em(778,anda(t,[[pa-.05,470],[pa+.14,286]]),O.aceno('#b87650',C.ver),8,1.160):'')
   +[['contrato',214,46],['foto',136,54],['lista',150,54]].map(([x,w,z],i)=>em(X[i]+d+(t>pa+.2?[0,0,0][i]:0),428-Math.abs(Math.sin(T*9+i))*4,rodas(x,w,C.pap,C.tin,z,g))).join('')
   +poeTira(t,co,L[0],80,350,70,-2,'cima',{cor:C.am}))},
// 2. passa, lava, não vai
(t,s)=>{const L=s.d,V=s.q('Verde')-.25,A=s.q('Amarelo')-.35,R=s.q('Vermelho')-.35,ir=s.q('Pode')-.2,tg=[s.q('cliente')-.35,s.q('pessoa')-.35,s.q('empresa')-.35],li=s.q('Limpe')-.35,nv=[s.q('senha')-.5,s.q('CPF')-.3,s.q('documento')-.5,s.q('exame')-.35],na=s.q('Não',1)-.35,nu=s.q('Nunca')-.3,k=t>R?0:t>A?1:2,
   v1=anda(t,[[V,-320],[V+.8,560],[ir,560],[ir+.7,1130]]),v2=anda(t,[[V+.5,-300],[V+1.300,300],[ir+.1,300],[ir+.95,1130]]),
   ya=anda(t,[[A+.1,-320],[A+.8,270],[li+.1,270],[li+.5,600],[li+.95,620],[li+1.350,1130]]),lavado=lim((t-li-.5)/.4),
   RV=[['senha',156,[470,430]],['CPF',124,[326,430]],['documento',236,[392,292]],['exame',164,[430,154]]];
  return areia()+voo(t,[600,344,1.080],[V+1,640,344,1.035,1])(O.pista(544,4200,0,-900)
   +(t<A+.2?em(v2,428,rodas('notícia',180,C.fol,C.pap,48,v2*2))+em(v1,428,rodas('cardápio',214,C.fol,C.pap,48,v1*2)):'')
   +(t>A&&t<R+.2?em(ya,428,rodas('contrato',222,C.am,C.tin,50,ya*2))+tg.map((h,i)=>t>h&&lavado<1?em(ya+[-16,76,-6][i],[372,316,260][i]+lavado*[330,360,390][i],tira(['cliente','pessoa','empresa'][i],42,C.ver,C.pap,i+3).s,[-4,3,-2][i]+lavado*[50,-60,40][i],Math.max(.1,volta(lim((t-h)/.22)))):'').join('')+(lavado>=1?O.brilho(t,[[ya+20,410,26],[ya+210,400,22],[ya+110,380,18]],'#fff'):''):'')
   +(t>A+.6&&t<R+.4?bota(t,{x:580,y:172,w:340,h:380,t0:A+1,t1:R,para:'cima',de:'cima',dur:.3,sd:5},()=>lava(t,t>li)):'')
   +em(1030,212,conversa())
   // barreira: os vermelhos batem e empilham
   +(t>R?bota(t,{x:694,y:250,w:70,h:300,t0:R+.15,de:'cima',dur:.26,sd:4},()=>recorta(`<path d="M14 0H50V296H14Z" fill="${C.tin}"/>`)+em(-2,20,peca('M0 0H68V56H0Z',C.ver,`<path d="M12 28H56" stroke="#fff" stroke-width="15"/>`))+em(-2,110,peca('M0 0H68V56H0Z',C.ver,`<path d="M12 28H56" stroke="#fff" stroke-width="15"/>`)))
     +RV.map(([x,w,[a,b]],i)=>{const h=nv[i],q=lim((t-h)/.28);if(t>h)ev(h+.26,'carimbo',.5);return t>h?em(q<1?mist(-240,690-w,q):anda(t,[[h+.28,690-w],[h+.55,a]]),q<1?430:anda(t,[[h+.28,430],[h+.42,b-46],[h+.58,b]]),rodas(x,w,C.ver,C.pap,46,q<1?q*900:0),q>=1&&t<h+.6?-Math.sin((t-h-.28)/.32*3.1416)*14:0):''}).join(''):'')
   +em(44,96,O.semaforo(k),0,1.360)
   +[V,A,R].map((h,i)=>poeTira(t,h,L[i],78,420,50,[-2,1.500,-1.500][i],'cima',{cor:[C.fol,C.am,C.ver][i],tin:i===1?C.tin:C.pap,t1:[A,R,99][i],para:'dir'})).join('')
   +poeTira(t,na,'não vai',78,905,76,-3,'perto',{cor:C.pap,tin:C.ver})+(t>nu?ev(nu,'carimbo',.9)||xis(t,nu,1134,390,92,{esp:30}):''))},
// 3. o mural
(t,s)=>{const L=s.d,im=s.q('Imagine')-.3,pr=s.q('pregado')-.35,mu=s.q('mural')-.4,da=s.q('Daria')-.35,en=s.q('não')-.45,x=[230,640,1050],vira=t>da;
  return O.cortica()+voo(t,[640,300,1.240],[mu-.1,640,344,1.035,.9])(em(-400,-30,peca(corta(2100,64,4,2),C.mae,''))
   +em(50,92,O.folha(210,190,{tit:'aniversários',linhas:4,y0:78,passo:28,cor:C.ceu}),-4)+em(150,104,O.alfinete(C.azu,.550))+em(1010,100,O.folha(210,190,{tit:'cardápio',linhas:4,y0:78,passo:28,cor:C.am,sd:8}),4)+em(1116,112,O.alfinete(C.fol,.550))
   +em(anda(t,[[im,640],[im+.1,640],[pr+.1,640]])-200,anda(t,[[s.c,150],[im,150],[pr-.1,122],[pr+.1,96]]),peca(corta(400,300,6,2),C.pap,txt('salários',200,70,64,{a:'middle'})+lista(3,i=>`<path d="M30 ${112+i*58}H370" stroke="${C.cin}" stroke-width="3"/>`+txt(['Ana','Davi','Bia'][i],40,158+i*58,44)+`<path d="M200 ${128+i*58}h${[150,110,140][i]}v30h-${[150,110,140][i]}z" fill="${C.ver}"/>`)),t<pr?Math.sin(t*3)*3:-1.500)+(t>pr?em(640,anda(t,[[pr,-60],[pr+.16,120]]),O.alfinete(C.ver,.900)):'')+(t>pr?ev(pr+.14,'carimbo',.8)||'':'')
   +poeTira(t,mu,L[0],70,190,300,-3,'esq',{cor:C.tom,tin:C.pap})
   +[0,1,2].map(i=>{const h=mu+.1+i*.14;return t>h?em(0,anda(t,[[h,260],[h+.3,0]])-(t>da+i*.1&&t<da+.3+i*.1?Math.sin((t-da-i*.1)/.3*3.1416)*24:0),t>da+.14+i*.1?em(x[i]-122,392,gente(t,GE[i],{boca:4,olha:[1,0,-1][i]},1.020)):O.costas(x[i],500,GE[i].pele,GE[i].cabelo,{c:['liso','cacho','curto'][i],b:GE[i].roupa},1.240)):''}).join('')
   +poeTira(t,da+.2,'daria problema?',52,1022,300,2,'dir',{cor:C.am,t1:en-.05,para:'dir'})+xis(t,en+.3,640,246,128,{esp:30})+poeTira(t,en,'não vai assim',56,1036,300,2,'dir',{cor:C.ver,tin:C.pap}))},
// 4. uma porta dentro da outra
(t,s)=>{const L=s.d,cl=s.q('Claude',0)-.35,se=s.q('senha')-.35,pr=s.q('própria')-.3,en=s.q('entrada')-.35,em1=s.q('e-mail',0)-.4,qm=s.q('Quem')-.45,ab=s.q('abre')-.1,a2=s.q('abrir')-.1,po=s.q('Por')-.2,ve=s.q('verificação')-.3,du=s.q('duas')-.35,et=s.q('etapas')-.2,
   xi=anda(t,[[qm,-260],[ab+.1,290],[ab+.5,330],[a2,740],[a2+.3,790],[po,790],[po+.6,-20],[et+.25,-20],[et+.5,190],[et+.75,60]]),p1=anda(t,[[ab-.3,0],[ab+.1,1],[po+.1,1],[po+.5,0]]),p2=anda(t,[[a2-.3,0],[a2+.1,1],[po,1],[po+.35,0]]);if(t>et+.45)ev(et+.46,'carimbo',.9);
  return verde()+voo(t,[960,370,1.300],[en-.1,640,344,1.035,.9])(O.madeira(604)+`<path d="M-900 604H3000V596H-900Z" fill="${C.mae}"/>`
   +em(890,236,e2(O.porta(p2,C.tom),1.020))+poeTira(t,cl,L[1],60,1000,152,-2,'cima',{cor:C.am})
   +(t>se&&t<en?em(950,370,O.tranca(0,C.cin),0,Math.max(.1,volta(lim((t-se)/.22)))):'')+xis(t,pr,1000,432,74,{esp:24,t1:en-.1})
   +bota(t,{x:400,y:232,w:240,h:372,t0:en,de:'baixo',dur:.34,sd:6},()=>e2(O.porta(p1,C.azu),1.030))+poeTira(t,em1,L[0],60,514,148,2,'cima',{cor:C.ceu})
   +(t>em1+.2&&t<po+.3?seta(t,em1+.3,[650,400],[750,350],[866,400],{cor:C.tom,esp:18,ponta:40}):'')
   +(t>qm?em(xi,192,mascara(t,{}),0,.840):'')
   +bota(t,{x:452,y:380,w:130,h:150,t0:ve,de:'perto',dur:.22,sd:4},()=>O.tranca(0,C.am))+bota(t,{x:566,y:330,w:120,h:210,g:5,t0:du,de:'dir',dur:.28,sd:5},()=>e2(O.celular(`<path d="M0 0H200V390H0Z" fill="#dfeee3"/>`+txt('código',100,140,50,{a:'middle'})+[0,1,2,3].map(i=>`<circle cx="${46+i*36}" cy="210" r="13" fill="${t>et+i*.07?C.fol:C.cin}"/>`).join(''),200,390,C.pap,63),.540))
   +poeTira(t,du+.1,L[2],74,264,50,-2,'esq',{cor:C.tom,tin:C.pap})+certo(t,et+.7,714,330,46,{esp:22}))},
// 5. o link desliga, a cópia fica
(t,s)=>{const L=s.d,li=s.q('link',0)-.5,pu=s.q('público')-.35,cv=s.q('conversa')-.3,de=s.q('Desligar')-.35,l2=s.q('link',1)-.15,nv=s.q('novas')-.5,ma=s.q('Mas')-.3,co=s.q('cópias')-.45,f=suave(lim((t-l2)/.35)),x=[724,900,1076];if(t>l2)ev(l2,'clique',1);
  return claro()+voo(t,[440,344,1.100],[cv-.4,640,344,1.035,.8],[co-.2,740,344,1.085,.8])(O.madeira(604)
   +em(220,150,peca(corta(410,400,5,2),C.mae,`<path d="M20 20H390V380H20Z" fill="${C.pap}"/>`+em(44,44,peca(corta(230,76,3,1.600),C.am,`<path d="M20 28h150M20 52h100" stroke="${C.tin}" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`))+em(120,146,peca(corta(250,110,5,1.600),C.ceu,`<path d="M20 30h200M20 56h170M20 82h110" stroke="${C.tin}" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`))+em(44,284,peca(corta(200,70,6,1.600),C.am,`<path d="M20 34h130" stroke="${C.tin}" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`))
     +(f>0?`<path d="M20 20H390V${n1(20+360*f)}H20Z" fill="#5b6d76"/>`+lista(9,i=>20+i*40<20+360*f?`<path d="M20 ${20+i*40}H390" stroke="#3f4d54" stroke-width="5"/>`:''):'')))
   +poeTira(t,li,L[0],66,424,66,-2,'cima',{cor:t>l2?C.cin:C.tom,tin:t>l2?C.tin:C.pap})
   +em(70,320,O.chaveLiga(1-f,C.fol),0,1.160)+(t>de&&t<l2+.5?em(anda(t,[[de,420],[l2-.05,150],[l2+.15,156]]),anda(t,[[de,640],[l2-.05,330],[l2+.15,420]]),O.dedo('#b87650',C.ver),0,.700):'')
   +x.map((a,i)=>{const h=cv-.2+i*.14;return t>h?em(0,anda(t,[[h,280],[h+.28,0]]),em(a,386,gente(t,GE[i],{olha:-1,boca:t>ma?0:1},.820))):''}).join('')
   +x.map((a,i)=>salta(t,cv+.35+i*.2,.5,[420,300],[a+26,anda(t,[[co,210],[co+.3,186]])],120,()=>foto3(1),{gira:0})).join('')
   +(t>nv&&t<ma+.3?em(anda(t,[[nv,-240],[nv+.45,190],[ma-.1,190],[ma+.25,-260]]),280,O.anda(t,{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.am},'',0),0,.660)+xis(t,nv+.5,424,350,90,{esp:28,t1:ma}):'')
   +poeTira(t,co,L[1],78,930,66,2,'cima',{cor:C.am})+(t>co+.2?risca(t,co+.3,.5,laco(976,272,290,128,5,1),{cor:C.tom,esp:13,s:4}):''))},
// 6. fecho
fecho(areia,'teoria',['limpe','proteja'],[270,322,330],60,'planilha',(t,o)=>bota(t,{x:430,y:426,w:210,h:170,g:-3,t0:o-.1,de:'baixo',dur:.28,sd:4},()=>peca(corta(200,160,4,1.600),C.pap,lista(4,i=>`<path d="M0 ${i*40}H200V${i*40+40}H0Z" fill="${i?i%2?C.pap:'#dfe9d3':C.fol}"/><path d="M16 ${i*40+20}h${[60,76,54,70][i]}M110 ${i*40+20}h${[60,40,66,50][i]}" stroke="${i?C.cin:C.pap}" stroke-width="11" stroke-linecap="round"/>`)))+bota(t,{x:660,y:440,w:150,h:150,t0:o+.25,de:'cima',dur:.28,sd:5},()=>O.balde(C.azu)))];
CENAS['seguranca-diaria-teoria'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
capa('seguranca-diaria-teoria',()=>claro()+O.pista(560,4200,0,-900),['O semáforo',126,36,32,C.tom,C.pap,-1.500],['dos dados',124,300,186,C.am,C.tin,1.500],()=>em(60,330,O.semaforo(2),-3,.900)+em(216,424,rodas('foto',150,C.fol,C.pap,56,0))+em(386,424,rodas('lista',140,C.fol,C.pap,52,0))+em(890,326,quem(1,'teoria',1.060)));}
