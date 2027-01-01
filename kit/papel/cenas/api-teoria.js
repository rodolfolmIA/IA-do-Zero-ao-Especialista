// Antes, você conversava. Agora, o seu programa conversa: a porta, quem pede e quem executa, o encaixe e o trilho.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 prog=(t,w=300,h=230,n='seu programa')=>O.janela(w,h,{barra:C.pet},`<g transform="translate(${w/2-50} 18) rotate(${n1(t*50%360)} 50 50)">${O.ferramenta('engrenagem',1)}</g>`+txt(n,w/2,h-64,w>280?36:32,{a:'middle'})),
 cla=(w=230,h=190)=>peca(corta(w,h,9,2),C.am,txt('Claude',w/2,h/2+20,58,{a:'middle',cor:C.ver}));
CENAS['api-teoria']=[
// 1. quem conversa
(t,s)=>{const[vc,pg]=s.d,a=s.q('Agora')-.35,b=s.q('programa')-.4;
  return voo(t,[500,344,1.080],[a,660,344,1.040,.9])(claro()+O.madeira(604)
   +bota(t,{x:780,y:200,w:260,h:210,t0:s.c+.25,de:'dir',dur:.34,sd:5},()=>cla(250,200))
   +(t<a+.3?bota(t,{x:170,y:200,w:300,h:400,t0:s.c+.02,t1:a,para:'esq',de:'esq',dur:.34,sd:4},()=>em2(0,0,O.gente({pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.fol,boca:fala(t)?2:1,olha:1}),1.300)):'')
   +(t>a?bota(t,{x:110,y:180,w:420,h:330,t0:a,de:'baixo',dur:.34,sd:6},()=>prog(t,410,320)):'')
   +[0,1,2].map(i=>{const k=((t-s.c-.7)*.55+i/3);if(k<0)return'';const f=k%1;return em(mist(i%2?770:500,i%2?500:770,f)-50,230+i*70+Math.sin(f*3.140)*-34,peca(corta(100,52,i+3,1.500),i%2?C.am:C.pap,`<path d="M18 26H${i%2?70:82}" stroke="${C.tin}" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"/>`))}).join('')
   +(t>s.c+.9&&t<a+.2?poeTira(t,s.c+.9,vc,54,360,110,-2,'cima',{cor:C.fol,tin:C.pap,t1:a,para:'cima'}):'')+(t>b?poeTira(t,b,pg,48,410,118,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 2. a porta
(t,s)=>{const[pr,ap,cl,us]=s.d,a=s.q('API')-.4,b=s.q('manda')-.4,c=s.q('responde')-.5,d=s.q('conta')-.4,ab=doze(lim((t-a-.2)/.5)),vai=suave(lim((t-b)/1)),vem=suave(lim((t-c)/1));
  return voo(t,[640,344,1.100],[a,640,344,1.040,.9])(areia()+O.madeira(604)
   +bota(t,{x:50,y:190,w:310,h:240,t0:s.c+.25,de:'esq',dur:.34,sd:4},()=>prog(t))+bota(t,{x:950,y:206,w:250,h:210,t0:s.c+.4,de:'dir',dur:.34,sd:5},()=>cla())
   +em(530,206,bota(t,{x:0,y:0,w:240,h:400,t0:s.c+.05,de:'baixo',dur:.34,sd:6},()=>em(0,0,O.porta(ab,C.mad),0,1.100)))+(t>a?poeTira(t,a,ap,104,650,132,-2,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>b&&vem<1?em(mist(mist(330,930,vai),330,vem),300-Math.sin((vem>0?vem:vai)*3.140)*40,em2(0,0,O.envelope(vem>0?C.am:C.pap,.800),1)):'')
   +(t>d?em(200,500,bota(t,{x:-110,y:-40,w:240,h:130,t0:d,de:'baixo',dur:.3,sd:7},()=>peca(corta(236,110,7,2),C.tin,txt(String(Math.floor(Math.max(0,t-d-.2)*820)+1200),118,62,54,{a:'middle',cor:C.am})+txt('tokens',118,94,26,{a:'middle',cor:C.pap,f:'l'}))))+poeTira(t,d+.5,us,58,1060,500,-2,'baixo',{cor:C.ceu}):''))},
// 3. ele pede, o código executa
(t,s)=>{const[pd,ex]=s.d,a=s.q('confusão')-.4,b=s.q('pede')-.45,c=s.q('executa')-.4,d=s.q('recusa')-.35;
  return voo(t,[640,344,1.100],[b,640,344,1.040,.9])(esc()+O.madeira(604)
   +bota(t,{x:80,y:170,w:260,h:210,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>cla())+bota(t,{x:850,y:130,w:330,h:280,t0:s.c+.25,de:'dir',dur:.34,sd:5},()=>prog(t,320,260,'seu código'))
   +em(600,470,bota(t,{x:-90,y:-60,w:200,h:190,t0:s.c+.5,de:'baixo',dur:.3,sd:6},()=>em2(0,0,O.emergencia(t>c&&t<c+.5?1:0),.700)))
   +(t>a&&t<b+.2?em(530,250,bota(t,{x:0,y:0,w:150,h:200,t0:a,t1:b,para:'cima',de:'perto',dur:.26,sd:3},()=>txt('?',70,160,200,{a:'middle',cor:C.am}))):'')
   +(t>b?salta(t,b,.8,[250,300],[470,226],90,()=>em2(0,0,peca(corta(200,120,6,1.800),C.pap,mao('Estorne o',100,54,40,C.tin)+mao('pedido 12.',100,98,40,C.tin)),1),{som:'papel',fica:1}):'')+(t>b?poeTira(t,b+.1,pd,68,210,470,-2,'baixo',{cor:C.am}):'')
   +(t>c?poeTira(t,c,ex,46,1000,480,1.500,'baixo',{cor:C.fol,tin:C.pap})+bota(t,{x:mist(700,660,volta(lim((t-c)*1.600))),y:430,w:300,h:150,t0:c-.2,de:'dir',dur:.25,sd:7},()=>''):'')+(t>c&&t<d?certo(t,c+.1,752,280,54,{esp:24}):'')+(t>d?xis(t,d,752,280,54,{esp:22}):''))},
// 4. cinco mil
(t,s)=>{const[rb,v]=s.d,a=s.q('cinco')-.4,b=s.q('limite')-.5,k=doze(lim((t-a)/.6));
  return voo(t,[560,344,1.100],[b,640,344,1.040,.9])(rosa()+O.madeira(604)
   +bota(t,{x:140,y:96,w:460,h:470,g:-2,t0:s.c+.05,de:'cima',dur:.36,sd:4},()=>peca(corta(450,456,8,2.500),C.pap,txt(rb,225,90,60,{a:'middle',cor:C.ver})+lista(3,i=>`<path d="M50 ${150+i*46}H${[390,330,370][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)+(t>a?em(225,370,txt(v,0,20,mist(60,104,k),{a:'middle'})):'')))
   +(t>b?em(900,604,bota(t,{x:-130,y:-420,w:300,h:420,t0:b,de:'dir',dur:.34,sd:5},()=>em(130,420,`<path d="M0 -380V0" stroke="${C.tin}" stroke-width="12"/>`+lista(8,i=>`<path d="M0 ${-i*48}h${i%2?22:38}" stroke="${C.tin}" stroke-width="7"/>`)+peca('M-16 -96H190V-82H-16Z',C.ver)+em(70,-150,tira('limite',46,C.tom,C.pap,3).s,-3))))+em(980,130,bota(t,{x:0,y:0,w:150,h:200,t0:b+.5,de:'perto',dur:.26,sd:3},()=>txt('?',75,160,200,{a:'middle',cor:C.ver}))):''))},
// 5. o encaixe padrão
(t,s)=>{const[m,x1,x2,x3]=s.d,a=s.q('MCP')-.4,h=[s.q('ações')-.3,s.q('dados')-.3,s.q('modelos')-.3],b=s.q('encaixa')-.5,Y=[120,290,460],k=Math.min(2,Math.floor(Math.max(0,t-b)/.75)),q=volta(lim(((t-b)%.75)/.75*1.000));
  return voo(t,[430,344,1.090],[b-.2,660,344,1.030,.9])(areia()+O.madeira(618)
   +bota(t,{x:80,y:150,w:420,h:400,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>peca(corta(410,380,7,2),C.pet,[x1,x2,x3].map((x,i)=>t>h[i]?em(36,138+i*80,tira(x,44,[C.am,C.ceu,C.ros][i],C.tin,i+3).s,[-1.500,1,-1][i]):`<path d="M40 ${166+i*80}H360" stroke="#fff" stroke-opacity=".16" stroke-width="44"/>`).join('')))
   +(t>a?poeTira(t,a,m,92,285,132,-3,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>b-.4?Y.map((y,i)=>bota(t,{x:960,y:y-50,w:190,h:150,t0:b-.4+i*.1,de:'dir',dur:.28,sd:i+4},()=>em2(0,0,O.tomada([C.ceu,C.am,C.ros][i]),.720))).join('')+`<path d="M494 340C600 340 580 ${Y[k]+45} ${n1(mist(690,798,q)+4)} ${Y[k]+45}" fill="none" stroke="${C.tin}" stroke-width="14"/>`+em(mist(690,798,q),Y[k]-40,O.plugue(C.tom,8)):''))},
// 6. trilho ou estrada
(t,s)=>{const[fx,ag]=s.d,a=s.q('trilho')-.5,b=s.q('muda')-.5,c=s.q('agente',1)-.4,x=mist(-340,330,suave(lim((t-s.c-.6)/2.400))),k=(t-b)*.55%1,r=Math.floor((t-b)*.55)%3;
  return voo(t,[480,344,1.090],[b-.2,660,344,1.030,.9])(claro()+O.morros(300,'#c9dcb4',5)+`<path d="M-200 300H1700V900H-200Z" fill="#b9cf9f"/>`
   +em(-60,540,O.trilho(1000))+em(x,390,O.trem(t))+(t>a?poeTira(t,a,fx,66,330,220,-2,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>b?bota(t,{x:720,y:80,w:480,h:500,t0:b,de:'dir',dur:.34,sd:6},()=>peca(corta(470,490,8,2),'#e9dcbb',`<g fill="none" stroke="#6d777b" stroke-width="44" stroke-linecap="round"><path d="M235 480V330"/><path d="M235 330Q235 220 90 130"/><path d="M235 330V90"/><path d="M235 330Q235 220 380 130"/></g><g fill="none" stroke="${C.am}" stroke-width="5" stroke-dasharray="16 14"><path d="M235 470V330Q235 220 90 130M235 330V90M235 330Q235 220 380 130"/></g>`+em(k<.45?235:mist(235,[90,235,380][r],(k-.45)/.55),k<.45?mist(470,330,k/.45):mist(330,[130,90,130][r],(k-.45)/.55),peca(roda(26,3),C.ver)))):'')
   +(t>c?poeTira(t,c,ag,76,960,548,-2,'baixo',{cor:C.am}):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('limite')-.35,s.q('teste')-.35],v=s.q('atendente')-.5;
  return voo(t,[560,344,1.060],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,62,[330,370,380][i],110+i*122,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.fol][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(330,500,bota(t,{x:-130,y:-50,w:270,h:120,t0:v,de:'baixo',dur:.3,sd:5},()=>em2(0,0,O.balao('Já saiu?',250,54,C.pap,C.tin,'dir'),1))):''))}];
function em2(x,y,s,z){return em(x,y,s,0,z)}
CENAS['api-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['api-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(70,230,prog(0,400,310))+em(880,260,em2(0,0,cla(),1.250)),x:()=>em(80,44,tira('O seu programa conversa',92,C.tom,C.pap,4).s,-1.500)};}
