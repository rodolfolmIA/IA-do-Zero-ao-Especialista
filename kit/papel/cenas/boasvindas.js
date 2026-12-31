// Boas-vindas ao curso: a bancada, quem apresenta e o caminho.
CENAS.boasvindas=[
// 1. manual ou mão na massa?
(t,s)=>{const[a,b]=s.d,ma=s.q('manual')-.15,po=s.q('pondo')-.1,aq=s.f(1)-.05;
  return voo(t,[600,320,1.03],[po-.2,690,322,1.05,.8],[aq,800,340,1.2,.8])(O.painel()
   +['esquadro','trena','furadeira','martelo','alicate','pincel'].map((n,i)=>bota(t,{x:[470,600,730,872,1010,1130][i],y:[128,214,120,206,126,212][i],w:110,h:110,g:[4,-6,3,-4,8,-3][i],t0:s.c+.1+i*.05,de:'cima',mudo:i%2,sd:i+3},O.ferramenta(n,1.1))).join('')
   +O.madeira(470)
   +bota(t,{x:150,y:148,w:260,h:350,g:-4,t0:s.c+.14,de:'esq',t1:aq+.32,para:'esq',sd:4},()=>O.manual()+(t>aq?xis(t,aq,128,190,104,{esp:20,s:4}):''))
   +bota(t,{x:640,y:276,w:420,h:200,z:1.12,t0:po,de:'baixo',sd:5},()=>O.massa(t))
   +[0,1,2,3,4].map(i=>t>po+.4?`<circle cx="${700+i*70+Math.sin(i*3)*20}" cy="${n1(300-((t*46+i*37)%90))}" r="${4+i%3*2}" fill="${C.pap}" opacity="${n1(.8-((t*46+i*37)%90)/130)}"/>`:'').join('')
   +risca(t,aq+.3,.7,laco(852,372,306,150,12,1.2),{cor:C.am,esp:12,s:9}))
   +poeTira(t,ma-.3,a,58,300,30,-3,'esq',{t1:aq-.05,para:'esq'})
   +(t<aq?poeTira(t,po+.05,b,62,900,28,2.5,'dir'):poeTira(t,aq,b,84,640,26,-2,'perto',{cor:C.am}))},
// 2. Stella: a ideia, sem enrolar
(t,s)=>{const[nome,papel,sem1]=s.d,st=s.q('Stella')-.12,id=s.q('explico')-.1,se=s.q('sem')-.12,no=[];const r=sem(21);for(let i=0;i<30;i++){const a=i*1.15;no.push([850+Math.cos(a)*(60+i*2.4+r()*26),378+Math.sin(a)*(46+i*1.3+r()*20)])}
  return voo(t,[640,320,1],[se,680,330,1.06])(fundo(C.am,pontos('#e8ab00',-80,-70,40,30,21,8)+`<path d="${corta(3000,400,72,3)}" transform="translate(-900 500)" fill="${C.pap}" opacity=".45"/>`)
   +bota(t,{x:110,y:148,w:300,h:305,z:1.52,t0:s.c+.06,de:'baixo',dur:.5,sd:3},()=>busto('teoria',t))
   +risca(t,id-.3,.8,no,{cor:C.tin,esp:8,s:6,t1:se+.16})
   +(t>se+.16?seta(t,se+.16,[650,400],[840,384],[1080,380],{cor:C.ver,esp:18,s:7,ponta:52}):''))
   +poeTira(t,st,nome,118,850,62,-3,'dir',{cor:C.tin,tin:C.pap})+(t>st+.3?bota(t,{x:950,y:232,w:220,h:60,g:-3,t0:st+.3,de:'perto'},mao(papel,110,44,54,C.ver)):'')
   +poeTira(t,se+.4,sem1,52,870,448,2,'dir',{cor:C.pap})},
// 3. Vasco: a ideia funcionando, com pedidos para copiar
(t,s)=>{const[nome,papel,ped,tag]=s.d,va=s.q('Vasco')-.12,pe=s.q('pedidos')-.15,co=s.q('copiar')-.1;
  return voo(t,[640,320,1],[pe,600,330,1.06])(fundo(C.ceu,pontos('#fff',620,-70,44,30,19,7)+`<path d="${corta(3000,400,73,3)}" transform="translate(-900 505)" fill="#7fb0b9"/>`)
   +bota(t,{x:780,y:150,w:300,h:305,z:1.52,t0:s.c+.06,de:'baixo',dur:.5,sd:3},()=>busto('exemplo',t))
   +bota(t,{x:96,y:262,w:520,h:240,g:-2,t0:pe,de:'esq',dur:.36,sd:5},()=>O.recado(t,'Você',ped,520,{z:38,sd:3})+em(300,120,O.botao(tag,C.am,t>co&&t<co+.22,C.tin,36)))
   +bota(t,{x:250,y:416,w:430,h:120,g:3,t0:co+.2,de:'perto',dur:.3,sd:7},()=>O.recado(t,'Você',ped,430,{z:30,sd:6,cor:'#e6f0ef'})+certo(t,co+.42,392,34,20,{esp:10,s:5}))
   +bota(t,{x:470,y:370,w:300,h:150,g:20,t0:co-.38,de:'baixo',dur:.36,t1:co+.3,para:'baixo',sd:2},recorta(O.dedo('#ecb48c',C.azu))))
   +poeTira(t,va,nome,118,400,62,2.5,'esq',{cor:C.tin,tin:C.pap})+(t>va+.3?bota(t,{x:592,y:200,w:220,h:60,g:-4,t0:va+.3,de:'perto'},mao(papel,110,44,54,C.ver)):'')},
// 4. as quatro partes de uma aula
(t,s)=>{const[tit,...n]=s.d,h=['teoria','exemplo','laboratório','quiz'].map(p=>s.q(p)-.14),X=[60,356,652,948],vo=s.q('você')-.05,re=s.q('resposta')-.35,q=lim((t-vo)/.25);
  const den=[em(24,50,`<g transform="scale(.53)">${O.caderno(`<g transform="translate(62 44)">${reta('M44 0a40 40 0 0 1 24 72v18H20V72A40 40 0 0 1 44 0ZM22 104H66M28 120H60',C.ver,8)}</g>`)}</g>`),
   em(16,66,O.recado(t,'Você',n[4],232,{z:28,sd:4})),
   em(30,52,O.chaveLiga(1,C.fol))+em(132,52,O.chaveLiga(q,C.fol)),
   ['A','B','C'].map((l,i)=>em(22,46+i*52,`<path d="${corta(222,42,i+5,1.4)}" fill="${i===1&&t>re?C.am:C.mar}"/>${txt(l,16,31,28)}<path d="M50 21h${[140,110,150][i]}" stroke="${C.cin}" stroke-width="8" stroke-linecap="round"/>`)).join('')+certo(t,re+.05,226,118,22,{esp:11,s:8})];
  return voo(t,[640,318,1],[h[0]-.1,410,330,1.13,.8],[h[1]-.1,560,330,1.13,.7],[h[2]-.1,730,330,1.13,.7],[h[3]-.1,880,330,1.13,.7])(fundo(C.mad)+O.madeira(-240)
   +X.map((x,i)=>`<path d="${corta(256,318,i+60,2)}" transform="translate(${x+6} 182)" fill="#8a4e2d"/>`+txt(i+1,x+134,372,110,{a:'middle',cor:C.mad})).join('')
   +X.map((x,i)=>bota(t,{x,y:176,w:268,h:330,g:[-3,2,-1.5,3][i],t0:h[i],de:['esq','baixo','cima','dir'][i],dur:.4,sd:i+9},()=>peca(corta(268,330,i+90,2),C.pap,`<path d="${corta(268,34,i+80,1)}" fill="${[C.am,C.ceu,C.tom,C.fol][i]}"/>`+den[i]+`<path d="${corta(268,72,i+70,1.6)}" transform="translate(0 258)" fill="${C.tin}"/>`+txt(n[i],134,305,32,{a:'middle',cor:C.pap}),0)+fita(134,0,[-5,4,-3,5][i]))).join('')
   +(t>vo-.4&&t<h[3]+.4?bota(t,{x:800,y:330,w:300,h:150,g:16,t0:vo-.4,de:'dir',dur:.36,t1:vo+.5,para:'dir',sd:2},recorta(O.dedo('#8a5535',C.am))):''))
   +poeTira(t,s.c+.1,tit,58,640,34,-1.6,'cima')},
// 5. o vídeo para, e errar é de graça
(t,s)=>{const[per,op1,op2,preco,erro,fixa]=s.d,pa=s.q('para')-.05,pg=s.q('pergunta')-.2,re=s.f(1)-.1,er=s.f(2)-.1,gr=s.q('graça')-.15,me=s.q('memória')-.2,parado=t>=pa;
  const filme=`<path d="M-600 96H1160V560H-600Z" fill="${C.tin}"/>`+lista(31,i=>{const x=n1(-600+i*58-(Math.min(t,pa)-s.c)*70%58);return`<path d="M${x} 110h30v26h-30zM${x} 520h30v26h-30z" fill="${C.pap}" opacity=".85"/>`});
  return voo(t,[640,320,1],[er,1700,322,1,.7],[me,1830,322,1.04,.8])(fundo(C.noi,pontos('#23505a',760,-40,30,16))+filme+`<path d="M1130-600L1146-40L1126 200L1144 420L1128 700L1140 1100H4000V-600Z" fill="${C.pap}" transform="translate(-9 0)"/><path d="M1130-600L1146-40L1126 200L1144 420L1128 700L1140 1100H4000V-600Z" fill="${C.ros}"/>`+pontos('#e59d86',1230,-60,46,30,21,8)
   +em(300,150,`<path d="${corta(680,356,6,2)}" fill="${C.pet}"/>${pontos('#2b626d',0,0,30,18)}`+(parado?`<path d="M290 112h34v132h-34zM356 112h34v132h-34z" fill="${C.pap}"/>`:`<path d="M296 104L404 178L296 252Z" fill="${C.pap}"/>`))
   +bota(t,{x:392,y:186,w:500,h:286,g:-2,t0:pg,de:'perto',sd:6},()=>peca(corta(500,286,7,2),C.am,`<text x="250" y="86" font-size="52" text-anchor="middle" fill="${C.tin}">${per}</text>`+[op1,op2].map((x,i)=>em(34,116+i*78,`<path d="${corta(432,62,i+8,1.6)}" fill="${t>re+.45&&i===0?C.pap:'#fbe7ab'}"/>${txt(x,22,43,36,{f:'l'})}`)).join(''),0))
   +bota(t,{x:700,y:290,w:300,h:150,g:4,t0:re,de:'dir',dur:.42,sd:4},recorta(O.dedo('#b87650',C.ver)))
   +bota(t,{x:1330,y:130,w:300,h:300,t0:er+.05,de:'cima',dur:.5,sd:8},em(150,150,O.amassado(150))+mao(erro,150,172,84,C.ver,-6))
   +(t>gr?bota(t,{x:1560,y:356,w:285,h:150,t0:gr,de:'dir',sd:3,g:n1(10+Math.sin((t-gr)*5)*9*Math.exp(-(t-gr)*1.1))},em(0,0,O.etiqueta(preco,C.am,50),0,1.5))+reta('M1570 392q26 6 38 42',C.tin,5):'')
   +bota(t,{x:1960,y:126,w:320,h:300,g:4,t0:me,de:'dir',sd:5},()=>O.bilhete(fixa,320,290,C.pap,{z:70,sd:9}).replace('<path','<path'))+(t>me+.42?bota(t,{x:2080,y:62,w:80,h:80,t0:me+.42,de:'cima',dur:.2,sd:2},em(40,80,O.alfinete(C.ver,.9))):''))},
// 6. o caminho
(t,s)=>{const n=s.d,h=['aulas','desafio','projeto','certificado'].map(p=>s.q(p)-.15),P=[[250,290],[840,180],[1440,310],[2060,190]],ic=['livro','alvo','prancheta','placa'],fim=s.ff(4)-.9;
  const L=[[-160,470],[60,370],[250,290],[430,230],[600,262],[720,230],[840,180],[1010,160],[1130,230],[1270,330],[1440,310],[1620,292],[1760,200],[1900,170],[2060,190],[2220,220],[2500,120]],d='M'+L.map(p=>p.join(' ')).join('L');
  let q=0;h.forEach((x,i)=>{q=Math.max(q,i+suave(lim((doze(t)-x+.5)/.7)))});const k=lim(q-1,0,3),i0=Math.min(2,Math.floor(k)),fr=k-i0,a=q<1?[-160,470]:P[i0],b=q<1?P[0]:P[i0+1],f=q<1?q:fr,px=mist(a[0],b[0],f),py=mist(a[1],b[1],f)-Math.sin(f*3.1416)*90;
  return voo(t,[300,330,1.02],[h[1]-.35,760,320,1.02,.8],[h[2]-.35,1360,330,1.02,.8],[h[3]-.35,1960,320,1.02,.8],[fim,1140,300,.54,.8])(fundo('#8fae7f',O.morros(120,'#7d9f6e',5,3600,-900)+O.morros(560,'#6f925f',9,3600,-900)+[[520,90],[1130,70],[1700,90],[620,440],[1190,470],[2430,150],[60,120],[-60,300],[380,470],[2000,470]].map(([x,y],i)=>em(x,y,recorta(`<path d="M-8 40h16v34h-16z" fill="${C.mae}"/><path d="${roda(40,i+4,4,12)}" fill="${i%2?'#4d6e47':C.fol}"/>`))).join(''))
   +reta(d,C.pap,44)+reta(d,C.mar,34)+reta(d,C.mad,5,'stroke-dasharray="4 26"')
   +P.map(([x,y],i)=>bota(t,{x:x-105,y:y-10,w:210,h:210,g:[-3,2,-2,3][i],t0:h[i],de:'perto',dur:.34,sd:i+3},()=>peca(corta(210,176,i+30,2),[C.am,C.ceu,C.ros,C.pap][i],em(48,16,O.ferramenta(ic[i],1.12)),4))+poeTira(t,h[i]+.12,n[i],46,x,y+172,[2,-2,1.5,-2][i],'baixo',{cor:C.tin,tin:C.pap})).join('')
   +(t>h[2]+.6?mao(n[4],1626,420,52,C.ver,-6):'')+(t>h[3]+.9?mao(n[5],2250,300,52,C.ver,-6):'')
   +em(px-35,py-116,O.peao(C.ver)))
   +(t<h[0]-.2?poeTira(t,s.c+.12,n[6],72,640,40,-2,'esq'):'')},
// 7. vamos começar?
(t,s)=>{const[a,b,c,curso]=s.d,h=[s.q('Assista')-.1,s.q('pratique')-.1,s.q('use')-.1],va=s.f(1)-.12,sobe=t>=va?1:0;
  return voo(t,[640,316,1],[va,640,322,1.05])(fundo(C.tom,pontos('#c23a22',-80,-60,44,34,20,8)+`<path d="${corta(3000,400,74,3)}" transform="translate(-900 530)" fill="${C.ver}"/>`)
   +[a,b,c].map((x,i)=>poeTira(t,h[i],x,[92,92,92][i],640+[-150,40,170][i],[70,208,346][i],[-4,2,-2][i],['esq','dir','baixo'][i],{cor:[C.am,C.pap,C.tin][i],tin:i===2?C.pap:C.tin,t1:va-.1,para:'cima'})).join('')
   +(sobe?bota(t,{x:180,y:212,w:300,h:305,z:1.24,t0:va,de:'esq',dur:.5,sd:3},()=>busto('teoria',t))+bota(t,{x:800,y:212,w:300,h:305,z:1.24,t0:va+.1,de:'dir',dur:.5,sd:4},()=>busto('exemplo',t,0)):''))
   +(sobe?poeTira(t,va+.25,curso,80,640,28,-1.4,'cima',{cor:C.am}):'')}];
CENAS.boasvindas.vira={1:'dir',2:'esq',3:'baixo',4:'dir',5:'baixo',6:'dir'};
CENAS.boasvindas.capa={cena:6,t:-.3};
