// A planilha que não fecha: um número disfarçado, a licença para mexer e o alarme.
const CONTA=(tot,x={})=>[['Item','Valor'],['Farinha','480'],['Embalagens',x.b3||'320'],['Energia','610'],['Total',tot]];
const tabela=(tot,{z=1,b3,pinta}={})=>O.planilha([250,170],CONTA(tot,{b3}),{h:72,z:38,cab:1,dir:[1],pinta:pinta||((i,j)=>i===0?C.mar:i===4?C.am:0)});
CENAS['lugares-exemplo']=[
// 1. a conta de cabeça e a conta da planilha
(t,s)=>{const[a,b,c,to,er]=s.d,h=[s.q('Quatrocentos')-.2,s.q('trezentos')-.25,s.q('seiscentos')-.25],da=s.q('mil')-.35,pl=s.q('Então')-.1,mn=s.q('mil',1)-.2,X=540;
  const lin=(x,i)=>bota(t,{x:X-330,y:52+i*112,w:360,h:110,g:[-1.500,1.200,-1][i],t0:h[i],de:['esq','cima','dir'][i],dur:.34,sd:i+3},()=>txt(x,330,92,112,{a:'end'}));
  return voo(t,[430,316,1.04],[pl-.05,1000,316,1,.8])(O.quadriculado(C.pap,'#cfe0de')+`<path d="M770-1600H5400V3000H770Z" fill="${C.fol}"/>`+em(770,-1500,`<path d="${corta(24,4000,31,4,50)}" fill="${C.pap}"/>`)+pontos('#4c7147',830,-60,44,24,21,7)
   +lin(a,0)+lin(b,1)+lin(c,2)+(t>h[1]?bota(t,{x:120,y:168,w:90,h:110,t0:h[1],de:'esq',dur:.3,sd:4,mudo:1},()=>txt('+',20,92,112,{cor:C.tom})):'')+(t>h[2]?bota(t,{x:120,y:280,w:90,h:110,t0:h[2],de:'esq',dur:.3,sd:5,mudo:1},()=>txt('+',20,92,112,{cor:C.tom})):'')
   +risca(t,da-.25,.4,[[130,408],[330,398],[560,404]],{cor:C.tin,esp:13,s:3})+(t>da?mao(to.slice(0,Math.ceil(lim((t-da)/.9)*to.length)),350,530,140,C.fol,-3):'')
   +bota(t,{x:880,y:70,w:466,h:432,g:1.500,t0:pl,de:'dir',dur:.46,sd:6},()=>tabela(t>mn?er:'…'))+(t>mn+.3?risca(t,mn+.35,.7,laco(1215,482,150,56,5,1.5),{cor:C.ver,esp:15,s:4})+mao('?',1430,470,190,C.ver,8):''))},
// 2. o pedido, dentro do arquivo
(t,s)=>{const[ti,cl,ped]=s.d,de=s.q('dentro')-.35,co=s.q('Claude')-.25,ex=s.q('Excel')-.3,pe=s.q('pergunto')-.15,na=s.q('não')-.1;
  return voo(t,[470,330,1.08],[co-.05,640,316,1,.8],[pe,700,316,1.02,.8])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,7))
   +bota(t,{x:40,y:40,w:1200,h:540,t0:-9,sd:3},()=>O.janela(1200,532,{tit:ti,barra:'#2f5236',cor:'#eef1ea'}))
   +em(70,106,tabela(s.d[3]))+(t<co+.5&&t>de?mao(s.d[4],806,250,98,C.ver,-5)+seta(t,de+.1,[770,290],[680,350],[568,330],{cor:C.ver,esp:16,s:5,ponta:46}):'')
   +bota(t,{x:640,y:88,w:600,h:484,t0:co,de:'dir',dur:.44,sd:5},()=>`<path d="${corta(600,484,41,1.500)}" fill="${C.pet}"/>`+em(110,44,(()=>{const r=tira(cl,46,C.tom,C.pap,5);return em(-80,-26,r.s)})()))
   +(t>pe?bota(t,{x:668,y:190,w:540,h:330,g:-1,t0:pe,de:'baixo',dur:.36,sd:6},()=>O.recado(t,'Você',ped,540,{z:48,n:Math.floor((t-pe)*3.900),marcas:[[6,9,na]]})):''))},
// 3. o 320 de bigode
(t,s)=>{const[n,tx,p]=s.d,ac=s.q('causa')-.3,tr=s.q('trezentos')-.35,nn=s.q('não')-.1,te=s.q('texto')-.15,di=s.q('disfarçado')-.25,so=s.q('soma')-.45,pu=s.q('pula')-.15,av=s.q('avisar')-.2;
  const lx=mist(880,331,suave(lim((t-s.c-.1)/.7))),ly=mist(120,298,suave(lim((t-s.c-.1)/.7)));
  return voo(t,[560,316,1],[tr,640,1110,1,.7],[so,640,1930,1,.7])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,7))
   +(t<tr+.8?em(100,60,tabela(s.d[3],{}))+em(lx+50,ly,O.lupa(116,`<path d="M-130-130H130V130H-130Z" fill="${C.pap}"/>`+(t>ac?txt(n,0,34,96,{a:'middle',cor:C.ver}):`<path d="M-100-20H100M-100 26H70" stroke="${C.cin}" stroke-width="16"/>`)))+(t>ac?mao('B3',760,210,110,C.pap,-6)+seta(t,ac+.1,[690,190],[610,190],[520,250],{cor:C.pap,esp:13,s:4,ponta:40}):''):'')
   // o número, de perto
   +`<path d="M-2600 700H5400V1540H-2600Z" fill="${C.am}"/><path d="${corta(3600,40,83,6)}" transform="translate(-1300 682)" fill="${C.pap}"/>`+pontos('#e8ab00',-60,780,44,34,14,8)
   +(t>tr-.2&&t<so+.8?bota(t,{x:250,y:880,w:480,h:320,g:-2,t0:tr-.15,de:'baixo',dur:.4,sd:4},()=>peca(corta(480,310,8,3),C.pap,txt(n,240,256,210,{a:'middle',cor:C.tin}),0)+(t>di?bota(t,{x:113,y:-44,w:254,h:160,t0:di,de:'cima',dur:.4,sd:5},()=>em(0,0,O.disfarce(),0,1.340)):''))
     +(t>nn?bota(t,{x:770,y:900,w:400,h:110,g:5,t0:nn,de:'perto',dur:.26,sd:5},()=>em(0,0,O.marcaCarimbo(s.d[4],56,C.ver))):'')+(t>te?poeTira(t,te,tx,104,960,1062,-4,'dir',{cor:C.tom,tin:C.pap}):''):'')
   // a soma pula o texto
   +`<path d="M-2600 1520H5400V4000H-2600Z" fill="${C.pet}"/><path d="${corta(3600,40,85,6)}" transform="translate(-1300 1502)" fill="${C.pap}"/>`+pontos('#285f6a',-60,1600,44,34,14,8)
   +(t>so-.2?['480',n,'610'].map((x,i)=>bota(t,{x:90+i*390,y:1920,w:320,h:190,g:[-2,3,-1.500][i],t0:so+.05+i*.08,de:'baixo',dur:.34,sd:i+4,mudo:i},()=>peca(corta(320,184,i+50,2.200),i===1?C.cin:C.pap,txt(x,160,130,112,{a:'middle',cor:i===1?'#6b665b':C.tin}),0)+(i===1?em(80,-40,O.disfarce(),0,.86):''))).join('')
     +(()=>{const S=()=>em(-52,-104,peca(corta(104,104,6,2),C.tom,txt('Σ',52,80,78,{a:'middle',cor:C.pap}),0));return t<pu?salta(t,so+.2,.4,[-120,1700],[250,1912],120,S,{som:'clique'}):salta(t,pu,.62,[250,1912],[1030,1912],210,S,{som:'clique'})})()
     +(t>pu?risca(t,pu+.1,.6,[[250,1790],[420,1712],[640,1682],[860,1712],[1030,1786]],{cor:C.am,esp:12,s:4}):'')+(t>av?poeTira(t,av,p,56,640,2146,-1.500,'baixo',{cor:C.am}):''):''))},
// 4. licença, total certo e alarme
(t,s)=>{const[cl,per,bo,er,ce,avi,no]=s.d,pd=s.f(0)-.05,au=s.q('autorizo')-.1,to=s.q('Total')-.1,mm=s.q('mil')-.3,mp=s.q('mais')-.1,um=s.q('aviso')-.25,q=t>mm;
  const toque=t>um+.4&&t<um+2.400?Math.sin(Math.floor(t*12)*2.100)*9:0;
  return voo(t,[690,316,1],[au+.35,560,316,1.04,.8],[mp,640,316,1,.7])(fundo(C.ceu,pontos('#8cc0c9',-60,-60,44,32,21,8)+`<path d="${corta(3000,500,75,3)}" transform="translate(-900 540)" fill="#7fb0b9"/>`)
   +em(60,72,tabela(q?ce:er,{pinta:(i,j)=>i===0?C.mar:i===4?(q?'#b9d3a6':C.am):i===2&&j===1&&t<au+.3?'#f6c9bd':0}))+(q?certo(t,mm+.25,590,452,46,{esp:19,s:4})+(t<mp+.1?poeTira(t,mm+.1,ce,150,900,190,-3,'perto',{cor:C.fol,tin:C.pap,t1:mp-.1,para:'cima'}):''):'')
   +bota(t,{x:600,y:70,w:600,h:380,g:1,t0:pd,de:'dir',dur:.4,t1:au+.4,para:'dir',sd:5},()=>O.recado(t,cl,per,600,{z:46,n:Math.floor((t-pd-.1)*8)})+(t>pd+.9?em(330,264,O.botao(bo,C.fol,t>au&&t<au+.25,C.pap,44)):''))
   +(t>au-.7&&t<mp?bota(t,{x:1000,y:320,w:200,h:260,t0:au-.65,de:'baixo',dur:.4,t1:au+.5,para:'baixo',sd:6},()=>`<g transform="translate(16 ${t>au&&t<au+.25?6:20}) rotate(66)">${O.dedo('#e8b48c',C.azu)}</g>`):'')
   +(t>um?bota(t,{x:700,y:60,w:300,h:280,t0:um,de:'cima',dur:.4,sd:7},()=>em(150,20,em(-125,0,O.ferramenta('campainha',2.500)),toque))+(t>um+.4?[0,1].map(i=>risca(t,um+.45+i*.12,.3,[[1010+i*44,130-i*20],[1034+i*50,190],[1010+i*44,250+i*20]],{cor:C.ver,esp:13,s:i+3})).join(''):'')+poeTira(t,um+.15,avi,64,880,340,-2,'dir',{cor:C.tom,tin:C.pap})+(t>s.q('erro')-.2?bota(t,{x:680,y:452,w:440,h:90,g:1.500,t0:s.q('erro')-.2,de:'baixo',dur:.34,sd:8},()=>{const r=tira(no,42,C.pap,C.tin,8);return r.s}):''):''))},
// 5. o varal: explicação, correção e alarme
(t,s)=>{const l=s.d,h=[s.q('Primeiro')-.1,s.q('Depois')-.1,s.q('fim')-.35],v=[s.q('explicação')-.2,s.q('correção')-.2,s.q('alarme')-.2],N=['lupa','lapis','campainha'],X=[80,470,860],Y=[96,122,90];
  return voo(t,[640,300,1],[h[2]-.1,680,306,1.04,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,42,32,21,8)+em(1080,40,O.sol(1),0,.01))+`<path d="M-700 70Q300 130 640 120T2000 60" stroke="${C.mae}" stroke-width="9" fill="none"/>`
   +N.map((n,i)=>{const g=t<h[i]?0:Math.sin((t-h[i])*3.200+i)*(3.500*Math.exp(-(t-h[i])*.5)+1);return bota(t,{x:X[i],y:Y[i],w:330,h:400,t0:h[i],de:'cima',dur:.38,sd:i+4},()=>`<g transform="rotate(${n1(g*10)/10} 165 0)">${peca(corta(330,390,i+80,2.200),[C.pap,C.ceu,C.tom][i],em(75,36,O.ferramenta(n,1.8))+(t>v[i]?bota(t,{x:0,y:262,w:330,h:90,t0:v[i],de:'perto',dur:.24,sd:i+3,mudo:1},()=>txt(l[i],165,62,50,{a:'middle',cor:i===2?C.pap:C.tin})):''),0)}${[90,240].map(x=>em(x,-22,recorta(`<path d="M-9 0H9V46H-9Z" fill="${C.mad}"/><path d="M-9 18H9" stroke="${C.cin}" stroke-width="6"/>`))).join('')}</g>`)}).join(''))}];
CENAS['lugares-exemplo'].vira={1:'baixo',2:'corte',3:'dir',4:'baixo'};
CENAS['lugares-exemplo'].capa={cena:0,t:s=>s.q('noventa')+.4,x:()=>{const r=tira('Por que não fecha?',76,C.am,C.tin,9);return em(640-r.w/2,560,r.s,-2)}};
