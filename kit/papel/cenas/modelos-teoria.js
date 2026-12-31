// Quatro modelos e cinco níveis de esforço: a estrada, as pilhas de papel e a largada.
CENAS['modelos-teoria']=[
// 1. um caminhão para buscar o pão?
(t,s)=>{const[pao,mod,esf,igual]=s.d,ch=s.q('caminhão')-.75,pa=s.q('pão')-.25,ig=s.q('igual')-.25,du=s.f(2)-.05,mo=s.q('modelo')-.15,es=s.q('esforço')-.15,x=mist(-760,250,1-Math.pow(1-lim((doze(t)-ch)/1.3),3));
  return voo(t,[700,330,1.03],[ch+.3,560,330,1.03,1],[du,560,1010,1,.7])(fundo(C.ceu,em(150,50,O.nuvem(1))+em(700,24,O.nuvem(.7))+O.morros(420,'#8fbcc4',6))+`<path d="${corta(3400,90,81,2,60)}" transform="translate(-1300 470)" fill="${C.cin}"/>`+O.pista(520,3600,0,-1300)
   +`<path d="M-1500 700H3000V2400H-1500Z" fill="${C.pet}"/><path d="${corta(3400,30,82,6)}" transform="translate(-1300 686)" fill="${C.pap}"/>`+pontos('#285f6a',-100,760,46,30,21,8)
   +bota(t,{x:900,y:118,w:360,h:390,t0:s.c+.05,de:'baixo',sd:3},()=>O.padaria())
   +em(x,262,O.caminhao(x*.9,t>pa+.1?em(130,40,O.pao(),-6,1.05):''))
   +(t>pa-.5&&t<pa+.12?salta(t,pa-.45,.5,[960,380],[390,320],220,()=>O.pao(),{fica:0,gira:-180,z0:.5}):'')
   +(t>pa?poeTira(t,pa+.2,pao,64,440,150,-2.5,'perto',{t1:du,para:'cima'}):'')
   +(t>ig?poeTira(t,ig,igual,50,470,232,2,'esq',{cor:C.tom,tin:C.pap,t1:du,para:'cima'}):'')
   +[210,640].map((x,i)=>`<path d="${corta(330,346,i+50,2)}" transform="translate(${x+5} 795)" fill="none" stroke="${C.pap}" stroke-width="6" stroke-dasharray="20 16" opacity=".7"/>`+txt('?',x+170,1024,190,{a:'middle',cor:'#3c727c'})).join('')
   +[[mo,mod,'motor',210,-3,C.am],[es,esf,'cinto',640,3,C.pap]].map(([h,n,ic,x,g,cor],i)=>bota(t,{x,y:790,w:340,h:360,g,t0:h,de:i?'dir':'esq',dur:.38,sd:i+4},()=>peca(corta(340,356,i+30,2.2),cor,em(70,36,i?O.pilhaEsforco(t,h):O.ferramenta(ic,2))+txt(n,170,322,62,{a:'middle'}),0)+fita(170,0,i?4:-4))).join('')
   +(t>es+.5?txt('+',595,1000,110,{a:'middle',cor:C.am}):''))},
// 2. a estrada dos quatro modelos
(t,s)=>{const[ha,so,op,fa,h1,h2,s1,s2,s3,o1,o2,o3,o4,o5,f1,lv,mc]=s.d,H=['Haiku','Sonnet','Opus','Fable'].map(p=>s.q(p)-.55),an=(t-s.c)*260;
  const nota=(x,y,t0,l,g,cor=C.pap,z=40)=>poeTira(t,t0,l,z,x,y,g,'cima',{cor});
  const le=s.q('leve')-.15,cp=s.q('capaz')-.15;
  return voo(t,[640,-1190,1],[H[0]+.2,640,316,1,.8],[H[1]-.15,1920,316,1,1.05],[H[2]-.15,3200,316,1,1.05],[H[3]-.15,4480,316,1,1.05])(fundo('#e9cf95',O.morros(440,'#dcbb78',4,4600,-1500)+O.morros(470,'#cfa862',8,4600,-1500))
   +`<path d="M-2600-1600H5400V150H-2600Z" fill="${C.ceu}"/>`+O.morros(170,'#dcbb78',4,4900,-1200)+`<path d="M-2600 180H5400V520H-2600Z" fill="#e9cf95"/>`+[[300,40,1],[1500,20,.8],[2300,60,1],[3500,30,.9]].map(([x,y,z])=>em(x,y,O.nuvem(z))).join('')
   +O.pista(470,6400,an,-2300)+`<path d="${corta(1600,1900,86,8,60)}" transform="translate(3890 150)" fill="${C.pap}"/><path d="${corta(1600,1900,87,8,60)}" transform="translate(3906 158)" fill="#4f9aa6"/>`+[0,1,2,3,4].map(i=>reta(`M3930 ${300+i*92}${lista(24,k=>`q30 ${k%2?15:-15} 60 0`)}`,'#7fc0c9',8,`transform="translate(${n1(Math.sin(Math.floor(t*6)*.5+i)*10)} 0)"`)).join('')
   +`<path d="${corta(3400,700,88,6,60)}" transform="translate(-1000 -1640)" fill="${C.am}"/>`+`<path d="${corta(3400,60,89,3,60)}" transform="translate(-1000 -1010)" fill="${C.tin}"/>`
   +(t<H[0]+1.2?[[30,-1200,()=>em(0,0,O.moto(an),0,.76)],[262,-1166,()=>em(0,0,O.carro(an,C.tom),0,.9)],[584,-1206,()=>em(0,0,O.caminhao(an),0,.64)],[1006,-1240,()=>em(0,0,O.barco(t),0,.7)]].map(([x,y,d],i)=>bota(t,{x,y,w:260,h:240,t0:s.c+.1+i*.22,de:'cima',dur:.36,sd:i+3},d)).join('')+seta(t,le,[70,-1400],[640,-1440],[1210,-1392],{cor:C.tom,esp:18,s:4,ponta:54})+(t>le?poeTira(t,le,lv,50,190,-1370,-2,'cima'):'')+(t>cp?poeTira(t,cp,mc,50,1080,-1370,2,'cima',{cor:C.tin,tin:C.pap}):''):'')
   // Haiku
   +em(330,300,O.moto(an*2.2),0,1.02)+[0,1,2,3,4,5,6].map(i=>{const q=((t-H[0])*.55+i/7)%1;return t>s.q('regra')-.2?em(700+q*640,392-Math.sin(q*3.14)*150-10,peca(corta(74,52,3,1),C.pap,`<path d="M4 6L37 32L70 6" fill="none" stroke="${C.tom}" stroke-width="5"/>`,0),n1(q*120-30),1):''}).join('')
   +em(110,56,O.placaNome(ha,C.pet,72,8))+nota(840,70,s.q('regra')-.15,h1,-2)+nota(840,146,s.q('rápido')-.15,h2,2,C.am,48)
   // Sonnet
   +em(1660,316,O.carro(an*2.2,C.tom),0,1.22)+em(1390,56,O.placaNome(so,C.pet,72,8))+[[s.q('e-mail'),s1,1900,40,-3],[s.q('resumo'),s2,2130,56,3],[s.q('fórmula'),s3,2380,40,-2]].map(([h,l,x,y,g])=>nota(x,y,h-.12,l,g)).join('')
   +(t>s.q('começo')-.2?risca(t,s.q('começo'),.9,[[2130,300],[2230,270],[2320,290],[2420,268]],{cor:C.tom,esp:10,s:4})+salta(t,s.q('começo')-.15,.3,[2130,40],[2130,296],0,()=>O.alfinete(C.pet,.8))+(t>s.q('fim')-.15?salta(t,s.q('fim')-.15,.3,[2430,20],[2430,262],0,()=>recorta(`<path d="M-4-110h9v112h-9z" fill="${C.mae}"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M${5+(i%4)*20} ${-110+(i>>2)*20}h20v20h-20z" fill="${(i+(i>>2))%2?C.tin:C.pap}"/>`).join('')}`)):''):'')
   // Opus
   +em(2700,232,O.caminhao(an*2,[[s.q('documento'),14,52],[s.q('planilha'),112,46],[s.q('comparação'),210,50],[s.q('sistema'),308,50]].map(([h,x,y],i)=>bota(t,{x,y,w:86,h:104,t0:h-.12,de:'cima',dur:.26,sd:i+3},[()=>O.folha(86,104,{sd:3,linhas:4,y0:24,passo:20,m:12,dobra:0}),()=>O.folha(86,104,{sd:4,linhas:0,dobra:0,x:`<path d="M8 26H78M8 48H78M8 70H78M8 92H78M32 14V98M56 14V98" stroke="${C.fol}" stroke-width="4"/>`}),()=>peca(corta(86,104,5,1),C.pap,`<path d="M43 8V96" stroke="${C.cin}" stroke-width="5"/><path d="M10 30h24M10 50h24M52 30h24M52 50h24" stroke="${C.tom}" stroke-width="7"/>`,0),()=>peca(corta(86,104,6,1),C.tin,`<path d="M12 26h40M22 46h44M22 66h30M12 86h26" stroke="${C.am}" stroke-width="7"/>`,0)][i]())).join('')))
   +em(2670,50,O.placaNome(op,C.pet,72,8))+[[s.q('documento'),o1,3010,48,-2],[s.q('planilha'),o2,3290,56,2],[s.q('comparação'),o3,3090,130,1.5],[s.q('sistema'),o4,3380,134,-2]].map(([h,l,x,y,g])=>nota(x,y,h-.12,l,g)).join('')+(t>s.q('ponto')-.2?bota(t,{x:3300,y:236,w:460,h:80,t0:s.q('ponto')-.15,de:'dir',sd:4},()=>{const r=tira(o5,46,C.am,C.tin,8);return r.s}):'')
   // Fable
   +em(4210,230+Math.sin(Math.floor(t*6)*.5)*7,O.barco(t),Math.sin(Math.floor(t*4)*.6)*2,1.05)+em(3990,56,O.placaNome(fa,C.pet,72,8))+(t>s.q('longo')-.3?em(4860,430,O.bussola(Math.sin(t*2.2)*50),0,.9)+risca(t,s.q('longo')-.2,1.6,[[4560,330],[4680,250],[4760,330],[4660,380],[4640,280],[4800,190],[4960,250]],{cor:C.pap,esp:9,s:5}):'')+nota(4740,70,s.q('caminho')-.15,f1,-2,C.am,46))},
// 3. cinco níveis: cinco pilhas de trabalho
(t,s)=>{const[tit,...n]=s.d,h=[s.q('Baixo')-.15,s.q('Médio')-.15,s.q('Alto')-.15,s.q('Muito')-.15,s.q('Máximo')-.15],Q=[2,6,12,21,33],X=i=>66+i*236,tr=s.q('trabalha')-.2;
  const topo=[()=>em(-8,18,O.olho(),0,.78),()=>em(6,14,O.xicara(t),0,.86),()=>em(-34,6,O.etiqueta('R$',C.am,46),-6,.94),()=>em(52,56,O.relogio((t-h[3])*2.2,52)),()=>O.ferramenta('alvo',1.1)];
  return voo(t,[640,316,1.05],[h[0]-.3,540,316,1.06,.9],[h[2]-.2,660,316,1.04,.9],[h[3]-.2,740,316,1.04,.9],[h[4]+1.4,640,316,1,1])(fundo(C.ros,pontos('#e59d86',-60,-60,44,30,21,8))+O.madeira(478)
   +(t<h[0]+.1?bota(t,{x:360,y:186,w:560,h:300,t0:s.c+.1,de:'baixo',sd:3,t1:h[0]-.25,para:'baixo'},()=>O.folha(560,330,{sd:9,linhas:0})+[0,1,2,3].map(i=>{const q=lim((t-tr+.6-i*.42)/.42);return q>0?`<path d="M44 ${84+i*58}h${n1([460,430,470,300][i]*q)}" stroke="${C.azu}" stroke-width="11" stroke-linecap="round"/>`:''}).join('')+(()=>{const k=lim((t-tr+.6)/.42,0,3.99),i=Math.floor(k);return em(30+[460,430,470,300][i]*(k-i),62+i*58,recorta(O.escreve('#b87650',C.pet)))})()):'')
   +poeTira(t,s.c+.2,tit,58,640,36,-1.8,'cima',{t1:h[0]-.2,para:'cima'})
   +n.map((x,i)=>{const q=lim((doze(t)-h[i])/[.3,.5,.7,1,1.4][i]),k=Math.max(0,Math.ceil(Q[i]*q));if(!k)return'';for(let j=0;j<Math.min(4,Q[i]);j++)ev(h[i]+.06+j*.14,'papel');return em(X(i),492,O.pilha(k,170,i+3))+(q>=1?bota(t,{x:X(i)+34,y:492-Q[i]*9-112,w:104,h:104,t0:h[i]+[.3,.5,.7,1,1.4][i],de:'cima',dur:.3,sd:i+5},topo[i]):'')+poeTira(t,h[i]+.05,x,40,X(i)+86,506,[-2,1.5,-1.5,2,-1][i],'baixo',{cor:i===4?C.tom:C.am,tin:i===4?C.pap:C.tin})}).join(''))},
// 4. a largada: cada modelo tem um ponto de partida
(t,s)=>{const[cab,lin]=s.d,h=[s.q('Haiku')-.2,s.q('Sonnet')-.2,s.q('Opus')-.2,s.q('Fable')-.25],mz=s.q('Médio')-.15,al=s.q('Alto')-.15,tr=s.q('Trocou')-.15,vo=s.q('Volte')-.1,Y=i=>62+i*132;
  const v=[()=>em(0,0,O.moto(0),0,.42),()=>em(-8,24,O.carro(0,C.tom),0,.42),()=>em(-20,14,O.caminhao(0),0,.27),()=>em(4,-6,O.barco(t),0,.36)];
  return voo(t,[640,320,1],[tr,640,320,1.03,.8])(fundo('#b5533a',pontos('#a4472f',-60,-60,44,32,21,8))+[0,1,2,3,4].map(i=>`<path d="${corta(1700,8,i+20,1)}" transform="translate(-200 ${Y(i)-12})" fill="${C.pap}"/>`).join('')
   +`<g transform="translate(560 46)">${lista(18,i=>`<path d="M${(i%2)*22} ${i*30}h22v30h-22z" fill="${C.tin}"/><path d="M${((i+1)%2)*22} ${i*30}h22v30h-22z" fill="${C.pap}"/>`)}</g>`
   +lin.map(([m,e],i)=>bota(t,{x:46,y:Y(i),w:120,h:110,t0:s.c+.15+i*.16,de:'esq',dur:.4,sd:i+3},v[i])+poeTira(t,h[i],m,58,360,Y(i)+16,[-1.5,1,-1,1.5][i],'esq',{cor:C.pap})
     +bota(t,{x:660,y:Y(i)+4,w:330,h:96,t0:i<3?mz+i*.12:al,de:'dir',dur:.34,sd:i+7},()=>recorta(`<path d="M0-4h12v112h-12z" fill="${C.mae}"/><path d="M12 2L300 10L270 46L304 84L12 88Z" fill="${i===3?C.am:C.ceu}"/>`)+txt(e,140,66,56,{a:'middle'}))).join('')
   +(t>tr?risca(t,tr,.5,laco(360,Y(1)+52,150,56,4,1.2),{cor:C.am,esp:13,s:3})+seta(t,tr+.45,[500,Y(1)+92],[556,Y(2)+60],[486,Y(3)+20],{cor:C.am,esp:13,s:5,ponta:40}):'')+(t>vo?risca(t,vo+.1,.6,laco(812,Y(3)+50,196,66,6,1.5),{cor:C.pap,esp:14,s:7}):''))},
// 5. as quatro placas: como escolher
(t,s)=>{const[tit,q1,r1,q2,r2,q3,r3,q4,r4]=s.d,h=[s.f(1)-.15,s.q('tamanho')-.35,s.f(3)-.1,s.f(4)-.1],r=[s.q('suba')-.15,s.q('pede')-.1,s.q('esforço')-.3,s.q('Haiku')-.15],X=[210,830,1450,2070],fim=s.q('Haiku')+.05;
  const ic=[()=>reta('M46 100C0 78 104 62 54 40S74 12 54 2',C.tin,15)+`<circle cx="54" cy="2" r="13" fill="${C.ver}"/>`,()=>em(-14,-14,V.ico.trena,0,1.28),()=>txt('R$',50,72,64,{a:'middle'}),()=>reta('M18 40a36 32 0 0 1 62-14M82 60a36 32 0 0 1-62 14',C.tin,11)+reta('M84 8v20h-20M16 92v-20h20',C.tin,11)];
  return voo(t,[1390,316,.47],[h[0]-.25,X[0]+230,316,1,.8],[h[1]-.2,X[1]+230,316,1,.8],[h[2]-.2,X[2]+230,316,1,.8],[h[3]-.2,X[3]+230,316,1,.8],[fim,1390,316,.47,.6])(fundo(C.fol,O.morros(380,'#6d9064',4,4400,-1500)+O.morros(470,'#547449',7,4400,-1500))+`<path d="M-2600-1600H5400V130H-2600Z" fill="${C.ceu}"/>`+O.morros(180,'#6d9064',9,4600,-1500)+`<path d="M-2600 170H5400V300H-2600Z" fill="#6d9064"/>`+O.morros(330,C.fol,7,4600,-1500)+O.pista(540,6000,0,-1900)
   +[[-120,320],[620,350],[1250,330],[1870,356],[2500,320],[3000,350],[-700,340]].map(([x,y],i)=>em(x,y,recorta(`<path d="M-9 60h18v70h-18z" fill="${C.mae}"/><path d="${roda(70,i+4,5,14)}" fill="${i%2?'#4d6e47':'#3f6040'}"/>`))).join('')
   +poeTira(t,s.c+.15,tit,150,1390,-60,-2,'cima',{t1:h[0]-.2,para:'cima'})
   +[q1,q2,q3,q4].map((q,i)=>bota(t,{x:X[i]-150,y:96,w:170,h:440,z:1.12,t0:h[i],de:'baixo',dur:.42,sd:i+3},()=>O.placa(ic[i](),C.am,320))+(t>h[i]+.1?poeTira(t,h[i]+.15,q,54,X[i]+(i===0?330:300),150,[-2,1.5,-1.5,2][i],'dir'):'')+(t>r[i]?poeTira(t,r[i],[r1,r2,r3,r4][i],50,X[i]+(i===0?330:310),258,[1.5,-1.5,1.5,-1.5][i],'dir',{cor:C.tin,tin:C.pap}):'')).join(''))},
// 6. não ficou bom? esforço ou modelo
(t,s)=>{const[tit,a,b,c,e,d1,d2,d3,m]=s.d,ol=s.q('Olhe')-.15,h=[s.q('Parou')-.15,s.q('pulou')-.15,s.q('não',1)-.15],es=s.q('Suba')-.15,k=[s.q('Leu')-.15,s.q('tentou')-.15,s.q('errou')-.15],mo=s.q('Aí')-.1;
  const item=(x,y,t0,l,ok,g)=>bota(t,{x,y,w:440,h:84,g,t0,de:x<640?'esq':'dir',dur:.32,sd:y},()=>peca(corta(440,80,Math.round(y/9),1.8),C.pap,txt(l,92,54,42),0)+(ok?certo(t,t0+.3,46,40,22,{esp:11,s:3}):xis(t,t0+.3,46,40,20,{esp:10,s:4})));
  return voo(t,[640,316,1.04],[h[0]-.1,480,316,1.06,.7],[k[0]-.2,800,316,1.06,.8],[mo+.5,640,316,1,.8])(fundo(C.ceu,pontos('#fff',-80,-60,34,32,21,8))+`<path d="M640-600L626-300L652 0L632 260L650 520L630 1400H3000V-600Z" fill="${C.pap}" transform="translate(-9 0)"/><path d="M640-600L626-300L652 0L632 260L650 520L630 1400H3000V-600Z" fill="${C.am}"/>`+pontos('#e8ab00',760,-60,40,32,21,8)
   +poeTira(t,s.c+.15,tit,76,640,210,-2,'perto',{t1:h[0]-.15,para:'cima',cor:C.tom,tin:C.pap})+(t>ol&&t<h[0]+.2?bota(t,{x:560,y:330,w:160,h:180,t0:ol,de:'baixo',dur:.34,t1:h[0]-.12,para:'baixo'},()=>O.ferramenta('lupa',1.7)):'')
   +item(80,52,h[0],a,0,-1.5)+item(110,152,h[1],b,0,1.2)+item(80,252,h[2],c,0,-1)
   +item(730,52,k[0],d1,1,1.4)+item(760,152,k[1],d2,1,-1.2)+item(730,252,k[2],d3,0,1)
   +(t>es?poeTira(t,es,e,86,280,410,-2,'baixo',{cor:C.tin,tin:C.pap})+seta(t,es+.2,[540,560],[566,470],[540,370],{cor:C.ver,esp:20,s:5,ponta:54}):'')
   +(t>mo?poeTira(t,mo+.3,m,86,920,410,2,'baixo',{cor:C.tin,tin:C.pap})+seta(t,mo+.5,[1180,560],[1204,470],[1180,370],{cor:C.ver,esp:20,s:6,ponta:54}):''))},
// 7. guarde: o quanto sabe, o quanto trabalha
(t,s)=>{const[m,ms,e,es,p1,p2,p3]=s.d,a=s.q('Modelo')-.15,b=s.q('Esforço')-.15,h=[s.q('Prove')-.15,s.q('meça')-.15,s.q('mude')-.15];
  const cx=(x,t0,l,sub,ic,cor,g,sd)=>bota(t,{x,y:t>h[0]-.05?18:110,w:480,h:300,z:t>h[0]-.05?.82:1,g,t0,de:x<500?'esq':'dir',dur:.4,sd},()=>peca(corta(480,300,sd+20,2.2),cor,em(34,46,ic())+txt(l,212,142,72)+txt(sub,214,198,33,{f:'l'}),0)+fita(240,0,g));
  return voo(t,[640,316,1.03],[h[0]-.1,640,316,1,.7])(O.quadriculado()
   +cx(110,a,m,ms,()=>O.ferramenta('livro',1.7),C.am,-2.5,3)+cx(690,b,e,es,()=>O.ferramenta('martelo',1.7),C.ceu,2.5,4)
   +[p1,p2,p3].map((x,i)=>bota(t,{x:70+i*390,y:312,w:360,h:260,g:[-2,1.6,-1.4][i],t0:h[i],de:'baixo',dur:.36,sd:i+6},()=>peca(corta(360,250,i+60,2),C.tin,[()=>em(68,38,O.pao(),-8,1.24)+`<path d="M262 24L226 146" stroke="${C.pap}" stroke-width="7" stroke-dasharray="14 12"/>`,()=>em(116,18,O.ferramenta('regua'in V.ico?'regua':'trena',1.4)),()=>[0,1,2].map(j=>em(62+j*84,24,O.chaveLiga(j===1?lim((t-h[2]-.5)/.25):0,C.fol),0,.82)).join('')][i]()+txt(x,180,224,42,{a:'middle',cor:C.pap}),0))).join(''))}];
CENAS['modelos-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['modelos-teoria'].capa={cena:0,t:s=>s.q('pão')+.7};
