// O chat fala do código; o Claude Code entra e mexe. O círculo, os quatro passos, a parede na planta e a corda.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8));
CENAS['code-teoria']=[
// 1. fala x mexe
(t,s)=>{const[f1,f2]=s.d,a=s.q('Code')-.5,b=s.q('mexe')-.35,v=['lê','edita','roda','confere'],h=v.map(x=>s.q(x)-.3),ic=['lupa','lapis','engrenagem','alvo'];
  return voo(t,[520,344,1.100],[a,700,344,1.040,.9])(areia()+O.madeira(604)
   +bota(t,{x:620,y:84,w:560,h:440,t0:s.c+.05,de:'dir',dur:.34,sd:4},()=>O.janela(550,430,{barra:C.pet},O.linhascod(t>a+.4?9:9,t>h[1]?3:-1,C.fol,560)+(t>h[0]?`<path d="M14 ${n1(14+lim((t-h[0])/1)*300)}H536v34H14Z" fill="${C.am}" opacity="${t<h[0]+1.100?.5:0}"/>`:'')))
   +(t<a?bota(t,{x:130,y:150,w:430,h:250,t0:s.c+.2,t1:a-.05,para:'esq',de:'esq',dur:.32,sd:3},()=>em(0,0,O.balao('Essa linha soma o total.',420,50))):'')
   +(t>s.c+.5&&t<a+.3?poeTira(t,s.c+.5,f1,58,330,470,-2,'baixo',{cor:C.ceu,t1:a,para:'esq'}):'')
   +(t>a?poeTira(t,a+.1,f2,58,345,106,-2,'esq',{cor:C.tom,tin:C.pap}):'')
   +(t>b&&t<h[0]+.1?bota(t,{x:880,y:mist(250,270,volta(lim((t-b)*1.500))),w:260,h:260,t0:b,t1:h[0]-.1,para:'dir',de:'dir',dur:.3,sd:6},()=>O.escreve('#b87650',C.tom)):'')
   +v.map((x,i)=>t>h[i]?bota(t,{x:125+(i%2)*232,y:204+(i>>1)*180,w:210,h:160,g:[-2,2,1,-2][i],t0:h[i],de:'perto',dur:.26,sd:i+3},()=>peca(corta(210,156,i+4,1.800),[C.am,C.ceu,'#f0c0b2','#c9dcb4'][i],em(56,8,i===2?`<g transform="rotate(${n1(t*70%360)} 50 50)">${O.ferramenta(ic[i],.980)}</g>`:O.ferramenta(ic[i],.980))+txt(x,105,142,40,{a:'middle'}))):'').join('')+(t>h[3]+.35?certo(t,h[3]+.35,1080,440,58,{esp:26}):''))},
// 2. o círculo
(t,s)=>{const[p1,p2,p3,mais]=s.d,h=[s.q('Junta')-.35,s.q('age')-.35,s.q('verifica')-.35],m=s.q('certo')-.5,v2=s.q('volta')-.35,p=s.q('parar')-.4,q=s.q('roda')-.1,ang=-90+120*[0,1,2].reduce((a,i)=>a+(i&&t>h[i]?suave(lim((t-h[i])/.5)):0),0)+(t>m+.2?suave(lim((t-m-.2)/1.300))*120+suave(lim((t-v2-.9)/1))*Math.min(240,Math.max(0,(Math.min(t,q)-v2-.9)*70)):0);
  return voo(t,[460,330,1.080],[p,640,344,1.040,.9])(claro()+O.madeira(604)
   +`<circle cx="450" cy="318" r="196" fill="none" stroke="${C.pap}" stroke-width="58"/><circle cx="450" cy="318" r="196" fill="none" stroke="${C.cin}" stroke-width="5" stroke-dasharray="26 20" stroke-dashoffset="${n1(-ang*3.400)}"/>`
   +em(450+Math.cos(ang*Math.PI/180)*196,318+Math.sin(ang*Math.PI/180)*196,peca(roda(34,3),C.tom,`<path d="M-10 -14L14 0L-10 14Z" fill="${C.pap}"/>`),ang+90)
   +[p1,p2,p3].map((x,i)=>{const a=(-90+i*120)*Math.PI/180,cx=450+Math.cos(a)*196,cy=318+Math.sin(a)*196;return t>h[i]?poeTira(t,h[i],x,i?50:46,cx+[0,90,-90][i],cy+[-14,46,46][i],[-2,2,-1][i],'perto',{cor:[C.am,C.ceu,C.fol][i],tin:i===2?C.pap:C.tin}):''}).join('')
   +(t>m&&t<v2+.2?xis(t,m,450,318,64,{esp:26,t1:v2}):'')+(t>v2?poeTira(t,v2,mais,46,450,318,-3,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>p?bota(t,{x:880,y:170,w:270,h:330,t0:p,de:'dir',dur:.34,sd:6},()=>em(20,30,O.emergencia(t>q?1:0),0,1.100)):'')+(t>p+.3?bota(t,{x:mist(1010,980,volta(lim((t-q)*2))),y:mist(196,214,volta(lim((t-q)*2))),w:300,h:160,g:-14,t0:p+.3,de:'dir',dur:.3,sd:7},()=>em(0,0,O.dedo('#8a5a3a',C.am))):''))},
// 3. os quatro passos
(t,s)=>{const L=s.d,h=[s.q('Explorar')-.35,s.q('Planejar')-.35,s.q('Programar')-.35,s.q('registrar')-.35],X=[190,470,750,1030],Y=[430,350,270,190],k=lista4(t,h),px=X[0]-170+k*280,ic=['lupa','planta','martelo','carimbo'];
  return voo(t,[610,344,1.060],[h[2],650,344,1.030,1.200])(rosa()
   +X.map((x,i)=>em(x-120,Y[i]+74,bota(t,{x:0,y:0,w:250,h:500,t0:s.c+.05+i*.14,de:'baixo',dur:.32,sd:i+3},()=>peca(corta(250,500,i+6,1.800),t>h[i]?[C.ceu,C.am,C.tom,C.fol][i]:C.pap,t>h[i]?txt(L[i],125,54,[46,44,42,38][i],{a:'middle',cor:i>1?C.pap:C.tin}):txt(String(i+1),125,60,56,{a:'middle',cor:C.cin}))))).join('')+O.madeira(604)
   +ic.map((n,i)=>t>h[i]+.15?em(X[i]-48,Y[i]-38-[0,0,0,0][i],bota(t,{x:0,y:0,w:110,h:110,t0:h[i]+.15,de:'cima',dur:.26,sd:i+5},()=>O.ferramenta(n,1))):'').join('')
   +(t<h[0]+.4?poeTira(t,s.c+.45,'mudança grande',54,350,120,-2,'cima',{cor:C.tin,tin:C.am}):''))},
// 4. a parede na planta e na obra
(t,s)=>{const[n1a,n2a]=s.d,a=s.q('Mudar')-.3,b=s.q('borracha')-.5,c=s.q('obra')-.45,d=s.q('marreta')-.45,ap=lim((t-b)/.9),bt=lim((t-d)/.34),q=t>d+.3;
  return voo(t,[330,344,1.090],[c-.1,660,344,1.030,.9])(areia()+O.madeira(604)
   +bota(t,{x:90,y:110,w:460,h:350,g:-1.500,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>O.planta(`<path d="M50 60H390V270H50Z"/><path d="M50 170H150M390 150H300"/><path d="M220 60V${n1(270-210*ap)}" stroke="${C.am}"/>`))
   +(t>a&&t<c+.4?em(150+mist(0,0,0),0,risca(t,a+.3,.5,laco(164,275,44,130,4),{cor:C.am,esp:8})):'')
   +(t>b?bota(t,{x:250+Math.sin(t*24)*(ap<1?16:0),y:mist(360,160,ap),w:140,h:80,g:-12,t0:b,de:'baixo',dur:.22,sd:5},()=>O.borracha()):'')
   +(t>b+.5?poeTira(t,b+.5,n1a,46,320,530,-2,'baixo',{cor:C.ceu}):'')
   +(t>c?em(770,210,bota(t,{x:0,y:0,w:320,h:260,t0:c,de:'dir',dur:.34,sd:6},()=>q?lista(20,i=>{const l=i/4|0,cc=i%4,k=Math.min(1,(t-d-.3)*1.700),vai=(cc<2&&l>0)?1:0;return em(cc*78-(l%2?39:0)-vai*k*(90-cc*40),210-l*42+vai*k*(l*42-4),peca(corta(74,38,i+3,1),i%3?'#b8553a':'#a4482f','',0),vai*k*(40+i*13))}):O.muro(20))):'')
   +(t>d-.1?em(mist(640,690,bt),mist(250,210,bt),bota(t,{x:-50,y:-30,w:110,h:310,t0:d-.1,de:'esq',dur:.2,sd:7},()=>O.marreta()),mist(-64,12,bt*bt)):'')+(t>d+.4?poeTira(t,d+.4,n2a,46,930,530,2,'baixo',{cor:C.tom,tin:C.pap}):''))},
// 5. dez arquivos
(t,s)=>{const[dz]=s.d,a=s.q('dez')-.3,n=Math.floor(lim((t-s.q('mudança'))/1.300)*10);
  return voo(t,[640,344,1.100],[a,640,344,1.040,.9])(esc()+O.madeira(604)
   +lista(10,i=>{const x=90+(i%5)*224,y=i>4?330:96;return bota(t,{x,y,w:200,h:190,g:[-3,2,-1,3,-2][i%5],t0:s.c+.1+i*.16,de:i%2?'cima':'baixo',dur:.24,sd:i+2,mudo:i%2},()=>em(6,4,O.pasta([C.am,C.ceu,C.ros,C.tom,C.fol][i%5],'',26),0,.800))})
   +(t>a?poeTira(t,a,dz,104,640,330,-3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 6. quanta corda
(t,s)=>{const L=s.d,h=[s.q('manual')-.35,s.q('aceitar')-.35,s.q('plano')-.35,s.q('auto')-.4],K=[150,240,70,310],cor=[C.ceu,C.am,'#c9dcb4',C.tom];
  return voo(t,[640,344,1.045],[h[1],640,344,1.030,1])(rosa()+O.madeira(618)
   +em(20,54,peca(corta(1240,40,3,1.500),C.mae))
   +L.map(([nm,o],i)=>{const x=170+i*310,k=t>h[i]?K[i]*doze(lim((t-h[i])/.5)):40,g=Math.sin(t*1.700+i*1.300)*(t>h[i]?3:1.500);return`<g transform="rotate(${n1(g)} ${x} 90)"><path d="M${x} 88V${n1(100+k)}" stroke="${C.mad}" stroke-width="10"/>`+em(x-138,98+k,t>h[i]?peca(corta(276,152,i+5,1.800),cor[i],txt(nm,138,56,nm.length>10?36:48,{a:'middle',cor:i===3?C.pap:C.tin})+quebra(o,30,250,`700 30px ${TIT}`).map((l,j)=>txt(l,138,96+j*32,30,{a:'middle',f:'l',cor:i===3?C.pap:C.tin})).join('')):peca(corta(276,140,i+5,1.800),C.pap,txt('?',138,96,80,{a:'middle',cor:C.cin})))+'</g>'}).join('')
   )},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.15,s.q('leia')-.3,s.q('escolha')-.35],v=s.q('botão')-.5;
  return voo(t,[540,344,1.060],[v-.2,660,344,1.030,.9])(areia()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[58,62,62][i],[400,360,380][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?bota(t,{x:270,y:474,w:300,h:110,g:-3,t0:v,de:'baixo',dur:.3,sd:5},()=>O.botao('Salvar',C.fol,Math.sin(t*6)>.3?1:0,C.pap,46)):''))}];
function lista4(t,h){return h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.5)):0),0)}
CENAS['code-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'baixo',5:'dir',6:'baixo'};
CENAS['code-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(740,70,O.janela(460,430,{barra:C.pet},O.linhascod(9,3,C.tom,460)))+em(900,330,O.escreve('#b87650',C.tom),0,1.050),x:()=>em(70,56,tira('O chat fala.',104,C.ceu,C.tin,4).s,-2)+em(80,204,tira('Este aqui mexe.',98,C.tom,C.pap,6).s,1.500)};}
