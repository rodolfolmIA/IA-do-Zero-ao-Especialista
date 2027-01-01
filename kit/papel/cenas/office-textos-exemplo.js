// O contrato que voltou diferente: ele chega disfarçado, e cada achado arranca uma peça do disfarce.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const ADV={pele:'#8a5a3c',cabelo:'#1c1512',tipo:'coque',roupa:C.tin,gola:C.pap,brinco:1,oculos:1},
 oc=()=>`<g fill="#fff" fill-opacity=".3" stroke="${C.tin}" stroke-width="13"><circle cx="-54" cy="0" r="42"/><circle cx="54" cy="0" r="42"/></g><path d="M-13-6q13-12 26 0" stroke="${C.tin}" stroke-width="12" fill="none"/><path d="M-84-52q30-14 60 0M24-52q30-14 60 0" stroke="${C.tin}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
 nz=()=>recorta(`<path d="M-13-44Q-18 16-32 24Q0 50 32 24Q18 16 13-44Z" fill="${C.ros}"/>`),
 bg2=()=>recorta(`<path d="M0 0Q-28-12-58 14Q-76 28-94 16Q-74 50-38 36Q-12 28 0 16Q12 28 38 36Q74 50 94 16Q76 28 58 14Q28-12 0 0Z" fill="${C.tin}"/>`),
 // o contrato que é gente. d = [óculos, nariz, bigode]
 con=(t,{d=[1,1,1],b=0,dx=0,dy=2,cai=0}={})=>peca(corta(350,440,9,2),C.pap,txt('Contrato',34,64,56)+`<path d="M34 80H226" stroke="${C.tin}" stroke-width="6"/>`+lista(4,i=>`<path d="M34 ${322+i*30}h${[270,240,282,170][i]}" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`)+O.olhos(t,121,229,160,27,dx,dy)+(d[2]&&!b?'':[`<path d="M138 262q36 26 74 0" stroke="${C.tin}" stroke-width="9" fill="none" stroke-linecap="round"/>`,`<ellipse cx="175" cy="270" rx="24" ry="17" fill="${C.tin}"/>`,`<path d="M138 276q36-26 74 0" stroke="${C.tin}" stroke-width="9" fill="none" stroke-linecap="round"/>`][b]))+(d[0]?em(175,160,oc()):'')+(d[1]?em(175,206,nz()):'')+(d[2]?em(175,232+cai,bg2(),cai*.8):'');
CENAS['office-textos-exemplo']=[
// 1. o contrato entra disfarçado
(t,s)=>{const L=s.d,c=s.q('contrato')-.5,so=s.q('ajustes')-.6,me=s.q('mesmo')-.55,di=s.q('diretoria')-.4,am=s.q('amanhã')-.5,P=anda(t,[[c,66],[c+1.100,250]]),zz=anda(t,[[c,.46],[c+1.100,1]]),pula=t>c&&t<c+1.300?-Math.abs(Math.sin((t-c)*9.700))*40:0;
  return areia()+voo(t,[640,344,1.035],[me,450,300,1.300,.9],[di,640,344,1.035,.8])(O.madeira(604)
   +em(40,246,O.porta(t<c+1.500?lim((t-s.c+.3)/.4):1-lim((t-c-1.500)/.3),C.fol,C.pet))
   +bota(t,{x:900,y:296,w:280,h:314,t0:-9,sd:5},()=>quem(t,'exemplo',1.030))
   +(t>c?em(P,596-446*zz+pula*zz,con(t,{dx:t>me&&t<di?Math.sin(t*5)*13:t>so?9:6,b:0,cai:t>me+.5?8*lim((t-me-.5)/.2):0}),t<c+1.300?Math.sin((t-c)*9.700)*5:-1,zz):'')
   +poeTira(t,so,L[0],70,700,58,-2,'perto',{cor:C.ceu,t1:me-.05,para:'cima'})
   +(t>am?bota(t,{x:640,y:150,w:200,h:220,g:4,t0:am,de:'cima',dur:.3,sd:4},()=>e2(O.calendario('1',C.tom,80),1.450))+poeTira(t,am+.15,'amanhã',78,830,74,2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. a comparação arranca o disfarce
(t,s)=>{const L=s.d,cp=s.q('comparação')-.4,du=s.q('duas')-.35,T=[s.q('índice')-.45,s.q('aviso')-.45,s.q('multa')-.4],mu=s.q('mudou')-.35,tr=s.q('triplicou')-.3,no=s.q('noventa')-.4,db=s.q('dobrou')-.4,H=[mu,tr,db],Y=[92,256,420],d=H.map(h=>t<h?1:0),x0=anda(t,[[T[0]-.1,760],[T[0]+.5,850]]);
  return claro()+voo(t,[640,344,1.035],[T[0],620,344,1.045,.7])(O.madeira(604)
   +bota(t,{x:130,y:146,w:360,h:450,g:-1.500,t0:-9,t1:T[0],para:'esq',sd:4},()=>peca(corta(350,440,6,2),C.mar,txt('Contrato',34,64,56)+`<path d="M34 80H226" stroke="${C.tin}" stroke-width="6"/>`+txt('ano passado',34,134,42,{f:'l'})+lista(8,i=>`<path d="M34 ${180+i*32}h${[270,240,282,210,262,280,230,170][i]}" stroke="#c9b98f" stroke-width="14" stroke-linecap="round"/>`)))
   +em(x0,146,con(t,{d,dx:-8,b:t>db?2:t>mu?1:0}),1)
   +(t>cp&&t<T[0]+.1?em(anda(t,[[cp,40],[du,360],[T[0]-.2,900]]),anda(t,[[cp,520],[du,360],[T[0]-.2,360]]),O.lupa(88,txt('=',0,40,120,{a:'middle',cor:C.ver}),'x2')):'')
   +T.map((h,i)=>t>h?poeTira(t,h,L[i],66,[214,164,160][i],Y[i],[-2,1.500,-1.500][i],'esq',{cor:[C.am,C.ceu,C.ros][i]}):'').join('')
   // índice trocado
   +bota(t,{x:400,y:84,w:170,h:110,t0:T[0]+.15,de:'cima',dur:.26,sd:3},()=>peca(corta(164,100,3,2),C.pap,txt('IPCA',82,68,52,{a:'middle'})))+(t>mu-.1?seta(t,mu-.1,[580,138],[604,128],[632,138],{cor:C.ver,esp:14,ponta:28}):'')+bota(t,{x:650,y:84,w:190,h:110,t0:mu,de:'cima',dur:.26,sd:4},()=>peca(corta(184,100,4,2),C.tom,txt('IGP-M',92,68,52,{a:'middle',cor:C.pap})))
   // trinta vira noventa
   +[0,1,2].map(i=>bota(t,{x:370+i*152,y:244,w:150,h:120,g:(i-1)*2,t0:i?tr+i*.14:T[1]+.15,de:'cima',dur:.24,sd:i+3},()=>peca(corta(140,110,i+3,1.800),i?C.tom:C.pap,`<path d="M0 0H140V28H0Z" fill="${C.pet}"/>`+txt('30',70,92,62,{a:'middle',cor:i?C.pap:C.tin})))).join('')+(t>no?em(604,362,tira('90 dias',52,C.ver,C.pap,4).s,-2):'')
   // multa em dobro
   +em(390,560,O.moedas(t>T[2]+.1?3:0))+(t>db?em(560,560,O.moedas(Math.min(6,Math.ceil((t-db)*18))))+poeTira(t,db+.2,'2 x',72,760,470,3,'perto',{cor:C.ver,tin:C.pap}):'')
   // as peças voam
   +H.map((h,i)=>t>h?salta(t,h,.8,[x0+175,146+[160,206,232][i]],[x0+[460,-120,470][i],-160+i*40],160,()=>[oc,nz,bg2][i](),{gira:[200,-260,300][i],fica:0}):'').join(''))},
// 3. a proposta às claras, com o motivo ao lado
(t,s)=>{const L=s.d,pr=s.q('proposta')-.45,du=s.q('duas')-.3,co=s.q('controle')-.4,li=s.q('ligado')-.25,cm=s.q('comentário')-.45,mo=s.q('motivo')-.35,ca=s.q('cada')-.35,ou=s.q('outra')-.45,ve=s.q('vê')-.3,R=[['5. Reajuste','IGP-M','IPCA','O índice de antes'],['9. Aviso','90 dias','30 dias','O prazo de antes']];if(t>li)ev(li,'clique',.8);
  return verde()+voo(t,[480,344,1.045],[cm-.1,640,344,1.035,.8])(O.madeira(604)
   +em(60,168,peca(corta(600,430,7,1.800),C.pap,R.map((r,i)=>{const y=i*214,on=t>du+i*.35;return txt(r[0],36,y+64,54)+(on?`<path d="M30 ${y+90}h260v76h-260z" fill="#f2b9ad"/>`+txt(r[1],46,y+146,54,{cor:C.ver})+`<path d="M40 ${y+130}h${n1(238*lim((t-du-i*.35-.1)/.25))}" stroke="${C.ver}" stroke-width="9" stroke-linecap="round"/>`+(t>li+.1+i*.25?`<path d="M310 ${y+90}h260v76h-260z" fill="#c9dcb4"/>`+txt(r[2],326,y+146,54,{cor:'#3f6233'}):''):`<path d="M36 ${y+110}h440M36 ${y+150}h360" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)}).join('')),-.500)
   +poeTira(t,pr,L[0],74,280,52,-2,'cima',{cor:C.fol,tin:C.pap})
   +bota(t,{x:700,y:160,w:130,h:210,t0:co,t1:cm,para:'dir',de:'dir',dur:.3,sd:5},()=>e2(O.chaveLiga(suave(lim((t-li)/.2)),C.fol),1.350))
   +R.map((r,i)=>{const h=i?ca:cm;return t>h?`<path d="M640 ${290+i*214}C680 ${290+i*214} 680 ${226+i*170} 730 ${226+i*170}" fill="none" stroke="${C.mos}" stroke-width="9" stroke-dasharray="18 12"/>`+bota(t,{x:724,y:150+i*170,w:360,h:150,g:i?1:-1,t0:h,de:'dir',dur:.28,sd:i+3},()=>peca(corta(350,140,i+3,2),C.am,quebra(r[3],50,300,`700 50px ${TIT}`).map((l,k)=>txt(l,28,62+k*54,50)).join(''))):''}).join('')
   +poeTira(t,mo,L[1],74,900,56,2,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x:1014,y:400,w:200,h:220,t0:ou,de:'dir',dur:.34,sd:6},()=>gente(t,TRES.otavio,{olha:-1,boca:t>ve?2:0},.740)))},
// 4. perguntas certas para a advogada
(t,s)=>{const L=s.d,ve=s.q('vez')-.35,pa=s.q('parecer')-.35,pe=s.q('pedi')-.3,pg=s.q('perguntas')-.35,mu=s.q('multa')-.4,va=s.q('dois')-.6,re=s.q('renovação')-.55,po=s.q('pode')-.35,el=s.q('Ela')-.4,ta=s.q('tarde')-.9,X=1280;
  return rosa()+voo(t,[640,344,1.035],[mu-.1,600,344,1.060,.7],[re,X+640,344,1.035,.9])(O.madeira(604)+em(1500,0,O.madeira(604))
   +bota(t,{x:440,y:110,w:360,h:470,g:-2,t0:s.c-.1,t1:mu-.05,para:'baixo',de:'cima',dur:.3,sd:5},()=>peca(corta(350,450,5,2),C.pap,txt('Parecer',36,76,68)+`<path d="M36 96H256" stroke="${C.tin}" stroke-width="7"/>`+lista(8,i=>`<path d="M36 ${140+i*34}h${[270,280,240,284,262,280,230,170][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)))+xis(t,pa+.35,610,340,140,{esp:38,t1:mu-.1})
   +[0,1].map(i=>bota(t,{x:[120,880][i],y:200,w:230,h:290,g:i?5:-5,t0:pg+i*.15,t1:mu-.05,para:'cima',de:'baixo',dur:.28,sd:i+3},()=>peca(corta(220,280,i+3,2),[C.am,C.ceu][i],txt('?',110,220,230,{a:'middle'})))).join('')
   +bota(t,{x:300,y:180,w:580,h:430,t0:mu,de:'baixo',dur:.34,sd:6},()=>O.balanca(-suave(lim((t-mu-.3)/.5))*.9,em(-62,-4,O.moedas(4)),''))+(t>mu+.3?em(250,516,tira('nós',50,C.pet,C.pap,3).s)+em(880,516,tira('eles',50,C.pet,C.pap,4).s):'')
   +poeTira(t,va,L[0],72,600,62,-1.500,'cima',{cor:C.am})
   // a renovação que gira sozinha
   +em(X,0,em(1040,anda(t,[[re,130],[ta,150],[s.fim,330]]),O.sol(62,C.tom))+`<path d="M780 604Q1000 380 1400 470V604Z" fill="#d99a86"/>`+O.madeira(604)
     +em(330,360,`<g transform="rotate(${n1(t*70)})"><path d="M0-190A190 190 0 1 1-164-96" fill="none" stroke="${C.pap}" stroke-width="50" stroke-linecap="round"/><path d="M0-190A190 190 0 1 1-164-96" fill="none" stroke="${C.azu}" stroke-width="32" stroke-linecap="round"/><path d="M-4-250L74-188L-4-128Z" fill="${C.azu}" stroke="${C.pap}" stroke-width="9" transform="rotate(-62)"/></g>`+em(-80,-104,e2(O.contrato('Contrato',{linhas:4}),.620)))
     +poeTira(t,po,L[1],88,420,58,-2,'cima',{cor:C.tom,tin:C.pap})
     +bota(t,{x:870,y:290,w:290,h:320,t0:el,de:'baixo',dur:.34,sd:5},()=>gente(t,ADV,{olha:-1,boca:2},1.060))+bota(t,{x:610,y:190,w:300,h:190,t0:el+.35,de:'perto',dur:.28,sd:4},()=>O.balao('Duas respostas',270,56,C.pap,C.tin,'dir'))))},
// 5. quatro slides, conta refeita, doze minutos
(t,s)=>{const L=s.d,mo=s.q('modelo')-.35,qu=s.q('quatro')-.4,T=[s.q('pedido')-.35,s.q('mudança')-.35,s.q('custo',0)-.3,s.q('risco')-.3],rf=s.q('Refiz')-.45,ma=s.q('mão')-.3,ba=s.q('Bateu')-.3,re=s.q('reunião')-.35,dz=s.q('doze')-.45,q=lim((t-mo)/.5),ic=[()=>em(0,0,O.ferramenta('campainha',1)),()=>em(0,0,O.ferramenta('engrenagem',1)),()=>em(-4,92,e2(O.moedas(4),.850)),()=>em(0,0,O.ferramenta('extintor',1))];
  return areia()+voo(t,[460,344,1.060],[rf-.1,640,344,1.035,.7])(O.madeira(604)
   +em(50,76,peca(corta(760,520,13,1.600),C.tin,`<path d="M16 16H744V504H16Z" fill="#fff"/>`+(q>0?`<path d="M16 16H${n1(16+728*q)}V66H16Z" fill="${C.pet}"/>`:'')+(q>=1?`<path d="M16 492H744V504H16Z" fill="${C.tom}"/>`:'')))
   +T.map((h,i)=>{const x=82+(i%2)*352,y=158+(i>>1)*208;return t>qu+i*.1&&t<h+.25?`<path d="M${x} ${y}h336v190h-336z" fill="none" stroke="${C.cin}" stroke-width="7" stroke-dasharray="20 14"/>`:''}).join('')
   +T.map((h,i)=>bota(t,{x:82+(i%2)*352,y:158+(i>>1)*208,w:340,h:194,t0:h,de:'perto',dur:.24,sd:i+3},()=>peca(corta(336,190,i+3,1.600),[C.ceu,C.ros,C.am,'#d3dfc2'][i],em(254,10,e2(ic[i](),.700))+txt(L[i].split(' ')[0],24,62,44,{f:'l'})+txt(L[i].split(' ')[1],24,118,58)))).join('')
   +bota(t,{x:850,y:180,w:260,h:360,g:3,t0:rf,t1:re,para:'dir',de:'dir',dur:.32,sd:6},()=>e2(O.calculadora('12 x'.slice(0,Math.max(0,Math.ceil((t-rf-.3)*9)))+(t>ma?' =':''),44),1.300))
   +certo(t,ba,360,440,92,{esp:36,t1:re+.4})
   +(t>re?bota(t,{x:870,y:296,w:290,h:318,t0:re,de:'dir',dur:.34,sd:5},()=>quem(t,'exemplo',1.040))+poeTira(t,dz,'12 minutos',74,990,66,2,'cima',{cor:C.fol,tin:C.pap})+(t>dz-.6?em(930,244,O.relogio(12+12/60*suave(lim((t-dz+.5)/.7)),64),0,Math.max(.1,volta(lim((t-dz+.6)/.28)))):''):''))},
// 6. fecho
fecho(verde,'exemplo',['Proponha','decida'],[400,382,414],56,'contrato',(t,o)=>bota(t,{x:470,y:418,w:170,h:200,g:-3,t0:o-.25,de:'baixo',dur:.28,sd:4},()=>e2(con(t,{d:[0,0,0],dx:7}),.430))+bota(t,{x:640,y:520,w:150,h:90,t0:o+.15,de:'cima',dur:.28,sd:5},()=>em(70,46,e2(oc(),.660),12)))];
CENAS['office-textos-exemplo'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
capa('office-textos-exemplo',()=>areia()+O.madeira(604),['O contrato',124,110,32,C.am,C.tin,-1.500],['voltou diferente',100,300,182,C.tom,C.pap,1.500],()=>em(96,322,e2(con(1,{dx:10}),.760),-3)+em(890,326,quem(1,'exemplo',1.060)));}
