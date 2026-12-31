// Seis tarefas, seis escolhas: o quadro de modelo e esforço se enche, uma tarefa por vez.
const TAREFA=[()=>O.folha(100,104,{sd:3,linhas:0,dobra:0,x:[0,1,2].map(i=>`<path d="M12 ${22+i*30}h16v16h-16z" fill="${C.am}"/><path d="M36 ${31+i*30}h50" stroke="${C.cin}" stroke-width="8"/>`).join('')}),()=>em(8,2,O.ferramenta('livro',.96)),()=>[0,1,2].map(i=>em(4+i*20,2+i*8,O.folha(56,84,{sd:i+4,linhas:3,y0:22,passo:18,m:9,dobra:0,cor:[C.pap,C.ceu,C.ros][i],cl:'#8d8a82'}),i*7-7)).join(''),()=>em(6,0,O.contrato('§',{sd:5,linhas:5}),0,.32),()=>peca(corta(96,92,7,1),C.tin,`<path d="M12 24h40M22 44h52M22 64h34M12 82h26" stroke="${C.am}" stroke-width="8"/>`,0),()=>em(52,52,O.bussola(28),0,.56)];
const QUADRO={x:330,y:46,w:228,h:98,m:['Haiku','Sonnet','Opus','Fable'],e:['Máximo','Muito alto','Alto','Médio','Baixo'],
  fundo:()=>peca(corta(1210,560,91,2.4),C.noi,'',0)+QUADRO.m.map((n,i)=>em(QUADRO.x-40+i*QUADRO.w,8,`<path d="${corta(QUADRO.w-14,46,i+3,1.4)}" fill="${C.am}"/>`+txt(n,(QUADRO.w-14)/2,35,34,{a:'middle'}))).join('')+QUADRO.e.map((n,j)=>txt(n,QUADRO.x-62,QUADRO.y+18+j*QUADRO.h+56,36,{a:'end',cor:C.pap})).join('')+QUADRO.m.map((_,i)=>QUADRO.e.map((_,j)=>`<path d="M${QUADRO.x-40+i*QUADRO.w} ${QUADRO.y+16+j*QUADRO.h}h${QUADRO.w-14}v${QUADRO.h-12}h${-(QUADRO.w-14)}z" fill="${(i+j)%2?'#1f4c55':'#234f59'}"/>`).join('')).join(''),
  lugar:c=>{const[m,e]=c.split(', ');return[QUADRO.x-40+QUADRO.m.indexOf(m)*QUADRO.w+107,QUADRO.y+16+QUADRO.e.indexOf(e)*QUADRO.h+43]}};
// a tarefa entra grande, com o nome e o motivo, e depois voa para o lugar dela. l = [nome, "Modelo, Esforço", número do desenho, motivo]; p = [hora em que entra, hora do lugar, hora do motivo]
const cenaQuadro=(t,s,feitas,novas,p)=>{const H=p.map(([a])=>a-.2),V=p.map(([,b])=>b-.25),X0=35,Y0=20;let o='';
  feitas.forEach(l=>{const[x,y]=QUADRO.lugar(l[1]);o+=em(X0+x-38,Y0+y-40,TAREFA[l[2]](),0,.78)});
  novas.forEach((l,i)=>{if(t<H[i])return;const[x,y]=QUADRO.lugar(l[1]),q=suave(lim((doze(t)-V[i])/.45)),cx=mist(668,X0+x,q),cy=mist(270,Y0+y,q)-Math.sin(q*3.14)*60,z=mist(2,.78,q);ev(V[i]+.4,'clique');
    if(q<1)o+=bota(t,{x:328,y:120,w:680,h:360,g:-1.2,t0:H[i],de:['esq','cima','dir'][i%3],dur:.36,t1:V[i],para:'baixo',sd:i+4},()=>peca(corta(680,350,i+20,2.4),C.pap,quebra(l[0],50,620,`700 50px ${TIT}`).map((x,k,a)=>txt(x,340,(a.length>1?272:296)+k*52,50,{a:'middle'})).join(''),0)+fita(340,0,-3))+(l[3]&&t>p[i][2]-.15?poeTira(t,p[i][2]-.15,l[3],44,668,464,1.6,'baixo',{cor:C.tom,tin:C.pap,t1:V[i]-.05,para:'baixo'}):'');
    if(t>H[i]+.3)o+=em(cx-50*z,cy-(q<.01?66:50)*z,TAREFA[l[2]](),0,z);
    if(q>=1&&t<V[i]+1.5)o+=risca(t,V[i]+.5,.5,laco(X0+x,Y0+y,104,48,i+3,1.3),{cor:C.am,esp:9,s:i+3})});return o};
const lista6=(d,n)=>d[1].map(([a,b],i)=>[a,b,n+i,d[2][i]]),ANTES=[[0,'Haiku, Baixo',0],[0,'Sonnet, Médio',1],[0,'Opus, Médio',2]];
CENAS['modelos-tarefas']=[
// 1. seis tarefas caem na mesa
(t,s)=>{const[a,b]=s.d,h=s.q('Seis')-.35,mo=s.q('modelo')-.2,es=s.q('esforço')-.2;
  return voo(t,[640,316,1],[mo,640,330,1.08,.8])(fundo(C.mad)+O.madeira(-240)
   +TAREFA.map((d,i)=>bota(t,{x:[130,510,880,170,540,890][i],y:[70,40,84,330,320,336][i],w:200,h:210,g:[-8,5,-4,7,-6,9][i],t0:h+i*.17,de:['cima','cima','dir','esq','baixo','dir'][i],dur:.38,sd:i+3},()=>peca(corta(210,216,i+40,2),[C.pap,C.am,C.ceu,C.ros,C.pap,C.mar][i],em(26,24,d(),0,1.6),4))).join(''))
   +poeTira(t,mo,a,84,640,170,-2.5,'esq',{cor:C.tin,tin:C.am})+poeTira(t,es,b,84,640,304,2,'dir',{cor:C.tin,tin:C.pap})},
// 2. as três primeiras
(t,s)=>fundo(C.mar,pontos('#d5bf92',-60,-60,40,30,21,8))+em(35,20,QUADRO.fundo())+cenaQuadro(t,s,[],lista6(s.d,0),[[s.q('Classificar'),s.q('Haiku'),s.q('mesma')],[s.q('Resumir'),s.q('Sonnet'),s.q('Começo')],[s.q('Comparar'),s.q('Opus'),s.q('Há')]]),
// 3. as três que faltam
(t,s)=>fundo(C.mar,pontos('#d5bf92',-60,-60,40,30,21,8))+em(35,20,QUADRO.fundo())+cenaQuadro(t,s,ANTES,lista6(s.d,3),[[s.q('Revisar'),s.q('Opus'),s.q('errar')],[s.q('Criar'),s.q('Opus',1),s.q('horas')],[s.q('estratégia'),s.q('Fable'),s.q('Ninguém')]]),
// 4. quem decide é o teste
(t,s)=>{const[pp,te,r,c,m]=s.d,q=s.q('Quem')-.1,h=[s.q('Rode')-.2,s.q('Confira')-.2,s.q('Mude')-.15],nv=s.q('novo')-.35,P=[[640,112],[960,410],[320,410]];
  return voo(t,[640,316,1.02],[h[0]-.2,640,316,1,.7])(fundo(C.ceu,pontos('#fff',-80,-60,44,34,21,8))
   +poeTira(t,s.c+.25,pp,60,640,150,-2,'cima',{t1:h[0]-.25,para:'cima'})+poeTira(t,s.q('teste')-.4,te,96,640,270,2,'perto',{cor:C.tom,tin:C.pap,t1:h[0]-.2,para:'baixo'})
   +(t>h[0]-.2?[[[760,150],[900,200],[950,350]],[[790,480],[640,520],[480,480]],[[330,350],[380,210],[510,150]]].map((a,i)=>seta(t,[h[0]+.35,h[1]+.5,nv][i],...a,{cor:C.pet,esp:17,s:i+3,ponta:46})).join(''):'')
   +[r,c,m].map((x,i)=>bota(t,{x:P[i][0]-150,y:P[i][1]-90,w:300,h:210,g:[-2,2.5,-2.5][i],t0:h[i],de:['cima','dir','esq'][i],dur:.36,sd:i+4},()=>peca(corta(300,206,i+60,2.2),[C.am,C.pap,C.tin][i],[()=>em(104,14,O.ferramenta('engrenagem',.98),0,1)+'',()=>em(104,16,O.ferramenta('lupa',.96)),()=>[0,1,2].map(j=>em(64+j*62,16,O.chaveLiga(j===1?lim((t-h[2]-.5)/.25):0,C.fol),0,.66)).join('')][i]()+txt(x,150,174,i===2?37:44,{a:'middle',cor:i===2?C.pap:C.tin}),0))).join(''))},
// 5. um nível abaixo: saiu igual? fique com a mais leve
(t,s)=>{const[a,b,ig,lv]=s.d,ab=s.q('abaixo')-.5,me=s.q('mesma')-.3,i2=s.q('iguais')-.15,fi=s.q('Fique')-.1,d=t-ab,pende=t<ab?-.9:t<i2?mist(-.9,0,suave(lim(d/.5)))+Math.sin(d*5)*.28*Math.exp(-d*1.1):0;
  const f=(cor,n)=>em(-60,-128,O.folha(120,130,{sd:n,linhas:4,y0:28,passo:24,m:16,dobra:0,cor}));
  return voo(t,[640,318,1.02],[fi,700,318,1.05,.8])(fundo(C.ros,pontos('#e59d86',-60,-60,44,30,21,8))+O.madeira(520)
   +bota(t,{x:360,y:108,w:560,h:420,t0:s.c+.05,de:'baixo',dur:.46,sd:3},()=>O.balanca(pende,t>me?f(C.pap,4):'',t>ab?f(C.ceu,5):''))
   +(t>me?poeTira(t,me+.1,a,56,250,60,-2.5,'esq',{cor:C.tin,tin:C.pap}):'')+(t>ab?poeTira(t,ab+.1,b,56,1030,60,2.5,'dir',{cor:C.am}):'')
   +(t>i2?poeTira(t,i2,ig,84,640,30,0,'perto',{cor:C.fol,tin:C.pap}):'')
   +(t>fi?risca(t,fi+.1,.6,laco(830,350,150,130,6,1.5),{cor:C.ver,esp:14,s:4})+poeTira(t,s.q('leve')-.3,lv,58,1050,440,-3,'dir',{cor:C.tom,tin:C.pap}):''))},
// 6. duas réguas, e a sua tarefa
(t,s)=>{const[ta,mm,er,me,per,mod,esf]=s.d,h=[s.q('aberta')-.6,s.q('maior')-.6,s.q('Erro')-.15,s.q('esforço')-.3],ag=s.f(2)-.1,es=s.q('escreva')-.1,co=s.q('compare')-.1,n=Math.floor(lim((t-es-.1)/2)*per.length);
  return voo(t,[640,316,1],[ag,640,1010,1,.7])(fundo(C.am,pontos('#e8ab00',-60,-60,42,30,21,8))+`<path d="M-1500 690H3000V2400H-1500Z" fill="${C.pet}"/><path d="${corta(3400,34,83,6)}" transform="translate(-1300 674)" fill="${C.pap}"/>`+pontos('#285f6a',-100,760,46,30,21,8)
   +[[ta,mm,120,h[0],h[1]],[er,me,340,h[2],h[3]]].map(([a,b,y,t0,t1],i)=>poeTira(t,t0,a,58,330,y,-2,'esq',{cor:C.pap})+seta(t,t1-.15,[610,y+44],[680,y+(i?20:66)],[760,y+38],{cor:C.ver,esp:18,s:i+4,ponta:46})+poeTira(t,t1,b,i?66:66,1000,y-6,2,'dir',{cor:C.tin,tin:C.pap})).join('')
   +bota(t,{x:150,y:750,w:640,h:420,g:-1,t0:ag+.1,de:'baixo',sd:4},()=>O.janela(640,420,{barra:C.tom},`<path d="${corta(560,120,8,1.6)}" transform="translate(40 84)" fill="#fff" stroke="${C.tin}" stroke-width="4"/>`+quebra(per.slice(0,n)+(Math.floor(t*3)%2?'|':' '),36,520,`600 36px ${LEG}`).map((l,i)=>txt(l,62,136+i*46,36,{f:'l'})).join('')+[mod,esf].map((x,i)=>bota(t,{x:40+i*290,y:240,w:270,h:140,t0:co+i*.16,de:'perto',dur:.28,sd:i+5},()=>peca(corta(270,136,i+9,1.6),i?C.ceu:C.am,txt(x,135,58,38,{a:'middle'})+txt('?',135,118,62,{a:'middle',cor:C.ver}),0))).join('')))
   +bota(t,{x:850,y:790,w:300,h:305,z:1.3,t0:ag+.2,de:'dir',dur:.5,sd:3},()=>busto('exemplo',t)))}];
CENAS['modelos-tarefas'].vira={1:'baixo',2:'corte',3:'dir',4:'esq',5:'baixo'};
CENAS['modelos-tarefas'].capa={cena:2,t:-.2,x:()=>{const r=tira('6 tarefas, 6 escolhas',76,C.tom,C.pap,9);return em(640-r.w/2,604,r.s,-1.5)}};
