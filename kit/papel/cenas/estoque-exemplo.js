// Seis produtos no depósito: a conta aberta, a lista do dia, a contagem que bate (ou não) e a causa antes do ajuste.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu}],
 garrafa=(cor=C.ceu)=>recorta(`<path d="M34 0H66V22H34Z" fill="${C.tom}"/><path d="M28 24H72Q100 40 100 74V170Q100 184 86 184H14Q0 184 0 170V74Q0 40 28 24Z" fill="${cor}"/>`)+`<path d="M8 86H92V140H8Z" fill="${C.pap}"/>`,
 sabao=()=>recorta(`<path d="M0 20L20 0H130V160H0Z" fill="${C.fol}"/>`)+`<path d="M0 20H112V160H0Z" fill="#6d9a72"/><circle cx="56" cy="92" r="36" fill="${C.pap}"/>`,
 espo=()=>recorta(`<path d="M0 14Q0 0 14 0H126Q140 0 140 14V46H0Z" fill="${C.fol}"/><path d="M0 46H140V86Q140 100 126 100H14Q0 100 0 86Z" fill="${C.am}"/>`),
 luva=()=>recorta(`<path d="M18 170V104L2 62Q-4 46 10 42Q20 40 26 54L34 74V16Q34 2 46 2Q58 2 58 16V62L62 8Q64 -4 76 -2Q88 0 87 12L84 62L96 20Q100 8 111 12Q122 16 119 28L108 72V120L102 170Z" fill="${C.ros}"/>`),
 pano=()=>recorta(`<path d="M0 10Q40 -8 76 10T150 8L144 112Q108 128 74 112T4 116Z" fill="${C.pap}"/>`)+`<path d="M14 36Q74 24 138 36M14 92Q74 80 138 92" stroke="${C.tom}" stroke-width="8" fill="none"/>`,
 saco=()=>recorta(`<path d="M20 26Q66 50 112 26L132 150Q66 172 0 150Z" fill="${C.tin}"/><path d="M40 30L30 0L66 16L102 0L92 30Z" fill="#3a3a44"/>`),
 IT=[[garrafa,'detergente',.66],[sabao,'sabão em pó',.74],[espo,'esponja',.90],[luva,'luva',.72],[pano,'pano',.80],[saco,'saco de lixo',.78]];
CENAS['estoque-exemplo']=[
// 1. seis produtos, três pessoas
(t,s)=>{const[sp,oq]=s.d,a=s.q('três')-.4,b=s.q('detergente')-.4,c=s.q('hoje')-.7;
  return voo(t,[520,344,1.080],[a,640,344,1.035,.9])(claro()+O.madeira(604)
   +recorta(`<path d="M50 306H830V330H50ZM50 486H830V510H50Z" fill="${C.mad}"/><path d="M50 130H74V600H50ZM806 130H830V600H806Z" fill="#8a5a30"/>`)
   +IT.map(([f,n,z],i)=>{const x=110+(i%3)*236,y=i>2?486:306,H=[184,160,100,172,122,160][i]*z*1.060;return em(x,y-H,bota(t,{x:0,y:0,w:150,h:150,t0:s.c+.04+i*.09,de:'cima',dur:.26,sd:i+3,mudo:i%2},()=>e2(f(),z*1.060)))}).join('')
   +(t>b?risca(t,b,.6,laco(146,244,84,92,4),{cor:C.ver,esp:12}):'')
   +poeTira(t,s.c+.25,sp,54,330,72,-2,'cima',{cor:C.ceu})
   +(t>a?[0,1,2].map(i=>em(880+i*104,392+(i%2)*14,bota(t,{x:0,y:0,w:150,h:190,t0:a+i*.13,de:'dir',dur:.28,sd:i+4},()=>e2(O.gente({...P[i],boca:1}),.620)))).join(''):'')+(t>c?em(880,104,bota(t,{x:0,y:0,w:360,h:190,g:2,t0:c,de:'perto',dur:.28,sd:5},()=>peca(corta(350,180,7,3),C.am,['o que comprar','hoje?'].map((l,i)=>txt(l,175,76+i*64,50,{a:'middle'})).join('')))):''))},
// 2. a conta aberta
(t,s)=>{const[pe,ct,sl]=s.d,a=s.q('conta')-.4,b=s.q('doze')-.4,c=s.q('quarenta')-.4,d=s.q('cento')-.4,e=s.q('saldo')-.4,f=s.q('hora')-.5,Y=v=>560-v*2.300;
  return voo(t,[540,344,1.070],[b,640,344,1.035,.9])(areia()+O.madeira(604)
   +em(60,110,O.recado(t,'eu',pe,700,{z:46,n:Math.floor((t-s.c)*20)}))
   +(t>a?risca(t,a+.5,.6,[[150,262],[330,268],[560,260]],{cor:C.ver,esp:10}):'')+(t>b?em(70,390,bota(t,{x:0,y:0,w:700,h:180,g:-1,t0:b,de:'baixo',dur:.28,sd:4},()=>peca(corta(690,170,8,2),C.pet,(t>d?txt(ct,345,112,78,{a:'middle',cor:C.am}):t>c?txt('12 x 10 + 40',345,112,78,{a:'middle',cor:C.pap}):txt('12 x 10',345,112,78,{a:'middle',cor:C.pap}))))):'')
   +em(880,92,bota(t,{x:0,y:0,w:330,h:500,t0:s.c+.2,de:'dir',dur:.32,sd:6},()=>recorta(`<path d="M0 0H30V470H290V0H320V500H0Z" fill="#7f95a0"/>`)))
   +(t>e-.1?`<path d="M910 ${n1(Y(135)+Math.max(0,(1-suave(lim((t-e)/.9))))*-150)}H1170V562H910Z" fill="${C.ceu}"/><path d="M910 ${n1(Y(135)+Math.max(0,(1-suave(lim((t-e)/.9))))*-150)}H1170" stroke="#fff" stroke-width="8" opacity=".7"/>`:`<path d="M910 ${Y(135)-150}H1170V562H910Z" fill="${C.ceu}"/>`)+em(988,386,e2(garrafa(C.pap),.880))
   +(t>d?`<path d="M860 ${Y(160)}H${n1(mist(860,1250,lim((t-d)/.4)))}" stroke="${C.ver}" stroke-width="10" stroke-dasharray="24 12"/>`+poeTira(t,d+.2,'160',46,1180,Y(160)-62,2,'dir',{cor:C.ver,tin:C.pap}):'')+(t>e+.5?poeTira(t,e+.5,sl,48,1040,Y(135)+14,-2,'perto',{cor:C.pap}):'')
   +(t>f?em(790,110,bota(t,{x:-10,y:0,w:120,h:135,t0:f,de:'cima',dur:.24,sd:3},()=>`<g transform="rotate(${n1(Math.sin(t*22)*13)} 60 10)">${O.sino(C.am,0)}</g>`)):''))},
// 3. o semáforo dos seis
(t,s)=>{const L=s.d,h=[s.q('detergente')-.4,s.q('sabão')-.4,s.q('esponja')-.4,s.q('três')-.4,s.q('três')-.25,s.q('tranquilos')-.5],X=i=>46+(i%3)*400,Y=i=>i>2?338:76,cor=[C.ver,C.ver,C.am,C.fol,C.fol,C.fol],lab=[L[0],L[1],L[2],L[3].slice(0,-1),L[3].slice(0,-1),L[3].slice(0,-1)];
  return voo(t,[520,344,1.070],[h[2]-.2,645,344,1.030,1])(claro()+O.madeira(612)
   +IT.map(([f,n,z],i)=>em(X(i),Y(i),bota(t,{x:0,y:0,w:386,h:252,g:[1,-1,1,-1,1,-1][i],t0:s.c+.03+i*.08,de:'baixo',dur:.28,sd:i+4,mudo:i%2},()=>peca(corta(378,246,i+6,2),C.pap,em(34,28,e2(f(),z*.980))+txt(n,26,226,36)+(t>h[i]?`<circle cx="290" cy="90" r="${n1(52*volta(lim((t-h[i])/.3)))}" fill="${cor[i]}"/><circle cx="276" cy="74" r="13" fill="#fff" opacity=".6"/>`:`<circle cx="290" cy="90" r="50" fill="none" stroke="${C.cin}" stroke-width="6" stroke-dasharray="14 10"/>`))))+(t>h[i]+.15?poeTira(t,h[i]+.15,lab[i],40,X(i)+272,Y(i)+124,[-3,2,-2,2,-2,3][i],'perto',{cor:cor[i],tin:i===2?C.tin:C.pap}):'')).join(''))},
// 4. contar
(t,s)=>{const h=[s.q('detergente')-.4,s.q('sabão')-.4,s.q('luva')-.5],si=s.q('sistema')-.3,pr=s.q('prateleira')-.3,b=s.q('bateu')-.3,f=s.q('faltam')-.3,o=s.q('Olhe')-.3,N=[[135,135],[112,96],[128,218]];
  return voo(t,[520,344,1.070],[h[1]-.2,645,344,1.030,1])(areia()+O.madeira(618)
   +poeTira(t,s.c+.3,'sistema',44,620,62,-1.500,'cima',{cor:C.azu,tin:C.pap})+poeTira(t,s.c+.45,'prateleira',44,1000,62,1.500,'cima',{cor:C.tom,tin:C.pap})
   +N.map(([x,y],i)=>{const yy=136+i*158,[g,n,z]=IT[[0,1,3][i]],c1=i===2?si:h[i]+.2,c2=i===2?pr:i===0?b-.3:f;return em(50,yy,bota(t,{x:0,y:0,w:1180,h:146,t0:s.c+.05+i*.12,de:'esq',dur:.3,sd:i+4},()=>peca(corta(1170,138,i+5,2),t>h[i]?C.pap:'#e7dcc0',em(36,10,e2(g(),z*.960))+txt(n,170,86,40))))
     +(t>c1?em(500,yy+10,bota(t,{x:0,y:0,w:240,h:120,t0:c1,de:'perto',dur:.22,sd:i+2},()=>txt(String(x),120,90,104,{a:'middle',cor:C.azu}))):'')+(t>c2?em(880,yy+10,bota(t,{x:0,y:0,w:240,h:120,t0:c2,de:'perto',dur:.22,sd:i+3},()=>txt(String(y),120,90,104,{a:'middle',cor:x===y?C.fol:C.ver}))):'')
     +(t>c2+.3?(x===y?certo(t,c2+.3,1172,yy+66,38,{esp:17}):i===1?poeTira(t,c2+.3,'-16',50,1172,yy+32,3,'perto',{cor:C.ver,tin:C.pap}):''):'')}).join('')
   +(t>o?risca(t,o,.5,laco(575,520,72,64,4),{cor:C.am,esp:11})+risca(t,o+.3,.5,laco(955,520,72,64,5),{cor:C.am,esp:11})+risca(t,o+.7,.5,[[640,470],[766,428],[892,470]],{cor:C.am,esp:10}):''))},
// 5. a causa
(t,s)=>{const[pg,nt,am]=s.d,a=s.q('causa')-.5,b=s.q('luva')-.4,c=s.q('trocado')-.3,d=s.q('sabão')-.4,e=s.q('promoção')-.4,f=s.q('anotou')-.5,k=suave(lim((t-c)/.9));
  return voo(t,[440,344,1.080],[s.c+.5,640,344,1.040,.9])(rosa()+O.madeira(604)
   +em(70,92,O.recado(t,'eu',pg,740,{z:46,n:Math.floor((t-s.c-.2)*19)}))+(t>s.c+.1&&t<b?em(900,262,bota(t,{x:0,y:0,w:330,h:345,t0:s.c+.1,t1:b-.1,para:'dir',de:'dir',dur:.3,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.080))):'')
   +(t>b?em(60,336,bota(t,{x:0,y:0,w:540,h:250,g:-1,t0:b,de:'baixo',dur:.3,sd:4},()=>peca(corta(530,240,5,2),C.ceu,em(30,40,e2(luva(),.900)))))+['1','2','8'].map((x,i)=>txt(x,n1(i===2?300+76*2:300+76*(i===0?k:1-k)),i===2?470:n1(470-Math.sin(k*3.140)*(i===0?56:-40)),124,{a:'middle',cor:i===2?C.azu:C.ver})).join('')+(t>c+.5?poeTira(t,c+.5,nt,38,390,516,-1.500,'baixo',{cor:C.tom,tin:C.pap}):''):'')
   +(t>d?em(650,336,bota(t,{x:0,y:0,w:560,h:250,g:1,t0:d,de:'baixo',dur:.3,sd:5},()=>peca(corta(550,240,6,2),'#c9dcb4',em(30,46,e2(sabao(),.920)))))+[0,1,2].map(i=>{const q=lim((t-e-i*.3)/1);return t>e+i*.3?em(mist(800,1090,suave(q)),mist(430,372,Math.sin(q*3.140)),e2(sabao(),.360+.04*i)):''}).join('')+(t>e+.2?em(1010,330,bota(t,{x:0,y:0,w:180,h:90,g:5,t0:e+.2,de:'perto',dur:.22,sd:3},()=>O.etiqueta('grátis',C.am,38))):'')+(t>f?poeTira(t,f,am,38,940,516,1.500,'baixo',{cor:C.tom,tin:C.pap}):''):'')
   )},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('compre')-.35,s.q('causa')-.5],v=s.q('planilha')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[350,340,390][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(440,436,bota(t,{x:0,y:0,w:330,h:150,g:-2,t0:v,de:'baixo',dur:.28,sd:5},()=>peca(corta(320,142,5,2),C.pap,`<path d="M0 0H320V36H0Z" fill="${C.fol}"/>`+lista(3,i=>`<path d="M0 ${70+i*32}H320" stroke="${C.cin}" stroke-width="3"/>`)+lista(3,i=>`<path d="M${80+i*80} 36V142" stroke="${C.cin}" stroke-width="3"/>`)))):''))}];
CENAS['estoque-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['estoque-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(604),x:()=>em(70,44,tira('no sistema',60,C.azu,C.pap,4).s,-2)+txt('128',230,330,230,{a:'middle',cor:C.azu})+em(790,44,tira('na prateleira',60,C.tom,C.pap,6).s,2)+txt('218',1020,330,230,{a:'middle',cor:C.ver})+em(90,388,e2(luva(),1.080))+em(1050,388,e2(luva(),1.080))+txt('?',625,300,230,{a:'middle',cor:C.tin})};}
