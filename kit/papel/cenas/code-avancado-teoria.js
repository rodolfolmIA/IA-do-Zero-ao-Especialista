// Sete peças, sete problemas: o bilhete na geladeira, a receita, a mesa ao lado, a tomada, a mala, o sempre e o nunca.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 PC=[[0,C.tom],[1,C.am],[2,C.ceu],[3,C.fol],[1,C.ros],[0,C.azu],[2,'#c9dcb4']];
CENAS['code-avancado-teoria']=[
// 1. a caixa
(t,s)=>{const[p7,q7]=s.d,a=s.q('sete')-.35,b=s.q('problema')-.5,c=s.q('primeiro')-.6;
  return voo(t,[640,400,1.120],[a,640,344,1.040,1])(areia()+O.madeira(604)
   +PC.map(([k,cr],i)=>{const h=a+i*.13,x=48+i*164,y=[250,140,90,70,90,140,250][i];return t>h?salta(t,h,.6,[590,430],[x,y+(t>c?Math.sin(t*6+i)*5:0)],90,()=>em(0,0,O.encaixe(k,cr),0,.520),{som:i%2?'papel':'clique',fica:1}):''}).join('')
   +bota(t,{x:490,y:396,w:300,h:220,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>em(0,0,O.caixa('',C.tom,34,C.pet),0,2))
   +(t>a+.7?poeTira(t,a+.7,p7,62,420,330,-3,'perto',{cor:C.tin,tin:C.am,t1:c,para:'baixo'}):'')+(t>b?poeTira(t,b,q7,62,850,330,2,'perto',{cor:C.tom,tin:C.pap,t1:c,para:'baixo'}):'')
   +(t>c?em(640,330,txt('?',0,50,170,{a:'middle',cor:C.ver}),Math.sin(t*5)*8):''))},
// 2. o bilhete e a receita
(t,s)=>{const[[n1b,o1],[n2b,o2]]=s.d,a=s.q('CLAUDE.md')-.4,b=s.q('repete')-.5,c=s.q('Skill')-.4,ab=doze(lim((t-c-.3)/.5));
  return voo(t,[340,344,1.110],[b,660,344,1.030,.9])(claro()+O.madeira(604)
   +bota(t,{x:120,y:140,w:260,h:470,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>em(0,0,O.geladeira(),0,1.020))
   +(t>a?em(160,300,bota(t,{x:0,y:0,w:190,h:170,t0:a,de:'perto',dur:.26,sd:3},()=>O.bilhete('',180,160,C.am,{z:30,sd:6,g:3})+lista(3,i=>`<path d="M28 ${54+i*32}h${[120,90,110][i]}" stroke="${C.tin}" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"/>`)+em(84,-10,O.alfinete(C.ver,1)))):'')
   +(t>a+.15?poeTira(t,a+.15,n1b,58,530,190,-2,'dir',{cor:C.tom,tin:C.pap})+poeTira(t,a+.5,o1,36,540,266,1,'dir',{cor:C.pap}):'')
   +(t>b?bota(t,{x:790,y:250,w:330,h:360,t0:b,de:'dir',dur:.34,sd:6},()=>t>c+.3?peca(corta(300,340,8,2),C.pap,txt('Receita',150,60,48,{a:'middle',cor:C.ver})+lista(5,i=>`<path d="M36 ${108+i*42}h${[210,170,220,150,190][i]}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`))+(ab<1?`<g transform="scale(${n1(1-ab)} 1)">${O.apostila('','','#2f5a34')}</g>`:''):em(0,0,O.apostila('Receita','','#2f5a34',46),0,1.120)):'')
   +(t>c?poeTira(t,c,n2b,64,960,120,-2,'cima',{cor:C.fol,tin:C.pap})+poeTira(t,c+.5,o2,36,960,200,1,'dir',{cor:C.pap}):''))},
// 3. a mesa dele
(t,s)=>{const[nm,q,r]=s.d,a=s.q('chame')-.3,b=s.q('mesa')-.5,c=s.q('resumo')-.8,n=Math.floor(8+lim((t-b)/1.600)*0),le=lim((t-b)/2);
  return voo(t,[690,344,1.035],[c,630,344,1.040,1])(rosa()+O.madeira(618)
   +em(60,414,O.escrivaninha(420,C.mad))+em(760,414,O.escrivaninha(470,C.pet))
   +em(mist(900,900,0),414,bota(t,{x:0,y:-260,w:170,h:270,t0:s.c+.1,de:'cima',dur:.34,sd:4},()=>em(0,260,O.pilha(Math.round(24*(1-le*.94)),160,4))))
   +(t>s.c+.5?poeTira(t,s.c+.5,q,50,990,112,-2,'cima',{cor:C.am}):'')
   +(t>a?bota(t,{x:1068,y:214,w:150,h:200,t0:a,de:'dir',dur:.32,sd:5},()=>em(0,0,O.gente({pele:'#e0a878',cabelo:'#2a1a12',tipo:'chanel',roupa:C.am,boca:1,olha:-1}),0,.660)):'')+(t>a+.2?poeTira(t,a+.2,nm,44,1000,520,1.500,'baixo',{cor:C.tin,tin:C.am}):'')
   +bota(t,{x:120,y:mist(214,214,0),w:190,h:230,t0:s.c+.2,de:'esq',dur:.32,sd:6},()=>em(0,0,O.gente({pele:'#8a5a3a',cabelo:'#1d1512',tipo:'cacho',roupa:C.fol,boca:t>c+.8?2:1,brinco:1}),0,.660))
   +(t>c?salta(t,c,.8,[900,300],[330,296],150,()=>em(0,0,peca(corta(150,120,6,1.500),C.am,lista(3,i=>`<path d="M20 ${32+i*28}h${[108,80,96][i]}" stroke="${C.tin}" stroke-width="10" stroke-linecap="round"/>`))),{som:'papel',fica:1}):'')+(t>c+.8?poeTira(t,c+.8,r,50,330,520,-2,'baixo',{cor:C.tom,tin:C.pap}):''))},
// 4. a tomada e a mala
(t,s)=>{const[m,pl]=s.d,a=s.q('MCP')-.45,b=s.q('tomada')-.3,c=s.q('equipe')-.7,d=s.q('Plugin')-.4,k=doze(lim((t-b)/.5));
  return voo(t,[330,344,1.100],[c,650,344,1.030,.9])(areia()+O.madeira(604)
   +bota(t,{x:90,y:220,w:190,h:220,t0:s.c+.02,de:'esq',dur:.3,sd:4},()=>em(0,0,O.tomada(C.pap),0,1.150))
   +em(mist(560,262,k),300,bota(t,{x:0,y:0,w:560,h:110,t0:s.c+.15,de:'dir',dur:.3,sd:5},()=>`<g transform="translate(190 0) scale(-1 1)">${O.plugue(C.tom,420)}</g>`))
   +(t>a?poeTira(t,a,m,104,350,140,-3,'cima',{cor:C.tom,tin:C.pap}):'')+(k>.95?O.brilho(t,[[286,250,12],[320,420,9],[250,200,8]],C.am):'')
   +(t>c?em(760,300,bota(t,{x:0,y:0,w:400,h:300,t0:c,de:'dir',dur:.34,sd:6},()=>em(0,0,O.mala(C.pet),0,1.330))):'')
   +(t>c+.3&&t<d+.4?[0,1,2].map(i=>salta(t,c+.35+i*.3,.55,[700+i*90,90],[850+i*60,330],60,()=>em(0,0,O.encaixe(PC[i][0],PC[i][1]),0,.360),{som:'clique'})).join(''):'')
   +(t>d?poeTira(t,d,pl,92,960,200,-2,'cima',{cor:C.am}):''))},
// 5. o sempre e o nunca
(t,s)=>{const[hk,sm,pm,nc]=s.d,a=s.q('Hook')-.4,a2=s.q('sempre')-.3,b=s.q('Permissão')-.4,b2=s.q('nunca')-.3,ci=(t-a)/1.050,f=ci-Math.floor(ci),bate=f>.42&&f<.62?1:0;
  return voo(t,[640,344,1.050],[a-.1,470,344,1.050,.7],[b-.1,640,344,1.030,.9])(claro()
   +`<path d="M640 -60H1500V800H640Z" fill="#efc9bd"/><path d="M632 -60H648V800H632Z" fill="${C.pap}"/>`+O.madeira(604)
   +(t>a?em(0,0,lista(3,i=>{const k=((t-a)/1.050+i)%3,x=40+k*200,ok=k>1.500;return`<g transform="translate(${n1(x)} 440)">${peca(corta(120,140,i+4,1.500),C.pap,lista(4,j=>`<path d="M${ok?18:[18,34,10,28][j]} ${30+j*26}h${ok?84:[70,50,90,60][j]}" stroke="${ok?C.fol:C.tin}" stroke-opacity="${ok?1:.5}" stroke-width="9" stroke-linecap="round"/>`))}</g>`})+`<path d="M0 588H620V606H0Z" fill="${C.tin}"/><g transform="translate(300 ${n1(196+volta(lim((f-.3)*2.800))*92)})">${recorta(`<path d="M50 -200H76V80H50Z" fill="${C.tin}"/><path d="M0 74H126V130H0Z" fill="${C.tom}"/>`)}</g>`):'')
   +poeTira(t,s.c+.1,hk,84,170,120,-3,'cima',{cor:C.fol,tin:C.pap})+(t<a+.3?em(640,330,bota(t,{x:-60,y:-120,w:130,h:210,t0:s.c+.5,t1:a,para:'cima',de:'perto',dur:.26,sd:3},()=>txt('?',0,70,210,{a:'middle',cor:C.ver}))):'')+(t>a2?poeTira(t,a2,sm,62,500,130,2,'perto',{cor:C.am}):'')
   +(t>b?em(800,250,bota(t,{x:0,y:0,w:330,h:260,t0:b,de:'dir',dur:.32,sd:6},()=>em(0,0,O.pasta(C.ceu,'',0),0,1.400))):'')+poeTira(t,s.c+.3,pm,64,880,120,-2,'cima',{cor:C.tom,tin:C.pap})
   +(t>b2?poeTira(t,b2,nc,62,1120,214,3,'perto',{cor:C.tin,tin:C.am})+em(900,380,bota(t,{x:0,y:0,w:130,h:150,t0:b2,de:'perto',dur:.26,sd:3},()=>em(0,0,O.tranca(0,C.am),0,1.250))):''))},
// 6. a pasta que ninguém edita
(t,s)=>{const a=s.q('editada')-.5,b=s.q('ninguém')-.4,w=Math.sin(t*1.800);
  return voo(t,[640,344,1.120],[b,640,344,1.040,.9])(esc()+O.madeira(604)
   +em(440,150,bota(t,{x:0,y:0,w:400,h:340,t0:s.c+.02,de:'cima',dur:.34,sd:4},()=>em(0,0,O.pasta(C.am,txt('produção',120,88,42,{a:'middle'})),0,1.700)))
   +(t>a?[[20,330,-6,'#b87650',C.tom],[1010,300,186,'#e0a878',C.ceu]].map(([x,y,g,p,m],i)=>bota(t,{x:x+(i?-1:1)*(10+w*10),y:y-60,w:330,h:170,g:0,t0:a+i*.2,de:i?'dir':'esq',dur:.3,sd:i+5},()=>i?O.dedo(p,m):`<g transform="translate(300 0) scale(-1 1)">${O.dedo(p,m)}</g>`)).join(''):'')
   +(t>b?em(590,330,bota(t,{x:-50,y:-20,w:200,h:220,t0:b,de:'perto',dur:.26,sd:3},()=>txt('?',50,110,116,{a:'middle',cor:C.ver}))):''))},
// 7. a mesa encheu
(t,s)=>{const L=s.d,h=[s.q('context')-.5,s.q('compact')-.5,s.q('clear')-.5],r=s.q('resume')-.3,v=s.q('limpa')-.3,ap=lim((t-r)/.5),li=suave(lim((t-v)/1)),n=Math.round(26*(1-ap*.72));
  return voo(t,[640,344,1.080],[h[1],640,344,1.040,.9])(areia()+O.madeira(604)+em(90,470,O.escrivaninha(760,C.mad))
   +(li<1?em(mist(0,-900,li),0,em(160,470,bota(t,{x:0,y:-300,w:640,h:310,t0:s.c+.05,de:'cima',dur:.34,sd:4},()=>[0,1,2].map(i=>em(i*210,300,O.pilha(Math.max(3,Math.round(n*[1,.7,.86][i])),180,i+3))).join('')))+(ap>0&&ap<1?em(150,mist(40,330,ap),peca(corta(660,60,5,1.500),C.tin)):'')):'')
   +(t>h[2]?em(mist(760,40,li)+Math.sin(t*16)*14*(li<1?1:0),150,bota(t,{x:0,y:0,w:110,h:370,t0:h[2]+.2,de:'dir',dur:.26,sd:6},()=>O.vassoura(C.tom)),-14):'')
   +(t>h[0]+.3?em(1010,400,bota(t,{x:-110,y:-120,w:230,h:170,t0:h[0]+.3,de:'dir',dur:.3,sd:5},()=>O.medidor(mist(.94*lim((t-h[0]-.3)/.8),li>0?mist(.3,.04,li):.3,li>0?1:ap),104,C.ver))):'')
   +L.map((x,i)=>t>h[i]&&(i===2||t<h[i+1]+.1)?poeTira(t,h[i],x,76,1010,140,-2,'cima',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin,t1:i<2?h[i+1]-.05:undefined,para:'dir'}):'').join(''))},
// 8. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('nunca')-.35,s.q('repetiu')-.35],v=s.q('loja')-.5;
  return voo(t,[540,344,1.060],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,62,[330,370,350][i],110+i*122,[-2,1.500,-1][i],'esq',{cor:[C.fol,C.tom,C.am][i],tin:i<2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(190,464,lista(5,i=>em(i*92,Math.abs(Math.sin(t*3+i))*-10,bota(t,{x:0,y:0,w:80,h:130,t0:v+i*.1,de:'baixo',dur:.24,sd:i+4,mudo:i%2},()=>em(0,0,O.encaixe(PC[i][0],PC[i][1]),0,.300)+`<path d="M34 62V104M52 62V104" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`)))):''))}];
CENAS['code-avancado-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir',7:'baixo'};
CENAS['code-avancado-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+PC.map(([k,c],i)=>em([40,210,60,900,1060,920,1090][i],[290,420,440,210,300,420,450][i],O.encaixe(k,c),0,.560)).join(''),x:()=>em(160,40,tira('Sete peças.',118,C.am,C.tin,4).s,-2)+em(330,196,tira('Qual você pega?',92,C.tom,C.pap,6).s,1.500)};}
