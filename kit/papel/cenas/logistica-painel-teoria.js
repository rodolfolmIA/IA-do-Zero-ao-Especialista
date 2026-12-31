// A luz do painel acende antes de o motor parar. O Vigia de entregas faz o mesmo: avisa enquanto dá tempo.
{const TOM={pele:'#c98e64',cabelo:'#d8d2c6',tipo:'careca',roupa:C.ceu,oculos:1,rugas:1};
// painel de carro visto do banco. luz de 0 a 1
const painel=(t,luz)=>`<path d="M-700 ${300}Q640 90 1980 300V1400H-700Z" fill="#0c2329"/><path d="M-700 340Q640 130 1980 340V1400H-700Z" fill="#1b3a43"/>`+em(330,400,O.medidor(.46+Math.sin(doze(t)*2)*.02,128,C.ceu,C.ver))+em(950,400,O.medidor(.3+Math.sin(doze(t)*1.500+1)*.015,128,C.fol,C.ver))+em(640,330,O.luz(luz,C.am,O.motorzinho(luz>.4?C.tin:'#6b7174',8)),0,1.250)+`<circle cx="640" cy="900" r="400" fill="none" stroke="#071315" stroke-width="64"/><circle cx="640" cy="900" r="400" fill="none" stroke="#2f2c28" stroke-width="44"/>`;
// estrada vista pelo vidro
const vidro=o=>fundo(C.ceu,pontos('#8fbfc7',-60,-100,44,14,20,7))+O.morros(250,C.fol,5)+`<path d="M560 230H720L1100 420H180Z" fill="#3a3833"/>`+lista(5,i=>{const k=((i/5+o*.5)%1),y=230+k*k*190,z=.3+k;return`<path d="M${n1(640-7*z)} ${n1(y)}h${n1(14*z)}v${n1(30*z)}h${n1(-14*z)}z" fill="${C.pap}"/>`});
CENAS['logistica-painel-teoria']=[
// 1. a luz acende antes
(t,s)=>{const[a,b]=s.d,ac=s.q('acende')-.2,av=s.q('avisar')-.25,ai=s.q('ainda')-.25,l=t<ac?0:t<ac+.8?Math.floor((t-ac)*8)%2:.72+Math.sin(t*5)*.28;
  return voo(t,[640,340,1],[ac,640,330,1.420,1],[ai,640,330,1.150,.8])(vidro(doze(t))+painel(t,l))
   +(t>s.q('antes')-.2&&t<av?poeTira(t,s.q('antes')-.2,a,62,640,28,-1.500,'cima',{cor:C.tin,tin:C.am,t1:av-.05,para:'cima'}):'')+(t>ai?poeTira(t,ai,b,86,640,34,-2,'perto',{cor:C.am}):'')},
// 2. cinco números bastam
(t,s)=>{const[a,L]=s.d,h=[s.q('prazo')-.2,s.f(2)-.05,s.q('prazo',1)-.25,s.q('frete')-.25,s.q('risco')-.35],V=[.8,.9,.7,.041,.083],K=[C.fol,C.fol,C.am,C.ceu,C.tom],X=[70,470,870,270,670],Y=[136,136,136,356,356];
  return voo(t,[590,320,1.050],[h[2],690,320,1.050,.8],[h[3],600,330,1.050,.8],[h[4]+.5,640,325,1,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+(t>s.c+.2?X.map((x,i)=>`<path d="${corta(338,190,i+31,1.500)}" transform="translate(${x+3} ${Y[i]+3})" fill="none" stroke="${C.pap}" stroke-opacity=".45" stroke-width="5" stroke-dasharray="18 14"/>`).join(''):'')
   +L.map(([n,v],i)=>t>h[i]?bota(t,{x:X[i],y:Y[i],w:350,h:202,g:[-1.500,1,-1,1.500,-1][i],t0:h[i],de:'baixo',dur:.36,sd:i+3},()=>peca(corta(344,196,i+11,1.800),C.pap,(i<3?em(78,74,O.medidor(V[i]*suave(lim((t-h[i]-.2)/.6)),56,K[i])):i===3?em(18,54,O.caminhao(0,'',C.pap),0,.21)+em(18,40,`<path d="M0 78H136" stroke="${C.tin}" stroke-width="5"/>`):em(84,84,O.luz(.7+Math.sin(t*6)*.3,C.tom,txt('!',0,24,72,{a:'middle',cor:C.pap})),0,.8))+txt(v,246,104,i===4?96:74,{a:'middle'})+txt(n,172,176,i===3?31:34,{a:'middle',f:'l'}))):'').join(''))
   +poeTira(t,s.c+.12,a,62,460,24,-1.500,'esq',{cor:C.am})},
// 3. a média esconde uma pessoa
(t,s)=>{const[a,b,c]=s.d,oi=s.f(1)-.1,pa=s.q('bom')-.3,qu=s.f(2)-.1,ce=s.q('cem')-.3,G=['#5d7f55','#6f9266','#4d6e47'];
  return voo(t,[640,340,1.020],[qu,1010,400,1.700,1],[ce,860,320,1.100,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 520)" fill="${C.pap}" opacity=".7"/>`
   +lista(10,i=>{const r=i>7,x=70+i*116;return bota(t,{x,y:300,w:100,h:230,t0:s.c+.2+i*.05,de:'baixo',dur:.3,sd:i+3,mudo:i%3},()=>i===8&&t>qu-.1?em(-24,56,O.gente({...TOM,boca:3,pisca:pisca(t)}),0,.58):em(0,40,O.peao(t>oi+.2+i*.04?r?C.ver:G[i%3]:'#8d8a82'),0,1.500))}))
   +(t<qu?(t<oi?poeTira(t,s.c+.1,'a média',70,640,40,-2,'esq',{cor:C.tin,tin:C.am,t1:oi-.05,para:'cima'}):poeTira(t,oi+.1,a,96,560,36,-2,'perto',{cor:C.fol,tin:C.pap,t1:qu-.05,para:'cima'})+(t>pa?poeTira(t,pa,b,58,930,150,3,'dir',{cor:C.pap,t1:qu-.05,para:'dir'}):'')):'')
   +(t>ce?poeTira(t,ce,c.split(': ')[1],82,520,60,-2,'perto',{cor:C.ver,tin:C.pap})+poeTira(t,ce-.1,c.split(': ')[0],46,420,186,-1.500,'esq',{cor:C.pap}):'')},
// 4. seis situações, na ordem
(t,s)=>{const[a,L,b]=s.d,or=s.q('ordem')-.2,va=s.q('vale')-.2,h=i=>s.c+.7+i*.3,K=[C.ros,C.mar,C.tom,C.am,C.ceu,C.fol],q=lim((doze(t)-va)/1.200),alvo=2,y=mist(60,150+alvo*68+4,suave(q)),pa=Math.min(alvo,Math.floor(q*3.2));
  return voo(t,[560,320,1.060],[or,600,330,1.020,.8])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))
   +L.map((x,i)=>t>h(i)?bota(t,{x:330,y:140+i*68,w:620,h:64,g:[-.6,.6][i%2],t0:h(i),de:i%2?'dir':'esq',dur:.3,sd:i+3,mudo:i%2},()=>peca(corta(620,60,i+13,1.500),t>va&&i<alvo&&q>(i+1)/4?'#5b6d76':K[i],txt(x,96,43,40,{cor:i===2||i===5?C.pap:C.tin}))+(t>or?em(44,30,recorta(`<circle r="25" fill="${C.tin}"/>`)+txt(i+1,0,13,36,{a:'middle',cor:C.am})):'')):'').join('')
   +(t>va?em(1010,y,em(0,-30,O.caixa(),0,.62)+`<path d="M-50 10H-10" stroke="${C.am}" stroke-width="10" stroke-linecap="round"/><path d="M-36-6L-54 10L-36 26" stroke="${C.am}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)+(q>=1?risca(t,va+1.250,.4,laco(640,306,340,48,4,1.150),{cor:C.am,esp:11,s:4}):''):''))
   +poeTira(t,s.c+.1,a,60,300,24,-2,'esq',{cor:C.am})+(t>va?poeTira(t,va+.1,b,42,890,40,1.500,'dir',{cor:C.pap}):'')},
// 5. o Vigia de entregas
(t,s)=>{const[a,b,c,d]=s.d,oi=s.q('oito')-.3,se=s.q('separa')-.2,pr=s.f(1)-.1,qu=s.q('Quem')-.2,i=Math.min(11,Math.max(0,Math.floor((doze(t)-s.c-.5)*4)));
  return voo(t,[560,320,1.060],[se,680,320,1.040,.8],[qu,760,330,1.060,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +bota(t,{x:60,y:190,w:270,h:310,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.vigia(t,{olha:1,alerta:t>se&&t<se+.6}),0,1.320))
   +bota(t,{x:400,y:130,w:330,h:430,g:-1,t0:s.c+.15,de:'baixo',dur:.4,sd:4},()=>peca(corta(326,424,12,1.700),C.pap,lista(12,k=>{const r=k===10||k===11,lido=t>s.c+.5+k*.25;return`<path d="${corta(296,28,k+5,1)}" transform="translate(15 ${14+k*34})" fill="${r&&t>se?[C.tom,C.am][k-10]:lido?'#dfe8df':'#f0eadb'}"/>`+txt('P-'+(309+k),28,36+k*34,24,{cor:r&&t>se&&k===10?C.pap:C.tin})+`<path d="M120 ${28+k*34}h${[120,90,140][k%3]}" stroke="#000" stroke-opacity=".2" stroke-width="9" stroke-linecap="round"/>`})))
   +(t>oi&&t<pr?bota(t,{x:800,y:180,w:260,h:260,t0:oi,de:'cima',dur:.36,t1:pr-.05,para:'cima',sd:5},()=>em(130,130,O.relogio(8.117,118))):'')
   +(t>pr?bota(t,{x:810,y:170,w:380,h:300,g:1.500,t0:pr,de:'dir',dur:.38,sd:6},()=>em(0,0,O.recado(t,'aviso','O P-319 atrasou e chega na segunda.',360,{z:40,sd:4}))+em(20,250,O.botao(d,t>qu?C.fol:C.cin,0,t>qu?C.pap:C.tin,34))):'')
   +(t>qu?em(mist(1400,1090,suave(lim((doze(t)-qu)/.4))),420+(t>qu+.7&&t<qu+.9?10:0),O.dedo('#c98a5e',C.pet),0,.9):''))
   +poeTira(t,s.c+.15,a,58,360,24,-1.500,'esq',{cor:C.tin,tin:C.pap})+(t>oi+.2&&t<pr?poeTira(t,oi+.25,b,66,930,464,2,'perto',{cor:C.am,t1:pr-.05,para:'baixo'}):'')+(t>pr+.2?poeTira(t,pr+.25,c,54,960,40,2,'perto',{cor:C.am}):'')},
// 6. um bom aviso tem três partes
(t,s)=>{const[a,L,b]=s.d,h=[s.q('que')-.25,s.q('data')-.25,s.q('precisa')-.5],di=s.f(2)-.1,T=['Seu pedido atrasou.','Chega na segunda, 1º de março.','Você não precisa fazer nada.'];
  return voo(t,[640,325,1.020],[di,690,330,1.020,.8])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +bota(t,{x:90,y:126,w:700,h:430,g:-.8,t0:s.c+.1,de:'baixo',dur:.4,sd:4},()=>peca(corta(694,420,9,2),C.pap,T.map((x,i)=>`<path d="${corta(634,112,i+21,1.500)}" transform="translate(30 ${26+i*128})" fill="${t>h[i]?[C.ros,C.am,C.ceu][i]:'#efe8d8'}"/>`+(t>h[i]?txt(x,60,96+i*128,x.length>25?38:44):'')).join('')))
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i]+.05,x,44,1016,178+i*126,[2,-1.500,1.500][i],'dir',{cor:C.tin,tin:[C.ros,C.am,C.ceu][i],t1:di-.05,para:'dir'}):'').join('')
   +(t>di?bota(t,{x:850,y:170,w:330,h:260,g:3,t0:di,de:'dir',dur:.36,sd:7},()=>O.bilhete('Volto a avisar às 11h',320,220,C.am,{z:62,sd:7}))+(t>di+.2?em(1020,470,O.relogio(11,62)):''):''))
   +poeTira(t,s.c+.12,a,62,400,22,-1.500,'esq',{cor:C.am})},
// 7. acendeu? ainda dá tempo
(t,s)=>{const[a,b,c]=s.d,ai=s.q('Ainda')-.2,ex=s.f(1)-.12,du=s.q('duas')-.3,l=.72+Math.sin(t*6)*.28;
  return t<ex+.3?voo(t,[640,330,1.250],[ai,640,340,1.080,.8])(vidro(doze(t))+painel(t,l))+(t>s.c+.1?poeTira(t,s.c+.1,a,76,380,30,-3,'esq',{cor:C.tin,tin:C.am,t1:ex-.05,para:'cima'}):'')+(t>ai?poeTira(t,ai,b,76,900,34,2,'dir',{cor:C.am,t1:ex-.05,para:'cima'}):'')
   :voo(t,[640,330,1.040],[du,560,330,1.100,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
    +bota(t,{x:830,y:160,w:300,h:300,g:2,t0:ex+.05,de:'dir',dur:.4,sd:7},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
    +[0,1].map(i=>t>du+i*.25?bota(t,{x:190+i*280,y:210,w:220,h:220,t0:du+i*.25,de:'cima',dur:.34,sd:i+3},()=>em(110,110,O.luz(.7+Math.sin(t*6+i)*.3,[C.ver,C.am][i],txt('!',0,30,88,{a:'middle',cor:[C.pap,C.tin][i]})),0,1.450)):'').join(''))
    +(t>du+.5?poeTira(t,du+.55,c,62,430,478,-2,'baixo',{cor:C.pap}):'')}];
CENAS['logistica-painel-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'dir',5:'esq',6:'baixo'};
CENAS['logistica-painel-teoria'].capa={cena:0,t:s=>s.q('acende')+2.100,x:()=>{const r=tira('Ainda dá tempo?',92,C.tin,C.am,9);return em(640-r.w/2,40,r.s,-2)}};}
