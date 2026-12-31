// Sábado à noite, três queixas: a novela, a voz que some e o quarto sem sinal.
// o filme que passa na TV: um carro na serra. anda = quanto a câmera andou; cinema = 1 para cara de filme
const FILME=(t,cinema=0,w=504,h=278)=>{const a=(cinema?doze(t):t)*(cinema?60:86);return`<rect width="${w}" height="${h}" fill="${cinema?'#e8a765':'#bfe4ef'}"/>`+em(w*.72,h*.3,`<circle r="34" fill="${cinema?'#fbe2a2':C.am}"/>`)+[['#7fa58c','#8c6a55',170,.25,150,60],['#5f8f63','#5f4638',214,.6,110,46]].map(([k1,k2,y,v,p,al])=>`<path d="M-40 ${h}${lista(Math.ceil(w/p)+3,i=>{const x=i*p-(a*v)%p-p;return`L${n1(x)} ${y}L${n1(x+p/2)} ${y-al}`})}L${w+60} ${h}Z" fill="${cinema?k2:k1}"/>`).join('')+`<path d="M0 ${h-44}H${w}V${h}H0Z" fill="${cinema?'#2d2622':'#6d7a80'}"/><path d="M${n1(-(a*1.6)%90)} ${h-20}H${w+90}" stroke="${C.am}" stroke-width="5" stroke-dasharray="46 44"/>`+em(w*.3,h-128,O.carro(a*2,C.tom),0,.78)+(cinema?`<path d="M0 0H${w}V26H0ZM0 ${h-26}H${w}V${h}H0Z" fill="${C.tin}"/>`:'')};
CENAS['tv-exemplo']=[
// 1. a sala, o quarto e as três queixas
(t,s)=>{const[a,b,c,ne]=s.d,da=s.q('Davi')-.2,an=s.q('Ana')-.2,qu=s.q('quarto')-.5,tv=s.q('trava')-.3,tq=s.q('Três')-.35,fa=k=>Math.floor(t*6+k)%3?2:1;
  return voo(t,[640,312,1.02],[da,560,300,1.08,.9],[an,730,300,1.08,.8],[qu,1890,312,1.02,.8],[tq,1244,330,.55,.9])(O.listras()+`<path d="M1300-1600H5400V3000H1300Z" fill="${C.azu}"/>`+pontos('#35568a',1360,-60,46,24,21,7)+em(1290,-1200,`<path d="${corta(44,2400,31,3,60)}" fill="${C.pap}"/>`)+O.madeira(516)
   +em(-60,60,`<path d="M-10-10H250V220H-10Z" fill="${C.pap}"/><path d="M0 0H240V210H0Z" fill="#13242b"/><circle cx="168" cy="66" r="34" fill="${C.am}"/><circle cx="154" cy="58" r="30" fill="#13242b"/>${[[40,50],[80,120],[210,150],[46,170],[120,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.500" fill="${C.pap}"/>`).join('')}<path d="M120 0V210M0 105H240" stroke="${C.pap}" stroke-width="9"/>`)
   +bota(t,{x:1080,y:140,w:150,h:400,t0:s.c+.05,de:'dir',sd:2},O.abajur)
   +bota(t,{x:270,y:240,w:760,h:300,t0:s.c+.1,de:'baixo',dur:.46,sd:3},()=>O.sofa(em(116,-116,O.gente({...FAMILIA.davi,boca:t>da+.2&&t<an?fa(0):3,olha:1}),0,1)+em(404,-116,O.gente({...FAMILIA.ana,boca:t>an+.2&&t<qu?fa(1):4,olha:-1}),0,1))+em(300,120,O.tigela(C.am,recorta(lista(9,i=>`<circle cx="${70+i*40}" cy="${22-(i%3)*12}" r="24" fill="${C.pap}"/>`))),0,.36))
   +bota(t,{x:120,y:86,w:360,h:130,t0:s.q('novela')-.55,de:'perto',dur:.28,t1:tq+.05,para:'cima',sd:4},()=>O.balao(a,340,52,C.pap,C.tin,'dir',5))+bota(t,{x:800,y:60,w:380,h:140,t0:s.q('entende')-.3,de:'perto',dur:.28,t1:tq+.05,para:'cima',sd:6},()=>O.balao(b,400,52,C.am,C.tin,'esq',6))
   // o quarto
   +bota(t,{x:1410,y:300,w:560,h:250,t0:qu-.1,de:'esq',dur:.4,sd:5},()=>O.cama(C.ros,em(20,-60,O.gente({...FAMILIA.avo,boca:3,olha:1}),0,.72)))
   +bota(t,{x:2010,y:110,w:360,h:230,t0:qu+.02,de:'dir',dur:.4,sd:7},()=>O.tv(`<rect width="324" height="178" fill="#24525c"/>${em(162,120,`<path d="M-50 80Q-40 20 0 14Q40 20 50 80Z" fill="${C.tom}"/><circle cy="-14" r="30" fill="#b87650"/>`)}`+(t>tv-.2?O.defeito(t,324,178)+`<rect width="324" height="178" fill="${C.tin}" opacity=".35"/>`+em(162,89,O.gira(t)):''),360,230,57))
   +(t>tv&&t<tq+.3?poeTira(t,tv,c,84,2190,392,-4,'baixo',{cor:C.tom,tin:C.pap,t1:tq}):'')
   +(t>tq?[[370,-150],[900,-150],[2190,-150]].map(([x,y],i)=>bota(t,{x:x-110,y,w:220,h:220,g:[-6,4,-5][i],t0:tq+.3+i*.16,de:'cima',dur:.3,sd:i+6},()=>em(110,110,peca(roda(104,i+20,3,20),[C.am,C.ros,C.tom][i],txt(i+1,0,54,150,{a:'middle',cor:i===2?C.pap:C.tin}),0)))).join('')+poeTira(t,s.q('nenhum')-.2,ne,120,1244,560,-1.500,'baixo',{cor:C.tin,tin:C.pap}):''))},
// 2. duas fotos, três perguntas, uma resposta
(t,s)=>{const[l1,l2,q1,q2,q3,ach,L]=s.d,ti=s.q('novela')-.3,f1=s.q('Duas')-.2,f2=s.q('fotos')-.1,h=[s.q('que')-.15,s.q('que',1)-.15,s.q('como')-.15],cl=s.q('Claude')-.1,mm=s.q('movimento')-.15,oi=s.q('oito')-.15;
  const menu=()=>`<rect width="226" height="206" fill="#22313a"/>`+L.map((x,i)=>{const y=20+i*46,on=i===1&&t>mm;return`${on?`<path d="${corta(214,42,i+3,1)}" transform="translate(6 ${y-2})" fill="${C.am}"/>`:''}${txt(x[0],14,y+27,20,{f:'l',cor:on?C.tin:C.pap})}${txt(x[1],208,y+27,22,{a:'end',cor:on?C.ver:C.am})}`}).join('');
  return voo(t,[640,316,1.02],[cl-.1,470,268,2.35,1])(fundo(C.am,pontos('#e8ab00',-60,-60,42,30,20,7)+`<path d="${corta(3000,600,72,3)}" transform="translate(-900 540)" fill="${C.pap}" opacity=".5"/>`)
   +(t<f1+.2?bota(t,{x:340,y:130,w:600,h:330,g:-2,t0:ti,de:'cima',dur:.36,t1:f1-.05,para:'esq',sd:3},()=>O.balao(l1,600,110,C.pap,C.tin,'esq',4)):'')
   +bota(t,{x:60,y:90,w:262,h:300,g:-5,t0:f1,de:'esq',dur:.36,sd:4},()=>O.foto(em(0,0,FILME(t,0,226,206)),l1,61)+fita(131,2,5))
   +bota(t,{x:340,y:120,w:262,h:300,g:2,t0:f2,de:'cima',dur:.36,sd:5},()=>O.foto(menu(),l2,64)+fita(131,2,-4))
   +[q1,q2,q3].map((x,i)=>bota(t,{x:660,y:66+i*158,w:560,h:140,g:[-1.500,1,-1][i],t0:h[i],de:'dir',dur:.36,t1:cl-.05+i*.05,para:'dir',sd:i+6},()=>peca(corta(560,136,i+30,2),[C.pap,C.tin,C.tom][i],em(62,68,peca(roda(40,i+9,2,16),C.am,txt(i+1,0,18,50,{a:'middle'}),0))+quebra(x,44,420,`700 44px ${TIT}`).map((l,k,z)=>txt(l,124,(z.length>1?58:84)+k*48,44,{cor:i?C.pap:C.tin})).join(''),0))).join('')
   +(t>oi?risca(t,oi+.05,.5,laco(558,225,20,15,5,1.400),{cor:C.ver,esp:4,s:4}):'')
   +(t>cl+.4?bota(t,{x:618,y:168,w:122,h:120,g:2,t0:s.q('menu')-.1,de:'dir',dur:.36,sd:9},()=>em(0,0,O.recado(t,'Claude',ach,286,{z:44,sd:5,n:Math.floor((t-mm+.5)*2.600)}),0,.425)):''))},
// 3. um ajuste só, a mesma cena
(t,s)=>{const[mv,um,me,ci,on,of]=s.d,de=s.q('desliga')-.05,su=s.q('Só')-.1,re=s.q('revê')-.2,ma=s.q('mesma')-.1,vo=s.q('Voltou')-.05,q=suave(lim((doze(t)-de-.25)/.35)),cin=t>vo;
  const menu=`<rect width="644" height="358" fill="#22313a"/>`+em(40,96,`<path d="${corta(564,150,6,2)}" fill="${C.am}"/>`+txt(mv,34,66,42)+txt(q>.5?of:on,34,122,52,{cor:q>.5?C.fol:C.ver})+em(394,40,`<path d="M36 0H124A36 36 0 0 1 124 72H36A36 36 0 0 1 36 0Z" transform="translate(-6 0)" fill="${q>.5?'#8d8a82':C.ver}"/><circle cx="${n1(118-q*88)}" cy="36" r="29" fill="${C.pap}"/>`));
  return voo(t,[640,316,1.02],[re,600,300,1.08,.8],[vo,600,296,1.16,.9])(O.listras(C.noi,'#1b474f')+O.madeira(530)
   +bota(t,{x:260,y:40,w:680,h:430,t0:s.c+.04,de:'cima',sd:4},()=>O.tv(t<re+.1?menu:FILME(t,cin,644,358).replace(/$/,''),680,410,58)+`<path d="M280 410l-30 24h180l-30-24z" transform="translate(0 0)" fill="${C.tin}"/>`)
   +bota(t,{x:960,y:250,w:220,h:330,g:-14,t0:s.c+.2,de:'baixo',dur:.44,t1:re-.05,para:'baixo',sd:6},()=>em(40,0,O.controle(t>de&&t<de+.3))+em(6,196,O.pinca(FAMILIA.davi.pele,C.am),0,1))
   +(t>su&&t<re+.3?poeTira(t,su,um,84,600,460,-3,'perto',{cor:C.tom,tin:C.pap,t1:re-.05,para:'baixo'}):'')
   +(t>ma?poeTira(t,ma,me,62,600,462,-2,'esq',{cor:C.pap,t1:vo-.05,para:'esq'})+(t<vo?risca(t,ma+.3,.6,[[820,520],[900,540],[956,500],[940,448],[880,446]],{cor:C.am,esp:14,s:4})+risca(t,ma+.85,.2,[[906,424],[876,446],[908,470]],{cor:C.am,esp:14,s:5,mudo:1}):''):'')
   +(t>vo?poeTira(t,s.q('filme')-.35,ci,84,600,430,-2,'perto',{cor:C.am}):''))},
// 4. som de um lugar só
(t,s)=>{const[fala,vz,per]=s.d,mu=s.q('música')-.2,tv=s.q('TV')-.15,cx=s.q('caixa')-.15,de=s.q('uma')-.1,vo=s.q('voz')-.45,ng=s.q('ninguém')-.15,op=s.q('foi')-.55,limpo=t>de+.5;
  const ondas=(x,y,cor,n,g)=>em(x,y,O.onda(n,cor,t,40,34,11),g);
  return voo(t,[640,300,1.02],[tv-.3,640,316,1,.7],[de,640,330,1.04,.8],[ng,640,330,1,.7])(fundo(C.ros,pontos('#e59d86',-60,-60,44,32,21,8))+O.madeira(520)
   +bota(t,{x:240,y:478,w:800,h:90,t0:s.c+.02,de:'baixo',sd:4,mudo:1},()=>peca(corta(800,110,12),C.mae,`<path d="M20 60h760" stroke="${C.mad}" stroke-width="4"/>`))
   +bota(t,{x:380,y:60,w:520,h:320,t0:s.c+.08,de:'cima',sd:5},()=>O.tv(`<rect width="484" height="268" fill="${C.ceu}"/>${pontos('#fff',0,0,28,18)}`+em(40,64,O.perfil('#b87650','#2a1a12',C.pet),0,1.25)+em(200,34,O.balao(fala,262,40,C.pap,C.tin,'esq',5)),520,320,59))
   +bota(t,{x:450,y:406,w:380,h:70,t0:s.c+.2,de:'baixo',sd:6},()=>O.caixaSom(t>cx,t))
   +(t<de+.6?[[486,140,150,-12],[620,90,190,8],[760,170,160,-6]].map(([x,y,z,g],i)=>bota(t,{x,y,w:120,h:z,g,t0:mu+i*.17,de:'cima',dur:.3,t1:de+.15+i*.06,para:'cima',sd:i+7},()=>recorta(txt(i%2?'♫':'♪',60,z*.8,z,{a:'middle',cor:[C.tom,C.ver,C.tom][i],f:'m'})))).join(''):'')
   +(t>tv&&t<de+.35?ondas(380,220,C.tom,3,-90)+ondas(900,220,C.tom,3,90):'')+(t>cx?ondas(436,440,C.am,limpo?2:3,-90)+ondas(844,440,C.am,limpo?2:3,90):'')
   +(t>de&&t<ng?xis(t,de,310,220,44,{esp:16,s:3})+xis(t,de+.12,970,220,44,{esp:16,s:4,mudo:1}):'')
   +(t>vo?poeTira(t,vo,vz,58,640,486,-1.500,'baixo',{cor:C.am}):'')
   +(t>ng?bota(t,{x:0,y:0,w:1280,h:10,t0:ng,de:'baixo',dur:.44,sd:8},()=>O.costas(230,560,FAMILIA.davi.pele,FAMILIA.davi.cabelo,{c:'curto',b:C.am},1.15)+O.costas(1050,560,FAMILIA.ana.pele,FAMILIA.ana.cabelo,{c:'cacho',b:C.pet},1.15)):'')
   +(t>op?bota(t,{x:60,y:240,w:300,h:180,g:-3,t0:op,de:'perto',dur:.28,sd:9},()=>O.balao(per,300,44,C.cin,'#5a554b','dir',7))+xis(t,s.ff(3)-.35,210,330,96,{esp:20,s:6}):''))},
// 5. o sinal que se perde no caminho
(t,s)=>{const[ct,cs,V,ic,cp,ex]=s.d,ce=s.q('cem')-.35,h=[s.q('chegam')-.1,s.q('sala')-.05,s.q('quarto',1)-.05],n=[s.q('noventa')-.15,s.q('trinta')-.15,s.q('seis')-.1],cu=s.q('TV')-.2,cl=s.q('culpa')-.35,pe=s.q('perde')-.35,co=s.q('exercício')-.2,X=[110,480,850],Y=500,E=2.6,cor=[C.fol,C.am,C.ver];
  return voo(t,[900,330,1.1],[s.q('família')-.2,640,310,1,.8],[cu,960,340,1.12,.8],[pe,640,310,1,.8])(fundo(C.ceu,pontos('#8cc0c9',-60,-60,42,30,21,8)+`<path d="${corta(3000,600,75,3)}" transform="translate(-900 548)" fill="${C.fol}"/>`)
   +bota(t,{x:60,y:20,w:1160,h:540,t0:s.c+.04,de:'baixo',dur:.44,sd:3},()=>peca('M0 80L580-10L1160 80V540H0Z',C.pap,`<path d="M-24 92L580-24L1184 92L1176 116L580 6L-16 116Z" fill="${C.tom}"/>`+[C.mar,C.ros,'#8fb7c9'].map((k,i)=>`<path d="${corta(354,410,i+40,1.400)}" transform="translate(${22+i*370} 112)" fill="${k}"/>`).join('')))
   +cs.map((x,i)=>`<g>${txt(x,X[i]+155,538,40,{a:'middle'})}</g>`).join('')
   +(t>ce?reta(`M84 ${Y-100*E}H${n1(84+suave(lim((doze(t)-ce)/.6))*1112)}`,C.tin,6,'stroke-dasharray="20 14"')+poeTira(t,ce+.25,ct,42,660,Y-100*E-66,-1,'cima',{cor:C.tin,tin:C.pap,t1:pe-.1,para:'cima'}):'')
   +bota(t,{x:104,y:196,w:120,h:40,t0:s.c+.34,de:'cima',dur:.34,sd:4},()=>em(0,0,O.roteador(1,C.tin)+em(85,-46,O.onda(2,C.ver,t,30,22,9)),0,.72))
   +bota(t,{x:986,y:138,w:200,h:130,t0:s.c+.3,de:'dir',sd:5},()=>O.tv(O.defeito(t,164,78)+`<rect width="164" height="78" fill="${C.tin}" opacity=".3"/>`+em(82,39,O.gira(t),0,.62),200,130,60))
   +V.map((v,i)=>{const q=suave(lim((doze(t)-n[i])/.5)),a=Math.max(4,+v*E*q);return t>h[i]?(t>n[i]?em(X[i]+(i?100:176),Y-a,`<path d="M4 6h110v${n1(a)}h-110z" fill="#071315" opacity=".3"/><path d="${corta(110,Math.max(10,Math.round(a)),i+5,1.200)}" fill="${cor[i]}" stroke="${C.pap}" stroke-width="4"/>`)+(i?txt(String(Math.round(+v*q)),X[i]+155,Math.min(Y-a-16,Y-34),110,{a:'middle',cor:i===2?C.ver:C.tin}):q>.6?txt(v,X[i]+231,Y-a+84,84,{a:'middle',cor:C.pap}):''):''):''}).join('')
   +(t>cl&&t<co?poeTira(t,cl,ic,56,1040,300,-4,'perto',{cor:C.fol,tin:C.pap}):'')
   +(t>pe?risca(t,pe,1.100,[[232,204],[266,150],[312,262],[362,156],[416,250],[472,168],[530,238],[590,180],[655,226],[720,188],[790,214],[870,196],[976,206]],{cor:C.ver,esp:13,s:4}):'')
   +(t>co?bota(t,{x:360,y:24,w:560,h:130,g:-2,t0:co,de:'perto',dur:.3,sd:8},()=>peca(corta(560,120,9,2.200),C.am,em(26,16,O.ferramenta('lapis',.9))+txt(ex,140,78,50),0)):''))},
// 6. o cartão do sofá
(t,s)=>{const[ped,ti,R,rar]=s.d,pe=s.q('fim')-.1,ca=s.q('cartão')-.25,h=[s.q('modo')-.15,s.q('fazer')-.3,s.q('ninguém',1)-.3],e=(x,t0,d)=>x.slice(0,Math.ceil(lim((t-t0)/d)*x.length));
  return voo(t,[640,316,1.02],[ca,650,316,1,.7],[h[0]-.1,690,306,1.05,.8])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,8))
   +bota(t,{x:-30,y:310,w:520,h:420,t0:s.c+.06,de:'baixo',dur:.44,sd:4},()=>recorta(`<path d="M0 60Q0 0 60 0H250Q310 0 310 60V460H0Z" fill="${C.tom}"/><path d="M40 60Q40 34 66 34H244Q270 34 270 60V460" stroke="#b8341c" stroke-width="7" fill="none"/>`)+em(150,-34,O.tigela(C.am,recorta(lista(9,i=>`<circle cx="${70+i*40}" cy="${22-(i%3)*12}" r="24" fill="${C.pap}"/>`))),0,.4)+em(28,-196,O.controle(0),-8,.8))
   +(t<ca+.3?bota(t,{x:430,y:150,w:760,h:200,g:-1,t0:pe,de:'cima',dur:.36,t1:ca,para:'cima',sd:5},()=>O.recado(t,'Você',ped,760,{z:52,n:Math.floor((t-pe-.35)*6)})):'')
   +(t>s.q('ninguém')-.15&&t<ca+.2?mao(rar,830,470,92,C.am,-4)+seta(t,s.q('ninguém')+.1,[640,440],[600,400],[620,350],{cor:C.am,esp:14,s:5,ponta:40}):'')
   +bota(t,{x:476,y:40,w:700,h:530,g:1.200,t0:ca,de:'dir',dur:.42,sd:6},()=>peca(corta(700,520,17,2.400),C.pap,`<path d="${corta(700,92,18,1.600)}" fill="${C.pet}"/>`+txt(ti,36,64,52,{cor:C.am})
     +R.map((x,i)=>t>h[i]?em(34,120+i*132,[()=>`<path d="M0 14H96V84H0Z" fill="${C.tin}"/>${[0,1,2,3].map(k=>`<path d="M${8+k*23} 18h12v9h-12zM${8+k*23} 71h12v9h-12z" fill="${C.pap}"/>`).join('')}<path d="M36 34L64 49L36 64Z" fill="${C.am}"/>`,()=>em(50,50,`<path d="${roda(44,5,2,16)}" fill="${C.ceu}"/>`+em(0,0,O.gira(t).replaceAll(C.pap,C.pet),0,.74)),()=>O.ferramenta('cadeado',.98)][i]())+em(154,120+i*132,mao(e(x[0],h[i]+.1,.5),0,44,54,[C.fol,C.azu,C.ver][i],0,'start')+mao(e(x[1],h[i]+.5,.7),0,94,44,C.tin,0,'start')):'').join(''),0)+fita(350,2,-3)))},
// 7. três regras e o controle na sua mão
(t,s)=>{const[a,b,c,vc]=s.d,h=[s.q('Foto')-.15,s.q('mudança')-.45,s.q('cartão')-.3],la=s.f(3)-.1,co=s.q('controle')-.2,P=[[318,110],[990,220],[330,350]],G=[-3,2.500,-2];
  return voo(t,[640,316,1],[la,640,330,1.02,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,42,32,21,8))
   +bota(t,{x:t<la?590:590,y:60,w:100,h:280,z:t<la?1.500:1,t0:s.c+.05,de:'cima',dur:.4,t1:la,para:'cima',sd:3},()=>em(0,70,O.controle(h.some(x=>t>x+.3&&t<x+.5))))
   +[a,b,c].map((x,i)=>bota(t,{x:P[i][0]-250,y:P[i][1],w:500,h:110,g:G[i],t0:h[i],de:i===1?'dir':'esq',dur:.36,t1:la+i*.05,para:i===1?'dir':'esq',sd:i+5},()=>{const r=tira(x,50,[C.am,C.pap,C.tin][i],i===2?C.pap:C.tin,i+7);return em(250-r.w/2,0,r.s)})).join('')
   +(t<la?[[[560,166],[590,150],[618,176]],[[752,262],[712,250],[686,272]],[[556,400],[590,410],[614,372]]].map((p,i)=>risca(t,h[i]+.35,.3,p,{cor:C.pap,esp:10,s:i+2})).join(''):'')
   +(t>la?bota(t,{x:400,y:60,w:480,h:620,t0:la+.15,de:'baixo',dur:.5,sd:6},()=>em(134,20,O.controle(t>co+.4&&t<co+.65),0,2.100)+em(18,300,O.pinca('#b87650',C.pet),0,1.700))+poeTira(t,co,vc,78,960,150,3,'dir',{cor:C.am}):''))}];
CENAS['tv-exemplo'].vira={1:'dir',2:'esq',3:'baixo',4:'dir',5:'esq',6:'baixo'};
CENAS['tv-exemplo'].capa={cena:0,t:s=>s.q('falam')+.2};
