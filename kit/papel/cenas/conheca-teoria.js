// O que é o Claude: do buscador à regra de ouro.
CENAS['conheca-teoria']=[
// 1. o buscador devolve links. E o Claude?
(t,s)=>{const[per,a,b,c,cla]=s.d,li=s.q('lista')-.5,se=s.f(1)-.1,cl=s.q('Claude')-.2,n=Math.round(lim((t-s.c-.5)/1.3)*per.length);
  return voo(t,[500,316,1.02],[se,950,316,1.02,.8])(fundo(C.ceu,pontos('#fff',-80,-70,44,32,20,7)+`<path d="${corta(3000,500,71,3)}" transform="translate(-900 520)" fill="#7fb0b9"/>`)
   +bota(t,{x:120,y:44,w:680,h:500,g:-1.2,t0:s.c+.05,de:'baixo',sd:4},()=>O.janela(680,500,{tit:'Buscador'},`<path d="${corta(600,70,8,1.4)}" transform="translate(40 76)" fill="#fff" stroke="${C.tin}" stroke-width="4"/>${txt(per.slice(0,n)+(Math.floor(t*3)%2&&t<li?'|':''),64,123,36,{f:'l'})}<circle cx="600" cy="110" r="15" fill="none" stroke="${C.tin}" stroke-width="6"/><path d="M611 121l12 12" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`
     +[a,b,c].map((x,i)=>bota(t,{x:40,y:168+i*104,w:600,h:92,t0:li+i*.2,de:'baixo',dur:.3,sd:i+6},`<path d="${corta(600,92,i+20,1.6)}" fill="#efe6d3"/>${txt(x,22,40,31,{cor:C.azu})}<path d="M22 48h${n1(mede(x,`700 31px ${TIT}`))}" stroke="${C.azu}" stroke-width="3"/><path d="M22 70h${[420,360,460][i]}" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`)).join('')))
   +bota(t,{x:890,y:110,w:430,h:400,g:2.5,t0:se,de:'dir',dur:.44,sd:5},()=>O.folha(430,400,{sd:9,linhas:0})+[0,1,2,3].map(i=>{const q=lim((t-cl-.1-i*.34)/.34);return q>0?`<path d="M40 ${132+i*58}h${n1([340,310,345,180][i]*q)}" stroke="${C.azu}" stroke-width="10" stroke-linecap="round"/>`:''}).join(''))
   +(t>cl-.3?(()=>{const k=lim((t-cl-.1)/.34,0,3.99),i=Math.floor(k),f=k-i;return bota(t,{x:914+[340,310,345,180][i]*f,y:216+i*58,w:240,h:250,t0:cl-.3,de:'dir',dur:.3,sd:2},recorta(O.escreve('#b87650',C.tom)))})():''))
   +poeTira(t,cl-.1,cla,62,1010,30,2,'cima')},
// 2. não procura pronta: constrói palavra por palavra
(t,s)=>{const[pronta,frase]=s.d,pr=s.q('pronta')-.1,co=s.q('constrói')-.15;
  return voo(t,[640,320,1.04],[co,640,1010,1,.7])(fundo(C.mar,pontos('#d5bf92',-60,-60,40,26,21,7))+`<path d="M-1400 640H3000V2200H-1400Z" fill="${C.pet}"/><path d="${corta(3400,40,77,6)}" transform="translate(-1100 622)" fill="${C.pap}"/>`
   +bota(t,{x:330,y:70,w:560,h:470,t0:s.c+.05,de:'cima',sd:3},()=>recorta(`<path d="M0 0H560V470H0Z" fill="${C.mae}"/>${[0,1,2].map(j=>[0,1].map(i=>`<path d="M${20+i*266} ${20+j*150}h254v130h-254z" fill="${C.mad}"/><path d="M${106+i*266} ${66+j*150}h82v14h-82z" fill="${C.am}"/><path d="M${92+i*266} ${36+j*150}h110v22h-110z" fill="${C.pap}"/>`).join('')).join('')}`))
   +bota(t,{x:430,y:200,w:360,h:230,g:-3,t0:s.q('procura')-.1,de:'baixo',dur:.36,sd:6},()=>O.folha(360,230,{sd:7,linhas:4,y0:100,passo:32})+txt(pronta,24,58,40))
   +xis(t,pr+.2,610,316,120,{esp:24,s:5})
   +O.frase(t,frase,190,800,74,900,co+.2,.3)
   +[0,1,2].map(i=>reta(`M-200 ${926+i*121}H1500`,'#2b626d',5)).join(''))},
// 3. um colega de mesa
(t,s)=>{const[voce,cla,tx,an,co]=s.d,me=s.q('mesa')-.4,h=[s.q('escreve')-.15,s.q('analisa')-.15,s.q('programa')-.15];
  return voo(t,[640,330,1.06],[h[0]-.15,640,306,1])(fundo(C.am,pontos('#e8ab00',820,-70,40,30,21,8))
   +bota(t,{x:120,y:172,w:240,h:300,z:1.16,t0:s.c+.05,de:'esq',sd:3},()=>recorta(O.gente({tipo:'cacho',pele:'#d39a74',cabelo:'#3b2113',roupa:C.pet,olha:1,boca:t>h[0]?0:1})))
   +O.madeira(452)
   +bota(t,{x:850,y:256,w:340,h:210,t0:me,de:'dir',sd:5},()=>O.note(`<rect width="340" height="260" fill="${C.noi}"/>`+[0,1,2].map(i=>`<circle cx="${108+i*46}" cy="${88+(Math.floor(t*6)%3===i?-8:0)}" r="13" fill="${C.am}"/>`).join(''),308,200))
   +(t>me+.3?bota(t,{x:912,y:474,w:180,h:62,t0:me+.3,de:'perto',dur:.26,sd:4},peca(corta(180,58,9,1.4),C.pap,txt(cla,90,41,36,{a:'middle'}))):'')
   +bota(t,{x:150,y:474,w:180,h:62,t0:s.c+.3,de:'baixo',dur:.3,sd:6},peca(corta(180,58,10,1.4),C.pap,txt(voce,90,41,36,{a:'middle'})))
   +bota(t,{x:520,y:420,w:130,h:100,t0:s.c+.4,de:'baixo',sd:2,mudo:1},()=>O.xicara(t))
   +[[tx,()=>O.folha(200,200,{sd:4,linhas:5,y0:40,passo:29})+marca(t,h[0]+.5,22,88,120,20)],[an,()=>peca(corta(200,200,5,1.5),C.pap,[70,110,150].map((a,i)=>{const q=volta(lim((doze(t)-h[1]-.2-i*.08)/.3));return`<path d="M${28+i*52} 176v${n1(-a*q)}h38v${n1(a*q)}z" fill="${[C.ceu,C.am,C.tom][i]}"/>`}).join('')+reta('M20 178H182',C.tin,5))],[co,()=>O.janela(230,200,{cor:C.tin,barra:'#3a3833',sd:6},[0,1,2,3].map(i=>`<path d="M${20+(i%2)*26} ${76+i*30}h${n1([130,96,120,60][i]*lim((t-h[2]-.2-i*.12)/.2))}" stroke="${[C.am,C.ceu,C.pap,C.fol][i]}" stroke-width="11" stroke-linecap="round"/>`).join(''))]].map(([n,d],i)=>bota(t,{x:[388,612,838][i],y:[80,44,4][i],w:200,h:200,g:[-4,2,4][i],t0:h[i],de:['esq','cima','dir'][i],dur:.34,sd:i+7},d)+poeTira(t,h[i]+.1,n,38,[488,712,950][i],[286,250,208][i],[2,-2,2][i],'baixo',{cor:C.tin,tin:C.pap})).join(''))},
// 4. três ingredientes na tigela
(t,s)=>{const[tit,...n]=s.d,tr=s.q('três')-.1,h=[s.q('aprendeu')-.6,s.q('traz')-.5,s.q('busca')-.55],X=[96,550,1004],dentro=[[C.am],[C.ceu],[C.tom]],fim=s.ff(3)-.5;
  const pecas=[[['livro',0],['livro',.18],['regua',.36]],[['pasta',0],['alvo',.7],['lapis',1.2]],[['globo',0],['plug',.9],['lupa',1.3]]],D={livro:()=>O.ferramenta('livro',.8),regua:()=>O.ferramenta('oculos',.8),pasta:()=>em(0,0,O.pasta(C.am),0,.34),alvo:()=>O.ferramenta('alvo',.72),lapis:()=>em(0,20,O.lapis(C.tom),-30,.42),globo:()=>em(40,40,O.globo(38)),plug:()=>O.ferramenta('tomada',.75),lupa:()=>O.ferramenta('lupa',.75)};
  let q=0;h.forEach((x,i)=>{q+=pecas[i].filter(p=>t>x+.35+p[1]).length});
  return voo(t,[640,300,1.05],[h[0]-.1,470,320,1.12,.8],[h[1]-.1,640,320,1.12,.8],[h[2]-.1,810,320,1.12,.8],[fim,640,316,1,.8])(fundo(C.ros,lista(30,i=>`<path d="M${-500+i*80} -200V620" stroke="#eaa793" stroke-width="26"/>`))+`<path d="${corta(1500,24,71,1.6)}" transform="translate(-110 262)" fill="${C.mae}"/><path d="M-110 284h1500v16h-1500z" fill="#071315" opacity=".16"/>`
   +O.madeira(500,C.pap,'#d9cfba')
   +n.map((x,i)=>{const d=t-h[i],tomba=d>.2&&d<2.6?Math.sin(lim((d-.2)/.25)*1.57)*(d>2.2?1-lim((d-2.2)/.3):1):0;return bota(t,{x:X[i]-i*0,y:34,w:180,h:230,t0:tr+i*.14,de:'cima',dur:.36,sd:i+4,g:[1,.6,-1][i]*tomba*(i===1?9:20)},()=>O.pote(x,[C.am,C.ceu,C.tom][i],1-.5*lim(d/2.5),30))}).join('')
   +em(410,352,O.tigela(C.pet,`<clipPath id="tig"><path d="M4-300H456V34Q230 96 4 34Z"/></clipPath><g clip-path="url(#tig)">`+pecas.flatMap((g,i)=>g.map(([k,a],j)=>t>h[i]+.35+a+.5?em([70,150,215,290,120,340,180,250,320][i*3+j],[-30,-46,-26,-40,-8,-16,-62,-12,-52][i*3+j],D[k](),[-18,12,24,-8,20,-14,8,-22,16][i*3+j]):'')).join('')+'</g>'))
   +pecas.map((g,i)=>g.map(([k,a],j)=>{const n=i*3+j;return salta(t,h[i]+.35+a,.5,[X[i]+[110,50,20][i],190],[410+[70,150,215,290,120,340,180,250,320][n],352+[-30,-46,-26,-40,-8,-16,-62,-12,-52][n]],i===1?30:110,D[k],{fica:0,gira:-160,g:[-18,12,24,-8,20,-14,8,-22,16][n],z0:.7})}).join('')).join(''))
   +poeTira(t,s.c+.15,tit,56,640,30,-1.6,'cima',{t1:tr-.05,para:'cima'})},
// 5. onde ele trabalha: cinco janelas
(t,s)=>{const[tit,...n]=s.d,h=[s.q('navegador')-.35,s.q('computador')-.35,s.q('Chrome')-.45,s.q('terminal')-.3,s.q('API')-.3],P=[[130,96],[525,96],[920,96],[328,366],[722,366]],fim=s.ff(5)-1.1;
  const den=[()=>em(20,34,O.janela(130,110,{sd:3,barra:C.tom}),0,1)+em(150,24,O.celular(`<path d="M8 20h36M8 36h26M8 52h32" stroke="${C.cin}" stroke-width="6"/>`,66,138)),
   ()=>em(22,58,O.note(`<rect width="190" height="120" fill="${C.ceu}"/>`,150,96))+em(118,40,O.pasta(C.am,'',18),4,.42),
   ()=>em(14,20,O.janela(140,130,{sd:4,barra:C.fol},`<path d="M14 66h100M14 86h80M14 106h92" stroke="${C.cin}" stroke-width="7"/>`))+em(112,64,O.folha(100,116,{sd:6,linhas:0,dobra:0,x:`<path d="M10 30H90M10 52H90M10 74H90M10 96H90M36 16V104M64 16V104" stroke="${C.fol}" stroke-width="4"/>`})),
   ()=>em(18,26,O.terminal(t,['criar site','pronto'],194,140)),
   ()=>em(28,46,O.ferramenta('tomada',1))+em(112,44,O.ferramenta('encaixe',1))];
  const k=[...h.map((x,i)=>[x-.12,P[i][0]+115,P[i][1]+116,1.5,.6]),[fim,640,322,.96,.8]];
  return voo(t,[640,300,1],...k)(fundo('#7fb0b9',O.morros(520,'#6aa0aa',4)+em(60,-40,O.nuvem(1.1))+em(960,-60,O.nuvem(.9)))
   +`<path d="M52 40H1236V900H52Z" transform="translate(12 16)" fill="#071315" opacity=".2"/><path d="${corta(1184,900,31,2)}" transform="translate(48 40)" fill="${C.mad}"/><path d="${corta(1240,44,32,2)}" transform="translate(20 10)" fill="${C.mae}"/>`+[0,1,2,3,4,5,6].map(j=>`<path d="M48 ${120+j*88}H1232" stroke="${C.mae}" stroke-width="3" opacity=".35"/>`).join('')
   +P.map(([x,y],i)=>em(x,y,O.veneziana(volta(lim((doze(t)-h[i])/.4)),den[i](),[C.pet,C.fol,C.ver,C.azu,C.noi][i],i+1))+(t>h[i]?poeTira(t,h[i]+.16,n[i],38,x+115,y+200,[-1.5,1.5,-1,1.2,-1.4][i],'baixo'):'')).join('')
   +h.map((x,i)=>{ev(x+.1,'clique');return''}).join(''))
   +poeTira(t,s.c+.15,tit,64,640,250,-2,'perto',{t1:h[0]-.2,para:'cima'})},
// 6. a regra de ouro
(t,s)=>{const[a,b,c1,c2,e1,e2,e3,ba,mesmo,regra]=s.d,ac=s.q('acerta')-.15,er=s.q('erra')-.15,pe=s.f(3)-.05,to=s.q('tom')-.1,do_=s.q('dois')-.05;
  const card=(x,y,t0,de,g,d,l,z=36)=>bota(t,{x,y,w:230,h:170,g,t0,de,dur:.32,t1:pe-.05,para:de,sd:Math.round(x/40)},()=>peca(corta(230,170,Math.round(x/30),1.8),C.pap,em(115,56,d)+txt(l,115,148,z,{a:'middle'}),0));
  return voo(t,[640,312,1],[ac,520,316,1.05,.7],[er,760,316,1.05,.8],[pe,640,312,1,.7])(fundo(C.fol,pontos('#6d9064',-60,-60,34,34,21,8))+`<path d="M640-600L654-300L632 0L650 260L634 520L648 1400H3000V-600Z" fill="${C.pap}" transform="translate(-9 0)"/><path d="M640-600L654-300L632 0L650 260L634 520L648 1400H3000V-600Z" fill="${C.tom}"/>`+pontos('#c23a22',700,-60,40,34,21,8)
   +(t>ac?poeTira(t,ac,a,60,320,46,-2,'esq',{cor:C.pap}):'')+(t>er?poeTira(t,er,b,60,960,46,2,'dir',{cor:C.tin,tin:C.pap}):'')
   +card(70,180,s.q('assunto')-.1,'esq',-3,em(-50,-50,O.ferramenta('livro',1)),c1)+card(330,220,s.q('texto')-.1,'baixo',2,em(-46,-50,O.folha(92,104,{sd:3,linhas:4,y0:24,passo:20,m:12,dobra:0})),c2)
   +card(690,170,s.q('número')-.1,'dir',-2,txt('2.847',0,22,56,{a:'middle',cor:C.ver}),e1)+card(960,190,s.q('citação')-.1,'dir',3,txt('“ ”',0,60,110,{a:'middle',cor:C.azu}),e2)+card(820,384,s.q('raro')-.1,'baixo',-1.5,em(-34,-46,O.calendario('?',C.ver,60),0,.52*1.3),e3)
   +(t>pe?[[190,0],[820,1]].map(([x,i])=>bota(t,{x,y:330,w:260,h:180,t0:pe+.05,de:'baixo',dur:.36,sd:4},()=>O.note(`<rect width="300" height="200" fill="${C.noi}"/>`+em(114,74,O.som(t,7,C.am,46)),260,176))).join(''):'')
   +(t>to?[[200,'esq'],[790,'dir']].map(([x,r],i)=>bota(t,{x:x-20,y:158,w:330,h:100,t0:to+.06,de:'perto',dur:.3,sd:6,g:0},()=>O.balao(ba,330,52,C.am,C.tin,'esq',5))).join(''):'')
   +(t>do_+.2?certo(t,do_+.25,520,420,52,{esp:20,cor:C.pap,s:4})+xis(t,do_+.4,1160,410,50,{esp:20,cor:C.pap,s:6}):''))
   +(t>do_?poeTira(t,do_,mesmo,52,640,536,-1.5,'baixo'):'')+poeTira(t,s.c+.25,regra,84,640,230,-2.5,'perto',{t1:ac-.1,para:'cima'})},
// 7. guarde assim
(t,s)=>{const l=s.d,h=[s.q('colabora')-.3,s.q('traz')-.3,s.q('confere')-.3],ic=[()=>O.ferramenta('lapis',1.1),()=>em(0,14,O.pasta(C.am,'',20),0,.5),()=>O.ferramenta('lupa',1.1)];
  return voo(t,[640,316,1.03],[h[2],700,316,1.06])(O.cortica()+bota(t,{x:80,y:206,w:300,h:305,z:1.2,t0:s.c+.05,de:'esq',dur:.5,sd:3},()=>busto('teoria',t))
   +l.map((x,i)=>bota(t,{x:480+i*22,y:52+i*172,w:680,h:150,g:[-1.6,1.4,-1][i],t0:h[i],de:'dir',dur:.36,sd:i+4},()=>peca(corta(680,146,i+30,2.2),[C.pap,C.am,C.tin][i],em(24,18,ic[i]())+txt(x,156,92,50,{cor:i===2?C.pap:C.tin}),0)+em(340,8,O.alfinete([C.ver,C.pet,C.tom][i],.42)))).join('')
   +certo(t,h[2]+.5,1120,470,36,{esp:16,cor:C.am,s:3}))}];
CENAS['conheca-teoria'].vira={1:'baixo',2:'dir',3:'esq',4:'baixo',5:'dir',6:'esq'};
CENAS['conheca-teoria'].capa={cena:3,t:-.2,x:()=>{const r=tira('De que é feita a resposta?',76,C.am,C.tin,9);return em(640-r.w/2,592,r.s,-1.5)}};
